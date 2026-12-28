import type { AdminHeaderConfig } from "./admin-header";
import { adminHeaders } from "./admin-header";
import { AdminSidebar } from "./sidebar";
import { AdminTopHeader } from "./top-header";

export function AdminShell({
  children,
  header = adminHeaders.dashboard,
}: {
  children: React.ReactNode;
  header?: AdminHeaderConfig;
}) {
  return (
    <div className="h-dvh flex overflow-hidden bg-background text-on-background font-body antialiased">
      <AdminSidebar />
      <div className="flex-1 min-w-0 flex flex-col min-h-0 overflow-hidden">
        <AdminTopHeader config={header} />
        <main className="flex-1 min-h-0 overflow-y-auto p-page-margin flex flex-col gap-section">
          {children}
        </main>
      </div>
    </div>
  );
}