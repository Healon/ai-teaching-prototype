import type { ReactNode } from 'react';
export function Accordion({title,children,open}: {title:string;children:ReactNode;open?:boolean}) { return <details open={open} className="rounded-md border border-line"><summary className="flex min-h-tabs cursor-pointer items-center px-4 font-bold">{title}</summary><div className="p-4">{children}</div></details>; }
