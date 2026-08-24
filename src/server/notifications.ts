import { db } from "@/server/db";
import type { NotificationType } from "@/generated/prisma/enums";
import type { Prisma } from "@/generated/prisma/client";

export async function createNotification(input: {
  userId: string;
  type: NotificationType;
  payload?: Prisma.InputJsonValue;
}) {
  await db.notification.create({ data: input });
}
