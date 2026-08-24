"use client";

import { LayoutDashboard, Heart, User, Upload, LifeBuoy } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const ITEMS = [
  { href: "/dashboard" as const, icon: LayoutDashboard, key: "overview" },
  { href: "/dashboard/favorites" as const, icon: Heart, key: "favorites" },
  { href: "/dashboard/upload" as const, icon: Upload, key: "upload" },
  { href: "/dashboard/tickets" as const, icon: LifeBuoy, key: "tickets" },
  { href: "/dashboard/profile" as const, icon: User, key: "profile" },
];

export function DashboardNav() {
  const t = useTranslations("Dashboard");
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1">
      {ITEMS.map((item) => {
        const active = pathname === item.href;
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
