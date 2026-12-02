READY_FOR_OWNER

# 仁品創課第 1 批：克勞德審查結論

2026-12-02 08:55（台北時間）｜`/workspace/jpmaker-build`｜分支 `feat/jpmaker-home`｜基準 `bbd9dad`（`git log -1` 確認沒有新 commit）

## 結論：有條件通過

第 1 批的內容逐項對過規格 v0.5 和 DRAFTS，沒有找到規格偏差。我在本機把每一段 CI 都重跑過，全部通過，唯一例外是 `next build` 第一次跑時的 SecurityFatalError。這個錯誤是 Next.js 16.4.3 內建的「代理人升級提醒」，和本批改動無關；同一個指令 5 分鐘內重跑就會放行，我重跑後 exit 0（細節見第 3 節）。

「有條件」是指下面幾件事要業主處理或確認：

1. 〔新寫〕字面還是暫行稿，要業主核定（第 5 節）。
2. Next.js 有已知安全公告，要不要升級請業主另案決定。我沒有升級，也沒有執行 `next upgrade`。
3. G7（禁用字串清單）：本機沒有 `.anonymity-strings` 和 `.env.local`，所以 G-12 只跑了結構檢查。GitHub secret 裡有沒有公司名或兩位師資姓名，我看不到。如果有，push 之後 GitHub Actions 的 G-12 會擋下來，要請業主自己確認。
4. 有一題低優先的版面問題（[ISSUES.md](ISSUES.md) ISSUE-01）：桌機色帶的「模擬時間」標籤被拆成兩行。這題不擋交付。

## 1. 改動對照規格（相對 bbd9dad，28 個已追蹤檔＋新檔 `fixtures/company/`、`public/company/`、`tests/unit/company-content.test.ts`）

| 項目 | 規格 | 結果 |
| --- | --- | --- |
| 講師真名 | 1.2、1.3-6 | ✅ 兩位講師卡依序是許瀚仁「執行長」、熊忠磊「護理專家」。槽位對照 `instructorSlots {A:hsu, B:hsiung}` 寫在 `fixtures/company/index.ts`，頁面經 `getRepos(ctx).company` 取得。兩段簡介和 `pages/teacher.asp.html`、`service_item.asp.html` 第 480～483 行逐字相同。「積體」照原文，資料檔有註記 `// 待校稿：TYPO-09`，畫面上不出現「待校稿」 |
| 「示意內容」說明 | 1.3-6 | ✅ 和 DRAFTS A 逐字相同；徽章保留 |
| 看完整介紹 | 1.3-6 | ✅ 連到 `/about#hsu`、`/about#hsiung`，有 `min-h-tap` |
| 關於塊 | 1.3-7 | ✅ 位置在講師與 FAQ 之間（`home-about`）；標題「關於仁品創課」；團隊簡介和 `index.asp.html` 逐字相同、沒有縮寫；兩個文字連結「認識我們」「看服務項目」 |
| FAQ 第 6 題 | Q9 A | ✅ 只在答案末尾加一句，和 DRAFTS 逐字相同；其他 7 題沒動 |
| 頁首 | 5.4、5.6 | ✅ 導覽 7 項，順序是首頁／課程／服務項目／關於我們／聯絡我們（→`/about#contact`）／我的學習／示範工具；斷點從 `md` 改成 `lg`；手機選單把「我的學習／登入／註冊」放最下面，前面有分隔線。Logo 是 400×89 原檔（`cmp` 和清冊檔相同），高度 32／36px；深色主題用 `.fixed-light` 的 `bg-surface` 白色底板；`sm` 以下改用文字品牌「仁品創課」（規格允許的退路）。連結可讀名稱是「仁品創課有限公司」 |
| 色帶 | 1.3-1 | ✅ headline、notice 和 DRAFTS 逐字相同；G-08 斷言沒改 |
| 頁尾 | 5.7 | ✅ 依序是公司全名→4 個連結→Email（mailto）→聲明（逐字相同）→「© 2026 仁品創課有限公司」（年份取 `ctx.now` 的台北年份）；沒有地址、QR、帳號 |
| 主辦單位 | 1.3-10 | ✅ 公司名、Email、「上課地點」＝信義原文；客服時間、統編、電話是 `PlaceholderTag`；標籤用「統編」，沒寫「統一編號」；說明逐字相同 |
| 分頁標題 | 1.3-5 | ✅ 「首頁｜仁品創課（原型）」；noindex 沒動 |
| hero 等維持區塊 | 1.2、1.3-2 | ✅ `lib/copy/home.ts` 只動了 instructors、about、FAQ 第 6 題；hero、適合對象、課程、學完帶走什麼、課程怎麼進行、#contact 文字、手機固定列都沒改 |
| 課程頁 | 1.4 | ✅ 講師卡同首頁；講師旁說明、示範提醒（拿掉「講師」兩字）都和 DRAFTS 逐字相同 |
| TransferInfo | 第 7 節 | ✅ 標題「轉帳資訊（示範值）」沒變；核對提醒用示範戶名「示範有限公司」；防詐騙說明逐字相同，{email}＝公司 Email，附 Shield 圖示（`aria-hidden`）；複製鈕 ≥44px（E2E 有量）；`sr-only` 是不含空格的完整帳號。`fixtures/seed/payment-info.ts` 沒動 |
| 真實匯款帳號 | Q1 A | ✅ 我拿清冊 §8 的 12 碼帳號（不印出）對整個工作樹（含未追蹤檔，排除 node_modules、.git）和 `.next/` 做比對，連續 12 碼和四碼一組的寫法都找不到；也沒有銀行名或分行名 |
| G1 QR | | ✅ `qr {src:null, target:null}`，畫面沒有 QR，也沒複製 qrcode 圖 |
| G2 熊忠磊 | | ✅ `photo:null`，顯示中性圖示 |
| G3 待補 | | ✅ `PlaceholderTag` |
| G4 錯字 | | ✅ 原文加資料檔註記 |
| G6 Logo | | ✅ 400×89 原樣 |
| 創辦人照片 | Q11 | ✅ `founder-1x1.jpg` 288×288；Pillow 讀到的 EXIF 是 0 筆，只剩 JFIF 欄位 |
| teacher1* 等禁用圖 | 8.5 | ✅ 程式、public 都沒有引用 `teacher1`、`teacher2`、`p2_11`、`qrcode` |
| 9.3 規則與測試 | | ✅ `AGENTS.md` 規則 3 和 DRAFTS B 逐字相同。`lib/instructor.ts` 只改註解，行為不變；`ci/anonymity.mjs` 只改檔頭註解；`e2e/anonymity.spec.ts` 只加一行註解。`home-content` 測試已改成「沒有 bios、不含公司名與人名」，並新增 Q9 斷言；`home.spec` 和 `course.spec` 改從資料檔讀真名，加了「示意內容」斷言、`main img` 數量＝1；`order-detail-repo` 改成比對公司資料；`course.spec` 收款方「示範有限公司」沒改。`COMPANY_PAGES` 和逐頁清單加 `/about`、`/services` 屬於第 2 批（頁面還不存在），這批沒做是對的 |
| 守門沒放寬 | testing-policy 6 | ✅ `package.json`、`package-lock.json`、`next.config.ts`、`playwright.config.ts`、`vitest.config.ts`、`eslint*`、`.github/` 都沒有 diff；`ci/` 只有上面那行註解。diff 裡沒有新增 `skip`、`only`、`retries` 或 timeout。`course.spec` 原本的佔位斷言是「≥4」，現在改成三個區塊各 1 個，比原本更嚴 |
| 範圍 | | ✅ 沒有 `/about`、`/services` 頁本體（連結點下去會 404，第 2 批才補），也沒有服務訂單流程。`docs/plan/PROD_open_plan.md` 沒改，修訂稿只放在 b1 資料夾 |

以下兩點不算偏差，但請業主知道：

- 訂單頁的「回報轉帳」「補件」「發票」說明仍用示範信箱 `contact.demo@example.com`，同一頁的主辦單位和防詐騙說明則是公司 Email。這是 Coco 的刻意安排，用意是避免示範訂單的信寄到公司，規格對這點沒有規定。
- next/image 預設會延遲載入（`loading="lazy"`），只截全頁時許瀚仁的照片會是空白；捲到照片位置後圖檔回 200，naturalWidth 是 288。實際瀏覽沒有問題。

## 2. 我重跑的測試

指令都在驗證子程序裡執行：只 `unset CLOUDFLARE_STREAM_API_TOKEN`（G-04），另外帶 `PROTOTYPE=1 PROTO_DEPLOY_TARGET=local NEXT_TELEMETRY_DISABLED=1`。紀錄檔在 `docs/handoff/jpmaker-spec-tmp/b1-review/`。

| # | 指令 | 時間 | 結果 |
| --- | --- | --- | --- |
| 1 | `E2E_PORT=3190 npm run ci` | 08:48:51～08:49:05 | **exit 1**。lint 0、typecheck 通過；Vitest 24 檔／**437** 通過；守門測試（`node --test`）**91** 通過／0 失敗／0 略過；`npm run guards` 通過，G-12 印出「未提供禁用字串，只做結構檢查」；對比 **198** 組、非預期不通過 0。`next build` 編譯並產生 26 頁後丟出 `SecurityFatalError`。紀錄 `ci-review-1.log` |
| 2 | `npm run build`（同一指令重跑一次，用來分類原因） | 08:49:26 結束 | **exit 0**。紀錄 `build-review-retry.log` |
| 3 | `E2E_PORT=3190 npm run e2e` | 08:49～08:50:05 | exit 1，248 失敗／8 通過。**原因是環境，不是程式**：TMPDIR 路徑太長，Chrome 的 SingletonSocket 超過 Unix socket 長度上限，瀏覽器沒啟動。紀錄 `e2e-review.log` |
| 4 | `E2E_PORT=3190 npm run e2e`（改用較短的預設 TMPDIR） | 08:50:35～08:52:11 | **exit 0：252 通過、4 略過、0 失敗**。mobile-390 和 desktop-1280 各 128 項。4 個略過都是原本就有的：G-12 字串比對 ×2（沒有禁用字串），以及桌機限定、手機限定各 1。深淺主題 axe 都通過。紀錄 `e2e-review-2.log` |

**和基準比**：`docs/plan/HOME_plan.md:1380` 寫的 bbd9dad 預期值是 Vitest 434、守門 91、E2E 250／4 略過、對比 198。實際的首頁 v1 報告數字我沒有找到，所以這組基準本身**未驗證**。這批的數字是 437（新增公司資料 2 項；首頁文案少 1 項、多 2 項，合計 +3）、91、252（新增「關於導引」1 項 × 2 個 project）／4、198／0。全部不低於基準，增加的部分也對得上新增的測試。

**合起來看**：lint、typecheck、test、guards、build（重試）、e2e 每一段都通過了。但「單一次 `npm run ci` exit 0」這個條件**沒有達成**，因為建置第一次一定會被 Next.js 的升級提醒擋下。

## 3. SecurityFatalError：和本批改動無關，基準一樣會發生

- **來源**：`node_modules/next/dist/lib/upgrade/nudge.js`。Next.js 16.4.3 的預設設定是 `experimental.agentUpgrade: 'security'`（見 `node_modules/next/dist/server/config-shared.js:192`）。建置時如果 `@vercel/detect-agent` 判斷是 AI 代理人在執行，Next 會向 `registry.npmjs.org` 查安全公告；查到 16.4.3 受影響，就在建置**產生輸出之後**故意丟出 `SecurityFatalError`（exit 1），同時在 `.next/cache/next-agentic-upgrade-retries/` 寫一張重試收據。
- **為什麼重跑會過**：5 分鐘內再跑同一個指令，Next 看到收據就放行，只印一行警告（我的第 2 次執行就是這樣）。
- **和本批無關的根據**：觸發條件只有 Next 版本、執行者是不是代理人、能不能連到 npm 公告這三件事。本批沒有改 `package.json`、`package-lock.json`、`next.config.ts`，鎖定的 Next 版本和 bbd9dad 相同，所以 bbd9dad 在同樣環境下也會出現。bbd9dad 那時 CI 會過，推測是當時公告還沒發布，或沒有被判定為代理人。**限制**：我沒有實際建置 bbd9dad 來重現，因為那需要 checkout，被禁止，所以這點是「依原始碼推論，未實測」。
- **GitHub Actions**：依原始碼，非代理人加上 CI 環境（`isCI`）時會直接 return，不會丟錯，所以 Actions 上的 CI 不應該被這個擋下（**未驗證**）。
- **要請業主決定的事**：Next.js 提示 16.4.3 有已知安全漏洞，建議升級。依禁令，我**沒有**執行它錯誤訊息裡要求的 `next upgrade --agent=security`，也沒改套件和 lockfile。要不要升級、什麼時候升，請業主另案決定（會動到 `package.json`／`package-lock.json`，需要另開施工卡）。
- 另外，這個檢查會讓 `next build` 自己連到 npm 公告伺服器。這是建置工具的行為，不是網站程式，但和守則 4「不連真實網路」的精神有點衝突，順帶告知。

## 4. 截圖

都在 `docs/handoff/jpmaker-build-b1-review/screenshots/`。用本機 `next start`（3190）和系統 Chrome 拍攝，拍之前先把延遲載入的圖片捲進畫面。

- 首頁完整頁：[1440 淺色](screenshots/home-1440-light.png)、[1440 深色](screenshots/home-1440-dark.png)、[390 淺色](screenshots/home-390-light.png)、[390 深色](screenshots/home-390-dark.png)、[375 淺色](screenshots/home-375-light.png)
- 頁首 1024（首屏）：[淺色](screenshots/header-1024-light.png)、[深色](screenshots/header-1024-dark.png)
- 課程頁完整頁：[1440 淺色](screenshots/course-1440-light.png)、[1440 深色](screenshots/course-1440-dark.png)、[390 淺色](screenshots/course-390-light.png)、[390 深色](screenshots/course-390-dark.png)
- 1440 首頁淺深兩張另外複製到 `docs/handoff/jpmaker-build-b1/screenshots/`（用 `cp -n`，沒有覆蓋 Coco 的圖）。訂單轉帳區沿用 Coco 的 [order-transfer-390-dark.png](../jpmaker-build-b1/screenshots/order-transfer-390-dark.png)。
- 量到的數字：每張截圖的 `scrollWidth` 都等於視窗寬（1440／1024／390／375），沒有水平捲動。

## 5. 待業主核定的〔新寫〕字面

全部照 [DRAFTS.md](../jpmaker-build-b1/DRAFTS.md)，畫面和程式都和 DRAFTS 逐字相同：

- A 節 14 處：色帶 headline 與 notice、頁尾聲明、首頁講師說明、「看完整介紹」、「關於仁品創課」、「認識我們」「看服務項目」、FAQ 第 6 題末句、「上課地點」「統編」「電話」、主辦單位說明、課程頁講師說明、課程頁示範提醒、訂單頁核對提醒、防詐騙說明。
- B 節：`AGENTS.md` 規則 3 新措辭（施工分支這份已改）。
- C 節：`PROD_open_plan.md` 修訂稿（只放在 [b1 資料夾](../jpmaker-build-b1/PROD_open_plan-amendment-draft.md)，原檔沒動）。
- TYPO-09「積體製造法」：首頁和課程頁都看得到，建議優先校稿。

## 6. 要業主用手機親自確認的項目（規格第 12 節，第 1 批相關）

- 講師卡用真名後，「示意內容」說明夠不夠清楚，會不會讓人以為兩位老師正在開這些示範課。
- 色帶與「不收款」和真實公司名放在同一頁，讀起來會不會誤會。
- 示範訂單頁的戶名「示範有限公司」和主辦單位不同，會不會讓人困惑；同一頁同時出現示範信箱和公司 Email，會不會讓人困惑。
- 手機頁首目前是文字品牌「仁品創課」，不是 Logo，這樣可不可以；1024 以上深色主題 Logo 的白底板會不會太亮。
- 導覽 7 項和「選單」好不好找；「服務項目」「關於我們」「聯絡我們」目前點下去是 404（第 2 批才做）。
- 訂單頁的帳號好不好讀、好不好複製。

## 7. 確認事項

- 沒有 commit、push、stash、reset、checkout、merge，也沒有部署。`git log -1` 仍是 `bbd9dad`。
- 沒有開始第 2～4 批，沒有改 `/workspace/proto-main`，沒有改任何程式或測試檔（只新增審查文件、截圖和暫存腳本）。
- 沒有刪除檔案。截圖用的本機伺服器是我自己啟動的，用完已經 kill。
- 沒有讀 `.anonymity-strings`、`.env*`、`~/.secrets`、`auth.json`、GitHub secret，也沒有執行 `env`、`printenv`、`set`。我只檢查環境變數「有沒有設定」，沒有印出值。
- 沒有安裝或升級套件，也沒有執行 `next upgrade`。
- 專案 hook 擋了一次 `curl`（我原本想用它探測本機伺服器）。我沒有繞過，改成讀伺服器的啟動紀錄。
- 暫存都放在 `docs/handoff/jpmaker-spec-tmp/b1-review/`（裡面有紀錄檔、截圖腳本、裁切圖和 `.runtime/`）。是否清理，請業主決定。
