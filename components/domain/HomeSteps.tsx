import { cx } from "@/components/ui/cx";

/** 首頁報名流程：只說明順序，不表示目前進度（與 PurchaseSteps 不同，不輸出狀態文字）。純展示、只吃 props。 */
export function HomeSteps({ label, steps, testId = "home-steps-list", prettyDetails = false }: {
  label: string;
  steps: ReadonlyArray<{ title: string; detail: string }>;
  testId?: string;
  prettyDetails?: boolean;
}) {
  return (
    <ol aria-label={label} data-testid={testId} className="grid gap-3 md:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.title} className="flex gap-3 rounded-lg border border-line-subtle bg-surface p-4">
          <span aria-hidden className="grid size-9 flex-none place-items-center rounded-full bg-cta font-bold text-on-cta">
            {i + 1}
          </span>
          <span className="flex flex-col">
            <span className="font-bold text-fg-strong">
              <span className="sr-only">第 {i + 1} 步：</span>
              {s.title}
            </span>
            <span className={cx("text-sm text-fg-muted", prettyDetails && "text-pretty")}>{s.detail}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
