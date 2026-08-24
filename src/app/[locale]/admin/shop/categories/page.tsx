import { getTranslations, setRequestLocale } from "next-intl/server";
import { db } from "@/server/db";
import { SimpleTaxonomyManager } from "@/components/admin/simple-taxonomy-manager";
import { saveShopCategory, deleteShopCategory } from "@/server/actions/admin/shop";

export default async function AdminShopCategoriesPage({
  params,
}: PageProps<"/[locale]/admin/shop/categories">) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("Admin");
  const categories = await db.shopCategory.findMany({ orderBy: { name: "asc" } });

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">{t("shopCategories")}</h1>
      <SimpleTaxonomyManager
        items={categories}
        onSave={saveShopCategory}
        onDelete={deleteShopCategory}
      />
    </div>
  );
}
