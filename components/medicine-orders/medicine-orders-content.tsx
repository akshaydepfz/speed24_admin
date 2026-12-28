"use client";

import {
  medicineOrders,
  statusTabs,
  type MedicineOrder,
  type OrderStatus,
} from "@/lib/medicine-orders-data";
import {
  AlertTriangle,
  Bike,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  FileText,
  Inbox,
  MoreVertical,
  RefreshCw,
  Search,
  ShoppingBag,
  Store,
  UserX,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useMemo, useState } from "react";
import { orderIdToDetailSlug } from "@/lib/medicine-order-detail-data";

const orderStatusBadge: Record<
  OrderStatus,
  { label: string; className: string; dotClass: string }
> = {
  placed: {
    label: "Placed",
    className: "bg-info-container text-on-info-container",
    dotClass: "bg-info",
  },
  confirmed: {
    label: "Confirmed",
    className: "bg-confirmed-container text-on-confirmed-container",
    dotClass: "bg-confirmed",
  },
  preparing: {
    label: "Preparing",
    className: "bg-warning-container text-on-warning-container",
    dotClass: "bg-warning",
  },
  ready: {
    label: "Ready",
    className: "bg-warning-container text-warning",
    dotClass: "bg-warning",
  },
  "out-for-delivery": {
    label: "Out for Delivery",
    className: "bg-primary-tint text-primary",
    dotClass: "bg-secondary",
  },
  delivered: {
    label: "Delivered",
    className: "bg-success-container text-on-success-container",
    dotClass: "bg-success",
  },
  cancelled: {
    label: "Cancelled",
    className: "bg-danger-container text-on-danger-container",
    dotClass: "bg-danger",
  },
  rejected: {
    label: "Rejected",
    className: "bg-danger-container text-on-danger-container",
    dotClass: "bg-danger",
  },
};

export function MedicineOrdersContent() {
  const [activeTab, setActiveTab] = useState("all");
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const visibleOrders = useMemo(() => {
    if (activeTab === "all") return medicineOrders;
    return medicineOrders.filter((o) => o.status === activeTab);
  }, [activeTab]);

  const allSelected =
    visibleOrders.length > 0 &&
    visibleOrders.every((o) => selected.has(o.id));

  const toggleAll = useCallback(() => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (allSelected) {
        visibleOrders.forEach((o) => next.delete(o.id));
      } else {
        visibleOrders.forEach((o) => next.add(o.id));
      }
      return next;
    });
  }, [allSelected, visibleOrders]);

  const toggleOne = useCallback((id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  return (
    <div className="flex flex-col gap-gutter-lg">
      <section
        aria-label="Page actions"
        className="flex flex-wrap items-center justify-between gap-gutter-md"
      >
        <p className="font-body text-body-md text-text-muted">
          Monitor and manage medicine orders across all registered pharmacies.
        </p>
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            aria-label="Refresh orders"
            className="inline-flex items-center justify-center w-9 h-9 rounded bg-surface border border-outline text-text-muted hover:bg-surface-subtle hover:text-primary transition-colors duration-state-change card-shadow"
          >
            <RefreshCw className="w-4 h-4" aria-hidden />
          </button>
          <button
            type="button"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors duration-state-change card-shadow whitespace-nowrap"
          >
            <Download className="w-4 h-4" aria-hidden />
            Export Orders
          </button>
        </div>
      </section>

      <section
        aria-label="Order Statistics"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-stretch"
      >
        <CompactStat
          label="Total Orders"
          value="1,284"
          sub="All platform orders"
          icon={<ShoppingBag className="w-4 h-4" />}
          iconClass="bg-primary-tint text-primary"
        />
        <CompactStat
          label="New Orders"
          value="86"
          icon={<Inbox className="w-4 h-4" />}
          iconClass="bg-info-container text-info"
          footer={
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-info mt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-info" />
              Requires confirmation
            </span>
          }
        />
        <CompactStat
          label="Processing"
          value="124"
          icon={<Clock className="w-4 h-4" />}
          iconClass="bg-warning-container text-warning"
          footer={
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-warning mt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-warning" />
              Preparing and ready
            </span>
          }
        />
        <CompactStat
          label="Out for Delivery"
          value="48"
          icon={<Bike className="w-4 h-4" />}
          iconClass="bg-accent-tint text-secondary"
          footer={
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-secondary mt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              Currently in transit
            </span>
          }
        />
        <CompactStat
          label="Completed Today"
          value="342"
          icon={<CheckCircle2 className="w-4 h-4" />}
          iconClass="bg-success-container text-success"
          footer={
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-success mt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-success" />
              Successfully delivered
            </span>
          }
        />
      </section>

      <section
        aria-label="Order Status Tabs"
        className="bg-surface rounded-md border border-outline p-1.5 card-shadow overflow-x-auto"
      >
        <div role="tablist" className="flex items-center gap-1 min-w-max">
          {statusTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded font-label text-label-md transition-colors duration-state-change whitespace-nowrap ${
                  isActive
                    ? "bg-primary text-on-primary"
                    : "text-text-muted hover:bg-surface-subtle hover:text-on-surface"
                }`}
              >
                {tab.label}
                <span
                  className={`px-1.5 py-0.5 rounded-full font-label text-label-sm tabular-nums ${
                    isActive
                      ? "bg-secondary text-on-primary"
                      : "bg-surface-muted text-text-muted"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section
        aria-label="Important Order Alerts"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md"
      >
        <AlertCard
          tone="warning"
          icon={<Store className="w-4 h-4" />}
          title="18 awaiting pharmacy confirmation"
          detail="Pending store acceptance"
        />
        <AlertCard
          tone="warning"
          icon={<FileText className="w-4 h-4" />}
          title="14 prescription orders awaiting review"
          detail="Rx verification required"
        />
        <AlertCard
          tone="danger"
          icon={<UserX className="w-4 h-4" />}
          title="11 without assigned delivery partner"
          detail="Ready for rider dispatch"
        />
        <AlertCard
          tone="danger"
          icon={<AlertTriangle className="w-4 h-4" />}
          title="7 delayed deliveries (>35 min)"
          detail="Exceeding SLA window"
        />
      </section>

      <FiltersToolbar />

      <section
        aria-label="All Medicine Orders"
        className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
      >
        <div className="px-gutter-lg py-gutter-md border-b border-outline flex flex-wrap items-center justify-between gap-gutter-md">
          <div>
            <h2 className="font-headline text-headline-sm text-on-surface">
              All Medicine Orders
            </h2>
            <p className="font-body text-body-sm text-text-muted mt-0.5">
              Real-time order fulfillment, prescription verification, and rider
              dispatch.
            </p>
          </div>
          {selected.size > 0 && (
            <div className="flex flex-wrap items-center gap-gutter-sm px-3 py-1.5 rounded bg-primary-tint border border-primary/20">
              <span className="font-label text-label-md text-primary tabular-nums">
                {selected.size} selected
              </span>
              <span className="h-4 w-px bg-outline-strong" aria-hidden />
              <button
                type="button"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface border border-outline text-primary hover:bg-primary hover:text-on-primary font-label text-label-md transition-colors duration-state-change"
              >
                <Download className="w-3.5 h-3.5" aria-hidden />
                Export Selected
              </button>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface border border-outline text-primary hover:bg-primary hover:text-on-primary font-label text-label-md transition-colors duration-state-change"
              >
                <Bike className="w-3.5 h-3.5" aria-hidden />
                Assign Delivery Partner
              </button>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-danger-container text-on-danger-container hover:bg-danger hover:text-on-primary font-label text-label-md transition-colors duration-state-change"
              >
                <XCircle className="w-3.5 h-3.5" aria-hidden />
                Cancel Orders
              </button>
            </div>
          )}
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-subtle border-b border-outline">
              <tr>
                <th scope="col" className="pl-gutter-md pr-2 py-3 w-9">
                  <input
                    type="checkbox"
                    aria-label="Select all orders"
                    checked={allSelected}
                    onChange={toggleAll}
                    className="w-4 h-4 rounded-sm border-outline-strong text-primary focus:ring-primary"
                  />
                </th>
                {[
                  "Order ID",
                  "Customer",
                  "Pharmacy",
                  "Items",
                  "Order Amount",
                  "Payment",
                  "Prescription",
                  "Order Status",
                  "Delivery",
                  "Actions",
                ].map((col, i) => (
                  <th
                    key={col}
                    scope="col"
                    className={`px-2.5 py-3 font-label text-label-md text-text-muted uppercase tracking-wider ${i === 9 ? "pl-2.5 pr-gutter-md text-right" : ""}`}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {visibleOrders.map((order) => (
                <OrderRow
                  key={order.id}
                  order={order}
                  selected={selected.has(order.id)}
                  onToggle={() => toggleOne(order.id)}
                />
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-gutter-lg py-gutter-md border-t border-outline flex flex-wrap items-center justify-between gap-gutter-md bg-surface-subtle">
          <div className="flex items-center gap-gutter-md">
            <p className="font-body text-body-sm text-text-muted tabular-nums">
              Showing 1–10 of 1,284 orders.
            </p>
            <div className="flex items-center gap-1.5">
              <label
                htmlFor="orders-rows-per-page"
                className="font-label text-label-md text-text-muted"
              >
                Rows:
              </label>
              <select
                id="orders-rows-per-page"
                defaultValue="10"
                className="py-1 pl-2 pr-7 rounded border border-outline bg-surface text-label-md text-on-surface focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary"
              >
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
                <option value="100">100</option>
              </select>
            </div>
          </div>
          <nav aria-label="Pagination" className="flex items-center gap-1">
            <button
              type="button"
              disabled
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-outline bg-surface text-text-muted font-label text-label-md disabled:opacity-50"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden />
              Previous
            </button>
            <button
              type="button"
              aria-current="page"
              className="w-8 h-8 rounded bg-primary text-on-primary font-label text-label-md tabular-nums"
            >
              1
            </button>
            <button
              type="button"
              className="w-8 h-8 rounded border border-outline bg-surface text-on-surface hover:bg-surface-subtle font-label text-label-md tabular-nums"
            >
              2
            </button>
            <button
              type="button"
              className="w-8 h-8 rounded border border-outline bg-surface text-on-surface hover:bg-surface-subtle font-label text-label-md tabular-nums"
            >
              3
            </button>
            <span className="px-1.5 font-label text-label-md text-text-muted">
              ...
            </span>
            <button
              type="button"
              className="w-10 h-8 rounded border border-outline bg-surface text-on-surface hover:bg-surface-subtle font-label text-label-md tabular-nums"
            >
              129
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-outline bg-surface text-on-surface hover:bg-surface-subtle font-label text-label-md"
            >
              Next
              <ChevronRight className="w-4 h-4" aria-hidden />
            </button>
          </nav>
        </div>
      </section>
    </div>
  );
}

function OrderRow({
  order,
  selected,
  onToggle,
}: {
  order: MedicineOrder;
  selected: boolean;
  onToggle: () => void;
}) {
  const badge = orderStatusBadge[order.status];
  return (
    <tr className="hover:bg-surface-subtle transition-colors duration-state-change">
      <td className="pl-gutter-md pr-2 py-3">
        <input
          type="checkbox"
          aria-label={`Select ${order.id}`}
          checked={selected}
          onChange={onToggle}
          className="w-4 h-4 rounded-sm border-outline-strong text-primary focus:ring-primary"
        />
      </td>
      <td className="px-2.5 py-3 whitespace-nowrap">
        <div className="flex flex-col">
          <span className="font-title text-title-md text-primary tabular-nums">
            {order.id}
          </span>
          <span className="font-label text-label-md text-text-muted tabular-nums">
            {order.placedAt}
          </span>
        </div>
      </td>
      <td className="px-2.5 py-3">
        <div className="flex items-center gap-2">
          <div
            className={`w-8 h-8 rounded-full font-label text-label-md flex items-center justify-center shrink-0 ${order.avatarClass}`}
          >
            {order.customerInitials}
          </div>
          <div className="flex flex-col">
            <span className="font-title text-title-md text-on-surface whitespace-nowrap">
              {order.customerName}
            </span>
            <span className="font-label text-label-md text-text-muted tabular-nums whitespace-nowrap">
              {order.phone}
            </span>
          </div>
        </div>
      </td>
      <td className="px-2.5 py-3">
        <div className="flex flex-col">
          <span className="font-body text-body-sm text-on-surface whitespace-nowrap">
            {order.pharmacy}
          </span>
          <span className="font-label text-label-md text-text-muted whitespace-nowrap">
            {order.pharmacyLocation}
          </span>
        </div>
      </td>
      <td className="px-2.5 py-3 font-body text-body-sm text-on-surface tabular-nums whitespace-nowrap">
        {order.items}
      </td>
      <td className="px-2.5 py-3 font-title text-title-md text-on-surface tabular-nums whitespace-nowrap">
        {order.amount}
      </td>
      <td className="px-2.5 py-3 whitespace-nowrap">
        <div className="flex flex-col">
          <span className="font-label text-label-md text-on-surface">
            {order.paymentMethod}
          </span>
          <span
            className={`font-label text-label-md ${order.paymentStatusClass}`}
          >
            {order.paymentStatus}
          </span>
        </div>
      </td>
      <td className="px-2.5 py-3 whitespace-nowrap">
        {order.prescription === "required" ? (
          <div className="flex flex-col items-start gap-0.5">
            <span className="font-label text-label-md text-on-surface">
              Required
            </span>
            <button
              type="button"
              className="font-label text-label-md text-primary hover:underline"
            >
              View Rx
            </button>
          </div>
        ) : (
          <span className="font-label text-label-md text-text-muted">
            Not Required
          </span>
        )}
      </td>
      <td className="px-2.5 py-3 whitespace-nowrap">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label text-label-md ${badge.className}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${badge.dotClass}`} />
          {badge.label}
        </span>
      </td>
      <td
        className={`px-2.5 py-3 font-body text-body-sm whitespace-nowrap ${order.deliveryClass ?? "text-on-surface"}`}
      >
        {order.delivery}
      </td>
      <td className="pl-2.5 pr-gutter-md py-3 text-right whitespace-nowrap">
        <div className="inline-flex items-center gap-1">
          <Link
            href={`/medicine-orders/${orderIdToDetailSlug(order.id)}`}
            className="px-2 py-1 rounded text-primary hover:bg-primary-tint font-label text-label-md"
          >
            View Details
          </Link>
          <button
            type="button"
            aria-label="More actions"
            className="w-7 h-7 rounded text-text-muted hover:bg-surface-muted inline-flex items-center justify-center"
          >
            <MoreVertical className="w-4 h-4" aria-hidden />
          </button>
        </div>
      </td>
    </tr>
  );
}

function CompactStat({
  label,
  value,
  sub,
  icon,
  iconClass,
  footer,
}: {
  label: string;
  value: string;
  sub?: string;
  icon: React.ReactNode;
  iconClass: string;
  footer?: React.ReactNode;
}) {
  return (
    <article className="bg-surface rounded-md border border-outline p-gutter-md card-shadow flex flex-col justify-between h-full">
      <div className="flex items-start justify-between gap-2">
        <p className="font-label text-label-md text-text-muted">{label}</p>
        <div
          className={`w-8 h-8 rounded flex items-center justify-center shrink-0 ${iconClass}`}
        >
          {icon}
        </div>
      </div>
      <p className="font-headline text-headline-lg text-on-surface tabular-nums mt-2">
        {value}
      </p>
      {sub && (
        <span className="font-body text-body-sm text-text-muted mt-1">{sub}</span>
      )}
      {footer}
    </article>
  );
}

function AlertCard({
  tone,
  icon,
  title,
  detail,
}: {
  tone: "warning" | "danger";
  icon: React.ReactNode;
  title: string;
  detail: string;
}) {
  const bg =
    tone === "warning"
      ? "bg-warning-container/60"
      : "bg-danger-container/60";
  const iconBox =
    tone === "warning"
      ? "bg-warning-container text-warning"
      : "bg-danger-container text-danger";
  const titleClass =
    tone === "warning"
      ? "text-on-warning-container"
      : "text-on-danger-container";

  return (
    <div
      className={`p-3 rounded-md border border-outline ${bg} flex items-center gap-gutter-sm`}
    >
      <div
        className={`w-8 h-8 rounded flex items-center justify-center shrink-0 ${iconBox}`}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <p className={`font-label text-label-md truncate ${titleClass}`}>
          {title}
        </p>
        <p className="font-body text-body-sm text-text-muted truncate">
          {detail}
        </p>
      </div>
    </div>
  );
}

function FiltersToolbar() {
  return (
    <section
      aria-label="Search and Filters"
      className="bg-surface rounded-md border border-outline p-gutter-md card-shadow flex flex-col gap-gutter-sm"
    >
      <div className="flex flex-wrap items-center gap-gutter-sm">
        <div className="relative flex-1 min-w-[260px]">
          <Search
            className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden
          />
          <input
            type="search"
            aria-label="Search order ID, customer, pharmacy or phone number"
            placeholder="Search order ID, customer, pharmacy or phone number..."
            className="w-full pl-9 pr-3 py-2 rounded border border-outline bg-surface-subtle text-body-sm text-on-surface placeholder:text-text-secondary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>
        <FilterSelect ariaLabel="Order Date" defaultLabel="Order Date: Today" />
        <FilterSelect ariaLabel="Order Status" defaultLabel="Order Status: All" />
        <FilterSelect ariaLabel="Pharmacy" defaultLabel="Pharmacy: All" />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <FilterSelect
            ariaLabel="Payment Status"
            defaultLabel="Payment Status: All"
            compact
          />
          <FilterSelect
            ariaLabel="Payment Method"
            defaultLabel="Payment Method: All"
            compact
          />
          <FilterSelect
            ariaLabel="Prescription"
            defaultLabel="Prescription: All"
            compact
          />
          <FilterSelect
            ariaLabel="Delivery Type"
            defaultLabel="Delivery Type: All"
            compact
          />
        </div>
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            className="px-gutter-md py-1.5 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors duration-state-change"
          >
            Apply Filters
          </button>
          <button
            type="button"
            className="px-3 py-1.5 rounded text-text-muted hover:text-primary hover:bg-surface-subtle font-label text-label-md transition-colors duration-state-change"
          >
            Reset
          </button>
        </div>
      </div>
    </section>
  );
}

function FilterSelect({
  ariaLabel,
  defaultLabel,
  compact,
}: {
  ariaLabel: string;
  defaultLabel: string;
  compact?: boolean;
}) {
  return (
    <select
      aria-label={ariaLabel}
      defaultValue={defaultLabel}
      className={`${compact ? "py-1.5" : "py-2"} pl-3 pr-8 rounded border border-outline bg-surface text-body-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary`}
    >
      <option>{defaultLabel}</option>
    </select>
  );
}