// 所有課程（最小版）：只列已上架課程，連到課程介紹。搜尋、分類、排序、套餐分頁為 PM6 線框範圍。
import type { Metadata } from "next";
import { CourseCard } from "@/components/domain/CourseCard";
import { Container } from "@/components/ui/Container";
import { getRequestCtx } from "@/lib/auth-proto";
import { getRepos } from "@/lib/data/get-repos";
import { formatNtd } from "@/lib/format";

export const metadata: Metadata = { title: "所有課程（示範）" };

export default async function CoursesPage() {
  const ctx = await getRequestCtx();
  const repos = getRepos(ctx);
  const courses = await repos.catalog.listCourses(ctx);
  const cards = await Promise.all(
    courses.map(async (c) => {
      const lessons = await repos.catalog.listLessons(ctx, c.id);
      return { c, count: lessons.length };
    }),
  );

  return (
    <Container className="py-10">
      <h1 className="mb-2 text-2xl font-bold text-fg-strong md:text-3xl">所有課程</h1>
      <p className="mb-6 text-fg-muted">示範資料：課程內容皆為示意，不是正式開課資訊。</p>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-testid="course-list">
        {cards.map(({ c, count }) => (
          <CourseCard
            key={c.id}
            href={`/courses/${c.slug}`}
            title={c.title}
            subtitle={c.subtitle}
            meta={`${count} 個單元｜${c.durationDays ? `可觀看 ${c.durationDays} 天` : "永久觀看"}`}
            priceText={formatNtd(c.price)}
            hasTrailer={c.trailer !== null}
          />
        ))}
      </ul>
    </Container>
  );
}
