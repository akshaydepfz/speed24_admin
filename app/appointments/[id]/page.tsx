import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { AppointmentDetailPageLoader } from "@/app/appointments/[id]/appointment-detail-page-loader";
import type { Metadata } from "next";
import { DetailPageShimmer } from "@/components/loading";
import { Suspense } from "react";

export const instant = false;

type PageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  return {
    title: "Appointment — Speed24/7 Healthcare Admin",
    description: `Appointment ${id.slice(0, 8)}…`,
  };
}

export default function AppointmentDetailPage({ params }: PageProps) {
  return (
    <AdminShell header={adminHeaders.appointmentDetails}>
      <Suspense
        fallback={<DetailPageShimmer layout="split" />}
      >
        <AppointmentDetailPageLoader params={params} />
      </Suspense>
    </AdminShell>
  );
}