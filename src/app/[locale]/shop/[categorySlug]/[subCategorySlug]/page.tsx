import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { StatusBadge } from "@/components/ui/status-badge";
import { getShopSubCategoryBySlug } from "@/server/queries/shop";

const LOW_STOCK_THRESHOLD = 5;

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
          <Link
            key={product.id}
            href={`/shop/products/${product.slug}`}
            className="flex flex-col gap-3 rounded-xl bg-card p-4 ring-1 ring-foreground/10 transition-all duration-200 hover:-translate-y-0.5 hover:ring-primary/40"
          >
            <h3 className="font-heading font-semibold">{product.name}</h3>
            <div className="mt-auto flex items-center justify-between">
              <span className="font-semibold text-primary">
                <span className="tabular-stat">{product.price.toLocaleString()}</span>{" "}
                {t("toman")}
              </span>
              {product.inventory <= 0 ? (
                <StatusBadge tone="destructive">{t("outOfStock")}</StatusBadge>
              ) : product.inventory <= LOW_STOCK_THRESHOLD ? (
                <StatusBadge tone="warning">
                  {t("lowStock", { count: product.inventory })}
                </StatusBadge>
              ) : null}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
