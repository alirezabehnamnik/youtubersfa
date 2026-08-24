import { NextResponse } from "next/server";
import { db } from "@/server/db";
import { verifyAndFulfillPayment } from "@/server/payments/service";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const authority = url.searchParams.get("Authority");
  const status = url.searchParams.get("Status");
  const locale = url.searchParams.get("locale") ?? "fa";

  if (!authority) {
    return NextResponse.redirect(new URL(`/${locale}/dashboard?payment=error`, request.url));
  }

  if (status !== "OK") {
    await db.payment
      .update({ where: { authority }, data: { status: "CANCELLED" } })
      .catch(() => {});
    return NextResponse.redirect(
      new URL(`/${locale}/dashboard?payment=cancelled`, request.url),
    );
  }

  const result = await verifyAndFulfillPayment(authority);
  const destination = result.success && result.kind === "SHOP" ? "shop/orders" : "dashboard";

  return NextResponse.redirect(
    new URL(
      `/${locale}/${destination}?payment=${result.success ? "success" : "error"}`,
      request.url,
    ),
  );
}
