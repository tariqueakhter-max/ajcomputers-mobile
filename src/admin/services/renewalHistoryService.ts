import { supabase } from "../../lib/supabase";

export async function getRenewals(
  customerId?: string
)

{
let query = supabase
  .from("billing_renewals")
  .select("*");

if (customerId) {
  query = query.eq(
    "customer_id",
    customerId
  );
}

const { data, error } =
  await query.order(
    "renewal_date",
    {
      ascending: false,
    }
  );


  if (error) throw error;

return data ?? [];
}

