import type { InputHTMLAttributes } from 'react';
import { cx } from './cx';
export const fieldClasses = 'min-h-tap-lg w-full rounded-md border border-line-input bg-input px-3 py-2 text-base text-fg disabled:text-fg-disabled disabled:cursor-not-allowed';
export type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & { id: string; label: string; hint?: string; error?: string };
export function TextField({id,label,hint,error,className,...props}: TextFieldProps) {
  return <div className="space-y-2"><label className="block font-bold" htmlFor={id}>{label}</label><input {...props} id={id} className={cx(fieldClasses,error && 'border-status-danger-fg',className)} aria-invalid={error ? true : undefined} aria-describedby={[hint && `${id}-hint`,error && `${id}-error`].filter(Boolean).join(' ') || undefined}/>{hint && <p id={`${id}-hint`} className="text-sm text-fg-muted">{hint}</p>}{error && <p id={`${id}-error`} className="text-sm text-status-danger-fg"><span aria-hidden="true">⚠ </span>{error}</p>}</div>;
}
