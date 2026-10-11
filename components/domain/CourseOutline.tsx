import { Clock } from "lucide-react";

export interface OutlineLesson {
  id: string;
  position: number;
  title: string;
  /** 示意時長（分鐘）；null 表示不顯示 */
  minutes: number | null;
  note?: string;
}

export interface OutlineChapter {
  title: string;
  lessons: OutlineLesson[];
}

/** 課程大綱：章 → 單元（含示意時長）。純展示、只吃 props。 */
export function CourseOutline({ chapters, totalMinutes }: { chapters: OutlineChapter[]; totalMinutes: number | null }) {
  const lessonCount = chapters.reduce((n, c) => n + c.lessons.length, 0);
  return (
    <div data-testid="outline">
      <p className="mb-4 text-sm text-fg-muted">
        共 {chapters.length} 章、{lessonCount} 個單元{totalMinutes ? `，示意總長約 ${totalMinutes} 分鐘` : ""}
      </p>
      <div className="flex flex-col gap-4">
        {chapters.map((chapter) => (
          <section key={chapter.title} aria-label={chapter.title} className="overflow-hidden rounded-lg border border-line-subtle bg-surface">
            <h3 className="border-b border-line-subtle bg-surface-2 px-4 py-3 text-base font-bold text-fg-strong">{chapter.title}</h3>
            <ol className="divide-y divide-line-subtle">
              {chapter.lessons.map((l) => (
                <li key={l.id} data-testid="outline-lesson" className="flex items-start gap-3 px-4 py-3">
                  <span aria-hidden className="mt-0.5 w-7 flex-none font-digits font-bold text-fg-muted">
                    {l.position}
                  </span>
                  <span className="flex-1">
                    <span className="sr-only">第 {l.position} 單元：</span>
                    <span className="text-fg-strong">{l.title}</span>
                    {l.note ? <span className="mt-1 block text-sm text-status-success-fg">{l.note}</span> : null}
                  </span>
                  {l.minutes ? (
                    <span className="inline-flex flex-none items-center gap-1 whitespace-nowrap text-sm text-fg-muted">
                      <Clock aria-hidden size={16} />
                      <span className="font-digits">{l.minutes}</span> 分鐘
                    </span>
                  ) : null}
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
