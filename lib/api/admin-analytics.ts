import "server-only";

import { adminApiGet } from "@/lib/api/admin-fetch";
import type {
  ApiDashboardResult,
  ApiInsightsSeriesPoint,
  ApiInsightsStatusCount,
} from "@/lib/api/admin-dashboard";

export type ApiAnalyticsResult = {
  range: string;
  periodLabel: string;
  kpis: {
    totalRevenueInr: number;
    revenueTrendPct: number;
    totalOrders: number;
    ordersTrendPct: number;
    averageOrderValueInr: number;
    aovTrendPct: number;
    completedOrders: number;
    completionRatePct: number;
  };
  orderStatus: ApiInsightsStatusCount[];
  revenueSeries: ApiInsightsSeriesPoint[];
  pharmacyLeaders: {
    rank: number;
    pharmacyId: string;
    name: string;
    totalOrders: number;
    completedOrders: number;
    revenueInr: number;
    completionRatePct: number;
  }[];
  topProducts: {
    productName: string;
    brandName: string;
    unitsSold: number;
    orderCount: number;
    revenueInr: number;
  }[];
  delivery: {
    activePartners: number;
    onlinePartners: number;
    outForDeliveryOrders: number;
  };
  customers: {
    registeredTotal: number;
    newInPeriod: number;
  };
  appointments: {
    totalInPeriod: number;
    completedInPeriod: number;
    pendingInPeriod: number;
  };
};

export async function fetchAdminAnalytics(range?: string) {
  return adminApiGet<ApiAnalyticsResult>("/api/v1/admin/analytics", { range });
}

export type { ApiInsightsSeriesPoint, ApiInsightsStatusCount, ApiDashboardResult };