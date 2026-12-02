"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { CircleCheck, LoaderCircle } from "lucide-react";
import { OrderStatusView } from "@/components/domain/OrderStatusView";
import { PurchaseSteps } from "@/components/domain/PurchaseSteps";
import { ServiceSteps } from "@/components/domain/ServiceSteps";
import { ReportPaymentForm } from "@/components/domain/ReportPaymentForm";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ensureSeeded } from "@/lib/client-store/demo";
import { confirmReport, readReport, readStoredOrder } from "@/lib/client-store/payment-report";
import { courseCopy, orderCopy, reportCopy } from "@/lib/copy";
import { serviceOrderCopy } from "@/lib/copy/service-order";
import { serviceStepStatesFor } from "@/lib/rules/service-order";
import type { OrderDetailDTO, OrderDTO, ProtoIdentity, ReportRecord, SeedBundle } from "@/lib/data/types";
import { formatNtd, formatShortCode, formatTaipeiDate, formatTaipeiDateTime } from "@/lib/format";
import { CONFIRM_SIM_MS, deriveOrderView, stepStatesFor } from "@/lib/rules/payment-report";

type Props = { identity: ProtoIdentity; now: string; seed: SeedBundle; detail: OrderDetailDTO; contactEmail: string; rebuyHref: string; transferSlot: ReactNode };
export function OrderLive({ identity, now, seed, detail, contactEmail, rebuyHref, transferSlot }: Props) {
  const [phase, setPhase] = useState<"loading" | "confirming" | "ready">("loading");
  const [record, setRecord] = useState<ReportRecord | null>(null);
  const [storedOrder, setStoredOrder] = useState<OrderDTO | null>(null);
  const [justConfirmed, setJustConfirmed] = useState(false);
  const [justSubmitted, setJustSubmitted] = useState(false);
  const { order, latestSubmission, evidence, restoredByBankProof, memberNote } = detail;
  const isService = order.kind === "service";
  const reportScope = isService ? "service" : identity;
  useEffect(() => {
    ensureSeeded(identity, seed);
    const r = readReport(reportScope, detail.order.id);
    const s = readStoredOrder(reportScope, detail.order.id);
    let timer: ReturnType<typeof setTimeout> | undefined;
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      if (r?.confirmPending === true) {
        setPhase("confirming");
        timer = setTimeout(() => {
          const c = confirmReport(reportScope, detail.order.id);
          setRecord(c); setStoredOrder(s); setJustConfirmed(true); setPhase("ready");
        }, CONFIRM_SIM_MS);
      } else { setRecord(r); setStoredOrder(s); setPhase("ready"); }
    });
    const refresh = () => {
      const stored = readStoredOrder(reportScope, detail.order.id);
      if (stored?.status === "approved") setStoredOrder(stored);
    };
    if (isService) {
      window.addEventListener("proto-store-change", refresh);
      window.addEventListener("storage", refresh);
    }
    return () => {
      active = false;
      clearTimeout(timer);
      window.removeEventListener("proto-store-change", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, [identity, detail.order.id, isService, reportScope, seed]);

  if (phase !== "ready") return <div data-testid="order-live" data-ready={false}>
    {phase === "loading" ? <p role="status" data-testid="order-loading">{orderCopy.loading}</p>
      : <p role="status" data-testid="order-confirming"><LoaderCircle aria-hidden className="inline motion-safe:animate-spin" />{orderCopy.confirming}</p>}
  </div>;
  const view = deriveOrderView({ order, restoredByBankProof, record, storedStatus: storedOrder?.status ?? null, now });
  const states = isService ? serviceStepStatesFor(view) : stepStatesFor(view);
  const summary = record ? { ...record, fileName: record.evidence.fileName }
    : latestSubmission ? { ...latestSubmission, fileName: evidence?.fileName ?? reportCopy.previousEvidence } : null;
  const formVisible = view === "pending_payment" || view === "needs_correction";
  return <div data-testid="order-live" data-ready={true}>
    <OrderStatusView view={view} order={order} memberNote={memberNote} approvedAt={storedOrder?.status === "approved" ? storedOrder.approvedAt : order.approvedAt} now={now} contactEmail={contactEmail} rebuyHref={rebuyHref} />
    {states ? <div className="mb-8">{isService
      ? <ServiceSteps states={states} />
      : <PurchaseSteps label="購買 4 步驟（示意）" steps={courseCopy.steps.map((s, i) => ({ ...s, state: states[i]! }))} />}</div> : null}
    {formVisible ? <>{transferSlot}<section aria-labelledby="report-title" className="mb-8">
      <SectionTitle id="report-title">{view === "needs_correction" ? reportCopy.correctionTitle : reportCopy.sectionTitle}</SectionTitle>
      <div className="rounded-lg border border-line bg-surface p-5"><ReportPaymentForm mode={view === "needs_correction" ? "correction" : "new"} scope={reportScope} order={order} now={now} contactEmail={contactEmail}
        prefill={view === "needs_correction" && latestSubmission ? { paidOn: latestSubmission.paidOn, amount: String(latestSubmission.amount), last5: latestSubmission.accountLast5 } : null}
        previous={latestSubmission ? { version: latestSubmission.version, evidence: evidence ? { fileName: evidence.fileName, mime: evidence.mime, sizeBytes: evidence.sizeBytes } : { fileName: reportCopy.previousEvidence, mime: "", sizeBytes: 0 } } : null}
        onSubmitted={r => { setRecord(r); setJustSubmitted(true); }} /></div>
    </section></> : null}
    {view === "submitted" ? <SuccessNotice isService={isService} shortCode={order.shortCode} summary={summary} confirmed={justConfirmed} focusOnMount={justSubmitted || justConfirmed} /> : null}
  </div>;
}

function SuccessNotice({ isService, shortCode, summary, confirmed, focusOnMount }: {
  isService: boolean; shortCode: string; summary: { paidOn: string; amount: number; accountLast5: string; fileName: string; submittedAt: string } | null; confirmed: boolean; focusOnMount: boolean;
}) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (focusOnMount) { titleRef.current?.focus(); titleRef.current?.scrollIntoView({ block: "start" }); } }, [focusOnMount]);
  return <section aria-labelledby="report-success-title" data-testid="report-success" className="mb-8 rounded-lg border border-current bg-status-success-bg p-5 text-status-success-fg">
    <h2 ref={titleRef} id="report-success-title" tabIndex={-1} className="mb-2 flex items-center gap-2 text-xl font-bold"><CircleCheck aria-hidden size={22} />{reportCopy.success.title}</h2>
    <p>{(isService ? serviceOrderCopy.reportSuccess : reportCopy.success.body)(formatShortCode(shortCode))}</p>
    <p>{reportCopy.success.keep}</p>
    {confirmed ? <p data-testid="report-confirmed" className="font-bold">{reportCopy.success.confirmed}</p> : null}
    {summary ? <dl data-testid="report-summary" className="mt-3 grid gap-x-4 gap-y-1 sm:grid-cols-[8rem_1fr]">
      <dt>{reportCopy.summary.paidOn}</dt><dd>{formatTaipeiDate(`${summary.paidOn}T12:00:00+08:00`)}</dd>
      <dt>{reportCopy.summary.amount}</dt><dd>{isService ? serviceOrderCopy.amount(formatNtd(summary.amount)) : formatNtd(summary.amount)}</dd>
      <dt>{reportCopy.summary.last5}</dt><dd>{summary.accountLast5}</dd>
      <dt>{reportCopy.summary.file}</dt><dd className="break-all">{summary.fileName}</dd>
      <dt>{reportCopy.summary.at}</dt><dd>{formatTaipeiDateTime(summary.submittedAt)}（台北時間）</dd>
    </dl> : null}
  </section>;
}
