import Logger from "../logger";
import { handleError } from "../errorHandler";

jest.mock("../logger", () => ({
  __esModule: true,
  default: { error: jest.fn() },
}));

describe("handleError", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("logs the error under the global tag", () => {
    const error = new Error("boom");

    handleError(error);

    expect(Logger.error).toHaveBeenCalledWith("GLOBAL", error);
  });

  it("returns the error message when present", () => {
    expect(handleError(new Error("network down"))).toBe("network down");
    expect(handleError({ message: "supabase failed" })).toBe(
      "supabase failed"
    );
  });

  it("falls back to a generic message for messageless errors", () => {
    expect(handleError(undefined)).toBe("Unknown Error");
    expect(handleError({})).toBe("Unknown Error");
    expect(handleError({ message: "" })).toBe("Unknown Error");
  });
});
