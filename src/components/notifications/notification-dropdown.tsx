"use client";

import { useTransition } from "react";
import { Bell } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  markNotificationRead,
  markAllNotificationsRead,
} from "@/server/actions/notifications";
import type { NotificationType } from "@/generated/prisma/enums";

type NotificationItem = {
  id: string;
  type: NotificationType;
  payload: Record<string, unknown> | null;
  readAt: string | null;
  createdAt: string;
};

function notificationHref(item: NotificationItem): string | null {
  if (item.type === "TICKET_REPLY" && item.payload?.ticketId) {
    return `/dashboard/tickets/${item.payload.ticketId}`;
  }
  if (item.type === "REQUEST_APPROVED" || item.type === "REQUEST_REJECTED") {
    return "/requests/new";
  }
  if (item.type === "VIP_EXPIRING" || item.type === "VIP_EXPIRED") {
    return "/vip";
  }
  return null;
}

export function NotificationDropdown({
  notifications,
  unreadCount,
  emptyLabel,
  markAllLabel,
}: {
  notifications: NotificationItem[];
  unreadCount: number;
  emptyLabel: string;
  markAllLabel: string;
}) {
  const t = useTranslations("Notifications");
  const [isPending, startTransition] = useTransition();

  function onOpenNotification(item: NotificationItem) {
    if (!item.readAt) {
      startTransition(() => {
        void markNotificationRead(item.id);
      });
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="size-4" />
            {unreadCount > 0 ? (
              <Badge className="absolute -end-1 -top-1 size-4 justify-center rounded-full p-0 text-[10px]">
                {unreadCount > 9 ? "9+" : unreadCount}
              </Badge>
            ) : null}
          </Button>
        }
      />
      <DropdownMenuContent align="end" className="w-80">
        <div className="flex items-center justify-between px-1.5 py-1">
          <DropdownMenuLabel className="p-0">{t("title")}</DropdownMenuLabel>
          {unreadCount > 0 ? (
            <Button
              variant="ghost"
              size="xs"
              disabled={isPending}
              onClick={() => startTransition(() => void markAllNotificationsRead())}
            >
              {markAllLabel}
            </Button>
          ) : null}
        </div>
        <DropdownMenuSeparator />
        {notifications.length === 0 ? (
          <p className="px-1.5 py-3 text-center text-sm text-muted-foreground">
            {emptyLabel}
          </p>
        ) : (
          notifications.map((item) => {
            const href = notificationHref(item);
            const label = (
              <span className={item.readAt ? "text-muted-foreground" : "font-medium"}>
                {t(`type${item.type}`)}
              </span>
            );
            return (
              <DropdownMenuItem
                key={item.id}
                onClick={() => onOpenNotification(item)}
                render={href ? <Link href={href}>{label}</Link> : <div>{label}</div>}
              />
            );
          })
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
