import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  process.env.EXPO_PUBLIC_SUPABASE_URL || "";

const supabaseAnonKey =
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || "";

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey,
  {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  }
);

export async function testSupabaseConnection() {
  console.log("===== TESTING SUPABASE =====");

  const { data, error } = await supabase
    .from("billing_customers")
    .select("id, customer_name")
    .limit(3);

  console.log("DATA:", data);
  console.log("ERROR:", error);

  return { data, error };
}