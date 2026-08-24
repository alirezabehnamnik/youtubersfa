import { randomUUID } from "node:crypto";
import { db } from "@/server/db";
import { requestZarinpalPayment, verifyZarinpalPayment } from "@/server/payments/zarinpal";
import type { PaymentKind } from "@/generated/prisma/enums";

const VIP_MONTHS = { 1: "price1Month", 3: "price3Month" } as const;

// Extended (not replaced) from whichever is later — "now" if the user has
// no active VIP or it already lapsed, their current expiry if they're
// renewing early. Pure and DB-free so it's directly unit-testable; see
// src/server/payments/service.test.ts.
export function computeVipExpiry(
  currentExpiresAt: Date | null,
  months: number,
  now = new Date(),
): Date {
  const base = currentExpiresAt && currentExpiresAt > now ? currentExpiresAt : now;
  const next = new Date(base);
  next.setMonth(next.getMonth() + months);
  return next;
}

export async function computeVipAmount(vipRankId: string, months: 1 | 3) {
  const rank = await db.vipRank.findUnique({ where: { id: vipRankId } });
  if (!rank || !rank.enabled) return null;
  return rank[VIP_MONTHS[months]];
}

export async function createVipPayment(input: {
  userId: string;
  vipRankId: string;
  months: 1 | 3;
  callbackUrl: string;
}) {
  const amount = await computeVipAmount(input.vipRankId, input.months);
  if (amount === null) {
    return { success: false as const, error: "payments.invalidVipRank" };
  }

  return createPayment({
    userId: input.userId,
    kind: "VIP",
    amount,
    vipRankId: input.vipRankId,
    months: input.months,
    description: `VIP purchase (${input.months} month)`,
    callbackUrl: input.callbackUrl,
  });
}

export async function createShopPayment(input: {
  userId: string;
  shopOrderId: string;
  callbackUrl: string;
}) {
  const order = await db.shopOrder.findUnique({ where: { id: input.shopOrderId } });
  if (!order || order.userId !== input.userId || order.status !== "PENDING") {
    return { success: false as const, error: "payments.invalidOrder" };
  }

  return createPayment({
    userId: input.userId,
    kind: "SHOP",
    amount: order.totalPrice,
    shopOrderId: order.id,
    description: `Order ${order.code}`,
    callbackUrl: input.callbackUrl,
  });
}

async function createPayment(input: {
  userId: string;
  kind: PaymentKind;
  amount: number;
  vipRankId?: string;
  months?: number;
  shopOrderId?: string;
  description: string;
  callbackUrl: string;
}) {
  // The amount is always computed server-side above from the VipRank/
  // ShopOrder rows — never trusted from the client. This is the direct
  // fix for the old app's hardcoded-charge-amount bug.
  const authority = `pending-${randomUUID()}`;
  const payment = await db.payment.create({
    data: {
      userId: input.userId,
      kind: input.kind,
      amount: input.amount,
      vipRankId: input.vipRankId,
      months: input.months,
      shopOrderId: input.shopOrderId,
      authority,
    },
  });

  try {
    const { authority: realAuthority, redirectUrl } = await requestZarinpalPayment({
      amountToman: input.amount,
      description: input.description,
      callbackUrl: input.callbackUrl,
    });

    await db.payment.update({
      where: { id: payment.id },
      data: { authority: realAuthority },
    });

    return { success: true as const, redirectUrl };
  } catch {
    await db.payment.update({
      where: { id: payment.id },
      data: { status: "FAILED" },
    });
    return { success: false as const, error: "payments.gatewayError" };
  }
}

export async function verifyAndFulfillPayment(authority: string) {
  const payment = await db.payment.findUnique({ where: { authority } });
  if (!payment) return { success: false as const, error: "payments.notFound" };

  // Idempotent: a user can land on the callback URL more than once
  // (double-click, browser back/forward, Zarinpal retry).
  if (payment.status === "VERIFIED") {
    return { success: true as const, kind: payment.kind };
  }

  const result = await verifyZarinpalPayment({
    authority: payment.authority,
    amountToman: payment.amount,
  });

  if (!result.verified) {
    await db.payment.update({ where: { id: payment.id }, data: { status: "FAILED" } });
    return { success: false as const, error: "payments.verificationFailed" };
  }

  await db.$transaction(async (tx) => {
    await tx.payment.update({
      where: { id: payment.id },
      data: { status: "VERIFIED", verifiedAt: new Date(), refId: result.refId },
    });

    if (payment.kind === "VIP" && payment.vipRankId && payment.months) {
      const user = await tx.user.findUnique({ where: { id: payment.userId } });
      const newExpiry = computeVipExpiry(user?.vipExpiresAt ?? null, payment.months);

      await tx.user.update({
        where: { id: payment.userId },
        data: { vipRankId: payment.vipRankId, vipExpiresAt: newExpiry },
      });
    }

    if (payment.kind === "SHOP" && payment.shopOrderId) {
      const order = await tx.shopOrder.findUnique({ where: { id: payment.shopOrderId } });
      if (order && order.status === "PENDING") {
        // Floor-checked decrement — never let inventory go negative even
        // under concurrent checkouts.
        const updated = await tx.shopProduct.updateMany({
          where: { id: order.productId, inventory: { gte: order.quantity } },
          data: { inventory: { decrement: order.quantity } },
        });

        await tx.shopOrder.update({
          where: { id: order.id },
          data: { status: updated.count > 0 ? "FULFILLED" : "PAID" },
        });
      }
    }
  });

  return { success: true as const, kind: payment.kind };
}
