import { Accordion } from "@/components/ui/Accordion";
import type { CompanySectionDTO } from "@/lib/data/types";
import { companyLineText } from "@/lib/format/company";

export function CompanySections({ sections, headingAs: Heading = "h4" }: {
  sections: CompanySectionDTO[];
  headingAs?: "h3" | "h4";
}) {
  return sections.map(({ heading, lines, collapsed }) => {
    const list = (
      <ul className="max-w-measure list-disc space-y-1 ps-5">
        {lines.map((line) => {
          const text = companyLineText(line);
          return <li key={text}>{text}</li>;
        })}
      </ul>
    );
    return collapsed ? (
      <Accordion key={heading} title={heading}>{list}</Accordion>
    ) : (
      <div key={heading}>
        <Heading className="mb-2 font-bold text-fg-strong">{heading}</Heading>
        {list}
      </div>
    );
  });
}
