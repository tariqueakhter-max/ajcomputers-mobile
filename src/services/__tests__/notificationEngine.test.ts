import { sendExpoNotification } from "../notificationEngine";

describe("sendExpoNotification", () => {
  beforeEach(() => {
    (global as any).fetch = jest.fn().mockResolvedValue({
      json: jest.fn().mockResolvedValue({ data: { status: "ok" } }),
    });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("posts a high priority push to the Expo push endpoint", async () => {
    await expect(
      sendExpoNotification({
        token: "ExponentPushToken[abc]",
        title: "Plan expiring",
        body: "Your plan expires in 3 days",
        data: { screen: "Renew" },
      })
    ).resolves.toEqual({ data: { status: "ok" } });

    const [url, options] = (global.fetch as jest.Mock).mock.calls[0];

    expect(url).toBe("https://exp.host/--/api/v2/push/send");
    expect(options.method).toBe("POST");
    expect(options.headers["Content-Type"]).toBe("application/json");
    expect(JSON.parse(options.body)).toEqual({
      to: "ExponentPushToken[abc]",
      title: "Plan expiring",
      body: "Your plan expires in 3 days",
      sound: "default",
      priority: "high",
      data: { screen: "Renew" },
    });
  });

  it("omits the data payload when none is given", async () => {
    await sendExpoNotification({
      token: "ExponentPushToken[abc]",
      title: "Receipt",
      body: "Payment received",
    });

    const [, options] = (global.fetch as jest.Mock).mock.calls[0];

    expect(JSON.parse(options.body)).not.toHaveProperty("data");
  });
});
