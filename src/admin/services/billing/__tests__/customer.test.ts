import { supabase } from "../../../../lib/supabase";
import { createSupabaseMock } from "../../../../test-utils/supabaseMock";
import {
  addCustomer,
  getCustomerById,
  getCustomers,
  searchCustomers,
  updateCustomer,
} from "../customer";

jest.mock("../../../../lib/supabase", () => ({
  supabase: { from: jest.fn() },
}));

function useSupabase(results: Parameters<typeof createSupabaseMock>[0]) {
  const mock = createSupabaseMock(results);

  (supabase.from as jest.Mock).mockImplementation(mock.from);

  return mock;
}

const rows = [
  {
    id: "uuid-1",
    customer_id: "AJC001",
    customer_name: "Ravi Kumar",
    mobile_number: "9000000001",
    plan_name: "100 Mbps",
    renewal_date: "2026-05-01",
    plan_validity: "30",
    total_due_amount: "700",
    total_paid_amount: null,
    plan_amount: "700",
  },
  {
    id: "uuid-2",
    customer_id: "AJC002",
    customer_name: "Sita Devi",
    mobile_number: "9000000002",
    plan_name: "50 Mbps",
    renewal_date: "2026-05-01",
    plan_validity: null,
    total_due_amount: null,
    total_paid_amount: "300",
    plan_amount: null,
  },
];

beforeEach(() => {
  jest.clearAllMocks();
  jest.spyOn(console, "log").mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe("getCustomers", () => {
  it("derives the expiry date and coerces money and validity fields to numbers", async () => {
    useSupabase({ billing_customers: { data: rows, error: null } });

    const [first, second] = await getCustomers();

    expect(first).toMatchObject({
      expiry_date: "2026-05-30",
      total_due_amount: 700,
      total_paid_amount: 0,
      plan_amount: 700,
      plan_validity: 30,
    });

    expect(second).toMatchObject({
      expiry_date: "2026-05-30",
      total_due_amount: 0,
      total_paid_amount: 300,
      plan_amount: 0,
      plan_validity: 30,
    });
  });

  it("leaves the expiry empty when there is no renewal date", async () => {
    useSupabase({
      billing_customers: {
        data: [{ id: "uuid-3", renewal_date: null, plan_validity: 30 }],
        error: null,
      },
    });

    const [customer] = await getCustomers();

    expect(customer.expiry_date).toBe("");
  });

  it("returns an empty list when there is no data", async () => {
    useSupabase({ billing_customers: { data: null, error: null } });

    await expect(getCustomers()).resolves.toEqual([]);
  });

  it("throws on query errors", async () => {
    useSupabase({
      billing_customers: { data: null, error: { message: "rls" } },
    });

    await expect(getCustomers()).rejects.toEqual({ message: "rls" });
  });
});

describe("getCustomerById", () => {
  it("looks up by primary key when the id looks like a uuid", async () => {
    const mock = useSupabase({
      billing_customers: { data: rows[0], error: null },
    });

    await expect(getCustomerById("11111111-2222-3333")).resolves.toMatchObject({
      customer_id: "AJC001",
    });

    expect(mock.lastBuilderFor("billing_customers").eq).toHaveBeenCalledWith(
      "id",
      "11111111-2222-3333"
    );
  });

  it("looks up by the human customer id otherwise", async () => {
    const mock = useSupabase({
      billing_customers: { data: rows[0], error: null },
    });

    await getCustomerById("AJC001");

    expect(mock.lastBuilderFor("billing_customers").eq).toHaveBeenCalledWith(
      "customer_id",
      "AJC001"
    );
  });

  it("throws when the customer is missing", async () => {
    useSupabase({
      billing_customers: { data: null, error: { message: "no rows" } },
    });

    await expect(getCustomerById("AJC404")).rejects.toEqual({
      message: "no rows",
    });
  });
});

describe("searchCustomers", () => {
  beforeEach(() => {
    useSupabase({ billing_customers: { data: rows, error: null } });
  });

  it("returns every customer for a blank keyword", async () => {
    await expect(searchCustomers("   ")).resolves.toHaveLength(2);
  });

  it("matches the name case insensitively", async () => {
    const results = await searchCustomers("ravi");

    expect(results.map((c) => c.customer_id)).toEqual(["AJC001"]);
  });

  it("matches customer id, mobile number and plan name", async () => {
    await expect(searchCustomers("ajc002")).resolves.toHaveLength(1);
    await expect(searchCustomers("9000000002")).resolves.toHaveLength(1);
    await expect(searchCustomers("50 mbps")).resolves.toHaveLength(1);
  });

  it("returns nothing when there is no match", async () => {
    await expect(searchCustomers("nobody")).resolves.toEqual([]);
  });
});

describe("updateCustomer", () => {
  it("merges the updates onto the existing row and stamps updated_at", async () => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date("2026-05-10T06:00:00.000Z"));

    const mock = useSupabase({
      billing_customers: [
        { data: rows[0], error: null },
        { data: { ...rows[0], mobile_number: "9111111111" }, error: null },
      ],
    });

    await expect(
      updateCustomer("AJC001", { mobile_number: "9111111111" })
    ).resolves.toMatchObject({ mobile_number: "9111111111" });

    const builder = mock.buildersFor("billing_customers")[1];

    expect(builder.update).toHaveBeenCalledWith(
      expect.objectContaining({
        customer_id: "AJC001",
        mobile_number: "9111111111",
        updated_at: "2026-05-10T06:00:00.000Z",
      })
    );
    expect(builder.eq).toHaveBeenCalledWith("id", "uuid-1");

    jest.useRealTimers();
  });

  it("throws when the update fails", async () => {
    useSupabase({
      billing_customers: [
        { data: rows[0], error: null },
        { data: null, error: { message: "conflict" } },
      ],
    });

    await expect(updateCustomer("AJC001", {})).rejects.toEqual({
      message: "conflict",
    });
  });
});

describe("addCustomer", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date("2026-05-10T06:00:00.000Z"));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("generates an 8 character customer id and seeds the billing fields", async () => {
    const mock = useSupabase({
      billing_customers: { data: rows[0], error: null },
    });

    await addCustomer({
      customer_name: "New User",
      mobile_number: "9000000003",
      plan_amount: 700,
      plan_validity: 30,
    });

    const inserted = (
      mock.lastBuilderFor("billing_customers").insert as jest.Mock
    ).mock.calls[0][0];

    expect(inserted.customer_id).toMatch(/^[0-9A-F]{8}$/);
    expect(inserted).toMatchObject({
      customer_name: "New User",
      copy_number: "1",
      renewal_date: "2026-05-10",
      installation_date: "2026-05-10",
      payment_date: null,
      total_due_amount: 700,
      total_paid_amount: 0,
      reminder_enabled: true,
      created_at: "2026-05-10T06:00:00.000Z",
    });
  });

  it("throws when the insert fails", async () => {
    useSupabase({
      billing_customers: { data: null, error: { message: "duplicate" } },
    });

    await expect(addCustomer({})).rejects.toEqual({ message: "duplicate" });
  });
});
