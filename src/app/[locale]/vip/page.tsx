import { getTranslations, setRequestLocale } from "next-intl/server";
import { Check, Crown } from "lucide-react";
import { auth } from "@/server/auth";
import { db } from "@/server/db";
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

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {ranks.map((rank, i) => {
          const featured = i === ranks.length - 1;
          return (
            <div
              key={rank.id}
              className={
                featured
                  ? "relative flex flex-col gap-5 rounded-xl bg-gradient-to-b from-primary/10 to-card p-5 ring-2 ring-primary"
                  : "relative flex flex-col gap-5 rounded-xl bg-card p-5 ring-1 ring-foreground/10"
              }
            >
              <div className="flex items-center gap-2">
                <span
                  className={
                    featured
                      ? "flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground"
                      : "flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary"
                  }
                >
                  <Crown className="size-4.5" />
                </span>
                <h3 className="font-heading text-lg font-semibold">{rank.title}</h3>
              </div>

              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <Check className="size-4 shrink-0 text-primary" />
                {rank.uploadQuota === 0
                  ? t("unlimitedUploads")
                  : t("uploadsPerMonth", { count: rank.uploadQuota })}
              </p>

              <div className="mt-auto flex flex-col gap-2">
                <p className="text-2xl font-semibold tabular-nums">
                  {rank.price1Month.toLocaleString()}
                  <span className="text-sm font-normal text-muted-foreground">
                    {" "}
                    {t("toman")} / {t("perMonth")}
                  </span>
                </p>
                <PurchaseVipButton
                  vipRankId={rank.id}
                  months={1}
                  isLoggedIn={Boolean(session?.user)}
                />
              </div>
              <div className="flex flex-col gap-2 border-t border-border pt-4">
                <p className="text-2xl font-semibold tabular-nums">
                  {rank.price3Month.toLocaleString()}
                  <span className="text-sm font-normal text-muted-foreground">
                    {" "}
                    {t("toman")} / {t("per3Months")}
                  </span>
                </p>
                <PurchaseVipButton
                  vipRankId={rank.id}
                  months={3}
                  isLoggedIn={Boolean(session?.user)}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
