export type PartnerFilterStatus =
  | "approved"
  | "pending"
  | "rejected"
  | "draft"
  | "disabled";

export type DeliveryPartnerRow = {
  rowKey: string;
  id: string;
  name: string;
  initials: string;
  avatarClass: string;
  phone: string;
  email: string;
  city: string;
  state: string;
  vehicleType: string;
  vehiclePlate: string;
  registrationDate: string;
  verificationLabel: string;
  verificationClass: string;
  accountLabel: string;
  accountClass: string;
  onlineLabel: string;
  onlineClass: string;
  onlineDotClass: string;
  activeOrderId?: string;
  activeOrderRowKey?: string;
  completed: number;
  filterStatus: PartnerFilterStatus;
  pendingReview?: boolean;
  rejected?: boolean;
  accountDisabled?: boolean;
};