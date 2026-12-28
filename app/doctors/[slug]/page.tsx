import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { DoctorDetailContent } from "@/components/doctors/doctor-detail-content";
import {
  doctorDetailSlugs,
  getDoctorDetail,
} from "@/lib/doctor-detail-data";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return doctorDetailSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const doctor = getDoctorDetail(slug);
  return {
    title: doctor
      ? `${doctor.name} — Speed24 Healthcare Admin`
      : "Doctor Details — Speed24 Healthcare Admin",
  };
}

export default async function DoctorDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const doctor = getDoctorDetail(slug);
  if (!doctor) notFound();

  return (
    <AdminShell header={adminHeaders.doctorDetails}>
      <DoctorDetailContent doctor={doctor} />
    </AdminShell>
  );
}