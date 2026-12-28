import type { ApiAdminCustomer } from "@/lib/api/admin-customers";

export type CustomerRow = {
  id: string;
  displayId: string;
  name: string;
  initials: string;
  avatarClass: string;
  phone: string;
  email: string;
  city: string;
  region: string;
  joined: string;
  orders: number;
  spent: string;
  lastActivity: string;
  status: "active";
};

const AVATAR_CLASSES = [
  "bg-primary-tint text-primary",
  "bg-accent-tint text-secondary",
] as const;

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

function initialsFromName(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "CU";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function avatarClassForId(id: string): string {
  let sum = 0;
  for (let i = 0; i < id.length; i++) sum += id.charCodeAt(i);
  return AVATAR_CLASSES[sum % AVATAR_CLASSES.length];
}

function formatDate(iso: string | undefined): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return dateFmt.format(d);
}

export function presentAdminCustomer(c: ApiAdminCustomer): CustomerRow {
  const name = c.fullName?.trim() || "Customer";
  return {
    id: c.id,
    displayId: c.displayId,
    name,
    initials: initialsFromName(name),
    avatarClass: avatarClassForId(c.id),
    phone: c.phoneNumber?.trim() || "—",
    email: c.email?.trim() || "—",
    city: c.city?.trim() || "—",
    region: c.pincode?.trim() || "—",
    joined: formatDate(c.createdAt),
    orders: c.orderCount ?? 0,
    spent: inr.format(c.totalSpent ?? 0),
    lastActivity: formatDate(c.lastActivityAt ?? c.updatedAt),
    status: "active",
  };
}