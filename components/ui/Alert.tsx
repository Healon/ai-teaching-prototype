import type { ReactNode } from 'react';
import { cx } from './cx';
export const toneClasses = {info:'bg-status-info-bg text-status-info-fg',success:'bg-status-success-bg text-status-success-fg',warning:'bg-status-warning-bg text-status-warning-fg',danger:'bg-status-danger-bg text-status-danger-fg'};
export function Alert({tone='info',children}: {tone?:keyof typeof toneClasses;children:ReactNode}) { return <div role={tone==='danger'?'alert':'status'} className={cx('rounded-md border border-current p-4',toneClasses[tone])}><span aria-hidden="true">{tone==='danger'?'⚠':'ⓘ'} </span>{children}</div>; }
