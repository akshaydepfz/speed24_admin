export type DoctorDetail = {
  slug: string;
  name: string;
  initials: string;
  publicId: string;
  regNumber: string;
  specialtyTitle: string;
  email: string;
  phone: string;
  experience: string;
  location: string;
  languages: string;
};

export const anjaliMenonDoctor: DoctorDetail = {
  slug: "anjali-menon",
  name: "Dr. Anjali Menon",
  initials: "AM",
  publicId: "DOC-00142",
  regNumber: "TCMC-48210",
  specialtyTitle: "General Physician",
  email: "anjali.menon@speed24.in",
  phone: "+91 98471 20411",
  experience: "11 Years Exp.",
  location: "Kochi, Kerala",
  languages: "English, Malayalam, Hindi",
};

const bySlug: Record<string, DoctorDetail> = {
  [anjaliMenonDoctor.slug]: anjaliMenonDoctor,
};

export function getDoctorDetail(slug: string): DoctorDetail | undefined {
  return bySlug[slug];
}

export function doctorIdToDetailSlug(id: string): string {
  if (id === "#DOC-3018") return anjaliMenonDoctor.slug;
  return id.replace(/^#/, "").toLowerCase();
}

export const doctorDetailSlugs = Object.keys(bySlug);

export const doctorInfoTabs = [
  "Overview",
  "Personal Information",
  "Medical Information",
  "Professional Details",
  "Practice & Clinic",
  "Documents",
  "Schedule",
  "Appointments",
] as const;

export const doctorDocuments = [
  {
    tag: "TCMC REG",
    tagClass: "bg-primary-tint text-primary",
    title: "Medical Registration Certificate",
    ref: "TCMC-48210",
    uploaded: "04 Nov 2026",
    status: "Verified",
    statusClass: "bg-success-container text-on-success-container",
    preview: "license" as const,
  },
  {
    tag: "DEGREE",
    tagClass: "bg-primary-tint text-primary",
    title: "Degree Certificate",
    ref: "MBBS, MD",
    uploaded: "04 Nov 2026",
    status: "Verified",
    statusClass: "bg-success-container text-on-success-container",
    preview: "degree" as const,
  },
  {
    tag: "GOVT ID",
    tagClass: "bg-primary-tint text-primary",
    title: "Identity Proof",
    ref: "XXXX-XXXX-9104",
    uploaded: "04 Nov 2026",
    status: "Verified",
    statusClass: "bg-success-container text-on-success-container",
    preview: "id" as const,
  },
  {
    tag: "FELLOWSHIP",
    tagClass: "bg-warning-container text-on-warning-container",
    title: "Additional Documents",
    ref: "Optional Credential",
    uploaded: "22 Dec 2026",
    status: "Pending Review",
    statusClass: "bg-warning-container text-on-warning-container",
    preview: "extra" as const,
  },
];

export const doctorSchedule = [
  {
    day: "Monday",
    hours: "09:00 AM – 01:00 PM · 04:00 PM – 07:30 PM",
    mode: "In-Clinic & Video",
    unavailable: false,
  },
  {
    day: "Tuesday",
    hours: "09:00 AM – 01:00 PM · 04:00 PM – 07:30 PM",
    mode: "In-Clinic & Video",
    unavailable: false,
  },
  {
    day: "Wednesday",
    hours: "09:00 AM – 01:00 PM",
    mode: "Video Only",
    unavailable: false,
  },
  {
    day: "Thursday",
    hours: "09:00 AM – 01:00 PM · 04:00 PM – 07:30 PM",
    mode: "In-Clinic & Video",
    unavailable: false,
  },
  {
    day: "Friday",
    hours: "09:00 AM – 01:00 PM · 04:00 PM – 07:30 PM",
    mode: "In-Clinic & Video",
    unavailable: false,
  },
  {
    day: "Saturday",
    hours: "10:00 AM – 02:00 PM",
    mode: "In-Clinic Only",
    unavailable: false,
  },
  { day: "Sunday", hours: "", mode: "", unavailable: true },
];

export const doctorRecentAppointments = [
  {
    id: "#APT-4812",
    patient: "Rahul Menon",
    date: "28 Dec, 11:30 AM",
    type: "Video",
    fee: "₹500",
    status: "Scheduled",
    statusClass: "bg-info-container text-on-info-container",
  },
  {
    id: "#APT-4809",
    patient: "Fathima Shirin",
    date: "28 Dec, 10:00 AM",
    type: "In-Clinic",
    fee: "₹500",
    status: "Completed",
    statusClass: "bg-success-container text-on-success-container",
  },
  {
    id: "#APT-4801",
    patient: "Sneha Thomas",
    date: "27 Dec, 06:15 PM",
    type: "Video",
    fee: "₹500",
    status: "Completed",
    statusClass: "bg-success-container text-on-success-container",
  },
  {
    id: "#APT-4794",
    patient: "Anjali Nair",
    date: "27 Dec, 04:30 PM",
    type: "In-Clinic",
    fee: "₹500",
    status: "Completed",
    statusClass: "bg-success-container text-on-success-container",
  },
  {
    id: "#APT-4788",
    patient: "Arjun Kumar",
    date: "27 Dec, 11:00 AM",
    type: "Video",
    fee: "₹500",
    status: "Cancelled",
    statusClass: "bg-danger-container text-on-danger-container",
  },
];

export const doctorActivity = [
  {
    icon: "completed" as const,
    title: "Latest appointment completed (#APT-4809)",
    time: "28 Dec 2026 · 10:25 AM",
    actor: "Actor: Dr. Anjali Menon",
  },
  {
    icon: "approved" as const,
    title: "Doctor approved",
    time: "06 Nov 2026 · 03:40 PM",
    actor: "Actor: Super Admin",
  },
  {
    icon: "verified" as const,
    title: "Medical credentials verified",
    time: "06 Nov 2026 · 03:15 PM",
    actor: "Actor: Compliance Team · TCMC-48210",
  },
  {
    icon: "submit" as const,
    title: "Application submitted",
    time: "04 Nov 2026 · 05:10 PM",
    actor: "Actor: Dr. Anjali Menon",
  },
  {
    icon: "upload" as const,
    title: "Medical documents uploaded",
    time: "04 Nov 2026 · 04:50 PM",
    actor: "Actor: Dr. Anjali Menon",
  },
  {
    icon: "profile" as const,
    title: "Personal information completed",
    time: "04 Nov 2026 · 04:20 PM",
    actor: "Actor: Dr. Anjali Menon",
  },
  {
    icon: "register" as const,
    title: "Doctor registered",
    time: "04 Nov 2026 · 04:05 PM",
    actor: "Actor: Dr. Anjali Menon",
  },
];