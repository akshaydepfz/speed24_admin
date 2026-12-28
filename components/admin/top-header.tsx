import { Bell, Calendar, ChevronDown, Search } from "lucide-react";
import Link from "next/link";
import type { AdminHeaderConfig } from "./admin-header";
import { adminHeaders } from "./admin-header";

type AdminTopHeaderProps = {
  config?: AdminHeaderConfig;
};

export function AdminTopHeader({
  config = adminHeaders.dashboard,
}: AdminTopHeaderProps) {
  const parent = config.breadcrumbParent ?? "Overview";

  return (
    <header className="shrink-0 bg-surface border-b border-outline px-gutter-xl py-gutter-md flex items-center justify-between gap-gutter-lg z-20">
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 font-label text-label-md text-text-muted">
          {config.breadcrumbs ? (
            config.breadcrumbs.map((segment, i) => {
              const isLast = i === config.breadcrumbs!.length - 1;
              return (
                <span key={`${segment.label}-${i}`} className="contents">
                  {i > 0 && <span aria-hidden>/</span>}
                  {segment.href && !isLast ? (
                    <Link
                      href={segment.href}
                      className="hover:text-primary transition-colors duration-state-change"
                    >
                      {segment.label}
                    </Link>
                  ) : (
                    <span
                      className={
                        isLast ? "text-primary font-medium" : undefined
                      }
                    >
                      {segment.label}
                    </span>
                  )}
                </span>
              );
            })
          ) : (
            <>
              <span>{parent}</span>
              <span aria-hidden>/</span>
              <span className="text-primary font-medium">
                {config.breadcrumbCurrent}
              </span>
            </>
          )}
        </div>
        <h1 className="font-headline text-headline-md text-on-surface mt-0.5">
          {config.title}
        </h1>
      </div>

      <div className="flex items-center gap-gutter-md">
        <div className="relative w-64">
          <Search
            className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden
          />
          <input
            type="search"
            aria-label={config.searchAriaLabel ?? "Search"}
            placeholder="Search orders, pharmacies..."
            className="w-full pl-9 pr-3 py-1.5 rounded border border-outline bg-surface-subtle text-body-sm text-on-surface placeholder:text-text-secondary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>

        <div className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded bg-surface-subtle border border-outline text-text-muted font-label text-label-md">
          <Calendar className="w-4 h-4 text-primary" aria-hidden />
          <span>Mon, 28 Dec 2026</span>
        </div>

        <button
          type="button"
          aria-label="Notifications (4 unread)"
          className="relative inline-flex items-center justify-center w-9 h-9 rounded bg-surface border border-outline text-text-muted hover:bg-surface-subtle hover:text-on-surface transition-colors duration-state-change"
        >
          <Bell className="w-4 h-4" aria-hidden />
          <span
            aria-hidden
            className="absolute -top-1.5 -right-1.5 inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-danger text-on-primary font-label text-label-sm tabular-nums"
          >
            4
          </span>
        </button>

        <button
          type="button"
          className="flex items-center gap-gutter-sm pl-2 pr-2.5 py-1 rounded border border-outline bg-surface hover:bg-surface-subtle transition-colors duration-state-change"
        >
          <div className="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center font-label text-label-md">
            SA
          </div>
          <span className="font-label text-label-lg text-on-surface">
            Super Admin
          </span>
          <ChevronDown className="w-4 h-4 text-text-muted" aria-hidden />
        </button>
      </div>
    </header>
  );
}