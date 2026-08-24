"use client";

import { useTransition } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { assignTicketToMe, closeTicket } from "@/server/actions/tickets";

export function TicketAdminActions({
  ticketId,
  isAssignedToMe,
  isClosed,
}: {
  ticketId: string;
  isAssignedToMe: boolean;
  isClosed: boolean;
}) {
  const t = useTranslations("Tickets");
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <div className="flex gap-2">
      {!isAssignedToMe ? (
        <Button
          variant="outline"
          size="sm"
          disabled={isPending}
          onClick={() =>
            startTransition(async () => {
              await assignTicketToMe(ticketId);
              router.refresh();
            })
          }
        >
          {t("assignToMe")}
        </Button>
      ) : null}
      {!isClosed ? (
        <Button
          variant="outline"
          size="sm"
          disabled={isPending}
          onClick={() =>
            startTransition(async () => {
              await closeTicket(ticketId);
              router.refresh();
            })
          }
        >
          {t("close")}
        </Button>
      ) : null}
    </div>
  );
}
