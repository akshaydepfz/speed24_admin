import { VerificationCenterContent } from "@/components/verification-center/verification-center-content";
import { fetchAdminVerificationQueue } from "@/lib/api/admin-verification";
import {
  presentVerificationListItem,
  verificationCategoryTabsFromCounts,
  verificationStatsFromCounts,
} from "@/lib/verification/present";
import type { CategoryTabId } from "@/lib/verification-center-data";

type LoaderProps = {
  searchParams: Promise<{
    page?: string;
    limit?: string;
    search?: string;
    category?: string;
  }>;
};

const emptyCounts = {
  all: 0,
  pharmacy: 0,
  doctor: 0,
  deliveryPartner: 0,
};

function parseCategory(raw: string | undefined): CategoryTabId {
  const v = raw?.trim();
  if (v === "Pharmacy" || v === "Doctor" || v === "Delivery Partner") {
    return v;
  }
  return "All";
}

export async function VerificationCenterPageLoader({
  searchParams,
}: LoaderProps) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(params.limit) || 50));
  const search = typeof params.search === "string" ? params.search.trim() : "";
  const activeCategory = parseCategory(params.category);

  const result = await fetchAdminVerificationQueue({
    page,
    limit,
    search,
    category: activeCategory,
  });

  if (!result.ok) {
    return (
      <VerificationCenterContent
        applications={[]}
        categoryTabs={verificationCategoryTabsFromCounts(emptyCounts)}
        activeCategory={activeCategory}
        stats={verificationStatsFromCounts(emptyCounts)}
        search={search}
        pagination={{ page: 1, limit, total: 0 }}
        error={result.message}
      />
    );
  }

  const { applications, counts, pagination } = result.data;

  return (
    <VerificationCenterContent
      applications={applications.map(presentVerificationListItem)}
      categoryTabs={verificationCategoryTabsFromCounts(counts)}
      activeCategory={activeCategory}
      stats={verificationStatsFromCounts(counts)}
      search={search}
      pagination={pagination}
    />
  );
}