"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { Search } from "lucide-react";
import { useRouter, usePathname } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AdvancedFilterSheet } from "@/components/channels/advanced-filter-sheet";
import { cn } from "@/lib/utils";
import type { DirectorySort } from "@/lib/validations/directory";

type Option = { slug: string; label: string };

const ALL = "all";

export function FilterBar({
  categories,
  games,
  tags,
  hide = [],
}: {
  categories: Option[];
  games: Option[];
  tags: Option[];
  hide?: ("category" | "game" | "tag")[];
}) {
  const t = useTranslations("Directory");
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [q, setQ] = useState(searchParams.get("q") ?? "");

  function updateParams(updates: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(updates)) {
      if (!value || value === ALL) {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    }
    params.delete("page");
    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`);
    });
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
      <form
        className="flex flex-1 gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          updateParams({ q });
        }}
      >
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t("searchPlaceholder")}
          className="h-12 flex-1 rounded-full px-4"
        />
        <Button
          type="submit"
          size="icon-lg"
          variant="outline"
          className="rounded-full"
          disabled={isPending}
        >
          <Search className="size-4" />
        </Button>
      </form>

      {hide.includes("category") ? null : (
      <Select
        items={{
          [ALL]: t("allCategories"),
          ...Object.fromEntries(categories.map((c) => [c.slug, c.label])),
        }}
        value={searchParams.get("category") ?? ALL}
        onValueChange={(value) => updateParams({ category: value })}
      >
        <SelectTrigger
          className={cn(
            "h-11 rounded-full px-3.5",
            searchParams.get("category") && "border-primary/50 text-primary",
          )}
        >
          <SelectValue placeholder={t("category")} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL}>{t("allCategories")}</SelectItem>
          {categories.map((c) => (
            <SelectItem key={c.slug} value={c.slug}>
              {c.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      )}

      {hide.includes("game") ? null : (
      <Select
        items={{
          [ALL]: t("allGames"),
          ...Object.fromEntries(games.map((g) => [g.slug, g.label])),
        }}
        value={searchParams.get("game") ?? ALL}
        onValueChange={(value) => updateParams({ game: value })}
      >
        <SelectTrigger
          className={cn(
            "h-11 rounded-full px-3.5",
            searchParams.get("game") && "border-primary/50 text-primary",
          )}
        >
          <SelectValue placeholder={t("game")} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL}>{t("allGames")}</SelectItem>
          {games.map((g) => (
            <SelectItem key={g.slug} value={g.slug}>
              {g.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      )}

      {hide.includes("tag") ? null : (
      <Select
        items={{
          [ALL]: t("allTags"),
          ...Object.fromEntries(tags.map((tg) => [tg.slug, tg.label])),
        }}
        value={searchParams.get("tag") ?? ALL}
        onValueChange={(value) => updateParams({ tag: value })}
      >
        <SelectTrigger
          className={cn(
            "h-11 rounded-full px-3.5",
            searchParams.get("tag") && "border-primary/50 text-primary",
          )}
        >
          <SelectValue placeholder={t("tag")} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL}>{t("allTags")}</SelectItem>
          {tags.map((tg) => (
            <SelectItem key={tg.slug} value={tg.slug}>
              {tg.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      )}

      <Select
        items={{
          top: t("sortTop"),
          subscribers: t("sortSubscribers"),
          newest: t("sortNewest"),
        }}
        value={(searchParams.get("sort") as DirectorySort) ?? "top"}
        onValueChange={(value) => updateParams({ sort: value })}
      >
        <SelectTrigger className="h-11 rounded-full px-3.5">
          <SelectValue placeholder={t("sort")} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="top">{t("sortTop")}</SelectItem>
          <SelectItem value="subscribers">{t("sortSubscribers")}</SelectItem>
          <SelectItem value="newest">{t("sortNewest")}</SelectItem>
        </SelectContent>
      </Select>

      <AdvancedFilterSheet
        games={games}
        tags={tags}
        hide={hide.filter((h): h is "game" | "tag" => h !== "category")}
        searchParams={searchParams}
        updateParams={updateParams}
      />
    </div>
  );
}
