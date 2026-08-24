import { getTranslations, setRequestLocale } from "next-intl/server";
import { auth } from "@/server/auth";
import { db } from "@/server/db";
import { YoutuberGrid } from "@/components/channels/youtuber-grid";

export default async function FavoritesPage({
  params,
}: PageProps<"/[locale]/dashboard/favorites">) {
  const { locale } = await params;
  setRequestLocale(locale);

  const session = await auth();
  const t = await getTranslations("Dashboard");

  const favorites = await db.favorite.findMany({
    where: { userId: session!.user.id },
    orderBy: { createdAt: "desc" },
    include: {
      youtuber: { include: { category: true, tags: { include: { tag: true } } } },
    },
  });

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">{t("favorites")}</h1>
      <YoutuberGrid items={favorites.map((f) => f.youtuber)} />
    </div>
  );
}
