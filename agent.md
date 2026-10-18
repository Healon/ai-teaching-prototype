# 接手代理人守則（ai-teaching-prototype）

狀態：草案，待業主審核<br>
版本：0.4<br>
修訂日期：2026-10-11

本 repo 是**非產品原型**。接手者（Codex、Claude Code 或其他代理人）請先照下列順序閱讀，再動手。
另有 [`AGENTS.md`](AGENTS.md)：它是 Next.js 自動產生並維護的區塊（提醒本版 Next.js 與你熟悉的不同，要讀 `node_modules/next/dist/docs/`），**保持原樣、不要刪**；本檔 `agent.md` 才是專案守則，兩者並存。

## 閱讀順序

1. [`handoff.md`](handoff.md)：目前狀態、下一步、待決事項。
2. [`spec.md`](spec.md)：原型範圍、決定、里程碑、守門。
3. [`README.md`](README.md)：如何執行、頁面、指令、隱私規則。
4. [`docs/PM0_REPORT.md`](docs/PM0_REPORT.md)、[`docs/pm0-notes.md`](docs/pm0-notes.md)、[`docs/course-page-notes.md`](docs/course-page-notes.md)：實作結果與偏離計畫之處。
5. 完整計畫（在 `Healon/ai-teaching-web` 的 `docs/design/`）：`prototype_work_plan.md`（原型工作計畫）、`design_plan_v0.4.md`（設計計畫）。

## 規則

1. **先規格後實作**：要改範圍或行為，先看 `spec.md` 與計畫文件是否已決定；沒有決定的事寫成「待決」，不要默默補定。只做業主要求的範圍，不加範圍。
2. **守門 G-01～G-12 不得繞過**：不得停用、放寬或跳過任何守門與自訂 ESLint 規則；要改規則須同時改測試並向業主說明。完成前跑 `npm run ci`。
3. **匿名**：講師一律「講師 A／B」；真名、真實站名、公司名、個人 email 不進 git、不進 fixture、不進文件、不進測試。真名只放不進 git 的 `.env.local`。提交前跑 `npm run guards`。
4. **不連真實網路與服務**：不連資料庫、影片、寄信、金流或任何外部 API；不加 Supabase、Resend、Stripe 等套件與環境變數（G-03、G-04）；元件不從網路載字型或資源。
5. **不放金鑰**：不提交 `.env.local`、token、密碼；repo 只放 `.env.example`。
6. **不部署、不公開**：不部署 Vercel、不把 repo 改公開、不分享給受測者，除非業主明確同意；分享前須先問業主 Vercel 方案、商業使用與保護方式（PC-11）。
7. **git 慣例**：作者 `Prototype Dev <proto@localhost>`；commit 訊息用 `feat:`／`fix:`／`docs:`／`test:`／`chore:` 前綴；不重寫已推送的歷史、不 force push；非業主要求不合併到 `main`（建議開分支＋PR）。
8. **資料層邊界**：元件只吃 props；容器只經 `getRepos(ctx)`；時間只來自 `ctx.now`；`localStorage`／`sessionStorage` 只在 `lib/client-store`；頁面不直接 import fixtures。
9. **不宣稱未驗證的事**：沒有親自執行過的檢查，不要寫成「通過」；數字要附出處（指令輸出或報告）。尚未驗證的項目寫「未驗證」。CI 結果以 GitHub Actions 實際紀錄為準。
10. **回報偏離**：與計畫不同之處記在 `docs/*-notes.md` 並請業主確認。
11. **語言**：文件與畫面文案用繁體中文（台灣用語）；台北時間。

## 常用指令

```bash
npm ci && cp .env.example .env.local
npm run dev        # http://127.0.0.1:3000
npm run ci         # lint → typecheck → test → guards → build → e2e
```

## 階段 A 接手注意（checkout-phase-a）

本次僅前端原型：購買卡為價格／期限／立即購買與佔位，沒有購物車頁（結帳即確認入口）；結帳含 4 步、購買人唯讀提示、必填台灣手機與同意、收合發票、付款一句說明、BR-32 退款／FAQ（退款說明只在結帳頁）、訂單明細。永不停用送出；錯誤摘要聚焦並保留輸入。沒有登入閘、會員串接與訂單持久化。

只允許手機字串的 sessionStorage 登入交接，實作集中 lib/client-store，其他離開與成功建立清除；發票與同意不得暫存。條款本文保持空白佔位，`TERMS_VERSION="placeholder"`；正式上線必須先取得經審定本文與版本。新增單元／E2E／axe／截圖與計數見 `docs/course-page-notes.md`。此機驗證用 `E2E_PORT=3190 npm run ci`；不要干擾 3100，不提交／推送或切換本分支，保留既有 `.claude/`。

階段 A 本機完整 CI：`E2E_PORT=3190 npm run ci` 全綠，Vitest 214、守門測試 29、E2E 106 通過／4 略過（基準 159／29／72＋4 略過）；對比 157 組，非預期不通過 0。G-12 目前只做結構檢查，真名禁用字串未提供。
