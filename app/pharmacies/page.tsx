import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { PharmaciesContent } from "@/components/pharmacies/pharmacies-content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pharmacies — Speed24 Healthcare Admin",
};

export default function PharmaciesPage() {
  return (
    <AdminShell header={adminHeaders.pharmacies}>
      <PharmaciesContent />
    </AdminShell>
  );
}