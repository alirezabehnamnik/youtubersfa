import { getTranslations, setRequestLocale } from "next-intl/server";
import { Plus } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { db } from "@/server/db";
import { ShopProductDeleteButton } from "@/components/admin/shop-product-delete-button";

export default async function AdminShopProductsPage({
  params,
}: PageProps<"/[locale]/admin/shop/products">) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("Admin");
  const products = await db.shopProduct.findMany({
    orderBy: { createdAt: "desc" },
    include: { subCategory: true },
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">{t("shopProducts")}</h1>
        <Link href="/admin/shop/products/new" className={buttonVariants({ size: "sm" })}>
          <Plus className="size-4" />
          {t("addNew")}
        </Link>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t("name")}</TableHead>
            <TableHead>{t("subCategory")}</TableHead>
            <TableHead>{t("price")}</TableHead>
            <TableHead>{t("inventory")}</TableHead>
            <TableHead>{t("enabled")}</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id}>
              <TableCell>{product.name}</TableCell>
              <TableCell>{product.subCategory.name}</TableCell>
              <TableCell>{product.price.toLocaleString()}</TableCell>
              <TableCell>{product.inventory}</TableCell>
              <TableCell>
                <StatusBadge tone={product.enabled ? "success" : "muted"}>
                  {product.enabled ? t("yes") : t("no")}
                </StatusBadge>
              </TableCell>
              <TableCell className="flex justify-end gap-1">
                <Link
                  href={`/admin/shop/products/${product.id}`}
                  className={buttonVariants({ variant: "ghost", size: "sm" })}
                >
                  {t("edit")}
                </Link>
                <ShopProductDeleteButton id={product.id} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
