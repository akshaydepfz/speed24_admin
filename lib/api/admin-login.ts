import { getApiBaseUrl } from "@/lib/api/config";

export type SuperAdmin = {
  id: string;
  email: string;
  login_time?: string;
  created_at: string;
  updated_at: string;
};

export type AdminLoginSuccess = {
  token: string;
  admin: SuperAdmin;
};

export type AdminLoginFailure = {
  message: string;
  fieldErrors?: Record<string, string>;
};

type LoginResponseEnvelope = {
  data?: AdminLoginSuccess;
};

type ErrorEnvelope = {
  error?: {
    code?: string;
    message?: string;
    fields?: Record<string, string>;
  };
};

export async function loginSuperAdmin(
  email: string,
  password: string,
): Promise<
  { ok: true; data: AdminLoginSuccess } | { ok: false; error: AdminLoginFailure }
> {
  const base = getApiBaseUrl();
  let res: Response;
  try {
    res = await fetch(`${base}/api/v1/admin/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ email, password }),
      cache: "no-store",
    });
  } catch {
    return {
      ok: false,
      error: {
        message: `Cannot reach the API at ${base}. Start speed247_backend and check SPEED24_API_URL.`,
      },
    };
  }

  const body = (await res.json().catch(() => ({}))) as
    | LoginResponseEnvelope
    | ErrorEnvelope;

  if (!res.ok) {
    const err = "error" in body ? body.error : undefined;
    return {
      ok: false,
      error: {
        message: err?.message?.trim() || "Sign in failed. Please try again.",
        fieldErrors: err?.fields,
      },
    };
  }

  const data = "data" in body ? body.data : undefined;
  if (!data?.token || !data.admin?.email) {
    return {
      ok: false,
      error: { message: "Sign in response was invalid. Contact support." },
    };
  }

  return { ok: true, data };
}