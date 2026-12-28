export type BreadcrumbSegment = {
  label: string;
  href?: string;
};

export type AdminHeaderConfig = {
  breadcrumbParent?: string;
  breadcrumbCurrent: string;
  title: string;
  searchAriaLabel?: string;
  /** When set, renders multi-segment trail instead of parent / current. */
  breadcrumbs?: BreadcrumbSegment[];
};

export const adminHeaders = {
  dashboard: {
    breadcrumbParent: "Overview",
    breadcrumbCurrent: "Dashboard",
    title: "Dashboard",
    searchAriaLabel: "Search orders, pharmacies, or customers",
  },
  analytics: {
    breadcrumbParent: "Overview",
    breadcrumbCurrent: "Analytics",
    title: "Analytics & Reports",
    searchAriaLabel: "Search reports, pharmacies, or products",
  },
  customers: {
    breadcrumbParent: "Management",
    breadcrumbCurrent: "Customers",
    title: "Customers",
    searchAriaLabel: "Global search",
  },
  customerDetails: {
    breadcrumbCurrent: "Customer Details",
    title: "Customer Details",
    searchAriaLabel: "Global search",
    breadcrumbs: [
      { label: "Management" },
      { label: "Customers", href: "/customers" },
      { label: "Customer Details" },
    ],
  },
  medicineOrders: {
    breadcrumbParent: "Management",
    breadcrumbCurrent: "Medicine Orders",
    title: "Medicine Orders",
    searchAriaLabel: "Global search",
  },
  doctors: {
    breadcrumbParent: "Management",
    breadcrumbCurrent: "Doctors",
    title: "Doctors",
    searchAriaLabel: "Global search",
  },
  deliveryPartners: {
    breadcrumbParent: "Management",
    breadcrumbCurrent: "Delivery Partners",
    title: "Delivery Partners",
    searchAriaLabel: "Global search",
  },
  appointments: {
    breadcrumbParent: "Management",
    breadcrumbCurrent: "Appointments",
    title: "Appointments",
    searchAriaLabel: "Global search",
  },
  verificationCenter: {
    breadcrumbParent: "Operations",
    breadcrumbCurrent: "Verification Center",
    title: "Verification Center",
    searchAriaLabel: "Global search",
  },
  platformSettings: {
    breadcrumbParent: "Configuration",
    breadcrumbCurrent: "Settings",
    title: "Platform Settings",
    searchAriaLabel: "Search orders, pharmacies, or settings",
  },
  pharmacies: {
    breadcrumbParent: "Management",
    breadcrumbCurrent: "Pharmacies",
    title: "Pharmacies",
    searchAriaLabel: "Global search",
  },
  pharmacyDetails: {
    breadcrumbCurrent: "Pharmacy Details",
    title: "Pharmacy Details",
    searchAriaLabel: "Global search",
    breadcrumbs: [
      { label: "Management" },
      { label: "Pharmacies", href: "/pharmacies" },
      { label: "Pharmacy Details" },
    ],
  },
  medicineOrderDetails: {
    breadcrumbCurrent: "Order Details",
    title: "Order Details",
    searchAriaLabel: "Global search",
    breadcrumbs: [
      { label: "Management" },
      { label: "Medicine Orders", href: "/medicine-orders" },
      { label: "Order Details" },
    ],
  },
  doctorDetails: {
    breadcrumbCurrent: "Doctor Details",
    title: "Doctor Details",
    searchAriaLabel: "Global search",
    breadcrumbs: [
      { label: "Management" },
      { label: "Doctors", href: "/doctors" },
      { label: "Doctor Details" },
    ],
  },
  appointmentDetails: {
    breadcrumbCurrent: "Appointment Details",
    title: "Appointment Details",
    searchAriaLabel: "Global search",
    breadcrumbs: [
      { label: "Management" },
      { label: "Appointments", href: "/appointments" },
      { label: "Appointment Details" },
    ],
  },
  deliveryPartnerDetails: {
    breadcrumbCurrent: "Partner Details",
    title: "Partner Details",
    searchAriaLabel: "Global search",
    breadcrumbs: [
      { label: "Management" },
      { label: "Delivery Partners", href: "/delivery-partners" },
      { label: "Partner Details" },
    ],
  },
} as const satisfies Record<string, AdminHeaderConfig>;