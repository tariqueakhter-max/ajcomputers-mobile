import AsyncStorage from "@react-native-async-storage/async-storage";
import { clearCustomer, getCustomer, saveCustomer } from "../storageService";

jest.mock("@react-native-async-storage/async-storage", () =>
  require("@react-native-async-storage/async-storage/jest/async-storage-mock")
);

const KEY = "ajcomputers_customer";

const customer = {
  id: "uuid-1",
  customer_id: "AJC001",
  customer_name: "Ravi Kumar",
};

describe("storageService", () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
    jest.clearAllMocks();
  });

  it("persists the customer as JSON under the app key", async () => {
    await saveCustomer(customer);

    expect(AsyncStorage.setItem).toHaveBeenCalledWith(
      KEY,
      JSON.stringify(customer)
    );
  });

  it("reads the persisted customer back", async () => {
    await saveCustomer(customer);

    await expect(getCustomer()).resolves.toEqual(customer);
  });

  it("returns null when nothing is stored", async () => {
    await expect(getCustomer()).resolves.toBeNull();
  });

  it("removes the stored customer on logout", async () => {
    await saveCustomer(customer);

    await clearCustomer();

    expect(AsyncStorage.removeItem).toHaveBeenCalledWith(KEY);
    await expect(getCustomer()).resolves.toBeNull();
  });
});
