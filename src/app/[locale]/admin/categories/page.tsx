import { getTranslations, setRequestLocale } from "next-intl/server";
import { db } from "@/server/db";
import { CategoryManager } from "@/components/admin/category-manager";

export default async function AdminCategoriesPage({
  params,
}: PageProps<"/[locale]/admin/categories">) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("Admin");
  const categories = await db.category.findMany({ orderBy: { nameEn: "asc" } });

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">{t("categories")}</h1>
      <CategoryManager items={categories} />
    </div>
  );
}
