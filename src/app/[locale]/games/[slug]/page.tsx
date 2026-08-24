import { notFound } from "next/navigation";
import { getTranslations, getLocale, setRequestLocale } from "next-intl/server";
import { directorySearchParamsSchema } from "@/lib/validations/directory";
import {
  listYoutubers,
  listCategories,
  listGames,
  listTags,
  getGameBySlug,
} from "@/server/queries/youtubers";
import { YoutuberGrid } from "@/components/channels/youtuber-grid";
import { FilterBar } from "@/components/channels/filter-bar";
import { PaginationControl } from "@/components/channels/pagination-control";

export default async function GamePage({
  params,
  searchParams,
}: PageProps<"/[locale]/games/[slug]">) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const game = await getGameBySlug(slug);
  if (!game) notFound();

  const rawParams = await searchParams;
  const parsed = directorySearchParamsSchema.parse({
    q: firstValue(rawParams.q),
    category: firstValue(rawParams.category),
    tag: firstValue(rawParams.tag),
    sort: firstValue(rawParams.sort),
    page: firstValue(rawParams.page),
  });

  const t = await getTranslations("Directory");
  const currentLocale = await getLocale();

  const [{ items, total, page, pageCount }, categories, games, tags] =
    await Promise.all([
      listYoutubers({ ...parsed, game: slug }),
      listCategories(),
      listGames(),
      listTags(),
    ]);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">{game.name}</h1>

      <FilterBar
        categories={categories.map((c) => ({
          slug: c.slug,
          label: currentLocale === "fa" ? c.nameFa : c.nameEn,
        }))}
        games={games.map((g) => ({ slug: g.slug, label: g.name }))}
        tags={tags.map((tg) => ({ slug: tg.slug, label: tg.name }))}
        hide={["game"]}
      />

      <p className="text-sm text-muted-foreground">
        {t("resultsCount", { count: total })}
      </p>

      <YoutuberGrid items={items} />

      <PaginationControl
        page={page}
        pageCount={pageCount}
        basePath={`/games/${slug}`}
        searchParams={rawParams as Record<string, string | undefined>}
      />
    </div>
  );
}

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}
