# 第 4 批規劃進度（克勞德）

時間皆為 2026-12-02 台北時間。

- 14:25 讀規格 v0.5 全文、b3fix-review 的 ISSUES／SUMMARY／PROGRESS、b3 DRAFTS、ENV-EXAMPLE-INVENTORY、PITFALLS。
- 14:28 讀程式：`PrototypeBanner`、`DemoPanel`、`MockMailbox`、`ServiceSteps`／`PurchaseSteps`／`HomeSteps`、`lib/rules/service-order.ts`、`lib/copy/service-order.ts`、`scripts/screens*.mjs`、相關 e2e 與單元測試。確認 `COMPANY_SHORT_NAME`（`lib/copy/company.ts`）已存在，主旨只需在 `lib/rules/service-order.ts` 換 2 個參數。
- 14:33 查哪些步驟會讀 `.env.example`：發現 `ci/__tests__/guards.test.mjs` 的「目前 repo 結構檢查通過」會對本 repo 跑 `anonymity-grep.mjs`，盤點漏了這一處 → 寫 STOP.json（type env-example）。
- 14:33 失誤：查找時對 repo 根目錄跑了 `grep -r`，會掃到 `.env*`。只輸出符合的檔名，沒有印出內容。已記入 PLAN-SUMMARY 和 PITFALLS。
- 14:36 寫 SPEC.md。
- 14:39 寫 ACCEPTANCE.md。
- 14:39 寫 PLAN-SUMMARY.md，追加 PITFALLS，寫 PLAN-DONE。停下。

## Coco 施工

- 14:41 讀完施工卡及驗收清單，確認 3190 在用。既有 STOP 紀錄列出的環境檔相關指令留待業主決定。
- 14:42 基準副本 359 檔 sha256 一致，檔案清單中 `.env*` 為 0。第一次 Next.js 建置出現 `SecurityFatalError`，原樣重跑通過。
- 14:45 完成基準色帶定點 128 筆、掃描 2,112 筆、四步 32 組及信件 20 組。停止基準副本的 3197。
- 14:46 依卡片調整色帶斷點、服務四步及信件的換行、兩封服務信主旨，更新指定測試和字面紀錄。
- 14:47 套件守門、建置環境檢查、對比、lint、Vitest 通過。建立施工副本並啟動型別檢查及建置。
- 14:48 施工副本 359 檔 sha256 一致，檔案清單中 `.env*` 為 0。型別檢查通過；施工副本第一次 Next.js 建置也出現 `SecurityFatalError`，原樣重跑通過。兩個 E2E 專案開始執行。
- 14:50 E2E 296 通過、4 略過。施工副本 3197 開始量測並補齊截圖。
- 14:51 四步與信件量測完成，末行無孤字。截圖清單 132 張，另有色帶矩陣 128 張及既有服務腳本 50 張。停止 3197、封存兩份副本、收尾 lint 通過。
- 14:52 色帶 64 對 PNG 的 sha256 相同，但第一輪部分尺寸切換後的 DOM 讀值與截圖有落差。用封存副本在 3197 重量，每次改寬度後等兩個繪製影格。
- 14:55 補量完成，64 對 PNG 雜湊及四個既有寬度的 DOM 讀值全相同。逐 2px 掃描溢出由 42 筆降至 0。3197 已釋出，3190 原服務仍在。
