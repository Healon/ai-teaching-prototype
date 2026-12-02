import { serviceOrderCopy as copy } from "@/lib/copy/service-order";
import { HomeSteps } from "./HomeSteps";
import { PurchaseSteps, type StepState } from "./PurchaseSteps";

export function ServiceSteps({ states }: { states?: readonly StepState[] } = {}) {
  if (!states) return <HomeSteps label={copy.stepsLabel} steps={copy.steps} testId="service-steps-list" prettyDetails />;
  return (
    <PurchaseSteps
      label={copy.progressLabel}
      steps={copy.steps.map((step, i) => ({ ...step, state: states[i]! }))}
      prettyDetails
    />
  );
}
