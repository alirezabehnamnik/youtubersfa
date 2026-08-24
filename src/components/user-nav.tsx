import { getTranslations } from "next-intl/server";
import { LayoutDashboard, Heart, User, Shield, LogOut, LifeBuoy } from "lucide-react";
import { auth } from "@/server/auth";
import { signOutAction } from "@/server/actions/auth";
import { Link } from "@/i18n/navigation";
import { Button, buttonVariants } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export async function UserNav() {
  const t = await getTranslations("Nav");
  const session = await auth();

  if (!session?.user) {
    return (
      <div className="flex items-center gap-2">
        <Link href="/login" className={buttonVariants({ variant: "ghost", size: "sm" })}>
          {t("login")}
        </Link>
        <Link href="/register" className={buttonVariants({ size: "sm" })}>
          {t("register")}
        </Link>
      </div>
    );
  }

  const isAdmin = session.user.role === "ADMIN" || session.user.role === "SUPERADMIN";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="ghost" size="icon" className="rounded-full">
            <Avatar>
              <AvatarImage src={session.user.image ?? undefined} alt={session.user.name ?? ""} />
              <AvatarFallback>
                {(session.user.name ?? session.user.username).slice(0, 2)}
              </AvatarFallback>
            </Avatar>
          </Button>
        }
      />
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>{session.user.name}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          render={
            <Link href="/dashboard">
              <LayoutDashboard />
              {t("dashboard")}
            </Link>
          }
        />
        <DropdownMenuItem
          render={
            <Link href="/dashboard/favorites">
              <Heart />
              {t("favorites")}
            </Link>
          }
        />
        <DropdownMenuItem
          render={
            <Link href="/dashboard/tickets">
              <LifeBuoy />
              {t("tickets")}
            </Link>
          }
        />
        <DropdownMenuItem
          render={
            <Link href="/dashboard/profile">
              <User />
              {t("profile")}
            </Link>
          }
        />
        {isAdmin ? (
          <DropdownMenuItem
            render={
              <Link href="/admin">
                <Shield />
                {t("admin")}
              </Link>
            }
          />
        ) : null}
        <DropdownMenuSeparator />
        <form action={signOutAction}>
          <DropdownMenuItem
            render={
              <button type="submit" className="w-full">
                <LogOut />
                {t("logout")}
              </button>
            }
          />
        </form>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
