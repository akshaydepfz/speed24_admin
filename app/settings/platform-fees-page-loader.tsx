import { PlatformFeesSettingsContent } from "@/components/settings/platform-fees-settings-content";
import { fetchAdminPlatformFees } from "@/lib/api/admin-platform-fees";

const empty = {
  medicineOrderPlatformFeeInr: 5,
  medicineOrderPlatformFeeEnabled: true,
  doctorAppointmentPlatformFeeInr: 0,
  doctorAppointmentPlatformFeeEnabled: false,
  updatedAt: "",
};

export async function PlatformFeesPageLoader() {
  const result = await fetchAdminPlatformFees();
  if (!result.ok) {
    return <PlatformFeesSettingsContent initial={empty} error={result.message} />;
  }
  return <PlatformFeesSettingsContent initial={result.data.settings} />;
}