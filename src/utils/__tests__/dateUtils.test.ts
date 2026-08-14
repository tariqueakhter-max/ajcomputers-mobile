import {
  calculateExpiryDate,
  formatDate,
  getDaysRemaining,
} from "../dateUtils";

describe("formatDate", () => {
  it("returns a placeholder for missing dates", () => {
    expect(formatDate()).toBe("-");
    expect(formatDate("")).toBe("-");
  });

  it("formats an ISO date as dd-mm-yyyy", () => {
    expect(formatDate("2026-03-07T10:00:00.000Z")).toBe("07-03-2026");
  });
});

describe("calculateExpiryDate", () => {
  it("counts the renewal day itself as the first day of validity", () => {
    const expiry = calculateExpiryDate("2026-01-01", 30);

    expect(expiry.getFullYear()).toBe(2026);
    expect(expiry.getMonth()).toBe(0);
    expect(expiry.getDate()).toBe(30);
  });

  it("rolls over month and year boundaries", () => {
    const expiry = calculateExpiryDate("2026-12-20", 30);

    expect(expiry.getFullYear()).toBe(2027);
    expect(expiry.getMonth()).toBe(0);
    expect(expiry.getDate()).toBe(18);
  });

  it("handles leap days", () => {
    const expiry = calculateExpiryDate("2028-02-27", 3);

    expect(expiry.getMonth()).toBe(1);
    expect(expiry.getDate()).toBe(29);
  });

  it("falls back to 30 days when validity is missing or zero", () => {
    expect(calculateExpiryDate("2026-01-01", 0).getDate()).toBe(30);
    expect(
      calculateExpiryDate("2026-01-01", undefined as unknown as number).getDate()
    ).toBe(30);
  });

  it("returns a local date, not a UTC-shifted one", () => {
    const expiry = calculateExpiryDate("2026-06-10", 1);

    expect(expiry.getHours()).toBe(0);
    expect(expiry.getMinutes()).toBe(0);
  });
});

describe("getDaysRemaining", () => {
  const NOW = new Date("2026-05-10T12:00:00.000Z").getTime();

  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(NOW);
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("rounds partial days up", () => {
    expect(getDaysRemaining(new Date(NOW + 1000 * 60 * 60 * 25))).toBe(2);
  });

  it("returns 0 for the current instant", () => {
    expect(getDaysRemaining(new Date(NOW))).toBe(0);
  });

  it("returns a negative count for past dates", () => {
    expect(
      getDaysRemaining(new Date(NOW - 1000 * 60 * 60 * 24 * 3))
    ).toBe(-3);
  });
});
