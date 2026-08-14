import { supabase } from "../../lib/supabase";
import { createSupabaseMock } from "../../test-utils/supabaseMock";
import {
  getCustomer,
  getCustomerAnnouncements,
  getCustomerPayments,
  updateCustomer,
} from "../customerService";

jest.mock("../../lib/supabase", () => ({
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

describe("getCustomer", () => {
  it("returns the row for the given id", async () => {
    const mock = useSupabase({
      billing_customers: { data: { id: "uuid-1" }, error: null },
    });

    await expect(getCustomer("uuid-1")).resolves.toEqual({ id: "uuid-1" });

    expect(mock.lastBuilderFor("billing_customers").eq).toHaveBeenCalledWith(
      "id",
      "uuid-1"
    );
  });

  it("throws when Supabase reports an error", async () => {
    useSupabase({
      billing_customers: { data: null, error: { message: "not found" } },
    });

    await expect(getCustomer("uuid-1")).rejects.toEqual({
      message: "not found",
    });
  });
});

describe("updateCustomer", () => {
  it("applies the given values and returns the updated row", async () => {
    const mock = useSupabase({
      billing_customers: {
        data: { id: "uuid-1", mobile_number: "9000000000" },
        error: null,
      },
    });

    await expect(
      updateCustomer("uuid-1", { mobile_number: "9000000000" })
    ).resolves.toEqual({ id: "uuid-1", mobile_number: "9000000000" });

    const builder = mock.lastBuilderFor("billing_customers");

    expect(builder.update).toHaveBeenCalledWith({
      mobile_number: "9000000000",
    });
    expect(builder.eq).toHaveBeenCalledWith("id", "uuid-1");
  });

  it("throws when the update fails", async () => {
    useSupabase({
      billing_customers: { data: null, error: { message: "rls" } },
    });

    await expect(updateCustomer("uuid-1", {})).rejects.toEqual({
      message: "rls",
    });
  });
});

describe("getCustomerPayments", () => {
  it("returns payments newest first", async () => {
    const mock = useSupabase({
      billing_payments: { data: [{ id: "p1" }], error: null },
    });

    await expect(getCustomerPayments("uuid-1")).resolves.toEqual([
      { id: "p1" },
    ]);

    const builder = mock.lastBuilderFor("billing_payments");

    expect(builder.eq).toHaveBeenCalledWith("customer_id", "uuid-1");
    expect(builder.order).toHaveBeenCalledWith("created_at", {
      ascending: false,
    });
  });

  it("falls back to an empty list when there is no data", async () => {
    useSupabase({ billing_payments: { data: null, error: null } });

    await expect(getCustomerPayments("uuid-1")).resolves.toEqual([]);
  });

  it("throws on query errors", async () => {
    useSupabase({
      billing_payments: { data: null, error: { message: "timeout" } },
    });

    await expect(getCustomerPayments("uuid-1")).rejects.toEqual({
      message: "timeout",
    });
  });
});

describe("getCustomerAnnouncements", () => {
  it("only requests active announcements", async () => {
    const mock = useSupabase({
      app_announcements: { data: [{ id: "a1" }], error: null },
    });

    await expect(getCustomerAnnouncements()).resolves.toEqual([{ id: "a1" }]);

    expect(mock.lastBuilderFor("app_announcements").eq).toHaveBeenCalledWith(
      "is_active",
      true
    );
  });

  it("throws on query errors", async () => {
    useSupabase({
      app_announcements: { data: null, error: { message: "down" } },
    });

    await expect(getCustomerAnnouncements()).rejects.toEqual({
      message: "down",
    });
  });
});
