import { Container } from "@/components/ui/Container";

// TODO(PM1)：模擬收件匣殼（信件固定淺色版型）。
export default function DevMailboxPlaceholder() {
  return (
    <Container className="py-12">
      <h1 className="mb-3 text-2xl font-bold">模擬收件匣（佔位）</h1>
      <p>PM1 實作。</p>
    </Container>
  );
}
