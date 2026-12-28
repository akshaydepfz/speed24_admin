import { AnalyticsContent } from "@/components/analytics/analytics-content";
import { fetchAdminAnalytics } from "@/lib/api/admin-analytics";
import {
  emptyAnalyticsView,
  presentAnalytics,
} from "@/lib/analytics/present";

type LoaderProps = {
  searchParams: Promise<{ range?: string }>;
};

const DEFAULT_RANGE = "30d";

export async function AnalyticsPageLoader({ searchParams }: LoaderProps) {
  const params = await searchParams;
  const range =
    typeof params.range === "string" && params.range.trim()
      ? params.range.trim()
      : DEFAULT_RANGE;

  const result = await fetchAdminAnalytics(range);

  if (!result.ok) {
    return <AnalyticsContent data={emptyAnalyticsView(range, result.message)} />;
  }

  return <AnalyticsContent data={presentAnalytics(result.data)} />;
}