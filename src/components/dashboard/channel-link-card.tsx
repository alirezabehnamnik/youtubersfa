"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { disconnectChannelLink } from "@/server/actions/upload";

export function ChannelLinkCard({
  locale,
  linked,
  youtubeChannelId,
}: {
  locale: string;
  linked: boolean;
  youtubeChannelId?: string;
}) {
  const t = useTranslations("Upload");
  const router = useRouter();

  async function onDisconnect() {
    await disconnectChannelLink();
    router.refresh();
  }

  if (linked) {
    return (
      <div className="flex items-center justify-between">
        <p className="text-sm">
          {t("channelLinked")} <span className="font-mono text-xs">{youtubeChannelId}</span>
        </p>
        <Button variant="outline" size="sm" onClick={onDisconnect}>
          {t("disconnect")}
        </Button>
      </div>
    );
  }

  return (
    <Button
      size="sm"
      nativeButton={false}
      render={<a href={`/api/channel-link?locale=${locale}`} />}
    >
      {t("connectChannel")}
    </Button>
  );
}
