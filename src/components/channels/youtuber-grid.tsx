import { useTranslations } from "next-intl";
import { YoutuberCard } from "@/components/channels/youtuber-card";
import type { Category, Youtuber } from "@/generated/prisma/client";

type YoutuberCardData = Youtuber & { category: Category };

export function YoutuberGrid({ items }: { items: YoutuberCardData[] }) {
  const t = useTranslations("Directory");

  if (items.length === 0) {
    return (
      <p className="py-16 text-center text-muted-foreground">
        {t("empty")}
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((youtuber) => (
        <YoutuberCard key={youtuber.id} youtuber={youtuber} />
      ))}
    </div>
  );
}
