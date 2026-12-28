import {
  Activity,
  ArrowRight,
  Bike,
  CalendarRange,
  CheckCircle2,
  Clock,
  Download,
  HeartPulse,
  PackageCheck,
  Pill,
  Receipt,
  Repeat,
  ShoppingBag,
  Star,
  Tablets,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { SegmentToggle } from "@/components/dashboard/segment-toggle";

const pharmacyRows = [
  {
    rank: "#1",
    name: "Apollo Wellness Pharmacy — Koramangala",
    orders: "642",
    completed: "619",
    revenue: "₹2,48,900",
    rating: "4.9",
    completion: "96.4%",
    completionStyle: "bg-success-container text-on-success-container",
  },
  {
    rank: "#2",
    name: "MedPlus Care Hub — Indiranagar",
    orders: "538",
    completed: "511",
    revenue: "₹1,94,320",
    rating: "4.8",
    completion: "95.0%",
    completionStyle: "bg-success-container text-on-success-container",
  },
  {
    rank: "#3",
    name: "Wellness Forever — Bandra West",
    orders: "486",
    completed: "452",
    revenue: "₹1,72,450",
    rating: "4.7",
    completion: "93.0%",
    completionStyle: "bg-primary-tint text-primary",
  },
  {
    rank: "#4",
    name: "HealthMart Chemists — HSR Layout",
    orders: "412",
    completed: "379",
    revenue: "₹1,41,800",
    rating: "4.7",
    completion: "92.0%",
    completionStyle: "bg-primary-tint text-primary",
  },
  {
    rank: "#5",
    name: "City Care Medicals — Powai",
    orders: "364",
    completed: "328",
    revenue: "₹1,18,640",
    rating: "4.6",
    completion: "90.1%",
    completionStyle: "bg-primary-tint text-primary",
  },
];

const medicineRows = [
  {
    name: "Dolo 650mg Tablet (Strip of 15)",
    category: "Fever & Pain Relief",
    units: "4,820",
    orders: "1,410",
    revenue: "₹1,63,880",
    icon: <Pill className="w-4 h-4" />,
    iconClass: "bg-primary-tint text-primary",
  },
  {
    name: "Augmentin 625 Duo Tablet (10s)",
    category: "Antibiotics (Rx)",
    units: "1,940",
    orders: "890",
    revenue: "₹3,91,880",
    icon: <Tablets className="w-4 h-4" />,
    iconClass: "bg-primary-tint text-primary",
  },
  {
    name: "Pan-D Capsule SR (Strip of 15)",
    category: "Gastrointestinal",
    units: "2,310",
    orders: "765",
    revenue: "₹4,59,690",
    icon: <Pill className="w-4 h-4" />,
    iconClass: "bg-primary-tint text-primary",
  },
  {
    name: "Shelcal 500mg Tablet (15s)",
    category: "Vitamins & Supplements",
    units: "1,860",
    orders: "640",
    revenue: "₹2,43,660",
    icon: <HeartPulse className="w-4 h-4" />,
    iconClass: "bg-accent-tint text-secondary",
  },
  {
    name: "Accu-Chek Active Test Strips (50s)",
    category: "Diabetes Care",
    units: "540",
    orders: "495",
    revenue: "₹5,13,000",
    icon: <Activity className="w-4 h-4" />,
    iconClass: "bg-accent-tint text-secondary",
  },
];

const statusLegend = [
  { label: "Placed", color: "#94D1D1", value: "230 (6.0%)" },
  { label: "Confirmed", color: "#67B9B5", value: "269 (7.0%)" },
  { label: "Preparing", tw: "bg-accent", value: "346 (9.0%)" },
  { label: "Ready", color: "#00876C", value: "269 (7.0%)" },
  { label: "Out for Delivery", tw: "bg-secondary", value: "423 (11.0%)" },
  { label: "Delivered", tw: "bg-primary", value: "2,190 (57.0%)", strong: true },
  { label: "Cancelled", color: "#BFC8C8", value: "115 (3.0%)" },
];

export function AnalyticsContent() {
  return (
    <>
      <section
        aria-label="Analytics filters and export"
        className="flex flex-wrap items-center justify-between gap-gutter-md"
      >
        <p className="font-body text-body-md text-text-muted">
          Monitor platform performance, revenue trends and operational efficiency.
        </p>
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <SegmentToggle
            ariaLabel="Report period"
            defaultId="30d"
            dense
            segments={[
              { id: "today", label: "Today" },
              { id: "7d", label: "7 Days" },
              { id: "30d", label: "30 Days" },
              { id: "90d", label: "90 Days" },
              { id: "year", label: "This Year" },
            ]}
          />
          <button
            type="button"
            className="inline-flex items-center gap-gutter-sm px-3 py-2 rounded bg-surface border border-outline text-on-surface hover:bg-surface-subtle font-label text-label-md transition-colors duration-state-change card-shadow whitespace-nowrap"
          >
            <CalendarRange className="w-4 h-4 text-primary shrink-0" aria-hidden />
            <span className="tabular-nums">29 Nov – 28 Dec 2026</span>
          </button>
          <button
            type="button"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-state-change card-shadow whitespace-nowrap"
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
          value="₹12,84,650"
          sparkline="#36C9A5"
          sparkPath="M 2 24 C 14 21, 22 18, 32 16 C 42 14, 52 10, 64 7 C 70 5, 74 4, 78 3"
          trend="+14.8%"
        />
        <MetricCard
          icon={<ShoppingBag className="w-4 h-4" />}
          label="Total Orders"
          value="3,842"
          sparkline="#004D4D"
          sparkPath="M 2 22 C 14 23, 22 15, 34 14 C 46 13, 54 9, 66 6 C 72 5, 75 4, 78 3"
          trend="+12.4%"
        />
        <MetricCard
          icon={<Receipt className="w-4 h-4" />}
          label="Average Order Value"
          value="₹334"
          sparkline="#006B68"
          sparkPath="M 2 20 C 16 19, 26 21, 38 15 C 48 10, 60 11, 78 6"
          trend="+5.2%"
        />
        <MetricCard
          icon={<CheckCircle2 className="w-4 h-4" />}
          label="Completed Orders"
          value="3,512"
          iconClass="bg-accent-tint text-secondary"
          sparkline="#36C9A5"
          sparkPath="M 2 23 C 16 20, 28 16, 42 12 C 54 9, 66 7, 78 4"
          footerOnly="91.4% completion rate"
        />
      </section>

      <RevenueOverview />
      <OrderPerformance />
      <PharmacyTable />
      <DeliverySection />
      <CustomerGrowth />
      <MedicinesTable />
      <BusinessInsights />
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
  trend?: string;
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
            d={sparkPath}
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
        ) : (
          <>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-md tabular-nums">
              <TrendingUp className="w-3.5 h-3.5" aria-hidden />
              {trend}
            </span>
            <span className="font-body text-body-sm text-text-muted truncate">
              compared to previous period
            </span>
          </>
        )}
      </div>
    </article>
  );
}

function RevenueOverview() {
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
            Track revenue generated across Speed24.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-lg">
          <div className="flex items-center gap-gutter-md">
            <LegendDot colorClass="bg-primary" label="Gross Order Value" />
            <LegendDot colorClass="bg-secondary" label="Pharmacy Revenue" />
            <LegendDot colorClass="bg-accent" label="Platform Revenue" />
          </div>
          <SegmentToggle
            ariaLabel="Revenue cadence"
            defaultId="daily"
            compact
            segments={[
              { id: "daily", label: "Daily" },
              { id: "weekly", label: "Weekly" },
              { id: "monthly", label: "Monthly" },
            ]}
          />
        </div>
      </div>

      <div className="relative w-full">
        <svg
          viewBox="0 0 1080 260"
          className="w-full h-64 overflow-visible"
          role="img"
          aria-label="Area chart of Gross Order Value, Pharmacy Revenue, and Platform Revenue in INR"
        >
          <defs>
            <linearGradient id="govFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#004D4D" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#004D4D" stopOpacity="0.01" />
            </linearGradient>
            <linearGradient id="pharmFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#006B68" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#006B68" stopOpacity="0.01" />
            </linearGradient>
            <linearGradient id="platFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#36C9A5" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#36C9A5" stopOpacity="0.01" />
            </linearGradient>
          </defs>
          <g fontFamily="Inter, sans-serif" fontSize="11" fill="#576060">
            <line x1="60" y1="20" x2="1060" y2="20" stroke="#E1E7E7" strokeDasharray="3 3" />
            <text x="50" y="24" textAnchor="end">
              ₹6.0L
            </text>
            <line x1="60" y1="68" x2="1060" y2="68" stroke="#E1E7E7" strokeDasharray="3 3" />
            <text x="50" y="72" textAnchor="end">
              ₹4.5L
            </text>
            <line x1="60" y1="116" x2="1060" y2="116" stroke="#E1E7E7" strokeDasharray="3 3" />
            <text x="50" y="120" textAnchor="end">
              ₹3.0L
            </text>
            <line x1="60" y1="164" x2="1060" y2="164" stroke="#E1E7E7" strokeDasharray="3 3" />
            <text x="50" y="168" textAnchor="end">
              ₹1.5L
            </text>
            <line x1="60" y1="212" x2="1060" y2="212" stroke="#CBD5D5" />
            <text x="50" y="216" textAnchor="end">
              ₹0
            </text>
          </g>
          <path
            d="M 60 124 C 140 112, 180 96, 226 98 C 300 100, 340 72, 392 70 C 460 68, 500 84, 560 76 C 630 66, 670 46, 726 48 C 795 50, 845 38, 892 36 C 955 34, 1005 32, 1060 28 L 1060 212 L 60 212 Z"
            fill="url(#govFill)"
          />
          <path
            d="M 60 124 C 140 112, 180 96, 226 98 C 300 100, 340 72, 392 70 C 460 68, 500 84, 560 76 C 630 66, 670 46, 726 48 C 795 50, 845 38, 892 36 C 955 34, 1005 32, 1060 28"
            fill="none"
            stroke="#004D4D"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M 60 144 C 140 132, 180 120, 226 122 C 300 124, 340 100, 392 98 C 460 96, 500 110, 560 104 C 630 96, 670 80, 726 82 C 795 84, 845 72, 892 70 C 955 68, 1005 66, 1060 62 L 1060 212 L 60 212 Z"
            fill="url(#pharmFill)"
          />
          <path
            d="M 60 144 C 140 132, 180 120, 226 122 C 300 124, 340 100, 392 98 C 460 96, 500 110, 560 104 C 630 96, 670 80, 726 82 C 795 84, 845 72, 892 70 C 955 68, 1005 66, 1060 62"
            fill="none"
            stroke="#006B68"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M 60 186 C 140 182, 180 176, 226 177 C 300 178, 340 168, 392 167 C 460 166, 500 172, 560 169 C 630 166, 670 158, 726 159 C 795 160, 845 154, 892 153 C 955 152, 1005 150, 1060 148 L 1060 212 L 60 212 Z"
            fill="url(#platFill)"
          />
          <path
            d="M 60 186 C 140 182, 180 176, 226 177 C 300 178, 340 168, 392 167 C 460 166, 500 172, 560 169 C 630 166, 670 158, 726 159 C 795 160, 845 154, 892 153 C 955 152, 1005 150, 1060 148"
            fill="none"
            stroke="#36C9A5"
            strokeWidth="2.25"
            strokeLinecap="round"
          />
          <line
            x1="726"
            y1="20"
            x2="726"
            y2="212"
            stroke="#004D4D"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <circle cx="726" cy="48" r="4.5" fill="#004D4D" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="726" cy="82" r="4" fill="#006B68" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="726" cy="159" r="4" fill="#36C9A5" stroke="#FFFFFF" strokeWidth="2" />
          <g fontFamily="Inter, sans-serif" fontSize="11" fill="#576060">
            {["01 Dec", "06 Dec", "11 Dec", "16 Dec", "21 Dec", "25 Dec", "28 Dec"].map(
              (label, i) => {
                const xs = [60, 226, 392, 560, 726, 892, 1060];
                return (
                  <text key={label} x={xs[i]} y="236" textAnchor="middle">
                    {label}
                  </text>
                );
              },
            )}
          </g>
        </svg>

        <div className="hidden md:block absolute top-3 right-24 bg-surface border border-outline rounded p-3 card-shadow w-56">
          <p className="font-label text-label-md text-text-muted pb-1.5 mb-1.5 border-b border-outline">
            21 Dec 2026
          </p>
          <div className="flex flex-col gap-1">
            <TooltipRow color="bg-primary" label="Gross Value" value="₹4,82,650" strong />
            <TooltipRow color="bg-secondary" label="Pharmacy" value="₹3,86,120" />
            <TooltipRow color="bg-accent" label="Platform" value="₹96,530" accent />
          </div>
        </div>
      </div>
    </section>
  );
}

function OrderPerformance() {
  return (
    <section
      aria-label="Order Performance"
      className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch"
    >
      <article className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col justify-between">
        <div className="flex flex-wrap items-start justify-between gap-gutter-sm mb-gutter-md">
          <div>
            <h2 className="font-headline text-headline-sm text-on-surface">
              Orders Trend
            </h2>
            <p className="font-body text-body-sm text-text-muted mt-0.5">
              Placed vs completed and cancelled orders.
            </p>
          </div>
          <SegmentToggle
            ariaLabel="Orders trend cadence"
            defaultId="daily"
            compact
            segments={[
              { id: "daily", label: "Daily" },
              { id: "weekly", label: "Weekly" },
              { id: "monthly", label: "Monthly" },
            ]}
          />
        </div>
        <div className="flex items-center gap-gutter-md mb-gutter-sm flex-wrap">
          <LegendDot colorClass="bg-primary" label="Placed Orders" />
          <LegendDot colorClass="bg-accent" label="Completed Orders" />
          <LegendDot colorClass="bg-danger" label="Cancelled Orders" />
        </div>
        <svg
          viewBox="0 0 540 210"
          className="w-full h-52 overflow-visible"
          role="img"
          aria-label="Line chart comparing placed, completed, and cancelled orders"
        >
          <g fontFamily="Inter, sans-serif" fontSize="11" fill="#576060">
            <line x1="40" y1="16" x2="524" y2="16" stroke="#E1E7E7" strokeDasharray="3 3" />
            <text x="34" y="20" textAnchor="end">
              600
            </text>
            <line x1="40" y1="68" x2="524" y2="68" stroke="#E1E7E7" strokeDasharray="3 3" />
            <text x="34" y="72" textAnchor="end">
              400
            </text>
            <line x1="40" y1="120" x2="524" y2="120" stroke="#E1E7E7" strokeDasharray="3 3" />
            <text x="34" y="124" textAnchor="end">
              200
            </text>
            <line x1="40" y1="172" x2="524" y2="172" stroke="#CBD5D5" />
            <text x="34" y="176" textAnchor="end">
              0
            </text>
          </g>
          <path
            d="M 40 94 L 120 76 L 200 84 L 280 56 L 360 48 L 440 36 L 524 28"
            fill="none"
            stroke="#004D4D"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 40 108 L 120 92 L 200 98 L 280 72 L 360 64 L 440 52 L 524 44"
            fill="none"
            stroke="#36C9A5"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 40 160 L 120 158 L 200 161 L 280 157 L 360 159 L 440 156 L 524 158"
            fill="none"
            stroke="#DC2626"
            strokeWidth="2"
            strokeDasharray="4 3"
            strokeLinecap="round"
          />
          <g fontFamily="Inter, sans-serif" fontSize="11" fill="#576060">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => {
              const xs = [40, 120, 200, 280, 360, 440, 524];
              return (
                <text key={day} x={xs[i]} y="194" textAnchor="middle">
                  {day}
                </text>
              );
            })}
          </g>
        </svg>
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
          <div className="relative w-44 h-44 mx-auto flex items-center justify-center">
            <svg
              viewBox="0 0 180 180"
              className="w-full h-full -rotate-90"
              role="img"
              aria-label="Order status breakdown donut chart"
            >
              <circle cx="90" cy="90" r="66" fill="none" stroke="#EFF1F0" strokeWidth="20" />
              <circle
                cx="90"
                cy="90"
                r="66"
                fill="none"
                stroke="#004D4D"
                strokeWidth="20"
                strokeDasharray="236.4 414.69"
              />
              <circle
                cx="90"
                cy="90"
                r="66"
                fill="none"
                stroke="#006B68"
                strokeWidth="20"
                strokeDasharray="45.6 414.69"
                strokeDashoffset="-236.4"
              />
              <circle
                cx="90"
                cy="90"
                r="66"
                fill="none"
                stroke="#00876C"
                strokeWidth="20"
                strokeDasharray="29.0 414.69"
                strokeDashoffset="-282.0"
              />
              <circle
                cx="90"
                cy="90"
                r="66"
                fill="none"
                stroke="#36C9A5"
                strokeWidth="20"
                strokeDasharray="37.3 414.69"
                strokeDashoffset="-311.0"
              />
              <circle
                cx="90"
                cy="90"
                r="66"
                fill="none"
                stroke="#67B9B5"
                strokeWidth="20"
                strokeDasharray="29.0 414.69"
                strokeDashoffset="-348.3"
              />
              <circle
                cx="90"
                cy="90"
                r="66"
                fill="none"
                stroke="#94D1D1"
                strokeWidth="20"
                strokeDasharray="24.9 414.69"
                strokeDashoffset="-377.3"
              />
              <circle
                cx="90"
                cy="90"
                r="66"
                fill="none"
                stroke="#BFC8C8"
                strokeWidth="20"
                strokeDasharray="12.4 414.69"
                strokeDashoffset="-402.2"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-headline text-headline-lg text-on-surface tabular-nums">
                3,842
              </span>
              <span className="font-label text-label-md text-text-muted">
                Total Orders
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            {statusLegend.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between text-body-sm"
              >
                <span className="flex items-center gap-2 text-on-surface">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${item.tw ?? ""}`}
                    style={item.tw ? undefined : { backgroundColor: item.color }}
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

function PharmacyTable() {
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
        <a
          href="#all-pharmacies"
          className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:text-secondary transition-colors duration-state-change"
        >
          View All Pharmacies
          <ArrowRight className="w-4 h-4" aria-hidden />
        </a>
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
                "Average Rating",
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
            {pharmacyRows.map((row) => (
              <tr
                key={row.rank}
                className="hover:bg-surface-subtle transition-colors duration-state-change"
              >
                <td className="px-gutter-md py-3.5 font-title text-title-md text-primary tabular-nums">
                  {row.rank}
                </td>
                <td className="px-gutter-md py-3.5 font-title text-title-md text-on-surface">
                  {row.name}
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
                  <span className="inline-flex items-center gap-1 font-label text-label-md text-on-surface tabular-nums">
                    <Star className="w-3.5 h-3.5 text-warning" aria-hidden />
                    {row.rating}
                  </span>
                </td>
                <td className="px-gutter-md py-3.5">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-md tabular-nums ${row.completionStyle}`}
                  >
                    {row.completion}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function DeliverySection() {
  return (
    <section aria-label="Delivery Analytics" className="flex flex-col gap-gutter-lg">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
        <DeliveryMetric
          label="Average Delivery Time"
          value="28 min"
          icon={<Clock className="w-5 h-5" />}
          iconClass="bg-primary-tint text-primary"
        />
        <DeliveryMetric
          label="Successful Deliveries"
          value="94.8%"
          icon={<PackageCheck className="w-5 h-5" />}
          iconClass="bg-success-container text-success"
        />
        <DeliveryMetric
          label="Active Delivery Partners"
          value="48"
          icon={<Bike className="w-5 h-5" />}
          iconClass="bg-accent-tint text-secondary"
        />
      </div>

      <article className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow">
        <div className="flex flex-wrap items-start justify-between gap-gutter-md mb-gutter-md">
          <div>
            <h2 className="font-headline text-headline-sm text-on-surface">
              Delivery Performance
            </h2>
            <p className="font-body text-body-sm text-text-muted mt-0.5">
              Average delivery time by day, success rate, and delayed deliveries.
            </p>
          </div>
          <div className="flex items-center gap-gutter-md flex-wrap">
            <LegendDot colorClass="bg-primary" label="Avg Time (min)" square />
            <LegendDot colorClass="bg-accent" label="Success %" />
            <LegendDot colorClass="bg-warning" label="Delayed Count" />
          </div>
        </div>
        <svg
          viewBox="0 0 1080 210"
          className="w-full h-52 overflow-visible"
          role="img"
          aria-label="Delivery performance chart showing average delivery time, success rate, and delayed delivery count by day"
        >
          <g fontFamily="Inter, sans-serif" fontSize="11" fill="#576060">
            <line x1="50" y1="20" x2="1030" y2="20" stroke="#E1E7E7" strokeDasharray="3 3" />
            <text x="42" y="24" textAnchor="end">
              40m
            </text>
            <text x="1040" y="24" textAnchor="start">
              100%
            </text>
            <line x1="50" y1="70" x2="1030" y2="70" stroke="#E1E7E7" strokeDasharray="3 3" />
            <text x="42" y="74" textAnchor="end">
              30m
            </text>
            <text x="1040" y="74" textAnchor="start">
              90%
            </text>
            <line x1="50" y1="120" x2="1030" y2="120" stroke="#E1E7E7" strokeDasharray="3 3" />
            <text x="42" y="124" textAnchor="end">
              20m
            </text>
            <text x="1040" y="124" textAnchor="start">
              80%
            </text>
            <line x1="50" y1="170" x2="1030" y2="170" stroke="#CBD5D5" />
            <text x="42" y="174" textAnchor="end">
              0m
            </text>
          </g>
          <g fill="#004D4D" opacity="0.88">
            <rect x="100" y="78" width="32" height="92" rx="4" />
            <rect x="240" y="84" width="32" height="86" rx="4" />
            <rect x="380" y="74" width="32" height="96" rx="4" />
            <rect x="520" y="90" width="32" height="80" rx="4" />
            <rect x="660" y="82" width="32" height="88" rx="4" />
            <rect x="800" y="92" width="32" height="78" rx="4" />
            <rect x="940" y="86" width="32" height="84" rx="4" />
          </g>
          <g fill="#B45309">
            <rect x="138" y="146" width="18" height="24" rx="3" />
            <rect x="278" y="150" width="18" height="20" rx="3" />
            <rect x="418" y="142" width="18" height="28" rx="3" />
            <rect x="558" y="154" width="18" height="16" rx="3" />
            <rect x="698" y="148" width="18" height="22" rx="3" />
            <rect x="838" y="156" width="18" height="14" rx="3" />
            <rect x="978" y="152" width="18" height="18" rx="3" />
          </g>
          <path
            d="M 125 46 L 265 42 L 405 49 L 545 38 L 685 41 L 825 36 L 965 39"
            fill="none"
            stroke="#36C9A5"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <g fill="#36C9A5" stroke="#FFFFFF" strokeWidth="2">
            {[125, 265, 405, 545, 685, 825, 965].map((x, i) => {
              const ys = [46, 42, 49, 38, 41, 36, 39];
              return <circle key={x} cx={x} cy={ys[i]} r="4" />;
            })}
          </g>
          <g fontFamily="Inter, sans-serif" fontSize="11" fill="#576060">
            {["22 Dec", "23 Dec", "24 Dec", "25 Dec", "26 Dec", "27 Dec", "28 Dec"].map(
              (label, i) => {
                const xs = [125, 265, 405, 545, 685, 825, 965];
                return (
                  <text key={label} x={xs[i]} y="194" textAnchor="middle">
                    {label}
                  </text>
                );
              },
            )}
          </g>
        </svg>
      </article>
    </section>
  );
}

function CustomerGrowth() {
  return (
    <section
      aria-label="Customer Growth Analytics"
      className="grid grid-cols-1 lg:grid-cols-[60fr_40fr] gap-gutter-lg items-stretch"
    >
      <article className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col justify-between">
        <div className="flex flex-wrap items-start justify-between gap-gutter-sm mb-gutter-md">
          <div>
            <h2 className="font-headline text-headline-sm text-on-surface">
              Customer Acquisition
            </h2>
            <p className="font-body text-body-sm text-text-muted mt-0.5">
              New customer registrations over time.
            </p>
          </div>
          <SegmentToggle
            ariaLabel="Customer acquisition cadence"
            defaultId="daily"
            compact
            segments={[
              { id: "daily", label: "Daily" },
              { id: "weekly", label: "Weekly" },
              { id: "monthly", label: "Monthly" },
            ]}
          />
        </div>
        <svg
          viewBox="0 0 600 200"
          className="w-full h-48 overflow-visible"
          role="img"
          aria-label="Area chart of new customer registrations over time"
        >
          <defs>
            <linearGradient id="custFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#006B68" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#006B68" stopOpacity="0.01" />
            </linearGradient>
          </defs>
          <g fontFamily="Inter, sans-serif" fontSize="11" fill="#576060">
            <line x1="40" y1="16" x2="580" y2="16" stroke="#E1E7E7" strokeDasharray="3 3" />
            <text x="34" y="20" textAnchor="end">
              150
            </text>
            <line x1="40" y1="68" x2="580" y2="68" stroke="#E1E7E7" strokeDasharray="3 3" />
            <text x="34" y="72" textAnchor="end">
              100
            </text>
            <line x1="40" y1="120" x2="580" y2="120" stroke="#E1E7E7" strokeDasharray="3 3" />
            <text x="34" y="124" textAnchor="end">
              50
            </text>
            <line x1="40" y1="170" x2="580" y2="170" stroke="#CBD5D5" />
            <text x="34" y="174" textAnchor="end">
              0
            </text>
          </g>
          <path
            d="M 40 116 C 100 104, 140 90, 175 94 C 230 98, 265 72, 310 66 C 360 60, 400 70, 445 52 C 495 34, 535 38, 580 26 L 580 170 L 40 170 Z"
            fill="url(#custFill)"
          />
          <path
            d="M 40 116 C 100 104, 140 90, 175 94 C 230 98, 265 72, 310 66 C 360 60, 400 70, 445 52 C 495 34, 535 38, 580 26"
            fill="none"
            stroke="#006B68"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <g fontFamily="Inter, sans-serif" fontSize="11" fill="#576060">
            {["22 Dec", "23 Dec", "24 Dec", "25 Dec", "26 Dec", "27 Dec", "28 Dec"].map(
              (label, i) => {
                const xs = [40, 130, 220, 310, 400, 490, 580];
                return (
                  <text key={label} x={xs[i]} y="190" textAnchor="middle">
                    {label}
                  </text>
                );
              },
            )}
          </g>
        </svg>
      </article>

      <article className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col justify-between">
        <div className="mb-gutter-md">
          <h2 className="font-headline text-headline-sm text-on-surface">
            Customer Insights
          </h2>
          <p className="font-body text-body-sm text-text-muted mt-0.5">
            Retention and cohort activity summary.
          </p>
        </div>
        <div className="divide-y divide-outline">
          {[
            ["Total Registered Customers", "8,420", ""],
            ["Active Customers (30d)", "5,190", ""],
            ["New Customers", "+642", "text-primary"],
            ["Repeat Customers", "3,480", ""],
          ].map(([label, value, cls]) => (
            <div key={label} className="py-2.5 flex items-center justify-between">
              <span className="font-body text-body-md text-text-muted">{label}</span>
              <span className={`font-title text-title-md text-on-surface tabular-nums ${cls}`}>
                {value}
              </span>
            </div>
          ))}
          <div className="pt-3 flex items-center justify-between">
            <span className="font-title text-title-md text-on-surface">
              Repeat Purchase Rate
            </span>
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-md tabular-nums">
              67.1%
            </span>
          </div>
        </div>
      </article>
    </section>
  );
}

function MedicinesTable() {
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
          Highest volume healthcare and prescription products.
        </p>
      </div>
      <div className="w-full overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-surface-subtle border-b border-outline">
            <tr>
              {[
                "Product Name",
                "Category",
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
            {medicineRows.map((row) => (
              <tr
                key={row.name}
                className="hover:bg-surface-subtle transition-colors duration-state-change"
              >
                <td className="px-gutter-md py-3.5">
                  <div className="flex items-center gap-gutter-sm">
                    <div
                      className={`w-9 h-9 rounded flex items-center justify-center shrink-0 ${row.iconClass}`}
                    >
                      {row.icon}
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
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function BusinessInsights() {
  const insights = [
    {
      icon: <TrendingUp className="w-4 h-4" />,
      iconClass: "bg-primary text-on-primary",
      title: "Revenue increased compared to the previous period.",
      body: "Platform gross revenue rose 14.8% driven by higher chronic care basket sizes.",
    },
    {
      icon: <CheckCircle2 className="w-4 h-4" />,
      iconClass: "bg-secondary text-on-secondary",
      title: "Completed order percentage is improving.",
      body: "91.4% completion rate with faster pharmacy handoffs and lower cancellations.",
    },
    {
      icon: <Repeat className="w-4 h-4" />,
      iconClass: "bg-accent text-on-accent",
      title: "Customer repeat purchase activity is growing.",
      body: "Repeat purchase rate reached 67.1% across monthly prescription refills.",
    },
  ];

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
            className="p-gutter-md rounded border border-outline bg-primary-tint/50 flex items-start gap-gutter-sm"
          >
            <div
              className={`w-9 h-9 rounded flex items-center justify-center shrink-0 ${item.iconClass}`}
            >
              {item.icon}
            </div>
            <div>
              <h3 className="font-title text-title-md text-on-surface">{item.title}</h3>
              <p className="font-body text-body-sm text-text-muted mt-1">{item.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function LegendDot({
  colorClass,
  label,
  square,
}: {
  colorClass: string;
  label: string;
  square?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 font-label text-label-md text-text-muted">
      <span
        className={`w-2.5 h-2.5 ${square ? "rounded-sm" : "rounded-full"} ${colorClass}`}
      />
      {label}
    </span>
  );
}

function TooltipRow({
  color,
  label,
  value,
  strong,
  accent,
}: {
  color: string;
  label: string;
  value: string;
  strong?: boolean;
  accent?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="flex items-center gap-1.5 font-body text-body-sm text-on-surface">
        <span className={`w-2 h-2 rounded-full ${color}`} />
        {label}
      </span>
      <span
        className={`${strong ? "font-title text-title-md" : "font-label text-label-md"} ${accent ? "text-primary" : "text-on-surface"} tabular-nums`}
      >
        {value}
      </span>
    </div>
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