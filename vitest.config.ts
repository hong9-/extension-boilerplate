import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./tests/setupTests.ts"],
    coverage: {
      provider: "v8",
      enabled: true,
      reporter: ["text", "json", "lcov"],
      reportsDirectory: "coverage/v8",
    },
  },
});
