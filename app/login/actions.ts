"use server";

import { loginSuperAdmin } from "@/lib/api/admin-login";
import {
  ADMIN_SESSION_COOKIE,
  ADMIN_TOKEN_COOKIE,
  adminCookieOptions,
} from "@/lib/admin-auth";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export type LoginState = {
  error?: string;
  info?: string;
};

export async function signInAdmin(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return {
      error: "Please enter both your email address and password.",
    };
  }

  const result = await loginSuperAdmin(email, password);
  if (!result.ok) {
    const fieldMsg = result.error.fieldErrors
      ? Object.values(result.error.fieldErrors).find(Boolean)
      : undefined;
    return { error: fieldMsg ?? result.error.message };
  }

  const jar = await cookies();
  const opts = adminCookieOptions();
  jar.set(ADMIN_TOKEN_COOKIE, result.data.token, opts);
  jar.set(ADMIN_SESSION_COOKIE, result.data.admin.email.toLowerCase(), opts);

  const next = String(formData.get("next") ?? "").trim();
  if (next.startsWith("/") && !next.startsWith("//") && next !== "/login") {
    redirect(next);
  }
  redirect("/");
}

export async function signOutAdmin() {
  const jar = await cookies();
  jar.delete(ADMIN_SESSION_COOKIE);
  jar.delete(ADMIN_TOKEN_COOKIE);
  redirect("/login");
}