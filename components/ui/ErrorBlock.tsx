import { uiCopy } from '@/lib/copy';
import { Button } from './Button';
export function ErrorBlock({message,onRetry}: {message:string;onRetry?:()=>void}) { return <div role="alert" className="space-y-4 rounded-lg border border-status-danger-fg p-5"><p className="text-status-danger-fg">{message}</p>{onRetry && <Button onClick={onRetry}>{uiCopy.retry}</Button>}<p className="text-sm text-fg-muted">{uiCopy.contact}</p></div>; }
