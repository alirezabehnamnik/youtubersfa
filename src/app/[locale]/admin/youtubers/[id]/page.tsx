import { notFound } from "next/navigation";
import { getTranslations, getLocale, setRequestLocale } from "next-intl/server";
import { listCategories, listGames, listTags } from "@/server/queries/youtubers";
import { getYoutuberForEdit } from "@/server/queries/admin";
import { YoutuberForm } from "@/components/admin/youtuber-form";

export default async function EditYoutuberPage({
  params,
}: PageProps<"/[locale]/admin/youtubers/[id]">) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  const youtuber = await getYoutuberForEdit(id);
  if (!youtuber) notFound();

  const [t, currentLocale, categories, games, tags] = await Promise.all([
    getTranslations("Admin"),
    getLocale(),
    listCategories(),
    listGames(),
    listTags(),
  ]);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">{t("edit")}</h1>
      <YoutuberForm
        defaultValues={{
          id: youtuber.id,
          slug: youtuber.slug,
          title: youtuber.title,
          avatarUrl: youtuber.avatarUrl ?? "",
          bannerUrl: youtuber.bannerUrl ?? "",
          channelId: youtuber.channelId,
          description: youtuber.description ?? "",
          subscriberCount: youtuber.subscriberCount,
          viewCount: Number(youtuber.viewCount),
          categoryId: youtuber.categoryId,
          region: youtuber.region,
          isTop: youtuber.isTop,
          isVip: youtuber.isVip,
          enabled: youtuber.enabled,
          twitchUrl: youtuber.twitchUrl ?? "",
          aparatUrl: youtuber.aparatUrl ?? "",
          instagramUrl: youtuber.instagramUrl ?? "",
          twitterUrl: youtuber.twitterUrl ?? "",
          gameIds: youtuber.games.map((g) => g.gameId),
          tagIds: youtuber.tags.map((t) => t.tagId),
        }}
        categories={categories.map((c) => ({
          id: c.id,
          label: currentLocale === "fa" ? c.nameFa : c.nameEn,
        }))}
        games={games.map((g) => ({ id: g.id, label: g.name }))}
        tags={tags.map((tg) => ({ id: tg.id, label: tg.name }))}
      />
    </div>
  );
}
