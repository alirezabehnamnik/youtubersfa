import { getTranslations, setRequestLocale } from "next-intl/server";
import { db } from "@/server/db";
import { VipRankManager } from "@/components/admin/vip-rank-manager";

export default async function AdminVipRanksPage({
  params,
}: PageProps<"/[locale]/admin/vip-ranks">) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("Admin");
  const vipRanks = await db.vipRank.findMany({ orderBy: { price1Month: "asc" } });

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">{t("vipRanks")}</h1>
      <VipRankManager items={vipRanks} />
    </div>
  );
}
