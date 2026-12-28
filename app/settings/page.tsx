import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { PlatformSettingsContent } from "@/components/platform-settings/platform-settings-content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Platform Settings — Speed24 Healthcare Admin",
};

export default function SettingsPage() {
  return (
    <AdminShell header={adminHeaders.platformSettings}>
      <PlatformSettingsContent />
    </AdminShell>
  );
}