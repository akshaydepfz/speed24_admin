import type { DeliveryPartnerDetailView } from "@/lib/delivery-partners/present-detail";
import {
  ArrowLeft,
  BadgeCheck,
  Bike,
  CreditCard,
  FileText,
  MapPin,
  Phone,
  ShoppingBag,
  User,
} from "lucide-react";
import Link from "next/link";

export function DeliveryPartnerDetailView({
  partner,
}: {
  partner: DeliveryPartnerDetailView;
}) {
  return (
    <div className="flex flex-col gap-gutter-lg">
      <section className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex flex-wrap items-center gap-gutter-md">
          <Link
            href="/delivery-partners"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-surface border border-outline text-on-surface hover:bg-surface-subtle font-label text-label-md transition-colors duration-state-change card-shadow"
          >
            <ArrowLeft className="w-4 h-4 text-text-muted" aria-hidden />
            Back to Partners
          </Link>
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="font-headline text-headline-md text-on-surface">
              {partner.name}
            </h2>
            <span className="px-2 py-0.5 rounded bg-surface border border-outline font-label text-label-md text-primary tabular-nums">
              {partner.displayId}
            </span>
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-md ${partner.verificationClass}`}
            >
              {partner.verificationLabel}
            </span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-md">
          <span
            className={`inline-flex items-center gap-1.5 font-label text-label-md px-2.5 py-1 rounded-full ${partner.accountClass}`}
          >
            {partner.accountLabel}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 font-label text-label-md ${partner.onlineClass}`}
          >
            <span className={`w-2 h-2 rounded-full ${partner.onlineDotClass}`} />
            {partner.onlineLabel}
          </span>
        </div>
      </section>

      <section className="bg-surface rounded-md border border-outline card-shadow overflow-hidden">
        <div className="bg-primary-tint px-gutter-lg py-gutter-lg flex flex-wrap items-center gap-gutter-lg">
          <div className="w-20 h-20 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline text-headline-lg shrink-0 border-2 border-surface overflow-hidden">
            {partner.avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={partner.avatarUrl}
                alt=""
                className="w-full h-full object-cover"
              />
            ) : (
              partner.initials
            )}
          </div>
          <div>
            <p className="font-body text-body-sm text-text-muted">
              {partner.vehicleType} · {partner.vehiclePlate}
            </p>
            <p className="font-display text-display-sm text-on-surface tabular-nums mt-1">
              {partner.completedDeliveries.toLocaleString("en-IN")} completed
              deliveries
            </p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
        <InfoCard title="Contact" icon={<Phone className="w-4 h-4 text-primary" />}>
          <InfoRow label="Phone" value={partner.phone} />
          <InfoRow label="Email" value={partner.email} />
          <InfoRow label="Emergency" value={partner.emergencyContact} />
        </InfoCard>
        <InfoCard title="Personal" icon={<User className="w-4 h-4 text-primary" />}>
          <InfoRow label="Date of birth" value={partner.dateOfBirth} />
          <InfoRow label="Gender" value={partner.gender} />
          <InfoRow label="Registered" value={partner.registrationDate} />
        </InfoCard>
        <InfoCard title="Address" icon={<MapPin className="w-4 h-4 text-primary" />}>
          <InfoRow label="Address" value={partner.addressLine} />
          <InfoRow label="City / state" value={`${partner.city}, ${partner.state}`} />
          <InfoRow label="PIN" value={partner.pinCode} />
        </InfoCard>
        <InfoCard title="Vehicle" icon={<Bike className="w-4 h-4 text-primary" />}>
          <InfoRow
            label="Vehicle"
            value={`${partner.vehicleBrand} ${partner.vehicleModel}`.trim() || "—"}
          />
          <InfoRow label="Colour" value={partner.vehicleColour} />
          <InfoRow label="Licence" value={partner.drivingLicence} />
          <InfoRow label="Licence expiry" value={partner.licenceExpiry} />
        </InfoCard>
        <InfoCard title="Payout" icon={<CreditCard className="w-4 h-4 text-primary" />}>
          <InfoRow label="Account holder" value={partner.bankHolder} />
          <InfoRow label="Account" value={partner.bankMasked} />
          <InfoRow label="IFSC" value={partner.ifsc} />
          <InfoRow label="Bank" value={partner.bankName} />
          <InfoRow label="UPI" value={partner.upiId} />
        </InfoCard>
        <InfoCard
          title="Verification"
          icon={<BadgeCheck className="w-4 h-4 text-primary" />}
        >
          <InfoRow label="KYC status" value={partner.verificationLabel} />
          <InfoRow label="Account" value={partner.accountLabel} />
          <InfoRow label="Live status" value={partner.onlineLabel} />
        </InfoCard>
      </section>

      <section className="bg-surface rounded-md border border-outline card-shadow overflow-hidden">
        <div className="px-gutter-lg py-gutter-md border-b border-outline">
          <h3 className="font-headline text-headline-sm text-on-surface flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-primary" />
            Recent deliveries
          </h3>
        </div>
        {partner.recentDeliveries.length === 0 ? (
          <p className="px-gutter-lg py-gutter-lg font-body text-body-md text-text-muted">
            No deliveries assigned yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-subtle border-b border-outline">
                  {["Order", "Customer", "Pharmacy", "Placed", "Amount", "Status", ""].map(
                    (col) => (
                      <th
                        key={col || "action"}
                        className="px-gutter-md py-3 font-label text-label-md text-text-muted whitespace-nowrap first:pl-gutter-lg last:pr-gutter-lg"
                      >
                        {col}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-outline">
                {partner.recentDeliveries.map((order) => (
                  <tr
                    key={order.rowKey}
                    className="hover:bg-surface-subtle transition-colors duration-state-change"
                  >
                    <td className="pl-gutter-lg pr-gutter-md py-3 font-title text-title-md text-primary tabular-nums whitespace-nowrap">
                      {order.orderNumber}
                    </td>
                    <td className="px-gutter-md py-3 font-body text-body-sm text-on-surface whitespace-nowrap">
                      {order.customerName}
                    </td>
                    <td className="px-gutter-md py-3 font-body text-body-sm text-on-surface whitespace-nowrap">
                      {order.pharmacyName}
                    </td>
                    <td className="px-gutter-md py-3 font-label text-label-md text-text-muted whitespace-nowrap">
                      {order.placedAt}
                    </td>
                    <td className="px-gutter-md py-3 font-title text-title-md text-on-surface tabular-nums">
                      {order.amount}
                    </td>
                    <td className="px-gutter-md py-3 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2.5 py-1 rounded-full font-label text-label-md ${order.statusClass}`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="pl-gutter-md pr-gutter-lg py-3 text-right whitespace-nowrap">
                      <Link
                        href={`/medicine-orders/${order.rowKey}`}
                        className="font-label text-label-md text-primary hover:underline"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {partner.documentUrls.length > 0 ? (
        <section className="bg-surface rounded-md border border-outline card-shadow p-gutter-lg">
          <h3 className="font-headline text-headline-sm text-on-surface flex items-center gap-2">
            <FileText className="w-4 h-4 text-primary" />
            Uploaded documents
          </h3>
          <ul className="mt-gutter-md flex flex-col gap-2">
            {partner.documentUrls.map((doc) => (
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