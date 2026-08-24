"use server";

import { revalidatePath } from "next/cache";
import bcrypt from "bcryptjs";
import { auth } from "@/server/auth";
import { db } from "@/server/db";
import {
  updateProfileSchema,
  changePasswordSchema,
} from "@/lib/validations/profile";

export async function updateProfile(input: unknown) {
  const session = await auth();
  if (!session?.user) {
    return { success: false as const, error: "auth.loginRequired" };
  }

  const parsed = updateProfileSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false as const, error: "auth.invalidInput" };
  }

  const existing = await db.user.findFirst({
    where: {
      username: parsed.data.username,
      NOT: { id: session.user.id },
    },
    select: { id: true },
  });
  if (existing) {
    return { success: false as const, error: "auth.usernameTaken" };
  }

  await db.user.update({
    where: { id: session.user.id },
    data: { name: parsed.data.name, username: parsed.data.username },
  });

  revalidatePath("/[locale]/dashboard/profile", "page");
  return { success: true as const };
}

export async function changePassword(input: unknown) {
  const session = await auth();
  if (!session?.user) {
    return { success: false as const, error: "auth.loginRequired" };
  }

  const parsed = changePasswordSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false as const, error: "auth.invalidInput" };
  }

  const user = await db.user.findUnique({ where: { id: session.user.id } });
  if (!user?.hashedPassword) {
    return { success: false as const, error: "auth.invalidCredentials" };
  }

  const valid = await bcrypt.compare(
    parsed.data.currentPassword,
    user.hashedPassword,
  );
  if (!valid) {
    return { success: false as const, error: "auth.invalidCredentials" };
  }

  const hashedPassword = await bcrypt.hash(parsed.data.newPassword, 12);
  await db.user.update({
    where: { id: session.user.id },
    data: { hashedPassword },
  });

  return { success: true as const };
}
