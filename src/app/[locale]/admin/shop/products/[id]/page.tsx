import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { db } from "@/server/db";
import { ShopProductForm } from "@/components/admin/shop-product-form";

export default async function EditShopProductPage({
  params,
}: PageProps<"/[locale]/admin/shop/products/[id]">) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  const product = await db.shopProduct.findUnique({ where: { id } });
  if (!product) notFound();

  const [t, subCategories] = await Promise.all([
    getTranslations("Admin"),
    db.shopSubCategory.findMany({ orderBy: { name: "asc" }, include: { category: true } }),
  ]);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">{t("edit")}</h1>
      <ShopProductForm
        defaultValues={{
          id: product.id,
          slug: product.slug,
          name: product.name,
          code: product.code,
          inventory: product.inventory,
          price: product.price,
          description: product.description ?? "",
          minimumQty: product.minimumQty,
          subCategoryId: product.subCategoryId,
          enabled: product.enabled,
        }}
        subCategories={subCategories.map((s) => ({
          id: s.id,
          label: `${s.category.name} / ${s.name}`,
        }))}
      />
    </div>
  );
}
