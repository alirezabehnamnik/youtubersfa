import { NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "@/i18n/routing";
import { auth } from "@/server/auth";

const intlMiddleware = createMiddleware(routing);

const ADMIN_ROLES = new Set(["ADMIN", "SUPERADMIN"]);

export default auth((request) => {
  const segments = request.nextUrl.pathname.split("/").filter(Boolean);
  const hasLocalePrefix = (routing.locales as readonly string[]).includes(
    segments[0] ?? "",
  );
  const locale = hasLocalePrefix ? segments[0] : routing.defaultLocale;
  const section = hasLocalePrefix ? segments[1] : segments[0];

  if (section === "admin" || section === "dashboard") {
    const role = request.auth?.user?.role;

    if (!role) {
      const loginUrl = new URL(`/${locale}/login`, request.url);
      loginUrl.searchParams.set("callbackUrl", request.nextUrl.pathname);
      return NextResponse.redirect(loginUrl);
    }

    if (section === "admin" && !ADMIN_ROLES.has(role)) {
      return NextResponse.redirect(new URL(`/${locale}`, request.url));
    }
  }

  return intlMiddleware(request);
});

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
