// 首頁（docs/plan/HOME_plan.md）。資料只經 getRepos(ctx)；文案在 lib/copy/home.ts。
// 舊 PM0 樣式殼頁已搬到 /dev/shell。metadata 只准設 title（noindex 由 layout 統一處理）。
// H7 合作單位／學員回饋／數字：沒有真實資料，本次不放（HOME_plan Q4）。
import type { Metadata } from "next";
import { Check } from "lucide-react";
import Link from "next/link";
import { CourseCard } from "@/components/domain/CourseCard";
import { Faq } from "@/components/domain/Faq";
import { HeroCourseCard } from "@/components/domain/HeroCourseCard";
import { HomeStickyCta } from "@/components/domain/HomeStickyCta";
import { HomeSteps } from "@/components/domain/HomeSteps";
import { InstructorCard } from "@/components/domain/InstructorCard";
import { OrganizerInfo } from "@/components/domain/OrganizerInfo";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink, buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { getRequestCtx } from "@/lib/auth-proto";
import { authCopy, courseCopy } from "@/lib/copy";
import { homeCopy } from "@/lib/copy/home";
import { getRepos } from "@/lib/data/get-repos";
import { formatNtd } from "@/lib/format";

export const metadata: Metadata = { title: homeCopy.metaTitle };

export default async function HomePage({ searchParams }: { searchParams: Promise<{ signedOut?: string | string[] }> }) {
  const signedOut = (await searchParams).signedOut === "1";
  const ctx = await getRequestCtx();
  const repos = getRepos(ctx);
  const courses = await repos.catalog.listCourses(ctx);
  const cards = await Promise.all(
    courses.map(async (c) => {
      const lessons = await repos.catalog.listLessons(ctx, c.id);
      const minutes = lessons.reduce((n, l) => n + (l.plannedMinutes ?? 0), 0);
      const facts = [
        homeCopy.courses.format,
        `${lessons.length} 個單元`,
        minutes > 0 ? `示意總長約 ${minutes} 分鐘` : null,
        c.durationDays ? `可觀看 ${c.durationDays} 天` : "永久觀看",
      ]
        .filter(Boolean)
        .join("｜");
      return { c, facts };
    }),
  );
  const featured = cards[0] ?? null;
  const slots = [...new Set(courses.flatMap((c) => c.instructors))].sort();
  const company = await repos.company.get(ctx);
  const organizer = await repos.settings.getOrganizerInfo(ctx);

  return (
    <>
      <section
        id="home-hero"
        aria-labelledby="home-title"
        data-testid="home-hero"
        className="fixed-dark border-b border-line-subtle bg-[radial-gradient(60%_90%_at_82%_40%,rgba(227,38,82,.38),transparent_70%),linear-gradient(180deg,#0B0C0D,#000)]"
      >
        <Container className="py-8 md:py-16">
          {signedOut ? (
            <div role="status" data-testid="signed-out-notice" className="mb-4">
              <Alert tone="success">{authCopy.signout.done}</Alert>
            </div>
          ) : null}
          <p className="inline-flex min-h-8 items-center rounded-pill border border-line bg-input px-3.5 text-sm">
            {homeCopy.hero.eyebrow}
          </p>
          <h1 id="home-title" className="mt-4 mb-3 text-2xl font-bold text-fg-strong md:text-4xl">
            {homeCopy.hero.title}
          </h1>
          <p className="max-w-measure md:text-lg">{homeCopy.hero.lead}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/courses" className="w-full sm:w-auto" data-testid="hero-enroll">
              {homeCopy.hero.primaryCta}
            </ButtonLink>
            <ButtonLink href="#contact" variant="secondary" className="w-full sm:w-auto" data-testid="hero-contact">
              {homeCopy.hero.secondaryCta}
            </ButtonLink>
          </div>
          {featured ? (
            <HeroCourseCard
              label={homeCopy.hero.featuredLabel}
              title={featured.c.title}
              subtitle={featured.c.subtitle}
              facts={featured.facts}
              href={`/courses/${featured.c.slug}`}
              linkLabel={homeCopy.hero.featuredLink}
            />
          ) : null}
        </Container>
      </section>

      <Container className="flex flex-col gap-16 py-16 md:gap-24 md:py-24">
        <section aria-labelledby="audience-title" data-testid="home-audience" className="max-w-content">
          <SectionTitle id="audience-title">{homeCopy.audience.title}</SectionTitle>
          <ul className="flex list-disc flex-col gap-3 pl-6 text-lg text-fg-strong">
            {homeCopy.audience.items.map((p) => (
              <li key={p} data-testid="audience-item">
                {p}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="courses-title" data-testid="home-courses">
          <SectionTitle id="courses-title">{homeCopy.courses.title}</SectionTitle>
          <p className="mb-6 text-fg-muted">{homeCopy.courses.lead}</p>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map(({ c, facts }) => (
              <CourseCard
                key={c.id}
                href={`/courses/${c.slug}`}
                title={c.title}
                subtitle={c.subtitle}
                meta={facts}
                priceText={formatNtd(c.price)}
                hasTrailer={c.trailer !== null}
              />
            ))}
          </ul>
          <Link href="/courses" className="mt-4 inline-flex min-h-tap items-center font-bold" data-testid="home-courses-more">
            {homeCopy.courses.more}
          </Link>
        </section>

        <section aria-labelledby="outcomes-title" data-testid="home-outcomes">
          <SectionTitle id="outcomes-title">{homeCopy.outcomes.title}</SectionTitle>
          <p className="mb-6 text-fg-muted">{homeCopy.outcomes.lead}</p>
          <div className="grid gap-10 md:grid-cols-2">
            {courses.map((c) => (
              <div key={c.id} data-testid="outcome-group">
                <h3 className="mb-3 text-lg font-bold text-fg-strong">{c.title}</h3>
                <ul className="flex flex-col gap-2">
                  {c.highlights.map((h) => (
                    <li key={h} data-testid="outcome-item" className="flex gap-2">
                      <Check aria-hidden size={20} className="mt-1 flex-none text-accent" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/courses/${c.slug}#outline`}
                  data-testid="outcome-outline"
                  className="mt-3 inline-flex min-h-tap items-center font-bold"
                >
                  {homeCopy.outcomes.outlineLink}
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="steps-title" data-testid="home-steps">
          <SectionTitle id="steps-title">{homeCopy.steps.title}</SectionTitle>
          <HomeSteps label={homeCopy.steps.label} steps={courseCopy.steps} />
          <p className="mt-4 max-w-content">{homeCopy.steps.afterNote}</p>
          <p className="mt-2 max-w-content text-sm text-fg-muted">{courseCopy.paymentNotice}</p>
        </section>

        <section aria-labelledby="instructors-title" data-testid="home-instructors">
          <SectionTitle id="instructors-title">{homeCopy.instructors.title}</SectionTitle>
          <p className="mb-4 flex flex-wrap items-center gap-2">
            <Badge tone="warning">{homeCopy.instructors.badge}</Badge>
            <span className="text-sm text-fg-muted">{homeCopy.instructors.note}</span>
          </p>
          <ul className="grid gap-3 md:grid-cols-2">
            {slots.map((slot) => {
              const slug = company.instructorSlots[slot];
              const { name, title, summary, photo } = company.teachers[slug];
              return <InstructorCard key={slot} name={name} title={title} bio={summary} photo={photo} href={`/about#${slug}`} />;
            })}
          </ul>
        </section>

        <section aria-labelledby="about-title" data-testid="home-about">
          <SectionTitle id="about-title">{homeCopy.about.title(company.shortName)}</SectionTitle>
          <p className="max-w-measure text-base">{company.teamIntro}</p>
          <div className="mt-2 flex flex-wrap gap-x-6">
            <Link href="/about" prefetch={false} className="inline-flex min-h-tap items-center font-bold">
              {homeCopy.about.companyLink}
            </Link>
            <Link href="/services" prefetch={false} className="inline-flex min-h-tap items-center font-bold">
              {homeCopy.about.servicesLink}
            </Link>
          </div>
        </section>

        <section aria-labelledby="faq-title" data-testid="home-faq" className="max-w-content">
          <SectionTitle id="faq-title">{homeCopy.faq.title}</SectionTitle>
          <Faq items={homeCopy.faq.items} />
        </section>
      </Container>

      <section
        id="contact"
        aria-labelledby="contact-title"
        data-testid="home-contact"
        className="fixed-dark scroll-mt-24 border-y border-line-subtle bg-[linear-gradient(180deg,#0B0C0D,#000)]"
      >
        <Container className="py-16 md:py-24">
          <SectionTitle id="contact-title">{homeCopy.contact.title}</SectionTitle>
          <p className="max-w-measure">{homeCopy.contact.lead}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/courses" className="w-full sm:w-auto" data-testid="contact-enroll">
              {homeCopy.contact.primaryCta}
            </ButtonLink>
            <a
              href={`mailto:${organizer.contactEmail}`}
              className={buttonClasses("secondary", "md", "w-full sm:w-auto")}
              data-testid="contact-mail"
            >
              {homeCopy.contact.secondaryCta}
            </a>
          </div>
        </Container>
      </section>

      <Container className="pb-16">
        <section aria-label={homeCopy.info.label} data-testid="home-info">
          <OrganizerInfo info={organizer} />
        </section>
      </Container>

      <HomeStickyCta
        label={homeCopy.sticky.label}
        primary={{ href: "/courses", text: homeCopy.sticky.primaryCta }}
        secondary={{ href: "#contact", text: homeCopy.sticky.secondaryCta }}
        watchIds={["home-hero", "contact"]}
      />
    </>
  );
}
