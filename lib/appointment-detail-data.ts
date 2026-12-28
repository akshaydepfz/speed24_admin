export type AppointmentDetail = {
  slug: string;
  id: string;
  bookedAt: string;
  statusLabel: string;
  statusClass: string;
  appointmentDate: string;
  appointmentTime: string;
  consultType: "Video" | "In-Clinic";
  paymentLabel: string;
  paymentClass: string;
  fee: string;
  doctorSlug: string;
};

export const apt10284: AppointmentDetail = {
  slug: "apt-10284",
  id: "APT-10284",
  bookedAt: "Booked 27 Dec 2026, 04:15 PM",
  statusLabel: "Confirmed",
  statusClass: "bg-info-container text-on-info-container",
  appointmentDate: "28 Dec 2026",
  appointmentTime: "11:00 AM",
  consultType: "Video",
  paymentLabel: "Paid",
  paymentClass: "bg-success-container text-on-success-container",
  fee: "₹500",
  doctorSlug: "anjali-menon",
};

const bySlug: Record<string, AppointmentDetail> = {
  [apt10284.slug]: apt10284,
};

export function getAppointmentDetail(slug: string): AppointmentDetail | undefined {
  return bySlug[slug.toLowerCase()];
}

export const appointmentDetailSlugs = Object.keys(bySlug);

export const appointmentProgressStages = [
  {
    label: "Pending",
    time: "27 Dec, 04:15 PM",
    state: "done" as const,
  },
  {
    label: "Confirmed",
    time: "27 Dec, 04:18 PM",
    state: "current" as const,
  },
  {
    label: "Checked In",
    time: "Awaiting",
    state: "upcoming" as const,
  },
  {
    label: "In Progress",
    time: "Scheduled 11:00 AM",
    state: "upcoming" as const,
  },
  {
    label: "Completed",
    time: "Pending",
    state: "upcoming" as const,
  },
];

export const patientMedicalDocs = [
  {
    name: "CBC_Blood_Report.pdf",
    type: "Lab Report",
    uploaded: "26 Dec 2026",
    icon: "lab" as const,
  },
  {
    name: "Prior_Rx_Summary.pdf",
    type: "Prescription",
    uploaded: "24 Dec 2026",
    icon: "rx" as const,
  },
  {
    name: "Chest_XRay_Note.jpg",
    type: "Medical Report",
    uploaded: "25 Dec 2026",
    icon: "image" as const,
  },
];

export const appointmentTimeline = [
  {
    dotClass: "bg-info",
    title: "Doctor confirmed appointment",
    meta: "27 Dec 2026, 04:18 PM · Dr. Anjali Menon",
  },
  {
    dotClass: "bg-success",
    title: "Payment completed (₹500 via UPI)",
    meta: "27 Dec 2026, 04:16 PM · Rahul Menon",
  },
  {
    dotClass: "bg-primary",
    title: "Appointment booked by customer",
    meta: "27 Dec 2026, 04:15 PM · Rahul Menon",
  },
];

export const internalNotesSeed = [
  {
    author: "Super Admin",
    time: "27 Dec, 04:22 PM",
    body: "Patient uploaded CBC report prior to consultation; verified attachment readability.",
  },
];