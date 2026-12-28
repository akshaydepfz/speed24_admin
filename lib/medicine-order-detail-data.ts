export type MedicineOrderDetail = {
  slug: string;
  orderId: string;
  statusLabel: string;
  placedAt: string;
  paymentStatus: string;
  paymentMethod: string;
  deliveryType: string;
};

export const spd10284Order: MedicineOrderDetail = {
  slug: "spd-10284",
  orderId: "Order #SPD-10284",
  statusLabel: "Out for Delivery",
  placedAt: "Placed 28 Dec 2026, 10:42 AM",
  paymentStatus: "Paid",
  paymentMethod: "UPI",
  deliveryType: "Standard Delivery",
};

const bySlug: Record<string, MedicineOrderDetail> = {
  [spd10284Order.slug]: spd10284Order,
};

export function getMedicineOrderDetail(
  slug: string,
): MedicineOrderDetail | undefined {
  return bySlug[slug.toLowerCase()];
}

export function orderIdToDetailSlug(id: string): string {
  return id.replace(/^#/, "").toLowerCase();
}

export const medicineOrderDetailSlugs = Object.keys(bySlug);

export const orderProgressSteps = [
  { label: "Placed", time: "10:42 AM", state: "done" as const },
  { label: "Confirmed", time: "10:44 AM", state: "done" as const },
  { label: "Preparing", time: "10:48 AM", state: "done" as const },
  { label: "Ready", time: "10:56 AM", state: "done" as const },
  {
    label: "Out for Delivery",
    time: "11:05 AM · Active",
    state: "current" as const,
  },
  { label: "Delivered", time: "Est. 11:25 AM", state: "pending" as const },
];

export const orderLineItems = [
  {
    name: "Paracetamol 650mg",
    brand: "Dolo 650 · Micro Labs",
    strength: "650 mg",
    qty: "2 Strips",
    unit: "₹35.00",
    total: "₹70.00",
    rx: false,
    icon: "pill" as const,
  },
  {
    name: "Cetirizine 10mg",
    brand: "Cetzine · GSK",
    strength: "10 mg",
    qty: "2 Strips",
    unit: "₹45.00",
    total: "₹90.00",
    rx: false,
    icon: "tablets" as const,
  },
  {
    name: "Vitamin C Tablets",
    brand: "Limcee · Abbott",
    strength: "500 mg",
    qty: "2 Strips",
    unit: "₹95.00",
    total: "₹190.00",
    rx: false,
    icon: "pill" as const,
  },
  {
    name: "Cough Syrup",
    brand: "Benadryl · J&J",
    strength: "150 ml",
    qty: "2 Bottles",
    unit: "₹150.00",
    total: "₹300.00",
    rx: true,
    icon: "flask" as const,
  },
];

export const orderTimelineEvents = [
  {
    title: "Order out for delivery",
    titleClass: "text-primary",
    time: "28 Dec 2026 · 11:05 AM",
    actor: "Actor: Arjun Kumar (Delivery Partner)",
    icon: "bike" as const,
  },
  {
    title: "Order picked up from pharmacy",
    time: "28 Dec 2026 · 11:03 AM",
    actor: "Actor: Arjun Kumar (Delivery Partner)",
    icon: "package" as const,
  },
  {
    title: "Delivery partner assigned",
    time: "28 Dec 2026 · 10:58 AM",
    actor: "Actor: Speed24/7 Auto-Dispatch",
    icon: "user-check" as const,
  },
  {
    title: "Order marked ready",
    time: "28 Dec 2026 · 10:56 AM",
    actor: "Actor: CityCare Pharmacy",
    icon: "check-square" as const,
  },
  {
    title: "Pharmacy started preparing",
    time: "28 Dec 2026 · 10:48 AM",
    actor: "Actor: CityCare Pharmacy",
    icon: "box" as const,
  },
  {
    title: "Pharmacy confirmed order",
    time: "28 Dec 2026 · 10:44 AM",
    actor: "Actor: CityCare Pharmacy",
    icon: "badge" as const,
  },
  {
    title: "Payment completed",
    time: "28 Dec 2026 · 10:42 AM",
    actor: "Actor: UPI Gateway (TXN-102845)",
    icon: "wallet" as const,
  },
  {
    title: "Order placed by customer",
    time: "28 Dec 2026 · 10:42 AM",
    actor: "Actor: Rahul Menon",
    icon: "bag" as const,
  },
];

export const deliveryMilestones = [
  { label: "Order Ready", time: "10:56 AM", state: "done" as const },
  { label: "Partner Assigned", time: "10:58 AM", state: "done" as const },
  { label: "Picked Up", time: "11:03 AM", state: "done" as const },
  {
    label: "Out for Delivery",
    time: "11:05 AM",
    state: "current" as const,
  },
  { label: "Delivered", time: "Est. 11:25 AM", state: "pending" as const },
];