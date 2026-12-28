import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { DeliveryPartnerDetailPageLoader } from "@/app/delivery-partners/[id]/delivery-partner-detail-page-loader";
import type { Metadata } from "next";
import { Suspense } from "react";

export const instant = false;

type PageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  return {
    title: "Delivery Partner — Speed24 Healthcare Admin",
    description: `Partner ${id.slice(0, 8)}…`,
  };
}

export default function DeliveryPartnerDetailPage({ params }: PageProps) {
  return (
    <AdminShell header={adminHeaders.deliveryPartnerDetails}>
      <Suspense
        fallback={
          <div className="rounded border border-outline bg-surface-subtle px-gutter-lg py-12 text-center font-body text-body-md text-text-muted">
            Loading partner details…
          </div>
        }
      >
        <DeliveryPartnerDetailPageLoader params={params} />
      </Suspense>
    </AdminShell>
  );
}