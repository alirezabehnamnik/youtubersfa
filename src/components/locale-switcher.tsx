"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { routing } from "@/i18n/routing";

const LOCALE_LABELS: Record<string, string> = {
  fa: "فارسی",
  en: "English",
};

export function LocaleSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  return (
    <Select
      value={locale}
      onValueChange={(next) => {
        if (!next) return;
        const qs = searchParams.toString();
        router.replace(
          { pathname, query: qs ? Object.fromEntries(searchParams) : undefined },
          { locale: next },
        );
      }}
    >
      <SelectTrigger size="sm" aria-label="Locale">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {routing.locales.map((l) => (
          <SelectItem key={l} value={l}>
            {LOCALE_LABELS[l]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
