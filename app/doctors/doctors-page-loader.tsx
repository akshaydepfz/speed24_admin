import { DoctorsContent } from "@/components/doctors/doctors-content";
import { fetchAdminDoctors } from "@/lib/api/admin-doctors";
import {
  doctorStatusTabsFromCounts,
  presentDoctorRow,
} from "@/lib/doctors/present";

type LoaderProps = {
  searchParams: Promise<{
    page?: string;
    limit?: string;
    search?: string;
    status?: string;
  }>;
};

export async function DoctorsPageLoader({ searchParams }: LoaderProps) {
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
    activeConsulting: 0,
  };

  const emptyCounts = {
    all: 0,
    approved: 0,
    pendingVerification: 0,
    submitted: 0,
    rejected: 0,
    draft: 0,
    disabled: 0,
    activeConsulting: 0,
  };

  const result = await fetchAdminDoctors({
    page,
    limit,
    search,
    status,
  });

  if (!result.ok) {
    return (
      <DoctorsContent
        doctors={[]}
        statusTabs={doctorStatusTabsFromCounts(emptyCounts)}
        activeStatus={status}
        pagination={{ page: 1, limit, total: 0 }}
        search={search}
        error={result.message}
        stats={emptyStats}
      />
    );
  }

  const { doctors, counts, pagination } = result.data;
  const pending = counts.pendingVerification + counts.submitted;

  return (
    <DoctorsContent
      doctors={doctors.map(presentDoctorRow)}
      statusTabs={doctorStatusTabsFromCounts(counts)}
      activeStatus={status}
      pagination={pagination}
      search={search}
      stats={{
        total: counts.all,
        approved: counts.approved,
        pending,
        rejected: counts.rejected,
        activeConsulting: counts.activeConsulting,
      }}
    />
  );
}