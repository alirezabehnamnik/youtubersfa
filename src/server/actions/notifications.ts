"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/server/auth";
import { db } from "@/server/db";

export async function markNotificationRead(id: string) {
  const session = await auth();
  if (!session?.user) return { success: false as const };

  await db.notification.updateMany({
    where: { id, userId: session.user.id, readAt: null },
    data: { readAt: new Date() },
  });
  revalidatePath("/[locale]", "layout");
  return { success: true as const };
}

export async function markAllNotificationsRead() {
  const session = await auth();
  if (!session?.user) return { success: false as const };

  await db.notification.updateMany({
    where: { userId: session.user.id, readAt: null },
    data: { readAt: new Date() },
  });
  revalidatePath("/[locale]", "layout");
  return { success: true as const };
}
