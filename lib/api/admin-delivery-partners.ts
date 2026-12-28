import "server-only";

import { adminApiGet } from "@/lib/api/admin-fetch";
import type { ApiAdminOrderListItem } from "@/lib/api/admin-medicine-orders";

export type ApiAdminDeliveryPartnerListItem = {
  id: string;
  displayId: string;
  fullName: string;
  phoneNumber?: string;
  email?: string;
  city?: string;
  state?: string;
  vehicleType?: string;
  registrationNumber?: string;
  registrationStatus: string;
  profileCompleted: boolean;
  isOnline: boolean;
  registrationSubmittedAt?: string;
  createdAt: string;
  completedDeliveries: number;
  activeOrderId?: string;
  activeOrderNumber?: string;
};

export type ApiAdminDeliveryPartnerCounts = {
  all: number;
  approved: number;
  pendingReview: number;
  rejected: number;
  draft: number;
  disabled: number;
  online: number;
  currentlyDelivering: number;
};

export type ApiAdminDeliveryPartnersList = {
  partners: ApiAdminDeliveryPartnerListItem[];
  counts: ApiAdminDeliveryPartnerCounts;
  pagination: { page: number; limit: number; total: number };
};

export type ApiAdminDeliveryPartnerDetail = {
  id: string;
  displayId: string;
  firebaseUid: string;
  fullName?: string;
  phoneNumber?: string;
  email?: string;
  dateOfBirth?: string;
  gender?: string;
  houseBuilding?: string;
  streetArea?: string;
  city?: string;
  state?: string;
  pinCode?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  emergencyContactRelationship?: string;
  avatarUrl?: string;
  vehicleType?: string;
  registrationNumber?: string;
  vehicleBrand?: string;
  vehicleModel?: string;
  vehicleColour?: string;
  drivingLicenceNumber?: string;
  drivingLicenceExpiry?: string;
  dlFrontUrl?: string;
  dlBackUrl?: string;
  rcDocumentUrl?: string;
  accountHolderName?: string;
  accountNumber?: string;
  ifscCode?: string;
  bankName?: string;
  branchName?: string;
  upiId?: string;
  bankProofUrl?: string;
  registrationStatus: string;
  profileCompleted: boolean;
  isOnline: boolean;
  registrationSubmittedAt?: string;
  createdAt: string;
  updatedAt: string;
  completedDeliveries: number;
  recentDeliveries?: ApiAdminOrderListItem[];
};

export async function fetchAdminDeliveryPartners(params: {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
}) {
  return adminApiGet<ApiAdminDeliveryPartnersList>(
    "/api/v1/admin/delivery-partners",
    {
      page: params.page ?? 1,
      limit: params.limit ?? 20,
      search: params.search,
      status: params.status === "all" ? undefined : params.status,
    },
  );
}

export async function fetchAdminDeliveryPartner(partnerId: string) {
  return adminApiGet<{ partner: ApiAdminDeliveryPartnerDetail }>(
    `/api/v1/admin/delivery-partners/${encodeURIComponent(partnerId.trim())}`,
  );
}