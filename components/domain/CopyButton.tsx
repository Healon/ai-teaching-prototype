'use client';
import { useState } from 'react';
import { Copy } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { orderCopy } from '@/lib/copy';
export function CopyButton({ value, label, testId, absoluteLink = false }: { value: string; label: string; testId: string; absoluteLink?: boolean }) {
  const [msg, setMsg] = useState('');
  async function copy() {
    try {
      if (!navigator.clipboard) throw Error('clipboard unavailable');
      await navigator.clipboard.writeText(absoluteLink ? new URL(value, window.location.origin).href : value);
      setMsg(orderCopy.copied);
    } catch { setMsg(orderCopy.copyFailed); }
  }
  return <span className="inline-flex items-center gap-2"><Button size="sm" variant="secondary" data-testid={testId} data-copy-value={value} onClick={copy}><Copy aria-hidden size={16}/>{label}</Button><span role="status" data-testid={`${testId}-status`} className="text-sm">{msg}</span></span>;
}
