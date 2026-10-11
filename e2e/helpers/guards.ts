// E2E 守門判定的純函式（G-05、G-06、G-08）。E2E 與單元測試共用，單元測試餵壞輸入證明會失敗。
import { prototypeBanner } from "../../lib/copy";

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]", "::1"]);

/** G-05：是否為對外請求（非本機來源）。data:、blob:、about: 視為本機。 */
export function isExternalRequest(url: string): boolean {
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    return false;
  }
  if (["data:", "blob:", "about:", "chrome-extension:"].includes(u.protocol)) return false;
  return !LOCAL_HOSTS.has(u.hostname);
}

/** G-06：回應標頭含 X-Robots-Tag noindex。 */
export function hasNoindexHeader(headers: Record<string, string>): boolean {
  const v = Object.entries(headers).find(([k]) => k.toLowerCase() === "x-robots-tag")?.[1] ?? "";
  return /\bnoindex\b/i.test(v) && /\bnofollow\b/i.test(v);
}

/** G-08：頁面文字含原型標示（使用者指示文字＋工作計畫色帶文字）與模擬時間標示。 */
export function bannerProblems(bannerText: string, opts: { simTimeDefault: boolean }): string[] {
  const problems: string[] = [];
  if (!bannerText.includes(prototypeBanner.headline)) problems.push(`缺「${prototypeBanner.headline}」`);
  if (!bannerText.includes(prototypeBanner.notice)) problems.push(`缺「${prototypeBanner.notice}」`);
  if (!bannerText.includes(prototypeBanner.simTimeLabel) && !bannerText.includes(prototypeBanner.simTimeActivePrefix)) {
    problems.push("缺模擬時間標示");
  }
  if (!opts.simTimeDefault && !bannerText.includes(prototypeBanner.simTimeActivePrefix)) {
    problems.push(`非預設模擬時間時缺「${prototypeBanner.simTimeActivePrefix}」`);
  }
  return problems;
}
