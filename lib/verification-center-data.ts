export type ApplicantType = "Pharmacy" | "Doctor" | "Delivery Partner";

export type ApplicationStatus =
  | "Draft"
  | "Pending Verification"
  | "Pending Review"
  | "Approved"
  | "Rejected";

export type ReviewPriority = "Normal" | "High" | "Urgent";

export type DocCompleteness = "Complete" | "Incomplete";

export type DocumentStatus =
  | "Verified"
  | "Pending"
  | "Needs Resubmission"
  | "Rejected";

export type VerificationDocument = {
  id: string;
  name: string;
  uploaded: string;
  status: DocumentStatus;
  reason: string;
  fileUrl?: string;
};

export type VerificationApplication = {
  rowKey: string;
  entityType: string;
  entityId: string;
  detailLoaded?: boolean;
  id: string;
  name: string;
  initials: string;
  type: ApplicantType;
  contactPerson: string;
  phone: string;
  email: string;
  city: string;
  state: string;
  address: string;
  submitted: string;
  dateBucket: "24h" | "3d" | "7d";
  licenseNo: string;
  docSummary: string;
  docComplete: DocCompleteness;
  status: ApplicationStatus;
  priority: ReviewPriority;
  quickTag: "waiting" | "rereview" | "resubmitted" | "incomplete" | "";
  extra: { label: string; value: string }[];
  docs: VerificationDocument[];
};

export const verificationCategoryTabs = [
  { id: "All", label: "All Applications", count: "32" },
  { id: "Pharmacy", label: "Pharmacies", count: "12" },
  { id: "Doctor", label: "Doctors", count: "08" },
  { id: "Delivery Partner", label: "Delivery Partners", count: "12" },
] as const;

export type CategoryTabId = (typeof verificationCategoryTabs)[number]["id"];

export const verificationApplicationsSeed: VerificationApplication[] = [
  {
    rowKey: "pharmacy:seed-1",
    entityType: "pharmacy",
    entityId: "seed-1",
    id: "APP-PHY-1042",
    name: "MedPlus Care Pharmacy",
    initials: "MC",
    type: "Pharmacy",
    contactPerson: "Mohammed Shafi",
    phone: "+91 98470 22190",
    email: "ops@medpluscare.in",
    city: "Kochi",
    state: "Kerala",
    address: "MG Road, Ernakulam, Kochi, Kerala",
    submitted: "24 Dec 2026",
    dateBucket: "7d",
    licenseNo: "KL-EKM-2026-4418",
    docSummary: "4 / 4 Docs",
    docComplete: "Complete",
    status: "Pending Verification",
    priority: "Urgent",
    quickTag: "waiting",
    extra: [
      { label: "GSTIN", value: "32AABCM4412K1Z5" },
      { label: "Store Hours", value: "24x7 Open" },
      { label: "Cold Storage", value: "Available" },
      { label: "Pharmacist", value: "R. Rajeshwari" },
    ],
    docs: [
      {
        id: "d1",
        name: "Pharmacy License (Form 20/21)",
        uploaded: "24 Dec 2026",
        status: "Verified",
        reason: "",
      },
      {
        id: "d2",
        name: "Owner Identity Proof (Aadhaar)",
        uploaded: "24 Dec 2026",
        status: "Pending",
        reason: "",
      },
      {
        id: "d3",
        name: "GST Registration Certificate",
        uploaded: "24 Dec 2026",
        status: "Pending",
        reason: "",
      },
      {
        id: "d4",
        name: "Store Front & Cold Storage Photo",
        uploaded: "24 Dec 2026",
        status: "Needs Resubmission",
        reason: "Store signboard not clearly visible",
      },
    ],
  },
  {
    rowKey: "doctor:seed-2",
    entityType: "doctor",
    entityId: "seed-2",
    id: "APP-DOC-2089",
    name: "Dr. Kavitha Nair",
    initials: "KN",
    type: "Doctor",
    contactPerson: "Dr. Kavitha Nair",
    phone: "+91 98951 77412",
    email: "dr.kavitha@keralacare.in",
    city: "Kozhikode",
    state: "Kerala",
    address: "Mavoor Road, Kozhikode, Kerala",
    submitted: "25 Dec 2026",
    dateBucket: "3d",
    licenseNo: "TCMC-48219",
    docSummary: "4 / 4 Docs",
    docComplete: "Complete",
    status: "Pending Review",
    priority: "High",
    quickTag: "rereview",
    extra: [
      { label: "Specialty", value: "General Physician" },
      { label: "Experience", value: "11 Years" },
      { label: "Consultation Fee", value: "₹500" },
      { label: "Qualification", value: "MBBS, MD" },
    ],
    docs: [
      {
        id: "d1",
        name: "Medical Registration Certificate",
        uploaded: "25 Dec 2026",
        status: "Verified",
        reason: "",
      },
      {
        id: "d2",
        name: "MBBS / MD Degree Certificate",
        uploaded: "25 Dec 2026",
        status: "Verified",
        reason: "",
      },
      {
        id: "d3",
        name: "Identity Proof (PAN / Aadhaar)",
        uploaded: "25 Dec 2026",
        status: "Pending",
        reason: "",
      },
      {
        id: "d4",
        name: "Clinic Affiliation Letter",
        uploaded: "25 Dec 2026",
        status: "Pending",
        reason: "",
      },
    ],
  },
  {
    rowKey: "delivery_partner:seed-3",
    entityType: "delivery_partner",
    entityId: "seed-3",
    id: "APP-DLV-3115",
    name: "Suresh Babu",
    initials: "SB",
    type: "Delivery Partner",
    contactPerson: "Suresh Babu",
    phone: "+91 97401 55823",
    email: "suresh.babu@speed24partner.in",
    city: "Bengaluru",
    state: "Karnataka",
    address: "Indiranagar 100ft Rd, Bengaluru, Karnataka",
    submitted: "26 Dec 2026",
    dateBucket: "3d",
    licenseNo: "KA-03-20210094812",
    docSummary: "3 / 4 Docs",
    docComplete: "Incomplete",
    status: "Pending Verification",
    priority: "High",
    quickTag: "resubmitted",
    extra: [
      { label: "Vehicle Type", value: "Two-Wheeler (EV)" },
      { label: "Vehicle No.", value: "KA-03-EV-8841" },
      { label: "Zone Preference", value: "East Bengaluru" },
      { label: "Cold Box Kit", value: "Requested" },
    ],
    docs: [
      {
        id: "d1",
        name: "Identity Proof (Aadhaar)",
        uploaded: "26 Dec 2026",
        status: "Verified",
        reason: "",
      },
      {
        id: "d2",
        name: "Driving Licence",
        uploaded: "27 Dec 2026",
        status: "Pending",
        reason: "",
      },
      {
        id: "d3",
        name: "Vehicle RC",
        uploaded: "26 Dec 2026",
        status: "Pending",
        reason: "",
      },
      {
        id: "d4",
        name: "Police Clearance Certificate",
        uploaded: "Not Uploaded",
        status: "Needs Resubmission",
        reason: "Awaiting document upload",
      },
    ],
  },
  {
    rowKey: "pharmacy:seed-4",
    entityType: "pharmacy",
    entityId: "seed-4",
    id: "APP-PHY-1048",
    name: "Arogya Life Pharmacy",
    initials: "AL",
    type: "Pharmacy",
    contactPerson: "Prakash Kulkarni",
    phone: "+91 94480 61209",
    email: "contact@arogyalife.in",
    city: "Bengaluru",
    state: "Karnataka",
    address: "Jayanagar 4th Block, Bengaluru, Karnataka",
    submitted: "27 Dec 2026",
    dateBucket: "24h",
    licenseNo: "KA-BLR-2026-9920",
    docSummary: "4 / 4 Docs",
    docComplete: "Complete",
    status: "Approved",
    priority: "Normal",
    quickTag: "",
    extra: [
      { label: "GSTIN", value: "29AAACA8812F1Z9" },
      { label: "Store Hours", value: "07:00 - 23:00" },
      { label: "Cold Storage", value: "Available" },
      { label: "Pharmacist", value: "S. Deepika" },
    ],
    docs: [
      {
        id: "d1",
        name: "Pharmacy License (Form 20/21)",
        uploaded: "27 Dec 2026",
        status: "Verified",
        reason: "",
      },
      {
        id: "d2",
        name: "Owner Identity Proof (Aadhaar)",
        uploaded: "27 Dec 2026",
        status: "Verified",
        reason: "",
      },
      {
        id: "d3",
        name: "GST Registration Certificate",
        uploaded: "27 Dec 2026",
        status: "Verified",
        reason: "",
      },
      {
        id: "d4",
        name: "Store Front & Cold Storage Photo",
        uploaded: "27 Dec 2026",
        status: "Verified",
        reason: "",
      },
    ],
  },
  {
    rowKey: "doctor:seed-5",
    entityType: "doctor",
    entityId: "seed-5",
    id: "APP-DOC-2094",
    name: "Dr. Siddharth Menon",
    initials: "SM",
    type: "Doctor",
    contactPerson: "Dr. Siddharth Menon",
    phone: "+91 98402 19400",
    email: "siddharth.menon@medmail.in",
    city: "Chennai",
    state: "Tamil Nadu",
    address: "Adyar, Chennai, Tamil Nadu",
    submitted: "23 Dec 2026",
    dateBucket: "7d",
    licenseNo: "TNMC-91204",
    docSummary: "2 / 4 Docs",
    docComplete: "Incomplete",
    status: "Draft",
    priority: "Normal",
    quickTag: "incomplete",
    extra: [
      { label: "Specialty", value: "Pediatrician" },
      { label: "Experience", value: "8 Years" },
      { label: "Consultation Fee", value: "₹600" },
      { label: "Qualification", value: "MBBS, DCH" },
    ],
    docs: [
      {
        id: "d1",
        name: "Medical Registration Certificate",
        uploaded: "23 Dec 2026",
        status: "Pending",
        reason: "",
      },
      {
        id: "d2",
        name: "Degree Certificate",
        uploaded: "23 Dec 2026",
        status: "Pending",
        reason: "",
      },
      {
        id: "d3",
        name: "Identity Proof",
        uploaded: "Not Uploaded",
        status: "Needs Resubmission",
        reason: "Missing file",
      },
      {
        id: "d4",
        name: "Professional Documents",
        uploaded: "Not Uploaded",
        status: "Needs Resubmission",
        reason: "Missing file",
      },
    ],
  },
  {
    rowKey: "delivery_partner:seed-6",
    entityType: "delivery_partner",
    entityId: "seed-6",
    id: "APP-DLV-3119",
    name: "Rahul Verma",
    initials: "RV",
    type: "Delivery Partner",
    contactPerson: "Rahul Verma",
    phone: "+91 99472 30118",
    email: "rahul.verma@speed24partner.in",
    city: "Thiruvananthapuram",
    state: "Kerala",
    address: "Technopark Phase 1, Thiruvananthapuram, Kerala",
    submitted: "22 Dec 2026",
    dateBucket: "7d",
    licenseNo: "KL-01-20190041203",
    docSummary: "4 / 4 Docs",
    docComplete: "Complete",
    status: "Rejected",
    priority: "Urgent",
    quickTag: "waiting",
    extra: [
      { label: "Vehicle Type", value: "Two-Wheeler" },
      { label: "Vehicle No.", value: "KL-01-CB-4412" },
      { label: "Zone Preference", value: "Kazhakkoottam" },
      { label: "Cold Box Kit", value: "Standard" },
    ],
    docs: [
      {
        id: "d1",
        name: "Identity Proof (Aadhaar)",
        uploaded: "22 Dec 2026",
        status: "Verified",
        reason: "",
      },
      {
        id: "d2",
        name: "Driving Licence",
        uploaded: "22 Dec 2026",
        status: "Rejected",
        reason: "Licence expired on 12 Nov 2026",
      },
      {
        id: "d3",
        name: "Vehicle RC",
        uploaded: "22 Dec 2026",
        status: "Verified",
        reason: "",
      },
      {
        id: "d4",
        name: "Insurance Policy",
        uploaded: "22 Dec 2026",
        status: "Pending",
        reason: "",
      },
    ],
  },
];

export const verificationActivityLog = [
  {
    dotClass: "bg-info",
    title: "MedPlus Care Pharmacy",
    time: "18 mins ago",
    body: "Pharmacy application submitted for Kochi zone verification.",
    meta: "System Intake · Automated",
  },
  {
    dotClass: "bg-success",
    title: "Dr. Kavitha Nair",
    time: "1 hr ago",
    body: "Medical Registration Certificate verified against NMC registry.",
    meta: "Reviewer: Priya R.",
  },
  {
    dotClass: "bg-success",
    title: "Arjun Kumar",
    time: "3 hrs ago",
    body: "Delivery partner application approved and fleet ID activated.",
    meta: "Reviewer: Super Admin",
  },
  {
    dotClass: "bg-warning",
    title: "Suresh Babu",
    time: "Yesterday",
    body: "Driving Licence resubmitted with clearer front & back scan.",
    meta: "Applicant Upload",
  },
  {
    dotClass: "bg-danger",
    title: "HealthFirst Chemist",
    time: "26 Dec 2026",
    body: "Application rejected due to expired Form 21 drug license.",
    meta: "Reviewer: Anoop V.",
  },
];

export const applicationStatusBadge: Record<ApplicationStatus, string> = {
  Draft: "bg-surface-muted text-text-muted",
  "Pending Verification": "bg-warning-container text-on-warning-container",
  "Pending Review": "bg-info-container text-on-info-container",
  Approved: "bg-success-container text-on-success-container",
  Rejected: "bg-danger-container text-on-danger-container",
};

export const priorityBadge: Record<ReviewPriority, string> = {
  Normal: "bg-surface-muted text-text-muted",
  High: "bg-warning-container text-on-warning-container",
  Urgent: "bg-danger-container text-on-danger-container",
};

export const documentStatusBadge: Record<DocumentStatus, string> = {
  Verified: "bg-success-container text-on-success-container",
  Pending: "bg-warning-container text-on-warning-container",
  "Needs Resubmission": "bg-info-container text-on-info-container",
  Rejected: "bg-danger-container text-on-danger-container",
};

export function cloneVerificationApplications(): VerificationApplication[] {
  return structuredClone(verificationApplicationsSeed);
}