"use client";

import { loadVerificationApplicationAction } from "@/lib/verification/actions";
import type { VerificationCategoryTab } from "@/lib/verification/present";
import type { VerificationStats } from "@/lib/verification/present";
import {
  applicationStatusBadge,
  documentStatusBadge,
  priorityBadge,
  verificationActivityLog,
  type CategoryTabId,
  type DocumentStatus,
  type VerificationApplication,
  type VerificationDocument,
} from "@/lib/verification-center-data";
import {
  AlertTriangle,
  Bike,
  CheckCircle2,
  Circle,
  Clock,
  Download,
  Eye,
  FileText,
  Flame,
  Info,
  Mail,
  MapPin,
  MoreVertical,
  Phone,
  RefreshCw,
  Search,
  Stethoscope,
  Store,
  User,
  X,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";

type Filters = {
  search: string;
  type: string;
  status: string;
  city: string;
  docStatus: string;
  date: string;
};

const defaultFilters: Filters = {
  search: "",
  type: "All",
  status: "All",
  city: "All",
  docStatus: "All",
  date: "All",
};

export type VerificationCenterContentProps = {
  applications: VerificationApplication[];
  categoryTabs: VerificationCategoryTab[];
  activeCategory: CategoryTabId;
  stats: VerificationStats;
  search?: string;
  pagination: { page: number; limit: number; total: number };
  error?: string;
};

export function VerificationCenterContent({
  applications: initialApplications,
  categoryTabs,
  activeCategory,
  stats,
  search: initialSearch = "",
  error,
}: VerificationCenterContentProps) {
  const [applications, setApplications] = useState(initialApplications);
  const activeTab = activeCategory;
  const [selectedRowKey, setSelectedRowKey] = useState(
    () => initialApplications[0]?.rowKey ?? "",
  );
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [draftFilters, setDraftFilters] = useState<Filters>(defaultFilters);
  const [forceEmpty, setForceEmpty] = useState(false);
  const [previewDoc, setPreviewDoc] = useState<VerificationDocument | null>(
    null,
  );
  const [rejectOpen, setRejectOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [requestChangesOpen, setRequestChangesOpen] = useState(false);
  const [reviewerNotes, setReviewerNotes] = useState("");
  const [docRejectDraft, setDocRejectDraft] = useState<Record<string, string>>(
    {},
  );
  const [docRejectOpen, setDocRejectOpen] = useState<Record<string, boolean>>(
    {},
  );
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2800);
  }, []);

  const filteredRows = useMemo(() => {
    if (forceEmpty) return [];
    const q = filters.search.trim().toLowerCase();
    return applications.filter((app) => {
      if (activeTab !== "All" && app.type !== activeTab) return false;
      if (filters.type !== "All" && app.type !== filters.type) return false;
      if (filters.status !== "All" && app.status !== filters.status)
        return false;
      if (filters.city !== "All" && app.city !== filters.city) return false;
      if (filters.docStatus !== "All" && app.docComplete !== filters.docStatus)
        return false;
      if (filters.date !== "All" && app.dateBucket !== filters.date)
        return false;
      if (
        q &&
        !(
          app.name.toLowerCase().includes(q) ||
          app.id.toLowerCase().includes(q) ||
          app.phone.toLowerCase().includes(q)
        )
      ) {
        return false;
      }
      return true;
    });
  }, [activeTab, applications, filters, forceEmpty]);

  useEffect(() => {
    setApplications(initialApplications);
    setSelectedRowKey((prev) => {
      if (initialApplications.length === 0) return "";
      if (initialApplications.some((a) => a.rowKey === prev)) return prev;
      return initialApplications[0].rowKey;
    });
  }, [initialApplications]);

  const selected =
    applications.find((a) => a.rowKey === selectedRowKey) ?? applications[0];

  useEffect(() => {
    if (!selected || selected.detailLoaded) return;
    let cancelled = false;
    (async () => {
      const result = await loadVerificationApplicationAction(selected);
      if (cancelled) return;
      if (result.ok) {
        setApplications((prev) =>
          prev.map((a) =>
            a.rowKey === result.application.rowKey ? result.application : a,
          ),
        );
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [selected?.rowKey, selected?.detailLoaded]);

  const updateApplication = useCallback(
    (rowKey: string, updater: (app: VerificationApplication) => void) => {
      setApplications((prev) =>
        prev.map((app) => {
          if (app.rowKey !== rowKey) return app;
          const next = structuredClone(app);
          updater(next);
          return next;
        }),
      );
    },
    [],
  );

  const setDocStatus = (
    appId: string,
    docId: string,
    status: DocumentStatus,
    reason = "",
  ) => {
    updateApplication(appId, (app) => {
      const doc = app.docs.find((d) => d.id === docId);
      if (!doc) return;
      doc.status = status;
      doc.reason = reason;
    });
  };

  const applyFilters = () => setFilters(draftFilters);
  const resetFilters = () => {
    setDraftFilters(defaultFilters);
    setFilters(defaultFilters);
    setForceEmpty(false);
  };

  const verifiedCount = selected
    ? selected.docs.filter((d) => d.status === "Verified").length
    : 0;
  const totalDocs = selected?.docs.length ?? 0;
  const verifyPct =
    totalDocs > 0 ? Math.round((verifiedCount / totalDocs) * 100) : 0;
  const allVerified = totalDocs > 0 && verifiedCount === totalDocs;

  const priorityTextClass =
    selected?.priority === "Urgent"
      ? "text-on-danger-container"
      : selected?.priority === "High"
        ? "text-on-warning-container"
        : "text-on-surface";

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
        <VcPageIntro />
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded bg-surface border border-outline text-on-surface hover:bg-surface-subtle font-label text-label-lg transition-colors duration-state-change card-shadow whitespace-nowrap"
          >
            <RefreshCw className="w-4 h-4 text-primary" aria-hidden />
            Refresh
          </button>
          <button
            type="button"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors duration-state-change card-shadow whitespace-nowrap"
          >
            <Download className="w-4 h-4" aria-hidden />
            Export Applications
          </button>
        </div>
      </section>

      <section
        aria-label="Verification statistics"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch"
      >
        <KpiStat
          label="Total Pending"
          value={stats.totalPending.toLocaleString("en-IN")}
          icon={<Clock className="w-4 h-4" aria-hidden />}
          iconClass="bg-primary-tint text-primary"
          chip={
            <span className="font-label text-label-md text-text-muted">
              Awaiting review
            </span>
          }
        />
        <KpiStat
          label="Pharmacy Applications"
          value={stats.pharmacy.toLocaleString("en-IN")}
          icon={<Store className="w-4 h-4" aria-hidden />}
          iconClass="bg-primary-tint text-primary"
          chip="Pending queue"
        />
        <KpiStat
          label="Doctor Applications"
          value={stats.doctor.toLocaleString("en-IN")}
          icon={<Stethoscope className="w-4 h-4" aria-hidden />}
          iconClass="bg-accent-tint text-on-accent"
          chip="Pending queue"
        />
        <KpiStat
          label="Delivery Partner Applications"
          value={stats.deliveryPartner.toLocaleString("en-IN")}
          icon={<Bike className="w-4 h-4" aria-hidden />}
          iconClass="bg-info-container text-on-info-container"
          chip="Pending queue"
        />
      </section>

      <section
        aria-label="Verification category tabs"
        className="bg-surface rounded-md border border-outline px-gutter-md pt-2 card-shadow flex flex-wrap items-center justify-between gap-gutter-md"
      >
        <div
          role="tablist"
          aria-label="Application categories"
          className="flex items-center gap-1 overflow-x-auto"
        >
          {categoryTabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <Link
                key={tab.id}
                href={verificationCenterHref({
                  category: tab.id,
                  search: initialSearch,
                })}
                role="tab"
                aria-selected={active}
                className={`inline-flex items-center gap-2 px-4 py-3 border-b-2 font-label text-label-lg transition-colors duration-state-change ${
                  active
                    ? "border-primary text-primary"
                    : "border-transparent text-text-muted hover:text-on-surface"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`px-2 py-0.5 rounded-full font-label text-label-sm tabular-nums ${
                    active
                      ? "bg-primary text-on-primary"
                      : "bg-surface-muted text-text-muted"
                  }`}
                >
                  {tab.count}
                </span>
              </Link>
            );
          })}
        </div>
        <VcSlaTarget />
      </section>

      <AttentionSection />

      <FilterPanel
        draft={draftFilters}
        onChange={setDraftFilters}
        onApply={applyFilters}
        onReset={resetFilters}
      />

      <section
        aria-label="Pending applications table"
        className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
      >
        <VcTableHeader
          count={filteredRows.length}
          onToggleEmpty={() => setForceEmpty((v) => !v)}
        />

        {filteredRows.length === 0 ? (
          <EmptyQueue onReset={resetFilters} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-subtle border-b border-outline">
                  {[
                    "Applicant",
                    "Applicant Type",
                    "Contact",
                    "Location",
                    "Submitted Date",
                    "Documents",
                    "Application Status",
                    "Review Priority",
                    "Actions",
                  ].map((col, i) => (
                    <th
                      key={col}
                      scope="col"
                      className={`${i === 0 ? "px-gutter-lg" : "px-gutter-md"} ${i === 8 ? "px-gutter-lg text-right" : ""} py-3 font-label text-label-md text-text-muted uppercase tracking-wider`}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-outline">
                {filteredRows.map((app) => (
                  <ApplicationRow
                    key={app.rowKey}
                    app={app}
                    selected={app.rowKey === selectedRowKey}
                    onReview={() => setSelectedRowKey(app.rowKey)}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {selected ? (
      <section
        aria-label="Application review workspace"
        className="flex flex-col gap-gutter-md"
      >
        <WorkspaceHeader selectedId={selected.id} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          <VcLeftPanel
            app={selected}
            priorityTextClass={priorityTextClass}
          />
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <DocumentVerificationCard
              app={selected}
              verifiedCount={verifiedCount}
              totalDocs={totalDocs}
              docRejectOpen={docRejectOpen}
              docRejectDraft={docRejectDraft}
              onPreview={(doc) => setPreviewDoc(doc)}
              onDocAction={(docId, action) => {
                if (action === "Rejected") {
                  setDocRejectOpen((prev) => ({ ...prev, [docId]: true }));
                  return;
                }
                setDocStatus(
                  selected.rowKey,
                  docId,
                  action,
                  action === "Verified"
                    ? ""
                    : "Marked for resubmission by reviewer",
                );
                const doc = selected.docs.find((d) => d.id === docId);
                showToast(`${doc?.name ?? "Document"} marked as ${action}.`);
                setDocRejectOpen((prev) => ({ ...prev, [docId]: false }));
              }}
              onRejectDraftChange={(docId, value) =>
                setDocRejectDraft((prev) => ({ ...prev, [docId]: value }))
              }
              onConfirmReject={(docId) => {
                const reason = docRejectDraft[docId]?.trim();
                if (!reason) return;
                setDocStatus(selected.rowKey, docId, "Rejected", reason);
                const doc = selected.docs.find((d) => d.id === docId);
                showToast(`${doc?.name ?? "Document"} rejected with reason.`);
                setDocRejectOpen((prev) => ({ ...prev, [docId]: false }));
              }}
            />

            <DecisionPanel
              app={selected}
              verifyPct={verifyPct}
              allVerified={allVerified}
              reviewerNotes={reviewerNotes}
              onNotesChange={setReviewerNotes}
              requestChangesOpen={requestChangesOpen}
              onToggleRequestChanges={() =>
                setRequestChangesOpen((v) => !v)
              }
              onReject={() => setRejectOpen(true)}
              onApprove={() => {
                updateApplication(selected.rowKey, (app) => {
                  app.status = "Approved";
                });
                showToast(`${selected.name} approved.`);
              }}
              onSendChanges={() => {
                setRequestChangesOpen(false);
                showToast("Change request sent to applicant.");
              }}
            />
          </div>
        </div>
      </section>
      ) : null}

      {selected && previewDoc && (
        <DocPreviewModal
          doc={previewDoc}
          applicant={selected.name}
          onClose={() => setPreviewDoc(null)}
        />
      )}

      {selected && rejectOpen && (
        <RejectModal
          appName={selected.name}
          reason={rejectReason}
          onReasonChange={setRejectReason}
          onClose={() => setRejectOpen(false)}
          onConfirm={() => {
            updateApplication(selected.rowKey, (app) => {
              app.status = "Rejected";
            });
            setRejectOpen(false);
            setRejectReason("");
            showToast(`${selected.name} application rejected.`);
          }}
        />
      )}

      {toast && <Toast message={toast} />}
    </div>
  );
}

function verificationCenterHref({
  category,
  search,
}: {
  category: CategoryTabId;
  search?: string;
}) {
  const q = new URLSearchParams();
  if (category && category !== "All") {
    q.set("category", category);
  }
  if (search?.trim()) q.set("search", search.trim());
  const qs = q.toString();
  return qs ? `/verification-center?${qs}` : "/verification-center";
}

function VcPageIntro() {
  return (
    <div>
      <h2 className="font-headline text-headline-lg text-on-surface">
        Verification Center
      </h2>
      <p className="font-body text-body-md text-text-muted mt-0.5">
        Review applications, verify submitted documents and manage partner
        approvals across Speed24/7.
      </p>
    </div>
  );
}

function VcSlaTarget() {
  return (
    <VcSlaTargetInner />
  );
}

function VcSlaTargetInner() {
  return (
    <div className="pb-2 flex items-center gap-2">
      <span className="font-label text-label-md text-text-muted">
        SLA Target: 48 hrs
      </span>
    </div>
  );
}

function KpiStat({
  label,
  value,
  icon,
  iconClass,
  chip,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
  iconClass: string;
  chip: React.ReactNode;
}) {
  return (
    <div className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col justify-between gap-3 h-full">
      <div className="flex items-center justify-between gap-2">
        <span className="font-label text-label-md text-text-muted">{label}</span>
        <div
          className={`w-9 h-9 rounded flex items-center justify-center shrink-0 ${iconClass}`}
        >
          {icon}
        </div>
      </div>
      <div className="flex items-center justify-between gap-2">
        <span className="font-display text-display-lg text-on-surface tabular-nums">
          {value}
        </span>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm tabular-nums">
          {chip}
        </span>
      </div>
    </div>
  );
}

function AttentionSection() {
  const cards = [
    {
      badge: "SLA Breached",
      badgeClass: "bg-danger-container text-on-danger-container",
      title: "Waiting > 3 Days",
      sub: "6 applications overdue",
      value: "06",
      valueClass: "text-on-danger-container",
    },
    {
      badge: "Flagged Docs",
      badgeClass: "bg-warning-container text-on-warning-container",
      title: "Marked for Re-review",
      sub: "4 documents need check",
      value: "04",
      valueClass: "text-on-warning-container",
    },
    {
      badge: "Missing Files",
      badgeClass: "bg-warning-container text-on-warning-container",
      title: "Incomplete Applications",
      sub: "5 awaiting upload",
      value: "05",
      valueClass: "text-on-warning-container",
    },
    {
      badge: "Updated",
      badgeClass: "bg-info-container text-on-info-container",
      title: "Recently Resubmitted",
      sub: "3 new files today",
      value: "03",
      valueClass: "text-on-info-container",
    },
  ];

  return (
    <section aria-label="Requires attention" className="flex flex-col gap-gutter-sm">
      <VcSectionTitle />
      <VcSectionGrid cards={cards} />
    </section>
  );
}

function VcSectionTitle() {
  return (
    <div className="flex items-center justify-between">
      <h3 className="font-headline text-headline-sm text-on-surface flex items-center gap-2">
        <Flame className="w-5 h-5 text-warning shrink-0" aria-hidden />
        Requires Attention
      </h3>
    </div>
  );
}

function VcSectionGrid({
  cards,
}: {
  cards: {
    badge: string;
    badgeClass: string;
    title: string;
    sub: string;
    value: string;
    valueClass: string;
  }[];
}) {
  return (
    <VcSectionGridInner cards={cards} />
  );
}

function VcSectionGridInner({
  cards,
}: {
  cards: {
    badge: string;
    badgeClass: string;
    title: string;
    sub: string;
    value: string;
    valueClass: string;
  }[];
}) {
  return (
    <VcSectionGridInnerContent cards={cards} />
  );
}

function VcSectionGridInnerContent({
  cards,
}: {
  cards: {
    badge: string;
    badgeClass: string;
    title: string;
    sub: string;
    value: string;
    valueClass: string;
  }[];
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex items-center justify-between gap-gutter-md"
        >
          <VcCardCopy card={card} />
          <span
            className={`font-headline text-headline-md tabular-nums shrink-0 ${card.valueClass}`}
          >
            {card.value}
          </span>
        </div>
      ))}
    </div>
  );
}

function VcCardCopy({
  card,
}: {
  card: {
    badge: string;
    badgeClass: string;
    title: string;
    sub: string;
  };
}) {
  return (
    <div className="flex flex-col gap-1 min-w-0">
      <span
        className={`inline-flex w-fit items-center gap-1 px-2 py-0.5 rounded-full font-label text-label-sm ${card.badgeClass}`}
      >
        {card.badge}
      </span>
      <span className="font-title text-title-md text-on-surface mt-1">
        {card.title}
      </span>
      <span className="font-body text-body-sm text-text-muted">{card.sub}</span>
    </div>
  );
}

function FilterPanel({
  draft,
  onChange,
  onApply,
  onReset,
}: {
  draft: Filters;
  onChange: (f: Filters) => void;
  onApply: () => void;
  onReset: () => void;
}) {
  return (
    <section
      aria-label="Application filters"
      className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col gap-gutter-md"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-gutter-md">
        <FilterField label="Search" id="filter-search">
          <VcFilterSearch
            value={draft.search}
            onChange={(v) => onChange({ ...draft, search: v })}
          />
        </FilterField>
        <FilterSelect
          label="Applicant Type"
          id="filter-type"
          value={draft.type}
          onChange={(v) => onChange({ ...draft, type: v })}
          options={[
            "All",
            "Pharmacy",
            "Doctor",
            "Delivery Partner",
          ]}
        />
        <FilterSelect
          label="Application Status"
          id="filter-status"
          value={draft.status}
          onChange={(v) => onChange({ ...draft, status: v })}
          options={[
            "All",
            "Draft",
            "Pending Verification",
            "Pending Review",
            "Approved",
            "Rejected",
          ]}
        />
        <FilterSelect
          label="City"
          id="filter-city"
          value={draft.city}
          onChange={(v) => onChange({ ...draft, city: v })}
          options={[
            "All",
            "Kochi",
            "Kozhikode",
            "Bengaluru",
            "Thiruvananthapuram",
            "Chennai",
          ]}
        />
        <FilterSelect
          label="Document Status"
          id="filter-doc-status"
          value={draft.docStatus}
          onChange={(v) => onChange({ ...draft, docStatus: v })}
          options={["All", "Complete", "Incomplete"]}
        />
      </div>
      <VcFilterFooter
        date={draft.date}
        onDateChange={(v) => onChange({ ...draft, date: v })}
        onReset={onReset}
        onApply={onApply}
      />
    </section>
  );
}

function VcFilterSearch({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="relative">
      <Search
        className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none"
        aria-hidden
      />
      <input
        id="filter-search"
        type="search"
        placeholder="Search applicant, ID or phone..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full pl-9 pr-3 py-2 rounded border border-outline bg-surface-subtle text-body-sm text-on-surface placeholder:text-text-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
      />
    </div>
  );
}

function VcFilterFooter({
  date,
  onDateChange,
  onReset,
  onApply,
}: {
  date: string;
  onDateChange: (v: string) => void;
  onReset: () => void;
  onApply: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-2 border-t border-outline">
      <div className="flex items-center gap-2">
        <label
          htmlFor="filter-date"
          className="font-label text-label-md text-text-muted"
        >
          Submission Date:
        </label>
        <select
          id="filter-date"
          value={date}
          onChange={(e) => onDateChange(e.target.value)}
          className="px-3 py-1.5 rounded border border-outline bg-surface-subtle text-body-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
        >
          <option value="All">Any Date</option>
          <option value="24h">Last 24 Hours</option>
          <option value="3d">Last 3 Days</option>
          <option value="7d">Last 7 Days</option>
        </select>
      </div>
      <p className="flex items-center gap-gutter-sm">
        <button
          type="button"
          onClick={onReset}
          className="px-3.5 py-1.5 rounded border border-outline bg-surface hover:bg-surface-subtle text-text-muted font-label text-label-md transition-colors duration-state-change"
        >
          Reset Filters
        </button>
        <button
          type="button"
          onClick={onApply}
          className="px-4 py-1.5 rounded bg-primary hover:bg-primary-hover text-on-primary font-label text-label-md transition-colors duration-state-change"
        >
          Apply Filters
        </button>
      </p>
    </div>
  );
}

function FilterField({
  label,
  id,
  children,
}: {
  label: string;
  id: string;
  children: React.ReactNode;
}) {
  return (
    <VcFilterField label={label} id={id}>
      {children}
    </VcFilterField>
  );
}

function VcFilterField({
  label,
  id,
  children,
}: {
  label: string;
  id: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="font-label text-label-md text-text-muted">
        {label}
      </label>
      {children}
    </div>
  );
}

function FilterSelect({
  label,
  id,
  value,
  onChange,
  options,
}: {
  label: string;
  id: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <FilterField label={label} id={id}>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 rounded border border-outline bg-surface-subtle text-body-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
      >
        {options.map((opt) => (
          <option key={opt} value={opt === "All" ? "All" : opt}>
            {opt === "All"
              ? id.includes("status")
                ? "All Statuses"
                : id.includes("city")
                  ? "All Cities"
                  : id.includes("doc")
                    ? "All Documents"
                    : id.includes("type")
                      ? "All Types"
                      : "All"
              : opt}
          </option>
        ))}
      </select>
    </FilterField>
  );
}

function VcTableHeader({
  count,
  onToggleEmpty,
}: {
  count: number;
  onToggleEmpty: () => void;
}) {
  return (
    <VcTableHeaderInner count={count} onToggleEmpty={onToggleEmpty} />
  );
}

function VcTableHeaderInner({
  count,
  onToggleEmpty,
}: {
  count: number;
  onToggleEmpty: () => void;
}) {
  return (
    <div className="px-gutter-lg py-gutter-md border-b border-outline flex flex-wrap items-center justify-between gap-gutter-sm">
      <div className="flex items-center gap-gutter-sm">
        <h3 className="font-headline text-headline-sm text-on-surface">
          Pending Applications
        </h3>
        <span className="px-2 py-0.5 rounded-full bg-primary-tint text-primary font-label text-label-sm tabular-nums">
          {count} shown
        </span>
      </div>
      <button
        type="button"
        onClick={onToggleEmpty}
        className="px-3 py-1.5 rounded border border-outline bg-surface-subtle hover:bg-surface-muted text-text-muted font-label text-label-md transition-colors duration-state-change"
      >
        Preview Empty Queue
      </button>
    </div>
  );
}

function ApplicationRow({
  app,
  selected,
  onReview,
}: {
  app: VerificationApplication;
  selected: boolean;
  onReview: () => void;
}) {
  const docCls =
    app.docComplete === "Complete"
      ? "bg-success-container text-on-success-container"
      : "bg-warning-container text-on-warning-container";

  return (
    <tr
      className={`${selected ? "bg-primary-tint/50" : "hover:bg-surface-subtle"} transition-colors duration-state-change`}
    >
      <td className="px-gutter-lg py-3.5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center font-label text-label-md shrink-0">
            {app.initials}
          </div>
          <div className="flex flex-col">
            <span className="font-title text-title-md text-on-surface">
              {app.name}
            </span>
            <span className="font-label text-label-md text-text-muted tabular-nums">
              {app.id}
            </span>
          </div>
        </div>
      </td>
      <td className="px-gutter-md py-3.5 font-body text-body-sm text-on-surface">
        {app.type}
      </td>
      <td className="px-gutter-md py-3.5">
        <div className="flex flex-col">
          <span className="font-body text-body-sm text-on-surface tabular-nums">
            {app.phone}
          </span>
          <span className="font-label text-label-md text-text-muted">
            {app.email}
          </span>
        </div>
      </td>
      <td className="px-gutter-md py-3.5">
        <div className="flex flex-col">
          <span className="font-body text-body-sm text-on-surface">
            {app.city}
          </span>
          <span className="font-label text-label-md text-text-muted">
            {app.state}
          </span>
        </div>
      </td>
      <td className="px-gutter-md py-3.5 font-body text-body-sm text-on-surface tabular-nums">
        {app.submitted}
      </td>
      <td className="px-gutter-md py-3.5">
        <div className="flex flex-col items-start gap-1">
          <span className="font-label text-label-md text-on-surface tabular-nums">
            {app.docSummary}
          </span>
          <span
            className={`px-2 py-0.5 rounded-full font-label text-label-sm ${docCls}`}
          >
            {app.docComplete}
          </span>
        </div>
      </td>
      <td className="px-gutter-md py-3.5">
        <span
          className={`inline-flex px-2.5 py-0.5 rounded-full font-label text-label-sm ${applicationStatusBadge[app.status]}`}
        >
          {app.status}
        </span>
      </td>
      <td className="px-gutter-md py-3.5">
        <span
          className={`inline-flex px-2.5 py-0.5 rounded-full font-label text-label-sm ${priorityBadge[app.priority]}`}
        >
          {app.priority}
        </span>
      </td>
      <td className="px-gutter-lg py-3.5 text-right">
        <VcRowActions selected={selected} onReview={onReview} />
      </td>
    </tr>
  );
}

function VcRowActions({
  selected,
  onReview,
}: {
  selected: boolean;
  onReview: () => void;
}) {
  return (
    <div className="inline-flex items-center gap-1.5">
      <button
        type="button"
        onClick={onReview}
        className={`px-3 py-1.5 rounded font-label text-label-md transition-colors duration-state-change ${
          selected
            ? "bg-primary text-on-primary"
            : "bg-primary-tint text-primary hover:bg-primary hover:text-on-primary"
        }`}
      >
        Review Application
      </button>
      <button
        type="button"
        aria-label="More actions"
        className="p-1.5 rounded border border-outline bg-surface hover:bg-surface-subtle text-text-muted"
      >
        <MoreVertical className="w-4 h-4" aria-hidden />
      </button>
    </div>
  );
}

function EmptyQueue({ onReset }: { onReset: () => void }) {
  return (
    <div className="px-gutter-xl py-12 flex flex-col items-center justify-center text-center gap-3">
      <svg
        width="96"
        height="96"
        viewBox="0 0 96 96"
        fill="none"
        aria-hidden
        className="text-primary"
      >
        <circle cx="48" cy="48" r="44" fill="#E9F3F2" />
        <rect
          x="28"
          y="24"
          width="40"
          height="48"
          rx="6"
          fill="#FFFFFF"
          stroke="#004D4D"
          strokeWidth="2"
        />
        <path
          d="M36 36H60"
          stroke="#CBD5D5"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M36 44H54"
          stroke="#CBD5D5"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="60" cy="60" r="14" fill="#36C9A5" />
        <path
          d="M54 60L58 64L66 56"
          stroke="#002018"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <h4 className="font-headline text-headline-md text-on-surface">
        No pending applications
      </h4>
      <p className="font-body text-body-md text-text-muted max-w-md">
        All applications have been reviewed. New partner submissions will appear
        in this queue automatically.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-2 px-4 py-2 rounded bg-primary hover:bg-primary-hover text-on-primary font-label text-label-md transition-colors duration-state-change"
      >
        Reset Filters &amp; Show Queue
      </button>
    </div>
  );
}

function WorkspaceHeader({ selectedId }: { selectedId: string }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
      <div>
        <h3 className="font-headline text-headline-md text-on-surface">
          Application Review Workspace
        </h3>
        <p className="font-body text-body-sm text-text-muted">
          Inspect applicant credentials, verify each uploaded document
          individually, and record your final decision.
        </p>
      </div>
      <VcSelectedIdChip id={selectedId} />
    </div>
  );
}

function VcSelectedIdChip({ id }: { id: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="font-label text-label-md text-text-muted">
        Selected Application:
      </span>
      <span className="px-2.5 py-1 rounded bg-primary-tint text-primary font-label text-label-md tabular-nums">
        {id}
      </span>
    </div>
  );
}

function VcLeftPanel({
  app,
  priorityTextClass,
}: {
  app: VerificationApplication;
  priorityTextClass: string;
}) {
  return (
    <VcLeftPanelInner app={app} priorityTextClass={priorityTextClass} />
  );
}

function VcLeftPanelInner({
  app,
  priorityTextClass,
}: {
  app: VerificationApplication;
  priorityTextClass: string;
}) {
  return (
    <div className="lg:col-span-5 flex flex-col gap-gutter-md">
      <div className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col gap-gutter-md">
        <div className="flex items-start justify-between gap-gutter-sm pb-gutter-md border-b border-outline">
          <div className="flex items-center gap-gutter-sm">
            <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline text-headline-sm shrink-0">
              {app.initials}
            </div>
            <div className="flex flex-col">
              <h4 className="font-headline text-headline-sm text-on-surface">
                {app.name}
              </h4>
              <VcProfileBadges app={app} />
            </div>
          </div>
        </div>

        <RegBlock app={app} priorityTextClass={priorityTextClass} />
        <ContactBlock app={app} />
        <ExtraBlock extra={app.extra} />
      </div>

      <ActivityLogCard />
    </div>
  );
}

function VcProfileBadges({ app }: { app: VerificationApplication }) {
  return (
    <VcProfileBadgesInner app={app} />
  );
}

function VcProfileBadgesInner({ app }: { app: VerificationApplication }) {
  return (
    <div className="flex flex-wrap items-center gap-2 mt-1">
      <span className="px-2 py-0.5 rounded-full bg-primary-tint text-primary font-label text-label-sm">
        {app.type}
      </span>
      <span
        className={`px-2 py-0.5 rounded-full font-label text-label-sm ${applicationStatusBadge[app.status]}`}
      >
        {app.status}
      </span>
    </div>
  );
}

function RegBlock({
  app,
  priorityTextClass,
}: {
  app: VerificationApplication;
  priorityTextClass: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="font-label text-label-sm text-text-muted uppercase tracking-wider">
        Registration Information
      </span>
      <div className="grid grid-cols-2 gap-gutter-sm bg-surface-subtle rounded p-gutter-md border border-outline">
        <div>
          <span className="font-label text-label-md text-text-muted block">
            Application ID
          </span>
          <span className="font-title text-title-md text-on-surface tabular-nums">
            {app.id}
          </span>
        </div>
        <div>
          <span className="font-label text-label-md text-text-muted block">
            Submitted Date
          </span>
          <span className="font-title text-title-md text-on-surface tabular-nums">
            {app.submitted}
          </span>
        </div>
        <div>
          <span className="font-label text-label-md text-text-muted block">
            License / Reg No.
          </span>
          <span className="font-title text-title-md text-on-surface tabular-nums">
            {app.licenseNo}
          </span>
        </div>
        <div>
          <span className="font-label text-label-md text-text-muted block">
            Review Priority
          </span>
          <span className={`font-title text-title-md ${priorityTextClass}`}>
            {app.priority}
          </span>
        </div>
      </div>
    </div>
  );
}

function ContactBlock({ app }: { app: VerificationApplication }) {
  const rows = [
    { icon: User, label: "Primary Contact", value: app.contactPerson },
    { icon: Phone, label: "Phone", value: app.phone },
    { icon: Mail, label: "Email", value: app.email },
    { icon: MapPin, label: "Location", value: app.address, multiline: true },
  ];

  return (
    <div className="flex flex-col gap-2">
      <span className="font-label text-label-sm text-text-muted uppercase tracking-wider">
        Contact Details
      </span>
      <div className="flex flex-col gap-2 text-body-sm">
        {rows.map((row) => (
          <div
            key={row.label}
            className={`flex items-${row.multiline ? "start" : "center"} justify-between gap-2`}
          >
            <span className="text-text-muted flex items-center gap-1.5 shrink-0">
              <row.icon className="w-3.5 h-3.5" aria-hidden />
              {row.label}
            </span>
            <span
              className={
                row.multiline
                  ? "font-body text-body-sm text-on-surface text-right"
                  : `font-title text-title-md text-on-surface${row.label === "Phone" ? " tabular-nums" : ""}`
              }
            >
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ExtraBlock({
  extra,
}: {
  extra: { label: string; value: string }[];
}) {
  return (
    <VcExtraBlock extra={extra} />
  );
}

function VcExtraBlock({
  extra,
}: {
  extra: { label: string; value: string }[];
}) {
  return (
    <div className="flex flex-col gap-2 pt-gutter-sm border-t border-outline">
      <span className="font-label text-label-sm text-text-muted uppercase tracking-wider">
        Business &amp; Professional Details
      </span>
      <div className="grid grid-cols-2 gap-gutter-sm">
        {extra.map((item) => (
          <div
            key={item.label}
            className="bg-surface-subtle rounded p-2.5 border border-outline min-w-0"
          >
            <span className="font-label text-label-md text-text-muted block">
              {item.label}
            </span>
            <span className="font-title text-title-md text-on-surface">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ActivityLogCard() {
  return (
    <div className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col gap-gutter-md">
      <div className="flex items-center justify-between">
        <h4 className="font-headline text-headline-sm text-on-surface">
          Recent Verification Activity
        </h4>
        <span className="font-label text-label-md text-text-muted">
          Audit Log
        </span>
      </div>
      <ol className="relative border-l border-outline ml-2 flex flex-col gap-gutter-md">
        {verificationActivityLog.map((item) => (
          <li key={item.title + item.time} className="pl-5 relative">
            <span
              className={`w-2.5 h-2.5 rounded-full ${item.dotClass} absolute -left-[5.5px] top-1.5 ring-4 ring-surface`}
            />
            <div className="flex items-center justify-between gap-2">
              <span className="font-title text-title-md text-on-surface">
                {item.title}
              </span>
              <span className="font-label text-label-sm text-text-muted tabular-nums">
                {item.time}
              </span>
            </div>
            <p className="font-body text-body-sm text-text-muted mt-0.5">
              {item.body}
            </p>
            <span className="font-label text-label-md text-text-muted mt-0.5 block">
              {item.meta}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function DocumentVerificationCard({
  app,
  verifiedCount,
  totalDocs,
  docRejectOpen,
  docRejectDraft,
  onPreview,
  onDocAction,
  onRejectDraftChange,
  onConfirmReject,
}: {
  app: VerificationApplication;
  verifiedCount: number;
  totalDocs: number;
  docRejectOpen: Record<string, boolean>;
  docRejectDraft: Record<string, string>;
  onPreview: (doc: VerificationDocument) => void;
  onDocAction: (docId: string, action: DocumentStatus) => void;
  onRejectDraftChange: (docId: string, value: string) => void;
  onConfirmReject: (docId: string) => void;
}) {
  return (
    <div className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col gap-gutter-md">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-gutter-sm border-b border-outline">
        <VcDocPanelIntro />
        <span className="px-2.5 py-1 rounded-full bg-primary-tint text-primary font-label text-label-md tabular-nums">
          {verifiedCount} of {totalDocs} Verified
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch">
        {app.docs.map((doc) => (
          <DocumentCard
            key={doc.id}
            doc={doc}
            rejectOpen={!!docRejectOpen[doc.id]}
            rejectDraft={docRejectDraft[doc.id] ?? ""}
            onPreview={() => onPreview(doc)}
            onAction={(action) => onDocAction(doc.id, action)}
            onRejectDraftChange={(v) => onRejectDraftChange(doc.id, v)}
            onConfirmReject={() => onConfirmReject(doc.id)}
          />
        ))}
      </div>
    </div>
  );
}

function VcDocPanelIntro() {
  return (
    <div>
      <h4 className="font-headline text-headline-sm text-on-surface">
        Document Verification
      </h4>
      <p className="font-body text-body-sm text-text-muted">
        Verify each submitted document individually before approving the
        application.
      </p>
    </div>
  );
}

function DocumentCard({
  doc,
  rejectOpen,
  rejectDraft,
  onPreview,
  onAction,
  onRejectDraftChange,
  onConfirmReject,
}: {
  doc: VerificationDocument;
  rejectOpen: boolean;
  rejectDraft: string;
  onPreview: () => void;
  onAction: (action: DocumentStatus) => void;
  onRejectDraftChange: (v: string) => void;
  onConfirmReject: () => void;
}) {
  return (
    <div className="bg-surface-subtle rounded border border-outline p-gutter-md flex flex-col justify-between gap-3 h-full">
      <div className="flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="w-10 h-10 rounded bg-surface border border-outline flex items-center justify-center text-primary shrink-0">
            <FileText className="w-5 h-5" aria-hidden />
          </div>
          <span
            className={`px-2 py-0.5 rounded-full font-label text-label-sm ${documentStatusBadge[doc.status]}`}
          >
            {doc.status}
          </span>
        </div>
        <div>
          <h5 className="font-title text-title-md text-on-surface">{doc.name}</h5>
          <span className="font-label text-label-md text-text-muted tabular-nums block mt-0.5">
            Uploaded: {doc.uploaded}
          </span>
        </div>
        {doc.reason ? (
          <p className="font-body text-body-sm text-on-danger-container bg-danger-container/60 rounded px-2 py-1">
            Note: {doc.reason}
          </p>
        ) : null}
      </div>
      <div className="flex flex-col gap-2 pt-2 border-t border-outline">
        <button
          type="button"
          onClick={onPreview}
          className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded border border-outline bg-surface hover:bg-surface-muted text-primary font-label text-label-md transition-colors duration-state-change"
        >
          <Eye className="w-3.5 h-3.5" aria-hidden />
          View Full Document
        </button>
        <div className="grid grid-cols-3 gap-1.5">
          {(
            [
              ["Verified", "Verify"],
              ["Needs Resubmission", "Resubmit"],
              ["Rejected", "Reject"],
            ] as const
          ).map(([action, label]) => (
            <button
              key={action}
              type="button"
              onClick={() => onAction(action)}
              className="px-2 py-1 rounded border border-outline bg-surface hover:bg-surface-subtle font-label text-label-sm"
            >
              {label}
            </button>
          ))}
        </div>
        {rejectOpen ? (
          <VcRejectDocBox
            draft={rejectDraft}
            onChange={onRejectDraftChange}
            onConfirm={onConfirmReject}
          />
        ) : null}
      </div>
    </div>
  );
}

function VcRejectDocBox({
  draft,
  onChange,
  onConfirm,
}: {
  draft: string;
  onChange: (v: string) => void;
  onConfirm: () => void;
}) {
  return (
    <div className="flex flex-col gap-1.5 pt-1">
      <input
        type="text"
        value={draft}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Mandatory rejection reason..."
        className="w-full px-2.5 py-1.5 rounded border border-danger/50 bg-surface text-body-sm focus:outline-none focus:ring-1 focus:ring-danger"
      />
      <button
        type="button"
        onClick={onConfirm}
        className="px-2.5 py-1 rounded bg-danger text-on-primary font-label text-label-sm"
      >
        Save Rejection
      </button>
    </div>
  );
}

function DecisionPanel({
  app,
  verifyPct,
  allVerified,
  reviewerNotes,
  onNotesChange,
  requestChangesOpen,
  onToggleRequestChanges,
  onReject,
  onApprove,
  onSendChanges,
}: {
  app: VerificationApplication;
  verifyPct: number;
  allVerified: boolean;
  reviewerNotes: string;
  onNotesChange: (v: string) => void;
  requestChangesOpen: boolean;
  onToggleRequestChanges: () => void;
  onReject: () => void;
  onApprove: () => void;
  onSendChanges: () => void;
}) {
  return (
    <div className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col gap-gutter-md">
      <VcDecisionHeader app={app} />
      <VcProgressBar pct={verifyPct} />
      <Checklist docs={app.docs} />
      <VcNotesField value={reviewerNotes} onChange={onNotesChange} />
      {requestChangesOpen ? (
        <RequestChangesBox docs={app.docs} onCancel={onToggleRequestChanges} onSend={onSendChanges} />
      ) : null}
      <VcDecisionActions
        allVerified={allVerified}
        onReject={onReject}
        onRequestChanges={onToggleRequestChanges}
        onApprove={onApprove}
      />
    </div>
  );
}

function VcDecisionHeader({ app }: { app: VerificationApplication }) {
  return (
    <VcDecisionHeaderInner app={app} />
  );
}

function VcDecisionHeaderInner({ app }: { app: VerificationApplication }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 pb-gutter-sm border-b border-outline">
      <div>
        <h4 className="font-headline text-headline-sm text-on-surface">
          Application Decision Panel
        </h4>
        <p className="font-body text-body-sm text-text-muted">
          Final partner onboarding decision &amp; compliance checklist.
        </p>
      </div>
      <div className="flex items-center gap-2">
        <span className="font-label text-label-md text-text-muted">Status:</span>
        <span
          className={`px-2.5 py-1 rounded-full font-label text-label-md ${applicationStatusBadge[app.status]}`}
        >
          {app.status}
        </span>
      </div>
    </div>
  );
}

function VcProgressBar({ pct }: { pct: number }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <span className="font-label text-label-md text-on-surface">
          Document Verification Completion
        </span>
        <span className="font-title text-title-md text-primary tabular-nums">
          {pct}%
        </span>
      </div>
      <div className="w-full h-2.5 rounded-full bg-surface-muted overflow-hidden">
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-state-change"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function Checklist({ docs }: { docs: VerificationDocument[] }) {
  return (
    <div className="bg-surface-subtle rounded border border-outline p-gutter-md flex flex-col gap-2">
      <span className="font-label text-label-sm text-text-muted uppercase tracking-wider">
        Verification Checklist
      </span>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {docs.map((doc) => {
          const verified = doc.status === "Verified";
          return (
            <VcCheckRow key={doc.id} doc={doc} verified={verified} />
          );
        })}
      </div>
    </div>
  );
}

function VcCheckRow({
  doc,
  verified,
}: {
  doc: VerificationDocument;
  verified: boolean;
}) {
  return (
    <div className="flex items-center gap-2">
      {verified ? (
        <CheckCircle2 className="w-4 h-4 text-success shrink-0" aria-hidden />
      ) : (
        <Circle className="w-4 h-4 text-text-muted shrink-0" aria-hidden />
      )}
      <span
        className={`font-body text-body-sm ${verified ? "text-on-surface" : "text-text-muted"}`}
      >
        {doc.name}
      </span>
    </div>
  );
}

function VcNotesField({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor="reviewer-notes"
        className="font-label text-label-md text-on-surface"
      >
        Reviewer Notes
      </label>
      <textarea
        id="reviewer-notes"
        rows={2}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Add internal compliance notes or instructions for the applicant..."
        className="w-full px-3 py-2 rounded border border-outline bg-surface-subtle text-body-sm text-on-surface placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
      />
    </div>
  );
}

function RequestChangesBox({
  docs,
  onCancel,
  onSend,
}: {
  docs: VerificationDocument[];
  onCancel: () => void;
  onSend: () => void;
}) {
  return (
    <div className="bg-warning-container/60 border border-warning/30 rounded p-gutter-md flex flex-col gap-2">
      <span className="font-title text-title-md text-on-warning-container">
        Specify Missing or Incorrect Documents
      </span>
      <VcRequestChecks docs={docs} />
      <div className="flex items-center justify-end gap-2 mt-1">
        <button
          type="button"
          onClick={onCancel}
          className="px-3 py-1.5 rounded border border-outline bg-surface text-text-muted font-label text-label-md"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onSend}
          className="px-3.5 py-1.5 rounded bg-warning text-on-primary font-label text-label-md"
        >
          Send Change Request
        </button>
      </div>
    </div>
  );
}

function VcRequestChecks({ docs }: { docs: VerificationDocument[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
      {docs.map((doc) => (
        <label
          key={doc.id}
          className="flex items-center gap-2 font-body text-body-sm text-on-surface cursor-pointer"
        >
          <input
            type="checkbox"
            defaultChecked={doc.status !== "Verified"}
            className="rounded border-outline text-primary focus:ring-primary"
          />
          <span>{doc.name}</span>
        </label>
      ))}
    </div>
  );
}

function VcDecisionActions({
  allVerified,
  onReject,
  onRequestChanges,
  onApprove,
}: {
  allVerified: boolean;
  onReject: () => void;
  onRequestChanges: () => void;
  onApprove: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-2 border-t border-outline">
      <p className="font-body text-body-sm text-text-muted flex items-center gap-1.5">
        {allVerified ? (
          <>
            <CheckCircle2 className="w-4 h-4 text-success shrink-0" aria-hidden />
            <span>All mandatory documents verified. Ready for approval.</span>
          </>
        ) : (
          <>
            <Info className="w-4 h-4 text-primary shrink-0" aria-hidden />
            <span>
              All mandatory documents must be verified before approval.
            </span>
          </>
        )}
      </p>
      <div className="flex flex-wrap items-center gap-gutter-sm">
        <button
          type="button"
          onClick={onReject}
          className="px-4 py-2 rounded border border-danger/30 bg-danger-container hover:bg-danger/10 text-on-danger-container font-label text-label-lg transition-colors duration-state-change"
        >
          Reject Application
        </button>
        <button
          type="button"
          onClick={onRequestChanges}
          className="px-4 py-2 rounded border border-outline bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-lg transition-colors duration-state-change"
        >
          Request Changes
        </button>
        <button
          type="button"
          disabled={!allVerified}
          onClick={onApprove}
          className="px-4 py-2 rounded bg-primary hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed text-on-primary font-label text-label-lg transition-colors duration-state-change"
        >
          Approve Application
        </button>
      </div>
    </div>
  );
}

function DocPreviewModal({
  doc,
  applicant,
  onClose,
}: {
  doc: VerificationDocument;
  applicant: string;
  onClose: () => void;
}) {
  return (
    <div
      role="dialog"
      aria-modal
      aria-labelledby="doc-modal-title"
      className="fixed inset-0 z-50 bg-on-background/50 flex items-center justify-center p-gutter-lg"
    >
      <div className="bg-surface rounded-md border border-outline card-shadow w-full max-w-2xl overflow-hidden flex flex-col">
        <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between">
          <VcModalHead doc={doc} />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close document preview"
            className="p-1.5 rounded text-text-muted hover:bg-surface-subtle hover:text-on-surface"
          >
            <X className="w-5 h-5" aria-hidden />
          </button>
        </div>
        <div className="p-gutter-xl bg-surface-subtle flex flex-col items-center justify-center gap-3 min-h-64 border-b border-outline">
          <div className="w-full max-w-md bg-surface rounded border border-outline p-gutter-lg card-shadow flex flex-col gap-3">
            <VcStatutoryHeader />
            <p className="font-headline text-headline-md text-on-surface">
              {doc.name}
            </p>
            <p className="font-body text-body-sm text-text-muted">
              Verified digital document preview for Speed24/7 partner onboarding
              compliance.
            </p>
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-outline text-body-sm">
              <VcModalMeta label="Applicant" value={applicant} />
              <VcModalMeta label="Status" value={doc.status} />
            </div>
          </div>
        </div>
        <div className="px-gutter-lg py-gutter-md flex items-center justify-end gap-2 bg-surface">
          {doc.fileUrl ? (
            <a
              href={doc.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded border border-outline bg-surface text-on-surface font-label text-label-md hover:bg-surface-subtle"
            >
              Open file
            </a>
          ) : null}
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md"
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
}

function VcModalHead({ doc }: { doc: VerificationDocument }) {
  return (
    <div>
      <h4
        id="doc-modal-title"
        className="font-headline text-headline-sm text-on-surface"
      >
        Document Preview
      </h4>
      <p className="font-body text-body-sm text-text-muted">
        Uploaded {doc.uploaded}
      </p>
    </div>
  );
}

function VcStatutoryHeader() {
  return (
    <div className="flex items-center justify-between border-b border-outline pb-2">
      <span className="font-label text-label-sm text-primary uppercase tracking-wider">
        GOVERNMENT / STATUTORY RECORD
      </span>
      <span className="px-2 py-0.5 rounded-full bg-primary-tint text-primary font-label text-label-sm">
        High-Res Scan
      </span>
    </div>
  );
}

function VcModalMeta({ label, value }: { label: string; value: string }) {
  return (
    <nav>
      <span className="text-text-muted block">{label}</span>
      <span className="font-title text-title-md text-on-surface">{value}</span>
    </nav>
  );
}

function RejectModal({
  appName,
  reason,
  onReasonChange,
  onClose,
  onConfirm,
}: {
  appName: string;
  reason: string;
  onReasonChange: (v: string) => void;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <div
      role="dialog"
      aria-modal
      aria-labelledby="reject-modal-title"
      className="fixed inset-0 z-50 bg-on-background/50 flex items-center justify-center p-gutter-lg"
    >
      <VcRejectModal
        appName={appName}
        reason={reason}
        onReasonChange={onReasonChange}
        onClose={onClose}
        onConfirm={onConfirm}
      />
    </div>
  );
}

function VcRejectModal({
  appName,
  reason,
  onReasonChange,
  onClose,
  onConfirm,
}: {
  appName: string;
  reason: string;
  onReasonChange: (v: string) => void;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className="bg-surface rounded-md border border-outline card-shadow w-full max-w-md overflow-hidden flex flex-col">
      <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between">
        <h4
          id="reject-modal-title"
          className="font-headline text-headline-sm text-on-danger-container"
        >
          Confirm Application Rejection
        </h4>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close rejection dialog"
          className="p-1.5 rounded text-text-muted hover:bg-surface-subtle"
        >
          <X className="w-5 h-5" aria-hidden />
        </button>
      </div>
      <div className="p-gutter-lg flex flex-col gap-3">
        <p className="font-body text-body-md text-on-surface">
          Reject <strong>{appName}</strong>? This action will notify the applicant
          and cannot be undone without a new submission.
        </p>
        <textarea
          rows={3}
          value={reason}
          onChange={(e) => onReasonChange(e.target.value)}
          placeholder="Provide rejection reason for audit trail..."
          className="w-full px-3 py-2 rounded border border-outline bg-surface-subtle text-body-sm focus:outline-none focus:border-danger focus:ring-1 focus:ring-danger"
        />
      </div>
      <div className="px-gutter-lg py-gutter-md border-t border-outline flex items-center justify-end gap-2 bg-surface-subtle">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded border border-outline bg-surface text-text-muted font-label text-label-md"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className="px-4 py-2 rounded bg-danger text-on-primary font-label text-label-md"
        >
          Confirm Reject
        </button>
      </div>
    </div>
  );
}

function Toast({ message }: { message: string }) {
  return (
    <VcToast message={message} />
  );
}

function VcToast({ message }: { message: string }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-md bg-primary text-on-primary card-shadow flex items-center gap-2 font-label text-label-md">
      <CheckCircle2 className="w-4 h-4 text-accent shrink-0" aria-hidden />
      <span>{message}</span>
    </div>
  );
}