"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { Heart, ThumbsUp, ThumbsDown } from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { toggleFavorite, setRating } from "@/server/actions/interactions";
import type { RatingValue } from "@/generated/prisma/enums";

export function ChannelActions({
  youtuberId,
  isLoggedIn,
  initialFavorited,
  initialRating,
  ratingUpCount,
  ratingDownCount,
}: {
  youtuberId: string;
  isLoggedIn: boolean;
  initialFavorited: boolean;
  initialRating: RatingValue | null;
  ratingUpCount: number;
  ratingDownCount: number;
}) {
  const t = useTranslations("Channel");
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [favorited, setFavorited] = useState(initialFavorited);
  const [rating, setLocalRating] = useState(initialRating);
  const [upCount, setUpCount] = useState(ratingUpCount);
  const [downCount, setDownCount] = useState(ratingDownCount);

  function requireLogin() {
    router.push(`/login?callbackUrl=${encodeURIComponent(window.location.pathname)}`);
  }

  function onFavorite() {
    if (!isLoggedIn) return requireLogin();
    startTransition(async () => {
      const result = await toggleFavorite(youtuberId);
      if (result.success) setFavorited(result.favorited);
    });
  }

  function onRate(value: RatingValue) {
    if (!isLoggedIn) return requireLogin();
    startTransition(async () => {
      const result = await setRating(youtuberId, value);
      if (!result.success) return;

      if (rating === value) {
        setLocalRating(null);
        if (value === "UP") setUpCount((c) => c - 1);
        else setDownCount((c) => c - 1);
      } else {
        if (rating === "UP") setUpCount((c) => c - 1);
        if (rating === "DOWN") setDownCount((c) => c - 1);
        if (value === "UP") setUpCount((c) => c + 1);
        else setDownCount((c) => c + 1);
        setLocalRating(value);
      }
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        variant="outline"
        size="sm"
        disabled={isPending}
        onClick={onFavorite}
        aria-pressed={favorited}
      >
        <Heart className={cn("size-4", favorited && "fill-current text-destructive")} />
        {favorited ? t("unfavorite") : t("favorite")}
      </Button>
      <Button
        variant="outline"
        size="sm"
        disabled={isPending}
        onClick={() => onRate("UP")}
        aria-pressed={rating === "UP"}
      >
        <ThumbsUp className={cn("size-4", rating === "UP" && "fill-current text-primary")} />
        {upCount}
      </Button>
      <Button
        variant="outline"
        size="sm"
        disabled={isPending}
        onClick={() => onRate("DOWN")}
        aria-pressed={rating === "DOWN"}
      >
        <ThumbsDown className={cn("size-4", rating === "DOWN" && "fill-current text-destructive")} />
        {downCount}
      </Button>
    </div>
  );
}
