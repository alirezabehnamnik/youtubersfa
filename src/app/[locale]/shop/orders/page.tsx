import { getTranslations, setRequestLocale } from "next-intl/server";
import { auth } from "@/server/auth";
import { db } from "@/server/db";
import { redirect } from "@/i18n/navigation";
import { StatusBadge } from "@/components/ui/status-badge";
import { ORDER_STATUS_TONE } from "@/lib/status-tones";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default async function ShopOrdersPage({
  params,
  searchParams,
}: PageProps<"/[locale]/shop/orders">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { payment } = await searchParams;

  const [t, session] = await Promise.all([getTranslations("Shop"), auth()]);
  if (!session?.user) {
    redirect({ href: "/login", locale });
    return;
  }

  const orders = await db.shopOrder.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    include: { product: true },
  });

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">{t("myOrders")}</h1>

      {payment === "success" ? (
        <p className="text-sm text-primary">{t("paymentSuccess")}</p>
      ) : null}
      {payment === "error" ? (
        <p className="text-sm text-destructive">{t("paymentError")}</p>
      ) : null}

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t("orderCode")}</TableHead>
            <TableHead>{t("product")}</TableHead>
            <TableHead>{t("quantity")}</TableHead>
            <TableHead>{t("total")}</TableHead>
            <TableHead>{t("status")}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id}>
              <TableCell className="font-mono text-xs">{order.code}</TableCell>
              <TableCell>{order.product.name}</TableCell>
              <TableCell>{order.quantity}</TableCell>
              <TableCell>
                <span className="tabular-stat">{order.totalPrice.toLocaleString()}</span>{" "}
                {t("toman")}
              </TableCell>
              <TableCell>
                <StatusBadge tone={ORDER_STATUS_TONE[order.status]}>
                  {t(`orderStatus${order.status}`)}
                </StatusBadge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
