import { db } from "@/server/db";

const ADMIN_PAGE_SIZE = 20;

export async function getAdminStats() {
  const [youtuberCount, pendingRequestCount, userCount, ticketOpenCount] =
    await Promise.all([
      db.youtuber.count(),
      db.channelRequest.count({ where: { status: "PENDING" } }),
      db.user.count(),
      db.ticket.count({ where: { status: { in: ["OPEN", "USER_REPLIED"] } } }),
    ]);

  return { youtuberCount, pendingRequestCount, userCount, ticketOpenCount };
}

export async function listAdminYoutubers(page = 1) {
  const skip = (page - 1) * ADMIN_PAGE_SIZE;
  const [items, total] = await Promise.all([
    db.youtuber.findMany({
      orderBy: { createdAt: "desc" },
      skip,
      take: ADMIN_PAGE_SIZE,
      include: { category: true },
    }),
    db.youtuber.count(),
  ]);
  return { items, total, page, pageCount: Math.max(1, Math.ceil(total / ADMIN_PAGE_SIZE)) };
}

export async function getYoutuberForEdit(id: string) {
  return db.youtuber.findUnique({
    where: { id },
    include: { games: true, tags: true },
  });
}

export async function listChannelRequests(status?: "PENDING" | "APPROVED" | "REJECTED") {
  return db.channelRequest.findMany({
    where: status ? { status } : undefined,
    orderBy: { createdAt: "desc" },
    include: { category: true, submitter: true },
    take: 100,
  });
}

export async function listAdminUsers(page = 1) {
  const skip = (page - 1) * ADMIN_PAGE_SIZE;
  const [items, total] = await Promise.all([
    db.user.findMany({
      orderBy: { createdAt: "desc" },
      skip,
      take: ADMIN_PAGE_SIZE,
      include: { vipRank: true },
    }),
    db.user.count(),
  ]);
  return { items, total, page, pageCount: Math.max(1, Math.ceil(total / ADMIN_PAGE_SIZE)) };
}

export async function listAuditLogs(page = 1) {
  const skip = (page - 1) * ADMIN_PAGE_SIZE;
  const [items, total] = await Promise.all([
    db.auditLog.findMany({
      orderBy: { createdAt: "desc" },
      skip,
      take: ADMIN_PAGE_SIZE,
      include: { actor: true },
    }),
    db.auditLog.count(),
  ]);
  return { items, total, page, pageCount: Math.max(1, Math.ceil(total / ADMIN_PAGE_SIZE)) };
}
