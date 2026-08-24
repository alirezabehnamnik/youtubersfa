import { getTranslations, setRequestLocale } from "next-intl/server";
import { db } from "@/server/db";
import { SimpleTaxonomyManager } from "@/components/admin/simple-taxonomy-manager";
import { saveTag, deleteTag } from "@/server/actions/admin/taxonomy";

export default async function AdminTagsPage({
  params,
}: PageProps<"/[locale]/admin/tags">) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("Admin");
  const tags = await db.tag.findMany({ orderBy: { name: "asc" } });

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">{t("tags")}</h1>
      <SimpleTaxonomyManager items={tags} onSave={saveTag} onDelete={deleteTag} />
    </div>
  );
}
