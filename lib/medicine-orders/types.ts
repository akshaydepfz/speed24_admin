export type OrderStatus =
  | "placed"
  | "confirmed"
  | "preparing"
  | "ready"
  | "out-for-delivery"
  | "delivered"
  | "cancelled"
  | "rejected";

export type MedicineOrder = {
  /** UUID for links */
  rowKey: string;
  id: string;
  placedAt: string;
  customerName: string;
  customerInitials: string;
  avatarClass: string;
  phone: string;
  pharmacy: string;
  pharmacyLocation: string;
  items: string;
  amount: string;
  paymentMethod: string;
  paymentStatus: string;
  paymentStatusClass: string;
  prescription: "required" | "not-required";
  status: OrderStatus;
  delivery: string;
  deliveryClass?: string;
  customerId: string;
};