"use client";
import * as Primitive from '@radix-ui/react-dropdown-menu';
import { Button } from './Button';
import { uiCopy } from '@/lib/copy';
export function Menu({label=uiCopy.more,items}: {label?:string;items:{label:string;onSelect:()=>void;disabled?:boolean}[]}) { return <Primitive.Root modal={false}><Primitive.Trigger asChild><Button variant="secondary">{label}</Button></Primitive.Trigger><Primitive.Portal><Primitive.Content sideOffset={8} className="z-[110] min-w-48 rounded-md border border-line bg-surface p-2 text-fg shadow-float">{items.map(item=><Primitive.Item key={item.label} disabled={item.disabled} onSelect={item.onSelect} className="flex min-h-tap cursor-pointer items-center rounded-sm px-3 text-base data-[highlighted]:bg-input data-[disabled]:text-fg-disabled">{item.label}</Primitive.Item>)}</Primitive.Content></Primitive.Portal></Primitive.Root>; }
