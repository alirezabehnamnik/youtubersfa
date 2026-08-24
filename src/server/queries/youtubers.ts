import { cache } from "react";
import { db } from "@/server/db";
import type { Prisma } from "@/generated/prisma/client";
import {
  DIRECTORY_PAGE_SIZE,
  type DirectorySearchParams,
} from "@/lib/validations/directory";

function buildOrderBy(
  sort: DirectorySearchParams["sort"],
): Prisma.YoutuberOrderByWithRelationInput[] {
  switch (sort) {
    case "subscribers":
      return [{ subscriberCount: "desc" }];
    case "newest":
      return [{ createdAt: "desc" }];
    case "top":
    default:
      return [{ isTop: "desc" }, { subscriberCount: "desc" }];
  }
}

export async function listYoutubers(params: DirectorySearchParams) {
  const subscriberCount: Prisma.IntFilter = {};
  if (params.minSubs !== undefined) subscriberCount.gte = params.minSubs;
  if (params.maxSubs !== undefined) subscriberCount.lte = params.maxSubs;

  const viewCount: Prisma.BigIntFilter = {};
  if (params.minViews !== undefined) viewCount.gte = BigInt(params.minViews);
  if (params.maxViews !== undefined) viewCount.lte = BigInt(params.maxViews);

  const where: Prisma.YoutuberWhereInput = {
    enabled: true,
    ...(params.q
      ? { title: { contains: params.q, mode: "insensitive" } }
      : {}),
    ...(params.category ? { category: { slug: params.category } } : {}),
    ...(params.game
      ? { games: { some: { game: { slug: { in: params.game.split(",") } } } } }
      : {}),
    ...(params.tag
      ? { tags: { some: { tag: { slug: { in: params.tag.split(",") } } } } }
      : {}),
    ...(params.region ? { region: params.region } : {}),
    ...(params.vip ? { isVip: true } : {}),
    ...(params.top ? { isTop: true } : {}),
    ...(Object.keys(subscriberCount).length ? { subscriberCount } : {}),
    ...(Object.keys(viewCount).length ? { viewCount } : {}),
  };

  const skip = (params.page - 1) * DIRECTORY_PAGE_SIZE;

  const [items, total] = await Promise.all([
    db.youtuber.findMany({
      where,
      orderBy: buildOrderBy(params.sort),
      skip,
      take: DIRECTORY_PAGE_SIZE,
      include: { category: true, tags: { include: { tag: true } } },
    }),
    db.youtuber.count({ where }),
  ]);

  return {
    items,
    total,
    page: params.page,
    pageCount: Math.max(1, Math.ceil(total / DIRECTORY_PAGE_SIZE)),
  };
}

// Wrapped in React's cache() so generateMetadata and the page component
// (which both need this) share one DB query per request instead of two.
export const getYoutuberBySlug = cache(async (slug: string) => {
  return db.youtuber.findUnique({
    where: { slug, enabled: true },
    include: {
      category: true,
      games: { include: { game: true } },
      tags: { include: { tag: true } },
      activities: { orderBy: { publishedAt: "desc" }, take: 12 },
      snapshots: { orderBy: { capturedAt: "asc" } },
    },
  });
});

export async function listCategories() {
  return db.category.findMany({
    where: { enabled: true },
    orderBy: { nameEn: "asc" },
  });
}

export const getCategoryBySlug = cache(async (slug: string) => {
  return db.category.findUnique({ where: { slug, enabled: true } });
});

export async function listGames() {
  return db.game.findMany({
    where: { enabled: true },
    orderBy: { name: "asc" },
  });
}

export const getGameBySlug = cache(async (slug: string) => {
  return db.game.findUnique({ where: { slug, enabled: true } });
});

export async function listTags() {
  return db.tag.findMany({
    where: { enabled: true },
    orderBy: { name: "asc" },
  });
}

export const getTagBySlug = cache(async (slug: string) => {
  return db.tag.findUnique({ where: { slug, enabled: true } });
});
