import type { ApiAdminDeliveryPartnerDetail } from "@/lib/api/admin-delivery-partners";
import type { ApiAdminOrderListItem } from "@/lib/api/admin-medicine-orders";
import { presentDeliveryPartnerRow } from "@/lib/delivery-partners/present";
import type { DeliveryPartnerRow } from "@/lib/delivery-partners/types";
import { apiStatusToUi } from "@/lib/medicine-orders/present";

export type DeliveryPartnerDetailView = DeliveryPartnerRow & {
  displayId: string;
  completedDeliveries: number;
  dateOfBirth: string;
  gender: string;
  addressLine: string;
  pinCode: string;
  emergencyContact: string;
  vehicleBrand: string;
  vehicleModel: string;
  vehicleColour: string;
  drivingLicence: string;
  licenceExpiry: string;
  bankHolder: string;
  bankMasked: string;
  ifsc: string;
  bankName: string;
  upiId: string;
  avatarUrl?: string;
  documentUrls: { label: string; url: string }[];
  recentDeliveries: DeliveryDetailOrderRow[];
};

export type DeliveryDetailOrderRow = {
  rowKey: string;
  orderNumber: string;
  customerName: string;
  pharmacyName: string;
  placedAt: string;
  amount: string;
  status: string;
  statusClass: string;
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

function dash(s: string | undefined): string {
  return s?.trim() || "—";
}

function maskAccount(num: string | undefined): string {
  const n = num?.replace(/\s/g, "") ?? "";
  if (n.length < 4) return "—";
  return `•••• ${n.slice(-4)}`;
}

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
    default:
      return {
        label: ui.charAt(0).toUpperCase() + ui.slice(1).replace(/-/g, " "),
        className: "bg-warning-container text-on-warning-container",
      };
  }
}

function presentDeliveryOrder(o: ApiAdminOrderListItem): DeliveryDetailOrderRow {
  const st = orderStatusStyle(o.status);
  const d = new Date(o.placedAt);
  const placedAt = Number.isNaN(d.getTime()) ? "—" : placedFmt.format(d);
  const num = o.orderNumber.startsWith("#") ? o.orderNumber : `#${o.orderNumber}`;

  return {
    rowKey: o.id,
    orderNumber: num,
    customerName: o.customerName?.trim() || "Customer",
    pharmacyName: o.pharmacyName?.trim() || "Pharmacy",
    placedAt,
    amount: inr.format(o.total),
    status: st.label,
    statusClass: st.className,
  };
}

export function presentDeliveryPartnerDetail(
  p: ApiAdminDeliveryPartnerDetail,
): DeliveryPartnerDetailView {
  const base = presentDeliveryPartnerRow({
    id: p.id,
    displayId: p.displayId,
    fullName: p.fullName ?? "Partner",
    phoneNumber: p.phoneNumber,
    email: p.email,
    city: p.city,
    state: p.state,
    vehicleType: p.vehicleType,
    registrationNumber: p.registrationNumber,
    registrationStatus: p.registrationStatus,
    profileCompleted: p.profileCompleted,
    isOnline: p.isOnline,
    registrationSubmittedAt: p.registrationSubmittedAt,
    createdAt: p.createdAt,
    completedDeliveries: p.completedDeliveries,
  });

  const addr = [p.houseBuilding, p.streetArea].map((s) => s?.trim()).filter(Boolean);
  const docs: { label: string; url: string }[] = [];
  if (p.dlFrontUrl?.trim()) docs.push({ label: "DL (front)", url: p.dlFrontUrl });
  if (p.dlBackUrl?.trim()) docs.push({ label: "DL (back)", url: p.dlBackUrl });
  if (p.rcDocumentUrl?.trim()) docs.push({ label: "RC document", url: p.rcDocumentUrl });
  if (p.bankProofUrl?.trim()) docs.push({ label: "Bank proof", url: p.bankProofUrl });

  const emergency = [
    p.emergencyContactName,
    p.emergencyContactPhone,
    p.emergencyContactRelationship,
  ]
    .map((s) => s?.trim())
    .filter(Boolean)
    .join(" · ");

  return {
    ...base,
    displayId: p.displayId,
    completedDeliveries: p.completedDeliveries,
    dateOfBirth: dash(p.dateOfBirth),
    gender: dash(p.gender),
    addressLine: addr.length ? addr.join(", ") : "—",
    pinCode: dash(p.pinCode),
    emergencyContact: emergency || "—",
    vehicleBrand: dash(p.vehicleBrand),
    vehicleModel: dash(p.vehicleModel),
    vehicleColour: dash(p.vehicleColour),
    drivingLicence: dash(p.drivingLicenceNumber),
    licenceExpiry: dash(p.drivingLicenceExpiry),
    bankHolder: dash(p.accountHolderName),
    bankMasked: maskAccount(p.accountNumber),
    ifsc: dash(p.ifscCode),
    bankName: dash(p.bankName),
    upiId: dash(p.upiId),
    avatarUrl: p.avatarUrl?.trim() || undefined,
    documentUrls: docs,
    recentDeliveries: (p.recentDeliveries ?? []).map(presentDeliveryOrder),
  };
}