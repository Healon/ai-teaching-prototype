import { SectionTitle } from '@/components/ui/SectionTitle';
import { PlaceholderTag } from '@/components/ui/PlaceholderTag';
import { organizerCopy } from '@/lib/copy';
import type { OrganizerInfoDTO } from '@/lib/data/types';
export function OrganizerInfo({ info, note = organizerCopy.note }: { info: OrganizerInfoDTO; note?: string }) {
  return <section aria-labelledby="organizer-title" className="mt-8" data-testid="organizer-info">
    <SectionTitle id="organizer-title">{organizerCopy.title}</SectionTitle>
    <dl className="grid gap-x-4 gap-y-2 rounded-lg border border-line bg-surface p-5 sm:grid-cols-[8rem_1fr]">
      <dt>{organizerCopy.name}</dt><dd>{info.name}</dd>
      <dt>{organizerCopy.email}</dt><dd><a className="inline-flex min-h-tap items-center" href={`mailto:${info.contactEmail}`}>{info.contactEmail}</a></dd>
      <dt>{organizerCopy.address}</dt><dd>{info.address ?? <PlaceholderTag/>}</dd>
      <dt>{organizerCopy.hours}</dt><dd>{info.serviceHours ?? <PlaceholderTag/>}</dd>
      <dt>{organizerCopy.taxId}</dt><dd>{info.taxId ?? <PlaceholderTag/>}</dd>
      <dt>{organizerCopy.phone}</dt><dd>{info.phone ?? <PlaceholderTag/>}</dd>
    </dl>
    <p className="mt-2 text-sm text-fg-muted">{note}</p>
  </section>;
}
