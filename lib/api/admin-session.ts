import "server-only";

import {
  ADMIN_SESSION_COOKIE,
  ADMIN_TOKEN_COOKIE,
} from "@/lib/admin-auth";
import { cookies } from "next/headers";

/** Server-only: JWT for upcoming admin API routes. */
export async function getAdminAuthHeaders(): Promise<HeadersInit | null> {
  const jar = await cookies();
  const token = jar.get(ADMIN_TOKEN_COOKIE)?.value?.trim();
  if (!token) return null;
  return { Authorization: `Bearer ${token}` };
}

export async function getAdminEmail(): Promise<string | null> {
  const jar = await cookies();
  return jar.get(ADMIN_SESSION_COOKIE)?.value?.trim() ?? null;
}