import type { OrderStatus } from "@/lib/medicine-orders/types";

const STATUS_ORDER = [
  "placed",
  "confirmed",
  "preparing",
  "ready",
  "out_for_delivery",
  "delivered",
  "cancelled",
  "rejected",
] as const;

const STATUS_COLORS: Record<string, string> = {
  placed: "#94D1D1",
  confirmed: "#67B9B5",
  preparing: "#36C9A5",
  ready: "#00876C",
  out_for_delivery: "#006B68",
  delivered: "#004D4D",
  cancelled: "#BFC8C8",
  rejected: "#BFC8C8",
};

export function sortStatusCounts<T extends { status: string; count: number }>(
  items: T[],
): T[] {
  const rank = new Map<string, number>(
    STATUS_ORDER.map((s, i) => [s, i]),
  );
  return [...items].sort(
    (a, b) => (rank.get(a.status) ?? 99) - (rank.get(b.status) ?? 99),
  );
}

export function statusStrokeColor(status: string): string {
  return STATUS_COLORS[status] ?? "#CBD5D5";
}

export function apiStatusToUi(status: string): OrderStatus {
  if (status === "out_for_delivery") return "out-for-delivery";
  return status as OrderStatus;
}

export function orderStatusBadge(status: string): {
  label: string;
  statusClass: string;
  dotClass: string;
} {
  const ui = apiStatusToUi(status);
  const map: Record<OrderStatus, { statusClass: string; dotClass: string }> = {
    placed: {
      statusClass: "bg-info-container text-on-info-container",
      dotClass: "bg-info",
    },
    confirmed: {
      statusClass: "bg-confirmed-container text-on-confirmed-container",
      dotClass: "bg-confirmed",
    },
    preparing: {
      statusClass: "bg-warning-container text-on-warning-container",
      dotClass: "bg-warning",
    },
    ready: {
      statusClass: "bg-warning-container text-warning",
      dotClass: "bg-warning",
    },
    "out-for-delivery": {
      statusClass: "bg-primary-tint text-primary",
      dotClass: "bg-secondary",
    },
    delivered: {
      statusClass: "bg-success-container text-on-success-container",
      dotClass: "bg-success",
    },
    cancelled: {
      statusClass: "bg-danger-container text-on-danger-container",
      dotClass: "bg-danger",
    },
    rejected: {
      statusClass: "bg-danger-container text-on-danger-container",
      dotClass: "bg-danger",
    },
  };
  const badge = map[ui] ?? map.placed;
  const label =
    status === "out_for_delivery"
      ? "Out for Delivery"
      : status.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  return { label, statusClass: badge.statusClass, dotClass: badge.dotClass };
}