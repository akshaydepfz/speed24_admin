import type {
  ApiAdminDeliveryPartnerCounts,
  ApiAdminDeliveryPartnerListItem,
} from "@/lib/api/admin-delivery-partners";
import type {
  DeliveryPartnerRow,
  PartnerFilterStatus,
} from "@/lib/delivery-partners/types";

const dateFmt = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

const AVATAR_CLASSES = [
  "bg-primary-tint text-primary",
  "bg-accent-tint text-secondary",
] as const;

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "DP";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function avatarClass(id: string): string {
  let sum = 0;
  for (let i = 0; i < id.length; i++) sum += id.charCodeAt(i);
  return AVATAR_CLASSES[sum % AVATAR_CLASSES.length];
}

function dash(s: string | undefined): string {
  return s?.trim() || "—";
}

function formatDate(iso: string | undefined, fallback: string): string {
  if (!iso) return fallback;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return fallback;
  return dateFmt.format(d);
}

function vehicleLabel(v: string | undefined): string {
  switch (v?.trim()) {
    case "motorcycle":
      return "Two-Wheeler";
    case "electric":
      return "Electric Scooter";
    case "bicycle":
      return "Bicycle";
    default:
      return dash(v);
  }
}

function verificationStyle(status: string): { label: string; className: string } {
  switch (status) {
    case "approved":
      return {
        label: "Approved",
        className: "bg-success-container text-on-success-container",
      };
    case "rejected":
      return {
        label: "Rejected",
        className: "bg-danger-container text-on-danger-container",
      };
    case "pending_review":
      return {
        label: "Pending Review",
        className: "bg-warning-container text-on-warning-container",
      };
    default:
      return {
        label: "Draft",
        className: "bg-surface-muted text-text-muted",
      };
  }
}

function mapFilterStatus(
  registrationStatus: string,
  profileCompleted: boolean,
): PartnerFilterStatus {
  if (registrationStatus === "approved" && !profileCompleted) return "disabled";
  switch (registrationStatus) {
    case "approved":
      return "approved";
    case "rejected":
      return "rejected";
    case "pending_review":
      return "pending";
    default:
      return "draft";
  }
}

function accountStyle(
  registrationStatus: string,
  profileCompleted: boolean,
): { label: string; className: string } {
  if (registrationStatus === "approved" && profileCompleted) {
    return {
      label: "Active",
      className: "bg-primary-tint text-on-success-container",
    };
  }
  if (registrationStatus === "approved" && !profileCompleted) {
    return {
      label: "Disabled",
      className: "bg-surface-muted text-text-muted",
    };
  }
  return {
    label: "Inactive",
    className: "bg-surface-muted text-text-muted",
  };
}

function onlineStyle(
  isOnline: boolean,
  active: boolean,
): { label: string; className: string; dot: string } {
  if (!active) {
    return {
      label: "Offline",
      className: "text-text-muted",
      dot: "bg-outline-strong",
    };
  }
  if (isOnline) {
    return {
      label: "Online",
      className: "text-success",
      dot: "bg-success",
    };
  }
  return {
    label: "Offline",
    className: "text-text-muted",
    dot: "bg-outline-strong",
  };
}

export function presentDeliveryPartnerRow(
  p: ApiAdminDeliveryPartnerListItem,
): DeliveryPartnerRow {
  const verify = verificationStyle(p.registrationStatus);
  const activeAccount =
    p.registrationStatus === "approved" && p.profileCompleted;
  const acct = accountStyle(p.registrationStatus, p.profileCompleted);
  const online = onlineStyle(p.isOnline, activeAccount);
  const filterStatus = mapFilterStatus(p.registrationStatus, p.profileCompleted);
  const name = p.fullName?.trim() || "Partner";

  let activeOrderId: string | undefined;
  if (p.activeOrderNumber?.trim()) {
    const n = p.activeOrderNumber.trim();
    activeOrderId = n.startsWith("#") ? n : `#${n}`;
  }

  return {
    rowKey: p.id,
    id: p.displayId,
    name,
    initials: initials(name),
    avatarClass: avatarClass(p.id),
    phone: dash(p.phoneNumber),
    email: dash(p.email),
    city: dash(p.city),
    state: dash(p.state),
    vehicleType: vehicleLabel(p.vehicleType),
    vehiclePlate: dash(p.registrationNumber),
    registrationDate: formatDate(p.registrationSubmittedAt, "—"),
    verificationLabel: verify.label,
    verificationClass: verify.className,
    accountLabel: acct.label,
    accountClass: acct.className,
    onlineLabel: online.label,
    onlineClass: online.className,
    onlineDotClass: online.dot,
    activeOrderId,
    activeOrderRowKey: p.activeOrderId?.trim() || undefined,
    completed: p.completedDeliveries,
    filterStatus,
    pendingReview: p.registrationStatus === "pending_review",
    rejected: p.registrationStatus === "rejected",
    accountDisabled: filterStatus === "disabled",
  };
}

export type PartnerStatusTab = {
  id: string;
  label: string;
  count: string;
  badgeInactive?: string;
  badgeActive?: string;
};

export function partnerStatusTabsFromCounts(
  c: ApiAdminDeliveryPartnerCounts,
): PartnerStatusTab[] {
  const fmt = (n: number) => n.toLocaleString("en-IN");
  return [
    {
      id: "all",
      label: "All Partners",
      count: fmt(c.all),
      badgeActive: "bg-on-primary/20",
    },
    {
      id: "approved",
      label: "Approved",
      count: fmt(c.approved),
      badgeInactive: "bg-success-container text-on-success-container",
    },
    {
      id: "pending",
      label: "Pending Review",
      count: fmt(c.pendingReview),
      badgeInactive: "bg-warning-container text-on-warning-container",
    },
    {
      id: "rejected",
      label: "Rejected",
      count: fmt(c.rejected),
      badgeInactive: "bg-danger-container text-on-danger-container",
    },
    {
      id: "draft",
      label: "Draft",
      count: fmt(c.draft),
      badgeInactive: "bg-surface-muted text-text-muted",
    },
    {
      id: "disabled",
      label: "Disabled",
      count: fmt(c.disabled),
      badgeInactive: "bg-surface-muted text-text-muted",
    },
  ];
}