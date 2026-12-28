export type DeliveryPartnerDetail = {
  slug: string;
  name: string;
  initials: string;
  listId: string;
  publicId: string;
  phone: string;
  email: string;
  location: string;
  registeredDate: string;
};

export const arjunKumarPartner: DeliveryPartnerDetail = {
  slug: "arjun-kumar",
  name: "Arjun Kumar",
  initials: "AK",
  listId: "#DLP-4012",
  publicId: "DLV-00124",
  phone: "+91 98472 31044",
  email: "arjun.kumar@speed24.in",
  location: "Kozhikode, Kerala",
  registeredDate: "14 Aug 2026",
};

const bySlug: Record<string, DeliveryPartnerDetail> = {
  [arjunKumarPartner.slug]: arjunKumarPartner,
};

export function getDeliveryPartnerDetail(
  slug: string,
): DeliveryPartnerDetail | undefined {
  return bySlug[slug];
}

export const deliveryPartnerDetailSlugs = Object.keys(bySlug);

export const partnerInfoTabs = [
  "Overview",
  "Personal Information",
  "Vehicle Details",
  "Documents",
  "Bank & UPI",
  "Delivery History",
  "Earnings",
] as const;

export const partnerCurrentDelivery = {
  orderId: "#SPD-10284",
  customer: "Fathima Zahra",
  pharmacy: "CityCare Pharmacy",
  pickupStatus: "Picked Up",
  deliveryStatus: "Out for Delivery",
  assignedAt: "28 Dec 2026, 10:42 AM",
};

export const partnerDocuments = [
  {
    title: "Profile Photo",
    uploaded: "14 Aug 2026",
    verified: true,
    icon: "photo" as const,
    wide: false,
  },
  {
    title: "Identity Proof (Aadhaar)",
    uploaded: "14 Aug 2026",
    verified: true,
    icon: "id" as const,
    wide: false,
  },
  {
    title: "Driving Licence",
    uploaded: "14 Aug 2026",
    verified: true,
    icon: "licence" as const,
    wide: false,
  },
  {
    title: "Vehicle RC",
    uploaded: "14 Aug 2026",
    verified: true,
    icon: "rc" as const,
    wide: false,
  },
  {
    title: "Police Clearance Certificate (Annual Renewal)",
    uploaded: "26 Dec 2026",
    verified: false,
    icon: "police" as const,
    wide: true,
  },
];

export const partnerDeliveryHistory = [
  {
    orderId: "#SPD-10284",
    pharmacy: "CityCare Pharmacy",
    customer: "Fathima Zahra",
    assigned: "28 Dec, 10:42 AM",
    completed: "—",
    status: "Out for Delivery",
    statusClass: "bg-info-container text-on-info-container",
    amount: "₹1,140",
  },
  {
    orderId: "#SPD-10279",
    pharmacy: "MedPlus Kozhikode",
    customer: "Ramesh Krishnan",
    assigned: "28 Dec, 09:15 AM",
    completed: "28 Dec, 09:41 AM",
    status: "Delivered",
    statusClass: "bg-success-container text-on-success-container",
    amount: "₹680",
  },
  {
    orderId: "#SPD-10268",
    pharmacy: "Apollo Pharmacy",
    customer: "Meera Nair",
    assigned: "27 Dec, 06:20 PM",
    completed: "27 Dec, 06:48 PM",
    status: "Delivered",
    statusClass: "bg-success-container text-on-success-container",
    amount: "₹1,920",
  },
  {
    orderId: "#SPD-10254",
    pharmacy: "CityCare Pharmacy",
    customer: "Suresh Babu",
    assigned: "27 Dec, 04:05 PM",
    completed: "27 Dec, 04:33 PM",
    status: "Delivered",
    statusClass: "bg-success-container text-on-success-container",
    amount: "₹455",
  },
  {
    orderId: "#SPD-10241",
    pharmacy: "LifeLine Medicals",
    customer: "Anitha Thomas",
    assigned: "27 Dec, 01:10 PM",
    completed: "27 Dec, 01:39 PM",
    status: "Delivered",
    statusClass: "bg-success-container text-on-success-container",
    amount: "₹830",
  },
];

export const partnerActivity = [
  {
    dotClass: "bg-info",
    title: "Delivery assigned (#SPD-10284)",
    meta: "28 Dec 2026, 10:42 AM · Dispatch System",
  },
  {
    dotClass: "bg-success",
    title: "Order delivered (#SPD-10279)",
    meta: "28 Dec 2026, 09:41 AM · Arjun Kumar",
  },
  {
    dotClass: "bg-accent",
    title: "Partner went online",
    meta: "28 Dec 2026, 08:30 AM · Arjun Kumar",
  },
  {
    dotClass: "bg-primary",
    title: "Application approved",
    meta: "16 Aug 2026, 11:15 AM · Super Admin",
  },
  {
    dotClass: "bg-outline-strong",
    title: "Documents submitted",
    meta: "14 Aug 2026, 04:20 PM · Arjun Kumar",
  },
  {
    dotClass: "bg-outline-strong",
    title: "Partner registered",
    meta: "14 Aug 2026, 03:55 PM · Arjun Kumar",
  },
];