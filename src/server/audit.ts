import { db } from "@/server/db";
import type { Prisma } from "@/generated/prisma/client";

export async function logAudit(entry: {
  actorUserId: string;
  action: string;
  entityType: string;
  entityId: string;
  metadata?: Prisma.InputJsonValue;
}) {
  await db.auditLog.create({ data: entry });
}
