import Image from "next/image";
import { useTranslations, useLocale, useFormatter } from "next-intl";
import { Eye, ThumbsUp, MessageCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { TrackedLink } from "@/components/channels/tracked-link";
import { formatCompactNumber } from "@/lib/format";
import type { Activity } from "@/generated/prisma/client";

export function ActivityList({
  youtuberId,
  activities,
}: {
  youtuberId: string;
  activities: Activity[];
}) {
  const t = useTranslations("Channel");
  const locale = useLocale();
  const format = useFormatter();

  if (activities.length === 0) {
    return <p className="text-muted-foreground">{t("noActivity")}</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {activities.map((activity) => (
        <TrackedLink
          key={activity.id}
          href={`https://www.youtube.com/watch?v=${activity.videoId}`}
          youtuberId={youtuberId}
          type="VIDEO"
          activityId={activity.id}
        >
          <Card className="h-full transition-shadow hover:shadow-md">
            {activity.thumbnailUrl ? (
              <div className="relative aspect-video w-full">
                <Image
                  src={activity.thumbnailUrl}
                  alt={activity.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            ) : null}
            <CardContent className="flex flex-col gap-2">
              <h3 className="line-clamp-2 font-medium">{activity.title}</h3>
              <span className="text-xs text-muted-foreground">
                {format.dateTime(activity.publishedAt, { dateStyle: "medium" })}
              </span>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Eye className="size-3.5" />
                  {formatCompactNumber(activity.viewCount, locale)}
                </span>
                <span className="flex items-center gap-1">
                  <ThumbsUp className="size-3.5" />
                  {formatCompactNumber(activity.likeCount, locale)}
                </span>
                <span className="flex items-center gap-1">
                  <MessageCircle className="size-3.5" />
                  {formatCompactNumber(activity.commentCount, locale)}
                </span>
              </div>
            </CardContent>
          </Card>
        </TrackedLink>
      ))}
    </div>
  );
}
