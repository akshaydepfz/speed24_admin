import type { CustomerDetailView } from "@/lib/customers/present-detail";
import {
  ArrowLeft,
  Calendar,
  Hash,
  Mail,
  MapPin,
  Package,
  Phone,
  ShoppingBag,
  User,
  Wallet,
} from "lucide-react";
import Link from "next/link";

export function CustomerDetailContent({
  customer,
}: {
  customer: CustomerDetailView;
}) {
  return (
    <div className="flex flex-col gap-gutter-lg">
      <section
        aria-label="Customer header"
        className="flex flex-wrap items-center justify-between gap-gutter-md"
      >
        <div className="flex flex-wrap items-center gap-gutter-md">
          <Link
            href="/customers"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-surface border border-outline text-on-surface hover:bg-surface-subtle font-label text-label-md transition-colors duration-state-change card-shadow"
          >
            <ArrowLeft className="w-4 h-4 text-text-muted" aria-hidden />
            Back to Customers
          </Link>
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="font-headline text-headline-md text-on-surface">
              {customer.name}
            </h2>
            <span className="px-2 py-0.5 rounded bg-surface border border-outline font-label text-label-md text-primary tabular-nums">
              {customer.displayId}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-md whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-success" />
              Registered
            </span>
          </div>
        </div>
      </section>

      <section
        aria-label="Customer overview"
        className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
      >
        <div className="bg-primary-tint px-gutter-lg py-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
          <div className="lg:col-span-5 flex items-center gap-gutter-md">
            <div className="w-20 h-20 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline text-headline-lg shrink-0 border-2 border-surface shadow-sm">
              {customer.initials}
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="font-headline text-headline-md text-on-surface">
                {customer.name}
              </h3>
              <p className="font-body text-body-sm text-text-muted">
                Speed24/7 consumer app · profile completed
              </p>
              <p className="font-label text-label-md text-text-muted tabular-nums">
                Firebase UID: {customer.firebaseUidShort}
              </p>
            </div>
          </div>
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
            <MiniStat
              icon={<ShoppingBag className="w-4 h-4" />}
              label="Total orders"
              value={String(customer.orderCount)}
            />
            <MiniStat
              icon={<Wallet className="w-4 h-4" />}
              label="Total spent"
              value={customer.totalSpent}
            />
            <MiniStat
              icon={<Calendar className="w-4 h-4" />}
              label="Joined"
              value={customer.joined}
            />
            <MiniStat
              icon={<Package className="w-4 h-4" />}
              label="Last activity"
              value={customer.lastActivity}
              compact
            />
          </div>
        </div>
      </section>

      <section
        aria-label="Customer information"
        className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch"
      >
        <InfoCard
          title="Contact"
          icon={<Phone className="w-4 h-4 text-primary" />}
        >
          <InfoRow icon={<Phone className="w-4 h-4" />} label="Phone" value={customer.phone} />
          <InfoRow icon={<Mail className="w-4 h-4" />} label="Email" value={customer.email} />
        </InfoCard>
        <InfoCard
          title="Location"
          icon={<MapPin className="w-4 h-4 text-primary" />}
        >
          <InfoRow icon={<MapPin className="w-4 h-4" />} label="City" value={customer.city} />
          <InfoRow icon={<Hash className="w-4 h-4" />} label="Pincode" value={customer.pincode} />
          <InfoRow
            icon={<MapPin className="w-4 h-4" />}
            label="Address"
            value={customer.fullAddress}
          />
        </InfoCard>
        <InfoCard
          title="Personal"
          icon={<User className="w-4 h-4 text-primary" />}
        >
          <InfoRow
            icon={<Calendar className="w-4 h-4" />}
            label="Date of birth"
            value={customer.dateOfBirth}
          />
          <InfoRow icon={<User className="w-4 h-4" />} label="Gender" value={customer.gender} />
        </InfoCard>
        <InfoCard
          title="Account"
          icon={<Hash className="w-4 h-4 text-primary" />}
        >
          <InfoRow
            icon={<Hash className="w-4 h-4" />}
            label="Customer ID"
            value={customer.displayId}
          />
          <InfoRow
            icon={<Calendar className="w-4 h-4" />}
            label="Registered on"
            value={customer.joined}
          />
          <InfoRow
            icon={<Package className="w-4 h-4" />}
            label="Last activity"
            value={customer.lastActivity}
          />
        </InfoCard>
      </section>

      <section
        aria-label="Recent orders"
        className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
      >
        <div className="px-gutter-lg py-gutter-md border-b border-outline">
          <h3 className="font-headline text-headline-sm text-on-surface">
            Recent medicine orders
          </h3>
          <p className="font-body text-body-sm text-text-muted mt-0.5">
            Latest orders placed by this customer in the Speed24/7 app.
          </p>
        </div>
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-subtle border-b border-outline">
              <tr>
                {["Order", "Status", "Total", "Placed"].map((col) => (
                  <th
                    key={col}
                    scope="col"
                    className="px-gutter-lg py-3 font-label text-label-md text-text-muted uppercase tracking-wider"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {customer.recentOrders.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-gutter-lg py-10 text-center font-body text-body-md text-text-muted"
                  >
                    No orders yet
                  </td>
                </tr>
              ) : (
                customer.recentOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="hover:bg-surface-subtle transition-colors duration-state-change"
                  >
                    <td className="px-gutter-lg py-3.5 font-title text-title-md text-on-surface tabular-nums">
                      {order.orderNumber}
                    </td>
                    <td className="px-gutter-lg py-3.5">
                      <OrderStatusBadge status={order.status} label={order.statusLabel} />
                    </td>
                    <td className="px-gutter-lg py-3.5 font-title text-title-md text-on-surface tabular-nums whitespace-nowrap">
                      {order.total}
                    </td>
                    <td className="px-gutter-lg py-3.5 font-body text-body-sm text-text-muted tabular-nums whitespace-nowrap">
                      {order.placedAt}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function MiniStat({
  icon,
  label,
  value,
  compact,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  compact?: boolean;
}) {
  return (
    <article className="bg-surface/80 rounded-md border border-outline/80 p-gutter-md card-shadow">
      <div className="flex items-center gap-2 text-text-muted mb-1">
        {icon}
        <span className="font-label text-label-md">{label}</span>
      </div>
      <p
        className={`font-display text-display-sm text-on-surface tabular-nums ${compact ? "text-body-md font-title text-title-md" : ""}`}
      >
        {value}
      </p>
    </article>
  );
}

function InfoCard({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <article className="bg-surface rounded-md border border-outline card-shadow p-gutter-lg flex flex-col gap-gutter-md h-full">
      <div className="flex items-center gap-2 border-b border-outline pb-gutter-sm">
        {icon}
        <h3 className="font-headline text-headline-sm text-on-surface">{title}</h3>
      </div>
      <dl className="flex flex-col gap-gutter-sm">{children}</dl>
    </article>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex gap-gutter-sm">
      <dt className="sr-only">{label}</dt>
      <dd className="flex items-start gap-2 min-w-0 flex-1">
        <span className="text-text-muted shrink-0 mt-0.5">{icon}</span>
        <span className="min-w-0 flex-1">
          <span className="block font-label text-label-md text-text-muted">
            {label}
          </span>
          <span className="block font-body text-body-md text-on-surface break-words">
            {value}
          </span>
        </span>
      </dd>
    </div>
  );
}

function OrderStatusBadge({
  status,
  label,
}: {
  status: string;
  label: string;
}) {
  const delivered = status === "delivered";
  const cancelled = status === "cancelled" || status === "rejected";
  const className = delivered
    ? "bg-success-container text-on-success-container"
    : cancelled
      ? "bg-danger-container text-on-danger-container"
      : "bg-warning-container text-on-warning-container";
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full font-label text-label-md whitespace-nowrap ${className}`}
    >
      {label}
    </span>
  );
}