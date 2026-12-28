import "server-only";

import { buildApiV1Url, resolveApiBaseUrl } from "@/lib/api/config";
import { getAdminAuthHeaders } from "@/lib/api/admin-session";

type ApiErrorBody = {
  error?: {
    code?: string;
    message?: string;
    fields?: Record<string, string>;
  };
};

export type AdminFetchResult<T> =
  | { ok: true; data: T }
  | { ok: false; status: number; message: string };

export async function adminApiGet<T>(
  apiPath: string,
  searchParams?: Record<string, string | number | undefined>,
): Promise<AdminFetchResult<T>> {
  const resolved = resolveApiBaseUrl();
  if (!resolved.ok) {
    return { ok: false, status: 0, message: resolved.message };
  }

  const headers = await getAdminAuthHeaders();
  if (!headers) {
    return { ok: false, status: 401, message: "Not signed in." };
  }

  const url = new URL(buildApiV1Url(apiPath));
  if (searchParams) {
    for (const [key, value] of Object.entries(searchParams)) {
      if (value === undefined || value === "") continue;
      url.searchParams.set(key, String(value));
    }
  }

  let res: Response;
  try {
    res = await fetch(url.toString(), {
      method: "GET",
      headers: {
        ...headers,
        Accept: "application/json",
      },
      cache: "no-store",
    });
  } catch {
    return {
      ok: false,
      status: 0,
      message: "Unable to reach the API.",
    };
  }

  const body = (await res.json().catch(() => ({}))) as { data?: T } & ApiErrorBody;
  if (!res.ok) {
    return {
      ok: false,
      status: res.status,
      message: body.error?.message?.trim() || "Request failed.",
    };
  }

  if (body.data === undefined) {
    return { ok: false, status: res.status, message: "Invalid API response." };
  }

  return { ok: true, data: body.data };
}

export async function adminApiPatch<T>(
  apiPath: string,
  jsonBody: Record<string, unknown>,
): Promise<AdminFetchResult<T>> {
  const resolved = resolveApiBaseUrl();
  if (!resolved.ok) {
    return { ok: false, status: 0, message: resolved.message };
  }

  const headers = await getAdminAuthHeaders();
  if (!headers) {
    return { ok: false, status: 401, message: "Not signed in." };
  }

  let res: Response;
  try {
    res = await fetch(buildApiV1Url(apiPath), {
      method: "PATCH",
      headers: {
        ...headers,
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(jsonBody),
      cache: "no-store",
    });
  } catch {
    return {
      ok: false,
      status: 0,
      message: "Unable to reach the API.",
    };
  }

  const body = (await res.json().catch(() => ({}))) as { data?: T } & ApiErrorBody;
  if (!res.ok) {
    return {
      ok: false,
      status: res.status,
      message: body.error?.message?.trim() || "Request failed.",
    };
  }

  if (body.data === undefined) {
    return { ok: false, status: res.status, message: "Invalid API response." };
  }

  return { ok: true, data: body.data };
}