/**
 * client store：全站唯一可以碰 localStorage 的模組（ESLint `proto/no-direct-storage`）。
 * 鍵格式：`proto:v1:{identity}:{entity}`；主題偏好不分身分：`proto:v1:prefs:theme`。
 * PM0 只提供基本讀寫與「登出清草稿」骨架；訂單、進度等實體於 PM2～PM5 擴充。
 */
"use client";

import type { ProtoIdentity } from "@/lib/data/types";

const PREFIX = "proto:v1";

export type ThemePreference = "dark" | "light";

export function storage(injected?: Storage): Storage | null {
  if (injected) return injected;
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    // Safari 私密瀏覽等情況可能丟錯：當作無 storage
    return null;
  }
}

export type StorageScope = ProtoIdentity | "service";

export function entityKey(identity: StorageScope, entity: string): string {
  return `${PREFIX}:${identity}:${entity}`;
}

export function readJSON<T>(key: string, injected?: Storage): T | null {
  const raw = storage(injected)?.getItem(key);
  if (raw == null) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function writeJSON(key: string, value: unknown, injected?: Storage): void {
  storage(injected)?.setItem(key, JSON.stringify(value));
  if (!injected && typeof window !== "undefined") window.dispatchEvent(new Event("proto-store-change"));
}

export function removeKey(key: string, injected?: Storage): void {
  storage(injected)?.removeItem(key);
}

/** 列出（並可刪除）符合前綴的鍵；［重設示範資料］與「登出清草稿」用。 */
export function removeKeysWithPrefix(prefix: string, injected?: Storage): number {
  const s = storage(injected);
  if (!s) return 0;
  const keys: string[] = [];
  for (let i = 0; i < s.length; i++) {
    const k = s.key(i);
    if (k?.startsWith(prefix)) keys.push(k);
  }
  for (const k of keys) s.removeItem(k);
  return keys.length;
}

/** 登出這台裝置：清除全部草稿鍵（不清訂單與進度；主題偏好不清，設計計畫 §8.11）。 */
export function clearDraftsOnSignOut(injected?: Storage): number {
  const s = storage(injected);
  if (!s) return 0;
  let n = 0;
  for (let i = s.length - 1; i >= 0; i--) {
    const k = s.key(i);
    if (k?.startsWith(`${PREFIX}:`) && k.includes(":draft:")) {
      s.removeItem(k);
      n++;
    }
  }
  return n;
}

export function clearAllDraftsOnSignOut(local?: Storage, session?: Storage): number {
  let localCount = 0;
  try {
    localCount = clearDraftsOnSignOut(local);
  } catch {
    // Unavailable storage contributes no removals.
  }
  let sessionCount = 0;
  try {
    const s = session ?? (typeof window === "undefined" ? null : window.sessionStorage);
    if (s) {
      for (let i = s.length - 1; i >= 0; i--) {
        const key = s.key(i);
        if (key?.startsWith(`${PREFIX}:checkout-phone:`)) {
          s.removeItem(key);
          sessionCount++;
        }
      }
    }
  } catch {
    sessionCount = 0;
  }
  return localCount + sessionCount;
}

const THEME_KEY = `${PREFIX}:prefs:theme`;

export function loadThemePreference(): ThemePreference | null {
  const v = readJSON<string>(THEME_KEY);
  return v === "light" || v === "dark" ? v : null;
}

export function saveThemePreference(theme: ThemePreference): void {
  writeJSON(THEME_KEY, theme);
}
