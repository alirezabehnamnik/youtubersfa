"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Check, X } from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  approveChannelRequest,
  rejectChannelRequest,
} from "@/server/actions/admin/requests";

export function RequestActions({ id }: { id: string }) {
  const t = useTranslations("Admin");
  const tError = useTranslations();
  const router = useRouter();
  const [rejectOpen, setRejectOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onApprove() {
    setPending(true);
    setError(null);
    const result = await approveChannelRequest(id);
    setPending(false);
    if (!result.success) {
      setError(result.error);
      return;
    }
    router.refresh();
  }

  async function onReject() {
    setPending(true);
    setError(null);
    const result = await rejectChannelRequest({ id, reason });
    setPending(false);
    if (!result.success) {
      setError(result.error);
      return;
    }
    setRejectOpen(false);
    router.refresh();
  }

  return (
    <div className="flex flex-col items-end gap-1">
      {error ? <p className="text-xs text-destructive">{tError(error)}</p> : null}
      <div className="flex gap-1">
        <Button size="icon-sm" variant="ghost" disabled={pending} onClick={onApprove}>
          <Check className="size-4 text-primary" />
        </Button>
        <Button
          size="icon-sm"
          variant="ghost"
          disabled={pending}
          onClick={() => setRejectOpen(true)}
        >
          <X className="size-4 text-destructive" />
        </Button>
      </div>

      <Dialog open={rejectOpen} onOpenChange={setRejectOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("rejectRequest")}</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-3">
            {error ? (
              <Alert variant="destructive">
                <AlertDescription>{tError(error)}</AlertDescription>
              </Alert>
            ) : null}
            <Textarea
              placeholder={t("rejectionReason")}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </div>
          <DialogFooter>
            <Button variant="destructive" disabled={pending} onClick={onReject}>
              {t("rejectRequest")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
