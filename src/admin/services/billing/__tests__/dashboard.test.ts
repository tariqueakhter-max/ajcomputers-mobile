import { supabase } from "../../../../lib/supabase";
import { createSupabaseMock } from "../../../../test-utils/supabaseMock";
import {
  getAnalytics,
  getRecentCustomers,
  getRecentPayments,
  getRecentTickets,
} from "../dashboard";

jest.mock("../../../../lib/supabase", () => ({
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

describe("getAnalytics", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date("2026-05-10T06:00:00.000Z"));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  // The first `billing_payments` query is today's collection, the second is
  // the all-time collection.
  const results = {
    billing_customers: {
      data: [
        { total_due_amount: "700" },
        { total_due_amount: 0 },
        { total_due_amount: null },
        { total_due_amount: 300 },
      ],
      error: null,
    },
    billing_payments: [
      { data: [{ amount: 500 }], error: null },
      { data: [{ amount: "500" }, { amount: 1200 }], error: null },
    ],
    support_tickets: {
      data: [
        { status: "Open" },
        { status: "Open" },
        { status: "Closed" },
        { status: "In Progress" },
      ],
      error: null,
    },
    announcements: { data: [{ id: "a1" }, { id: "a2" }], error: null },
  };

  it("aggregates customers, revenue, dues and tickets", async () => {
    useSupabase(results);

    await expect(getAnalytics()).resolves.toEqual({
      totalCustomers: 4,
      activeCustomers: 2,
      dueCustomers: 2,
      totalRevenue: 1700,
      todayRevenue: 500,
      totalDue: 1000,
      openTickets: 2,
      closedTickets: 1,
      announcements: 2,
    });
  });

  it("scopes today's revenue to today's payment date", async () => {
    const mock = useSupabase(results);

    await getAnalytics();

    expect(mock.buildersFor("billing_payments")[0].eq).toHaveBeenCalledWith(
      "payment_date",
      "2026-05-10"
    );
  });

  it("returns zeroed analytics when every table is empty", async () => {
    useSupabase({});

    await expect(getAnalytics()).resolves.toEqual({
      totalCustomers: 0,
      activeCustomers: 0,
      dueCustomers: 0,
      totalRevenue: 0,
      todayRevenue: 0,
      totalDue: 0,
      openTickets: 0,
      closedTickets: 0,
      announcements: 0,
    });
  });
});

describe("recent record queries", () => {
  it("default to the 10 newest rows", async () => {
    const mock = useSupabase({
      billing_payments: { data: [{ id: "p1" }], error: null },
      billing_customers: { data: [{ id: "c1" }], error: null },
      support_tickets: { data: [{ id: "t1" }], error: null },
    });

    await expect(getRecentPayments()).resolves.toEqual([{ id: "p1" }]);
    await expect(getRecentCustomers()).resolves.toEqual([{ id: "c1" }]);
    await expect(getRecentTickets()).resolves.toEqual([{ id: "t1" }]);

    for (const table of [
      "billing_payments",
      "billing_customers",
      "support_tickets",
    ]) {
      const builder = mock.lastBuilderFor(table);

      expect(builder.order).toHaveBeenCalledWith("created_at", {
        ascending: false,
      });
      expect(builder.limit).toHaveBeenCalledWith(10);
    }
  });

  it("honours an explicit limit", async () => {
    const mock = useSupabase({
      billing_payments: { data: [], error: null },
    });

    await getRecentPayments(3);

    expect(mock.lastBuilderFor("billing_payments").limit).toHaveBeenCalledWith(
      3
    );
  });

  it("fall back to empty lists and surface errors", async () => {
    useSupabase({ support_tickets: { data: null, error: null } });

    await expect(getRecentTickets()).resolves.toEqual([]);

    useSupabase({
      support_tickets: { data: null, error: { message: "boom" } },
    });

    await expect(getRecentTickets()).rejects.toEqual({ message: "boom" });
  });
});
