import "server-only";

import { adminApiGet } from "@/lib/api/admin-fetch";

export type ApiAdminOrderListItem = {
  id: string;
  orderNumber: string;
  status: string;
  customerId: string;
  customerName: string;
  customerPhone?: string;
  pharmacyId: string;
  pharmacyName: string;
  pharmacyCity?: string;
  paymentMethod: string;
  paymentStatus: string;
  total: number;
  itemCount: number;
  placedAt: string;
  deliveryBoyId?: string;
  deliveryPartnerName?: string;
  prescriptionRequired: boolean;
};

export type ApiAdminOrderCounts = {
  all: number;
  placed: number;
  confirmed: number;
  preparing: number;
  ready: number;
  outForDelivery: number;
  delivered: number;
  cancelled: number;
  rejected: number;
};

export type ApiAdminOrdersList = {
  orders: ApiAdminOrderListItem[];
  counts: ApiAdminOrderCounts;
  pagination: { page: number; limit: number; total: number };
};

export type ApiAdminOrderDetail = {
  id: string;
  orderNumber: string;
  pharmacyId: string;
  pharmacyName: string;
  status: string;
  deliveryBoyId?: string;
  deliverySpeed: string;
  paymentMethod: string;
  paymentStatus: string;
  deliveryInstructions?: string;
  prescriptionUrls?: string[];
  subtotal: number;
  deliveryFee: number;
  handlingFee: number;
  total: number;
  itemCount: number;
  placedAt: string;
  createdAt: string;
  updatedAt: string;
  deliveryAddress: {
    house?: string;
    street?: string;
    city?: string;
    state?: string;
    pinCode?: string;
    recipientName?: string;
    mobile?: string;
  };
  items: {
    id: string;
    productName: string;
    brandName: string;
    quantity: number;
    unitPrice: number;
    lineSubtotal: number;
    prescriptionRequired: boolean;
  }[];
  customerId: string;
  customerName: string;
  customerPhone?: string;
  customerEmail?: string;
  pharmacyCity?: string;
  deliveryPartnerName?: string;
};

export async function fetchAdminMedicineOrders(params: {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
}) {
  return adminApiGet<ApiAdminOrdersList>("/api/v1/admin/medicine-orders", {
    page: params.page ?? 1,
    limit: params.limit ?? 20,
    search: params.search,
    status: params.status === "all" ? undefined : params.status,
  });
}

export async function fetchAdminMedicineOrder(orderId: string) {
  return adminApiGet<{ order: ApiAdminOrderDetail }>(
    `/api/v1/admin/medicine-orders/${encodeURIComponent(orderId.trim())}`,
  );
}