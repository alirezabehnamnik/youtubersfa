"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/server/db";
import { requireAdmin } from "@/server/require-admin";
import { logAudit } from "@/server/audit";
import {
  shopCategorySchema,
  shopSubCategorySchema,
  shopProductSchema,
} from "@/lib/validations/admin";

export async function saveShopCategory(input: unknown) {
  const admin = await requireAdmin();
  const parsed = shopCategorySchema.safeParse(input);
  if (!parsed.success) return { success: false as const, error: "admin.invalidInput" };

  const { id, ...data } = parsed.data;
  const record = id
    ? await db.shopCategory.update({ where: { id }, data })
    : await db.shopCategory.create({ data });

  await logAudit({
    actorUserId: admin.id,
    action: id ? "shop_category.update" : "shop_category.create",
    entityType: "ShopCategory",
    entityId: record.id,
  });
  revalidatePath("/[locale]/admin/shop/categories", "page");
  return { success: true as const };
}

export async function deleteShopCategory(id: string) {
  const admin = await requireAdmin();
  await db.shopCategory.delete({ where: { id } });
  await logAudit({
    actorUserId: admin.id,
    action: "shop_category.delete",
    entityType: "ShopCategory",
    entityId: id,
  });
  revalidatePath("/[locale]/admin/shop/categories", "page");
  return { success: true as const };
}

export async function saveShopSubCategory(input: unknown) {
  const admin = await requireAdmin();
  const parsed = shopSubCategorySchema.safeParse(input);
  if (!parsed.success) return { success: false as const, error: "admin.invalidInput" };

  const { id, ...data } = parsed.data;
  const record = id
    ? await db.shopSubCategory.update({ where: { id }, data })
    : await db.shopSubCategory.create({ data });

  await logAudit({
    actorUserId: admin.id,
    action: id ? "shop_sub_category.update" : "shop_sub_category.create",
    entityType: "ShopSubCategory",
    entityId: record.id,
  });
  revalidatePath("/[locale]/admin/shop/sub-categories", "page");
  return { success: true as const };
}

export async function deleteShopSubCategory(id: string) {
  const admin = await requireAdmin();
  await db.shopSubCategory.delete({ where: { id } });
  await logAudit({
    actorUserId: admin.id,
    action: "shop_sub_category.delete",
    entityType: "ShopSubCategory",
    entityId: id,
  });
  revalidatePath("/[locale]/admin/shop/sub-categories", "page");
  return { success: true as const };
}

export async function saveShopProduct(input: unknown) {
  const admin = await requireAdmin();
  const parsed = shopProductSchema.safeParse(input);
  if (!parsed.success) return { success: false as const, error: "admin.invalidInput" };

  const { id, description, ...rest } = parsed.data;
  const data = { ...rest, description: description || null };

  const record = id
    ? await db.shopProduct.update({ where: { id }, data })
    : await db.shopProduct.create({ data: { ...data, tags: [] } });

  await logAudit({
    actorUserId: admin.id,
    action: id ? "shop_product.update" : "shop_product.create",
    entityType: "ShopProduct",
    entityId: record.id,
  });
  revalidatePath("/[locale]/admin/shop/products", "page");
  return { success: true as const };
}

export async function deleteShopProduct(id: string) {
  const admin = await requireAdmin();
  await db.shopProduct.delete({ where: { id } });
  await logAudit({
    actorUserId: admin.id,
    action: "shop_product.delete",
    entityType: "ShopProduct",
    entityId: id,
  });
  revalidatePath("/[locale]/admin/shop/products", "page");
  return { success: true as const };
}
