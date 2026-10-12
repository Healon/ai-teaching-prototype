# 交接說明（handoff.md）

狀態：草案，待業主審核<br>
版本：0.4<br>
修訂日期：2026-10-11

## 一句話

這是**非產品原型**（mock 資料、無真實付款、無外部服務）。PM0（骨架與守門）與一組示範課程頁已完成並在本機驗證；結帳階段 A 已實作（`checkout-phase-a`）；PM1 仍待業主指示。

## 位置

- GitHub（私有）：<https://github.com/Healon/ai-teaching-prototype>（2026-10-11 首次推送；分支 `main`）
- 設計與計畫文件：<https://github.com/Healon/ai-teaching-web>（`docs/design/`；PR 合併前在分支 `design-plan-2026-10-10`）
- 業主 Mac：`~/ai-teaching-prototype`（已複製並裝好依賴，`npm run dev` 預覽）。**注意**：該份是複本，與本 repo 之間沒有自動同步。
- 部署：**無**（未上 Vercel）。

## 已完成

| 項目 | 說明 |
| --- | --- |
| PM0 骨架與守門 | Next.js 16.4.0＋TypeScript strict＋Tailwind v4；深色預設、可切淺色；固定「原型」色帶；token 接入；7 條自訂 ESLint 規則；守門 G-01～G-12 腳本與故意失敗測試；Playwright（390／1280）與 axe |
| 示範課程頁 | `/courses`、`/courses/academic-teaching-agent`（學術教學 Agent，示意內容）、`/courses/ai-writing-basics`、`/checkout/course/[id]`、`/orders/[code]`；匿名講師；桌機黏性購買卡、手機底部購買列；確認頁不含收款帳號 |

## 驗證數字（出處見文件，均在本機執行）

| 項目 | 結果 | 出處 |
| --- | --- | --- |
| PM0：lint／typecheck | 0 錯誤 0 警告／通過 | `docs/PM0_REPORT.md` §3 |
| PM0：vitest／node:test | 152 項／29 項全過 | 同上 |
| PM0：build | 通過，12 條路由 | 同上 |
| PM0：Playwright | 52 通過、2 略過、0 失敗 | 同上 |
| PM0：對比 | 157 組，非預期不通過 0 | 同上 |
| 示範課程頁 | 自動檢查（vitest、Playwright、axe 深淺兩主題、G-05／06／08／12 逐頁）當時全過；**總數未另記錄** | `docs/course-page-notes.md` |

要最新數字請在乾淨環境跑 `npm run ci`。

### CI（GitHub Actions）

`.github/workflows/ci.yml` 在 2026-10-11 首次推送前從未執行過。

**CI 首次執行結果**：GitHub Actions run 38107148445（commit `b8a8fd9`，push 到 `main`）**全部步驟成功**，`npm run ci`（lint → typecheck → test → guards → build → e2e）在 ubuntu-latest、Node 20 約 3 分 13 秒通過。連結：<https://github.com/Healon/ai-teaching-prototype/actions/runs/38107148445>。注意：該次沒有設定 `PROTO_FORBIDDEN_STRINGS`，G-12 只做結構檢查；GitHub 另有 Node 20 action 棄用與 ubuntu-latest 將於 2026-10-19 遷移到 Ubuntu 26 的警告，尚未處理。
| 本機示範影片 | `/courses/academic-teaching-agent` 的試看區改為可播放的 HTML5 影片（`public/media/sample-clip.mp4`，約 60 秒、6 MB，業主自有內容，僅私有原型預覽）；標示「示範影片（僅示意）」「示範影片尚無字幕」；無外部嵌入。細節見 `docs/course-page-notes.md` |

## 已知缺口

- 示範影片畫面內含真人面孔與暱稱（業主自有內容）；與「講師預設匿名」原則不同，影片須只用於私有預覽，分享給受測者前要業主決定是否更換或遮蔽。
- G-12 真名比對**尚未實跑**：`PROTO_FORBIDDEN_STRINGS` 為空，只做結構檢查。要實跑先在 `.env.local`（本機）與 repo secret（CI）設定。
- 字型載入（每頁約 1.0～1.2 MB，估）尚未用真機 4G 量測；尚無 iPhone／Android／NVDA 實機測試。
- `npm audit` 4 個 high，都在開發用 lint 工具鏈（`@next/eslint-plugin-next` → fast-glob → micromatch → braces），不影響執行，未降版。
- 自訂 lint 攔不到動態組字串、`Reflect.get`、`eval`，需 code review 補。
- 只有殼頁與示範課程頁：P1～P4 流程頁、完整 mock 資料與示範面板尚未開始；owner 模式目前也只顯示匿名講師（真名顯示留到 PM3）。
- `.npmrc` 設 `legacy-peer-deps=true`（本機 npm 9.2 的問題）。
- 業主 Mac 上的複本與本 repo 不同步。

## 下一步

**PM1：基礎元件與示範面板**（計畫 §6.2：2～3 人天）。內容：`components/ui` 全部、`DemoPanel`（主持人模式、身分切換、重設資料、模擬管理員已核准）、`/dev/mailbox` 殼、`lib/format`、`lib/clock`；對比與 Hero 焦點環重跑；字型首屏真機 4G 量測一次。

**前置**：安裝 Radix primitives；確認工時（18～25 人天，單人）。需要業主說「開始 PM1」後再做。

## 待業主決定

1. **DQ-29**：原型完成後封存或續用（PM7b 結束時決定）。
2. **第一次分享給受測者前**（PC-11）：Vercel 方案（Pro／Hobby）、是否算商業使用、保護方式與費用。Hobby 限非商業，「處理付款」示範可能被視為商業；Pro 密碼保護每專案每月約 USD 20（出自設計審查，**以 Vercel 官方現況為準**）。目前不部署。
3. **示範課程頁偏離計畫的 4 點是否採用**（`docs/course-page-notes.md`）：
   - 大綱顯示示意時長（計畫原決定不顯示）；
   - BR-32 退款示意文字（正式條款待專業審定）；
   - 逐項標「佔位，待業主提供」（計畫原建議不逐項標）；
   - 課程代號「03」不顯示在畫面（要顯示一行可加）。
4. 受測者招募、錄影同意說明、測試用實機（PC-4、PC-5、PC-8）。
5. 設定 CI secret `PROTO_FORBIDDEN_STRINGS` 與本機 `.env.local` 以實跑 G-12（由業主決定要比對的字串）。

## 專案記憶

[`docs/project-memory.md`](docs/project-memory.md) 是代理人專案記憶的複本（目標、決定、進度、缺口、使用者偏好）。

## 結帳階段 A 交接（checkout-phase-a）

購買卡只留價格、期限、立即購買及既有佔位。沒有購物車頁，結帳即單品確認入口；含 4 步列、購買人唯讀提示、必填台灣手機、商品／計時、銀行轉帳一句說明、收合發票、BR-32 退款與 FAQ、必勾同意、訂單明細。按鈕永不停用，失敗摘要聚焦且保留值。僅前端原型，無登入閘、會員寫回與訂單持久化。

手機登入交接僅在 sessionStorage 暫存手機字串（lib/client-store）；回來消耗交接，成功建立或其他離開清除。統編、抬頭、同意不保留。同意本文仍空白，`termsBody=null`／`TERMS_VERSION="placeholder"`；不得帶空白條款正式上線。訂單建立才寫 ctx.now 同意時間，讀取短碼不捏造同意紀錄。新增單元、390／1280 E2E、深淺 axe 與三張結帳狀態截圖，行為與驗證數字見 `docs/course-page-notes.md`。已提交 `87a1f40`，2026-10-12 推送至 GitHub 並合併進 `main`（GitHub CI 通過）。

階段 A 本機完整 CI：`E2E_PORT=3190 npm run ci` 全綠，Vitest 214、守門測試 29、E2E 106 通過／4 略過（基準 159／29／72＋4 略過）；對比 157 組，非預期不通過 0。G-12 目前只做結構檢查，真名禁用字串未提供。
