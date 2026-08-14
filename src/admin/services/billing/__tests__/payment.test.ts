import { supabase } from "../../../../lib/supabase";
import { createSupabaseMock } from "../../../../test-utils/supabaseMock";
import {
  getAllPayments,
  getCustomerPayments,
  getPayments,
  receivePayment,
} from "../payment";

jest.mock("../../../../lib/supabase", () => ({
  supabase: { from: jest.fn() },
}));

function useSupabase(results: Parameters<typeof createSupabaseMock>[0]) {
  const mock = createSupabaseMock(results);

  (supabase.from as jest.Mock).mockImplementation(mock.from);

  return mock;
}

const customer = {
  id: "uuid-1",
  total_due_amount: 700,
};

beforeEach(() => {
  jest.clearAllMocks();
  jest.spyOn(console, "log").mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe("receivePayment", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date("2026-05-10T06:30:00.000Z"));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("rejects non positive amounts before touching the database", async () => {
    useSupabase({});

    await expect(receivePayment(customer, 0, "cash", "")).rejects.toThrow(
      "Invalid payment amount"
    );
    await expect(receivePayment(customer, -100, "cash", "")).rejects.toThrow(
      "Invalid payment amount"
    );
    expect(supabase.from).not.toHaveBeenCalled();
  });

  it("rejects overpayment beyond the outstanding due", async () => {
    useSupabase({});

    await expect(receivePayment(customer, 701, "cash", "")).rejects.toThrow(
      "Payment cannot exceed outstanding due."
    );
    expect(supabase.from).not.toHaveBeenCalled();
  });

  it("reduces the due, stamps the payment date and inserts the payment row", async () => {
    const mock = useSupabase({
      billing_customers: { data: null, error: null },
      billing_payments: { data: { id: "pay-1" }, error: null },
    });

    await expect(
      receivePayment(customer, 200, "upi", "partial", "Amit")
    ).resolves.toEqual({ id: "pay-1" });

    expect(
      mock.lastBuilderFor("billing_customers").update
    ).toHaveBeenCalledWith({
      total_due_amount: 500,
      payment_date: "2026-05-10T06:30:00.000Z",
    });

    expect(
      mock.lastBuilderFor("billing_payments").insert
    ).toHaveBeenCalledWith({
      customer_id: "uuid-1",
      amount: 200,
      payment_date: "2026-05-10T06:30:00.000Z",
      payment_mode: "upi",
      source: "admin",
      received_by: "Amit",
      remarks: "partial",
    });
  });

  it("defaults the receiver to Admin and clears the due on full settlement", async () => {
    const mock = useSupabase({
      billing_customers: { data: null, error: null },
      billing_payments: { data: { id: "pay-2" }, error: null },
    });

    await receivePayment(customer, 700, "cash", "");

    expect(
      mock.lastBuilderFor("billing_customers").update
    ).toHaveBeenCalledWith(
      expect.objectContaining({ total_due_amount: 0 })
    );
    expect(
      mock.lastBuilderFor("billing_payments").insert
    ).toHaveBeenCalledWith(
      expect.objectContaining({ received_by: "Admin" })
    );
  });

  it("does not insert a payment when the customer update fails", async () => {
    useSupabase({
      billing_customers: { data: null, error: { message: "rls" } },
      billing_payments: { data: null, error: null },
    });

    await expect(receivePayment(customer, 100, "cash", "")).rejects.toEqual({
      message: "rls",
    });
    expect(supabase.from).not.toHaveBeenCalledWith("billing_payments");
  });

  it("throws when the payment insert fails", async () => {
    useSupabase({
      billing_customers: { data: null, error: null },
      billing_payments: { data: null, error: { message: "insert failed" } },
    });

    await expect(receivePayment(customer, 100, "cash", "")).rejects.toEqual({
      message: "insert failed",
    });
  });

  it("treats a customer with no recorded due as fully paid", async () => {
    useSupabase({});

    await expect(
      receivePayment({ id: "uuid-2" }, 100, "cash", "")
    ).rejects.toThrow("Payment cannot exceed outstanding due.");
  });
});

describe("getPayments", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date("2026-05-10T06:30:00.000Z"));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  const payments = [
    { id: "p-today", payment_date: "2026-05-10T05:00:00.000Z" },
    { id: "p-yesterday", payment_date: "2026-05-09T05:00:00.000Z" },
    { id: "p-old", payment_date: "2026-04-01T05:00:00.000Z" },
  ];

  it("returns every payment by default", async () => {
    useSupabase({ billing_payments: { data: payments, error: null } });

    await expect(getPayments()).resolves.toHaveLength(3);
  });

  it("filters to today", async () => {
    useSupabase({ billing_payments: { data: payments, error: null } });

    await expect(getPayments("today")).resolves.toEqual([payments[0]]);
  });

  it("filters to yesterday", async () => {
    useSupabase({ billing_payments: { data: payments, error: null } });

    await expect(getPayments("yesterday")).resolves.toEqual([payments[1]]);
  });

  it("returns an empty list when there is no data", async () => {
    useSupabase({ billing_payments: { data: null, error: null } });

    await expect(getPayments("today")).resolves.toEqual([]);
  });

  it("throws on query errors", async () => {
    useSupabase({
      billing_payments: { data: null, error: { message: "boom" } },
    });

    await expect(getPayments()).rejects.toEqual({ message: "boom" });
  });
});

describe("getCustomerPayments", () => {
  it("scopes the query to the customer, newest first", async () => {
    const mock = useSupabase({
      billing_payments: { data: [{ id: "p1" }], error: null },
    });

    await expect(getCustomerPayments("uuid-1")).resolves.toEqual([
      { id: "p1" },
    ]);

    const builder = mock.lastBuilderFor("billing_payments");

    expect(builder.eq).toHaveBeenCalledWith("customer_id", "uuid-1");
    expect(builder.order).toHaveBeenCalledWith("payment_date", {
      ascending: false,
    });
  });

  it("throws on query errors", async () => {
    useSupabase({
      billing_payments: { data: null, error: { message: "boom" } },
    });

    await expect(getCustomerPayments("uuid-1")).rejects.toEqual({
      message: "boom",
    });
  });
});

describe("getAllPayments", () => {
  it("returns the joined payment rows", async () => {
    useSupabase({
      billing_payments: {
        data: [{ id: "p1", billing_customers: { customer_id: "AJC001" } }],
        error: null,
      },
    });

    await expect(getAllPayments()).resolves.toEqual([
      { id: "p1", billing_customers: { customer_id: "AJC001" } },
    ]);
  });

  it("falls back to an empty list and throws on errors", async () => {
    useSupabase({ billing_payments: { data: null, error: null } });

    await expect(getAllPayments()).resolves.toEqual([]);

    useSupabase({
      billing_payments: { data: null, error: { message: "boom" } },
    });

    await expect(getAllPayments()).rejects.toEqual({ message: "boom" });
  });
});
