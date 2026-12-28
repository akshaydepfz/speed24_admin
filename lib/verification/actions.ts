"use server";

import { fetchAdminVerificationApplication } from "@/lib/api/admin-verification";
import { mergeVerificationDetail } from "@/lib/verification/present";
import type { VerificationApplication } from "@/lib/verification-center-data";

export async function loadVerificationApplicationAction(
  base: VerificationApplication,
): Promise<
  | { ok: true; application: VerificationApplication }
  | { ok: false; message: string }
> {
  const result = await fetchAdminVerificationApplication(
    base.entityType,
    base.entityId,
  );
  if (!result.ok) {
    return { ok: false, message: result.message };
  }
  return {
    ok: true,
    application: mergeVerificationDetail(base, result.data.application),
  };
}