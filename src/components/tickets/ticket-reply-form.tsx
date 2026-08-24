"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { replyToTicket } from "@/server/actions/tickets";

export function TicketReplyForm({ ticketId }: { ticketId: string }) {
  const t = useTranslations("Tickets");
  const tError = useTranslations();
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      const result = await replyToTicket({ ticketId, message });
      if (!result.success) {
        setError(result.error);
        return;
      }
      setMessage("");
      router.refresh();
    });
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3">
      {error ? (
        <Alert variant="destructive">
          <AlertDescription>{tError(error)}</AlertDescription>
        </Alert>
      ) : null}
      <Textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder={t("replyPlaceholder")}
        rows={3}
        required
      />
      <Button type="submit" disabled={isPending} className="w-fit">
        {t("reply")}
      </Button>
    </form>
  );
}
