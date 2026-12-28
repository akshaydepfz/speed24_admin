import {
  ArrowRight,
  Bike,
  Download,
  Headset,
  ShieldCheck,
  ShoppingBag,
  Stethoscope,
  Store,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { OrdersOverviewChart } from "./orders-overview-chart";
import { SegmentToggle } from "./segment-toggle";

const recentOrders = [
  {
    id: "#SP-24819",
    customer: "Ananya Sharma",
    pharmacy: "Apollo Wellness Pharmacy",
    date: "28 Dec 2026, 10:15 AM",
    amount: "₹1,420",
    payment: "Paid (UPI)",
    paymentClass: "text-success",
    status: "Delivered",
    statusClass:
      "bg-success-container text-on-success-container",
    dotClass: "bg-success",
  },
  {
    id: "#SP-24818",
    customer: "Rohan Deshmukh",
    pharmacy: "MedPlus Care Hub",
    date: "28 Dec 2026, 10:02 AM",
    amount: "₹2,890",
    payment: "Paid (Card)",
    paymentClass: "text-success",
    status: "Out for Delivery",
    statusClass: "bg-primary-tint text-primary",
    dotClass: "bg-secondary",
    nowrap: true,
  },
  {
    id: "#SP-24817",
    customer: "Priya Nair",
    pharmacy: "Wellness Forever Indiranagar",
    date: "28 Dec 2026, 09:48 AM",
    amount: "₹765",
    payment: "COD Pending",
    paymentClass: "text-warning",
    status: "Preparing",
    statusClass: "bg-warning-container text-on-warning-container",
    dotClass: "bg-warning",
  },
  {
    id: "#SP-24816",
    customer: "Vikram Malhotra",
    pharmacy: "HealthMart Chemists",
    date: "28 Dec 2026, 09:34 AM",
    amount: "₹3,140",
    payment: "Paid (UPI)",
    paymentClass: "text-success",
    status: "Confirmed",
    statusClass: "bg-confirmed-container text-on-confirmed-container",
    dotClass: "bg-confirmed",
  },
  {
    id: "#SP-24815",
    customer: "Meera Krishnan",
    pharmacy: "1mg Partner Pharmacy",
    date: "28 Dec 2026, 09:21 AM",
    amount: "₹540",
    payment: "Paid (Wallet)",
    paymentClass: "text-success",
    status: "Placed",
    statusClass: "bg-info-container text-on-info-container",
    dotClass: "bg-info",
  },
  {
    id: "#SP-24814",
    customer: "Arjun Mehta",
    pharmacy: "City Care Medicals",
    date: "28 Dec 2026, 09:05 AM",
    amount: "₹1,180",
    payment: "Refunded",
    paymentClass: "text-text-muted",
    status: "Cancelled",
    statusClass: "bg-danger-container text-on-danger-container",
    dotClass: "bg-danger",
  },
];

export function DashboardContent() {
  return (
    <>
      <section
        aria-label="Welcome and controls"
        className="flex flex-wrap items-center justify-between gap-gutter-md"
      >
        <div>
          <h2 className="font-headline text-headline-lg text-on-surface">
            Good morning, Admin!
          </h2>
          <p className="font-body text-body-md text-text-muted mt-0.5">
            Here&apos;s what&apos;s happening across Speed24 today.
          </p>
        </div>

        <div className="flex items-center gap-gutter-sm">
          <SegmentToggle
            ariaLabel="Dashboard date range"
            defaultId="today"
            segments={[
              { id: "today", label: "Today" },
              { id: "7d", label: "7 Days" },
              { id: "30d", label: "30 Days" },
            ]}
          />
          <button
            type="button"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-state-change card-shadow"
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
          value="1,284"
          icon={<ShoppingBag className="w-5 h-5" />}
          iconClass="bg-primary-tint text-primary"
          footer={
            <>
              <TrendBadge value="+12.8%" />
              <span className="font-body text-body-sm text-text-muted">
                Today
              </span>
            </>
          }
        />
        <KpiCard
          label="Total Revenue"
          value="₹4,82,650"
          icon={<Wallet className="w-5 h-5" />}
          iconClass="bg-primary-tint text-primary"
          footer={
            <>
              <TrendBadge value="+8.4%" />
              <span className="font-body text-body-sm text-text-muted">
                Today
              </span>
            </>
          }
        />
        <KpiCard
          label="Active Deliveries"
          value="48"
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
          value="8,420"
          icon={<Users className="w-5 h-5" />}
          iconClass="bg-primary-tint text-primary"
          footer={
            <>
              <TrendBadge value="+6.2%" />
              <span className="font-body text-body-sm text-text-muted">
                this month
              </span>
            </>
          }
        />
        <KpiCard
          label="Pending Verifications"
          value="23"
          icon={<ShieldCheck className="w-5 h-5" />}
          iconClass="bg-warning-container text-warning"
          footer={
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-md">
              <span className="w-1.5 h-1.5 rounded-full bg-warning" />
              Requires attention
            </span>
          }
        />
        <KpiCard
          label="Open Support Tickets"
          value="12"
          icon={<Headset className="w-5 h-5" />}
          iconClass="bg-danger-container text-danger"
          footer={
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-danger-container text-on-danger-container font-label text-label-md tabular-nums">
              <span className="w-1.5 h-1.5 rounded-full bg-danger" />
              4 high priority
            </span>
          }
        />
      </section>

      <section
        aria-label="Order Analytics"
        className="grid grid-cols-1 lg:grid-cols-[65fr_35fr] gap-gutter-lg items-stretch"
      >
        <OrdersOverviewChart />
        <OrderStatusDistribution />
      </section>

      <PendingPartnerApprovals />
      <RecentOrdersTable />
      <OperationalAlerts />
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

function TrendBadge({ value }: { value: string }) {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-md tabular-nums">
      <TrendingUp className="w-3.5 h-3.5" aria-hidden />
      {value}
    </span>
  );
}

function OrderStatusDistribution() {
  const legend = [
    { label: "Placed", color: "#94D1D1", count: 77 },
    { label: "Confirmed", color: "#67B9B5", count: 90 },
    { label: "Preparing", color: "var(--color-accent)", count: 128, tw: "bg-accent" },
    { label: "Ready", color: "#00876C", count: 103 },
    { label: "Out for Delivery", color: "secondary", count: 154, tw: "bg-secondary" },
    { label: "Delivered", color: "primary", count: 693, tw: "bg-primary" },
    { label: "Cancelled", color: "#BFC8C8", count: 39, span: 2 },
  ];

  return (
    <article className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col justify-between">
      <div>
        <h2 className="font-headline text-headline-sm text-on-surface">
          Order Status Distribution
        </h2>
        <p className="font-body text-body-sm text-text-muted mt-0.5">
          Live breakdown of today&apos;s orders.
        </p>
      </div>

      <div className="flex items-center justify-center my-gutter-md">
        <div className="relative w-44 h-44 flex items-center justify-center">
          <svg
            viewBox="0 0 180 180"
            className="w-full h-full -rotate-90"
            role="img"
            aria-label="Donut chart of order status distribution"
          >
            <circle cx="90" cy="90" r="66" fill="none" stroke="#EFF1F0" strokeWidth="20" />
            <circle
              cx="90"
              cy="90"
              r="66"
              fill="none"
              stroke="#004D4D"
              strokeWidth="20"
              strokeDasharray="223.9 414.69"
              strokeDashoffset="0"
            />
            <circle
              cx="90"
              cy="90"
              r="66"
              fill="none"
              stroke="#006B68"
              strokeWidth="20"
              strokeDasharray="49.8 414.69"
              strokeDashoffset="-223.9"
            />
            <circle
              cx="90"
              cy="90"
              r="66"
              fill="none"
              stroke="#00876C"
              strokeWidth="20"
              strokeDasharray="33.2 414.69"
              strokeDashoffset="-273.7"
            />
            <circle
              cx="90"
              cy="90"
              r="66"
              fill="none"
              stroke="#36C9A5"
              strokeWidth="20"
              strokeDasharray="41.5 414.69"
              strokeDashoffset="-306.9"
            />
            <circle
              cx="90"
              cy="90"
              r="66"
              fill="none"
              stroke="#67B9B5"
              strokeWidth="20"
              strokeDasharray="29.0 414.69"
              strokeDashoffset="-348.4"
            />
            <circle
              cx="90"
              cy="90"
              r="66"
              fill="none"
              stroke="#94D1D1"
              strokeWidth="20"
              strokeDasharray="24.9 414.69"
              strokeDashoffset="-377.4"
            />
            <circle
              cx="90"
              cy="90"
              r="66"
              fill="none"
              stroke="#BFC8C8"
              strokeWidth="20"
              strokeDasharray="12.4 414.69"
              strokeDashoffset="-402.3"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-headline text-headline-lg text-on-surface tabular-nums">
              1,284
            </span>
            <span className="font-label text-label-md text-text-muted">
              Total Orders
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-gutter-md gap-y-2 pt-gutter-sm border-t border-outline">
        {legend.map((item) => (
          <div
            key={item.label}
            className={`flex items-center justify-between gap-2 ${item.span === 2 ? "col-span-2 sm:col-span-1" : ""}`}
          >
            <span className="flex items-center gap-1.5 font-body text-body-sm text-on-surface">
              <span
                className={`w-2.5 h-2.5 rounded-full shrink-0 ${item.tw ?? ""}`}
                style={item.tw ? undefined : { backgroundColor: item.color }}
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

function PendingPartnerApprovals() {
  const items = [
    {
      title: "Pharmacies",
      pending: "08 pending",
      icon: <Store className="w-5 h-5" />,
      iconClass: "bg-primary-tint text-primary",
      dotClass: "bg-warning",
    },
    {
      title: "Doctors",
      pending: "06 pending",
      icon: <Stethoscope className="w-5 h-5" />,
      iconClass: "bg-info-container text-info",
      dotClass: "bg-info",
    },
    {
      title: "Delivery Partners",
      pending: "09 pending",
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
          23 Total Pending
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
                  <span
                    className={`w-2 h-2 rounded-full ${item.dotClass}`}
                    aria-label="Pending review"
                  />
                </div>
                <p className="font-body text-body-sm text-text-muted tabular-nums mt-0.5">
                  {item.pending}
                </p>
              </div>
            </div>
            <button
              type="button"
              className="px-3 py-1.5 rounded bg-surface border border-outline text-primary hover:bg-primary hover:text-on-primary hover:border-primary font-label text-label-md transition-colors duration-state-change shrink-0"
            >
              View Applications
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

function RecentOrdersTable() {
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
        <a
          href="#all-orders"
          className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:text-secondary transition-colors duration-state-change"
        >
          View All Orders
          <ArrowRight className="w-4 h-4" aria-hidden />
        </a>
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
            {recentOrders.map((row) => (
              <tr
                key={row.id}
                className="hover:bg-surface-subtle transition-colors duration-state-change"
              >
                <td className="px-gutter-md py-3.5 font-title text-title-md text-primary tabular-nums">
                  {row.id}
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
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label text-label-md ${row.statusClass} ${"nowrap" in row && row.nowrap ? "whitespace-nowrap" : ""}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${row.dotClass}`} />
                    {row.status}
                  </span>
                </td>
                <td className="px-gutter-md py-3.5 text-right">
                  <button
                    type="button"
                    className="font-label text-label-md text-primary hover:text-secondary transition-colors duration-state-change"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function OperationalAlerts() {
  const alerts = [
    {
      severity: "bg-danger",
      title: "Orders delayed beyond expected delivery.",
      detail: "7 active orders exceeded 35-min SLA window.",
    },
    {
      severity: "bg-warning",
      title: "Prescription orders awaiting review.",
      detail: "14 Rx uploads queued for pharmacist verification.",
    },
    {
      severity: "bg-warning",
      title: "Pharmacies currently offline.",
      detail: "5 partner stores paused order acceptance.",
    },
    {
      severity: "bg-secondary",
      title: "Delivery partners awaiting approval.",
      detail: "09 rider KYC documents ready for onboarding.",
    },
  ];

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
          4 Active Alerts
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        {alerts.map((alert) => (
          <div
            key={alert.title}
            className="p-gutter-md rounded border border-outline bg-surface-subtle flex items-center justify-between gap-gutter-md"
          >
            <div className="flex items-center gap-gutter-sm">
              <span
                className={`w-2.5 h-2.5 rounded-full shrink-0 ${alert.severity}`}
              />
              <div>
                <p className="font-title text-title-md text-on-surface">
                  {alert.title}
                </p>
                <p className="font-body text-body-sm text-text-muted mt-0.5">
                  {alert.detail}
                </p>
              </div>
            </div>
            <button
              type="button"
              className="px-3 py-1.5 rounded bg-surface border border-outline text-primary hover:bg-primary hover:text-on-primary hover:border-primary font-label text-label-md transition-colors duration-state-change shrink-0"
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}