import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { Users, Eye, Star } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/ui/status-badge";
import { formatCompactNumber } from "@/lib/format";
import type { Category, Youtuber } from "@/generated/prisma/client";

type YoutuberCardData = Youtuber & { category: Category };

export function YoutuberCard({ youtuber }: { youtuber: YoutuberCardData }) {
  const t = useTranslations("Directory");
  const locale = useLocale();
  const categoryName = locale === "fa" ? youtuber.category.nameFa : youtuber.category.nameEn;

  return (
    <Link
      href={`/channels/${youtuber.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl bg-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-8px_oklch(0.55_0.223_27_/_0.35)]"
    >
      <div className="relative h-24 w-full overflow-hidden bg-gradient-to-br from-primary/70 via-primary/40 to-neutral-900">
        {youtuber.bannerUrl ? (
          <Image
            src={youtuber.bannerUrl}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        {youtuber.isTop ? (
          <span className="absolute end-2 top-2 flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 text-[10px] font-semibold tracking-wide text-primary-foreground shadow-sm">
            <Star className="size-3 fill-current" />
            {t("top")}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-3 px-4 pt-0 pb-4">
        <Avatar className="-mt-8 size-16 shrink-0 ring-4 ring-card">
          <AvatarImage src={youtuber.avatarUrl ?? undefined} alt={youtuber.title} />
          <AvatarFallback className="bg-primary/15 font-semibold text-primary">
            {youtuber.title.slice(0, 2)}
          </AvatarFallback>
        </Avatar>

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex min-w-0 flex-col">
            <div className="flex min-w-0 items-center gap-1.5">
              <h3 className="truncate font-heading text-base font-semibold leading-snug">
                {youtuber.title}
              </h3>
              {youtuber.isVip ? (
                <StatusBadge tone="vip" dot={false} className="shrink-0">
                  VIP
                </StatusBadge>
              ) : null}
            </div>
            <span className="text-xs text-muted-foreground">{categoryName}</span>
          </div>

          <div className="mt-auto flex items-center gap-3 text-xs text-muted-foreground">
            <span className="tabular-stat flex items-center gap-1">
              <Users className="size-3.5" />
              {formatCompactNumber(youtuber.subscriberCount, locale)}
            </span>
            <span className="tabular-stat flex items-center gap-1">
              <Eye className="size-3.5" />
              {formatCompactNumber(youtuber.viewCount, locale)}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
