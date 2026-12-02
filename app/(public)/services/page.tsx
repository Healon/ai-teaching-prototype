import { ServiceSteps } from "@/components/domain/ServiceSteps";
import type { Metadata } from "next";
import { Hourglass } from "lucide-react";
import Image from "next/image";
import { CompanySections } from "@/components/domain/CompanySections";
import { Alert } from "@/components/ui/Alert";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Link } from "@/components/ui/Link";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { getRequestCtx } from "@/lib/auth-proto";
import { aboutCopy, servicesCopy } from "@/lib/copy/company";
import { getRepos } from "@/lib/data/get-repos";
import type { CompanyContentDTO, CompanyServicesDTO, ServiceCategoryDTO } from "@/lib/data/types";
import { companyLineText } from "@/lib/format/company";

export const metadata: Metadata = { title: servicesCopy.title };

const cardClass = "min-w-0 rounded-lg border border-line bg-surface p-4 md:p-6";
const textLinkClass = "inline-flex min-h-tap items-center text-accent underline underline-offset-4";

function inquiryHref(email: string, service: string) {
  return `mailto:${email}?subject=${encodeURIComponent(servicesCopy.inquirySubject(service))}`;
}

function PendingPrice() {
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-fg-muted">
      <Hourglass aria-hidden size={16} />
      <span className="sr-only">價格</span>{servicesCopy.price}
    </span>
  );
}

function CategoryInquiry({ category, email }: { category: ServiceCategoryDTO; email: string }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-2">
      <a href={inquiryHref(email, category.title)} className={textLinkClass}>{servicesCopy.inquiry[category.id]}</a>
      <p className="break-all text-fg-muted">{email}</p>
    </div>
  );
}

function FeeList({ labels }: { labels: string[] }) {
  return (
    <dl className="max-w-measure divide-y divide-line rounded-md border border-line">
      {labels.map((label) => (
        <div key={label} className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1 px-3 py-2">
          <dt>{label}</dt>
          <dd><PendingPrice /></dd>
        </div>
      ))}
    </dl>
  );
}

function Statistics({ stats, email }: { stats: CompanyServicesDTO["stats"]; email: string }) {
  return (
    <section aria-labelledby={stats.id}>
      <SectionTitle id={stats.id}>{stats.title}</SectionTitle>
      <div className="space-y-5">
        <p className="max-w-measure">{stats.intro}</p>
        <ul className="space-y-3 md:hidden">
          {stats.methods.map(({ code, method, example }) => (
            <li key={code} className={`${cardClass} space-y-2`}>
              <p className="font-bold text-fg-strong">{companyLineText(method)}</p>
              <p>常見案例：{example}</p>
              <PendingPrice />
            </li>
          ))}
        </ul>
        <div className="hidden rounded-lg border border-line bg-surface md:block">
          <table className="w-full text-left">
            <caption className="sr-only">{stats.title}</caption>
            <thead className="text-fg-strong">
              <tr>
                <th scope="col" className="px-4 py-3">統計方法</th>
                <th scope="col" className="px-4 py-3">常見案例</th>
                <th scope="col" className="px-4 py-3">價格</th>
              </tr>
            </thead>
            <tbody>
              {stats.methods.map(({ code, method, example }) => (
                <tr key={code} className="border-t border-line align-top">
                  <th scope="row" className="w-2/5 px-4 py-3 font-bold text-fg-strong">{companyLineText(method)}</th>
                  <td className="px-4 py-3">{example}</td>
                  <td className="px-4 py-3"><PendingPrice /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={`${cardClass} space-y-4`}>
          <h3 className="text-lg font-bold text-fg-strong">專案計價</h3>
          <dl className="max-w-measure divide-y divide-line">
            {stats.projectTiers.map(({ label, description }) => (
              <div key={label} className="py-3 first:pt-0">
                <dt className="font-bold text-fg-strong">{label}</dt>
                <dd className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                  <span>{companyLineText(description)}</span>
                  <PendingPrice />
                </dd>
              </div>
            ))}
          </dl>
          <p className="max-w-measure">{stats.projectTotal}</p>
          <p className="max-w-measure wrap-anywhere">{companyLineText(stats.packageInquiry).replace("{email}", email)}</p>
        </div>
        <CategoryInquiry category={stats} email={email} />
      </div>
    </section>
  );
}

function Coaching({ coaching, email }: { coaching: CompanyServicesDTO["coaching"]; email: string }) {
  return (
    <section aria-labelledby={coaching.id}>
      <SectionTitle id={coaching.id}>{coaching.title}</SectionTitle>
      <div className="space-y-5">
        <dl className="grid gap-4 rounded-lg border border-line bg-surface p-4 md:grid-cols-3 md:p-6">
          {coaching.commonTerms.map(({ label, value }) => (
            <div key={label}>
              <dt className="font-bold text-fg-strong">{label}</dt>
              <dd className="mt-1">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="grid items-start gap-4 lg:grid-cols-2">
          {coaching.items.map((item) => (
            <article key={item.id} className={`${cardClass} space-y-4`}>
              <div>
                <h3 className="text-lg font-bold text-fg-strong">{item.title}</h3>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                  <p>{item.capacity}</p>
                  <PendingPrice />
                </div>
              </div>
              <CompanySections sections={item.sections} />
            </article>
          ))}
        </div>
        <CategoryInquiry category={coaching} email={email} />
      </div>
    </section>
  );
}

function Experts({ experts, teachers, email }: {
  experts: CompanyServicesDTO["experts"];
  teachers: CompanyContentDTO["teachers"];
  email: string;
}) {
  return (
    <section aria-labelledby={experts.id}>
      <SectionTitle id={experts.id}>{experts.title}</SectionTitle>
      <div className="space-y-4">
        {experts.items.map((item) => (
          <article key={item.id} className={`${cardClass} space-y-4`}>
            <div>
              <h3 className="text-lg font-bold text-fg-strong">{item.title}</h3>
              {item.expert && (
                <Link href={`/about#${item.expert.teacherSlug}`}>
                  {item.expert.title}- {teachers[item.expert.teacherSlug].name}
                </Link>
              )}
            </div>
            <CompanySections sections={item.sections} />
            {item.images.length > 0 && (
              <div>
                <h4 className="mb-2 font-bold text-fg-strong">作品展示</h4>
                <ul className="flex flex-wrap gap-3">
                  {item.images.map((work) => (
                    <li key={work.src} className="max-w-full">
                      <Image {...work} unoptimized className="h-auto max-w-full rounded-md" />
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div>
              <h4 className="mb-2 font-bold text-fg-strong">收費</h4>
              <FeeList labels={item.feeLabels} />
            </div>
          </article>
        ))}
        <CategoryInquiry category={experts} email={email} />
      </div>
    </section>
  );
}

export default async function ServicesPage() {
  const ctx = await getRequestCtx();
  const { contactEmail, services, teachers } = await getRepos(ctx).company.get(ctx);
  const { stats, coaching, experts, ltc } = services;

  return (
    <Container className="flex flex-col gap-12 py-10 md:gap-16 md:py-16">
      <div>
        <h1 className="mb-3 text-2xl font-bold text-fg-strong md:text-4xl">{servicesCopy.title}</h1>
        <Alert tone="info">
          {servicesCopy.notice}
          <a href="#how" className="flex min-h-tap w-fit items-center font-bold underline underline-offset-4">{servicesCopy.how}</a>
        </Alert>
        <nav aria-label={servicesCopy.navLabel} className="mt-6 flex flex-wrap gap-2">
          {[stats, coaching, experts, ltc].map(({ id, title }) => (
            <a key={id} href={`#${id}`} className={buttonClasses("secondary", "sm")}>{title}</a>
          ))}
        </nav>
      </div>

      <Statistics stats={stats} email={contactEmail} />
      <Coaching coaching={coaching} email={contactEmail} />
      <Experts experts={experts} teachers={teachers} email={contactEmail} />

      <section aria-labelledby={ltc.id}>
        <SectionTitle id={ltc.id}>{ltc.title}</SectionTitle>
        <div className={`${cardClass} space-y-4`}>
          <CompanySections sections={ltc.item.sections} headingAs="h3" />
          <div>
            <h3 className="mb-2 font-bold text-fg-strong">服務地區</h3>
            <p>{ltc.regions}</p>
          </div>
          <div>
            <h3 className="mb-2 font-bold text-fg-strong">收費</h3>
            <FeeList labels={ltc.item.feeLabels} />
          </div>
        </div>
        <CategoryInquiry category={ltc} email={contactEmail} />
      </section>

      <section aria-labelledby="how">
        <SectionTitle id="how">{servicesCopy.how}</SectionTitle>
        <div className="mb-5"><ServiceSteps /></div>
        <div className={`${cardClass} flex flex-wrap items-center gap-x-5 gap-y-3`}>
          <a href={inquiryHref(contactEmail, servicesCopy.title)} className={buttonClasses()}>{servicesCopy.emailAction}</a>
          <p className="break-all text-fg-muted">{contactEmail}</p>
          <Link href="/about#contact">{aboutCopy.contact}</Link>
        </div>
      </section>
    </Container>
  );
}
