READY_FOR_OWNER

# 第 3 批小修審查摘要（fix1＋fix2）

2026-12-02 12:45（台北時間）｜克勞德｜`/workspace/jpmaker-build`｜`feat/jpmaker-home`｜基準 `bbd9dad`（全部未提交）

## 結論：有條件通過

ISSUE-01～04 和服務信寄件人改名都做對了。測試數字是我自己重跑的，和 Coco 回報的一樣。沒有放寬守門或測試，帳號和匿名也沒有外洩。

附帶條件是這次另外發現的 2 個問題，都不在原卡片要求的範圍內（詳見 [ISSUES.md](ISSUES.md)）：

1. **ISSUE-05（中）**：主持人解鎖示範面板後，在平板直向寬度（768～約 1000px）色帶會被擠壞。768～830px 色帶高 665px；768～792px 還會水平溢出，「示範面板」按鈕被切掉。手機 390 和桌機 1024 以上都正常。
2. **ISSUE-06（低）**：確認報價頁和服務訂單頁的四步說明，在 1024／1280／1440 還有只剩「間。」「結。」的末行。`/services#how` 已經修好了。

這兩個都不影響這批要驗的功能，可以排進第 4 批收尾一起修。

## 1. 必查項目

| # | 項目 | 結果 | 依據 |
| --- | --- | --- | --- |
| 1 | ISSUE-01 解鎖色帶 | ✅ 390／1024／1279／1440，亮暗 × 預設／模擬時間共 32 組都符合：「示範面板」一行、標題沒有孤字「範」、右側標籤各一行、頁面和色帶都沒有水平溢出。另外加量 820／900／1100／1180／1280／1366 也都正常。⚠ 768 不合格，見 ISSUE-05 | 我自己在解鎖狀態量測、拍照：`tmp-b3fixr/logs/shots-banner.log` |
| 2 | ISSUE-02 核准最後送出的那一筆 | ✅ 兩種送出順序我都在瀏覽器實際跑過，兩筆都在同一個模擬時刻送出，所以是靠寫入順序分先後。(a) 1440 亮：先送課程、後送服務 → 第 1 次核准服務 `8VJE42`，第 2 次核准課程 `K7Q2M9`，第 3 次按鈕停用。(b) 390 暗：先送服務、後送課程 → 先核准 `K7Q2M9`，再核准 `9Z8Y9Z`。結果訊息都有訂單編號。只有一筆待核准時，原本的 e2e（`demo-panel`、`payment-report`、`service-order`）都通過，沒有迴歸 | `shots.jsonl`、截圖 `panel-approved-*` |
| 3 | ISSUE-03 單元測試 | ✅ `tests/unit/payment-report-store.test.ts` 新增的測試真的呼叫 `simulateAdminApproval` 核准服務訂單，再檢查三件事：王淑芬的 grants 和核准前一樣（1 筆課程）、`service` 範圍沒有 grants、收件匣剛好 1 封 `service_confirmed`，而且主旨不含「開通」「開始觀看」。不是自己證明自己的斷言 | 讀程式＋vitest |
| 4 | ISSUE-04 斷行 | ✅ 390／1440 亮暗：管理員報價卡和模擬信件的信箱只在 `@` 前換行（例如「wang.shufen／@example.com」），網域沒有被拆開；1440 全址一行。`/services#how` 四步說明和兩個確認頁的示範說明，末行都至少 2 個字（390 是「收款。」，1440 第 1 步是「時間。」）。⚠ 另一個元件裡的同一段文字還有單字末行，見 ISSUE-06 | `shots-wrap.log`、`steps-orphans.log` |
| 5 | 寄件人 | ✅ 報價通知信、已確認上課信顯示「寄件人：仁品創課」，主旨仍是「【報價通知】示範課程網｜…」「【已確認上課】示範課程網｜…」。課程開通信顯示「寄件人：示範課程網」。程式上只有 `lib/rules/service-order.ts` 的兩封服務信設定 `sender`；`MockMailbox` 寫的是 `mail.sender ?? SITE_NAME_DEMO`，沒有 `sender` 的信（課程信、驗證信）仍顯示示範課程網。`SITE_NAME_DEMO` 和 fix 前相同。驗證信由 e2e `helpers/auth.ts` 的新斷言確認 | 截圖、grep、e2e |
| 6 | 安全 | ✅ `fixtures/seed/payment-info.ts` 和 `bbd9dad`、fix 前都相同。`/services` 與確認報價頁的 HTML 沒有帳號（390／1440 × 亮暗都檢查過）。`/about`、`/services`、確認報價頁的主內容沒有「購買／立即購買／加入購物車」。fix 改到的檔案新增內容裡，8 位以上的數字只有示範手機號。我沒有讀 `.anonymity-strings` | `shots-wrap.log` |
| 7 | 測試誠信 | ✅ 見第 2 節 | — |
| 8 | 自己重跑 | ✅ 見第 3 節 | — |

## 2. 測試誠信

- **守門檔**：和 fix 前的快照（第 3 批審查留下的 `tmp-b3r/node_modules/.bak-build`）相比，`package.json`、`package-lock.json`、`eslint.config.mjs`、`playwright.config.ts`、`vitest.config.ts`、`next.config.ts`、`tsconfig.json`、`ci/`、`eslint-rules/` 都沒有改。`.github/` 和 `bbd9dad` 相同。
- **skip／only／retries／timeout**：e2e 和 tests 裡這些字樣的數量和 fix 前完全一樣（5 個 `test.skip`、5 個 `timeout:`，都是原本就有的）。E2E 略過的仍是同樣 4 項。
- **測試檔逐檔比對**（fix 前 → 現在）：
  - `e2e/demo-panel.spec.ts`、`e2e/payment-report.spec.ts`：面板結果的精確字串從「已模擬核准，課程已開通。」改成加上「訂單編號：P4W8RT。」「訂單編號：K7Q2M9。」。仍然是完全相等的比對，只是跟著新字面更新，**合理**。
  - `e2e/service-order.spec.ts`：結果訊息改成含實際訂單編號的精確字串；信件按鈕從正規表示式改成精確主旨；新增 2 個「寄件人：仁品創課」的斷言。**變嚴，合理**。
  - `e2e/mailbox.spec.ts`、`e2e/helpers/auth.ts`：各新增 1 個「寄件人：示範課程網」斷言（課程開通信、驗證信）。**新增**。
  - `tests/unit/service-quote-repo.test.ts`：新增 1 個寄件人＋主旨斷言。
  - `tests/unit/payment-report-store.test.ts`：新增 5 項測試（服務核准不產生權限＋寄件人、課程信沒有 `sender`、兩筆待核准的 3 種順序）。原有斷言沒有改。
  - Vitest 458 → 459（fix1 +1）→ 463（fix2 +4），沒有減少。
- **其他程式改動**：`ReportPaymentForm` 把送出包進 `withReportSubmission`（有 Web Locks 時跨分頁排隊），用來產生寫入序號。我逐行比過，成功、失敗、上傳中斷、更正四條路徑的行為和原本一樣，e2e 也都通過。寫入序號存在 `proto:v1:demo:report-write-order`，`lib/client-store` 以外沒有用到 storage；重設示範資料時會清掉所有 `proto:v1:` 開頭的鍵，所以它也會被清除。

## 3. 重跑數字（我自己跑的）

環境：`PROTOTYPE=1 PROTO_DEPLOY_TARGET=local NEXT_TELEMETRY_DISABLED=1 TZ=Asia/Taipei`，`TMPDIR=/workspace/jpmaker-build/tmp-b3fixr/.rt`，子程序 `unset CLOUDFLARE_STREAM_API_TOKEN`（沒有印出），E2E 用 3196。3190（PID 1451611）從頭到尾沒有動。

| 項目 | 在哪裡跑 | exit | Coco fix2 基準 | 我實跑 | 紀錄檔 |
| --- | --- | ---: | ---: | ---: | --- |
| lint | 原工作樹 | 0 | 通過 | 通過（收尾後再跑一次也是 0） | `tmp-b3fixr/logs/lint.log`、`lint-after.log` |
| typecheck | 副本 | 0 | 通過 | 通過 | `copy-typecheck.log` |
| Vitest | 原工作樹 | 0 | 463 | **463**（26 檔） | `vitest.log` |
| node --test ci/__tests__ | 原工作樹 | 0 | 91 | **91**，失敗 0 | `node.log` |
| npm run guards | 原工作樹 | 0 | 198 組 | **198 組，非預期不通過 0**（預期不通過 3、token 不一致 0）；G-12 只做結構檢查（未提供禁用字串，實際禁字比對**未驗證**） | `guards.log` |
| build | 副本 | 第 1 次 1、第 2 次 0 | 通過 | 第 1 次是 `SecurityFatalError`，原樣重跑後通過 | `copy-build-1.log`、`copy-build-2.log` |
| e2e（mobile-390＋desktop-1280） | 副本 | 0 | 290／4 略過 | **290 通過／4 略過，失敗 0**（兩個 project 各 147 項） | `copy-e2e.log` |

紀錄檔都在 `tmp-b3fixr/logs/`。

**為什麼用副本**：3190 的 next-server 正在用原工作樹的 `.next`，在原樹 build 會覆寫它。所以 typecheck、build、e2e 改在我自己建的 `tmp-b3fixr/.build` 跑（沒有沿用 Coco 的 `tmp-b3fix/.build`）。副本來源是 `git ls-files -co --exclude-standard`，排除 `tmp-*` 和 `docs/handoff/`，`node_modules` 用硬連結。開跑前用 sha256 逐檔比對 **360 個檔案，0 個不同**（`copy-identity.log`、`source.sha256`）。跑完後已把副本用 `mv -n` 移到 `tmp-b3fixr/node_modules/.bak-build`，避免原樹的 eslint／tsc 掃到。

## 4. 截圖（我自己拍的，38 張，每張都看過）

資料夾：[screenshots/](screenshots/)

- 解鎖色帶：`banner-unlocked-{390,1024,1279,1440}-{light,dark}`；問題證據 `banner-unlocked-{768,820}-{light,dark}`、`banner-locked-768-{light,dark}`
- 面板核准結果：`panel-approved-{service,course}-1440-light`、`panel-approved-{course,service}-390-dark`
- 寄件人：`mail-service-quote-{390-light,1440-dark}`、`mail-service-confirmed-{1440-light,390-dark}`、`mail-course-approved-{1440-light,390-dark}`
- 斷行：`admin-quotes-{390-light,390-dark,1440-light}`、`mail-list-{390,1440}-light`、`mail-content-390-{light,dark}`、`services-how-{390,1440}-{light,dark}`、`service-quote-valid-390-light`、`checkout-course-390-light`、`service-quote-steps-1440-light`（ISSUE-06 證據）

**最推薦看的 2 張**：

1. `docs/handoff/jpmaker-build-b3fix-review/screenshots/mail-service-confirmed-390-dark.png`：手機上的已確認上課信，寄件人「仁品創課」、主旨仍是「示範課程網」，信箱只在 @ 前換行。
2. `docs/handoff/jpmaker-build-b3fix-review/screenshots/banner-unlocked-768-light.png`：ISSUE-05，平板直向解鎖時色帶被擠壞，按鈕被切掉。

## 5. 要業主決定或用手機確認的事

- ISSUE-05、ISSUE-06 要不要開修正卡，還是併進第 4 批收尾。建議併進第 4 批，ISSUE-05 用「1024 以上才橫排」的改法。
- 主持人會不會用平板直向示範？如果會，ISSUE-05 建議提早修。
- 用手機打開模擬收件匣，確認服務信寄件人「仁品創課」、主旨「示範課程網」同時出現時，讀起來不會混淆。

## 6. 我做了什麼、沒做什麼

- 只寫了本資料夾的審查文件與截圖，並追加 `docs/handoff/PITFALLS.md`。紀錄和腳本放在 `tmp-b3fixr/`。沒有改程式、測試或 package 檔，也沒有 commit、push、stash 或刪檔。
- 3196 是我自己起的 next-server（cwd 是副本），拍完已經停掉；3190 沒有動。
- 沒有碰 tmp-b2、tmp-b2r、tmp-b3、tmp-b3r、tmp-b3fix 的內容，只唯讀參考 `tmp-b3r/node_modules/.bak-build` 當作 fix 前的快照。
