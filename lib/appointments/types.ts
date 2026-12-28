export type AppointmentFilterStatus =
  | "pending"
  | "confirmed"
  | "checked-in"
  | "in-progress"
  | "completed"
  | "cancelled"
  | "no-show";

export type AppointmentRow = {
  rowKey: string;
  id: string;
  bookedOn: string;
  patientName: string;
  patientInitials: string;
  patientAvatarClass: string;
  patientPhone: string;
  doctorName: string;
  doctorInitials: string;
  specialty: string;
  doctorId: string;
  appointmentDate: string;
  appointmentTime: string;
  consultType: "Video" | "In-Clinic";
  fee: string;
  paymentLabel: string;
  paymentClass: string;
  statusLabel: string;
  statusClass: string;
  filterStatus: AppointmentFilterStatus;
  cancelable?: boolean;
  customerUserId: string;
};