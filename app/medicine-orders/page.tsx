import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { MedicineOrdersPageLoader } from "@/app/medicine-orders/medicine-orders-page-loader";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Medicine Orders — Speed24 Healthcare Admin",
};

type PageProps = {
  searchParams: Promise<{
    page?: string;
    limit?: string;
    search?: string;
    status?: string;
  }>;
};

export default function MedicineOrdersPage({ searchParams }: PageProps) {
  return (
    <AdminShell header={adminHeaders.medicineOrders}>
      <Suspense
        fallback={
          <div className="rounded border border-outline bg-surface-subtle px-gutter-lg py-12 text-center font-body text-body-md text-text-muted">
            Loading medicine orders…
          </div>
        }
      >
        <MedicineOrdersPageLoader searchParams={searchParams} />
      </Suspense>
    </AdminShell>
  );
}