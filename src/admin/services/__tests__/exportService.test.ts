import { supabase } from "../../../lib/supabase";
import { createSupabaseMock } from "../../../test-utils/supabaseMock";
import {
  getCollectionSummary,
  getCustomerReport,
  getDueReport,
  getPaymentReport,
  getRenewalReport,
} from "../exportService";

jest.mock("../../../lib/supabase", () => ({
  supabase: { from: jest.fn() },
}));

function useSupabase(results: Parameters<typeof createSupabaseMock>[0]) {
  const mock = createSupabaseMock(results);

  (supabase.from as jest.Mock).mockImplementation(mock.from);

  return mock;
}

beforeEach(() => {
  jest.clearAllMocks();
});

describe("getPaymentReport", () => {
  it("bounds the query to the requested date range", async () => {
    const mock = useSupabase({
      billing_payments: { data: [{ id: "p1" }], error: null },
    });

    await expect(
      getPaymentReport("2026-05-01", "2026-05-31")
    ).resolves.toEqual([{ id: "p1" }]);

    const builder = mock.lastBuilderFor("billing_payments");

    expect(builder.gte).toHaveBeenCalledWith("payment_date", "2026-05-01");
    expect(builder.lte).toHaveBeenCalledWith("payment_date", "2026-05-31");
  });

  it("throws on query errors", async () => {
    useSupabase({
      billing_payments: { data: null, error: { message: "boom" } },
    });

    await expect(getPaymentReport("a", "b")).rejects.toEqual({
      message: "boom",
    });
  });
});

describe("getCustomerReport", () => {
  it("orders customers by name and defaults to an empty list", async () => {
    const mock = useSupabase({
      billing_customers: { data: null, error: null },
    });

    await expect(getCustomerReport()).resolves.toEqual([]);
    expect(mock.lastBuilderFor("billing_customers").order).toHaveBeenCalledWith(
      "customer_name"
    );
  });

  it("throws on query errors", async () => {
    useSupabase({
      billing_customers: { data: null, error: { message: "boom" } },
    });

    await expect(getCustomerReport()).rejects.toEqual({ message: "boom" });
  });
});

describe("getDueReport", () => {
  it("only returns customers with an outstanding due, highest first", async () => {
    const mock = useSupabase({
      billing_customers: { data: [{ id: "uuid-1" }], error: null },
    });

    await expect(getDueReport()).resolves.toEqual([{ id: "uuid-1" }]);

    const builder = mock.lastBuilderFor("billing_customers");

    expect(builder.gt).toHaveBeenCalledWith("total_due_amount", 0);
    expect(builder.order).toHaveBeenCalledWith("total_due_amount", {
      ascending: false,
    });
  });

  it("throws on query errors", async () => {
    useSupabase({
      billing_customers: { data: null, error: { message: "boom" } },
    });

    await expect(getDueReport()).rejects.toEqual({ message: "boom" });
  });
});

describe("getRenewalReport", () => {
  it("bounds the query by expiry date", async () => {
    const mock = useSupabase({
      billing_customers: { data: [], error: null },
    });

    await expect(
      getRenewalReport("2026-05-01", "2026-05-31")
    ).resolves.toEqual([]);

    const builder = mock.lastBuilderFor("billing_customers");

    expect(builder.gte).toHaveBeenCalledWith("expiry_date", "2026-05-01");
    expect(builder.lte).toHaveBeenCalledWith("expiry_date", "2026-05-31");
  });

  it("throws on query errors", async () => {
    useSupabase({
      billing_customers: { data: null, error: { message: "boom" } },
    });

    await expect(getRenewalReport("a", "b")).rejects.toEqual({
      message: "boom",
    });
  });
});

describe("getCollectionSummary", () => {
  it("sums amounts and counts transactions", async () => {
    useSupabase({
      billing_payments: {
        data: [{ amount: "700" }, { amount: 300 }, { amount: null }],
        error: null,
      },
    });

    await expect(getCollectionSummary()).resolves.toEqual({
      totalCollection: 1000,
      totalTransactions: 3,
    });
  });

  it("reports zeroes when there are no payments", async () => {
    useSupabase({ billing_payments: { data: null, error: null } });

    await expect(getCollectionSummary()).resolves.toEqual({
      totalCollection: 0,
      totalTransactions: 0,
    });
  });

  it("throws on query errors", async () => {
    useSupabase({
      billing_payments: { data: null, error: { message: "boom" } },
    });

    await expect(getCollectionSummary()).rejects.toEqual({ message: "boom" });
  });
});
