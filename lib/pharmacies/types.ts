export type PharmacyFilterStatus =
  | "approved"
  | "pending"
  | "rejected"
  | "draft"
  | "disabled";

export type PharmacyRow = {
  rowKey: string;
  id: string;
  name: string;
  initials: string;
  avatarClass: string;
  owner: string;
  phone: string;
  city: string;
  state: string;
  license: string;
  registered: string;
  totalOrders: string;
  ordersMuted: boolean;
  storeLabel: string;
  storeClass: string;
  storeDotClass: string;
  verificationLabel: string;
  verificationClass: string;
  filterStatus: PharmacyFilterStatus;
  pendingReview: boolean;
  disabledAccount: boolean;
};