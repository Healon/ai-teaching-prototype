import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SignOutButton } from "@/components/domain/SignOutButton";

export const metadata: Metadata = { title: "我的學習（佔位）" };

// TODO(PM4)：我的學習為 client island（資料在 client store）。
export default function MePlaceholderPage() {
  return (
    <Container className="py-12">
      <h1 className="mb-3 text-2xl font-bold md:text-3xl">我的學習（佔位）</h1>
      <p>會員區殼頁。內容於 PM4 實作。</p>
      <SignOutButton />
    </Container>
  );
}
