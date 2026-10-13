import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, getLocale, setRequestLocale } from "next-intl/server";
import { Users, Eye } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/ui/status-badge";
import { getYoutuberBySlug } from "@/server/queries/youtubers";
import { ActivityList } from "@/components/channels/activity-list";
import { SocialLinks } from "@/components/channels/social-links";
import { GrowthChart } from "@/components/channels/growth-chart";
import { ChannelActions } from "@/components/channels/channel-actions";
import { formatCompactNumber } from "@/lib/format";
import { auth } from "@/server/auth";
import { db } from "@/server/db";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/channels/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const youtuber = await getYoutuberBySlug(slug);
  if (!youtuber) return {};

  return {
    alternates: pageAlternates(locale, `/channels/${slug}`),
    title: youtuber.title,
    description: youtuber.description ?? undefined,
    openGraph: {
      title: youtuber.title,
      description: youtuber.description ?? undefined,
      images: youtuber.bannerUrl
        ? [youtuber.bannerUrl]
        : youtuber.avatarUrl
          ? [youtuber.avatarUrl]
          : undefined,
    },
  };
}

export default async function ChannelPage({
  params,
}: PageProps<"/[locale]/channels/[slug]">) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const youtuber = await getYoutuberBySlug(slug);
  if (!youtuber) notFound();

  const session = await auth();
  const [favorite, rating] = session?.user
    ? await Promise.all([
        db.favorite.findUnique({
          where: {
            userId_youtuberId: { userId: session.user.id, youtuberId: youtuber.id },
          },
        }),
        db.rating.findUnique({
          where: {
            userId_youtuberId: { userId: session.user.id, youtuberId: youtuber.id },
          },
        }),
      ])
    : [null, null];

  const t = await getTranslations("Channel");
  const currentLocale = await getLocale();
  const categoryName =
    currentLocale === "fa" ? youtuber.category.nameFa : youtuber.category.nameEn;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col">
        <div className="relative h-36 w-full overflow-hidden rounded-xl bg-gradient-to-br from-primary/70 via-primary/40 to-neutral-900 sm:h-52">
          {youtuber.bannerUrl ? (
            <Image
              src={youtuber.bannerUrl}
              alt=""
              fill
              sizes="100vw"
              priority
              className="object-cover"
            />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          {youtuber.isTop ? (
            <span className="absolute end-3 top-3 rounded-full bg-primary px-2.5 py-1 text-xs font-semibold tracking-wide text-primary-foreground shadow-sm">
              TOP
            </span>
          ) : null}
        </div>

        <div className="flex flex-col gap-4 px-1 sm:flex-row sm:items-end sm:gap-6">
          <Avatar className="-mt-12 size-24 shrink-0 ring-4 ring-background sm:size-28">
            <AvatarImage src={youtuber.avatarUrl ?? undefined} alt={youtuber.title} />
            <AvatarFallback className="bg-primary/15 text-2xl font-semibold text-primary">
              {youtuber.title.slice(0, 2)}
            </AvatarFallback>
          </Avatar>

          <div className="flex flex-1 flex-col gap-2 pt-2">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-heading text-2xl font-semibold tracking-tight">
                {youtuber.title}
              </h1>
              {youtuber.isVip ? (
                <StatusBadge tone="vip" dot={false}>VIP</StatusBadge>
              ) : null}
              <Badge variant="outline">{categoryName}</Badge>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Users className="size-4" />
                {formatCompactNumber(youtuber.subscriberCount, currentLocale)}{" "}
                {t("subscribers")}
              </span>
              <span className="flex items-center gap-1">
                <Eye className="size-4" />
                {formatCompactNumber(youtuber.viewCount, currentLocale)}{" "}
                {t("views")}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3 px-1">
          {youtuber.description ? (
            <p className="max-w-2xl text-sm text-muted-foreground">
              {youtuber.description}
            </p>
          ) : null}
          <SocialLinks youtuber={youtuber} />
          <ChannelActions
            youtuberId={youtuber.id}
            isLoggedIn={Boolean(session?.user)}
            initialFavorited={Boolean(favorite)}
            initialRating={rating?.value ?? null}
            ratingUpCount={youtuber.ratingUpCount}
            ratingDownCount={youtuber.ratingDownCount}
          />
        </div>
      </div>

      <GrowthChart snapshots={youtuber.snapshots} />

      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-medium">{t("activity")}</h2>
        <ActivityList youtuberId={youtuber.id} activities={youtuber.activities} />
      </div>
    </div>
  );
}
