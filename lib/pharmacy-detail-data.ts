export type PharmacyDetail = {
  slug: string;
  name: string;
  initials: string;
  publicId: string;
  owner: string;
  ownerEmail: string;
  ownerDob: string;
  ownerPhotoFile: string;
  ownerInitials: string;
  registered: string;
  locationShort: string;
  phone: string;
  email: string;
  license: string;
  gst: string;
  contactPhone: string;
  pharmacyType: string;
  addressLine: string;
  city: string;
  district: string;
  state: string;
  pincode: string;
  coordinates: string;
};

export const cityCarePharmacy: PharmacyDetail = {
  slug: "citycare",
  name: "CityCare Pharmacy",
  initials: "CC",
  publicId: "PHY-00124",
  owner: "Mohammed Shafi",
  ownerEmail: "shafi.citycare@gmail.com",
  ownerDob: "18 May 1984",
  ownerPhotoFile: "owner_shafi_kyc.jpg",
  ownerInitials: "MS",
  registered: "12 December 2026",
  locationShort: "Kozhikode, Kerala",
  phone: "+91 98472 51094",
  email: "contact@citycarekozhikode.in",
  license: "KL-KKD-409218",
  gst: "32AABCC4821F1Z5",
  contactPhone: "+91 495 272 4190",
  pharmacyType: "Retail & Prescription Pharmacy",
  addressLine: "Ground Floor, Mavoor Road, Near Focus Mall",
  city: "Kozhikode",
  district: "Kozhikode",
  state: "Kerala",
  pincode: "673004",
  coordinates: "11.2588° N, 75.7804° E",
};

const bySlug: Record<string, PharmacyDetail> = {
  [cityCarePharmacy.slug]: cityCarePharmacy,
};

export function getPharmacyDetail(slug: string): PharmacyDetail | undefined {
  return bySlug[slug];
}

export const pharmacyDetailSlugs = Object.keys(bySlug);

export const pharmacyInfoTabs = [
  "Overview",
  "Owner Information",
  "Pharmacy Details",
  "Documents",
  "Orders",
  "Inventory",
] as const;

export const pharmacyDocuments = [
  {
    tag: "FORM 20/21",
    title: "Pharmacy License",
    ref: "KL-KKD-409218",
    uploaded: "12 Dec 2026",
    preview: "license" as const,
  },
  {
    tag: "GOVT ID",
    title: "Owner Identity Proof",
    ref: "XXXX-XXXX-4821",
    uploaded: "12 Dec 2026",
    preview: "id" as const,
  },
  {
    tag: "GST CERT",
    title: "GST & Storefront Proof",
    ref: "32AABCC4821F1Z5",
    uploaded: "13 Dec 2026",
    preview: "gst" as const,
  },
];

export const pharmacyActivity = [
  {
    icon: "order" as const,
    title: "Latest order received (#SPD-10284)",
    time: "28 Dec 2026 · 10:42 AM",
    description:
      "Prescription order for ₹1,480 assigned to pharmacy queue.",
  },
  {
    icon: "power" as const,
    title: "Store activated",
    time: "14 Dec 2026 · 09:15 AM",
    description: "Storefront went live for Kozhikode delivery zones.",
  },
  {
    icon: "verified" as const,
    title: "Pharmacy verified",
    time: "13 Dec 2026 · 04:30 PM",
    description: "Approved by Super Admin after drug license verification.",
  },
  {
    icon: "upload" as const,
    title: "Documents submitted",
    time: "12 Dec 2026 · 02:18 PM",
    description: "Form 20/21 license, owner ID, and GST certificate uploaded.",
  },
  {
    icon: "register" as const,
    title: "Pharmacy registered",
    time: "12 Dec 2026 · 11:05 AM",
    description: "Partner onboarding initiated by Mohammed Shafi.",
  },
];

export const pharmacyRecentOrders = [
  {
    id: "#SPD-10284",
    customer: "Rahul Menon",
    date: "28 Dec 2026, 10:42 AM",
    amount: "₹1,480",
    payment: "Paid (UPI)",
    paymentClass: "text-success",
    status: "Placed",
    statusClass: "bg-info-container text-on-info-container",
  },
  {
    id: "#SPD-10279",
    customer: "Fathima Shirin",
    date: "28 Dec 2026, 09:40 AM",
    amount: "₹1,120",
    payment: "Paid (COD)",
    paymentClass: "text-success",
    status: "Delivered",
    statusClass: "bg-success-container text-on-success-container",
  },
  {
    id: "#SPD-10271",
    customer: "Sneha Thomas",
    date: "27 Dec 2026, 07:15 PM",
    amount: "₹860",
    payment: "Paid (UPI)",
    paymentClass: "text-success",
    status: "Delivered",
    statusClass: "bg-success-container text-on-success-container",
  },
  {
    id: "#SPD-10265",
    customer: "Anjali Nair",
    date: "27 Dec 2026, 04:50 PM",
    amount: "₹640",
    payment: "Paid (UPI)",
    paymentClass: "text-success",
    status: "Delivered",
    statusClass: "bg-success-container text-on-success-container",
  },
  {
    id: "#SPD-10258",
    customer: "Arjun Kumar",
    date: "27 Dec 2026, 01:22 PM",
    amount: "₹420",
    payment: "Failed",
    paymentClass: "text-danger",
    status: "Cancelled",
    statusClass: "bg-danger-container text-on-danger-container",
  },
];