import type { ApiAdminCustomerDetail } from "@/lib/api/admin-customers";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const dateFmt = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

const dateTimeFmt = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

function formatDate(iso: string | undefined): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return dateFmt.format(d);
}

function formatDateTime(iso: string | undefined): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return dateTimeFmt.format(d);
}

function initialsFromName(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "CU";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function formatGender(gender: string | undefined): string {
  const g = gender?.trim().toLowerCase();
  if (!g) return "—";
  if (g === "male") return "Male";
  if (g === "female") return "Female";
  if (g === "other") return "Other";
  return gender!;
}

function formatStatus(status: string): string {
  return status
    .split("_")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export type CustomerDetailView = {
  id: string;
  displayId: string;
  name: string;
  initials: string;
  phone: string;
  email: string;
  city: string;
  pincode: string;
  addressLine: string;
  fullAddress: string;
  dateOfBirth: string;
  gender: string;
  joined: string;
  lastActivity: string;
  orderCount: number;
  totalSpent: string;
  firebaseUidShort: string;
  recentOrders: {
    id: string;
    orderNumber: string;
    status: string;
    statusLabel: string;
    total: string;
    placedAt: string;
  }[];
};

export function presentCustomerDetail(
  c: ApiAdminCustomerDetail,
): CustomerDetailView {
  const name = c.fullName?.trim() || "Customer";
  const addressParts = [c.addressLine, c.city, c.pincode]
    .map((s) => s?.trim())
    .filter(Boolean);
  const uid = c.firebaseUid?.trim() || "";
  const uidShort =
    uid.length > 12 ? `${uid.slice(0, 8)}…${uid.slice(-4)}` : uid || "—";

  return {
    id: c.id,
    displayId: c.displayId,
    name,
    initials: initialsFromName(name),
    phone: c.phoneNumber?.trim() || "—",
    email: c.email?.trim() || "—",
    city: c.city?.trim() || "—",
    pincode: c.pincode?.trim() || "—",
    addressLine: c.addressLine?.trim() || "—",
    fullAddress: addressParts.length > 0 ? addressParts.join(", ") : "—",
    dateOfBirth: c.dateOfBirth ? formatDate(c.dateOfBirth) : "—",
    gender: formatGender(c.gender),
    joined: formatDate(c.createdAt),
    lastActivity: formatDateTime(c.lastActivityAt ?? c.updatedAt),
    orderCount: c.orderCount ?? 0,
    totalSpent: inr.format(c.totalSpent ?? 0),
    firebaseUidShort: uidShort,
    recentOrders: (c.recentOrders ?? []).map((o) => ({
      id: o.id,
      orderNumber: o.orderNumber,
      status: o.status,
      statusLabel: formatStatus(o.status),
      total: inr.format(o.total ?? 0),
      placedAt: formatDateTime(o.placedAt),
    })),
  };
}