export type DoctorFilterStatus =
  | "approved"
  | "pending"
  | "rejected"
  | "draft"
  | "disabled";

export type DoctorRow = {
  rowKey: string;
  id: string;
  name: string;
  initials: string;
  avatarClass: string;
  specialty: string;
  regNumber: string;
  council: string;
  phone: string;
  email: string;
  city: string;
  state: string;
  fee: string;
  consultType: string;
  registrationLabel: string;
  registrationClass: string;
  accountLabel: string;
  accountClass: string;
  accountDotClass: string;
  filterStatus: DoctorFilterStatus;
  pendingReview?: boolean;
  accountDisabled?: boolean;
  rejected?: boolean;
};