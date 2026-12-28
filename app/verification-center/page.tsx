import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { VerificationCenterPageLoader } from "@/app/verification-center/verification-center-page-loader";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Verification Center — Speed24 Healthcare Admin",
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
        fallback={
          <div className="rounded border border-outline bg-surface-subtle px-gutter-lg py-12 text-center font-body text-body-md text-text-muted">
            Loading verification queue…
          </div>
        }
      >
        <VerificationCenterPageLoader searchParams={searchParams} />
      </Suspense>
    </AdminShell>
  );
}