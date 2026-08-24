import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { auth } from "@/server/auth";
import { StatusBadge } from "@/components/ui/status-badge";
import { TICKET_STATUS_TONE } from "@/lib/status-tones";
import { getTicketWithMessages } from "@/server/queries/tickets";
import { TicketMessages } from "@/components/tickets/ticket-messages";
import { TicketReplyForm } from "@/components/tickets/ticket-reply-form";

export default async function DashboardTicketDetailPage({
  params,
}: PageProps<"/[locale]/dashboard/tickets/[id]">) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  const [t, session, ticket] = await Promise.all([
    getTranslations("Tickets"),
    auth(),
    getTicketWithMessages(id),
  ]);

  if (!ticket || ticket.userId !== session!.user.id) notFound();

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">{ticket.title}</h1>
        <StatusBadge tone={TICKET_STATUS_TONE[ticket.status]}>
          {t(`status${ticket.status}`)}
        </StatusBadge>
      </div>
      <p className="text-sm text-muted-foreground">{ticket.department.name}</p>

      <TicketMessages messages={ticket.messages} />

      {ticket.status !== "CLOSED" ? <TicketReplyForm ticketId={ticket.id} /> : null}
    </div>
  );
}
