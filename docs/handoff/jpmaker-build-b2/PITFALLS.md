# 仁品創課第 2 批踩坑紀錄

- 2026-12-02（台北時間）：3190 已有同工作樹先前啟動的 Next.js 程序。驗證和截圖改用 3191，保留既有程序。
- 直接把 Playwright 的 `TMPDIR` 設成 `tmp-b2`，Chrome 的 `SingletonSocket` 符號連結進入 Tailwind／Turbopack 的掃描範圍，開發伺服器回 500。將驗證暫存移到短路徑 `tmp-b2/.runtime` 後成功。這也避免守門測試刻意產生的錯誤 TypeScript 測例被建置掃進去。
- Next.js 16.4.3 第一次開發啟動及正式建置各自觸發代理人安全升級提醒。建置在輸出路由後回傳 `SecurityFatalError`。依施工卡重跑原指令，建置 exit 0。未執行升級，也未修改套件或安全檢查。
- E2E 使用明確列出的四個分類物件，保留 `category.id` 的聯集型別。直接對分類物件取 `Object.values` 會讓測試中的字面索引失去型別，第一次 `typecheck` 因此失敗。
- Next.js 圖片預設延後載入。拍全頁截圖前先逐張將 `main img` 捲進畫面並等待解碼，再回到頂端拍攝。
- 先跑 E2E 再跑全套 CI 時，Playwright 的轉譯 `.js` 快取會被 ESLint 掃到。用 `mv -n` 保留產物並移至 `docs/handoff/jpmaker-spec-tmp/b2/.playwright-cache`，後續驗證透過 `PWTEST_CACHE_DIR` 使用該路徑。未調整 Lint 排除規則。
