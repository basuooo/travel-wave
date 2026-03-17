import { requireAdminAuth } from "@/lib/auth/session";
import { AdminShell } from "@/components/admin/admin-sidebar";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  await requireAdminAuth();
  return <AdminShell>{children}</AdminShell>;
}
