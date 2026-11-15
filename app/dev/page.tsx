import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = { title: "示範工具（佔位）" };

const tools = [
  { href: "/dev/shell", name: "PM0 樣式殼頁", when: "PM0" },
  { href: "/dev/host", name: "主持人解鎖", when: "PM1" },
  { href: "/dev/components", name: "基礎元件展示", when: "PM1" },
  { href: "/dev/mailbox", name: "模擬收件匣", when: "PM1" },
  { href: "/dev/upload-probe", name: "HEIC 實機探測", when: "PM3" },
];

// 原型專用（正式版不存在）。
export default function DevIndexPage() {
  return (
    <Container className="py-12">
      <h1 className="mb-3 text-2xl font-bold md:text-3xl">示範工具（佔位）</h1>
      <p className="mb-4">以下工具只存在於原型，正式版沒有。</p>
      <ul className="flex flex-col gap-2">
        {tools.map((t) => (
          <li key={t.href}>
            <Link href={t.href}>{t.name}</Link>
            <span className="ml-2 text-sm text-fg-muted">（{t.when} 實作）</span>
          </li>
        ))}
      </ul>
    </Container>
  );
}
