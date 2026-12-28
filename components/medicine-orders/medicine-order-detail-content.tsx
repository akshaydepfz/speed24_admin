"use client";

import {
  deliveryMilestones,
  orderLineItems,
  orderProgressSteps,
  orderTimelineEvents,
  type MedicineOrderDetail,
} from "@/lib/medicine-order-detail-data";
import {
  AlertTriangle,
  ArrowLeft,
  BadgeCheck,
  Bike,
  Box,
  Check,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  Download,
  Eye,
  FileText,
  FlaskConical,
  History,
  PackageCheck,
  Phone,
  Pill,
  Printer,
  Receipt,
  RefreshCw,
  ShieldAlert,
  ShoppingBag,
  Smartphone,
  StickyNote,
  Store,
  Tablets,
  Truck,
  User,
  UserCheck,
  Wallet,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useState } from "react";

type Note = { author: string; time: string; body: string };

const initialNotes: Note[] = [
  {
    author: "Super Admin",
    time: "10:46 AM",
    body: "Verified Dr. Arun Kumar registration for Benadryl cough syrup. Approved for dispatch.",
  },
];

export function MedicineOrderDetailContent({
  order,
}: {
  order: MedicineOrderDetail;
}) {
  const [moreOpen, setMoreOpen] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [notes, setNotes] = useState(initialNotes);
  const [noteDraft, setNoteDraft] = useState("");

  const saveNote = useCallback(() => {
    const text = noteDraft.trim();
    if (!text) return;
    setNotes((prev) => [
      {
        author: "Super Admin",
        time: new Date().toLocaleTimeString("en-IN", {
          hour: "numeric",
          minute: "2-digit",
        }),
        body: text,
      },
      ...prev,
    ]);
    setNoteDraft("");
  }, [noteDraft]);

  return (
  <div className="flex flex-col gap-gutter-lg">
      <section
        aria-label="Order header actions"
        className="flex flex-wrap items-center justify-between gap-gutter-md"
      >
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
              {order.orderId}
            </h2>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-tint text-primary font-label text-label-md whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-primary" />
              {order.statusLabel}
            </span>
            <span className="font-body text-body-sm text-text-muted tabular-nums">
              {order.placedAt}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-gutter-sm relative">
          <button
            type="button"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded bg-surface border border-outline text-on-surface hover:bg-surface-subtle font-label text-label-lg transition-colors duration-state-change card-shadow whitespace-nowrap"
          >
            <Printer className="w-4 h-4 text-primary" aria-hidden />
            Print Order
          </button>
          <button
            type="button"
            aria-label="More actions"
            aria-expanded={moreOpen}
            onClick={() => setMoreOpen((v) => !v)}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors duration-state-change card-shadow whitespace-nowrap"
          >
            More Actions
            <ChevronDown className="w-4 h-4" aria-hidden />
          </button>
          {moreOpen && (
            <div className="absolute right-0 top-11 z-30 w-56 bg-surface rounded-md border border-outline card-shadow py-1.5">
              <MenuItem icon={<RefreshCw className="w-4 h-4 text-text-muted" />}>
                Update Order Status
              </MenuItem>
              <MenuItem icon={<Bike className="w-4 h-4 text-text-muted" />}>
                Reassign Delivery Partner
              </MenuItem>
              <MenuItem icon={<Download className="w-4 h-4 text-text-muted" />}>
                Download Invoice
              </MenuItem>
              <div className="my-1 border-t border-outline" />
              <MenuItem
                icon={<XCircle className="w-4 h-4" />}
                className="text-danger hover:bg-danger-container/60"
                onClick={() => {
                  setCancelOpen(true);
                  setMoreOpen(false);
                }}
              >
                Cancel Order
              </MenuItem>
            </div>
          )}
        </div>
      </section>

      <section
        aria-label="Order Overview"
        className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-outline border-b border-outline">
          <OverviewCell
            icon={<Truck className="w-5 h-5" aria-hidden />}
            iconClass="bg-primary-tint text-primary"
            label="Order Status"
            value={order.statusLabel}
            valueClass="text-primary"
          />
          <OverviewCell
            icon={<CheckCircle2 className="w-5 h-5" aria-hidden />}
            iconClass="bg-success-container text-success"
            label="Payment Status"
            value={order.paymentStatus}
            valueClass="text-success"
          />
          <OverviewCell
            icon={<Smartphone className="w-5 h-5" aria-hidden />}
            iconClass="bg-accent-tint text-secondary"
            label="Payment Method"
            value={order.paymentMethod}
          />
          <OverviewCell
            icon={<PackageCheck className="w-5 h-5" aria-hidden />}
            iconClass="bg-surface-muted text-on-surface"
            label="Delivery Type"
            value={order.deliveryType}
          />
        </div>
        <div className="p-gutter-lg bg-surface-subtle">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-gutter-sm">
            {orderProgressSteps.map((step, i) => (
              <ProgressStep key={step.label} step={step} showLine={i < 5} />
            ))}
          </div>
        </div>
      </section>

      <section
        aria-label="Customer and Pharmacy Information"
        className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch"
      >
        <PartyCard
          title="Customer Details"
          icon={<User className="w-4 h-4 text-primary" aria-hidden />}
          linkHref="/customers"
          linkLabel="View Customer Profile"
          avatar="RM"
          avatarRound
          name="Rahul Menon"
          subId="Customer ID: #CUS-8421"
          fields={[
            { label: "Phone Number", value: "+91 98470 11223" },
            { label: "Email Address", value: "rahul.menon@gmail.com" },
            {
              label: "Delivery Address",
              value:
                "Flat 4B, Skyline Apartments, Panampilly Nagar, Kochi, Kerala - 682036",
              span: 2,
            },
          ]}
          actionLabel="Call Customer"
        />
        <PartyCard
          title="Pharmacy Details"
          icon={<Store className="w-4 h-4 text-primary" aria-hidden />}
          linkHref="/pharmacies/citycare"
          linkLabel="View Pharmacy"
          avatar="CC"
          name="CityCare Pharmacy"
          subId="Pharmacy ID: PHY-00124"
          verified
          fields={[
            { label: "Owner Name", value: "Mohammed Shafi" },
            { label: "Contact Number", value: "+91 495 272 4190" },
            {
              label: "Pharmacy Location",
              value:
                "Ground Floor, Mavoor Road, Kozhikode, Kerala - 673004",
              span: 2,
            },
          ]}
          actionLabel="Call Pharmacy"
        />
      </section>

      <section
        aria-label="Order Items"
        className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
      >
        <div className="px-gutter-lg py-gutter-md border-b border-outline flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-headline text-headline-sm text-on-surface">
              Order Items
            </h3>
            <p className="font-body text-body-sm text-text-muted mt-0.5">
              4 medicines ordered · 1 item requires a valid prescription.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-label-md">
            <FileText className="w-3.5 h-3.5" aria-hidden />
            Prescription Required
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-subtle border-b border-outline">
                {[
                  "Medicine",
                  "Brand",
                  "Strength",
                  "Quantity",
                  "Unit Price",
                  "Total Price",
                  "Prescription Required",
                ].map((col, i) => (
                  <th
                    key={col}
                    scope="col"
                    className={`py-3 font-label text-label-md text-text-muted whitespace-nowrap ${
                      i === 0
                        ? "pl-gutter-lg pr-3"
                        : i === 6
                          ? "pl-3 pr-gutter-lg"
                          : "px-3"
                    }`}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {orderLineItems.map((item) => (
                <tr
                  key={item.name}
                  className="hover:bg-surface-subtle transition-colors duration-state-change"
                >
                  <td className="pl-gutter-lg pr-3 py-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded flex items-center justify-center shrink-0 border border-outline ${
                          item.rx
                            ? "bg-warning-container text-on-warning-container"
                            : "bg-primary-tint text-primary"
                        }`}
                      >
                        {item.icon === "tablets" ? (
                          <Tablets className="w-4 h-4" aria-hidden />
                        ) : item.icon === "flask" ? (
                          <FlaskConical className="w-4 h-4" aria-hidden />
                        ) : (
                          <Pill className="w-4 h-4" aria-hidden />
                        )}
                      </div>
                      <span className="font-title text-title-md text-on-surface whitespace-nowrap">
                        {item.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-3 font-body text-body-sm text-text-muted whitespace-nowrap">
                    {item.brand}
                  </td>
                  <td className="px-3 py-3 font-body text-body-sm text-on-surface tabular-nums whitespace-nowrap">
                    {item.strength}
                  </td>
                  <td className="px-3 py-3 font-body text-body-sm text-on-surface tabular-nums whitespace-nowrap">
                    {item.qty}
                  </td>
                  <td className="px-3 py-3 font-body text-body-sm text-on-surface tabular-nums whitespace-nowrap">
                    {item.unit}
                  </td>
                  <td className="px-3 py-3 font-title text-title-md text-on-surface tabular-nums whitespace-nowrap">
                    {item.total}
                  </td>
                  <td className="pl-3 pr-gutter-lg py-3 whitespace-nowrap">
                    {item.rx ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-md whitespace-nowrap">
                        <span className="w-1.5 h-1.5 rounded-full bg-warning" />
                        Rx Required
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-muted text-text-muted font-label text-label-md">
                        Not Required
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section
        aria-label="Prescription Details and Payment Summary"
        className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch"
      >
        <article className="lg:col-span-7 bg-surface rounded-md border border-outline card-shadow flex flex-col justify-between h-full">
          <div>
            <div className="px-gutter-lg py-gutter-md border-b border-outline flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-primary" aria-hidden />
                <h3 className="font-headline text-headline-sm text-on-surface">
                  Prescription Details
                </h3>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-md">
                <BadgeCheck className="w-3.5 h-3.5" aria-hidden />
                Verified & Approved
              </span>
            </div>
            <div className="p-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-start">
              <div className="md:col-span-6 rounded-md border border-outline bg-surface-subtle p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between border-b border-outline pb-2">
                  <div>
                    <p className="font-title text-title-md text-primary">
                      Dr. Arun Kumar
                    </p>
                    <p className="font-label text-label-sm text-text-muted">
                      MBBS, MD · Reg #KMC-48219
                    </p>
                  </div>
                  <span className="font-headline text-headline-md text-primary">
                    Rx
                  </span>
                </div>
                <div className="space-y-2 py-1">
                  {[
                    ["1. Syp. Benadryl 150ml", "10ml TDS × 5d"],
                    ["2. Tab. Dolo 650mg", "SOS"],
                    ["3. Tab. Cetzine 10mg", "1 HS × 5d"],
                  ].map(([left, right]) => (
                    <div
                      key={left}
                      className="flex items-center justify-between text-label-sm font-label text-on-surface"
                    >
                      <span>{left}</span>
                      <span className="text-text-muted">{right}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-2 border-t border-outline flex items-center justify-between">
                  <span className="font-label text-label-sm text-text-muted tabular-nums">
                    28 Dec 2026
                  </span>
                  <span className="px-2 py-0.5 rounded bg-primary-tint text-primary font-label text-label-sm">
                    Digitally Signed
                  </span>
                </div>
              </div>
              <div className="md:col-span-6 flex flex-col gap-gutter-sm">
                <FieldBlock
                  label="Document Filename"
                  value="rx_rahul_menon_28dec2026.pdf"
                  title
                />
                <FieldBlock
                  label="Uploaded Date"
                  value="28 Dec 2026, 10:41 AM"
                />
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors duration-state-change"
                  >
                    <Eye className="w-3.5 h-3.5" aria-hidden />
                    View Full Document
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-outline bg-surface text-on-surface hover:bg-surface-subtle font-label text-label-md transition-colors duration-state-change"
                  >
                    <Download className="w-3.5 h-3.5 text-primary" aria-hidden />
                    Download
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="px-gutter-lg py-gutter-sm bg-surface-subtle border-t border-outline flex flex-wrap items-center justify-between gap-2">
            <span className="font-label text-label-md text-text-muted">
              Prescription Verification:
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="px-2.5 py-1 rounded bg-success-container text-on-success-container font-label text-label-md hover:opacity-90"
              >
                Approve Prescription
              </button>
              <button
                type="button"
                className="px-2.5 py-1 rounded border border-outline bg-surface text-on-surface hover:bg-surface-muted font-label text-label-md"
              >
                Request New
              </button>
              <button
                type="button"
                className="px-2.5 py-1 rounded bg-danger-container text-on-danger-container font-label text-label-md hover:opacity-90"
              >
                Reject
              </button>
            </div>
          </div>
        </article>

        <article className="lg:col-span-5 bg-surface rounded-md border border-outline card-shadow flex flex-col justify-between h-full">
          <div>
            <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Receipt className="w-4 h-4 text-primary" aria-hidden />
                <h3 className="font-headline text-headline-sm text-on-surface">
                  Payment Summary
                </h3>
              </div>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-md">
                Paid
              </span>
            </div>
            <div className="p-gutter-lg flex flex-col gap-3">
              {[
                ["Medicine Subtotal", "₹650.00", ""],
                ["Delivery Fee", "₹30.00", ""],
                ["Platform Handling Fee", "₹10.00", ""],
                ["Discount", "-₹20.00", "text-success"],
              ].map(([label, value, cls]) => (
                <div
                  key={label}
                  className="flex items-center justify-between font-body text-body-sm"
                >
                  <span className="text-text-muted">{label}</span>
                  <span className={`text-on-surface tabular-nums ${cls}`}>
                    {value}
                  </span>
                </div>
              ))}
              <div className="pt-3 border-t border-outline flex items-center justify-between">
                <span className="font-headline text-headline-sm text-on-surface">
                  Grand Total
                </span>
                <span className="font-headline text-headline-md text-primary tabular-nums">
                  ₹670.00
                </span>
              </div>
            </div>
          </div>
          <div className="px-gutter-lg py-gutter-md bg-surface-subtle border-t border-outline grid grid-cols-2 gap-gutter-sm">
            <div className="flex flex-col">
              <span className="font-label text-label-sm text-text-muted">
                Payment Method
              </span>
              <span className="font-title text-title-md text-on-surface">
                UPI
              </span>
            </div>
            <div className="flex flex-col text-right">
              <span className="font-label text-label-sm text-text-muted">
                Transaction ID
              </span>
              <span className="font-title text-title-md text-primary tabular-nums">
                TXN-102845
              </span>
            </div>
          </div>
        </article>
      </section>

      <section
        aria-label="Delivery Information"
        className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
      >
        <div className="px-gutter-lg py-gutter-md border-b border-outline flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-2">
            <Bike className="w-4 h-4 text-primary" aria-hidden />
            <h3 className="font-headline text-headline-sm text-on-surface">
              Delivery Information
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <Link
              href="/delivery-partners/arjun-kumar"
              className="px-3 py-1.5 rounded border border-outline bg-surface text-primary hover:bg-primary-tint font-label text-label-md transition-colors duration-state-change"
            >
              View Delivery Partner Profile
            </Link>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-secondary text-on-secondary hover:bg-primary font-label text-label-md transition-colors duration-state-change"
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden />
              Reassign Delivery Partner
            </button>
          </div>
        </div>
        <div className="p-gutter-lg flex flex-col gap-gutter-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-center">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-accent-tint text-secondary font-title text-title-md flex items-center justify-center shrink-0 border border-outline">
                AK
              </div>
              <div className="flex flex-col">
                <span className="font-title text-title-md text-on-surface">
                  Arjun Kumar
                </span>
                <span className="font-label text-label-md text-primary tabular-nums">
                  ID: DLV-00418
                </span>
              </div>
            </div>
            <FieldBlock label="Phone Number" value="+91 98462 73019" />
            <FieldBlock
              label="Vehicle Information"
              value="Honda Activa 6G · KL-07-CQ-4821"
            />
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-label-md text-text-muted">
                Assignment Status
              </span>
              <span className="inline-flex items-center gap-1.5 font-label text-label-md text-primary">
                <span className="w-2 h-2 rounded-full bg-primary" />
                Assigned · In Transit
              </span>
            </div>
            <FieldBlock
              label="Delivery OTP Status"
              value="Awaiting Customer Handover (Masked)"
            />
          </div>
          <div className="p-gutter-md rounded-md bg-surface-subtle border border-outline">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-gutter-sm">
              {deliveryMilestones.map((m) => (
                <div key={m.label} className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        m.state === "current"
                          ? "bg-primary ring-4 ring-accent/30"
                          : m.state === "done"
                            ? "bg-secondary"
                            : "bg-outline-strong"
                      }`}
                    />
                    <span
                      className={`font-title text-title-md ${
                        m.state === "current"
                          ? "text-primary"
                          : m.state === "pending"
                            ? "text-text-muted"
                            : "text-on-surface"
                      }`}
                    >
                      {m.label}
                    </span>
                  </div>
                  <span
                    className={`font-label text-label-sm tabular-nums pl-4 ${
                      m.state === "current" ? "text-primary" : "text-text-muted"
                    }`}
                  >
                    {m.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Order Timeline, Actions and Internal Notes"
        className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start"
      >
        <article className="lg:col-span-7 bg-surface rounded-md border border-outline card-shadow">
          <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <History className="w-4 h-4 text-primary" aria-hidden />
              <h3 className="font-headline text-headline-sm text-on-surface">
                Order Timeline & Activity
              </h3>
            </div>
            <span className="font-label text-label-md text-text-muted">
              8 Events
            </span>
          </div>
          <div className="p-gutter-lg">
            <ol className="relative border-l border-outline ml-3 flex flex-col gap-gutter-md">
              {orderTimelineEvents.map((ev) => (
                <li key={ev.title} className="pl-6 relative">
                  <TimelineIcon type={ev.icon} />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`font-title text-title-md ${ev.titleClass ?? "text-on-surface"}`}
                    >
                      {ev.title}
                    </span>
                    <span className="font-label text-label-md text-text-muted tabular-nums">
                      {ev.time}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-text-muted mt-0.5">
                    {ev.actor}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </article>

        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <article className="bg-surface rounded-md border border-outline card-shadow">
            <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-primary" aria-hidden />
                <h3 className="font-headline text-headline-sm text-on-surface">
                  Order Actions
                </h3>
              </div>
              <span className="font-label text-label-sm text-text-muted">
                Out for Delivery
              </span>
            </div>
            <div className="p-gutter-lg flex flex-col gap-gutter-sm">
              <button
                type="button"
                className="w-full inline-flex items-center justify-center gap-2 px-gutter-md py-2 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors duration-state-change"
              >
                <RefreshCw className="w-4 h-4" aria-hidden />
                Update Order Status
              </button>
              <button
                type="button"
                className="w-full inline-flex items-center justify-center gap-2 px-gutter-md py-2 rounded border border-outline bg-surface text-on-surface hover:bg-surface-subtle font-label text-label-lg transition-colors duration-state-change"
              >
                <Bike className="w-4 h-4 text-primary" aria-hidden />
                Reassign Delivery Partner
              </button>
              <div className="grid grid-cols-2 gap-gutter-sm">
                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded border border-outline bg-surface text-on-surface hover:bg-surface-subtle font-label text-label-md transition-colors duration-state-change"
                >
                  <Phone className="w-3.5 h-3.5 text-primary" aria-hidden />
                  Contact Customer
                </button>
                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded border border-outline bg-surface text-on-surface hover:bg-surface-subtle font-label text-label-md transition-colors duration-state-change"
                >
                  <Store className="w-3.5 h-3.5 text-primary" aria-hidden />
                  Contact Pharmacy
                </button>
              </div>
              <div className="pt-2 border-t border-outline">
                <button
                  type="button"
                  onClick={() => setCancelOpen(true)}
                  className="w-full inline-flex items-center justify-center gap-2 px-gutter-md py-2 rounded bg-danger-container text-on-danger-container hover:opacity-90 font-label text-label-lg transition-colors duration-state-change"
                >
                  <XCircle className="w-4 h-4" aria-hidden />
                  Cancel Order
                </button>
              </div>
            </div>
          </article>

          <article className="bg-surface rounded-md border border-outline card-shadow">
            <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <StickyNote className="w-4 h-4 text-primary" aria-hidden />
                <h3 className="font-headline text-headline-sm text-on-surface">
                  Internal Notes
                </h3>
              </div>
              <span className="font-label text-label-sm text-text-muted">
                Admin Only
              </span>
            </div>
            <div className="p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                {notes.map((note, i) => (
                  <div
                    key={`${note.time}-${i}`}
                    className="p-3 rounded bg-surface-subtle border border-outline"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-title text-title-md text-on-surface">
                        {note.author}
                      </span>
                      <span className="font-label text-label-sm text-text-muted tabular-nums">
                        {note.time}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-text-muted mt-1">
                      {note.body}
                    </p>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-2 pt-2 border-t border-outline">
                <label
                  htmlFor="internal-note-input"
                  className="font-label text-label-md text-text-muted"
                >
                  Add Note
                </label>
                <textarea
                  id="internal-note-input"
                  rows={3}
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  placeholder="Write an internal note (not visible to customer or pharmacy)..."
                  className="w-full p-2.5 rounded border border-outline bg-surface-subtle text-body-sm text-on-surface placeholder:text-text-secondary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-sm text-text-muted">
                    Internal only
                  </span>
                  <button
                    type="button"
                    onClick={saveNote}
                    className="px-gutter-md py-1.5 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors duration-state-change"
                  >
                    Save Note
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {cancelOpen && (
        <div
          role="dialog"
          aria-modal
          className="fixed inset-0 z-50 bg-on-surface/40 flex items-center justify-center p-gutter-md"
          onClick={() => setCancelOpen(false)}
        >
          <div
            className="bg-surface rounded-md border border-outline card-shadow max-w-md w-full p-gutter-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-gutter-sm">
              <div className="w-10 h-10 rounded-full bg-danger-container text-danger flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" aria-hidden />
              </div>
              <div>
                <h3 className="font-headline text-headline-sm text-on-surface">
                  Cancel Order #SPD-10284?
                </h3>
                <p className="font-body text-body-sm text-text-muted mt-1">
                  This order is currently out for delivery. Cancelling will
                  initiate an automatic UPI refund of ₹670.00.
                </p>
              </div>
            </div>
            <div className="mt-gutter-md flex flex-col gap-1.5">
              <label
                htmlFor="cancel-reason-input"
                className="font-label text-label-md text-on-surface"
              >
                Cancellation Reason (Required)
              </label>
              <textarea
                id="cancel-reason-input"
                rows={3}
                required
                placeholder="Enter reason for cancelling this order..."
                className="w-full p-2.5 rounded border border-outline bg-surface-subtle text-body-sm text-on-surface placeholder:text-text-secondary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="flex items-center justify-end gap-gutter-sm mt-gutter-lg">
              <button
                type="button"
                onClick={() => setCancelOpen(false)}
                className="px-gutter-md py-2 rounded border border-outline bg-surface text-on-surface hover:bg-surface-subtle font-label text-label-md"
              >
                Keep Order
              </button>
              <button
                type="button"
                onClick={() => setCancelOpen(false)}
                className="px-gutter-md py-2 rounded bg-danger text-on-primary hover:opacity-90 font-label text-label-md"
              >
                Confirm Cancellation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function MenuItem({
  children,
  icon,
  className = "",
  onClick,
}: {
  children: React.ReactNode;
  icon: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full px-3.5 py-2 text-left flex items-center gap-2 font-body text-body-sm text-on-surface hover:bg-surface-subtle ${className}`}
    >
      {icon}
      {children}
    </button>
  );
}

function OverviewCell({
  icon,
  iconClass,
  label,
  value,
  valueClass = "text-on-surface",
}: {
  icon: React.ReactNode;
  iconClass: string;
  label: string;
  value: string;
  valueClass?: string;
}) {
  return (
    <div className="p-gutter-md flex items-center gap-3">
      <div
        className={`w-10 h-10 rounded flex items-center justify-center shrink-0 ${iconClass}`}
      >
        {icon}
      </div>
      <div className="flex flex-col">
        <span className="font-label text-label-md text-text-muted">{label}</span>
        <span className={`font-title text-title-md ${valueClass}`}>{value}</span>
      </div>
    </div>
  );
}

function ProgressStep({
  step,
  showLine,
}: {
  step: (typeof orderProgressSteps)[number];
  showLine: boolean;
}) {
  const isCurrent = step.state === "current";
  const isDone = step.state === "done";
  return (
    <div className="flex flex-col items-start gap-1.5 relative">
      <div className="flex items-center w-full gap-2">
        {isCurrent ? (
          <div className="w-7 h-7 rounded-full bg-primary text-on-primary ring-4 ring-accent/30 flex items-center justify-center shrink-0">
            <Bike className="w-4 h-4 text-accent" aria-hidden />
          </div>
        ) : isDone ? (
          <div className="w-7 h-7 rounded-full bg-secondary text-on-secondary flex items-center justify-center shrink-0">
            <Check className="w-4 h-4" aria-hidden />
          </div>
        ) : (
          <div className="w-7 h-7 rounded-full bg-surface border-2 border-outline-strong text-text-muted flex items-center justify-center shrink-0">
            <span className="w-2 h-2 rounded-full bg-outline-strong" />
          </div>
        )}
        {showLine && (
          <div
            className={`hidden lg:block flex-1 h-0.5 ${
              step.label === "Ready" ? "bg-primary" : isDone ? "bg-secondary" : "bg-outline-strong"
            }`}
          />
        )}
      </div>
      <span
        className={`font-title text-title-md ${
          isCurrent ? "text-primary" : isDone ? "text-on-surface" : "text-text-muted"
        }`}
      >
        {step.label}
      </span>
      <span
        className={`font-label text-label-sm tabular-nums ${
          isCurrent ? "text-primary" : "text-text-muted"
        }`}
      >
        {step.time}
      </span>
    </div>
  );
}

function PartyCard({
  title,
  icon,
  linkHref,
  linkLabel,
  avatar,
  avatarRound,
  name,
  subId,
  verified,
  fields,
  actionLabel,
}: {
  title: string;
  icon: React.ReactNode;
  linkHref: string;
  linkLabel: string;
  avatar: string;
  avatarRound?: boolean;
  name: string;
  subId: string;
  verified?: boolean;
  fields: { label: string; value: string; span?: number }[];
  actionLabel: string;
}) {
  return (
    <article className="bg-surface rounded-md border border-outline card-shadow flex flex-col justify-between h-full">
      <div>
        <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {icon}
            <h3 className="font-headline text-headline-sm text-on-surface">
              {title}
            </h3>
          </div>
          <Link
            href={linkHref}
            className="font-label text-label-md text-primary hover:underline"
          >
            {linkLabel}
          </Link>
        </div>
        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className={`w-12 h-12 ${
                  avatarRound ? "rounded-full" : "rounded-md bg-primary text-on-primary"
                } font-headline text-headline-sm flex items-center justify-center shrink-0 border border-outline ${
                  avatarRound ? "bg-primary-tint text-primary" : ""
                }`}
              >
                {avatar}
              </div>
              <div className="flex flex-col">
                <span className="font-title text-title-md text-on-surface">
                  {name}
                </span>
                <span className="font-label text-label-md text-primary tabular-nums">
                  {subId}
                </span>
              </div>
            </div>
            {verified && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-md whitespace-nowrap">
                <BadgeCheck className="w-3.5 h-3.5" aria-hidden />
                Verified
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-2 border-t border-outline">
            {fields.map((f) => (
              <div
                key={f.label}
                className={`flex flex-col gap-0.5 ${f.span === 2 ? "sm:col-span-2" : ""}`}
              >
                <span className="font-label text-label-md text-text-muted">
                  {f.label}
                </span>
                <span className="font-body text-body-sm text-on-surface tabular-nums">
                  {f.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="px-gutter-lg py-gutter-sm bg-surface-subtle border-t border-outline flex items-center justify-end">
        <button
          type="button"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-outline bg-surface text-primary hover:bg-primary-tint font-label text-label-md transition-colors duration-state-change"
        >
          <Phone className="w-3.5 h-3.5" aria-hidden />
          {actionLabel}
        </button>
      </div>
    </article>
  );
}

function FieldBlock({
  label,
  value,
  title,
}: {
  label: string;
  value: string;
  title?: boolean;
}) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="font-label text-label-md text-text-muted">{label}</span>
      <span
        className={
          title
            ? "font-title text-title-md text-on-surface break-all"
            : "font-body text-body-sm text-on-surface tabular-nums"
        }
      >
        {value}
      </span>
    </div>
  );
}

function TimelineIcon({ type }: { type: (typeof orderTimelineEvents)[number]["icon"] }) {
  const base =
    "absolute -left-3 top-0.5 w-6 h-6 rounded-full flex items-center justify-center";
  switch (type) {
    case "bike":
      return (
        <span className={`${base} bg-primary text-on-primary`}>
          <Bike className="w-3.5 h-3.5 text-accent" aria-hidden />
        </span>
      );
    case "package":
      return (
        <span
          className={`${base} bg-accent-tint text-secondary border border-outline`}
        >
          <PackageCheck className="w-3.5 h-3.5" aria-hidden />
        </span>
      );
    case "wallet":
      return (
        <span
          className={`${base} bg-success-container text-success border border-outline`}
        >
          <Wallet className="w-3.5 h-3.5" aria-hidden />
        </span>
      );
    case "bag":
      return (
        <span
          className={`${base} bg-surface-muted text-text-muted border border-outline`}
        >
          <ShoppingBag className="w-3.5 h-3.5" aria-hidden />
        </span>
      );
    default:
      return (
        <span
          className={`${base} bg-primary-tint text-primary border border-outline`}
        >
          {type === "user-check" && (
            <UserCheck className="w-3.5 h-3.5" aria-hidden />
          )}
          {type === "check-square" && (
            <CheckSquare className="w-3.5 h-3.5" aria-hidden />
          )}
          {type === "box" && <Box className="w-3.5 h-3.5" aria-hidden />}
          {type === "badge" && <BadgeCheck className="w-3.5 h-3.5" aria-hidden />}
        </span>
      );
  }
}