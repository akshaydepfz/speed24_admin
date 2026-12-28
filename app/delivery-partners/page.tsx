import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { DeliveryPartnersPageLoader } from "@/app/delivery-partners/delivery-partners-page-loader";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Delivery Partners — Speed24 Healthcare Admin",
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
        fallback={
          <div className="rounded border border-outline bg-surface-subtle px-gutter-lg py-12 text-center font-body text-body-md text-text-muted">
            Loading delivery partners…
          </div>
        }
      >
        <DeliveryPartnersPageLoader searchParams={searchParams} />
      </Suspense>
    </AdminShell>
  );
}