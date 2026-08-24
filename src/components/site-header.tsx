import { Suspense } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { UserNav } from "@/components/user-nav";
import { NotificationBell } from "@/components/notifications/notification-bell";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export function SiteHeader() {
  const t = useTranslations("Nav");

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" className="font-heading text-lg font-semibold">
          {t("brand")}
        </Link>
        <div className="flex items-center gap-2">
          <Link
            href="/vip"
            className={buttonVariants({ variant: "ghost", size: "sm" })}
          >
            {t("vip")}
          </Link>
          <Link
            href="/shop"
            className={buttonVariants({ variant: "ghost", size: "sm" })}
          >
            {t("shop")}
          </Link>
          <Link
            href="/requests/new"
            className={buttonVariants({ variant: "ghost", size: "sm" })}
          >
            {t("submitChannel")}
          </Link>
          <Suspense fallback={<Skeleton className="h-8 w-20" />}>
            <LocaleSwitcher />
          </Suspense>
          <ThemeToggle />
          <NotificationBell />
          <UserNav />
        </div>
      </div>
    </header>
  );
}
