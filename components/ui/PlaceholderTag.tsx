import { PLACEHOLDER_TEXT } from "@/lib/copy";

/** 「佔位，待業主提供」標記：用於尚未取得業主內容的欄位（文字固定，不靠顏色傳達）。 */
export function PlaceholderTag() {
  return (
    <span
      data-testid="placeholder-tag"
      className="inline-flex min-h-7 items-center whitespace-nowrap rounded-pill border border-dashed border-line-input px-2.5 text-xs text-fg-muted"
    >
      {PLACEHOLDER_TEXT}
    </span>
  );
}
