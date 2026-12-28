import type {
  ApiAdminDoctorCounts,
  ApiAdminDoctorListItem,
} from "@/lib/api/admin-doctors";
import type { DoctorFilterStatus, DoctorRow } from "@/lib/doctors/types";

const AVATAR_CLASSES = [
  "bg-primary-tint text-primary",
  "bg-accent-tint text-secondary",
] as const;

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "DR";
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

function registrationStyle(status: string): { label: string; className: string } {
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

function accountStyle(status: string): {
  label: string;
  className: string;
  dot: string;
} {
  switch (status) {
    case "active":
      return {
        label: "Active",
        className: "text-success",
        dot: "bg-success",
      };
    case "disabled":
      return {
        label: "Disabled",
        className: "text-text-muted",
        dot: "bg-outline-strong",
      };
    default:
      return {
        label: "Pending",
        className: "text-warning",
        dot: "bg-warning",
      };
  }
}

function mapFilterStatus(
  registrationStatus: string,
  accountStatus: string,
): DoctorFilterStatus {
  if (accountStatus === "disabled") return "disabled";
  switch (registrationStatus) {
    case "approved":
      return "approved";
    case "rejected":
      return "rejected";
    case "submitted":
    case "pending_verification":
      return "pending";
    default:
      return "draft";
  }
}

function formatFee(inr: number): string {
  if (!inr || inr <= 0) return "—";
  return `₹${inr.toLocaleString("en-IN")}`;
}

export function presentDoctorRow(d: ApiAdminDoctorListItem): DoctorRow {
  const reg = registrationStyle(d.registrationStatus);
  const acct = accountStyle(d.accountStatus);
  const filterStatus = mapFilterStatus(d.registrationStatus, d.accountStatus);
  const name = d.fullName?.trim() || "Doctor";

  return {
    rowKey: d.id,
    id: d.displayId,
    name,
    initials: initials(name),
    avatarClass: avatarClass(d.id),
    specialty: dash(d.primarySpecialization),
    regNumber: dash(d.medicalRegistrationNumber),
    council: dash(d.registrationCouncil),
    phone: dash(d.phoneNumber),
    email: dash(d.professionalEmail),
    city: dash(d.city),
    state: dash(d.state),
    fee: formatFee(d.consultationFee),
    consultType: dash(d.consultationType),
    registrationLabel: reg.label,
    registrationClass: reg.className,
    accountLabel: acct.label,
    accountClass: acct.className,
    accountDotClass: acct.dot,
    filterStatus,
    pendingReview:
      d.registrationStatus === "submitted" ||
      d.registrationStatus === "pending_verification",
    accountDisabled: d.accountStatus === "disabled",
    rejected: d.registrationStatus === "rejected",
  };
}

export type DoctorStatusTab = {
  id: string;
  label: string;
  count: string;
  badgeInactive?: string;
  badgeActive?: string;
};

export function doctorStatusTabsFromCounts(c: ApiAdminDoctorCounts): DoctorStatusTab[] {
  const fmt = (n: number) => n.toLocaleString("en-IN");
  const pending = c.pendingVerification + c.submitted;
  return [
    {
      id: "all",
      label: "All Doctors",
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
    {
      id: "disabled",
      label: "Disabled",
      count: fmt(c.disabled),
      badgeInactive: "bg-surface-muted text-text-muted",
    },
  ];
}