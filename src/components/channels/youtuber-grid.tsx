import { useTranslations } from "next-intl";
import { SearchX } from "lucide-react";
import { YoutuberCard } from "@/components/channels/youtuber-card";
import { EmptyState } from "@/components/ui/empty-state";
import type { Category, Youtuber } from "@/generated/prisma/client";

type YoutuberCardData = Youtuber & { category: Category };

export function YoutuberGrid({ items }: { items: YoutuberCardData[] }) {
  const t = useTranslations("Directory");

  if (items.length === 0) {
    return <EmptyState icon={SearchX} title={t("empty")} />;
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
      {items.map((youtuber) => (
        <YoutuberCard key={youtuber.id} youtuber={youtuber} />
      ))}
    </div>
  );
}
