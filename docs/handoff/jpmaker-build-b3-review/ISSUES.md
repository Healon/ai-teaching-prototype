# 第 3 批審查：問題清單

2026-12-02 11:40（台北時間）｜克勞德｜工作樹 `/workspace/jpmaker-build`｜分支 `feat/jpmaker-home`｜基準 `bbd9dad`

嚴重度：高＝功能錯或安全／匿名外洩；中＝看得到的版面問題或會誤導；低＝小瑕疵、測試可補強。本批沒有「高」。

---

## ISSUE-01（中）示範面板解鎖時，色帶右側「示範面板」按鈕被擠成一字一行

- **檔案**：`components/prototype/PrototypeBanner.tsx:39`（`dl` 的 `md:shrink-0`）、`:61`（`{panel}` 插槽）
- **現象**：主持人解鎖示範面板（cookie `proto_host=unlocked`）後，在 1024 和 1440 寬（亮暗都一樣），色帶最右邊的「示範面板」按鈕被擠成直排「示／範／面／板」四行，高約 100px，色帶也跟著變高。390 寬正常。截圖：`screenshots/banner-1024-light.png`、`banner-1440-dark.png`、`service-quote-valid-1440-light.png` 頂部。
- **原因**：第 2 批修 ISSUE-01 時給右側 `dl` 加了 `md:shrink-0`，讓它不會縮。同一列最後的 `{panel}` 按鈕沒有不縮的設定，所以變成它被擠。Coco 第 3 批與第 2 批審查的色帶截圖都在**未解鎖**狀態拍的，畫面上沒有這顆按鈕，因此沒有發現。
- **為什麼這批要處理**：第 3 批的核款只能靠示範面板的「模擬管理員已核准」。示範服務流程時，這顆按鈕一定會出現。
- **期望**：按鈕維持一行「示範面板」；1024／1279／1440 色帶標題沒有孤字、右側標籤不斷行、不水平溢出；390 不變。
- **建議修法**：在 `PrototypeBanner` 把 `{panel}` 包成 `<div className="md:shrink-0">{panel}</div>`。也可以在 `DemoPanel` 的觸發按鈕加 `whitespace-nowrap`，兩者擇一或併用。改完要在 `proto_host=unlocked` 狀態下重新量 1024／1279／1440 的標題行數，因為按鈕變寬後左側欄會變窄，「範」字可能再變成孤字。另外 `scripts/screens-services.mjs` 的色帶量測要補一組解鎖狀態。不需要改任何測試斷言。

## ISSUE-02（低）同時有待核准的課程訂單與服務訂單時，示範面板會先核准服務訂單

- **檔案**：`lib/client-store/demo.ts:32-41`（`pendingOrder`）
- **現象**：`pendingOrder` 比較兩邊的 `createdAt`，服務訂單的時間「大於或等於」課程訂單時就選服務訂單。示範時大家都用預設模擬時間（2026-10-10 21:30），兩筆時間相同，所以永遠先核准服務訂單。另外服務訂單放在共用的 `service` 範圍，任何示範身分（包括訪客）按「模擬管理員已核准」都會核准它。
- **期望**：主持人知道會核准哪一筆，或者先核准最後送出的那一筆。
- **建議修法**：原型可以接受，先不改程式。若要改，有兩種做法：一是用回報送出時間（`ReportRecord.submittedAt` 加上寫入順序）判斷先後；二是在面板的結果訊息裡寫出訂單編號。這題列為第 4 批收尾時的待決，請業主決定要不要做。

## ISSUE-03（低）核款後「不產生觀看權限」只有 E2E 鎖住，單元測試沒有

- **檔案**：`tests/unit/service-order-rules.test.ts:26`；`lib/client-store/demo.ts:48-77`
- **現象**：單元測試的 `expect(order).not.toHaveProperty("grant")` 對 `createServiceOrder` 的回傳值本來就成立，等於自己證明自己。真正會寫入觀看權限的是 `simulateAdminApproval`，它的服務分支目前只有 `e2e/service-order.spec.ts:68` 檢查 `proto:v1:m_wang:grants` 是 `[]`。
- **期望**：單元測試直接驗證：服務訂單核准後 grants 不變、信件 `eventType` 是 `service_confirmed`、主旨沒有「開通」「開始觀看」。
- **建議修法**：在 `tests/unit/payment-report-store.test.ts`（或 `client-store-seed.test.ts`）用注入的 `Storage` 加一筆測試。只能新增測試，不改既有斷言。

## ISSUE-04（低）手機版字面斷行小瑕疵

- **現象**：
  1. `/admin/quotes` 的 390 寬卡片和模擬信件中，信箱被斷成「wang.shufen@exampl／e.com」（`break-all`）。截圖：`admin-quotes-390-dark.png`、`mail-confirmed-390-light.png`。
  2. `/services#how` 在 1440 寬時，第 1 步說明最後一行只剩「間。」。截圖：`services-how-1440-light.png`。
  3. 確認報價頁在 390 寬時，示範說明最後一行只剩「款。」。這是共用常數 `checkoutCopy.demoNotice`，課程確認購買頁也一樣，屬於既有狀況。
- **期望**：不影響功能，可以在第 4 批收尾時一起修。
- **建議修法**：信箱改用 `break-words` 或在 `@` 前加 `<wbr>`；步驟說明和示範說明加 `text-pretty`（或 `text-balance`）。改完重拍 390／1440。

## 備註（不算問題，供業主知道）

- **報價「用過」只在同一個瀏覽器有效**：報價和服務訂單存在 Next 程序記憶體裡，用瀏覽器 cookie 分開（`lib/data/mock/service-quotes.ts`）。換一個瀏覽器時，種子報價 `S7Q2M9` 仍然是「未使用」。重啟 Next 後新建的報價與訂單都會消失。Coco 已寫在 `docs/jpmaker-service-order-notes.md`。原型可以接受，正式版要改成資料庫。
- **確認報價頁的退款說明沿用 BR-32 原文**，原文開頭是「開通影片觀看權限後…」，服務沒有影片。這是業主暫行決定，見 SUMMARY 的「待業主核定」。
- **原工作樹沒有直接跑 build／e2e**：3190 的 next-server（PID 1451611，cwd 為本工作樹）正在用本樹的 `.next`，就地 build 會覆寫它的建置。所以改在 `tmp-b3r/.build` 跑，並用 sha256 證明 359 個來源檔與原樹完全一致，詳見 SUMMARY。
