import type { HTMLAttributes } from "react";
import { cx } from "./cx";

/** 區塊標題：左側紅色色條（--color-indicator，只作裝飾，不承載文字）。 */
export function SectionTitle({ as: Tag = "h2", className, ...rest }: HTMLAttributes<HTMLHeadingElement> & { as?: "h2" | "h3" }) {
  return (
    <Tag
      className={cx("mb-5 border-l-4 border-bar pl-3.5 text-xl font-bold text-fg-strong", className)}
      {...rest}
    />
  );
}
