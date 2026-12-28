import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { PlatformFeesPageLoader } from "@/app/settings/platform-fees-page-loader";
import type { Metadata } from "next";
import { SettingsShimmer } from "@/components/loading";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Platform Settings — Speed24/7 Healthcare Admin",
};

export default function SettingsPage() {
  return (
    <AdminShell header={adminHeaders.platformSettings}>
      <Suspense
        fallback={<SettingsShimmer />}
      >
        <PlatformFeesPageLoader />
      </Suspense>
    </AdminShell>
  );
}