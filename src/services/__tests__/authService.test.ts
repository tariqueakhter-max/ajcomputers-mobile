import { supabase } from "../../lib/supabase";
import { createSupabaseMock } from "../../test-utils/supabaseMock";
import { loginCustomer } from "../authService";

jest.mock("../../lib/supabase", () => ({
  supabase: { from: jest.fn() },
}));

function useSupabase(
  results: Parameters<typeof createSupabaseMock>[0]
) {
  const mock = createSupabaseMock(results);

  (supabase.from as jest.Mock).mockImplementation(mock.from);

  return mock;
}

describe("loginCustomer", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("matches on both customer id and portal password", async () => {
    const customer = { id: "uuid-1", customer_id: "AJC001" };

    const mock = useSupabase({
      billing_customers: { data: customer, error: null },
    });

    await expect(loginCustomer("AJC001", "secret")).resolves.toEqual(customer);

    const builder = mock.lastBuilderFor("billing_customers");

    expect(builder.eq).toHaveBeenNthCalledWith(1, "customer_id", "AJC001");
    expect(builder.eq).toHaveBeenNthCalledWith(2, "portal_password", "secret");
    expect(builder.single).toHaveBeenCalled();
  });

  it("returns null on invalid credentials instead of throwing", async () => {
    useSupabase({
      billing_customers: { data: null, error: { message: "no rows" } },
    });

    await expect(loginCustomer("AJC001", "wrong")).resolves.toBeNull();
  });
});
