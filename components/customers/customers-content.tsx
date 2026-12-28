"use client";

import type { CustomerRow } from "@/lib/customers/present";
import {
  Ban,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  MoreVertical,
  Package,
  Search,
  TrendingUp,
  UserCheck,
  UserPlus,
  Users,
  UserX,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useMemo, useState } from "react";

export type CustomersContentProps = {
  customers: CustomerRow[];
  stats: {
    totalRegistered: number;
    newThisMonth: number;
    active: number;
  };
  pagination: { page: number; limit: number; total: number };
  search?: string;
  error?: string;
};

export function CustomersContent({
  customers,
  stats,
  pagination,
  search = "",
  error,
}: CustomersContentProps) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const allIds = useMemo(() => customers.map((c) => c.id), [customers]);
  const allSelected =
    customers.length > 0 && selected.size > 0 && selected.size === customers.length;

  const toggleAll = useCallback(() => {
    setSelected((prev) =>
      prev.size === customers.length ? new Set() : new Set(allIds),
    );
  }, [allIds, customers.length]);

  const rangeStart =
    pagination.total === 0
      ? 0
      : (pagination.page - 1) * pagination.limit + 1;
  const rangeEnd = Math.min(
    pagination.page * pagination.limit,
    pagination.total,
  );
  const totalPages = Math.max(
    1,
    Math.ceil(pagination.total / pagination.limit),
  );

  const toggleOne = useCallback((id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  return (
    <>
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
          Registered Speed24/7 app customers (profile completed after sign-up).
        </p>
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded bg-surface border border-outline text-primary hover:bg-surface-subtle font-label text-label-lg transition-colors duration-state-change card-shadow whitespace-nowrap"
          >
            <UserPlus className="w-4 h-4" aria-hidden />
            Add Customer
          </button>
          <button
            type="button"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors duration-state-change card-shadow whitespace-nowrap"
          >
            <Download className="w-4 h-4" aria-hidden />
            Export Customers
          </button>
        </div>
      </section>

      <section
        aria-label="Customer Statistics"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch"
      >
        <StatCard
          label="Total Customers"
          value={stats.totalRegistered.toLocaleString("en-IN")}
          icon={<Users className="w-5 h-5" />}
          iconClass="bg-primary-tint text-primary"
          footer={
            <>
              <span className="font-body text-body-sm text-text-muted">
                completed registration
              </span>
            </>
          }
        />
        <StatCard
          label="Active Customers"
          value={stats.active.toLocaleString("en-IN")}
          icon={<UserCheck className="w-5 h-5" />}
          iconClass="bg-accent-tint text-secondary"
          footer={
            <>
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span className="font-body text-body-sm text-text-muted">
                Currently active accounts
              </span>
            </>
          }
        />
        <StatCard
          label="New This Month"
          value={stats.newThisMonth.toLocaleString("en-IN")}
          icon={<UserPlus className="w-5 h-5" />}
          iconClass="bg-primary-tint text-primary"
          footer={
            <>
              <span className="font-body text-body-sm text-text-muted truncate">
                new registrations this month
              </span>
            </>
          }
        />
        <StatCard
          label="On This Page"
          value={customers.length.toLocaleString("en-IN")}
          icon={<UserX className="w-5 h-5" />}
          iconClass="bg-surface-muted text-text-muted"
          footer={
            <>
              <span className="w-2 h-2 rounded-full bg-outline-strong" />
              <span className="font-body text-body-sm text-text-muted">
                Page {pagination.page} of {totalPages}
              </span>
            </>
          }
        />
      </section>

      <section
        aria-label="Search and Filters"
        className="bg-surface rounded-md border border-outline p-gutter-md card-shadow"
      >
        <form
          method="get"
          action="/customers"
          className="flex flex-wrap items-center gap-gutter-sm"
        >
          <input type="hidden" name="limit" value={pagination.limit} />
          <div className="relative flex-1 min-w-[260px]">
            <Search
              className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden
            />
            <input
              type="search"
              name="search"
              defaultValue={search}
              aria-label="Search by customer name, phone number or email"
              placeholder="Search by customer name, phone number or email..."
              className="w-full pl-9 pr-3 py-2 rounded border border-outline bg-surface-subtle text-body-sm text-on-surface placeholder:text-text-secondary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
          <FilterSelect
            ariaLabel="Filter by account status"
            defaultValue="all"
            options={[
              { value: "all", label: "Account Status: All" },
              { value: "active", label: "Active" },
              { value: "disabled", label: "Disabled" },
            ]}
          />
          <FilterSelect
            ariaLabel="Filter by registration date"
            defaultValue="all"
            options={[
              { value: "all", label: "Registration: All Time" },
              { value: "today", label: "Today" },
              { value: "week", label: "This Week" },
              { value: "month", label: "This Month" },
            ]}
          />
          <FilterSelect
            ariaLabel="Filter by city"
            defaultValue="all"
            options={[
              { value: "all", label: "City: All" },
              { value: "Kochi", label: "Kochi" },
              { value: "Thiruvananthapuram", label: "Thiruvananthapuram" },
              { value: "Kozhikode", label: "Kozhikode" },
              { value: "Ernakulam", label: "Ernakulam" },
              { value: "Bengaluru", label: "Bengaluru" },
              { value: "Chennai", label: "Chennai" },
            ]}
          />
          <FilterSelect
            ariaLabel="Sort customers"
            defaultValue="newest"
            options={[
              { value: "newest", label: "Sort: Newest" },
              { value: "oldest", label: "Oldest" },
              { value: "orders", label: "Most Orders" },
            ]}
          />
          <button
            type="submit"
            className="px-gutter-md py-2 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors duration-state-change whitespace-nowrap"
          >
            Search
          </button>
          <Link
            href="/customers"
            className="px-3 py-2 rounded text-text-muted hover:text-primary hover:bg-surface-subtle font-label text-label-md transition-colors duration-state-change whitespace-nowrap"
          >
            Reset
          </Link>
        </form>
      </section>

      <section
        aria-label="All Customers"
        className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
      >
        <div className="px-gutter-lg py-gutter-md border-b border-outline flex flex-wrap items-center justify-between gap-gutter-md">
          <div>
            <h2 className="font-headline text-headline-sm text-on-surface">
              All Customers
            </h2>
            <p className="font-body text-body-sm text-text-muted mt-0.5">
              Complete directory of registered Speed24/7 customers.
            </p>
          </div>
          {selected.size > 0 && (
            <div className="flex items-center gap-gutter-sm px-3 py-1.5 rounded bg-primary-tint border border-primary/20">
              <span className="font-label text-label-md text-primary tabular-nums">
                {selected.size} selected
              </span>
              <span className="h-4 w-px bg-outline-strong" aria-hidden />
              <button
                type="button"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface border border-outline text-primary hover:bg-primary hover:text-on-primary font-label text-label-md transition-colors duration-state-change"
              >
                <Download className="w-3.5 h-3.5" aria-hidden />
                Export Selected
              </button>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-danger-container text-on-danger-container hover:bg-danger hover:text-on-primary font-label text-label-md transition-colors duration-state-change"
              >
                <Ban className="w-3.5 h-3.5" aria-hidden />
                Disable Selected
              </button>
            </div>
          )}
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-subtle border-b border-outline">
              <tr>
                <th scope="col" className="pl-gutter-lg pr-2 py-3 w-10">
                  <input
                    type="checkbox"
                    aria-label="Select all customers"
                    checked={allSelected}
                    onChange={toggleAll}
                    className="w-4 h-4 rounded-sm border-outline-strong text-primary focus:ring-primary"
                  />
                </th>
                {[
                  "Customer",
                  "Contact",
                  "Location",
                  "Joined Date",
                  "Total Orders",
                  "Total Spent",
                  "Last Activity",
                  "Account Status",
                  "Actions",
                ].map((col, i) => (
                  <th
                    key={col}
                    scope="col"
                    className={`px-3 py-3 font-label text-label-md text-text-muted uppercase tracking-wider ${i === 8 ? "pl-3 pr-gutter-lg text-right" : ""}`}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {customers.length === 0 ? (
                <tr>
                  <td
                    colSpan={10}
                    className="px-gutter-lg py-12 text-center font-body text-body-md text-text-muted"
                  >
                    No registered customers found
                    {search ? ` for “${search}”.` : " yet."}
                  </td>
                </tr>
              ) : null}
              {customers.map((customer) => (
                <tr
                  key={customer.id}
                  className="hover:bg-surface-subtle transition-colors duration-state-change"
                >
                  <td className="pl-gutter-lg pr-2 py-3.5">
                    <input
                      type="checkbox"
                      aria-label={`Select ${customer.name}`}
                      checked={selected.has(customer.id)}
                      onChange={() => toggleOne(customer.id)}
                      className="w-4 h-4 rounded-sm border-outline-strong text-primary focus:ring-primary"
                    />
                  </td>
                  <td className="px-3 py-3.5">
                    <div className="flex items-center gap-gutter-sm">
                      <div
                        className={`w-9 h-9 rounded-full font-label text-label-md flex items-center justify-center shrink-0 ${customer.avatarClass}`}
                      >
                        {customer.initials}
                      </div>
                      <div className="flex flex-col">
                        <Link
                          href={`/customers/${customer.id}`}
                          className="font-title text-title-md text-on-surface hover:text-primary hover:underline"
                        >
                          {customer.name}
                        </Link>
                        <span className="font-label text-label-md text-text-muted tabular-nums">
                          {customer.displayId}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3.5">
                    <div className="flex flex-col">
                      <span className="font-body text-body-sm text-on-surface tabular-nums">
                        {customer.phone}
                      </span>
                      <span className="font-body text-body-sm text-text-muted">
                        {customer.email}
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-3.5">
                    <div className="flex flex-col">
                      <span className="font-body text-body-sm text-on-surface">
                        {customer.city}
                      </span>
                      <span className="font-label text-label-md text-text-muted">
                        {customer.region}
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-3.5 font-body text-body-sm text-text-muted tabular-nums whitespace-nowrap">
                    {customer.joined}
                  </td>
                  <td className="px-3 py-3.5 font-title text-title-md text-on-surface tabular-nums">
                    {customer.orders}
                  </td>
                  <td className="px-3 py-3.5 font-title text-title-md text-on-surface tabular-nums whitespace-nowrap">
                    {customer.spent}
                  </td>
                  <td className="px-3 py-3.5 font-body text-body-sm text-text-muted tabular-nums whitespace-nowrap">
                    {customer.lastActivity}
                  </td>
                  <td className="px-3 py-3.5">
                    <StatusBadge status={customer.status} />
                  </td>
                  <td className="pl-3 pr-gutter-lg py-3.5 text-right relative">
                    <button
                      type="button"
                      aria-label={`Actions for ${customer.name}`}
                      onClick={() =>
                        setOpenMenuId((id) =>
                          id === customer.id ? null : customer.id,
                        )
                      }
                      className="row-menu-btn inline-flex items-center justify-center w-8 h-8 rounded text-text-muted hover:bg-surface-muted hover:text-on-surface transition-colors duration-state-change"
                    >
                      <MoreVertical className="w-4 h-4" aria-hidden />
                    </button>
                    {openMenuId === customer.id && (
                      <div className="absolute right-6 top-11 z-30 w-44 bg-surface rounded border border-outline card-shadow py-1 text-left">
                        <MenuButton
                          icon={<Eye className="w-3.5 h-3.5 text-primary" />}
                          href={`/customers/${customer.id}`}
                        >
                          View Details
                        </MenuButton>
                        <MenuButton
                          icon={<Package className="w-3.5 h-3.5 text-primary" />}
                        >
                          View Orders
                        </MenuButton>
                        <MenuButton
                          icon={<Ban className="w-3.5 h-3.5" />}
                          className="text-text-muted opacity-60 cursor-not-allowed"
                        >
                          Disable (soon)
                        </MenuButton>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-gutter-lg py-gutter-md border-t border-outline flex flex-wrap items-center justify-between gap-gutter-md bg-surface-subtle">
          <div className="flex items-center gap-gutter-md">
            <p className="font-body text-body-sm text-text-muted tabular-nums">
              {pagination.total === 0
                ? "No customers to show."
                : `Showing ${rangeStart}–${rangeEnd} of ${pagination.total.toLocaleString("en-IN")} customers.`}
            </p>
            <div className="flex items-center gap-1.5">
              <label
                htmlFor="rows-per-page"
                className="font-label text-label-md text-text-muted"
              >
                Rows:
              </label>
              <select
                id="rows-per-page"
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
            {pagination.page > 1 ? (
              <Link
                href={customersPageHref({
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
                href={customersPageHref({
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
    </>
  );
}

function customersPageHref({
  page,
  limit,
  search,
}: {
  page: number;
  limit: number;
  search?: string;
}) {
  const q = new URLSearchParams();
  q.set("page", String(page));
  q.set("limit", String(limit));
  if (search?.trim()) q.set("search", search.trim());
  const qs = q.toString();
  return qs ? `/customers?${qs}` : "/customers";
}

function StatCard({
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
    <article className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col justify-between h-full">
      <div className="flex items-start justify-between gap-gutter-sm">
        <div>
          <p className="font-label text-label-md text-text-muted">{label}</p>
          <p className="font-display text-display-lg text-on-surface tabular-nums mt-gutter-xs">
            {value}
          </p>
        </div>
        <div
          className={`w-10 h-10 rounded flex items-center justify-center shrink-0 ${iconClass}`}
        >
          {icon}
        </div>
      </div>
      <div className="flex items-center gap-1.5 mt-gutter-md pt-gutter-sm border-t border-outline">
        {footer}
      </div>
    </article>
  );
}

function FilterSelect({
  ariaLabel,
  defaultValue,
  options,
}: {
  ariaLabel: string;
  defaultValue: string;
  options: { value: string; label: string }[];
}) {
  return (
    <select
      aria-label={ariaLabel}
      defaultValue={defaultValue}
      className="py-2 pl-3 pr-8 rounded border border-outline bg-surface text-body-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}

function StatusBadge({ status }: { status: "active" | "disabled" }) {
  if (status === "disabled") {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-danger-container text-on-danger-container font-label text-label-md whitespace-nowrap">
        <span className="w-1.5 h-1.5 rounded-full bg-danger" />
        Disabled
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-md whitespace-nowrap">
      <span className="w-1.5 h-1.5 rounded-full bg-success" />
      Active
    </span>
  );
}

function MenuButton({
  icon,
  children,
  className = "text-on-surface hover:bg-surface-subtle",
  href,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  href?: string;
}) {
  const classes = `w-full px-3 py-1.5 flex items-center gap-2 text-body-sm ${className}`;
  if (href) {
    return (
      <Link href={href} className={classes}>
        {icon}
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={classes}>
      {icon}
      {children}
    </button>
  );
}