import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { UploadLog } from "@/generated/prisma/client";

const STATUS_VARIANT = {
  PENDING: "outline",
  SUCCESS: "default",
  FAILED: "destructive",
} as const;

export function UploadHistory({ logs }: { logs: UploadLog[] }) {
  const t = useTranslations("Upload");

  if (logs.length === 0) {
    return <p className="text-sm text-muted-foreground">{t("noUploads")}</p>;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{t("videoTitle")}</TableHead>
          <TableHead>{t("status")}</TableHead>
          <TableHead>{t("date")}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {logs.map((log) => (
          <TableRow key={log.id}>
            <TableCell>{log.videoName}</TableCell>
            <TableCell>
              <Badge variant={STATUS_VARIANT[log.status]}>{t(`status${log.status}`)}</Badge>
              {log.errorMessage ? (
                <p className="text-xs text-destructive">{log.errorMessage}</p>
              ) : null}
            </TableCell>
            <TableCell>
              {new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(
                log.createdAt,
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
