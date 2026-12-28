import { AdminShell } from "@/components/admin/admin-shell";
import { DashboardPageLoader } from "@/app/dashboard-page-loader";
import { DashboardShimmer } from "@/components/loading";
import { Suspense } from "react";

type PageProps = {
  searchParams: Promise<{ range?: string }>;
};

export default function Home({ searchParams }: PageProps) {
  return (
    <AdminShell>
      <Suspense
        fallback={<DashboardShimmer />}
      >
        <DashboardPageLoader searchParams={searchParams} />
      </Suspense>
    </AdminShell>
  );
}