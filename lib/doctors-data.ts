export type DoctorFilterStatus =
  | "approved"
  | "pending"
  | "rejected"
  | "draft"
  | "disabled";

export type DoctorRecord = {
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

export const doctors: DoctorRecord[] = [
  {
    id: "#DOC-3018",
    name: "Dr. Anjali Menon",
    initials: "AM",
    avatarClass: "bg-primary-tint text-primary",
    specialty: "Cardiology",
    regNumber: "TCMC-48210",
    council: "Kerala Medical Council",
    phone: "+91 98471 20411",
    email: "anjali.menon@speed24.in",
    city: "Kochi",
    state: "Kerala",
    fee: "₹600",
    consultType: "Both",
    registrationLabel: "Approved",
    registrationClass: "bg-success-container text-on-success-container",
    accountLabel: "Active",
    accountClass: "text-success",
    accountDotClass: "bg-success",
    filterStatus: "approved",
  },
  {
    id: "#DOC-3017",
    name: "Dr. Rahul Nair",
    initials: "RN",
    avatarClass: "bg-accent-tint text-secondary",
    specialty: "General Medicine",
    regNumber: "KMC-91042",
    council: "Karnataka Medical Council",
    phone: "+91 99004 82310",
    email: "rahul.nair@speed24.in",
    city: "Bengaluru",
    state: "Karnataka",
    fee: "₹400",
    consultType: "Video",
    registrationLabel: "Approved",
    registrationClass: "bg-success-container text-on-success-container",
    accountLabel: "Active",
    accountClass: "text-success",
    accountDotClass: "bg-success",
    filterStatus: "approved",
  },
  {
    id: "#DOC-3016",
    name: "Dr. Mohammed Faisal",
    initials: "MF",
    avatarClass: "bg-warning-container text-warning",
    specialty: "Pediatrics",
    regNumber: "TCMC-55109",
    council: "Kerala Medical Council",
    phone: "+91 94473 61902",
    email: "faisal.md@gmail.com",
    city: "Kozhikode",
    state: "Kerala",
    fee: "₹450",
    consultType: "In-Clinic",
    registrationLabel: "Pending",
    registrationClass: "bg-warning-container text-on-warning-container",
    accountLabel: "Active",
    accountClass: "text-success",
    accountDotClass: "bg-success",
    filterStatus: "pending",
    pendingReview: true,
  },
  {
    id: "#DOC-3015",
    name: "Dr. Sneha Thomas",
    initials: "ST",
    avatarClass: "bg-primary-tint text-primary",
    specialty: "Dermatology",
    regNumber: "TNMC-33814",
    council: "Tamil Nadu Medical Council",
    phone: "+91 98409 44120",
    email: "sneha.thomas@speed24.in",
    city: "Chennai",
    state: "Tamil Nadu",
    fee: "₹550",
    consultType: "Both",
    registrationLabel: "Approved",
    registrationClass: "bg-success-container text-on-success-container",
    accountLabel: "Active",
    accountClass: "text-success",
    accountDotClass: "bg-success",
    filterStatus: "approved",
  },
  {
    id: "#DOC-3014",
    name: "Dr. Arjun Kumar",
    initials: "AK",
    avatarClass: "bg-warning-container text-warning",
    specialty: "Orthopedics",
    regNumber: "KMC-77412",
    council: "Karnataka Medical Council",
    phone: "+91 96118 33049",
    email: "dr.arjunkumar@gmail.com",
    city: "Bengaluru",
    state: "Karnataka",
    fee: "₹700",
    consultType: "In-Clinic",
    registrationLabel: "Pending",
    registrationClass: "bg-warning-container text-on-warning-container",
    accountLabel: "Active",
    accountClass: "text-success",
    accountDotClass: "bg-success",
    filterStatus: "pending",
    pendingReview: true,
  },
  {
    id: "#DOC-3013",
    name: "Dr. Vivek Sharma",
    initials: "VS",
    avatarClass: "bg-danger-container text-on-danger-container",
    specialty: "General Medicine",
    regNumber: "TSMC-20491",
    council: "Telangana Medical Council",
    phone: "+91 98491 77201",
    email: "vivek.sharma@gmail.com",
    city: "Hyderabad",
    state: "Telangana",
    fee: "₹500",
    consultType: "Video",
    registrationLabel: "Rejected",
    registrationClass: "bg-danger-container text-on-danger-container",
    accountLabel: "Disabled",
    accountClass: "text-text-muted",
    accountDotClass: "bg-outline-strong",
    filterStatus: "rejected",
    rejected: true,
    accountDisabled: true,
  },
  {
    id: "#DOC-3012",
    name: "Dr. Meera Subramanian",
    initials: "MS",
    avatarClass: "bg-surface-muted text-text-muted",
    specialty: "Dermatology",
    regNumber: "TNMC-41902",
    council: "Tamil Nadu Medical Council",
    phone: "+91 98412 90821",
    email: "meera.sub@speed24.in",
    city: "Chennai",
    state: "Tamil Nadu",
    fee: "₹450",
    consultType: "In-Clinic",
    registrationLabel: "Approved",
    registrationClass: "bg-success-container text-on-success-container",
    accountLabel: "Disabled",
    accountClass: "text-danger",
    accountDotClass: "bg-danger",
    filterStatus: "disabled",
    accountDisabled: true,
  },
  {
    id: "#DOC-3011",
    name: "Dr. Karthik Pillai",
    initials: "KP",
    avatarClass: "bg-surface-muted text-text-muted",
    specialty: "General Medicine",
    regNumber: "TCMC-88310",
    council: "Kerala Medical Council",
    phone: "+91 94958 21004",
    email: "karthik.pillai@gmail.com",
    city: "Kochi",
    state: "Kerala",
    fee: "₹500",
    consultType: "Video",
    registrationLabel: "Draft",
    registrationClass: "bg-surface-muted text-text-muted",
    accountLabel: "Disabled",
    accountClass: "text-text-muted",
    accountDotClass: "bg-outline-strong",
    filterStatus: "draft",
    accountDisabled: true,
  },
];

export const doctorStatusTabs = [
  { id: "all", label: "All Doctors", count: "186", badgeActive: "bg-on-primary/20" },
  {
    id: "approved",
    label: "Approved",
    count: "142",
    badgeInactive: "bg-success-container text-on-success-container",
  },
  {
    id: "pending",
    label: "Pending Verification",
    count: "24",
    badgeInactive: "bg-warning-container text-on-warning-container",
  },
  {
    id: "rejected",
    label: "Rejected",
    count: "8",
    badgeInactive: "bg-danger-container text-on-danger-container",
  },
  {
    id: "draft",
    label: "Draft",
    count: "7",
    badgeInactive: "bg-surface-muted text-text-muted",
  },
  {
    id: "disabled",
    label: "Disabled",
    count: "5",
    badgeInactive: "bg-surface-muted text-text-muted",
  },
] as const;