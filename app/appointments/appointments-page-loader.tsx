import { AppointmentsContent } from "@/components/appointments/appointments-content";
import { fetchAdminAppointments } from "@/lib/api/admin-appointments";
import {
  appointmentAlertsFromCounts,
  appointmentStatusTabsFromCounts,
  presentAppointmentRow,
  presentTodaySchedule,
} from "@/lib/appointments/present";

type LoaderProps = {
  searchParams: Promise<{
    page?: string;
    limit?: string;
    search?: string;
    status?: string;
  }>;
};

const emptyCounts = {
  all: 0,
  pending: 0,
  confirmed: 0,
  checkedIn: 0,
  inProgress: 0,
  completed: 0,
  cancelled: 0,
  noShow: 0,
  awaitingCheckIn: 0,
  cancelledRecent: 0,
  noShowToday: 0,
};

export async function AppointmentsPageLoader({ searchParams }: LoaderProps) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(params.limit) || 20));
  const search = typeof params.search === "string" ? params.search.trim() : "";
  const status =
    typeof params.status === "string" && params.status.trim()
      ? params.status.trim()
      : "all";

  const scheduleDateLabel = new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date());

  const result = await fetchAdminAppointments({ page, limit, search, status });

  if (!result.ok) {
    return (
      <AppointmentsContent
        appointments={[]}
        statusTabs={appointmentStatusTabsFromCounts(emptyCounts)}
        activeStatus={status}
        pagination={{ page: 1, limit, total: 0 }}
        search={search}
        error={result.message}
        stats={emptyCounts}
        todaySchedule={[]}
        scheduleDateLabel={scheduleDateLabel}
        todaySummary={{ total: 0, upcoming: 0, inProgress: 0, completed: 0 }}
        alerts={appointmentAlertsFromCounts(emptyCounts)}
      />
    );
  }

  const { appointments, counts, todaySchedule, pagination } = result.data;
  const schedule = presentTodaySchedule(todaySchedule);
  const todaySummary = {
    total: schedule.length,
    upcoming: todaySchedule.filter((s) =>
      ["pending", "confirmed", "checked_in"].includes(s.status),
    ).length,
    inProgress: todaySchedule.filter((s) => s.status === "in_progress").length,
    completed: todaySchedule.filter((s) => s.status === "completed").length,
  };

  return (
    <AppointmentsContent
      appointments={appointments.map(presentAppointmentRow)}
      statusTabs={appointmentStatusTabsFromCounts(counts)}
      activeStatus={status}
      pagination={pagination}
      search={search}
      stats={counts}
      todaySchedule={schedule}
      scheduleDateLabel={scheduleDateLabel}
      todaySummary={todaySummary}
      alerts={appointmentAlertsFromCounts(counts)}
    />
  );
}