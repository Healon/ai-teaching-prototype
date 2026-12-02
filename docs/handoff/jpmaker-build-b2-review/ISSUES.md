# 第 2 批審查：待修問題

克勞德，2026-12-02 09:30（台北時間）。審查範圍與結論見 [SUMMARY.md](SUMMARY.md)。

只有 1 題，屬低優先，**不擋**第 2 批交業主。測試都通過，這題是內容寫錯一個字。

## ISSUE-02（低）3D 作品圖的替代文字與圖上用字不一致

- **第 3 批修正**：`/services#experts` 第 4 張作品圖 `p2_11_11.png` 的替代文字（`alt`）已對齊圖上的「腿部結構設計(復健用)」。
- **怎麼確認的**：把 `public/company/3d/p2_11_11.png` 上方標題區放大 4 倍看，是「腿」。放大圖在 `tmp-b2r/p2_11_11-caption-x4.png`。另外 3 張（手指骨折固定器、手指關節組合、認知遊戲設計）都和圖上的字相同。舊站 `pages/service_item.asp.html` 的 `<img>` 沒有 `alt`，所以圖上的字就是唯一的原文。
- **檔案**：`fixtures/company/services.ts` 第 26 行。
- **期望**：`alt` 改成和圖上一樣的「腿部結構設計(復健用)」，括號用圖上的半形、前面不加空格。只改這個字串，其他不動。
- **驗收**：重跑 `npm run lint`、`npm run typecheck`、`npm test`、`npm run guards`；`e2e/company.spec.ts` 只檢查圖片數量是 4，不比對 alt 文字，所以不用改測試。
