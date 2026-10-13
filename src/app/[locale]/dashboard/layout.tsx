import { DashboardNav } from "@/components/dashboard/dashboard-nav";

export const metadata = { robots: { index: false, follow: false } };

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-[200px_1fr]">
      <aside>
        <DashboardNav />
      </aside>
      <div>{children}</div>
    </div>
  );
}
