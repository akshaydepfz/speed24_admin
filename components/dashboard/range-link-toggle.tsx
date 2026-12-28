import Link from "next/link";

type Segment = { id: string; label: string };

type RangeLinkToggleProps = {
  basePath: string;
  paramName?: string;
  defaultRangeId: string;
  activeId: string;
  ariaLabel: string;
  segments: Segment[];
  compact?: boolean;
  dense?: boolean;
};

const activeClass = "bg-primary text-on-primary";
const inactiveClass = "text-text-muted hover:text-on-surface hover:bg-surface-subtle";

export function RangeLinkToggle({
  basePath,
  paramName = "range",
  defaultRangeId,
  activeId,
  ariaLabel,
  segments,
  compact,
  dense,
}: RangeLinkToggleProps) {

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={`inline-flex items-center ${compact ? "p-0.5" : "p-1"} rounded bg-surface border border-outline card-shadow`}
    >
      {segments.map((segment) => {
        const isActive = segment.id === activeId;
        const href =
          segment.id === defaultRangeId
            ? basePath
            : `${basePath}?${paramName}=${encodeURIComponent(segment.id)}`;
        return (
          <Link
            key={segment.id}
            href={href}
            className={`${
              compact || dense ? "px-2.5 py-1 rounded-sm" : "px-3 py-1.5 rounded-sm"
            } font-label text-label-md transition-colors duration-state-change whitespace-nowrap ${
              isActive ? activeClass : inactiveClass
            }`}
            aria-current={isActive ? "true" : undefined}
          >
            {segment.label}
          </Link>
        );
      })}
    </div>
  );
}