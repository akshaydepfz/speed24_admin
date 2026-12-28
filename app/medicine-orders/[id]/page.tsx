import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { MedicineOrderDetailPageLoader } from "@/app/medicine-orders/[id]/medicine-order-detail-page-loader";
import type { Metadata } from "next";
import { Suspense } from "react";

export const instant = false;

type PageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `Order — Speed24 Healthcare Admin`,
    description: `Medicine order ${id.slice(0, 8)}…`,
  };
}

export default function MedicineOrderDetailPage({ params }: PageProps) {
  return (
    <AdminShell header={adminHeaders.medicineOrderDetails}>
      <Suspense
        fallback={
          <div className="rounded border border-outline bg-surface-subtle px-gutter-lg py-12 text-center font-body text-body-md text-text-muted">
            Loading order details…
          </div>
        }
      >
        <MedicineOrderDetailPageLoader params={params} />
      </Suspense>
    </AdminShell>
  );
}