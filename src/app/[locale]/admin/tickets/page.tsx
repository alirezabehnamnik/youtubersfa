import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { StatusBadge } from "@/components/ui/status-badge";
import { TICKET_STATUS_TONE } from "@/lib/status-tones";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { listAllTickets } from "@/server/queries/tickets";

export default async function AdminTicketsPage({
  params,
}: PageProps<"/[locale]/admin/tickets">) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, tickets] = await Promise.all([getTranslations("Tickets"), listAllTickets()]);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">{t("allTickets")}</h1>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t("subject")}</TableHead>
            <TableHead>{t("user")}</TableHead>
            <TableHead>{t("department")}</TableHead>
            <TableHead>{t("assignedTo")}</TableHead>
            <TableHead>{t("status")}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tickets.map((ticket) => (
            <TableRow key={ticket.id}>
              <TableCell>
                <Link
                  href={`/admin/tickets/${ticket.id}`}
                  className="font-medium hover:underline"
                >
                  {ticket.title}
                </Link>
              </TableCell>
              <TableCell>{ticket.user?.name ?? "—"}</TableCell>
              <TableCell>{ticket.department.name}</TableCell>
              <TableCell>{ticket.assignedAdmin?.name ?? "—"}</TableCell>
              <TableCell>
                <StatusBadge tone={TICKET_STATUS_TONE[ticket.status]}>
                  {t(`status${ticket.status}`)}
                </StatusBadge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
