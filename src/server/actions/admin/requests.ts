"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/server/db";
import { requireAdmin } from "@/server/require-admin";
import { logAudit } from "@/server/audit";
import { createNotification } from "@/server/notifications";
import { rejectRequestSchema } from "@/lib/validations/admin";

function slugify(input: string) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 60);
}

export async function approveChannelRequest(id: string) {
  const admin = await requireAdmin();

  const request = await db.channelRequest.findUnique({ where: { id } });
  if (!request || request.status !== "PENDING") {
    return { success: false as const, error: "admin.requestNotPending" };
  }
  if (!request.categoryId) {
    return { success: false as const, error: "admin.requestNeedsCategory" };
  }

  const baseSlug = slugify(request.channelUrlOrId) || `channel-${Date.now()}`;
  let slug = baseSlug;
  let suffix = 1;
  while (await db.youtuber.findUnique({ where: { slug } })) {
    slug = `${baseSlug}-${suffix++}`;
  }

  const youtuber = await db.$transaction(async (tx) => {
    const created = await tx.youtuber.create({
      data: {
        slug,
        title: request.channelUrlOrId,
        channelId: `pending-${slug}`,
        categoryId: request.categoryId!,
        enabled: false,
      },
    });

    if (request.tagNames.length) {
      for (const name of request.tagNames) {
        const tagSlug = slugify(name);
        if (!tagSlug) continue;
        const tag = await tx.tag.upsert({
          where: { slug: tagSlug },
          update: {},
          create: { slug: tagSlug, name },
        });
        await tx.youtuberTag.create({
          data: { youtuberId: created.id, tagId: tag.id },
        });
      }
    }

    await tx.channelRequest.update({
      where: { id },
      data: { status: "APPROVED", reviewedById: admin.id, reviewedAt: new Date() },
    });

    return created;
  });

  await logAudit({
    actorUserId: admin.id,
    action: "request.approve",
    entityType: "ChannelRequest",
    entityId: id,
    metadata: { youtuberId: youtuber.id },
  });

  if (request.submitterId) {
    await createNotification({
      userId: request.submitterId,
      type: "REQUEST_APPROVED",
      payload: { channelUrlOrId: request.channelUrlOrId, youtuberSlug: slug },
    });
  }

  revalidatePath("/[locale]/admin/requests", "page");
  return { success: true as const, youtuberId: youtuber.id };
}

export async function rejectChannelRequest(input: unknown) {
  const admin = await requireAdmin();
  const parsed = rejectRequestSchema.safeParse(input);
  if (!parsed.success) return { success: false as const, error: "admin.invalidInput" };

  const request = await db.channelRequest.findUnique({
    where: { id: parsed.data.id },
  });
  if (!request || request.status !== "PENDING") {
    return { success: false as const, error: "admin.requestNotPending" };
  }

  await db.channelRequest.update({
    where: { id: parsed.data.id },
    data: {
      status: "REJECTED",
      rejectionReason: parsed.data.reason || null,
      reviewedById: admin.id,
      reviewedAt: new Date(),
    },
  });

  await logAudit({
    actorUserId: admin.id,
    action: "request.reject",
    entityType: "ChannelRequest",
    entityId: parsed.data.id,
  });

  if (request.submitterId) {
    await createNotification({
      userId: request.submitterId,
      type: "REQUEST_REJECTED",
      payload: { channelUrlOrId: request.channelUrlOrId, reason: parsed.data.reason },
    });
  }

  revalidatePath("/[locale]/admin/requests", "page");
  return { success: true as const };
}
