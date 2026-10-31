"use client";
import * as Primitive from '@radix-ui/react-dialog';
import type { ReactNode } from 'react';
import { uiCopy } from '@/lib/copy';
import { Button } from './Button';
import { cx } from './cx';
export type DialogProps = {open:boolean;onOpenChange:(open:boolean)=>void;title:string;description?:string;trigger?:ReactNode;children:ReactNode};
export function DialogFrame({open,onOpenChange,title,description,trigger,children,drawer=false}: DialogProps & {drawer?:boolean}) {
 return <Primitive.Root open={open} onOpenChange={onOpenChange}>{trigger && <Primitive.Trigger asChild>{trigger}</Primitive.Trigger>}<Primitive.Portal><Primitive.Overlay className="fixed-dark fixed inset-0 z-[100] bg-overlay"/><Primitive.Content {...(!description ? {"aria-describedby":undefined} : {})} className={cx('fixed z-[101] max-h-[90dvh] overflow-y-auto border border-line bg-surface p-6 text-fg shadow-float',drawer?'inset-y-0 right-0 w-full max-w-lg':'left-1/2 top-1/2 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-lg')}><Primitive.Title className="mb-3 text-xl font-bold">{title}</Primitive.Title>{description && <Primitive.Description className="mb-4 text-fg-muted">{description}</Primitive.Description>}<div className="space-y-4">{children}</div><Primitive.Close asChild><Button className="mt-5" variant="secondary">{uiCopy.close}</Button></Primitive.Close></Primitive.Content></Primitive.Portal></Primitive.Root>;
}
export function Dialog(props: DialogProps) { return <DialogFrame {...props}/>; }
