READY_FOR_REVIEW

# 仁品創課第 4 批小修交接

2026-12-02（台北時間）｜`feat/jpmaker-home`｜基準 `bbd9dad`｜本批留在未提交工作樹。

## 檔案

| 檔案 | 改動 |
| --- | --- |
| `components/prototype/PrototypeBanner.tsx` | 色帶橫排改從 1024px 開始，保留 768px 起的左右內距。 |
| `scripts/screens-services.mjs` | `dl` 的 flex-shrink 斷言改依 1024px 分界，沿用原截圖寬度。 |
| `e2e/company.spec.ts` | 新增亮暗兩項平板色帶測試，量 768、820、834、900、1023px 的捲動寬度、按鈕右緣與文字行數。 |
| `components/domain/PurchaseSteps.tsx` | 加入選用的 `prettyDetails`，預設為 `false`。 |
| `components/domain/ServiceSteps.tsx` | 服務進度條傳入 `prettyDetails`。 |
| `components/prototype/MockMailbox.tsx` | 各封模擬信件的內文段落套用 `text-pretty`。 |
| `lib/rules/service-order.ts` | 兩個服務信主旨改用既有的 `COMPANY_SHORT_NAME`。 |
| `e2e/service-order.spec.ts` | 新增服務四步樣式測試，更新兩封服務信的主旨與段落樣式斷言。 |
| `e2e/mailbox.spec.ts` | 課程開通信改用包含「示範課程網」的主旨前綴找按鈕。 |
| `tests/unit/service-quote-repo.test.ts` | 改驗報價通知信的新主旨，並排除舊站名。 |
| `tests/unit/payment-report-store.test.ts` | 改驗已確認上課信的新主旨，並驗證課程開通信沒有帶入公司短名。 |
| `docs/handoff/jpmaker-build-b3/DRAFTS.md` | 檔尾追加業主 Q4 核定字面。 |
| `docs/jpmaker-service-order-notes.md` | 檔尾追加 Q4 主旨決定。 |
| `docs/handoff/PITFALLS.md` | 追加瀏覽器換尺寸的量測注意及 Q1 執行結果。 |
| `docs/handoff/jpmaker-build-b4/` | 補交接紀錄、環境檔 STOP、驗收截圖與完成標記。 |

[範圍比對](../../../tmp-b4/logs/scope-check.log)記錄兩份來源清單中的 12 檔差異，另有上述排除在副本外的交接檔改動。兩份副本各自與當時原樹的 359 檔 sha256 都一致，檔案清單中 `.env*` 各為 0。

## 驗證

| 項目 | 實測 | 紀錄 |
| --- | --- | --- |
| 套件守門 | exit 0 | [guard-deps.log](../../../tmp-b4/logs/guard-deps.log) |
| 建置環境檢查 | exit 0 | [guard-build-env.log](../../../tmp-b4/logs/guard-build-env.log) |
| G-10 對比 | 198 組，非預期不通過 0、預期不通過 3、token 值不一致 0 | [contrast.log](../../../tmp-b4/logs/contrast.log) |
| ESLint | 前後均 exit 0，0 警告 | [lint.log](../../../tmp-b4/logs/lint.log)、[lint-after.log](../../../tmp-b4/logs/lint-after.log) |
| Vitest | 26 檔、463 項通過 | [vitest.log](../../../tmp-b4/logs/vitest.log) |
| 型別檢查 | route typegen、`tsc --noEmit` 通過 | [copy-typecheck.log](../../../tmp-b4/logs/copy-typecheck.log) |
| 基準與施工副本建置 | 兩份第一次均回報 `SecurityFatalError`，原指令各重跑一次後 exit 0。Next.js 回報目前版本有已知漏洞 | [基準 1](../../../tmp-b4/logs/base-build-1.log)、[基準 2](../../../tmp-b4/logs/base-build-2.log)、[施工 1](../../../tmp-b4/logs/copy-build-1.log)、[施工 2](../../../tmp-b4/logs/copy-build-2.log) |
| E2E | mobile-390、desktop-1280 共 296 通過、4 略過。新增 6 項全過，G-05、G-08 兩個專案均通過 | [copy-e2e.log](../../../tmp-b4/logs/copy-e2e.log) |
| 副本身分確認 | 來源與副本逐檔比對，各 359 檔相同 | [基準](../../../tmp-b4/logs/base-copy-identity.log)、[施工](../../../tmp-b4/logs/copy-identity.log)、[施工來源雜湊](../../../tmp-b4/logs/source.sha256) |

E2E 的 4 項既有略過是兩專案各 1 項缺禁用字串的實際比對，以及兩專案各 1 項只適用於另一尺寸的課程購買列案例。匿名講師佔位的既有 E2E 結構測試通過。禁用字串比對未驗證。

## 未執行

| 指令或檢查 | 狀態 |
| --- | --- |
| G-04（`node ci/guard-env.mjs`） | 未執行：等業主決定 |
| G-12 結構腳本（`node ci/anonymity-grep.mjs`） | 未執行：等業主決定 |
| `npm run guards` | 未執行：等業主決定 |
| `npm run ci` | 未執行：等業主決定 |
| `node --test ci/__tests__/*.test.mjs`（基準 91 項） | 未執行：等業主決定 |
| `npm test` | 未執行：等業主決定 |

環境檔相關檢查受 Q1 限制，詳見 [STOP.json](STOP.json)。E2E 直接用 Playwright 跑兩個專案。本批報告採本機紀錄，GitHub Actions 未驗證。

## ISSUE-05 色帶

四個二選一條件每個寬度有 16 種狀態，修改前後合計 32 筆。定點 8 個寬度各 128 筆；768～1030px 每 2px 共 132 個寬度，各 2,112 筆。第一次在尺寸切換後立即取值，有些讀值與後續截圖不一致。兩份封存副本各補量一次，每次改寬度後等兩個繪製影格。下列數字使用補量結果，第一輪紀錄留在 `tmp-b4/logs/.bak-first-resize/`。

- 768～1030px 掃描溢出由 42 筆降至 0。基準溢出發生在 768～792px 的解鎖王淑芬狀態。定點溢出由 4 筆降至 0。
- 768～1023px 全部直排。面板按鈕在視窗內，按鈕、「原型」與兩個 `dt` 均各一行。標題末行至少 2 字且沒有單獨的「範」，色帶高度皆在各自的 766px 基準以內。
- 390／1024／1279／1440px 的 64 對 PNG sha256 全部一致，差異像素 0。色帶高度、標題各行、標籤與按鈕行數、頁面與色帶捲動寬度都與基準相同。
- 下表的最高高度取整個 768～1030px 掃描。亮、暗主題各自得到相同數字，溢出筆數也是每一主題的數字。

| 面板 | 時間 | 身分 | 最高高度，修改前 → 後（px） | 溢出筆數，修改前 → 後 |
| --- | --- | --- | ---: | ---: |
| 未解鎖 | 預設 | 訪客 | 180.13 → 125.75 | 0 → 0 |
| 未解鎖 | 模擬 | 訪客 | 180.13 → 125.75 | 0 → 0 |
| 未解鎖 | 預設 | 王淑芬（示範） | 288.88 → 125.75 | 0 → 0 |
| 未解鎖 | 模擬 | 王淑芬（示範） | 288.88 → 125.75 | 0 → 0 |
| 解鎖 | 預設 | 訪客 | 449 → 176.19 | 0 → 0 |
| 解鎖 | 模擬 | 訪客 | 329 → 176.19 | 0 → 0 |
| 解鎖 | 預設 | 王淑芬（示範） | 665 → 176.19 | 13 → 0 |
| 解鎖 | 模擬 | 王淑芬（示範） | 665 → 176.19 | 8 → 0 |

[基準定點](../../../tmp-b4/logs/base-banner-points.jsonl)、[施工定點](../../../tmp-b4/logs/banner-points.jsonl)、[基準掃描](../../../tmp-b4/logs/base-banner-sweep.jsonl)、[施工掃描](../../../tmp-b4/logs/banner-sweep.jsonl)、[截圖雜湊比對](../../../tmp-b4/logs/after-banner-pixels.jsonl)、[彙整](../../../tmp-b4/logs/measurement-summary.json)。

## ISSUE-06 與 Q4

- 四步量測 32 組、128 段，基準有 12 個孤字末行，修改後為 0。確認報價、服務訂單、`/services#how` 亮暗在 390／1024／1280／1440px 的四步說明計算樣式均為 `pretty`。課程結帳與課程訂單四步在 390／1280px 的文字及行數與基準相同。[基準](../../../tmp-b4/logs/base-steps.log)、[施工](../../../tmp-b4/logs/steps-orphans.log)
- 信件量測 20 組，基準只有 390px 報價金額在亮暗各出現 1 個孤字末行。修改後 0 個。390px 兩主題的金額末行均從「額）」變為「金額）」。報價通知、已確認上課、課程開通與驗證信的內文段落計算樣式均為 `pretty`。[基準](../../../tmp-b4/logs/base-mail.log)、[施工](../../../tmp-b4/logs/mail-orphans.log)
- 瀏覽器產信實測兩封服務信主旨使用「仁品創課」、寄件人為「仁品創課」。課程開通與驗證信的主旨及寄件人仍使用「示範課程網」。本批新增的畫面字面僅有兩封服務信的主旨站名。

## 斷言明細

1. `e2e/company.spec.ts` 新增 ISSUE-05 亮暗測試，逐一驗頁面及色帶寬度、面板按鈕可見且右緣在視窗內、按鈕文字及兩個 `dt` 與「原型」各一行。既有 ISSUE-01 原樣執行。
2. `e2e/service-order.spec.ts` 新增 ISSUE-06 測試，檢查確認報價和服務訂單四個說明均為 `pretty`，課程結帳四個說明均維持原樣式。
3. `e2e/service-order.spec.ts` 已確認上課信使用精確新主旨，舊站名的已確認上課信數量為 0，第一個內文段落為 `pretty`。
4. `e2e/service-order.spec.ts` 報價通知信使用精確新主旨，舊站名的報價通知信數量為 0，第一個內文段落為 `pretty`。
5. `tests/unit/service-quote-repo.test.ts` 報價通知信比對完整新主旨，主旨不含「示範課程網」。
6. `tests/unit/payment-report-store.test.ts` 已確認上課信比對完整新主旨，主旨不含「示範課程網」。課程開通信加驗主旨不含「仁品創課」，原有站名及寄件人預設值斷言照跑。
7. `e2e/mailbox.spec.ts` 課程開通信按鈕比對 `^【已開通】示範課程網｜`，寄件人斷言照跑。`e2e/helpers/auth.ts` 沿用驗證信的精確主旨與寄件人斷言。
8. `scripts/screens-services.mjs` 色帶 `dl` 在 768～1023px 斷言可縮（`1`），1024px 以上斷言固定（`0`）。腳本既有四種寬度及導覽斷言通過。[screens-services.log](../../../tmp-b4/logs/screens-services.log)

## 截圖與實機

驗收清單的截圖在 [screenshots/](screenshots/)。現行 ACCEPTANCE.md 把截圖列在第 6 節，第 4 節為全站規則。清單 132 張已齊，另有 128 張施工後色帶矩陣與 50 張既有服務截圖腳本產物。以縮圖檢視全套，並用原尺寸檢視下面三張。瀏覽器為本機 Chrome，未驗證實機。

1. 平板直向確認解鎖後的色帶高度、換行及面板按鈕。[768px 解鎖色帶](screenshots/banner-unlocked-768-light.png)
2. 手機收件匣確認兩種站名一起出現時是否容易辨識。[390px 收件匣](screenshots/mailbox-390-light.png)
3. 手機確認報價通知信金額換行。[390px 報價通知信](screenshots/mail-service-quote-390-light.png)

業主的其他實機項目仍依 [ACCEPTANCE.md 第 9 節](ACCEPTANCE.md#9-要業主用手機或平板親自確認)。兩份副本保存在 `tmp-b4/node_modules/.bak-base` 與 `tmp-b4/node_modules/.bak-build`。埠 3197 已釋出，3190 原服務仍在。[伺服器紀錄](../../../tmp-b4/logs/server-3197.log)
