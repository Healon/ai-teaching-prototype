"use client";

import { useActionState, useEffect, useRef } from "react";
import { CopyButton } from "@/components/domain/CopyButton";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Link } from "@/components/ui/Link";
import { TextField, fieldClasses } from "@/components/ui/TextField";
import { withServiceMutation } from "@/lib/client-store/service-order";
import { checkoutCopy, demoPanelCopy } from "@/lib/copy";
import { serviceQuoteAdminCopy as copy } from "@/lib/copy/service-order";
import type { ServiceQuoteField, ServiceQuoteResult } from "@/lib/rules/service-order";

const fieldId = (field: ServiceQuoteField) => `quote-${field}`;
const panelClass = "space-y-5 rounded-lg border border-line bg-surface p-5";

export function ServiceQuoteForm({ groups, minDate, action }: {
  groups: ReadonlyArray<{ id: string; title: string; items: ReadonlyArray<{ id: string; title: string }> }>;
  minDate: string;
  action: (prev: ServiceQuoteResult | null, data: FormData) => Promise<ServiceQuoteResult>;
}) {
  const [state, formAction, pending] = useActionState<ServiceQuoteResult | null, FormData>((previous, data) => withServiceMutation(() => action(previous, data)), null);
  const resultRef = useRef<HTMLDivElement>(null);
  useEffect(() => { if (state) resultRef.current?.focus(); }, [state]);

  if (state?.ok) {
    const path = `/services/order/${state.quote.code}`;
    return (
      <div ref={resultRef} tabIndex={-1} className={panelClass}>
        <Alert tone="success">{copy.created(state.quote.code)}</Alert>
        <p><strong>{copy.quoteLink}：</strong> <Link href={path} className="break-all">{path}</Link></p>
        <CopyButton value={path} label={copy.copyLink} testId="copy-created-quote" absoluteLink />
        <div className="flex flex-wrap gap-x-5"><Link href="/dev/mailbox">{demoPanelCopy.mailbox}</Link><Link href="/admin/quotes">{copy.back}</Link></div>
      </div>
    );
  }
  const errors = state?.errors ?? [];
  const error = (field: ServiceQuoteField) => errors.find(item => item.field === field)?.message;

  return (
    <form action={formAction} onReset={event => event.preventDefault()} onSubmit={event => {
      if (pending) event.preventDefault();
    }} noValidate className={panelClass}>
      {errors.length > 0 && <div ref={resultRef} tabIndex={-1} role="alert" className="rounded-md border border-current bg-status-danger-bg p-4 text-status-danger-fg">
        <h2 className="mb-2 font-bold">{checkoutCopy.errorSummary(errors.length)}</h2>
        <ul className="list-disc pl-5">{errors.map(({ field, message }) => (
          <li key={field}><a href={`#${fieldId(field)}`} className="inline-flex min-h-tap items-center" onClick={event => {
            event.preventDefault();
            document.getElementById(fieldId(field))?.focus();
          }}>{message}</a></li>
        ))}</ul>
      </div>}
      <div className="space-y-2">
        <label htmlFor={fieldId("serviceId")} className="block font-bold">{copy.service}</label>
        <select id={fieldId("serviceId")} name="serviceId" defaultValue="" required className={fieldClasses}
          aria-invalid={Boolean(error("serviceId")) || undefined} aria-describedby={error("serviceId") ? "quote-service-error" : undefined}>
          <option value="">{copy.choose}</option>
          {groups.map(group => <optgroup key={group.id} label={group.title}>
            {group.items.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
          </optgroup>)}
        </select>
        {error("serviceId") && <p id="quote-service-error" className="text-status-danger-fg">{error("serviceId")}</p>}
      </div>
      <TextField id={fieldId("amount")} name="amount" inputMode="numeric" label={copy.amount} hint={copy.amountHint} error={error("amount")} required />
      <div className="space-y-2">
        <label htmlFor={fieldId("scheduleNote")} className="block font-bold">{copy.schedule}</label>
        <textarea id={fieldId("scheduleNote")} name="scheduleNote" required rows={3} className={fieldClasses}
          aria-invalid={Boolean(error("scheduleNote")) || undefined} aria-describedby={error("scheduleNote") ? "quote-schedule-hint quote-schedule-error" : "quote-schedule-hint"} />
        <p id="quote-schedule-hint" className="text-sm text-fg-muted">{copy.scheduleHint}</p>
        {error("scheduleNote") && <p id="quote-schedule-error" className="text-status-danger-fg">{error("scheduleNote")}</p>}
      </div>
      <TextField id={fieldId("buyerEmail")} name="buyerEmail" type="email" label={copy.buyerEmail} hint={copy.emailHint} error={error("buyerEmail")} required />
      <TextField id={fieldId("expiresOn")} name="expiresOn" type="date" min={minDate} label={copy.expiresOn} hint={copy.expiresHint} error={error("expiresOn")} required />
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        <Button type="submit" aria-busy={pending || undefined}>{pending ? checkoutCopy.pending : copy.create}</Button>
        <Link href="/admin/quotes">{copy.cancel}</Link>
      </div>
    </form>
  );
}
