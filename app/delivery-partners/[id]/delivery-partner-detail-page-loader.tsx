import { DeliveryPartnerDetailView } from "@/components/delivery-partners/delivery-partner-detail-view";
import { fetchAdminDeliveryPartner } from "@/lib/api/admin-delivery-partners";
import { presentDeliveryPartnerDetail } from "@/lib/delivery-partners/present-detail";
import Link from "next/link";
import { notFound } from "next/navigation";

type LoaderProps = { params: Promise<{ id: string }> };

export async function DeliveryPartnerDetailPageLoader({
  params,
}: LoaderProps) {
  const { id } = await params;
  const result = await fetchAdminDeliveryPartner(id);

  if (!result.ok) {
    if (result.status === 404) notFound();
    return (
      <div className="flex flex-col gap-gutter-md">
        <p
          role="alert"
          className="rounded border border-danger/30 bg-danger-container px-gutter-md py-3 font-body text-body-sm text-on-danger-container"
        >
          {result.message}
        </p>
        <Link
          href="/delivery-partners"
          className="font-label text-label-md text-primary hover:underline w-fit"
        >
          Back to delivery partners
        </Link>
      </div>
    );
  }

  const partner = presentDeliveryPartnerDetail(result.data.partner);
  return <DeliveryPartnerDetailView partner={partner} />;
}