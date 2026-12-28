import { AdminShell } from "@/components/admin/admin-shell";
import { DashboardPageLoader } from "@/app/dashboard-page-loader";
import { Suspense } from "react";

type PageProps = {
  searchParams: Promise<{ range?: string }>;
};

export default function Home({ searchParams }: PageProps) {
  return (
    <AdminShell>
      <Suspense
        fallback={
          <div className="rounded border border-outline bg-surface-subtle px-gutter-lg py-12 text-center font-body text-body-md text-text-muted">
            Loading dashboard…
          </div>
        }
      >
        <DashboardPageLoader searchParams={searchParams} />
      </Suspense>
    </AdminShell>
  );
}