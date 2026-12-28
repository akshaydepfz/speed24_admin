import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { PlatformFeesPageLoader } from "@/app/settings/platform-fees-page-loader";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Platform Settings — Speed24 Healthcare Admin",
};

export default function SettingsPage() {
  return (
    <AdminShell header={adminHeaders.platformSettings}>
      <Suspense
        fallback={
          <div className="rounded border border-outline bg-surface-subtle px-gutter-lg py-12 text-center font-body text-body-md text-text-muted">
            Loading platform fees…
          </div>
        }
      >
        <PlatformFeesPageLoader />
      </Suspense>
    </AdminShell>
  );
}