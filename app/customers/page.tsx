import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { CustomersPageLoader } from "@/app/customers/customers-page-loader";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Customers — Speed24 Healthcare Admin",
};

type PageProps = {
  searchParams: Promise<{
    page?: string;
    limit?: string;
    search?: string;
  }>;
};

function CustomersFallback() {
  return (
    <div className="rounded border border-outline bg-surface-subtle px-gutter-lg py-12 text-center font-body text-body-md text-text-muted">
      Loading customers…
    </div>
  );
}

export default function CustomersPage({ searchParams }: PageProps) {
  return (
    <AdminShell header={adminHeaders.customers}>
      <Suspense fallback={<CustomersFallback />}>
        <CustomersPageLoader searchParams={searchParams} />
      </Suspense>
    </AdminShell>
  );
}