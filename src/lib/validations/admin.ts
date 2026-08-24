import { z } from "zod";

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const categorySchema = z.object({
  id: z.string().optional(),
  slug: z.string().trim().regex(slugPattern, "admin.slugInvalid"),
  nameFa: z.string().trim().min(1).max(80),
  nameEn: z.string().trim().min(1).max(80),
  enabled: z.boolean(),
});
export type CategoryInput = z.infer<typeof categorySchema>;

export const gameSchema = z.object({
  id: z.string().optional(),
  slug: z.string().trim().regex(slugPattern, "admin.slugInvalid"),
  name: z.string().trim().min(1).max(80),
  enabled: z.boolean(),
});
export type GameInput = z.infer<typeof gameSchema>;

export const tagSchema = z.object({
  id: z.string().optional(),
  slug: z.string().trim().regex(slugPattern, "admin.slugInvalid"),
  name: z.string().trim().min(1).max(80),
  enabled: z.boolean(),
});
export type TagInput = z.infer<typeof tagSchema>;

export const youtuberSchema = z.object({
  id: z.string().optional(),
  slug: z.string().trim().regex(slugPattern, "admin.slugInvalid"),
  title: z.string().trim().min(1).max(160),
  avatarUrl: z.string().trim().url().optional().or(z.literal("")),
  bannerUrl: z.string().trim().url().optional().or(z.literal("")),
  channelId: z.string().trim().min(1).max(80),
  description: z.string().trim().max(2000).optional().or(z.literal("")),
  subscriberCount: z.number().int().min(0),
  viewCount: z.number().int().min(0),
  categoryId: z.string().min(1, "admin.categoryRequired"),
  region: z.enum(["IRAN", "GLOBAL"]),
  isTop: z.boolean(),
  isVip: z.boolean(),
  enabled: z.boolean(),
  twitchUrl: z.string().trim().url().optional().or(z.literal("")),
  aparatUrl: z.string().trim().url().optional().or(z.literal("")),
  instagramUrl: z.string().trim().url().optional().or(z.literal("")),
  twitterUrl: z.string().trim().url().optional().or(z.literal("")),
  gameIds: z.array(z.string()),
  tagIds: z.array(z.string()),
});
export type YoutuberInput = z.infer<typeof youtuberSchema>;

export const vipRankSchema = z.object({
  id: z.string().optional(),
  name: z.string().trim().regex(slugPattern, "admin.slugInvalid"),
  title: z.string().trim().min(1).max(80),
  uploadQuota: z.number().int().min(0),
  price1Month: z.number().int().min(0),
  price3Month: z.number().int().min(0),
  enabled: z.boolean(),
});
export type VipRankInput = z.infer<typeof vipRankSchema>;

export const shopCategorySchema = z.object({
  id: z.string().optional(),
  slug: z.string().trim().regex(slugPattern, "admin.slugInvalid"),
  name: z.string().trim().min(1).max(80),
  enabled: z.boolean(),
});
export type ShopCategoryInput = z.infer<typeof shopCategorySchema>;

export const shopSubCategorySchema = z.object({
  id: z.string().optional(),
  slug: z.string().trim().regex(slugPattern, "admin.slugInvalid"),
  name: z.string().trim().min(1).max(80),
  categoryId: z.string().min(1, "admin.categoryRequired"),
  enabled: z.boolean(),
});
export type ShopSubCategoryInput = z.infer<typeof shopSubCategorySchema>;

export const shopProductSchema = z.object({
  id: z.string().optional(),
  slug: z.string().trim().regex(slugPattern, "admin.slugInvalid"),
  name: z.string().trim().min(1).max(160),
  code: z.string().trim().min(1).max(40),
  inventory: z.number().int().min(0),
  price: z.number().int().min(0),
  description: z.string().trim().max(2000).optional().or(z.literal("")),
  minimumQty: z.number().int().min(1),
  subCategoryId: z.string().min(1, "admin.subCategoryRequired"),
  enabled: z.boolean(),
});
export type ShopProductInput = z.infer<typeof shopProductSchema>;

export const departmentSchema = z.object({
  id: z.string().optional(),
  slug: z.string().trim().regex(slugPattern, "admin.slugInvalid"),
  name: z.string().trim().min(1).max(80),
  enabled: z.boolean(),
});
export type DepartmentInput = z.infer<typeof departmentSchema>;

export const rejectRequestSchema = z.object({
  id: z.string().min(1),
  reason: z.string().trim().max(500).optional(),
});

export const updateUserRoleSchema = z.object({
  id: z.string().min(1),
  role: z.enum(["USER", "ADMIN", "SUPERADMIN"]),
});
