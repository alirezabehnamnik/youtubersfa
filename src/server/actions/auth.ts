"use server";

import { headers } from "next/headers";
import { randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import { AuthError } from "next-auth";
import { db } from "@/server/db";
import { signIn, signOut } from "@/server/auth";
import { sendMail } from "@/server/email/client";
import { passwordResetEmail } from "@/server/email/templates";
import { rateLimit } from "@/lib/rate-limit";
import {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from "@/lib/validations/auth";

async function clientIp() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
}

export async function registerUser(input: unknown) {
  const parsed = registerSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false as const, error: "auth.invalidInput" };
  }

  const ip = await clientIp();
  const limited = rateLimit(`register:${ip}`, {
    limit: 5,
    windowMs: 15 * 60 * 1000,
  });
  if (!limited.success) {
    return { success: false as const, error: "auth.rateLimited" };
  }

  const { name, username, email, password } = parsed.data;

  const existing = await db.user.findFirst({
    where: { OR: [{ email }, { username }] },
    select: { email: true, username: true },
  });
  if (existing) {
    return {
      success: false as const,
      error:
        existing.email === email ? "auth.emailTaken" : "auth.usernameTaken",
    };
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  await db.user.create({
    data: { name, username, email, hashedPassword },
  });

  try {
    await signIn("credentials", { email, password, redirect: false });
  } catch {
    // Account was created; the user can log in manually if the immediate
    // sign-in attempt fails for any reason.
  }

  return { success: true as const };
}

export async function loginUser(input: unknown) {
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false as const, error: "auth.invalidInput" };
  }

  const ip = await clientIp();
  const limited = rateLimit(`login:${ip}`, {
    limit: 10,
    windowMs: 15 * 60 * 1000,
  });
  if (!limited.success) {
    return { success: false as const, error: "auth.rateLimited" };
  }

  try {
    await signIn("credentials", {
      email: parsed.data.email,
      password: parsed.data.password,
      redirect: false,
    });
    return { success: true as const };
  } catch (error) {
    if (error instanceof AuthError) {
      return { success: false as const, error: "auth.invalidCredentials" };
    }
    throw error;
  }
}

export async function requestPasswordReset(input: unknown) {
  const parsed = forgotPasswordSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false as const, error: "auth.invalidInput" };
  }

  const ip = await clientIp();
  const limited = rateLimit(`forgot:${ip}`, {
    limit: 5,
    windowMs: 15 * 60 * 1000,
  });
  if (!limited.success) {
    return { success: false as const, error: "auth.rateLimited" };
  }

  const user = await db.user.findUnique({
    where: { email: parsed.data.email },
    select: { id: true, email: true },
  });

  // Always report success even if no account exists, so this endpoint
  // can't be used to enumerate registered emails.
  if (user) {
    const token = randomBytes(32).toString("hex");
    await db.verificationToken.create({
      data: {
        identifier: user.email,
        token,
        expires: new Date(Date.now() + 60 * 60 * 1000),
      },
    });

    const resetUrl = `${process.env.AUTH_URL}/reset-password?token=${token}`;
    const email = passwordResetEmail(resetUrl);
    await sendMail({ to: user.email, ...email });
  }

  return { success: true as const };
}

export async function signOutAction() {
  await signOut({ redirectTo: "/" });
}

export async function resetPassword(input: unknown) {
  const parsed = resetPasswordSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false as const, error: "auth.invalidInput" };
  }

  const record = await db.verificationToken.findUnique({
    where: { token: parsed.data.token },
  });

  if (!record || record.expires < new Date()) {
    return { success: false as const, error: "auth.resetTokenInvalid" };
  }

  const hashedPassword = await bcrypt.hash(parsed.data.password, 12);
  await db.$transaction([
    db.user.update({
      where: { email: record.identifier },
      data: { hashedPassword },
    }),
    db.verificationToken.delete({
      where: { identifier_token: { identifier: record.identifier, token: record.token } },
    }),
  ]);

  return { success: true as const };
}
