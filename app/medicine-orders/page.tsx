import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { MedicineOrdersPageLoader } from "@/app/medicine-orders/medicine-orders-page-loader";
import type { Metadata } from "next";
import { ListPageShimmer } from "@/components/loading";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Medicine Orders — Speed24/7 Healthcare Admin",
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
        fallback={<ListPageShimmer statCards={5} />}
      >
        <MedicineOrdersPageLoader searchParams={searchParams} />
      </Suspense>
    </AdminShell>
  );
}