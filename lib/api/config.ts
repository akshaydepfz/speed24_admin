/** Base URL for speed247_backend (no trailing slash). */
export function getApiBaseUrl(): string {
  const fromEnv =
    process.env.SPEED24_API_URL?.trim() ||
    process.env.API_BASE_URL?.trim() ||
    "http://localhost:8080";
  return fromEnv.replace(/\/$/, "");
}