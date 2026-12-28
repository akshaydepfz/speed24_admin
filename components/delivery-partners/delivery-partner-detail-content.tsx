"use client";

import {
  partnerActivity,
  partnerCurrentDelivery,
  partnerDeliveryHistory,
  partnerDocuments,
  partnerInfoTabs,
  type DeliveryPartnerDetail,
} from "@/lib/delivery-partner-detail-data";
import { orderIdToDetailSlug } from "@/lib/medicine-order-detail-data";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Ban,
  Bike,
  CheckCircle2,
  ChevronDown,
  CreditCard,
  Download,
  FileCheck,
  FileText,
  History,
  IdCard,
  IndianRupee,
  Mail,
  MapPin,
  Navigation,
  Package,
  Pencil,
  Phone,
  PowerOff,
  Shield,
  ShieldCheck,
  TrendingUp,
  UserCheck,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export function DeliveryPartnerDetailContent({
  partner,
}: {
  partner: DeliveryPartnerDetail;
}) {
  const [activeTab, setActiveTab] = useState(0);
  const [moreOpen, setMoreOpen] = useState(false);
  const [suspendOpen, setSuspendOpen] = useState(false);

  return (
    <div className="flex flex-col gap-gutter-lg">
      <section
        aria-label="Partner header actions"
        className="flex flex-wrap items-center justify-between gap-gutter-md"
      >
        <div className="flex flex-wrap items-center gap-gutter-md">
          <Link
            href="/delivery-partners"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-surface border border-outline text-on-surface hover:bg-surface-subtle font-label text-label-md transition-colors duration-state-change card-shadow"
          >
            <ArrowLeft className="w-4 h-4 text-text-muted" aria-hidden />
            Back to Delivery Partners
          </Link>
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="font-headline text-headline-md text-on-surface">
              {partner.name}
            </h2>
            <span className="px-2 py-0.5 rounded bg-surface border border-outline font-label text-label-md text-primary tabular-nums">
              {partner.publicId}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-md whitespace-nowrap">
              <BadgeCheck className="w-3.5 h-3.5" aria-hidden />
              Approved
            </span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary-tint text-on-success-container font-label text-label-md whitespace-nowrap">
              Active
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-accent-tint text-secondary font-label text-label-md whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-success" />
              Online
            </span>
          </div>
        </div>

        <div className="flex items-center gap-gutter-sm relative">
          <button
            type="button"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors duration-state-change card-shadow whitespace-nowrap"
          >
            <Pencil className="w-4 h-4" aria-hidden />
            Edit Partner
          </button>
          <button
            type="button"
            aria-label="More actions"
            aria-expanded={moreOpen}
            onClick={() => setMoreOpen((v) => !v)}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded bg-surface border border-outline text-on-surface hover:bg-surface-subtle font-label text-label-lg transition-colors duration-state-change card-shadow whitespace-nowrap"
          >
            More Actions
            <ChevronDown className="w-4 h-4 text-text-muted" aria-hidden />
          </button>
          {moreOpen && (
            <div className="absolute right-0 top-11 z-30 w-56 bg-surface rounded-md border border-outline card-shadow py-1.5">
              <MenuRow icon={<FileCheck className="w-4 h-4 text-text-muted" />}>
                Review Documents
              </MenuRow>
              <MenuRow icon={<History className="w-4 h-4 text-text-muted" />}>
                View Delivery History
              </MenuRow>
              <MenuRow icon={<PowerOff className="w-4 h-4 text-text-muted" />}>
                Disable Account
              </MenuRow>
              <div className="my-1 border-t border-outline" />
              <MenuRow
                icon={<Ban className="w-4 h-4" />}
                className="text-danger hover:bg-danger-container/60"
                onClick={() => {
                  setSuspendOpen(true);
                  setMoreOpen(false);
                }}
              >
                Suspend Partner
              </MenuRow>
            </div>
          )}
        </div>
      </section>

      <section
        aria-label="Partner Profile Overview"
        className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
      >
        <div className="bg-primary-tint/60 border-b border-outline p-gutter-lg flex flex-wrap items-center justify-between gap-gutter-lg">
          <div className="flex flex-wrap items-center gap-gutter-lg">
            <div className="relative shrink-0">
              <div className="w-20 h-20 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline text-headline-lg border-2 border-surface card-shadow">
                {partner.initials}
              </div>
              <span
                title="Currently Online"
                className="absolute bottom-0.5 right-0.5 w-4 h-4 rounded-full bg-success border-2 border-surface"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-headline text-headline-md text-on-surface">
                  {partner.name}
                </h3>
                <span className="px-2 py-0.5 rounded bg-surface border border-outline font-label text-label-sm text-primary tabular-nums">
                  {partner.publicId}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-body-sm text-text-muted">
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Phone className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden />
                  {partner.phone}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden />
                  {partner.email}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden />
                  {partner.location}
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  Registered: {partner.registeredDate}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md bg-surface rounded-md border border-outline p-gutter-md card-shadow">
            <StatusCell label="Registration" badge="Approved" success />
            <StatusCell label="Account Status" badge="Active" tint />
            <StatusCell label="Availability" badge="Online" online />
            <StatusCell
              label="Assignment"
              badge="Delivering"
              info
              icon={<Navigation className="w-3 h-3" aria-hidden />}
            />
          </div>
        </div>
      </section>

      <section
        aria-label="Delivery Performance Metrics"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch"
      >
        <MetricCard
          label="Total Deliveries"
          value="1,248"
          icon={<Package className="w-4 h-4" aria-hidden />}
          iconClass="bg-primary-tint text-primary"
          footer={
            <span className="inline-flex items-center gap-1 font-label text-label-md text-success">
              <TrendingUp className="w-3.5 h-3.5" aria-hidden />
              Since Aug 2026
            </span>
          }
        />
        <MetricCard
          label="Completed Deliveries"
          value="1,182"
          icon={<CheckCircle2 className="w-4 h-4" aria-hidden />}
          iconClass="bg-success-container text-success"
          footer={
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-success">
              <span className="w-1.5 h-1.5 rounded-full bg-success" />
              94.7% completion rate
            </span>
          }
        />
        <MetricCard
          label="Today's Deliveries"
          value="18"
          icon={<Bike className="w-4 h-4" aria-hidden />}
          iconClass="bg-accent-tint text-secondary"
          footer={
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-secondary">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              1 active in transit
            </span>
          }
        />
        <MetricCard
          label="Total Earnings"
          value="₹42,850"
          icon={<IndianRupee className="w-4 h-4" aria-hidden />}
          iconClass="bg-primary-tint text-primary"
          footer={
            <span className="inline-flex items-center gap-1 font-label text-label-md text-success">
              <TrendingUp className="w-3.5 h-3.5" aria-hidden />
              ₹9,420 this month
            </span>
          }
        />
      </section>

      <section
        aria-label="Partner information tabs"
        className="bg-surface rounded-md border border-outline px-gutter-md pt-1 card-shadow overflow-x-auto"
      >
        <div
          role="tablist"
          aria-label="Partner detail sections"
          className="flex items-center gap-gutter-lg min-w-max border-b border-outline"
        >
          {partnerInfoTabs.map((label, i) => (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={activeTab === i}
              onClick={() => setActiveTab(i)}
              className={`py-3 border-b-2 font-label text-label-lg transition-colors duration-state-change whitespace-nowrap ${
                activeTab === i
                  ? "border-primary text-primary"
                  : "border-transparent text-text-muted hover:text-on-surface"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
          <section
            aria-label="Current Delivery"
            className="bg-surface rounded-md border border-primary/30 card-shadow overflow-hidden"
          >
            <div className="px-gutter-lg py-gutter-md bg-primary-tint/50 border-b border-outline flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded bg-primary text-on-primary flex items-center justify-center shrink-0">
                  <Navigation className="w-4 h-4" aria-hidden />
                </div>
                <div>
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    Current Delivery
                  </h3>
                  <p className="font-body text-body-sm text-text-muted">
                    Live active order assignment
                  </p>
                </div>
              </div>
              <Link
                href={`/medicine-orders/${orderIdToDetailSlug(partnerCurrentDelivery.orderId)}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors duration-state-change whitespace-nowrap"
              >
                View Order Details
                <ArrowRight className="w-3.5 h-3.5" aria-hidden />
              </Link>
            </div>
            <div className="p-gutter-lg grid grid-cols-2 sm:grid-cols-3 gap-gutter-md">
              <Field label="Order ID" value={partnerCurrentDelivery.orderId} primary />
              <Field label="Customer Name" value={partnerCurrentDelivery.customer} title />
              <Field label="Pharmacy Name" value={partnerCurrentDelivery.pharmacy} title />
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-label-sm text-text-muted">Pickup Status</span>
                <span className="inline-flex items-center w-fit px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                  {partnerCurrentDelivery.pickupStatus}
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-label-sm text-text-muted">Delivery Status</span>
                <span className="inline-flex items-center w-fit px-2 py-0.5 rounded-full bg-info-container text-on-info-container font-label text-label-sm">
                  {partnerCurrentDelivery.deliveryStatus}
                </span>
              </div>
              <Field
                label="Assigned Date & Time"
                value={partnerCurrentDelivery.assignedAt}
              />
            </div>
          </section>

          <section
            aria-label="Personal Information"
            className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
          >
            <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between gap-gutter-sm">
              <div>
                <h3 className="font-headline text-headline-sm text-on-surface">
                  Personal Information
                </h3>
                <p className="font-body text-body-sm text-text-muted mt-0.5">
                  Verified identity and residential contact details
                </p>
              </div>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-outline bg-surface text-on-surface hover:bg-surface-subtle font-label text-label-md transition-colors duration-state-change"
              >
                <Pencil className="w-3.5 h-3.5 text-text-muted" aria-hidden />
                Edit Information
              </button>
            </div>
            <div className="p-gutter-lg grid grid-cols-1 md:grid-cols-2 gap-x-gutter-xl gap-y-gutter-md">
              <Field label="Full Name" value={partner.name} title />
              <Field label="Date of Birth" value="12 May 1995" />
              <Field label="Gender" value="Male" />
              <Field label="Phone Number" value={partner.phone} />
              <Field label="Email Address" value={partner.email} />
              <Field
                label="Residential Address"
                value="14/288 Mavoor Road, Near Focus Mall"
              />
              <Field label="City" value="Kozhikode" />
              <Field label="State" value="Kerala" />
              <Field label="Pincode" value="673004" />
            </div>
          </section>

          <section
            aria-label="Vehicle Details"
            className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
          >
            <div className="px-gutter-lg py-gutter-md border-b border-outline flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-md bg-primary-tint text-primary flex items-center justify-center shrink-0">
                  <Bike className="w-5 h-5" aria-hidden />
                </div>
                <div>
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    Vehicle Details
                  </h3>
                  <p className="font-body text-body-sm text-text-muted">
                    Registered delivery vehicle and licence credentials
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-sm whitespace-nowrap">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden />
                RC & Licence Valid
              </span>
            </div>
            <div className="p-gutter-lg grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
              <Field label="Vehicle Type" value="Two-Wheeler" title />
              <Field label="Registration Number" value="KL-11-BL-4821" title />
              <Field label="Vehicle Model" value="Honda Activa 6G" />
              <Field label="Vehicle Colour" value="Pearl Precious White" />
              <Field label="Driving Licence Number" value="KL11 20160018492" />
              <Field
                label="RC Expiry Date"
                value={
                  <>
                    18 Nov 2031{" "}
                    <span className="text-success font-medium">(Valid)</span>
                  </>
                }
              />
            </div>
          </section>

          <section
            aria-label="Verification Documents"
            className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
          >
            <div className="px-gutter-lg py-gutter-md border-b border-outline">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Verification Documents
              </h3>
              <p className="font-body text-body-sm text-text-muted mt-0.5">
                Uploaded KYC, licence and vehicle registration documents
              </p>
            </div>
            <div className="p-gutter-lg grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              {partnerDocuments.map((doc) => (
                <article
                  key={doc.title}
                  className={`rounded-md border border-outline bg-surface-subtle p-gutter-md flex flex-col justify-between gap-3 ${
                    doc.wide ? "md:col-span-2 md:flex-row md:items-center" : ""
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <DocIcon doc={doc} />
                    <div className="flex flex-col min-w-0">
                      <span className="font-title text-title-md text-on-surface truncate">
                        {doc.title}
                      </span>
                      <span className="font-label text-label-sm text-text-muted tabular-nums">
                        Uploaded {doc.uploaded}
                      </span>
                      <span
                        className={`mt-1 inline-flex items-center w-fit px-2 py-0.5 rounded-full font-label text-label-sm ${
                          doc.verified
                            ? "bg-success-container text-on-success-container"
                            : "bg-warning-container text-on-warning-container"
                        }`}
                      >
                        {doc.verified ? "Verified" : "Pending Review"}
                      </span>
                    </div>
                  </div>
                  <DocActions title={doc.title} inline={doc.wide} />
                </article>
              ))}
            </div>
          </section>

          <section
            aria-label="Recent Delivery History"
            className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
          >
            <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between gap-gutter-sm">
              <div>
                <h3 className="font-headline text-headline-sm text-on-surface">
                  Recent Delivery History
                </h3>
                <p className="font-body text-body-sm text-text-muted mt-0.5">
                  Latest 5 medicine deliveries assigned to {partner.name}
                </p>
              </div>
              <Link
                href="/medicine-orders"
                className="inline-flex items-center gap-1 font-label text-label-md text-primary hover:underline whitespace-nowrap"
              >
                View All Deliveries
                <ArrowRight className="w-3.5 h-3.5" aria-hidden />
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-subtle border-b border-outline">
                    {[
                      "Order ID",
                      "Pharmacy",
                      "Customer",
                      "Assigned Date",
                      "Completed Date",
                      "Delivery Status",
                      "Amount",
                    ].map((col, i) => (
                      <th
                        key={col}
                        scope="col"
                        className={`py-3 font-label text-label-md text-text-muted whitespace-nowrap ${
                          i === 0
                            ? "pl-gutter-lg pr-2.5"
                            : i === 6
                              ? "pl-2.5 pr-gutter-lg text-right"
                              : "px-2.5"
                        }`}
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline">
                  {partnerDeliveryHistory.map((row) => (
                    <tr
                      key={row.orderId}
                      className="hover:bg-surface-subtle transition-colors duration-state-change"
                    >
                      <td className="pl-gutter-lg pr-2.5 py-3 font-label text-label-md text-primary tabular-nums whitespace-nowrap">
                        <Link
                          href={`/medicine-orders/${orderIdToDetailSlug(row.orderId)}`}
                          className="hover:underline"
                        >
                          {row.orderId}
                        </Link>
                      </td>
                      <td className="px-2.5 py-3 font-body text-body-sm text-on-surface whitespace-nowrap">
                        {row.pharmacy}
                      </td>
                      <td className="px-2.5 py-3 font-body text-body-sm text-on-surface whitespace-nowrap">
                        {row.customer}
                      </td>
                      <td className="px-2.5 py-3 font-body text-body-sm text-text-muted tabular-nums whitespace-nowrap">
                        {row.assigned}
                      </td>
                      <td className="px-2.5 py-3 font-body text-body-sm text-text-muted tabular-nums whitespace-nowrap">
                        {row.completed}
                      </td>
                      <td className="px-2.5 py-3 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-sm ${row.statusClass}`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="pl-2.5 pr-gutter-lg py-3 font-title text-title-md text-on-surface text-right tabular-nums whitespace-nowrap">
                        {row.amount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-gutter-lg">
          <section
            aria-label="Payout Information"
            className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
          >
            <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between gap-2">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Payout Information
              </h3>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm whitespace-nowrap">
                <ShieldCheck className="w-3 h-3" aria-hidden />
                Verified
              </span>
            </div>
            <div className="p-gutter-lg flex flex-col gap-3">
              <PayoutRow label="Account Holder" value={partner.name} title />
              <PayoutRow label="Bank Name" value="State Bank of India" />
              <PayoutRow label="Account Number" value="XXXX XXXX 4912" />
              <PayoutRow label="IFSC Code" value="SBIN0008612" />
              <PayoutRow
                label="UPI ID"
                value="arjunkumar.dlv@oksbi"
                primary
                borderTop
              />
            </div>
          </section>

          <section
            aria-label="Earnings Summary"
            className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
          >
            <div className="px-gutter-lg py-gutter-md border-b border-outline">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Earnings Summary
              </h3>
              <p className="font-body text-body-sm text-text-muted mt-0.5">
                Monthly delivery earnings overview
              </p>
            </div>
            <div className="p-gutter-lg flex flex-col gap-gutter-md">
              <div className="grid grid-cols-2 gap-gutter-sm">
                <EarningsTile label="Total Earnings" value="₹42,850" />
                <EarningsTile label="This Month" value="₹9,420" highlight />
                <EarningsTile label="Pending Earnings" value="₹1,240" />
                <EarningsTile label="Last Payout" value="₹8,180" />
              </div>
              <div className="pt-2 border-t border-outline">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-label text-label-sm text-text-muted">
                    Last 6 Months (₹)
                  </span>
                  <span className="font-label text-label-sm text-primary">
                    Jul – Dec 2026
                  </span>
                </div>
                <EarningsChart />
              </div>
            </div>
          </section>

          <section
            aria-label="Recent Activity Timeline"
            className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
          >
            <div className="px-gutter-lg py-gutter-md border-b border-outline">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Recent Activity
              </h3>
            </div>
            <div className="p-gutter-lg">
              <ol className="relative border-l border-outline ml-2.5 flex flex-col gap-5">
                {partnerActivity.map((ev) => (
                  <li key={ev.title} className="pl-5 relative">
                    <span
                      className={`absolute -left-1.5 top-1.5 w-3 h-3 rounded-full border-2 border-surface ${ev.dotClass}`}
                    />
                    <p className="font-title text-title-md text-on-surface">
                      {ev.title}
                    </p>
                    <p className="font-label text-label-sm text-text-muted tabular-nums mt-0.5">
                      {ev.meta}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section
            aria-label="Administrative Actions"
            className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
          >
            <div className="px-gutter-lg py-gutter-md border-b border-outline">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Administrative Actions
              </h3>
              <p className="font-body text-body-sm text-text-muted mt-0.5">
                Available controls for approved & active partner
              </p>
            </div>
            <div className="p-gutter-lg flex flex-col gap-2.5">
              <AdminBtn icon={<Pencil className="w-4 h-4 text-primary" />}>
                Edit Partner
              </AdminBtn>
              <AdminBtn icon={<FileCheck className="w-4 h-4 text-primary" />}>
                Review Documents
              </AdminBtn>
              <AdminBtn icon={<PowerOff className="w-4 h-4 text-warning" />}>
                Disable Account
              </AdminBtn>
              <button
                type="button"
                onClick={() => setSuspendOpen(true)}
                className="w-full px-3.5 py-2 rounded border border-danger/30 bg-danger-container/50 hover:bg-danger-container text-on-danger-container font-label text-label-md flex items-center gap-2 transition-colors duration-state-change"
              >
                <Ban className="w-4 h-4" aria-hidden />
                Suspend Partner
              </button>
            </div>
          </section>
        </div>
      </div>

      {suspendOpen && (
        <div
          role="dialog"
          aria-modal
          className="fixed inset-0 z-50 bg-on-background/40 flex items-center justify-center p-gutter-md"
          onClick={() => setSuspendOpen(false)}
        >
          <div
            className="bg-surface rounded-md border border-outline card-shadow w-full max-w-md p-gutter-lg flex flex-col gap-gutter-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-danger-container text-on-danger-container flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" aria-hidden />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-headline-sm text-on-surface">
                  Suspend Partner
                </h3>
                <p className="font-body text-body-sm text-text-muted">
                  Provide a reason for suspending {partner.name} (
                  {partner.publicId}). This action will immediately revoke
                  delivery access.
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <label
                htmlFor="suspension-reason"
                className="font-label text-label-md text-on-surface"
              >
                Reason <span className="text-danger">*</span>
              </label>
              <textarea
                id="suspension-reason"
                rows={3}
                placeholder="Enter reason for suspension..."
                className="w-full rounded border border-outline bg-surface-subtle p-2.5 text-body-sm text-on-surface placeholder:text-text-secondary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="flex items-center justify-end gap-gutter-sm pt-2 border-t border-outline">
              <button
                type="button"
                onClick={() => setSuspendOpen(false)}
                className="px-gutter-md py-1.5 rounded border border-outline bg-surface text-on-surface hover:bg-surface-subtle font-label text-label-md"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => setSuspendOpen(false)}
                className="px-gutter-md py-1.5 rounded bg-danger text-on-primary hover:opacity-90 font-label text-label-md"
              >
                Confirm Suspension
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function MenuRow({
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

function StatusCell({
  label,
  badge,
  success,
  tint,
  online,
  info,
  icon,
}: {
  label: string;
  badge: string;
  success?: boolean;
  tint?: boolean;
  online?: boolean;
  info?: boolean;
  icon?: React.ReactNode;
}) {
  let badgeClass =
    "inline-flex items-center w-fit px-2 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap";
  if (success) badgeClass += " gap-1 bg-success-container text-on-success-container";
  else if (tint) badgeClass += " bg-primary-tint text-on-success-container";
  else if (online)
    badgeClass +=
      " gap-1.5 bg-accent-tint text-secondary [&_span]:w-2 [&_span]:h-2 [&_span]:rounded-full [&_span]:bg-success";
  else if (info)
    badgeClass += " gap-1 bg-info-container text-on-info-container";

  return (
    <div className="flex flex-col gap-1">
      <span className="font-label text-label-sm text-text-muted">{label}</span>
      <span className={badgeClass}>
        {success && <BadgeCheck className="w-3 h-3" aria-hidden />}
        {online && <span aria-hidden />}
        {info && icon}
        {badge}
      </span>
    </div>
  );
}

function MetricCard({
  label,
  value,
  icon,
  iconClass,
  footer,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
  iconClass: string;
  footer: React.ReactNode;
}) {
  return (
    <article className="bg-surface rounded-md border border-outline p-gutter-md card-shadow flex flex-col justify-between h-full">
      <div className="flex items-start justify-between gap-2">
        <p className="font-label text-label-md text-text-muted">{label}</p>
        <div
          className={`w-8 h-8 rounded flex items-center justify-center shrink-0 ${iconClass}`}
        >
          {icon}
        </div>
      </div>
      <p className="font-headline text-headline-lg text-on-surface tabular-nums mt-2">
        {value}
      </p>
      <div className="mt-2">{footer}</div>
    </article>
  );
}

function Field({
  label,
  value,
  title,
  primary,
}: {
  label: string;
  value: React.ReactNode;
  title?: boolean;
  primary?: boolean;
}) {
  const valueClass = primary
    ? "font-title text-title-md text-primary tabular-nums"
    : title
      ? "font-title text-title-md text-on-surface"
      : "font-body text-body-md text-on-surface tabular-nums";
  return (
    <div className="flex flex-col gap-0.5">
      <span className="font-label text-label-sm text-text-muted">{label}</span>
      <span className={valueClass}>{value}</span>
    </div>
  );
}

function DocIcon({ doc }: { doc: (typeof partnerDocuments)[number] }) {
  const base =
    "w-11 h-11 rounded flex items-center justify-center shrink-0 border border-outline";
  const iconClass = doc.verified
    ? "bg-primary-tint text-primary"
    : "bg-warning-container text-on-warning-container";
  const icons = {
    photo: UserCheck,
    id: IdCard,
    licence: CreditCard,
    rc: FileText,
    police: Shield,
  };
  const Icon = icons[doc.icon];
  return (
    <div className={`${base} ${iconClass}`}>
      <Icon className="w-5 h-5" aria-hidden />
    </div>
  );
}

function DocActions({ title, inline }: { title: string; inline?: boolean }) {
  return (
    <div
      className={`flex items-center gap-1.5 ${inline ? "shrink-0" : "justify-end pt-2 border-t border-outline"}`}
    >
      <button
        type="button"
        className="px-2.5 py-1.5 rounded border border-outline bg-surface text-primary hover:bg-primary-tint font-label text-label-sm whitespace-nowrap"
      >
        View Document
      </button>
      <button
        type="button"
        aria-label={`Download ${title}`}
        className="w-8 h-8 rounded border border-outline bg-surface text-text-muted hover:text-primary hover:bg-surface-subtle inline-flex items-center justify-center"
      >
        <Download className="w-4 h-4" aria-hidden />
      </button>
    </div>
  );
}

function PayoutRow({
  label,
  value,
  title,
  primary,
  borderTop,
}: {
  label: string;
  value: string;
  title?: boolean;
  primary?: boolean;
  borderTop?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between gap-2 ${borderTop ? "pt-2 border-t border-outline" : ""}`}
    >
      <span className="font-label text-label-md text-text-muted">{label}</span>
      <span
        className={
          title
            ? "font-title text-title-md text-on-surface"
            : primary
              ? "font-body text-body-sm text-primary"
              : "font-body text-body-sm text-on-surface tabular-nums"
        }
      >
        {value}
      </span>
    </div>
  );
}

function EarningsTile({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`p-3 rounded border border-outline ${
        highlight ? "bg-primary-tint/50" : "bg-surface-subtle"
      }`}
    >
      <span className="font-label text-label-sm text-text-muted">{label}</span>
      <p
        className={`font-headline text-headline-sm tabular-nums mt-0.5 ${
          highlight ? "text-primary" : "text-on-surface"
        }`}
      >
        {value}
      </p>
    </div>
  );
}

function EarningsChart() {
  return (
    <svg
      viewBox="0 0 280 110"
      className="w-full h-28"
      role="img"
      aria-label="Monthly earnings bar chart from July to December 2026"
    >
      <line x1="0" y1="86" x2="280" y2="86" stroke="#E1E7E7" strokeWidth="1" />
      <rect x="14" y="42" width="24" height="44" rx="4" fill="#006B68" opacity="0.45" />
      <text x="26" y="102" textAnchor="middle" fontSize="10" fill="#718181" fontFamily="Inter, sans-serif">
        Jul
      </text>
      <rect x="58" y="32" width="24" height="54" rx="4" fill="#006B68" opacity="0.6" />
      <text x="70" y="102" textAnchor="middle" fontSize="10" fill="#718181" fontFamily="Inter, sans-serif">
        Aug
      </text>
      <rect x="102" y="26" width="24" height="60" rx="4" fill="#006B68" opacity="0.75" />
      <text x="114" y="102" textAnchor="middle" fontSize="10" fill="#718181" fontFamily="Inter, sans-serif">
        Sep
      </text>
      <rect x="146" y="28" width="24" height="58" rx="4" fill="#006B68" opacity="0.75" />
      <text x="158" y="102" textAnchor="middle" fontSize="10" fill="#718181" fontFamily="Inter, sans-serif">
        Oct
      </text>
      <rect x="190" y="20" width="24" height="66" rx="4" fill="#004D4D" />
      <text x="202" y="102" textAnchor="middle" fontSize="10" fill="#718181" fontFamily="Inter, sans-serif">
        Nov
      </text>
      <rect x="234" y="8" width="24" height="78" rx="4" fill="#36C9A5" />
      <text
        x="246"
        y="102"
        textAnchor="middle"
        fontSize="10"
        fill="#172B2B"
        fontWeight="600"
        fontFamily="Inter, sans-serif"
      >
        Dec
      </text>
    </svg>
  );
}

function AdminBtn({
  children,
  icon,
}: {
  children: React.ReactNode;
  icon: React.ReactNode;
}) {
  return (
    <button
      type="button"
      className="w-full px-3.5 py-2 rounded border border-outline bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-md flex items-center gap-2 transition-colors duration-state-change"
    >
      {icon}
      {children}
    </button>
  );
}