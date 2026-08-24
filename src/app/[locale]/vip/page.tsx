import { getTranslations, setRequestLocale } from "next-intl/server";
import { Check } from "lucide-react";
import { auth } from "@/server/auth";
import { db } from "@/server/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PurchaseVipButton } from "@/components/payments/purchase-vip-button";

export default async function VipStorePage({
  params,
}: PageProps<"/[locale]/vip">) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, session, ranks] = await Promise.all([
    getTranslations("Vip"),
    auth(),
    db.vipRank.findMany({ where: { enabled: true }, orderBy: { price1Month: "asc" } }),
  ]);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{t("title")}</h1>
        <p className="text-muted-foreground">{t("subtitle")}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ranks.map((rank) => (
          <Card key={rank.id}>
            <CardHeader>
              <CardTitle>{rank.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <Check className="size-4 text-primary" />
                {rank.uploadQuota === 0
                  ? t("unlimitedUploads")
                  : t("uploadsPerMonth", { count: rank.uploadQuota })}
              </p>
              <div className="flex flex-col gap-2">
                <p className="text-lg font-semibold">
                  {rank.price1Month.toLocaleString()} {t("toman")}
                  <span className="text-sm font-normal text-muted-foreground">
                    {" "}
                    / {t("perMonth")}
                  </span>
                </p>
                <PurchaseVipButton
                  vipRankId={rank.id}
                  months={1}
                  isLoggedIn={Boolean(session?.user)}
                />
              </div>
              <div className="flex flex-col gap-2 border-t pt-3">
                <p className="text-lg font-semibold">
                  {rank.price3Month.toLocaleString()} {t("toman")}
                  <span className="text-sm font-normal text-muted-foreground">
                    {" "}
                    / {t("per3Months")}
                  </span>
                </p>
                <PurchaseVipButton
                  vipRankId={rank.id}
                  months={3}
                  isLoggedIn={Boolean(session?.user)}
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
