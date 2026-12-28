import { Shimmer } from "@/components/ui/shimmer";

export function LoginShimmer() {
  return (
    <div
      className="mx-auto w-full max-w-md flex flex-col gap-gutter-lg"
      role="status"
      aria-busy="true"
      aria-label="Loading sign in"
    >
      <span className="sr-only">Loading sign in…</span>
      <Shimmer className="h-10 w-10 rounded-md mx-auto" />
      <Shimmer className="h-4 w-full" />
      <div className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col gap-4">
        <Shimmer className="h-4 w-16" />
        <Shimmer className="h-11 w-full" />
        <Shimmer className="h-4 w-20" />
        <Shimmer className="h-11 w-full" />
        <Shimmer className="h-11 w-full mt-2" />
      </div>
    </div>
  );
}