// G-01、G-03、G-04、G-09、G-10、G-12：各有故意失敗的測試（對守門腳本餵壞輸入，斷言非 0 結束）。
// （G-02 見 guard-build-env.test.mjs；G-05～G-08 判定函式見 tests/unit/guards.test.ts，實際頁面見 e2e/。）
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { baseEnv, ROOT, run, tmpDir } from "./helpers.mjs";

const bin = (name) => path.join(ROOT, "node_modules/.bin", name);

describe("G-01 原型旗標（next.config）", () => {
  it("PROTOTYPE=0 時 next.config 丟錯（next typegen 載入設定即失敗）", () => {
    const r = run(bin("next"), ["typegen"], { env: baseEnv({ PROTOTYPE: "0", NEXT_TELEMETRY_DISABLED: "1" }) });
    assert.notEqual(r.status, 0);
    assert.match(r.out, /\[G-01\]/);
  });
});

describe("G-03 禁用套件（guard-deps）", () => {
  it("package.json 有 @supabase/supabase-js → 非 0", () => {
    const d = tmpDir();
    writeFileSync(path.join(d, "package.json"), JSON.stringify({ dependencies: { next: "1", "@supabase/supabase-js": "2" } }));
    const r = run("node", ["ci/guard-deps.mjs", "--package", path.join(d, "package.json"), "--lock", path.join(d, "none.json")]);
    assert.notEqual(r.status, 0);
    assert.match(r.out, /@supabase\/supabase-js/);
  });
  it("只在 lockfile 間接出現 stripe → 非 0", () => {
    const d = tmpDir();
    writeFileSync(path.join(d, "package.json"), JSON.stringify({ dependencies: { foo: "1" } }));
    writeFileSync(path.join(d, "lock.json"), JSON.stringify({ packages: { "node_modules/foo/node_modules/stripe": {} } }));
    const r = run("node", ["ci/guard-deps.mjs", "--package", path.join(d, "package.json"), "--lock", path.join(d, "lock.json")]);
    assert.notEqual(r.status, 0);
    assert.match(r.out, /stripe/);
  });
  it("目前 repo 通過", () => {
    assert.equal(run("node", ["ci/guard-deps.mjs"]).status, 0);
  });
});

describe("G-04 禁用環境變數（guard-env）", () => {
  it("process.env 有 SUPABASE_URL → 非 0", () => {
    const d = tmpDir();
    const r = run("node", ["ci/guard-env.mjs", "--dir", d], { env: baseEnv({ SUPABASE_URL: "http://x" }) });
    assert.notEqual(r.status, 0);
    assert.match(r.out, /SUPABASE_URL/);
  });
  it(".env.local 有 RESEND_API_KEY → 非 0", () => {
    const d = tmpDir();
    writeFileSync(path.join(d, ".env.local"), "PROTOTYPE=1\nRESEND_API_KEY=x\n");
    const r = run("node", ["ci/guard-env.mjs", "--dir", d]);
    assert.notEqual(r.status, 0);
    assert.match(r.out, /RESEND_API_KEY/);
  });
  it("NEXT_PUBLIC_SUPABASE_ANON_KEY、STREAM_TOKEN、SMTP_HOST → 非 0", () => {
    const d = tmpDir();
    writeFileSync(path.join(d, ".env"), "NEXT_PUBLIC_SUPABASE_ANON_KEY=x\nexport STREAM_TOKEN=y\nSMTP_HOST=z\n");
    const r = run("node", ["ci/guard-env.mjs", "--dir", d]);
    assert.notEqual(r.status, 0);
    for (const k of ["NEXT_PUBLIC_SUPABASE_ANON_KEY", "STREAM_TOKEN", "SMTP_HOST"]) assert.match(r.out, new RegExp(k));
  });
});

describe("G-09 lint／型別", () => {
  it("ESLint：元件內 window.localStorage 與 Date.now() → 非 0", () => {
    const res = execFileSyncSafe(bin("eslint"), ["--stdin", "--stdin-filename", "components/ui/Bad.tsx"], "export const a = window.localStorage.getItem('k');\nexport const t = Date.now();\n");
    assert.notEqual(res.status, 0);
    assert.match(res.out, /proto\/no-direct-storage/);
    assert.match(res.out, /proto\/no-direct-time/);
  });
  it("tsc：noUncheckedIndexedAccess 下的型別錯誤 → 非 0", () => {
    const d = tmpDir();
    writeFileSync(path.join(d, "bad.ts"), "const a: number[] = [];\nexport const x: number = a[0];\n");
    writeFileSync(path.join(d, "tsconfig.json"), JSON.stringify({ extends: path.join(ROOT, "tsconfig.json"), compilerOptions: { plugins: [], incremental: false }, include: ["bad.ts"] }));
    const r = run(bin("tsc"), ["-p", path.join(d, "tsconfig.json"), "--noEmit"]);
    assert.notEqual(r.status, 0);
    assert.match(r.out, /TS2322/);
  });
});

describe("G-10 對比（ci/contrast）", () => {
  it("tokens.css 的 --text-muted 改成低對比色 → 非 0", () => {
    const d = tmpDir();
    const bad = readFileSync(path.join(ROOT, "styles/tokens.css"), "utf8").replace("--text-muted: #A3A6B4;", "--text-muted: #444444;");
    writeFileSync(path.join(d, "tokens.css"), bad);
    const r = run("python3", ["-I", "ci/contrast/contrast.py", "--check", "--tokens", path.join(d, "tokens.css"), "--out", path.join(d, "t.md")]);
    assert.notEqual(r.status, 0);
    assert.match(r.out, /FAIL/);
  });
});

describe("G-12 匿名（anonymity-grep）", () => {
  function tmpRepo(files) {
    const d = tmpDir("proto-anon-");
    execFileSync("git", ["init", "-q", "-b", "main"], { cwd: d });
    writeFileSync(path.join(d, ".gitignore"), ".env.local\n.anonymity-strings\n");
    for (const [name, text] of Object.entries(files)) writeFileSync(path.join(d, name), text);
    execFileSync("git", ["add", "-f", "."], { cwd: d });
    return d;
  }
  const TOKEN = "Zq9TestOnlyToken";

  it("已追蹤檔案含禁用字串 → 非 0，且輸出不洩漏字串本身", () => {
    const d = tmpRepo({ "a.md": `講師：${TOKEN}\n` });
    const r = run("node", [path.join(ROOT, "ci/anonymity-grep.mjs"), "--cwd", d], { env: baseEnv({ PROTO_FORBIDDEN_STRINGS: `${TOKEN},另一個` }) });
    assert.notEqual(r.status, 0);
    assert.match(r.out, /a\.md（禁用字串 #1）/);
    assert.doesNotMatch(r.out, new RegExp(TOKEN));
  });

  it("未提供字串：只做結構檢查並明確印出；追蹤 .env.local → 非 0", () => {
    const d = tmpRepo({ ".env.local": "PROTO_OWNER_DISPLAY_NAME=x\n" });
    const r = run("node", [path.join(ROOT, "ci/anonymity-grep.mjs"), "--cwd", d], { env: baseEnv({ PROTO_FORBIDDEN_STRINGS: "" }) });
    assert.notEqual(r.status, 0);
    assert.match(r.out, /未提供禁用字串，只做結構檢查/);
    assert.match(r.out, /\.env\.local/);
  });

  it(".env.example 寫了姓名 → 非 0", () => {
    const d = tmpRepo({ ".env.example": "PROTO_INSTRUCTOR_MODE=anonymous\nPROTO_OWNER_DISPLAY_NAME=someone\n" });
    const r = run("node", [path.join(ROOT, "ci/anonymity-grep.mjs"), "--cwd", d], { env: baseEnv({ PROTO_FORBIDDEN_STRINGS: "" }) });
    assert.notEqual(r.status, 0);
    assert.match(r.out, /PROTO_OWNER_DISPLAY_NAME/);
  });

  it("目前 repo 結構檢查通過", () => {
    assert.equal(run("node", ["ci/anonymity-grep.mjs"], { env: baseEnv({ PROTO_FORBIDDEN_STRINGS: "" }) }).status, 0);
  });
});

function execFileSyncSafe(cmd, args, input) {
  try {
    const out = execFileSync(cmd, args, { cwd: ROOT, input, encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] });
    return { status: 0, out };
  } catch (e) {
    return { status: e.status ?? 1, out: `${e.stdout ?? ""}${e.stderr ?? ""}` };
  }
}
