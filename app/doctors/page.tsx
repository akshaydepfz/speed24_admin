import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { DoctorsPageLoader } from "@/app/doctors/doctors-page-loader";
import type { Metadata } from "next";
import { ListPageShimmer } from "@/components/loading";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Doctors — Speed24/7 Healthcare Admin",
};

type PageProps = {
  searchParams: Promise<{
    page?: string;
    limit?: string;
    search?: string;
    status?: string;
  }>;
};

export default function DoctorsPage({ searchParams }: PageProps) {
  return (
    <AdminShell header={adminHeaders.doctors}>
      <Suspense
        fallback={<ListPageShimmer />}
      >
        <DoctorsPageLoader searchParams={searchParams} />
      </Suspense>
    </AdminShell>
  );
}