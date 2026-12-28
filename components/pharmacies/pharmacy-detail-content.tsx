"use client";

import {
  pharmacyActivity,
  pharmacyDocuments,
  pharmacyInfoTabs,
  pharmacyRecentOrders,
  type PharmacyDetail,
} from "@/lib/pharmacy-detail-data";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Ban,
  Boxes,
  Building2,
  CheckCircle2,
  FileCheck,
  FileSpreadsheet,
  FileText,
  FileUp,
  Hash,
  History,
  IdCard,
  Mail,
  MapPin,
  MapPinned,
  MoreVertical,
  Package,
  PauseCircle,
  Pencil,
  Phone,
  Power,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Star,
  Store,
  TrendingUp,
  User,
  UserCheck,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useState } from "react";

export function PharmacyDetailContent({ pharmacy }: { pharmacy: PharmacyDetail }) {
  const [activeTab, setActiveTab] = useState(0);
  const [storeOpen, setStoreOpen] = useState(true);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const [overrideOpen, setOverrideOpen] = useState(false);
  const [dangerOpen, setDangerOpen] = useState(false);
  const [dangerAction, setDangerAction] = useState("");

  const confirmOverride = useCallback(() => {
    setStoreOpen((v) => !v);
    setOverrideOpen(false);
  }, []);

  const openDanger = useCallback((action: string) => {
    setDangerAction(action);
    setDangerOpen(true);
    setMoreMenuOpen(false);
  }, []);

  const storeLabel = storeOpen ? "Open" : "Closed";
  const storeHeaderClass = storeOpen
    ? "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-accent-tint text-secondary font-label text-label-md whitespace-nowrap"
    : "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-muted text-text-muted font-label text-label-md whitespace-nowrap";
  const storeDot = storeOpen ? "bg-success" : "bg-outline-strong";

  return (
    <div className="flex flex-col gap-gutter-lg">
      <section
        aria-label="Pharmacy header actions"
        className="flex flex-wrap items-center justify-between gap-gutter-md"
      >
        <div className="flex flex-wrap items-center gap-gutter-md">
          <Link
            href="/pharmacies"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-surface border border-outline text-on-surface hover:bg-surface-subtle font-label text-label-md transition-colors duration-state-change card-shadow"
          >
            <ArrowLeft className="w-4 h-4 text-text-muted" aria-hidden />
            Back to Pharmacies
          </Link>
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="font-headline text-headline-md text-on-surface">
              {pharmacy.name}
            </h2>
            <span className="px-2 py-0.5 rounded bg-surface border border-outline font-label text-label-md text-primary tabular-nums">
              {pharmacy.publicId}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-md whitespace-nowrap">
              <BadgeCheck className="w-3.5 h-3.5" aria-hidden />
              Approved
            </span>
            <span className={storeHeaderClass}>
              <span className={`w-2 h-2 rounded-full ${storeDot}`} />
              {storeLabel}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-gutter-sm relative">
          <button
            type="button"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors duration-state-change card-shadow whitespace-nowrap"
          >
            <Pencil className="w-4 h-4" aria-hidden />
            Edit Pharmacy
          </button>
          <button
            type="button"
            aria-label="More actions"
            aria-expanded={moreMenuOpen}
            onClick={() => setMoreMenuOpen((v) => !v)}
            className="inline-flex items-center justify-center w-9 h-9 rounded bg-surface border border-outline text-on-surface hover:bg-surface-subtle transition-colors duration-state-change card-shadow"
          >
            <MoreVertical className="w-4 h-4" aria-hidden />
          </button>
          {moreMenuOpen && (
            <div className="absolute right-0 top-11 z-30 w-56 bg-surface rounded-md border border-outline card-shadow py-1.5">
              <MenuRow icon={<Pencil className="w-4 h-4 text-text-muted" />}>
                Edit Pharmacy
              </MenuRow>
              <MenuRow icon={<FileCheck className="w-4 h-4 text-text-muted" />}>
                Review Documents
              </MenuRow>
              <Link
                href="/medicine-orders"
                className="w-full px-3.5 py-2 text-left flex items-center gap-2 font-body text-body-sm text-on-surface hover:bg-surface-subtle"
              >
                <Package className="w-4 h-4 text-text-muted" aria-hidden />
                View All Orders
              </Link>
              <MenuRow icon={<Boxes className="w-4 h-4 text-text-muted" />}>
                View Inventory
              </MenuRow>
              <div className="my-1 border-t border-outline" />
              <MenuRow
                icon={<PauseCircle className="w-4 h-4" />}
                className="text-warning hover:bg-warning-container/50"
                onClick={() => openDanger("Disable Pharmacy")}
              >
                Disable Pharmacy
              </MenuRow>
              <MenuRow
                icon={<Ban className="w-4 h-4" />}
                className="text-danger hover:bg-danger-container/60"
                onClick={() => openDanger("Suspend Account")}
              >
                Suspend Account
              </MenuRow>
            </div>
          )}
        </div>
      </section>

      <section
        aria-label="Pharmacy Profile Overview"
        className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
      >
        <div className="bg-primary-tint px-gutter-lg py-gutter-lg border-b border-outline flex flex-wrap items-center justify-between gap-gutter-lg">
          <div className="flex items-center gap-gutter-md">
            <div className="w-16 h-16 rounded-md bg-primary text-on-primary flex items-center justify-center font-headline text-headline-md shrink-0 border border-primary-hover">
              {pharmacy.initials}
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-headline text-headline-md text-on-surface">
                  {pharmacy.name}
                </h2>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-md">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden />
                  Verified
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-body text-body-sm text-text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-primary" aria-hidden />
                  Owner:{" "}
                  <strong className="font-medium text-on-surface">
                    {pharmacy.owner}
                  </strong>
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Hash className="w-3.5 h-3.5 text-primary" aria-hidden />
                  {pharmacy.publicId}
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  Registered: {pharmacy.registered}
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-lg">
            <div className="flex items-center gap-3 px-3.5 py-2 rounded bg-surface border border-outline">
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-text-muted uppercase tracking-wider">
                  Store Availability
                </span>
                <span
                  className={`font-title text-title-md ${storeOpen ? "text-success" : "text-text-muted"}`}
                >
                  {storeLabel}
                </span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={storeOpen}
                aria-label="Toggle store availability"
                onClick={() => setOverrideOpen(true)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  storeOpen ? "bg-primary" : "bg-outline-strong"
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-surface shadow transition-transform duration-state-change ${
                    storeOpen ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-label-sm text-text-muted uppercase tracking-wider">
                Account Status
              </span>
              <span className="inline-flex items-center gap-1.5 font-title text-title-md text-success">
                <span className="w-2 h-2 rounded-full bg-success" />
                Active
              </span>
            </div>
          </div>
        </div>
        <div className="px-gutter-lg py-gutter-md bg-surface flex flex-wrap items-center gap-x-8 gap-y-2">
          <div className="flex items-center gap-2 font-body text-body-sm text-on-surface">
            <MapPin className="w-4 h-4 text-primary" aria-hidden />
            {pharmacy.locationShort}
          </div>
          <div className="flex items-center gap-2 font-body text-body-sm text-on-surface tabular-nums">
            <Phone className="w-4 h-4 text-primary" aria-hidden />
            {pharmacy.phone}
          </div>
          <div className="flex items-center gap-2 font-body text-body-sm text-on-surface">
            <Mail className="w-4 h-4 text-primary" aria-hidden />
            {pharmacy.email}
          </div>
        </div>
      </section>

      <section
        aria-label="Pharmacy Performance Metrics"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch"
      >
        <MetricCard
          label="Total Orders"
          value="1,248"
          icon={<ShoppingBag className="w-4 h-4" aria-hidden />}
          iconClass="bg-primary-tint text-primary"
          footer={
            <span className="inline-flex items-center gap-1 font-label text-label-md text-success">
              <TrendingUp className="w-3.5 h-3.5" aria-hidden />
              +11.4% this month
            </span>
          }
        />
        <MetricCard
          label="Completed Orders"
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
          label="Total Revenue"
          value="₹4,82,650"
          icon={<Wallet className="w-4 h-4" aria-hidden />}
          iconClass="bg-accent-tint text-secondary"
          footer={
            <span className="inline-flex items-center gap-1 font-label text-label-md text-success">
              <TrendingUp className="w-3.5 h-3.5" aria-hidden />
              +14.2% vs last month
            </span>
          }
        />
        <MetricCard
          label="Average Rating"
          value="4.8 / 5"
          icon={<Star className="w-4 h-4" aria-hidden />}
          iconClass="bg-warning-container text-warning"
          footer={
            <span className="font-label text-label-md text-text-muted">
              312 verified reviews
            </span>
          }
        />
      </section>

      <section
        aria-label="Pharmacy information sections"
        className="bg-surface rounded-md border border-outline px-gutter-md card-shadow overflow-x-auto"
      >
        <div
          role="tablist"
          aria-label="Pharmacy profile tabs"
          className="flex items-center gap-gutter-md min-w-max"
        >
          {pharmacyInfoTabs.map((label, i) => (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={activeTab === i}
              onClick={() => setActiveTab(i)}
              className={`py-3.5 border-b-2 font-label text-label-lg transition-colors duration-state-change ${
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

      <section
        aria-label="Owner and Pharmacy Information"
        className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch"
      >
        <InfoCard
          title="Owner Information"
          icon={<UserCheck className="w-4 h-4 text-primary" aria-hidden />}
        >
          <Field label="Full Name" value={pharmacy.owner} emphasis />
          <Field label="Phone Number" value={pharmacy.phone} emphasis />
          <Field label="Email Address" value={pharmacy.ownerEmail} />
          <Field label="Date of Birth" value={pharmacy.ownerDob} />
          <div className="sm:col-span-2 flex flex-col gap-1.5 pt-1">
            <span className="font-label text-label-md text-text-muted">
              Profile Photo
            </span>
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-primary-tint text-primary font-title text-title-md flex items-center justify-center border border-outline shrink-0">
                {pharmacy.ownerInitials}
              </div>
              <div className="flex flex-col">
                <span className="font-body text-body-sm text-on-surface">
                  {pharmacy.ownerPhotoFile}
                </span>
                <span className="font-label text-label-md text-success">
                  Verified profile photo
                </span>
              </div>
            </div>
          </div>
        </InfoCard>
        <InfoCard
          title="Pharmacy Information"
          icon={<Building2 className="w-4 h-4 text-primary" aria-hidden />}
        >
          <Field label="Pharmacy Name" value={pharmacy.name} emphasis />
          <Field
            label="Pharmacy License Number"
            value={pharmacy.license}
            emphasis
          />
          <Field label="GST Number" value={pharmacy.gst} />
          <Field
            label="Pharmacy Contact Number"
            value={pharmacy.contactPhone}
          />
          <Field label="Pharmacy Email" value={pharmacy.email} />
          <Field label="Registration Date" value={pharmacy.registered} />
          <div className="sm:col-span-2 flex flex-col gap-0.5">
            <span className="font-label text-label-md text-text-muted">
              Pharmacy Type
            </span>
            <span className="font-body text-body-md text-on-surface">
              {pharmacy.pharmacyType}
            </span>
          </div>
        </InfoCard>
      </section>

      <section
        aria-label="Pharmacy Location"
        className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
      >
        <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <MapPinned className="w-4 h-4 text-primary" aria-hidden />
            <h3 className="font-headline text-headline-sm text-on-surface">
              Pharmacy Location
            </h3>
          </div>
          <span className="font-label text-label-md text-text-muted tabular-nums">
            {pharmacy.coordinates}
          </span>
        </div>
        <div className="p-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-lg gap-y-gutter-md">
            <div className="sm:col-span-2 flex flex-col gap-0.5">
              <span className="font-label text-label-md text-text-muted">
                Address Line
              </span>
              <span className="font-title text-title-md text-on-surface">
                {pharmacy.addressLine}
              </span>
            </div>
            <Field label="City" value={pharmacy.city} inline />
            <Field label="District" value={pharmacy.district} inline />
            <Field label="State" value={pharmacy.state} inline />
            <Field label="Pincode" value={pharmacy.pincode} inline />
            <span className="sm:col-span-2">
              <Field
                label="Latitude / Longitude"
                value={pharmacy.coordinates}
                inline
              />
            </span>
          </div>
          <div className="lg:col-span-5">
            <PharmacyMapPreview pharmacyName={pharmacy.name} city={pharmacy.city} />
          </div>
        </div>
      </section>

      <section
        aria-label="Verification Documents"
        className="bg-surface rounded-md border border-outline card-shadow"
      >
        <div className="px-gutter-lg py-gutter-md border-b border-outline flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FileCheck className="w-4 h-4 text-primary" aria-hidden />
            <h3 className="font-headline text-headline-sm text-on-surface">
              Verification Documents
            </h3>
          </div>
          <span className="font-label text-label-md text-success">
            All 3 required documents verified
          </span>
        </div>
        <div className="p-gutter-lg grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
          {pharmacyDocuments.map((doc) => (
            <article
              key={doc.title}
              className="rounded-md border border-outline bg-surface-subtle p-gutter-md flex flex-col justify-between gap-gutter-sm"
            >
              <DocumentPreview doc={doc} />
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-title text-title-md text-on-surface">
                    {doc.title}
                  </h4>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                    Verified
                  </span>
                </div>
                <span className="font-label text-label-md text-text-muted tabular-nums">
                  Uploaded: {doc.uploaded}
                </span>
              </div>
              <button
                type="button"
                className="w-full py-1.5 rounded border border-outline bg-surface text-primary hover:bg-primary-tint font-label text-label-md transition-colors duration-state-change"
              >
                View Document
              </button>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-label="Store Operations and Recent Activity"
        className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch"
      >
        <article className="lg:col-span-5 bg-surface rounded-md border border-outline card-shadow flex flex-col justify-between h-full">
          <div>
            <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-primary" aria-hidden />
                <h3 className="font-headline text-headline-sm text-on-surface">
                  Store Operations
                </h3>
              </div>
              <span className="font-label text-label-sm text-text-muted">
                Live Controls
              </span>
            </div>
            <div className="p-gutter-lg flex flex-col gap-gutter-md">
              <OpsRow label="Store Availability">
                <span
                  className={
                    storeOpen
                      ? "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-accent-tint text-secondary font-label text-label-md"
                      : "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-muted text-text-muted font-label text-label-md"
                  }
                >
                  <span className={`w-2 h-2 rounded-full ${storeDot}`} />
                  {storeLabel}
                </span>
              </OpsRow>
              <OpsRow label="Account Approval Status">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-md">
                  <span className="w-2 h-2 rounded-full bg-success" />
                  Active · Approved
                </span>
              </OpsRow>
              <OpsRow label="Store Opening Hours">
                <span className="font-body text-body-sm text-on-surface tabular-nums">
                  08:00 AM – 10:30 PM
                </span>
              </OpsRow>
              <div className="flex items-center justify-between py-2">
                <span className="font-label text-label-md text-text-muted">
                  Delivery Availability
                </span>
                <span className="font-body text-body-sm text-on-surface">
                  Express & Standard (5 km)
                </span>
              </div>
            </div>
          </div>
          <div className="px-gutter-lg py-gutter-md bg-surface-subtle border-t border-outline flex items-center justify-between gap-gutter-sm">
            <div className="flex flex-col">
              <span className="font-title text-title-md text-on-surface">
                Administrative Override
              </span>
              <span className="font-label text-label-md text-text-muted">
                Force store open or closed immediately
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOverrideOpen(true)}
              className="px-3 py-1.5 rounded border border-outline bg-surface text-on-surface hover:bg-surface-muted font-label text-label-md whitespace-nowrap transition-colors duration-state-change"
            >
              {storeOpen ? "Force Close Store" : "Force Open Store"}
            </button>
          </div>
        </article>

        <article className="lg:col-span-7 bg-surface rounded-md border border-outline card-shadow flex flex-col h-full">
          <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <History className="w-4 h-4 text-primary" aria-hidden />
              <h3 className="font-headline text-headline-sm text-on-surface">
                Recent Activity
              </h3>
            </div>
            <span className="font-label text-label-md text-text-muted">
              Audit Timeline
            </span>
          </div>
          <div className="p-gutter-lg">
            <ol className="relative border-l border-outline ml-3 flex flex-col gap-gutter-md">
              {pharmacyActivity.map((item) => (
                <li key={item.title} className="pl-6 relative">
                  <ActivityIcon type={item.icon} />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-title text-title-md text-on-surface">
                      {item.title}
                    </span>
                    <span className="font-label text-label-md text-text-muted tabular-nums">
                      {item.time}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-text-muted mt-0.5">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </article>
      </section>

      <section
        aria-label="Recent Orders"
        className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
      >
        <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between gap-2">
          <div>
            <h3 className="font-headline text-headline-sm text-on-surface">
              Recent Orders
            </h3>
            <p className="font-body text-body-sm text-text-muted mt-0.5">
              Latest 5 medicine orders fulfilled or in progress at{" "}
              {pharmacy.name}.
            </p>
          </div>
          <Link
            href="/medicine-orders"
            className="inline-flex items-center gap-1 font-label text-label-md text-primary hover:underline"
          >
            View All Orders
            <ArrowRight className="w-4 h-4" aria-hidden />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-subtle border-b border-outline">
                {[
                  "Order ID",
                  "Customer",
                  "Order Date",
                  "Amount",
                  "Payment Status",
                  "Order Status",
                ].map((col, i) => (
                  <th
                    key={col}
                    scope="col"
                    className={`py-3 font-label text-label-md text-text-muted whitespace-nowrap ${
                      i === 0
                        ? "pl-gutter-lg pr-3"
                        : i === 5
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
              {pharmacyRecentOrders.map((order) => (
                <tr
                  key={order.id}
                  className="hover:bg-surface-subtle transition-colors duration-state-change"
                >
                  <td className="pl-gutter-lg pr-3 py-3 font-title text-title-md whitespace-nowrap">
                    <Link
                      href="/medicine-orders/spd-10284"
                      className="text-primary tabular-nums hover:underline"
                    >
                      {order.id}
                    </Link>
                  </td>
                  <td className="px-3 py-3 font-body text-body-sm text-on-surface whitespace-nowrap">
                    {order.customer}
                  </td>
                  <td className="px-3 py-3 font-body text-body-sm text-text-muted tabular-nums whitespace-nowrap">
                    {order.date}
                  </td>
                  <td className="px-3 py-3 font-title text-title-md text-on-surface tabular-nums whitespace-nowrap">
                    {order.amount}
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    <span
                      className={`font-label text-label-md ${order.paymentClass}`}
                    >
                      {order.payment}
                    </span>
                  </td>
                  <td className="pl-3 pr-gutter-lg py-3 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-md whitespace-nowrap ${order.statusClass}`}
                    >
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {overrideOpen && (
        <Modal onClose={() => setOverrideOpen(false)}>
          <div className="flex items-start gap-gutter-sm">
            <div className="w-10 h-10 rounded-full bg-warning-container text-warning flex items-center justify-center shrink-0">
              <AlertCircle className="w-5 h-5" aria-hidden />
            </div>
            <div className="flex flex-col gap-1 flex-1">
              <h3 className="font-headline text-headline-sm text-on-surface">
                {storeOpen
                  ? `Force close ${pharmacy.name}?`
                  : `Force open ${pharmacy.name}?`}
              </h3>
              <p className="font-body text-body-sm text-text-muted">
                {storeOpen
                  ? "Forcing the store closed will immediately pause incoming orders for this pharmacy."
                  : "Forcing the store open will allow this pharmacy to immediately receive new orders."}
              </p>
            </div>
          </div>
          <div className="flex justify-end gap-gutter-sm mt-gutter-lg">
            <button
              type="button"
              onClick={() => setOverrideOpen(false)}
              className="px-gutter-md py-2 rounded border border-outline bg-surface text-on-surface hover:bg-surface-subtle font-label text-label-md"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={confirmOverride}
              className="px-gutter-md py-2 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md"
            >
              Confirm
            </button>
          </div>
        </Modal>
      )}

      {dangerOpen && (
        <Modal onClose={() => setDangerOpen(false)}>
          <h3 className="font-headline text-headline-sm text-on-surface">
            {dangerAction}?
          </h3>
          <p className="font-body text-body-sm text-text-muted mt-2">
            This action affects partner access and order routing. Confirm only
            if you intend to proceed.
          </p>
          <div className="flex justify-end gap-gutter-sm mt-gutter-lg">
            <button
              type="button"
              onClick={() => setDangerOpen(false)}
              className="px-gutter-md py-2 rounded border border-outline bg-surface text-on-surface hover:bg-surface-subtle font-label text-label-md"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => setDangerOpen(false)}
              className="px-gutter-md py-2 rounded bg-danger text-on-primary hover:bg-danger/90 font-label text-label-md"
            >
              Confirm
            </button>
          </div>
        </Modal>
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

function Modal({
  children,
  onClose,
}: {
  children: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <div
      role="dialog"
      aria-modal
      className="fixed inset-0 z-50 bg-on-surface/40 flex items-center justify-center p-gutter-md"
      onClick={onClose}
    >
      <div
        className="bg-surface rounded-md border border-outline card-shadow max-w-md w-full p-gutter-lg"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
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
          className={`w-9 h-9 rounded flex items-center justify-center shrink-0 ${iconClass}`}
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
    <article className="bg-surface rounded-md border border-outline card-shadow flex flex-col h-full">
      <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {icon}
          <h3 className="font-headline text-headline-sm text-on-surface">
            {title}
          </h3>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-outline text-primary hover:bg-primary-tint font-label text-label-md transition-colors duration-state-change"
        >
          <Pencil className="w-3.5 h-3.5" aria-hidden />
          Edit
        </button>
      </div>
      <div className="p-gutter-lg grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-lg gap-y-gutter-md">
        {children}
      </div>
    </article>
  );
}

function Field({
  label,
  value,
  emphasis,
  inline,
}: {
  label: string;
  value: string;
  emphasis?: boolean;
  inline?: boolean;
}) {
  const valueClass = emphasis
    ? "font-title text-title-md text-on-surface"
    : "font-body text-body-md text-on-surface";
  return (
    <div className={`flex flex-col gap-0.5 ${inline ? "" : ""}`}>
      <span className="font-label text-label-md text-text-muted">{label}</span>
      <span className={`${valueClass} tabular-nums`}>{value}</span>
    </div>
  );
}

function OpsRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-outline">
      <span className="font-label text-label-md text-text-muted">{label}</span>
      {children}
    </div>
  );
}

function DocumentPreview({
  doc,
}: {
  doc: (typeof pharmacyDocuments)[number];
}) {
  return (
    <div className="rounded border border-outline bg-surface h-32 p-3 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="px-1.5 py-0.5 rounded bg-primary-tint text-primary font-label text-label-sm">
          {doc.tag}
        </span>
        {doc.preview === "license" && (
          <FileText className="w-4 h-4 text-primary" aria-hidden />
        )}
        {doc.preview === "id" && (
          <IdCard className="w-4 h-4 text-primary" aria-hidden />
        )}
        {doc.preview === "gst" && (
          <FileSpreadsheet className="w-4 h-4 text-primary" aria-hidden />
        )}
      </div>
      {doc.preview === "id" ? (
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded bg-surface-muted shrink-0" />
          <div className="flex-1 space-y-1.5">
            <div className="h-2 w-full rounded bg-surface-muted" />
            <div className="h-2 w-2/3 rounded bg-surface-muted" />
          </div>
        </div>
      ) : (
        <div className="space-y-1.5">
          <div className="h-2 w-3/4 rounded bg-surface-muted" />
          <div className="h-2 w-1/2 rounded bg-surface-muted" />
          <div className="h-2 w-2/3 rounded bg-surface-muted" />
        </div>
      )}
      <span className="font-label text-label-sm text-text-muted tabular-nums">
        {doc.ref}
      </span>
    </div>
  );
}

function ActivityIcon({ type }: { type: (typeof pharmacyActivity)[number]["icon"] }) {
  const base =
    "absolute -left-3 top-0.5 w-6 h-6 rounded-full flex items-center justify-center border border-outline";
  switch (type) {
    case "order":
      return (
        <span className={`${base} bg-accent-tint text-secondary`}>
          <ShoppingBag className="w-3.5 h-3.5" aria-hidden />
        </span>
      );
    case "power":
      return (
        <span className={`${base} bg-success-container text-success`}>
          <Power className="w-3.5 h-3.5" aria-hidden />
        </span>
      );
    case "verified":
      return (
        <span className={`${base} bg-success-container text-success`}>
          <BadgeCheck className="w-3.5 h-3.5" aria-hidden />
        </span>
      );
    case "upload":
      return (
        <span className={`${base} bg-primary-tint text-primary`}>
          <FileUp className="w-3.5 h-3.5" aria-hidden />
        </span>
      );
    default:
      return (
        <span className={`${base} bg-surface-muted text-text-muted`}>
          <Store className="w-3.5 h-3.5" aria-hidden />
        </span>
      );
  }
}

function PharmacyMapPreview({
  pharmacyName,
  city,
}: {
  pharmacyName: string;
  city: string;
}) {
  return (
    <div className="relative rounded-md border border-outline bg-surface-subtle overflow-hidden h-52 flex items-center justify-center">
      <svg
        viewBox="0 0 400 200"
        className="w-full h-full"
        role="img"
        aria-label={`Map preview showing ${pharmacyName} in ${city}`}
      >
        <rect width="400" height="200" fill="#EFF5F5" />
        <rect x="24" y="20" width="90" height="55" rx="4" fill="#E1ECEB" />
        <rect x="134" y="20" width="110" height="55" rx="4" fill="#E1ECEB" />
        <rect x="264" y="20" width="112" height="55" rx="4" fill="#E1ECEB" />
        <rect x="24" y="95" width="90" height="80" rx="4" fill="#E1ECEB" />
        <rect x="134" y="95" width="110" height="80" rx="4" fill="#D5E7E5" />
        <rect x="264" y="95" width="112" height="80" rx="4" fill="#E1ECEB" />
        <line x1="0" y1="85" x2="400" y2="85" stroke="#FFFFFF" strokeWidth="8" />
        <line x1="124" y1="0" x2="124" y2="200" stroke="#FFFFFF" strokeWidth="6" />
        <line x1="254" y1="0" x2="254" y2="200" stroke="#FFFFFF" strokeWidth="6" />
        <text
          x="155"
          y="88"
          fontFamily="Inter, sans-serif"
          fontSize="9"
          fill="#576060"
          fontWeight="500"
        >
          Mavoor Road
        </text>
        <circle cx="190" cy="128" r="22" fill="#36C9A5" fillOpacity="0.22" />
        <path
          d="M190 96 C178 96 170 105 170 116 C170 129 190 144 190 144 C190 144 210 129 210 116 C210 105 202 96 190 96 Z"
          fill="#004D4D"
        />
        <circle cx="190" cy="116" r="6" fill="#36C9A5" />
      </svg>
      <div className="absolute bottom-2.5 left-2.5 right-2.5 px-3 py-1.5 rounded bg-surface/95 border border-outline flex items-center justify-between gap-2">
        <span className="font-label text-label-md text-on-surface">
          {pharmacyName} · Mavoor Road
        </span>
        <span className="font-label text-label-sm text-primary">{city}</span>
      </div>
    </div>
  );
}