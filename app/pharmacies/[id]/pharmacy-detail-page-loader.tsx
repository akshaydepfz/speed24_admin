import { PharmacyDetailView } from "@/components/pharmacies/pharmacy-detail-view";
import { fetchAdminPharmacy } from "@/lib/api/admin-pharmacies";
import { presentPharmacyDetail } from "@/lib/pharmacies/present-detail";
import Link from "next/link";
import { notFound } from "next/navigation";

type LoaderProps = { params: Promise<{ id: string }> };

export async function PharmacyDetailPageLoader({ params }: LoaderProps) {
  const { id } = await params;
  const result = await fetchAdminPharmacy(id);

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
          href="/pharmacies"
          className="font-label text-label-md text-primary hover:underline w-fit"
        >
          Back to pharmacies
        </Link>
      </div>
    );
  }

  const pharmacy = presentPharmacyDetail(
    result.data.pharmacy as unknown as Record<string, unknown>,
  );
  return <PharmacyDetailView pharmacy={pharmacy} />;
}