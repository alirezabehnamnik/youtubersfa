import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function getPageNumbers(page: number, pageCount: number): (number | "ellipsis")[] {
  const pages = new Set<number>([1, pageCount, page, page - 1, page + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= pageCount).sort((a, b) => a - b);

  const result: (number | "ellipsis")[] = [];
  let prev: number | undefined;
  for (const p of sorted) {
    if (prev !== undefined && p - prev > 1) result.push("ellipsis");
    result.push(p);
    prev = p;
  }
  return result;
}

export function PaginationControl({
  page,
  pageCount,
  basePath,
  searchParams,
}: {
  page: number;
  pageCount: number;
  basePath: string;
  searchParams: Record<string, string | undefined>;
}) {
  const t = useTranslations("Directory");

  if (pageCount <= 1) return null;

  function hrefFor(targetPage: number) {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(searchParams)) {
      if (value) params.set(key, value);
    }
    if (targetPage > 1) params.set("page", String(targetPage));
    const qs = params.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  }

  const pageNumbers = getPageNumbers(page, pageCount);

  return (
    <nav className="flex items-center justify-center gap-1" aria-label={t("pagination")}>
      <Link
        href={hrefFor(Math.max(1, page - 1))}
        aria-disabled={page <= 1}
        aria-label={t("previous")}
        className={cn(
          buttonVariants({ variant: "ghost", size: "icon" }),
          page <= 1 && "pointer-events-none opacity-50",
        )}
      >
        <ChevronLeft className="size-4 rtl:rotate-180" />
      </Link>

      {pageNumbers.map((p, i) =>
        p === "ellipsis" ? (
          <span
            key={`ellipsis-${i}`}
            aria-hidden
            className="flex size-8 items-center justify-center text-muted-foreground"
          >
            <MoreHorizontal className="size-4" />
          </span>
        ) : (
          <Link
            key={p}
            href={hrefFor(p)}
            aria-current={p === page ? "page" : undefined}
            className={cn(
              buttonVariants({ variant: p === page ? "outline" : "ghost", size: "icon" }),
              "tabular-stat",
            )}
          >
            {p}
          </Link>
        ),
      )}

      <Link
        href={hrefFor(Math.min(pageCount, page + 1))}
        aria-disabled={page >= pageCount}
        aria-label={t("next")}
        className={cn(
          buttonVariants({ variant: "ghost", size: "icon" }),
          page >= pageCount && "pointer-events-none opacity-50",
        )}
      >
        <ChevronRight className="size-4 rtl:rotate-180" />
      </Link>
    </nav>
  );
}
