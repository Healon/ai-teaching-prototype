import type { InputHTMLAttributes, ReactNode } from 'react';
export function Radio({label,...props}: Omit<InputHTMLAttributes<HTMLInputElement>,'type'> & {label:ReactNode}) {
 return <label className="flex min-h-tap cursor-pointer items-center gap-3 text-base"><input {...props} type="radio" className="h-tap w-tap shrink-0 accent-cta"/><span>{label}</span></label>;
}
