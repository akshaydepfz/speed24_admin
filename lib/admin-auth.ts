export const ADMIN_SESSION_COOKIE = "speed24_admin_session";
export const ADMIN_TOKEN_COOKIE = "speed24_admin_token";

const SESSION_MAX_AGE = 60 * 60 * 24; // matches backend JWT TTL (24h)

export function adminCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: SESSION_MAX_AGE,
  };
}

export function hasAdminSession(
  email: string | undefined,
  token: string | undefined,
): boolean {
  return Boolean(email?.trim() && token?.trim());
}

export function publicAuthPaths(pathname: string): boolean {
  return pathname === "/login" || pathname.startsWith("/login/");
}