// G-01／G-02 本機版（工作計畫 §5）：(1) 單元測試逐一餵入每種中止條件，並有一個合法本機環境放行；
// (2) 整合測試以錯誤環境實際執行 `npm run build`，斷言非 0 結束碼且輸出含中止訊息。
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { evaluateBuildEnv } from "../guard-build-env.mjs";
import { baseEnv, run } from "./helpers.mjs";

const LOCAL = { PROTOTYPE: "1", PROTO_DEPLOY_TARGET: "local", NEXT_TELEMETRY_DISABLED: "1" };

describe("evaluateBuildEnv（單元）", () => {
  it("合法本機環境：放行", () => {
    assert.deepEqual(evaluateBuildEnv(LOCAL), { ok: true, errors: [] });
    assert.equal(evaluateBuildEnv({ ...LOCAL, NODE_ENV: "production" }).ok, true);
  });

  const cases = [
    ["缺 PROTOTYPE", { ...LOCAL, PROTOTYPE: undefined }, /G-01/],
    ["PROTOTYPE=0", { ...LOCAL, PROTOTYPE: "0" }, /G-01/],
    ["缺 PROTO_DEPLOY_TARGET", { ...LOCAL, PROTO_DEPLOY_TARGET: undefined }, /PROTO_DEPLOY_TARGET/],
    ["PROTO_DEPLOY_TARGET=preview", { ...LOCAL, PROTO_DEPLOY_TARGET: "preview" }, /PROTO_DEPLOY_TARGET/],
    ["VERCEL=1", { ...LOCAL, VERCEL: "1" }, /雲端平台/],
    ["VERCEL_ENV=production", { ...LOCAL, VERCEL_ENV: "production" }, /VERCEL_ENV/],
    ["VERCEL_ENV=preview", { ...LOCAL, VERCEL_ENV: "preview" }, /VERCEL_ENV/],
    ["VERCEL_GIT_COMMIT_SHA", { ...LOCAL, VERCEL_GIT_COMMIT_SHA: "abc" }, /VERCEL_GIT_COMMIT_SHA/],
    ["NODE_ENV=staging", { ...LOCAL, NODE_ENV: "staging" }, /NODE_ENV/],
    ["未關閉遙測", { ...LOCAL, NEXT_TELEMETRY_DISABLED: undefined }, /遙測/],
  ];
  for (const [name, env, re] of cases) {
    it(`中止：${name}`, () => {
      const r = evaluateBuildEnv(env);
      assert.equal(r.ok, false);
      assert.match(r.errors.join("\n"), re);
    });
  }
});

describe("npm run build 以錯誤環境執行會中止（整合）", () => {
  it("VERCEL_ENV=production → 非 0，且在 next build 開始前中止", () => {
    const r = run("npm", ["run", "build"], { env: baseEnv({ VERCEL_ENV: "production" }) });
    assert.notEqual(r.status, 0);
    assert.match(r.out, /guard-build-env：中止建置/);
    assert.doesNotMatch(r.out, /Creating an optimized production build/);
  });

  it("PROTOTYPE=0（缺原型旗標）→ 非 0", () => {
    const r = run("npm", ["run", "build"], { env: baseEnv({ PROTOTYPE: "0" }) });
    assert.notEqual(r.status, 0);
    assert.match(r.out, /\[G-01\]/);
  });

  it("PROTO_DEPLOY_TARGET=vercel → 非 0", () => {
    const r = run("npm", ["run", "build"], { env: baseEnv({ PROTO_DEPLOY_TARGET: "vercel" }) });
    assert.notEqual(r.status, 0);
    assert.match(r.out, /PROTO_DEPLOY_TARGET/);
  });

  it("NODE_ENV=staging → 非 0", () => {
    const r = run("npm", ["run", "build"], { env: baseEnv({ NODE_ENV: "staging" }) });
    assert.notEqual(r.status, 0);
    assert.match(r.out, /NODE_ENV/);
  });
});
