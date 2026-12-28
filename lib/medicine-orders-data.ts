export type OrderStatus =
  | "placed"
  | "confirmed"
  | "preparing"
  | "ready"
  | "out-for-delivery"
  | "delivered"
  | "cancelled"
  | "rejected";

export type MedicineOrder = {
  id: string;
  placedAt: string;
  customerName: string;
  customerInitials: string;
  avatarClass: string;
  phone: string;
  pharmacy: string;
  pharmacyLocation: string;
  items: string;
  amount: string;
  paymentMethod: string;
  paymentStatus: string;
  paymentStatusClass: string;
  prescription: "required" | "not-required";
  status: OrderStatus;
  delivery: string;
  deliveryClass?: string;
};

export const medicineOrders: MedicineOrder[] = [
  {
    id: "#SPD-10284",
    placedAt: "28 Dec, 10:42 AM",
    customerName: "Rahul Menon",
    customerInitials: "RM",
    avatarClass: "bg-primary-tint text-primary",
    phone: "+91 98470 11234",
    pharmacy: "Apollo Wellness Pharmacy",
    pharmacyLocation: "Edappally, Kochi",
    items: "4 Items",
    amount: "₹1,420",
    paymentMethod: "UPI",
    paymentStatus: "Paid",
    paymentStatusClass: "text-success",
    prescription: "required",
    status: "placed",
    delivery: "Unassigned",
    deliveryClass: "text-warning",
  },
  {
    id: "#SPD-10283",
    placedAt: "28 Dec, 10:35 AM",
    customerName: "Anjali Nair",
    customerInitials: "AN",
    avatarClass: "bg-accent-tint text-secondary",
    phone: "+91 94471 22890",
    pharmacy: "MedPlus Care Hub",
    pharmacyLocation: "Pattom, Trivandrum",
    items: "2 Items",
    amount: "₹680",
    paymentMethod: "COD",
    paymentStatus: "Pending",
    paymentStatusClass: "text-warning",
    prescription: "not-required",
    status: "confirmed",
    delivery: "Unassigned",
    deliveryClass: "text-warning",
  },
  {
    id: "#SPD-10282",
    placedAt: "28 Dec, 10:21 AM",
    customerName: "Mohammed Ashraf",
    customerInitials: "MA",
    avatarClass: "bg-primary-tint text-primary",
    phone: "+91 98952 44108",
    pharmacy: "Wellness Forever",
    pharmacyLocation: "Mavoor Rd, Kozhikode",
    items: "6 Items",
    amount: "₹2,840",
    paymentMethod: "UPI",
    paymentStatus: "Paid",
    paymentStatusClass: "text-success",
    prescription: "required",
    status: "preparing",
    delivery: "Suresh K.",
  },
  {
    id: "#SPD-10281",
    placedAt: "28 Dec, 10:14 AM",
    customerName: "Sneha Thomas",
    customerInitials: "ST",
    avatarClass: "bg-accent-tint text-secondary",
    phone: "+91 97450 33912",
    pharmacy: "HealthMart Chemists",
    pharmacyLocation: "MG Road, Ernakulam",
    items: "3 Items",
    amount: "₹945",
    paymentMethod: "UPI",
    paymentStatus: "Paid",
    paymentStatusClass: "text-success",
    prescription: "not-required",
    status: "ready",
    delivery: "Unassigned",
    deliveryClass: "text-warning",
  },
  {
    id: "#SPD-10280",
    placedAt: "28 Dec, 09:58 AM",
    customerName: "Karthik Subramanian",
    customerInitials: "KS",
    avatarClass: "bg-primary-tint text-primary",
    phone: "+91 98402 55319",
    pharmacy: "City Care Medicals",
    pharmacyLocation: "Adyar, Chennai",
    items: "5 Items",
    amount: "₹1,960",
    paymentMethod: "UPI",
    paymentStatus: "Paid",
    paymentStatusClass: "text-success",
    prescription: "required",
    status: "out-for-delivery",
    delivery: "Deepak Raj",
  },
  {
    id: "#SPD-10279",
    placedAt: "28 Dec, 09:40 AM",
    customerName: "Fathima Shirin",
    customerInitials: "FS",
    avatarClass: "bg-accent-tint text-secondary",
    phone: "+91 96334 88102",
    pharmacy: "Apollo Wellness Pharmacy",
    pharmacyLocation: "Kakkanad, Kochi",
    items: "3 Items",
    amount: "₹1,120",
    paymentMethod: "COD",
    paymentStatus: "Paid",
    paymentStatusClass: "text-success",
    prescription: "not-required",
    status: "delivered",
    delivery: "Nithin V.",
  },
  {
    id: "#SPD-10278",
    placedAt: "28 Dec, 09:18 AM",
    customerName: "Arjun Kumar",
    customerInitials: "AK",
    avatarClass: "bg-surface-muted text-text-muted",
    phone: "+91 99001 77621",
    pharmacy: "MedPlus Care Hub",
    pharmacyLocation: "Indiranagar, Bengaluru",
    items: "1 Item",
    amount: "₹420",
    paymentMethod: "UPI",
    paymentStatus: "Failed",
    paymentStatusClass: "text-danger",
    prescription: "not-required",
    status: "cancelled",
    delivery: "Unassigned",
    deliveryClass: "text-text-muted",
  },
  {
    id: "#SPD-10277",
    placedAt: "28 Dec, 08:55 AM",
    customerName: "Divya Krishnan",
    customerInitials: "DK",
    avatarClass: "bg-primary-tint text-primary",
    phone: "+91 94955 60214",
    pharmacy: "HealthMart Chemists",
    pharmacyLocation: "Vytilla, Kochi",
    items: "2 Items",
    amount: "₹810",
    paymentMethod: "UPI",
    paymentStatus: "Refunded",
    paymentStatusClass: "text-text-muted",
    prescription: "required",
    status: "rejected",
    delivery: "Unassigned",
    deliveryClass: "text-text-muted",
  },
];

export const statusTabs = [
  { id: "all", label: "All Orders", count: "1,284" },
  { id: "placed", label: "Placed", count: "86" },
  { id: "confirmed", label: "Confirmed", count: "42" },
  { id: "preparing", label: "Preparing", count: "78" },
  { id: "ready", label: "Ready", count: "46" },
  { id: "out-for-delivery", label: "Out for Delivery", count: "48" },
  { id: "delivered", label: "Delivered", count: "942" },
  { id: "cancelled", label: "Cancelled", count: "28" },
  { id: "rejected", label: "Rejected", count: "14" },
] as const;