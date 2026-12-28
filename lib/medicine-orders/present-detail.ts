import type { ApiAdminOrderDetail } from "@/lib/api/admin-medicine-orders";
import { apiStatusToUi } from "@/lib/medicine-orders/present";
import type { OrderStatus } from "@/lib/medicine-orders/types";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
});

const dateTimeFmt = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

function formatMoney(n: number) {
  return inr.format(n ?? 0);
}

function formatDateTime(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return dateTimeFmt.format(d);
}

function statusLabel(status: OrderStatus): string {
  const labels: Record<OrderStatus, string> = {
    placed: "Placed",
    confirmed: "Confirmed",
    preparing: "Preparing",
    ready: "Ready",
    "out-for-delivery": "Out for Delivery",
    delivered: "Delivered",
    cancelled: "Cancelled",
    rejected: "Rejected",
  };
  return labels[status];
}

function deliveryType(speed: string): string {
  return speed === "express" ? "Express Delivery" : "Standard Delivery";
}

function formatAddress(addr: ApiAdminOrderDetail["deliveryAddress"]): string {
  const parts = [
    [addr.house, addr.street].filter(Boolean).join(", "),
    addr.city,
    addr.state,
    addr.pinCode,
  ].filter((p) => p && String(p).trim());
  return parts.length ? parts.join(", ") : "—";
}

const progressLabels = [
  "Placed",
  "Confirmed",
  "Preparing",
  "Ready",
  "Out for Delivery",
  "Delivered",
] as const;

const statusToProgressIndex: Record<OrderStatus, number> = {
  placed: 0,
  confirmed: 1,
  preparing: 2,
  ready: 3,
  "out-for-delivery": 4,
  delivered: 5,
  cancelled: -1,
  rejected: -1,
};

export type OrderDetailView = {
  id: string;
  orderNumber: string;
  orderLabel: string;
  status: OrderStatus;
  statusLabel: string;
  placedAt: string;
  placedLabel: string;
  paymentStatus: string;
  paymentMethod: string;
  deliveryType: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  deliveryAddress: string;
  pharmacyId: string;
  pharmacyName: string;
  pharmacyCity: string;
  deliveryPartner: string;
  subtotal: string;
  deliveryFee: string;
  handlingFee: string;
  total: string;
  lineItems: {
    id: string;
    name: string;
    brand: string;
    qty: string;
    unit: string;
    total: string;
    rx: boolean;
  }[];
  progressSteps: { label: string; state: "done" | "current" | "pending" }[];
};

export function presentMedicineOrderDetail(
  o: ApiAdminOrderDetail,
): OrderDetailView {
  const status = apiStatusToUi(o.status);
  const progressIdx =
    status === "cancelled" || status === "rejected"
      ? -1
      : statusToProgressIndex[status];

  const progressSteps = progressLabels.map((label, i) => {
    if (progressIdx < 0) return { label, state: "pending" as const };
    if (i < progressIdx) return { label, state: "done" as const };
    if (i === progressIdx) return { label, state: "current" as const };
    return { label, state: "pending" as const };
  });

  return {
    id: o.id,
    orderNumber: o.orderNumber,
    orderLabel: o.orderNumber.startsWith("#")
      ? `Order ${o.orderNumber}`
      : `Order #${o.orderNumber}`,
    status,
    statusLabel: statusLabel(status),
    placedAt: o.placedAt,
    placedLabel: `Placed ${formatDateTime(o.placedAt)}`,
    paymentStatus:
      o.paymentStatus === "paid"
        ? "Paid"
        : o.paymentStatus === "failed"
          ? "Failed"
          : o.paymentStatus === "refunded"
            ? "Refunded"
            : "Pending",
    paymentMethod:
      o.paymentMethod === "upi"
        ? "UPI"
        : o.paymentMethod === "cod"
          ? "COD"
          : "Card",
    deliveryType: deliveryType(o.deliverySpeed),
    customerId: o.customerId,
    customerName: o.customerName,
    customerPhone: o.customerPhone?.trim() || "—",
    customerEmail: o.customerEmail?.trim() || "—",
    deliveryAddress: formatAddress(o.deliveryAddress),
    pharmacyId: o.pharmacyId,
    pharmacyName: o.pharmacyName,
    pharmacyCity: o.pharmacyCity?.trim() || "—",
    deliveryPartner: o.deliveryPartnerName?.trim() || "Not assigned",
    subtotal: formatMoney(o.subtotal),
    deliveryFee: formatMoney(o.deliveryFee),
    handlingFee: formatMoney(o.handlingFee),
    total: formatMoney(o.total),
    lineItems: (o.items ?? []).map((item) => ({
      id: item.id,
      name: item.productName,
      brand: item.brandName,
      qty: `${item.quantity}`,
      unit: formatMoney(item.unitPrice),
      total: formatMoney(item.lineSubtotal),
      rx: item.prescriptionRequired,
    })),
    progressSteps,
  };
}