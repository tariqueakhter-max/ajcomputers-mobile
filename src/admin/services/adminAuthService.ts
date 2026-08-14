import AsyncStorage from "@react-native-async-storage/async-storage";
import { supabase } from "../../lib/supabase";
import Logger from "../../services/logger";

const ADMIN_SESSION_KEY = "admin_session";

export async function validateAdminLogin(
  username: string,
  password: string
) {
  const { data, error } = await supabase
    .from("billing_admin")
    .select("*")
    .eq("username", username)
    .eq("password", password)
    .maybeSingle();

  // A query failure must not be reported as "wrong credentials".
  if (error) throw error;

  if (!data) return null;

  await AsyncStorage.setItem(
    ADMIN_SESSION_KEY,
    JSON.stringify(data)
  );

  return data;
}

export async function getAdminSession() {
  try {
    const value = await AsyncStorage.getItem(
      ADMIN_SESSION_KEY
    );

    if (!value) return null;

    return JSON.parse(value);
  } catch (error) {
    Logger.error("ADMIN_AUTH", error);

    await clearAdminSession();

    return null;
  }
}

export async function clearAdminSession() {
  await AsyncStorage.removeItem(
    ADMIN_SESSION_KEY
  );
}

export async function isAdminLoggedIn() {
  const admin = await getAdminSession();
  return admin !== null;
}