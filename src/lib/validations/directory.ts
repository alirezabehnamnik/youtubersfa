import { z } from "zod";

export const directorySortValues = [
  "top",
  "subscribers",
  "newest",
] as const;
export type DirectorySort = (typeof directorySortValues)[number];

export const channelRegionValues = ["IRAN", "GLOBAL"] as const;
export type ChannelRegionFilter = (typeof channelRegionValues)[number];

export const directorySearchParamsSchema = z.object({
  q: z.string().trim().max(100).optional(),
  category: z.string().trim().max(100).optional(),
  game: z.string().trim().max(200).optional(),
  tag: z.string().trim().max(200).optional(),
  region: z.enum(channelRegionValues).optional(),
  vip: z.literal("1").optional(),
  top: z.literal("1").optional(),
  minSubs: z.coerce.number().int().min(0).optional(),
  maxSubs: z.coerce.number().int().min(0).optional(),
  minViews: z.coerce.number().int().min(0).optional(),
  maxViews: z.coerce.number().int().min(0).optional(),
  sort: z.enum(directorySortValues).optional().default("top"),
  page: z.coerce.number().int().min(1).optional().default(1),
});

export type DirectorySearchParams = z.infer<
  typeof directorySearchParamsSchema
>;

export const DIRECTORY_PAGE_SIZE = 12;
