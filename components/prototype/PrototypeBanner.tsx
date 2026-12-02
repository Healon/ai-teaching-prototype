import type { ReactNode } from "react";
import { FlaskConical } from "lucide-react";
import { prototypeBanner } from "@/lib/copy";

/**
 * 原型頁首色帶（G-08）：每頁固定顯示原型標題與提醒文字。
 * 模擬時間固定顯示在色帶右側（同一位置）；非預設時改為「目前為模擬時間：…」並加強調。
 * 正式版不存在本元件。
 */
export function PrototypeBanner({
  identityName,
  simTimeText,
  simTimeIsDefault,
  panel,
}: {
  panel?: ReactNode;
  identityName: string;
  simTimeText: string;
  simTimeIsDefault: boolean;
}) {
  return (
    <div
      role="region"
      aria-label="原型說明"
      data-testid="prototype-banner"
      className="border-b border-line bg-status-neutral-bg text-status-neutral-fg"
    >
      <div className="mx-auto flex w-full max-w-site flex-col gap-x-6 gap-y-1 px-4 py-2 text-sm md:px-6 lg:flex-row lg:items-center">
        <p className="flex flex-wrap items-center gap-x-2 font-bold">
          <span className="inline-flex items-center gap-1 rounded-xs bg-status-warning-bg px-2 text-status-warning-fg">
            <FlaskConical aria-hidden size={16} />
            {prototypeBanner.label}
          </span>
          <span data-testid="banner-headline" className="text-balance">{prototypeBanner.headline}</span>
        </p>
        <p className="text-xs">
          <span data-testid="banner-notice">{prototypeBanner.notice}</span>。{prototypeBanner.singleBrowser}
        </p>
        <dl className="flex flex-wrap gap-x-4 text-xs lg:ml-auto lg:shrink-0 lg:justify-end">
          <div className="flex gap-1">
            <dt className="whitespace-nowrap">{prototypeBanner.identityLabel}：</dt>
            <dd data-testid="banner-identity">{identityName}</dd>
          </div>
          <div className="flex gap-1" data-testid="banner-sim-time" data-default={simTimeIsDefault ? "true" : "false"}>
            {simTimeIsDefault ? (
              <>
                <dt className="whitespace-nowrap">{prototypeBanner.simTimeLabel}：</dt>
                <dd>
                  {simTimeText}
                  {prototypeBanner.simTimeDefaultSuffix}
                </dd>
              </>
            ) : (
              <>
                <dt className="whitespace-nowrap font-bold text-status-warning-fg">{prototypeBanner.simTimeActivePrefix}</dt>
                <dd className="font-bold text-status-warning-fg">{simTimeText}</dd>
              </>
            )}
          </div>
        </dl>
        {panel && <div className="contents lg:block lg:shrink-0">{panel}</div>}
      </div>
    </div>
  );
}
