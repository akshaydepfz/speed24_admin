"use client";

import {
  doctorStatusTabs,
  doctors,
  type DoctorRecord,
} from "@/lib/doctors-data";
import { doctorIdToDetailSlug } from "@/lib/doctor-detail-data";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  MoreVertical,
  RefreshCw,
  Search,
  Stethoscope,
  TrendingUp,
  XCircle,
} from "lucide-react";
import { useMemo, useState } from "react";

export function DoctorsContent() {
  const [activeTab, setActiveTab] = useState("all");
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmLabel, setConfirmLabel] = useState("");

  const visible = useMemo(() => {
    if (activeTab === "all") return doctors;
    return doctors.filter((d) => d.filterStatus === activeTab);
  }, [activeTab]);

  return (
    <div className="flex flex-col gap-gutter-lg">
      <section
        aria-label="Page actions"
        className="flex flex-wrap items-center justify-between gap-gutter-md"
      >
        <p className="font-body text-body-md text-text-muted">
          Manage registered doctors, verify medical credentials and monitor
          consultation services.
        </p>
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            aria-label="Refresh doctors"
            className="inline-flex items-center justify-center w-9 h-9 rounded bg-surface border border-outline text-text-muted hover:bg-surface-subtle hover:text-primary transition-colors duration-state-change card-shadow"
          >
            <RefreshCw className="w-4 h-4" aria-hidden />
          </button>
          <button
            type="button"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors duration-state-change card-shadow whitespace-nowrap"
          >
            <Download className="w-4 h-4" aria-hidden />
            Export Doctors
          </button>
        </div>
      </section>

      <section
        aria-label="Doctor Statistics"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-stretch"
      >
        <KpiCard
          label="Total Doctors"
          value="186"
          icon={<Stethoscope className="w-4 h-4" aria-hidden />}
          iconClass="bg-primary-tint text-primary"
          footer={
            <span className="inline-flex items-center gap-1 font-label text-label-md text-success">
              <TrendingUp className="w-3.5 h-3.5 shrink-0" aria-hidden />
              +9 this month
            </span>
          }
        />
        <KpiCard
          label="Approved Doctors"
          value="142"
          icon={<BadgeCheck className="w-4 h-4" aria-hidden />}
          iconClass="bg-success-container text-success"
          footer={
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-success">
              <span className="w-1.5 h-1.5 rounded-full bg-success shrink-0" />
              76.3% verified
            </span>
          }
        />
        <KpiCard
          label="Pending Review"
          value="24"
          icon={<Clock className="w-4 h-4" aria-hidden />}
          iconClass="bg-warning-container text-warning"
          footer={
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-warning">
              <span className="w-1.5 h-1.5 rounded-full bg-warning shrink-0" />
              Needs review
            </span>
          }
        />
        <KpiCard
          label="Rejected"
          value="8"
          icon={<XCircle className="w-4 h-4" aria-hidden />}
          iconClass="bg-danger-container text-danger"
          footer={
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-text-muted">
              <span className="w-1.5 h-1.5 rounded-full bg-danger shrink-0" />
              4.3% of total
            </span>
          }
        />
        <KpiCard
          label="Currently Active"
          value="118"
          icon={<Activity className="w-4 h-4" aria-hidden />}
          iconClass="bg-accent-tint text-secondary"
          footer={
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-secondary">
              <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
              Accepting consults
            </span>
          }
        />
      </section>

      <section
        aria-label="Doctor status filter tabs"
        className="bg-surface rounded-md border border-outline p-1.5 card-shadow overflow-x-auto"
      >
        <div
          role="tablist"
          aria-label="Filter doctors by registration status"
          className="flex items-center gap-1 min-w-max"
        >
          {doctorStatusTabs.map((tab) => {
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
        aria-label="Search and filter doctors"
        className="bg-surface rounded-md border border-outline p-gutter-md card-shadow flex flex-col gap-gutter-sm"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-sm items-end">
          <FilterField id="doctor-search" label="Search" className="lg:col-span-4">
            <div className="relative">
              <Search
                className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden
              />
              <input
                id="doctor-search"
                type="search"
                placeholder="Search doctor name, phone number, email or registration number..."
                className="w-full pl-9 pr-3 py-2 rounded border border-outline bg-surface-subtle text-body-sm text-on-surface placeholder:text-text-secondary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
          </FilterField>
          <FilterSelect
            id="filter-doc-status"
            label="Registration Status"
            className="lg:col-span-2"
            options={[
              "All Statuses",
              "Approved",
              "Pending Verification",
              "Rejected",
              "Draft",
            ]}
          />
          <FilterSelect
            id="filter-specialty"
            label="Medical Specialty"
            className="lg:col-span-2"
            options={[
              "All Specialties",
              "Cardiology",
              "General Medicine",
              "Pediatrics",
              "Dermatology",
              "Orthopedics",
            ]}
          />
          <FilterSelect
            id="filter-doc-city"
            label="City"
            className="lg:col-span-2"
            options={[
              "All Cities",
              "Kochi",
              "Bengaluru",
              "Chennai",
              "Kozhikode",
              "Hyderabad",
            ]}
          />
          <FilterSelect
            id="filter-consult-type"
            label="Consultation Type"
            className="lg:col-span-2"
            options={["All Types", "In-Clinic", "Video", "Both"]}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-2 border-t border-outline">
          <div className="flex flex-wrap items-center gap-gutter-md">
            <div className="flex items-center gap-2">
              <label
                htmlFor="filter-availability"
                className="font-label text-label-md text-text-muted"
              >
                Availability:
              </label>
              <select
                id="filter-availability"
                className="py-1.5 pl-3 pr-8 rounded border border-outline bg-surface-subtle text-body-sm text-on-surface focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary"
              >
                <option>All</option>
                <option>Available</option>
                <option>Unavailable</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <label
                htmlFor="filter-doc-date"
                className="font-label text-label-md text-text-muted"
              >
                Registration Date:
              </label>
              <select
                id="filter-doc-date"
                className="py-1.5 pl-3 pr-8 rounded border border-outline bg-surface-subtle text-body-sm text-on-surface focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary"
              >
                <option>All Time</option>
                <option>Today</option>
                <option>This Week</option>
                <option>This Month</option>
              </select>
            </div>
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
        aria-label="All Registered Doctors"
        className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
      >
        <div className="px-gutter-lg py-gutter-md border-b border-outline">
          <h2 className="font-headline text-headline-sm text-on-surface">
            All Registered Doctors
          </h2>
          <p className="font-body text-body-sm text-text-muted mt-0.5">
            Verified medical practitioners, council registrations and consultation
            availability.
          </p>
        </div>

        {visible.length === 0 ? (
          <div className="p-gutter-2xl flex flex-col items-center justify-center text-center">
            <div className="w-14 h-14 rounded-full bg-primary-tint text-primary flex items-center justify-center mb-3">
              <Stethoscope className="w-7 h-7" aria-hidden />
            </div>
            <h3 className="font-headline text-headline-sm text-on-surface">
              No doctors found.
            </h3>
            <p className="font-body text-body-sm text-text-muted mt-1">
              Try changing your search or filters.
            </p>
            <button
              type="button"
              onClick={() => setActiveTab("all")}
              className="mt-4 px-gutter-md py-2 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors duration-state-change"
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
                    "Doctor",
                    "Specialty",
                    "Medical Registration",
                    "Contact",
                    "Location",
                    "Fee",
                    "Consult Type",
                    "Registration",
                    "Account",
                    "Actions",
                  ].map((col, i) => (
                    <th
                      key={col}
                      scope="col"
                      className={`py-3 font-label text-label-md text-text-muted whitespace-nowrap ${
                        i === 0
                          ? "pl-gutter-lg pr-2.5"
                          : i === 9
                            ? "pl-2.5 pr-gutter-lg text-right"
                            : "px-2.5"
                      }`}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-outline">
                {visible.map((doctor, index) => (
                  <DoctorRow
                    key={doctor.id}
                    doctor={doctor}
                    menuOpen={openMenuId === doctor.id}
                    menuUp={index >= visible.length - 2}
                    onToggleMenu={() =>
                      setOpenMenuId((id) =>
                        id === doctor.id ? null : doctor.id,
                      )
                    }
                    onConfirm={(label) => {
                      setConfirmLabel(label);
                      setConfirmOpen(true);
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
              Showing 1–10 of 186 doctors.
            </p>
            <div className="flex items-center gap-1.5">
              <label
                htmlFor="doctors-rows-per-page"
                className="font-label text-label-md text-text-muted"
              >
                Rows:
              </label>
              <select
                id="doctors-rows-per-page"
                defaultValue="10"
                className="py-1 pl-2 pr-7 rounded border border-outline bg-surface text-label-md text-on-surface focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary"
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
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-outline bg-surface text-text-muted font-label text-label-md disabled:opacity-50"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden />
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
                className="w-8 h-8 rounded border border-outline bg-surface text-on-surface hover:bg-surface-subtle font-label text-label-md tabular-nums"
              >
                {n}
              </button>
            ))}
            <span className="px-1.5 font-label text-label-md text-text-muted">
              ...
            </span>
            <button
              type="button"
              className="w-8 h-8 rounded border border-outline bg-surface text-on-surface hover:bg-surface-subtle font-label text-label-md tabular-nums"
            >
              19
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-outline bg-surface text-on-surface hover:bg-surface-subtle font-label text-label-md"
            >
              Next
              <ChevronRight className="w-4 h-4" aria-hidden />
            </button>
          </nav>
        </div>
      </section>

      {confirmOpen && (
        <div
          role="dialog"
          aria-modal
          className="fixed inset-0 z-50 bg-on-surface/40 flex items-center justify-center p-gutter-md"
          onClick={() => setConfirmOpen(false)}
        >
          <div
            className="bg-surface rounded-md border border-outline card-shadow max-w-md w-full p-gutter-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-gutter-sm">
              <div className="w-10 h-10 rounded-full bg-danger-container text-danger flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" aria-hidden />
              </div>
              <div>
                <h3 className="font-headline text-headline-sm text-on-surface">
                  {confirmLabel}?
                </h3>
                <p className="font-body text-body-sm text-text-muted mt-1">
                  This will update the doctor&apos;s registration or account
                  access immediately and send an automated notification.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-gutter-sm mt-gutter-lg">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="px-gutter-md py-2 rounded border border-outline bg-surface text-on-surface hover:bg-surface-subtle font-label text-label-md"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="px-gutter-md py-2 rounded bg-danger text-on-primary hover:opacity-90 font-label text-label-md"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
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

function DoctorRow({
  doctor,
  menuOpen,
  menuUp,
  onToggleMenu,
  onConfirm,
}: {
  doctor: DoctorRecord;
  menuOpen: boolean;
  menuUp: boolean;
  onToggleMenu: () => void;
  onConfirm: (label: string) => void;
}) {
  const showAppointments =
    !doctor.rejected && doctor.filterStatus !== "draft";
  const showDisable =
    !doctor.pendingReview &&
    !doctor.rejected &&
    !doctor.accountDisabled &&
    doctor.filterStatus !== "draft";
  const showEnable =
    doctor.accountDisabled &&
    doctor.filterStatus === "disabled" &&
    !doctor.rejected;

  return (
    <tr className="hover:bg-surface-subtle transition-colors duration-state-change">
      <td className="pl-gutter-lg pr-2.5 py-3">
        <div className="flex items-center gap-2.5">
          <div
            className={`w-9 h-9 rounded-full font-label text-label-md flex items-center justify-center shrink-0 border border-outline ${doctor.avatarClass}`}
          >
            {doctor.initials}
          </div>
          <div className="flex flex-col">
            <span className="font-title text-title-md text-on-surface whitespace-nowrap">
              {doctor.name}
            </span>
            <span className="font-label text-label-md text-primary tabular-nums whitespace-nowrap">
              {doctor.id}
            </span>
          </div>
        </div>
      </td>
      <td className="px-2.5 py-3 font-body text-body-sm text-on-surface whitespace-nowrap">
        {doctor.specialty}
      </td>
      <td className="px-2.5 py-3">
        <div className="flex flex-col">
          <span className="font-body text-body-sm text-on-surface tabular-nums whitespace-nowrap">
            {doctor.regNumber}
          </span>
          <span className="font-label text-label-md text-text-muted whitespace-nowrap">
            {doctor.council}
          </span>
        </div>
      </td>
      <td className="px-2.5 py-3">
        <div className="flex flex-col">
          <span className="font-body text-body-sm text-on-surface tabular-nums whitespace-nowrap">
            {doctor.phone}
          </span>
          <span className="font-label text-label-md text-text-muted whitespace-nowrap">
            {doctor.email}
          </span>
        </div>
      </td>
      <td className="px-2.5 py-3">
        <div className="flex flex-col">
          <span className="font-body text-body-sm text-on-surface whitespace-nowrap">
            {doctor.city}
          </span>
          <span className="font-label text-label-md text-text-muted whitespace-nowrap">
            {doctor.state}
          </span>
        </div>
      </td>
      <td className="px-2.5 py-3 font-title text-title-md text-on-surface tabular-nums whitespace-nowrap">
        {doctor.fee}
      </td>
      <td className="px-2.5 py-3 font-body text-body-sm text-on-surface whitespace-nowrap">
        {doctor.consultType}
      </td>
      <td className="px-2.5 py-3 whitespace-nowrap">
        <span
          className={`inline-flex items-center px-2.5 py-1 rounded-full font-label text-label-md whitespace-nowrap ${doctor.registrationClass}`}
        >
          {doctor.registrationLabel}
        </span>
      </td>
      <td className="px-2.5 py-3 whitespace-nowrap">
        <span
          className={`inline-flex items-center gap-1.5 font-label text-label-md ${doctor.accountClass}`}
        >
          <span className={`w-2 h-2 rounded-full ${doctor.accountDotClass}`} />
          {doctor.accountLabel}
        </span>
      </td>
      <td className="pl-2.5 pr-gutter-lg py-3 text-right whitespace-nowrap">
        <div className="inline-flex items-center gap-1 relative">
          <Link
            href={`/doctors/${doctorIdToDetailSlug(doctor.id)}`}
            className="px-2 py-1 rounded text-primary hover:bg-primary-tint font-label text-label-md"
          >
            View Details
          </Link>
          <button
            type="button"
            aria-label={`More actions for ${doctor.name}`}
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
              {doctor.pendingReview && (
                <>
                  <RowMenuItem className="font-label text-label-md text-primary bg-primary-tint/50 hover:bg-primary-tint">
                    Review Application
                  </RowMenuItem>
                  <RowMenuItem className="text-success hover:bg-success-container/60">
                    Approve
                  </RowMenuItem>
                  <RowMenuItem
                    className="text-danger hover:bg-danger-container/60"
                    onClick={() => onConfirm(`Reject ${doctor.name}`)}
                  >
                    Reject
                  </RowMenuItem>
                  <div className="my-1 border-t border-outline" />
                </>
              )}
              <RowMenuItem>View Doctor Details</RowMenuItem>
              <RowMenuItem>Review Documents</RowMenuItem>
              {showAppointments && <RowMenuItem>View Appointments</RowMenuItem>}
              {showDisable && (
                <RowMenuItem
                  className="text-danger hover:bg-danger-container/60"
                  onClick={() => onConfirm(`Disable ${doctor.name}`)}
                >
                  Disable Account
                </RowMenuItem>
              )}
              {showEnable && (
                <RowMenuItem className="text-success hover:bg-success-container/60">
                  Enable Account
                </RowMenuItem>
              )}
            </div>
          )}
        </div>
      </td>
    </tr>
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