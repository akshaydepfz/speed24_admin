import type { DoctorDetailView } from "@/lib/doctors/present-detail";
import {
  ArrowLeft,
  BadgeCheck,
  Briefcase,
  FileText,
  GraduationCap,
  MapPin,
  Phone,
  Stethoscope,
  User,
} from "lucide-react";
import Link from "next/link";

export function DoctorDetailView({
  doctor,
}: {
  doctor: DoctorDetailView;
}) {
  return (
    <div className="flex flex-col gap-gutter-lg">
      <section className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex flex-wrap items-center gap-gutter-md">
          <Link
            href="/doctors"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-surface border border-outline text-on-surface hover:bg-surface-subtle font-label text-label-md transition-colors duration-state-change card-shadow"
          >
            <ArrowLeft className="w-4 h-4 text-text-muted" aria-hidden />
            Back to Doctors
          </Link>
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="font-headline text-headline-md text-on-surface">
              {doctor.name}
            </h2>
            <span className="px-2 py-0.5 rounded bg-surface border border-outline font-label text-label-md text-primary tabular-nums">
              {doctor.displayId}
            </span>
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-md ${doctor.registrationClass}`}
            >
              {doctor.registrationLabel}
            </span>
          </div>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 font-label text-label-md ${doctor.accountClass}`}
        >
          <span className={`w-2 h-2 rounded-full ${doctor.accountDotClass}`} />
          {doctor.accountLabel}
        </span>
      </section>

      <section className="bg-surface rounded-md border border-outline card-shadow overflow-hidden">
        <div className="bg-primary-tint px-gutter-lg py-gutter-lg flex flex-wrap items-center gap-gutter-lg">
          <div className="w-20 h-20 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline text-headline-lg shrink-0 border-2 border-surface overflow-hidden">
            {doctor.profilePhotoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={doctor.profilePhotoUrl}
                alt=""
                className="w-full h-full object-cover"
              />
            ) : (
              doctor.initials
            )}
          </div>
          <div>
            <p className="font-body text-body-sm text-text-muted">
              {doctor.specialty}
            </p>
            <p className="font-display text-display-sm text-on-surface tabular-nums mt-1">
              {doctor.appointmentCount.toLocaleString("en-IN")} appointments
            </p>
            <p className="font-body text-body-sm text-text-muted mt-1">
              Consultation: {doctor.fee} · {doctor.consultType}
            </p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
        <InfoCard title="Contact" icon={<Phone className="w-4 h-4 text-primary" />}>
          <InfoRow label="Phone" value={doctor.phone} />
          <InfoRow label="Email" value={doctor.email} />
          <InfoRow label="Alternate contact" value={doctor.alternateContact} />
        </InfoCard>
        <InfoCard title="Personal" icon={<User className="w-4 h-4 text-primary" />}>
          <InfoRow label="Date of birth" value={doctor.dateOfBirth} />
          <InfoRow label="Gender" value={doctor.gender} />
          <InfoRow label="Languages" value={doctor.languages} />
        </InfoCard>
        <InfoCard
          title="Registration"
          icon={<BadgeCheck className="w-4 h-4 text-primary" />}
        >
          <InfoRow label="Registration #" value={doctor.regNumber} />
          <InfoRow label="Council" value={doctor.council} />
          <InfoRow label="Type / year" value={`${doctor.registrationType} · ${doctor.registrationYear}`} />
        </InfoCard>
        <InfoCard
          title="Medical"
          icon={<Stethoscope className="w-4 h-4 text-primary" />}
        >
          <InfoRow label="Experience" value={doctor.yearsOfExperience} />
          <InfoRow label="College" value={doctor.medicalCollege} />
          <InfoRow label="Qualifications" value={doctor.qualifications} />
        </InfoCard>
        <InfoCard title="Practice" icon={<Briefcase className="w-4 h-4 text-primary" />}>
          <InfoRow label="Hospital / clinic" value={doctor.hospitalClinicName} />
          <InfoRow label="Designation" value={doctor.currentDesignation} />
          <InfoRow
            label="Clinic location"
            value={[doctor.practiceAddress, doctor.practiceCity, doctor.practiceState]
              .filter((v) => v && v !== "—")
              .join(", ") || "—"}
          />
        </InfoCard>
        <InfoCard title="Home address" icon={<MapPin className="w-4 h-4 text-primary" />}>
          <InfoRow label="Address" value={doctor.addressLine} />
          <InfoRow label="City / state" value={`${doctor.city}, ${doctor.state}`} />
          <InfoRow label="PIN" value={doctor.pinCode} />
        </InfoCard>
      </section>

      {doctor.professionalBio !== "—" ? (
        <section className="bg-surface rounded-md border border-outline card-shadow p-gutter-lg">
          <h3 className="font-headline text-headline-sm text-on-surface flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-primary" />
            Professional bio
          </h3>
          <p className="mt-gutter-md font-body text-body-md text-on-surface whitespace-pre-wrap">
            {doctor.professionalBio}
          </p>
        </section>
      ) : null}

      {doctor.documents.length > 0 ? (
        <section className="bg-surface rounded-md border border-outline card-shadow p-gutter-lg">
          <h3 className="font-headline text-headline-sm text-on-surface flex items-center gap-2">
            <FileText className="w-4 h-4 text-primary" />
            Uploaded documents
          </h3>
          <ul className="mt-gutter-md flex flex-col gap-2">
            {doctor.documents.map((doc) => (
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
            ))}
          </ul>
        </section>
      ) : null}
    </div>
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
    <article className="bg-surface rounded-md border border-outline card-shadow p-gutter-lg h-full">
      <div className="flex items-center gap-2 border-b border-outline pb-gutter-sm mb-gutter-md">
        {icon}
        <h3 className="font-headline text-headline-sm text-on-surface">{title}</h3>
      </div>
      <dl className="flex flex-col gap-gutter-sm">{children}</dl>
    </article>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-label text-label-md text-text-muted">{label}</dt>
      <dd className="font-body text-body-md text-on-surface break-words">{value}</dd>
    </div>
  );
}