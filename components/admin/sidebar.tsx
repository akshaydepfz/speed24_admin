"use client";

import {
  BarChart3,
  Bike,
  CalendarCheck,
  HeartPulse,
  Headset,
  LayoutDashboard,
  LogOut,
  Package,
  Settings,
  ShieldCheck,
  Stethoscope,
  Store,
  UserCog,
  Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinkClass =
  "flex items-center gap-gutter-sm px-gutter-sm py-2 rounded text-sidebar-text hover:bg-secondary/60 hover:text-on-primary font-label text-label-lg transition-colors duration-state-change";

function NavLink({
  href,
  icon,
  label,
  badge,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  badge?: React.ReactNode;
}) {
  const pathname = usePathname();
  const active = href === "/" ? pathname === "/" : pathname.startsWith(href);

  const className = active
    ? "flex items-center gap-gutter-sm px-gutter-sm py-2 rounded bg-secondary text-on-primary font-label text-label-lg transition-colors duration-state-change"
    : navLinkClass;

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={badge ? `${className} justify-between` : className}
    >
      <span className="flex items-center gap-gutter-sm">
        <span
          className={
            active && href === "/" ? "text-accent [&_svg]:text-accent" : "shrink-0"
          }
        >
          {icon}
        </span>
        <span>{label}</span>
      </span>
      {badge}
    </Link>
  );
}

export function AdminSidebar() {
  return (
    <aside className="w-sidebar shrink-0 h-full bg-primary text-on-primary flex flex-col justify-between border-r border-primary-hover overflow-hidden">
      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="px-gutter-lg py-gutter-lg border-b border-secondary/50 flex items-center gap-gutter-sm">
          <div className="w-9 h-9 rounded bg-secondary flex items-center justify-center text-accent shrink-0">
            <HeartPulse className="w-5 h-5" aria-hidden />
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-headline-md text-on-primary leading-none tracking-tight">
              Speed24
            </span>
            <span className="font-label text-label-sm text-sidebar-text uppercase tracking-widest mt-1">
              ADMIN PANEL
            </span>
          </div>
        </div>

        <nav
          aria-label="Main navigation"
          className="px-gutter-md py-gutter-lg flex flex-col gap-gutter-lg"
        >
          <div className="flex flex-col gap-1">
            <span className="px-gutter-sm pb-1 font-label text-label-sm text-sidebar-text uppercase tracking-wider">
              OVERVIEW
            </span>
            <NavLink
              href="/"
              icon={
                <LayoutDashboard
                  className="w-4 h-4 text-accent shrink-0"
                  aria-hidden
                />
              }
              label="Dashboard"
            />
            <NavLink
              href="/analytics"
              icon={<BarChart3 className="w-4 h-4 shrink-0" aria-hidden />}
              label="Analytics"
            />
          </div>

          <div className="flex flex-col gap-1">
            <span className="px-gutter-sm pb-1 font-label text-label-sm text-sidebar-text uppercase tracking-wider">
              MANAGEMENT
            </span>
            <NavLink
              href="/customers"
              icon={<Users className="w-4 h-4 shrink-0" aria-hidden />}
              label="Customers"
            />
            <NavLink
              href="/medicine-orders"
              icon={<Package className="w-4 h-4 shrink-0" aria-hidden />}
              label="Medicine Orders"
            />
            <NavLink
              href="/pharmacies"
              icon={<Store className="w-4 h-4 shrink-0" aria-hidden />}
              label="Pharmacies"
            />
            <NavLink
              href="/doctors"
              icon={<Stethoscope className="w-4 h-4 shrink-0" aria-hidden />}
              label="Doctors"
            />
            <NavLink
              href="/delivery-partners"
              icon={<Bike className="w-4 h-4 shrink-0" aria-hidden />}
              label="Delivery Partners"
            />
            <NavLink
              href="/appointments"
              icon={
                <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden />
              }
              label="Appointments"
            />
          </div>

          <div className="flex flex-col gap-1">
            <span className="px-gutter-sm pb-1 font-label text-label-sm text-sidebar-text uppercase tracking-wider">
              OPERATIONS
            </span>
            <a
              href="#verification-center"
              className={`${navLinkClass} justify-between`}
            >
              <span className="flex items-center gap-gutter-sm">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden />
                <span>Verification Center</span>
              </span>
              <span className="px-1.5 py-0.5 rounded-full bg-accent text-on-accent font-label text-label-sm tabular-nums">
                23
              </span>
            </a>
            <a
              href="#support-tickets"
              className={`${navLinkClass} justify-between`}
            >
              <span className="flex items-center gap-gutter-sm">
                <Headset className="w-4 h-4 shrink-0" aria-hidden />
                <span>Support Tickets</span>
              </span>
              <span className="px-1.5 py-0.5 rounded-full bg-secondary text-sidebar-text font-label text-label-sm tabular-nums">
                12
              </span>
            </a>
          </div>

          <div className="flex flex-col gap-1">
            <span className="px-gutter-sm pb-1 font-label text-label-sm text-sidebar-text uppercase tracking-wider">
              CONFIGURATION
            </span>
            <a href="#settings" className={navLinkClass}>
              <Settings className="w-4 h-4 shrink-0" aria-hidden />
              <span>Settings</span>
            </a>
            <a href="#admin-users" className={navLinkClass}>
              <UserCog className="w-4 h-4 shrink-0" aria-hidden />
              <span>Admin Users</span>
            </a>
          </div>
        </nav>
      </div>

      <div className="shrink-0 p-gutter-md border-t border-secondary/50 flex items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm min-w-0">
          <div className="w-9 h-9 rounded-full bg-secondary border border-accent/40 flex items-center justify-center text-on-primary font-label text-label-md shrink-0">
            SA
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-title text-title-md text-on-primary truncate">
              Super Admin
            </span>
            <span className="font-label text-label-md text-sidebar-text truncate">
              admin@speed24.in
            </span>
          </div>
        </div>
        <button
          type="button"
          aria-label="Log out"
          className="p-1.5 rounded text-sidebar-text hover:text-on-primary hover:bg-secondary/60 transition-colors duration-state-change shrink-0"
        >
          <LogOut className="w-4 h-4" aria-hidden />
        </button>
      </div>
    </aside>
  );
}