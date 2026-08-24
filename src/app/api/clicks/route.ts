import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/server/db";
import { getClientIp, hashIp } from "@/lib/hash";

const CLICK_DEDUPE_WINDOW_MS = 1000 * 60 * 60 * 24; // 24h

const bodySchema = z.object({
  youtuberId: z.string().min(1),
  type: z.enum([
    "PROFILE",
    "WEBSITE",
    "TWITCH",
    "APARAT",
    "INSTAGRAM",
    "TWITTER",
    "VIDEO",
  ]),
  activityId: z.string().min(1).optional(),
});

export async function POST(request: Request) {
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const { youtuberId, type, activityId } = parsed.data;
  const ipHash = hashIp(getClientIp(request.headers));

  const recent = await db.click.findFirst({
    where: {
      youtuberId,
      type,
      ipHash,
      createdAt: { gte: new Date(Date.now() - CLICK_DEDUPE_WINDOW_MS) },
    },
    select: { id: true },
  });

  if (!recent) {
    await db.click.create({
      data: { youtuberId, type, activityId, ipHash },
    });
  }

  return NextResponse.json({ ok: true });
}
