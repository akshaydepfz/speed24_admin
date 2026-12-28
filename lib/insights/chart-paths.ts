export type ChartPoint = {
  label: string;
  total: number;
  completed: number;
  cancelled: number;
};

export type ChartPaths = {
  labels: string[];
  yTicks: number[];
  totalLine: string;
  completedLine: string;
  cancelledLine: string;
  totalArea: string;
  completedArea: string;
};

export function seriesToChartPoints<
  T extends {
    label: string;
    totalOrders: number;
    completedOrders: number;
    cancelledOrders: number;
  },
>(series: T[]): ChartPoint[] {
  return series.map((p) => ({
    label: p.label,
    total: p.totalOrders,
    completed: p.completedOrders,
    cancelled: p.cancelledOrders,
  }));
}

export function buildOrderChartPaths(
  points: ChartPoint[],
  box = { left: 44, right: 664, top: 20, bottom: 200 },
): ChartPaths {
  if (points.length === 0) {
    return {
      labels: [],
      yTicks: [0],
      totalLine: "",
      completedLine: "",
      cancelledLine: "",
      totalArea: "",
      completedArea: "",
    };
  }

  const maxVal = Math.max(
    1,
    ...points.flatMap((p) => [p.total, p.completed, p.cancelled]),
  );
  const yTicks = [maxVal, Math.round(maxVal * 0.75), Math.round(maxVal * 0.5), Math.round(maxVal * 0.25), 0];

  const spanX = box.right - box.left;
  const spanY = box.bottom - box.top;
  const step = points.length <= 1 ? 0 : spanX / (points.length - 1);

  const toY = (v: number) => box.bottom - (v / maxVal) * spanY;
  const coords = points.map((p, i) => ({
    x: box.left + step * i,
    totalY: toY(p.total),
    completedY: toY(p.completed),
    cancelledY: toY(p.cancelled),
  }));

  const line = (pick: (c: (typeof coords)[0]) => number) =>
    coords
      .map((c, i) => `${i === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${pick(c).toFixed(1)}`)
      .join(" ");

  const area = (pick: (c: (typeof coords)[0]) => number) => {
    const top = line(pick);
    const last = coords[coords.length - 1];
    const first = coords[0];
    return `${top} L ${last.x.toFixed(1)} ${box.bottom} L ${first.x.toFixed(1)} ${box.bottom} Z`;
  };

  return {
    labels: points.map((p) => p.label),
    yTicks,
    totalLine: line((c) => c.totalY),
    completedLine: line((c) => c.completedY),
    cancelledLine: line((c) => c.cancelledY),
    totalArea: area((c) => c.totalY),
    completedArea: area((c) => c.completedY),
  };
}

export function sparklinePath(
  values: number[],
  width = 80,
  height = 28,
  padding = 2,
): string {
  if (values.length === 0) return `M ${padding} ${height - padding}`;
  const max = Math.max(1, ...values);
  const min = Math.min(0, ...values);
  const span = max - min || 1;
  const step = values.length <= 1 ? 0 : (width - padding * 2) / (values.length - 1);
  return values
    .map((v, i) => {
      const x = padding + step * i;
      const y = padding + (1 - (v - min) / span) * (height - padding * 2);
      return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
}

export type DonutSegment = {
  color: string;
  dash: string;
  offset: number;
};

export type SingleSeriesPaths = {
  labels: string[];
  yTicks: number[];
  line: string;
  area: string;
};

export function buildSingleSeriesPaths(
  points: { label: string; value: number }[],
  box = { left: 60, right: 1060, top: 20, bottom: 212 },
): SingleSeriesPaths {
  if (points.length === 0) {
    return { labels: [], yTicks: [0], line: "", area: "" };
  }
  const maxVal = Math.max(1, ...points.map((p) => p.value));
  const yTicks = [maxVal, Math.round(maxVal * 0.75), Math.round(maxVal * 0.5), Math.round(maxVal * 0.25), 0];
  const spanX = box.right - box.left;
  const spanY = box.bottom - box.top;
  const step = points.length <= 1 ? 0 : spanX / (points.length - 1);
  const coords = points.map((p, i) => ({
    x: box.left + step * i,
    y: box.bottom - (p.value / maxVal) * spanY,
  }));
  const line = coords
    .map((c, i) => `${i === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(" ");
  const last = coords[coords.length - 1];
  const first = coords[0];
  const area = `${line} L ${last.x.toFixed(1)} ${box.bottom} L ${first.x.toFixed(1)} ${box.bottom} Z`;
  return { labels: points.map((p) => p.label), yTicks, line, area };
}

export function donutSegments(
  slices: { color: string; count: number }[],
  radius = 66,
): DonutSegment[] {
  const total = slices.reduce((s, x) => s + x.count, 0);
  if (total <= 0) return [];
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  return slices
    .filter((s) => s.count > 0)
    .map((slice) => {
      const len = (slice.count / total) * circumference;
      const seg = {
        color: slice.color,
        dash: `${len.toFixed(2)} ${(circumference - len).toFixed(2)}`,
        offset: -offset,
      };
      offset += len;
      return seg;
    });
}