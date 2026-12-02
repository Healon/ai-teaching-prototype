READY_FOR_OWNER

# 第 3 批審查後小修第 1 輪

2026-12-02 12:00（台北時間）｜Coco｜`feat/jpmaker-home`｜基準 `bbd9dad`

## 修正結果

- **ISSUE-01**　色帶的面板插槽在桌機固定寬度，按鈕文字維持一行。解鎖後共量測 16 組，由 4 種寬度、亮暗兩主題和預設／模擬時間組成。每組的右側標籤都各一行，沒有單獨一行的「範」，頁面沒有水平溢出。390px 的亮暗色帶與第 3 批建置解鎖截圖逐像素一致。[色帶量測](../../../tmp-b3/fix1-logs/screens-final.log) · [390px 比對](../../../tmp-b3/fix1-logs/png-delivery.log)
- **ISSUE-03**　新增一項注入 `Storage` 的單元測試。先建立課程觀看權限，再核准服務訂單，驗證既有權限維持原值、服務區無新增權限、收件匣恰有一封 `service_confirmed`，主旨不含「開通」或「開始觀看」。原有單元及 E2E 斷言保留。
- **ISSUE-04**　管理員報價卡及模擬信件的信箱可在 `@` 前換行，1440px 的報價表和確認信實測全址仍為一行。`/services#how` 四個步驟說明及兩個確認頁的示範說明使用 `text-pretty`，390／1440px 亮暗都沒有只剩一字的末行。1440px 第一步末行是「時間。」，390px 兩個確認頁末行是「收款。」。畫面字面沿用原常數。[文字量測](../../../tmp-b3/fix1-logs/wrap-final.log)
- **ISSUE-02 待業主決定**　「同時有課程與服務待核款時示範面板先核准服務訂單，待業主決定。」已補入實作註記。[服務訂單註記](../../jpmaker-service-order-notes.md)

| 解鎖後視窗寬度 | 標題行數（亮暗、預設／模擬時間一致） | 面板按鈕行數 |
| --- | ---: | ---: |
| 1024px | 3 | 1 |
| 1279px | 2 | 1 |
| 1440px | 2 | 1 |
| 390px | 2 | 1 |

## 本機驗證

完整 `E2E_PORT=3193 npm run ci` exit 0。使用 `tmp-b3/.build` 隔離建置，來源雜湊逐檔核對 348 檔一致。最終版本第一次正式建置遇 `SecurityFatalError`，依施工卡原樣重跑後通過。原工作樹另外重跑 Lint，exit 0。3190 保持由原本的程序使用。[完整 CI](../../../tmp-b3/fix1-logs/ci-6.log) · [來源核對](../../../tmp-b3/fix1-logs/copy-identity.log) · [原工作樹 Lint](../../../tmp-b3/fix1-logs/root-lint.log)

| 項目 | 第 3 批基準 | 第 1 輪小修 |
| --- | ---: | ---: |
| Lint、型別檢查、正式建置 | 通過 | 通過 |
| Vitest | 458 | 459（+1，26 檔） |
| Node 守門測試 | 91 | 91（0 失敗） |
| 對比組合 | 198 | 198（0 非預期失敗，0 token 不一致） |
| E2E | 290 通過／4 略過 | 290 通過／4 略過 |

E2E 的四項略過與基準一致。G-12 未提供禁用字串，手機與桌機各略過一項字串掃描，兩邊的結構檢查均通過。另外兩項為原本只適用桌機或手機的課程頁測試。[完整 CI](../../../tmp-b3/fix1-logs/ci-6.log)

## 截圖

共 32 張，以下寬度均有亮暗配對。[截圖資料夾](screenshots/)

| 檔名開頭 | 寬度 |
| --- | --- |
| `banner-unlocked` | 390、1024、1279、1440 |
| `services-how`、`checkout-course`、`service-quote-valid` | 390、1440 |
| `admin-quotes`、`mail-list`、`mail-confirmed` | 390、1440 |

## 本輪檔案

- 色帶與截圖腳本　`components/prototype/PrototypeBanner.tsx`、`components/prototype/DemoPanel.tsx`、`scripts/screens-services.mjs`。
- 信箱與說明　`app/(admin)/admin/quotes/page.tsx`、`components/prototype/MockMailbox.tsx`、`components/ui/EmailAddress.tsx`、`components/domain/{HomeSteps,ServiceSteps}.tsx`、`app/(public)/checkout/course/[id]/page.tsx`、`app/(public)/services/order/[quote]/page.tsx`。
- 測試與交接　`tests/unit/payment-report-store.test.ts`、`docs/jpmaker-service-order-notes.md`、`docs/handoff/PITFALLS.md`，以及本資料夾的摘要、進度、截圖與空檔 `DONE`。
