import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { VerificationCenterPageLoader } from "@/app/verification-center/verification-center-page-loader";
import type { Metadata } from "next";
import { ListPageShimmer } from "@/components/loading";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Verification Center — Speed24/7 Healthcare Admin",
};

type PageProps = {
  searchParams: Promise<{
    page?: string;
    limit?: string;
    search?: string;
    category?: string;
  }>;
};

export default function VerificationCenterPage({ searchParams }: PageProps) {
  return (
    <AdminShell header={adminHeaders.verificationCenter}>
      <Suspense
        fallback={<ListPageShimmer variant="verification" statCards={4} showTabs />}
      >
        <VerificationCenterPageLoader searchParams={searchParams} />
      </Suspense>
    </AdminShell>
  );
}