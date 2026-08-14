import { API } from "../../config/api";
import { GET, POST } from "../http";

describe("GET", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    (global as any).fetch = jest.fn();
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  it("sends the Supabase api key on both auth headers and returns parsed JSON", async () => {
    const json = jest.fn().mockResolvedValue({ ok: true });

    (global.fetch as jest.Mock).mockResolvedValue({ json });

    await expect(GET("https://example.test/rest/v1/plans")).resolves.toEqual({
      ok: true,
    });

    const [url, options] = (global.fetch as jest.Mock).mock.calls[0];

    expect(url).toBe("https://example.test/rest/v1/plans");
    expect(options.headers).toEqual({
      apikey: API.SUPABASE_KEY,
      Authorization: `Bearer ${API.SUPABASE_KEY}`,
    });
    expect(options.signal).toBeInstanceOf(AbortSignal);
    expect(options.signal.aborted).toBe(false);
  });

  it("aborts the request once the configured timeout elapses", async () => {
    let capturedSignal: AbortSignal | undefined;

    (global.fetch as jest.Mock).mockImplementation(
      (_url: string, options: any) =>
        new Promise((_resolve, reject) => {
          capturedSignal = options.signal;

          options.signal.addEventListener("abort", () =>
            reject(new Error("Aborted"))
          );
        })
    );

    const pending = GET("https://example.test/slow");

    jest.advanceTimersByTime(API.TIMEOUT);

    await expect(pending).rejects.toThrow("Aborted");
    expect(capturedSignal?.aborted).toBe(true);
  });

  it("clears the timeout after a successful response", async () => {
    const clearTimeoutSpy = jest.spyOn(global, "clearTimeout");

    (global.fetch as jest.Mock).mockResolvedValue({
      json: jest.fn().mockResolvedValue({}),
    });

    await GET("https://example.test/fast");

    expect(clearTimeoutSpy).toHaveBeenCalled();
  });

  it("rethrows network failures", async () => {
    (global.fetch as jest.Mock).mockRejectedValue(new Error("offline"));

    await expect(GET("https://example.test/plans")).rejects.toThrow("offline");
  });
});

describe("POST", () => {
  beforeEach(() => {
    (global as any).fetch = jest.fn();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("serialises the body and sets the JSON content type", async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      json: jest.fn().mockResolvedValue({ id: 1 }),
    });

    await expect(
      POST("https://example.test/rest/v1/tickets", { subject: "No internet" })
    ).resolves.toEqual({ id: 1 });

    const [, options] = (global.fetch as jest.Mock).mock.calls[0];

    expect(options.method).toBe("POST");
    expect(options.headers["Content-Type"]).toBe("application/json");
    expect(JSON.parse(options.body)).toEqual({ subject: "No internet" });
  });

  it("propagates fetch failures", async () => {
    (global.fetch as jest.Mock).mockRejectedValue(new Error("500"));

    await expect(POST("https://example.test/x", {})).rejects.toThrow("500");
  });
});
