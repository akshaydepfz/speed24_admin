"use client";

import type { ApiPlatformFeeSettings } from "@/lib/api/admin-platform-fees";
import { savePlatformFeesAction } from "@/lib/settings/update-platform-fees";
import { Save } from "lucide-react";
import { useState } from "react";

type Props = {
  initial: ApiPlatformFeeSettings;
  error?: string;
};

export function PlatformFeesSettingsContent({ initial, error }: Props) {
  const [settings, setSettings] = useState(initial);
  const [message, setMessage] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function onSave() {
    setSaving(true);
    setMessage(null);
    const result = await savePlatformFeesAction(settings);
    setSaving(false);
    if (!result.ok) {
      setMessage(result.message);
      return;
    }
    setSettings(result.data.settings);
    setMessage("Platform fees saved. Customer app checkout will use these amounts.");
  }

  return (
    <div className="flex flex-col gap-gutter-lg max-w-3xl">
      <div>
        <h2 className="font-headline text-headline-md text-on-surface">
          Platform fees
        </h2>
        <p className="font-body text-body-md text-text-muted mt-1">
          Fees shown to customers when booking a doctor or placing a medicine order.
          Stored as the order handling charge for pharmacy checkout.
        </p>
      </div>

      {error ? (
        <p
          role="alert"
          className="rounded border border-danger/30 bg-danger-container px-gutter-md py-3 font-body text-body-sm text-on-danger-container"
        >
          {error}
        </p>
      ) : null}

      {message ? (
        <p
          role="status"
          className="rounded border border-outline bg-surface-subtle px-gutter-md py-3 font-body text-body-sm text-on-surface"
        >
          {message}
        </p>
      ) : null}

      <FeeCard
        title="Medicine order platform fee"
        description="Added to cart and order total at checkout (API field: handling fee)."
        enabled={settings.medicineOrderPlatformFeeEnabled}
        amount={settings.medicineOrderPlatformFeeInr}
        onEnabledChange={(medicineOrderPlatformFeeEnabled) =>
          setSettings((s) => ({ ...s, medicineOrderPlatformFeeEnabled }))
        }
        onAmountChange={(medicineOrderPlatformFeeInr) =>
          setSettings((s) => ({ ...s, medicineOrderPlatformFeeInr }))
        }
      />

      <FeeCard
        title="Doctor appointment platform fee"
        description="Added to consultation fee on the review & confirm booking screen."
        enabled={settings.doctorAppointmentPlatformFeeEnabled}
        amount={settings.doctorAppointmentPlatformFeeInr}
        onEnabledChange={(doctorAppointmentPlatformFeeEnabled) =>
          setSettings((s) => ({ ...s, doctorAppointmentPlatformFeeEnabled }))
        }
        onAmountChange={(doctorAppointmentPlatformFeeInr) =>
          setSettings((s) => ({ ...s, doctorAppointmentPlatformFeeInr }))
        }
      />

      <div className="flex items-center gap-gutter-sm">
        <button
          type="button"
          disabled={saving}
          onClick={() => void onSave()}
          className="inline-flex items-center gap-2 px-gutter-md py-2 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md disabled:opacity-60"
        >
          <Save className="w-4 h-4" aria-hidden />
          {saving ? "Saving…" : "Save changes"}
        </button>
        <span className="font-label text-label-sm text-text-muted">
          Last updated{" "}
          {settings.updatedAt
            ? new Date(settings.updatedAt).toLocaleString("en-IN")
            : "—"}
        </span>
      </div>
    </div>
  );
}

function FeeCard({
  title,
  description,
  enabled,
  amount,
  onEnabledChange,
  onAmountChange,
}: {
  title: string;
  description: string;
  enabled: boolean;
  amount: number;
  onEnabledChange: (v: boolean) => void;
  onAmountChange: (v: number) => void;
}) {
  return (
    <article className="bg-surface rounded-md border border-outline p-gutter-lg card-shadow flex flex-col gap-gutter-md">
      <div className="flex flex-wrap items-start justify-between gap-gutter-md">
        <div>
          <h3 className="font-headline text-headline-sm text-on-surface">{title}</h3>
          <p className="font-body text-body-sm text-text-muted mt-0.5">{description}</p>
        </div>
        <label className="inline-flex items-center gap-2 font-label text-label-md text-on-surface cursor-pointer">
          <input
            type="checkbox"
            checked={enabled}
            onChange={(e) => onEnabledChange(e.target.checked)}
            className="rounded border-outline"
          />
          Enabled
        </label>
      </div>
      <div className="max-w-xs">
        <label
          htmlFor={`amount-${title}`}
          className="font-label text-label-md text-text-muted block mb-1"
        >
          Amount (₹)
        </label>
        <input
          id={`amount-${title}`}
          type="number"
          min={0}
          step={1}
          disabled={!enabled}
          value={amount}
          onChange={(e) => onAmountChange(Number(e.target.value) || 0)}
          className="w-full py-2 px-3 rounded border border-outline bg-surface-subtle text-body-sm tabular-nums disabled:opacity-50"
        />
      </div>
    </article>
  );
}
