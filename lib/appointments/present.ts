import type {
  ApiAdminAppointmentCounts,
  ApiAdminAppointmentListItem,
  ApiAdminTodayScheduleItem,
} from "@/lib/api/admin-appointments";
import type {
  AppointmentFilterStatus,
  AppointmentRow,
} from "@/lib/appointments/types";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const dateFmt = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

const AVATAR_CLASSES = [
  "bg-primary-tint text-primary",
  "bg-accent-tint text-secondary",
] as const;

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "PT";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function avatarClass(id: string): string {
  let sum = 0;
  for (let i = 0; i < id.length; i++) sum += id.charCodeAt(i);
  return AVATAR_CLASSES[sum % AVATAR_CLASSES.length];
}

function apiStatusToFilter(status: string): AppointmentFilterStatus {
  switch (status) {
    case "checked_in":
      return "checked-in";
    case "in_progress":
      return "in-progress";
    case "no_show":
      return "no-show";
    case "pending":
    case "confirmed":
    case "completed":
    case "cancelled":
      return status;
    default:
      return "pending";
  }
}

function statusStyle(status: string): { label: string; className: string } {
  switch (status) {
    case "completed":
      return {
        label: "Completed",
        className: "bg-success-container text-on-success-container",
      };
    case "cancelled":
      return {
        label: "Cancelled",
        className: "bg-danger-container text-on-danger-container",
      };
    case "no_show":
      return {
        label: "No Show",
        className: "bg-surface-muted text-text-muted",
      };
    case "in_progress":
      return {
        label: "In Progress",
        className: "bg-primary-tint text-primary",
      };
    case "checked_in":
      return {
        label: "Checked In",
        className: "bg-confirmed-container text-on-confirmed-container",
      };
    case "confirmed":
      return {
        label: "Confirmed",
        className: "bg-info-container text-on-info-container",
      };
    default:
      return {
        label: "Pending",
        className: "bg-warning-container text-on-warning-container",
      };
  }
}

function consultLabel(t: string): "Video" | "In-Clinic" {
  return t === "video" ? "Video" : "In-Clinic";
}

export function presentAppointmentRow(
  a: ApiAdminAppointmentListItem,
): AppointmentRow {
  const st = statusStyle(a.status);
  const filterStatus = apiStatusToFilter(a.status);
  const created = new Date(a.createdAt);
  const bookedOn = Number.isNaN(created.getTime())
    ? "—"
    : `Booked ${dateFmt.format(created)}`;
  const apptDate = (() => {
    const d = new Date(a.appointmentDate);
    return Number.isNaN(d.getTime()) ? a.appointmentDate : dateFmt.format(d);
  })();

  const cancelable =
    a.status === "pending" ||
    a.status === "confirmed" ||
    a.status === "checked_in";

  return {
    rowKey: a.id,
    id: a.displayId,
    bookedOn,
    patientName: a.patientFullName,
    patientInitials: initials(a.patientFullName),
    patientAvatarClass: avatarClass(a.customerUserId),
    patientPhone: a.patientMobile?.trim() || "—",
    doctorName: a.doctorName,
    doctorInitials: initials(a.doctorName),
    specialty: a.doctorSpecialty?.trim() || "—",
    doctorId: a.doctorId,
    appointmentDate: apptDate,
    appointmentTime: a.appointmentTimeLabel,
    consultType: consultLabel(a.consultType),
    fee: inr.format(a.consultationFeeInr),
    paymentLabel: a.status === "cancelled" ? "—" : "Fee set",
    paymentClass:
      a.status === "cancelled"
        ? "bg-surface-muted text-text-muted"
        : "bg-success-container text-on-success-container",
    statusLabel: st.label,
    statusClass: st.className,
    filterStatus,
    cancelable,
    customerUserId: a.customerUserId,
  };
}

export type AppointmentStatusTab = {
  id: string;
  label: string;
  count: string;
  badgeInactive?: string;
  badgeActive?: string;
};

export function appointmentStatusTabsFromCounts(
  c: ApiAdminAppointmentCounts,
): AppointmentStatusTab[] {
  const fmt = (n: number) => n.toLocaleString("en-IN");
  return [
    { id: "all", label: "All Appointments", count: fmt(c.all), badgeActive: "bg-on-primary/20" },
    {
      id: "pending",
      label: "Pending",
      count: fmt(c.pending),
      badgeInactive: "bg-warning-container text-on-warning-container",
    },
    {
      id: "confirmed",
      label: "Confirmed",
      count: fmt(c.confirmed),
      badgeInactive: "bg-info-container text-on-info-container",
    },
    {
      id: "checked-in",
      label: "Checked In",
      count: fmt(c.checkedIn),
      badgeInactive: "bg-confirmed-container text-on-confirmed-container",
    },
    {
      id: "in-progress",
      label: "In Progress",
      count: fmt(c.inProgress),
      badgeInactive: "bg-primary-tint text-primary",
    },
    {
      id: "completed",
      label: "Completed",
      count: fmt(c.completed),
      badgeInactive: "bg-success-container text-on-success-container",
    },
    {
      id: "cancelled",
      label: "Cancelled",
      count: fmt(c.cancelled),
      badgeInactive: "bg-danger-container text-on-danger-container",
    },
    {
      id: "no-show",
      label: "No Show",
      count: fmt(c.noShow),
      badgeInactive: "bg-surface-muted text-text-muted",
    },
  ];
}

export type TodayScheduleItem = {
  rowKey: string;
  time: string;
  timeClass: string;
  dotClass: string;
  title: string;
  subtitle: string;
  status: string;
  statusClass: string;
};

export function presentTodaySchedule(
  items: ApiAdminTodayScheduleItem[],
): TodayScheduleItem[] {
  return items.map((item) => {
    const st = statusStyle(item.status);
    const timeClass =
      item.status === "in_progress" ? "text-primary" : "text-on-surface";
    const dotClass =
      item.status === "in_progress"
        ? "bg-primary"
        : item.status === "checked_in"
          ? "bg-confirmed"
          : item.status === "confirmed"
            ? "bg-info"
            : "bg-outline-strong";
    const subtitle =
      item.consultType === "video" ? "Video Consultation" : "In-Clinic Consultation";
    return {
      rowKey: item.id,
      time: item.appointmentTimeLabel,
      timeClass,
      dotClass,
      title: `${item.patientFullName} · ${item.doctorName}`,
      subtitle,
      status: st.label,
      statusClass: st.className,
    };
  });
}

export type AppointmentAlertItem = {
  label: string;
  count: string;
  rowClass: string;
  dotClass: string;
  badgeClass: string;
};

export function appointmentAlertsFromCounts(
  c: ApiAdminAppointmentCounts,
): AppointmentAlertItem[] {
  const fmt = (n: number) => n.toLocaleString("en-IN");
  return [
    {
      label: "Pending appointment confirmations",
      count: fmt(c.pending),
      rowClass: "bg-warning-container/40",
      dotClass: "bg-warning",
      badgeClass: "bg-warning-container text-on-warning-container",
    },
    {
      label: "Upcoming slots awaiting check-in",
      count: fmt(c.awaitingCheckIn),
      rowClass: "bg-primary-tint/50",
      dotClass: "bg-primary",
      badgeClass: "bg-primary-tint text-primary",
    },
    {
      label: "Cancelled appointments for refund review",
      count: fmt(c.cancelledRecent),
      rowClass: "bg-danger-container/40",
      dotClass: "bg-danger",
      badgeClass: "bg-danger-container text-on-danger-container",
    },
    {
      label: "No-show appointments today",
      count: fmt(c.noShowToday),
      rowClass: "bg-surface-subtle",
      dotClass: "bg-outline-strong",
      badgeClass: "bg-surface-muted text-text-muted",
    },
  ];
}