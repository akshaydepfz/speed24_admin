import type {
  ApiAdminPharmacyCounts,
  ApiAdminPharmacyListItem,
} from "@/lib/api/admin-pharmacies";
import type { PharmacyFilterStatus, PharmacyRow } from "@/lib/pharmacies/types";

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
  if (parts.length === 0) return "PH";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function avatarClass(id: string): string {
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

function mapFilterStatus(status: string): PharmacyFilterStatus {
  switch (status) {
    case "approved":
      return "approved";
    case "rejected":
      return "rejected";
    case "draft":
      return "draft";
    case "submitted":
    case "pending_verification":
      return "pending";
    default:
      return "draft";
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
    case "pending_verification":
      return {
        label: "Pending Verification",
        className: "bg-warning-container text-on-warning-container",
      };
    case "submitted":
      return {
        label: "Submitted",
        className: "bg-info-container text-on-info-container",
      };
    default:
      return {
        label: "Draft",
        className: "bg-surface-muted text-text-muted",
      };
  }
}

function storeStyle(open: boolean, approved: boolean) {
  if (!approved) {
    return {
      label: "Closed",
      className: "text-text-muted",
      dot: "bg-outline-strong",
    };
  }
  if (open) {
    return {
      label: "Open Now",
      className: "text-success",
      dot: "bg-success",
    };
  }
  return {
    label: "Closed",
    className: "text-text-muted",
    dot: "bg-outline-strong",
  };
}

export function presentPharmacyRow(p: ApiAdminPharmacyListItem): PharmacyRow {
  const verify = verificationStyle(p.registrationStatus);
  const approved = p.registrationStatus === "approved";
  const store = storeStyle(p.storeOpen && approved, approved);
  const filterStatus = mapFilterStatus(p.registrationStatus);

  return {
    rowKey: p.id,
    id: p.displayId,
    name: p.pharmacyName,
    initials: initials(p.pharmacyName),
    avatarClass: avatarClass(p.id),
    owner: p.ownerFullName,
    phone: p.ownerPhone?.trim() || "—",
    city: p.city?.trim() || "—",
    state: p.state?.trim() || "—",
    license: p.drugLicenseNumber?.trim() || "—",
    registered: formatDate(p.submittedAt ?? p.createdAt),
    totalOrders: p.orderCount.toLocaleString("en-IN"),
    ordersMuted: p.orderCount === 0,
    storeLabel: store.label,
    storeClass: store.className,
    storeDotClass: store.dot,
    verificationLabel: verify.label,
    verificationClass: verify.className,
    filterStatus,
    pendingReview:
      p.registrationStatus === "submitted" ||
      p.registrationStatus === "pending_verification",
    disabledAccount: false,
  };
}

export type PharmacyStatusTab = {
  id: string;
  label: string;
  count: string;
  badgeInactive?: string;
  badgeActive?: string;
};

export function pharmacyStatusTabsFromCounts(
  c: ApiAdminPharmacyCounts,
): PharmacyStatusTab[] {
  const fmt = (n: number) => n.toLocaleString("en-IN");
  const pending = c.pendingVerification + c.submitted;
  return [
    { id: "all", label: "All Pharmacies", count: fmt(c.all), badgeActive: "bg-on-primary/20" },
    {
      id: "approved",
      label: "Approved",
      count: fmt(c.approved),
      badgeInactive: "bg-success-container text-on-success-container",
    },
    {
      id: "pending",
      label: "Pending Verification",
      count: fmt(pending),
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
  ];
}