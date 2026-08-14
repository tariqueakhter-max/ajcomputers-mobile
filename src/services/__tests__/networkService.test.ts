import NetInfo from "@react-native-community/netinfo";
import { isOnline, listenNetwork } from "../networkService";

jest.mock("@react-native-community/netinfo", () => ({
  __esModule: true,
  default: {
    fetch: jest.fn(),
    addEventListener: jest.fn(),
  },
}));

describe("isOnline", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("is true when NetInfo reports a connection", async () => {
    (NetInfo.fetch as jest.Mock).mockResolvedValue({ isConnected: true });

    await expect(isOnline()).resolves.toBe(true);
  });

  it("coerces a missing connection flag to false", async () => {
    (NetInfo.fetch as jest.Mock).mockResolvedValue({ isConnected: null });

    await expect(isOnline()).resolves.toBe(false);
  });
});

describe("listenNetwork", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("reports connectivity changes as booleans and returns the unsubscribe", () => {
    const unsubscribe = jest.fn();

    let handler: (state: any) => void = () => {};

    (NetInfo.addEventListener as jest.Mock).mockImplementation((cb) => {
      handler = cb;

      return unsubscribe;
    });

    const callback = jest.fn();

    expect(listenNetwork(callback)).toBe(unsubscribe);

    handler({ isConnected: true });
    handler({ isConnected: null });

    expect(callback.mock.calls).toEqual([[true], [false]]);
  });
});
