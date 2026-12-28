import type { AppointmentDetailView as AppointmentDetail } from "@/lib/appointments/present-detail";
import {
  ArrowLeft,
  Building2,
  CalendarClock,
  Check,
  FileText,
  MapPin,
  Stethoscope,
  User,
  Video,
} from "lucide-react";
import Link from "next/link";

export function AppointmentDetailView({
  appointment,
}: {
  appointment: AppointmentDetail;
}) {
  return (
    <div className="flex flex-col gap-gutter-lg">
      <section className="flex flex-wrap items-center justify-between gap-gutter-md">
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
              {appointment.displayId}
            </h2>
            <span className="font-body text-body-sm text-text-muted">
              {appointment.bookedOn}
            </span>
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-md ${appointment.statusClass}`}
            >
              {appointment.statusLabel}
            </span>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 font-title text-title-md text-on-surface">
          {appointment.consultType === "Video" ? (
            <Video className="w-4 h-4 text-primary" aria-hidden />
          ) : (
            <Building2 className="w-4 h-4 text-secondary" aria-hidden />
          )}
          {appointment.consultType}
        </span>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg">
        <article className="lg:col-span-2 bg-surface rounded-md border border-outline card-shadow p-gutter-lg flex flex-col gap-gutter-md">
          <h3 className="font-headline text-headline-sm text-on-surface flex items-center gap-2">
            <CalendarClock className="w-4 h-4 text-primary" aria-hidden />
            Schedule
          </h3>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <DetailRow label="Date" value={appointment.appointmentDate} />
            <DetailRow label="Time" value={appointment.appointmentTime} />
            <DetailRow label="Consultation fee" value={appointment.fee} />
            <DetailRow label="Clinic" value={appointment.clinicName} />
          </dl>
          {appointment.clinicAddress !== "—" ? (
            <p className="font-body text-body-sm text-text-muted flex items-start gap-2">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-text-muted" aria-hidden />
              {appointment.clinicAddress}
            </p>
          ) : null}
        </article>

        <article className="bg-surface rounded-md border border-outline card-shadow p-gutter-lg flex flex-col gap-gutter-md">
          <h3 className="font-headline text-headline-sm text-on-surface">
            Status timeline
          </h3>
          <ol className="flex flex-col gap-3">
            {appointment.timeline.length === 0 ? (
              <li className="font-body text-body-sm text-text-muted">
                No timeline events yet.
              </li>
            ) : (
              appointment.timeline.map((step) => (
                <li key={step.id} className="flex gap-3">
                  <span
                    className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                      step.complete
                        ? "bg-success text-on-primary"
                        : "bg-surface-muted text-text-muted"
                    }`}
                  >
                    {step.complete ? (
                      <Check className="w-3 h-3" aria-hidden />
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-outline-strong" />
                    )}
                  </span>
                  <div>
                    <p className="font-title text-title-md text-on-surface">
                      {step.title}
                    </p>
                    <p className="font-label text-label-sm text-text-muted">
                      {step.time}
                    </p>
                  </div>
                </li>
              ))
            )}
          </ol>
        </article>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
        <InfoCard
          title="Patient"
          icon={<User className="w-4 h-4 text-primary" />}
          action={
            appointment.customerUserId ? (
              <Link
                href={`/customers/${appointment.customerUserId}`}
                className="font-label text-label-md text-primary hover:underline"
              >
                View profile
              </Link>
            ) : null
          }
        >
          <InfoRow label="Name" value={appointment.patientName} />
          <InfoRow label="Phone" value={appointment.patientPhone} />
          <InfoRow label="Email" value={appointment.patientEmail} />
          <InfoRow label="Date of birth" value={appointment.patientDob} />
          <InfoRow label="Gender" value={appointment.patientGender} />
          <InfoRow label="Notes" value={appointment.patientNotes} />
        </InfoCard>

        <InfoCard
          title="Doctor"
          icon={<Stethoscope className="w-4 h-4 text-primary" />}
          action={
            appointment.doctorId ? (
              <Link
                href={`/doctors/${appointment.doctorId}`}
                className="font-label text-label-md text-primary hover:underline"
              >
                View profile
              </Link>
            ) : null
          }
        >
          <InfoRow label="Name" value={appointment.doctorName} />
          <InfoRow label="Specialty" value={appointment.specialty} />
        </InfoCard>
      </section>

      {(appointment.cancellationReason !== "—" ||
        appointment.doctorNotes !== "—") && (
        <section className="bg-surface rounded-md border border-outline card-shadow p-gutter-lg flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-headline-sm text-on-surface">
            Notes
          </h3>
          {appointment.cancellationReason !== "—" ? (
            <p className="font-body text-body-sm text-on-surface">
              <span className="text-text-muted">Cancellation: </span>
              {appointment.cancellationReason}
            </p>
          ) : null}
          {appointment.doctorNotes !== "—" ? (
            <p className="font-body text-body-sm text-on-surface">
              <span className="text-text-muted">Doctor completion: </span>
              {appointment.doctorNotes}
            </p>
          ) : null}
        </section>
      )}

      {(appointment.medicalDocuments.length > 0 ||
        appointment.prescriptions.length > 0) && (
        <section className="bg-surface rounded-md border border-outline card-shadow p-gutter-lg flex flex-col gap-gutter-md">
          <h3 className="font-headline text-headline-sm text-on-surface flex items-center gap-2">
            <FileText className="w-4 h-4 text-primary" aria-hidden />
            Documents
          </h3>
          <ul className="flex flex-col gap-2">
            {[...appointment.medicalDocuments, ...appointment.prescriptions].map(
              (doc) => (
                <li key={doc.url}>
                  <a
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-label text-label-md text-primary hover:underline"
                  >
                    {doc.label}
                  </a>
                </li>
              ),
            )}
          </ul>
        </section>
      )}
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-label text-label-sm text-text-muted">{label}</dt>
      <dd className="font-body text-body-md text-on-surface mt-0.5">{value}</dd>
    </div>
  );
}

function InfoCard({
  title,
  icon,
  action,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <article className="bg-surface rounded-md border border-outline card-shadow overflow-hidden">
      <div className="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {icon}
          <h3 className="font-headline text-headline-sm text-on-surface">
            {title}
          </h3>
        </div>
        {action}
      </div>
      <div className="px-gutter-lg py-gutter-md flex flex-col gap-2">{children}</div>
    </article>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-wrap justify-between gap-x-4 gap-y-0.5 py-1 border-b border-outline/60 last:border-0">
      <span className="font-label text-label-md text-text-muted">{label}</span>
      <span className="font-body text-body-sm text-on-surface text-right max-w-[65%]">
        {value}
      </span>
    </div>
  );
}