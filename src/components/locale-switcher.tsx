"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";

// Only two locales exist (fa/en), so a picker is overkill — one click
// flips straight to the other language, showing that language's own name
// as the button label (not the current one).
const OTHER_LOCALE: Record<string, string> = { fa: "en", en: "fa" };
const LOCALE_LABELS: Record<string, string> = { fa: "فارسی", en: "English" };

export function LocaleSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const next = OTHER_LOCALE[locale] ?? "en";

  function onClick() {
    const qs = searchParams.toString();
    router.replace(
      { pathname, query: qs ? Object.fromEntries(searchParams) : undefined },
      { locale: next },
    );
  }

  return (
    <Button variant="ghost" size="sm" onClick={onClick} aria-label={LOCALE_LABELS[next]}>
      {LOCALE_LABELS[next]}
    </Button>
  );
}
