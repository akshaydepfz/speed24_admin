import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { CustomersPageLoader } from "@/app/customers/customers-page-loader";
import type { Metadata } from "next";
import { ListPageShimmer } from "@/components/loading";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Customers — Speed24/7 Healthcare Admin",
};

type PageProps = {
  searchParams: Promise<{
    page?: string;
    limit?: string;
    search?: string;
  }>;
};

export default function CustomersPage({ searchParams }: PageProps) {
  return (
    <AdminShell header={adminHeaders.customers}>
      <Suspense fallback={<ListPageShimmer statCards={3} />}>
        <CustomersPageLoader searchParams={searchParams} />
      </Suspense>
    </AdminShell>
  );
}