"use client";

import {
  LayoutDashboard,
  Users2,
  FolderTree,
  Gamepad2,
  Tags,
  Inbox,
  Users,
  ScrollText,
  Crown,
  Store,
  Layers,
  Package,
  Building2,
  LifeBuoy,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const ITEMS = [
  { href: "/admin" as const, icon: LayoutDashboard, key: "overview" },
  { href: "/admin/youtubers" as const, icon: Users2, key: "youtubers" },
  { href: "/admin/categories" as const, icon: FolderTree, key: "categories" },
  { href: "/admin/games" as const, icon: Gamepad2, key: "games" },
  { href: "/admin/tags" as const, icon: Tags, key: "tags" },
  { href: "/admin/requests" as const, icon: Inbox, key: "requests" },
  { href: "/admin/vip-ranks" as const, icon: Crown, key: "vipRanks" },
  { href: "/admin/shop/categories" as const, icon: Store, key: "shopCategories" },
  { href: "/admin/shop/sub-categories" as const, icon: Layers, key: "shopSubCategories" },
  { href: "/admin/shop/products" as const, icon: Package, key: "shopProducts" },
  { href: "/admin/departments" as const, icon: Building2, key: "departments" },
  { href: "/admin/tickets" as const, icon: LifeBuoy, key: "tickets" },
  { href: "/admin/users" as const, icon: Users, key: "users" },
  { href: "/admin/audit-log" as const, icon: ScrollText, key: "auditLog" },
];

export function AdminNav() {
  const t = useTranslations("Admin");
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1">
      {ITEMS.map((item) => {
        const active =
          item.href === "/admin" ? pathname === item.href : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              active
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            <item.icon className="size-4" />
            {t(item.key)}
          </Link>
        );
      })}
    </nav>
  );
}
