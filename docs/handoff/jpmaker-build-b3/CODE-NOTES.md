# 第 3 批程式備忘：既有程式哪裡假設「訂單一定是課程、核款一定開通影片」

克勞德，2026-12-02 10:55（台北時間）。只讀程式後列出位置，沒有改任何檔案。行號以目前工作樹（`feat/jpmaker-home`，含第 1、2 批未提交改動）為準。要不要改、怎麼改，以施工卡為準。字面看 [DRAFTS.md](DRAFTS.md)。

## 1. 型別與資料

| 檔案:行 | 現況 | 服務訂單會遇到的問題 |
| --- | --- | --- |
| `lib/data/types.ts:111` | `kind: "course" \| "bundle"` | 規格 6.5 寫 `"course" \| "service"`，但現有型別還有 `bundle`。建議**加上** `"service"`、保留 `"bundle"`。規格這句是漏寫，不是要刪掉 bundle |
| `lib/data/types.ts:112` | `courseId: string \| null` | 已經可以是 null，型別不用改；問題在下面讀它的地方 |
| `lib/data/types.ts:115` | `durationDaysSnapshot: DurationDays`（`null`＝永久） | 服務訂單沒有觀看期限。如果填 `null`，所有把 null 當「永久觀看」的地方都會顯示錯（訂單頁:46、OrderStatusView:35、demo.ts:44） |
| `lib/data/types.ts:166-177` | `GrantDTO.courseId: string` 必填 | 服務訂單**不能**產生 grant |
| `lib/data/types.ts:129-134` | `OrderItemDTO.courseId: string` | 服務訂單不要用 OrderItem |
| `lib/data/repos.ts:22` | `createDemoOrder(ctx, courseId, input)` | 只能用課程 id 建單；服務要另開方法（例如 `createServiceOrder(ctx, quoteCode, input)`） |
| `lib/data/mock/index.ts:19-39` | `buildDemoOrder` 只吃 `CourseDTO`，寫死 `kind: "course"` | 要有服務版的組單 |
| `lib/data/mock/index.ts:64-72` | `getOrderDetailByCode` 只查課程示範碼與 `seedOrders`／`orderStateSeeds` | 服務訂單查不到就會 404 |
| `lib/data/mock/index.ts:73-84` | `createDemoOrder`／`getDemoOrderByCode` 用 `demoOrderCodes[courseId]` | 同上 |
| `lib/data/mock/index.ts:89` | 付款方式的 `steps` 用 `courseCopy.steps`，`checkoutSummary` 用含「開通」的 `checkoutCopy.paymentNotice` | 確認報價頁不能直接拿這兩個值 |
| `fixtures/seed/orders.ts:5` | `demoOrderCodes` 以 courseId 為鍵 | 服務訂單的碼要另外放 |

## 2. 結帳（確認報價頁會複用的部分）

| 檔案:行 | 現況 | 問題 |
| --- | --- | --- |
| `components/domain/CheckoutForm.tsx:29-31, 98` | 必填 prop `courseId`，送出時帶隱藏欄位 `courseId` | 服務要改帶報價碼；prop 名稱也叫 `courseHref` |
| `components/domain/CheckoutForm.tsx:122` | 標題用 `checkoutCopy.buyerTitle`「購買人」 | 服務流程不能出現「購買」；需要能從外面傳入標題 |
| `components/domain/CheckoutForm.tsx:177` | 返回連結用 `checkoutCopy.back`「先不購買，回到課程」 | 同上 |
| `app/(public)/checkout/course/[id]/actions.ts:11-12` | 從表單讀 `courseId` 後呼叫 `createDemoOrder` | 服務要另寫 action |
| `lib/rules/checkout.ts:38` | 建單失敗回 `checkoutCopy.productUnavailable`「找不到可購買的課程…」 | 服務要改回「這個報價連結已失效，請重新洽詢。」 |
| `app/(public)/checkout/course/[id]/page.tsx:42` | 步驟條 label 寫死「購買 4 步驟（示意）」 | 服務頁不能照抄 |

## 3. 訂單頁

| 檔案:行 | 現況 | 問題 |
| --- | --- | --- |
| `app/(public)/orders/[code]/page.tsx:26-28` | 用 `courseId` 查課程；查不到就讓 `rebuyHref` 退回 `/courses` | 服務訂單失效後的按鈕會帶去課程列表 |
| `app/(public)/orders/[code]/page.tsx:31` | 返回連結寫死「← 所有課程」 | 服務要「← 服務項目」 |
| `app/(public)/orders/[code]/page.tsx:46` | 品項＝標題｜「N 天」或「永久觀看」｜金額 | 服務會顯示成「永久觀看」 |
| `app/(public)/orders/[code]/page.tsx:48` | 「付款常見問題」只在有課程時顯示 | 服務不會壞，但要換成「洽詢與付款方式」 |
| `components/domain/OrderStatusView.tsx:35` | approved：顯示觀看期限＋「開始學習」→`/me` | 服務要顯示「已確認，等候上課」，不能有觀看期限和「開始學習」 |
| `components/domain/OrderStatusView.tsx:38` | 失效／取消按鈕用 `orderCopy.rebuy`「重新購買」 | 服務要「重新洽詢」 |
| `components/domain/OrderLive.tsx:54` | 步驟條 label「購買 4 步驟（示意）」＋`courseCopy.steps` | 服務要用服務的 4 步和自己的狀態對應 |
| `components/domain/OrderLive.tsx:73` | 成功通知用 `reportCopy.success.body`（結尾「通知您開通」） | 服務要用 DRAFTS D 的版本 |
| `lib/rules/payment-report.ts:61-66` | `stepStatesFor`：待付款時第 2 步是目前步驟（課程第 2 步是「7 天內轉帳」） | 服務的轉帳在第 3 步，待付款時要讓第 3 步是目前步驟；需要服務版函式，或加參數 |

## 4. 核款（示範面板）與信件

| 檔案:行 | 現況 | 問題 |
| --- | --- | --- |
| `lib/client-store/demo.ts:31-33` | `pendingOrder` 取最新一筆 `submitted` 訂單，不分種類 | 課程和服務都待核時，只會核到最新那筆 |
| `lib/client-store/demo.ts:37` | `if(!order \|\| !order.courseId) return {status:'no_pending'}` | **服務訂單永遠核不了**，示範面板會說「沒有待核准的訂單」 |
| `lib/client-store/demo.ts:44-45, 48` | 依 `durationDaysSnapshot` 算期限、建立 grant | 服務**不能**建立 grant（規格 6.1、6.3） |
| `lib/client-store/demo.ts:49` | 寄 `demoApprovalCopy` 開通信（「…可以開始觀看了」、按鈕「開始學習」→`/me`，內文是觀看期限） | 服務要改寄 DRAFTS E-2「已確認上課」 |
| `components/prototype/DemoPanel.tsx:20` | 成功訊息用 `demoPanelCopy.approved`「已模擬核准，課程已開通。」 | 服務要用 DRAFTS D 的版本 |
| `components/prototype/MockMailbox.tsx:29-30` | 寄件人寫死 `SITE_NAME_DEMO`；信尾是 `uiCopy.contact`「聯絡信箱：［聯絡信箱佔位］」 | 兩封新信也會照這樣顯示（不改，見 SUMMARY） |
| `fixtures/seed/mails.ts:4` | `seedMails` 是空陣列 | 報價通知信要在建立報價時寫入，或放進 seed |

## 5. 文案常數裡寫死「開通」或「購買」的

`lib/copy/index.ts`：`:67` `buy`「立即購買」、`:68` `courseCopy.paymentNotice`（開通）、`:82` `checkoutCopy.title`「確認購買」、`:84` `buyerTitle`「購買人」、`:107` `productUnavailable`、`:112` `back`、`:115` `refundNote`（開通影片觀看權限；規格指定照用，待業主核定）、`:130-134` `demoApprovalCopy`、`:148` `demoPanelCopy.approved`、`:222` `orderCopy.rebuy`、`:235` `status.approved`、`:238` `status.revoked`（觀看資格）、`:294` `reportCopy.success.body`（開通）。課程流程照用，**不要改這些常數本身**；服務流程改用 DRAFTS 的新常數。

## 6. 頁面現況

- `app/(member)/me/page.tsx:1-15`：佔位頁，沒有「我的課程」「訂單」區（DRAFTS F）。
- `app/(admin)/admin/page.tsx`：佔位頁；`app/(admin)/admin/layout.tsx:6` 的 `requireAdmin()` 會一起擋住 `/admin/quotes*`，不用另外寫守門。

## 7. 會碰到的既有測試（改之前要施工卡明寫）

| 檔案:行 | 斷言 | 第 3 批的影響 |
| --- | --- | --- |
| `e2e/company.spec.ts:131` | `#how` 裡的 `form, ol, button` 數量是 0 | **一定會失敗**：`ServiceSteps` 是 `<ol>`。施工卡要明寫「改成 ol 為 1、form 與 button 仍為 0」，並向業主說明（AGENTS 規則 2） |
| `tests/unit/payment-report-rules.test.ts:60` | `stepStatesFor` 各狀態 | 課程版不要改；服務版另寫測試 |
| `tests/unit/client-store-seed.test.ts:13-14`、`tests/unit/payment-report-store.test.ts:31` | 核准後產生 grant 與開通信 | 課程行為不變；服務另加「不產生 grant、寄已確認上課信」的測試 |
| `e2e/order-states.spec.ts:27, 30` | approved 有「開始學習」、失效有「重新購買」→課程頁 | 課程不變；服務另加斷言 |
| `tests/unit/course-data.test.ts:51-96` | `createDemoOrder` 行為 | 不要動，服務另開方法 |
| `e2e/helpers/session.ts` | `COMPANY_PAGES` | 規格 9.3：第 3 批要把服務訂單頁加進逐頁守門 |
