import "dotenv/config";
import cron from "node-cron";
import {
  syncChannelStats,
  syncChannelActivities,
  expireVipRanks,
} from "../src/server/youtube/sync";

// Standalone process — run with `npm run worker` (or its own container in
// production, see docker/Dockerfile.worker). Not part of the Next.js
// request lifecycle; `/api/cron/sync` is the fallback trigger for
// deployments that can't run a long-lived process.

console.log("[worker] starting YoutubersFa sync worker");

cron.schedule(
  "0 */6 * * *", // every 6 hours
  async () => {
    console.log("[worker] syncChannelStats starting");
    const result = await syncChannelStats();
    console.log("[worker] syncChannelStats done", result);
  },
  { noOverlap: true, name: "sync-channel-stats" },
);

cron.schedule(
  "0 */3 * * *", // every 3 hours
  async () => {
    console.log("[worker] syncChannelActivities starting");
    const result = await syncChannelActivities();
    console.log("[worker] syncChannelActivities done", result);
  },
  { noOverlap: true, name: "sync-channel-activities" },
);

cron.schedule(
  "0 3 * * *", // daily at 03:00
  async () => {
    console.log("[worker] expireVipRanks starting");
    const result = await expireVipRanks();
    console.log("[worker] expireVipRanks done", result);
  },
  { noOverlap: true, name: "expire-vip-ranks" },
);
