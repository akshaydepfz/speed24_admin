import { AnalyticsPageLoader } from "@/app/analytics/analytics-page-loader";
import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import type { Metadata } from "next";
import { AnalyticsShimmer } from "@/components/loading";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Analytics & Reports — Speed24/7 Healthcare Admin",
};

type PageProps = {
  searchParams: Promise<{ range?: string }>;
};

export default function AnalyticsPage({ searchParams }: PageProps) {
  return (
    <AdminShell header={adminHeaders.analytics}>
      <Suspense
        fallback={<AnalyticsShimmer />}
      >
        <AnalyticsPageLoader searchParams={searchParams} />
      </Suspense>
    </AdminShell>
  );
}