"use client";
import { useEffect, useState } from 'react';
function DelayedSkeleton() {
  const [visible,setVisible]=useState(false);
  useEffect(()=>{ const timer=setTimeout(()=>setVisible(true),300); return ()=>clearTimeout(timer); },[]);
  return visible ? <div aria-hidden="true" className="h-12 rounded-md bg-input motion-safe:animate-pulse"/> : null;
}
export function Skeleton({loading=true}: {loading?:boolean}) {
  return loading ? <DelayedSkeleton/> : null;
}
