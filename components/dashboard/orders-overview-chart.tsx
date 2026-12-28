"use client";

import { useState } from "react";
import { SegmentToggle } from "./segment-toggle";

const chartLabels: Record<string, string[]> = {
  "7d": ["22 Dec", "23 Dec", "24 Dec", "25 Dec", "26 Dec", "27 Dec", "28 Dec"],
  "30d": ["01 Dec", "05 Dec", "10 Dec", "15 Dec", "20 Dec", "24 Dec", "28 Dec"],
  "12m": ["Jan", "Mar", "May", "Jul", "Sep", "Nov", "Dec"],
};

export function OrdersOverviewChart() {
  const [labels, setLabels] = useState(chartLabels["7d"]);

  return (
    <article className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col justify-between">
      <div className="flex flex-wrap items-start justify-between gap-gutter-md mb-gutter-md">
        <div>
          <h2 className="font-headline text-headline-sm text-on-surface">
            Orders Overview
          </h2>
          <p className="font-body text-body-sm text-text-muted mt-0.5">
            Order performance over time.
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

          <SegmentToggle
            ariaLabel="Orders overview timeframe"
            defaultId="7d"
            compact
            segments={[
              { id: "7d", label: "7 Days" },
              { id: "30d", label: "30 Days" },
              { id: "12m", label: "12 Months" },
            ]}
            onChange={(id) => setLabels(chartLabels[id] ?? chartLabels["7d"])}
          />
        </div>
      </div>

      <div className="w-full pt-gutter-sm">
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
            <line x1="44" y1="20" x2="664" y2="20" stroke="#E1E7E7" strokeDasharray="3 3" />
            <text x="36" y="24" textAnchor="end">
              1,500
            </text>
            <line x1="44" y1="65" x2="664" y2="65" stroke="#E1E7E7" strokeDasharray="3 3" />
            <text x="36" y="69" textAnchor="end">
              1,125
            </text>
            <line x1="44" y1="110" x2="664" y2="110" stroke="#E1E7E7" strokeDasharray="3 3" />
            <text x="36" y="114" textAnchor="end">
              750
            </text>
            <line x1="44" y1="155" x2="664" y2="155" stroke="#E1E7E7" strokeDasharray="3 3" />
            <text x="36" y="159" textAnchor="end">
              375
            </text>
            <line x1="44" y1="200" x2="664" y2="200" stroke="#CBD5D5" />
            <text x="36" y="204" textAnchor="end">
              0
            </text>
          </g>

          <path
            d="M 44 102 C 110 88, 130 76, 147 78 C 195 82, 225 58, 250 54 C 295 46, 325 66, 354 62 C 405 56, 430 38, 457 40 C 505 44, 535 32, 560 30 C 605 26, 635 28, 664 24 L 664 200 L 44 200 Z"
            fill="url(#totalTealFill)"
          />
          <path
            d="M 44 102 C 110 88, 130 76, 147 78 C 195 82, 225 58, 250 54 C 295 46, 325 66, 354 62 C 405 56, 430 38, 457 40 C 505 44, 535 32, 560 30 C 605 26, 635 28, 664 24"
            fill="none"
            stroke="#004D4D"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M 44 118 C 110 105, 130 94, 147 96 C 195 100, 225 78, 250 74 C 295 66, 325 84, 354 80 C 405 74, 430 58, 457 60 C 505 64, 535 50, 560 48 C 605 44, 635 46, 664 42 L 664 200 L 44 200 Z"
            fill="url(#completedMintFill)"
          />
          <path
            d="M 44 118 C 110 105, 130 94, 147 96 C 195 100, 225 78, 250 74 C 295 66, 325 84, 354 80 C 405 74, 430 58, 457 60 C 505 64, 535 50, 560 48 C 605 44, 635 46, 664 42"
            fill="none"
            stroke="#36C9A5"
            strokeWidth="2.25"
            strokeLinecap="round"
          />
          <path
            d="M 44 188 C 110 185, 130 187, 147 186 C 195 184, 225 182, 250 184 C 295 186, 325 183, 354 185 C 405 187, 430 184, 457 183 C 505 185, 535 186, 560 184 C 605 182, 635 185, 664 183"
            fill="none"
            stroke="#DC2626"
            strokeWidth="2"
            strokeDasharray="4 3"
            strokeLinecap="round"
          />
          <circle cx="44" cy="102" r="3.5" fill="#FFFFFF" stroke="#004D4D" strokeWidth="2" />
          <circle cx="250" cy="54" r="3.5" fill="#FFFFFF" stroke="#004D4D" strokeWidth="2" />
          <circle cx="457" cy="40" r="3.5" fill="#FFFFFF" stroke="#004D4D" strokeWidth="2" />
          <circle cx="664" cy="24" r="4" fill="#004D4D" stroke="#FFFFFF" strokeWidth="2" />

          <g fontFamily="Inter, sans-serif" fontSize="11" fill="#576060">
            {labels.map((label, idx) => {
              const xPositions = [44, 147, 250, 354, 457, 560, 664];
              return (
                <text
                  key={`${label}-${idx}`}
                  x={xPositions[idx]}
                  y="222"
                  textAnchor="middle"
                >
                  {label}
                </text>
              );
            })}
          </g>
        </svg>
      </div>
    </article>
  );
}