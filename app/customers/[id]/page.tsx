import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { CustomerDetailPageLoader } from "@/app/customers/[id]/customer-detail-page-loader";
import type { Metadata } from "next";
import { DetailPageShimmer } from "@/components/loading";
import { Suspense } from "react";

/** Dynamic customer UUID — allow blocking render (sidebar uses usePathname). */
export const instant = false;

type PageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `Customer ${id.slice(0, 8)}… — Speed24/7 Healthcare Admin`,
  };
}

export default function CustomerDetailPage({ params }: PageProps) {
  return (
    <AdminShell header={adminHeaders.customerDetails}>
      <Suspense
        fallback={<DetailPageShimmer />}
      >
        <CustomerDetailPageLoader params={params} />
      </Suspense>
    </AdminShell>
  );
}