import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { PharmacyDetailPageLoader } from "@/app/pharmacies/[id]/pharmacy-detail-page-loader";
import type { Metadata } from "next";
import { DetailPageShimmer } from "@/components/loading";
import { Suspense } from "react";

export const instant = false;

type PageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  return {
    title: "Pharmacy — Speed24/7 Healthcare Admin",
    description: `Pharmacy ${id.slice(0, 8)}…`,
  };
}

export default function PharmacyDetailPage({ params }: PageProps) {
  return (
    <AdminShell header={adminHeaders.pharmacyDetails}>
      <Suspense
        fallback={<DetailPageShimmer />}
      >
        <PharmacyDetailPageLoader params={params} />
      </Suspense>
    </AdminShell>
  );
}