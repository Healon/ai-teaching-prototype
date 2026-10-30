export function ProgressBar({value,max,label}: {value:number;max:number;label:string}) {
 const safeMax=Math.max(1,max); const current=Math.min(safeMax,Math.max(0,value));
 return <div><p>{label}：{current}／{safeMax}</p><div role="progressbar" aria-label={label} aria-valuenow={current} aria-valuemin={0} aria-valuemax={safeMax} className="mt-2 h-3 overflow-hidden rounded-pill bg-input"><div className="h-full bg-bar" style={{width:`${current/safeMax*100}%`}}/></div></div>;
}
