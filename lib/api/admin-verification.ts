import "server-only";

import { adminApiGet } from "@/lib/api/admin-fetch";

export type ApiVerificationListItem = {
  entityType: string;
  entityId: string;
  displayId: string;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  city: string;
  state: string;
  licenseNo: string;
  registrationStatus: string;
  submittedAt?: string;
  documentCount: number;
  documentsUploaded: number;
};

export type ApiVerificationCounts = {
  all: number;
  pharmacy: number;
  doctor: number;
  deliveryPartner: number;
};

export type ApiVerificationQueueList = {
  applications: ApiVerificationListItem[];
  counts: ApiVerificationCounts;
  pagination: { page: number; limit: number; total: number };
};

export type ApiVerificationDocument = {
  id: string;
  name: string;
  uploaded: string;
  status: string;
  reason?: string;
  fileUrl?: string;
};

export type ApiVerificationDetail = ApiVerificationListItem & {
  address: string;
  extra: { label: string; value: string }[];
  documents: ApiVerificationDocument[];
};

export async function fetchAdminVerificationQueue(params: {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
}) {
  const category = params.category?.trim();
  return adminApiGet<ApiVerificationQueueList>(
    "/api/v1/admin/verification-queue",
    {
      page: params.page ?? 1,
      limit: params.limit ?? 50,
      search: params.search,
      category:
        !category || category === "All" ? undefined : mapCategoryParam(category),
    },
  );
}

export async function fetchAdminVerificationApplication(
  entityType: string,
  entityId: string,
) {
  const type = entityType.trim().toLowerCase();
  return adminApiGet<{ application: ApiVerificationDetail }>(
    `/api/v1/admin/verification-queue/${encodeURIComponent(type)}/${encodeURIComponent(entityId.trim())}`,
  );
}

function mapCategoryParam(tabId: string): string {
  switch (tabId) {
    case "Pharmacy":
      return "pharmacy";
    case "Doctor":
      return "doctor";
    case "Delivery Partner":
      return "delivery_partner";
    default:
      return tabId.toLowerCase();
  }
}