import { getTranslations, setRequestLocale } from "next-intl/server";
import { Plus } from "lucide-react";
import { auth } from "@/server/auth";
import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { listUserTickets } from "@/server/queries/tickets";

export default async function DashboardTicketsPage({
  params,
}: PageProps<"/[locale]/dashboard/tickets">) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, session] = await Promise.all([getTranslations("Tickets"), auth()]);
  const tickets = await listUserTickets(session!.user.id);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">{t("myTickets")}</h1>
        <Link href="/dashboard/tickets/new" className={buttonVariants({ size: "sm" })}>
          <Plus className="size-4" />
          {t("newTicket")}
        </Link>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t("subject")}</TableHead>
            <TableHead>{t("department")}</TableHead>
            <TableHead>{t("status")}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tickets.map((ticket) => (
            <TableRow key={ticket.id}>
              <TableCell>
                <Link
                  href={`/dashboard/tickets/${ticket.id}`}
                  className="font-medium hover:underline"
                >
                  {ticket.title}
                </Link>
              </TableCell>
              <TableCell>{ticket.department.name}</TableCell>
              <TableCell>
                <Badge variant="outline">{t(`status${ticket.status}`)}</Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
