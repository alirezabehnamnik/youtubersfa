import { Suspense } from "react";
import { getTranslations, getLocale } from "next-intl/server";
import { setRequestLocale } from "next-intl/server";
import { directorySearchParamsSchema } from "@/lib/validations/directory";
import {
  listYoutubers,
  listCategories,
  listGames,
  listTags,
} from "@/server/queries/youtubers";
import { YoutuberGrid } from "@/components/channels/youtuber-grid";
import { FilterBar } from "@/components/channels/filter-bar";
import { PaginationControl } from "@/components/channels/pagination-control";
import { Skeleton } from "@/components/ui/skeleton";

import { pageAlternates } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  return { alternates: pageAlternates(locale) };
}

export default async function HomePage({
  params,
  searchParams,
}: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);

  const rawParams = await searchParams;
  const parsed = directorySearchParamsSchema.parse({
    q: firstValue(rawParams.q),
    category: firstValue(rawParams.category),
    game: firstValue(rawParams.game),
    tag: firstValue(rawParams.tag),
    region: firstValue(rawParams.region),
    vip: firstValue(rawParams.vip),
    top: firstValue(rawParams.top),
    minSubs: firstValue(rawParams.minSubs),
    maxSubs: firstValue(rawParams.maxSubs),
    minViews: firstValue(rawParams.minViews),
    maxViews: firstValue(rawParams.maxViews),
    sort: firstValue(rawParams.sort),
    page: firstValue(rawParams.page),
  });

  const t = await getTranslations("Directory");
  const currentLocale = await getLocale();

  const [{ items, total, page, pageCount }, categories, games, tags] =
    await Promise.all([
      listYoutubers(parsed),
      listCategories(),
      listGames(),
      listTags(),
    ]);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{t("title")}</h1>
        <p className="text-muted-foreground">{t("description")}</p>
      </div>

      <Suspense fallback={<Skeleton className="h-10 w-full" />}>
        <FilterBar
          categories={categories.map((c) => ({
            slug: c.slug,
            label: currentLocale === "fa" ? c.nameFa : c.nameEn,
          }))}
          games={games.map((g) => ({ slug: g.slug, label: g.name }))}
          tags={tags.map((tg) => ({ slug: tg.slug, label: tg.name }))}
        />
      </Suspense>

      <p className="text-sm text-muted-foreground">
        {t("resultsCount", { count: total })}
      </p>

      <YoutuberGrid items={items} />

      <PaginationControl
        page={page}
        pageCount={pageCount}
        basePath="/"
        searchParams={rawParams as Record<string, string | undefined>}
      />
    </div>
  );
}

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}
