import { AdminShell } from "@/components/admin/admin-shell";
import { DashboardContent } from "@/components/dashboard/dashboard-content";

export default function Home() {
  return (
    <AdminShell>
      <DashboardContent />
    </AdminShell>
  );
}