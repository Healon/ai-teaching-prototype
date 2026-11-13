# 開放正式站（Vercel Production）規格

- 狀態：**業主已核定，可施工**（業主 2026-11-13 14:33–14:34 回覆 §12 六題並核准依規格施工）｜撰寫：2026-11-13（台北時間）｜撰寫者：克勞德（規劃）
- 基準：`main` = `origin/main` `17c994a`（PM3 已合併；Preview 守門來自 `3362efa`）
- 依據：業主 2026-11-13 14:21 指示「先寫開放正式站的規格，業主看過後才由 Coco 施工」；`AGENTS.md`、`spec.md`、`handoff.md`、`README.md`、`docs/PM3_REPORT.md`；舊規格（未進 git，唯讀參考）`/workspace/ai-teaching-prototype/docs/plan/vercel_deploy_plan.md`、`security_upgrade_plan.md`
- 本文件只是規格：沒有改程式、沒有動 Vercel、沒有部署、沒有 commit。沒有讀任何 `.env*`、`.vercel/`、秘密檔，也沒有執行任何 vercel 指令。
- 文中「未驗證」表示克勞德沒有親自跑過或查過，施工或業主操作時要實測。

## 1. 一句話結論

在建置守門 `ci/guard-build-env.mjs` 新增一個和 Preview 同樣嚴格的 `vercel-production` 目標（只認真正的 Production 環境、講師匿名、沒有真名、面板關閉、遙測關閉、沒有其他平台），本機與 Preview 規則一字不改；全站維持 noindex；**開放前要實跑真名比對**，再由業主在 Vercel 設定變數、把保護範圍改成只保護 Preview，並手動把驗過的版本升為正式。正式站任何知道網址的人都能看（Q1-A），只在受測期間開放（Q6-A）。

備註：課程頁示範影片維持原片公開（Q2-C），業主說明「影片中為合作授課老師，已取得同意」，業主接受公開，不列為開放前置條件。

## 2. 現況：守門條件與正式建置為什麼失敗

### 2.1 建置流程

1. Vercel 依 `vercel.json:4` 執行 `node ci/guard-deps.mjs && node ci/guard-env.mjs && npm run build`。
2. `npm run build` 先觸發 `package.json` 的 `prebuild`：`NEXT_TELEMETRY_DISABLED=1 node ci/guard-build-env.mjs`。
3. 守門通過才跑 `next build`；`next.config.ts:4-8` 另外再檢查一次 `PROTOTYPE=1`（G-01）。

### 2.2 `ci/guard-build-env.mjs` 現行條件（逐條）

| # | 條件 | 適用 | 位置 |
| --- | --- | --- | --- |
| 1 | `PROTOTYPE` 必須是 `1`（G-01） | 全部 | `ci/guard-build-env.mjs:21` |
| 2 | 目標不是 `vercel-preview` 時，`PROTO_DEPLOY_TARGET` 必須是 `local`；否則印「[G-02] PROTO_DEPLOY_TARGET 必須為 local…v0.4 僅本機預覽，部署尚未核可」 | 本機 | `:14`、`:20`、`:22-24` |
| 3 | 平台變數清單：`VERCEL`、`VERCEL_ENV`、`VERCEL_URL`… `NETLIFY`、`CF_PAGES`、`RENDER`、`RAILWAY_ENVIRONMENT`；前綴 `VERCEL_`、`NETLIFY_`、`CF_PAGES_` | 全部 | `:12-13`、`:25-28` |
| 4 | Preview：`VERCEL=1`、`VERCEL_ENV=preview`、`VERCEL_TARGET_ENV=preview` 三者都要成立 | Preview | `:30-32` |
| 5 | Preview：不得有 Vercel 以外的平台變數 | Preview | `:33` |
| 6 | Preview：`PROTO_INSTRUCTOR_MODE` 必須是 `anonymous` | Preview | `:34` |
| 7 | Preview：不得設定 `PROTO_OWNER_DISPLAY_NAME`（空字串也算有設） | Preview | `:35` |
| 8 | Preview：`PROTO_HOST_PANEL` 去空白、轉小寫後不得是 `open` | Preview | `:36` |
| 9 | 本機：只要出現任何平台變數就中止 | 本機 | `:38` |
| 10 | `NODE_ENV` 有值時只能是 `development`／`production`／`test` | 全部 | `:15`、`:39-41` |
| 11 | `NEXT_TELEMETRY_DISABLED` 必須是 `1`（G-05） | 全部 | `:42` |
| 12 | 守門讀 `.env*` 檔（`@next/env`）再以 `process.env` 覆蓋，失敗就 exit 1 | 全部 | `:47-55`、`ci/load-env.mjs:5-8` |

相關的其他守門：`ci/guard-env.mjs:8-11`（G-04 禁用前綴 `SUPABASE_`、`RESEND_`、`STRIPE_` 等）、`ci/guard-deps.mjs:7-16`（G-03 禁用套件，含 `@vercel/analytics`、`@vercel/speed-insights`）。

### 2.3 為什麼 Production 建置一定失敗

Production 建置時 Vercel 會給 `VERCEL_ENV=production`、`VERCEL_TARGET_ENV=production`：

- 若 Production 範圍沒設 `PROTO_DEPLOY_TARGET`（或設成 `local`）：走本機規則，條件 2 不過（目標不是 `local`）或條件 9 不過（有 `VERCEL*` 變數）→ 中止，這就是業主看到的「[G-02] PROTO_DEPLOY_TARGET 必須為 local…」。
- 若設成 `vercel-preview`：條件 4 不過（`VERCEL_ENV` 不是 `preview`）→ 中止。
- 若 Production 範圍連 `PROTOTYPE` 都沒設：條件 1 也不過。

這是當初刻意的設計（舊規格 §2.1：「Production 範圍留空，production 建置連 G-01 都過不了」），現在要開放，就必須新增一個明確的正式目標，而不是放寬 Preview 或本機規則。

另有兩個相關現況：

- `vercel.json:6-8` 設 `git.deploymentEnabled.main = false`：合併到 `main` 不會自動部署。
- `ci/__tests__/guard-build-env.test.mjs:22`、`:38-43`、`:80`、`:107-112` 目前「斷言 production 會中止」，這些案例施工時**一條都不改**，新增的目標要用不同的目標名稱，所以它們仍會中止。

## 3. 新守門目標 `vercel-production`

### 3.1 放行條件（全部成立才放行）

| # | 條件 | 失敗訊息（只印變數名，不印值） |
| --- | --- | --- |
| P1 | `PROTO_DEPLOY_TARGET === "vercel-production"`（大小寫、空白都要完全一致） | 不符就走原本的本機規則 |
| P2 | `PROTOTYPE === "1"` | `[G-01] Production 缺原型旗標` |
| P3 | `VERCEL === "1"` 且 `VERCEL_ENV === "production"` 且 `VERCEL_TARGET_ENV === "production"` | `[G-02] vercel-production 僅允許完整的 Production 平台環境` |
| P4 | 沒有 Vercel 以外的平台變數（沿用 `PLATFORM_VARS`／`PLATFORM_PREFIXES` 判斷，例如 `NETLIFY`、`NETLIFY_*`、`CF_PAGES*`、`RENDER`、`RAILWAY_ENVIRONMENT`、`NOW_REGION`） | `[G-02] Production 不允許其他雲端平台變數` |
| P5 | `PROTO_INSTRUCTOR_MODE === "anonymous"`（未設定也算失敗） | `[G-02] Production 必須使用匿名講師模式` |
| P6 | `PROTO_OWNER_DISPLAY_NAME` 不存在（空字串也算存在） | `[G-02] Production 不得設定業主姓名` |
| P7 | 面板：`PROTO_HOST_PANEL` 去空白、轉小寫後**必須是 `off`**（業主 Q3-A） | `[G-02] Production 面板必須關閉` |
| P8 | `PROTO_HOST_CODE` 不存在（空字串也算存在；面板關了，正式環境不得有解鎖代碼，業主 Q3-A） | `[G-02] Production 不得設定主持人代碼` |
| P9 | `PROTO_FORBIDDEN_STRINGS` 不存在（真名清單只放本機與 GitHub secret） | `[G-12] Production 不得設定禁用字串清單` |
| P10 | `NODE_ENV` 未設或為 `development`／`production`／`test`（沿用條件 10） | `[G-02] Production NODE_ENV 不正常` |
| P11 | `NEXT_TELEMETRY_DISABLED === "1"`（沿用條件 11） | 沿用 `[G-05]` 訊息 |

通過時只印：`guard-build-env：通過（目標 vercel-production、面板 off）`。不得印出任何變數的值。

### 3.2 反向保護（一定要中止的組合）

- 目標 `vercel-production`，但 `VERCEL_ENV=preview`、或缺 `VERCEL`、或 `VERCEL_TARGET_ENV` 不符 → 中止（避免把正式設定拿去建 Preview）。
- 目標 `vercel-preview`，但 `VERCEL_ENV=production` → 照舊中止（既有測試已涵蓋）。
- 目標 `local` 或未設定，但有任何 `VERCEL*` → 照舊中止。
- 目標是其他字串（例如 `vercel`、`production`、`prod`、`Vercel-Production`）→ 照舊中止。

### 3.3 不變的部分

- **本機規則（條件 2、9）與 Preview 規則（條件 4～8）一字不改**，既有測試案例一條都不改、不刪。
- 實作方式建議：新增常數 `PRODUCTION_TARGET = "vercel-production"`，把 `:22`、`:38` 的 `!preview` 改成「既不是 Preview 也不是 Production」，Production 的檢查寫成和 Preview 平行的一段。只允許這種結構調整，不得改動 Preview 段的判斷。
- `next.config.ts`、`app/robots.ts`、`app/layout.tsx` 的 noindex（G-06）不分目標，不改。
- `lib/host-mode.ts` 不改：`off` 時 `hostPanelAvailable()` 一律 false，版面不輸出面板，`/dev/identity`、`/dev/verify-branch` 回 403，`/dev/host/unlock` 不會發 cookie（`app/dev/host/unlock/route.ts:6`）。

## 4. Vercel Production 環境變數

只寫非機密值。這一步由**業主本人**在 Vercel 後台做（Settings → Environment Variables，範圍只勾 **Production**），Coco 和克勞德都不做。Preview 範圍的現有變數不動。

### 4.1 要設定的變數

| 名稱 | 值 | 說明 |
| --- | --- | --- |
| `PROTOTYPE` | `1` | G-01 原型旗標 |
| `PROTO_DEPLOY_TARGET` | `vercel-production` | 新目標名稱；只設在 Production 範圍 |
| `NEXT_TELEMETRY_DISABLED` | `1` | G-05；npm scripts 已會設，這裡再設一次當保險 |
| `PROTO_INSTRUCTOR_MODE` | `anonymous` | 講師一律「講師 A／B」 |
| `PROTO_HOST_PANEL` | `off` | 業主 Q3-A：正式站面板完全關閉 |

平台自動提供（不用手設，但要確認專案已開啟「自動提供系統環境變數」）：`VERCEL`、`VERCEL_ENV`、`VERCEL_TARGET_ENV`。沒提供時 P3 會中止建置。

### 4.2 Production 範圍必須「不存在」的變數

| 名稱 | 理由 |
| --- | --- |
| `PROTO_OWNER_DISPLAY_NAME` | 含真名；P6 會擋 |
| `PROTO_HOST_CODE` | 面板關閉，正式環境不得有解鎖代碼（業主 Q3-A）；P8 會擋 |
| `PROTO_FORBIDDEN_STRINGS` | 真名清單本身；P9 會擋 |
| `NODE_ENV` | 不要手設，交給 Vercel |
| G-04 禁用前綴：`SUPABASE_*`、`NEXT_PUBLIC_SUPABASE_*`、`RESEND_*`、`CLOUDFLARE_*`、`STREAM_*`、`SMTP_*`、`POSTMARK_*`、`STRIPE_*`、`SENDGRID_*`、`MAILGUN_*` | 原型不連真實服務、沒有金流；`guard-env` 會擋 |
| 其他平台：`NETLIFY*`、`CF_PAGES*`、`RENDER`、`RAILWAY_ENVIRONMENT` | P4 會擋 |
| 任何 token、密碼、API key | 原型不需要任何機密 |

### 4.3 Vercel 介面上要一併確認的設定（業主操作，非變數）

| 設定 | 要的狀態 | 理由 |
| --- | --- | --- |
| Deployment Protection 範圍 | 業主 Q1-A：改成「只保護 Preview」（Standard Protection），正式網域公開，知道網址的人都能看；不用分享連結、不用付費密碼保護。Preview 仍需 Vercel 登入／分享連結 | 現行是 All Deployments（舊規格 Q2=A），不改的話正式站也進不去。只在受測期間開放（Q6-A），測完照 §9-A 改回 |
| Vercel Toolbar | Production 關閉 | 避免頁面向 `vercel.live` 發請求（G-05） |
| Web Analytics、Speed Insights | 不開 | G-05；套件本來就被 G-03 擋 |
| 自訂網域 | 不綁（業主 Q5-A） | 見 §8 |
| 方案 | 維持 Hobby（業主 Q6-A） | 不升級付費方案 |

## 5. 設定檔要改什麼（列出，不動手）

| 檔案 | 改法 | 依據 |
| --- | --- | --- |
| `ci/guard-build-env.mjs` | 新增 `vercel-production` 目標與 P1～P11；檔頭註解補一行說明；通過訊息加 Production 版本 | §3 |
| `ci/__tests__/guard-build-env.test.mjs` | 只新增案例，見 §6 | §6 |
| `ci/__tests__/vercel-config.test.mjs` | 只新增案例，見 §6 | §6 |
| `README.md` | 「環境設定」表 `PROTO_DEPLOY_TARGET` 的說明改為「`local`（本機）／`vercel-preview`／`vercel-production`，各自的條件見 `ci/guard-build-env.mjs`」；「延後事項」表的 Vercel 部署一列改寫為「Preview 已開放；Production 依 `docs/plan/PROD_open_plan.md`」 | 文件同步 |
| `vercel.json` | **不改**（業主 Q4-A：合併 `main` 不自動上線，`git.deploymentEnabled.main` 維持 `false`，正式版由業主在 Vercel 手動升級） | Q4 |
| `package.json` | **不改**。`description` 仍寫 "Local preview only."，屬過時文字但改了會動到受守門檔案，留到之後一併處理（記在 notes） | 範圍最小 |
| `.github/workflows/ci.yml` | **不改**，CI 仍以 `local` 目標建置 | — |
| `next.config.ts`、`app/robots.ts`、`app/layout.tsx` | **不改**，noindex 維持 | §7 |
| `spec.md`、`handoff.md`、`docs/project-memory.md` | Coco 不改；驗收後由克勞德在交付時更新 | `CLAUDE.md` 分工 |

## 6. 要新增的測試與指令

### 6.1 `ci/__tests__/guard-build-env.test.mjs`（只新增 `describe("Vercel Production 嚴格目標")`）

基準物件：

```js
const PRODUCTION = {
  ...LOCAL,
  PROTO_DEPLOY_TARGET: "vercel-production",
  VERCEL: "1",
  VERCEL_ENV: "production",
  VERCEL_TARGET_ENV: "production",
  PROTO_INSTRUCTOR_MODE: "anonymous",
  PROTO_HOST_PANEL: "off",
};
```

放行（各一案例）：

1. `PRODUCTION` 原樣 → `{ ok: true, errors: [] }`
2. `PRODUCTION` ＋ `NODE_ENV: "production"` → ok
3. `PRODUCTION` ＋ `PROTO_HOST_PANEL: " OFF "` → ok（去空白、轉小寫）

拒絕（每個條件至少一案例，斷言 `ok === false` 且訊息含對應關鍵字）：

| 條件 | 案例 |
| --- | --- |
| P2 | 缺 `PROTOTYPE`；`PROTOTYPE: "0"` |
| P3 | `VERCEL_ENV: "preview"`；缺 `VERCEL_ENV`；缺 `VERCEL`；`VERCEL: "0"`；`VERCEL_TARGET_ENV: "preview"`；缺 `VERCEL_TARGET_ENV` |
| P1 | `PROTO_DEPLOY_TARGET: "Vercel-Production"`；`"production"`；`"vercel-production "`（尾端空白）→ 都走本機規則而中止 |
| P4 | `NETLIFY: "1"`；`CF_PAGES_BRANCH: "FAKE_BRANCH"`；`NOW_REGION: "FAKE_REGION"`；`RENDER: "1"` |
| P5 | `PROTO_INSTRUCTOR_MODE: "owner"`；缺 `PROTO_INSTRUCTOR_MODE` |
| P6 | `PROTO_OWNER_DISPLAY_NAME: "FAKE_OWNER_NAME"`；`PROTO_OWNER_DISPLAY_NAME: ""` |
| P7 | `PROTO_HOST_PANEL: "locked"`；缺 `PROTO_HOST_PANEL`；`"open"`；`" OPEN "` |
| P8 | `PROTO_HOST_CODE: "FAKE_CODE"`；`PROTO_HOST_CODE: ""` |
| P9 | `PROTO_FORBIDDEN_STRINGS: "FAKE_A,FAKE_B"` |
| P10 | `NODE_ENV: "staging"` |
| P11 | 缺 `NEXT_TELEMETRY_DISABLED`；`NEXT_TELEMETRY_DISABLED: "0"` |
| 交叉 | Preview 基準物件只把 `PROTO_DEPLOY_TARGET` 換成 `vercel-production`（環境仍是 preview）→ 中止 |

訊息不洩值：對 P6、P8、P9 的案例另外斷言 `errors.join()` **不含** `FAKE_OWNER_NAME`、`FAKE_CODE`、`FAKE_A`。

整合（實際執行程序）：

1. `npm run build`，環境 = `baseEnv({ ...PRODUCTION, VERCEL_ENV: "preview" })` → exit 非 0、輸出含 `guard-build-env：中止建置`、不含 `Creating an optimized production build`。
2. `node <ROOT>/ci/guard-build-env.mjs`，`cwd` 設為 `tmpDir()`（空目錄，不會載入任何 `.env*`），環境 = `baseEnv(PRODUCTION)` → exit 0、輸出含 `目標 vercel-production、面板 off`。
   - 用空目錄是為了不讀到 repo 內的 `.env.local`；不得為了讓測試過而讀取或修改任何 `.env*`。
   - 若此案例因 `@next/env` 的解析位置失敗，寫 `STOP.json`（`type: spec`），不要自行改寫守門的載入方式。

既有案例（`:8-112`）**一條都不改**，全部要繼續通過，尤其 `:22`、`:38`、`:80`、`:107`（production 在舊目標下仍中止）。

### 6.2 `ci/__tests__/vercel-config.test.mjs`（只新增）

1. **不得有其他平台設定檔**：`git ls-files` 的結果不得含 `netlify.toml`、`_redirects`、`wrangler.toml`、`wrangler.json`、`wrangler.jsonc`、`render.yaml`、`railway.json`、`railway.toml`、`fly.toml`、`amplify.yml`、`app.yaml`、`Procfile`、`Dockerfile`、`.platform.app.yaml`（目前已確認都沒有：`git ls-files` 篩選結果為空）。
2. **vercel.json 不得有會繞過守門或內嵌設定的欄位**：沒有 `env`、`build.env`（既有）、沒有 `crons`、沒有 `rewrites`／`redirects` 指向外部網址（`http` 開頭）；`buildCommand` 必須包含 `ci/guard-deps.mjs`、`ci/guard-env.mjs`、`npm run build` 三段且順序不變（既有斷言已鎖完整字串，新增案例改為逐段說明失敗原因，選做）。
3. **noindex 不分目標**：讀 `next.config.ts` 原始碼，斷言含 `X-Robots-Tag` 與 `noindex, nofollow`，且該段不在任何 `PROTO_DEPLOY_TARGET` 條件內（簡單字串檢查：檔內不出現 `PROTO_DEPLOY_TARGET`）。`app/robots.ts` 同理斷言含 `disallow: "/"`。

### 6.3 要跑的指令

確切指令與紀錄檔路徑見 §11（T0～T4）。概要：

```bash
node --test ci/__tests__/guard-build-env.test.mjs ci/__tests__/vercel-config.test.mjs   # 新案例在實作前要失敗，實作後全過
( unset CLOUDFLARE_STREAM_API_TOKEN; export E2E_PORT=3190 …; npm run ci )             # 完整 CI，等同 GitHub Actions
npm audit --omit=dev                                                                    # 必須為 0
```

既有 E2E 已涵蓋 noindex（`e2e/noindex.spec.ts`）、無對外請求、匿名、原型色帶，本次不新增 E2E。

## 7. 公開站會露出什麼、隱私與 noindex 建議

### 7.1 會露出的內容

- 全站假資料：課程、訂單、收款資訊都是示範值（例：`fixtures/seed/payment-info.ts` 的「示範銀行」、銀行代碼 `000`、帳號 `000012345678`、戶名「示範有限公司」）。
- 每頁頂端固定「原型｜示範資料，非正式網站」色帶（G-08）；頁尾寫「不收集真實個資、不連真實服務、不收款」（`app/layout.tsx:104`）；站名後都有「（原型）」。
- 講師一律「講師 A／B」（`lib/instructor.ts:13-19`，即使設成 owner 目前也只回佔位）。
- 「示範工具」導覽與 `/dev` 頁會出現；面板關閉時只看得到說明文字，不能切身分。
- **示範影片** `public/media/sample-clip.mp4`：畫面含真人面孔與暱稱（`handoff.md:47`）。業主決定維持原片公開（Q2-C），並說明：「影片中為合作授課老師，已取得同意」。
- 原始碼不公開；但瀏覽器拿得到的前端程式與 `public/` 檔案任何人都能下載。

### 7.2 隱私注意事項

| 風險 | 說明 | 處理 |
| --- | --- | --- |
| 影片露臉 | 示範影片是原片，畫面有真人面孔與暱稱。舊規格 Q4 原本決定「分享外人前換成無真人片段」，業主 2026-11-13 改為維持原片公開（Q2-C）。業主原話：「影片中為合作授課老師，已取得同意」 | 不換檔、不另開卡；業主接受公開。不列為開放前置條件 |
| 真名比對從未實跑 | `PROTO_FORBIDDEN_STRINGS` 一直是空的，G-12 只做結構檢查（`handoff.md:48`） | **開放前必做**：業主在本機 `.env.local` 與 GitHub secret 設好後，跑一次 `npm run guards` 與 E2E 匿名測試，結果只記「無命中」，不記字串（舊規格 Q5=A） |
| 訪客輸入真實個資 | 註冊頁提示「建議填寫真實姓名」（`lib/copy/index.ts:156`），結帳要填手機。資料只存在訪客自己的 cookie／sessionStorage，不寫資料庫；但表單會送到 Vercel 的函式處理（`app/(auth)/actions.ts`、`app/(public)/checkout/course/[id]/actions.ts`） | 色帶與頁尾已說明是示範；Vercel 是否記錄請求內容未驗證。本規格不改文案（不加範圍），列入驗收的手機檢查讓業主判斷是否要另開文案卡 |
| 假收款資訊被當真 | 有人真的去轉帳 | 帳號是明顯假值（全 0 開頭、代碼 000）、每頁色帶；noindex 讓陌生人不易搜到 |
| 手動偽造 cookie | `proto_identity` 可手設成示範管理員看 `/admin`（舊規格 §2.2）；只影響該訪客自己的瀏覽器、只有假資料 | 接受，與 Preview 相同；面板 `off` 後連代碼解鎖都沒有 |
| 公開期間被轉傳、被認定商業使用 | Hobby 方案條款限非商業使用 | 只在受測期間開放（Q6-A），測完照 §9-A 關閉 |
| 被誤認為正式站 | 站名、課程看起來像真的 | 色帶、「（原型）」字樣、noindex |

### 7.3 noindex：維持全擋（不改）

**建議維持現行三層 noindex，不做任何改動**：

1. 全站回應標頭 `X-Robots-Tag: noindex, nofollow`（`next.config.ts:15-21`）
2. `<meta name="robots" content="noindex, nofollow">`（`app/layout.tsx:41`）
3. `robots.txt` 全擋 `Disallow: /`（`app/robots.ts:4-6`）

理由：

- 原型的目的是讓受測者「看得懂、做得完」，不是讓陌生人搜到；被搜尋引擎收錄後，假課程、假收款資訊可能被當成真的。
- 正式產品之後會用另一個網域與 repo；現在被收錄的內容會和日後正式站搶搜尋結果，撤下也要時間。
- `spec.md:19`、`:73` 已把「不被索引」定為原型原則與 G-06 守門，改它要另外修守門與測試，不在本次範圍。
- 注意：noindex 只擋「搜尋引擎收錄」，**不等於隱藏**——知道網址的人都能看。業主已選 Q1-A，接受這一點。

## 8. 正式網域

- 從 repo 看得到的：Vercel 專案名稱 `healons-projects/ai-teaching-prototype`（業主提供），repo 內沒有任何正式網址紀錄，`vercel.json` 也沒有網域設定。
- 推斷：Vercel 預設正式網域通常是 `<專案名稱>.vercel.app`，也就是 `ai-teaching-prototype.vercel.app`；但若該名稱已被別人用掉，Vercel 會改用加上團隊或亂數字尾的名稱。**實際網域待業主確認**（在 Vercel 專案的 Domains 頁看即可；本次依規定沒有執行任何 vercel 指令查詢）。
- 業主決定（Q5-A）：先用 Vercel 預設的 `*.vercel.app` 網域，不綁自訂網域；**實際名稱待業主在 Vercel 專案的 Domains 頁確認**。

## 9. 回滾計畫

出問題（例如發現真名、頁面壞掉、被大量轉傳）或受測期間結束（Q6-A）時，依嚴重程度由快到慢。示範影片是業主已同意公開的原片（Q2-C），本身不是回滾理由；若之後業主改變決定，同樣用 A 先關閉。

**A. 立即讓正式站不能看（最快，約 1 分鐘，業主操作）**

1. Vercel → 專案 → Settings → Deployment Protection，把範圍改回 **All Deployments**（Vercel 登入）。正式網域立刻需要登入才能看。
2. 確認：手機用行動網路、未登入開正式網址，應看到 Vercel 登入頁。
3. 在 `/workspace/ai-teaching-prototype/docs/handoff/PROD/` 記錄時間與原因（不寫網址以外的連結、不寫密碼）。

**B. 退回上一個正式版本（內容有錯但不涉及隱私，業主操作）**

1. Vercel → 專案 → Deployments，篩選 Production，找到上一個正常的正式部署。
2. 用 Instant Rollback（或該部署的「Promote to Production」）把它設回正式。Instant Rollback 不重新建置，所以不受守門影響。
3. 注意：**第一次開放時沒有「上一個正式版本」**（目前所有 Production 建置都失敗），這時只能用 A。
4. 確認：開正式網址，檢查頁面是預期版本。

**C. 從程式關掉正式目標（要 commit／PR／合併，各要業主授權）**

1. 開分支，`git revert` 新增 `vercel-production` 的 commit（不改寫歷史、不 force push）。
2. 跑 `E2E_PORT=3190 npm run ci` 全綠。
3. 經業主授權推送、開 PR、合併。之後任何新的正式建置都會被守門中止。
4. 注意：C **不會**下架已上線的正式部署，一定要搭配 A。

**D. 移除正式變數（防止誤建置，業主操作）**

1. Vercel → Settings → Environment Variables，刪除 Production 範圍的 `PROTO_DEPLOY_TARGET`（或改成 `local`）。下一次正式建置會被 G-02 中止。
2. 同樣不會下架既有部署，搭配 A。

若涉及真名：先做 A，再請業主決定是否要 Vercel 刪除該部署（刪除要業主列路徑同意，照硬規則 2 的精神逐項確認）。

## 10. 驗收標準（可勾選）

**本機（克勞德驗收 Coco 成果）**

- [ ] 分支 `phase/prod-open` 從 `origin/main` `17c994a` 開出；只有本機 commit，沒有 push
- [ ] `git diff --name-only 17c994a` 只含：`ci/guard-build-env.mjs`、`ci/__tests__/guard-build-env.test.mjs`、`ci/__tests__/vercel-config.test.mjs`、`README.md`、`docs/prod-open-notes.md`、`docs/plan/PROD_open_plan.md`（`vercel.json` 不得出現，業主 Q4-A）
- [ ] 既有測試案例無任何修改或刪除（`git diff` 只見新增行，結構調整只在 `guard-build-env.mjs`）
- [ ] 新測試在實作前失敗的紀錄寫在 REPORT（`/workspace/ai-teaching-prototype/docs/handoff/PROD/REPORT.md`）
- [ ] `node --test ci/__tests__/*.test.mjs` 全過，數量 = 基準 ＋ 新增數
- [ ] T4 完整 CI（§11 指令）exit 0；Vitest、守門、E2E 通過／略過、對比數字附紀錄檔路徑，和 T0 基準比不減少、略過不增加
- [ ] `npm run guards` exit 0；REPORT 的 G-12 結果只寫「無命中／有命中／清單為空未比對」三者之一，不含任何字串
- [ ] 沒有新套件、沒有 `skip`／`only`／retries／加長 timeout
- [ ] 守門通過訊息與所有錯誤訊息不含任何變數值

**開放前置（業主）**

- [ ] G-12 真名比對已實跑：本機 `node ci/anonymity-grep.mjs` 顯示「＋git grep … 個禁用字串」且通過，GitHub Actions 同樣通過（若 Coco 回報「清單為空未比對」，要業主在本機設好清單後再跑一次）
- [ ] `npm audit --omit=dev` 為 0
- [ ] 業主分別授權：推送分支、開 PR、合併

**Preview 驗證（新程式合併前）**

- [ ] 分支的 Preview 建置成功，建置紀錄顯示「通過（目標 vercel-preview、面板 locked）」——證明 Preview 規則沒被改壞
- [ ] Preview 仍需 Vercel 登入或分享連結才能看

**Production 建置**

- [ ] Production 範圍變數依 §4.1 設定，§4.2 的變數都不存在（業主在後台目視確認）
- [ ] Deployment Protection 已改成只保護 Preview（Q1-A）
- [ ] 由業主在 Vercel 手動把驗過的部署升為正式（Q4-A）；是否會以 Production 變數重新建置，第一次操作時實測（未驗證）
- [ ] 正式建置紀錄顯示「guard-build-env：通過（目標 vercel-production、面板 off）」，且沒有印出任何值
- [ ] 部署狀態 Ready，對應的 commit 與 GitHub Actions 綠燈的 commit 相同

**正式站檢查（業主手機為主）**

- [ ] 手機 390 寬、行動網路、未登入：正式網址打得開，首頁、課程頁、結帳頁、訂單頁正常
- [ ] 每頁有原型色帶；頁尾有「不收集真實個資…」
- [ ] 看不到「示範面板」按鈕；`/dev/host` 顯示不可用；在 `/dev` 試切身分無效
- [ ] 講師只顯示「講師 A／B」（課程頁影片為原片，業主已同意公開，不在檢查範圍）
- [ ] 正式網址（`*.vercel.app`）已由業主在 Domains 頁確認實際名稱（Q5-A）
- [ ] 深色、淺色兩種主題都看一次
- [ ] 瀏覽器開發工具（或請克勞德協助）：網路請求只有正式網域本身，沒有 `vercel.live` 或其他外部網址

**noindex**

- [ ] `curl -sI <正式網址>/` 回應含 `x-robots-tag: noindex, nofollow`
- [ ] `<正式網址>/robots.txt` 內容為 `Disallow: /`
- [ ] 首頁原始碼含 `<meta name="robots" content="noindex, nofollow`…

**匿名**

- [ ] 正式站各頁搜尋不到真名、真實站名、公司名、個人 email（G-12 實跑結果＋業主目視）
- [ ] Vercel 建置紀錄與 REPORT 裡沒有任何真名或變數值

## 11. Coco 施工卡（業主已核准，可直接執行）

**名稱**：`PROD`｜工作位置：`/workspace/proto-main`（git worktree）｜分支：從 `origin/main` `17c994a` 開 `phase/prod-open`

**交接資料夾（不進 git、不提交）**：`/workspace/ai-teaching-prototype/docs/handoff/PROD/`（`REPORT.md`，必要時 `STOP.json`）

**業主決定（§12）已定案**：面板 `off`、不得有解鎖代碼（Q3-A）；`vercel.json` 不改（Q4-A）；示範影片不換、不動（Q2-C）。卡片與這些決定或實際程式不符時寫 `STOP.json`（`type: spec`）。

**開工前必讀**：`AGENTS.md`、本規格 §2～§6、`ci/guard-build-env.mjs`、`ci/__tests__/guard-build-env.test.mjs`、`ci/__tests__/vercel-config.test.mjs`、`ci/__tests__/helpers.mjs`、`ci/anonymity.mjs`、`ci/anonymity-grep.mjs`、`node_modules/next/dist/docs/` 裡與環境變數相關的指南。

### 共用：完整檢查指令（等同 GitHub Actions）

GitHub Actions（`.github/workflows/ci.yml`）先設 `PROTOTYPE=1`、`PROTO_DEPLOY_TARGET=local`、`PROTO_INSTRUCTOR_MODE=anonymous`、`NEXT_TELEMETRY_DISABLED=1`，再跑 `npm run ci`。`npm run ci`（`package.json` scripts）依序是：

1. `npm run lint`（ESLint，`--max-warnings=0`）
2. `npm run typecheck`（`next typegen` ＋ `tsc --noEmit`）
3. `npm test`（Vitest ＋ `node --test ci/__tests__/*.test.mjs` 守門測試）
4. `npm run guards`（G-03 `guard-deps` → G-04 `guard-env` → `guard-build-env` → G-12 `anonymity-grep` → `contrast` 對比）
5. `npm run build`（`prebuild` 先跑 `guard-build-env`）
6. `npm run e2e`（Playwright：`mobile-390` 與 `desktop-1280` 兩個 project，含深淺色 axe）

本機一律用下面這段（`<步驟>` 換成 `t0`／`t4`）。用子 shell，只在子程序 `unset CLOUDFLARE_STREAM_API_TOKEN`（G-04 禁用前綴；不讀、不印它的值）；E2E 用 3190 埠，不碰 3100：

```bash
cd /workspace/proto-main
( unset CLOUDFLARE_STREAM_API_TOKEN
  export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190
  npm run ci ) > /tmp/prod-<步驟>-ci.log 2>&1; echo "EXIT=$?"
```

數字從紀錄檔抄（只抄數字，不貼整段輸出）：

```bash
grep -E "^ +Tests +[0-9]+" /tmp/prod-<步驟>-ci.log                          # Vitest
grep -E "^# (tests|pass|fail|skipped)" /tmp/prod-<步驟>-ci.log                # 守門測試（node --test）
grep -E "^anonymity-grep：" /tmp/prod-<步驟>-ci.log                          # G-12（判斷方式見下節）
grep -n "contrast" /tmp/prod-<步驟>-ci.log                                   # 對比組數、非預期不通過數
grep -E "^ +[0-9]+ (passed|skipped|failed|flaky)" /tmp/prod-<步驟>-ci.log     # E2E
```

某個 grep 抓不到時，打開紀錄檔找對應段落抄數字，並在 REPORT 註明行號。

### 共用：G-12 真名比對怎麼判斷、怎麼回報

- 指令：完整檢查裡的 `npm run guards` 已包含；另外單獨跑一次並存檔：
  `( unset CLOUDFLARE_STREAM_API_TOKEN; node ci/anonymity-grep.mjs ) > /tmp/prod-<步驟>-g12.log 2>&1; echo "EXIT=$?"`
- 禁用字串清單由守門程式自己載入（來源見 `ci/anonymity.mjs:9-16`：環境變數 `PROTO_FORBIDDEN_STRINGS` 或不進 git 的 `.anonymity-strings`）。**Coco 不得讀、開、印任何 `.env*` 或 `.anonymity-strings`**，也不得自行設定 `PROTO_FORBIDDEN_STRINGS`。
- 只看 `/tmp/prod-<步驟>-g12.log` 的 `anonymity-grep：` 開頭那幾行與 EXIT 判斷：

| 紀錄檔內容 | EXIT | 回報 |
| --- | --- | --- |
| `anonymity-grep：通過（結構檢查＋git grep … 個禁用字串）` | 0 | **無命中**（真的有比對字串） |
| `anonymity-grep：失敗（G-12）`，下面有「含禁用字串」字樣 | 非 0 | **有命中**：只記檔名與「禁用字串 #序號」，立刻寫 `STOP.json`（`type: owner`） |
| `anonymity-grep：未提供禁用字串，只做結構檢查`，接著 `通過（結構檢查）` | 0 | **清單為空未比對**：記為「未實跑，需業主在本機設定後再跑」。不算失敗，但要在 REPORT 開頭標出 |
| `失敗（G-12）`，但只有結構錯誤（例如 `.gitignore 缺少…`） | 非 0 | 屬守門失敗，照停下規則處理 |

- E2E 同理：清單為空時，`e2e/anonymity.spec.ts:25` 的「所有原型頁不含禁用字串」案例會略過，這是既有略過，不是新增。
- REPORT 只寫三種結果之一：「無命中／有命中／清單為空未比對」。**絕不印出、貼上或轉述任何禁用字串。**

### 步驟

**T0 開工與基準**

- 做：
  ```bash
  cd /workspace/proto-main
  git fetch origin
  git rev-parse HEAD origin/main        # 兩行都必須是 17c994a…
  git status --short | grep -v '^??'    # 必須沒有任何輸出
  git switch -c phase/prod-open         # 從目前 HEAD（= origin/main）開新分支
  ```
  - `HEAD` 不等於 `origin/main`，或 `git status` 有非 `??` 的輸出 → 不繼續，寫 `STOP.json`（`type: owner`）。
  - 不得用 checkout 覆蓋未追蹤檔，不得 `stash`／`clean`／`reset`、不得刪檔。未追蹤的本規格檔 `docs/plan/PROD_open_plan.md` 會跟著留在新分支的工作目錄，保持原樣。
- 指令：共用完整檢查（`<步驟>` = `t0`）＋ G-12 單獨一次。
- 完成條件：exit 0；把 Vitest、守門（`node --test`）、E2E 通過／略過、對比組數與非預期不通過數、G-12 結果寫進 REPORT，附紀錄檔路徑。參考值：PM3 最終 426／29／232＋4 略過、對比 198（`docs/PM3_REPORT.md:705-708`）；`3362efa` 之後守門測試數有增加，以 T0 實跑為準。T0 不是 exit 0 → 寫 `STOP.json`（`type: owner`，基準本身就壞了）。
- 不 commit。

**T1 先寫失敗的測試**

- 改：`ci/__tests__/guard-build-env.test.mjs`、`ci/__tests__/vercel-config.test.mjs`，照 §6.1、§6.2 只新增。
- 指令：`node --test ci/__tests__/guard-build-env.test.mjs ci/__tests__/vercel-config.test.mjs > /tmp/prod-t1.log 2>&1; echo "EXIT=$?"`
- 完成條件：exit 非 0；三個放行案例與整合測試 2 **一定要失敗**（若在實作前就通過，代表測試寫錯，寫 `STOP.json` `type: spec`）。拒絕案例的 `ok === false` 此時已會成立（目前任何 production 都中止），但斷言訊息關鍵字的部分可能失敗，這是正常的；§6.2 新案例應該已通過。把失敗清單寫進 REPORT。
- commit：
  ```bash
  git add ci/__tests__/guard-build-env.test.mjs ci/__tests__/vercel-config.test.mjs
  git commit -m "test: T1 vercel-production guard cases"
  ```

**T2 實作守門**

- 改：只有 `ci/guard-build-env.mjs`，照 §3。
- 指令：
  ```bash
  node --test ci/__tests__/guard-build-env.test.mjs ci/__tests__/vercel-config.test.mjs > /tmp/prod-t2.log 2>&1; echo "EXIT=$?"
  npm run lint > /tmp/prod-t2-lint.log 2>&1; echo "EXIT=$?"
  ( unset CLOUDFLARE_STREAM_API_TOKEN; npm run guards ) > /tmp/prod-t2-guards.log 2>&1; echo "EXIT=$?"
  ```
- 完成條件：三個都 exit 0；既有案例全過；`git diff 17c994a -- ci/__tests__/guard-build-env.test.mjs` 只有新增行（`+`），沒有刪除或修改行。
- commit：
  ```bash
  git add ci/guard-build-env.mjs
  git commit -m "feat: T2 add strict vercel-production build target"
  ```

**T3 文件與規格**

- 改：`README.md`（§5 表所列兩處）；新增 `docs/prod-open-notes.md`，記錄：偏離或待確認事項（例：`package.json` 的 description 過時未改）、§6.1 整合測試用空目錄的原因、示範影片維持原片（業主 Q2-C，原話「影片中為合作授課老師，已取得同意」）。
- 本規格檔 `docs/plan/PROD_open_plan.md` 一起提交，內容不改。
- 指令：`( unset CLOUDFLARE_STREAM_API_TOKEN; npm run guards ) > /tmp/prod-t3-guards.log 2>&1; echo "EXIT=$?"`
- 完成條件：exit 0；文件不含任何變數值、網址以外的連結、真名。
- commit：
  ```bash
  git add README.md docs/prod-open-notes.md docs/plan/PROD_open_plan.md
  git commit -m "docs: T3 document vercel-production target"
  ```

**T4 最終驗證（不 commit）**

- 指令：
  - 共用完整檢查（`<步驟>` = `t4`）＋ G-12 單獨一次
  - `npm audit --omit=dev > /tmp/prod-audit.log 2>&1; echo "EXIT=$?"`
  - `git diff --name-only 17c994a`、`git log --oneline 17c994a..HEAD`、`git status --short`
- 完成條件：CI exit 0，數字和 T0 比不減少、略過不增加；audit `--omit=dev` 為 0 個弱點；diff 檔案只在 §10 第一項清單內；`git status --short` 沒有非 `??` 的輸出。
- 失敗處理：可為了分類原因重跑一次，兩次結果都記；同一問題修兩次仍失敗就寫 `STOP.json`。

### REPORT 內容（`/workspace/ai-teaching-prototype/docs/handoff/PROD/REPORT.md`，不提交）

1. 開頭：G-12 結果（三種之一；若「清單為空未比對」要明寫「未實跑，需業主在本機設定後再跑」）。
2. 分支名與三個 commit 的 hash（`git log --oneline 17c994a..HEAD`）。
3. T0 與 T4 數字對照表：Vitest、守門測試（`node --test`）、E2E 通過／略過、對比組數、非預期不通過、audit；每格附紀錄檔路徑與 exit code。
4. T1 失敗清單、T2 通過紀錄。
5. `git diff --name-only 17c994a` 結果。
6. 暫存檔清單：本次產生的全部 `/tmp/prod-*.log` 完整路徑，以及 `test-results/` 等產物路徑（只列、不刪）。
7. 偏離與未驗證項目。

### Coco 不准做的事

- **只在本機 commit**：不 push、不開 PR、不合併（硬規則 1）。
- **不部署、不執行任何 vercel 指令**（含 `vercel link`、`vercel env pull`、`vercel deploy`），不使用 Vercel MCP／API，不登入 Vercel；**不改 Vercel 環境變數**、保護設定、網域。
- 不讀、不開、不印、不改：任何 `.env*`（含 `.env.local`、`.env.example`、`.env.collector`）、`.anonymity-strings`、`.vercel/`、`.vercel-share-link.txt`、`.signing-key.json`、`auth.json`、`~/.secrets`、任何 token。
- 不執行 `env`、`printenv`、`set`；不印出任何變數值、token、cookie、密碼、bypass 值、分享連結、禁用字串。
- 不改既有測試案例、不加 `skip`／`only`／retries／加長 timeout、不改 workers。
- 不改 `vercel.json`、`package.json`、`package-lock.json`、`.github/`、`eslint*`、`playwright.config.ts`、`vitest.config.ts`、`next.config.ts`、`app/`、`lib/`、`components/`、`public/`（含示範影片）。
- 不加套件、不加任何金流或外部服務相關的東西。
- 不刪任何檔案（含 `test-results/`、`/tmp` 紀錄）；需要清理就在 REPORT 列完整路徑。
- 不 `git add .`／`-A`／`commit -a`；不 `stash`／`reset`／`clean`／`checkout -f`；不改寫歷史、不 force push。

### 停下規則

寫 `/workspace/ai-teaching-prototype/docs/handoff/PROD/STOP.json`（`{"type":"owner"或"spec","detail":"…"}`，detail 不含任何秘密或字串）後停止：

- 需要改本卡範圍外的檔案（§10 第一項清單以外）→ `type: spec`。
- 需要刪除任何檔案 → `type: owner`。
- 測試失敗，修兩次仍失敗（含 CI 兩次失敗且原因不明）→ `type: spec`。
- 規格矛盾：卡片與實際程式不符、要改既有測試才能過、§6.1 整合測試因環境載入方式失敗 → `type: spec`。
- 開工檢查不符（HEAD 不是 `17c994a`、有未提交的追蹤檔修改）、T0 基準不是 exit 0、G-12 有命中、`npm audit --omit=dev` 不為 0、需要推送／合併／部署／雲端設定／讀秘密 → `type: owner`。

## 12. 業主決定紀錄

業主於 **2026-11-13 14:33–14:34（台北時間）** 回覆以下六題，並核准依本規格施工。全部已定案，不再是待決問題。

| 題目 | 答案 | 決定內容 | 影響段落 |
| --- | --- | --- | --- |
| Q1 正式站開放給誰看 | **A**（2026-11-13） | 知道網址的人都能看：只保護 Preview，正式網域公開；不需分享連結、不付費密碼保護；靠 noindex 讓搜尋引擎找不到 | §4.3、§7.3、§10 |
| Q2 示範影片（畫面有真人臉和暱稱） | **C**（2026-11-13） | 維持原影片公開，不換檔、不另開卡。業主補充：「影片中為合作授課老師，已取得同意」 | §1、§7.1、§7.2、§9、§10、§11 |
| Q3 正式站示範面板 | **A**（2026-11-13） | 完全關閉：`PROTO_HOST_PANEL=off`，守門強制；正式環境不得有解鎖代碼（`PROTO_HOST_CODE` 不得存在） | §3.1 P7／P8、§4、§6.1、§11 |
| Q4 新版本怎麼變成正式站 | **A**（2026-11-13） | 合併 `main` 不自動上線（`vercel.json` 不改）；業主在 Vercel 手動把驗過的版本升為正式。是否會以正式變數重新建置，第一次操作時實測（未驗證） | §5、§10、§11 |
| Q5 正式網址 | **A**（2026-11-13） | 先用預設 `*.vercel.app`；實際名稱待業主在 Vercel 專案的 Domains 頁確認 | §4.3、§8、§10 |
| Q6 開放多久 | **A**（2026-11-13） | 只在受測期間開放（維持 Hobby 方案），測完照 §9-A 改回全部保護 | §4.3、§7.2、§9 |
