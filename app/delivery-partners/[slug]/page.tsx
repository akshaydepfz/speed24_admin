import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { DeliveryPartnerDetailContent } from "@/components/delivery-partners/delivery-partner-detail-content";
import {
  deliveryPartnerDetailSlugs,
  getDeliveryPartnerDetail,
} from "@/lib/delivery-partner-detail-data";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return deliveryPartnerDetailSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const partner = getDeliveryPartnerDetail(slug);
  return {
    title: partner
      ? `${partner.name} — Speed24 Healthcare Admin`
      : "Partner Details — Speed24 Healthcare Admin",
  };
}

export default async function DeliveryPartnerDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const partner = getDeliveryPartnerDetail(slug);
  if (!partner) notFound();

  return (
    <AdminShell header={adminHeaders.deliveryPartnerDetails}>
      <DeliveryPartnerDetailContent partner={partner} />
    </AdminShell>
  );
}