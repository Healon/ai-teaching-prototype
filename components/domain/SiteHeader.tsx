import { Menu } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

export interface NavItem {
  href: string;
  label: string;
}

/** 站台頁首（純展示、只吃 props）：桌機橫向導覽；手機以「選單」展開（不依賴 JS）。 */
export function SiteHeader({ siteName, siteTag, nav, actions }: { siteName: string; siteTag?: string; nav: NavItem[]; actions?: ReactNode }) {
  const linkClass =
    "flex min-h-tap items-center rounded-md px-3.5 text-fg no-underline transition-colors duration-150 hover:bg-input hover:text-fg-strong";
  return (
    <header className="sticky top-0 z-50 border-b border-line-subtle bg-surface">
      <Container className="relative flex h-header items-center gap-3 md:gap-6">
        <Link href="/" className="flex min-h-tap flex-none items-center gap-2 whitespace-nowrap text-lg font-bold text-fg-strong no-underline">
          <span aria-hidden className="inline-block h-6 w-1.5 rounded-xs bg-bar" />
          {siteName}
          {siteTag ? <span className="hidden text-xs font-normal text-fg-muted sm:inline">{siteTag}</span> : null}
        </Link>
        <nav aria-label="主要導覽" className="ml-auto hidden md:block">
          <ul className="flex gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2 md:ml-0">{actions}</div>
        <details className="group flex-none md:hidden">
          <summary className="flex min-h-tap cursor-pointer whitespace-nowrap list-none items-center gap-1.5 rounded-md border border-line-input px-3 text-sm text-fg-strong [&::-webkit-details-marker]:hidden">
            <Menu aria-hidden size={18} />
            選單
          </summary>
          <nav aria-label="主要導覽（手機）" className="absolute inset-x-0 top-header border-b border-line-subtle bg-surface px-4 pb-4 pt-2 shadow-float">
            <ul>
              {nav.map((item) => (
                <li key={item.href} className="border-b border-line-subtle last:border-b-0">
                  <Link href={item.href} className="flex min-h-tap-lg items-center text-fg-strong no-underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </details>
      </Container>
    </header>
  );
}
