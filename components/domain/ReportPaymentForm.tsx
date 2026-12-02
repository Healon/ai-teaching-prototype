"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { EvidenceUpload } from "@/components/domain/EvidenceUpload";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { DateField } from "@/components/ui/DateField";
import { TextField } from "@/components/ui/TextField";
import { taipeiDate } from "@/lib/clock";
import { clearReportDraft, consumeNextUploadResult, readReport, readReportDraft, saveReport, withReportSubmission, writeReportDraft } from "@/lib/client-store/payment-report";
import { checkoutCopy, reportCopy } from "@/lib/copy";
import type { OrderDTO, ReportRecord } from "@/lib/data/types";
import type { StorageScope } from "@/lib/client-store";
import { serviceOrderCopy } from "@/lib/copy/service-order";
import { formatNtd } from "@/lib/format";
import { amountDiffers, checkEvidenceFiles, normalizeDigits, UPLOAD_CHECK_MS, UPLOAD_SIM_MS, validateReport, type EvidenceState, type ReportField, type ReportFieldError } from "@/lib/rules/payment-report";

type Evidence = {
  state: EvidenceState;
  meta: ReportRecord["evidence"] | null;
  problem: "count" | "type" | "empty" | "size" | "failed" | null;
};
const emptyEvidence: Evidence = { state: "none", meta: null, problem: null };
const idMap: Record<ReportField, string> = { evidence: "report-evidence", paidOn: "report-paid-on", amount: "report-amount", last5: "last5", ack: "report-ack" };
type Props = {
  mode: "new" | "correction";
  scope: StorageScope;
  order: OrderDTO;
  now: string;
  contactEmail: string;
  prefill: { paidOn: string; amount: string; last5: string } | null;
  previous: { version: number; evidence: ReportRecord["evidence"] } | null;
  onSubmitted: (record: ReportRecord) => void;
};

export function ReportPaymentForm({ mode, scope, order, now, contactEmail, prefill, previous, onSubmitted }: Props) {
  const [evidence, setEvidence] = useState<Evidence>(emptyEvidence);
  const [paidOn, setPaidOn] = useState("");
  const [amount, setAmount] = useState("");
  const [last5, setLast5] = useState("");
  const [ack, setAck] = useState(false);
  const [draftReady, setDraftReady] = useState(false);
  const [errors, setErrors] = useState<ReportFieldError[]>([]);
  const [summaryFocus, setSummaryFocus] = useState(0);
  const [interrupted, setInterrupted] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const errorsRef = useRef<HTMLDivElement>(null);
  const interruptedRef = useRef<HTMLDivElement>(null);
  const saveFailedRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bounds = { today: taipeiDate(now), minDate: taipeiDate(order.createdAt) };

  useEffect(() => {
    const draft = mode === "correction" ? prefill : readReportDraft(scope, order.id);
    Promise.resolve().then(() => {
      setPaidOn(draft?.paidOn ?? ""); setAmount(draft?.amount ?? ""); setLast5(draft?.last5 ?? ""); setAck(false); setDraftReady(true);
    });
  }, [mode, scope, order.id, prefill]);
  useEffect(() => {
    if (draftReady) writeReportDraft(scope, order.id, { paidOn, amount, last5 });
  }, [draftReady, scope, order.id, paidOn, amount, last5]);
  useEffect(() => { if (summaryFocus > 0) errorsRef.current?.focus(); }, [summaryFocus]);
  useEffect(() => { if (interrupted) interruptedRef.current?.focus(); }, [interrupted]);
  useEffect(() => { if (saveFailed) saveFailedRef.current?.focus(); }, [saveFailed]);
  useEffect(() => () => { if (timer.current !== null) clearTimeout(timer.current); }, []);

  function clearError(field: ReportField) { setErrors(current => current.some(item => item.field === field) ? current.filter(item => item.field !== field) : current); }
  function clearTimer() { if (timer.current !== null) clearTimeout(timer.current); }
  function onSelect(files: File[]) {
    if (!files.length) return;
    clearTimer(); clearError("evidence");
    const metadata = files.map(file => ({ name: file.name, type: file.type, size: file.size }));
    const file = metadata[0];
    const meta = metadata.length === 1 && file ? { fileName: file.name, mime: file.type, sizeBytes: file.size } : null;
    setEvidence({ state: "checking", meta, problem: null });
    timer.current = setTimeout(() => {
      const check = checkEvidenceFiles(metadata);
      if (!check.ok) {
        setEvidence({ state: "error", meta, problem: check.reason });
        if (inputRef.current) inputRef.current.value = "";
        return;
      }
      setEvidence({ state: "uploading", meta, problem: null });
      timer.current = setTimeout(() => setEvidence({ state: "uploaded", meta, problem: null }), UPLOAD_SIM_MS);
    }, UPLOAD_CHECK_MS);
  }
  function onRemove() { clearTimer(); if (inputRef.current) inputRef.current.value = ""; setEvidence(emptyEvidence); }
  function markInterrupted() { setInterrupted(true); interruptedRef.current?.focus(); }
  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const v = validateReport({ mode, evidenceState: evidence.state, paidOn, amount, last5, ack }, bounds);
    if (!v.ok) { setErrors(v.errors); setSummaryFocus(n => n + 1); return; }
    setErrors([]); setSaveFailed(false);
    try {
      await withReportSubmission(() => {
        let record: ReportRecord;
        if (mode === "correction") {
          record = { orderId: order.id, shortCode: order.shortCode, version: (previous?.version ?? 1) + 1, ...v.value,
            evidence: previous?.evidence ?? { fileName: reportCopy.previousEvidence, mime: "", sizeBytes: 0 }, submittedAt: now, confirmPending: false };
        } else {
          if (readReport(scope, order.id) !== null) { markInterrupted(); return; }
          const outcome = consumeNextUploadResult();
          if (outcome === "fail") {
            setEvidence({ state: "error", meta: null, problem: "failed" });
            if (inputRef.current) { inputRef.current.value = ""; inputRef.current.focus(); }
            return;
          }
          record = { orderId: order.id, shortCode: order.shortCode, version: 1, ...v.value,
            evidence: evidence.meta!, submittedAt: now, confirmPending: outcome === "interrupted" };
        }
        if (!saveReport(scope, order, record)) { setSaveFailed(true); return; }
        clearReportDraft(scope, order.id);
        if (record.confirmPending) markInterrupted();
        else onSubmitted(record);
      });
    } catch {
      setSaveFailed(true);
    }
  }
  const errorFor = (field: ReportField) => errors.find(item => item.field === field)?.message;
  const uploadBusy = mode === "new" && (evidence.state === "checking" || evidence.state === "uploading");

  const due = formatNtd(order.amountDueSnapshot);
  return <form noValidate data-testid="report-form" data-mode={mode} onSubmit={onSubmit} className="flex flex-col gap-4">
    {errors.length ? <div ref={errorsRef} role="alert" tabIndex={-1} data-testid="report-errors" className="rounded-lg border border-status-danger-fg bg-status-danger-bg p-5 text-status-danger-fg">
      <h3 className="mb-2 text-lg font-bold">{checkoutCopy.errorSummary(errors.length)}</h3>
      <ul className="list-disc pl-5">{errors.map(item => <li key={item.field}><a href={`#${idMap[item.field]}`} onClick={event => {
        event.preventDefault(); document.getElementById(idMap[item.field])?.focus();
      }}>{item.message}</a></li>)}</ul>
    </div> : null}
    {mode === "new" ? <EvidenceUpload {...evidence} fieldError={errorFor("evidence") ?? null} contactEmail={contactEmail} inputRef={inputRef} onSelect={onSelect} onRemove={onRemove} />
      : <p data-testid="report-evidence-kept" className="rounded-md bg-surface p-3">{reportCopy.correctionEvidenceKept}</p>}
    <DateField id="report-paid-on" data-testid="report-paid-on" label={reportCopy.paidOnLabel} hint={reportCopy.paidOnHint} error={errorFor("paidOn")} min={bounds.minDate} max={bounds.today} value={paidOn} onChange={e => { setPaidOn(e.target.value); clearError("paidOn"); }} />
    <TextField id="report-amount" data-testid="report-amount" label={reportCopy.amountLabel} hint={reportCopy.amountHint(order.kind === "service" ? serviceOrderCopy.amount(due) : due)} inputMode="numeric" autoComplete="off" error={errorFor("amount")} value={amount} onChange={e => { setAmount(normalizeDigits(e.target.value).slice(0, 7)); clearError("amount"); }} />
    {amountDiffers(amount, order.amountDueSnapshot) ? <p data-testid="amount-mismatch" role="status" className="text-sm text-status-warning-fg">{reportCopy.amountMismatch}</p> : null}
    <div className="flex flex-col gap-1.5">
      <label htmlFor="last5" className="font-bold text-fg-strong">{reportCopy.last5Label}</label>
      <p id="last5-hint" className="text-sm text-fg-muted">{reportCopy.last5Hint}</p>
      <input id="last5" data-testid="report-last5" name="last5" inputMode="numeric" autoComplete="off" maxLength={5} placeholder="12345" value={last5}
        onChange={e => { setLast5(normalizeDigits(e.target.value).slice(0, 5)); clearError("last5"); }}
        aria-describedby={errorFor("last5") ? "last5-hint last5-error" : "last5-hint"} aria-invalid={errorFor("last5") ? true : undefined}
        className="min-h-tap-lg w-full max-w-60 rounded-md border border-line-input bg-input px-3 font-digits text-base tracking-widest text-fg-strong placeholder:text-fg-placeholder" />
      {errorFor("last5") ? <p id="last5-error" data-testid="last5-error" className="text-status-danger-fg">{errorFor("last5")}</p> : null}
    </div>
    <Checkbox id="report-ack" data-testid="report-ack" checked={ack} onChange={e => { setAck(e.target.checked); clearError("ack"); }} aria-describedby={errorFor("ack") ? "report-ack-error" : undefined} label={reportCopy.ackLabel} />
    {errorFor("ack") ? <p id="report-ack-error" data-testid="report-ack-error" className="text-sm text-status-danger-fg">{errorFor("ack")}</p> : null}
    <div><Button type="submit" data-testid="report-submit" {...(uploadBusy ? { "aria-disabled": "true" as const } : {})}>{mode === "new" ? reportCopy.submit : reportCopy.resubmit}</Button></div>
    <p className="text-sm text-fg-muted">{reportCopy.afterSubmit}</p>
    {interrupted ? <div ref={interruptedRef} role="alert" tabIndex={-1} data-testid="report-interrupted" className="rounded-lg border border-current bg-status-warning-bg p-4 text-status-warning-fg">
      <p className="font-bold">{reportCopy.interrupted.title}</p><p>{reportCopy.interrupted.body}</p>
      <Button variant="secondary" data-testid="report-reload" onClick={() => window.location.reload()}>{reportCopy.interrupted.reload}</Button>
    </div> : null}
    {saveFailed ? <div ref={saveFailedRef} role="alert" tabIndex={-1} data-testid="report-save-failed" className="rounded-lg border border-status-danger-fg bg-status-danger-bg p-4 text-status-danger-fg">{reportCopy.saveFailed(contactEmail)}</div> : null}
  </form>;
}
