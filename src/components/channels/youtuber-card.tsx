import { useTranslations, useLocale } from "next-intl";
import { Users, Eye, Star } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatCompactNumber } from "@/lib/format";
import type { Category, Youtuber } from "@/generated/prisma/client";

type YoutuberCardData = Youtuber & { category: Category };

export function YoutuberCard({ youtuber }: { youtuber: YoutuberCardData }) {
  const t = useTranslations("Directory");
  const locale = useLocale();
  const categoryName = locale === "fa" ? youtuber.category.nameFa : youtuber.category.nameEn;

  return (
    <Link href={`/channels/${youtuber.slug}`}>
      <Card className="h-full transition-shadow hover:shadow-md">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Avatar className="size-12">
              <AvatarImage src={youtuber.avatarUrl ?? undefined} alt={youtuber.title} />
              <AvatarFallback>{youtuber.title.slice(0, 2)}</AvatarFallback>
            </Avatar>
            <div className="flex min-w-0 flex-1 flex-col">
              <CardTitle className="truncate">{youtuber.title}</CardTitle>
              <span className="text-xs text-muted-foreground">{categoryName}</span>
            </div>
            {youtuber.isVip ? (
              <Badge variant="default" className="shrink-0">
                VIP
              </Badge>
            ) : null}
          </div>
        </CardHeader>
        <CardContent className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Users className="size-4" />
            {formatCompactNumber(youtuber.subscriberCount, locale)}
          </span>
          <span className="flex items-center gap-1">
            <Eye className="size-4" />
            {formatCompactNumber(youtuber.viewCount, locale)}
          </span>
          {youtuber.isTop ? (
            <span className="flex items-center gap-1 text-primary">
              <Star className="size-4" />
              {t("top")}
            </span>
          ) : null}
        </CardContent>
      </Card>
    </Link>
  );
}
