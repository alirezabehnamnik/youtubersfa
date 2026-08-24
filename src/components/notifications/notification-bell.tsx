import { getTranslations } from "next-intl/server";
import { auth } from "@/server/auth";
import { db } from "@/server/db";
import { NotificationDropdown } from "@/components/notifications/notification-dropdown";

export async function NotificationBell() {
  const session = await auth();
  if (!session?.user) return null;

  const t = await getTranslations("Notifications");

  const notifications = await db.notification.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    take: 10,
  });
  const unreadCount = await db.notification.count({
    where: { userId: session.user.id, readAt: null },
  });

  return (
    <NotificationDropdown
      notifications={notifications.map((n) => ({
        id: n.id,
        type: n.type,
        payload: n.payload as Record<string, unknown> | null,
        readAt: n.readAt ? n.readAt.toISOString() : null,
        createdAt: n.createdAt.toISOString(),
      }))}
      unreadCount={unreadCount}
      emptyLabel={t("empty")}
      markAllLabel={t("markAllRead")}
    />
  );
}
