import { MedicineOrderDetailView } from "@/components/medicine-orders/medicine-order-detail-view";
import { fetchAdminMedicineOrder } from "@/lib/api/admin-medicine-orders";
import { presentMedicineOrderDetail } from "@/lib/medicine-orders/present-detail";
import Link from "next/link";
import { notFound } from "next/navigation";

type LoaderProps = { params: Promise<{ id: string }> };

export async function MedicineOrderDetailPageLoader({ params }: LoaderProps) {
  const { id } = await params;
  const result = await fetchAdminMedicineOrder(id);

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
          href="/medicine-orders"
          className="font-label text-label-md text-primary hover:underline w-fit"
        >
          Back to orders
        </Link>
      </div>
    );
  }

  const order = presentMedicineOrderDetail(result.data.order);
  return <MedicineOrderDetailView order={order} />;
}