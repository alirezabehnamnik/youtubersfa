import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getTranslations, getLocale, setRequestLocale } from "next-intl/server";
import { directorySearchParamsSchema } from "@/lib/validations/directory";
import {
  listYoutubers,
  listCategories,
  listGames,
  listTags,
  getTagBySlug,
} from "@/server/queries/youtubers";
import { YoutuberGrid } from "@/components/channels/youtuber-grid";
import { FilterBar } from "@/components/channels/filter-bar";
import { PaginationControl } from "@/components/channels/pagination-control";
import { Skeleton } from "@/components/ui/skeleton";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/tags/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const tag = await getTagBySlug(slug);
  return tag ? { title: tag.name, description: locale === "fa" ? `کانال‌های یوتیوب درباره ${tag.name}` : `YouTube channels about ${tag.name}`, alternates: pageAlternates(locale, `/tags/${slug}`) } : {};
}

export default async function TagPage({
  params,
  searchParams,
}: PageProps<"/[locale]/tags/[slug]">) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const tag = await getTagBySlug(slug);
  if (!tag) notFound();

  const rawParams = await searchParams;
  const parsed = directorySearchParamsSchema.parse({
    q: firstValue(rawParams.q),
    category: firstValue(rawParams.category),
    game: firstValue(rawParams.game),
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
      listYoutubers({ ...parsed, tag: slug }),
      listCategories(),
      listGames(),
      listTags(),
    ]);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">{tag.name}</h1>

      <Suspense fallback={<Skeleton className="h-10 w-full" />}>
        <FilterBar
          categories={categories.map((c) => ({
            slug: c.slug,
            label: currentLocale === "fa" ? c.nameFa : c.nameEn,
          }))}
          games={games.map((g) => ({ slug: g.slug, label: g.name }))}
          tags={tags.map((tg) => ({ slug: tg.slug, label: tg.name }))}
          hide={["tag"]}
        />
      </Suspense>

      <p className="text-sm text-muted-foreground">
        {t("resultsCount", { count: total })}
      </p>

      <YoutuberGrid items={items} />

      <PaginationControl
        page={page}
        pageCount={pageCount}
        basePath={`/tags/${slug}`}
        searchParams={rawParams as Record<string, string | undefined>}
      />
    </div>
  );
}

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}
