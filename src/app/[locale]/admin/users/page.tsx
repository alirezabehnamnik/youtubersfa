import { getTranslations, setRequestLocale } from "next-intl/server";
import { auth } from "@/server/auth";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { listAdminUsers } from "@/server/queries/admin";
import { PaginationControl } from "@/components/channels/pagination-control";
import { UserRoleSelect } from "@/components/admin/user-role-select";

export default async function AdminUsersPage({
  params,
  searchParams,
}: PageProps<"/[locale]/admin/users">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { page: pageParam } = await searchParams;
  const page = Number(pageParam) || 1;

  const [t, session, { items, page: currentPage, pageCount }] = await Promise.all([
    getTranslations("Admin"),
    auth(),
    listAdminUsers(page),
  ]);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">{t("users")}</h1>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t("name")}</TableHead>
            <TableHead>{t("email")}</TableHead>
            <TableHead>{t("vipRank")}</TableHead>
            <TableHead>{t("role")}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((user) => (
            <TableRow key={user.id}>
              <TableCell>{user.name}</TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>{user.vipRank?.title ?? "—"}</TableCell>
              <TableCell>
                <UserRoleSelect
                  userId={user.id}
                  role={user.role}
                  disabled={
                    user.id === session?.user.id ||
                    (user.role === "SUPERADMIN" && session?.user.role !== "SUPERADMIN")
                  }
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <PaginationControl
        page={currentPage}
        pageCount={pageCount}
        basePath="/admin/users"
        searchParams={{}}
      />
    </div>
  );
}
