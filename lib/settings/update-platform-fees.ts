"use server";

import { updateAdminPlatformFees } from "@/lib/api/admin-platform-fees";

export async function savePlatformFeesAction(body: {
  medicineOrderPlatformFeeInr: number;
  medicineOrderPlatformFeeEnabled: boolean;
  doctorAppointmentPlatformFeeInr: number;
  doctorAppointmentPlatformFeeEnabled: boolean;
}) {
  return updateAdminPlatformFees({
    medicineOrderPlatformFeeInr: Math.max(
      0,
      Math.round(body.medicineOrderPlatformFeeInr),
    ),
    medicineOrderPlatformFeeEnabled: body.medicineOrderPlatformFeeEnabled,
    doctorAppointmentPlatformFeeInr: Math.max(
      0,
      Math.round(body.doctorAppointmentPlatformFeeInr),
    ),
    doctorAppointmentPlatformFeeEnabled: body.doctorAppointmentPlatformFeeEnabled,
  });
}