import type {
  ApiDashboardRecentOrder,
  ApiDashboardResult,
  ApiInsightsStatusCount,
} from "@/lib/api/admin-dashboard";
import {
  buildOrderChartPaths,
  donutSegments,
  seriesToChartPoints,
} from "@/lib/insights/chart-paths";
import {
  formatCount,
  formatInr,
  formatPlacedAt,
  formatTrendPct,
  rangeCaption,
} from "@/lib/insights/format";
import {
  orderStatusBadge,
  sortStatusCounts,
  statusStrokeColor,
} from "@/lib/insights/order-status";

function paymentLine(status: string, method: string): { label: string; className: string } {
  const m = method.toLowerCase();
  const methodLabel =
    m === "upi" ? "UPI" : m === "cod" ? "COD" : m === "card" ? "Card" : method || "—";
  switch (status) {
    case "paid":
      return { label: `Paid (${methodLabel})`, className: "text-success" };
    case "refunded":
      return { label: "Refunded", className: "text-text-muted" };
    case "failed":
      return { label: "Failed", className: "text-danger" };
    default:
      return { label: `COD Pending`, className: "text-warning" };
  }
}

export type DashboardViewModel = {
  range: string;
  rangeCaption: string;
  error?: string;
  kpis: {
    orders: { value: string; trend: ReturnType<typeof formatTrendPct> };
    revenue: { value: string; trend: ReturnType<typeof formatTrendPct> };
    activeDeliveries: string;
    registeredCustomers: { value: string; trend: ReturnType<typeof formatTrendPct> };
    pendingVerifications: string;
  };
  orderChart: ReturnType<typeof buildOrderChartPaths>;
  status: {
    total: string;
    legend: { label: string; count: string; color: string }[];
    donut: ReturnType<typeof donutSegments>;
  };
  recentOrders: {
    id: string;
    orderId: string;
    customer: string;
    pharmacy: string;
    date: string;
    amount: string;
    payment: string;
    paymentClass: string;
    status: string;
    statusClass: string;
    dotClass: string;
    nowrap?: boolean;
  }[];
  pendingApprovals: {
    pharmacy: number;
    doctor: number;
    deliveryPartner: number;
    total: number;
  };
  alerts: ApiDashboardResult["alerts"];
};

function presentStatus(orderStatus: ApiInsightsStatusCount[]) {
  const sorted = sortStatusCounts(orderStatus.filter((s) => s.count > 0));
  const total = orderStatus.reduce((s, x) => s + x.count, 0);
  return {
    total: formatCount(total),
    legend: sorted.map((s) => ({
      label: s.label,
      count: formatCount(s.count),
      color: statusStrokeColor(s.status),
    })),
    donut: donutSegments(
      sorted.map((s) => ({ color: statusStrokeColor(s.status), count: s.count })),
    ),
  };
}

function presentRecent(row: ApiDashboardRecentOrder) {
  const pay = paymentLine(row.paymentStatus, row.paymentMethod);
  const badge = orderStatusBadge(row.status);
  const orderId = row.orderNumber.startsWith("#")
    ? row.orderNumber
    : `#${row.orderNumber}`;
  return {
    id: row.id,
    orderId,
    customer: row.customerName,
    pharmacy: row.pharmacyName,
    date: formatPlacedAt(row.placedAt),
    amount: formatInr(row.totalInr),
    payment: pay.label,
    paymentClass: pay.className,
    status: badge.label,
    statusClass: badge.statusClass,
    dotClass: badge.dotClass,
    nowrap: badge.label === "Out for Delivery",
  };
}

export function emptyDashboardView(range: string, message?: string): DashboardViewModel {
  return {
    range,
    rangeCaption: rangeCaption(range),
    error: message,
    kpis: {
      orders: { value: "0", trend: formatTrendPct(0) },
      revenue: { value: formatInr(0), trend: formatTrendPct(0) },
      activeDeliveries: "0",
      registeredCustomers: { value: "0", trend: formatTrendPct(0) },
      pendingVerifications: "0",
    },
    orderChart: buildOrderChartPaths([]),
    status: { total: "0", legend: [], donut: [] },
    recentOrders: [],
    pendingApprovals: { pharmacy: 0, doctor: 0, deliveryPartner: 0, total: 0 },
    alerts: [],
  };
}

export function presentDashboard(data: ApiDashboardResult): DashboardViewModel {
  const k = data.kpis;
  return {
    range: data.range,
    rangeCaption: rangeCaption(data.range),
    kpis: {
      orders: {
        value: formatCount(k.ordersInPeriod),
        trend: formatTrendPct(k.ordersTrendPct),
      },
      revenue: {
        value: formatInr(k.revenueInr),
        trend: formatTrendPct(k.revenueTrendPct),
      },
      activeDeliveries: formatCount(k.activeDeliveries),
      registeredCustomers: {
        value: formatCount(k.registeredCustomers),
        trend: formatTrendPct(k.customersTrendPct),
      },
      pendingVerifications: formatCount(k.pendingVerifications),
    },
    orderChart: buildOrderChartPaths(seriesToChartPoints(data.orderSeries)),
    status: presentStatus(data.orderStatus),
    recentOrders: data.recentOrders.map(presentRecent),
    pendingApprovals: data.pendingApprovals,
    alerts: data.alerts,
  };
}