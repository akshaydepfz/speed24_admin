import { AdminLoginContent } from "@/components/auth/admin-login-content";
import type { Metadata } from "next";
import { LoginShimmer } from "@/components/loading";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Sign In — Speed24/7 Admin Panel",
  description: "Sign in to the Speed24/7 healthcare admin dashboard.",
};

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-dvh bg-surface flex items-center justify-center px-gutter-lg">
          <LoginShimmer />
        </div>
      }
    >
      <AdminLoginContent />
    </Suspense>
  );
}