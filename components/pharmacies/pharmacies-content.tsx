"use client";

import {
  pharmacies,
  pharmacyStatusTabs,
  type PharmacyRecord,
} from "@/lib/pharmacies-data";
import {
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Clock,
  DoorOpen,
  Download,
  MoreVertical,
  Plus,
  Search,
  Store,
  TrendingUp,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

export function PharmaciesContent() {
  const [activeTab, setActiveTab] = useState("all");
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const visible = useMemo(() => {
    if (activeTab === "all") return pharmacies;
    return pharmacies.filter((p) => p.filterStatus === activeTab);
  }, [activeTab]);

  return (
    <div className="flex flex-col gap-gutter-lg">
      <section
        aria-label="Page actions"
        className="flex flex-wrap items-center justify-between gap-gutter-md"
      >
        <p className="font-body text-body-md text-text-muted">
          Manage pharmacy partners, verify registrations and monitor store
          operations.
        </p>
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded bg-surface border border-outline text-on-surface hover:bg-surface-subtle font-label text-label-lg transition-colors duration-state-change card-shadow whitespace-nowrap"
          >
            <Download className="w-4 h-4 text-primary" aria-hidden />
            Export Pharmacies
          </button>
          <button
            type="button"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors duration-state-change card-shadow whitespace-nowrap"
          >
            <Plus className="w-4 h-4" aria-hidden />
            Add Pharmacy
          </button>
        </div>
      </section>

      <section
        aria-label="Pharmacy Statistics"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-stretch"
      >
        <KpiCard
          label="Total Pharmacies"
          value="248"
          icon={<Store className="w-4 h-4" aria-hidden />}
          iconClass="bg-primary-tint text-primary"
          footer={
            <span className="inline-flex items-center gap-1 font-label text-label-md text-success">
              <TrendingUp className="w-3.5 h-3.5 shrink-0" aria-hidden />
              +14 this month
            </span>
          }
        />
        <KpiCard
          label="Approved"
          value="186"
          icon={<BadgeCheck className="w-4 h-4" aria-hidden />}
          iconClass="bg-success-container text-success"
          footer={
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-success">
              <span className="w-1.5 h-1.5 rounded-full bg-success shrink-0" />
              75.0% verified
            </span>
          }
        />
        <KpiCard
          label="Pending Review"
          value="32"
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
          value="12"
          icon={<XCircle className="w-4 h-4" aria-hidden />}
          iconClass="bg-danger-container text-danger"
          footer={
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-text-muted">
              <span className="w-1.5 h-1.5 rounded-full bg-danger shrink-0" />
              4.8% of total
            </span>
          }
        />
        <KpiCard
          label="Currently Open"
          value="142"
          icon={<DoorOpen className="w-4 h-4" aria-hidden />}
          iconClass="bg-accent-tint text-secondary"
          footer={
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-secondary">
              <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
              Accepting orders
            </span>
          }
        />
      </section>

      <section
        aria-label="Pharmacy status filter tabs"
        className="bg-surface rounded-md border border-outline p-1.5 card-shadow overflow-x-auto"
      >
        <div
          role="tablist"
          aria-label="Filter pharmacies by verification status"
          className="flex items-center gap-1 min-w-max"
        >
          {pharmacyStatusTabs.map((tab) => {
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
        aria-label="Search and filter pharmacies"
        className="bg-surface rounded-md border border-outline p-gutter-md card-shadow flex flex-col gap-gutter-sm"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-sm items-end">
          <div className="lg:col-span-4 flex flex-col gap-1">
            <label
              htmlFor="pharmacy-search"
              className="font-label text-label-md text-text-muted"
            >
              Search
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden
              />
              <input
                id="pharmacy-search"
                type="search"
                placeholder="Search pharmacy name, owner name, phone or pharmacy ID..."
                className="w-full pl-9 pr-3 py-2 rounded border border-outline bg-surface-subtle text-body-sm text-on-surface placeholder:text-text-secondary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>
          <FilterSelect
            id="filter-reg-status"
            label="Registration Status"
            className="lg:col-span-2"
            options={[
              "All Statuses",
              "Approved",
              "Pending Verification",
              "Rejected",
              "Draft",
              "Disabled",
            ]}
          />
          <FilterSelect
            id="filter-store-status"
            label="Store Status"
            className="lg:col-span-2"
            options={["All Stores", "Open", "Closed"]}
          />
          <FilterSelect
            id="filter-city"
            label="City"
            className="lg:col-span-2"
            options={[
              "All Cities",
              "Kochi",
              "Bengaluru",
              "Chennai",
              "Hyderabad",
              "Thiruvananthapuram",
            ]}
          />
          <FilterSelect
            id="filter-state"
            label="State"
            className="lg:col-span-2"
            options={[
              "All States",
              "Kerala",
              "Karnataka",
              "Tamil Nadu",
              "Telangana",
            ]}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-2 border-t border-outline">
          <div className="flex items-center gap-gutter-sm">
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
        aria-label="All Pharmacies directory"
        className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
      >
        <div className="px-gutter-lg py-gutter-md border-b border-outline flex flex-wrap items-center justify-between gap-gutter-md">
          <div>
            <h2 className="font-headline text-headline-sm text-on-surface">
              All Pharmacies
            </h2>
            <p className="font-body text-body-sm text-text-muted mt-0.5">
              Registered pharmacy partners, license credentials and live store
              availability.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-md font-label text-label-md text-text-muted">
            <LegendDot className="bg-success" label="Open" />
            <LegendDot className="bg-outline-strong" label="Closed" />
            <LegendDot className="bg-warning" label="Awaiting Verification" />
            <LegendDot className="bg-danger" label="Disabled" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-subtle border-b border-outline">
                {[
                  "Pharmacy",
                  "Owner",
                  "Location",
                  "License Number",
                  "Registration Date",
                  "Total Orders",
                  "Store Availability",
                  "Verification Status",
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
                          : "px-2.5"
                    }`}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {visible.map((pharmacy, index) => (
                <PharmacyRow
                  key={pharmacy.id}
                  pharmacy={pharmacy}
                  menuOpen={openMenuId === pharmacy.id}
                  menuUp={index >= visible.length - 2}
                  onToggleMenu={() =>
                    setOpenMenuId((id) =>
                      id === pharmacy.id ? null : pharmacy.id,
                    )
                  }
                  onCloseMenu={() => setOpenMenuId(null)}
                />
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-gutter-lg py-gutter-md border-t border-outline flex flex-wrap items-center justify-between gap-gutter-md bg-surface-subtle">
          <div className="flex items-center gap-gutter-md">
            <p className="font-body text-body-sm text-text-muted tabular-nums">
              Showing 1–10 of 248 pharmacies.
            </p>
            <div className="flex items-center gap-1.5">
              <label
                htmlFor="pharmacies-rows-per-page"
                className="font-label text-label-md text-text-muted"
              >
                Rows:
              </label>
              <select
                id="pharmacies-rows-per-page"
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
              25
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
    <div className={`flex flex-col gap-1 ${className ?? ""}`}>
      <label htmlFor={id} className="font-label text-label-md text-text-muted">
        {label}
      </label>
      <select
        id={id}
        className="w-full py-2 pl-3 pr-8 rounded border border-outline bg-surface-subtle text-body-sm text-on-surface focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary"
      >
        {options.map((opt) => (
          <option key={opt}>{opt}</option>
        ))}
      </select>
    </div>
  );
}

function LegendDot({
  className,
  label,
}: {
  className: string;
  label: string;
}) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={`w-2 h-2 rounded-full ${className}`} />
      {label}
    </span>
  );
}

function PharmacyRow({
  pharmacy,
  menuOpen,
  menuUp,
  onToggleMenu,
}: {
  pharmacy: PharmacyRecord;
  menuOpen: boolean;
  menuUp: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
}) {
  const showOrders =
    !pharmacy.pendingReview &&
    pharmacy.filterStatus !== "rejected" &&
    pharmacy.filterStatus !== "draft";
  const showDisable =
    showOrders && !pharmacy.disabledAccount && pharmacy.filterStatus !== "draft";
  const showEnable = pharmacy.disabledAccount;

  return (
    <tr className="hover:bg-surface-subtle transition-colors duration-state-change">
      <td className="pl-gutter-lg pr-2.5 py-3">
        <div className="flex items-center gap-2.5">
          <div
            className={`w-9 h-9 rounded font-label text-label-md flex items-center justify-center shrink-0 border border-outline ${pharmacy.avatarClass}`}
          >
            {pharmacy.initials}
          </div>
          <div className="flex flex-col">
            <span className="font-title text-title-md text-on-surface whitespace-nowrap">
              {pharmacy.name}
            </span>
            <span className="font-label text-label-md text-primary tabular-nums whitespace-nowrap">
              {pharmacy.id}
            </span>
          </div>
        </div>
      </td>
      <td className="px-2.5 py-3">
        <div className="flex flex-col">
          <span className="font-body text-body-sm text-on-surface whitespace-nowrap">
            {pharmacy.owner}
          </span>
          <span className="font-label text-label-md text-text-muted tabular-nums whitespace-nowrap">
            {pharmacy.phone}
          </span>
        </div>
      </td>
      <td className="px-2.5 py-3">
        <div className="flex flex-col">
          <span className="font-body text-body-sm text-on-surface whitespace-nowrap">
            {pharmacy.city}
          </span>
          <span className="font-label text-label-md text-text-muted whitespace-nowrap">
            {pharmacy.state}
          </span>
        </div>
      </td>
      <td className="px-2.5 py-3 font-body text-body-sm text-on-surface tabular-nums whitespace-nowrap">
        {pharmacy.license}
      </td>
      <td className="px-2.5 py-3 font-body text-body-sm text-text-muted tabular-nums whitespace-nowrap">
        {pharmacy.registered}
      </td>
      <td
        className={`px-2.5 py-3 font-title text-title-md tabular-nums whitespace-nowrap ${
          pharmacy.ordersMuted ? "text-text-muted" : "text-on-surface"
        }`}
      >
        {pharmacy.totalOrders}
      </td>
      <td className="px-2.5 py-3 whitespace-nowrap">
        <span
          className={`inline-flex items-center gap-1.5 font-label text-label-md ${pharmacy.storeClass}`}
        >
          <span
            className={`w-2 h-2 rounded-full ${pharmacy.storeDotClass}`}
          />
          {pharmacy.storeLabel}
        </span>
      </td>
      <td className="px-2.5 py-3 whitespace-nowrap">
        <span
          className={`inline-flex items-center px-2.5 py-1 rounded-full font-label text-label-md whitespace-nowrap ${pharmacy.verificationClass}`}
        >
          {pharmacy.verificationLabel}
        </span>
      </td>
      <td className="pl-2.5 pr-gutter-lg py-3 text-right whitespace-nowrap">
        <div className="inline-flex items-center gap-1 relative">
          <Link
            href="/pharmacies/citycare"
            className="px-2 py-1 rounded text-primary hover:bg-primary-tint font-label text-label-md"
          >
            View Details
          </Link>
          <button
            type="button"
            aria-label={`More actions for ${pharmacy.name}`}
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
              {pharmacy.pendingReview && (
                <RowMenuItem className="font-label text-label-md text-primary bg-primary-tint/50 hover:bg-primary-tint">
                  Review Application
                </RowMenuItem>
              )}
              <RowMenuItem>View Pharmacy Details</RowMenuItem>
              <RowMenuItem>Review Documents</RowMenuItem>
              {showOrders && <RowMenuItem>View Orders</RowMenuItem>}
              {showDisable && (
                <RowMenuItem className="text-danger hover:bg-danger-container/60">
                  Disable Pharmacy
                </RowMenuItem>
              )}
              {showEnable && (
                <RowMenuItem className="text-success hover:bg-success-container/60">
                  Enable Pharmacy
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
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={`w-full px-3 py-1.5 text-left font-body text-body-sm text-on-surface hover:bg-surface-subtle ${className}`}
    >
      {children}
    </button>
  );
}