// ESLint flat config（工作計畫 §4.3）。自訂規則在 eslint-rules/，規則單元測試在 eslint-rules/__tests__/。
import nextPlugin from "@next/eslint-plugin-next";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";
import tseslint from "typescript-eslint";
import proto from "./eslint-rules/index.mjs";

/** 應用程式原始碼（工具腳本、測試、設定檔不在此列） */
export const APP_FILES = ["app/**/*.{ts,tsx}", "components/**/*.{ts,tsx}", "lib/**/*.{ts,tsx}", "fixtures/**/*.{ts,tsx}", "proxy.ts"];

const MOCK_IMPORT_PATTERNS = [
  {
    group: ["@/lib/data/mock", "@/lib/data/mock/*", "**/lib/data/mock", "**/lib/data/mock/*", "**/data/mock", "**/data/mock/*", "./mock", "./mock/*"],
    message: "禁止直接 import mock 實作：資料只經 getRepos(ctx)（lib/data/get-repos.ts）。",
  },
  {
    group: ["@/fixtures", "@/fixtures/*", "**/fixtures", "**/fixtures/*"],
    message: "禁止直接 import fixtures：只有 lib/data/get-repos.ts 與 lib/data/mock/** 可以。",
  },
];

const PROTOTYPE_IMPORT_PATTERNS = [
  {
    group: ["@/components/prototype", "@/components/prototype/*", "**/components/prototype", "**/components/prototype/*", "../prototype", "../prototype/*"],
    message: "components/ui、components/domain 為可轉移元件，不得依賴 components/prototype（正式版不存在）。",
  },
];

export default tseslint.config(
  {
    ignores: [".next/**", "node_modules/**", "next-env.d.ts", "test-results/**", "playwright-report/**", "docs/**"],
  },
  ...tseslint.configs.recommended,
  {
    files: ["**/*.{ts,tsx}"],
    plugins: { "@next/next": nextPlugin, "react-hooks": reactHooks },
    rules: {
      ...nextPlugin.configs["core-web-vitals"].rules,
      ...reactHooks.configs.flat.recommended.rules,
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
    },
  },
  {
    files: ["**/*.{js,mjs,cjs}"],
    languageOptions: { globals: { ...globals.node } },
  },
  {
    files: APP_FILES,
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    plugins: { proto },
    rules: {
      "proto/no-direct-time": "error",
      "proto/no-direct-storage": "error",
      "proto/no-small-text": "error",
      "proto/no-focus-offset-zero": "error",
      "proto/no-external-fetch": "error",
      "no-restricted-imports": ["error", { patterns: MOCK_IMPORT_PATTERNS }],
    },
  },
  // 可轉移元件：同時禁 mock 與 prototype
  {
    files: ["components/ui/**/*.{ts,tsx}", "components/domain/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": ["error", { patterns: [...MOCK_IMPORT_PATTERNS, ...PROTOTYPE_IMPORT_PATTERNS] }],
    },
  },
  // 允許的模組
  { files: ["lib/clock.ts", "lib/format/**/*.{ts,tsx}"], rules: { "proto/no-direct-time": "off" } },
  { files: ["lib/client-store/**/*.{ts,tsx}"], rules: { "proto/no-direct-storage": "off" } },
  { files: ["lib/data/get-repos.ts", "lib/data/mock/**/*.{ts,tsx}"], rules: { "no-restricted-imports": "off" } },
);
