import type { PharmacyDetailView } from "@/lib/pharmacies/present-detail";
import {
  ArrowLeft,
  BadgeCheck,
  FileText,
  MapPin,
  Phone,
  Store,
  User,
} from "lucide-react";
import Link from "next/link";

export function PharmacyDetailView({
  pharmacy,
}: {
  pharmacy: PharmacyDetailView;
}) {
  return (
    <div className="flex flex-col gap-gutter-lg">
      <section className="flex flex-wrap items-center justify-between gap-gutter-md">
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
              {pharmacy.displayId}
            </span>
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-md ${pharmacy.verificationClass}`}
            >
              {pharmacy.verificationLabel}
            </span>
          </div>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 font-label text-label-md ${pharmacy.storeClass}`}
        >
          <span className={`w-2 h-2 rounded-full ${pharmacy.storeDotClass}`} />
          {pharmacy.storeLabel}
        </span>
      </section>

      <section className="bg-surface rounded-md border border-outline card-shadow overflow-hidden">
        <div className="bg-primary-tint px-gutter-lg py-gutter-lg flex flex-wrap items-center gap-gutter-lg">
          <div className="w-20 h-20 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline text-headline-lg shrink-0 border-2 border-surface">
            {pharmacy.initials}
          </div>
          <div>
            <p className="font-body text-body-sm text-text-muted">
              Partner registered {pharmacy.registered}
            </p>
            <p className="font-display text-display-sm text-on-surface tabular-nums mt-1">
              {pharmacy.totalOrders} orders fulfilled
            </p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
        <InfoCard title="Owner" icon={<User className="w-4 h-4 text-primary" />}>
          <InfoRow label="Name" value={pharmacy.owner} />
          <InfoRow label="Email" value={pharmacy.ownerEmail} />
          <InfoRow label="Phone" value={pharmacy.phone} />
          <InfoRow label="Role" value={pharmacy.ownerRole} />
        </InfoCard>
        <InfoCard title="Store contact" icon={<Phone className="w-4 h-4 text-primary" />}>
          <InfoRow label="Business email" value={pharmacy.businessEmail} />
          <InfoRow label="Pharmacy phone" value={pharmacy.pharmacyPhone} />
          <InfoRow label="Business type" value={pharmacy.businessType} />
          <InfoRow label="Delivery" value={pharmacy.deliveryAvailability} />
        </InfoCard>
        <InfoCard title="Location" icon={<MapPin className="w-4 h-4 text-primary" />}>
          <InfoRow label="Address" value={pharmacy.addressLine} />
          <InfoRow label="City / State" value={`${pharmacy.city}, ${pharmacy.state}`} />
          <InfoRow label="Pincode" value={pharmacy.pincode} />
          <InfoRow label="Landmark" value={pharmacy.landmark} />
        </InfoCard>
        <InfoCard title="License & pharmacist" icon={<BadgeCheck className="w-4 h-4 text-primary" />}>
          <InfoRow label="Drug license" value={pharmacy.license} />
          <InfoRow label="License type" value={pharmacy.licenseType} />
          <InfoRow label="Valid until" value={pharmacy.licenseValidUntil} />
          <InfoRow label="Pharmacist" value={pharmacy.pharmacistName} />
          <InfoRow label="Registration #" value={pharmacy.pharmacistReg} />
        </InfoCard>
      </section>

      <section className="bg-surface rounded-md border border-outline card-shadow p-gutter-lg">
        <h3 className="font-headline text-headline-sm text-on-surface flex items-center gap-2">
          <Store className="w-4 h-4 text-primary" />
          Registration progress
        </h3>
        <ul className="mt-gutter-md grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-sm">
          {pharmacy.registrationSteps.map((step) => (
            <li
              key={step.label}
              className={`rounded-md border px-3 py-2 font-label text-label-md ${
                step.done
                  ? "border-success/30 bg-success-container text-on-success-container"
                  : "border-outline bg-surface-subtle text-text-muted"
              }`}
            >
              {step.label}
            </li>
          ))}
        </ul>
      </section>

      {pharmacy.documentUrls.length > 0 ? (
        <section className="bg-surface rounded-md border border-outline card-shadow p-gutter-lg">
          <h3 className="font-headline text-headline-sm text-on-surface flex items-center gap-2">
            <FileText className="w-4 h-4 text-primary" />
            Uploaded documents
          </h3>
          <ul className="mt-gutter-md flex flex-col gap-2">
            {pharmacy.documentUrls.map((doc) => (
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