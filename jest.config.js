process.env.TZ = "UTC";

module.exports = {
  preset: "jest-expo",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
  collectCoverageFrom: [
    "src/**/*.{ts,tsx}",
    "!src/**/*.d.ts",
    "!src/types/**",
    "!src/test-utils/**",
  ],
  coverageReporters: ["text", "text-summary", "lcov"],
};
