import { Container } from "@/components/ui/Container";

export function SiteFooter({ siteName, note }: { siteName: string; note: string }) {
  return (
    <footer className="mt-16 border-t border-line-subtle bg-surface py-8">
      <Container className="flex flex-col gap-1 text-sm text-fg-muted">
        <p className="font-bold text-fg-strong">{siteName}</p>
        <p>{note}</p>
      </Container>
    </footer>
  );
}
