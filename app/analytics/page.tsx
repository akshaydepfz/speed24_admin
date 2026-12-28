import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { AnalyticsContent } from "@/components/analytics/analytics-content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Analytics & Reports — Speed24 Healthcare Admin",
};

export default function AnalyticsPage() {
  return (
    <AdminShell header={adminHeaders.analytics}>
      <AnalyticsContent />
    </AdminShell>
  );
}