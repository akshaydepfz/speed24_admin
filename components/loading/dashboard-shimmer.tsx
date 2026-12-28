import { Shimmer } from "@/components/ui/shimmer";

function KpiCardShimmer() {
  return (
    <div className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col gap-gutter-md min-h-[140px]">
      <div className="flex justify-between">
        <Shimmer className="h-4 w-28" />
        <Shimmer className="h-11 w-11 rounded" />
      </div>
      <Shimmer className="h-9 w-24" />
      <Shimmer className="h-8 w-full max-w-[180px]" />
    </div>
  );
}

function PanelShimmer({ minHeight }: { minHeight: string }) {
  return (
    <div
      className={`bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col gap-4 ${minHeight}`}
    >
      <Shimmer className="h-5 w-44" />
      <Shimmer className="h-3 w-64 max-w-full" />
      <Shimmer className="flex-1 min-h-24 w-full" />
    </div>
  );
}

export function DashboardShimmer() {
  return (
    <div
      className="flex flex-col gap-gutter-lg"
      role="status"
      aria-busy="true"
      aria-label="Loading dashboard"
    >
      <span className="sr-only">Loading dashboard…</span>

      <section className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-2">
          <Shimmer className="h-8 w-64" />
          <Shimmer className="h-4 w-96 max-w-full" />
        </div>
        <div className="flex gap-gutter-sm">
          <Shimmer className="h-10 w-56" />
          <Shimmer className="h-10 w-36" />
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
        {Array.from({ length: 5 }).map((_, i) => (
          <KpiCardShimmer key={i} />
        ))}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-[65fr_35fr] gap-gutter-lg">
        <PanelShimmer minHeight="min-h-[320px]" />
        <PanelShimmer minHeight="min-h-[320px]" />
      </section>

      <PanelShimmer minHeight="min-h-[144px]" />
      <PanelShimmer minHeight="min-h-[288px]" />
      <PanelShimmer minHeight="min-h-[192px]" />
    </div>
  );
}