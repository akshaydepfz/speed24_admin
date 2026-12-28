import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { CustomerDetailPageLoader } from "@/app/customers/[id]/customer-detail-page-loader";
import type { Metadata } from "next";
import { Suspense } from "react";

/** Dynamic customer UUID — allow blocking render (sidebar uses usePathname). */
export const instant = false;

type PageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `Customer ${id.slice(0, 8)}… — Speed24 Healthcare Admin`,
  };
}

export default function CustomerDetailPage({ params }: PageProps) {
  return (
    <AdminShell header={adminHeaders.customerDetails}>
      <Suspense
        fallback={
          <div className="rounded border border-outline bg-surface-subtle px-gutter-lg py-12 text-center font-body text-body-md text-text-muted">
            Loading customer details…
          </div>
        }
      >
        <CustomerDetailPageLoader params={params} />
      </Suspense>
    </AdminShell>
  );
}