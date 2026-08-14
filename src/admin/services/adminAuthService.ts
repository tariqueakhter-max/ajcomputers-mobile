import AsyncStorage from "@react-native-async-storage/async-storage";
import { supabase } from "../../lib/supabase";

const ADMIN_SESSION_KEY = "admin_session";

export async function validateAdminLogin(
  username: string,
  password: string
) {
  if (!username || !password) return null;

  const { data, error } = await supabase
    .from("billing_admin")
    .select("*")
    .eq("username", username.trim())
    .eq("password", password)
    .maybeSingle();

  if (error || !data) return null;

  const { password: _password, ...session } = data;

  await AsyncStorage.setItem(
    ADMIN_SESSION_KEY,
    JSON.stringify(session)
  );

  return session;
}

export async function changeAdminPassword(
  currentPassword: string,
  newPassword: string
) {
  const session = await getAdminSession();

  if (!session?.id || !currentPassword || !newPassword) {
    return false;
  }

  const { data, error } = await supabase
    .from("billing_admin")
    .update({ password: newPassword })
    .eq("id", session.id)
    .eq("password", currentPassword)
    .select("id")
    .maybeSingle();

  return !error && !!data;
}

export async function getAdminSession() {
  try {
    const value = await AsyncStorage.getItem(
      ADMIN_SESSION_KEY
    );

    if (!value) return null;

    return JSON.parse(value);
  } catch {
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