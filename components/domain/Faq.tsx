import { ChevronDown } from "lucide-react";

/** 常見問題：原生 details／summary（不依賴 JS，鍵盤可操作）。 */
export function Faq({ items }: { items: Array<{ q: string; a: string }> }) {
  return (
    <div className="flex flex-col gap-3" data-testid="faq">
      {items.map((item) => (
        <details key={item.q} className="group rounded-lg border border-line-subtle bg-surface">
          <summary className="flex min-h-tap-lg cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-bold text-fg-strong [&::-webkit-details-marker]:hidden">
            {item.q}
            <ChevronDown aria-hidden size={20} className="flex-none transition-transform duration-150 group-open:rotate-180" />
          </summary>
          <p className="px-4 pb-4">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
