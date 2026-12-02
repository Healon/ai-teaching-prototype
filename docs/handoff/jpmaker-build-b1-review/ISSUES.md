# 第 1 批審查：待修問題

克勞德，2026-12-02 08:55（台北時間）。審查範圍與結論見 [SUMMARY.md](SUMMARY.md)。

只有 1 題，**不擋**第 1 批交業主。這題不是規格偏差，也沒有測試失敗：本批改了色帶文字，文字變長，桌機版色帶的「模擬時間」標籤因此被拆成兩行。要不要在下一輪派 Coco 修，由父代理決定。

## ISSUE-01（低）桌機色帶「模擬時間：」被拆成「模擬時／間：」

- **現象**：1024 與 1440 寬時，色帶右側的標籤顯示成兩行「模擬時」「間：」，日期後的「（預設）」也被擠到第二行。見 [header-1024-light.png](screenshots/header-1024-light.png)、[home-1440-light.png](screenshots/home-1440-light.png) 頂端。
- **基準**：`docs/screens/home-1280-light.png`（bbd9dad 已提交）裡同一個標籤是一行「模擬時間： 2026/10/10（六）21:30（預設）」。
- **原因**：`prototypeBanner.headline／notice` 依 DRAFTS A 變長（字面正確、不改），左邊兩段 `<p>` 占掉寬度，右邊 `<dl>` 被壓窄。
- **檔案**：`components/prototype/PrototypeBanner.tsx`，第 41～55 行的 `<dl>`／`<dt>`。
- **期望**：1024、1279、1440 寬時，「示範身分：訪客」與「模擬時間：…（預設）」的標籤都不從字中間斷行。建議做法（施工卡再定）：`dt` 加 `whitespace-nowrap`，或 `<dl>` 在 `md` 以上加 `flex-none`／`shrink-0`。**不改文字常數，不改 G-08 斷言**（規格 9.1：PrototypeBanner 不改結構）。
- **驗收**：重跑 `E2E_PORT=3190 npm run ci`；看 1024／1440 淺深兩張頁首截圖；390 寬色帶不得因此水平捲動。
