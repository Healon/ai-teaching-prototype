READY_FOR_OWNER

# 第 3 批審查摘要（服務訂單流程＋ISSUE-02＋色帶孤字）

2026-12-02 11:40（台北時間）｜克勞德｜`/workspace/jpmaker-build`｜`feat/jpmaker-home`｜基準 `bbd9dad`（全部未提交）

## 結論：有條件通過

三件事都完成，流程和規格一致。測試數字都是我自己重跑的，與 Coco 回報相同。沒有放寬任何守門或測試，沒有帳號、金額或匿名外洩。

有條件的部分：

1. 有 1 個中度版面問題（ISSUE-01）：示範面板解鎖後，色帶的「示範面板」按鈕被擠成直排。這是第 2 批修色帶時埋下的，這批的核款示範一定會碰到，建議開一張小修正卡。
2. 第 3 批的暫行字面還要業主核定（見下方清單）。

其餘 3 項是低度問題，詳見 [ISSUES.md](ISSUES.md)。

## 1. 三件事

| 項目 | 結果 | 依據 |
| --- | --- | --- |
| (a) ISSUE-02 替代文字 | ✅ `fixtures/company/services.ts:26` 為「腿部結構設計(復健用)」。repo 內（不含暫存）已找不到舊字「踝部」，`tests/unit/company-content.test.ts:38` 有精確斷言 | grep、vitest |
| (b) 色帶孤字 | ✅ 標題加了 `text-balance`。實測各寬度的行數：1024 為 3 行「原型：公司與師資／資訊為真實資料，／線上課程為示範」，沒有孤字「範」；1440 與 390 都是 2 行。右側「示範身分：」「模擬時間：」「目前為模擬時間：」在預設與模擬時間兩種狀態都維持 1 行，無水平溢出。1024／1440 導覽 7 項同一行。⚠ 解鎖示範面板時按鈕被擠扁，見 ISSUE-01 | `tmp-b3r/logs/shots.jsonl` |
| (c) 服務訂單流程 | ✅ 見第 2 節 | e2e＋手動流程 |

## 2. 流程對規格（第 6、7 節）

| 規格要求 | 結果 | 怎麼確認 |
| --- | --- | --- |
| 沒有報價碼就不能建單 | ✅ `/services/order` 回 404；`/services` 沒有任何 `/services/order` 連結，也沒有表單或按鈕 | e2e `service-order.spec.ts:84`、`company.spec.ts:131-133` |
| 報價碼無效、過期或已使用都不能建單 | ✅ 三種情況畫面相同：h1「確認報價」＋「這個報價連結已失效，請重新洽詢。」＋連回 `/services#how`。主內容沒有表單、按鈕或步驟條，也沒有金額 | 自己用 3 種寬度×亮暗拍照時逐一量測（forms＝0、無 NT$）；規則層 `isUsableServiceQuote`＋單元測試（過期以 `ctx.now` 判斷，到期當天 23:59:59 仍有效） |
| 送出時報價剛好失效 | ✅ 錯誤摘要顯示同一句失效訊息；兩個分頁同時送出只會建一筆 | e2e `:122`、單元測試 |
| 建單後訂單頁顯示示範帳號與服務品項 | ✅「服務：統計諮詢｜NT$ 1,234（示意金額）」、時段說明、報價編號、`TransferInfo` 示範帳號 | 手動 6 組＋e2e |
| 回報轉帳 → 示範管理員核款 → 「已確認，等候上課」 | ✅ 6 組（3 種寬度×亮暗）我都實際跑完：上傳、回報、按示範面板「模擬管理員已核准」、重新整理。顯示「已確認，等候上課」與時段，面板結果為「已模擬核准，服務訂單已確認上課。」 | `shots.jsonl` 的 `service-order-approved-*-checks` |
| 不開通影片、沒有「開始學習」、不產生 grant | ✅ `order-start-learning` 為 0 個，主內容沒有「開始學習」，`proto:v1:m_wang:grants` 是 `[]`。程式上 grant 只在課程分支寫入（`lib/client-store/demo.ts:63-66`） | 手動＋e2e＋讀程式 |
| 兩封示範信 | ✅「【報價通知】…」：管理員建報價時放進學員的模擬收件匣（e2e `:132`）。「【已確認上課】示範課程網｜統計諮詢」：核款後收到，字面與 DRAFTS E-2 一致，沒有帳號 | e2e＋截圖 `mail-confirmed-390-light.png` |
| 時間只用 `ctx.now` | ✅ 新檔案沒有 `new Date(`／`Date.now`；種子訂單的建立時間是寫死的種子值 | grep |
| 規則放在 `lib/rules`、頁面不直接 import fixtures、儲存只在 `lib/client-store` | ✅ `lib/rules/service-order.ts`；`app/`、`components/` 沒有 import `@/fixtures`；`localStorage`／`sessionStorage`／`navigator.locks` 只出現在 `lib/client-store` | grep＋lint |
| 管理員頁只給示範管理員 | ✅ `requireAdmin()`；5 種非管理員身分都得到 404 | e2e `:132` |
| 金額只能是示意值 | ✅ 管理員只能填 1,234／2,345／3,456（`lib/rules/service-order.ts:75`）；`/services` 與 `#how` 沒有 NT$ | 規則＋量測 |
| `/me` | 依業主暫行決定 A 延後（Coco 已記在 notes） | — |

## 3. 安全與匿名

- `fixtures/seed/payment-info.ts` 和基準相同（`git diff --quiet bbd9dad` 通過），仍是示範帳號。
- 確認報價頁和 `/services` 的 HTML 與 RSC 都沒有帳號（e2e `:97`）。我自己量測 3 種寬度×亮暗，帳號只出現在待付款訂單頁。
- 本批改動與新增的 151 個文字檔中，10 位以上數字只有示範帳號、示範手機號，以及一個 GitHub Actions 執行編號（在 Coco 的紀錄檔裡）。沒有其他像帳號的數字。
- 服務頁、確認報價頁、管理員頁、訂單頁的主內容都沒有「購買／立即購買／加入購物車」。量測紀錄的 `purchaseWord` 全部是 false。
- 公司名和公司 Email 只出現在頁尾、主辦單位、防詐騙說明、改時段說明，都屬於規則 3 允許的公開資料。信件與畫面都沒有人名，示範會員的姓名只出現在既有的身分標示。
- 守門 `npm run guards` 通過；G-12 回報「未提供禁用字串，只做結構檢查」，原因和基準相同。我沒有讀 `.anonymity-strings`。

## 4. 測試誠信

- **守門檔**（`ci/`、`eslint-rules/`、`eslint.config.mjs`、`playwright.config.ts`、`vitest.config.ts`、`package*.json`、`.github/`、`next.config.ts`）：和 `bbd9dad` 比，只有 `ci/anonymity.mjs` 改了檔頭一行註解（第 1 批照規格 9.3 改的），第 3 批沒有改任何守門檔。
- **沒有新增** skip、only、retries，也沒有加長 timeout。目前 4 個 skip 都是既有的：G-12 禁用字串在手機和桌機各 1 個、課程桌機限定 1 個、課程手機限定 1 個，和基準相同。
- **和第 2 批逐檔比對**：我從第 2 批審查的 Playwright 快取還原了當時的 29 個測試與輔助檔，與現在逐一比對。第 3 批只改了兩個檔：
  - `e2e/company.spec.ts:131`：`#how` 的斷言從「form、ol、button 都是 0 個」改成「ol 1 個，form 和 button 0 個」。這是放入 4 步清單必要的最小改動，業主已同意，Coco 也寫在 DRAFTS 的「Coco 追加」。**合理**。
  - `e2e/company.spec.ts:156`：錨點檢查從「逐頁跑 `COMPANY_PAGES`」改成固定 `["/about", "/services"]`。因為確認報價頁沒有分類導覽，涵蓋範圍沒有變小。**合理**。
  - `e2e/helpers/session.ts`：`COMPANY_PAGES` 加入 `/services/order/S7Q2M9`，因此 G-05（不連外）、G-06（noindex）、G-08（色帶）、G-12（匿名）、axe、公司頁禁字這幾項逐頁守門都會跑到確認報價頁。**符合規格 9.3**。
  - 其他 e2e 檔與第 2 批完全相同。
- **單元測試**：從 437 增加到 458，共 +21：`service-order-rules` 16 個、`service-quote-repo` 4 個、`company-content` 的替代文字斷言 1 個。沒有減少。新測試確實在測行為（拒絕各種失效報價、到期邊界、表單無效、併發只建一單、不同瀏覽器隔離、重設）。唯一的自證斷言見 ISSUE-03。

## 5. 重跑數字（我自己跑的）

環境：`PROTOTYPE=1 PROTO_DEPLOY_TARGET=local NEXT_TELEMETRY_DISABLED=1 TMPDIR=/workspace/jpmaker-build/tmp-b3r`，子程序 `unset CLOUDFLARE_STREAM_API_TOKEN`（沒有印出），E2E 用 3194。沒有動 3190。

| 項目 | 在哪裡跑 | exit | 第 2 批基準 | Coco 回報 | 我實跑 | 紀錄檔 |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| lint | 原工作樹 | 0 | 通過 | 通過 | 通過（收尾後再跑一次也是 0） | `tmp-b3r/logs/lint.log`、`lint-after.log` |
| typecheck | 副本 | 0 | 通過 | 通過 | 通過 | `tmp-b3r/logs/copy-typecheck.log` |
| Vitest | 原工作樹 | 0 | 437 | 458 | **458**（26 檔） | `tmp-b3r/logs/vitest.log` |
| node --test ci/__tests__ | 原工作樹 | 0 | 91 | 91 | **91**，失敗 0 | `tmp-b3r/logs/node.log` |
| npm run guards | 原工作樹 | 0 | 198 組 | 198 組 | **198 組，非預期不通過 0**（預期不通過 3、token 不一致 0） | `tmp-b3r/logs/guards.log` |
| build | 副本 | 第 1 次 1、第 2 次 0 | 通過 | 通過 | 第 1 次遇到 `SecurityFatalError`，照指示原樣重跑後通過 | `copy-build-1.log`、`copy-build-2.log` |
| e2e（mobile-390＋desktop-1280） | 副本 | 0 | 270 通過／4 略過 | 290／4 | **290 通過／4 略過，失敗 0** | `tmp-b3r/logs/copy-e2e.log` |

**原工作樹與副本的差別**：3190 的 next-server（PID 1451611，cwd 就是本工作樹）正在使用本樹的 `.next`。就地 build 會覆寫它的建置，等於動到別人的伺服器，所以 build、typecheck（會寫 `.next/types`）和 e2e 都改在 `tmp-b3r/.build` 跑。副本是我重新從原樹複製的（`git ls-files -co --exclude-standard`，不含 `tmp-b*`、`docs/handoff/`、`.env*`；原樹本來就只有 `.env.example`），`node_modules` 用硬連結。開跑前我用 sha256 逐檔比對 359 個來源檔，**0 個不同**（`tmp-b3r/logs/copy-identity.log`）。所以結果可以代表原工作樹，兩邊程式碼一致，只是建置產物位置不同。我沒有沿用 Coco 的 `tmp-b3/.build`。

## 6. UI 字面對 DRAFTS.md

我逐項比對了 A（`#how`）、B-1／B-2（確認報價）、C-1／C-2（管理員）、D（訂單頁、示範面板）、E-1／E-2（兩封信）與 `lib/copy/service-order.ts`，以及截圖和量測時抓到的實際畫面：**全部一致**。

和稿子不同之處都已寫在「Coco 追加」，沒有自行改字的情況：
- 管理員列表的金額標記用「（示意金額）」，稿子寫的是「（示意）」。
- 新增 2 句驗證訊息：「示範金額請填 1,234、2,345 或 3,456。」「請輸入有效的日期。」
- 訂單頁主辦單位的說明改用服務版：「主辦單位資訊為真實資料；本站服務訂單為示範流程，不收款。」因為原句有「購買」。
- 確認報價頁的退款說明沿用 BR-32 原文，提到「開通影片觀看權限」。

**需業主核定的字面**：
1. DRAFTS G 節第 1～39 項新寫字面（第 40 項 `/me` 本批沒有用到）。
2. 「Coco 追加」的 2 句驗證訊息、服務版主辦單位說明，以及列表的「（示意金額）」。
3. 確認報價頁沿用 BR-32 退款說明（原文提到影片觀看權限），要不要另寫服務版。
4. 已確認上課信的寄件人仍顯示「示範課程網」，和公司 Email 同一封信出現。這是暫行決定，請一併確認。

## 7. 截圖（我自己拍的，51 張）

資料夾：`screenshots/`。色帶、`services-how`、`service-quote-valid`、`service-quote-invalid`（過期報價；已使用和不存在的報價也量過，畫面相同）、`service-order-pending`、`service-order-approved`、`admin-quotes`、`admin-quotes-new`，每種都有 1440／1024／390 × light／dark。另外加拍 `admin-quotes-new-errors-390-*`（錯誤摘要、焦點、輸入保留）和 `mail-confirmed-390-light`。

每張都看過。主內容的連結和按鈕高度都 ≥44px、字級 ≥16px（小於 16px 的只有既有的「佔位，待業主提供」標籤），沒有水平溢出。管理員建報價出錯時，已填的金額、說明、信箱都保留，焦點移到錯誤摘要。問題只有 ISSUE-01 的直排按鈕和 ISSUE-04 的斷行小瑕疵。

**最推薦看的 2 張**：
1. `docs/handoff/jpmaker-build-b3-review/screenshots/service-order-approved-1440-dark.png`：核款後的服務訂單，有「已確認，等候上課」、時段、不開通影片的提醒，也沒有「開始學習」。頂部同時可以看到 ISSUE-01 的直排按鈕。
2. `docs/handoff/jpmaker-build-b3-review/screenshots/service-quote-valid-390-light.png`：手機上的確認報價頁，有 4 步、訂單聯絡人、示意金額、不顯示帳號，以及沿用的退款說明。

## 8. 要業主用手機確認的事

- 確認報價頁在手機上要往下捲很久才看到「確認並建立訂單」，這樣好不好找。
- 「服務訂單 4 步」讀起來懂不懂，「已確認，等候上課」會不會讓人以為已經排好日期。
- 退款說明出現「影片觀看權限」，服務學員看了會不會困惑。
- 主持人解鎖示範面板後的色帶（ISSUE-01 修好後再看）。

## 9. 我做了什麼、沒做什麼

- 只寫了本資料夾的審查文件與截圖、追加 `docs/handoff/PITFALLS.md`，並在 `tmp-b3r/` 放紀錄。沒有改任何程式、測試或 package 檔，沒有 commit、push 或刪檔。
- 3194 是我自己起的 next-server，拍完截圖已停掉；3190 沒有動。
- `tmp-b3r/` 在 repo 根目錄，eslint 和 tsconfig 會掃到。所以我把副本、還原的測試檔和截圖腳本用 `mv -n` 移到 `tmp-b3r/node_modules/.bak-*`，移完後原工作樹 lint 仍是 0。
