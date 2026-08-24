"use server";

import { headers } from "next/headers";
import { getLocale } from "next-intl/server";
import { db } from "@/server/db";
import { auth } from "@/server/auth";
import { verifyRecaptcha } from "@/lib/recaptcha";
import { rateLimit } from "@/lib/rate-limit";
import { channelRequestSchema } from "@/lib/validations/channel-request";

export async function submitChannelRequest(input: unknown) {
  const parsed = channelRequestSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false as const, error: "auth.invalidInput" };
  }

  const session = await auth();

  if (!session?.user && !parsed.data.submitterEmail) {
    return { success: false as const, error: "requests.emailRequired" };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const limited = rateLimit(`channel-request:${ip}`, {
    limit: 5,
    windowMs: 60 * 60 * 1000,
  });
  if (!limited.success) {
    return { success: false as const, error: "auth.rateLimited" };
  }

  const captchaOk = await verifyRecaptcha(parsed.data.recaptchaToken);
  if (!captchaOk) {
    return { success: false as const, error: "requests.captchaFailed" };
  }

  const locale = await getLocale();
  const tagNames = (parsed.data.tagNames ?? "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean)
    .slice(0, 10);

  await db.channelRequest.create({
    data: {
      channelUrlOrId: parsed.data.channelUrlOrId,
      categoryId: parsed.data.categoryId || null,
      tagNames,
      submitterEmail: session?.user ? null : parsed.data.submitterEmail,
      submitterId: session?.user?.id ?? null,
      locale: locale === "fa" ? "FA" : "EN",
    },
  });

  return { success: true as const };
}
