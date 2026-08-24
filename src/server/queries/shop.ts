import { db } from "@/server/db";

export async function listShopCategories() {
  return db.shopCategory.findMany({
    where: { enabled: true },
    orderBy: { name: "asc" },
  });
}

export async function getShopCategoryBySlug(slug: string) {
  return db.shopCategory.findUnique({
    where: { slug, enabled: true },
    include: { subCategories: { where: { enabled: true }, orderBy: { name: "asc" } } },
  });
}

export async function getShopSubCategoryBySlug(slug: string) {
  return db.shopSubCategory.findUnique({
    where: { slug, enabled: true },
    include: {
      category: true,
      products: {
        where: { enabled: true },
        orderBy: { name: "asc" },
      },
    },
  });
}

export async function getShopProductBySlug(slug: string) {
  return db.shopProduct.findUnique({
    where: { slug, enabled: true },
    include: {
      subCategory: { include: { category: true } },
      features: { include: { options: true } },
    },
  });
}
