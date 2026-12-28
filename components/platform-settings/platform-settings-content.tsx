"use client";

import {
  cancellationPolicyRows,
  configurationHistory,
  inputClass,
  pharmacyCommissionRows,
  platformFeatures,
  selectClass,
  serviceAreaRows,
  settingsNavSections,
} from "@/lib/platform-settings-data";
import {
  AlertTriangle,
  Banknote,
  Calculator,
  CheckCircle2,
  Clock,
  CreditCard,
  History,
  RefreshCw,
  SlidersHorizontal,
  Smartphone,
  Truck,
  X,
} from "lucide-react";
import { useCallback, useMemo, useState } from "react";

type PricingState = {
  convEnabled: boolean;
  convAmount: number;
  handlingEnabled: boolean;
  handlingFixed: number;
  fdtEnabled: boolean;
  delFreeThreshold: number;
  delStdFee: number;
  delExpFee: number;
  delBaseKm: number;
  delPerKm: number;
  taxEnabled: boolean;
  taxRate: number;
  taxOnPlatform: boolean;
  taxOnDelivery: boolean;
  taxOnHandling: boolean;
  docCommPct: number;
};

const initialPricing: PricingState = {
  convEnabled: true,
  convAmount: 5,
  handlingEnabled: true,
  handlingFixed: 10,
  fdtEnabled: true,
  delFreeThreshold: 499,
  delStdFee: 30,
  delExpFee: 60,
  delBaseKm: 3,
  delPerKm: 8,
  taxEnabled: true,
  taxRate: 18,
  taxOnPlatform: true,
  taxOnDelivery: true,
  taxOnHandling: true,
  docCommPct: 10,
};

export function PlatformSettingsContent() {
  const [activeNav, setActiveNav] = useState("sec-platform-fees");
  const [dirty, setDirty] = useState(false);
  const [pricing, setPricing] = useState<PricingState>(initialPricing);
  const [simSubtotal, setSimSubtotal] = useState(350);
  const [simDistance, setSimDistance] = useState(5);
  const [simType, setSimType] = useState<"Standard" | "Express">("Standard");
  const [simCoupon, setSimCoupon] = useState(25);
  const [simVersion, setSimVersion] = useState(0);
  const [saveOpen, setSaveOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const markDirty = useCallback(() => setDirty(true), []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2800);
  }, []);

  const updatePricing = useCallback(
    (patch: Partial<PricingState>) => {
      setPricing((p) => ({ ...p, ...patch }));
      markDirty();
    },
    [markDirty],
  );

  const simulator = useMemo(() => {
    void simVersion;
    const subtotal = Math.max(0, simSubtotal);
    const dist = Math.max(0, simDistance);
    const discount = Math.max(0, simCoupon);

    const platformFee = pricing.convEnabled ? pricing.convAmount : 0;
    const handlingFee = pricing.handlingEnabled ? pricing.handlingFixed : 0;

    let deliveryFee = 0;
    if (simType === "Express") {
      deliveryFee = pricing.delExpFee;
    } else if (
      !(pricing.fdtEnabled && subtotal >= pricing.delFreeThreshold)
    ) {
      deliveryFee =
        pricing.delStdFee +
        Math.max(0, dist - pricing.delBaseKm) * pricing.delPerKm;
    }

    const taxRate = pricing.taxRate / 100;
    let taxable = 0;
    if (pricing.taxOnPlatform) taxable += platformFee;
    if (pricing.taxOnDelivery) taxable += deliveryFee;
    if (pricing.taxOnHandling) taxable += handlingFee;
    const tax = pricing.taxEnabled ? taxable * taxRate : 0;

    const grandTotal = Math.max(
      0,
      subtotal + platformFee + deliveryFee + handlingFee + tax - discount,
    );

    return {
      subtotal,
      platformFee,
      deliveryFee,
      handlingFee,
      tax,
      discount,
      grandTotal,
    };
  }, [pricing, simCoupon, simDistance, simSubtotal, simType, simVersion]);

  const deliveryPreview = useMemo(() => {
    const dist = 5;
    const extraKm = Math.max(0, dist - pricing.delBaseKm);
    return {
      dist,
      base: pricing.delStdFee,
      extra: extraKm * pricing.delPerKm,
      total: pricing.delStdFee + extraKm * pricing.delPerKm,
    };
  }, [pricing.delBaseKm, pricing.delPerKm, pricing.delStdFee]);

  const docSharePct = 100 - pricing.docCommPct;
  const consultFee = 500;

  const scrollToSection = (id: string) => {
    setActiveNav(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const publish = () => {
    setSaveOpen(false);
    setDirty(false);
    showToast("Platform settings published for future orders.");
  };

  const discard = () => {
    setPricing(initialPricing);
    setDirty(false);
    showToast("Pending edits discarded.");
  };

  return (
    <div className="flex flex-col gap-gutter-lg pb-8">
      <section
        aria-label="Settings page header"
        className="flex flex-wrap items-center justify-between gap-gutter-md"
      >
        <PageIntro />
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <SaveStatusPill dirty={dirty} />
          <button
            type="button"
            onClick={() => {
              setPricing(initialPricing);
              setDirty(false);
              showToast("Settings reset to last saved values.");
            }}
            className="px-3.5 py-2 rounded border border-outline bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-lg transition-colors duration-state-change card-shadow"
          >
            Reset Changes
          </button>
          <button
            type="button"
            onClick={() => setSaveOpen(true)}
            className="px-4 py-2 rounded bg-primary hover:bg-primary-hover text-on-primary font-label text-label-lg transition-colors duration-state-change card-shadow"
          >
            Save All Changes
          </button>
        </div>
      </section>

      <nav
        aria-label="Settings sections"
        className="bg-surface rounded-md border border-outline px-gutter-md pt-1 card-shadow sticky top-0 z-10"
      >
        <div className="flex items-center gap-1 overflow-x-auto">
          {settingsNavSections.map((tab) => {
            const active = activeNav === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => scrollToSection(tab.id)}
                className={`shrink-0 px-3 py-3 border-b-2 font-label text-label-md transition-colors duration-state-change ${
                  active
                    ? "border-primary text-primary"
                    : "border-transparent text-text-muted hover:text-on-surface"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </nav>

      <section
        id="sec-general"
        aria-label="General platform settings"
        className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col gap-gutter-md scroll-mt-24"
      >
        <SectionHead
          title="General Settings"
          description="Core platform identity, currency, and timezone defaults."
          badge="INR (₹) · IST"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
          <Field label="Platform Display Name" id="gen-platform-name">
            <input
              id="gen-platform-name"
              type="text"
              defaultValue="Speed24/7 Healthcare"
              onChange={markDirty}
              className={inputClass}
            />
          </Field>
          <Field label="Operations Support Email" id="gen-support-email">
            <input
              id="gen-support-email"
              type="email"
              defaultValue="support@speed24.in"
              onChange={markDirty}
              className={inputClass}
            />
          </Field>
          <Field label="Default Currency" id="gen-currency">
            <select id="gen-currency" onChange={markDirty} className={selectClass}>
              <option value="INR">Indian Rupee (INR ₹)</option>
            </select>
          </Field>
        </div>
      </section>

      <section
        id="sec-platform-fees"
        aria-label="Platform revenue configuration"
        className="flex flex-col gap-gutter-md scroll-mt-24"
      >
        <PsSecIntro />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md items-stretch">
          <FeeCard
            title="Platform Handling Fee"
            description="Platform service charge applied to eligible orders."
            enabled={pricing.handlingEnabled}
            onToggle={(handlingEnabled) => updatePricing({ handlingEnabled })}
            fields={
              <div className="grid grid-cols-2 gap-gutter-sm">
                <Field label="Fee Type" id="handling-type">
                  <select id="handling-type" defaultValue="Fixed" onChange={markDirty} className={selectClass}>
                    <option value="Fixed">Fixed (₹)</option>
                    <option value="Percentage">Percentage (%)</option>
                  </select>
                </Field>
                <Field label="Apply To" id="handling-apply">
                  <select id="handling-apply" defaultValue="Medicine Orders" onChange={markDirty} className={selectClass}>
                    <option>Medicine Orders</option>
                    <option>All Orders</option>
                  </select>
                </Field>
                <Field label="Fixed Amount (₹)" id="handling-fixed">
                  <input
                    id="handling-fixed"
                    type="number"
                    value={pricing.handlingFixed}
                    onChange={(e) =>
                      updatePricing({ handlingFixed: Number(e.target.value) || 0 })
                    }
                    className={`${inputClass} tabular-nums`}
                  />
                </Field>
                <Field label="Percentage (%)" id="handling-pct">
                  <input id="handling-pct" type="number" defaultValue={2} onChange={markDirty} className={`${inputClass} tabular-nums`} />
                </Field>
                <Field label="Minimum Fee (₹)" id="handling-min">
                  <input id="handling-min" type="number" defaultValue={5} onChange={markDirty} className={`${inputClass} tabular-nums`} />
                </Field>
                <Field label="Maximum Fee (₹)" id="handling-max">
                  <input id="handling-max" type="number" defaultValue={50} onChange={markDirty} className={`${inputClass} tabular-nums`} />
                </Field>
              </div>
            }
          />

          <FeeCard
            title="Customer Convenience Fee"
            description="Checkout platform convenience charge applied to orders."
            enabled={pricing.convEnabled}
            onToggle={(convEnabled) => updatePricing({ convEnabled })}
            footer={
              <div className="bg-surface-subtle rounded border border-outline p-3 flex items-center justify-between">
                <span className="font-body text-body-sm text-text-muted">
                  Applies to all customer checkouts when enabled.
                </span>
                <span className="font-title text-title-md text-primary tabular-nums">
                  ₹{pricing.convAmount} / order
                </span>
              </div>
            }
            fields={
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
                <Field label="Fee Type" id="conv-type">
                  <select id="conv-type" defaultValue="Fixed" onChange={markDirty} className={selectClass}>
                    <option>Fixed (₹)</option>
                    <option>Percentage (%)</option>
                  </select>
                </Field>
                <Field label="Amount (₹)" id="conv-amount">
                  <input
                    id="conv-amount"
                    type="number"
                    value={pricing.convAmount}
                    onChange={(e) =>
                      updatePricing({ convAmount: Number(e.target.value) || 0 })
                    }
                    className={`${inputClass} tabular-nums`}
                  />
                </Field>
                <Field label="Apply To" id="conv-apply">
                  <select id="conv-apply" defaultValue="All Orders" onChange={markDirty} className={selectClass}>
                    <option>All Orders</option>
                    <option>Medicine Orders</option>
                  </select>
                </Field>
              </div>
            }
          />

          <FeeCard
            title="Minimum Order Value"
            description="Prevent checkout below minimum medicine cart subtotal."
            enabled
            onToggle={() => markDirty()}
            fields={
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
                <Field label="Minimum Cart Value (₹)" id="mov-value">
                  <input id="mov-value" type="number" defaultValue={99} onChange={markDirty} className={`${inputClass} tabular-nums`} />
                </Field>
                <div className="sm:col-span-2 flex flex-col gap-1">
                  <label htmlFor="mov-msg" className="font-label text-label-md text-text-muted">
                    Customer-Facing Message
                  </label>
                  <input
                    id="mov-msg"
                    type="text"
                    defaultValue="Minimum order value is ₹99 to proceed to checkout."
                    onChange={markDirty}
                    className={inputClass}
                  />
                </div>
              </div>
            }
          />

          <FeeCard
            title="Free Delivery Threshold"
            description="Orders above this value qualify for free standard delivery."
            enabled={pricing.fdtEnabled}
            onToggle={(fdtEnabled) => updatePricing({ fdtEnabled })}
            fields={
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm items-end">
                <Field label="Minimum Order Value (₹)" id="fdt-value">
                  <input
                    id="fdt-value"
                    type="number"
                    value={pricing.delFreeThreshold}
                    onChange={(e) =>
                      updatePricing({
                        delFreeThreshold: Number(e.target.value) || 0,
                      })
                    }
                    className={`${inputClass} tabular-nums`}
                  />
                </Field>
                <div className="bg-accent-tint rounded border border-accent/30 px-3 py-2 flex items-center gap-2">
                  <Truck className="w-4 h-4 text-on-accent shrink-0" aria-hidden />
                  <span className="font-label text-label-md text-on-accent">
                    Free delivery above ₹{pricing.delFreeThreshold}
                  </span>
                </div>
              </div>
            }
          />
        </div>
      </section>

      <section
        id="sec-delivery"
        aria-label="Delivery pricing configuration"
        className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col gap-gutter-md scroll-mt-24"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-gutter-sm border-b border-outline">
          <div>
            <h3 className="font-headline text-headline-sm text-on-surface">
              Delivery Pricing Configuration
            </h3>
            <p className="font-body text-body-sm text-text-muted">
              Configure standard and express delivery rates, base distance, and
              per-kilometer charges.
            </p>
          </div>
          <PsDelToggles markDirty={markDirty} />
        </div>

        <PsDelGrid pricing={pricing} updatePricing={updatePricing} markDirty={markDirty} />

        <PsDelPreview preview={deliveryPreview} />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <section
          id="sec-pharmacy-comm"
          aria-label="Pharmacy commission settings"
          className="lg:col-span-7 bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col gap-gutter-md scroll-mt-24"
        >
          <PsPharmacyHead markDirty={markDirty} />
          <PsPharmacyTable />
        </section>

        <section
          id="sec-doctor-comm"
          aria-label="Doctor consultation commission"
          className="lg:col-span-5 bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col gap-gutter-md scroll-mt-24"
        >
          <PsDoctorHead markDirty={markDirty} />
          <PsDoctorFields
            docCommPct={pricing.docCommPct}
            onPctChange={(docCommPct) => updatePricing({ docCommPct })}
            markDirty={markDirty}
          />
          <PsDoctorSplit
            docCommPct={pricing.docCommPct}
            docSharePct={docSharePct}
            consultFee={consultFee}
          />
        </section>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <section
          id="sec-taxes"
          aria-label="Tax configuration"
          className="lg:col-span-6 bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col gap-gutter-md scroll-mt-24"
        >
          <PsTaxSection pricing={pricing} updatePricing={updatePricing} markDirty={markDirty} />
        </section>

        <section
          id="sec-payments"
          aria-label="Payment configuration"
          className="lg:col-span-6 bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col gap-gutter-md scroll-mt-24"
        >
          <PsPaymentSection markDirty={markDirty} />
        </section>
      </div>

      <section
        id="sec-cancellation"
        aria-label="Cancellation and refund settings"
        className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col gap-gutter-md scroll-mt-24"
      >
        <PsCancelSection markDirty={markDirty} />
      </section>

      <section
        id="sec-service-areas"
        aria-label="Service coverage"
        className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col gap-gutter-md scroll-mt-24"
      >
        <PsServiceSection markDirty={markDirty} />
      </section>

      <section
        id="sec-features"
        aria-label="Platform feature management"
        className="flex flex-col gap-gutter-md scroll-mt-24"
      >
        <PsFeaturesSection markDirty={markDirty} />
      </section>

      <section
        id="sec-simulator"
        aria-label="Order pricing simulator"
        className="bg-surface rounded-md border border-primary/30 p-gutter-lg card-shadow flex flex-col gap-gutter-md scroll-mt-24"
      >
        <PsSimulator
          simSubtotal={simSubtotal}
          simDistance={simDistance}
          simType={simType}
          simCoupon={simCoupon}
          onSubtotal={setSimSubtotal}
          onDistance={setSimDistance}
          onType={setSimType}
          onCoupon={setSimCoupon}
          onRecalculate={() => {
            setSimVersion((v) => v + 1);
            showToast("Pricing simulator recalculated.");
          }}
          simulator={simulator}
        />
      </section>

      <section
        aria-label="Save and configuration history"
        className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-wrap items-center justify-between gap-gutter-md"
      >
        <PsHistoryMeta onHistory={() => setHistoryOpen(true)} />
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={discard}
            className="px-4 py-2 rounded border border-outline bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-lg transition-colors duration-state-change"
          >
            Cancel Changes
          </button>
          <button
            type="button"
            onClick={() => setSaveOpen(true)}
            className="px-4 py-2 rounded bg-primary hover:bg-primary-hover text-on-primary font-label text-label-lg transition-colors duration-state-change"
          >
            Save Changes
          </button>
        </div>
      </section>

      {saveOpen && (
        <SaveConfirmModal onClose={() => setSaveOpen(false)} onConfirm={publish} />
      )}
      {historyOpen && (
        <HistoryModal onClose={() => setHistoryOpen(false)} />
      )}
      {toast && <SettingsToast message={toast} />}
    </div>
  );
}

function PsSecIntro() {
  return (
    <PsSecIntroContent />
  );
}

function PsSecIntroContent() {
  return (
    <div>
      <h3 className="font-headline text-headline-md text-on-surface">
        Platform Revenue Configuration
      </h3>
      <p className="font-body text-body-sm text-text-muted">
        Configure charges collected by Speed24/7 for every successful transaction.
      </p>
    </div>
  );
}

function PageIntro() {
  return (
    <div>
      <h2 className="font-headline text-headline-lg text-on-surface">
        Platform Settings
      </h2>
      <p className="font-body text-body-md text-text-muted mt-0.5">
        Configure platform charges, delivery pricing, commissions, taxes and
        operational rules.
      </p>
    </div>
  );
}

function SaveStatusPill({ dirty }: { dirty: boolean }) {
  if (dirty) {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-md">
        <Clock className="w-3.5 h-3.5" aria-hidden />
        Unsaved changes
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-success-container text-on-success-container font-label text-label-md">
      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden />
      All changes saved
    </span>
  );
}

function SectionHead({
  title,
  description,
  badge,
}: {
  title: string;
  description: string;
  badge?: string;
}) {
  return (
    <div className="flex items-center justify-between border-b border-outline pb-gutter-sm">
      <div>
        <h3 className="font-headline text-headline-sm text-on-surface">{title}</h3>
        <p className="font-body text-body-sm text-text-muted">{description}</p>
      </div>
      {badge ? (
        <span className="px-2.5 py-0.5 rounded-full bg-primary-tint text-primary font-label text-label-sm">
          {badge}
        </span>
      ) : null}
    </div>
  );
}

function Field({
  label,
  id,
  children,
}: {
  label: string;
  id: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="font-label text-label-md text-text-muted">
        {label}
      </label>
      {children}
    </div>
  );
}

function FeeCard({
  title,
  description,
  enabled,
  onToggle,
  fields,
  footer,
}: {
  title: string;
  description: string;
  enabled: boolean;
  onToggle: (v: boolean) => void;
  fields: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <div className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col justify-between gap-gutter-md h-full">
      <div className="flex flex-col gap-gutter-md">
        <div className="flex items-start justify-between gap-3 pb-gutter-sm border-b border-outline">
          <div>
            <h4 className="font-headline text-headline-sm text-on-surface">{title}</h4>
            <p className="font-body text-body-sm text-text-muted mt-0.5">{description}</p>
          </div>
          <label className="inline-flex items-center gap-2 cursor-pointer shrink-0">
            <input
              type="checkbox"
              checked={enabled}
              onChange={(e) => onToggle(e.target.checked)}
              className="rounded border-outline text-primary focus:ring-primary"
            />
            <span className="font-label text-label-md text-on-surface">Enabled</span>
          </label>
        </div>
        {fields}
      </div>
      {footer}
    </div>
  );
}

function PsDelToggles({ markDirty }: { markDirty: () => void }) {
  return (
    <div className="flex items-center gap-4">
      {["Standard Delivery", "Express Delivery"].map((label) => (
        <label key={label} className="inline-flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            defaultChecked
            onChange={markDirty}
            className="rounded border-outline text-primary focus:ring-primary"
          />
          <span className="font-label text-label-md text-on-surface">{label}</span>
        </label>
      ))}
    </div>
  );
}

function PsDelGrid({
  pricing,
  updatePricing,
  markDirty,
}: {
  pricing: PricingState;
  updatePricing: (p: Partial<PricingState>) => void;
  markDirty: () => void;
}) {
  const num = (key: keyof PricingState, label: string, id: string) => (
    <Field label={label} id={id}>
      <input
        id={id}
        type="number"
        value={pricing[key] as number}
        onChange={(e) =>
          updatePricing({ [key]: Number(e.target.value) || 0 } as Partial<PricingState>)
        }
        className={`${inputClass} tabular-nums`}
      />
    </Field>
  );

  return (
    <PsDelGridInner num={num} markDirty={markDirty} pricing={pricing} updatePricing={updatePricing} />
  );
}

function PsDelGridInner({
  num,
  markDirty,
}: {
  num: (key: keyof PricingState, label: string, id: string) => React.ReactNode;
  markDirty: () => void;
  pricing: PricingState;
  updatePricing: (p: Partial<PricingState>) => void;
}) {
  return (
    <PsDelGridContent num={num} markDirty={markDirty} />
  );
}

function PsDelGridContent({
  num,
  markDirty,
}: {
  num: (key: keyof PricingState, label: string, id: string) => React.ReactNode;
  markDirty: () => void;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter-sm">
      <Field label="Pricing Method" id="del-method">
        <select id="del-method" defaultValue="Distance Based" onChange={markDirty} className={selectClass}>
          <option>Distance Based</option>
          <option>Fixed Flat Fee</option>
        </select>
      </Field>
      {num("delStdFee", "Standard Delivery Fee (₹)", "del-std-fee")}
      {num("delExpFee", "Express Delivery Fee (₹)", "del-exp-fee")}
      {num("delBaseKm", "Base Distance (KM)", "del-base-km")}
      {num("delPerKm", "Additional Per KM Charge (₹)", "del-per-km")}
      {num("delFreeThreshold", "Free Delivery Threshold (₹)", "del-free-threshold")}
      <Field label="Maximum Delivery Distance (KM)" id="del-max-km">
        <input id="del-max-km" type="number" defaultValue={10} onChange={markDirty} className={`${inputClass} tabular-nums`} />
      </Field>
    </div>
  );
}

function PsDelPreview({
  preview,
}: {
  preview: { dist: number; base: number; extra: number; total: number };
}) {
  return (
    <div className="bg-primary-tint/60 rounded border border-primary/20 p-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
      <div className="flex items-center gap-2">
        <Calculator className="w-4 h-4 text-primary shrink-0" aria-hidden />
        <span className="font-title text-title-md text-on-surface">
          Delivery Fee Preview (5 KM Sample)
        </span>
      </div>
      <PsDelPreviewStats preview={preview} />
    </div>
  );
}

function PsDelPreviewStats({
  preview,
}: {
  preview: { dist: number; base: number; extra: number; total: number };
}) {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Stat label="Order Distance" value={`${preview.dist} KM`} />
      <Stat label="Base Fee (up to 3 KM)" value={`₹${preview.base}`} />
      <Stat label="Additional (2 KM × ₹8)" value={`₹${preview.extra}`} />
      <Stat label="Total Delivery Charge" value={`₹${preview.total}`} highlight />
    </div>
  );
}

function Stat({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div>
      <span className="font-label text-label-md text-text-muted block">{label}</span>
      <span
        className={`${highlight ? "font-headline text-headline-sm text-primary" : "font-title text-title-md text-on-surface"} tabular-nums`}
      >
        {value}
      </span>
    </div>
  );
}

function PsPharmacyHead({ markDirty }: { markDirty: () => void }) {
  return <PsPharmacyHeadInner markDirty={markDirty} />;
}

function PsPharmacyHeadInner({ markDirty }: { markDirty: () => void }) {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2 pb-gutter-sm border-b border-outline">
        <div>
          <h3 className="font-headline text-headline-sm text-on-surface">
            Pharmacy Commission Settings
          </h3>
          <p className="font-body text-body-sm text-text-muted">
            Default marketplace commission and individual partner overrides.
          </p>
        </div>
        <Toggle label="Commission Enabled" defaultChecked onChange={markDirty} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
        <Field label="Commission Type" id="ph-comm-type">
          <select id="ph-comm-type" defaultValue="Percentage" onChange={markDirty} className={selectClass}>
            <option>Percentage (%)</option>
            <option>Fixed (₹)</option>
          </select>
        </Field>
        <Field label="Default Commission (%)" id="ph-comm-default">
          <input id="ph-comm-default" type="number" defaultValue={5} onChange={markDirty} className={`${inputClass} tabular-nums`} />
        </Field>
        <Field label="Apply Commission On" id="ph-comm-on">
          <select id="ph-comm-on" defaultValue="Eligible Medicine Subtotal" onChange={markDirty} className={selectClass}>
            <option>Eligible Medicine Subtotal</option>
            <option>Gross Order Total</option>
          </select>
        </Field>
      </div>
      <Toggle label="Allow Individual Pharmacy Commission Override" defaultChecked onChange={markDirty} />
    </>
  );
}

function PsPharmacyTable() {
  return (
    <div className="overflow-x-auto border border-outline rounded">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-surface-subtle border-b border-outline">
            {["Pharmacy Name", "Default", "Custom", "Status", "Action"].map((h, i) => (
              <th
                key={h}
                scope="col"
                className={`px-3 py-2.5 font-label text-label-md text-text-muted ${i === 4 ? "text-right" : ""}`}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-outline text-body-sm">
          {pharmacyCommissionRows.map((row) => (
            <tr key={row.name}>
              <td className="px-3 py-2.5 font-title text-title-md text-on-surface">
                {row.name}
              </td>
              <td className="px-3 py-2.5 tabular-nums text-text-muted">{row.defaultRate}</td>
              <td className={`px-3 py-2.5 tabular-nums ${row.customRate ? "font-title text-primary" : "text-text-muted"}`}>
                {row.customRate ?? "—"}
              </td>
              <td className="px-3 py-2.5">
                <span className={`px-2 py-0.5 rounded-full font-label text-label-sm ${row.statusClass}`}>
                  {row.statusLabel}
                </span>
              </td>
              <td className="px-3 py-2.5 text-right">
                <button type="button" className="text-primary hover:underline font-label text-label-md">
                  Edit Commission
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Toggle({
  label,
  defaultChecked,
  onChange,
}: {
  label: string;
  defaultChecked?: boolean;
  onChange?: () => void;
}) {
  return (
    <label className="inline-flex items-center gap-2 cursor-pointer">
      <input
        type="checkbox"
        defaultChecked={defaultChecked}
        onChange={onChange}
        className="rounded border-outline text-primary focus:ring-primary"
      />
      <span className="font-body text-body-sm text-on-surface">{label}</span>
    </label>
  );
}

function PsDoctorHead({ markDirty }: { markDirty: () => void }) {
  return (
    <div className="flex items-start justify-between gap-2 pb-gutter-sm border-b border-outline">
      <div>
        <h3 className="font-headline text-headline-sm text-on-surface">
          Doctor Consultation Commission
        </h3>
        <p className="font-body text-body-sm text-text-muted">
          Platform fee &amp; automatic doctor payout split.
        </p>
      </div>
      <Toggle label="Enabled" defaultChecked onChange={markDirty} />
    </div>
  );
}

function PsDoctorFields({
  docCommPct,
  onPctChange,
  markDirty,
}: {
  docCommPct: number;
  onPctChange: (n: number) => void;
  markDirty: () => void;
}) {
  return (
    <>
      <div className="grid grid-cols-2 gap-gutter-sm">
        <Field label="Commission Type" id="doc-comm-type">
          <select id="doc-comm-type" defaultValue="Percentage" onChange={markDirty} className={selectClass}>
            <option>Percentage (%)</option>
            <option>Fixed (₹)</option>
          </select>
        </Field>
        <Field label="Platform Commission (%)" id="doc-comm-pct">
          <input
            id="doc-comm-pct"
            type="number"
            value={docCommPct}
            onChange={(e) => onPctChange(Number(e.target.value) || 0)}
            className={`${inputClass} tabular-nums`}
          />
        </Field>
      </div>
      <PsDoctorShare docSharePct={100 - docCommPct} />
      <Toggle label="Enable Individual Doctor Commission Override" defaultChecked onChange={markDirty} />
    </>
  );
}

function PsDoctorShare({ docSharePct }: { docSharePct: number }) {
  return (
    <div className="bg-surface-subtle rounded border border-outline p-3 flex items-center justify-between">
      <span className="font-label text-label-md text-text-muted">Doctor Share (Auto-calculated)</span>
      <span className="font-title text-title-md text-primary tabular-nums">{docSharePct}%</span>
    </div>
  );
}

function PsDoctorSplit({
  docCommPct,
  docSharePct,
  consultFee,
}: {
  docCommPct: number;
  docSharePct: number;
  consultFee: number;
}) {
  const platAmt = (consultFee * docCommPct) / 100;
  const docAmt = (consultFee * docSharePct) / 100;
  return (
    <div className="bg-primary-tint/50 rounded border border-primary/20 p-gutter-md flex flex-col gap-3">
      <span className="font-label text-label-sm text-primary uppercase tracking-wider">
        Revenue Split Preview
      </span>
      <PsSplitGrid consultFee={consultFee} platAmt={platAmt} docAmt={docAmt} docCommPct={docCommPct} />
      <div className="w-full h-3 rounded-full bg-surface overflow-hidden flex border border-outline">
        <div className="h-full bg-primary" style={{ width: `${docCommPct}%` }} />
        <div className="h-full bg-accent" style={{ width: `${docSharePct}%` }} />
      </div>
      <div className="flex items-center justify-between font-label text-label-sm text-text-muted">
        <span>Platform: {docCommPct}%</span>
        <span>Doctor Earnings: {docSharePct}%</span>
      </div>
    </div>
  );
}

function PsSplitGrid({
  consultFee,
  platAmt,
  docAmt,
  docCommPct,
}: {
  consultFee: number;
  platAmt: number;
  docAmt: number;
  docCommPct: number;
}) {
  return (
    <div className="grid grid-cols-3 gap-2">
      <Stat label="Consult Fee" value={`₹${consultFee}`} />
      <Stat label={`Platform (${docCommPct}%)`} value={`₹${platAmt.toFixed(0)}`} />
      <Stat label={`Doctor (${100 - docCommPct}%)`} value={`₹${docAmt.toFixed(0)}`} />
    </div>
  );
}

function PsTaxSection({
  pricing,
  updatePricing,
  markDirty,
}: {
  pricing: PricingState;
  updatePricing: (p: Partial<PricingState>) => void;
  markDirty: () => void;
}) {
  const taxablePreview = 45;
  const gstPreview = pricing.taxEnabled
    ? (taxablePreview * pricing.taxRate) / 100
    : 0;

  return (
    <>
      <div className="flex items-start justify-between gap-2 pb-gutter-sm border-b border-outline">
        <div>
          <h3 className="font-headline text-headline-sm text-on-surface">Tax Configuration</h3>
          <p className="font-body text-body-sm text-text-muted">
            Configure GST rules based on professional tax advice.
          </p>
        </div>
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={pricing.taxEnabled}
            onChange={(e) => updatePricing({ taxEnabled: e.target.checked })}
            className="rounded border-outline text-primary focus:ring-primary"
          />
          <span className="font-label text-label-md text-on-surface">Enable GST</span>
        </label>
      </div>
      <div className="grid grid-cols-2 gap-gutter-sm">
        <Field label="Configurable GST Rate (%)" id="tax-rate">
          <input
            id="tax-rate"
            type="number"
            value={pricing.taxRate}
            onChange={(e) => updatePricing({ taxRate: Number(e.target.value) || 0 })}
            className={`${inputClass} tabular-nums`}
          />
        </Field>
        <Field label="Pricing Mode" id="tax-mode">
          <select id="tax-mode" defaultValue="Exclusive" onChange={markDirty} className={selectClass}>
            <option>Tax Exclusive</option>
            <option>Tax Inclusive</option>
          </select>
        </Field>
      </div>
      <div className="flex flex-col gap-2">
        {(
          [
            ["taxOnPlatform", "Apply GST on Platform Convenience Fee"],
            ["taxOnDelivery", "Apply GST on Delivery Fee"],
            ["taxOnHandling", "Apply GST on Handling Fee"],
          ] as const
        ).map(([key, text]) => (
          <label key={key} className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={pricing[key]}
              onChange={(e) => updatePricing({ [key]: e.target.checked })}
              className="rounded border-outline text-primary focus:ring-primary"
            />
            <span className="font-body text-body-sm text-on-surface">{text}</span>
          </label>
        ))}
      </div>
      <div className="bg-surface-subtle rounded border border-outline p-3 flex items-center justify-between">
        <span className="font-body text-body-sm text-text-muted">
          Preview on ₹45 taxable service fees ({pricing.taxRate}%):
        </span>
        <span className="font-title text-title-md text-on-surface tabular-nums">
          ₹{gstPreview.toFixed(2)} GST
        </span>
      </div>
    </>
  );
}

function PsPaymentSection({ markDirty }: { markDirty: () => void }) {
  const methods = [
    {
      icon: <Smartphone className="w-4 h-4" aria-hidden />,
      iconClass: "bg-primary-tint text-primary",
      title: "UPI Payments",
      status: "Connected",
      sub: "GPay, PhonePe, Paytm & BHIM",
    },
    {
      icon: <CreditCard className="w-4 h-4" aria-hidden />,
      iconClass: "bg-info-container text-on-info-container",
      title: "Razorpay Gateway",
      status: "Live Mode",
      sub: "Cards, Netbanking & Wallets · Key: rzp_live_••••94A",
    },
    {
      icon: <Banknote className="w-4 h-4" aria-hidden />,
      iconClass: "bg-warning-container text-on-warning-container",
      title: "Cash on Delivery (COD)",
      status: "Active",
      sub: "Max order limit ₹2,500 for medicine deliveries",
    },
  ];

  return (
    <>
      <PsPayIntro />
      <div className="flex flex-col gap-3">
        {methods.map((m) => (
          <PsPayRow key={m.title} method={m} markDirty={markDirty} />
        ))}
      </div>
    </>
  );
}

function PsPayIntro() {
  return (
    <div className="pb-gutter-sm border-b border-outline">
      <h3 className="font-headline text-headline-sm text-on-surface">
        Payment Configuration
      </h3>
      <p className="font-body text-body-sm text-text-muted">
        Manage checkout payment methods and gateway status (secret keys are
        masked).
      </p>
    </div>
  );
}

function PsPayRow({
  method,
  markDirty,
}: {
  method: {
    icon: React.ReactNode;
    iconClass: string;
    title: string;
    status: string;
    sub: string;
  };
  markDirty: () => void;
}) {
  return (
    <div className="rounded border border-outline bg-surface-subtle p-3.5 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <div className={`w-9 h-9 rounded flex items-center justify-center shrink-0 ${method.iconClass}`}>
          {method.icon}
        </div>
        <div>
          <PsPayTitle title={method.title} status={method.status} />
          <span className="font-body text-body-sm text-text-muted">{method.sub}</span>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="px-3 py-1.5 rounded border border-outline bg-surface hover:bg-surface-muted font-label text-label-md text-on-surface"
        >
          Configure
        </button>
        <input
          type="checkbox"
          defaultChecked
          onChange={markDirty}
          aria-label={`Enable ${method.title}`}
          className="rounded border-outline text-primary focus:ring-primary"
        />
      </div>
    </div>
  );
}

function PsPayTitle({ title, status }: { title: string; status: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="font-title text-title-md text-on-surface">{title}</span>
      <span className="px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
        {status}
      </span>
    </div>
  );
}

function PsCancelSection({ markDirty }: { markDirty: () => void }) {
  return (
    <>
      <PsCancelHead markDirty={markDirty} />
      <PsCancelFields markDirty={markDirty} />
      <PsCancelTable />
    </>
  );
}

function PsCancelHead({ markDirty }: { markDirty: () => void }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 pb-gutter-sm border-b border-outline">
      <div>
        <h3 className="font-headline text-headline-sm text-on-surface">
          Cancellation &amp; Refund Settings
        </h3>
        <p className="font-body text-body-sm text-text-muted">
          Define cancellation windows, refund automation, and mandatory reason
          policies.
        </p>
      </div>
      <div className="flex items-center gap-4">
        <Toggle label="Automatic Refund" defaultChecked onChange={markDirty} />
        <Toggle label="Cancellation Reason Required" defaultChecked onChange={markDirty} />
      </div>
    </div>
  );
}

function PsCancelFields({ markDirty }: { markDirty: () => void }) {
  const fields = [
    ["cancel-window", "Customer Cancellation Window", "5 minutes after order"],
    ["cancel-pharmacy", "Pharmacy Cancellation Policy", "Allowed before dispatch"],
    ["cancel-delivery", "Delivery Cancellation Policy", "Reassign within 3 mins"],
    ["cancel-refund", "Refund Eligibility", "100% prior to pickup"],
  ] as const;
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter-sm">
      {fields.map(([id, label, value]) => (
        <Field key={id} label={label} id={id}>
          <input id={id} type="text" defaultValue={value} onChange={markDirty} className={inputClass} />
        </Field>
      ))}
    </div>
  );
}

function PsCancelTable() {
  return (
    <div className="overflow-x-auto border border-outline rounded">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-surface-subtle border-b border-outline">
            {["Order Stage", "Initiated By", "Cancellation Fee", "Refund Action"].map((h) => (
              <th key={h} scope="col" className="px-4 py-2.5 font-label text-label-md text-text-muted">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-outline text-body-sm">
          {cancellationPolicyRows.map((row) => (
            <tr key={row.stage}>
              <td className="px-4 py-2.5 font-title text-title-md text-on-surface">{row.stage}</td>
              <td className="px-4 py-2.5 text-text-muted">{row.initiatedBy}</td>
              <td className="px-4 py-2.5 tabular-nums text-on-surface">{row.fee}</td>
              <td className="px-4 py-2.5">
                <span className={`px-2 py-0.5 rounded-full font-label text-label-sm ${row.refundClass}`}>
                  {row.refundLabel}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PsServiceSection({ markDirty }: { markDirty: () => void }) {
  return (
    <>
      <PsServiceHead />
      <PsServiceTable markDirty={markDirty} />
    </>
  );
}

function PsServiceHead() {
  return (
    <div className="pb-gutter-sm border-b border-outline flex flex-wrap items-center justify-between gap-2">
      <div>
        <h3 className="font-headline text-headline-sm text-on-surface">Service Coverage</h3>
        <p className="font-body text-body-sm text-text-muted">
          Manage supported states, cities, serviceable pincodes, and maximum delivery radius.
        </p>
      </div>
      <span className="px-2.5 py-1 rounded-full bg-primary-tint text-primary font-label text-label-md tabular-nums">
        3 Active Cities · 142 Pincodes
      </span>
    </div>
  );
}

function PsServiceTable({ markDirty }: { markDirty: () => void }) {
  return (
    <div className="overflow-x-auto border border-outline rounded">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-surface-subtle border-b border-outline">
            {["City", "State", "Serviceable Pincodes", "Max Radius", "City Status"].map((h, i) => (
              <th
                key={h}
                scope="col"
                className={`px-4 py-2.5 font-label text-label-md text-text-muted ${i === 4 ? "text-right" : ""}`}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-outline text-body-sm">
          {serviceAreaRows.map((row) => (
            <tr key={row.city}>
              <td className="px-4 py-2.5 font-title text-title-md text-on-surface">{row.city}</td>
              <td className="px-4 py-2.5 text-text-muted">{row.state}</td>
              <td className="px-4 py-2.5 tabular-nums text-on-surface">{row.pincodes}</td>
              <td className="px-4 py-2.5 tabular-nums text-on-surface">{row.radius}</td>
              <td className="px-4 py-2.5 text-right">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" defaultChecked onChange={markDirty} className="rounded border-outline text-primary focus:ring-primary" />
                  <span className="font-label text-label-md text-on-success-container">Active</span>
                </label>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PsFeaturesSection({ markDirty }: { markDirty: () => void }) {
  return (
    <>
      <div>
        <h3 className="font-headline text-headline-md text-on-surface">
          Platform Feature Management
        </h3>
        <p className="font-body text-body-sm text-text-muted">
          Enable or pause customer-facing modules across Speed24/7 apps.
        </p>
      </div>
      <PsFeatureGrid markDirty={markDirty} />
    </>
  );
}

function PsFeatureGrid({ markDirty }: { markDirty: () => void }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
      {platformFeatures.map((f) => (
        <label
          key={f.title}
          className="bg-surface rounded-md border border-outline p-gutter-md card-shadow flex items-start justify-between gap-3 cursor-pointer h-full"
        >
          <PsFeatureCopy feature={f} />
          <input
            type="checkbox"
            defaultChecked
            onChange={markDirty}
            className="mt-1 rounded border-outline text-primary focus:ring-primary"
          />
        </label>
      ))}
    </div>
  );
}

function PsFeatureCopy({ feature }: { feature: { title: string; description: string } }) {
  return (
    <div>
      <span className="font-title text-title-md text-on-surface block">{feature.title}</span>
      <span className="font-body text-body-sm text-text-muted">{feature.description}</span>
    </div>
  );
}

function PsSimulator({
  simSubtotal,
  simDistance,
  simType,
  simCoupon,
  onSubtotal,
  onDistance,
  onType,
  onCoupon,
  onRecalculate,
  simulator,
}: {
  simSubtotal: number;
  simDistance: number;
  simType: "Standard" | "Express";
  simCoupon: number;
  onSubtotal: (n: number) => void;
  onDistance: (n: number) => void;
  onType: (t: "Standard" | "Express") => void;
  onCoupon: (n: number) => void;
  onRecalculate: () => void;
  simulator: {
    subtotal: number;
    platformFee: number;
    deliveryFee: number;
    handlingFee: number;
    tax: number;
    discount: number;
    grandTotal: number;
  };
}) {
  return (
  <>
      <PsSimHead onRecalculate={onRecalculate} />
      <PsSimBody
        simSubtotal={simSubtotal}
        simDistance={simDistance}
        simType={simType}
        simCoupon={simCoupon}
        onSubtotal={onSubtotal}
        onDistance={onDistance}
        onType={onType}
        onCoupon={onCoupon}
        simulator={simulator}
      />
    </>
  );
}

function PsSimHead({ onRecalculate }: { onRecalculate: () => void }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 pb-gutter-sm border-b border-outline">
      <div className="flex items-center gap-2">
        <div className="w-9 h-9 rounded bg-primary-tint text-primary flex items-center justify-center shrink-0">
          <SlidersHorizontal className="w-4 h-4" aria-hidden />
        </div>
        <div>
          <h3 className="font-headline text-headline-sm text-on-surface">Pricing Simulator</h3>
          <p className="font-body text-body-sm text-text-muted">
            Test how your configured fees, delivery rates, and taxes calculate a customer order total.
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={onRecalculate}
        className="inline-flex items-center gap-2 px-4 py-2 rounded bg-primary hover:bg-primary-hover text-on-primary font-label text-label-md transition-colors duration-state-change"
      >
        <RefreshCw className="w-4 h-4" aria-hidden />
        Recalculate
      </button>
    </div>
  );
}

function PsSimBody({
  simSubtotal,
  simDistance,
  simType,
  simCoupon,
  onSubtotal,
  onDistance,
  onType,
  onCoupon,
  simulator,
}: {
  simSubtotal: number;
  simDistance: number;
  simType: "Standard" | "Express";
  simCoupon: number;
  onSubtotal: (n: number) => void;
  onDistance: (n: number) => void;
  onType: (t: "Standard" | "Express") => void;
  onCoupon: (n: number) => void;
  simulator: {
    subtotal: number;
    platformFee: number;
    deliveryFee: number;
    handlingFee: number;
    tax: number;
    discount: number;
    grandTotal: number;
  };
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
      <PsSimInputs
        simSubtotal={simSubtotal}
        simDistance={simDistance}
        simType={simType}
        simCoupon={simCoupon}
        onSubtotal={onSubtotal}
        onDistance={onDistance}
        onType={onType}
        onCoupon={onCoupon}
      />
      <PsSimOutputs simulator={simulator} />
    </div>
  );
}

function PsSimInputs({
  simSubtotal,
  simDistance,
  simType,
  simCoupon,
  onSubtotal,
  onDistance,
  onType,
  onCoupon,
}: {
  simSubtotal: number;
  simDistance: number;
  simType: "Standard" | "Express";
  simCoupon: number;
  onSubtotal: (n: number) => void;
  onDistance: (n: number) => void;
  onType: (t: "Standard" | "Express") => void;
  onCoupon: (n: number) => void;
}) {
  return (
    <div className="lg:col-span-5 grid grid-cols-2 gap-gutter-sm">
      <Field label="Medicine Subtotal (₹)" id="sim-subtotal">
        <input
          id="sim-subtotal"
          type="number"
          value={simSubtotal}
          onChange={(e) => onSubtotal(Number(e.target.value) || 0)}
          className={`${inputClass} tabular-nums`}
        />
      </Field>
      <Field label="Delivery Distance (KM)" id="sim-distance">
        <input
          id="sim-distance"
          type="number"
          value={simDistance}
          onChange={(e) => onDistance(Number(e.target.value) || 0)}
          className={`${inputClass} tabular-nums`}
        />
      </Field>
      <Field label="Delivery Type" id="sim-type">
        <select
          id="sim-type"
          value={simType}
          onChange={(e) => onType(e.target.value as "Standard" | "Express")}
          className={selectClass}
        >
          <option value="Standard">Standard Delivery</option>
          <option value="Express">Express Delivery</option>
        </select>
      </Field>
      <Field label="Coupon Discount (₹)" id="sim-coupon">
        <input
          id="sim-coupon"
          type="number"
          value={simCoupon}
          onChange={(e) => onCoupon(Number(e.target.value) || 0)}
          className={`${inputClass} tabular-nums`}
        />
      </Field>
    </div>
  );
}

function PsSimOutputs({
  simulator,
}: {
  simulator: {
    subtotal: number;
    platformFee: number;
    deliveryFee: number;
    handlingFee: number;
    tax: number;
    discount: number;
    grandTotal: number;
  };
}) {
  const fmt = (n: number) => `₹${n.toFixed(2)}`;
  return (
    <div className="lg:col-span-7 bg-surface-subtle rounded border border-outline p-gutter-md grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm items-center">
      <Stat label="Medicine Subtotal" value={fmt(simulator.subtotal)} />
      <Stat label="Platform Fee" value={fmt(simulator.platformFee)} />
      <Stat label="Delivery Fee" value={fmt(simulator.deliveryFee)} />
      <Stat label="Handling Fee" value={fmt(simulator.handlingFee)} />
      <Stat label="Tax (GST)" value={fmt(simulator.tax)} />
      <Stat label="Discount" value={`-${fmt(simulator.discount)}`} />
      <div className="sm:col-span-2 bg-primary text-on-primary rounded p-2.5 flex items-center justify-between">
        <span className="font-label text-label-md">Grand Total</span>
        <span className="font-headline text-headline-md tabular-nums">
          {fmt(simulator.grandTotal)}
        </span>
      </div>
    </div>
  );
}

function PsHistoryMeta({ onHistory }: { onHistory: () => void }) {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <div>
        <span className="font-label text-label-md text-text-muted block">Last Updated By</span>
        <span className="font-title text-title-md text-on-surface">
          Super Admin (admin@speed24.in)
        </span>
      </div>
      <div>
        <span className="font-label text-label-md text-text-muted block">Last Updated Date</span>
        <span className="font-title text-title-md text-on-surface tabular-nums">
          28 Dec 2026, 10:15 AM
        </span>
      </div>
      <button
        type="button"
        onClick={onHistory}
        className="inline-flex items-center gap-1.5 text-primary hover:underline font-label text-label-md"
      >
        <History className="w-4 h-4" aria-hidden />
        View Configuration History
      </button>
    </div>
  );
}

function SaveConfirmModal({
  onClose,
  onConfirm,
}: {
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <div
      role="dialog"
      aria-modal
      aria-labelledby="confirm-save-title"
      className="fixed inset-0 z-50 bg-on-background/50 flex items-center justify-center p-gutter-lg"
    >
      <div className="bg-surface rounded-md border border-outline card-shadow w-full max-w-md overflow-hidden flex flex-col">
        <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between">
          <h4 id="confirm-save-title" className="font-headline text-headline-sm text-on-surface">
            Confirm Pricing &amp; Settings Update
          </h4>
          <button type="button" onClick={onClose} aria-label="Close confirmation dialog" className="p-1.5 rounded text-text-muted hover:bg-surface-subtle">
            <X className="w-5 h-5" aria-hidden />
          </button>
        </div>
        <div className="p-gutter-lg flex flex-col gap-3">
          <PsWarnBanner />
          <p className="font-body text-body-sm text-text-muted">
            Are you sure you want to publish these platform configuration changes?
          </p>
        </div>
        <div className="px-gutter-lg py-gutter-md border-t border-outline flex items-center justify-end gap-2 bg-surface-subtle">
          <button type="button" onClick={onClose} className="px-3.5 py-2 rounded border border-outline bg-surface text-text-muted font-label text-label-md">
            Cancel
          </button>
          <button type="button" onClick={onConfirm} className="px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md">
            Publish Changes
          </button>
        </div>
      </div>
    </div>
  );
}

function PsWarnBanner() {
  return (
    <div className="bg-warning-container/70 border border-warning/30 rounded p-3 flex items-start gap-2.5">
      <AlertTriangle className="w-4 h-4 text-on-warning-container shrink-0 mt-0.5" aria-hidden />
      <p className="font-body text-body-sm text-on-warning-container">
        Pricing updates will apply to <strong>future eligible orders only</strong> and will not
        silently modify existing or in-progress orders.
      </p>
    </div>
  );
}

function HistoryModal({ onClose }: { onClose: () => void }) {
  return (
    <div
      role="dialog"
      aria-modal
      aria-labelledby="history-modal-title"
      className="fixed inset-0 z-50 bg-on-background/50 flex items-center justify-center p-gutter-lg"
    >
      <PsHistModal onClose={onClose} />
    </div>
  );
}

function PsHistModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="bg-surface rounded-md border border-outline card-shadow w-full max-w-lg overflow-hidden flex flex-col">
      <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between">
        <h4 id="history-modal-title" className="font-headline text-headline-sm text-on-surface">
          Configuration Change History
        </h4>
        <button type="button" onClick={onClose} aria-label="Close history dialog" className="p-1.5 rounded text-text-muted hover:bg-surface-subtle">
          <X className="w-5 h-5" aria-hidden />
        </button>
      </div>
      <PsHistList />
    </div>
  );
}

function PsHistList() {
  return (
    <PsHistListInner />
  );
}

function PsHistListInner() {
  return (
    <div className="p-gutter-lg flex flex-col gap-3">
      {configurationHistory.map((item) => (
        <div
          key={item.title}
          className="border border-outline rounded p-3 bg-surface-subtle flex items-center justify-between"
        >
          <div>
            <span className="font-title text-title-md text-on-surface block">{item.title}</span>
            <span className="font-label text-label-md text-text-muted">{item.meta}</span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
            Published
          </span>
        </div>
      ))}
    </div>
  );
}

function SettingsToast({ message }: { message: string }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-md bg-primary text-on-primary card-shadow flex items-center gap-2 font-label text-label-md">
      <CheckCircle2 className="w-4 h-4 text-accent shrink-0" aria-hidden />
      <span>{message}</span>
    </div>
  );
}