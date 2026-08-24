import { getTranslations, setRequestLocale } from "next-intl/server";
import { db } from "@/server/db";
import { CreateTicketForm } from "@/components/tickets/create-ticket-form";

export default async function NewTicketPage({
  params,
}: PageProps<"/[locale]/dashboard/tickets/new">) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, departments] = await Promise.all([
    getTranslations("Tickets"),
    db.department.findMany({ where: { enabled: true }, orderBy: { name: "asc" } }),
  ]);

  return (
    <div className="mx-auto flex max-w-lg flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">{t("newTicket")}</h1>
      <CreateTicketForm departments={departments} />
    </div>
  );
}
