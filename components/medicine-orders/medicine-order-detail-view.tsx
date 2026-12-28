import type { OrderDetailView } from "@/lib/medicine-orders/present-detail";
import type { OrderStatus } from "@/lib/medicine-orders/types";
import {
  ArrowLeft,
  Bike,
  Check,
  FileText,
  Package,
  ShoppingBag,
  Store,
  User,
  Wallet,
} from "lucide-react";
import Link from "next/link";

const statusBadge: Record<
  OrderStatus,
  { className: string; dot: string }
> = {
  placed: {
    className: "bg-info-container text-on-info-container",
    dot: "bg-info",
  },
  confirmed: {
    className: "bg-confirmed-container text-on-confirmed-container",
    dot: "bg-confirmed",
  },
  preparing: {
    className: "bg-warning-container text-on-warning-container",
    dot: "bg-warning",
  },
  ready: {
    className: "bg-warning-container text-warning",
    dot: "bg-warning",
  },
  "out-for-delivery": {
    className: "bg-primary-tint text-primary",
    dot: "bg-secondary",
  },
  delivered: {
    className: "bg-success-container text-on-success-container",
    dot: "bg-success",
  },
  cancelled: {
    className: "bg-danger-container text-on-danger-container",
    dot: "bg-danger",
  },
  rejected: {
    className: "bg-danger-container text-on-danger-container",
    dot: "bg-danger",
  },
};

export function MedicineOrderDetailView({ order }: { order: OrderDetailView }) {
  const badge = statusBadge[order.status];

  return (
    <div className="flex flex-col gap-gutter-lg">
      <section className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex flex-wrap items-center gap-gutter-md">
          <Link
            href="/medicine-orders"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-surface border border-outline text-on-surface hover:bg-surface-subtle font-label text-label-md transition-colors duration-state-change card-shadow"
          >
            <ArrowLeft className="w-4 h-4 text-text-muted" aria-hidden />
            Back to Orders
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-headline text-headline-md text-on-surface tabular-nums">
              {order.orderLabel}
            </h2>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-label text-label-md ${badge.className}`}
            >
              <span className={`w-2 h-2 rounded-full ${badge.dot}`} />
              {order.statusLabel}
            </span>
          </div>
        </div>
        <p className="font-body text-body-sm text-text-muted">{order.placedLabel}</p>
      </section>

      <section className="bg-surface rounded-md border border-outline card-shadow overflow-hidden">
        <div className="px-gutter-lg py-gutter-md border-b border-outline grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          <OverviewCell icon={<Wallet className="w-5 h-5" />} label="Payment" value={`${order.paymentStatus} · ${order.paymentMethod}`} />
          <OverviewCell icon={<Package className="w-5 h-5" />} label="Delivery" value={order.deliveryType} />
          <OverviewCell icon={<Bike className="w-5 h-5" />} label="Partner" value={order.deliveryPartner} />
          <OverviewCell icon={<ShoppingBag className="w-5 h-5" />} label="Order total" value={order.total} />
        </div>
        <div className="p-gutter-lg bg-surface-subtle">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-gutter-sm">
            {order.progressSteps.map((step) => (
              <div key={step.label} className="flex flex-col items-center text-center gap-1">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                    step.state === "done"
                      ? "bg-success border-success text-on-primary"
                      : step.state === "current"
                        ? "bg-primary border-primary text-on-primary"
                        : "bg-surface border-outline text-text-muted"
                  }`}
                >
                  {step.state === "done" ? (
                    <Check className="w-4 h-4" aria-hidden />
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-current" />
                  )}
                </div>
                <span className="font-label text-label-md text-on-surface">{step.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
        <PartyCard
          title="Customer Details"
          icon={<User className="w-4 h-4 text-primary" />}
          linkHref={`/customers/${order.customerId}`}
          linkLabel="View Customer Profile"
          name={order.customerName}
          fields={[
            { label: "Phone", value: order.customerPhone },
            { label: "Email", value: order.customerEmail },
            { label: "Delivery address", value: order.deliveryAddress, span: 2 },
          ]}
        />
        <PartyCard
          title="Pharmacy Details"
          icon={<Store className="w-4 h-4 text-primary" />}
          name={order.pharmacyName}
          fields={[
            { label: "City", value: order.pharmacyCity },
            { label: "Pharmacy ID", value: order.pharmacyId },
          ]}
        />
      </section>

      <section className="bg-surface rounded-md border border-outline card-shadow overflow-hidden">
        <div className="px-gutter-lg py-gutter-md border-b border-outline flex flex-wrap justify-between gap-2">
          <div>
            <h3 className="font-headline text-headline-sm text-on-surface">Order items</h3>
            <p className="font-body text-body-sm text-text-muted mt-0.5">
              {order.lineItems.length} line item
              {order.lineItems.length === 1 ? "" : "s"}
            </p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-subtle border-b border-outline">
              <tr>
                {["Product", "Qty", "Unit", "Total", "Rx"].map((h) => (
                  <th
                    key={h}
                    scope="col"
                    className="px-gutter-lg py-3 font-label text-label-md text-text-muted uppercase"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {order.lineItems.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-gutter-lg py-8 text-center text-text-muted">
                    No line items
                  </td>
                </tr>
              ) : (
                order.lineItems.map((item) => (
                  <tr key={item.id} className="hover:bg-surface-subtle">
                    <td className="px-gutter-lg py-3.5">
                      <p className="font-title text-title-md text-on-surface">{item.name}</p>
                      <p className="font-body text-body-sm text-text-muted">{item.brand}</p>
                    </td>
                    <td className="px-gutter-lg py-3.5 tabular-nums">{item.qty}</td>
                    <td className="px-gutter-lg py-3.5 tabular-nums">{item.unit}</td>
                    <td className="px-gutter-lg py-3.5 tabular-nums font-title text-title-md">
                      {item.total}
                    </td>
                    <td className="px-gutter-lg py-3.5">
                      {item.rx ? (
                        <FileText className="w-4 h-4 text-warning" aria-label="Prescription required" />
                      ) : (
                        <span className="text-text-muted">—</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="px-gutter-lg py-gutter-md border-t border-outline bg-surface-subtle flex flex-col items-end gap-1">
          <Row label="Subtotal" value={order.subtotal} />
          <Row label="Delivery fee" value={order.deliveryFee} />
          <Row label="Handling fee" value={order.handlingFee} />
          <Row label="Total" value={order.total} strong />
        </div>
      </section>
    </div>
  );
}

function OverviewCell({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex gap-gutter-sm items-start">
      <span className="w-10 h-10 rounded bg-primary-tint text-primary flex items-center justify-center shrink-0">
        {icon}
      </span>
      <div>
        <p className="font-label text-label-md text-text-muted">{label}</p>
        <p className="font-title text-title-md text-on-surface">{value}</p>
      </div>
    </div>
  );
}

function PartyCard({
  title,
  icon,
  linkHref,
  linkLabel,
  name,
  fields,
}: {
  title: string;
  icon: React.ReactNode;
  linkHref?: string;
  linkLabel?: string;
  name: string;
  fields: { label: string; value: string; span?: number }[];
}) {
  return (
    <article className="bg-surface rounded-md border border-outline card-shadow p-gutter-lg h-full flex flex-col gap-gutter-md">
      <div className="flex items-center justify-between gap-2 border-b border-outline pb-gutter-sm">
        <span className="flex items-center gap-2 font-headline text-headline-sm text-on-surface">
          {icon}
          {title}
        </span>
        {linkHref && linkLabel ? (
          <Link href={linkHref} className="font-label text-label-md text-primary hover:underline">
            {linkLabel}
          </Link>
        ) : null}
      </div>
      <h4 className="font-title text-title-lg text-on-surface">{name}</h4>
      <dl className="grid grid-cols-2 gap-gutter-sm">
        {fields.map((f) => (
          <div key={f.label} className={f.span === 2 ? "col-span-2" : ""}>
            <dt className="font-label text-label-md text-text-muted">{f.label}</dt>
            <dd className="font-body text-body-md text-on-surface break-words">{f.value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

function Row({
  label,
  value,
  strong,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div className="flex gap-8 justify-between w-full max-w-xs">
      <span className="font-label text-label-md text-text-muted">{label}</span>
      <span
        className={`tabular-nums ${strong ? "font-display text-display-sm text-on-surface" : "font-body text-body-md text-on-surface"}`}
      >
        {value}
      </span>
    </div>
  );
}