import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { auth } from "@/server/auth";
import { Badge } from "@/components/ui/badge";
import { getTicketWithMessages } from "@/server/queries/tickets";
import { TicketMessages } from "@/components/tickets/ticket-messages";
import { TicketReplyForm } from "@/components/tickets/ticket-reply-form";
import { TicketAdminActions } from "@/components/tickets/ticket-admin-actions";

export default async function AdminTicketDetailPage({
  params,
}: PageProps<"/[locale]/admin/tickets/[id]">) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  const [t, session, ticket] = await Promise.all([
    getTranslations("Tickets"),
    auth(),
    getTicketWithMessages(id),
  ]);

  if (!ticket) notFound();

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{ticket.title}</h1>
          <p className="text-sm text-muted-foreground">
            {ticket.user?.name} — {ticket.department.name}
          </p>
        </div>
        <Badge variant="outline">{t(`status${ticket.status}`)}</Badge>
      </div>

      <TicketAdminActions
        ticketId={ticket.id}
        isAssignedToMe={ticket.assignedAdminId === session!.user.id}
        isClosed={ticket.status === "CLOSED"}
      />

      <TicketMessages messages={ticket.messages} />

      {ticket.status !== "CLOSED" ? <TicketReplyForm ticketId={ticket.id} /> : null}
    </div>
  );
}
