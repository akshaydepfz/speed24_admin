import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { AppointmentsContent } from "@/components/appointments/appointments-content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Appointments — Speed24 Healthcare Admin",
};

export default function AppointmentsPage() {
  return (
    <AdminShell header={adminHeaders.appointments}>
      <AppointmentsContent />
    </AdminShell>
  );
}