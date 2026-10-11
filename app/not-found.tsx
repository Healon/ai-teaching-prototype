import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="py-16">
      <h1 className="mb-3 text-2xl font-bold md:text-3xl" data-testid="not-found-title">
        找不到這個頁面
      </h1>
      <p className="mb-4">網址可能有誤，或頁面已不存在。</p>
      <Link href="/">回到首頁</Link>
    </Container>
  );
}
