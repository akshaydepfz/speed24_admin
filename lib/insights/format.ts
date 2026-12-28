const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const inrCompact = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  notation: "compact",
  maximumFractionDigits: 1,
});

const countFmt = new Intl.NumberFormat("en-IN");

export function formatInr(value: number): string {
  return inr.format(value ?? 0);
}

export function formatInrCompact(value: number): string {
  if (!value || value < 100000) return formatInr(value);
  return inrCompact.format(value);
}

export function formatCount(value: number): string {
  return countFmt.format(value ?? 0);
}

export function formatTrendPct(pct: number): { label: string; positive: boolean } {
  const n = Number.isFinite(pct) ? pct : 0;
  const sign = n > 0 ? "+" : "";
  return { label: `${sign}${n.toFixed(1)}%`, positive: n >= 0 };
}

export function formatPercent(value: number, digits = 1): string {
  return `${(value ?? 0).toFixed(digits)}%`;
}

export function rangeCaption(range: string): string {
  switch (range) {
    case "today":
      return "Today";
    case "7d":
      return "Last 7 days";
    case "30d":
      return "Last 30 days";
    case "90d":
      return "Last 90 days";
    case "year":
      return "This year";
    case "12m":
      return "Last 12 months";
    default:
      return "Selected period";
  }
}

const placedFmt = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

export function formatPlacedAt(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return placedFmt.format(d);
}