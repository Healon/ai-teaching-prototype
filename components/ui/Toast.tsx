"use client";
import * as Primitive from '@radix-ui/react-toast';
import type { ReactNode } from 'react';
import { uiCopy } from '@/lib/copy';
import { Button } from './Button';
import { toneClasses } from './Alert';
import { cx } from './cx';
export function ToastProvider({children}: {children:ReactNode}) { return <Primitive.Provider duration={7000}>{children}<Primitive.Viewport className="fixed bottom-4 right-4 z-[120] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3"/></Primitive.Provider>; }
export function Toast({open,onOpenChange,title,description,tone='info'}: {open:boolean;onOpenChange:(open:boolean)=>void;title:string;description?:string;tone?:keyof typeof toneClasses}) { return <Primitive.Root open={open} onOpenChange={onOpenChange} duration={7000} className={cx('rounded-md border border-current p-4 shadow-float',toneClasses[tone])}><Primitive.Title className="font-bold">{title}</Primitive.Title>{description && <Primitive.Description>{description}</Primitive.Description>}<Primitive.Close asChild><Button variant="secondary" className="mt-2">{uiCopy.close}</Button></Primitive.Close></Primitive.Root>; }
