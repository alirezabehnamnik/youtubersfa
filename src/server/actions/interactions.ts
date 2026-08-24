"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/server/auth";
import { db } from "@/server/db";
import type { RatingValue } from "@/generated/prisma/enums";

export async function toggleFavorite(youtuberId: string) {
  const session = await auth();
  if (!session?.user) {
    return { success: false as const, error: "auth.loginRequired" };
  }

  const existing = await db.favorite.findUnique({
    where: {
      userId_youtuberId: { userId: session.user.id, youtuberId },
    },
  });

  if (existing) {
    await db.favorite.delete({ where: { id: existing.id } });
    revalidatePath("/[locale]/dashboard/favorites", "page");
    return { success: true as const, favorited: false };
  }

  await db.favorite.create({
    data: { userId: session.user.id, youtuberId },
  });
  revalidatePath("/[locale]/dashboard/favorites", "page");
  return { success: true as const, favorited: true };
}

export async function setRating(youtuberId: string, value: RatingValue) {
  const session = await auth();
  if (!session?.user) {
    return { success: false as const, error: "auth.loginRequired" };
  }

  const existing = await db.rating.findUnique({
    where: {
      userId_youtuberId: { userId: session.user.id, youtuberId },
    },
  });

  await db.$transaction(async (tx) => {
    if (existing && existing.value === value) {
      // Same value clicked again — treat as un-rating.
      await tx.rating.delete({ where: { id: existing.id } });
      await tx.youtuber.update({
        where: { id: youtuberId },
        data:
          value === "UP"
            ? { ratingUpCount: { decrement: 1 } }
            : { ratingDownCount: { decrement: 1 } },
      });
      return;
    }

    if (existing) {
      await tx.rating.update({ where: { id: existing.id }, data: { value } });
      await tx.youtuber.update({
        where: { id: youtuberId },
        data:
          value === "UP"
            ? { ratingUpCount: { increment: 1 }, ratingDownCount: { decrement: 1 } }
            : { ratingDownCount: { increment: 1 }, ratingUpCount: { decrement: 1 } },
      });
      return;
    }

    await tx.rating.create({
      data: { userId: session.user.id, youtuberId, value },
    });
    await tx.youtuber.update({
      where: { id: youtuberId },
      data:
        value === "UP"
          ? { ratingUpCount: { increment: 1 } }
          : { ratingDownCount: { increment: 1 } },
    });
  });

  revalidatePath("/[locale]/channels/[slug]", "page");
  return { success: true as const };
}
