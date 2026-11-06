import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { it } from "node:test";

it("部署設定保留守門、禁止 main，且不內嵌環境值", () => {
  const config = JSON.parse(readFileSync(new URL("../../vercel.json", import.meta.url), "utf8"));
  assert.equal(config.framework, "nextjs");
  assert.equal(config.installCommand, "npm ci");
  assert.equal(config.buildCommand, "node ci/guard-deps.mjs && node ci/guard-env.mjs && npm run build");
  assert.deepEqual(config.regions, ["hnd1"]);
  assert.equal(config.git.deploymentEnabled.main, false);
  assert.equal(Object.hasOwn(config, "env"), false);
  assert.equal(Object.hasOwn(config.build ?? {}, "env"), false);
});
