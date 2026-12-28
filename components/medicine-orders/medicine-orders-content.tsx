"use client";

import type { StatusTab } from "@/lib/medicine-orders/present";
import type { MedicineOrder, OrderStatus } from "@/lib/medicine-orders/types";
import {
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
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useMemo, useState } from "react";
export type MedicineOrdersContentProps = {
  orders: MedicineOrder[];
  statusTabs: StatusTab[];
  activeStatus: string;
  pagination: { page: number; limit: number; total: number };
  search?: string;
  error?: string;
  stats: {
    total: number;
    placed: number;
    processing: number;
    outForDelivery: number;
    delivered: number;
  };
};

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

export function MedicineOrdersContent({
  orders,
  statusTabs,
  activeStatus,
  pagination,
  search = "",
  error,
  stats,
}: MedicineOrdersContentProps) {
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const visibleOrders = orders;

  const totalPages = Math.max(
    1,
    Math.ceil(pagination.total / pagination.limit),
  );
  const rangeStart =
    pagination.total === 0
      ? 0
      : (pagination.page - 1) * pagination.limit + 1;
  const rangeEnd = Math.min(
    pagination.page * pagination.limit,
    pagination.total,
  );

  const allSelected =
    visibleOrders.length > 0 &&
    visibleOrders.every((o) => selected.has(o.rowKey));

  const toggleAll = useCallback(() => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (allSelected) {
        visibleOrders.forEach((o) => next.delete(o.rowKey));
      } else {
        visibleOrders.forEach((o) => next.add(o.rowKey));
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
      {error ? (
        <p
          role="alert"
          className="rounded border border-danger/30 bg-danger-container px-gutter-md py-3 font-body text-body-sm text-on-danger-container"
        >
          {error}
        </p>
      ) : null}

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
          value={stats.total.toLocaleString("en-IN")}
          sub="All platform orders"
          icon={<ShoppingBag className="w-4 h-4" />}
          iconClass="bg-primary-tint text-primary"
        />
        <CompactStat
          label="New Orders"
          value={stats.placed.toLocaleString("en-IN")}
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
          value={stats.processing.toLocaleString("en-IN")}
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
          value={stats.outForDelivery.toLocaleString("en-IN")}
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
          label="Delivered"
          value={stats.delivered.toLocaleString("en-IN")}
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
            const isActive = activeStatus === tab.id;
            return (
              <Link
                key={tab.id}
                href={ordersPageHref({
                  status: tab.id,
                  page: 1,
                  limit: pagination.limit,
                  search,
                })}
                role="tab"
                aria-selected={isActive}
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
              </Link>
            );
          })}
        </div>
      </section>

      <FiltersToolbar
        search={search}
        status={activeStatus}
        limit={pagination.limit}
      />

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
              {visibleOrders.length === 0 ? (
                <tr>
                  <td
                    colSpan={10}
                    className="px-gutter-lg py-12 text-center font-body text-body-md text-text-muted"
                  >
                    No medicine orders found
                    {search ? ` for “${search}”.` : "."}
                  </td>
                </tr>
              ) : null}
              {visibleOrders.map((order) => (
                <OrderRow
                  key={order.rowKey}
                  order={order}
                  selected={selected.has(order.rowKey)}
                  onToggle={() => toggleOne(order.rowKey)}
                />
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-gutter-lg py-gutter-md border-t border-outline flex flex-wrap items-center justify-between gap-gutter-md bg-surface-subtle">
          <div className="flex items-center gap-gutter-md">
            <p className="font-body text-body-sm text-text-muted tabular-nums">
              {pagination.total === 0
                ? "No orders to show."
                : `Showing ${rangeStart}–${rangeEnd} of ${pagination.total.toLocaleString("en-IN")} orders.`}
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
            {pagination.page > 1 ? (
              <Link
                href={ordersPageHref({
                  status: activeStatus,
                  page: pagination.page - 1,
                  limit: pagination.limit,
                  search,
                })}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-outline bg-surface text-on-surface hover:bg-surface-subtle font-label text-label-md"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden />
                Previous
              </Link>
            ) : (
              <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-outline bg-surface text-text-muted font-label text-label-md opacity-50">
                <ChevronLeft className="w-4 h-4" aria-hidden />
                Previous
              </span>
            )}
            <span className="w-8 h-8 rounded bg-primary text-on-primary font-label text-label-md tabular-nums inline-flex items-center justify-center">
              {pagination.page}
            </span>
            {pagination.page < totalPages ? (
              <Link
                href={ordersPageHref({
                  status: activeStatus,
                  page: pagination.page + 1,
                  limit: pagination.limit,
                  search,
                })}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-outline bg-surface text-on-surface hover:bg-surface-subtle font-label text-label-md"
              >
                Next
                <ChevronRight className="w-4 h-4" aria-hidden />
              </Link>
            ) : (
              <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-outline bg-surface text-text-muted font-label text-label-md opacity-50">
                Next
                <ChevronRight className="w-4 h-4" aria-hidden />
              </span>
            )}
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
            href={`/medicine-orders/${order.rowKey}`}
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

function ordersPageHref({
  status,
  page,
  limit,
  search,
}: {
  status: string;
  page: number;
  limit: number;
  search?: string;
}) {
  const q = new URLSearchParams();
  if (status && status !== "all") q.set("status", status);
  q.set("page", String(page));
  q.set("limit", String(limit));
  if (search?.trim()) q.set("search", search.trim());
  const qs = q.toString();
  return qs ? `/medicine-orders?${qs}` : "/medicine-orders";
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

function FiltersToolbar({
  search,
  status,
  limit,
}: {
  search: string;
  status: string;
  limit: number;
}) {
  return (
    <section
      aria-label="Search and Filters"
      className="bg-surface rounded-md border border-outline p-gutter-md card-shadow"
    >
      <form
        method="get"
        action="/medicine-orders"
        className="flex flex-wrap items-center gap-gutter-sm"
      >
        {status && status !== "all" ? (
          <input type="hidden" name="status" value={status} />
        ) : null}
        <input type="hidden" name="limit" value={limit} />
        <div className="relative flex-1 min-w-[260px]">
          <Search
            className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden
          />
          <input
            type="search"
            name="search"
            defaultValue={search}
            aria-label="Search order ID, customer, pharmacy or phone number"
            placeholder="Search order ID, customer, pharmacy or phone number..."
            className="w-full pl-9 pr-3 py-2 rounded border border-outline bg-surface-subtle text-body-sm text-on-surface placeholder:text-text-secondary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>
        <button
          type="submit"
          className="px-gutter-md py-2 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors duration-state-change"
        >
          Search
        </button>
        <Link
          href="/medicine-orders"
          className="px-3 py-2 rounded text-text-muted hover:text-primary hover:bg-surface-subtle font-label text-label-md transition-colors duration-state-change"
        >
          Reset
        </Link>
      </form>
    </section>
  );
}