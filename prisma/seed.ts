import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import bcrypt from "bcryptjs";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  const categories = await Promise.all(
    [
      { slug: "gaming", nameFa: "گیمینگ", nameEn: "Gaming" },
      { slug: "comedy", nameFa: "کمدی", nameEn: "Comedy" },
      { slug: "music", nameFa: "موسیقی", nameEn: "Music" },
      { slug: "education", nameFa: "آموزشی", nameEn: "Education" },
      { slug: "tech", nameFa: "تکنولوژی", nameEn: "Tech" },
      { slug: "vlog", nameFa: "ولاگ", nameEn: "Vlog" },
    ].map((c) => prisma.category.upsert({ where: { slug: c.slug }, update: {}, create: c }))
  );

  const games = await Promise.all(
    ["Dota 2", "CS:GO", "Valorant", "Minecraft", "PUBG", "Apex Legends"].map((name) =>
      prisma.game.upsert({
        where: { slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-") },
        update: {},
        create: { slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"), name },
      })
    )
  );

  const tags = await Promise.all(
    ["montage", "tutorial", "live", "shorts", "review", "highlights"].map((name) =>
      prisma.tag.upsert({ where: { slug: name }, update: {}, create: { slug: name, name } })
    )
  );

  await Promise.all(
    [
      { name: "bronze", title: "برنزی", uploadQuota: 1, price1Month: 50000, price3Month: 130000 },
      { name: "silver", title: "نقره‌ای", uploadQuota: 3, price1Month: 120000, price3Month: 320000 },
      { name: "gold", title: "طلایی", uploadQuota: 0, price1Month: 250000, price3Month: 650000 },
    ].map((r) => prisma.vipRank.upsert({ where: { name: r.name }, update: {}, create: r }))
  );

  await prisma.department.createMany({
    data: [
      { slug: "technical", name: "پشتیبانی فنی" },
      { slug: "billing", name: "مالی" },
      { slug: "management", name: "مدیریت" },
    ],
    skipDuplicates: true,
  });

  const adminEmail = process.env.SEED_ADMIN_EMAIL ?? "admin@youtubersfa.local";
  const adminPassword = process.env.SEED_ADMIN_PASSWORD ?? "ChangeMe123!";
  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      name: "Admin",
      username: "admin",
      email: adminEmail,
      hashedPassword: await bcrypt.hash(adminPassword, 12),
      role: "SUPERADMIN",
      emailVerified: new Date(),
    },
  });

  await prisma.user.upsert({
    where: { email: "user@youtubersfa.local" },
    update: {},
    create: {
      name: "Test User",
      username: "testuser",
      email: "user@youtubersfa.local",
      hashedPassword: await bcrypt.hash("Password123!", 12),
      role: "USER",
      emailVerified: new Date(),
    },
  });

  const sampleChannels = [
    {
      slug: "dota-legends-fa",
      title: "Dota Legends",
      channelId: "UCsample000000000000001",
      category: "gaming",
      gameNames: ["Dota 2", "CS:GO"],
      tagSlugs: ["montage", "highlights"],
      subs: 1_250_000,
      views: 180_000_000,
      isTop: true,
      isVip: true,
    },
    {
      slug: "valo-nights",
      title: "Valo Nights",
      channelId: "UCsample000000000000002",
      category: "gaming",
      gameNames: ["Valorant", "Apex Legends"],
      tagSlugs: ["live"],
      subs: 430_000,
      views: 52_000_000,
      isTop: false,
      isVip: false,
    },
    {
      slug: "khandevoone",
      title: "خنده‌وونه",
      channelId: "UCsample000000000000003",
      category: "comedy",
      gameNames: [],
      tagSlugs: ["shorts"],
      subs: 2_100_000,
      views: 410_000_000,
      isTop: true,
      isVip: false,
    },
    {
      slug: "sound-of-tehran",
      title: "Sound of Tehran",
      channelId: "UCsample000000000000004",
      category: "music",
      gameNames: [],
      tagSlugs: ["review"],
      subs: 890_000,
      views: 95_000_000,
      isTop: false,
      isVip: true,
    },
    {
      slug: "tech-baz",
      title: "تک‌باز",
      channelId: "UCsample000000000000005",
      category: "tech",
      gameNames: [],
      tagSlugs: ["review", "tutorial"],
      subs: 610_000,
      views: 71_000_000,
      isTop: false,
      isVip: false,
    },
    {
      slug: "roozegar-vlog",
      title: "روزگار",
      channelId: "UCsample000000000000006",
      category: "vlog",
      gameNames: [],
      tagSlugs: [],
      subs: 145_000,
      views: 12_000_000,
      isTop: false,
      isVip: false,
    },
  ];

  for (const ch of sampleChannels) {
    const category = categories.find((c) => c.slug === ch.category)!;
    const avatarUrl = `https://api.dicebear.com/9.x/thumbs/png?seed=${ch.slug}&size=400&backgroundColor=f3f4f6`;
    const bannerUrl = `https://placehold.co/1200x400/7a1414/f5f5f5/png?text=${encodeURIComponent(ch.title)}`;
    const sharedFields = {
      slug: ch.slug,
      title: ch.title,
      avatarUrl,
      bannerUrl,
      description: `${ch.title} — seeded sample channel for local development.`,
      categoryId: category.id,
      isTop: ch.isTop,
      isVip: ch.isVip,
      subscriberCount: ch.subs,
      viewCount: BigInt(ch.views),
    };
    const youtuber = await prisma.youtuber.upsert({
      where: { channelId: ch.channelId },
      update: sharedFields,
      create: {
        ...sharedFields,
        channelId: ch.channelId,
        region: "IRAN",
      },
    });

    for (const gameName of ch.gameNames) {
      const game = games.find((g) => g.name === gameName);
      if (!game) continue;
      await prisma.youtuberGame.upsert({
        where: { youtuberId_gameId: { youtuberId: youtuber.id, gameId: game.id } },
        update: {},
        create: { youtuberId: youtuber.id, gameId: game.id },
      });
    }

    for (const tagSlug of ch.tagSlugs) {
      const tag = tags.find((t) => t.slug === tagSlug);
      if (!tag) continue;
      await prisma.youtuberTag.upsert({
        where: { youtuberId_tagId: { youtuberId: youtuber.id, tagId: tag.id } },
        update: {},
        create: { youtuberId: youtuber.id, tagId: tag.id },
      });
    }

    const videoTitles = [
      `New upload from ${ch.title}`,
      `${ch.title} — behind the scenes`,
      `${ch.title} livestream highlights`,
    ];
    for (let i = 0; i < 3; i++) {
      const videoId = `${ch.channelId}-video-${i}`;
      const activityFields = {
        title: videoTitles[i],
        description: "Seeded sample video for local development.",
        thumbnailUrl: `https://placehold.co/640x360/1a1a1a/e5e5e5/png?text=${encodeURIComponent(`Video ${i + 1}`)}`,
        viewCount: Math.floor(ch.views / 200) + i * 1000,
        likeCount: Math.floor(ch.views / 5000),
        commentCount: Math.floor(ch.views / 20000),
      };
      await prisma.activity.upsert({
        where: { youtuberId_videoId: { youtuberId: youtuber.id, videoId } },
        update: activityFields,
        create: {
          youtuberId: youtuber.id,
          videoId,
          publishedAt: new Date(Date.now() - i * 1000 * 60 * 60 * 24 * 3),
          ...activityFields,
        },
      });
    }

    // A short synthetic growth history so trend charts have something to
    // draw. No natural unique key on (youtuberId, capturedAt) to upsert
    // against, so guard against re-seeding duplicating this every run.
    const hasSnapshots = await prisma.channelStatSnapshot.findFirst({
      where: { youtuberId: youtuber.id },
    });
    for (let day = hasSnapshots ? -1 : 30; day >= 0; day -= 5) {
      await prisma.channelStatSnapshot.create({
        data: {
          youtuberId: youtuber.id,
          subscriberCount: Math.max(0, ch.subs - day * 300),
          viewCount: BigInt(Math.max(0, ch.views - day * 40_000)),
          capturedAt: new Date(Date.now() - day * 1000 * 60 * 60 * 24),
        },
      });
    }
  }

  console.log("Seed complete.");
  console.log(`Admin login: ${adminEmail} / ${adminPassword} (change this in production)`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
