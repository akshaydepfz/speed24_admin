import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { PharmacyDetailPageLoader } from "@/app/pharmacies/[id]/pharmacy-detail-page-loader";
import type { Metadata } from "next";
import { Suspense } from "react";

export const instant = false;

type PageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  return {
    title: "Pharmacy — Speed24 Healthcare Admin",
    description: `Pharmacy ${id.slice(0, 8)}…`,
  };
}

export default function PharmacyDetailPage({ params }: PageProps) {
  return (
    <AdminShell header={adminHeaders.pharmacyDetails}>
      <Suspense
        fallback={
          <div className="rounded border border-outline bg-surface-subtle px-gutter-lg py-12 text-center font-body text-body-md text-text-muted">
            Loading pharmacy details…
          </div>
        }
      >
        <PharmacyDetailPageLoader params={params} />
      </Suspense>
    </AdminShell>
  );
}