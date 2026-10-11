// 課程介紹（P1-01，工作計畫 §2.2）：公開內容為伺服端 fixtures（經 getRepos）；購買卡目前只有訪客版本（身分變化於 PM3）。
import { Check, CircleAlert, Clock, ListVideo } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CourseOutline, type OutlineChapter } from "@/components/domain/CourseOutline";
import { Faq } from "@/components/domain/Faq";
import { InstructorCard } from "@/components/domain/InstructorCard";
import { MobilePurchaseBar, PurchaseCard } from "@/components/domain/PurchaseCard";
import { MockVideoPreview } from "@/components/prototype/MockVideoPreview";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { getRequestCtx } from "@/lib/auth-proto";
import { COMPANY_NAME_DEMO, courseCopy } from "@/lib/copy";
import { getRepos } from "@/lib/data/get-repos";
import { formatNtd } from "@/lib/format";
import { instructorLabel } from "@/lib/instructor";
import Link from "next/link";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const ctx = await getRequestCtx();
  const course = await getRepos(ctx).catalog.getCourseBySlug(ctx, slug);
  return { title: course ? `${course.title}（示範課程）` : "找不到課程" };
}

export default async function CourseIntroPage({ params }: { params: Params }) {
  const { slug } = await params;
  const ctx = await getRequestCtx();
  const repos = getRepos(ctx);
  const course = await repos.catalog.getCourseBySlug(ctx, slug);
  if (!course) notFound();
  const lessons = await repos.catalog.listLessons(ctx, course.id);
  const has = (f: (typeof course.placeholderFields)[number]) => course.placeholderFields.includes(f);

  const byId = new Map(lessons.map((l) => [l.id, l]));
  const chapters: OutlineChapter[] = course.chapters.map((c) => ({
    title: c.title,
    lessons: c.lessonIds.flatMap((id) => {
      const l = byId.get(id);
      if (!l) return [];
      return [
        {
          id: l.id,
          position: l.position,
          title: l.title,
          minutes: l.plannedMinutes,
          note: course.trailer && l.position === 1 ? "有公開試看片段" : undefined,
        },
      ];
    }),
  }));
  const totalMinutes = lessons.reduce((n, l) => n + (l.plannedMinutes ?? 0), 0) || null;

  const priceText = formatNtd(course.price);
  const priceAriaLabel = `新台幣 ${course.price.toLocaleString("en-US")} 元`;
  const durationText = course.durationDays
    ? `管理員確認付款並開通後，可觀看 ${course.durationDays} 天`
    : "管理員確認付款並開通後，永久觀看";
  const buyHref = `/checkout/course/${course.id}`;
  const factDuration = course.durationDays ? `可觀看 ${course.durationDays} 天` : "永久觀看";

  const nav = [
    { href: "#intro", label: "課程介紹" },
    { href: "#outline", label: "課程大綱" },
    { href: "#instructors", label: "講師" },
    { href: "#faq", label: "常見問題" },
  ];

  return (
    <>
      <section
        aria-labelledby="course-title"
        data-testid="course-hero"
        className="fixed-dark border-b border-line-subtle bg-[radial-gradient(60%_90%_at_82%_40%,rgba(227,38,82,.38),transparent_70%),linear-gradient(180deg,#0B0C0D,#000)]"
      >
        <Container className="py-10 md:py-14">
          <p className="mb-4 text-sm text-fg-muted">
            <Link href="/courses" className="text-fg no-underline hover:underline">
              所有課程
            </Link>
            <span aria-hidden> / </span>
            <span>{course.title}</span>
          </p>
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex min-h-8 items-center rounded-pill border border-line bg-input px-3.5 text-sm">{course.categoryName}</span>
            {has("category") ? <PlaceholderTag /> : null}
            <span className="inline-flex min-h-8 items-center rounded-pill border border-line-input px-3.5 text-sm font-bold text-fg-strong">示範</span>
          </div>
          <h1 id="course-title" className="mb-2 text-2xl font-bold text-fg-strong md:text-4xl" data-testid="course-title">
            {course.title}
          </h1>
          <p className="mb-3 text-lg text-fg-strong md:text-xl" data-testid="course-subtitle">
            {course.subtitle}
          </p>
          <p className="max-w-measure text-base">{course.summary}</p>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-fg-strong" data-testid="course-facts">
            <li className="inline-flex items-center gap-2">
              <ListVideo aria-hidden size={18} />
              {lessons.length} 個單元
            </li>
            <li className="inline-flex items-center gap-2">
              <Clock aria-hidden size={18} />
              {factDuration}
            </li>
          </ul>
        </Container>
      </section>

      <Container className="pt-6">
        <div
          role="note"
          data-testid="demo-banner"
          className="flex gap-3 rounded-lg border border-status-warning-fg bg-status-warning-bg p-4 text-status-warning-fg"
        >
          <CircleAlert aria-hidden size={22} className="mt-0.5 flex-none" />
          <p>
            <strong>{courseCopy.demoBannerTitle}：</strong>
            {courseCopy.demoBannerBody}
          </p>
        </div>
      </Container>

      <Container className="grid gap-10 pt-8 md:grid-cols-[minmax(0,1fr)_340px] md:items-start">
        <aside aria-label="購買資訊" className="order-first md:sticky md:top-24 md:order-last">
          <PurchaseCard
            priceText={priceText}
            priceAriaLabel={priceAriaLabel}
            durationText={durationText}
            payeeName={COMPANY_NAME_DEMO}
            buyHref={buyHref}
            buyLabel={courseCopy.buy}
            paymentNotice={courseCopy.paymentNotice}
            refundNote={courseCopy.refundNote}
            steps={[...courseCopy.steps]}
            placeholder={has("price") || has("durationDays")}
          />
        </aside>

        <div className="flex min-w-0 flex-col gap-12">
          <nav aria-label="頁內導覽">
            <ul className="flex flex-wrap gap-2">
              {nav.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="inline-flex min-h-tap items-center rounded-pill border border-line-input px-4 text-fg-strong no-underline hover:bg-input"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <section id="intro" aria-labelledby="intro-title" className="scroll-mt-24">
            <SectionTitle id="intro-title">課程介紹</SectionTitle>
            <div className="flex max-w-content flex-col gap-6">
              <p>{course.summary}</p>
              <div>
                <h3 className="mb-3 text-lg font-bold text-fg-strong">您會學到什麼</h3>
                <ul data-testid="highlights" className="flex flex-col gap-3">
                  {course.highlights.map((h) => (
                    <li key={h} className="flex gap-3">
                      <Check aria-hidden size={20} className="mt-1.5 flex-none text-status-success-fg" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-3 flex flex-wrap items-center gap-3 text-lg font-bold text-fg-strong">
                  適合對象
                  {has("audience") ? <PlaceholderTag /> : null}
                </h3>
                <p data-testid="audience">{course.audience}</p>
              </div>
              <p className="text-sm text-fg-muted" data-testid="demo-note">
                {course.demoNote}
              </p>
            </div>
          </section>

          {course.previewVideo || course.trailer ? (
            <section aria-labelledby="trailer-title">
              <SectionTitle id="trailer-title">試看</SectionTitle>
              <MockVideoPreview title={course.trailer?.title ?? course.title} previewVideo={course.previewVideo} />
            </section>
          ) : null}

          <section id="outline" aria-labelledby="outline-title" className="scroll-mt-24">
            <SectionTitle id="outline-title">課程大綱</SectionTitle>
            <p className="mb-4 text-sm text-fg-muted">單元時長為示意值；正式版是否顯示時長尚待規格決定。</p>
            <CourseOutline chapters={chapters} totalMinutes={totalMinutes} />
          </section>

          <section id="instructors" aria-labelledby="instructors-title" className="scroll-mt-24">
            <SectionTitle id="instructors-title">講師</SectionTitle>
            <p className="mb-4 flex flex-wrap items-center gap-2">
              <Badge tone="warning">示意內容</Badge>
              <span className="text-sm text-fg-muted">講師資料為示範，預設匿名；不含照片、職稱與單位。</span>
            </p>
            <ul className="flex flex-col gap-3" data-testid="instructors">
              {course.instructors.map((slot) => (
                <InstructorCard key={slot} name={instructorLabel(slot)} bio={null} />
              ))}
            </ul>
          </section>

          <section id="faq" aria-labelledby="faq-title" className="scroll-mt-24">
            <SectionTitle id="faq-title">常見問題</SectionTitle>
            <Faq items={course.faq} />
            <p className="mt-4 rounded-md border border-line bg-surface p-4" data-testid="refund-section">
              <strong className="text-fg-strong">退款說明：</strong>
              {courseCopy.refundNote}
            </p>
          </section>
        </div>
      </Container>

      <MobilePurchaseBar priceText={priceText} priceAriaLabel={priceAriaLabel} buyHref={buyHref} buyLabel={courseCopy.buy} />
    </>
  );
}
