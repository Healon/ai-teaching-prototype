"use client";

import { Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { themeToggle } from "@/lib/copy";
import { loadThemePreference, saveThemePreference } from "@/lib/client-store";
import { THEME_COOKIE, THEME_COOKIE_MAX_AGE, type Theme } from "@/lib/theme";
import { cx } from "./cx";

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.cookie = `${THEME_COOKIE}=${theme}; Path=/; Max-Age=${THEME_COOKIE_MAX_AGE}; SameSite=Lax`;
  saveThemePreference(theme);
}

/**
 * 主題切換：固定標籤「淺色模式」＋aria-pressed（true＝目前為淺色）。設計計畫 §8.11。
 * 初始值由伺服端依 cookie 帶入；cookie 不存在但本機有偏好時，以本機偏好補回 cookie。
 */
export function ThemeToggle({ initialTheme, hasCookie, className }: { initialTheme: Theme; hasCookie: boolean; className?: string }) {
  const [theme, setTheme] = useState<Theme>(initialTheme);

  useEffect(() => {
    if (hasCookie) return;
    const saved = loadThemePreference();
    if (saved && saved !== initialTheme) {
      applyTheme(saved);
      // 外部狀態（本機偏好）同步進 React，只在掛載時執行一次
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTheme(saved);
    }
  }, [hasCookie, initialTheme]);

  const isLight = theme === "light";

  return (
    <button
      type="button"
      aria-pressed={isLight}
      data-testid="theme-toggle"
      onClick={() => {
        const next: Theme = isLight ? "dark" : "light";
        applyTheme(next);
        setTheme(next);
      }}
      className={cx(
        "inline-flex min-h-tap flex-none items-center gap-2 whitespace-nowrap rounded-md border border-line-input px-3 text-sm text-fg-strong",
        "cursor-pointer transition-colors duration-150 hover:bg-input aria-pressed:bg-cta-tint",
        className,
      )}
    >
      <Sun aria-hidden size={18} strokeWidth={2} />
      {themeToggle.label}
    </button>
  );
}
