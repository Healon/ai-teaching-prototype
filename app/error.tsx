"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Container className="py-16">
      <h1 className="mb-3 text-2xl font-bold md:text-3xl">發生錯誤</h1>
      <p className="mb-4">這是原型的示意錯誤頁。請重試。</p>
      <Button onClick={reset}>重試</Button>
    </Container>
  );
}
