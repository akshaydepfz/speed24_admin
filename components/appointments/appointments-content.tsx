"use client";

import type { ApiAdminAppointmentCounts } from "@/lib/api/admin-appointments";
import type {
  AppointmentAlertItem,
  AppointmentStatusTab,
  TodayScheduleItem,
} from "@/lib/appointments/present";
import type { AppointmentRow } from "@/lib/appointments/types";
import {
  Building2,
  CalendarCheck,
  CalendarClock,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  MoreVertical,
  RefreshCw,
  Search,
  Video,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export type AppointmentsContentProps = {
  appointments: AppointmentRow[];
  statusTabs: AppointmentStatusTab[];
  activeStatus: string;
  pagination: { page: number; limit: number; total: number };
  search?: string;
  error?: string;
  stats: ApiAdminAppointmentCounts;
  todaySchedule: TodayScheduleItem[];
  scheduleDateLabel: string;
  todaySummary: {
    total: number;
    upcoming: number;
    inProgress: number;
    completed: number;
  };
  alerts: AppointmentAlertItem[];
};

export function AppointmentsContent({
  appointments,
  statusTabs,
  activeStatus,
  pagination,
  search = "",
  error,
  stats,
  todaySchedule,
  scheduleDateLabel,
  todaySummary,
  alerts,
}: AppointmentsContentProps) {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const visible = appointments;

  const totalPages = Math.max(
    1,
    Math.ceil(pagination.total / pagination.limit),
  );
  const rangeStart =
    pagination.total === 0
      ? 0
      : (pagination.page - 1) * pagination.limit + 1;
  const rangeEnd = Math.min(
    pagination.page * pagination.limit,
    pagination.total,
  );

  const completionPct =
    stats.all > 0
      ? ((stats.completed / stats.all) * 100).toFixed(1)
      : "0";

  return (
    <div className="flex flex-col gap-gutter-lg">
      {error ? (
        <p
          role="alert"
          className="rounded border border-danger/30 bg-danger-container px-gutter-md py-3 font-body text-body-sm text-on-danger-container"
        >
          {error}
        </p>
      ) : null}

      <section
        aria-label="Page actions"
        className="flex flex-wrap items-center justify-between gap-gutter-md"
      >
        <p className="font-body text-body-md text-text-muted">
          Monitor and manage doctor consultations, patient bookings and
          appointment schedules.
        </p>
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            aria-label="Refresh appointments"
            className="inline-flex items-center justify-center w-9 h-9 rounded bg-surface border border-outline text-text-muted hover:bg-surface-subtle hover:text-primary transition-colors duration-state-change card-shadow"
          >
            <RefreshCw className="w-4 h-4" aria-hidden />
          </button>
          <button
            type="button"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors duration-state-change card-shadow whitespace-nowrap"
          >
            <Download className="w-4 h-4" aria-hidden />
            Export Appointments
          </button>
        </div>
      </section>

      <section
        aria-label="Appointment Statistics"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-stretch"
      >
        <KpiCard
          label="Total Appointments"
          value={stats.all.toLocaleString("en-IN")}
          icon={<CalendarCheck className="w-4 h-4" aria-hidden />}
          iconClass="bg-primary-tint text-primary"
          footer={
            <span className="font-label text-label-md text-text-muted">
              On platform
            </span>
          }
        />
        <KpiCard
          label="Pending"
          value={stats.pending.toLocaleString("en-IN")}
          icon={<Clock className="w-4 h-4" aria-hidden />}
          iconClass="bg-warning-container text-warning"
          footer={
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-warning">
              <span className="w-1.5 h-1.5 rounded-full bg-warning shrink-0" />
              Awaiting confirm
            </span>
          }
        />
        <KpiCard
          label="Confirmed"
          value={stats.confirmed.toLocaleString("en-IN")}
          icon={<CalendarClock className="w-4 h-4" aria-hidden />}
          iconClass="bg-info-container text-info"
          footer={
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-info">
              <span className="w-1.5 h-1.5 rounded-full bg-info shrink-0" />
              Scheduled slots
            </span>
          }
        />
        <KpiCard
          label="Completed"
          value={stats.completed.toLocaleString("en-IN")}
          icon={<CheckCircle2 className="w-4 h-4" aria-hidden />}
          iconClass="bg-success-container text-success"
          footer={
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-success">
              <span className="w-1.5 h-1.5 rounded-full bg-success shrink-0" />
              {completionPct}% completion
            </span>
          }
        />
        <KpiCard
          label="Cancelled"
          value={stats.cancelled.toLocaleString("en-IN")}
          icon={<XCircle className="w-4 h-4" aria-hidden />}
          iconClass="bg-danger-container text-danger"
          footer={
            <span className="font-label text-label-md text-text-muted">
              Cancelled bookings
            </span>
          }
        />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        <section
          aria-label="Today's Schedule"
          className="lg:col-span-7 bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col gap-gutter-md"
        >
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <div>
              <h2 className="font-headline text-headline-sm text-on-surface">
                Today&apos;s Schedule
              </h2>
              <p className="font-body text-body-sm text-text-muted mt-0.5">
                {scheduleDateLabel} consultation timeline
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-2.5 py-1 rounded bg-surface-subtle border border-outline font-label text-label-sm text-on-surface tabular-nums">
                Total: {todaySummary.total}
              </span>
              <span className="px-2.5 py-1 rounded bg-info-container text-on-info-container font-label text-label-sm tabular-nums">
                Upcoming: {todaySummary.upcoming}
              </span>
              <span className="px-2.5 py-1 rounded bg-primary-tint text-primary font-label text-label-sm tabular-nums">
                In Progress: {todaySummary.inProgress}
              </span>
              <span className="px-2.5 py-1 rounded bg-success-container text-on-success-container font-label text-label-sm tabular-nums">
                Completed: {todaySummary.completed}
              </span>
            </div>
          </div>
          {todaySchedule.length === 0 ? (
            <p className="font-body text-body-sm text-text-muted py-4">
              No appointments scheduled for today.
            </p>
          ) : (
            <ol className="relative border-l border-outline ml-2.5 flex flex-col gap-3.5">
              {todaySchedule.map((item) => (
                <li
                  key={item.rowKey}
                  className="pl-5 relative flex flex-wrap items-center justify-between gap-2"
                >
                  <span
                    className={`absolute -left-1.5 top-2 w-3 h-3 rounded-full border-2 border-surface ${item.dotClass}`}
                  />
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`font-title text-title-md tabular-nums whitespace-nowrap ${item.timeClass}`}
                    >
                      {item.time}
                    </span>
                    <div className="flex flex-col min-w-0">
                      <Link
                        href={`/appointments/${item.rowKey}`}
                        className="font-title text-title-md text-on-surface hover:text-primary truncate"
                      >
                        {item.title}
                      </Link>
                      <span className="font-label text-label-sm text-text-muted">
                        {item.subtitle}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ${item.statusClass}`}
                  >
                    {item.status}
                  </span>
                </li>
              ))}
            </ol>
          )}
        </section>

        <section
          aria-label="Appointment Alerts"
          className="lg:col-span-5 bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col gap-3"
        >
          <div>
            <h2 className="font-headline text-headline-sm text-on-surface">
              Appointment Alerts
            </h2>
            <p className="font-body text-body-sm text-text-muted mt-0.5">
              Operational items requiring attention
            </p>
          </div>
          <div className="flex flex-col gap-2.5">
            {alerts.map((alert) => (
              <div
                key={alert.label}
                className={`flex items-center justify-between gap-3 p-2.5 rounded border border-outline ${alert.rowClass}`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${alert.dotClass}`}
                  />
                  <span className="font-body text-body-sm text-on-surface">
                    {alert.label}
                  </span>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full font-label text-label-sm tabular-nums ${alert.badgeClass}`}
                >
                  {alert.count}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section
        aria-label="Appointment status filter tabs"
        className="bg-surface rounded-md border border-outline p-1.5 card-shadow overflow-x-auto"
      >
        <div
          role="tablist"
          aria-label="Filter appointments by status"
          className="flex items-center gap-1 min-w-max"
        >
          {statusTabs.map((tab) => {
            const selected = activeStatus === tab.id;
            const badgeClass = selected
              ? tab.badgeActive ?? "bg-on-primary/20"
              : tab.badgeInactive ?? "bg-surface-muted text-text-muted";
            return (
              <Link
                key={tab.id}
                href={appointmentsPageHref({
                  status: tab.id,
                  page: 1,
                  limit: pagination.limit,
                  search,
                })}
                role="tab"
                aria-selected={selected}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded font-label text-label-md transition-colors duration-state-change whitespace-nowrap ${
                  selected
                    ? "bg-primary text-on-primary"
                    : "text-text-muted hover:bg-surface-subtle hover:text-on-surface"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full font-label text-label-sm tabular-nums ${badgeClass}`}
                >
                  {tab.count}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section
        aria-label="Search appointments"
        className="bg-surface rounded-md border border-outline p-gutter-md card-shadow"
      >
        <form
          method="get"
          action="/appointments"
          className="flex flex-wrap items-center gap-gutter-sm"
        >
          {activeStatus && activeStatus !== "all" ? (
            <input type="hidden" name="status" value={activeStatus} />
          ) : null}
          <input type="hidden" name="limit" value={pagination.limit} />
          <div className="relative flex-1 min-w-[16rem]">
            <Search
              className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden
            />
            <input
              id="apt-search"
              name="search"
              type="search"
              defaultValue={search}
              placeholder="Search appointment ID, patient, doctor or phone…"
              className="w-full pl-9 pr-3 py-2 rounded border border-outline bg-surface-subtle text-body-sm text-on-surface placeholder:text-text-secondary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
          <button
            type="submit"
            className="px-gutter-md py-2 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors duration-state-change"
          >
            Search
          </button>
          {search ? (
            <Link
              href={appointmentsPageHref({
                status: activeStatus,
                page: 1,
                limit: pagination.limit,
              })}
              className="px-gutter-md py-2 rounded border border-outline bg-surface text-on-surface hover:bg-surface-subtle font-label text-label-md"
            >
              Clear
            </Link>
          ) : null}
        </form>
      </section>

      <section
        aria-label="All Appointments"
        className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
      >
        <div className="px-gutter-lg py-gutter-md border-b border-outline">
          <h2 className="font-headline text-headline-sm text-on-surface">
            All Appointments
          </h2>
          <p className="font-body text-body-sm text-text-muted mt-0.5">
            Patient consultation bookings and live schedule status.
          </p>
        </div>

        {visible.length === 0 ? (
          <div className="py-12 px-gutter-lg flex flex-col items-center justify-center text-center gap-3">
            <div className="w-16 h-16 rounded-full bg-primary-tint flex items-center justify-center text-primary">
              <CalendarCheck className="w-8 h-8" aria-hidden />
            </div>
            <h3 className="font-headline text-headline-sm text-on-surface">
              No appointments found.
            </h3>
            <p className="font-body text-body-sm text-text-muted max-w-sm">
              Try a different status tab or search term.
            </p>
            <Link
              href="/appointments"
              className="mt-1 px-gutter-md py-1.5 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors duration-state-change"
            >
              Reset filters
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-subtle border-b border-outline">
                  {[
                    "Appointment ID",
                    "Patient",
                    "Doctor",
                    "Appointment Date",
                    "Consultation Type",
                    "Fee",
                    "Payment",
                    "Status",
                    "Actions",
                  ].map((col, i) => (
                    <th
                      key={col}
                      scope="col"
                      className={`py-3 font-label text-label-md text-text-muted whitespace-nowrap ${
                        i === 0
                          ? "pl-gutter-lg pr-2.5"
                          : i === 8
                            ? "pl-2.5 pr-gutter-lg text-right"
                            : i === 5
                              ? "px-2.5 text-right"
                              : "px-2.5"
                      }`}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-outline">
                {visible.map((apt, index) => (
                  <AppointmentTableRow
                    key={apt.rowKey}
                    apt={apt}
                    menuOpen={openMenuId === apt.rowKey}
                    menuUp={index >= visible.length - 2}
                    onToggleMenu={() =>
                      setOpenMenuId((id) => (id === apt.rowKey ? null : apt.rowKey))
                    }
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="px-gutter-lg py-gutter-md border-t border-outline flex flex-wrap items-center justify-between gap-gutter-md bg-surface-subtle">
          <p className="font-body text-body-sm text-text-muted tabular-nums">
            Showing {rangeStart}–{rangeEnd} of{" "}
            {pagination.total.toLocaleString("en-IN")} appointments
          </p>
          <nav aria-label="Pagination" className="flex items-center gap-1">
            {pagination.page > 1 ? (
              <Link
                href={appointmentsPageHref({
                  status: activeStatus,
                  page: pagination.page - 1,
                  limit: pagination.limit,
                  search,
                })}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-outline bg-surface text-on-surface hover:bg-surface-subtle font-label text-label-md"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden />
                Previous
              </Link>
            ) : (
              <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-outline bg-surface text-text-muted font-label text-label-md opacity-50">
                <ChevronLeft className="w-4 h-4" aria-hidden />
                Previous
              </span>
            )}
            <span className="w-8 h-8 rounded bg-primary text-on-primary font-label text-label-md tabular-nums inline-flex items-center justify-center">
              {pagination.page}
            </span>
            {pagination.page < totalPages ? (
              <Link
                href={appointmentsPageHref({
                  status: activeStatus,
                  page: pagination.page + 1,
                  limit: pagination.limit,
                  search,
                })}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-outline bg-surface text-on-surface hover:bg-surface-subtle font-label text-label-md"
              >
                Next
                <ChevronRight className="w-4 h-4" aria-hidden />
              </Link>
            ) : (
              <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-outline bg-surface text-text-muted font-label text-label-md opacity-50">
                Next
                <ChevronRight className="w-4 h-4" aria-hidden />
              </span>
            )}
          </nav>
        </div>
      </section>
    </div>
  );
}

function appointmentsPageHref({
  status,
  page,
  limit,
  search,
}: {
  status: string;
  page: number;
  limit: number;
  search?: string;
}) {
  const q = new URLSearchParams();
  if (status && status !== "all") q.set("status", status);
  q.set("page", String(page));
  q.set("limit", String(limit));
  if (search?.trim()) q.set("search", search.trim());
  const qs = q.toString();
  return qs ? `/appointments?${qs}` : "/appointments";
}

function AppointmentTableRow({
  apt,
  menuOpen,
  menuUp,
  onToggleMenu,
}: {
  apt: AppointmentRow;
  menuOpen: boolean;
  menuUp: boolean;
  onToggleMenu: () => void;
}) {
  return (
    <tr className="hover:bg-surface-subtle transition-colors duration-state-change">
      <td className="pl-gutter-lg pr-2.5 py-3">
        <div className="flex flex-col">
          <span className="font-title text-title-md text-primary tabular-nums whitespace-nowrap">
            {apt.id}
          </span>
          <span className="font-label text-label-sm text-text-muted tabular-nums whitespace-nowrap">
            {apt.bookedOn}
          </span>
        </div>
      </td>
      <td className="px-2.5 py-3">
        <PersonCell
          initials={apt.patientInitials}
          avatarClass={apt.patientAvatarClass}
          name={apt.patientName}
          sub={apt.patientPhone}
          href={
            apt.customerUserId
              ? `/customers/${apt.customerUserId}`
              : undefined
          }
        />
      </td>
      <td className="px-2.5 py-3">
        <PersonCell
          initials={apt.doctorInitials}
          avatarClass="bg-secondary text-on-secondary"
          name={apt.doctorName}
          sub={apt.specialty}
          noBorder
          href={apt.doctorId ? `/doctors/${apt.doctorId}` : undefined}
        />
      </td>
      <td className="px-2.5 py-3">
        <div className="flex flex-col">
          <span className="font-body text-body-sm text-on-surface tabular-nums whitespace-nowrap">
            {apt.appointmentDate}
          </span>
          <span className="font-label text-label-sm text-text-muted tabular-nums whitespace-nowrap">
            {apt.appointmentTime}
          </span>
        </div>
      </td>
      <td className="px-2.5 py-3 whitespace-nowrap">
        <span className="inline-flex items-center gap-1.5 font-body text-body-sm text-on-surface">
          {apt.consultType === "Video" ? (
            <Video className="w-3.5 h-3.5 text-primary" aria-hidden />
          ) : (
            <Building2 className="w-3.5 h-3.5 text-secondary" aria-hidden />
          )}
          {apt.consultType}
        </span>
      </td>
      <td className="px-2.5 py-3 font-title text-title-md text-on-surface text-right tabular-nums whitespace-nowrap">
        {apt.fee}
      </td>
      <td className="px-2.5 py-3 whitespace-nowrap">
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ${apt.paymentClass}`}
        >
          {apt.paymentLabel}
        </span>
      </td>
      <td className="px-2.5 py-3 whitespace-nowrap">
        <span
          className={`inline-flex items-center px-2.5 py-1 rounded-full font-label text-label-sm whitespace-nowrap ${apt.statusClass}`}
        >
          {apt.statusLabel}
        </span>
      </td>
      <td className="pl-2.5 pr-gutter-lg py-3 text-right whitespace-nowrap">
        <div className="inline-flex items-center gap-1 relative">
          <Link
            href={`/appointments/${apt.rowKey}`}
            className="px-2 py-1 rounded text-primary hover:bg-primary-tint font-label text-label-md"
          >
            View Details
          </Link>
          <button
            type="button"
            aria-label={`More actions for ${apt.id}`}
            aria-expanded={menuOpen}
            onClick={onToggleMenu}
            className="w-7 h-7 rounded text-text-muted hover:bg-surface-muted inline-flex items-center justify-center"
          >
            <MoreVertical className="w-4 h-4" aria-hidden />
          </button>
          {menuOpen && (
            <div
              className={`absolute right-0 z-30 w-52 bg-surface rounded-md border border-outline card-shadow py-1 text-left ${
                menuUp ? "bottom-9" : "top-9"
              }`}
            >
              <Link
                href={`/appointments/${apt.rowKey}`}
                className="block w-full px-3 py-1.5 text-left font-body text-body-sm text-on-surface hover:bg-surface-subtle"
              >
                View Appointment Details
              </Link>
              {apt.customerUserId ? (
                <Link
                  href={`/customers/${apt.customerUserId}`}
                  className="block w-full px-3 py-1.5 text-left font-body text-body-sm text-on-surface hover:bg-surface-subtle"
                >
                  View Patient Profile
                </Link>
              ) : null}
              {apt.doctorId ? (
                <Link
                  href={`/doctors/${apt.doctorId}`}
                  className="block w-full px-3 py-1.5 text-left font-body text-body-sm text-on-surface hover:bg-surface-subtle"
                >
                  View Doctor Profile
                </Link>
              ) : null}
            </div>
          )}
        </div>
      </td>
    </tr>
  );
}

function PersonCell({
  initials,
  avatarClass,
  name,
  sub,
  noBorder,
  href,
}: {
  initials: string;
  avatarClass: string;
  name: string;
  sub: string;
  noBorder?: boolean;
  href?: string;
}) {
  const nameEl = href ? (
    <Link
      href={href}
      className="font-title text-title-md text-on-surface whitespace-nowrap hover:text-primary"
    >
      {name}
    </Link>
  ) : (
    <span className="font-title text-title-md text-on-surface whitespace-nowrap">
      {name}
    </span>
  );

  return (
    <div className="flex items-center gap-2.5">
      <div
        className={`w-8 h-8 rounded-full font-label text-label-sm flex items-center justify-center shrink-0 ${avatarClass} ${noBorder ? "" : "border border-outline"}`}
      >
        {initials}
      </div>
      <div className="flex flex-col">
        {nameEl}
        <span className="font-label text-label-sm text-text-muted whitespace-nowrap tabular-nums">
          {sub}
        </span>
      </div>
    </div>
  );
}

function KpiCard({
  label,
  value,
  icon,
  iconClass,
  footer,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
  iconClass: string;
  footer: React.ReactNode;
}) {
  return (
    <article className="bg-surface rounded-md border border-outline p-gutter-md card-shadow flex flex-col justify-between h-full">
      <div className="flex items-start justify-between gap-2">
        <p className="font-label text-label-md text-text-muted">{label}</p>
        <div
          className={`w-8 h-8 rounded flex items-center justify-center shrink-0 ${iconClass}`}
        >
          {icon}
        </div>
      </div>
      <p className="font-headline text-headline-lg text-on-surface tabular-nums mt-2">
        {value}
      </p>
      <div className="mt-2">{footer}</div>
    </article>
  );
}