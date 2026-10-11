import type { HTMLAttributes } from "react";
import { cx } from "./cx";

/** 區塊標題：左側紅色色條（--color-indicator，只作裝飾，不承載文字）。 */
export function SectionTitle({ className, ...rest }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2
      className={cx("mb-5 border-l-4 border-bar pl-3.5 text-xl font-bold text-fg-strong", className)}
      {...rest}
    />
  );
}
