import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { DoctorDetailPageLoader } from "@/app/doctors/[id]/doctor-detail-page-loader";
import type { Metadata } from "next";
import { Suspense } from "react";

export const instant = false;

type PageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  return {
    title: "Doctor — Speed24 Healthcare Admin",
    description: `Doctor ${id.slice(0, 8)}…`,
  };
}

export default function DoctorDetailPage({ params }: PageProps) {
  return (
    <AdminShell header={adminHeaders.doctorDetails}>
      <Suspense
        fallback={
          <div className="rounded border border-outline bg-surface-subtle px-gutter-lg py-12 text-center font-body text-body-md text-text-muted">
            Loading doctor details…
          </div>
        }
      >
        <DoctorDetailPageLoader params={params} />
      </Suspense>
    </AdminShell>
  );
}