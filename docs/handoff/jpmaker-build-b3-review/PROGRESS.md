# 第 3 批審查進度（克勞德）

時間皆為 2026-12-02 台北時間。

- 11:28 讀 Coco 的 SUMMARY／PROGRESS／prompt、規格 v0.5（5.3-8、第 6、7 節、9.1、9.3、第 12 節、附錄 D）、DRAFTS.md。
- 11:29 確認 3190 是本工作樹的 `next start`（PID 1451611）。就地 build 會覆寫它的 `.next`，所以決定 lint、vitest、node 守門測試、guards 在原樹跑，build、typecheck、e2e 改在自建副本跑。
- 11:29 原樹結果：lint exit 0、Vitest 458、node --test 91、guards exit 0（對比 198 組，非預期不通過 0）。
- 11:30 建立 `tmp-b3r/.build` 副本，用 sha256 比對 359 個檔案，0 個不同。在背景跑 typecheck、build（第 1 次遇到 SecurityFatalError，重跑後通過）和 e2e（3194 埠）：290 通過、4 略過。
- 11:30～11:33 讀資料層、規則、頁面、元件的 diff，檢查資料層邊界，並搜尋帳號、「購買」字樣和長數字。從第 2 批審查留下的 Playwright 快取還原當時的 29 個測試檔，和現在逐檔比對。
- 11:33 在副本用 3194 起 `next start`，自己寫 Playwright 腳本，在 3 種寬度×亮暗下拍 51 張截圖，同時量測並手動跑完建單、回報、核款流程。
- 11:34 逐張看截圖。發現示範面板解鎖時，色帶按鈕被擠成直排（ISSUE-01），原因是第 2 批加的 `md:shrink-0`。
- 11:35 停掉自己起的 3194。把副本、還原的測試檔和腳本用 `mv -n` 移到 `tmp-b3r/node_modules/.bak-*`，避免原樹的 lint／tsc 掃到；移完後原樹 lint 仍是 0。
- 11:40 寫 ISSUES.md、SUMMARY.md，追加 PITFALLS.md，寫 DONE。
