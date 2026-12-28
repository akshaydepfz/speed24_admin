import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { MedicineOrderDetailPageLoader } from "@/app/medicine-orders/[id]/medicine-order-detail-page-loader";
import type { Metadata } from "next";
import { DetailPageShimmer } from "@/components/loading";
import { Suspense } from "react";

export const instant = false;

type PageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `Order — Speed24/7 Healthcare Admin`,
    description: `Medicine order ${id.slice(0, 8)}…`,
  };
}

export default function MedicineOrderDetailPage({ params }: PageProps) {
  return (
    <AdminShell header={adminHeaders.medicineOrderDetails}>
      <Suspense
        fallback={<DetailPageShimmer layout="split" />}
      >
        <MedicineOrderDetailPageLoader params={params} />
      </Suspense>
    </AdminShell>
  );
}