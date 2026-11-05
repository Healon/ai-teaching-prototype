"use client";

import type { RefObject } from "react";
import { Check, LoaderCircle, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { reportCopy } from "@/lib/copy";
import { formatFileSize } from "@/lib/format";
import { EVIDENCE_ACCEPT, type EvidenceState } from "@/lib/rules/payment-report";

type Props = {
  state: EvidenceState;
  meta: { fileName: string; mime: string; sizeBytes: number } | null;
  problem: "count" | "type" | "empty" | "size" | "failed" | null;
  fieldError: string | null;
  contactEmail: string;
  inputRef: RefObject<HTMLInputElement | null>;
  onSelect: (files: File[]) => void;
  onRemove: () => void;
};

export function EvidenceUpload({ state, meta, problem, fieldError, contactEmail, inputRef, onSelect, onRemove }: Props) {
  const message = problem === "size" ? reportCopy.evidenceProblem.size(formatFileSize(meta?.sizeBytes ?? 0))
    : problem === "failed" ? reportCopy.evidenceProblem.failed(contactEmail)
    : problem ? reportCopy.evidenceProblem[problem] : fieldError;
  return <div data-testid="evidence-field" data-state={state} className={`flex flex-col gap-1.5${state === "error" || fieldError ? " rounded-md border border-status-danger-fg p-3" : ""}`}>
    <label htmlFor="report-evidence" className="font-bold text-fg-strong">{reportCopy.evidenceLabel}</label>
    <p id="report-evidence-hint" className="text-sm text-fg-muted">{reportCopy.evidenceHint}</p>
    <p id="report-evidence-privacy" className="text-sm text-fg-muted">{reportCopy.evidencePrivacy}</p>
    <p className="text-sm text-fg-muted" data-testid="evidence-demo-note">{reportCopy.evidenceDemo}</p>
    <input ref={inputRef} id="report-evidence" data-testid="report-evidence" type="file" accept={EVIDENCE_ACCEPT}
      aria-describedby={`report-evidence-hint report-evidence-privacy${message ? " report-evidence-error" : ""}`}
      aria-invalid={message ? true : undefined} onChange={e => onSelect(Array.from(e.currentTarget.files ?? []))}
      className="min-h-tap-lg w-full rounded-md border border-line-input bg-input p-2 text-base text-fg file:mr-3 file:min-h-tap file:rounded-md file:border-0 file:bg-cta file:px-4 file:font-bold file:text-on-cta" />
    <p data-testid="evidence-status" role="status" className="flex items-center gap-2 text-sm break-all">
      {state === "checking" ? <><LoaderCircle aria-hidden className="motion-safe:animate-spin" />{reportCopy.evidenceChecking}</> : null}
      {state === "uploading" && meta ? <><LoaderCircle aria-hidden className="motion-safe:animate-spin" />{reportCopy.evidenceUploading(formatFileSize(meta.sizeBytes))}</> : null}
      {state === "uploaded" && meta ? <><Check aria-hidden />{reportCopy.evidenceUploaded(meta.fileName, formatFileSize(meta.sizeBytes))}</> : null}
    </p>
    {state === "uploaded" ? <Button variant="ghost" size="sm" data-testid="evidence-remove" onClick={onRemove}>{reportCopy.evidenceRemove}</Button> : null}
    {message ? <p id="report-evidence-error" data-testid="evidence-error" className="text-sm text-status-danger-fg"><TriangleAlert aria-hidden className="inline" />{message}</p> : null}
  </div>;
}
