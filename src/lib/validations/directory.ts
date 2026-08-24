import { z } from "zod";

export const directorySortValues = [
  "top",
  "subscribers",
  "newest",
] as const;
export type DirectorySort = (typeof directorySortValues)[number];

export const directorySearchParamsSchema = z.object({
  q: z.string().trim().max(100).optional(),
  category: z.string().trim().max(100).optional(),
  game: z.string().trim().max(100).optional(),
  tag: z.string().trim().max(100).optional(),
  sort: z.enum(directorySortValues).optional().default("top"),
  page: z.coerce.number().int().min(1).optional().default(1),
});

export type DirectorySearchParams = z.infer<
  typeof directorySearchParamsSchema
>;

export const DIRECTORY_PAGE_SIZE = 12;
