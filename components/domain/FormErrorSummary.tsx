'use client';

import { useEffect, useRef } from 'react';
import { checkoutCopy } from '@/lib/copy';
import type { AuthFieldError } from '@/lib/rules/auth';

export function FormErrorSummary({ errors, formError, idMap }: { errors: AuthFieldError[]; formError?: string; idMap: Partial<Record<AuthFieldError['field'], string>> }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { if (errors.length || formError) ref.current?.focus(); }, [errors, formError]);
  if (!errors.length && !formError) return null;
  return <div ref={ref} role="alert" tabIndex={-1} data-testid="auth-errors" className="mb-6 scroll-mt-24 rounded-lg border border-status-danger-fg bg-status-danger-bg p-5 text-status-danger-fg">
    {errors.length ? <h2 className="mb-2 text-lg font-bold">{checkoutCopy.errorSummary(errors.length)}</h2> : null}
    {formError ? <p>{formError}</p> : null}
    <ul className="list-disc pl-5">{errors.map(item => <li key={item.field}><a href={`#${idMap[item.field]}`} onClick={event => {
      event.preventDefault();
      document.getElementById(idMap[item.field] ?? '')?.focus();
    }}>{item.message}</a></li>)}</ul>
  </div>;
}
