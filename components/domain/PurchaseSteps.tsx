import { cx } from "@/components/ui/cx";

export type StepState = "done" | "current" | "upcoming";

export interface PurchaseStep {
  title: string;
  detail: string;
  state: StepState;
}

const stateText: Record<StepState, string> = { done: "已完成", current: "目前步驟", upcoming: "未到" };

/** 招牌元素「購買 4 步驟」（設計計畫 §8.1）：真正的順序，才使用編號。純展示、只吃 props。 */
export function PurchaseSteps({ steps, label, stacked = false, prettyDetails = false }: {
  steps: PurchaseStep[];
  label: string;
  stacked?: boolean;
  prettyDetails?: boolean;
}) {
  return (
    <ol aria-label={label} className={cx("grid gap-3", !stacked && "md:grid-cols-4")}>
      {steps.map((step, i) => (
        <li
          key={step.title}
          aria-current={step.state === "current" ? "step" : undefined}
          className={cx(
            "flex gap-3 rounded-lg border bg-surface p-4",
            stacked && "p-3",
            step.state === "current" ? "border-bar" : "border-line-subtle",
          )}
        >
          <span
            aria-hidden
            className={cx(
              "grid size-9 flex-none place-items-center rounded-full font-bold",
              step.state === "upcoming" ? "border border-line-input bg-input text-fg-strong" : "bg-cta text-on-cta",
            )}
          >
            {i + 1}
          </span>
          <span className="flex flex-col">
            <span className="font-bold text-fg-strong">
              <span className="sr-only">第 {i + 1} 步：</span>
              {step.title}
            </span>
            <span className={cx("text-sm text-fg-muted", prettyDetails && "text-pretty")}>{step.detail}</span>
            <span className="sr-only">（{stateText[step.state]}）</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
