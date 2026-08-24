import { getTranslations, setRequestLocale } from "next-intl/server";
import { db } from "@/server/db";
import { ShopProductForm } from "@/components/admin/shop-product-form";

export default async function NewShopProductPage({
  params,
}: PageProps<"/[locale]/admin/shop/products/new">) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, subCategories] = await Promise.all([
    getTranslations("Admin"),
    db.shopSubCategory.findMany({ orderBy: { name: "asc" }, include: { category: true } }),
  ]);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">{t("addNew")}</h1>
      <ShopProductForm
        defaultValues={{
          slug: "",
          name: "",
          code: "",
          inventory: 0,
          price: 0,
          description: "",
          minimumQty: 1,
          subCategoryId: "",
          enabled: true,
        }}
        subCategories={subCategories.map((s) => ({
          id: s.id,
          label: `${s.category.name} / ${s.name}`,
        }))}
      />
    </div>
  );
}
