import { Shimmer } from "@/components/ui/shimmer";

export type ListPageShimmerProps = {
  statCards?: number;
  showTabs?: boolean;
  tableRows?: number;
  variant?: "default" | "appointments" | "verification";
};

function StatCardShimmer() {
  return (
    <div className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col gap-gutter-md">
      <div className="flex justify-between">
        <Shimmer className="h-4 w-24" />
        <Shimmer className="h-10 w-10 rounded" />
      </div>
      <Shimmer className="h-8 w-20" />
      <Shimmer className="h-3 w-full max-w-[140px]" />
    </div>
  );
}

function TableShimmer({
  rows,
  cols,
  compact,
}: {
  rows: number;
  cols: number;
  compact?: boolean;
}) {
  const px = compact ? "px-gutter-md" : "px-gutter-lg";
  return (
    <>
      <div className={`border-b border-outline bg-surface-subtle ${px}`}>
        <div className="flex gap-gutter-md py-3">
          {Array.from({ length: cols }).map((_, i) => (
            <Shimmer
              key={i}
              className={`h-3 ${i === 0 ? "w-8" : "flex-1 max-w-24"}`}
            />
          ))}
        </div>
      </div>
      <div className="divide-y divide-outline">
        {Array.from({ length: rows }).map((_, r) => (
          <div key={r} className={`flex items-center gap-gutter-md ${px} py-4`}>
            {Array.from({ length: cols }).map((_, c) => (
              <Shimmer
                key={c}
                className={`h-4 ${c === 0 ? "w-10" : "flex-1 max-w-32"}`}
              />
            ))}
          </div>
        ))}
      </div>
    </>
  );
}

export function ListPageShimmer({
  statCards = 4,
  showTabs = true,
  tableRows = 8,
  variant = "default",
}: ListPageShimmerProps) {
  const statGrid =
    statCards === 3
      ? "grid-cols-1 md:grid-cols-3"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <div
      className="flex flex-col gap-gutter-lg"
      role="status"
      aria-busy="true"
      aria-label="Loading page"
    >
      <span className="sr-only">Loading…</span>

      <section className="flex flex-wrap items-center justify-between gap-gutter-md">
        <Shimmer className="h-5 w-full max-w-md" />
        <div className="flex gap-gutter-sm">
          <Shimmer className="h-10 w-32" />
          <Shimmer className="h-10 w-36" />
        </div>
      </section>

      {statCards > 0 ? (
        <section className={`grid gap-gutter-md items-stretch ${statGrid}`}>
          {Array.from({ length: statCards }).map((_, i) => (
            <StatCardShimmer key={i} />
          ))}
        </section>
      ) : null}

      {variant === "appointments" ? (
        <section className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-gutter-lg">
          <div className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col gap-3">
            <Shimmer className="h-5 w-36" />
            {Array.from({ length: 3 }).map((_, i) => (
              <Shimmer key={i} className="h-12 w-full" />
            ))}
          </div>
          <AppointmentsSidebarShimmer />
        </section>
      ) : null}

      {showTabs ? (
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <Shimmer key={i} className="h-9 w-24 rounded-full" />
          ))}
        </div>
      ) : null}

      <section className="flex flex-wrap items-center justify-between gap-gutter-md">
        <Shimmer className="h-11 w-full max-w-md rounded" />
        <Shimmer className="h-10 w-28" />
      </section>

      {variant === "verification" ? (
        <VerificationSplitShimmer />
      ) : (
        <div className="bg-surface rounded-md border border-outline card-shadow overflow-hidden">
          <TableShimmer rows={tableRows} cols={7} />
          <div className="flex items-center justify-between border-t border-outline px-gutter-md py-3">
            <Shimmer className="h-4 w-40" />
            <div className="flex gap-2">
              <Shimmer className="h-9 w-9" />
              <Shimmer className="h-9 w-9" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function AppointmentsSidebarShimmer() {
  return (
    <div className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col gap-3">
      <Shimmer className="h-5 w-40" />
      <Shimmer className="h-3 w-28" />
      {Array.from({ length: 5 }).map((_, i) => (
        <Shimmer key={i} className="h-14 w-full" />
      ))}
    </div>
  );
}

function VerificationSplitShimmer() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
      <VerificationListShimmer />
      <VerificationDetailShimmer />
    </div>
  );
}

function VerificationListShimmer() {
  return (
    <div className="lg:col-span-5 bg-surface rounded-md border border-outline card-shadow overflow-hidden">
      <TableShimmer rows={6} cols={4} compact />
    </div>
  );
}

function VerificationDetailShimmer() {
  return (
    <div className="lg:col-span-7 bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col gap-gutter-md min-h-[420px]">
      <Shimmer className="h-6 w-48" />
      <Shimmer className="h-4 w-full max-w-lg" />
      <VerificationDocGridShimmer />
      <Shimmer className="h-40 w-full" />
      <div className="flex gap-2 mt-auto">
        <Shimmer className="h-10 flex-1" />
        <Shimmer className="h-10 flex-1" />
      </div>
    </div>
  );
}

function VerificationDocGridShimmer() {
  return (
    <div className="grid grid-cols-2 gap-gutter-md">
      <Shimmer className="h-24 w-full" />
      <Shimmer className="h-24 w-full" />
    </div>
  );
}