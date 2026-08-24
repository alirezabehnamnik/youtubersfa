"use client";

import { Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { deleteShopProduct } from "@/server/actions/admin/shop";

export function ShopProductDeleteButton({ id }: { id: string }) {
  const t = useTranslations("Admin");

  async function onDelete() {
    if (!confirm(t("confirmDelete"))) return;
    await deleteShopProduct(id);
  }

  return (
    <Button variant="ghost" size="icon-sm" onClick={onDelete}>
      <Trash2 className="size-4" />
    </Button>
  );
}
