import type {
  ApiVerificationDetail,
  ApiVerificationListItem,
  ApiVerificationCounts,
} from "@/lib/api/admin-verification";
import type {
  ApplicantType,
  ApplicationStatus,
  CategoryTabId,
  DocCompleteness,
  DocumentStatus,
  ReviewPriority,
  VerificationApplication,
  VerificationDocument,
} from "@/lib/verification-center-data";

const dateFmt = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

export function verificationRowKey(entityType: string, entityId: string) {
  return `${entityType}:${entityId}`;
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "AP";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function mapApplicantType(entityType: string): ApplicantType {
  switch (entityType) {
    case "pharmacy":
      return "Pharmacy";
    case "doctor":
      return "Doctor";
    case "delivery_partner":
      return "Delivery Partner";
    default:
      return "Doctor";
  }
}

function mapApplicationStatus(registrationStatus: string): ApplicationStatus {
  switch (registrationStatus) {
    case "draft":
      return "Draft";
    case "submitted":
      return "Pending Review";
    case "pending_verification":
      return "Pending Verification";
    case "pending_review":
      return "Pending Review";
    case "approved":
      return "Approved";
    case "rejected":
      return "Rejected";
    default:
      return "Pending Verification";
  }
}

function mapDocumentStatus(status: string): DocumentStatus {
  switch (status) {
    case "verified":
      return "Verified";
    case "rejected":
      return "Rejected";
    case "needs_resubmission":
      return "Needs Resubmission";
    default:
      return "Pending";
  }
}

function dateBucket(submittedAt?: string): VerificationApplication["dateBucket"] {
  if (!submittedAt) return "7d";
  const t = new Date(submittedAt);
  if (Number.isNaN(t.getTime())) return "7d";
  const hours = (Date.now() - t.getTime()) / (1000 * 60 * 60);
  if (hours <= 24) return "24h";
  if (hours <= 72) return "3d";
  return "7d";
}

function reviewPriority(submittedAt?: string): ReviewPriority {
  if (!submittedAt) return "Normal";
  const t = new Date(submittedAt);
  if (Number.isNaN(t.getTime())) return "Normal";
  const days = (Date.now() - t.getTime()) / (1000 * 60 * 60 * 24);
  if (days >= 7) return "Urgent";
  if (days >= 3) return "High";
  return "Normal";
}

function formatSubmitted(submittedAt?: string): string {
  if (!submittedAt) return "—";
  const t = new Date(submittedAt);
  return Number.isNaN(t.getTime()) ? "—" : dateFmt.format(t);
}

function docCompleteness(
  uploaded: number,
  total: number,
): DocCompleteness {
  if (total > 0 && uploaded >= total) return "Complete";
  return "Incomplete";
}

export function presentVerificationListItem(
  item: ApiVerificationListItem,
): VerificationApplication {
  const uploaded = item.documentsUploaded ?? 0;
  const total = item.documentCount ?? 0;
  return {
    rowKey: verificationRowKey(item.entityType, item.entityId),
    entityType: item.entityType,
    entityId: item.entityId,
    detailLoaded: false,
    id: item.displayId,
    name: item.name?.trim() || "—",
    initials: initials(item.name),
    type: mapApplicantType(item.entityType),
    contactPerson: item.contactPerson?.trim() || item.name?.trim() || "—",
    phone: item.phone?.trim() || "—",
    email: item.email?.trim() || "—",
    city: item.city?.trim() || "—",
    state: item.state?.trim() || "—",
    address: "",
    submitted: formatSubmitted(item.submittedAt),
    dateBucket: dateBucket(item.submittedAt),
    licenseNo: item.licenseNo?.trim() || "—",
    docSummary:
      total > 0 ? `${uploaded} / ${total} Docs` : "—",
    docComplete: docCompleteness(uploaded, total),
    status: mapApplicationStatus(item.registrationStatus),
    priority: reviewPriority(item.submittedAt),
    quickTag: "",
    extra: [],
    docs: [],
  };
}

export function mergeVerificationDetail(
  base: VerificationApplication,
  detail: ApiVerificationDetail,
): VerificationApplication {
  const uploaded = detail.documents?.length ?? 0;
  const total = Math.max(detail.documentCount, uploaded);
  const docs: VerificationDocument[] =
    detail.documents?.map((d) => ({
      id: d.id,
      name: d.name,
      uploaded: d.uploaded || "—",
      status: mapDocumentStatus(d.status),
      reason: d.reason?.trim() || "",
      fileUrl: d.fileUrl,
    })) ?? [];

  return {
    ...base,
    ...presentVerificationListItem(detail),
    address: detail.address?.trim() || base.address,
    extra: detail.extra?.filter((e) => e.value?.trim()) ?? [],
    docs,
    docSummary: total > 0 ? `${uploaded} / ${total} Docs` : base.docSummary,
    docComplete: docCompleteness(uploaded, total),
    detailLoaded: true,
  };
}

export type VerificationCategoryTab = {
  id: CategoryTabId;
  label: string;
  count: string;
};

export function verificationCategoryTabsFromCounts(
  c: ApiVerificationCounts,
): VerificationCategoryTab[] {
  const fmt = (n: number) => n.toLocaleString("en-IN");
  return [
    { id: "All", label: "All Applications", count: fmt(c.all) },
    { id: "Pharmacy", label: "Pharmacies", count: fmt(c.pharmacy) },
    { id: "Doctor", label: "Doctors", count: fmt(c.doctor) },
    {
      id: "Delivery Partner",
      label: "Delivery Partners",
      count: fmt(c.deliveryPartner),
    },
  ];
}

export type VerificationStats = {
  totalPending: number;
  pharmacy: number;
  doctor: number;
  deliveryPartner: number;
};

export function verificationStatsFromCounts(
  c: ApiVerificationCounts,
): VerificationStats {
  return {
    totalPending: c.all,
    pharmacy: c.pharmacy,
    doctor: c.doctor,
    deliveryPartner: c.deliveryPartner,
  };
}