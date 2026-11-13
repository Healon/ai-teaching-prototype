// G-01／G-02 本機版（工作計畫 §5）：(1) 單元測試逐一餵入每種中止條件，並有一個合法本機環境放行；
// (2) 整合測試以錯誤環境實際執行 `npm run build`，斷言非 0 結束碼且輸出含中止訊息。
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { evaluateBuildEnv } from "../guard-build-env.mjs";
import { baseEnv, run } from "./helpers.mjs";
import { ROOT, tmpDir } from "./helpers.mjs";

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

const PREVIEW = {
  ...LOCAL,
  PROTO_DEPLOY_TARGET: "vercel-preview",
  VERCEL: "1",
  VERCEL_ENV: "preview",
  VERCEL_TARGET_ENV: "preview",
  PROTO_INSTRUCTOR_MODE: "anonymous",
  PROTO_HOST_PANEL: "locked",
};

describe("Vercel Preview 嚴格目標", () => {
  it("合法 Preview 與關閉面板：放行", () => {
    assert.deepEqual(evaluateBuildEnv(PREVIEW), { ok: true, errors: [] });
    assert.equal(evaluateBuildEnv({ ...PREVIEW, PROTO_HOST_PANEL: "off" }).ok, true);
  });
  const invalid = [
    ["production", { VERCEL_ENV: "production" }],
    ["缺 VERCEL_ENV", { VERCEL_ENV: undefined }],
    ["缺 VERCEL", { VERCEL: undefined }],
    ["VERCEL 不符", { VERCEL: "0" }],
    ["target production", { VERCEL_TARGET_ENV: "production" }],
    ["缺 target", { VERCEL_TARGET_ENV: undefined }],
    ["本機與平台不符", { PROTO_DEPLOY_TARGET: "local" }],
    ["未知目標", { PROTO_DEPLOY_TARGET: "vercel" }],
    ["open", { PROTO_HOST_PANEL: "open" }],
    ["open 變形", { PROTO_HOST_PANEL: " OPEN " }],
    ["open 混合大小寫", { PROTO_HOST_PANEL: "oPeN" }],
    ["owner", { PROTO_INSTRUCTOR_MODE: "owner" }],
    ["缺匿名設定", { PROTO_INSTRUCTOR_MODE: undefined }],
    ["owner 姓名", { PROTO_OWNER_DISPLAY_NAME: "FAKE_OWNER_NAME" }],
    ["owner 空值仍已設定", { PROTO_OWNER_DISPLAY_NAME: "" }],
    ["其他平台", { NETLIFY: "1" }],
    ["其他平台前綴", { CF_PAGES_BRANCH: "FAKE_BRANCH" }],
    ["舊平台", { NOW_REGION: "FAKE_REGION" }],
    ["缺原型旗標", { PROTOTYPE: undefined }],
    ["遙測未關閉", { NEXT_TELEMETRY_DISABLED: undefined }],
    ["不合法 NODE_ENV", { NODE_ENV: "staging" }],
  ];
  for (const [name, extra] of invalid) {
    it(`中止：${name}`, () => {
      assert.equal(evaluateBuildEnv({ ...PREVIEW, ...extra }).ok, false);
    });
  }
  it("Preview 目標的 production 在 next build 前中止", () => {
    const r = run("npm", ["run", "build"], { env: baseEnv({ ...PREVIEW, VERCEL_ENV: "production" }) });
    assert.notEqual(r.status, 0);
    assert.match(r.out, /guard-build-env：中止建置/);
    assert.doesNotMatch(r.out, /next build|Creating an optimized production build/);
  });
});


const PRODUCTION = {
  ...LOCAL,
  PROTO_DEPLOY_TARGET: "vercel-production",
  VERCEL: "1",
  VERCEL_ENV: "production",
  VERCEL_TARGET_ENV: "production",
  PROTO_INSTRUCTOR_MODE: "anonymous",
  PROTO_HOST_PANEL: "off",
};

describe("Vercel Production 嚴格目標", () => {
  it("合法 Production：放行", () => {
    assert.deepEqual(evaluateBuildEnv(PRODUCTION), { ok: true, errors: [] });
  });
  it("Production 的合法 NODE_ENV：放行", () => {
    assert.equal(evaluateBuildEnv({ ...PRODUCTION, NODE_ENV: "production" }).ok, true);
  });
  it("Production 面板 off 去空白與大小寫：放行", () => {
    assert.equal(evaluateBuildEnv({ ...PRODUCTION, PROTO_HOST_PANEL: " OFF " }).ok, true);
  });

  const invalid = [
    ["缺原型旗標", { PROTOTYPE: undefined }, /G-01.*Production/],
    ["原型旗標不符", { PROTOTYPE: "0" }, /G-01.*Production/],
    ["環境為 Preview", { VERCEL_ENV: "preview" }, /完整的 Production 平台環境/],
    ["缺環境", { VERCEL_ENV: undefined }, /完整的 Production 平台環境/],
    ["缺平台", { VERCEL: undefined }, /完整的 Production 平台環境/],
    ["平台不符", { VERCEL: "0" }, /完整的 Production 平台環境/],
    ["平台目標為 Preview", { VERCEL_TARGET_ENV: "preview" }, /完整的 Production 平台環境/],
    ["缺平台目標", { VERCEL_TARGET_ENV: undefined }, /完整的 Production 平台環境/],
    ["目標大小寫不符", { PROTO_DEPLOY_TARGET: "Vercel-Production" }, /PROTO_DEPLOY_TARGET 必須為 local/],
    ["舊 production 目標", { PROTO_DEPLOY_TARGET: "production" }, /PROTO_DEPLOY_TARGET 必須為 local/],
    ["目標含尾端空白", { PROTO_DEPLOY_TARGET: "vercel-production " }, /PROTO_DEPLOY_TARGET 必須為 local/],
    ["其他平台 NETLIFY", { NETLIFY: "1" }, /Production 不允許其他雲端平台變數/],
    ["其他平台前綴", { CF_PAGES_BRANCH: "FAKE_BRANCH" }, /Production 不允許其他雲端平台變數/],
    ["舊平台", { NOW_REGION: "FAKE_REGION" }, /Production 不允許其他雲端平台變數/],
    ["其他平台 RENDER", { RENDER: "1" }, /Production 不允許其他雲端平台變數/],
    ["講師 owner", { PROTO_INSTRUCTOR_MODE: "owner" }, /Production 必須使用匿名講師模式/],
    ["缺講師模式", { PROTO_INSTRUCTOR_MODE: undefined }, /Production 必須使用匿名講師模式/],
    ["業主姓名", { PROTO_OWNER_DISPLAY_NAME: "FAKE_OWNER_NAME" }, /Production 不得設定業主姓名/],
    ["業主姓名空值仍存在", { PROTO_OWNER_DISPLAY_NAME: "" }, /Production 不得設定業主姓名/],
    ["面板 locked", { PROTO_HOST_PANEL: "locked" }, /Production 面板必須關閉/],
    ["缺面板設定", { PROTO_HOST_PANEL: undefined }, /Production 面板必須關閉/],
    ["面板 open", { PROTO_HOST_PANEL: "open" }, /Production 面板必須關閉/],
    ["面板 open 變形", { PROTO_HOST_PANEL: " OPEN " }, /Production 面板必須關閉/],
    ["主持人代碼", { PROTO_HOST_CODE: "FAKE_CODE" }, /Production 不得設定主持人代碼/],
    ["主持人代碼空值仍存在", { PROTO_HOST_CODE: "" }, /Production 不得設定主持人代碼/],
    ["禁用字串清單", { PROTO_FORBIDDEN_STRINGS: "FAKE_A,FAKE_B" }, /G-12.*Production 不得設定禁用字串清單/],
    ["不合法 NODE_ENV", { NODE_ENV: "staging" }, /Production NODE_ENV 不正常/],
    ["缺遙測設定", { NEXT_TELEMETRY_DISABLED: undefined }, /G-05/],
    ["遙測未關閉", { NEXT_TELEMETRY_DISABLED: "0" }, /G-05/],
    ["Preview 交叉目標", { ...PREVIEW, PROTO_DEPLOY_TARGET: "vercel-production" }, /完整的 Production 平台環境/],
  ];
  for (const [name, extra, keyword] of invalid) {
    it(`Production 中止：${name}`, () => {
      const result = evaluateBuildEnv({ ...PRODUCTION, ...extra });
      assert.equal(result.ok, false);
      const errors = result.errors.join("\n");
      assert.match(errors, keyword);
      if (["PROTO_OWNER_DISPLAY_NAME", "PROTO_HOST_CODE", "PROTO_FORBIDDEN_STRINGS"].some((key) => Object.hasOwn(extra, key))) {
        assert.doesNotMatch(errors, /FAKE_OWNER_NAME|FAKE_CODE|FAKE_A/);
      }
    });
  }

  it("Production 目標的 Preview 在 next build 前中止（整合）", () => {
    const result = run("npm", ["run", "build"], { env: baseEnv({ ...PRODUCTION, VERCEL_ENV: "preview" }) });
    assert.notEqual(result.status, 0);
    assert.match(result.out, /guard-build-env：中止建置/);
    assert.doesNotMatch(result.out, /Creating an optimized production build/);
  });

  it("Production 守門從空目錄執行成功（整合）", () => {
    // 空目錄只隔離環境檔；子程序也只繼承尋找執行檔所需的系統變數。
    // 不繼承 PROTO_FORBIDDEN_STRINGS／PROTO_OWNER_DISPLAY_NAME／PROTO_HOST_CODE、
    // NODE_ENV、其他平台或服務的設定，Production 條件全部由測試明確提供。
    const inherited = baseEnv();
    const env = { PATH: inherited.PATH, SystemRoot: inherited.SystemRoot, ...PRODUCTION };
    const result = run("node", [`${ROOT}/ci/guard-build-env.mjs`], { cwd: tmpDir(), env });
    assert.equal(result.status, 0);
    assert.match(result.out, /目標 vercel-production、面板 off/);
  });
});
