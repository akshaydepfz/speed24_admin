import type {
  ApiAdminPharmacyListItem,
  ApiAdminPharmacyProduct,
} from "@/lib/api/admin-pharmacies";
import type { ApiAdminOrderListItem } from "@/lib/api/admin-medicine-orders";
import { presentPharmacyRow } from "@/lib/pharmacies/present";
import type { PharmacyRow } from "@/lib/pharmacies/types";
import { apiStatusToUi } from "@/lib/medicine-orders/present";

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
  recentOrders: PharmacyDetailOrderRow[];
  products: PharmacyDetailProductRow[];
  productCount: number;
};

export type PharmacyDetailOrderRow = {
  rowKey: string;
  orderNumber: string;
  customerName: string;
  placedAt: string;
  amount: string;
  status: string;
  statusClass: string;
  itemsLabel: string;
};

export type PharmacyDetailProductRow = {
  id: string;
  name: string;
  brand: string;
  sku: string;
  category: string;
  stock: string;
  price: string;
  prescriptionRequired: boolean;
  onlineAvailable: boolean;
};

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const placedFmt = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

function orderStatusStyle(status: string): { label: string; className: string } {
  const ui = apiStatusToUi(status);
  switch (ui) {
    case "delivered":
      return {
        label: "Delivered",
        className: "bg-success-container text-on-success-container",
      };
    case "cancelled":
    case "rejected":
      return {
        label: ui === "cancelled" ? "Cancelled" : "Rejected",
        className: "bg-danger-container text-on-danger-container",
      };
    case "out-for-delivery":
      return {
        label: "Out for delivery",
        className: "bg-info-container text-on-info-container",
      };
    case "placed":
      return {
        label: "Placed",
        className: "bg-surface-muted text-text-muted",
      };
    default:
      return {
        label: ui.charAt(0).toUpperCase() + ui.slice(1).replace(/-/g, " "),
        className: "bg-warning-container text-on-warning-container",
      };
  }
}

function presentPharmacyOrder(o: ApiAdminOrderListItem): PharmacyDetailOrderRow {
  const st = orderStatusStyle(o.status);
  const d = new Date(o.placedAt);
  const placedAt = Number.isNaN(d.getTime()) ? "—" : placedFmt.format(d);
  const num = o.orderNumber.startsWith("#") ? o.orderNumber : `#${o.orderNumber}`;

  return {
    rowKey: o.id,
    orderNumber: num,
    customerName: o.customerName?.trim() || "Customer",
    placedAt,
    amount: inr.format(o.total),
    status: st.label,
    statusClass: st.className,
    itemsLabel: `${o.itemCount} item${o.itemCount === 1 ? "" : "s"}`,
  };
}

function presentPharmacyProduct(p: ApiAdminPharmacyProduct): PharmacyDetailProductRow {
  return {
    id: p.id,
    name: p.name?.trim() || "—",
    brand: p.brandName?.trim() || "—",
    sku: p.sku?.trim() || "—",
    category: p.category?.trim() || "—",
    stock: p.availableQuantity.toLocaleString("en-IN"),
    price: inr.format(p.sellingPrice ?? 0),
    prescriptionRequired: p.prescriptionRequired,
    onlineAvailable: p.onlineOrdersAvailable,
  };
}

type ApiPharmacyDetail = ApiAdminPharmacyListItem & {
  orderCount: number;
  recentOrders?: ApiAdminOrderListItem[];
  products?: ApiAdminPharmacyProduct[];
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

export function presentPharmacyDetail(
  raw: Record<string, unknown> | ApiPharmacyDetail,
): PharmacyDetailView {
  const p = raw as ApiPharmacyDetail;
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
    recentOrders: (p.recentOrders ?? []).map(presentPharmacyOrder),
    products: (p.products ?? []).map(presentPharmacyProduct),
    productCount: p.products?.length ?? 0,
  };
}