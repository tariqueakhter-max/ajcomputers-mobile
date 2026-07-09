import AsyncStorage from "@react-native-async-storage/async-storage";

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

  return data
    ? JSON.parse(data)
    : null;
}

export async function clearCustomer() {
  await AsyncStorage.removeItem(
    CUSTOMER_KEY
  );
}