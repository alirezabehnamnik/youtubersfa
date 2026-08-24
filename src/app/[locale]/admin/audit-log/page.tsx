import { getTranslations, getLocale, setRequestLocale } from "next-intl/server";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { listAuditLogs } from "@/server/queries/admin";
import { PaginationControl } from "@/components/channels/pagination-control";

export default async function AdminAuditLogPage({
  params,
  searchParams,
}: PageProps<"/[locale]/admin/audit-log">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { page: pageParam } = await searchParams;
  const page = Number(pageParam) || 1;

  const [t, currentLocale, { items, page: currentPage, pageCount }] = await Promise.all([
    getTranslations("Admin"),
    getLocale(),
    listAuditLogs(page),
  ]);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">{t("auditLog")}</h1>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t("actor")}</TableHead>
            <TableHead>{t("action")}</TableHead>
            <TableHead>{t("entity")}</TableHead>
            <TableHead>{t("date")}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((log) => (
            <TableRow key={log.id}>
              <TableCell>{log.actor.name}</TableCell>
              <TableCell className="font-mono text-xs">{log.action}</TableCell>
              <TableCell className="font-mono text-xs">
                {log.entityType}:{log.entityId.slice(0, 8)}
              </TableCell>
              <TableCell>
                {new Intl.DateTimeFormat(currentLocale === "fa" ? "fa-IR" : "en-US", {
                  dateStyle: "medium",
                  timeStyle: "short",
                }).format(log.createdAt)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <PaginationControl
        page={currentPage}
        pageCount={pageCount}
        basePath="/admin/audit-log"
        searchParams={{}}
      />
    </div>
  );
}
