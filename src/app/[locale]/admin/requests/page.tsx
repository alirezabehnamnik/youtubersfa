import { getTranslations, getLocale, setRequestLocale } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { listChannelRequests } from "@/server/queries/admin";
import { RequestActions } from "@/components/admin/request-actions";

export default async function AdminRequestsPage({
  params,
}: PageProps<"/[locale]/admin/requests">) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("Admin");
  const currentLocale = await getLocale();
  const requests = await listChannelRequests();

  const statusVariant = {
    PENDING: "outline",
    APPROVED: "default",
    REJECTED: "destructive",
  } as const;

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">{t("requests")}</h1>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t("channel")}</TableHead>
            <TableHead>{t("category")}</TableHead>
            <TableHead>{t("submittedBy")}</TableHead>
            <TableHead>{t("status")}</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {requests.map((request) => (
            <TableRow key={request.id}>
              <TableCell className="max-w-64 truncate">
                {request.channelUrlOrId}
              </TableCell>
              <TableCell>
                {request.category
                  ? currentLocale === "fa"
                    ? request.category.nameFa
                    : request.category.nameEn
                  : "—"}
              </TableCell>
              <TableCell>
                {request.submitter?.email ?? request.submitterEmail ?? "—"}
              </TableCell>
              <TableCell>
                <Badge variant={statusVariant[request.status]}>
                  {t(`status${request.status}`)}
                </Badge>
              </TableCell>
              <TableCell className="text-end">
                {request.status === "PENDING" ? (
                  <RequestActions id={request.id} />
                ) : null}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
