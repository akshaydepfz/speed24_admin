"use client";

import {
  deliveryPartners,
  partnerIdToDetailSlug,
  partnerStatusTabs,
  type DeliveryPartnerRecord,
} from "@/lib/delivery-partners-data";
import { orderIdToDetailSlug } from "@/lib/medicine-order-detail-data";
import {
  Activity,
  AlertTriangle,
  BadgeCheck,
  Bike,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  MoreVertical,
  Navigation,
  Radio,
  RefreshCw,
  Search,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

export function DeliveryPartnersContent() {
  const [activeTab, setActiveTab] = useState("all");
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmLabel, setConfirmLabel] = useState("");

  const visible = useMemo(() => {
    if (activeTab === "all") return deliveryPartners;
    return deliveryPartners.filter((p) => p.filterStatus === activeTab);
  }, [activeTab]);

  return (
    <div className="flex flex-col gap-gutter-lg">
      <section
        aria-label="Page actions"
        className="flex flex-wrap items-center justify-between gap-gutter-md"
      >
        <p className="font-body text-body-md text-text-muted">
          Manage delivery personnel, review registrations and monitor delivery
          operations.
        </p>
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            aria-label="Refresh delivery partners"
            className="inline-flex items-center justify-center w-9 h-9 rounded bg-surface border border-outline text-text-muted hover:bg-surface-subtle hover:text-primary transition-colors duration-state-change card-shadow"
          >
            <RefreshCw className="w-4 h-4" aria-hidden />
          </button>
          <button
            type="button"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors duration-state-change card-shadow whitespace-nowrap"
          >
            <Download className="w-4 h-4" aria-hidden />
            Export Partners
          </button>
        </div>
      </section>

      <section
        aria-label="Delivery Partner Statistics"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-stretch"
      >
        <KpiCard
          label="Total Partners"
          value="186"
          icon={<Bike className="w-4 h-4" aria-hidden />}
          iconClass="bg-primary-tint text-primary"
          footer={
            <span className="inline-flex items-center gap-1 font-label text-label-md text-success">
              <TrendingUp className="w-3.5 h-3.5 shrink-0" aria-hidden />
              +14 this month
            </span>
          }
        />
        <KpiCard
          label="Approved Partners"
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
          label="Pending Verification"
          value="18"
          icon={<Clock className="w-4 h-4" aria-hidden />}
          iconClass="bg-warning-container text-warning"
          footer={
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-warning">
              <span className="w-1.5 h-1.5 rounded-full bg-warning shrink-0" />
              Awaiting KYC
            </span>
          }
        />
        <KpiCard
          label="Currently Online"
          value="48"
          icon={<Radio className="w-4 h-4" aria-hidden />}
          iconClass="bg-accent-tint text-secondary"
          footer={
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-secondary">
              <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
              Active shift
            </span>
          }
        />
        <KpiCard
          label="Currently Delivering"
          value="32"
          icon={<Navigation className="w-4 h-4" aria-hidden />}
          iconClass="bg-info-container text-info"
          footer={
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-info">
              <span className="w-1.5 h-1.5 rounded-full bg-info shrink-0" />
              66.7% utilization
            </span>
          }
        />
      </section>

      <section
        aria-label="Delivery Operations"
        className="bg-surface rounded-md border border-outline p-gutter-md card-shadow flex flex-col gap-gutter-sm"
      >
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <div className="w-8 h-8 rounded bg-primary-tint text-primary flex items-center justify-center shrink-0">
              <Activity className="w-4 h-4" aria-hidden />
            </div>
            <div>
              <h2 className="font-headline text-headline-sm text-on-surface">
                Delivery Operations
              </h2>
              <p className="font-body text-body-sm text-text-muted">
                Live fleet distribution across 142 approved delivery partners
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-lg">
            <FleetStat
              dotClass="bg-primary"
              label="Online Partners:"
              value="48"
            />
            <FleetStat
              dotClass="bg-secondary"
              label="Currently Delivering:"
              value="32"
            />
            <FleetStat
              dotClass="bg-accent"
              label="Available Partners:"
              value="16"
            />
            <FleetStat
              dotClass="bg-outline-strong"
              label="Offline Partners:"
              value="94"
            />
          </div>
        </div>
        <div
          className="w-full h-3 rounded-full bg-surface-muted overflow-hidden flex"
          role="img"
          aria-label="Fleet status: 32 delivering, 16 available online, 94 offline"
        >
          <div className="h-full bg-primary" style={{ width: "22.5%" }} />
          <div className="h-full bg-accent" style={{ width: "11.3%" }} />
          <div className="h-full bg-outline-strong" style={{ width: "66.2%" }} />
        </div>
      </section>

      <section
        aria-label="Partner status filter tabs"
        className="bg-surface rounded-md border border-outline px-gutter-md pt-1 card-shadow overflow-x-auto"
      >
        <div
          role="tablist"
          aria-label="Filter delivery partners by registration status"
          className="flex items-center gap-gutter-lg min-w-max border-b border-outline"
        >
          {partnerStatusTabs.map((tab) => {
            const selected = activeTab === tab.id;
            const badgeClass = selected
              ? "bg-primary-tint text-primary"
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
                className={`inline-flex items-center gap-2 py-3 border-b-2 font-label text-label-lg transition-colors duration-state-change ${
                  selected
                    ? "border-primary text-primary"
                    : "border-transparent text-text-muted hover:text-on-surface"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`px-2 py-0.5 rounded-full font-label text-label-sm tabular-nums ${badgeClass}`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section
        aria-label="Search and filter delivery partners"
        className="bg-surface rounded-md border border-outline p-gutter-md card-shadow flex flex-col gap-gutter-sm"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-sm items-end">
          <FilterField id="partner-search" label="Search" className="lg:col-span-4">
            <div className="relative">
              <Search
                className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden
              />
              <input
                id="partner-search"
                type="search"
                placeholder="Search by partner name, phone number or partner ID..."
                className="w-full pl-9 pr-3 py-2 rounded border border-outline bg-surface-subtle text-body-sm text-on-surface placeholder:text-text-secondary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
          </FilterField>
          <FilterSelect
            id="filter-reg-status"
            label="Registration Status"
            className="lg:col-span-2"
            options={[
              "All Statuses",
              "Approved",
              "Pending Review",
              "Rejected",
              "Draft",
            ]}
          />
          <FilterSelect
            id="filter-online-status"
            label="Online Status"
            className="lg:col-span-2"
            options={["All", "Online", "Offline"]}
          />
          <FilterSelect
            id="filter-account-status"
            label="Account Status"
            className="lg:col-span-2"
            options={["All", "Active", "Disabled"]}
          />
          <FilterSelect
            id="filter-partner-city"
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
        </div>
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-2 border-t border-outline">
          <div className="flex flex-wrap items-center gap-gutter-md">
            <div className="flex items-center gap-2">
              <label
                htmlFor="filter-vehicle-type"
                className="font-label text-label-md text-text-muted"
              >
                Vehicle Type:
              </label>
              <select
                id="filter-vehicle-type"
                className="py-1.5 pl-3 pr-8 rounded border border-outline bg-surface-subtle text-body-sm text-on-surface focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary"
              >
                <option>All Vehicles</option>
                <option>Two-Wheeler</option>
                <option>Electric Scooter</option>
                <option>Scooter</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <label
                htmlFor="filter-reg-date"
                className="font-label text-label-md text-text-muted"
              >
                Registration Date:
              </label>
              <select
                id="filter-reg-date"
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
        aria-label="All Delivery Partners"
        className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
      >
        <div className="px-gutter-lg py-gutter-md border-b border-outline">
          <h2 className="font-headline text-headline-sm text-on-surface">
            All Delivery Partners
          </h2>
          <p className="font-body text-body-sm text-text-muted mt-0.5">
            Verified delivery riders, KYC status, live shift availability and
            active order assignments.
          </p>
        </div>

        {visible.length === 0 ? (
          <div className="py-12 px-gutter-lg flex flex-col items-center justify-center text-center gap-3">
            <div className="w-16 h-16 rounded-full bg-primary-tint flex items-center justify-center text-primary">
              <Bike className="w-9 h-9" aria-hidden />
            </div>
            <h3 className="font-headline text-headline-sm text-on-surface">
              No partners found
            </h3>
            <p className="font-body text-body-sm text-text-muted max-w-sm">
              Try adjusting your search or filters.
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
                    "Partner",
                    "Contact",
                    "Location",
                    "Vehicle",
                    "Registration Date",
                    "Verification Status",
                    "Account",
                    "Availability",
                    "Active Delivery",
                    "Completed",
                    "Actions",
                  ].map((col, i) => (
                    <th
                      key={col}
                      scope="col"
                      className={`py-3 font-label text-label-md text-text-muted whitespace-nowrap ${
                        i === 0
                          ? "pl-gutter-lg pr-2.5"
                          : i === 10
                            ? "pl-2.5 pr-gutter-lg text-right"
                            : i === 9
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
                {visible.map((partner, index) => (
                  <PartnerRow
                    key={partner.id}
                    partner={partner}
                    menuOpen={openMenuId === partner.id}
                    menuUp={index >= visible.length - 2}
                    onToggleMenu={() =>
                      setOpenMenuId((id) =>
                        id === partner.id ? null : partner.id,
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
              Showing 1–10 of 186 partners
            </p>
            <div className="flex items-center gap-2">
              <label
                htmlFor="rows-per-page"
                className="font-label text-label-md text-text-muted"
              >
                Rows per page:
              </label>
              <select
                id="rows-per-page"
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
              19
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
                  This will update the partner&apos;s account access immediately
                  and send an automated notification.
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

function FleetStat({
  dotClass,
  label,
  value,
}: {
  dotClass: string;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${dotClass}`} />
      <span className="font-label text-label-md text-text-muted">{label}</span>
      <span className="font-title text-title-md text-on-surface tabular-nums">
        {value}
      </span>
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

function PartnerRow({
  partner,
  menuOpen,
  menuUp,
  onToggleMenu,
  onConfirm,
}: {
  partner: DeliveryPartnerRecord;
  menuOpen: boolean;
  menuUp: boolean;
  onToggleMenu: () => void;
  onConfirm: (label: string) => void;
}) {
  const showApproveFlow = partner.pendingReview;
  const showStandardMenu =
    !partner.pendingReview && !partner.rejected && partner.filterStatus !== "draft";
  const showDraftMenu = partner.filterStatus === "draft";
  const showRejectedMenu = partner.rejected;

  return (
    <tr className="hover:bg-surface-subtle transition-colors duration-state-change">
      <td className="pl-gutter-lg pr-2.5 py-3">
        <div className="flex items-center gap-2.5">
          <div
            className={`w-9 h-9 rounded-full font-label text-label-md flex items-center justify-center shrink-0 border border-outline ${partner.avatarClass}`}
          >
            {partner.initials}
          </div>
          <div className="flex flex-col">
            <span className="font-title text-title-md text-on-surface whitespace-nowrap">
              {partner.name}
            </span>
            <span className="font-label text-label-md text-primary tabular-nums whitespace-nowrap">
              {partner.id}
            </span>
          </div>
        </div>
      </td>
      <td className="px-2.5 py-3">
        <div className="flex flex-col">
          <span className="font-body text-body-sm text-on-surface tabular-nums whitespace-nowrap">
            {partner.phone}
          </span>
          <span className="font-label text-label-md text-text-muted whitespace-nowrap">
            {partner.email}
          </span>
        </div>
      </td>
      <td className="px-2.5 py-3">
        <div className="flex flex-col">
          <span className="font-body text-body-sm text-on-surface whitespace-nowrap">
            {partner.city}
          </span>
          <span className="font-label text-label-md text-text-muted whitespace-nowrap">
            {partner.state}
          </span>
        </div>
      </td>
      <td className="px-2.5 py-3">
        <div className="flex flex-col">
          <span className="font-body text-body-sm text-on-surface whitespace-nowrap">
            {partner.vehicleType}
          </span>
          <span className="font-label text-label-md text-text-muted tabular-nums whitespace-nowrap">
            {partner.vehiclePlate}
          </span>
        </div>
      </td>
      <td className="px-2.5 py-3 font-body text-body-sm text-on-surface tabular-nums whitespace-nowrap">
        {partner.registrationDate}
      </td>
      <td className="px-2.5 py-3 whitespace-nowrap">
        <span
          className={`inline-flex items-center px-2.5 py-1 rounded-full font-label text-label-md whitespace-nowrap ${partner.verificationClass}`}
        >
          {partner.verificationLabel}
        </span>
      </td>
      <td className="px-2.5 py-3 whitespace-nowrap">
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ${partner.accountClass}`}
        >
          {partner.accountLabel}
        </span>
      </td>
      <td className="px-2.5 py-3 whitespace-nowrap">
        <span
          className={`inline-flex items-center gap-1.5 font-label text-label-md ${partner.onlineClass}`}
        >
          <span
            className={`w-2 h-2 rounded-full ${partner.onlineDotClass}`}
          />
          {partner.onlineLabel}
        </span>
      </td>
      <td className="px-2.5 py-3 whitespace-nowrap">
        {partner.activeOrderId ? (
          <Link
            href={`/medicine-orders/${orderIdToDetailSlug(partner.activeOrderId)}`}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-info-container text-on-info-container font-label text-label-sm tabular-nums hover:underline whitespace-nowrap"
          >
            {partner.activeOrderId}
          </Link>
        ) : (
          <span className="font-body text-body-sm text-text-muted whitespace-nowrap">
            No Active Delivery
          </span>
        )}
      </td>
      <td className="px-2.5 py-3 font-title text-title-md text-on-surface text-right tabular-nums whitespace-nowrap">
        {partner.completed}
      </td>
      <td className="pl-2.5 pr-gutter-lg py-3 text-right whitespace-nowrap">
        <div className="inline-flex items-center gap-1 relative">
          <Link
            href={`/delivery-partners/${partnerIdToDetailSlug(partner.id)}`}
            className="px-2 py-1 rounded text-primary hover:bg-primary-tint font-label text-label-md"
          >
            View Details
          </Link>
          <button
            type="button"
            aria-label={`More actions for ${partner.name}`}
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
              {showApproveFlow && (
                <>
                  <RowMenuItem>Review Application</RowMenuItem>
                  <RowMenuItem className="text-success hover:bg-success-container/60">
                    Approve
                  </RowMenuItem>
                  <RowMenuItem
                    className="text-danger hover:bg-danger-container/60"
                    onClick={() => onConfirm(`Reject ${partner.name}`)}
                  >
                    Reject
                  </RowMenuItem>
                </>
              )}
              {showStandardMenu && (
                <>
                  <RowMenuItem>View Partner Details</RowMenuItem>
                  <RowMenuItem>Review Documents</RowMenuItem>
                  <RowMenuItem>View Delivery History</RowMenuItem>
                  {!partner.accountDisabled && (
                    <RowMenuItem>Disable Partner</RowMenuItem>
                  )}
                  {partner.accountDisabled && (
                    <RowMenuItem>Enable Partner</RowMenuItem>
                  )}
                  {!partner.accountDisabled && (
                    <RowMenuItem
                      className="text-danger hover:bg-danger-container/60"
                      onClick={() => onConfirm(`Suspend ${partner.name}`)}
                    >
                      Suspend Partner
                    </RowMenuItem>
                  )}
                </>
              )}
              {showDraftMenu && (
                <>
                  <RowMenuItem>View Partner Details</RowMenuItem>
                  <RowMenuItem>Review Documents</RowMenuItem>
                  <RowMenuItem>Disable Partner</RowMenuItem>
                </>
              )}
              {showRejectedMenu && (
                <>
                  <RowMenuItem>View Partner Details</RowMenuItem>
                  <RowMenuItem>Review Documents</RowMenuItem>
                  <RowMenuItem>Enable Partner</RowMenuItem>
                </>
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