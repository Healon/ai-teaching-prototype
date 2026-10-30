import type { InputHTMLAttributes, ReactNode } from 'react';
export function Checkbox({label,...props}: Omit<InputHTMLAttributes<HTMLInputElement>,'type'> & {label:ReactNode}) {
 return <label className="flex min-h-tap cursor-pointer items-center gap-3 text-base"><input {...props} type="checkbox" className="h-6 w-6 shrink-0 accent-cta"/><span>{label}</span></label>;
}
