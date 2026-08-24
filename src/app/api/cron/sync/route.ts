import { NextResponse } from "next/server";
import {
  syncChannelStats,
  syncChannelActivities,
  expireVipRanks,
} from "@/server/youtube/sync";

// Fallback trigger for when the standalone worker/ process isn't running
// (e.g. a platform that can't run a long-lived Node process) — an
// external scheduler (Vercel Cron, GitHub Actions, etc.) can hit this on
// an interval instead. Guarded by a bearer secret, not session auth,
// since it's meant to be called by a machine, not a logged-in admin.
export async function POST(request: Request) {
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Sequential, not Promise.all: both stats and activities increment the
  // same SyncState quota counter, and running them concurrently would
  // race the read-modify-write on its daily-reset check.
  const stats = await syncChannelStats();
  const activities = await syncChannelActivities();
  const vip = await expireVipRanks();

  return NextResponse.json({ stats, activities, vip });
}
