import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { fetchAdminDashboard } from "@/lib/api/admin-dashboard";
import {
  emptyDashboardView,
  presentDashboard,
} from "@/lib/dashboard/present";

type LoaderProps = {
  searchParams: Promise<{ range?: string }>;
};

const DEFAULT_RANGE = "today";

export async function DashboardPageLoader({ searchParams }: LoaderProps) {
  const params = await searchParams;
  const range =
    typeof params.range === "string" && params.range.trim()
      ? params.range.trim()
      : DEFAULT_RANGE;

  const result = await fetchAdminDashboard(range);

  if (!result.ok) {
    return <DashboardContent data={emptyDashboardView(range, result.message)} />;
  }

  return <DashboardContent data={presentDashboard(result.data)} />;
}