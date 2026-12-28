import "server-only";

import { adminApiGet } from "@/lib/api/admin-fetch";
import type { ApiAdminOrderListItem } from "@/lib/api/admin-medicine-orders";

export type ApiAdminPharmacyListItem = {
  id: string;
  displayId: string;
  pharmacyName: string;
  ownerFullName: string;
  ownerPhone?: string;
  city?: string;
  state?: string;
  drugLicenseNumber?: string;
  registrationStatus: string;
  storeOpen: boolean;
  submittedAt?: string;
  createdAt: string;
  orderCount: number;
};

export type ApiAdminPharmacyCounts = {
  all: number;
  approved: number;
  pendingVerification: number;
  submitted: number;
  rejected: number;
  draft: number;
};

export type ApiAdminPharmaciesList = {
  pharmacies: ApiAdminPharmacyListItem[];
  counts: ApiAdminPharmacyCounts;
  pagination: { page: number; limit: number; total: number };
};

export type ApiAdminPharmacyDetail = ApiAdminPharmacyListItem & {
  firebaseUid: string;
  ownerEmail?: string;
  ownerRole?: string;
  businessType?: string;
  pharmacyContactNumber?: string;
  businessEmail?: string;
  addressLine1?: string;
  addressLine2?: string;
  pincode?: string;
  landmark?: string;
  storeContactPerson?: string;
  storeContactNumber?: string;
  deliveryAvailability?: string;
  drugLicenseNumber?: string;
  licenseType?: string;
  licenseValidUntil?: string;
  pharmacistFullName?: string;
  pharmacistRegistrationNumber?: string;
  pharmacyLicenseDocumentUrl?: string;
  pharmacistRegistrationDocumentUrl?: string;
  registrationProgress?: {
    ownerCompleted: boolean;
    pharmacyCompleted: boolean;
    licenseCompleted: boolean;
    readyToSubmit: boolean;
    submitted: boolean;
  };
  recentOrders?: ApiAdminOrderListItem[];
  products?: ApiAdminPharmacyProduct[];
};

export type ApiAdminPharmacyProduct = {
  id: string;
  pharmacyId: string;
  name: string;
  brandName: string;
  genericName?: string;
  sku?: string;
  category: string;
  sellingPrice: number;
  mrp: number;
  availableQuantity: number;
  prescriptionRequired: boolean;
  onlineOrdersAvailable: boolean;
  primaryImageUrl?: string;
  expiryDate?: string;
};

export async function fetchAdminPharmacies(params: {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
}) {
  return adminApiGet<ApiAdminPharmaciesList>("/api/v1/admin/pharmacies", {
    page: params.page ?? 1,
    limit: params.limit ?? 20,
    search: params.search,
    status: params.status === "all" ? undefined : params.status,
  });
}

export async function fetchAdminPharmacy(pharmacyId: string) {
  return adminApiGet<{ pharmacy: ApiAdminPharmacyDetail }>(
    `/api/v1/admin/pharmacies/${encodeURIComponent(pharmacyId.trim())}`,
  );
}