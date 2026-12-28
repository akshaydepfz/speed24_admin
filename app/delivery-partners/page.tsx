import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { DeliveryPartnersContent } from "@/components/delivery-partners/delivery-partners-content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Delivery Partners — Speed24 Healthcare Admin",
};

export default function DeliveryPartnersPage() {
  return (
    <AdminShell header={adminHeaders.deliveryPartners}>
      <DeliveryPartnersContent />
    </AdminShell>
  );
}