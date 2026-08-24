import { Suspense } from "react";
import { useTranslations } from "next-intl";
import { Home, Menu } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { UserNav } from "@/components/user-nav";
import { NotificationBell } from "@/components/notifications/notification-bell";
import { Button, buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/vip" as const, key: "vip" as const },
  { href: "/shop" as const, key: "shop" as const },
  { href: "/requests/new" as const, key: "submitChannel" as const },
];

export function SiteHeader() {
  const t = useTranslations("Nav");

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4">
        <div className="flex items-center gap-1">
          <Sheet>
            <SheetTrigger
              render={
                <Button variant="ghost" size="icon" className="md:hidden" />
              }
            >
              <Menu className="size-5" />
              <span className="sr-only">{t("brand")}</span>
            </SheetTrigger>
            <SheetContent side="start">
              <SheetHeader>
                <SheetTitle>{t("brand")}</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1">
                <SheetClose
                  render={<Link href="/" />}
                  className={cn(buttonVariants({ variant: "ghost" }), "h-10 justify-start")}
                >
                  {t("home")}
                </SheetClose>
                {NAV_LINKS.map((link) => (
                  <SheetClose
                    key={link.href}
                    render={<Link href={link.href} />}
                    className={cn(
                      buttonVariants({ variant: "ghost" }),
                      "h-10 justify-start",
                    )}
                  >
                    {t(link.key)}
                  </SheetClose>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
          <Link
            href="/"
            className={buttonVariants({ variant: "ghost", size: "icon" })}
          >
            <Home className="size-5" />
            <span className="sr-only">{t("home")}</span>
          </Link>
          <Link href="/" className="font-heading text-lg font-semibold">
            {t("brand")}
          </Link>
        </div>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
              {t(link.key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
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
