import { getTranslations, setRequestLocale } from "next-intl/server";
import { Users2, Inbox, Users, LifeBuoy } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAdminStats } from "@/server/queries/admin";

export default async function AdminOverviewPage({
  params,
}: PageProps<"/[locale]/admin">) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("Admin");
  const stats = await getAdminStats();

  const cards = [
    { icon: Users2, label: t("youtubers"), value: stats.youtuberCount },
    { icon: Inbox, label: t("pendingRequests"), value: stats.pendingRequestCount },
    { icon: Users, label: t("users"), value: stats.userCount },
    { icon: LifeBuoy, label: t("openTickets"), value: stats.ticketOpenCount },
  ];

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">{t("overview")}</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Card key={card.label}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm text-muted-foreground">
                <card.icon className="size-4" />
                {card.label}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-2xl font-semibold">
              {card.value}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
