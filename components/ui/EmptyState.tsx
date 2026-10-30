import type { ReactNode } from 'react';
export function EmptyState({title,children}: {title:string;children?:ReactNode}) { return <div className="rounded-lg border border-line p-6 text-center"><p className="font-bold text-fg-strong">{title}</p>{children && <div className="mt-2 text-fg-muted">{children}</div>}</div>; }
