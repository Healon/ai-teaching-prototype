READY_FOR_OWNER

# 第 4 批複查與規格 v0.5 全頁最後驗收：摘要

2026-12-02 15:22（台北時間）｜克勞德｜`/workspace/jpmaker-build`｜`feat/jpmaker-home`｜基準 `bbd9dad`（全部未提交）

## 1. 結論：有條件通過

Coco 這批（ISSUE-05、ISSUE-06、Q4 主旨）我自己重跑、重量，**都符合施工卡**，沒有放寬守門、沒有超出範圍。全頁驗收清單 ACCEPTANCE.md 逐項走完，除了「未執行：等業主決定」的項目外都通過。

不寫「通過」的原因：

1. **因為業主 12/02 Q1（不讀 `.env.example`），下面這些沒有執行，不算通過**：G-04（`ci/guard-env.mjs`）、G-12 結構檢查（`ci/anonymity-grep.mjs`）、`npm run guards`、`npm run ci`、`node --test ci/__tests__/*.test.mjs`（基準 91 項）、`npm test`。G-12 禁用字串的實際比對也**未驗證**（本機沒有清單）。
2. **新發現 1 個小瑕疵 ISSUE-07（低）**：手機 390 收件匣列表，「【已確認上課】仁品創課｜統計諮／詢」第 2 行只剩「詢」。是 Q4 主旨少 1 個字後換行位置移動造成的，不在施工卡量測範圍，所以不算 Coco 做錯。修或不修請業主決定（ISSUES.md）。
3. 3 項觀察要業主決定（ISSUES.md OBS-1～3）：2 字末行還在；信件底部「聯絡信箱：［聯絡信箱佔位］」；「待業主核定字面」小字還掛在 6 頁。
4. 要業主用手機與平板親自確認的項目（ACCEPTANCE-RESULT.md 第 9 節）。

## 2. 我自己重跑的指令與數字（沒有採用 Coco 的數字）

環境：`PROTOTYPE=1 PROTO_DEPLOY_TARGET=local NEXT_TELEMETRY_DISABLED=1 TZ=Asia/Taipei TMPDIR=/workspace/jpmaker-build/tmp-b4r`，子程序 `unset CLOUDFLARE_STREAM_API_TOKEN`（沒有讀、沒有印）。紀錄都在 `tmp-b4r/logs/`，exit code 總表 `exits.log`。

| 項目 | 在哪裡 | 結果 | 基準 | 紀錄 |
| --- | --- | --- | --- | --- |
| guard-deps | 原樹 | exit 0 | — | `guard-deps.log` |
| guard-build-env | 原樹 | exit 0 | — | `guard-build-env.log` |
| contrast（G-10） | 原樹 | exit 0；198 組，非預期不通過 0、預期不通過 3、token 不一致 0 | 198 | `contrast.log` |
| lint | 原樹 | exit 0（收尾後再跑也 exit 0） | — | `lint.log`、`lint-after.log` |
| Vitest | 原樹 | 26 檔 **463** 通過 | 463 | `vitest.log` |
| typecheck | 副本 | exit 0 | — | `copy-typegen.log`、`copy-typecheck.log` |
| build | 副本 | 第 1 次 `SecurityFatalError`（exit 1），原樣重跑 exit 0；沒有升級 Next | — | `copy-build-1.log`、`copy-build-2.log` |
| E2E（3198） | 副本 | **296 通過／4 略過／0 失敗**；mobile-390 148／2、desktop-1280 148／2 | 290／4（+6 為本批新增） | `copy-e2e.log` |
| node --test、npm test | — | **未執行：等業主決定** | 91 | — |
| G-04、G-12 結構檢查、guards、ci | — | **未執行：等業主決定** | — | — |

4 項略過和以前相同：兩個 project 各 1 項 G-12 禁用字串比對（沒有清單），各 1 項只適用另一種尺寸的課程購買列。

**副本**：`tmp-b4r/.build`（收尾後 `mv -n` 到 `tmp-b4r/node_modules/.bak-build`）。檔案清單 359 檔，排除 `tmp-*`、`docs/handoff/`、檔名以 `.env` 開頭的檔與其他秘密檔，`grep -c` 確認 `.env` 為 0；原樹與副本 sha256 不同數 0（`copy-identity.log`）。副本缺 `.env.example` 沒有造成任何失敗，所以不需要寫 STOP.json。

**基準副本**：我另外從 Coco 的 `tmp-b4/node_modules/.bak-base`（唯讀）複製一份到 `tmp-b4r/.base` 自己 build（收尾後移到 `tmp-b4r/node_modules/.bak-base`）。先確認 `.bak-base` 和我第 3 批小修審查的快照 `tmp-b3fixr/node_modules/.bak-build` 359 檔逐檔相同，所以基準可信。

3190 的 next-server（PID 1451611）全程沒動；我只用 3198，結束時已停掉（`server-3198.log`）。

## 3. 範圍與測試誠信（任務 D）

- 現在的工作樹和開工前快照比，只有 12 檔不同，全在施工卡允許清單內：`PrototypeBanner.tsx`、`PurchaseSteps.tsx`、`ServiceSteps.tsx`、`MockMailbox.tsx`、`lib/rules/service-order.ts`、`scripts/screens-services.mjs`、`e2e/company.spec.ts`、`e2e/service-order.spec.ts`、`e2e/mailbox.spec.ts`、`tests/unit/service-quote-repo.test.ts`、`tests/unit/payment-report-store.test.ts`、`docs/jpmaker-service-order-notes.md`（`scope-vs-base.log`）。`DRAFTS.md`、`PITFALLS.md` 只在檔尾追加。
- 程式改動逐行看過，和施工卡一字不差：色帶 3 處 `md:`→`lg:`（`md:px-6` 保留）；`prettyDetails` 預設 `false`，只有 `ServiceSteps` 傳；信件段落加 `text-pretty`；主旨兩處換成 `COMPANY_SHORT_NAME`、拿掉不用的 `SITE_NAME_DEMO` import。
- 測試改動和 Coco 列的 8 條相符：新增 ISSUE-05 亮暗 2 項、ISSUE-06 1 項（共 +6 項）；2 條服務信主旨改精確新字串並加「舊主旨數量 0」；2 條信件段落 `pretty`；單元測試 2 條主旨改新字串並加 `not.toContain`；開通信加 `not.toContain('仁品創課')`；`mailbox.spec` 主旨 regex 變嚴。沒有刪除或放寬任何斷言。
- `skip`／`only`／`fixme`／`retries`／`timeout` 相關行和開工前逐行相同（`test.skip`／`.only` 5 行、`timeout:` 5 行）。
- 守門檔（`ci/`、`eslint-rules/`、`eslint.config.mjs`、`playwright.config.ts`、`vitest.config.ts`、`next.config.ts`、`tsconfig.json`、`.github/`、`package*.json`）和 `bbd9dad` 比只有 `ci/anonymity.mjs` 第 1 行註解（第 1 批）；本批 0 檔改動。
- `lib/client-store/demo.ts`（Q2 核准規則）、`fixtures/seed/payment-info.ts`、`SITE_NAME_DEMO` 都沒動。

## 4. 量測結果

### 4.1 ISSUE-05 色帶（任務 A）

基準與修改後各跑：定點 10 種寬度（766、768、820、834、900、1023、1024、1279、1440、390）× 16 組，加 766～1030 每 2px × 16 組。16 組＝未解鎖／解鎖 × 亮／暗 × 預設時間／模擬時間 × 訪客／王淑芬（示範）。每次換寬度後等兩個繪製影格再量。

| | 基準（第 3 批） | 第 4 批 |
| --- | ---: | ---: |
| 768～1030 掃描溢出（2,112 筆） | **42**（768～792px，解鎖＋王淑芬 4 組） | **0** |
| 掃描檢查不通過 | 2,048 | **0** |
| 定點 768～1023 不通過（80 筆） | 80 | **0** |
| 768～1023 最高色帶（未解鎖／解鎖） | 288.88／665 px | **124.19／176.19 px**（＝同組 766px 高度） |
| 390／1024／1279／1440 色帶截圖 64 對 | — | **sha256 全部相同**，差異像素 0 |
| 390／1024／1279／1440 DOM 量測 64 組 | — | **全部相同** |

修改後 768～1023 一律直排，「示範面板」一行且在畫面內、「原型」一行、兩個 `dt` 各一行、標題 1 行（768 起）末行不是「範」。1024 以上與 390 和第 3 批完全一樣。紀錄：`base-／build-banner-points.jsonl`、`base-／build-banner-sweep.jsonl`、`banner-analysis.log`、`banner-pixels.jsonl`。

### 4.2 ISSUE-06 換行（任務 B）

| | 基準 | 第 4 批 |
| --- | ---: | ---: |
| 四步說明 1 字末行（32 組、128 段） | 12（確認報價、服務訂單：1024「結。」、1280／1440「間。」） | **0** |
| 信件內文 1 字末行（24 組） | 2（390 報價金額「額）」，亮暗） | **0**（變「金額）」） |
| 確認報價、服務訂單、`#how` 四步 `text-wrap-style` | auto（`#how` 已是 pretty） | **pretty** |
| 課程結帳、課程訂單四步（390／1280 × 亮暗） | — | 行數、字面和基準**完全相同**，仍是 auto |
| 課程開通信、驗證信 | — | 行數和基準完全相同，只多了 `pretty` |

注意：本次指示寫「不得只剩 1～2 字」，比施工卡（至少 2 字）嚴格。2 字末行（「連結。」「時間。」「金額）」）還在，見 ISSUES OBS-1。紀錄：`steps-mails-compare.log`、`short-lastlines.log`。

### 4.3 Q4 主旨（任務 C）

| 信 | 主旨（實測） | 寄件人 |
| --- | --- | --- |
| 報價通知 | 【報價通知】仁品創課｜服務：統計諮詢 | 仁品創課 |
| 已確認上課 | 【已確認上課】仁品創課｜統計諮詢 | 仁品創課 |
| 課程開通 | 【已開通】示範課程網｜範例課程 可以開始觀看了（和基準相同） | 示範課程網 |
| 驗證信 | 【示範課程網】請驗證您的電子郵件（和基準相同） | 示範課程網 |

兩封服務信在亮暗 × 4 種寬度都不含「示範課程網」。`SITE_NAME_DEMO` 仍是「示範課程網」。紀錄：`build-mails.jsonl`、`build-mail-flow.log`。

### 4.4 全頁抽測（任務 E）

全部結果在 [ACCEPTANCE-RESULT.md](ACCEPTANCE-RESULT.md)。重點：帳號只出現在兩個訂單頁的 HTML；服務相關 6 頁的 `main` 沒有「購買」；`/services` 沒有「NT$」、22 處「待確認」；失效報價只顯示失效訊息與 `/services#how` 連結；退款說明和課程結帳頁一字不差；頁尾年份跟著模擬時間變；390 的 15px 字只用在徽章與佔位標籤。

## 5. 截圖（任務 G）

79 張在 [screenshots/](screenshots/)，自己用 Playwright 拍（`deviceScaleFactor 1`）。重要的 25 張用原尺寸看，其餘用拼貼縮圖逐張看過（拼貼圖 `tmp-b4r/shots/montage-1～6.png`）。

| 類別 | 檔名 | 看到什麼 |
| --- | --- | --- |
| 解鎖色帶 | `banner-unlocked-{1440,1279,1024,900,834,820,768,390}-{light,dark}.png`、`banner-unlocked-768-{light,dark}-sim.png`、`-guest.png` | 768～900 直排、按鈕一行在畫面內；1024 以上橫排與第 3 批相同；390 不變 |
| 修改前對照 | `before-banner-unlocked-768-{light,dark}.png` | 第 3 批 768：665px 高、每行 2 字、按鈕被切出右緣 |
| 未解鎖色帶 | `banner-locked-768-{light,dark}.png` | 直排 3 行 |
| 首屏 | `home-firstscreen-unlocked-{1440,1024,768,390}-light.png`、`-768-dark.png` | 色帶在頁面裡的樣子；深色 Logo 白底板 |
| 確認報價 | `service-quote-{1440,1024,390}-{light,dark}.png`、`service-quote-steps-{1440,1280,1024,390}-light.png` | 四步末行「時間。」「連結。」，沒有 1 字末行；無帳號 |
| 失效報價 | `service-quote-invalid-{1440,390}-{light,dark}.png` | 只有失效訊息與連結 |
| 服務訂單 | `service-order-confirmed-{1440,1024,390}-{light,dark}.png`、`service-order-pending-{1440,390}-light.png` | 已確認徽章、時段、四步、帳號只在待付款訂單頁 |
| `/services#how` | `services-how-{1440,1024,390}-{light,dark}.png` | 四步＋「寫信洽詢」，無帳號、無金額 |
| 服務信 | `mail-service-quote-{390,1440}-light.png`、`mail-service-confirmed-{390,1440}-light.png` | 主旨「仁品創課」、寄件人「仁品創課」；390「（示意／金額）」 |
| 課程信 | `mail-course-approved-{390,1440}-light.png`、`mail-verify-{390,1440}-light.png` | 主旨、寄件人仍「示範課程網」 |
| 收件匣 | `mailbox-service-390-light.png`、`mailbox-m_wang-390-light.png`、`mailbox-m_chang-390-light.png` | 服務信兩封（ISSUE-07 的「詢」看得到）；課程開通信在另一個示範身分 |
| 示範面板 | `panel-approved-service-1280-light.png`、`panel-approved-course-1280-light.png` | 「已模擬核准，服務訂單已確認上課。訂單編號：V65S7X。」；課程版「…訂單編號：P4W8RT。」 |
| 其他 | `menu-open-390-{light,dark}.png`、`admin-quotes-{1440,390}-light.png`、`admin-quote-created-{1440,390}-light.png`、`course-page-{1440,390}-light.png`、`course-checkout-390-light.png`、`course-order-390-light.png` | 選單 9 列、管理員卡片、課程頁不迴歸 |

說明：信件截圖是彈出視窗本身，390 高度超過畫面的部分被切掉，主旨與寄件人都在畫面內。王淑芬沒有待核准的課程訂單，所以課程開通信用示範身分 `m_chang` 產生（同 `mailbox.spec`），「三個主旨同一個收件匣」的截圖沒辦法拍，改拍兩張。

### 最推薦的 4 張截圖

1. `docs/handoff/jpmaker-build-b4-review/screenshots/banner-unlocked-768-light.png`（768px 解鎖色帶，對照 `before-banner-unlocked-768-light.png`）
2. `docs/handoff/jpmaker-build-b4-review/screenshots/mail-service-quote-390-light.png`（服務信主旨與寄件人「仁品創課」、金額換行）
3. `docs/handoff/jpmaker-build-b4-review/screenshots/mailbox-service-390-light.png`（手機收件匣主旨，看 ISSUE-07）
4. `docs/handoff/jpmaker-build-b4-review/screenshots/panel-approved-service-1280-light.png`（示範面板核准結果含訂單編號）

## 6. 未驗證

- G-04、G-12 結構檢查、`npm run guards`、`npm run ci`、`node --test`（91 項）、`npm test`：**未執行：等業主決定**。
- G-12 禁用字串實際比對：未驗證（本機沒有清單）。
- GitHub Actions：未驗證（本機紀錄為準）。
- 真實手機與平板：未驗證（只有本機 Chrome 模擬寬度）。
- `DRAFTS.md` 原文沒有快照可逐字比：只確認 E-1、E-2 原文還在、最後一條是新追加。

## 7. 要業主決定的事

1. Q1 的後續：G-04、G-12、`node --test` 要用什麼方式驗證（見 `../jpmaker-build-b4/STOP.json`）。
2. ISSUE-07：收件匣列表主旨按鈕要不要加 `text-balance`（建議修，1 個 class）。
3. OBS-1～3（ISSUES.md）。
4. commit、push、PR、合併、部署：都還沒做，每件都要業主分別授權。

## 8. 暫存與清理

我建立的暫存都在 `tmp-b4r/`（副本已移到 `tmp-b4r/node_modules/.bak-build`、`.bak-base`，量測腳本在 `tmp-b4r/node_modules/.review/`）。沒有刪任何檔、沒有動其他暫存資料夾。要清理請業主看過路徑後決定。
