import type { Metadata } from "next";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { TeacherProfile } from "@/components/domain/TeacherProfile";
import { ButtonLink, buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { getRequestCtx } from "@/lib/auth-proto";
import { aboutCopy } from "@/lib/copy/company";
import { getRepos } from "@/lib/data/get-repos";
import { companyLineText } from "@/lib/format/company";

export const metadata: Metadata = { title: aboutCopy.title };

const contents = [
  { id: "story", title: aboutCopy.story },
  { id: "teachers", title: aboutCopy.teachers },
  { id: "contact", title: aboutCopy.contact },
];

export default async function AboutPage() {
  const ctx = await getRequestCtx();
  const company = await getRepos(ctx).company.get(ctx);
  const { desktop, mobile } = company.founderPhoto;
  const [opening, closing] = company.founderStory;
  const contactDetails = [
    { label: aboutCopy.registeredAddress, value: company.registeredAddress },
    { label: "服務時間", value: company.serviceHours },
    { label: "統編", value: company.taxId },
    { label: "電話", value: company.phone },
  ];

  return (
    <Container className="flex flex-col gap-12 py-10 md:gap-16 md:py-16">
      <div>
        <h1 className="mb-3 text-2xl font-bold text-fg-strong md:text-4xl">{aboutCopy.title}</h1>
        <p className="max-w-measure">{company.teamIntro}</p>
        <nav aria-label={aboutCopy.navLabel} className="mt-6 flex flex-wrap gap-2">
          {contents.map(({ id, title }) => (
            <a key={id} href={`#${id}`} className={buttonClasses("secondary", "sm")}>{title}</a>
          ))}
        </nav>
      </div>

      <section aria-labelledby="story">
        <SectionTitle id="story">{aboutCopy.story}</SectionTitle>
        <div className="grid gap-6 md:grid-cols-[280px_minmax(0,1fr)] md:gap-8">
          <figure className="mx-auto w-full max-w-[240px] md:max-w-none">
            <picture className="block">
              <source media="(min-width: 48rem)" srcSet={desktop.src} width={desktop.width} height={desktop.height} />
              <Image {...mobile} unoptimized className="block aspect-[4/5] h-auto w-full rounded-lg object-cover md:aspect-[3/4]" />
            </picture>
            <figcaption className="mt-2 text-center text-sm text-fg-muted">{mobile.alt}</figcaption>
          </figure>
          <div className="max-w-measure space-y-5">
            <p>{companyLineText(opening)}</p>
            <figure className="border-l-4 border-bar pl-4">
              <blockquote className="text-xl font-bold text-fg-strong">『{company.founderQuote}』</blockquote>
              <figcaption className="mt-2 text-sm text-fg-muted">{aboutCopy.quoteCredit(company.founderName)}</figcaption>
            </figure>
            <p>{companyLineText(closing)}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="teachers">
        <SectionTitle id="teachers">{aboutCopy.teachers}</SectionTitle>
        <div className="space-y-4">
          {Object.values(company.teachers).map((teacher) => (
            <TeacherProfile key={teacher.slug} teacher={teacher} serviceLabel={aboutCopy.teacherService(teacher.serviceLink)} />
          ))}
        </div>
      </section>

      <section aria-labelledby="contact">
        <SectionTitle id="contact">{aboutCopy.contact}</SectionTitle>
        <div className="space-y-6 rounded-lg border border-line bg-surface p-4 md:p-6">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <p className="break-all text-xl font-bold text-fg-strong">{company.contactEmail}</p>
            <a href={`mailto:${company.contactEmail}`} className={buttonClasses()}>{aboutCopy.emailAction}</a>
          </div>
          <div className="border-t border-line pt-5">
            <h3 className="mb-2 text-lg font-bold text-fg-strong">上課地點</h3>
            <address className="max-w-measure space-y-1 not-italic">
              <p>{company.address}</p>
              <p>{company.transit}</p>
              <p>{company.classroomNote}</p>
            </address>
            <a href={company.mapUrl} target="_blank" rel="noopener noreferrer" className={buttonClasses("secondary", "sm", "mt-3")}>
              {aboutCopy.mapAction}
              <ExternalLink aria-hidden size={16} />
              <span className="sr-only">{aboutCopy.newWindow}</span>
            </a>
          </div>
          <dl className="space-y-3 border-t border-line pt-5">
            {contactDetails.map(({ label, value }) => (
              <div key={label} className="grid grid-cols-[5rem_minmax(0,1fr)] items-start gap-2">
                <dt className="font-bold text-fg-strong">{label}</dt>
                <dd>{value ?? <PlaceholderTag />}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="flex flex-wrap gap-3 border-t border-line pt-6">
        <ButtonLink href="/services" variant="secondary">{aboutCopy.servicesAction}</ButtonLink>
        <ButtonLink href="/courses" variant="secondary">{aboutCopy.coursesAction}</ButtonLink>
      </div>
    </Container>
  );
}
