import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { DoctorsContent } from "@/components/doctors/doctors-content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Doctors — Speed24 Healthcare Admin",
};

export default function DoctorsPage() {
  return (
    <AdminShell header={adminHeaders.doctors}>
      <DoctorsContent />
    </AdminShell>
  );
}