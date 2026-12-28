import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { CustomersContent } from "@/components/customers/customers-content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Customers — Speed24 Healthcare Admin",
};

export default function CustomersPage() {
  return (
    <AdminShell header={adminHeaders.customers}>
      <CustomersContent />
    </AdminShell>
  );
}