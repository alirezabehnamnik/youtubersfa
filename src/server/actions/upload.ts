"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/server/auth";
import { db } from "@/server/db";
import { uploadVideoToYoutube } from "@/server/youtube/upload";

const MAX_UPLOAD_BYTES = 500 * 1024 * 1024;

export async function uploadVideo(formData: FormData) {
  const session = await auth();
  if (!session?.user) {
    return { success: false as const, error: "upload.loginRequired" };
  }

  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const file = formData.get("file");

  if (!title || title.length > 100) {
    return { success: false as const, error: "upload.invalidTitle" };
  }
  if (!(file instanceof File) || file.size === 0) {
    return { success: false as const, error: "upload.fileRequired" };
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return { success: false as const, error: "upload.fileTooLarge" };
  }
  if (!file.type.startsWith("video/")) {
    return { success: false as const, error: "upload.invalidFileType" };
  }

  const [channelLink, user] = await Promise.all([
    db.channelLink.findUnique({ where: { userId: session.user.id } }),
    db.user.findUnique({
      where: { id: session.user.id },
      include: { vipRank: true },
    }),
  ]);

  if (!channelLink) {
    return { success: false as const, error: "upload.channelNotLinked" };
  }

  const vipActive =
    user?.vipRank && user.vipExpiresAt && user.vipExpiresAt > new Date();
  if (!vipActive) {
    return { success: false as const, error: "upload.vipRequired" };
  }

  if (user.vipRank!.uploadQuota > 0) {
    const usedCount = await db.uploadLog.count({
      where: { userId: session.user.id, status: "SUCCESS" },
    });
    if (usedCount >= user.vipRank!.uploadQuota) {
      return { success: false as const, error: "upload.quotaExceeded" };
    }
  }

  const uploadLog = await db.uploadLog.create({
    data: { userId: session.user.id, videoName: title, status: "PENDING" },
  });

  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    const youtubeVideoId = await uploadVideoToYoutube(channelLink, {
      title,
      description,
      file: buffer,
      mimeType: file.type,
    });

    await db.uploadLog.update({
      where: { id: uploadLog.id },
      data: { status: "SUCCESS", youtubeVideoId },
    });

    revalidatePath("/[locale]/dashboard/upload", "page");
    return { success: true as const, youtubeVideoId };
  } catch (error) {
    // The old app discarded the upload result and always reported success
    // to the user — this is the fix: real failures are logged and
    // surfaced, never silently swallowed.
    await db.uploadLog.update({
      where: { id: uploadLog.id },
      data: {
        status: "FAILED",
        errorMessage: error instanceof Error ? error.message : "Unknown error",
      },
    });
    revalidatePath("/[locale]/dashboard/upload", "page");
    return { success: false as const, error: "upload.uploadFailed" };
  }
}

export async function disconnectChannelLink() {
  const session = await auth();
  if (!session?.user) {
    return { success: false as const, error: "upload.loginRequired" };
  }

  await db.channelLink.delete({ where: { userId: session.user.id } }).catch(() => {});
  revalidatePath("/[locale]/dashboard/upload", "page");
  return { success: true as const };
}
