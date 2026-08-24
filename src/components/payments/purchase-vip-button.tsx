"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { purchaseVip } from "@/server/actions/payments";

export function PurchaseVipButton({
  vipRankId,
  months,
  isLoggedIn,
}: {
  vipRankId: string;
  months: 1 | 3;
  isLoggedIn: boolean;
}) {
  const t = useTranslations("Vip");
  const tError = useTranslations();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function onClick() {
    if (!isLoggedIn) {
      router.push(`/login?callbackUrl=${encodeURIComponent("/vip")}`);
      return;
    }

    setError(null);
    startTransition(async () => {
      const result = await purchaseVip(vipRankId, months);
      if (!result.success) {
        setError(result.error);
        return;
      }
      window.location.href = result.redirectUrl;
    });
  }

  return (
    <div className="flex flex-col gap-1">
      <Button onClick={onClick} disabled={isPending} className="w-full">
        {t(months === 1 ? "buy1Month" : "buy3Month")}
      </Button>
      {error ? <p className="text-xs text-destructive">{tError(error)}</p> : null}
    </div>
  );
}
