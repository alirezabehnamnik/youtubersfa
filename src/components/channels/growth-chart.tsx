import { useTranslations } from "next-intl";
import type { ChannelStatSnapshot } from "@/generated/prisma/client";

const WIDTH = 480;
const HEIGHT = 120;
const PADDING = 8;

export function GrowthChart({
  snapshots,
}: {
  snapshots: ChannelStatSnapshot[];
}) {
  const t = useTranslations("Channel");

  if (snapshots.length < 2) return null;

  const values = snapshots.map((s) => s.subscriberCount);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const points = snapshots.map((s, i) => {
    const x =
      PADDING + (i / (snapshots.length - 1)) * (WIDTH - PADDING * 2);
    const y =
      HEIGHT -
      PADDING -
      ((s.subscriberCount - min) / range) * (HEIGHT - PADDING * 2);
    return `${x},${y}`;
  });

  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-sm font-medium text-muted-foreground">
        {t("growth")}
      </h2>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="h-24 w-full text-primary"
        preserveAspectRatio="none"
        role="img"
        aria-label={t("growth")}
      >
        <polyline
          points={points.join(" ")}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
