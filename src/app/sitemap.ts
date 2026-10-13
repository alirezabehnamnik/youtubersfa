import type { MetadataRoute } from "next";
import { db } from "@/server/db";
import { routing } from "@/i18n/routing";

import { publicSiteUrl } from "@/lib/seo";
const BASE_URL = publicSiteUrl;

// Queries the DB, so it must render per-request, not once at build time
// (which would also fail the Docker build — no real DATABASE_URL is
// available then, see docker/Dockerfile.web). New channels/categories
// show up in the sitemap immediately instead of only after a rebuild.
export const dynamic = "force-dynamic";

function localizedEntries(path: string, priority: number): MetadataRoute.Sitemap {
  return routing.locales.map((locale) => ({
    url: `${BASE_URL}/${locale}${path}`,
    priority,
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!BASE_URL) return [];
  const [youtubers, categories, games, tags] = await Promise.all([
    db.youtuber.findMany({ where: { enabled: true }, select: { slug: true, updatedAt: true } }),
    db.category.findMany({ where: { enabled: true }, select: { slug: true } }),
    db.game.findMany({ where: { enabled: true }, select: { slug: true } }),
    db.tag.findMany({ where: { enabled: true }, select: { slug: true } }),
  ]);

  return [
    ...localizedEntries("", 1),
    ...localizedEntries("/vip", 0.6),
    ...localizedEntries("/shop", 0.6),
    ...localizedEntries("/about", 0.5),
    ...categories.flatMap((c) => localizedEntries(`/categories/${c.slug}`, 0.7)),
    ...games.flatMap((g) => localizedEntries(`/games/${g.slug}`, 0.6)),
    ...tags.flatMap((t) => localizedEntries(`/tags/${t.slug}`, 0.5)),
    ...youtubers.flatMap((y) =>
      routing.locales.map((locale) => ({
        url: `${BASE_URL}/${locale}/channels/${y.slug}`,
        lastModified: y.updatedAt,
        priority: 0.8,
      })),
    ),
  ];
}
