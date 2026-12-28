import "server-only";

import { adminApiGet } from "@/lib/api/admin-fetch";

export type ApiAdminCustomer = {
  id: string;
  displayId: string;
  fullName: string;
  phoneNumber?: string;
  email?: string;
  city?: string;
  pincode?: string;
  avatarUrl?: string;
  createdAt: string;
  updatedAt: string;
  orderCount: number;
  totalSpent: number;
  lastActivityAt?: string;
};

export type ApiAdminCustomersStats = {
  totalRegistered: number;
  newThisMonth: number;
};

export type ApiAdminCustomersList = {
  customers: ApiAdminCustomer[];
  stats: ApiAdminCustomersStats;
  pagination: {
    page: number;
    limit: number;
    total: number;
  };
};

export async function fetchAdminCustomers(params: {
  page?: number;
  limit?: number;
  search?: string;
}) {
  return adminApiGet<ApiAdminCustomersList>("/api/v1/admin/customers", {
    page: params.page ?? 1,
    limit: params.limit ?? 10,
    search: params.search,
  });
}

export type ApiAdminCustomerDetail = ApiAdminCustomer & {
  firebaseUid: string;
  addressLine?: string;
  dateOfBirth?: string;
  gender?: string;
  profileCompleted: boolean;
  recentOrders: {
    id: string;
    orderNumber: string;
    status: string;
    total: number;
    placedAt: string;
  }[];
};

export async function fetchAdminCustomer(customerId: string) {
  const id = customerId.trim();
  return adminApiGet<{ customer: ApiAdminCustomerDetail }>(
    `/api/v1/admin/customers/${encodeURIComponent(id)}`,
  );
}