import {
  calculateExpiryDate,
  formatDate,
  formatDateTime,
  formatDisplayDate,
  formatDisplayTime,
  formatTime,
  getDaysRemaining,
  getStatus,
} from "../dateService";

describe("display formatting", () => {
  it("formats dates as dd-mm-yyyy with zero padding", () => {
    expect(formatDisplayDate("2026-01-05T00:00:00.000Z")).toBe("05-01-2026");
    expect(formatDate("2026-11-21T00:00:00.000Z")).toBe("21-11-2026");
  });

  it("formats times as hh:mm:ss with zero padding", () => {
    expect(formatDisplayTime("2026-01-05T04:07:09.000Z")).toBe("04:07:09");
    expect(formatTime("2026-01-05T23:59:59.000Z")).toBe("23:59:59");
  });

  it("combines date and time with a separator", () => {
    expect(formatDateTime("2026-01-05T04:07:09.000Z")).toBe(
      "05-01-2026 • 04:07:09"
    );
  });

  it("returns a placeholder for empty values", () => {
    expect(formatDisplayDate(null)).toBe("-");
    expect(formatDisplayTime(undefined)).toBe("-");
    expect(formatDateTime("")).toBe("- • -");
  });
});

describe("calculateExpiryDate", () => {
  it("counts the start date as the first day of validity", () => {
    expect(calculateExpiryDate("2026-01-01", 30)).toBe("2026-01-30");
  });

  it("defaults to a 30 day plan", () => {
    expect(calculateExpiryDate("2026-03-01")).toBe("2026-03-30");
  });

  it("rolls over year boundaries", () => {
    expect(calculateExpiryDate("2026-12-25", 10)).toBe("2027-01-03");
  });

  it("returns an empty string when the start date is missing", () => {
    expect(calculateExpiryDate("")).toBe("");
  });
});

describe("getDaysRemaining", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date("2026-05-10T15:30:00.000Z"));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("returns 0 on the expiry day itself", () => {
    expect(getDaysRemaining("2026-05-10")).toBe(0);
  });

  it("ignores the time of day when counting whole days", () => {
    expect(getDaysRemaining("2026-05-15")).toBe(5);
  });

  it("returns a negative count once expired", () => {
    expect(getDaysRemaining("2026-05-07")).toBe(-3);
  });

  it("returns 0 when no expiry date is known", () => {
    expect(getDaysRemaining()).toBe(0);
    expect(getDaysRemaining("")).toBe(0);
  });
});

describe("getStatus", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date("2026-05-10T15:30:00.000Z"));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("treats a plan with more than 3 days left as active", () => {
    expect(getStatus("2026-05-14")).toBe("active");
  });

  it("treats the last 3 days as expiring", () => {
    expect(getStatus("2026-05-13")).toBe("expiring");
    expect(getStatus("2026-05-10")).toBe("expiring");
  });

  it("treats a past expiry as expired", () => {
    expect(getStatus("2026-05-09")).toBe("expired");
  });

  it("treats a missing expiry as expired", () => {
    expect(getStatus()).toBe("expired");
  });
});
