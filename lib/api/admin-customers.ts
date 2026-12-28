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