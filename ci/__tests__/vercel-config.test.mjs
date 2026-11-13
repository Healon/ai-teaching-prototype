import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { it } from "node:test";
import { execFileSync } from "node:child_process";
import { ROOT } from "./helpers.mjs";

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

it("不得追蹤其他平台設定檔", () => {
  const tracked = execFileSync("git", ["ls-files", "-z"], { cwd: ROOT, encoding: "utf8" }).split("\0");
  const forbidden = ["netlify.toml", "_redirects", "wrangler.toml", "wrangler.json", "wrangler.jsonc", "render.yaml", "railway.json", "railway.toml", "fly.toml", "amplify.yml", "app.yaml", "Procfile", "Dockerfile", ".platform.app.yaml"];
  for (const file of tracked) {
    assert.equal(forbidden.includes(file.split("/").at(-1)), false, `不得追蹤其他平台設定檔：${file}`);
  }
});

it("部署設定不內嵌環境、不排程且不導向外部網址", () => {
  const config = JSON.parse(readFileSync(new URL("../../vercel.json", import.meta.url), "utf8"));
  assert.equal(Object.hasOwn(config, "env"), false);
  assert.equal(Object.hasOwn(config.build ?? {}, "env"), false);
  assert.equal(Object.hasOwn(config, "crons"), false);
  for (const key of ["rewrites", "redirects"]) {
    for (const rule of config[key] ?? []) {
      assert.doesNotMatch(rule.destination ?? "", /^http/i, `${key} 不得指向外部網址`);
    }
  }
});

it("noindex 與 robots 不依部署目標分支", () => {
  const nextConfig = readFileSync(new URL("../../next.config.ts", import.meta.url), "utf8");
  assert.match(nextConfig, /X-Robots-Tag/);
  assert.match(nextConfig, /noindex, nofollow/);
  assert.doesNotMatch(nextConfig, /PROTO_DEPLOY_TARGET/);
  const robots = readFileSync(new URL("../../app/robots.ts", import.meta.url), "utf8");
  assert.match(robots, /disallow: "\/"/);
  assert.doesNotMatch(robots, /PROTO_DEPLOY_TARGET/);
});
