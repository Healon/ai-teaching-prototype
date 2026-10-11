/**
 * 唯一入口：容器（page／layout）只經 getRepos(ctx) 取得資料。
 * 只有本檔與 lib/data/mock/** 可以 import mock 實作與 fixtures（ESLint no-restricted-imports）。
 */
import { createMockRepos } from "./mock";
import type { Repos } from "./repos";
import type { RequestCtx } from "./types";

export function getRepos(_ctx: RequestCtx): Repos {
  return createMockRepos();
}
