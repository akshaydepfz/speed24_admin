import { AdminShell } from "@/components/admin/admin-shell";
import { adminHeaders } from "@/components/admin/admin-header";
import { VerificationCenterContent } from "@/components/verification-center/verification-center-content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Verification Center — Speed24 Healthcare Admin",
};

export default function VerificationCenterPage() {
  return (
    <AdminShell header={adminHeaders.verificationCenter}>
      <VerificationCenterContent />
    </AdminShell>
  );
}