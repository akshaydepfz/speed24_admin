import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { PharmacyDetailContent } from "@/components/pharmacies/pharmacy-detail-content";
import {
  getPharmacyDetail,
  pharmacyDetailSlugs,
} from "@/lib/pharmacy-detail-data";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return pharmacyDetailSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const pharmacy = getPharmacyDetail(slug);
  return {
    title: pharmacy
      ? `${pharmacy.name} — Speed24 Healthcare Admin`
      : "Pharmacy Details — Speed24 Healthcare Admin",
  };
}

export default async function PharmacyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const pharmacy = getPharmacyDetail(slug);
  if (!pharmacy) notFound();

  return (
    <AdminShell header={adminHeaders.pharmacyDetails}>
      <PharmacyDetailContent pharmacy={pharmacy} />
    </AdminShell>
  );
}