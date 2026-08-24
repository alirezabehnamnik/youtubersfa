import { Readable } from "node:stream";
import { google } from "googleapis";
import { db } from "@/server/db";
import { decryptSecret, encryptSecret } from "@/lib/crypto";
import { createChannelLinkOAuthClient } from "@/server/youtube/client";
import type { ChannelLink } from "@/generated/prisma/client";

async function getAuthorizedClient(channelLink: ChannelLink) {
  const client = createChannelLinkOAuthClient();
  client.setCredentials({
    access_token: decryptSecret(channelLink.accessTokenEnc),
    refresh_token: decryptSecret(channelLink.refreshTokenEnc),
    expiry_date: channelLink.expiresAt.getTime(),
  });

  // google-auth-library refreshes the access token automatically before an
  // expired-token API call (since we gave it a refresh_token) — persist
  // the new one so we don't have to refresh again next time.
  client.on("tokens", (tokens) => {
    if (!tokens.access_token || !tokens.expiry_date) return;
    void db.channelLink.update({
      where: { id: channelLink.id },
      data: {
        accessTokenEnc: encryptSecret(tokens.access_token),
        expiresAt: new Date(tokens.expiry_date),
        ...(tokens.refresh_token
          ? { refreshTokenEnc: encryptSecret(tokens.refresh_token) }
          : {}),
      },
    });
  });

  return client;
}

export async function uploadVideoToYoutube(
  channelLink: ChannelLink,
  input: { title: string; description: string; file: Buffer; mimeType: string },
) {
  const client = await getAuthorizedClient(channelLink);
  const youtube = google.youtube({ version: "v3", auth: client });

  const response = await youtube.videos.insert({
    part: ["snippet", "status"],
    requestBody: {
      snippet: { title: input.title, description: input.description },
      status: { privacyStatus: "private" },
    },
    media: {
      mimeType: input.mimeType,
      body: Readable.from(input.file),
    },
  });

  if (!response.data.id) {
    throw new Error("YouTube API did not return a video id");
  }

  return response.data.id;
}
