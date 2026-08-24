"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/server/db";
import { requireAdmin } from "@/server/require-admin";
import { logAudit } from "@/server/audit";
import { youtuberSchema } from "@/lib/validations/admin";

export async function saveYoutuber(input: unknown) {
  const admin = await requireAdmin();
  const parsed = youtuberSchema.safeParse(input);
  if (!parsed.success) return { success: false as const, error: "admin.invalidInput" };

  const {
    id,
    gameIds,
    tagIds,
    avatarUrl,
    bannerUrl,
    description,
    twitchUrl,
    aparatUrl,
    instagramUrl,
    twitterUrl,
    ...rest
  } = parsed.data;

  const data = {
    ...rest,
    avatarUrl: avatarUrl || null,
    bannerUrl: bannerUrl || null,
    description: description || null,
    twitchUrl: twitchUrl || null,
    aparatUrl: aparatUrl || null,
    instagramUrl: instagramUrl || null,
    twitterUrl: twitterUrl || null,
  };

  const existing = id
    ? null
    : await db.youtuber.findUnique({ where: { channelId: data.channelId } });
  if (existing) {
    return { success: false as const, error: "admin.channelIdTaken" };
  }

  const record = await db.$transaction(async (tx) => {
    const youtuber = id
      ? await tx.youtuber.update({ where: { id }, data })
      : await tx.youtuber.create({ data });

    await tx.youtuberGame.deleteMany({ where: { youtuberId: youtuber.id } });
    if (gameIds.length) {
      await tx.youtuberGame.createMany({
        data: gameIds.map((gameId) => ({ youtuberId: youtuber.id, gameId })),
      });
    }

    await tx.youtuberTag.deleteMany({ where: { youtuberId: youtuber.id } });
    if (tagIds.length) {
      await tx.youtuberTag.createMany({
        data: tagIds.map((tagId) => ({ youtuberId: youtuber.id, tagId })),
      });
    }

    return youtuber;
  });

  await logAudit({
    actorUserId: admin.id,
    action: id ? "youtuber.update" : "youtuber.create",
    entityType: "Youtuber",
    entityId: record.id,
  });
  revalidatePath("/[locale]/admin/youtubers", "page");
  return { success: true as const, id: record.id };
}

export async function deleteYoutuber(id: string) {
  const admin = await requireAdmin();
  await db.youtuber.delete({ where: { id } });
  await logAudit({
    actorUserId: admin.id,
    action: "youtuber.delete",
    entityType: "Youtuber",
    entityId: id,
  });
  revalidatePath("/[locale]/admin/youtubers", "page");
  return { success: true as const };
}
