import { DeliveryPartnersContent } from "@/components/delivery-partners/delivery-partners-content";
import { fetchAdminDeliveryPartners } from "@/lib/api/admin-delivery-partners";
import {
  partnerStatusTabsFromCounts,
  presentDeliveryPartnerRow,
} from "@/lib/delivery-partners/present";

type LoaderProps = {
  searchParams: Promise<{
    page?: string;
    limit?: string;
    search?: string;
    status?: string;
  }>;
};

export async function DeliveryPartnersPageLoader({
  searchParams,
}: LoaderProps) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(params.limit) || 20));
  const search = typeof params.search === "string" ? params.search.trim() : "";
  const status =
    typeof params.status === "string" && params.status.trim()
      ? params.status.trim()
      : "all";

  const emptyStats = {
    total: 0,
    approved: 0,
    pending: 0,
    online: 0,
    delivering: 0,
  };

  const emptyCounts = {
    all: 0,
    approved: 0,
    pendingReview: 0,
    rejected: 0,
    draft: 0,
    disabled: 0,
    online: 0,
    currentlyDelivering: 0,
  };

  const result = await fetchAdminDeliveryPartners({
    page,
    limit,
    search,
    status,
  });

  if (!result.ok) {
    return (
      <DeliveryPartnersContent
        partners={[]}
        statusTabs={partnerStatusTabsFromCounts(emptyCounts)}
        activeStatus={status}
        pagination={{ page: 1, limit, total: 0 }}
        search={search}
        error={result.message}
        stats={emptyStats}
      />
    );
  }

  const { partners, counts, pagination } = result.data;

  return (
    <DeliveryPartnersContent
      partners={partners.map(presentDeliveryPartnerRow)}
      statusTabs={partnerStatusTabsFromCounts(counts)}
      activeStatus={status}
      pagination={pagination}
      search={search}
      stats={{
        total: counts.all,
        approved: counts.approved,
        pending: counts.pendingReview,
        online: counts.online,
        delivering: counts.currentlyDelivering,
      }}
    />
  );
}