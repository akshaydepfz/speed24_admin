import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { DeliveryPartnersPageLoader } from "@/app/delivery-partners/delivery-partners-page-loader";
import type { Metadata } from "next";
import { ListPageShimmer } from "@/components/loading";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Delivery Partners — Speed24/7 Healthcare Admin",
};

type PageProps = {
  searchParams: Promise<{
    page?: string;
    limit?: string;
    search?: string;
    status?: string;
  }>;
};

export default function DeliveryPartnersPage({ searchParams }: PageProps) {
  return (
    <AdminShell header={adminHeaders.deliveryPartners}>
      <Suspense
        fallback={<ListPageShimmer />}
      >
        <DeliveryPartnersPageLoader searchParams={searchParams} />
      </Suspense>
    </AdminShell>
  );
}