import "server-only";

import { adminApiGet, adminApiPatch } from "@/lib/api/admin-fetch";

export type ApiPlatformFeeSettings = {
  medicineOrderPlatformFeeInr: number;
  medicineOrderPlatformFeeEnabled: boolean;
  doctorAppointmentPlatformFeeInr: number;
  doctorAppointmentPlatformFeeEnabled: boolean;
  updatedAt: string;
};

export async function fetchAdminPlatformFees() {
  return adminApiGet<{ settings: ApiPlatformFeeSettings }>(
    "/api/v1/admin/platform-fees",
  );
}

export async function updateAdminPlatformFees(body: {
  medicineOrderPlatformFeeInr?: number;
  medicineOrderPlatformFeeEnabled?: boolean;
  doctorAppointmentPlatformFeeInr?: number;
  doctorAppointmentPlatformFeeEnabled?: boolean;
}) {
  return adminApiPatch<{ settings: ApiPlatformFeeSettings }>(
    "/api/v1/admin/platform-fees",
    body,
  );
}