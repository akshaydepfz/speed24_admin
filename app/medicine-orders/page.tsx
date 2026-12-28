import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { MedicineOrdersContent } from "@/components/medicine-orders/medicine-orders-content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Medicine Orders — Speed24 Healthcare Admin",
};

export default function MedicineOrdersPage() {
  return (
    <AdminShell header={adminHeaders.medicineOrders}>
      <MedicineOrdersContent />
    </AdminShell>
  );
}