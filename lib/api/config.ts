import "server-only";

const LOCAL_DEV_DEFAULT = "http://localhost:8080";

export class ApiConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ApiConfigError";
  }
}

export type ResolveApiBaseResult =
  | { ok: true; baseUrl: string }
  | { ok: false; message: string };

/** Strips trailing slashes and a mistaken `/api/v1` suffix on the base URL. */
export function normalizeApiBaseUrl(raw: string): string {
  let url = raw.trim().replace(/\/+$/, "");
  if (url.endsWith("/api/v1")) {
    url = url.slice(0, -"/api/v1".length).replace(/\/+$/, "");
  }
  return url;
}

/**
 * Resolves the speed247_backend origin (no path, no trailing slash).
 * Env: SPEED24_API_URL (preferred), then API_BASE_URL.
 * Local dev only: defaults to localhost:8080 when unset.
 */
export function resolveApiBaseUrl(): ResolveApiBaseResult {
  const fromEnv =
    process.env.SPEED24_API_URL?.trim() ||
    process.env.API_BASE_URL?.trim();

  if (fromEnv) {
    try {
      const normalized = normalizeApiBaseUrl(fromEnv);
      const parsed = new URL(normalized);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        return { ok: false, message: "SPEED24_API_URL must be http or https." };
      }
      if (!parsed.host) {
        return { ok: false, message: "SPEED24_API_URL is missing a host." };
      }
      return { ok: true, baseUrl: normalized };
    } catch {
      return { ok: false, message: "SPEED24_API_URL is not a valid URL." };
    }
  }

  if (process.env.NODE_ENV === "development") {
    return { ok: true, baseUrl: LOCAL_DEV_DEFAULT };
  }

  return {
    ok: false,
    message:
      "SPEED24_API_URL is not set. Add it in your host environment (e.g. Vercel project environment variables).",
  };
}

/** Server-only: backend origin for API calls. Throws ApiConfigError when misconfigured. */
export function getApiBaseUrl(): string {
  const resolved = resolveApiBaseUrl();
  if (!resolved.ok) {
    throw new ApiConfigError(resolved.message);
  }
  return resolved.baseUrl;
}

/**
 * Builds a full URL under `/api/v1/...` without duplicating the version prefix on the base.
 * `path` must start with `/api/v1/`.
 */
export function buildApiV1Url(path: string): string {
  if (!path.startsWith("/api/v1/")) {
    throw new Error("buildApiV1Url: path must start with /api/v1/");
  }
  return `${getApiBaseUrl()}${path}`;
}

export function isDevelopmentApi(): boolean {
  return process.env.NODE_ENV === "development";
}