import { Play } from "lucide-react";
import type { CourseDTO } from "@/lib/data/types";

/** 原型本機影片預覽；無影片資料時保留非播放占位。 */
export function MockVideoPreview({ title, previewVideo }: { title: string; previewVideo: CourseDTO["previewVideo"] }) {
  if (previewVideo) {
    return (
      <figure data-testid="video-preview" className="m-0">
        <video
          controls
          playsInline
          preload="metadata"
          poster={previewVideo.poster}
          aria-label={previewVideo.label}
          aria-describedby="preview-caption-note"
          width={1668}
          height={1080}
          className="fixed-dark block aspect-[1668/1080] h-auto w-full rounded-lg border border-line bg-black object-contain"
        >
          <source src={previewVideo.src} type="video/mp4" />
          您的瀏覽器不支援 HTML5 影片播放，請使用支援影片播放的瀏覽器。
        </video>
        <figcaption className="mt-2 text-sm text-fg-muted">
          <span className="block">{previewVideo.label}</span>
          <span id="preview-caption-note" className="block">示範影片尚無字幕</span>
        </figcaption>
      </figure>
    );
  }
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
