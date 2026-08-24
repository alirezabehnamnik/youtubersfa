"use server";

import { getLocale } from "next-intl/server";
import { auth } from "@/server/auth";
import { db } from "@/server/db";
import { createVipPayment, createShopPayment } from "@/server/payments/service";

function callbackUrl(locale: string) {
  return `${process.env.AUTH_URL}/api/payments/callback?locale=${locale}`;
}

export async function purchaseVip(vipRankId: string, months: 1 | 3) {
  const session = await auth();
  if (!session?.user) {
    return { success: false as const, error: "payments.loginRequired" };
  }

  const locale = await getLocale();
  return createVipPayment({
    userId: session.user.id,
    vipRankId,
    months,
    callbackUrl: callbackUrl(locale),
  });
}

export async function purchaseShopProduct(productId: string, quantity: number) {
  const session = await auth();
  if (!session?.user) {
    return { success: false as const, error: "payments.loginRequired" };
  }

  if (!Number.isInteger(quantity) || quantity < 1) {
    return { success: false as const, error: "payments.invalidQuantity" };
  }

  const product = await db.shopProduct.findUnique({ where: { id: productId } });
  if (!product || !product.enabled) {
    return { success: false as const, error: "payments.invalidOrder" };
  }
  if (quantity < product.minimumQty) {
    return { success: false as const, error: "payments.belowMinimumQty" };
  }
  if (product.inventory < quantity) {
    return { success: false as const, error: "payments.outOfStock" };
  }

  const totalPrice = product.price * quantity;
  const order = await db.shopOrder.create({
    data: {
      userId: session.user.id,
      productId: product.id,
      quantity,
      totalPrice,
      code: `ORD-${Date.now().toString(36).toUpperCase()}`,
    },
  });

  const locale = await getLocale();
  const result = await createShopPayment({
    userId: session.user.id,
    shopOrderId: order.id,
    callbackUrl: callbackUrl(locale),
  });

  if (!result.success) {
    await db.shopOrder.update({ where: { id: order.id }, data: { status: "CANCELLED" } });
  }

  return result;
}
