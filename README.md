# ai-teaching-prototype：仁品創課（ai-teaching-web）原型

> ## ⚠️ 非產品原型，只使用 mock 資料（示意內容）
>
> - 這不是正式產品，畫面與資料全部是**示意內容**。
> - **不收集真實個資、不連真實服務、不收款**（不連資料庫、影片、寄信、金流等任何外部服務）。
> - 目前在本機預覽；部署支援已實作，**尚未部署**（未上 Vercel）。程式碼已於 2026-10-11 依業主指示推送到**私有** GitHub repo `Healon/ai-teaching-prototype`。
> - 本原型的資料只存在這個瀏覽器，換瀏覽器或裝置看不到。

依據：[`spec.md`](spec.md)（本原型規格摘要）、工作計畫 v0.4 與設計計畫 v0.4（在 [`Healon/ai-teaching-web`](https://github.com/Healon/ai-teaching-web) 的 `docs/design/`）。
接手者請先讀 [`agent.md`](agent.md) 與 [`handoff.md`](handoff.md)。

## 目前狀態（誠實版）

- **只是原型**：全部為示意內容（mock 資料），**沒有真實付款、沒有真實會員、沒有任何外部服務**，不是正式產品。
- 已完成：**PM0 骨架與守門**＋**示範課程頁與最小購買流程**。PM1 基礎元件與示範面板已實作，驗收與限制見 [`docs/PM1_REPORT.md`](docs/PM1_REPORT.md)；PM2 以後尚未開始。
- **GitHub Actions CI**（`.github/workflows/ci.yml`）已於 2026-10-11 首次推送到 `main` 時在 GitHub 上跑過一次並通過（細節與限制見 [`handoff.md`](handoff.md)「CI」一節）；之後的推送請以 Actions 實際結果為準。
- 尚未部署、尚未以真機測過、G-12 真名比對尚未用真名實跑。

## 頁面與網址（`npm run dev` 後，`http://127.0.0.1:3000` 起）

| 網址 | 內容 |
| --- | --- |
| `/` | PM0 殼頁：樣式展示、深淺色切換、講師顯示模式 |
| `/courses` | 課程列表（2 張課程卡） |
| `/courses/academic-teaching-agent` | 範例課程「學術教學 Agent」介紹頁（主要示範；講師一律匿名） |
| `/courses/ai-writing-basics` | 對照課；不存在的 slug 回 404 |
| `/checkout/course/[id]` | 確認購買（模擬）：**不顯示收款帳號**（DQ-27） |
| `/orders/[code]` | 訂單已建立（模擬）：此時才顯示示範轉帳資訊；範例短碼 `K7Q2M9`；有「您轉出帳號的後五碼」欄（DQ-28）；不保存任何資料 |
| `/dev/components` | 基礎元件展示與互動狀態 |
| `/dev/host` | 主持人解鎖（原型旗標，不是安全機制） |
| `/dev/mailbox` | 目前身分的模擬信件；不寄送真實信件 |
| `/dev/reset/done` | 重設完成頁；重設需從示範面板確認 |
| `/login`、`/me`、`/admin`、其餘 `/dev/*`、`/wireframes` | 佔位；`/admin` 對訪客與會員回 404 |

啟動：

```bash
npm ci
cp .env.example .env.local
npm run dev        # http://127.0.0.1:3000
```

## 驗證數字（出處：[`docs/PM0_REPORT.md`](docs/PM0_REPORT.md)、[`docs/course-page-notes.md`](docs/course-page-notes.md)）

PM0 完成時（2026-10-11，在本機獨立重跑）：lint 0 錯誤 0 警告；typecheck 通過；vitest 152 項＋node:test 29 項全過；`npm run build` 通過（12 條路由）；Playwright 52 通過、2 略過（無禁用字串時 G-12 字串比對不跑）、0 失敗；對比 157 組，非預期不通過 0。
示範課程頁加入後，`docs/course-page-notes.md` 記錄新增了 vitest 與 Playwright 測試（深淺兩主題 axe、G-05／G-06／G-08／G-12 逐頁檢查），自動檢查當時全過；**該次的總數沒有另行記錄**，要最新數字請重跑 `npm run ci`。

## 隱私規則（務必遵守）

- 講師一律匿名（「講師 A／B」）；真名、真實站名、公司名、個人 email 不進 git。
- 真名只放不進 git 的 `.env.local`（`PROTO_OWNER_DISPLAY_NAME`、`PROTO_FORBIDDEN_STRINGS`）。repo 只有 `.env.example`。
- 不連任何外部服務、不放任何金鑰；G-03／G-04 守門會擋相關套件與環境變數。
- 本 repo 為**私有**；未經業主同意不要改為公開、不要部署、不要分享給受測者。

## 環境需求

| 項目 | 版本／說明 |
| --- | --- |
| Node.js | 24.x（本次驗證：24.22.2；原基準：20.19.2） |
| npm | 9 以上（本機：9.2.0；見下方 `.npmrc` 說明） |
| Google Chrome | E2E 與截圖使用系統 Chrome `/usr/bin/google-chrome`，**不下載 Playwright 瀏覽器**；其他路徑以 `CHROME_PATH` 指定 |
| Python 3 | `npm run contrast` 用（只需標準函式庫） |

### 寫死的主要版本（package.json 皆為精確版本）

| 套件 | 版本 | 備註 |
| --- | --- | --- |
| next | **16.4.3** | App Router、Turbopack；技計尚未鎖主版本（PC-7），先用當時穩定版 |
| react／react-dom | 19.3.0 | |
| typescript | 6.0.3 | `strict`＋`noUncheckedIndexedAccess`；未用 7.x（typescript-eslint 8.71.1 只支援 <6.1） |
| tailwindcss／@tailwindcss/postcss | 4.3.3 | v4 `@theme inline` |
| eslint／typescript-eslint | 10.12.0／8.71.1 | flat config＋自訂規則 |
| vitest | 4.1.12 | 維持既有固定版本 |
| @playwright/test／@axe-core/playwright | 1.64.0／4.13.0 | |
| @fontsource/noto-sans-tc／poppins | 5.3.0 | 字體自我託管來源（OFL） |

`.npmrc` 設 `legacy-peer-deps=true`：本機 npm 9.2.0 解析 vitest 的選用 peer 依賴時會當掉（`Cannot read properties of null (reading 'edgesOut')`），這是 npm 本身的問題；所有 peer（react、eslint、typescript）都已在 package.json 明列。

## 安裝與環境設定

```bash
npm ci                         # 或 npm install（package-lock.json 已 commit）
cp .env.example .env.local     # 必要：沒有 PROTOTYPE=1 會拒絕啟動與建置（G-01）
```

`.env.local` 已列入 `.gitignore`，**不進 git**。主要變數：

| 變數 | 值 | 說明 |
| --- | --- | --- |
| `PROTOTYPE` | `1` | 原型旗標（G-01）；`next.config.ts` 與 `ci/guard-build-env.mjs` 都會檢查 |
| `PROTO_DEPLOY_TARGET` | `local` | G-02：本機目標維持原規則；另有嚴格 Preview 目標（見下節） |
| `NEXT_TELEMETRY_DISABLED` | `1` | 關閉 Next.js 匿名遙測（會對外送請求）；npm scripts 也會設定 |
| `PROTO_HOST_PANEL` | `open`／`locked`／`off` | 未設定或非法值為 locked；open 直接顯示面板 |
| `PROTO_HOST_CODE` | 空 | 伺服端主持人代碼；空值不能解鎖，不使用 NEXT_PUBLIC 前綴 |
| `PROTO_INSTRUCTOR_MODE` | `anonymous`（預設）｜`owner` | 講師顯示模式，見下節 |
| `PROTO_OWNER_DISPLAY_NAME` | 空 | 只在業主本人自看的 `.env.local` 填 |
| `PROTO_FORBIDDEN_STRINGS` | 空 | G-12 匿名斷言的禁用字串（逗號分隔），只放 `.env.local` 或 shell |

## 指令

| 指令 | 作用 |
| --- | --- |
| `npm run dev` | 開發伺服器 `http://127.0.0.1:3000`（只綁本機，不對區網開放） |
| `npm run build` | 正式建置；`prebuild` 先跑 `ci/guard-build-env.mjs`（G-01／G-02）；agent／互動終端機會查 npm registry 安全公告（逾時 10 秒，查詢失敗只警告後繼續），字型使用本機檔案 |
| `npm run start` | 以正式建置預覽 `http://127.0.0.1:3000` |
| `npm run lint` | ESLint（含自訂規則，`--max-warnings=0`） |
| `npm run typecheck` | `next typegen && tsc --noEmit` |
| `npm test` | 單元測試：vitest（Tailwind token 編譯、ESLint 規則、lib、守門判定）＋ `node --test ci/__tests__/`（守門腳本故意失敗測試、`npm run build` 錯誤環境整合測試） |
| `npm run guards` | G-03 套件、G-04 環境變數、G-01／G-02 建置環境、G-12 匿名（git grep）、G-10 對比 |
| `npm run contrast` | 對比檢查（`ci/contrast/contrast.py`，輸出 `ci/contrast/contrast_table.md`） |
| `npm run e2e` | Playwright（系統 Chrome；390×844 與 1280×800 兩個 project）；沒有正式建置時會先 `npm run build` |
| `npm run screens` | 以正式建置拍 PM0 殼頁截圖到 `docs/screens/` |
| `npm run ci` | **一條指令本機串**：lint → typecheck → unit tests → guards → build → e2e |

`.github/workflows/ci.yml` 在推送到 `main`、`phase/**` 與 pull request 時於 GitHub Actions 執行同一串；本機以 `npm run ci` 跑。G-12 的禁用字串在 CI 由 repo secret `PROTO_FORBIDDEN_STRINGS` 提供（目前未設定，只做結構檢查）。

## 結構

```
app/                     # App Router
  layout.tsx             # <html lang="zh-Hant-TW" data-theme>、字體、PrototypeBanner、頁首、主題切換
  globals.css            # tailwindcss＋styles/tokens.css＋styles/theme.css
  (public)/page.tsx      # PM0 殼頁（首頁）
  (public)/courses/      # 示範課程列表與課程介紹（[slug]）；checkout/、orders/ 為最小購買流程（見 docs/course-page-notes.md）
  (auth)/login/          # 佔位（PM2）；requireMember() 的導向目的地
  (member)/layout.tsx    # 原型版 requireMember()：未登入導 /login?next=
  (admin)/admin/layout.tsx  # 原型版 requireAdmin()：非管理員 notFound()（G-07）
  dev/                   # 原型專用工具殼（mailbox、upload-probe、reset）
  robots.ts              # 全擋；另有全站 X-Robots-Tag 與 meta robots（G-06）
  fonts/                 # Poppins 600／700 latin（OFL）
components/
  ui/                    # 無業務語意、可轉移（Button、Badge、ThemeToggle…）
  domain/                # 業務展示、只吃 props、可轉移（SiteHeader、PurchaseSteps…）
  prototype/             # 正式版不存在（PrototypeBanner；PM1 起 DemoPanel）
lib/
  data/ types.ts repos.ts get-repos.ts mock/   # DTO、repo 介面、唯一入口 getRepos(ctx)、mock 實作
  clock.ts               # 時間唯一來源（ctx.now、預設模擬時間）
  auth-proto.ts identity.ts  # cookie 身分、requireMember／requireAdmin
  client-store/          # 唯一可碰 localStorage／sessionStorage 的模組
  format/ rules/ copy/   # 格式（台北時間）、規則純函式、文案
  instructor.ts theme.ts
fixtures/                # catalog（伺服端）、seed（client store 初始值）、media、entitlement-cases（PM0 為骨架）
styles/tokens.css        # 自 design_ref/tokens.css 複製（檔頭註明來源與 PM0 變更）
styles/theme.css         # Tailwind v4 @theme inline
eslint-rules/            # 自訂規則＋__tests__（RuleTester）
ci/                      # guard-*.mjs、anonymity-grep.mjs、contrast/、__tests__（node:test）
e2e/                     # Playwright specs
tests/unit/              # vitest
docs/                    # PM0_REPORT.md、pm0-notes.md、course-page-notes.md、project-memory.md、screens/
```

資料層規則：元件只吃 props；容器只經 `getRepos(ctx)`，`ctx = { userId, now }`；時間只來自 `ctx.now`（cookie `proto_now`，預設 `2026-10-10T21:30:00+08:00`）；示範身分在 cookie `proto_identity`。

## 主題

深色為預設；頁首「淺色模式」按鈕（固定標籤＋`aria-pressed`）切換。偏好存 cookie `proto_theme`（伺服端直接輸出 `data-theme`，避免首屏閃爍）與本機 `proto:v1:prefs:theme`；**登出不清除**。

## 講師顯示：匿名（預設）與 owner 模式

- repo 內所有講師一律是「講師 A」「講師 B」，**任何真名都不進 git**。
- 預設 `PROTO_INSTRUCTOR_MODE=anonymous`；受測者用的環境固定匿名。瀏覽器無法切換。
- 業主本人自看時，可在**自己的 `.env.local`**（不進 git）設：
  ```
  PROTO_INSTRUCTOR_MODE=owner
  PROTO_OWNER_DISPLAY_NAME=（業主本人姓名）
  ```
  PM0 階段讀取函式在兩種模式都只回傳匿名佔位；以姓名取代「講師 B」於 PM3 課程頁實作。
- **匿名斷言（G-12）**：在 `.env.local` 設 `PROTO_FORBIDDEN_STRINGS=字串1,字串2`（或建立不進 git 的 `.anonymity-strings`，一行一個）。`npm run guards` 會以 `git grep` 檢查 repo，`npm run e2e` 會檢查各頁 HTML、RSC、title、alt、meta。未提供時只做結構檢查，並印出「未提供禁用字串，只做結構檢查」。匿名模式下若設了 `PROTO_OWNER_DISPLAY_NAME`，該姓名也自動列入禁用字串。違規時只印字串序號，不印字串本身。

## 延後項目與重新開啟條件

| 項目 | 狀態 | 重新開啟條件 |
| --- | --- | --- |
| Vercel 部署 | 支援已實作、尚未部署；不做 bootstrap | PC-11 的實際帳號與部署操作待業主另行授權 |
| 方案與保護方式 | 業主已決定自測用 Hobby、受保護 Preview；連結只給主持人與業主 | 分享外人前須先換片與實跑匿名比對 |
| GitHub 私有 remote | **已建立（2026-10-11，業主指示）**：`Healon/ai-teaching-prototype`，私有 | 取代原 OD-16「之後再建」的時點；存取者目前只有 Healon；DQ-29（封存或續用）仍待 PM7b 結束時決定 |
| 區網分享（受測者手機連主持人筆電） | 未開啟（dev／start 只綁 127.0.0.1） | 須先問業主，且只在測試當下開啟 |

## 已知限制

- 原型的 `requireMember()`／`requireAdmin()` 只讀 cookie，**不證明正式版的權限與安全**。
- 自訂 lint 是靜態分析：別名（`const w = window; w.localStorage`）與 `w.Date` 已攔，但動態組字串（`w["Da" + "te"]`）、`Reflect.get(window, k)`、經函式參數傳入的物件、`eval` 攔不到，以 code review 補足。`.Date`／`.DateTimeFormat`／`.localStorage` 屬性一律報錯，可能有誤報。
- 小字級與焦點環 lint 只檢查 TS／TSX 字串，不檢查 `.css` 檔。
- layout 讀 `cookies()` 使所有頁面為動態渲染（原型無妨；正式版建議改內聯腳本，見設計計畫 §8.11）。
- 資料只存在單一瀏覽器（localStorage），換瀏覽器或裝置看不到。
- 2026-10-31 安全升級後，`npm audit --omit=dev` 為 0；全量為 9 moderate，全數來自開發用 ESLint 工具鏈的 minimatch 10.2.6（GHSA-g3hv-75wg-m249）。目前未使用觸發漏洞所需的 `optimizationLevel >= 2`，業主選 A 接受殘留並等上游支援修補主版本；不加 override、不降版、不把 audit 加進 CI。

## 結帳階段 A（checkout-phase-a）

前端原型已重整購買流程：一單一商品，沒有購物車頁，結帳就是商品確認入口。購買卡只留價格、期限句、立即購買及佔位。結帳含 4 步、購買人唯讀提示、必填台灣手機、商品／計時、銀行轉帳一句說明與 FAQ、收合發票、BR-32 退款（退款說明只在結帳頁）、必勾同意與訂單明細；送出按鈕永不停用，驗證失敗保留值並聚焦錯誤摘要。

沒有登入閘或訂單持久化；只以 sessionStorage 暫存手機字串供「登入」交接，成功建立或一般離開清除。同意與發票不暫存。條款 `termsBody=null`／`TERMS_VERSION="placeholder"`，顯示固定佔位，空白條款不得上線。完整行為、新增測試及計數見 `docs/course-page-notes.md`。此機 3100 為其他服務；請用 `E2E_PORT=3190 npm run ci`，結帳三張截圖用 `E2E_PORT=3190 SCREEN_SCOPE=checkout npm run screens`。

階段 A 本機完整 CI：`E2E_PORT=3190 npm run ci` 全綠，Vitest 214、守門測試 29、E2E 106 通過／4 略過（基準 159／29／72＋4 略過）；對比 157 組，非預期不通過 0。G-12 目前只做結構檢查，真名禁用字串未提供。

PM1：`SCREEN_SCOPE=pm1 E2E_PORT=3190 npm run screens` 產生元件展示頁與面板的深淺色、390／1280 截圖，既有截圖範圍不變。

## 部署支援（尚未部署）

部署支援已實作，PC-11 的實際部署操作仍待業主決定時點並另行授權；本次只推分支，不建立或連結平台專案。業主已於 2026-10-31 決定：目前只做本人自測、使用 Hobby 免費方案、不付費、不先問 Support；只用受保護 Preview，採 All Deployments＋Vercel Authentication＋Shareable Link，連結只給主持人與業主。每輪測完撤銷連結，結束後刪除部署。

G-02 保留既有本機規則；新增雲端 Preview 目標，要求平台旗標及兩個環境分類均符合 Preview、沒有其他平台變數、原型與遙測守門通過、講師匿名、未設定業主姓名、面板不開放。production 一律拒絕，不做 bootstrap。設定停用 main 自動部署，建置經原有 npm prebuild 守門；Node 固定 24。

新增或需留意的變數只列名稱與用途，實際設定由業主自行處理：

| 名稱 | 用途 |
| --- | --- |
| `PROTO_DEPLOY_TARGET` | 選擇本機或嚴格 Preview 目標 |
| `VERCEL`、`VERCEL_ENV`、`VERCEL_TARGET_ENV` | 平台自動提供；缺少或環境不符即拒絕 |
| `PROTO_HOST_PANEL` | 分享用面板鎖定，不開放 |
| `PROTO_INSTRUCTOR_MODE` | Preview 必須匿名 |
| `PROTO_OWNER_DISPLAY_NAME` | Preview 不得設定 |
| `PROTO_HOST_CODE` | 選用；主持人需要面板時由業主設定，不能當作安全機制 |
| `BASE_URL` | 本機冒煙測試指定來源，必填；不接受分享連結參數 |
| `PROTO_SMOKE_BYPASS` | 本機冒煙測試的暫用保護通行值，用完撤銷，不寫入記錄 |
| `PROTO_FORBIDDEN_STRINGS` | 由業主在本機與 GitHub secret 自行設定；不放部署平台 |

`npm run smoke:deploy` 只連指定來源，不啟動伺服器、不觸發部署；包含鎖定、頁面、對外請求、深淺 axe 與匿名檢查。未提供禁用字串時只做結構檢查。不得以通過本機測試宣稱平台保護或真機量測已驗證。分享外人前要換成無真人片段，並實跑 G-12。4G 量測使用 `docs/measurements/4g-fonts-template.md`，屬參考量測。
