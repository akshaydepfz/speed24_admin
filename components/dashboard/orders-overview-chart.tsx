import type { ChartPaths } from "@/lib/insights/chart-paths";

type OrdersOverviewChartProps = {
  chart: ChartPaths;
  rangeCaption: string;
};

export function OrdersOverviewChart({ chart, rangeCaption }: OrdersOverviewChartProps) {
  const hasData = chart.labels.length > 0;
  const xPositions =
    chart.labels.length <= 1
      ? [44]
      : chart.labels.map((_, i) => {
          const left = 44;
          const right = 664;
          const step = (right - left) / (chart.labels.length - 1);
          return left + step * i;
        });

  return (
    <article className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col justify-between">
      <div className="flex flex-wrap items-start justify-between gap-gutter-md mb-gutter-md">
        <div>
          <h2 className="font-headline text-headline-sm text-on-surface">
            Orders Overview
          </h2>
          <p className="font-body text-body-sm text-text-muted mt-0.5">
            Order performance for {rangeCaption.toLowerCase()}.
          </p>
        </div>

        <div className="flex items-center gap-gutter-md">
          <div className="hidden sm:flex items-center gap-gutter-md">
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-text-muted">
              <span className="w-2.5 h-2.5 rounded-full bg-primary" />
              Total Orders
            </span>
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-text-muted">
              <span className="w-2.5 h-2.5 rounded-full bg-accent" />
              Completed
            </span>
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-text-muted">
              <span className="w-2.5 h-2.5 rounded-full bg-danger" />
              Cancelled
            </span>
          </div>
        </div>
      </div>

      <div className="w-full pt-gutter-sm">
        {!hasData ? (
          <div className="flex h-60 items-center justify-center font-body text-body-md text-text-muted">
            No order activity in this period.
          </div>
        ) : (
          <svg
            viewBox="0 0 680 240"
            className="w-full h-60 overflow-visible"
            role="img"
            aria-label="Area and line chart showing Total Orders, Completed Orders, and Cancelled Orders over time"
          >
            <defs>
              <linearGradient id="totalTealFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#004D4D" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#004D4D" stopOpacity="0.01" />
              </linearGradient>
              <linearGradient id="completedMintFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#36C9A5" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#36C9A5" stopOpacity="0.01" />
              </linearGradient>
            </defs>

            <g className="text-text-muted" fontFamily="Inter, sans-serif" fontSize="11" fill="#576060">
              {[0, 1, 2, 3, 4].map((i) => {
                const y = 20 + i * 45;
                return (
                  <g key={i}>
                    <line
                      x1="44"
                      y1={y}
                      x2="664"
                      y2={y}
                      stroke={i === 4 ? "#CBD5D5" : "#E1E7E7"}
                      strokeDasharray={i === 4 ? undefined : "3 3"}
                    />
                    <text x="36" y={y + 4} textAnchor="end">
                      {chart.yTicks[i]?.toLocaleString("en-IN") ?? "0"}
                    </text>
                  </g>
                );
              })}
            </g>

            {chart.totalArea ? (
              <path d={chart.totalArea} fill="url(#totalTealFill)" />
            ) : null}
            {chart.totalLine ? (
              <path
                d={chart.totalLine}
                fill="none"
                stroke="#004D4D"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            ) : null}
            {chart.completedArea ? (
              <path d={chart.completedArea} fill="url(#completedMintFill)" />
            ) : null}
            {chart.completedLine ? (
              <path
                d={chart.completedLine}
                fill="none"
                stroke="#36C9A5"
                strokeWidth="2.25"
                strokeLinecap="round"
              />
            ) : null}
            {chart.cancelledLine ? (
              <path
                d={chart.cancelledLine}
                fill="none"
                stroke="#DC2626"
                strokeWidth="2"
                strokeDasharray="4 3"
                strokeLinecap="round"
              />
            ) : null}

            <g fontFamily="Inter, sans-serif" fontSize="11" fill="#576060">
              {chart.labels.map((label, idx) => (
                <text
                  key={`${label}-${idx}`}
                  x={xPositions[idx]}
                  y="222"
                  textAnchor="middle"
                >
                  {label}
                </text>
              ))}
            </g>
          </svg>
        )}
      </div>
    </article>
  );
}