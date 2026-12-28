import { PharmaciesContent } from "@/components/pharmacies/pharmacies-content";
import { fetchAdminPharmacies } from "@/lib/api/admin-pharmacies";
import {
  pharmacyStatusTabsFromCounts,
  presentPharmacyRow,
} from "@/lib/pharmacies/present";

type LoaderProps = {
  searchParams: Promise<{
    page?: string;
    limit?: string;
    search?: string;
    status?: string;
  }>;
};

export async function PharmaciesPageLoader({ searchParams }: LoaderProps) {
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
    rejected: 0,
    draft: 0,
  };

  const emptyCounts = {
    all: 0,
    approved: 0,
    pendingVerification: 0,
    submitted: 0,
    rejected: 0,
    draft: 0,
  };

  const result = await fetchAdminPharmacies({
    page,
    limit,
    search,
    status,
  });

  if (!result.ok) {
    return (
      <PharmaciesContent
        pharmacies={[]}
        statusTabs={pharmacyStatusTabsFromCounts(emptyCounts)}
        activeStatus={status}
        pagination={{ page: 1, limit, total: 0 }}
        search={search}
        error={result.message}
        stats={emptyStats}
      />
    );
  }

  const { pharmacies, counts, pagination } = result.data;
  const pending = counts.pendingVerification + counts.submitted;

  return (
    <PharmaciesContent
      pharmacies={pharmacies.map(presentPharmacyRow)}
      statusTabs={pharmacyStatusTabsFromCounts(counts)}
      activeStatus={status}
      pagination={pagination}
      search={search}
      stats={{
        total: counts.all,
        approved: counts.approved,
        pending,
        rejected: counts.rejected,
        draft: counts.draft,
      }}
    />
  );
}