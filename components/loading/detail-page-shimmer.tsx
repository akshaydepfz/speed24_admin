import { Shimmer } from "@/components/ui/shimmer";

export type DetailPageShimmerProps = {
  layout?: "profile" | "split";
};

export function DetailPageShimmer({ layout = "profile" }: DetailPageShimmerProps) {
  return (
    <div
      className="flex flex-col gap-gutter-lg"
      role="status"
      aria-busy="true"
      aria-label="Loading details"
    >
      <span className="sr-only">Loading details…</span>

      <section className="flex flex-wrap items-center gap-gutter-md">
        <Shimmer className="h-10 w-44" />
        <Shimmer className="h-7 w-56" />
        <Shimmer className="h-7 w-28 rounded-full" />
      </section>

      {layout === "split" ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-start">
          <div className="lg:col-span-2 flex flex-col gap-gutter-lg">
            <DetailCardShimmer rows={4} />
            <DetailCardShimmer rows={6} tall />
          </div>
          <div className="flex flex-col gap-gutter-lg">
            <DetailCardShimmer rows={5} />
            <DetailCardShimmer rows={4} />
          </div>
        </div>
      ) : (
        <>
          <HeroShimmer />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
            <DetailCardShimmer rows={6} />
            <DetailCardShimmer rows={6} />
          </div>
          <DetailCardShimmer rows={5} tall />
        </>
      )}
    </div>
  );
}

function HeroShimmer() {
  return (
    <section className="bg-surface rounded-md border border-outline card-shadow overflow-hidden">
      <div className="bg-primary-tint/60 px-gutter-lg py-gutter-lg flex flex-wrap items-center gap-gutter-lg">
        <Shimmer className="h-20 w-20 rounded-full" />
        <div className="flex flex-col gap-2 flex-1 min-w-[200px]">
          <Shimmer className="h-6 w-48" />
          <Shimmer className="h-4 w-64" />
          <Shimmer className="h-3 w-40" />
        </div>
      </div>
      <div className="p-gutter-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-2">
            <Shimmer className="h-3 w-20" />
            <Shimmer className="h-6 w-16" />
          </div>
        ))}
      </div>
    </section>
  );
}

function DetailCardShimmer({ rows, tall }: { rows: number; tall?: boolean }) {
  return (
    <article className="bg-surface rounded-md border border-outline card-shadow overflow-hidden">
      <div className="px-gutter-lg py-gutter-md border-b border-outline">
        <Shimmer className="h-5 w-40" />
      </div>
      <div className={`p-gutter-lg flex flex-col gap-4 ${tall ? "min-h-[200px]" : ""}`}>
        {Array.from({ length: rows }).map((_, i) => (
          <Shimmer key={i} className="h-4 w-full max-w-md" />
        ))}
      </div>
    </article>
  );
}