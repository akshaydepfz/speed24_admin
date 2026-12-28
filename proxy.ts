import {
  ADMIN_SESSION_COOKIE,
  ADMIN_TOKEN_COOKIE,
  hasAdminSession,
  publicAuthPaths,
} from "@/lib/admin-auth";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const email = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  const token = request.cookies.get(ADMIN_TOKEN_COOKIE)?.value;
  const session = hasAdminSession(email, token);
  const isPublic = publicAuthPaths(pathname);

  if (!session && !isPublic) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    if (pathname !== "/") {
      url.searchParams.set("next", pathname);
    }
    return NextResponse.redirect(url);
  }

  if (session && pathname === "/login") {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};