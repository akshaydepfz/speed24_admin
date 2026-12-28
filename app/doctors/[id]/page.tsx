import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { DoctorDetailPageLoader } from "@/app/doctors/[id]/doctor-detail-page-loader";
import type { Metadata } from "next";
import { DetailPageShimmer } from "@/components/loading";
import { Suspense } from "react";

export const instant = false;

type PageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  return {
    title: "Doctor — Speed24/7 Healthcare Admin",
    description: `Doctor ${id.slice(0, 8)}…`,
  };
}

export default function DoctorDetailPage({ params }: PageProps) {
  return (
    <AdminShell header={adminHeaders.doctorDetails}>
      <Suspense
        fallback={<DetailPageShimmer />}
      >
        <DoctorDetailPageLoader params={params} />
      </Suspense>
    </AdminShell>
  );
}