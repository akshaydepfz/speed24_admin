import type { PharmacyRow } from "@/lib/pharmacies/types";
import { presentPharmacyRow } from "@/lib/pharmacies/present";
import type { ApiAdminPharmacyListItem } from "@/lib/api/admin-pharmacies";

export type PharmacyDetailView = PharmacyRow & {
  displayId: string;
  businessType: string;
  businessEmail: string;
  pharmacyPhone: string;
  addressLine: string;
  pincode: string;
  landmark: string;
  deliveryAvailability: string;
  licenseType: string;
  licenseValidUntil: string;
  pharmacistName: string;
  pharmacistReg: string;
  ownerEmail: string;
  ownerRole: string;
  orderCount: number;
  documentUrls: { label: string; url: string }[];
  registrationSteps: { label: string; done: boolean }[];
};

type ApiPharmacyDetail = ApiAdminPharmacyListItem & {
  orderCount: number;
  ownerEmail?: string;
  ownerRole?: string;
  businessType?: string;
  pharmacyContactNumber?: string;
  businessEmail?: string;
  addressLine1?: string;
  addressLine2?: string;
  pincode?: string;
  landmark?: string;
  deliveryAvailability?: string;
  licenseType?: string;
  licenseValidUntil?: string;
  pharmacistFullName?: string;
  pharmacistRegistrationNumber?: string;
  pharmacyLicenseDocumentUrl?: string;
  pharmacistRegistrationDocumentUrl?: string;
  registrationProgress?: {
    ownerCompleted: boolean;
    pharmacyCompleted: boolean;
    licenseCompleted: boolean;
    readyToSubmit: boolean;
    submitted: boolean;
  };
};

function dash(s: string | undefined): string {
  return s?.trim() || "—";
}

export function presentPharmacyDetail(raw: Record<string, unknown>): PharmacyDetailView {
  const p = raw as unknown as ApiPharmacyDetail;
  const base = presentPharmacyRow(p);
  const addr = [p.addressLine1, p.addressLine2].map((s) => s?.trim()).filter(Boolean);

  const docs: { label: string; url: string }[] = [];
  if (p.pharmacyLicenseDocumentUrl?.trim()) {
    docs.push({ label: "Pharmacy license", url: p.pharmacyLicenseDocumentUrl });
  }
  if (p.pharmacistRegistrationDocumentUrl?.trim()) {
    docs.push({
      label: "Pharmacist registration",
      url: p.pharmacistRegistrationDocumentUrl,
    });
  }

  const prog = p.registrationProgress;
  const registrationSteps = [
    { label: "Owner details", done: prog?.ownerCompleted ?? false },
    { label: "Pharmacy profile", done: prog?.pharmacyCompleted ?? false },
    { label: "License documents", done: prog?.licenseCompleted ?? false },
    { label: "Submitted", done: prog?.submitted ?? false },
  ];

  const compact = p.id.replace(/-/g, "");
  const displayId =
    p.displayId ||
    `PHM-${compact.slice(0, 8).toUpperCase()}`;

  return {
    ...base,
    displayId,
    businessType: dash(p.businessType),
    businessEmail: dash(p.businessEmail),
    pharmacyPhone: dash(p.pharmacyContactNumber),
    addressLine: addr.length ? addr.join(", ") : "—",
    pincode: dash(p.pincode),
    landmark: dash(p.landmark),
    deliveryAvailability: dash(p.deliveryAvailability),
    licenseType: dash(p.licenseType),
    licenseValidUntil: dash(p.licenseValidUntil),
    pharmacistName: dash(p.pharmacistFullName),
    pharmacistReg: dash(p.pharmacistRegistrationNumber),
    ownerEmail: dash(p.ownerEmail),
    ownerRole: dash(p.ownerRole),
    orderCount: p.orderCount ?? 0,
    documentUrls: docs,
    registrationSteps,
  };
}