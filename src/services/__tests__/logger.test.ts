function loadLogger(dev: boolean) {
  let logger: any;

  const previous = (global as any).__DEV__;

  (global as any).__DEV__ = dev;

  jest.isolateModules(() => {
    logger = require("../logger").default;
  });

  (global as any).__DEV__ = previous;

  return logger;
}

describe("Logger in development", () => {
  let log: jest.SpyInstance;
  let warn: jest.SpyInstance;
  let error: jest.SpyInstance;

  beforeEach(() => {
    log = jest.spyOn(console, "log").mockImplementation(() => {});
    warn = jest.spyOn(console, "warn").mockImplementation(() => {});
    error = jest.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("tags info, warn and error output", () => {
    const logger = loadLogger(true);

    logger.info("AUTH", "signed in");
    logger.warn("SYNC", "retrying");
    logger.error("DB", "insert failed");

    expect(log).toHaveBeenCalledWith("🟢 [AUTH]", "signed in");
    expect(warn).toHaveBeenCalledWith("🟡 [SYNC]", "retrying");
    expect(error).toHaveBeenCalledWith("🔴 [DB]", "insert failed");
  });

  it("logs the domain specific channels", () => {
    const logger = loadLogger(true);

    logger.payment({ amount: 500 });
    logger.auth("otp sent");
    logger.network("offline");

    expect(log).toHaveBeenCalledWith("💳 PAYMENT", { amount: 500 });
    expect(log).toHaveBeenCalledWith("🔐 AUTH", "otp sent");
    expect(log).toHaveBeenCalledWith("🌐 NETWORK", "offline");
  });
});

describe("Logger in production", () => {
  let log: jest.SpyInstance;
  let warn: jest.SpyInstance;
  let error: jest.SpyInstance;

  beforeEach(() => {
    log = jest.spyOn(console, "log").mockImplementation(() => {});
    warn = jest.spyOn(console, "warn").mockImplementation(() => {});
    error = jest.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("silences everything except errors", () => {
    const logger = loadLogger(false);

    logger.info("AUTH", "signed in");
    logger.warn("SYNC", "retrying");
    logger.payment({ amount: 500 });
    logger.auth("otp sent");
    logger.network("offline");

    expect(log).not.toHaveBeenCalled();
    expect(warn).not.toHaveBeenCalled();

    logger.error("DB", "insert failed");

    expect(error).toHaveBeenCalledWith("🔴 [DB]", "insert failed");
  });
});
