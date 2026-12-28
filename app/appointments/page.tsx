import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { AppointmentsPageLoader } from "@/app/appointments/appointments-page-loader";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Appointments — Speed24 Healthcare Admin",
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
        fallback={
          <div className="rounded border border-outline bg-surface-subtle px-gutter-lg py-12 text-center font-body text-body-md text-text-muted">
            Loading appointments…
          </div>
        }
      >
        <AppointmentsPageLoader searchParams={searchParams} />
      </Suspense>
    </AdminShell>
  );
}