import { getTranslations, setRequestLocale } from "next-intl/server";
import { db } from "@/server/db";
import { SimpleTaxonomyManager } from "@/components/admin/simple-taxonomy-manager";
import { saveGame, deleteGame } from "@/server/actions/admin/taxonomy";

export default async function AdminGamesPage({
  params,
}: PageProps<"/[locale]/admin/games">) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("Admin");
  const games = await db.game.findMany({ orderBy: { name: "asc" } });

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">{t("games")}</h1>
      <SimpleTaxonomyManager items={games} onSave={saveGame} onDelete={deleteGame} />
    </div>
  );
}
