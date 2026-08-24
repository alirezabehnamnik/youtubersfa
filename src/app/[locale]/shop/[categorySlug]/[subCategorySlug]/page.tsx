import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getShopSubCategoryBySlug } from "@/server/queries/shop";

export default async function ShopSubCategoryPage({
  params,
}: PageProps<"/[locale]/shop/[categorySlug]/[subCategorySlug]">) {
  const { locale, subCategorySlug } = await params;
  setRequestLocale(locale);

  const [t, subCategory] = await Promise.all([
    getTranslations("Shop"),
    getShopSubCategoryBySlug(subCategorySlug),
  ]);
  if (!subCategory) notFound();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">{subCategory.name}</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {subCategory.products.map((product) => (
          <Link key={product.id} href={`/shop/products/${product.slug}`}>
            <Card className="h-full transition-shadow hover:shadow-md">
              <CardHeader>
                <CardTitle>{product.name}</CardTitle>
              </CardHeader>
              <CardContent className="flex items-center justify-between">
                <span className="font-semibold">
                  {product.price.toLocaleString()} {t("toman")}
                </span>
                {product.inventory <= 0 ? (
                  <Badge variant="destructive">{t("outOfStock")}</Badge>
                ) : null}
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
