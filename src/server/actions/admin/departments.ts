"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/server/db";
import { requireAdmin } from "@/server/require-admin";
import { logAudit } from "@/server/audit";
import { departmentSchema } from "@/lib/validations/admin";

export async function saveDepartment(input: unknown) {
  const admin = await requireAdmin();
  const parsed = departmentSchema.safeParse(input);
  if (!parsed.success) return { success: false as const, error: "admin.invalidInput" };

  const { id, ...data } = parsed.data;
  const record = id
    ? await db.department.update({ where: { id }, data })
    : await db.department.create({ data });

  await logAudit({
    actorUserId: admin.id,
    action: id ? "department.update" : "department.create",
    entityType: "Department",
    entityId: record.id,
  });
  revalidatePath("/[locale]/admin/departments", "page");
  return { success: true as const };
}

export async function deleteDepartment(id: string) {
  const admin = await requireAdmin();
  await db.department.delete({ where: { id } });
  await logAudit({
    actorUserId: admin.id,
    action: "department.delete",
    entityType: "Department",
    entityId: id,
  });
  revalidatePath("/[locale]/admin/departments", "page");
  return { success: true as const };
}
