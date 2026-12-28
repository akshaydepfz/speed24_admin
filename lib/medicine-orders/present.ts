import type {
  ApiAdminOrderCounts,
  ApiAdminOrderListItem,
} from "@/lib/api/admin-medicine-orders";
import type { MedicineOrder, OrderStatus } from "@/lib/medicine-orders/types";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const placedFmt = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
});

const AVATAR_CLASSES = [
  "bg-primary-tint text-primary",
  "bg-accent-tint text-secondary",
] as const;

export function apiStatusToUi(status: string): OrderStatus {
  if (status === "out_for_delivery") return "out-for-delivery";
  return status as OrderStatus;
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "CU";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function avatarClass(id: string): string {
  let sum = 0;
  for (let i = 0; i < id.length; i++) sum += id.charCodeAt(i);
  return AVATAR_CLASSES[sum % AVATAR_CLASSES.length];
}

function formatPlaced(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return placedFmt.format(d);
}

function formatPaymentMethod(m: string): string {
  const k = m.toLowerCase();
  if (k === "upi") return "UPI";
  if (k === "cod") return "COD";
  if (k === "card") return "Card";
  return m;
}

function paymentStatusLabel(status: string): { label: string; className: string } {
  switch (status) {
    case "paid":
      return { label: "Paid", className: "text-success" };
    case "failed":
      return { label: "Failed", className: "text-danger" };
    case "refunded":
      return { label: "Refunded", className: "text-text-muted" };
    default:
      return { label: "Pending", className: "text-warning" };
  }
}

function deliveryLabel(
  status: string,
  partnerName?: string,
): { text: string; className?: string } {
  if (partnerName?.trim()) {
    return { text: partnerName.trim(), className: "text-on-surface" };
  }
  if (status === "out_for_delivery" || status === "delivered") {
    return { text: "Unassigned", className: "text-warning" };
  }
  return { text: "Unassigned", className: "text-text-muted" };
}

export function presentMedicineOrderRow(o: ApiAdminOrderListItem): MedicineOrder {
  const pay = paymentStatusLabel(o.paymentStatus);
  const delivery = deliveryLabel(o.status, o.deliveryPartnerName);
  const location = [o.pharmacyCity].filter(Boolean).join(", ") || "—";

  return {
    rowKey: o.id,
    id: o.orderNumber.startsWith("#") ? o.orderNumber : `#${o.orderNumber}`,
    placedAt: formatPlaced(o.placedAt),
    customerName: o.customerName,
    customerInitials: initials(o.customerName),
    avatarClass: avatarClass(o.customerId),
    phone: o.customerPhone?.trim() || "—",
    pharmacy: o.pharmacyName,
    pharmacyLocation: location,
    items: `${o.itemCount} Item${o.itemCount === 1 ? "" : "s"}`,
    amount: inr.format(o.total),
    paymentMethod: formatPaymentMethod(o.paymentMethod),
    paymentStatus: pay.label,
    paymentStatusClass: pay.className,
    prescription: o.prescriptionRequired ? "required" : "not-required",
    status: apiStatusToUi(o.status),
    delivery: delivery.text,
    deliveryClass: delivery.className,
    customerId: o.customerId,
  };
}

export type StatusTab = { id: string; label: string; count: string };

export function statusTabsFromCounts(c: ApiAdminOrderCounts): StatusTab[] {
  const fmt = (n: number) => n.toLocaleString("en-IN");
  return [
    { id: "all", label: "All Orders", count: fmt(c.all) },
    { id: "placed", label: "Placed", count: fmt(c.placed) },
    { id: "confirmed", label: "Confirmed", count: fmt(c.confirmed) },
    { id: "preparing", label: "Preparing", count: fmt(c.preparing) },
    { id: "ready", label: "Ready", count: fmt(c.ready) },
    { id: "out-for-delivery", label: "Out for Delivery", count: fmt(c.outForDelivery) },
    { id: "delivered", label: "Delivered", count: fmt(c.delivered) },
    { id: "cancelled", label: "Cancelled", count: fmt(c.cancelled) },
    { id: "rejected", label: "Rejected", count: fmt(c.rejected) },
  ];
}