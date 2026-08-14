import { supabase } from "../../../../lib/supabase";
import { createSupabaseMock } from "../../../../test-utils/supabaseMock";
import { renewCustomer } from "../renewal";

jest.mock("../../../../lib/supabase", () => ({
  supabase: { from: jest.fn() },
}));

function useSupabase(results: Parameters<typeof createSupabaseMock>[0]) {
  const mock = createSupabaseMock(results);

  (supabase.from as jest.Mock).mockImplementation(mock.from);

  return mock;
}

const plan = {
  id: "plan-1",
  name: "100 Mbps",
  price: 700,
  validity_days: 30,
};

describe("renewCustomer", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers();
    jest.setSystemTime(new Date("2026-05-10T06:00:00.000Z"));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("extends from the existing expiry when the plan is still active", async () => {
    useSupabase({ billing_customers: { data: null, error: null } });

    await expect(
      renewCustomer({
        customerId: "uuid-1",
        customer: { expiry_date: "2026-05-20", total_due_amount: 0 },
        plan,
      })
    ).resolves.toEqual({
      renewal_date: "2026-05-10",
      expiry_date: "2026-06-18",
    });
  });

  it("starts from today when the plan has already expired", async () => {
    useSupabase({ billing_customers: { data: null, error: null } });

    await expect(
      renewCustomer({
        customerId: "uuid-1",
        customer: { expiry_date: "2026-04-01", total_due_amount: 0 },
        plan,
      })
    ).resolves.toEqual({
      renewal_date: "2026-05-10",
      expiry_date: "2026-06-08",
    });
  });

  it("starts from today for a customer with no expiry recorded", async () => {
    useSupabase({ billing_customers: { data: null, error: null } });

    await expect(
      renewCustomer({
        customerId: "uuid-1",
        customer: {},
        plan,
      })
    ).resolves.toEqual({
      renewal_date: "2026-05-10",
      expiry_date: "2026-06-08",
    });
  });

  it("adds the plan price on top of the existing due and writes the plan snapshot", async () => {
    const mock = useSupabase({
      billing_customers: { data: null, error: null },
    });

    await renewCustomer({
      customerId: "uuid-1",
      customer: { expiry_date: "2026-05-20", total_due_amount: 250 },
      plan,
    });

    const builder = mock.lastBuilderFor("billing_customers");

    expect(builder.update).toHaveBeenCalledWith({
      plan_id: "plan-1",
      plan_name: "100 Mbps",
      plan_amount: 700,
      plan_validity: 30,
      renewal_date: "2026-05-10",
      expiry_date: "2026-06-18",
      total_due_amount: 950,
    });
    expect(builder.eq).toHaveBeenCalledWith("id", "uuid-1");
  });

  it("throws when the update fails", async () => {
    useSupabase({
      billing_customers: { data: null, error: { message: "rls denied" } },
    });

    await expect(
      renewCustomer({ customerId: "uuid-1", customer: {}, plan })
    ).rejects.toEqual({ message: "rls denied" });
  });
});
