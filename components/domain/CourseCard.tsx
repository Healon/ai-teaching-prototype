import Link from "next/link";
import { Badge } from "@/components/ui/Badge";

export interface CourseCardProps {
  href: string;
  title: string;
  subtitle: string;
  meta: string;
  priceText: string;
  hasTrailer: boolean;
}

/** 課程卡（列表用）：封面為抽象色塊並標「示範」。純展示、只吃 props。 */
export function CourseCard({ href, title, subtitle, meta, priceText, hasTrailer }: CourseCardProps) {
  return (
    <li data-testid="course-card" className="flex flex-col overflow-hidden rounded-lg border border-line-subtle bg-surface">
      <div
        aria-hidden
        className="fixed-dark relative aspect-video bg-[radial-gradient(70%_100%_at_80%_30%,rgba(227,38,82,.45),transparent_70%),linear-gradient(180deg,#14161A,#000)]"
      >
        <span className="absolute left-3 top-3 rounded-pill border border-line bg-input px-3 py-1 text-xs text-fg-strong">示範</span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h2 className="text-lg font-bold text-fg-strong">
          <Link href={href} className="text-fg-strong no-underline hover:underline">
            {title}
          </Link>
        </h2>
        <p className="text-fg-muted">{subtitle}</p>
        <p className="flex flex-wrap items-center gap-2 text-sm text-fg-muted">
          {meta}
          {hasTrailer ? <Badge tone="info">有試看</Badge> : null}
        </p>
        <p className="mt-auto pt-2 font-digits text-xl font-bold text-fg-strong">{priceText}</p>
      </div>
    </li>
  );
}
