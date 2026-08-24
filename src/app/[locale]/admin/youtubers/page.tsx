import { getTranslations, getLocale, setRequestLocale } from "next-intl/server";
import { Plus } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { listAdminYoutubers } from "@/server/queries/admin";
import { PaginationControl } from "@/components/channels/pagination-control";
import { YoutuberDeleteButton } from "@/components/admin/youtuber-delete-button";

export default async function AdminYoutubersPage({
  params,
  searchParams,
}: PageProps<"/[locale]/admin/youtubers">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { page: pageParam } = await searchParams;
  const page = Number(pageParam) || 1;

  const t = await getTranslations("Admin");
  const currentLocale = await getLocale();
  const { items, page: currentPage, pageCount } = await listAdminYoutubers(page);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">{t("youtubers")}</h1>
        <Link href="/admin/youtubers/new" className={buttonVariants({ size: "sm" })}>
          <Plus className="size-4" />
          {t("addNew")}
        </Link>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t("name")}</TableHead>
            <TableHead>{t("categories")}</TableHead>
            <TableHead>{t("enabled")}</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => (
            <TableRow key={item.id}>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Avatar size="sm">
                    <AvatarImage src={item.avatarUrl ?? undefined} alt={item.title} />
                    <AvatarFallback className="bg-primary/15 text-xs font-semibold text-primary">
                      {item.title.slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  <span>{item.title}</span>
                  {item.isVip ? <StatusBadge tone="vip" dot={false}>VIP</StatusBadge> : null}
                  {item.isTop ? <StatusBadge tone="primary" dot={false}>TOP</StatusBadge> : null}
                </div>
              </TableCell>
              <TableCell>
                {currentLocale === "fa" ? item.category.nameFa : item.category.nameEn}
              </TableCell>
              <TableCell>
                <StatusBadge tone={item.enabled ? "success" : "muted"}>
                  {item.enabled ? t("yes") : t("no")}
                </StatusBadge>
              </TableCell>
              <TableCell className="flex justify-end gap-1">
                <Link
                  href={`/admin/youtubers/${item.id}`}
                  className={buttonVariants({ variant: "ghost", size: "sm" })}
                >
                  {t("edit")}
                </Link>
                <YoutuberDeleteButton id={item.id} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <PaginationControl
        page={currentPage}
        pageCount={pageCount}
        basePath="/admin/youtubers"
        searchParams={{}}
      />
    </div>
  );
}
