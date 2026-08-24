import { getTranslations, setRequestLocale } from "next-intl/server";
import { auth } from "@/server/auth";
import { db } from "@/server/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ChannelLinkCard } from "@/components/dashboard/channel-link-card";
import { UploadForm } from "@/components/dashboard/upload-form";
import { UploadHistory } from "@/components/dashboard/upload-history";

export default async function UploadPage({
  params,
  searchParams,
}: PageProps<"/[locale]/dashboard/upload">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { linked } = await searchParams;

  const t = await getTranslations("Upload");
  const session = await auth();

  const [channelLink, user, uploadLogs] = await Promise.all([
    db.channelLink.findUnique({ where: { userId: session!.user.id } }),
    db.user.findUnique({ where: { id: session!.user.id }, include: { vipRank: true } }),
    db.uploadLog.findMany({
      where: { userId: session!.user.id },
      orderBy: { createdAt: "desc" },
      take: 20,
    }),
  ]);

  const vipActive = Boolean(user?.vipRank && user.vipExpiresAt && user.vipExpiresAt > new Date());

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">{t("title")}</h1>

      {linked === "success" ? (
        <Alert>
          <AlertDescription>{t("linkSuccess")}</AlertDescription>
        </Alert>
      ) : null}
      {linked === "error" ? (
        <Alert variant="destructive">
          <AlertDescription>{t("linkError")}</AlertDescription>
        </Alert>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle>{t("channelConnection")}</CardTitle>
        </CardHeader>
        <CardContent>
          <ChannelLinkCard
            locale={locale}
            linked={Boolean(channelLink)}
            youtubeChannelId={channelLink?.youtubeChannelId}
          />
        </CardContent>
      </Card>

      {!vipActive ? (
        <Alert variant="destructive">
          <AlertDescription>{t("vipRequired")}</AlertDescription>
        </Alert>
      ) : channelLink ? (
        <Card>
          <CardHeader>
            <CardTitle>{t("uploadVideo")}</CardTitle>
          </CardHeader>
          <CardContent>
            <UploadForm />
          </CardContent>
        </Card>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle>{t("history")}</CardTitle>
        </CardHeader>
        <CardContent>
          <UploadHistory logs={uploadLogs} />
        </CardContent>
      </Card>
    </div>
  );
}
