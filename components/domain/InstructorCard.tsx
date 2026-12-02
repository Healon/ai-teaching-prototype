import { UserRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { instructorCardCopy } from "@/lib/copy";
import type { CompanyImageDTO } from "@/lib/data/types";

export interface InstructorCardProps {
  name: string;
  /** 簡介；null 表示尚無內容 → 顯示佔位標記 */
  bio: string | null;
  title?: string;
  photo?: CompanyImageDTO | null;
  href?: string;
}

export function InstructorCard({ name, bio, title, photo, href }: InstructorCardProps) {
  return (
    <li data-testid="instructor-card" className="flex gap-4 rounded-lg border border-line-subtle bg-surface p-4">
      {photo ? (
        <Image {...photo} unoptimized className="size-14 flex-none rounded-full object-cover" />
      ) : (
        <span aria-hidden data-testid="instructor-icon" className="grid size-14 flex-none place-items-center rounded-full bg-input text-fg-muted">
          <UserRound size={28} />
        </span>
      )}
      <div className="flex min-w-0 flex-col gap-1">
        <span className="text-lg font-bold text-fg-strong">{name}</span>
        {title ? <span className="text-fg-muted">{title}</span> : null}
        {bio ? <span className="whitespace-pre-line">{bio}</span> : <span className="text-fg-muted">講師簡介尚未提供。</span>}
        {bio ? null : (
          <span>
            <PlaceholderTag />
          </span>
        )}
        {href ? (
          <Link href={href} prefetch={false} className="inline-flex min-h-tap items-center self-start font-bold">
            {instructorCardCopy.profile}
          </Link>
        ) : null}
      </div>
    </li>
  );
}
