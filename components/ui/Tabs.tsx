"use client";
import * as Primitive from '@radix-ui/react-tabs';
import type { ReactNode } from 'react';
export function Tabs({label,items,defaultValue}: {label:string;items:{value:string;label:string;content:ReactNode}[];defaultValue?:string}) {
 return <Primitive.Root defaultValue={defaultValue ?? items[0]?.value}><Primitive.List aria-label={label} className="mb-4 flex flex-wrap border-b border-line">{items.map(item=><Primitive.Trigger key={item.value} value={item.value} className="min-h-tap border-b-[3px] border-transparent px-4 py-2 text-base data-[state=active]:border-bar data-[state=active]:font-bold">{item.label}</Primitive.Trigger>)}</Primitive.List>{items.map(item=><Primitive.Content key={item.value} value={item.value} className="rounded-md p-3">{item.content}</Primitive.Content>)}</Primitive.Root>;
}
