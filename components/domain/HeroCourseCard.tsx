import Link from "next/link";

/** 首屏主打課程卡：文字卡，不放圖片。純展示、只吃 props。 */
export function HeroCourseCard({
  label,
  title,
  subtitle,
  facts,
  href,
  linkLabel,
}: {
  label: string;
  title: string;
  subtitle: string;
  facts: string;
  href: string;
  linkLabel: string;
}) {
  return (
    <div data-testid="hero-course" className="mt-8 max-w-content rounded-lg border border-line bg-input p-4">
      <p className="text-xs text-fg-muted">{label}</p>
      <p className="mt-1 text-lg font-bold text-fg-strong">{title}</p>
      <p>{subtitle}</p>
      <p className="mt-1 text-sm text-fg-muted">{facts}</p>
      <Link href={href} data-testid="hero-course-link" className="mt-2 inline-flex min-h-tap items-center font-bold">
        {linkLabel}
      </Link>
    </div>
  );
}
