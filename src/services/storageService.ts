import AsyncStorage from "@react-native-async-storage/async-storage";

import Logger from "./logger";

const CUSTOMER_KEY = "ajcomputers_customer";

export async function saveCustomer(customer: any) {
  await AsyncStorage.setItem(
    CUSTOMER_KEY,
    JSON.stringify(customer)
  );
}

export async function getCustomer() {
  const data =
    await AsyncStorage.getItem(CUSTOMER_KEY);

  if (!data) return null;

  try {
    return JSON.parse(data);
  } catch (e) {
    Logger.error("STORAGE", e);

    await clearCustomer();

    return null;
  }
}

export async function clearCustomer() {
  await AsyncStorage.removeItem(
    CUSTOMER_KEY
  );
}