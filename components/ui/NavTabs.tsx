"use client";
import NextLink from 'next/link';
export function NavTabs({label,items,current}: {label:string;items:{href:string;label:string}[];current:string}) { return <nav aria-label={label} className="flex flex-wrap gap-2 border-b border-line">{items.map(item=><NextLink key={item.href} href={item.href} aria-current={current===item.href?'page':undefined} className="inline-flex min-h-tap items-center border-b-[3px] border-transparent px-4 py-2 aria-[current=page]:border-bar aria-[current=page]:font-bold">{item.label}</NextLink>)}</nav>; }
