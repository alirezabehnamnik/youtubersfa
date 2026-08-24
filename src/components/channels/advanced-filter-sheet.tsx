"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import type { ReadonlyURLSearchParams } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

type Option = { slug: string; label: string };

const ADVANCED_KEYS = [
  "region",
  "vip",
  "top",
  "minSubs",
  "maxSubs",
  "minViews",
  "maxViews",
] as const;

export function AdvancedFilterSheet({
  games,
  tags,
  hide = [],
  searchParams,
  updateParams,
}: {
  games: Option[];
  tags: Option[];
  hide?: ("game" | "tag")[];
  searchParams: ReadonlyURLSearchParams;
  updateParams: (updates: Record<string, string | null>) => void;
}) {
  const t = useTranslations("Directory");

  const selectedGames = new Set(
    (searchParams.get("game") ?? "").split(",").filter(Boolean),
  );
  const selectedTags = new Set(
    (searchParams.get("tag") ?? "").split(",").filter(Boolean),
  );
  const region = searchParams.get("region") ?? "";
  const vipOnly = searchParams.get("vip") === "1";
  const topOnly = searchParams.get("top") === "1";

  const [minSubs, setMinSubs] = useState(searchParams.get("minSubs") ?? "");
  const [maxSubs, setMaxSubs] = useState(searchParams.get("maxSubs") ?? "");
  const [minViews, setMinViews] = useState(searchParams.get("minViews") ?? "");
  const [maxViews, setMaxViews] = useState(searchParams.get("maxViews") ?? "");

  const activeCount = ADVANCED_KEYS.filter((key) => searchParams.get(key)).length;

  function toggleMulti(param: "game" | "tag", set: Set<string>, slug: string) {
    const next = new Set(set);
    if (next.has(slug)) next.delete(slug);
    else next.add(slug);
    updateParams({ [param]: next.size ? [...next].join(",") : null });
  }

  function applyRanges() {
    updateParams({
      minSubs: minSubs || null,
      maxSubs: maxSubs || null,
      minViews: minViews || null,
      maxViews: maxViews || null,
    });
  }

  function resetAll() {
    setMinSubs("");
    setMaxSubs("");
    setMinViews("");
    setMaxViews("");
    updateParams({
      region: null,
      vip: null,
      top: null,
      minSubs: null,
      maxSubs: null,
      minViews: null,
      maxViews: null,
      game: null,
      tag: null,
    });
  }

  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button
            variant="outline"
            className={cn(
              "h-11 rounded-full px-3.5",
              activeCount > 0 && "border-primary/50 text-primary",
            )}
          />
        }
      >
        <SlidersHorizontal className="size-4" />
        {t("advancedFilters")}
        {activeCount > 0 ? (
          <span className="ms-1 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
            {activeCount}
          </span>
        ) : null}
      </SheetTrigger>
      <SheetContent side="end" className="w-full max-w-sm gap-6 overflow-y-auto">
        <SheetHeader>
          <SheetTitle>{t("advancedFilters")}</SheetTitle>
        </SheetHeader>

        <div className="flex flex-col gap-2">
          <Label>{t("region")}</Label>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { value: "", label: t("allRegions") },
                { value: "IRAN", label: t("regionIran") },
                { value: "GLOBAL", label: t("regionGlobal") },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value || "all"}
                type="button"
                onClick={() => updateParams({ region: opt.value || null })}
                className={cn(
                  buttonVariants({
                    variant: region === opt.value ? "outline" : "ghost",
                    size: "sm",
                  }),
                  "rounded-full",
                  region === opt.value && "border-primary/50 text-primary",
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="flex items-center gap-2 text-sm">
            <Checkbox
              checked={vipOnly}
              onCheckedChange={(checked) => updateParams({ vip: checked ? "1" : null })}
            />
            {t("vipOnly")}
          </label>
          <label className="flex items-center gap-2 text-sm">
            <Checkbox
              checked={topOnly}
              onCheckedChange={(checked) => updateParams({ top: checked ? "1" : null })}
            />
            {t("topOnly")}
          </label>
        </div>

        <div className="flex flex-col gap-2">
          <Label>{t("subscribers")}</Label>
          <div className="flex items-center gap-2">
            <Input
              type="number"
              min={0}
              placeholder={t("min")}
              value={minSubs}
              onChange={(e) => setMinSubs(e.target.value)}
            />
            <Input
              type="number"
              min={0}
              placeholder={t("max")}
              value={maxSubs}
              onChange={(e) => setMaxSubs(e.target.value)}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Label>{t("views")}</Label>
          <div className="flex items-center gap-2">
            <Input
              type="number"
              min={0}
              placeholder={t("min")}
              value={minViews}
              onChange={(e) => setMinViews(e.target.value)}
            />
            <Input
              type="number"
              min={0}
              placeholder={t("max")}
              value={maxViews}
              onChange={(e) => setMaxViews(e.target.value)}
            />
          </div>
        </div>

        {hide.includes("game") ? null : (
          <div className="flex flex-col gap-2">
            <Label>{t("game")}</Label>
            <div className="flex max-h-40 flex-col gap-1.5 overflow-y-auto">
              {games.map((g) => (
                <label key={g.slug} className="flex items-center gap-2 text-sm">
                  <Checkbox
                    checked={selectedGames.has(g.slug)}
                    onCheckedChange={() => toggleMulti("game", selectedGames, g.slug)}
                  />
                  {g.label}
                </label>
              ))}
            </div>
          </div>
        )}

        {hide.includes("tag") ? null : (
          <div className="flex flex-col gap-2">
            <Label>{t("tag")}</Label>
            <div className="flex max-h-40 flex-col gap-1.5 overflow-y-auto">
              {tags.map((tg) => (
                <label key={tg.slug} className="flex items-center gap-2 text-sm">
                  <Checkbox
                    checked={selectedTags.has(tg.slug)}
                    onCheckedChange={() => toggleMulti("tag", selectedTags, tg.slug)}
                  />
                  {tg.label}
                </label>
              ))}
            </div>
          </div>
        )}

        <div className="mt-auto flex gap-2">
          <SheetClose
            render={<Button variant="outline" className="flex-1" onClick={resetAll} />}
          >
            {t("reset")}
          </SheetClose>
          <SheetClose render={<Button className="flex-1" onClick={applyRanges} />}>
            {t("apply")}
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}
