import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = { title: "登入（佔位）" };

// PM2 實作登入與示範身分；PM0 只作為 requireMember() 的導向目的地。
export default async function LoginPlaceholderPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return (
    <Container className="py-12">
      <h1 className="mb-3 text-2xl font-bold md:text-3xl">登入（佔位）</h1>
      <p>登入頁於 PM2 實作。</p>
      {next ? (
        <p className="mt-2 text-sm text-fg-muted" data-testid="login-next">
          登入後返回：{next}
        </p>
      ) : null}
    </Container>
  );
}
