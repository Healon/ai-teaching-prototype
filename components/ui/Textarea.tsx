import type { TextareaHTMLAttributes } from 'react';
import { fieldClasses } from './TextField';
import { cx } from './cx';
export function Textarea({id,label,hint,error,className,...props}: TextareaHTMLAttributes<HTMLTextAreaElement> & {id:string;label:string;hint?:string;error?:string}) {
 return <div className="space-y-2"><label htmlFor={id} className="block font-bold">{label}</label><textarea {...props} id={id} className={cx(fieldClasses,error && 'border-status-danger-fg',className)} aria-invalid={error ? true : undefined} aria-describedby={[hint && `${id}-hint`,error && `${id}-error`].filter(Boolean).join(' ') || undefined}/>{hint && <p id={`${id}-hint`} className="text-sm text-fg-muted">{hint}</p>}{error && <p id={`${id}-error`} className="text-status-danger-fg"><span aria-hidden="true">⚠ </span>{error}</p>}</div>;
}
