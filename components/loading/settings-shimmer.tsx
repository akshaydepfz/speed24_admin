import { Shimmer } from "@/components/ui/shimmer";

export function SettingsShimmer() {
  return (
    <div
      className="flex flex-col gap-gutter-lg max-w-3xl"
      role="status"
      aria-busy="true"
      aria-label="Loading settings"
    >
      <span className="sr-only">Loading settings…</span>
      <div>
        <Shimmer className="h-7 w-40" />
        <Shimmer className="h-4 w-full max-w-xl mt-3" />
      </div>
      {Array.from({ length: 2 }).map((_, i) => (
        <article
          key={i}
          className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col gap-4"
        >
          <Shimmer className="h-5 w-56" />
          <Shimmer className="h-11 w-full" />
          <div className="flex items-center justify-between gap-4">
            <Shimmer className="h-4 flex-1" />
            <Shimmer className="h-6 w-12 rounded-full" />
          </div>
        </article>
      ))}
      <Shimmer className="h-11 w-36" />
    </div>
  );
}