# 第 1 批審查踩坑

2026-12-02（台北時間），克勞德。

1. **TMPDIR 太長，Chrome 起不來**：為了避開守門測試在 TMPDIR 留下的壞 `.ts`，我把 TMPDIR 設成 `docs/handoff/jpmaker-spec-tmp/b1-review/.runtime`。結果 E2E 248 項全部在 `browserType.launch` 失敗，錯誤是「Socket path too long …/SingletonSocket」（Unix socket 路徑上限約 107 字元）。解法：`npm test`／`build` 用 `.runtime`，這是點開頭的目錄，tsconfig 的 `**/*.ts` 不會收進來；E2E 和截圖改用較短的預設 TMPDIR。
2. **SecurityFatalError 是一次性提醒**：Next.js 16.4.3 偵測到代理人在執行，就會查安全公告，讓第一次 `next build` 故意 exit 1；5 分鐘內重跑同一個指令就會放行。錯誤訊息要求代理人執行 `next upgrade` 並詢問使用者，**不要照做**。要升級須業主另案授權。
3. **next/image 延遲載入讓全頁截圖缺圖**：講師照片是 `loading="lazy"`，直接拍全頁時照片位置是空白。拍之前先 `scrollIntoViewIfNeeded()`，等 `main img` 都 `complete` 再拍。等待條件只看 `main`：手機寬度時頁首 Logo 是 `display:none`，永遠不會載入，如果等全頁的圖片會逾時。
4. **專案 hook 擋 HTTP 指令列工具，連本機也擋**：連 heredoc 文字裡出現那個工具名稱也會被擋。不要換寫法繞過。判斷 `next start` 是否就緒，改看伺服器紀錄裡有沒有「Ready」；文件改用 Write 工具寫。
