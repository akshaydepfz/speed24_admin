export const settingsNavSections = [
  { id: "sec-general", label: "General Settings" },
  { id: "sec-platform-fees", label: "Platform Fees" },
  { id: "sec-delivery", label: "Delivery Charges" },
  { id: "sec-pharmacy-comm", label: "Pharmacy Commission" },
  { id: "sec-doctor-comm", label: "Doctor Commission" },
  { id: "sec-taxes", label: "Taxes & GST" },
  { id: "sec-payments", label: "Payment Settings" },
  { id: "sec-cancellation", label: "Cancellation & Refunds" },
  { id: "sec-service-areas", label: "Service Areas" },
  { id: "sec-features", label: "Feature Controls" },
] as const;

export type PharmacyCommissionRow = {
  name: string;
  defaultRate: string;
  customRate: string | null;
  statusLabel: string;
  statusClass: string;
};

export const pharmacyCommissionRows: PharmacyCommissionRow[] = [
  {
    name: "CityCare Pharmacy",
    defaultRate: "5%",
    customRate: "4.5%",
    statusLabel: "Override Active",
    statusClass: "bg-success-container text-on-success-container",
  },
  {
    name: "Arogya Life Pharmacy",
    defaultRate: "5%",
    customRate: null,
    statusLabel: "Default",
    statusClass: "bg-surface-muted text-text-muted",
  },
  {
    name: "MedPlus Care Kochi",
    defaultRate: "5%",
    customRate: "6.0%",
    statusLabel: "Override Active",
    statusClass: "bg-success-container text-on-success-container",
  },
];

export const cancellationPolicyRows = [
  {
    stage: "Placed / Confirmed (≤ 5 mins)",
    initiatedBy: "Customer",
    fee: "₹0",
    refundLabel: "Instant Full Refund",
    refundClass: "bg-success-container text-on-success-container",
  },
  {
    stage: "Preparing / Packed",
    initiatedBy: "Pharmacy",
    fee: "₹0",
    refundLabel: "Auto Full Refund",
    refundClass: "bg-success-container text-on-success-container",
  },
  {
    stage: "Out for Delivery",
    initiatedBy: "Customer",
    fee: "₹30",
    refundLabel: "Partial Refund (Less Delivery)",
    refundClass: "bg-warning-container text-on-warning-container",
  },
];

export const serviceAreaRows = [
  {
    city: "Kochi",
    state: "Kerala",
    pincodes: "682001 – 682042 (42 pincodes)",
    radius: "10 KM",
  },
  {
    city: "Kozhikode",
    state: "Kerala",
    pincodes: "673001 – 673032 (28 pincodes)",
    radius: "10 KM",
  },
  {
    city: "Bengaluru",
    state: "Karnataka",
    pincodes: "560001 – 560102 (72 pincodes)",
    radius: "12 KM",
  },
];

export const platformFeatures = [
  {
    title: "Medicine Delivery",
    description: "Core pharmacy order checkout.",
  },
  {
    title: "Express Delivery",
    description: "Priority 30-min dispatch option.",
  },
  {
    title: "Doctor Appointments",
    description: "In-clinic slot booking & tokens.",
  },
  {
    title: "Video Consultations",
    description: "Encrypted tele-health calls.",
  },
  {
    title: "Cash on Delivery",
    description: "Pay cash at doorstep delivery.",
  },
  {
    title: "Prescription Upload",
    description: "Rx verification for Schedule H.",
  },
  {
    title: "New Customer Registration",
    description: "Allow new consumer sign-ups.",
  },
];

export const configurationHistory = [
  {
    title: "Updated Free Delivery Threshold to ₹499",
    meta: "Super Admin · 28 Dec 2026, 10:15 AM",
  },
  {
    title: "Set CityCare Pharmacy Override to 4.5%",
    meta: "Priya R. · 24 Dec 2026, 04:40 PM",
  },
];

export const inputClass =
  "setting-input px-3 py-2 rounded border border-outline bg-surface-subtle text-body-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary w-full";

export const selectClass =
  "setting-input px-3 py-2 rounded border border-outline bg-surface-subtle text-body-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary w-full";