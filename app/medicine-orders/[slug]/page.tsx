import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { MedicineOrderDetailContent } from "@/components/medicine-orders/medicine-order-detail-content";
import {
  getMedicineOrderDetail,
  medicineOrderDetailSlugs,
} from "@/lib/medicine-order-detail-data";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return medicineOrderDetailSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const order = getMedicineOrderDetail(slug);
  return {
    title: order
      ? `${order.orderId} — Speed24 Healthcare Admin`
      : "Order Details — Speed24 Healthcare Admin",
  };
}

export default async function MedicineOrderDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const order = getMedicineOrderDetail(slug);
  if (!order) notFound();

  return (
    <AdminShell header={adminHeaders.medicineOrderDetails}>
      <MedicineOrderDetailContent order={order} />
    </AdminShell>
  );
}