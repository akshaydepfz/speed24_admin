import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { AppointmentsPageLoader } from "@/app/appointments/appointments-page-loader";
import type { Metadata } from "next";
import { ListPageShimmer } from "@/components/loading";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Appointments — Speed24/7 Healthcare Admin",
};

type PageProps = {
  searchParams: Promise<{
    page?: string;
    limit?: string;
    search?: string;
    status?: string;
  }>;
};

export default function AppointmentsPage({ searchParams }: PageProps) {
  return (
    <AdminShell header={adminHeaders.appointments}>
      <Suspense
        fallback={<ListPageShimmer variant="appointments" statCards={4} />}
      >
        <AppointmentsPageLoader searchParams={searchParams} />
      </Suspense>
    </AdminShell>
  );
}