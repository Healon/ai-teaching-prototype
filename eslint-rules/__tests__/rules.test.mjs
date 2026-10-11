// 自訂規則單元測試（工作計畫 §4.3）：每一種繞法一個應報錯的案例，以及不應報錯的案例。
import { RuleTester } from "eslint";
import tseslint from "typescript-eslint";
import { afterAll, describe, it } from "vitest";
import proto from "../index.mjs";

RuleTester.describe = describe;
RuleTester.it = it;
RuleTester.itOnly = it.only;
RuleTester.afterAll = afterAll;

const tester = new RuleTester({
  languageOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
    parserOptions: { ecmaFeatures: { jsx: true } },
  },
});
const tsTester = new RuleTester({ languageOptions: { parser: tseslint.parser, parserOptions: { ecmaFeatures: { jsx: true } } } });
// 與實際 config 相同：瀏覽器全域已宣告（localStorage 會解析為 global scope 的隱含變數）
const browserTester = new RuleTester({
  languageOptions: { ecmaVersion: "latest", sourceType: "module", globals: { window: "readonly", localStorage: "readonly", sessionStorage: "readonly" } },
});

const rules = proto.rules;

tester.run("proto/no-direct-time", rules["no-direct-time"], {
  valid: [
    "const now = ctx.now;",
    "formatTaipeiDateTime(ctx.now);",
    "const d = new Intl.NumberFormat('zh-TW').format(1);",
    "price.toLocaleString('en-US');",
    "value.toLocaleDateString('zh-TW', { timeZone: 'Asia/Taipei' });",
    // 檔內自行宣告的同名區域變數不是全域 Date
    "function f(Date) { return Date; }",
  ],
  invalid: [
    { code: "Date.now();", errors: [{ messageId: "global" }] },
    { code: "new Date();", errors: [{ messageId: "global" }] },
    { code: "Date['now']();", errors: [{ messageId: "global" }] },
    { code: "const w = window; w.Date.now();", errors: [{ messageId: "member" }] },
    { code: "window.Date.now();", errors: [{ messageId: "member" }] },
    { code: "globalThis['Date'].now();", errors: [{ messageId: "member" }] },
    { code: "new Intl.DateTimeFormat('zh-TW').format();", errors: [{ messageId: "member" }] },
    { code: "new Intl['DateTimeFormat']().format();", errors: [{ messageId: "member" }] },
    { code: "const { DateTimeFormat } = Intl;", errors: [{ messageId: "destructure" }] },
    { code: "const { Date: D } = globalThis; D.now();", errors: [{ messageId: "destructure" }] },
    { code: "x.toLocaleString();", errors: [{ messageId: "locale" }] },
    { code: "x.toLocaleDateString();", errors: [{ messageId: "locale" }] },
    { code: "x['toLocaleTimeString']();", errors: [{ messageId: "locale" }] },
    { code: "Temporal.Now.instant();", errors: [{ messageId: "global" }] },
  ],
});

tsTester.run("proto/no-direct-time (TypeScript)", rules["no-direct-time"], {
  valid: [
    // 型別位置的 Date 不是執行期存取
    "function f(d: string): Date | null { return null; }",
  ],
  invalid: [{ code: "const t: number = Date.now();", errors: [{ messageId: "global" }] }],
});

tester.run("proto/no-direct-storage", rules["no-direct-storage"], {
  valid: [
    "import { readJSON } from '@/lib/client-store'; readJSON('k');",
    "const storage = createStore();",
    "function f(localStorage) { return localStorage.getItem('k'); }",
  ],
  invalid: [
    { code: "localStorage.getItem('k');", errors: [{ messageId: "direct" }] },
    { code: "sessionStorage.setItem('k', 'v');", errors: [{ messageId: "direct" }] },
    { code: "window.localStorage.getItem('k');", errors: [{ messageId: "direct" }] },
    { code: "globalThis.localStorage.clear();", errors: [{ messageId: "direct" }] },
    { code: "self.sessionStorage.clear();", errors: [{ messageId: "direct" }] },
    { code: "window['localStorage'].getItem('k');", errors: [{ messageId: "direct" }] },
    { code: "window[`sessionStorage`].getItem('k');", errors: [{ messageId: "direct" }] },
    { code: "const w = window; w.localStorage.getItem('k');", errors: [{ messageId: "direct" }] },
    { code: "const { localStorage: ls } = window; ls.clear();", errors: [{ messageId: "direct" }] },
  ],
});

tester.run("proto/no-small-text", rules["no-small-text"], {
  valid: [
    "const c = 'text-xs text-sm';",
    "const c = 'text-[15px]';",
    "const c = 'text-[0.9375rem]';",
    "const c = 'text-[18px] md:text-[1rem]';",
    "<p className='text-xs'>a</p>",
    "const s = { fontSize: 16 };",
    "const s = { fontSize: '1rem' };",
  ],
  invalid: [
    { code: "const c = 'text-[11px]';", errors: [{ messageId: "small" }] },
    { code: "const c = 'p-2 text-[14px]';", errors: [{ messageId: "small" }] },
    { code: "<p className='md:text-[13px]'>a</p>", errors: [{ messageId: "small" }] },
    { code: "const c = `text-[0.75rem] ${x}`;", errors: [{ messageId: "small" }] },
    { code: "const c = 'text-[0.875rem]';", errors: [{ messageId: "small" }] },
    { code: "const c = 'text-[length:12px]';", errors: [{ messageId: "small" }] },
    { code: "const s = { fontSize: 12 };", errors: [{ messageId: "small" }] },
    { code: "<p style={{ fontSize: '0.8rem' }}>a</p>", errors: [{ messageId: "small" }] },
  ],
});

tester.run("proto/no-focus-offset-zero", rules["no-focus-offset-zero"], {
  valid: [
    "const c = 'outline-offset-2 focus-visible:outline-3';",
    "const c = 'ring-2 ring-offset-2';",
    "const s = { outlineOffset: 2 };",
  ],
  invalid: [
    { code: "<Button className='outline-offset-0'>a</Button>", errors: [{ messageId: "bad" }] },
    { code: "const c = 'focus-visible:ring-inset';", errors: [{ messageId: "bad" }] },
    { code: "const c = 'outline-offset-[0px]';", errors: [{ messageId: "bad" }] },
    { code: "const c = '-outline-offset-2';", errors: [{ messageId: "bad" }] },
    { code: "const s = { outlineOffset: 0 };", errors: [{ messageId: "bad" }] },
  ],
});

tester.run("proto/no-external-fetch", rules["no-external-fetch"], {
  valid: ["fetch('/api/local');", "fetch(`/dev/reset`);", "fetch(url);", "window.fetch('/x');"],
  invalid: [
    { code: "fetch('https://example.com/a');", errors: [{ messageId: "external" }] },
    { code: "fetch('http://example.com');", errors: [{ messageId: "external" }] },
    { code: "fetch(`https://example.com/${id}`);", errors: [{ messageId: "external" }] },
    { code: "window.fetch('//cdn.example.com/x.js');", errors: [{ messageId: "external" }] },
  ],
});

browserTester.run("proto/no-direct-storage（瀏覽器全域已宣告）", rules["no-direct-storage"], {
  valid: ["const x = 1;"],
  invalid: [{ code: "localStorage.getItem('k');", errors: [{ messageId: "direct" }] }],
});
