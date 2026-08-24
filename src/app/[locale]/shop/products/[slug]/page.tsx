import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { auth } from "@/server/auth";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/ui/status-badge";
import { getShopProductBySlug } from "@/server/queries/shop";
import { PurchaseProductForm } from "@/components/shop/purchase-product-form";

const LOW_STOCK_THRESHOLD = 5;

export default async function ShopProductPage({
  params,
}: PageProps<"/[locale]/shop/products/[slug]">) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const [t, session, product] = await Promise.all([
    getTranslations("Shop"),
    auth(),
    getShopProductBySlug(slug),
  ]);
  if (!product) notFound();

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{product.name}</h1>
        <p className="text-sm text-muted-foreground">
          {product.subCategory.category.name} / {product.subCategory.name}
        </p>
      </div>

      {product.description ? (
        <p className="text-muted-foreground">{product.description}</p>
      ) : null}

      {product.features.length > 0 ? (
        <div className="flex flex-col gap-2">
          {product.features.map((feature) => (
            <div key={feature.id} className="flex flex-wrap items-center gap-2 text-sm">
              <span className="font-medium">{feature.name}:</span>
              {feature.options.map((option) => (
                <Badge key={option.id} variant="outline">
                  {option.value}
                </Badge>
              ))}
            </div>
          ))}
        </div>
      ) : null}

      <div className="flex items-center justify-between rounded-lg border p-4">
        <span className="text-xl font-semibold text-primary">
          <span className="tabular-stat">{product.price.toLocaleString()}</span> {t("toman")}
        </span>
        {product.inventory <= 0 ? (
          <StatusBadge tone="destructive">{t("outOfStock")}</StatusBadge>
        ) : product.inventory <= LOW_STOCK_THRESHOLD ? (
          <StatusBadge tone="warning">
            {t("lowStock", { count: product.inventory })}
          </StatusBadge>
        ) : (
          <span className="text-sm text-muted-foreground">
            {t("inStock", { count: product.inventory })}
          </span>
        )}
      </div>

      {product.inventory > 0 ? (
        <PurchaseProductForm
          productId={product.id}
          minimumQty={product.minimumQty}
          isLoggedIn={Boolean(session?.user)}
        />
      ) : null}
    </div>
  );
}
