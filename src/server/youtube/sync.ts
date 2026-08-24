import { google } from "googleapis";
import { db } from "@/server/db";

const youtube = google.youtube({ version: "v3", auth: process.env.YOUTUBE_API_KEY });

function chunk<T>(items: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
}

async function getSyncState() {
  const existing = await db.syncState.findFirst();
  if (existing) return existing;
  return db.syncState.create({ data: {} });
}

async function addQuotaUsage(units: number) {
  const state = await getSyncState();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const needsReset = !state.quotaResetAt || state.quotaResetAt < today;
  await db.syncState.update({
    where: { id: state.id },
    data: {
      quotaUsedToday: needsReset ? units : { increment: units },
      quotaResetAt: needsReset ? today : undefined,
    },
  });
}

// channels.list costs 1 quota unit per call regardless of ids batched (up
// to 50), which is why we batch instead of one request per channel.
export async function syncChannelStats() {
  const state = await getSyncState();
  if (state.isSyncing) return { skipped: true as const };

  await db.syncState.update({ where: { id: state.id }, data: { isSyncing: true } });

  let updated = 0;
  let failed = 0;

  try {
    const youtubers = await db.youtuber.findMany({
      where: { enabled: true, NOT: { channelId: { startsWith: "pending-" } } },
      select: { id: true, channelId: true },
    });

    for (const batch of chunk(youtubers, 50)) {
      try {
        const response = await youtube.channels.list({
          id: batch.map((y) => y.channelId),
          part: ["snippet", "statistics"],
        });
        await addQuotaUsage(1);

        for (const item of response.data.items ?? []) {
          const youtuber = batch.find((y) => y.channelId === item.id);
          if (!youtuber || !item.statistics) continue;

          const subscriberCount = Number(item.statistics.subscriberCount ?? 0);
          const viewCount = BigInt(item.statistics.viewCount ?? "0");

          await db.$transaction([
            db.youtuber.update({
              where: { id: youtuber.id },
              data: {
                subscriberCount,
                viewCount,
                avatarUrl: item.snippet?.thumbnails?.high?.url ?? undefined,
              },
            }),
            db.channelStatSnapshot.create({
              data: { youtuberId: youtuber.id, subscriberCount, viewCount },
            }),
          ]);
          updated++;
        }
      } catch (error) {
        failed += batch.length;
        console.error("[youtube-sync] channel batch failed:", error);
      }
    }
  } finally {
    await db.syncState.update({
      where: { id: state.id },
      data: { isSyncing: false, lastSyncedAt: new Date() },
    });
  }

  return { skipped: false as const, updated, failed };
}

// Uses the uploads playlist (1 quota unit via playlistItems.list) instead
// of search.list (100 units) — the old app's sync used search.list.
export async function syncChannelActivities() {
  const youtubers = await db.youtuber.findMany({
    where: { enabled: true, NOT: { channelId: { startsWith: "pending-" } } },
    select: { id: true, channelId: true },
  });

  let updated = 0;
  let failed = 0;

  for (const youtuber of youtubers) {
    try {
      const channelResponse = await youtube.channels.list({
        id: [youtuber.channelId],
        part: ["contentDetails"],
      });
      await addQuotaUsage(1);

      const uploadsPlaylistId =
        channelResponse.data.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;
      if (!uploadsPlaylistId) continue;

      const playlistResponse = await youtube.playlistItems.list({
        playlistId: uploadsPlaylistId,
        part: ["snippet", "contentDetails"],
        maxResults: 10,
      });
      await addQuotaUsage(1);

      const videoIds = (playlistResponse.data.items ?? [])
        .map((item) => item.contentDetails?.videoId)
        .filter((id): id is string => Boolean(id));
      if (videoIds.length === 0) continue;

      const videosResponse = await youtube.videos.list({
        id: videoIds,
        part: ["statistics"],
      });
      await addQuotaUsage(1);

      const statsByVideoId = new Map(
        (videosResponse.data.items ?? []).map((v) => [v.id, v.statistics]),
      );

      for (const item of playlistResponse.data.items ?? []) {
        const videoId = item.contentDetails?.videoId;
        if (!videoId || !item.snippet?.publishedAt) continue;
        const stats = statsByVideoId.get(videoId);

        await db.activity.upsert({
          where: { youtuberId_videoId: { youtuberId: youtuber.id, videoId } },
          update: {
            title: item.snippet.title ?? "",
            thumbnailUrl: item.snippet.thumbnails?.high?.url,
            viewCount: Number(stats?.viewCount ?? 0),
            likeCount: Number(stats?.likeCount ?? 0),
            commentCount: Number(stats?.commentCount ?? 0),
          },
          create: {
            youtuberId: youtuber.id,
            videoId,
            title: item.snippet.title ?? "",
            description: item.snippet.description,
            publishedAt: new Date(item.snippet.publishedAt),
            thumbnailUrl: item.snippet.thumbnails?.high?.url,
            viewCount: Number(stats?.viewCount ?? 0),
            likeCount: Number(stats?.likeCount ?? 0),
            commentCount: Number(stats?.commentCount ?? 0),
          },
        });
        updated++;
      }
    } catch (error) {
      failed++;
      console.error(`[youtube-sync] activities failed for ${youtuber.channelId}:`, error);
    }
  }

  return { updated, failed };
}

export async function expireVipRanks() {
  const expired = await db.user.findMany({
    where: { vipRankId: { not: null }, vipExpiresAt: { lt: new Date() } },
    select: { id: true },
  });

  if (expired.length === 0) return { expired: 0 };

  await db.$transaction([
    db.user.updateMany({
      where: { id: { in: expired.map((u) => u.id) } },
      data: { vipRankId: null },
    }),
    db.notification.createMany({
      data: expired.map((u) => ({ userId: u.id, type: "VIP_EXPIRED" as const })),
    }),
  ]);

  return { expired: expired.length };
}
