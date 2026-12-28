"use client";

import {
  appointmentAlerts,
  appointmentIdToDetailSlug,
  appointmentStatusTabs,
  appointments,
  todayScheduleItems,
  type AppointmentRecord,
} from "@/lib/appointments-data";
import {
  Building2,
  CalendarCheck,
  CalendarClock,
  CheckCircle2,
  Clock,
  Download,
  MoreVertical,
  RefreshCw,
  Search,
  TrendingUp,
  Video,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

export function AppointmentsContent() {
  const [activeTab, setActiveTab] = useState("all");
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [cancelId, setCancelId] = useState("");

  const visible = useMemo(() => {
    if (activeTab === "all") return appointments;
    return appointments.filter((a) => a.filterStatus === activeTab);
  }, [activeTab]);

  return (
    <div className="flex flex-col gap-gutter-lg">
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
          value="1,248"
          icon={<CalendarCheck className="w-4 h-4" aria-hidden />}
          iconClass="bg-primary-tint text-primary"
          footer={
            <span className="inline-flex items-center gap-1 font-label text-label-md text-success">
              <TrendingUp className="w-3.5 h-3.5 shrink-0" aria-hidden />
              +11.2% this month
            </span>
          }
        />
        <KpiCard
          label="Pending"
          value="86"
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
          value="124"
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
          value="942"
          icon={<CheckCircle2 className="w-4 h-4" aria-hidden />}
          iconClass="bg-success-container text-success"
          footer={
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-success">
              <span className="w-1.5 h-1.5 rounded-full bg-success shrink-0" />
              75.5% completion
            </span>
          }
        />
        <KpiCard
          label="Cancelled"
          value="96"
          icon={<XCircle className="w-4 h-4" aria-hidden />}
          iconClass="bg-danger-container text-danger"
          footer={
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-text-muted">
              <span className="w-1.5 h-1.5 rounded-full bg-danger shrink-0" />
              7.7% of total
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
                Mon, 28 Dec 2026 consultation timeline
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-2.5 py-1 rounded bg-surface-subtle border border-outline font-label text-label-sm text-on-surface tabular-nums">
                Total: 42
              </span>
              <span className="px-2.5 py-1 rounded bg-info-container text-on-info-container font-label text-label-sm tabular-nums">
                Upcoming: 19
              </span>
              <span className="px-2.5 py-1 rounded bg-primary-tint text-primary font-label text-label-sm tabular-nums">
                In Progress: 6
              </span>
              <span className="px-2.5 py-1 rounded bg-success-container text-on-success-container font-label text-label-sm tabular-nums">
                Completed: 17
              </span>
            </div>
          </div>
          <ol className="relative border-l border-outline ml-2.5 flex flex-col gap-3.5">
            {todayScheduleItems.map((item) => (
              <li
                key={item.time + item.title}
                className="pl-5 relative flex flex-wrap items-center justify-between gap-2"
              >
                <span
                  className={`absolute -left-1.5 top-2 w-3 h-3 rounded-full border-2 border-surface ${item.dotClass}`}
                />
                <div className="flex items-center gap-3">
                  <span
                    className={`font-title text-title-md tabular-nums whitespace-nowrap ${item.timeClass}`}
                  >
                    {item.time}
                  </span>
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-on-surface">
                      {item.title}
                    </span>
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
            {appointmentAlerts.map((alert) => (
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
          {appointmentStatusTabs.map((tab) => {
            const selected = activeTab === tab.id;
            const badgeClass = selected
              ? "bg-on-primary/20"
              : "badgeInactive" in tab
                ? tab.badgeInactive
                : "bg-surface-muted text-text-muted";
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded font-label text-label-md transition-colors duration-state-change ${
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
              </button>
            );
          })}
        </div>
      </section>

      <section
        aria-label="Search and filter appointments"
        className="bg-surface rounded-md border border-outline p-gutter-md card-shadow flex flex-col gap-gutter-sm"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-sm items-end">
          <FilterField id="apt-search" label="Search" className="lg:col-span-4">
            <div className="relative">
              <Search
                className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden
              />
              <input
                id="apt-search"
                type="search"
                placeholder="Search appointment ID, patient name, doctor name or phone number..."
                className="w-full pl-9 pr-3 py-2 rounded border border-outline bg-surface-subtle text-body-sm text-on-surface placeholder:text-text-secondary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
          </FilterField>
          <FilterSelect
            id="filter-apt-date"
            label="Appointment Date"
            className="lg:col-span-2"
            options={[
              "All Dates",
              "Today (28 Dec)",
              "Tomorrow (29 Dec)",
              "This Week",
            ]}
          />
          <FilterSelect
            id="filter-apt-status"
            label="Appointment Status"
            className="lg:col-span-2"
            options={[
              "All Statuses",
              "Pending",
              "Confirmed",
              "Checked In",
              "In Progress",
              "Completed",
              "Cancelled",
              "No Show",
            ]}
          />
          <FilterSelect
            id="filter-apt-doctor"
            label="Doctor"
            className="lg:col-span-2"
            options={[
              "All Doctors",
              "Dr. Anjali Menon",
              "Dr. Vikram Nair",
              "Dr. Priya Sharma",
              "Dr. Rajesh Iyer",
            ]}
          />
          <FilterSelect
            id="filter-apt-specialty"
            label="Specialty"
            className="lg:col-span-2"
            options={[
              "All Specialties",
              "General Physician",
              "Cardiology",
              "Dermatology",
              "Pediatrics",
            ]}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-2 border-t border-outline">
          <div className="flex flex-wrap items-center gap-gutter-md">
            <InlineLabeledSelect
              id="filter-apt-type"
              label="Consultation Type:"
              options={["All", "In-Clinic", "Video"]}
            />
            <InlineLabeledSelect
              id="filter-apt-payment"
              label="Payment Status:"
              options={["All", "Paid", "Pending", "Failed", "Refunded"]}
            />
            <InlineLabeledSelect
              id="filter-apt-city"
              label="City:"
              options={["All Cities", "Kochi", "Bengaluru", "Chennai", "Kozhikode"]}
            />
          </div>
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              className="px-gutter-md py-1.5 rounded border border-outline bg-surface text-text-muted hover:bg-surface-subtle hover:text-on-surface font-label text-label-md transition-colors duration-state-change"
            >
              Reset
            </button>
            <button
              type="button"
              className="px-gutter-md py-1.5 rounded bg-secondary text-on-secondary hover:bg-primary font-label text-label-md transition-colors duration-state-change"
            >
              Apply Filters
            </button>
          </div>
        </div>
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
            Patient consultation bookings, payment verification and live
            schedule status.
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
              Try adjusting date or status filters.
            </p>
            <button
              type="button"
              className="mt-1 px-gutter-md py-1.5 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors duration-state-change"
            >
              Reset Filters
            </button>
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
                  <AppointmentRow
                    key={apt.id}
                    apt={apt}
                    menuOpen={openMenuId === apt.id}
                    menuUp={index >= visible.length - 2}
                    onToggleMenu={() =>
                      setOpenMenuId((id) => (id === apt.id ? null : apt.id))
                    }
                    onCancel={() => {
                      setCancelId(apt.id);
                      setCancelOpen(true);
                      setOpenMenuId(null);
                    }}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="px-gutter-lg py-gutter-md border-t border-outline flex flex-wrap items-center justify-between gap-gutter-md bg-surface-subtle">
          <div className="flex items-center gap-gutter-md">
            <p className="font-body text-body-sm text-text-muted tabular-nums">
              Showing 1–10 of 1,248 appointments
            </p>
            <div className="flex items-center gap-2">
              <label
                htmlFor="apt-rows-per-page"
                className="font-label text-label-md text-text-muted"
              >
                Rows per page:
              </label>
              <select
                id="apt-rows-per-page"
                defaultValue="10"
                className="py-1 pl-2.5 pr-7 rounded border border-outline bg-surface text-body-sm text-on-surface focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary"
              >
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
                <option value="100">100</option>
              </select>
            </div>
          </div>
          <nav aria-label="Pagination" className="flex items-center gap-1">
            <button
              type="button"
              disabled
              className="px-2.5 py-1.5 rounded border border-outline bg-surface text-text-muted opacity-50 cursor-not-allowed font-label text-label-md"
            >
              Previous
            </button>
            <button
              type="button"
              aria-current="page"
              className="w-8 h-8 rounded bg-primary text-on-primary font-label text-label-md tabular-nums"
            >
              1
            </button>
            {[2, 3].map((n) => (
              <button
                key={n}
                type="button"
                className="w-8 h-8 rounded border border-outline bg-surface text-on-surface hover:bg-surface-muted font-label text-label-md tabular-nums"
              >
                {n}
              </button>
            ))}
            <span className="px-1.5 text-text-muted font-label text-label-md">
              ...
            </span>
            <button
              type="button"
              className="w-8 h-8 rounded border border-outline bg-surface text-on-surface hover:bg-surface-muted font-label text-label-md tabular-nums"
            >
              125
            </button>
            <button
              type="button"
              className="px-2.5 py-1.5 rounded border border-outline bg-surface text-on-surface hover:bg-surface-muted font-label text-label-md"
            >
              Next
            </button>
          </nav>
        </div>
      </section>

      {cancelOpen && (
        <div
          role="dialog"
          aria-modal
          className="fixed inset-0 z-50 bg-on-background/40 flex items-center justify-center p-gutter-md"
          onClick={() => setCancelOpen(false)}
        >
          <div
            className="bg-surface rounded-md border border-outline card-shadow w-full max-w-md p-gutter-lg flex flex-col gap-gutter-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h3 className="font-headline text-headline-sm text-on-surface">
                Cancel {cancelId}?
              </h3>
              <p className="font-body text-body-sm text-text-muted mt-1">
                This will cancel the appointment and notify the patient and
                doctor. Paid appointments may trigger an automatic refund.
              </p>
            </div>
            <div className="flex flex-col gap-1">
              <label
                htmlFor="cancel-reason"
                className="font-label text-label-md text-on-surface"
              >
                Cancellation reason <span className="text-danger">*</span>
              </label>
              <textarea
                id="cancel-reason"
                rows={3}
                placeholder="Enter reason for cancellation..."
                className="w-full rounded border border-outline bg-surface-subtle p-2.5 text-body-sm text-on-surface placeholder:text-text-secondary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="flex items-center justify-end gap-gutter-sm pt-2 border-t border-outline">
              <button
                type="button"
                onClick={() => setCancelOpen(false)}
                className="px-gutter-md py-1.5 rounded border border-outline bg-surface text-on-surface hover:bg-surface-subtle font-label text-label-md"
              >
                Keep Appointment
              </button>
              <button
                type="button"
                onClick={() => setCancelOpen(false)}
                className="px-gutter-md py-1.5 rounded bg-danger text-on-primary hover:opacity-90 font-label text-label-md"
              >
                Confirm Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function AppointmentRow({
  apt,
  menuOpen,
  menuUp,
  onToggleMenu,
  onCancel,
}: {
  apt: AppointmentRecord;
  menuOpen: boolean;
  menuUp: boolean;
  onToggleMenu: () => void;
  onCancel: () => void;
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
        />
      </td>
      <td className="px-2.5 py-3">
        <PersonCell
          initials={apt.doctorInitials}
          avatarClass="bg-secondary text-on-secondary"
          name={apt.doctorName}
          sub={apt.specialty}
          noBorder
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
            href={`/appointments/${appointmentIdToDetailSlug(apt.id)}`}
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
              <RowMenuItem>View Appointment Details</RowMenuItem>
              <RowMenuItem>View Patient Profile</RowMenuItem>
              {apt.doctorSlug ? (
                <Link
                  href={`/doctors/${apt.doctorSlug}`}
                  className="block w-full px-3 py-1.5 text-left font-body text-body-sm text-on-surface hover:bg-surface-subtle"
                >
                  View Doctor Profile
                </Link>
              ) : (
                <RowMenuItem>View Doctor Profile</RowMenuItem>
              )}
              {apt.showReschedule && (
                <RowMenuItem>Reschedule Appointment</RowMenuItem>
              )}
              {apt.showNoShow && (
                <RowMenuItem>Mark No Show</RowMenuItem>
              )}
              {apt.cancelable && (
                <RowMenuItem
                  className="text-danger hover:bg-danger-container/60"
                  onClick={onCancel}
                >
                  Cancel Appointment
                </RowMenuItem>
              )}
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
}: {
  initials: string;
  avatarClass: string;
  name: string;
  sub: string;
  noBorder?: boolean;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <div
        className={`w-8 h-8 rounded-full font-label text-label-sm flex items-center justify-center shrink-0 ${avatarClass} ${noBorder ? "" : "border border-outline"}`}
      >
        {initials}
      </div>
      <div className="flex flex-col">
        <span className="font-title text-title-md text-on-surface whitespace-nowrap">
          {name}
        </span>
        <span className="font-label text-label-sm text-text-muted whitespace-nowrap tabular-nums">
          {sub}
        </span>
      </div>
    </div>
  );
}

function RowMenuItem({
  children,
  className = "",
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full px-3 py-1.5 text-left font-body text-body-sm text-on-surface hover:bg-surface-subtle ${className}`}
    >
      {children}
    </button>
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

function FilterField({
  id,
  label,
  className,
  children,
}: {
  id: string;
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`flex flex-col gap-1 ${className ?? ""}`}>
      <label htmlFor={id} className="font-label text-label-md text-text-muted">
        {label}
      </label>
      {children}
    </div>
  );
}

function FilterSelect({
  id,
  label,
  options,
  className,
}: {
  id: string;
  label: string;
  options: string[];
  className?: string;
}) {
  return (
    <FilterField id={id} label={label} className={className}>
      <select
        id={id}
        className="w-full py-2 pl-3 pr-8 rounded border border-outline bg-surface-subtle text-body-sm text-on-surface focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary"
      >
        {options.map((opt) => (
          <option key={opt}>{opt}</option>
        ))}
      </select>
    </FilterField>
  );
}

function InlineLabeledSelect({
  id,
  label,
  options,
}: {
  id: string;
  label: string;
  options: string[];
}) {
  return (
    <div className="flex items-center gap-2">
      <label htmlFor={id} className="font-label text-label-md text-text-muted">
        {label}
      </label>
      <select
        id={id}
        className="py-1.5 pl-3 pr-8 rounded border border-outline bg-surface-subtle text-body-sm text-on-surface focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary"
      >
        {options.map((opt) => (
          <option key={opt}>{opt}</option>
        ))}
      </select>
    </div>
  );
}