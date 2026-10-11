// 以實際 eslint.config.mjs 驗證「哪些模組允許、哪些模組禁止」（允許模組內不報錯的案例）。
import path from "node:path";
import { ESLint } from "eslint";
import { describe, expect, it } from "vitest";

const root = path.resolve(import.meta.dirname, "../..");
const eslint = new ESLint({ cwd: root });

async function ruleIds(code, filePath) {
  const [result] = await eslint.lintText(code, { filePath: path.join(root, filePath) });
  return (result?.messages ?? []).map((m) => m.ruleId);
}

describe("eslint.config.mjs：允許模組與禁止模組", () => {
  const timeCode = "export const t = Date.now();\n";
  const storageCode = "export const v = window.localStorage.getItem('k');\n";

  it("Date 在 lib/clock.ts、lib/format/** 允許", async () => {
    expect(await ruleIds(timeCode, "lib/clock.ts")).not.toContain("proto/no-direct-time");
    expect(await ruleIds(timeCode, "lib/format/date.ts")).not.toContain("proto/no-direct-time");
  });

  it("Date 在 components、app、lib/rules 禁止", async () => {
    expect(await ruleIds(timeCode, "components/ui/X.tsx")).toContain("proto/no-direct-time");
    expect(await ruleIds(timeCode, "app/(public)/x/page.tsx")).toContain("proto/no-direct-time");
    expect(await ruleIds(timeCode, "lib/rules/x.ts")).toContain("proto/no-direct-time");
  });

  it("localStorage 只在 lib/client-store/** 允許", async () => {
    expect(await ruleIds(storageCode, "lib/client-store/index.ts")).not.toContain("proto/no-direct-storage");
    expect(await ruleIds(storageCode, "components/ui/X.tsx")).toContain("proto/no-direct-storage");
    expect(await ruleIds(storageCode, "lib/format/x.ts")).toContain("proto/no-direct-storage");
    expect(await ruleIds("export const v = localStorage.getItem('k');\n", "app/x/page.tsx")).toContain("proto/no-direct-storage");
  });

  it("mock／fixtures import：只有 get-repos 與 lib/data/mock/** 可以", async () => {
    const code = "import { courses } from '@/fixtures/catalog/courses';\nexport { courses };\n";
    const mock = "import { createMockRepos } from '@/lib/data/mock';\nexport { createMockRepos };\n";
    expect(await ruleIds(code, "app/(public)/page.tsx")).toContain("no-restricted-imports");
    expect(await ruleIds(mock, "components/domain/X.tsx")).toContain("no-restricted-imports");
    expect(await ruleIds(mock, "lib/rules/x.ts")).toContain("no-restricted-imports");
    expect(await ruleIds(mock, "lib/data/get-repos.ts")).not.toContain("no-restricted-imports");
    expect(await ruleIds(code, "lib/data/mock/index.ts")).not.toContain("no-restricted-imports");
  });

  it("components/ui、domain 不得 import components/prototype；app 可以", async () => {
    const code = "import { PrototypeBanner } from '@/components/prototype/PrototypeBanner';\nexport { PrototypeBanner };\n";
    const rel = "import { PrototypeBanner } from '../prototype/PrototypeBanner';\nexport { PrototypeBanner };\n";
    expect(await ruleIds(code, "components/ui/X.tsx")).toContain("no-restricted-imports");
    expect(await ruleIds(rel, "components/domain/X.tsx")).toContain("no-restricted-imports");
    expect(await ruleIds(code, "app/layout.tsx")).not.toContain("no-restricted-imports");
  });

  it("小字級、焦點環 offset 0、對外 fetch 在應用程式碼報錯", async () => {
    expect(await ruleIds("export const c = 'text-[12px]';\n", "components/ui/X.tsx")).toContain("proto/no-small-text");
    expect(await ruleIds("export const c = 'outline-offset-0';\n", "components/ui/Button.tsx")).toContain("proto/no-focus-offset-zero");
    expect(await ruleIds("export const p = fetch('https://example.com');\n", "app/x/page.tsx")).toContain("proto/no-external-fetch");
  });
});
