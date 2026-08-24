"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { purchaseShopProduct } from "@/server/actions/payments";

export function PurchaseProductForm({
  productId,
  minimumQty,
  isLoggedIn,
}: {
  productId: string;
  minimumQty: number;
  isLoggedIn: boolean;
}) {
  const t = useTranslations("Shop");
  const tError = useTranslations();
  const router = useRouter();
  const [quantity, setQuantity] = useState(minimumQty);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isLoggedIn) {
      router.push(`/login?callbackUrl=${encodeURIComponent(window.location.pathname)}`);
      return;
    }

    setError(null);
    startTransition(async () => {
      const result = await purchaseShopProduct(productId, quantity);
      if (!result.success) {
        setError(result.error);
        return;
      }
      window.location.href = result.redirectUrl;
    });
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3">
      {error ? <p className="text-sm text-destructive">{tError(error)}</p> : null}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="quantity">{t("quantity")}</Label>
        <Input
          id="quantity"
          type="number"
          min={minimumQty}
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          className="w-24"
        />
      </div>
      <Button type="submit" disabled={isPending} className="w-fit">
        {t("buyNow")}
      </Button>
    </form>
  );
}
