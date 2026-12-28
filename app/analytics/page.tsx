import { AnalyticsPageLoader } from "@/app/analytics/analytics-page-loader";
import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Analytics & Reports — Speed24 Healthcare Admin",
};

type PageProps = {
  searchParams: Promise<{ range?: string }>;
};

export default function AnalyticsPage({ searchParams }: PageProps) {
  return (
    <AdminShell header={adminHeaders.analytics}>
      <Suspense
        fallback={
          <div className="rounded border border-outline bg-surface-subtle px-gutter-lg py-12 text-center font-body text-body-md text-text-muted">
            Loading analytics…
          </div>
        }
      >
        <AnalyticsPageLoader searchParams={searchParams} />
      </Suspense>
    </AdminShell>
  );
}