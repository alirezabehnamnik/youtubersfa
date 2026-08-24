import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, getLocale, setRequestLocale } from "next-intl/server";
import { Users, Eye } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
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
  const { slug } = await params;
  const youtuber = await getYoutuberBySlug(slug);
  if (!youtuber) return {};

  return {
    title: youtuber.title,
    description: youtuber.description ?? undefined,
    openGraph: {
      title: youtuber.title,
      description: youtuber.description ?? undefined,
      images: youtuber.avatarUrl ? [youtuber.avatarUrl] : undefined,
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
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <Avatar size="lg" className="size-20">
          <AvatarImage src={youtuber.avatarUrl ?? undefined} alt={youtuber.title} />
          <AvatarFallback>{youtuber.title.slice(0, 2)}</AvatarFallback>
        </Avatar>
        <div className="flex flex-1 flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-semibold tracking-tight">
              {youtuber.title}
            </h1>
            {youtuber.isVip ? <Badge>VIP</Badge> : null}
          </div>
          <Badge variant="outline" className="w-fit">
            {categoryName}
          </Badge>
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
