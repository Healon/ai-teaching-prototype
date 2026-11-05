import { SectionTitle } from '@/components/ui/SectionTitle';
import { PlaceholderTag } from '@/components/ui/PlaceholderTag';
import { organizerCopy } from '@/lib/copy';
import type { OrganizerInfoDTO } from '@/lib/data/types';
export function OrganizerInfo({ info }: { info: OrganizerInfoDTO }) {
  return <section aria-labelledby="organizer-title" className="mt-8" data-testid="organizer-info">
    <SectionTitle id="organizer-title">{organizerCopy.title}</SectionTitle>
    <dl className="grid gap-x-4 gap-y-2 rounded-lg border border-line bg-surface p-5 sm:grid-cols-[8rem_1fr]">
      <dt>{organizerCopy.name}</dt><dd>{info.name}</dd>
      <dt>{organizerCopy.email}</dt><dd><a href={`mailto:${info.contactEmail}`}>{info.contactEmail}</a></dd>
      <dt>{organizerCopy.address}</dt><dd>{info.address ?? <PlaceholderTag/>}</dd>
      <dt>{organizerCopy.hours}</dt><dd>{info.serviceHours ?? <PlaceholderTag/>}</dd>
    </dl>
    <p className="mt-2 text-sm text-fg-muted">{organizerCopy.note}</p>
  </section>;
}
