<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# 仁品創課原型：代理人守則（唯一主守則）

狀態：業主核定，2026-11-09 起生效（由 `agent.md` v0.4 併入）

本檔是本 repo **唯一的**代理人守則，克勞德（Claude Code）、Coco（Codex）與其他代理人共用。上方 `BEGIN/END:nextjs-agent-rules` 標記之間是 Next.js 自動維護的區塊，**標記內一字不改、不刪**；專案規則一律寫在標記外（本段以下）。`agent.md` 只剩一行轉址；克勞德另讀 `CLAUDE.md`（角色與工具清單）。

本 repo 是**非產品原型**（mock 資料、只在本機預覽）。

## 業主硬規則（不得例外）

1. **push、部署、合併都要業主分別授權**：三件事各自要一次明確同意；同意其中一件不代表同意其他件，這次同意也不代表下次同意。
2. **刪除任何檔案前，先列出完整路徑，經業主同意才刪**：包含暫存檔、紀錄檔、建置產物與交接資料夾內的檔案。需要清理時停下來列清單。
3. **不准讀秘密**：`~/.secrets`、`.env*`、`.signing-key.json`、`auth.json`、`.vercel/`、`.vercel-share-link.txt`。不開啟、不印出、不複製、不 commit。
4. **不准執行 `env`、`printenv`、`set`**（會印出全部環境變數，可能含 token）。
5. **仁品創課沒有金流**：不加付款功能、不加任何金流商（套件、SDK、環境變數、網址、文案都不加）。畫面上的「購買」只是佔位。

## 閱讀順序

1. [`handoff.md`](handoff.md)：目前狀態、下一步、待決事項。
2. [`spec.md`](spec.md)：原型範圍、決定、里程碑、守門。
3. [`README.md`](README.md)：如何執行、頁面、指令、隱私規則。
4. [`docs/PM0_REPORT.md`](docs/PM0_REPORT.md)、[`docs/pm0-notes.md`](docs/pm0-notes.md)、[`docs/course-page-notes.md`](docs/course-page-notes.md) 與之後各階段報告：實作結果與偏離計畫之處。
5. 完整計畫（在 `Healon/ai-teaching-web` 的 `docs/design/`）：`prototype_work_plan.md`（原型工作計畫）、`design_plan_v0.4.md`（設計計畫）。
6. 交接資料夾慣例與派工方式：[`docs/handoff/README.md`](docs/handoff/README.md)。

## 規則

1. **先規格後實作**：要改範圍或行為，先看 `spec.md` 與計畫文件是否已決定；沒有決定的事寫成「待決」，不要默默補定。只做業主要求的範圍，不加範圍。
2. **守門 G-01～G-12 不得繞過**：不得停用、放寬或跳過任何守門與自訂 ESLint 規則；要改規則須同時改測試並向業主說明。完成前跑 `npm run ci`（本機用 `E2E_PORT=3190 npm run ci`）。
3. **匿名**：除下列公司公開資料外，真名、個人 email 不進 git、fixture、文件、測試。公司公開資料（業主 2026-12-01 決定）：公司名「仁品創課有限公司／仁品創課」、師資許瀚仁與熊忠磊的姓名、職稱、學經歷與照片、Logo、公司 Email、上課地址、登記地址。示範課程講師槽位 A＝許瀚仁、B＝熊忠磊。匯款帳號號碼不進 repo。提交前跑 `npm run guards`。
4. **不連真實網路與服務**：不連資料庫、影片、寄信、金流或任何外部 API；不加 Supabase、Resend、Stripe 等套件與環境變數（G-03、G-04）；元件不從網路載字型或資源。
5. **不放金鑰**：不提交 `.env.local`、token、密碼；repo 只放 `.env.example`。
6. **不部署、不公開**：不部署 Vercel、不把 repo 改公開、不分享給受測者，除非業主明確同意（見業主硬規則 1）；分享前須先問業主 Vercel 方案、商業使用與保護方式（PC-11）。
7. **git 慣例**：作者 `Prototype Dev <proto@localhost>`；commit 訊息用 `feat:`／`fix:`／`docs:`／`test:`／`chore:` 前綴；不重寫已推送的歷史、不 force push；push 與合併照業主硬規則 1；建議開分支＋PR。commit 時用明確檔名 `git add <路徑>`，不要 `git add .`／`-A`（repo 裡有大量未追蹤的紀錄檔）。
8. **資料層邊界**：元件只吃 props；容器只經 `getRepos(ctx)`；時間只來自 `ctx.now`；`localStorage`／`sessionStorage` 只在 `lib/client-store`；頁面不直接 import fixtures。
9. **不宣稱未驗證的事**：沒有親自執行過的檢查，不要寫成「通過」；數字要附出處（指令輸出或報告）。尚未驗證的項目寫「未驗證」。CI 結果以 GitHub Actions 實際紀錄為準。
10. **回報偏離**：與計畫不同之處記在 `docs/*-notes.md` 並請業主確認。
11. **語言**：文件與畫面文案用繁體中文（台灣用語）；台北時間。

## 分工

- **克勞德**：規劃、規格、驗收；不施工。細節見 `CLAUDE.md`。
- **Coco**：照 `docs/plan/` 的施工卡施工；卡片沒寫的不做。遇到需要業主決定、刪除、秘密、推送／合併／部署時，寫 `docs/handoff/<名稱>/STOP.json`（`{"type":"owner","detail":"…"}`）後停下；卡片或規格有錯時寫 `{"type":"spec","detail":"…"}`。
- 派工與交接檔慣例：`docs/handoff/README.md`。

## 常用指令

```bash
npm ci && cp .env.example .env.local   # 只在業主本人建立環境時使用；代理人不讀 .env*
npm run dev        # http://127.0.0.1:3000
npm run ci         # lint → typecheck → test → guards → build → e2e
E2E_PORT=3190 npm run ci   # 本機驗收一律用 3190；不要干擾 3100
```

本機注意：保留既有 `.claude/`；`.claude/settings.local.json` 是本機設定，不進 git。環境若繼承了 G-04 禁用的變數名稱，只能在子程序 `unset` 該變數名稱後重跑，不得讀取或印出其值、不得改守門。

## 歷史紀錄：階段 A 接手注意（checkout-phase-a，自 agent.md 搬入）

本次僅前端原型：購買卡為價格／期限／立即購買與佔位，沒有購物車頁（結帳即確認入口）；結帳含 4 步、購買人唯讀提示、必填台灣手機與同意、收合發票、付款一句說明、BR-32 退款／FAQ（退款說明只在結帳頁）、訂單明細。永不停用送出；錯誤摘要聚焦並保留輸入。沒有登入閘、會員串接與訂單持久化。

只允許手機字串的 sessionStorage 登入交接，實作集中 lib/client-store，其他離開與成功建立清除；發票與同意不得暫存。條款本文保持空白佔位，`TERMS_VERSION="placeholder"`；正式上線必須先取得經審定本文與版本。新增單元／E2E／axe／截圖與計數見 `docs/course-page-notes.md`。此機驗證用 `E2E_PORT=3190 npm run ci`；不要干擾 3100，不提交／推送或切換本分支，保留既有 `.claude/`。

階段 A 本機完整 CI：`E2E_PORT=3190 npm run ci` 全綠，Vitest 214、守門測試 29、E2E 106 通過／4 略過（基準 159／29／72＋4 略過）；對比 157 組，非預期不通過 0。G-12 目前只做結構檢查，真名禁用字串未提供。
