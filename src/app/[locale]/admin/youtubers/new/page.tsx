import { getTranslations, getLocale, setRequestLocale } from "next-intl/server";
import { listCategories, listGames, listTags } from "@/server/queries/youtubers";
import { YoutuberForm } from "@/components/admin/youtuber-form";

export default async function NewYoutuberPage({
  params,
}: PageProps<"/[locale]/admin/youtubers/new">) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, currentLocale, categories, games, tags] = await Promise.all([
    getTranslations("Admin"),
    getLocale(),
    listCategories(),
    listGames(),
    listTags(),
  ]);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">{t("addNew")}</h1>
      <YoutuberForm
        defaultValues={{
          slug: "",
          title: "",
          avatarUrl: "",
          bannerUrl: "",
          channelId: "",
          description: "",
          subscriberCount: 0,
          viewCount: 0,
          categoryId: "",
          region: "IRAN",
          isTop: false,
          isVip: false,
          enabled: true,
          twitchUrl: "",
          aparatUrl: "",
          instagramUrl: "",
          twitterUrl: "",
          gameIds: [],
          tagIds: [],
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
