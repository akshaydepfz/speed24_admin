import type { ApiAnalyticsResult, ApiInsightsStatusCount } from "@/lib/api/admin-analytics";
import {
  buildOrderChartPaths,
  buildSingleSeriesPaths,
  donutSegments,
  seriesToChartPoints,
  sparklinePath,
  type SingleSeriesPaths,
} from "@/lib/insights/chart-paths";
import {
  formatCount,
  formatInr,
  formatPercent,
  formatTrendPct,
  rangeCaption,
} from "@/lib/insights/format";
import { sortStatusCounts, statusStrokeColor } from "@/lib/insights/order-status";

export type AnalyticsViewModel = {
  range: string;
  periodLabel: string;
  rangeCaption: string;
  error?: string;
  metrics: {
    revenue: { value: string; trend: ReturnType<typeof formatTrendPct>; spark: string };
    orders: { value: string; trend: ReturnType<typeof formatTrendPct>; spark: string };
    aov: { value: string; trend: ReturnType<typeof formatTrendPct>; spark: string };
    completed: { value: string; completionRate: string; spark: string };
  };
  revenueChart: SingleSeriesPaths;
  orderTrendChart: ReturnType<typeof buildOrderChartPaths>;
  status: {
    total: string;
    legend: { label: string; value: string; color: string; strong?: boolean }[];
    donut: ReturnType<typeof donutSegments>;
  };
  pharmacies: {
    rank: string;
    name: string;
    orders: string;
    completed: string;
    revenue: string;
    completion: string;
    completionStyle: string;
    href: string;
  }[];
  products: {
    name: string;
    category: string;
    units: string;
    orders: string;
    revenue: string;
  }[];
  delivery: ApiAnalyticsResult["delivery"];
  customers: ApiAnalyticsResult["customers"];
  appointments: ApiAnalyticsResult["appointments"];
  insights: { title: string; body: string }[];
};

function completionStyle(pct: number): string {
  if (pct >= 95) return "bg-success-container text-on-success-container";
  if (pct >= 90) return "bg-primary-tint text-primary";
  return "bg-warning-container text-on-warning-container";
}

function presentStatusLegend(orderStatus: ApiInsightsStatusCount[]) {
  const sorted = sortStatusCounts(orderStatus.filter((s) => s.count > 0));
  const total = orderStatus.reduce((s, x) => s + x.count, 0);
  return {
    total: formatCount(total),
    legend: sorted.map((s) => {
      const pct = total > 0 ? (s.count / total) * 100 : 0;
      return {
        label: s.label,
        value: `${formatCount(s.count)} (${formatPercent(pct)})`,
        color: statusStrokeColor(s.status),
        strong: s.status === "delivered",
      };
    }),
    donut: donutSegments(
      sorted.map((x) => ({ color: statusStrokeColor(x.status), count: x.count })),
    ),
  };
}

export function emptyAnalyticsView(range: string, message?: string): AnalyticsViewModel {
  const emptyChart = buildOrderChartPaths([]);
  return {
    range,
    periodLabel: rangeCaption(range),
    rangeCaption: rangeCaption(range),
    error: message,
    metrics: {
      revenue: { value: formatInr(0), trend: formatTrendPct(0), spark: sparklinePath([]) },
      orders: { value: "0", trend: formatTrendPct(0), spark: sparklinePath([]) },
      aov: { value: formatInr(0), trend: formatTrendPct(0), spark: sparklinePath([]) },
      completed: { value: "0", completionRate: "0%", spark: sparklinePath([]) },
    },
    revenueChart: buildSingleSeriesPaths([]),
    orderTrendChart: emptyChart,
    status: { total: "0", legend: [], donut: [] },
    pharmacies: [],
    products: [],
    delivery: { activePartners: 0, onlinePartners: 0, outForDeliveryOrders: 0 },
    customers: { registeredTotal: 0, newInPeriod: 0 },
    appointments: { totalInPeriod: 0, completedInPeriod: 0, pendingInPeriod: 0 },
    insights: [],
  };
}

export function presentAnalytics(data: ApiAnalyticsResult): AnalyticsViewModel {
  const k = data.kpis;
  const revenueSeries = seriesToChartPoints(data.revenueSeries);
  const revenueValues = data.revenueSeries.map((p) => p.revenueInr);
  const orderSeries = seriesToChartPoints(data.revenueSeries);
  const revenueChart = buildSingleSeriesPaths(
    data.revenueSeries.map((p) => ({ label: p.label, value: p.revenueInr })),
  );

  const insights: { title: string; body: string }[] = [];
  const revTrend = formatTrendPct(k.revenueTrendPct);
  insights.push({
    title: revTrend.positive
      ? "Revenue increased compared to the previous period."
      : "Revenue decreased compared to the previous period.",
    body: `Platform gross revenue is ${revTrend.label} vs the prior ${rangeCaption(data.range).toLowerCase()}.`,
  });
  insights.push({
    title: "Order completion rate for this period.",
    body: `${formatCount(k.completedOrders)} completed orders (${formatPercent(k.completionRatePct)} of ${formatCount(k.totalOrders)} placed).`,
  });
  insights.push({
    title: "Customer growth snapshot.",
    body: `${formatCount(data.customers.newInPeriod)} new registrations with ${formatCount(data.customers.registeredTotal)} total registered customers.`,
  });

  return {
    range: data.range,
    periodLabel: data.periodLabel,
    rangeCaption: rangeCaption(data.range),
    metrics: {
      revenue: {
        value: formatInr(k.totalRevenueInr),
        trend: formatTrendPct(k.revenueTrendPct),
        spark: sparklinePath(revenueValues),
      },
      orders: {
        value: formatCount(k.totalOrders),
        trend: formatTrendPct(k.ordersTrendPct),
        spark: sparklinePath(orderSeries.map((p) => p.total)),
      },
      aov: {
        value: formatInr(k.averageOrderValueInr),
        trend: formatTrendPct(k.aovTrendPct),
        spark: sparklinePath(
          data.revenueSeries.map((p) =>
            p.totalOrders > 0 ? p.revenueInr / p.totalOrders : 0,
          ),
        ),
      },
      completed: {
        value: formatCount(k.completedOrders),
        completionRate: formatPercent(k.completionRatePct),
        spark: sparklinePath(orderSeries.map((p) => p.completed)),
      },
    },
    revenueChart,
    orderTrendChart: buildOrderChartPaths(orderSeries, {
      left: 40,
      right: 524,
      top: 16,
      bottom: 172,
    }),
    status: presentStatusLegend(data.orderStatus),
    pharmacies: data.pharmacyLeaders.map((p) => ({
      rank: `#${p.rank}`,
      name: p.name,
      orders: formatCount(p.totalOrders),
      completed: formatCount(p.completedOrders),
      revenue: formatInr(p.revenueInr),
      completion: formatPercent(p.completionRatePct),
      completionStyle: completionStyle(p.completionRatePct),
      href: `/pharmacies/${p.pharmacyId}`,
    })),
    products: data.topProducts.map((p) => ({
      name: p.productName,
      category: p.brandName?.trim() || "—",
      units: formatCount(p.unitsSold),
      orders: formatCount(p.orderCount),
      revenue: formatInr(p.revenueInr),
    })),
    delivery: data.delivery,
    customers: data.customers,
    appointments: data.appointments,
    insights,
  };
}