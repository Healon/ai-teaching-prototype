import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { serviceQuoteAdminCopy } from "@/lib/copy/service-order";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = { title: "管理後台（佔位）" };

// TODO(PM5)：待辦數與訂單資料為 client island。
export default function AdminHomePlaceholderPage() {
  return (
    <Container className="py-12">
      <h1 className="mb-3 text-2xl font-bold md:text-3xl" data-testid="admin-title">
        管理後台（佔位）
      </h1>
      <p>只有示範管理員看得到本頁。內容於 PM5 實作。</p>
      <ButtonLink href="/admin/quotes" className="mt-5">{serviceQuoteAdminCopy.list}</ButtonLink>
    </Container>
  );
}
