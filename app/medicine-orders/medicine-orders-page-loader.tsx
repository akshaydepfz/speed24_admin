import { MedicineOrdersContent } from "@/components/medicine-orders/medicine-orders-content";
import { fetchAdminMedicineOrders } from "@/lib/api/admin-medicine-orders";
import {
  presentMedicineOrderRow,
  statusTabsFromCounts,
} from "@/lib/medicine-orders/present";

type LoaderProps = {
  searchParams: Promise<{
    page?: string;
    limit?: string;
    search?: string;
    status?: string;
  }>;
};

export async function MedicineOrdersPageLoader({ searchParams }: LoaderProps) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(params.limit) || 20));
  const search = typeof params.search === "string" ? params.search.trim() : "";
  const status =
    typeof params.status === "string" && params.status.trim()
      ? params.status.trim()
      : "all";

  const result = await fetchAdminMedicineOrders({
    page,
    limit,
    search,
    status,
  });

  const emptyStats = {
    total: 0,
    placed: 0,
    processing: 0,
    outForDelivery: 0,
    delivered: 0,
  };

  if (!result.ok) {
    return (
      <MedicineOrdersContent
        orders={[]}
        statusTabs={statusTabsFromCounts({
          all: 0,
          placed: 0,
          confirmed: 0,
          preparing: 0,
          ready: 0,
          outForDelivery: 0,
          delivered: 0,
          cancelled: 0,
          rejected: 0,
        })}
        activeStatus={status}
        pagination={{ page: 1, limit, total: 0 }}
        search={search}
        error={result.message}
        stats={emptyStats}
      />
    );
  }

  const { orders, counts, pagination } = result.data;

  return (
    <MedicineOrdersContent
      orders={orders.map(presentMedicineOrderRow)}
      statusTabs={statusTabsFromCounts(counts)}
      activeStatus={status}
      pagination={pagination}
      search={search}
      stats={{
        total: counts.all,
        placed: counts.placed,
        processing: counts.confirmed + counts.preparing + counts.ready,
        outForDelivery: counts.outForDelivery,
        delivered: counts.delivered,
      }}
    />
  );
}