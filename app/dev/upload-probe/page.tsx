import { Container } from "@/components/ui/Container";

// TODO(PM3)：HEIC 實機探測（只讀檔名、類型、大小，不存內容）。
export default function DevUploadProbePlaceholder() {
  return (
    <Container className="py-12">
      <h1 className="mb-3 text-2xl font-bold">HEIC 實機探測（佔位）</h1>
      <p>PM3 實作。</p>
    </Container>
  );
}
