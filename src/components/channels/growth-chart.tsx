"use client";

import { useMemo, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { cn } from "@/lib/utils";
import { formatCompactNumber } from "@/lib/format";
import type { ChannelStatSnapshot } from "@/generated/prisma/client";

const WIDTH = 480;
const HEIGHT = 140;
const PADDING = 8;

const RANGES = [
  { key: "range7d", days: 7 },
  { key: "range30d", days: 30 },
  { key: "range90d", days: 90 },
  { key: "range1y", days: 365 },
  { key: "rangeAll", days: null },
] as const;

export function GrowthChart({
  snapshots,
}: {
  snapshots: ChannelStatSnapshot[];
}) {
  const t = useTranslations("Channel");
  const locale = useLocale();
  const [range, setRange] = useState<(typeof RANGES)[number]["days"]>(30);

  const filtered = useMemo(() => {
    if (range === null || snapshots.length === 0) return snapshots;
    const latest = new Date(snapshots[snapshots.length - 1]!.capturedAt).getTime();
    const cutoff = latest - range * 24 * 60 * 60 * 1000;
    const inRange = snapshots.filter((s) => new Date(s.capturedAt).getTime() >= cutoff);
    return inRange.length >= 2 ? inRange : snapshots.slice(-2);
  }, [snapshots, range]);

  if (snapshots.length < 2) return null;

  const values = filtered.map((s) => s.subscriberCount);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const valueRange = max - min || 1;

  const points = filtered.map((s, i) => {
    const x = PADDING + (i / (filtered.length - 1)) * (WIDTH - PADDING * 2);
    const y =
      HEIGHT - PADDING - ((s.subscriberCount - min) / valueRange) * (HEIGHT - PADDING * 2);
    return { x, y };
  });

  const linePoints = points.map((p) => `${p.x},${p.y}`).join(" ");
  const areaPoints = `${PADDING},${HEIGHT - PADDING} ${linePoints} ${WIDTH - PADDING},${HEIGHT - PADDING}`;

  const current = values[values.length - 1]!;
  const first = values[0]!;
  const growthPct = first === 0 ? 0 : ((current - first) / first) * 100;
  const isPositive = growthPct >= 0;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <h2 className="text-sm font-medium text-muted-foreground">{t("growth")}</h2>
          <div className="flex items-baseline gap-2">
            <span className="tabular-stat font-heading text-2xl font-semibold">
              {formatCompactNumber(current, locale)}
            </span>
            <span
              className={cn(
                "tabular-stat text-sm font-medium",
                isPositive ? "text-success" : "text-destructive",
              )}
            >
              {isPositive ? "+" : ""}
              {growthPct.toFixed(1)}%
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1 rounded-full bg-muted p-1">
          {RANGES.map((r) => (
            <button
              key={r.key}
              type="button"
              onClick={() => setRange(r.days)}
              className={cn(
                "rounded-full px-2.5 py-1 text-xs font-medium transition-colors",
                range === r.days
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t(r.key)}
            </button>
          ))}
        </div>
      </div>

      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className={cn("h-28 w-full", isPositive ? "text-success" : "text-destructive")}
        preserveAspectRatio="none"
        role="img"
        aria-label={t("growth")}
      >
        <defs>
          <linearGradient id="growth-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.25" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points={areaPoints} fill="url(#growth-fill)" stroke="none" />
        <polyline
          points={linePoints}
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
