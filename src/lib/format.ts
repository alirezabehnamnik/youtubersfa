const COMPACT_FORMATTERS: Record<string, Intl.NumberFormat> = {};

function getCompactFormatter(locale: string) {
  return (COMPACT_FORMATTERS[locale] ??= new Intl.NumberFormat(
    locale === "fa" ? "fa-IR" : "en-US",
    { notation: "compact", maximumFractionDigits: 1 },
  ));
}

export function formatCompactNumber(value: number | bigint, locale: string) {
  return getCompactFormatter(locale).format(value);
}
