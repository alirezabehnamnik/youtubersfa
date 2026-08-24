import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { google } from "googleapis";
import { auth } from "@/server/auth";
import { db } from "@/server/db";
import { createChannelLinkOAuthClient, YOUTUBE_UPLOAD_SCOPES } from "@/server/youtube/client";
import { encryptSecret } from "@/lib/crypto";

const STATE_COOKIE = "channel_link_state";
const LOCALE_COOKIE = "channel_link_locale";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");

  const session = await auth();
  const cookieStore = await cookies();
  const savedState = cookieStore.get(STATE_COOKIE)?.value;
  const locale = cookieStore.get(LOCALE_COOKIE)?.value ?? "fa";

  function redirectWithStatus(status: "success" | "error") {
    const response = NextResponse.redirect(
      new URL(`/${locale}/dashboard/upload?linked=${status}`, request.url),
    );
    response.cookies.delete(STATE_COOKIE);
    response.cookies.delete(LOCALE_COOKIE);
    return response;
  }

  if (!session?.user || !code || !state || state !== savedState) {
    return redirectWithStatus("error");
  }

  try {
    const client = createChannelLinkOAuthClient();
    const { tokens } = await client.getToken(code);

    if (!tokens.access_token || !tokens.refresh_token || !tokens.expiry_date) {
      return redirectWithStatus("error");
    }

    client.setCredentials(tokens);
    const youtube = google.youtube({ version: "v3", auth: client });
    const channelResponse = await youtube.channels.list({ mine: true, part: ["id"] });
    const youtubeChannelId = channelResponse.data.items?.[0]?.id;
    if (!youtubeChannelId) {
      return redirectWithStatus("error");
    }

    await db.channelLink.upsert({
      where: { userId: session.user.id },
      update: {
        youtubeChannelId,
        accessTokenEnc: encryptSecret(tokens.access_token),
        refreshTokenEnc: encryptSecret(tokens.refresh_token),
        scope: YOUTUBE_UPLOAD_SCOPES.join(" "),
        expiresAt: new Date(tokens.expiry_date),
        connectedAt: new Date(),
      },
      create: {
        userId: session.user.id,
        youtubeChannelId,
        accessTokenEnc: encryptSecret(tokens.access_token),
        refreshTokenEnc: encryptSecret(tokens.refresh_token),
        scope: YOUTUBE_UPLOAD_SCOPES.join(" "),
        expiresAt: new Date(tokens.expiry_date),
      },
    });

    return redirectWithStatus("success");
  } catch {
    return redirectWithStatus("error");
  }
}
