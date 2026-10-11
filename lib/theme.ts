/** 主題偏好（設計計畫 §8.11）：cookie（伺服端輸出 data-theme，避免首屏閃爍）＋本機；登出不清除。 */
export const THEME_COOKIE = "proto_theme";
export const THEME_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export type Theme = "dark" | "light";

/** 預設深色（不跟隨系統 prefers-color-scheme，OD-07）。 */
export function parseTheme(value: string | undefined | null): Theme {
  return value === "light" ? "light" : "dark";
}
