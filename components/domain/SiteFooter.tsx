import Link from "next/link";
import { Container } from "@/components/ui/Container";
import type { NavItem } from "./SiteHeader";

export function SiteFooter({ companyName, nav, contactEmail, note, year }: {
  companyName: string;
  nav: readonly NavItem[];
  contactEmail: string;
  note: string;
  year: string;
}) {
  const linkClass = "inline-flex min-h-tap items-center";
  return (
    <footer className="mt-16 border-t border-line-subtle bg-surface py-8">
      <Container className="flex flex-col gap-2 text-sm text-fg-muted">
        <p className="font-bold text-fg-strong">{companyName}</p>
        <nav aria-label="頁尾導覽">
          <ul className="flex flex-col sm:flex-row sm:gap-x-6">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} prefetch={item.prefetch} className={linkClass}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <p><a className={linkClass} href={`mailto:${contactEmail}`}>{contactEmail}</a></p>
        <p>{note}</p>
        <p>© {year} {companyName}</p>
      </Container>
    </footer>
  );
}
