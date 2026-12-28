import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { DeliveryPartnerDetailPageLoader } from "@/app/delivery-partners/[id]/delivery-partner-detail-page-loader";
import type { Metadata } from "next";
import { DetailPageShimmer } from "@/components/loading";
import { Suspense } from "react";

export const instant = false;

type PageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  return {
    title: "Delivery Partner — Speed24/7 Healthcare Admin",
    description: `Partner ${id.slice(0, 8)}…`,
  };
}

export default function DeliveryPartnerDetailPage({ params }: PageProps) {
  return (
    <AdminShell header={adminHeaders.deliveryPartnerDetails}>
      <Suspense
        fallback={<DetailPageShimmer />}
      >
        <DeliveryPartnerDetailPageLoader params={params} />
      </Suspense>
    </AdminShell>
  );
}