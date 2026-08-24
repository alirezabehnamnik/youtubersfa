import { getTranslations, setRequestLocale } from "next-intl/server";
import { Heart, Star, Crown } from "lucide-react";
import { auth } from "@/server/auth";
import { db } from "@/server/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function DashboardPage({
  params,
}: PageProps<"/[locale]/dashboard">) {
  const { locale } = await params;
  setRequestLocale(locale);

  const session = await auth();
  const t = await getTranslations("Dashboard");

  const [favoriteCount, ratingCount] = await Promise.all([
    db.favorite.count({ where: { userId: session!.user.id } }),
    db.rating.count({ where: { userId: session!.user.id } }),
  ]);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          {t("welcome", { name: session!.user.name ?? session!.user.username })}
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm text-muted-foreground">
              <Heart className="size-4" />
              {t("favorites")}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">
            {favoriteCount}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm text-muted-foreground">
              <Star className="size-4" />
              {t("ratings")}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">
            {ratingCount}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm text-muted-foreground">
              <Crown className="size-4" />
              {t("vipStatus")}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">
            {session!.user.vipRankId ? t("vipActive") : t("vipNone")}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
