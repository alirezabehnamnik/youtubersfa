"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/server/db";
import { requireAdmin } from "@/server/require-admin";
import { logAudit } from "@/server/audit";
import { updateUserRoleSchema } from "@/lib/validations/admin";

export async function updateUserRole(input: unknown) {
  const admin = await requireAdmin();
  const parsed = updateUserRoleSchema.safeParse(input);
  if (!parsed.success) return { success: false as const, error: "admin.invalidInput" };

  // Only a SUPERADMIN can grant SUPERADMIN — an ADMIN escalating themselves
  // or someone else would be a privilege-escalation bug.
  if (parsed.data.role === "SUPERADMIN" && admin.role !== "SUPERADMIN") {
    return { success: false as const, error: "admin.forbidden" };
  }

  await db.user.update({
    where: { id: parsed.data.id },
    data: { role: parsed.data.role },
  });

  await logAudit({
    actorUserId: admin.id,
    action: "user.role_update",
    entityType: "User",
    entityId: parsed.data.id,
    metadata: { role: parsed.data.role },
  });
  revalidatePath("/[locale]/admin/users", "page");
  return { success: true as const };
}
