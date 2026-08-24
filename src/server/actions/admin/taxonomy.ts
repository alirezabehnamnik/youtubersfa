"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/server/db";
import { requireAdmin } from "@/server/require-admin";
import { logAudit } from "@/server/audit";
import { categorySchema, gameSchema, tagSchema } from "@/lib/validations/admin";

export async function saveCategory(input: unknown) {
  const admin = await requireAdmin();
  const parsed = categorySchema.safeParse(input);
  if (!parsed.success) return { success: false as const, error: "admin.invalidInput" };

  const { id, ...data } = parsed.data;
  const record = id
    ? await db.category.update({ where: { id }, data })
    : await db.category.create({ data });

  await logAudit({
    actorUserId: admin.id,
    action: id ? "category.update" : "category.create",
    entityType: "Category",
    entityId: record.id,
  });
  revalidatePath("/[locale]/admin/categories", "page");
  return { success: true as const };
}

export async function deleteCategory(id: string) {
  const admin = await requireAdmin();
  await db.category.delete({ where: { id } });
  await logAudit({
    actorUserId: admin.id,
    action: "category.delete",
    entityType: "Category",
    entityId: id,
  });
  revalidatePath("/[locale]/admin/categories", "page");
  return { success: true as const };
}

export async function saveGame(input: unknown) {
  const admin = await requireAdmin();
  const parsed = gameSchema.safeParse(input);
  if (!parsed.success) return { success: false as const, error: "admin.invalidInput" };

  const { id, ...data } = parsed.data;
  const record = id
    ? await db.game.update({ where: { id }, data })
    : await db.game.create({ data });

  await logAudit({
    actorUserId: admin.id,
    action: id ? "game.update" : "game.create",
    entityType: "Game",
    entityId: record.id,
  });
  revalidatePath("/[locale]/admin/games", "page");
  return { success: true as const };
}

export async function deleteGame(id: string) {
  const admin = await requireAdmin();
  await db.game.delete({ where: { id } });
  await logAudit({
    actorUserId: admin.id,
    action: "game.delete",
    entityType: "Game",
    entityId: id,
  });
  revalidatePath("/[locale]/admin/games", "page");
  return { success: true as const };
}

export async function saveTag(input: unknown) {
  const admin = await requireAdmin();
  const parsed = tagSchema.safeParse(input);
  if (!parsed.success) return { success: false as const, error: "admin.invalidInput" };

  const { id, ...data } = parsed.data;
  const record = id
    ? await db.tag.update({ where: { id }, data })
    : await db.tag.create({ data });

  await logAudit({
    actorUserId: admin.id,
    action: id ? "tag.update" : "tag.create",
    entityType: "Tag",
    entityId: record.id,
  });
  revalidatePath("/[locale]/admin/tags", "page");
  return { success: true as const };
}

export async function deleteTag(id: string) {
  const admin = await requireAdmin();
  await db.tag.delete({ where: { id } });
  await logAudit({
    actorUserId: admin.id,
    action: "tag.delete",
    entityType: "Tag",
    entityId: id,
  });
  revalidatePath("/[locale]/admin/tags", "page");
  return { success: true as const };
}
