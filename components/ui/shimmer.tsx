import type { CSSProperties } from "react";

type ShimmerProps = {
  className?: string;
  style?: CSSProperties;
  rounded?: "sm" | "md" | "full";
};

const roundedClass = {
  sm: "rounded-sm",
  md: "rounded",
  full: "rounded-full",
} as const;

/** Animated placeholder block; use inside skeleton layouts only. */
export function Shimmer({ className = "", style, rounded = "md" }: ShimmerProps) {
  return (
    <div
      aria-hidden
      className={`shimmer ${roundedClass[rounded]} ${className}`}
      style={style}
    />
  );
}