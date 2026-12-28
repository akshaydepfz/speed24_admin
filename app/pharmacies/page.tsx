import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { PharmaciesPageLoader } from "@/app/pharmacies/pharmacies-page-loader";
import type { Metadata } from "next";
import { ListPageShimmer } from "@/components/loading";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Pharmacies — Speed24/7 Healthcare Admin",
};

type PageProps = {
  searchParams: Promise<{
    page?: string;
    limit?: string;
    search?: string;
    status?: string;
  }>;
};

export default function PharmaciesPage({ searchParams }: PageProps) {
  return (
    <AdminShell header={adminHeaders.pharmacies}>
      <Suspense
        fallback={<ListPageShimmer />}
      >
        <PharmaciesPageLoader searchParams={searchParams} />
      </Suspense>
    </AdminShell>
  );
}