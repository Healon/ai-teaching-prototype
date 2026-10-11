"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

/**
 * 回報轉帳（最小示範版）：只有「您轉出帳號的後五碼」。不儲存、不送出任何資料（PM3 補截圖上傳、日期、金額與各狀態）。
 */
export function ReportPaymentForm() {
  const [value, setValue] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");

  return (
    <form
      noValidate
      className="flex flex-col gap-3"
      onSubmit={(e) => {
        e.preventDefault();
        setState(/^\d{5}$/.test(value) ? "done" : "error");
      }}
    >
      <div className="flex flex-col gap-1.5">
        <label htmlFor="last5" className="font-bold text-fg-strong">
          您轉出帳號的後五碼
        </label>
        <p id="last5-hint" className="text-sm text-fg-muted">
          是您付款的帳號，不是上方的收款帳號。
        </p>
        <input
          id="last5"
          name="last5"
          inputMode="numeric"
          autoComplete="off"
          maxLength={5}
          value={value}
          onChange={(e) => {
            setValue(e.target.value.replace(/\D/g, "").slice(0, 5));
            setState("idle");
          }}
          aria-describedby={state === "error" ? "last5-hint last5-error" : "last5-hint"}
          aria-invalid={state === "error" || undefined}
          className="min-h-tap-lg w-full max-w-60 rounded-md border border-line-input bg-input px-3 font-digits text-base tracking-widest text-fg-strong placeholder:text-fg-placeholder"
          placeholder="12345"
        />
        {state === "error" ? (
          <p id="last5-error" role="alert" className="text-status-danger-fg" data-testid="last5-error">
            請輸入 5 位數字。
          </p>
        ) : null}
      </div>
      <div>
        <Button type="submit" data-testid="report-submit">
          送出（示範）
        </Button>
      </div>
      {state === "done" ? (
        <p role="status" className="rounded-md bg-status-success-bg p-3 text-status-success-fg" data-testid="report-done">
          已收到（示範）：原型不會儲存或送出任何資料。正式流程會由管理員人工核對後寄信通知您。
        </p>
      ) : null}
    </form>
  );
}
