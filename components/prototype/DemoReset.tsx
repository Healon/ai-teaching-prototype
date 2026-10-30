"use client";
import { useEffect,useState } from 'react';
import type { SeedBundle } from '@/lib/data/types';
import { resetDemoData } from '@/lib/client-store/demo';
import { demoPanelCopy as c } from '@/lib/copy';
import { Link } from '@/components/ui/Link';
export function DemoReset({seed}:{seed:SeedBundle}) {
 const [ready,setReady]=useState(false);
 useEffect(()=>{resetDemoData({identity:'guest',seed});Promise.resolve().then(()=>setReady(true));},[seed]);
 return <div data-ready={ready}><p role="status">{ready?c.resetDone:c.resetDescription}</p><Link href="/">{c.home}</Link></div>;
}
