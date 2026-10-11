# PM0 骨架與守門：實作紀錄

日期：2026-10-11｜依據：工作計畫 v0.4（§3、§4、§5、§6.2 PM0 列、§7.1）、設計計畫 v0.4（§8、§12）｜環境：Node 20.19.2、npm 9.2.0、Google Chrome 154、Python 3.13（僅標準函式庫）

> 本原型為**非產品原型，只使用 mock 資料（示意內容）**。本文件不含任何第三方真實姓名、機構名或業主姓名。

## 1. 第一件事：Tailwind token 編譯驗證（WR-3）

- 選定 **Tailwind CSS v4.3.3**＋`@theme inline`（依 CR 建議）。`tailwind.theme.snippet.ts` 檔尾的 v4 等價寫法整理為 `styles/theme.css`；`--color-*: initial`、`--text-*: initial` 先移除預設調色盤與字級，再只定義本案 token。
- 自動測試 `tests/unit/tailwind-theme.test.ts`：以 `postcss`＋`@tailwindcss/postcss` 實際編譯（`source(none)`＋`@source inline(...)`，不依賴掃描結果），斷言：
  - 34 個顏色 class（page／surface／fg／cta／accent／bar／line／6 種 status／focus 等）都產生，且輸出為 `var(--token)`（例：`.bg-page{background-color:var(--bg-page)}`），主題切換不需重建 class；
  - 8 個字級 class 都產生且全部 ≥ 15px；**`text-xs` 編譯後為 `font-size: 0.9375rem`＝15px**，行高 1.6（不是 Tailwind 預設 12px）；
  - 圓角 `rounded-xs/sm/md/lg/xl/pill` = 5／6／8／12／16／800px；
  - 字體、陰影、間距、容器、`xs:` 斷點、`light:` 自訂變體都產生；
  - 預設 utility（`bg-red-500`、`text-gray-900`、`text-5xl`）**不產生**。
- 結果：65 項全部通過。另以 E2E 在實際頁面量 computed style：`text-xs` 元素為 `15px`、`text-base` 為 `18px`（兩個 viewport 皆通過）。
- v4 utility 名稱與 v3 snippet 不同（`bg-cta`、`text-accent`、`border-line-input`、`font-tc`／`font-heading`／`font-digits`、`shadow-float`／`shadow-glow`），全站統一使用 v4 名稱。`font-num` 改名 `font-digits`、`shadow-lg` 改名 `shadow-float`，避免 `var(--x)` 自我引用循環。

## 2. 指令實際執行結果（2026-10-11，最後一次完整執行）

| 指令 | 結果 | 摘要 |
| --- | --- | --- |
| `npm run dev` | ✅ | `✓ Ready in 397ms`；`curl http://127.0.0.1:3000/` → **200**；`/admin`（訪客）→ 404；只綁 127.0.0.1 |
| `npm run build` | ✅ | `prebuild` guard 通過 → `✓ Compiled successfully`；12 個路由（含 `/icon.svg`、`/robots.txt`）＋Proxy。另在**無對外網路**的 network namespace（`unshare -rn`，僅開 loopback；`curl registry.npmjs.org` 確認不通）中 `rm -rf .next && npm run build` 也成功 |
| `npm run start` | ✅ | `/` 200、`X-Robots-Tag: noindex, nofollow`；`/robots.txt` 為 `Disallow: /`；`/me`（訪客）307 → `/login?next=%2Fme`；`/admin`（admin cookie）200 |
| `npm run lint` | ✅ | 0 error、0 warning（`--max-warnings=0`） |
| `npm run typecheck` | ✅ | `next typegen && tsc --noEmit` 無錯誤 |
| `npm test` | ✅ | vitest：5 檔 **152 通過**；node:test：**29 通過**、0 失敗 |
| `npm run guards` | ✅ | guard-deps／guard-env／guard-build-env 通過；anonymity-grep「未提供禁用字串，只做結構檢查」→ 通過；contrast 157 組、非預期不通過 0 |
| `npm run e2e` | ✅ | **52 通過、2 略過**（2 個為「未提供禁用字串」時依設計略過的 G-12 字串比對；mobile-390／desktop-1280 各 1） |
| `npm run ci` | ✅ | lint → typecheck → test → guards → build → e2e 一條指令全數通過，結束碼 0，約 36 秒 |
| `npm run screens` | ✅ | 正式建置（`next start`）拍 4 張到 `docs/screens/` |

G-12 另以手動方式驗證禁用字串路徑：`PROTO_FORBIDDEN_STRINGS=<不存在的字串>` → E2E 兩項通過；`PROTO_FORBIDDEN_STRINGS=示範課程網`（故意用站上的中性示範名）→ E2E「/ HTML」失敗、`anonymity-grep` 列出 2 個檔案並以非 0 結束（只印字串序號）。

## 3. 驗收項逐項（工作計畫 §6.2 PM0 列）

| # | 驗收項 | 判定 | 證據 |
| --- | --- | --- | --- |
| 1 | 本機 repo（本機 git、無 remote） | 通過 | `/workspace/ai-teaching-prototype`，`git init -b main`，`git remote -v` 為空；作者 `Prototype Dev <proto@localhost>` |
| 2 | Next.js＋TS strict＋Tailwind 本機建置成功、localhost 可預覽 | 通過 | §2；Next 16.4.0、TS `strict`＋`noUncheckedIndexedAccess`（G-09 測試以 `a[0]` 型別錯誤證明生效） |
| 3 | `tokens.css` 接入 | 通過 | `styles/tokens.css`（檔頭註明來源與日期）以 `@import ... layer(base)` 接入 `app/globals.css` |
| 4 | `tailwind.theme.snippet.ts` 編譯驗證（v4）；**`text-xs` 編譯後為 15px** | 通過 | §1 |
| 5 | ESLint 自訂規則（§4.3）＋規則單元測試；繞法案例全部被擋 | 通過 | `eslint-rules/index.mjs` 5 條自訂規則＋`no-restricted-imports` 兩組；`eslint-rules/__tests__/rules.test.mjs`（RuleTester）涵蓋 `window.localStorage`、`globalThis.localStorage`、`self.sessionStorage`、`window['localStorage']`、模板字串 computed、別名 `const w = window; w.localStorage`、解構、`Date.now()`、`new Date()`、`Date['now']()`、`w.Date.now()`、`window.Date`、`globalThis['Date']`、`new Intl.DateTimeFormat('zh-TW').format()`、`Intl['DateTimeFormat']`、解構 `DateTimeFormat`、`toLocaleString()`／`toLocaleDateString()`／`['toLocaleTimeString']()` 無參數、`Temporal`；以及不報錯案例（有參數的 toLocale、區域同名變數、TS 型別位置的 `Date`）。`config.test.mjs` 以實際 `eslint.config.mjs` 驗證允許模組（`lib/clock.ts`、`lib/format/**`、`lib/client-store/**`、`lib/data/get-repos.ts`、`lib/data/mock/**`）不報錯、其他位置報錯 |
| 6 | 守門 G-01～G-09、G-12 本機 `npm run ci` 可跑，各有一個故意失敗的測試 | 通過 | 見下表 |
| 7 | G-02 本機等效檢查：腳本單元測試涵蓋每種中止條件；錯誤環境執行 `npm run build` 會中止 | 通過 | `ci/__tests__/guard-build-env.test.mjs`（node:test）：10 種中止條件＋合法放行；整合測試以 `VERCEL_ENV=production`、`PROTOTYPE=0`、`PROTO_DEPLOY_TARGET=vercel`、`NODE_ENV=staging` 實跑 `npm run build`，皆非 0 結束且輸出含中止訊息，且未出現 `Creating an optimized production build`（guard 在 next build 前） |
| 8 | 原型版 `requireAdmin()`；會員身分進 `/admin` 為 404 | 通過 | `(admin)/admin/layout.tsx`；E2E 以 guest、m_wang、m_chen、m_chang、m_new 進 `/admin`、`/admin/orders` 皆 404，admin 為 200（兩個 viewport） |
| 9 | 匿名斷言通過 | 通過 | `e2e/anonymity.spec.ts`＋`ci/anonymity-grep.mjs`；未提供字串時只做結構檢查並明確印出（見 §2 手動驗證） |
| 10 | 對比腳本搬入 `ci/contrast`（純腳本，先做） | 通過 | §6 |
| — | 延後：Vercel 首次部署程序（G-02 原程序）＋受保護 Preview；「Preview 需依保護方式才能進入」 | 延後 | v0.4 OD-12；於第一次對外分享前重新問業主（PC-11） |

### 守門與故意失敗測試對照

| 守門 | 本機執行處 | 故意失敗的測試 |
| --- | --- | --- |
| G-01 原型旗標 | `next.config.ts` 丟錯；`guard-build-env` | `guards.test.mjs`：`PROTOTYPE=0` 執行 `next typegen` → 非 0、含 `[G-01]`；`guard-build-env.test.mjs`：缺／為 0 → 中止 |
| G-02 禁止雲端建置（本機版） | `prebuild` → `ci/guard-build-env.mjs` | §3 #7 |
| G-03 禁用套件 | `ci/guard-deps.mjs` | 假 package.json 含 `@supabase/supabase-js`、只在 lockfile 間接出現 `stripe` → 非 0 |
| G-04 禁用環境變數 | `ci/guard-env.mjs`（process.env＋所有 `.env*` 檔） | `SUPABASE_URL`、`.env.local` 含 `RESEND_API_KEY`、`.env` 含 `NEXT_PUBLIC_SUPABASE_*`／`STREAM_*`／`SMTP_*` → 非 0 |
| G-05 無對外請求 | `e2e/no-network.spec.ts`（攔截所有請求） | 單元：`isExternalRequest` 對外部網址為 true；E2E 自我檢查：頁內故意 `fetch('https://example.invalid/probe')` 必須被偵測 |
| G-06 不被索引 | `next.config` headers、metadata robots、`app/robots.ts`；`e2e/noindex.spec.ts` | 單元：缺 `X-Robots-Tag` 或 `index, follow` → 判定失敗 |
| G-07 後台保護 | `requireAdmin()`；`e2e/admin-guard.spec.ts` | 單元：所有非 admin 身分（含大小寫錯的 `ADMIN`、無 cookie）→ 拒絕 |
| G-08 頁首色帶 | `PrototypeBanner`（root layout）；`e2e/shell.spec.ts` 逐頁檢查 | 單元：無色帶文字、非預設模擬時間卻缺「目前為模擬時間：」→ 回報問題 |
| G-09 lint／型別 | `npm run lint`、`npm run typecheck` | ESLint stdin 送入 `window.localStorage`＋`Date.now()` → 非 0；tsc 對 `noUncheckedIndexedAccess` 違規檔 → 非 0（TS2322） |
| G-10 對比（PM1 驗收，PM0 已先跑） | `npm run contrast`（在 guards 內） | 把 `--text-muted` 改成 `#444444` 的 tokens 檔 → 非 0 |
| G-11 axe（PM0 範圍：殼頁） | `e2e/a11y.spec.ts`：`/`、`/dev`、`/login`、404 頁 × 深淺兩主題 × 兩 viewport | serious／critical 為 0（首次執行抓到 `link-in-text-block`，已修，見 §8） |
| G-12 匿名 | `ci/anonymity-grep.mjs`（git grep＋結構）、`e2e/anonymity.spec.ts` | 暫存 git repo 含禁用字串 → 非 0 且輸出不洩漏字串；追蹤 `.env.local` → 非 0；`.env.example` 填了姓名 → 非 0 |

## 4. 使用者 PM0 指示其他項目

| 項目 | 判定 | 說明 |
| --- | --- | --- |
| `<html lang="zh-Hant-TW">` | 通過 | E2E 斷言 |
| 深色預設、`data-theme="light"` 切換、cookie＋本機、登出不清除、無首屏閃爍 | 通過 | E2E：未設 cookie 時 `data-theme="dark"`、body `rgb(0,0,0)`；切換後 `light`、body `rgb(245,245,247)`、cookie `proto_theme=light`、本機 `proto:v1:prefs:theme`、重新整理仍淺色；伺服端 HTML 直接輸出 `data-theme`；cookie 遺失但本機有偏好時補回。`clearDraftsOnSignOut()` 不刪主題鍵（登出流程本身於 PM2 實作） |
| 字體 Noto Sans TC 400／700、Poppins 600／700 latin，無楷體、無 500；`--font-num: var(--font-sans)` | 通過（偏離載入方式，§5-2） | E2E 確認載入的 face 只有 400／700（Noto）與 Poppins，無 500 |
| repo 結構（§4.1 PM0 範圍） | 通過 | 見 README「結構」；未建的業務頁（courses、checkout、orders、learn 等）留待各里程碑 |
| PrototypeBanner 每頁固定標示＋模擬時間固定位置 | 通過 | 色帶右側固定顯示「模擬時間：2026/10/10（六）21:30（預設）」；非預設時同位置改為「目前為模擬時間：…」並以 warning 色強調 |
| 殼頁：深色預設、淺色切換、banner、Button、導覽殼，用 tokens | 通過 | 截圖 §7 |
| `PROTO_INSTRUCTOR_MODE` 讀取函式只回傳匿名佔位 | 通過 | `lib/instructor.ts`；殼頁顯示「匿名（預設，anonymous）」「講師 A、講師 B」 |
| `.github/workflows/ci.yml` 建立（不 push、不執行） | 通過 | 未執行 |
| README（繁中、醒目聲明、指令、結構、匿名／owner、延後項目、已知限制） | 通過 | `README.md` |

## 5. 偏離計畫之處

1. **版本**（PC-7）：Next.js 16.4.0（當時穩定版；CR 也以 16.4.0 驗證 next/font）。TypeScript 用 **6.0.3** 而非最新 7.0.2：typescript-eslint 8.71.1 的 peer 只到 `<6.1`。vitest 用 **4.1.11** 而非 5.0.3：5.x 要求 Node ≥ 22.12，本機為 Node 20.19.2。
2. **字體載入方式**：`npm run build` 必須不需對外網路，而 `next/font/google` 在建置時會向 Google 下載（本沙盒當下其實連得到 `fonts.googleapis.com`，HTTP 200，但不能依賴）。因此：
   - **Poppins 600／700 latin**：`next/font/local`，檔案取自 `@fontsource/poppins`（OFL，授權檔 `app/fonts/Poppins-OFL.txt`），CSS 變數 `--font-poppins`；`--font-display: var(--font-poppins, "Poppins"), var(--font-sans)`。
   - **Noto Sans TC 400／700**：改為直接 import `@fontsource/noto-sans-tc/400.css`、`700.css`（由 Next 打包並自我託管到 `/_next/static/media`）。原因：fontsource 的 CJK 字型切成約 100 個 unicode-range 子集，`next/font/local` 無法為每個檔案指定 unicode-range（同字族同字重的多個 `src` 只會取一個），用它會變成整包下載或缺字；直接用 fontsource CSS 才能保留「只下載用到的字」。字族名稱仍是 `"Noto Sans TC"`，與 tokens 一致。
   - 已在無對外網路的 namespace 中驗證建置成功；E2E `no-network` 確認執行期無對外請求。
3. **色帶文字**：使用者 PM0 指示為「原型：示意內容，非正式產品」，工作計畫 G-08／設計計畫 §12.4 為「原型｜示範資料，非正式網站」。兩者並列（前者為標題，後者為說明行並接「資料只存在這個瀏覽器」），E2E 兩者都斷言。
4. **tokens.css 複製時套用設計計畫 §8.12 指定在 PM0 處理的待辦**：TD-1（新增 `.fixed-dark` 固定深色區覆寫，含 `--focus-ring-color: #FFC857`）、TD-3（`--font-num: var(--font-sans)`、字族改引用字體變數）、移除 `--weight-medium: 500`（§8.4）。來源檔 `design_ref/tokens.css` 未修改；差異寫在複本檔頭。
5. **新增守門條件**：`next build` 預設會送匿名遙測（對外請求，首次建置時印出 telemetry 說明）。所有 npm scripts 加 `NEXT_TELEMETRY_DISABLED=1`，且 `guard-build-env` 多一條「未關閉遙測即中止」（歸 G-05 精神）。
6. **只綁本機**：`next dev` 預設綁所有網卡（輸出含區網 `Network:` 位址）。依工作計畫 §11「區網分享須先問業主」，`dev`／`start`／E2E／截圖皆加 `-H 127.0.0.1`。
7. **ESLint 規則範圍比計畫嚴**：焦點環 offset 0／inset 禁止範圍為全部應用程式碼（計畫寫「用於 Button」）；時間規則把任何物件上的 `.Date`／`.DateTimeFormat` 屬性存取都報錯（為攔 `w.Date`）。
8. **ci 腳本測試框架**：`ci/__tests__/` 依工作計畫 §5 用 `node:test`；其餘單元測試用 vitest。`npm test` 兩者都跑。
9. **`.npmrc legacy-peer-deps=true`**：npm 9.2.0 的 resolver 錯誤（見 README）。
10. **G-10、G-11 提前**：PM0 驗收不含，但對比已納入 `npm run guards`、殼頁 axe 已納入 E2E；淺色主題 Hero 內焦點環為琥珀 `rgb(255, 200, 87)` 的 Playwright 檢查（PM1 項）也已先做。
11. **工作計畫 §4.1 的 `e2e/a11y.spec.ts`、`no-network.spec.ts` 之外**另加 `shell.spec.ts`、`admin-guard.spec.ts`、`noindex.spec.ts`；`e2e/ac-map.md` 尚未建立（AC 情境自 PM2 起）。
12. 新增檔案（計畫未列）：`lib/identity.ts`（身分純函式，讓單元測試不必載入 `server-only`）、`lib/theme.ts`、`lib/instructor.ts`、`proxy.ts`（把路徑交給 `requireMember()` 組 `?next=`；Next 16 以 `proxy` 取代 middleware）、`app/icon.svg`（避免瀏覽器要 favicon 時 404）。

## 6. 對比（`ci/contrast`）

- 自 `design_ref/tools/contrast.py` 複製為 `ci/contrast/contrast.py`（原 REF／DARK／LIGHT 色組原封保留），以 `npm run contrast` 透過 `ci/contrast/run.mjs` 呼叫 `python3 -I`。只用標準函式庫，**無缺少的 python 套件**；找不到 python3 時會明確報錯。
- 新增：設計計畫 §8.3 v0.2 新增 29 組、淺色主題＋Hero 焦點環 6 組（TD-2）、由 `styles/tokens.css` **實際解析**的 token 組合 54 組（含原型色帶、主題切換 pressed、跳到主要內容等 PM0 新組合）；並核對表內寫死的 20 個 token 值與 tokens.css 一致。
- 結果（`ci/contrast/contrast_table.md`）：**檢查 157 組，非預期不通過 0，token 值不一致 0**；預期不通過 3 組均已以規則處理：淺色藍環緊貼 CTA 1.35（2px offset＋lint）、淺色藍環落在 Hero `#000` 2.76／光暈最亮處 1.71（Hero 改琥珀，琥珀為 13.65／8.48）。

## 7. 截圖（正式建置 `next build && next start`，系統 Chrome）

`docs/screens/pm0-home-desktop-dark.png`、`pm0-home-desktop-light.png`（1280×800 viewport，全頁）、`pm0-home-mobile-dark.png`、`pm0-home-mobile-light.png`（390×844 viewport、deviceScaleFactor 2，全頁）。

自我檢視：第一次拍攝時手機頁首擠壓（站名、「淺色模式」、「選單」都斷成兩行）。已修：站名與按鈕 `whitespace-nowrap`、手機隱藏「（原型）」小字，重拍後頁首單行、Hero、4 步驟、按鈕、字級、狀態徽章、講師顯示都無跑版；淺色主題下 Hero 維持固定深色。

## 8. 遇到的問題

| 問題 | 處理 |
| --- | --- |
| vitest 5 要 Node 22；npm 9.2 `edgesOut` 崩潰 | 改 vitest 4.1.11；`.npmrc legacy-peer-deps=true` |
| 自訂規則抓不到 `Date.now()`：設定了內建／瀏覽器全域後，`Date`、`localStorage` 解析為 global scope 隱含變數，不在 `scope.through` | 改為同時走訪 global scope 中無宣告的同名變數參照；RuleTester 加「瀏覽器全域已宣告」的案例 |
| axe `link-in-text-block`（Tailwind preflight 移除連結底線） | `a` 預設 `text-decoration-line: underline`，按鈕型連結 `no-underline` |
| 瀏覽器自動要求 favicon 得到 404（console error） | 新增 `app/icon.svg` |
| 手機 Hero 焦點環測試在高並行時偶發失敗（程式設定焦點後 Shift+Tab 的時序） | 改為點 Hero 文字後按 Tab，並以 `expect.poll` 讀 `outline-color`；之後全套 E2E 以 `--repeat-each=2` 及兩次完整 `npm run ci` 皆穩定通過 |
| vitest 誤收 node:test 檔（「No test suite found」） | vitest include 移除 `ci/__tests__` |
| 無網路 namespace 內建置失敗 | 原因是 namespace 的 loopback 未啟用（Turbopack 以本機 socket 連 worker），非對外請求；`ip link set lo up` 後建置成功 |
| `next dev` 自動產生 `AGENTS.md` | 依其說明 commit，保持工作目錄乾淨 |

## 9. 已知限制（摘要，詳見 README）

- 別名繞法：`const w = window` 後的 `w.localStorage`／`w.Date` 已攔；動態組字串、`Reflect.get`、函式參數傳入、`eval` 靜態無法全攔，以 code review 補足。
- 小字級／焦點環 lint 不檢查 `.css` 檔。
- 原型 `requireMember()`／`requireAdmin()` 只讀 cookie，不證明正式版權限。admin 身分不是會員，進會員區也會導 `/login`（PM2 再確認是否需要例外）。
- layout 讀 `cookies()` 使全部頁面動態渲染。
- `npm audit`：4 high（開發用 lint 工具鏈），未降版。

## 10. PM1 前置事項與準備度

PM1（工作計畫 §6.2）：`components/ui` 全部、`ThemeToggle`、`PrototypeBanner`、`DemoPanel`（主持人模式、身分切換、重設資料、模擬管理員已核准）、`/dev/mailbox` 殼、`lib/format`、`lib/clock`；對比重跑；驗收含元件展示頁 axe、鍵盤操作 Dialog／Tabs／Menu、G-10（含 Hero 焦點環）、日期格式單元測試、字型首屏真機 4G 量測。

| 項目 | 準備度 |
| --- | --- |
| tokens／theme／Tailwind v4 名稱 | 就緒（已驗證、已有測試） |
| ThemeToggle、PrototypeBanner | 已有可用版本；PM1 補「目前示範身分」與 DemoPanel 連動 |
| `lib/clock`、`lib/format` | 骨架＋基本測試（台北時間、星期、h23、午夜 00:xx、NT$）；PM1 補期限、截止到秒、短碼 |
| `lib/client-store` | 讀寫、前綴清除、登出清草稿、主題偏好；PM1 補 seed 寫入與［重設示範資料］ |
| G-10 | 對比腳本與 Hero 焦點環 Playwright 檢查已先完成；PM1 只需加入元件展示頁新增色組 |
| E2E／axe 基礎設施 | 就緒（系統 Chrome、兩 viewport、深淺兩主題 axe helper 模式） |
| 待安裝 | Radix primitives（Dialog、DropdownMenu、Tabs、Toast）——PM0 未安裝 |
| 需業主／外部 | 字型首屏 4G 量測需真機（WR-14：手機連本機預覽需 USB `adb reverse` 或區網分享，區網須先問業主）；Noto Sans TC 首次載入量測時注意本原型用的是 fontsource 切片（與 `next/font/google` 切法不同） |
| 待決 | 主持人代碼（`/dev/host`）的存放方式（建議 `.env.local`）；DemoPanel 在受測者環境的預設收起旗標 `PROTO_HOST_PANEL` |

結論：PM0 驗收項全部通過（部署相關項依 v0.4 延後），可進入 PM1。
