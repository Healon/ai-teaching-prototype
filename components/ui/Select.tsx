import type { SelectHTMLAttributes } from 'react';
import { fieldClasses } from './TextField';
import { cx } from './cx';
export function Select({id,label,hint,error,className,children,...props}: SelectHTMLAttributes<HTMLSelectElement> & {id:string;label:string;hint?:string;error?:string}) {
 return <div className="space-y-2"><label className="block font-bold" htmlFor={id}>{label}</label><select {...props} id={id} className={cx(fieldClasses,error && 'border-status-danger-fg',className)} aria-invalid={error ? true : undefined} aria-describedby={[hint && `${id}-hint`,error && `${id}-error`].filter(Boolean).join(' ') || undefined}>{children}</select>{hint && <p id={`${id}-hint`} className="text-fg-muted">{hint}</p>}{error && <p id={`${id}-error`} className="text-status-danger-fg"><span aria-hidden="true">⚠ </span>{error}</p>}</div>;
}
