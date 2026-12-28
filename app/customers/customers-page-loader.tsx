import { CustomersContent } from "@/components/customers/customers-content";
import { fetchAdminCustomers } from "@/lib/api/admin-customers";
import { presentAdminCustomer } from "@/lib/customers/present";

type LoaderProps = {
  searchParams: Promise<{
    page?: string;
    limit?: string;
    search?: string;
  }>;
};

export async function CustomersPageLoader({ searchParams }: LoaderProps) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(params.limit) || 10));
  const search = typeof params.search === "string" ? params.search.trim() : "";

  const result = await fetchAdminCustomers({ page, limit, search });

  if (!result.ok) {
    return (
      <CustomersContent
        customers={[]}
        stats={{ totalRegistered: 0, newThisMonth: 0, active: 0 }}
        pagination={{ page: 1, limit, total: 0 }}
        search={search}
        error={result.message}
      />
    );
  }

  const { customers, stats, pagination } = result.data;

  return (
    <CustomersContent
      customers={customers.map(presentAdminCustomer)}
      stats={{
        totalRegistered: stats.totalRegistered,
        newThisMonth: stats.newThisMonth,
        active: stats.totalRegistered,
      }}
      pagination={pagination}
      search={search}
    />
  );
}