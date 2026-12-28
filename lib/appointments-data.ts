export type AppointmentFilterStatus =
  | "pending"
  | "confirmed"
  | "checked-in"
  | "in-progress"
  | "completed"
  | "cancelled"
  | "no-show";

export type AppointmentRecord = {
  id: string;
  bookedOn: string;
  patientName: string;
  patientInitials: string;
  patientAvatarClass: string;
  patientPhone: string;
  doctorName: string;
  doctorInitials: string;
  specialty: string;
  doctorSlug?: string;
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
  showReschedule?: boolean;
  showNoShow?: boolean;
};

export const appointments: AppointmentRecord[] = [
  {
    id: "APT-10284",
    bookedOn: "Booked 27 Dec 2026",
    patientName: "Kavya Menon",
    patientInitials: "KM",
    patientAvatarClass: "bg-primary-tint text-primary",
    patientPhone: "+91 98470 11234",
    doctorName: "Dr. Anjali Menon",
    doctorInitials: "AM",
    specialty: "General Physician",
    doctorSlug: "anjali-menon",
    appointmentDate: "28 Dec 2026",
    appointmentTime: "11:00 AM",
    consultType: "Video",
    fee: "₹500",
    paymentLabel: "Paid",
    paymentClass: "bg-success-container text-on-success-container",
    statusLabel: "In Progress",
    statusClass: "bg-primary-tint text-primary",
    filterStatus: "in-progress",
    cancelable: true,
  },
  {
    id: "APT-10285",
    bookedOn: "Booked 26 Dec 2026",
    patientName: "Rohan Deshmukh",
    patientInitials: "RD",
    patientAvatarClass: "bg-accent-tint text-secondary",
    patientPhone: "+91 99012 34510",
    doctorName: "Dr. Vikram Nair",
    doctorInitials: "VN",
    specialty: "Cardiology",
    appointmentDate: "28 Dec 2026",
    appointmentTime: "11:30 AM",
    consultType: "In-Clinic",
    fee: "₹800",
    paymentLabel: "Paid",
    paymentClass: "bg-success-container text-on-success-container",
    statusLabel: "Checked In",
    statusClass: "bg-confirmed-container text-on-confirmed-container",
    filterStatus: "checked-in",
    cancelable: true,
    showReschedule: true,
  },
  {
    id: "APT-10286",
    bookedOn: "Booked 27 Dec 2026",
    patientName: "Neha Kulkarni",
    patientInitials: "NK",
    patientAvatarClass: "bg-primary-tint text-primary",
    patientPhone: "+91 98409 88712",
    doctorName: "Dr. Priya Sharma",
    doctorInitials: "PS",
    specialty: "Dermatology",
    appointmentDate: "28 Dec 2026",
    appointmentTime: "12:15 PM",
    consultType: "Video",
    fee: "₹600",
    paymentLabel: "Paid",
    paymentClass: "bg-success-container text-on-success-container",
    statusLabel: "Confirmed",
    statusClass: "bg-info-container text-on-info-container",
    filterStatus: "confirmed",
    cancelable: true,
    showReschedule: true,
    showNoShow: true,
  },
  {
    id: "APT-10289",
    bookedOn: "Booked 28 Dec 2026",
    patientName: "Faisal Ahmed",
    patientInitials: "FA",
    patientAvatarClass: "bg-warning-container text-on-warning-container",
    patientPhone: "+91 97455 20194",
    doctorName: "Dr. Rajesh Iyer",
    doctorInitials: "RI",
    specialty: "Pediatrics",
    appointmentDate: "29 Dec 2026",
    appointmentTime: "10:00 AM",
    consultType: "In-Clinic",
    fee: "₹450",
    paymentLabel: "Pending",
    paymentClass: "bg-warning-container text-on-warning-container",
    statusLabel: "Pending",
    statusClass: "bg-warning-container text-on-warning-container",
    filterStatus: "pending",
    cancelable: true,
    showReschedule: true,
  },
  {
    id: "APT-10278",
    bookedOn: "Booked 25 Dec 2026",
    patientName: "Suresh Krishnan",
    patientInitials: "SK",
    patientAvatarClass: "bg-success-container text-on-success-container",
    patientPhone: "+91 98473 66210",
    doctorName: "Dr. Anjali Menon",
    doctorInitials: "AM",
    specialty: "General Physician",
    doctorSlug: "anjali-menon",
    appointmentDate: "28 Dec 2026",
    appointmentTime: "09:30 AM",
    consultType: "Video",
    fee: "₹500",
    paymentLabel: "Paid",
    paymentClass: "bg-success-container text-on-success-container",
    statusLabel: "Completed",
    statusClass: "bg-success-container text-on-success-container",
    filterStatus: "completed",
  },
  {
    id: "APT-10271",
    bookedOn: "Booked 24 Dec 2026",
    patientName: "Divya Venkatesh",
    patientInitials: "DV",
    patientAvatarClass: "bg-danger-container text-on-danger-container",
    patientPhone: "+91 96118 45022",
    doctorName: "Dr. Vikram Nair",
    doctorInitials: "VN",
    specialty: "Cardiology",
    appointmentDate: "28 Dec 2026",
    appointmentTime: "09:00 AM",
    consultType: "In-Clinic",
    fee: "₹800",
    paymentLabel: "Refunded",
    paymentClass: "bg-surface-muted text-text-muted",
    statusLabel: "Cancelled",
    statusClass: "bg-danger-container text-on-danger-container",
    filterStatus: "cancelled",
  },
  {
    id: "APT-10265",
    bookedOn: "Booked 23 Dec 2026",
    patientName: "Aravind Kumar",
    patientInitials: "AK",
    patientAvatarClass: "bg-surface-muted text-text-muted",
    patientPhone: "+91 98410 73290",
    doctorName: "Dr. Priya Sharma",
    doctorInitials: "PS",
    specialty: "Dermatology",
    appointmentDate: "27 Dec 2026",
    appointmentTime: "05:00 PM",
    consultType: "In-Clinic",
    fee: "₹600",
    paymentLabel: "Paid",
    paymentClass: "bg-success-container text-on-success-container",
    statusLabel: "No Show",
    statusClass: "bg-surface-muted text-text-muted",
    filterStatus: "no-show",
    showReschedule: true,
  },
  {
    id: "APT-10259",
    bookedOn: "Booked 22 Dec 2026",
    patientName: "Meenakshi Pillai",
    patientInitials: "MP",
    patientAvatarClass: "bg-primary-tint text-primary",
    patientPhone: "+91 94472 90811",
    doctorName: "Dr. Rajesh Iyer",
    doctorInitials: "RI",
    specialty: "Pediatrics",
    appointmentDate: "27 Dec 2026",
    appointmentTime: "11:00 AM",
    consultType: "Video",
    fee: "₹450",
    paymentLabel: "Paid",
    paymentClass: "bg-success-container text-on-success-container",
    statusLabel: "Completed",
    statusClass: "bg-success-container text-on-success-container",
    filterStatus: "completed",
  },
];

export const appointmentStatusTabs = [
  { id: "all", label: "All Appointments", count: "1,248" },
  {
    id: "pending",
    label: "Pending",
    count: "86",
    badgeInactive: "bg-warning-container text-on-warning-container",
  },
  {
    id: "confirmed",
    label: "Confirmed",
    count: "124",
    badgeInactive: "bg-info-container text-on-info-container",
  },
  {
    id: "checked-in",
    label: "Checked In",
    count: "34",
    badgeInactive: "bg-confirmed-container text-on-confirmed-container",
  },
  {
    id: "in-progress",
    label: "In Progress",
    count: "18",
    badgeInactive: "bg-primary-tint text-primary",
  },
  {
    id: "completed",
    label: "Completed",
    count: "942",
    badgeInactive: "bg-success-container text-on-success-container",
  },
  {
    id: "cancelled",
    label: "Cancelled",
    count: "96",
    badgeInactive: "bg-danger-container text-on-danger-container",
  },
  {
    id: "no-show",
    label: "No Show",
    count: "24",
    badgeInactive: "bg-surface-muted text-text-muted",
  },
] as const;

export const todayScheduleItems = [
  {
    time: "11:00 AM",
    timeClass: "text-primary",
    dotClass: "bg-primary",
    title: "Kavya Menon · Dr. Anjali Menon",
    subtitle: "Video Consultation",
    status: "In Progress",
    statusClass: "bg-primary-tint text-primary",
  },
  {
    time: "11:30 AM",
    timeClass: "text-on-surface",
    dotClass: "bg-confirmed",
    title: "Rohan Deshmukh · Dr. Vikram Nair",
    subtitle: "In-Clinic Consultation",
    status: "Checked In",
    statusClass: "bg-confirmed-container text-on-confirmed-container",
  },
  {
    time: "12:15 PM",
    timeClass: "text-on-surface",
    dotClass: "bg-info",
    title: "Neha Kulkarni · Dr. Priya Sharma",
    subtitle: "Video Consultation",
    status: "Confirmed",
    statusClass: "bg-info-container text-on-info-container",
  },
];

export const appointmentAlerts = [
  {
    label: "Pending appointment confirmations",
    count: "14",
    rowClass: "bg-warning-container/40",
    dotClass: "bg-warning",
    badgeClass: "bg-warning-container text-on-warning-container",
  },
  {
    label: "Upcoming slots awaiting check-in",
    count: "7",
    rowClass: "bg-primary-tint/50",
    dotClass: "bg-primary",
    badgeClass: "bg-primary-tint text-primary",
  },
  {
    label: "Cancelled appointments for refund review",
    count: "5",
    rowClass: "bg-danger-container/40",
    dotClass: "bg-danger",
    badgeClass: "bg-danger-container text-on-danger-container",
  },
  {
    label: "No-show appointments today",
    count: "3",
    rowClass: "bg-surface-subtle",
    dotClass: "bg-outline-strong",
    badgeClass: "bg-surface-muted text-text-muted",
  },
];

export function appointmentIdToDetailSlug(id: string): string {
  return id.toLowerCase();
}