import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { AppointmentDetailContent } from "@/components/appointments/appointment-detail-content";
import {
  appointmentDetailSlugs,
  getAppointmentDetail,
} from "@/lib/appointment-detail-data";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return appointmentDetailSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const appointment = getAppointmentDetail(slug);
  return {
    title: appointment
      ? `${appointment.id} — Speed24 Healthcare Admin`
      : "Appointment Details — Speed24 Healthcare Admin",
  };
}

export default async function AppointmentDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const appointment = getAppointmentDetail(slug);
  if (!appointment) notFound();

  return (
    <AdminShell header={adminHeaders.appointmentDetails}>
      <AppointmentDetailContent appointment={appointment} />
    </AdminShell>
  );
}