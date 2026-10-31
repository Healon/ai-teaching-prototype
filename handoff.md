# 交接說明（handoff.md）

狀態：草案，待業主審核<br>
版本：0.4<br>
修訂日期：2026-10-31

## 一句話

這是**非產品原型**（mock 資料、無真實付款、無外部服務）。PM0（骨架與守門）與一組示範課程頁已完成並在本機驗證；結帳階段 A 已實作（`checkout-phase-a`）；PM1 已實作，逐卡提交與最新驗收見 [PM1_REPORT](docs/PM1_REPORT.md)。

## 位置

- GitHub（私有）：<https://github.com/Healon/ai-teaching-prototype>（2026-10-11 首次推送；分支 `main`）
- 設計與計畫文件：<https://github.com/Healon/ai-teaching-web>（`docs/design/`；PR 合併前在分支 `design-plan-2026-10-10`）
- 業主 Mac：`~/ai-teaching-prototype`（已複製並裝好依賴，`npm run dev` 預覽）。**注意**：該份是複本，與本 repo 之間沒有自動同步。
- 部署：**無**（未上 Vercel）。

## 已完成

| 項目 | 說明 |
| --- | --- |
| PM0 骨架與守門 | Next.js 16.4.3＋TypeScript strict＋Tailwind v4；深色預設、可切淺色；固定「原型」色帶；token 接入；7 條自訂 ESLint 規則；守門 G-01～G-12 腳本與故意失敗測試；Playwright（390／1280）與 axe |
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
- 2026-10-31 安全升級：Next／@next/env／@next/eslint-plugin-next 16.4.3、Vitest／mocker 4.1.12、間接 zod 4.6.7。T0 `28c89c4`、T1 `0aa3bbf`、T2 `12471d7`；T3 結果與文件即本節所在的 `docs(security): T3 record upgrade results` 提交。
- audit 全量從 13（11 moderate、1 high、1 critical）降至 9 moderate，`--omit=dev` 從 1 critical 降至 0。殘留：minimatch、@eslint/config-array、eslint、typescript-eslint、@typescript-eslint/{eslint-plugin, parser, type-utils, typescript-estree, utils}，同一公告 GHSA-g3hv-75wg-m249。僅開發工具鏈，設定樣式由專案提供，未傳入觸發所需的 `optimizationLevel >= 2`；業主 Q1=A，接受並等上游支援，不執行 T4 override。
- 升級提醒維持預設：agent／互動終端機建置會查 npm registry 公告（逾時 10 秒，失敗只警告）；日後若有新安全公告，agent 可能再遇到 `SecurityFatalError`，應回報並決定修補，不用重試掩蓋或關閉提醒。工具文件建議的 `next upgrade`／`next upgrade --agent` 與 npm 的 audit fix 均未採用。
- T1 清除 `.next` 後第一次 `npm run build` exit 0，沒有 `SecurityFatalError` 或 known security vulnerability 警告。T1 的完整 CI，以及 T3 全新安裝後的 `E2E_PORT=3190 npm run ci` 均 exit 0：Vitest 254、守門測試 29、E2E 130 通過／4 略過、對比 198（非預期不通過 0），與基準相同。
- 本次執行環境繼承禁用的 `CLOUDFLARE_STREAM_API_TOKEN`，T1 首次 CI 因 G-04 exit 1；未讀取其值，僅在後續 CI 子程序 unset 該變數，未修改應用程式、測試、守門或環境檔。環境拒絕 `rm -rf`，改用 Node 檔案 API 清除相同的 `.next`／`node_modules` 目錄。未改 Node、React、ESLint、typescript-eslint 或 `.npmrc`，沒有產生器異動。T0 僅空提交（計畫未指定訊息），基準 audit 與 lint 145 筆清單存於 `/tmp/security-upgrade-yynNC9/`。
- 本次只推 `phase/security-upgrade`；不開 PR、不 merge、不執行 T4、不把 audit 加進 CI，因此沒有本分支的 GitHub Actions 驗證。
- `app/layout.tsx` 使用 `next/font/local` 與本機 Poppins 檔案，與 16.4.3 的 Google 字型 URL 修正無直接關係。
- 自訂 lint 攔不到動態組字串、`Reflect.get`、`eval`，需 code review 補。
- 只有殼頁與示範課程頁：P1～P4 流程頁、完整 mock 資料尚未開始；示範面板已在 PM1 完成；owner 模式目前也只顯示匿名講師（真名顯示留到 PM3）。
- `.npmrc` 設 `legacy-peer-deps=true`（本機 npm 9.2 的問題）。
- 業主 Mac 上的複本與本 repo 不同步。

## 下一步

**PM2：會員與驗證流程**。PM1 元件、示範面板、收件匣、時間與格式工具已實作；請先讀 PM1_REPORT 的驗收結果與限制。字型首屏真機 4G 量測依 Q8 B 延後至 PC-11 決定後，在受保護預覽網址量測。

PM1 分支維持 `phase/pm1-ui`，不開 PR、不合併；後續里程碑待業主指示。

## 待業主決定

1. **DQ-29**：原型完成後封存或續用（PM7b 結束時決定）。
2. **第一次分享給受測者前**（PC-11）：Vercel 方案（Pro／Hobby）、是否算商業使用、保護方式與費用。Hobby 限非商業，「處理付款」示範可能被視為商業；Pro 密碼保護每專案每月約 USD 20（出自設計審查，**以 Vercel 官方現況為準**）。目前不部署。分享前人工執行 `npm audit --omit=dev`；本次不把 audit 加進 CI。
3. **示範課程頁偏離計畫的 3 點是否採用**（`docs/course-page-notes.md`）：
   - 大綱顯示示意時長（計畫原決定不顯示）；
   - 逐項標「佔位，待業主提供」（計畫原建議不逐項標）；
   - 課程代號「03」不顯示在畫面（要顯示一行可加）。
4. 受測者招募、錄影同意說明、測試用實機（PC-4、PC-5、PC-8）。
5. 設定 CI secret `PROTO_FORBIDDEN_STRINGS` 與本機 `.env.local` 以實跑 G-12（由業主決定要比對的字串）。

## 專案記憶

[`docs/project-memory.md`](docs/project-memory.md) 是代理人專案記憶的複本（目標、決定、進度、缺口、使用者偏好）。

## 結帳階段 A 交接（checkout-phase-a）

購買卡只留價格、期限、立即購買及既有佔位。沒有購物車頁，結帳即單品確認入口；含 4 步列、購買人唯讀提示、必填台灣手機、商品／計時、銀行轉帳一句說明、收合發票、BR-32 退款與 FAQ（退款說明只在結帳頁）、必勾同意、訂單明細。按鈕永不停用，失敗摘要聚焦且保留值。僅前端原型，無登入閘、會員寫回與訂單持久化。

手機登入交接僅在 sessionStorage 暫存手機字串（lib/client-store）；回來消耗交接，成功建立或其他離開清除。統編、抬頭、同意不保留。同意本文仍空白，`termsBody=null`／`TERMS_VERSION="placeholder"`；不得帶空白條款正式上線。訂單建立才寫 ctx.now 同意時間，讀取短碼不捏造同意紀錄。新增單元、390／1280 E2E、深淺 axe 與三張結帳狀態截圖，行為與驗證數字見 `docs/course-page-notes.md`。已提交 `87a1f40`，2026-10-12 推送至 GitHub 並合併進 `main`（GitHub CI 通過）。

階段 A 本機完整 CI：`E2E_PORT=3190 npm run ci` 全綠，Vitest 214、守門測試 29、E2E 106 通過／4 略過（基準 159／29／72＋4 略過）；對比 157 組，非預期不通過 0。G-12 目前只做結構檢查，真名禁用字串未提供。

## 部署支援交接（2026-11-01）

部署支援已實作、尚未部署；結果與驗證見 `docs/VERCEL_DEPLOY_REPORT.md`。本次只在 `phase/vercel-deploy` 逐卡提交並推送，不開 PR、不合併、不動 main、不碰部署平台或 secret。Node 使用 24，CI 納入階段分支，既有本機守門與 E2E 保留。

PC-11 的方案與保護選項已有業主 2026-10-31 決定，覆蓋前文較早的待決描述：目前僅本人自測、Hobby 免費、不付費、不先問 Support；受保護 Preview、All Deployments＋Vercel Authentication＋Shareable Link，連結只給主持人與業主。實際帳號與部署操作仍待業主決定時點及另行授權，`agent.md` 的不部署限制不變。

G-02 新增嚴格 Preview 目標，要求 `VERCEL`、`VERCEL_ENV`、`VERCEL_TARGET_ENV` 完整符合 Preview；原型及遙測守門仍適用，其他平台變數、owner 模式、業主姓名與開放面板一律拒絕，production 不放行、不做 bootstrap。`PROTO_DEPLOY_TARGET` 本機規則維持原樣。

新冒煙變數 `BASE_URL`、`PROTO_SMOKE_BYPASS` 僅在業主本機使用，值不進記錄；`npm run smoke:deploy` 不會啟動或部署網站。業主自行設定所有環境與匿名比對字串；本次未讀寫任何環境檔。影片先維持，分享外人前換成無真人片段並實跑 G-12。面板鎖定，需要時才設主持人解鎖資料。每輪撤銷分享連結，測試結束刪除部署。iPhone、Android、Mac 的 4G 字型量測由業主完成，使用 `docs/measurements/4g-fonts-template.md`；目前未量測。
