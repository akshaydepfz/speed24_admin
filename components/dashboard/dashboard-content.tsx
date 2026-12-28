import {
  ArrowRight,
  Bike,
  Download,
  ShieldCheck,
  ShoppingBag,
  Stethoscope,
  Store,
  TrendingDown,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import type { DashboardViewModel } from "@/lib/dashboard/present";
import { OrdersOverviewChart } from "./orders-overview-chart";
import { RangeLinkToggle } from "./range-link-toggle";

const DASHBOARD_RANGES = [
  { id: "today", label: "Today" },
  { id: "7d", label: "7 Days" },
  { id: "30d", label: "30 Days" },
] as const;

type DashboardContentProps = {
  data: DashboardViewModel;
};

export function DashboardContent({ data }: DashboardContentProps) {
  const pending = data.pendingApprovals;
  const period = data.rangeCaption;

  return (
    <>
      {data.error ? (
        <div
          role="alert"
          className="mb-gutter-lg rounded border border-warning bg-warning-container px-gutter-md py-3 font-body text-body-md text-on-warning-container"
        >
          {data.error}
        </div>
      ) : null}

      <section
        aria-label="Welcome and controls"
        className="flex flex-wrap items-center justify-between gap-gutter-md"
      >
        <div>
          <h2 className="font-headline text-headline-lg text-on-surface">
            Good morning, Admin!
          </h2>
          <p className="font-body text-body-md text-text-muted mt-0.5">
            Here&apos;s what&apos;s happening across Speed24/7 for {period.toLowerCase()}.
          </p>
        </div>

        <div className="flex items-center gap-gutter-sm">
          <RangeLinkToggle
            ariaLabel="Dashboard date range"
            basePath="/"
            defaultRangeId="today"
            activeId={data.range}
            segments={[...DASHBOARD_RANGES]}
          />
          <button
            type="button"
            disabled
            title="Export coming soon"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded bg-primary text-on-primary font-label text-label-lg opacity-60 cursor-not-allowed card-shadow"
          >
            <Download className="w-4 h-4" aria-hidden />
            Export Report
          </button>
        </div>
      </section>

      <section
        aria-label="Key Performance Indicators"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch"
      >
        <KpiCard
          label="Total Orders"
          value={data.kpis.orders.value}
          icon={<ShoppingBag className="w-5 h-5" />}
          iconClass="bg-primary-tint text-primary"
          footer={
            <>
              <TrendBadge trend={data.kpis.orders.trend} />
              <span className="font-body text-body-sm text-text-muted">{period}</span>
            </>
          }
        />
        <KpiCard
          label="Total Revenue"
          value={data.kpis.revenue.value}
          icon={<Wallet className="w-5 h-5" />}
          iconClass="bg-primary-tint text-primary"
          footer={
            <>
              <TrendBadge trend={data.kpis.revenue.trend} />
              <span className="font-body text-body-sm text-text-muted">{period}</span>
            </>
          }
        />
        <KpiCard
          label="Active Deliveries"
          value={data.kpis.activeDeliveries}
          icon={<Bike className="w-5 h-5" />}
          iconClass="bg-accent-tint text-secondary"
          footer={
            <>
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span className="font-body text-body-sm text-text-muted">
                Currently in progress
              </span>
            </>
          }
        />
        <KpiCard
          label="Registered Customers"
          value={data.kpis.registeredCustomers.value}
          icon={<Users className="w-5 h-5" />}
          iconClass="bg-primary-tint text-primary"
          footer={
            <>
              <TrendBadge trend={data.kpis.registeredCustomers.trend} />
              <span className="font-body text-body-sm text-text-muted">{period}</span>
            </>
          }
        />
        <KpiCard
          label="Pending Verifications"
          value={data.kpis.pendingVerifications}
          icon={<ShieldCheck className="w-5 h-5" />}
          iconClass="bg-warning-container text-warning"
          footer={
            <Link
              href="/verification-center"
              className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-md hover:underline"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-warning" />
              Review queue
            </Link>
          }
        />
      </section>

      <section
        aria-label="Order Analytics"
        className="grid grid-cols-1 lg:grid-cols-[65fr_35fr] gap-gutter-lg items-stretch"
      >
        <OrdersOverviewChart chart={data.orderChart} rangeCaption={period} />
        <OrderStatusDistribution data={data.status} period={period} />
      </section>

      <PendingPartnerApprovals pending={pending} />
      <RecentOrdersTable rows={data.recentOrders} />
      <OperationalAlerts alerts={data.alerts} />
    </>
  );
}

function KpiCard({
  label,
  value,
  icon,
  iconClass,
  footer,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
  iconClass: string;
  footer: React.ReactNode;
}) {
  return (
    <article className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col justify-between h-full">
      <div className="flex items-start justify-between gap-gutter-md">
        <div>
          <p className="font-label text-label-md text-text-muted">{label}</p>
          <p className="font-display text-display-lg text-on-surface tabular-nums mt-gutter-xs">
            {value}
          </p>
        </div>
        <div
          className={`w-11 h-11 rounded flex items-center justify-center shrink-0 ${iconClass}`}
        >
          {icon}
        </div>
      </div>
      <div className="flex items-center gap-gutter-xs mt-gutter-md pt-gutter-sm border-t border-outline">
        {footer}
      </div>
    </article>
  );
}

function TrendBadge({
  trend,
}: {
  trend: { label: string; positive: boolean };
}) {
  const className = trend.positive
    ? "bg-success-container text-on-success-container"
    : "bg-danger-container text-on-danger-container";
  const Icon = trend.positive ? TrendingUp : TrendingDown;
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-label text-label-md tabular-nums ${className}`}
    >
      <Icon className="w-3.5 h-3.5" aria-hidden />
      {trend.label}
    </span>
  );
}

function OrderStatusDistribution({
  data,
  period,
}: {
  data: DashboardViewModel["status"];
  period: string;
}) {
  const hasData = data.donut.length > 0;

  return (
    <article className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col justify-between">
      <div>
        <h2 className="font-headline text-headline-sm text-on-surface">
          Order Status Distribution
        </h2>
        <p className="font-body text-body-sm text-text-muted mt-0.5">
          Breakdown for {period.toLowerCase()}.
        </p>
      </div>

      <div className="flex items-center justify-center my-gutter-md">
        <div className="relative w-44 h-44 flex items-center justify-center">
          {hasData ? (
            <svg
              viewBox="0 0 180 180"
              className="w-full h-full -rotate-90"
              role="img"
              aria-label="Donut chart of order status distribution"
            >
              <circle cx="90" cy="90" r="66" fill="none" stroke="#EFF1F0" strokeWidth="20" />
              {data.donut.map((seg, i) => (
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
              {data.total}
            </span>
            <span className="font-label text-label-md text-text-muted">
              Total Orders
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-gutter-md gap-y-2 pt-gutter-sm border-t border-outline">
        {data.legend.map((item) => (
          <div key={item.label} className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 font-body text-body-sm text-on-surface">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: item.color }}
              />
              {item.label}
            </span>
            <span className="font-label text-label-md text-text-muted tabular-nums">
              {item.count}
            </span>
          </div>
        ))}
      </div>
    </article>
  );
}

function PendingPartnerApprovals({
  pending,
}: {
  pending: DashboardViewModel["pendingApprovals"];
}) {
  const items = [
    {
      title: "Pharmacies",
      pending: pending.pharmacy,
      icon: <Store className="w-5 h-5" />,
      iconClass: "bg-primary-tint text-primary",
      dotClass: "bg-warning",
    },
    {
      title: "Doctors",
      pending: pending.doctor,
      icon: <Stethoscope className="w-5 h-5" />,
      iconClass: "bg-info-container text-info",
      dotClass: "bg-info",
    },
    {
      title: "Delivery Partners",
      pending: pending.deliveryPartner,
      icon: <Bike className="w-5 h-5" />,
      iconClass: "bg-accent-tint text-secondary",
      dotClass: "bg-accent",
    },
  ];

  return (
    <section
      aria-label="Pending Partner Approvals"
      className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
    >
      <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between">
        <div>
          <h2 className="font-headline text-headline-sm text-on-surface">
            Pending Partner Approvals
          </h2>
          <p className="font-body text-body-sm text-text-muted mt-0.5">
            Applications waiting for verification.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-label-md tabular-nums">
          <span className="w-1.5 h-1.5 rounded-full bg-warning" />
          {pending.total.toLocaleString("en-IN")} Total Pending
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-outline">
        {items.map((item) => (
          <div
            key={item.title}
            className="p-gutter-lg flex items-center justify-between gap-gutter-md"
          >
            <div className="flex items-center gap-gutter-md">
              <div
                className={`w-11 h-11 rounded flex items-center justify-center shrink-0 ${item.iconClass}`}
              >
                {item.icon}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-title text-title-md text-on-surface">
                    {item.title}
                  </h3>
                  {item.pending > 0 ? (
                    <span
                      className={`w-2 h-2 rounded-full ${item.dotClass}`}
                      aria-label="Pending review"
                    />
                  ) : null}
                </div>
                <p className="font-body text-body-sm text-text-muted tabular-nums mt-0.5">
                  {item.pending.toLocaleString("en-IN")} pending
                </p>
              </div>
            </div>
            <Link
              href="/verification-center"
              className="px-3 py-1.5 rounded bg-surface border border-outline text-primary hover:bg-primary hover:text-on-primary hover:border-primary font-label text-label-md transition-colors duration-state-change shrink-0"
            >
              View Applications
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

function RecentOrdersTable({
  rows,
}: {
  rows: DashboardViewModel["recentOrders"];
}) {
  return (
    <section
      aria-label="Recent Orders"
      className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
    >
      <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between gap-gutter-md">
        <div>
          <h2 className="font-headline text-headline-sm text-on-surface">
            Recent Orders
          </h2>
          <p className="font-body text-body-sm text-text-muted mt-0.5">
            Latest medicine orders across the platform.
          </p>
        </div>
        <Link
          href="/medicine-orders"
          className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:text-secondary transition-colors duration-state-change"
        >
          View All Orders
          <ArrowRight className="w-4 h-4" aria-hidden />
        </Link>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-surface-subtle border-b border-outline">
            <tr>
              {[
                "Order ID",
                "Customer",
                "Pharmacy",
                "Order Date",
                "Amount",
                "Payment Status",
                "Order Status",
                "Action",
              ].map((col, i) => (
                <th
                  key={col}
                  scope="col"
                  className={`px-gutter-md py-3 font-label text-label-md text-text-muted uppercase tracking-wider ${i === 7 ? "text-right" : ""}`}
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
                  colSpan={8}
                  className="px-gutter-md py-10 text-center font-body text-body-md text-text-muted"
                >
                  No orders yet.
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr
                  key={row.id}
                  className="hover:bg-surface-subtle transition-colors duration-state-change"
                >
                  <td className="px-gutter-md py-3.5 font-title text-title-md text-primary tabular-nums">
                    {row.orderId}
                  </td>
                  <td className="px-gutter-md py-3.5 font-body text-body-md text-on-surface">
                    {row.customer}
                  </td>
                  <td className="px-gutter-md py-3.5 font-body text-body-md text-text-muted">
                    {row.pharmacy}
                  </td>
                  <td className="px-gutter-md py-3.5 font-body text-body-sm text-text-muted tabular-nums">
                    {row.date}
                  </td>
                  <td className="px-gutter-md py-3.5 font-title text-title-md text-on-surface tabular-nums">
                    {row.amount}
                  </td>
                  <td
                    className={`px-gutter-md py-3.5 font-label text-label-md ${row.paymentClass}`}
                  >
                    {row.payment}
                  </td>
                  <td className="px-gutter-md py-3.5">
                    <span
                      role="status"
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label text-label-md ${row.statusClass} ${row.nowrap ? "whitespace-nowrap" : ""}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${row.dotClass}`} />
                      {row.status}
                    </span>
                  </td>
                  <td className="px-gutter-md py-3.5 text-right">
                    <Link
                      href={`/medicine-orders/${row.id}`}
                      className="font-label text-label-md text-primary hover:text-secondary transition-colors duration-state-change"
                    >
                      View
                    </Link>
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

function OperationalAlerts({
  alerts,
}: {
  alerts: DashboardViewModel["alerts"];
}) {
  const severityClass = (s: string) => {
    switch (s) {
      case "danger":
        return "bg-danger";
      case "warning":
        return "bg-warning";
      case "success":
        return "bg-success";
      default:
        return "bg-secondary";
    }
  };

  return (
    <section
      aria-label="Operational Alerts"
      className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow"
    >
      <div className="flex items-center justify-between gap-gutter-md mb-gutter-md">
        <div>
          <h2 className="font-headline text-headline-sm text-on-surface">
            Operational Alerts
          </h2>
          <p className="font-body text-body-sm text-text-muted mt-0.5">
            Live exceptions requiring operations team intervention.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-danger-container text-on-danger-container font-label text-label-md tabular-nums">
          <span className="w-1.5 h-1.5 rounded-full bg-danger" />
          {alerts.length.toLocaleString("en-IN")} Active Alerts
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        {alerts.length === 0 ? (
          <p className="font-body text-body-md text-text-muted col-span-full">
            No active alerts.
          </p>
        ) : (
          alerts.map((alert) => (
            <div
              key={alert.title}
              className="p-gutter-md rounded border border-outline bg-surface-subtle flex items-center justify-between gap-gutter-md"
            >
              <div className="flex items-center gap-gutter-sm">
                <span
                  className={`w-2.5 h-2.5 rounded-full shrink-0 ${severityClass(alert.severity)}`}
                />
                <div>
                  <p className="font-title text-title-md text-on-surface">
                    {alert.title}
                    {alert.count > 0 ? (
                      <span className="ml-1.5 font-label text-label-md text-text-muted tabular-nums">
                        ({alert.count})
                      </span>
                    ) : null}
                  </p>
                  <p className="font-body text-body-sm text-text-muted mt-0.5">
                    {alert.detail}
                  </p>
                </div>
              </div>
              {alert.href ? (
                <Link
                  href={alert.href}
                  className="px-3 py-1.5 rounded bg-surface border border-outline text-primary hover:bg-primary hover:text-on-primary hover:border-primary font-label text-label-md transition-colors duration-state-change shrink-0"
                >
                  View Details
                </Link>
              ) : null}
            </div>
          ))
        )}
      </div>
    </section>
  );
}