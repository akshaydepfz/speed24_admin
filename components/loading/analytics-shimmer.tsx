import { Shimmer } from "@/components/ui/shimmer";

function MetricTileShimmer() {
  return (
    <div className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow min-h-[160px] flex flex-col gap-4">
      <div className="flex justify-between">
        <Shimmer className="h-9 w-9 rounded" />
        <Shimmer className="h-7 w-20" />
      </div>
      <Shimmer className="h-9 w-28" />
      <Shimmer className="h-8 w-full" />
    </div>
  );
}

function BlockShimmer({ tall }: { tall?: boolean }) {
  return (
    <div
      className={`bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col gap-4 ${tall ? "min-h-[280px]" : "min-h-[200px]"}`}
    >
      <Shimmer className="h-5 w-48" />
      <Shimmer className="h-3 w-72 max-w-full" />
      <Shimmer className="flex-1 min-h-32 w-full" />
    </div>
  );
}

export function AnalyticsShimmer() {
  return (
    <div
      className="flex flex-col gap-gutter-lg"
      role="status"
      aria-busy="true"
      aria-label="Loading analytics"
    >
      <span className="sr-only">Loading analytics…</span>

      <section className="flex flex-wrap items-center justify-between gap-gutter-md">
        <Shimmer className="h-5 w-full max-w-lg" />
        <div className="flex flex-wrap gap-2">
          <Shimmer className="h-10 w-72" />
          <Shimmer className="h-10 w-48" />
          <Shimmer className="h-10 w-36" />
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
        {Array.from({ length: 4 }).map((_, i) => (
          <MetricTileShimmer key={i} />
        ))}
      </section>

      <BlockShimmer tall />
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
        <BlockShimmer tall />
        <BlockShimmer tall />
      </section>
      <BlockShimmer />
      <BlockShimmer />
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
        <BlockShimmer />
        <BlockShimmer />
      </section>
      <BlockShimmer />
    </div>
  );
}