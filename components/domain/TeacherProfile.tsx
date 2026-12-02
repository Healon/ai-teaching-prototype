import { UserRound } from "lucide-react";
import Image from "next/image";
import { Link } from "@/components/ui/Link";
import type { TeacherDTO } from "@/lib/data/types";
import { CompanySections } from "./CompanySections";

export function TeacherProfile({ teacher, serviceLabel }: { teacher: TeacherDTO; serviceLabel: string }) {
  return (
    <article aria-labelledby={teacher.slug} className="grid grid-cols-[6rem_minmax(0,1fr)] gap-4 rounded-lg border border-line bg-surface p-4 md:grid-cols-[200px_minmax(0,1fr)] md:gap-x-8 md:p-6">
      <div className="flex size-24 items-center justify-center overflow-hidden rounded-lg bg-input text-fg-muted md:row-span-2 md:size-[200px]">
        {teacher.photo ? (
          <Image {...teacher.photo} unoptimized className="size-full object-cover" />
        ) : (
          <UserRound aria-hidden size={44} />
        )}
      </div>
      <div className="self-center md:self-start">
        <h3 id={teacher.slug} className="text-xl font-bold text-fg-strong">{teacher.name}</h3>
        <p className="mt-1 text-fg-muted">{teacher.title}</p>
      </div>
      <div className="col-span-2 min-w-0 space-y-4 md:col-span-1">
        <CompanySections sections={teacher.sections} />
        <Link href="/services#experts">{serviceLabel}</Link>
      </div>
    </article>
  );
}
