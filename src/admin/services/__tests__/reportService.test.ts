import { supabase } from "../../../lib/supabase";
import { createSupabaseMock } from "../../../test-utils/supabaseMock";
import {
  getDashboardReport,
  getExpiredCustomers,
  getExpiringCustomers,
  getMonthlyCollection,
  getTodayCollection,
  getTopDueCustomers,
} from "../reportService";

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
  jest.useFakeTimers();
  jest.setSystemTime(new Date("2026-05-10T06:00:00.000Z"));
});

afterEach(() => {
  jest.useRealTimers();
});

describe("getTodayCollection", () => {
  it("filters payments to today", async () => {
    const mock = useSupabase({
      billing_payments: { data: [{ id: "p1" }], error: null },
    });

    await expect(getTodayCollection()).resolves.toEqual([{ id: "p1" }]);

    expect(mock.lastBuilderFor("billing_payments").eq).toHaveBeenCalledWith(
      "payment_date",
      "2026-05-10"
    );
  });

  it("throws on query errors", async () => {
    useSupabase({
      billing_payments: { data: null, error: { message: "boom" } },
    });

    await expect(getTodayCollection()).rejects.toEqual({ message: "boom" });
  });
});

describe("getMonthlyCollection", () => {
  it("starts from the first day of the current month", async () => {
    const mock = useSupabase({
      billing_payments: { data: null, error: null },
    });

    await expect(getMonthlyCollection()).resolves.toEqual([]);

    expect(mock.lastBuilderFor("billing_payments").gte).toHaveBeenCalledWith(
      "payment_date",
      "2026-05-01"
    );
  });

  it("throws on query errors", async () => {
    useSupabase({
      billing_payments: { data: null, error: { message: "boom" } },
    });

    await expect(getMonthlyCollection()).rejects.toEqual({ message: "boom" });
  });
});

describe("getTopDueCustomers", () => {
  it("returns the largest dues first, capped at the limit", async () => {
    const mock = useSupabase({
      billing_customers: { data: [{ id: "c1" }], error: null },
    });

    await expect(getTopDueCustomers(5)).resolves.toEqual([{ id: "c1" }]);

    const builder = mock.lastBuilderFor("billing_customers");

    expect(builder.gt).toHaveBeenCalledWith("total_due_amount", 0);
    expect(builder.limit).toHaveBeenCalledWith(5);
  });

  it("defaults to 10 rows", async () => {
    const mock = useSupabase({
      billing_customers: { data: [], error: null },
    });

    await getTopDueCustomers();

    expect(mock.lastBuilderFor("billing_customers").limit).toHaveBeenCalledWith(
      10
    );
  });

  it("throws on query errors", async () => {
    useSupabase({
      billing_customers: { data: null, error: { message: "boom" } },
    });

    await expect(getTopDueCustomers()).rejects.toEqual({ message: "boom" });
  });
});

describe("getExpiringCustomers", () => {
  it("covers today through the next 7 days by default", async () => {
    const mock = useSupabase({
      billing_customers: { data: [], error: null },
    });

    await getExpiringCustomers();

    const builder = mock.lastBuilderFor("billing_customers");

    expect(builder.gte).toHaveBeenCalledWith("expiry_date", "2026-05-10");
    expect(builder.lte).toHaveBeenCalledWith("expiry_date", "2026-05-17");
  });

  it("honours a custom window that crosses a month boundary", async () => {
    const mock = useSupabase({
      billing_customers: { data: [], error: null },
    });

    await getExpiringCustomers(30);

    expect(mock.lastBuilderFor("billing_customers").lte).toHaveBeenCalledWith(
      "expiry_date",
      "2026-06-09"
    );
  });

  it("throws on query errors", async () => {
    useSupabase({
      billing_customers: { data: null, error: { message: "boom" } },
    });

    await expect(getExpiringCustomers()).rejects.toEqual({ message: "boom" });
  });
});

describe("getExpiredCustomers", () => {
  it("only returns customers whose expiry is before today", async () => {
    const mock = useSupabase({
      billing_customers: { data: [{ id: "c1" }], error: null },
    });

    await expect(getExpiredCustomers()).resolves.toEqual([{ id: "c1" }]);

    expect(mock.lastBuilderFor("billing_customers").lt).toHaveBeenCalledWith(
      "expiry_date",
      "2026-05-10"
    );
  });

  it("throws on query errors", async () => {
    useSupabase({
      billing_customers: { data: null, error: { message: "boom" } },
    });

    await expect(getExpiredCustomers()).rejects.toEqual({ message: "boom" });
  });
});

describe("getDashboardReport", () => {
  it("bundles every report section", async () => {
    useSupabase({
      billing_payments: [
        { data: [{ id: "today" }], error: null },
        { data: [{ id: "month" }], error: null },
      ],
      billing_customers: [
        { data: [{ id: "due" }], error: null },
        { data: [{ id: "expiring" }], error: null },
        { data: [{ id: "expired" }], error: null },
      ],
    });

    await expect(getDashboardReport()).resolves.toEqual({
      todayCollection: [{ id: "today" }],
      monthlyCollection: [{ id: "month" }],
      dueCustomers: [{ id: "due" }],
      expiringCustomers: [{ id: "expiring" }],
      expiredCustomers: [{ id: "expired" }],
    });
  });

  it("rejects when a section fails", async () => {
    useSupabase({
      billing_payments: { data: null, error: { message: "boom" } },
      billing_customers: { data: [], error: null },
    });

    await expect(getDashboardReport()).rejects.toEqual({ message: "boom" });
  });
});
