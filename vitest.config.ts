import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: { alias: { "@": path.resolve(import.meta.dirname) } },
  test: {
    include: ["tests/unit/**/*.test.ts", "eslint-rules/__tests__/**/*.test.{ts,mjs}", "ci/__tests__/**/*.test.mjs"],
    environment: "node",
    testTimeout: 30_000,
  },
});
