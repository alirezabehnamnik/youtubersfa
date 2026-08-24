import { getTranslations, setRequestLocale } from "next-intl/server";
import { db } from "@/server/db";
import { SimpleTaxonomyManager } from "@/components/admin/simple-taxonomy-manager";
import { saveDepartment, deleteDepartment } from "@/server/actions/admin/departments";

export default async function AdminDepartmentsPage({
  params,
}: PageProps<"/[locale]/admin/departments">) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("Admin");
  const departments = await db.department.findMany({ orderBy: { name: "asc" } });

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">{t("departments")}</h1>
      <SimpleTaxonomyManager
        items={departments}
        onSave={saveDepartment}
        onDelete={deleteDepartment}
      />
    </div>
  );
}
