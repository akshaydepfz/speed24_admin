import {
  buildApiV1Url,
  isDevelopmentApi,
  resolveApiBaseUrl,
} from "@/lib/api/config";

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

function unreachableApiMessage(baseUrl: string): string {
  if (isDevelopmentApi()) {
    return `Cannot reach the API at ${baseUrl}. Start speed247_backend and check SPEED24_API_URL.`;
  }
  return "Unable to reach the authentication service. Try again later or contact support.";
}

export async function loginSuperAdmin(
  email: string,
  password: string,
): Promise<
  { ok: true; data: AdminLoginSuccess } | { ok: false; error: AdminLoginFailure }
> {
  const resolved = resolveApiBaseUrl();
  if (!resolved.ok) {
    return {
      ok: false,
      error: {
        message: isDevelopmentApi()
          ? resolved.message
          : "Sign-in is temporarily unavailable. Contact your administrator.",
      },
    };
  }

  const loginUrl = buildApiV1Url("/api/v1/admin/auth/login");

  let res: Response;
  try {
    res = await fetch(loginUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ email, password }),
      cache: "no-store",
    });
  } catch {
    return {
      ok: false,
      error: { message: unreachableApiMessage(resolved.baseUrl) },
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