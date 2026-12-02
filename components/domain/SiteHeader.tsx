import { Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import type { CompanyImageDTO } from "@/lib/data/types";

export interface NavItem {
  href: string;
  label: string;
  prefetch?: false;
}

export interface HeaderMenuLink extends NavItem {
  testId: string;
}

interface SiteHeaderProps {
  shortName: string;
  logo: CompanyImageDTO;
  nav: readonly NavItem[];
  learningLink: NavItem;
  actions?: ReactNode;
  menuLinks?: HeaderMenuLink[];
  menuExtra?: ReactNode;
}

export function SiteHeader({ shortName, logo, nav, learningLink, actions, menuLinks, menuExtra }: SiteHeaderProps) {
  const linkClass =
    "flex min-h-tap items-center whitespace-nowrap rounded-md px-1.5 text-sm text-fg no-underline transition-colors duration-150 hover:bg-input hover:text-fg-strong xl:px-3 xl:text-base";
  const mobileLinkClass = "flex min-h-tap-lg items-center text-fg-strong no-underline";
  const mobileAccountLinks: (NavItem & { testId?: string })[] = [learningLink, ...(menuLinks ?? [])];
  return (
    <header className="sticky top-0 z-50 border-b border-line-subtle bg-surface">
      <Container className="relative flex h-header items-center gap-3 xl:gap-5">
        <Link href="/" aria-label={logo.alt} className="flex min-h-tap flex-none items-center whitespace-nowrap text-lg font-bold text-fg-strong no-underline">
          <span className="flex items-center gap-2 sm:hidden">
            <span aria-hidden className="inline-block h-6 w-1.5 rounded-xs bg-bar" />
            {shortName}
          </span>
          <span className="fixed-light hidden rounded-md bg-surface px-1.5 sm:inline-flex">
            <Image {...logo} unoptimized className="h-7 w-auto sm:h-8 lg:h-9" />
          </span>
        </Link>
        <nav aria-label="主要導覽" className="ml-auto hidden lg:block">
          <ul className="flex gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} prefetch={item.prefetch} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex flex-none items-center gap-2 lg:ml-0">{actions}</div>
        <details className="group flex-none lg:hidden">
          <summary data-testid="header-menu-toggle" className="flex min-h-tap cursor-pointer whitespace-nowrap list-none items-center gap-1.5 rounded-md border border-line-input px-3 text-sm text-fg-strong [&::-webkit-details-marker]:hidden">
            <Menu aria-hidden size={18} />
            選單
          </summary>
          <nav aria-label="主要導覽（手機）" className="absolute inset-x-0 top-header max-h-[calc(100dvh-var(--header-h))] overflow-y-auto border-b border-line-subtle bg-surface px-4 pb-4 pt-2 shadow-float">
            <ul>
              {nav.filter((item) => item.href !== learningLink.href).map((item) => (
                <li key={item.href} className="border-b border-line-subtle last:border-b-0">
                  <Link href={item.href} prefetch={item.prefetch} className={mobileLinkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-2 border-t border-line pt-2">
              {mobileAccountLinks.map((item) => (
                <li key={item.href} className="border-b border-line-subtle last:border-b-0">
                  <Link href={item.href} data-testid={item.testId} className={mobileLinkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
              {menuExtra ? (
                <li className="border-b border-line-subtle py-2 last:border-b-0">{menuExtra}</li>
              ) : null}
            </ul>
          </nav>
        </details>
      </Container>
    </header>
  );
}
