"use client";

import {
  appointmentProgressStages,
  appointmentTimeline,
  internalNotesSeed,
  patientMedicalDocs,
  type AppointmentDetail,
} from "@/lib/appointment-detail-data";
import {
  AlertTriangle,
  ArrowLeft,
  BadgeCheck,
  CalendarCheck,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Download,
  FileImage,
  FileText,
  FlaskConical,
  Phone,
  PhoneCall,
  Printer,
  UserX,
  Video,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useState } from "react";

type ModalMode = "cancel" | "noshow" | null;

export function AppointmentDetailContent({
  appointment,
}: {
  appointment: AppointmentDetail;
}) {
  const [moreOpen, setMoreOpen] = useState(false);
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [notes, setNotes] = useState(internalNotesSeed);
  const [noteDraft, setNoteDraft] = useState("");

  const saveNote = useCallback(() => {
    const text = noteDraft.trim();
    if (!text) return;
    setNotes((prev) => [
      {
        author: "Super Admin",
        time: "Just now",
        body: text,
      },
      ...prev,
    ]);
    setNoteDraft("");
  }, [noteDraft]);

  return (
    <div className="flex flex-col gap-gutter-lg">
      <section
        aria-label="Appointment header actions"
        className="flex flex-wrap items-center justify-between gap-gutter-md"
      >
        <div className="flex flex-wrap items-center gap-gutter-md">
          <Link
            href="/appointments"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-surface border border-outline text-on-surface hover:bg-surface-subtle font-label text-label-md transition-colors duration-state-change card-shadow"
          >
            <ArrowLeft className="w-4 h-4 text-text-muted" aria-hidden />
            Back to Appointments
          </Link>
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="font-headline text-headline-md text-on-surface tabular-nums">
              {appointment.id}
            </h2>
            <span className="font-body text-body-sm text-text-muted tabular-nums">
              {appointment.bookedAt}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-label text-label-md whitespace-nowrap ${appointment.statusClass}`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-info" />
              {appointment.statusLabel}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-gutter-sm relative">
          <button
            type="button"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded bg-surface border border-outline text-on-surface hover:bg-surface-subtle font-label text-label-lg transition-colors duration-state-change card-shadow whitespace-nowrap"
          >
            <Printer className="w-4 h-4 text-primary" aria-hidden />
            Print Details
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
              <MenuRow icon={<CheckCircle2 className="w-4 h-4 text-primary" />}>
                Mark Checked In
              </MenuRow>
              <MenuRow
                icon={<CalendarClock className="w-4 h-4 text-text-muted" />}
              >
                Reschedule Appointment
              </MenuRow>
              <MenuRow
                icon={<UserX className="w-4 h-4 text-warning" />}
                onClick={() => {
                  setModalMode("noshow");
                  setMoreOpen(false);
                }}
              >
                Mark No Show
              </MenuRow>
              <div className="my-1 border-t border-outline" />
              <MenuRow
                icon={<XCircle className="w-4 h-4" />}
                className="text-danger hover:bg-danger-container/60"
                onClick={() => {
                  setModalMode("cancel");
                  setMoreOpen(false);
                }}
              >
                Cancel Appointment
              </MenuRow>
            </div>
          )}
        </div>
      </section>

      <section
        aria-label="Appointment Overview"
        className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
      >
        <div className="p-gutter-lg grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-gutter-md border-b border-outline bg-surface-subtle">
          <OverviewCell label="Appointment ID" value={appointment.id} primary />
          <OverviewCell label="Appointment Date" value={appointment.appointmentDate} title />
          <OverviewCell label="Appointment Time" value={appointment.appointmentTime} title />
          <div className="flex flex-col gap-0.5">
            <span className="font-label text-label-sm text-text-muted">
              Consultation Type
            </span>
            <span className="inline-flex items-center gap-1 font-title text-title-md text-on-surface">
              <Video className="w-4 h-4 text-primary" aria-hidden />
              {appointment.consultType}
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-label text-label-sm text-text-muted">Status</span>
            <span
              className={`inline-flex items-center w-fit px-2 py-0.5 rounded-full font-label text-label-sm ${appointment.statusClass}`}
            >
              {appointment.statusLabel}
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-label text-label-sm text-text-muted">
              Payment Status
            </span>
            <span
              className={`inline-flex items-center w-fit px-2 py-0.5 rounded-full font-label text-label-sm ${appointment.paymentClass}`}
            >
              {appointment.paymentLabel}
            </span>
          </div>
          <OverviewCell label="Consultation Fee" value={appointment.fee} primary />
        </div>

        <div className="p-gutter-lg flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-label text-label-md text-on-surface">
              Appointment Progress
            </span>
            <span className="font-label text-label-sm text-text-muted">
              Alternative terminal states: Cancelled · No Show
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 items-center">
            {appointmentProgressStages.map((stage, i) => (
              <ProgressStage
                key={stage.label}
                stage={stage}
                index={i}
                isLast={i === appointmentProgressStages.length - 1}
              />
            ))}
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            <section
              aria-label="Patient Information"
              className="bg-surface rounded-md border border-outline card-shadow flex flex-col justify-between h-full overflow-hidden"
            >
              <div>
                <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between gap-2">
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    Patient Information
                  </h3>
                  <span className="px-2 py-0.5 rounded-full bg-primary-tint text-primary font-label text-label-sm">
                    Self
                  </span>
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-md">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary-tint text-primary font-headline text-headline-sm flex items-center justify-center shrink-0 border border-outline">
                      RM
                    </div>
                    <div className="flex flex-col">
                      <span className="font-title text-title-md text-on-surface">
                        Rahul Menon
                      </span>
                      <span className="font-label text-label-sm text-primary tabular-nums">
                        #CUS-8042
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-body-sm">
                    <FieldSm label="Phone" value="+91 98470 55120" />
                    <FieldSm label="DOB / Gender" value="18 Aug 1991 · Male" />
                    <DetailCol span2 label="Email" value="rahul.menon@gmail.com" />
                    <DetailCol
                      span2
                      borderTop
                      label="Patient Notes"
                      value="Mild fever and persistent dry cough since 3 days."
                    />
                  </div>
                </div>
              </div>
              <div className="px-gutter-lg py-3 border-t border-outline bg-surface-subtle flex items-center justify-between gap-2">
                <Link
                  href="/customers"
                  className="font-label text-label-md text-primary hover:underline"
                >
                  View Customer Profile
                </Link>
                <button
                  type="button"
                  className="px-2.5 py-1 rounded border border-outline bg-surface text-on-surface hover:bg-surface-muted font-label text-label-sm"
                >
                  Contact Patient
                </button>
              </div>
            </section>

            <section
              aria-label="Doctor Information"
              className="bg-surface rounded-md border border-outline card-shadow flex flex-col justify-between h-full overflow-hidden"
            >
              <div>
                <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between gap-2">
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    Doctor Information
                  </h3>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                    <BadgeCheck className="w-3 h-3" aria-hidden />
                    Verified
                  </span>
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-md">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-secondary text-on-secondary font-headline text-headline-sm flex items-center justify-center shrink-0">
                      AM
                    </div>
                    <div className="flex flex-col">
                      <span className="font-title text-title-md text-on-surface">
                        Dr. Anjali Menon
                      </span>
                      <span className="font-label text-label-sm text-text-muted">
                        General Physician · DOC-00142
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-body-sm">
                    <FieldSm label="Medical Reg. No." value="TCMC-48210" />
                    <div className="flex flex-col">
                      <span className="font-label text-label-sm text-text-muted">
                        Consultation Fee
                      </span>
                      <span className="font-title text-title-md text-primary tabular-nums">
                        ₹500
                      </span>
                    </div>
                    <DetailCol
                      span2
                      label="Clinic Name"
                      value="CarePlus Polyclinic, Kochi"
                    />
                    <DetailCol span2 label="Phone Number" value="+91 98471 20411" />
                  </div>
                </div>
              </div>
              <div className="px-gutter-lg py-3 border-t border-outline bg-surface-subtle flex items-center justify-between gap-2">
                <Link
                  href={`/doctors/${appointment.doctorSlug}`}
                  className="font-label text-label-md text-primary hover:underline"
                >
                  View Doctor Profile
                </Link>
                <button
                  type="button"
                  className="px-2.5 py-1 rounded border border-outline bg-surface text-on-surface hover:bg-surface-muted font-label text-label-sm"
                >
                  Contact Doctor
                </button>
              </div>
            </section>
          </div>

          <section
            aria-label="Appointment Information"
            className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
          >
            <div className="px-gutter-lg py-gutter-md border-b border-outline">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Appointment Information
              </h3>
              <p className="font-body text-body-sm text-text-muted mt-0.5">
                Schedule, consultation mode and confirmation metadata
              </p>
            </div>
            <div className="p-gutter-lg grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
              <FieldBlock label="Appointment Date" value="28 Dec 2026" title />
              <FieldBlock
                label="Scheduled Time"
                value="11:00 AM – 11:20 AM"
                title
              />
              <FieldBlock label="Consultation Duration" value="20 Minutes" />
              <FieldBlock label="Consultation Type" value="Video Consultation" />
              <div className="sm:col-span-2 flex flex-col gap-0.5">
                <span className="font-label text-label-sm text-text-muted">
                  Video Consultation Status
                </span>
                <span className="inline-flex items-center gap-1.5 font-body text-body-md text-secondary">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  Session Ready (Encrypted consultation room provisioned)
                </span>
              </div>
              <FieldBlock
                label="Booking Created Date"
                value="27 Dec 2026, 04:15 PM"
                small
              />
              <FieldBlock
                label="Confirmation Date"
                value="27 Dec 2026, 04:18 PM"
                small
              />
            </div>
          </section>

          <section
            aria-label="Patient Medical Documents"
            className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
          >
            <div className="px-gutter-lg py-gutter-md border-b border-outline">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Patient Medical Documents
              </h3>
              <p className="font-body text-body-sm text-text-muted mt-0.5">
                Supporting lab reports and prior prescriptions shared by the
                patient
              </p>
            </div>
            <div className="p-gutter-lg grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
              {patientMedicalDocs.map((doc) => (
                <article
                  key={doc.name}
                  className="rounded-md border border-outline bg-surface-subtle p-gutter-md flex flex-col justify-between gap-3"
                >
                  <div className="flex items-start gap-3">
                    <DocTypeIcon type={doc.icon} />
                    <div className="flex flex-col">
                      <span className="font-title text-title-md text-on-surface">
                        {doc.name}
                      </span>
                      <span className="font-label text-label-sm text-primary">
                        {doc.type}
                      </span>
                      <span className="font-label text-label-sm text-text-muted tabular-nums mt-0.5">
                        Uploaded {doc.uploaded}
                      </span>
                    </div>
                  </div>
                  <DocActions name={doc.name} />
                </article>
              ))}
            </div>
          </section>

          <section
            aria-label="Consultation Prescription"
            className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
          >
            <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between gap-2">
              <div>
                <h3 className="font-headline text-headline-sm text-on-surface">
                  Consultation Prescription
                </h3>
                <p className="font-body text-body-sm text-text-muted mt-0.5">
                  Digital prescription and doctor instructions
                </p>
              </div>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-muted text-text-muted font-label text-label-sm">
                Not Issued Yet
              </span>
            </div>
            <div className="p-gutter-xl flex flex-col items-center justify-center text-center gap-2.5">
              <div className="w-12 h-12 rounded-full bg-surface-muted text-text-muted flex items-center justify-center">
                <ClipboardList className="w-6 h-6" aria-hidden />
              </div>
              <p className="font-title text-title-md text-on-surface">
                No prescription has been issued yet
              </p>
              <p className="font-body text-body-sm text-text-muted max-w-md">
                Once Dr. Anjali Menon completes the consultation, the issued
                prescription, medicine list, and dosage instructions will appear
                here.
              </p>
            </div>
          </section>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-gutter-lg">
          <section
            aria-label="Payment Details"
            className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
          >
            <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between gap-2">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Payment Details
              </h3>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                Paid
              </span>
            </div>
            <div className="p-gutter-lg flex flex-col gap-2.5">
              <PayRow label="Consultation Fee" value="₹500" />
              <PayRow label="Discount" value="₹0" />
              <PayRow label="Platform Fee" value="₹0" />
              <PayTotalBlock />
              <PayMetaBlock />
            </div>
          </section>

          <section
            aria-label="Appointment Timeline"
            className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
          >
            <div className="px-gutter-lg py-gutter-md border-b border-outline">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Appointment Timeline
              </h3>
            </div>
            <div className="p-gutter-lg">
              <ol className="relative border-l border-outline ml-2.5 flex flex-col gap-5">
                {appointmentTimeline.map((ev) => (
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
                Valid actions for Confirmed status
              </p>
            </div>
            <AdminActionsPanel
              onCancel={() => setModalMode("cancel")}
              onNoShow={() => setModalMode("noshow")}
            />
          </section>

          <section
            aria-label="Internal Notes"
            className="bg-surface rounded-md border border-outline card-shadow overflow-hidden"
          >
            <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between gap-2">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Internal Notes
              </h3>
              <span className="px-2 py-0.5 rounded bg-surface-muted text-text-muted font-label text-label-sm">
                Admin Only
              </span>
            </div>
            <InternalNotesPanel
              notes={notes}
              noteDraft={noteDraft}
              onChangeDraft={setNoteDraft}
              onSave={saveNote}
            />
          </section>
        </div>
      </div>

      {modalMode && (
        <ActionModal
          mode={modalMode}
          appointmentId={appointment.id}
          onClose={() => setModalMode(null)}
        />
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

function OverviewCell({
  label,
  value,
  primary,
  title,
}: {
  label: string;
  value: string;
  primary?: boolean;
  title?: boolean;
}) {
  const valueClass = primary
    ? "font-title text-title-md text-primary tabular-nums"
    : title
      ? "font-title text-title-md text-on-surface tabular-nums"
      : "font-body text-body-md text-on-surface";
  return (
    <div className="flex flex-col gap-0.5">
      <span className="font-label text-label-sm text-text-muted">{label}</span>
      <span className={valueClass}>{value}</span>
    </div>
  );
}

function ProgressStage({
  stage,
  index,
  isLast,
}: {
  stage: (typeof appointmentProgressStages)[number];
  index: number;
  isLast: boolean;
}) {
  const done = stage.state === "done";
  const current = stage.state === "current";
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center gap-2">
        {done && (
          <div className="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
            <Check className="w-4 h-4" aria-hidden />
          </div>
        )}
        {current && (
          <div className="w-7 h-7 rounded-full bg-primary text-on-primary ring-4 ring-accent/30 flex items-center justify-center shrink-0">
            <CalendarCheck className="w-3.5 h-3.5 text-accent" aria-hidden />
          </div>
        )}
        {stage.state === "upcoming" && (
          <div className="w-7 h-7 rounded-full bg-surface-muted border border-outline text-text-muted flex items-center justify-center shrink-0 font-label text-label-sm">
            {index + 1}
          </div>
        )}
        {!isLast && (
          <div
            className={`h-1 flex-1 rounded-full ${done ? "bg-accent" : "bg-outline"}`}
          />
        )}
      </div>
      <span
        className={
          done || current
            ? "font-title text-title-md text-primary"
            : "font-label text-label-md text-text-muted"
        }
      >
        {stage.label}
      </span>
      <span
        className={`font-label text-label-sm tabular-nums ${
          current ? "text-secondary" : "text-text-muted"
        }`}
      >
        {stage.time}
      </span>
    </div>
  );
}

function FieldSm({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col">
      <span className="font-label text-label-sm text-text-muted">{label}</span>
      <span className="text-on-surface tabular-nums">{value}</span>
    </div>
  );
}

function DetailCol({
  label,
  value,
  span2,
  borderTop,
}: {
  label: string;
  value: string;
  span2?: boolean;
  borderTop?: boolean;
}) {
  return (
    <div
      className={`flex flex-col ${span2 ? "col-span-2" : ""} ${borderTop ? "pt-2 border-t border-outline" : ""}`}
    >
      <span className="font-label text-label-sm text-text-muted">{label}</span>
      <span className={`text-on-surface ${borderTop ? "mt-0.5" : ""}`}>
        {value}
      </span>
    </div>
  );
}

function FieldBlock({
  label,
  value,
  title,
  small,
}: {
  label: string;
  value: string;
  title?: boolean;
  small?: boolean;
}) {
  const cls = title
    ? "font-title text-title-md text-on-surface tabular-nums"
    : small
      ? "font-body text-body-sm text-on-surface tabular-nums"
      : "font-body text-body-md text-on-surface tabular-nums";
  return (
    <div className="flex flex-col gap-0.5">
      <span className="font-label text-label-sm text-text-muted">{label}</span>
      <span className={cls}>{value}</span>
    </div>
  );
}

function DocTypeIcon({ type }: { type: (typeof patientMedicalDocs)[number]["icon"] }) {
  const base =
    "w-10 h-10 rounded bg-primary-tint text-primary flex items-center justify-center shrink-0 border border-outline";
  if (type === "lab") {
    return (
      <div className={base}>
        <FlaskConical className="w-5 h-5" aria-hidden />
      </div>
    );
  }
  if (type === "image") {
    return (
      <div className={base}>
        <FileImage className="w-5 h-5" aria-hidden />
      </div>
    );
  }
  return (
    <div className={base}>
      <FileText className="w-5 h-5" aria-hidden />
    </div>
  );
}

function DocActions({ name }: { name: string }) {
  return (
    <div className="flex items-center justify-end gap-1.5 pt-2 border-t border-outline">
      <button
        type="button"
        className="px-2.5 py-1 rounded border border-outline bg-surface text-primary hover:bg-primary-tint font-label text-label-sm whitespace-nowrap"
      >
        View Document
      </button>
      <button
        type="button"
        aria-label={`Download ${name}`}
        className="w-8 h-8 rounded border border-outline bg-surface text-text-muted hover:text-primary inline-flex items-center justify-center"
      >
        <Download className="w-4 h-4" aria-hidden />
      </button>
    </div>
  );
}

function PayRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="font-body text-body-sm text-text-muted">{label}</span>
      <span className="font-body text-body-sm text-on-surface tabular-nums">
        {value}
      </span>
    </div>
  );
}

function PayTotalBlock() {
  return (
    <div className="flex items-center justify-between gap-2 pt-2 border-t border-outline">
      <span className="font-title text-title-md text-on-surface">Total Amount</span>
      <span className="font-headline text-headline-md text-primary tabular-nums">
        ₹500
      </span>
    </div>
  );
}

function PayMetaBlock() {
  return (
    <div className="mt-2 pt-3 border-t border-outline flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <span className="font-label text-label-sm text-text-muted">
          Payment Method
        </span>
        <span className="font-title text-title-md text-on-surface">UPI</span>
      </div>
      <div className="flex items-center justify-between gap-2">
        <span className="font-label text-label-sm text-text-muted">
          Transaction ID
        </span>
        <span className="font-body text-body-sm text-on-surface tabular-nums">
          TXN9824105512
        </span>
      </div>
      <div className="flex items-center justify-between gap-2">
        <span className="font-label text-label-sm text-text-muted">
          Payment Date
        </span>
        <span className="font-body text-body-sm text-on-surface tabular-nums">
          27 Dec 2026, 04:16 PM
        </span>
      </div>
    </div>
  );
}

function AdminActionsPanel({
  onCancel,
  onNoShow,
}: {
  onCancel: () => void;
  onNoShow: () => void;
}) {
  return (
    <div className="p-gutter-lg flex flex-col gap-2.5">
      <button
        type="button"
        className="w-full px-3.5 py-2 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md flex items-center justify-center gap-2 transition-colors duration-state-change"
      >
        <CheckCircle2 className="w-4 h-4" aria-hidden />
        Update Status: Mark Checked In
      </button>
      <button
        type="button"
        className="w-full px-3.5 py-2 rounded border border-outline bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-md flex items-center gap-2 transition-colors duration-state-change"
      >
        <CalendarClock className="w-4 h-4 text-primary" aria-hidden />
        Reschedule Appointment
      </button>
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          className="px-3 py-2 rounded border border-outline bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-sm flex items-center justify-center gap-1.5"
        >
          <Phone className="w-3.5 h-3.5 text-primary" aria-hidden />
          Contact Patient
        </button>
        <button
          type="button"
          className="px-3 py-2 rounded border border-outline bg-surface hover:bg-surface-subtle text-on-surface font-label text-label-sm flex items-center justify-center gap-1.5"
        >
          <PhoneCall className="w-3.5 h-3.5 text-primary" aria-hidden />
          Contact Doctor
        </button>
      </div>
      <button
        type="button"
        onClick={onNoShow}
        className="w-full px-3.5 py-2 rounded border border-outline bg-surface hover:bg-warning-container/40 text-on-surface font-label text-label-md flex items-center gap-2 transition-colors duration-state-change"
      >
        <UserX className="w-4 h-4 text-warning" aria-hidden />
        Mark No Show
      </button>
      <button
        type="button"
        onClick={onCancel}
        className="w-full px-3.5 py-2 rounded border border-danger/30 bg-danger-container/50 hover:bg-danger-container text-on-danger-container font-label text-label-md flex items-center gap-2 transition-colors duration-state-change"
      >
        <XCircle className="w-4 h-4" aria-hidden />
        Cancel Appointment
      </button>
    </div>
  );
}

function InternalNotesPanel({
  notes,
  noteDraft,
  onChangeDraft,
  onSave,
}: {
  notes: typeof internalNotesSeed;
  noteDraft: string;
  onChangeDraft: (v: string) => void;
  onSave: () => void;
}) {
  return (
    <div className="p-gutter-lg flex flex-col gap-gutter-md">
      <div className="flex flex-col gap-2.5">
        {notes.map((note) => (
          <div
            key={`${note.author}-${note.time}`}
            className="p-3 rounded bg-surface-subtle border border-outline flex flex-col gap-1"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-title text-title-md text-on-surface">
                {note.author}
              </span>
              <span className="font-label text-label-sm text-text-muted tabular-nums">
                {note.time}
              </span>
            </div>
            <p className="font-body text-body-sm text-text-muted">{note.body}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2 pt-2 border-t border-outline">
        <label
          htmlFor="internal-note-input"
          className="font-label text-label-md text-on-surface"
        >
          Add Note
        </label>
        <textarea
          id="internal-note-input"
          rows={3}
          value={noteDraft}
          onChange={(e) => onChangeDraft(e.target.value)}
          placeholder="Write an internal note (not visible to patients or doctors)..."
          className="w-full rounded border border-outline bg-surface-subtle p-2.5 text-body-sm text-on-surface placeholder:text-text-secondary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
        />
        <button
          type="button"
          onClick={onSave}
          className="self-end px-gutter-md py-1.5 rounded bg-secondary text-on-secondary hover:bg-primary font-label text-label-md transition-colors duration-state-change"
        >
          Save Note
        </button>
      </div>
    </div>
  );
}

function ActionModal({
  mode,
  appointmentId,
  onClose,
}: {
  mode: "cancel" | "noshow";
  appointmentId: string;
  onClose: () => void;
}) {
  const title = mode === "cancel" ? "Cancel Appointment" : "Mark No Show";
  return (
    <div
      role="dialog"
      aria-modal
      className="fixed inset-0 z-50 bg-on-background/40 flex items-center justify-center p-gutter-md"
      onClick={onClose}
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
              {title}
            </h3>
            <p className="font-body text-body-sm text-text-muted">
              Provide a reason for this administrative action on {appointmentId}.
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <label
            htmlFor="apt-action-reason"
            className="font-label text-label-md text-on-surface"
          >
            Reason <span className="text-danger">*</span>
          </label>
          <textarea
            id="apt-action-reason"
            rows={3}
            placeholder="Enter reason..."
            className="w-full rounded border border-outline bg-surface-subtle p-2.5 text-body-sm text-on-surface placeholder:text-text-secondary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>
        <div className="flex items-center justify-end gap-gutter-sm pt-2 border-t border-outline">
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-md py-1.5 rounded border border-outline bg-surface text-on-surface hover:bg-surface-subtle font-label text-label-md"
          >
            Close
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-md py-1.5 rounded bg-danger text-on-primary hover:opacity-90 font-label text-label-md"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}