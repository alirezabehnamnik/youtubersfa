"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/server/db";
import { requireAdmin } from "@/server/require-admin";
import { logAudit } from "@/server/audit";
import { vipRankSchema } from "@/lib/validations/admin";

export async function saveVipRank(input: unknown) {
  const admin = await requireAdmin();
  const parsed = vipRankSchema.safeParse(input);
  if (!parsed.success) return { success: false as const, error: "admin.invalidInput" };

  const { id, ...data } = parsed.data;
  const record = id
    ? await db.vipRank.update({ where: { id }, data })
    : await db.vipRank.create({ data });

  await logAudit({
    actorUserId: admin.id,
    action: id ? "vip_rank.update" : "vip_rank.create",
    entityType: "VipRank",
    entityId: record.id,
  });
  revalidatePath("/[locale]/admin/vip-ranks", "page");
  return { success: true as const };
}

export async function deleteVipRank(id: string) {
  const admin = await requireAdmin();
  await db.vipRank.delete({ where: { id } });
  await logAudit({
    actorUserId: admin.id,
    action: "vip_rank.delete",
    entityType: "VipRank",
    entityId: id,
  });
  revalidatePath("/[locale]/admin/vip-ranks", "page");
  return { success: true as const };
}
