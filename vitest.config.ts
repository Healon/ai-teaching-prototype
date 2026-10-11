import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: { alias: { "@": path.resolve(import.meta.dirname) } },
  test: {
    // ci/__tests__ 使用 node:test（工作計畫 §5），由 `node --test` 執行
    include: ["tests/unit/**/*.test.ts", "eslint-rules/__tests__/**/*.test.{ts,mjs}"],
    environment: "node",
    testTimeout: 30_000,
  },
});
