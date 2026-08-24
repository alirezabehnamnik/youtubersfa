"use client";

import { Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { deleteYoutuber } from "@/server/actions/admin/youtubers";

export function YoutuberDeleteButton({ id }: { id: string }) {
  const t = useTranslations("Admin");

  async function onDelete() {
    if (!confirm(t("confirmDelete"))) return;
    await deleteYoutuber(id);
  }

  return (
    <Button variant="ghost" size="icon-sm" onClick={onDelete}>
      <Trash2 className="size-4" />
    </Button>
  );
}
