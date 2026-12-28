import {
  Activity,
  ArrowRight,
  Bike,
  CalendarRange,
  CheckCircle2,
  Download,
  HeartPulse,
  PackageCheck,
  Pill,
  Receipt,
  ShoppingBag,
  Tablets,
  TrendingDown,
  TrendingUp,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { RangeLinkToggle } from "@/components/dashboard/range-link-toggle";
import type { AnalyticsViewModel } from "@/lib/analytics/present";
import { formatCount, formatInrCompact } from "@/lib/insights/format";
import type { ChartPaths } from "@/lib/insights/chart-paths";
import type { SingleSeriesPaths } from "@/lib/insights/chart-paths";

const ANALYTICS_RANGES = [
  { id: "today", label: "Today" },
  { id: "7d", label: "7 Days" },
  { id: "30d", label: "30 Days" },
  { id: "90d", label: "90 Days" },
  { id: "year", label: "This Year" },
] as const;

type AnalyticsContentProps = {
  data: AnalyticsViewModel;
};

export function AnalyticsContent({ data }: AnalyticsContentProps) {
  const d = data;

  return (
    <>
      {d.error ? (
        <div
          role="alert"
          className="mb-gutter-lg rounded border border-warning bg-warning-container px-gutter-md py-3 font-body text-body-md text-on-warning-container"
        >
          {d.error}
        </div>
      ) : null}

      <section
        aria-label="Analytics filters and export"
        className="flex flex-wrap items-center justify-between gap-gutter-md"
      >
        <p className="font-body text-body-md text-text-muted">
          Monitor platform performance, revenue trends and operational efficiency.
        </p>
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <RangeLinkToggle
            ariaLabel="Report period"
            basePath="/analytics"
            defaultRangeId="30d"
            activeId={d.range}
            dense
            segments={[...ANALYTICS_RANGES]}
          />
          <span className="inline-flex items-center gap-gutter-sm px-3 py-2 rounded bg-surface border border-outline font-label text-label-md card-shadow whitespace-nowrap">
            <CalendarRange className="w-4 h-4 text-primary shrink-0" aria-hidden />
            <span className="tabular-nums text-on-surface">{d.periodLabel}</span>
          </span>
          <button
            type="button"
            disabled
            title="Export coming soon"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded bg-primary text-on-primary font-label text-label-lg opacity-60 cursor-not-allowed card-shadow whitespace-nowrap"
          >
            <Download className="w-4 h-4" aria-hidden />
            Export Report
          </button>
        </div>
      </section>

      <section
        aria-label="Primary Performance Metrics"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch"
      >
        <MetricCard
          icon={<Wallet className="w-4 h-4" />}
          label="Total Revenue"
          value={d.metrics.revenue.value}
          sparkPath={d.metrics.revenue.spark}
          sparkline="#36C9A5"
          trend={d.metrics.revenue.trend}
        />
        <MetricCard
          icon={<ShoppingBag className="w-4 h-4" />}
          label="Total Orders"
          value={d.metrics.orders.value}
          sparkPath={d.metrics.orders.spark}
          sparkline="#004D4D"
          trend={d.metrics.orders.trend}
        />
        <MetricCard
          icon={<Receipt className="w-4 h-4" />}
          label="Average Order Value"
          value={d.metrics.aov.value}
          sparkPath={d.metrics.aov.spark}
          sparkline="#006B68"
          trend={d.metrics.aov.trend}
        />
        <MetricCard
          icon={<CheckCircle2 className="w-4 h-4" />}
          label="Completed Orders"
          value={d.metrics.completed.value}
          iconClass="bg-accent-tint text-secondary"
          sparkPath={d.metrics.completed.spark}
          sparkline="#36C9A5"
          footerOnly={`${d.metrics.completed.completionRate} completion rate`}
        />
      </section>

      <RevenueOverview chart={d.revenueChart} />
      <OrderPerformance chart={d.orderTrendChart} status={d.status} />
      <PharmacyTable rows={d.pharmacies} />
      <DeliverySection delivery={d.delivery} />
      <CustomerGrowth customers={d.customers} appointments={d.appointments} />
      <MedicinesTable rows={d.products} />
      <BusinessInsights insights={d.insights} />
    </>
  );
}

function MetricCard({
  icon,
  label,
  value,
  sparkPath,
  sparkline,
  trend,
  footerOnly,
  iconClass = "bg-primary-tint text-primary",
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sparkPath: string;
  sparkline: string;
  trend?: { label: string; positive: boolean };
  footerOnly?: string;
  iconClass?: string;
}) {
  return (
    <article className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col justify-between h-full">
      <div className="flex items-start justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm">
          <div
            className={`w-9 h-9 rounded flex items-center justify-center shrink-0 ${iconClass}`}
          >
            {icon}
          </div>
          <p className="font-label text-label-md text-text-muted">{label}</p>
        </div>
        <svg viewBox="0 0 80 28" className="w-20 h-7 shrink-0" aria-hidden>
          <path
            d={sparkPath || "M 2 24"}
            fill="none"
            stroke={sparkline}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <p className="font-display text-display-lg text-on-surface tabular-nums mt-gutter-md">
        {value}
      </p>
      <div className="flex items-center gap-1.5 mt-gutter-sm pt-gutter-sm border-t border-outline">
        {footerOnly ? (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-md">
            {footerOnly}
          </span>
        ) : trend ? (
          <>
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-label text-label-md tabular-nums ${
                trend.positive
                  ? "bg-success-container text-on-success-container"
                  : "bg-danger-container text-on-danger-container"
              }`}
            >
              {trend.positive ? (
                <TrendingUp className="w-3.5 h-3.5" aria-hidden />
              ) : (
                <TrendingDown className="w-3.5 h-3.5" aria-hidden />
              )}
              {trend.label}
            </span>
            <span className="font-body text-body-sm text-text-muted truncate">
              compared to previous period
            </span>
          </>
        ) : null}
      </div>
    </article>
  );
}

function RevenueOverview({ chart }: { chart: SingleSeriesPaths }) {
  const hasData = chart.labels.length > 0;
  const xSpan = 1060 - 60;
  const xPos = (i: number) =>
    chart.labels.length <= 1 ? 60 : 60 + (xSpan / (chart.labels.length - 1)) * i;

  return (
    <section
      aria-label="Revenue Overview"
      className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow"
    >
      <div className="flex flex-wrap items-start justify-between gap-gutter-md mb-gutter-lg">
        <div>
          <h2 className="font-headline text-headline-sm text-on-surface">
            Revenue Overview
          </h2>
          <p className="font-body text-body-sm text-text-muted mt-0.5">
            Gross order revenue for the selected period.
          </p>
        </div>
        <LegendDot colorClass="bg-primary" label="Gross Revenue (INR)" />
      </div>

      {!hasData ? (
        <div className="flex h-48 items-center justify-center font-body text-body-md text-text-muted">
          No revenue in this period.
        </div>
      ) : (
        <svg
          viewBox="0 0 1080 260"
          className="w-full h-64 overflow-visible"
          role="img"
          aria-label="Area chart of gross revenue in INR"
        >
          <defs>
            <linearGradient id="govFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#004D4D" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#004D4D" stopOpacity="0.01" />
            </linearGradient>
          </defs>
          <g fontFamily="Inter, sans-serif" fontSize="11" fill="#576060">
            {[0, 1, 2, 3, 4].map((i) => {
              const y = 20 + i * 48;
              return (
                <g key={i}>
                  <line
                    x1="60"
                    y1={y}
                    x2="1060"
                    y2={y}
                    stroke={i === 4 ? "#CBD5D5" : "#E1E7E7"}
                    strokeDasharray={i === 4 ? undefined : "3 3"}
                  />
                  <text x="50" y={y + 4} textAnchor="end">
                    {formatInrCompact(chart.yTicks[i] ?? 0)}
                  </text>
                </g>
              );
            })}
          </g>
          {chart.area ? <path d={chart.area} fill="url(#govFill)" /> : null}
          {chart.line ? (
            <path
              d={chart.line}
              fill="none"
              stroke="#004D4D"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          ) : null}
          <g fontFamily="Inter, sans-serif" fontSize="11" fill="#576060">
            {chart.labels.map((label, i) => (
              <text key={`${label}-${i}`} x={xPos(i)} y="236" textAnchor="middle">
                {label}
              </text>
            ))}
          </g>
        </svg>
      )}
    </section>
  );
}

function OrderPerformance({
  chart,
  status,
}: {
  chart: ChartPaths;
  status: AnalyticsViewModel["status"];
}) {
  const hasTrend = chart.labels.length > 0;
  const xSpan = 524 - 40;
  const xPos = (i: number) =>
    chart.labels.length <= 1 ? 40 : 40 + (xSpan / (chart.labels.length - 1)) * i;

  return (
    <section
      aria-label="Order Performance"
      className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch"
    >
      <article className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col justify-between">
        <div className="mb-gutter-md">
          <h2 className="font-headline text-headline-sm text-on-surface">
            Orders Trend
          </h2>
          <p className="font-body text-body-sm text-text-muted mt-0.5">
            Placed vs completed and cancelled orders.
          </p>
        </div>
        <div className="flex items-center gap-gutter-md mb-gutter-sm flex-wrap">
          <LegendDot colorClass="bg-primary" label="Total Orders" />
          <LegendDot colorClass="bg-accent" label="Completed Orders" />
          <LegendDot colorClass="bg-danger" label="Cancelled Orders" />
        </div>
        {!hasTrend ? (
          <div className="flex h-48 items-center justify-center font-body text-body-md text-text-muted">
            No orders in this period.
          </div>
        ) : (
          <svg
            viewBox="0 0 540 210"
            className="w-full h-52 overflow-visible"
            role="img"
            aria-label="Line chart comparing total, completed, and cancelled orders"
          >
            <g fontFamily="Inter, sans-serif" fontSize="11" fill="#576060">
              {[0, 1, 2, 3].map((i) => {
                const y = 16 + i * 52;
                return (
                  <g key={i}>
                    <line
                      x1="40"
                      y1={y}
                      x2="524"
                      y2={y}
                      stroke={i === 3 ? "#CBD5D5" : "#E1E7E7"}
                      strokeDasharray={i === 3 ? undefined : "3 3"}
                    />
                    <text x="34" y={y + 4} textAnchor="end">
                      {chart.yTicks[i]?.toLocaleString("en-IN") ?? "0"}
                    </text>
                  </g>
                );
              })}
            </g>
            {chart.totalLine ? (
              <path
                d={chart.totalLine}
                fill="none"
                stroke="#004D4D"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : null}
            {chart.completedLine ? (
              <path
                d={chart.completedLine}
                fill="none"
                stroke="#36C9A5"
                strokeWidth="2.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : null}
            {chart.cancelledLine ? (
              <path
                d={chart.cancelledLine}
                fill="none"
                stroke="#DC2626"
                strokeWidth="2"
                strokeDasharray="4 3"
                strokeLinecap="round"
              />
            ) : null}
            <g fontFamily="Inter, sans-serif" fontSize="11" fill="#576060">
              {chart.labels.map((label, i) => (
                <text key={`${label}-${i}`} x={xPos(i)} y="194" textAnchor="middle">
                  {label}
                </text>
              ))}
            </g>
          </svg>
        )}
      </article>

      <article className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col justify-between">
        <div>
          <h2 className="font-headline text-headline-sm text-on-surface">
            Order Status Breakdown
          </h2>
          <p className="font-body text-body-sm text-text-muted mt-0.5">
            Distribution across fulfillment stages.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-gutter-lg my-auto py-gutter-md">
          <h3 className="sr-only">Status donut</h3>
          <div className="relative w-44 h-44 mx-auto flex items-center justify-center">
            {status.donut.length > 0 ? (
              <svg
                viewBox="0 0 180 180"
                className="w-full h-full -rotate-90"
                role="img"
                aria-label="Order status breakdown donut chart"
              >
                <circle cx="90" cy="90" r="66" fill="none" stroke="#EFF1F0" strokeWidth="20" />
                {status.donut.map((seg, i) => (
                  <circle
                    key={i}
                    cx="90"
                    cy="90"
                    r="66"
                    fill="none"
                    stroke={seg.color}
                    strokeWidth="20"
                    strokeDasharray={seg.dash}
                    strokeDashoffset={seg.offset}
                  />
                ))}
              </svg>
            ) : (
              <div className="w-32 h-32 rounded-full border-[20px] border-outline" />
            )}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-headline text-headline-lg text-on-surface tabular-nums">
                {status.total}
              </span>
              <span className="font-label text-label-md text-text-muted">
                Total Orders
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            {status.legend.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between text-body-sm"
              >
                <span className="flex items-center gap-2 text-on-surface">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  {item.label}
                </span>
                <span
                  className={`font-label text-label-md tabular-nums ${item.strong ? "text-on-surface" : "text-text-muted"}`}
                >
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </article>
    </section>
  );
}

function PharmacyTable({ rows }: { rows: AnalyticsViewModel["pharmacies"] }) {
  return (
    <section
      aria-label="Top Performing Pharmacies"
      className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
    >
      <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between gap-gutter-md">
        <div>
          <h2 className="font-headline text-headline-sm text-on-surface">
            Top Performing Pharmacies
          </h2>
          <p className="font-body text-body-sm text-text-muted mt-0.5">
            Pharmacies ranked by order volume and revenue.
          </p>
        </div>
        <Link
          href="/pharmacies"
          className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:text-secondary transition-colors duration-state-change"
        >
          View All Pharmacies
          <ArrowRight className="w-4 h-4" aria-hidden />
        </Link>
      </div>
      <div className="w-full overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-surface-subtle border-b border-outline">
            <tr>
              {[
                "Rank",
                "Pharmacy Name",
                "Total Orders",
                "Completed Orders",
                "Revenue",
                "Completion Rate",
              ].map((col) => (
                <th
                  key={col}
                  scope="col"
                  className="px-gutter-md py-3 font-label text-label-md text-text-muted uppercase tracking-wider"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-outline">
            {rows.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-gutter-md py-10 text-center font-body text-body-md text-text-muted"
                >
                  No pharmacy orders in this period.
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr
                  key={row.href}
                  className="hover:bg-surface-subtle transition-colors duration-state-change"
                >
                  <td className="px-gutter-md py-3.5 font-title text-title-md text-primary tabular-nums">
                    {row.rank}
                  </td>
                  <td className="px-gutter-md py-3.5">
                    <Link
                      href={row.href}
                      className="font-title text-title-md text-on-surface hover:text-primary"
                    >
                      {row.name}
                    </Link>
                  </td>
                  <td className="px-gutter-md py-3.5 font-body text-body-md text-on-surface tabular-nums">
                    {row.orders}
                  </td>
                  <td className="px-gutter-md py-3.5 font-body text-body-md text-on-surface tabular-nums">
                    {row.completed}
                  </td>
                  <td className="px-gutter-md py-3.5 font-title text-title-md text-on-surface tabular-nums">
                    {row.revenue}
                  </td>
                  <td className="px-gutter-md py-3.5">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-md tabular-nums ${row.completionStyle}`}
                    >
                      {row.completion}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function DeliverySection({
  delivery,
}: {
  delivery: AnalyticsViewModel["delivery"];
}) {
  return (
    <section aria-label="Delivery Analytics" className="flex flex-col gap-gutter-lg">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
        <DeliveryMetric
          label="Active Delivery Partners"
          value={formatCount(delivery.activePartners)}
          icon={<Bike className="w-5 h-5" />}
          iconClass="bg-accent-tint text-secondary"
        />
        <DeliveryMetric
          label="Online Partners"
          value={formatCount(delivery.onlinePartners)}
          icon={<PackageCheck className="w-5 h-5" />}
          iconClass="bg-success-container text-success"
        />
        <DeliveryMetric
          label="Orders Out for Delivery"
          value={formatCount(delivery.outForDeliveryOrders)}
          icon={<Activity className="w-5 h-5" />}
          iconClass="bg-primary-tint text-primary"
        />
      </div>
    </section>
  );
}

function CustomerGrowth({
  customers,
  appointments,
}: {
  customers: AnalyticsViewModel["customers"];
  appointments: AnalyticsViewModel["appointments"];
}) {
  return (
    <section
      aria-label="Customer and appointment summary"
      className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch"
    >
      <article className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow">
        <h2 className="font-headline text-headline-sm text-on-surface">
          Customer Insights
        </h2>
        <p className="font-body text-body-sm text-text-muted mt-0.5 mb-gutter-md">
          Registrations and activity for this period.
        </p>
        <InsightRows
          rows={[
            ["Total Registered Customers", formatCount(customers.registeredTotal)],
            ["New Customers", `+${formatCount(customers.newInPeriod)}`, "text-primary"],
          ]}
        />
      </article>
      <article className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow">
        <h2 className="font-headline text-headline-sm text-on-surface">
          Doctor Appointments
        </h2>
        <p className="font-body text-body-sm text-text-muted mt-0.5 mb-gutter-md">
          Booking volume in this reporting window.
        </p>
        <InsightRows
          rows={[
            ["Total Appointments", formatCount(appointments.totalInPeriod)],
            ["Completed", formatCount(appointments.completedInPeriod)],
            ["Pending / Active", formatCount(appointments.pendingInPeriod)],
          ]}
        />
        <Link
          href="/appointments"
          className="inline-flex items-center gap-1.5 mt-gutter-md font-label text-label-lg text-primary hover:text-secondary"
        >
          View appointments
          <ArrowRight className="w-4 h-4" aria-hidden />
        </Link>
      </article>
    </section>
  );
}

function InsightRows({
  rows,
}: {
  rows: [string, string, string?][];
}) {
  return (
    <div className="divide-y divide-outline">
      {rows.map(([label, value, cls]) => (
        <div key={label} className="py-2.5 flex items-center justify-between">
          <span className="font-body text-body-md text-text-muted">{label}</span>
          <span
            className={`font-title text-title-md text-on-surface tabular-nums ${cls ?? ""}`}
          >
            {value}
          </span>
        </div>
      ))}
    </div>
  );
}

function MedicinesTable({ rows }: { rows: AnalyticsViewModel["products"] }) {
  const icons = [Pill, Tablets, Pill, HeartPulse, Activity];
  return (
    <section
      aria-label="Top Selling Medicines"
      className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
    >
      <div className="px-gutter-lg py-gutter-md border-b border-outline">
        <h2 className="font-headline text-headline-sm text-on-surface">
          Top Selling Medicines
        </h2>
        <p className="font-body text-body-sm text-text-muted mt-0.5">
          Highest volume products by units sold.
        </p>
      </div>
      <div className="w-full overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-surface-subtle border-b border-outline">
            <tr>
              {[
                "Product Name",
                "Brand",
                "Total Units Sold",
                "Number of Orders",
                "Revenue",
              ].map((col, i) => (
                <th
                  key={col}
                  scope="col"
                  className={`px-gutter-md py-3 font-label text-label-md text-text-muted uppercase tracking-wider ${i === 4 ? "text-right" : ""}`}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-outline">
            {rows.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-gutter-md py-10 text-center font-body text-body-md text-text-muted"
                >
                  No product sales in this period.
                </td>
              </tr>
            ) : (
              rows.map((row, idx) => {
                const Icon = icons[idx % icons.length];
                return (
                  <tr
                    key={row.name}
                    className="hover:bg-surface-subtle transition-colors duration-state-change"
                  >
                    <td className="px-gutter-md py-3.5">
                      <div className="flex items-center gap-gutter-sm">
                        <div className="w-9 h-9 rounded flex items-center justify-center shrink-0 bg-primary-tint text-primary">
                          <Icon className="w-4 h-4" aria-hidden />
                        </div>
                        <span className="font-title text-title-md text-on-surface">
                          {row.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-gutter-md py-3.5 font-body text-body-md text-text-muted">
                      {row.category}
                    </td>
                    <td className="px-gutter-md py-3.5 font-body text-body-md text-on-surface tabular-nums">
                      {row.units}
                    </td>
                    <td className="px-gutter-md py-3.5 font-body text-body-md text-on-surface tabular-nums">
                      {row.orders}
                    </td>
                    <td className="px-gutter-md py-3.5 font-title text-title-md text-on-surface tabular-nums text-right">
                      {row.revenue}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function BusinessInsights({
  insights,
}: {
  insights: AnalyticsViewModel["insights"];
}) {
  if (insights.length === 0) return null;
  return (
    <section
      aria-label="Business Insights"
      className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow"
    >
      <div className="mb-gutter-md">
        <h2 className="font-headline text-headline-sm text-on-surface">
          Business Insights
        </h2>
        <p className="font-body text-body-sm text-text-muted mt-0.5">
          Key takeaways from this reporting period.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
        {insights.map((item) => (
          <div
            key={item.title}
            className="p-gutter-md rounded border border-outline bg-primary-tint/50"
          >
            <h3 className="font-title text-title-md text-on-surface">{item.title}</h3>
            <p className="font-body text-body-sm text-text-muted mt-1">{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function LegendDot({
  colorClass,
  label,
}: {
  colorClass: string;
  label: string;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 font-label text-label-md text-text-muted">
      <span className={`w-2.5 h-2.5 rounded-full ${colorClass}`} />
      {label}
    </span>
  );
}

function DeliveryMetric({
  label,
  value,
  icon,
  iconClass,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
  iconClass: string;
}) {
  return (
    <article className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex items-center justify-between gap-gutter-md">
      <div>
        <p className="font-label text-label-md text-text-muted">{label}</p>
        <p className="font-headline text-headline-lg text-on-surface tabular-nums mt-1">
          {value}
        </p>
      </div>
      <div
        className={`w-11 h-11 rounded flex items-center justify-center shrink-0 ${iconClass}`}
      >
        {icon}
      </div>
    </article>
  );
}