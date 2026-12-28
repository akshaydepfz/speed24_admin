"use client";

import { useState } from "react";

type Segment = { id: string; label: string };

type SegmentToggleProps = {
  segments: Segment[];
  defaultId: string;
  ariaLabel: string;
  compact?: boolean;
  dense?: boolean;
  onChange?: (id: string) => void;
};

const activeClass = "bg-primary text-on-primary";
const inactiveClass = "text-text-muted hover:text-on-surface";

export function SegmentToggle({
  segments,
  defaultId,
  ariaLabel,
  compact,
  dense,
  onChange,
}: SegmentToggleProps) {
  const [active, setActive] = useState(defaultId);

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={`inline-flex items-center ${compact ? "p-0.5" : "p-1"} rounded bg-surface border border-outline card-shadow`}
    >
      {segments.map((segment) => {
        const isActive = segment.id === active;
        return (
          <button
            key={segment.id}
            type="button"
            onClick={() => {
              setActive(segment.id);
              onChange?.(segment.id);
            }}
            className={`${
              compact || dense ? "px-2.5 py-1 rounded-sm" : "px-3 py-1.5 rounded-sm"
            } font-label text-label-md transition-colors duration-state-change whitespace-nowrap ${
              isActive ? activeClass : inactiveClass
            }`}
          >
            {segment.label}
          </button>
        );
      })}
    </div>
  );
}