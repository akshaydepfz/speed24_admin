import "server-only";

import { adminApiGet } from "@/lib/api/admin-fetch";

export type ApiInsightsStatusCount = {
  status: string;
  label: string;
  count: number;
};

export type ApiInsightsSeriesPoint = {
  date: string;
  label: string;
  totalOrders: number;
  completedOrders: number;
  cancelledOrders: number;
  revenueInr: number;
  platformFeeInr: number;
};

export type ApiDashboardRecentOrder = {
  id: string;
  orderNumber: string;
  customerName: string;
  pharmacyName: string;
  placedAt: string;
  totalInr: number;
  paymentStatus: string;
  paymentMethod: string;
  status: string;
};

export type ApiDashboardResult = {
  range: string;
  kpis: {
    ordersInPeriod: number;
    ordersTrendPct: number;
    revenueInr: number;
    revenueTrendPct: number;
    activeDeliveries: number;
    registeredCustomers: number;
    customersTrendPct: number;
    pendingVerifications: number;
  };
  orderStatus: ApiInsightsStatusCount[];
  orderSeries: ApiInsightsSeriesPoint[];
  recentOrders: ApiDashboardRecentOrder[];
  pendingApprovals: {
    pharmacy: number;
    doctor: number;
    deliveryPartner: number;
    total: number;
  };
  alerts: {
    severity: string;
    title: string;
    detail: string;
    count: number;
    href?: string;
  }[];
};

export async function fetchAdminDashboard(range?: string) {
  return adminApiGet<ApiDashboardResult>("/api/v1/admin/dashboard", { range });
}