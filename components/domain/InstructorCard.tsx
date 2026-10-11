import { UserRound } from "lucide-react";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";

export interface InstructorCardProps {
  /** 顯示名稱（預設匿名：「講師 A」「講師 B」） */
  name: string;
  /** 簡介；null 表示尚無內容 → 顯示佔位標記 */
  bio: string | null;
}

/** 講師卡：無照片、無職稱、無單位（匿名）。純展示、只吃 props。 */
export function InstructorCard({ name, bio }: InstructorCardProps) {
  return (
    <li data-testid="instructor-card" className="flex gap-4 rounded-lg border border-line-subtle bg-surface p-4">
      <span aria-hidden className="grid size-14 flex-none place-items-center rounded-full bg-input text-fg-muted">
        <UserRound size={28} />
      </span>
      <span className="flex flex-col gap-1">
        <span className="text-lg font-bold text-fg-strong">{name}</span>
        {bio ? <span>{bio}</span> : <span className="text-fg-muted">講師簡介尚未提供。</span>}
        {bio ? null : (
          <span>
            <PlaceholderTag />
          </span>
        )}
      </span>
    </li>
  );
}
