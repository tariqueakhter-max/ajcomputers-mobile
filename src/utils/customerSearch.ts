export const MIN_SEARCH_LENGTH = 2;

export function matchesCustomerQuery(
  customer: any,
  query: string
) {
  const q = query.trim().toLowerCase();

  if (!q) return false;

  const name = String(customer?.customer_name ?? "").toLowerCase();
  const id = String(customer?.customer_id ?? "").toLowerCase();
  const mobile = String(customer?.mobile_number ?? "");

  return (
    name.includes(q) ||
    id.includes(q) ||
    mobile.includes(q)
  );
}

export function filterCustomers(
  customers: any[],
  query: string
) {
  return customers.filter((c) =>
    matchesCustomerQuery(c, query)
  );
}
