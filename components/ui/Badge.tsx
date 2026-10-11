import type { ReactNode } from "react";
import { cx } from "./cx";

export type BadgeTone = "info" | "neutral" | "warning" | "success" | "muted" | "danger";

const tones: Record<BadgeTone, string> = {
  info: "bg-status-info-bg text-status-info-fg",
  neutral: "bg-status-neutral-bg text-status-neutral-fg",
  warning: "bg-status-warning-bg text-status-warning-fg",
  success: "bg-status-success-bg text-status-success-fg",
  muted: "bg-status-muted-bg text-status-muted-fg",
  danger: "bg-status-danger-bg text-status-danger-fg",
};

/** 狀態一律「色＋圖示＋文字」（設計計畫 §8.8）；icon 為裝飾，需 aria-hidden。 */
export function Badge({ tone, icon, children }: { tone: BadgeTone; icon?: ReactNode; children: ReactNode }) {
  return (
    <span
      className={cx(
        "inline-flex min-h-8 items-center gap-1.5 rounded-pill border border-current px-3 text-sm font-bold",
        tones[tone],
      )}
    >
      {icon}
      {children}
    </span>
  );
}
