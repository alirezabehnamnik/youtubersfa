import { getTranslations, setRequestLocale } from "next-intl/server";
import { db } from "@/server/db";
import { ShopSubCategoryManager } from "@/components/admin/shop-subcategory-manager";

export default async function AdminShopSubCategoriesPage({
  params,
}: PageProps<"/[locale]/admin/shop/sub-categories">) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("Admin");
  const [subCategories, categories] = await Promise.all([
    db.shopSubCategory.findMany({
      orderBy: { name: "asc" },
      include: { category: true },
    }),
    db.shopCategory.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">{t("shopSubCategories")}</h1>
      <ShopSubCategoryManager items={subCategories} categories={categories} />
    </div>
  );
}
