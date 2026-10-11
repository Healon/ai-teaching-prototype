import { Play } from "lucide-react";

/** 試看影片位置的非播放占位（原型專用；模擬播放器於 PM4）。不是按鈕、不會播放。 */
export function MockVideoPreview({ title }: { title: string }) {
  return (
    <figure data-testid="video-preview" className="m-0">
      <div
        role="img"
        aria-label={`${title}（示範占位，原型不會播放影片）`}
        className="fixed-dark relative grid aspect-video place-items-center overflow-hidden rounded-lg border border-line bg-[radial-gradient(60%_90%_at_50%_50%,rgba(227,38,82,.30),transparent_70%),linear-gradient(180deg,#14161A,#000)]"
      >
        <span aria-hidden className="grid size-16 place-items-center rounded-full border border-line bg-input text-fg-strong">
          <Play size={28} />
        </span>
        <span className="absolute left-3 top-3 rounded-pill border border-line bg-input px-3 py-1 text-xs text-fg-strong">示範</span>
      </div>
      <figcaption className="mt-2 text-sm text-fg-muted">試看：{title}。這裡是影片位置的占位，原型不會播放。</figcaption>
    </figure>
  );
}
