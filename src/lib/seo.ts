import type { Metadata } from "next";
import { routing } from "@/i18n/routing";

const configuredUrl = process.env.AUTH_URL;
export const publicSiteUrl = configuredUrl && !/^https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/i.test(configuredUrl) ? configuredUrl.replace(/\/$/, "") : undefined;

export function pageAlternates(locale: string, path = ""): Metadata['alternates'] {
  return publicSiteUrl ? { canonical: `${publicSiteUrl}/${locale}${path}`, languages: Object.fromEntries(routing.locales.map((language) => [language, `${publicSiteUrl}/${language}${path}`])) } : undefined;
}
