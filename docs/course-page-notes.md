# 示範課程頁（模擬課程介紹＋最小購買流程）實作紀錄

日期：2026-10-11｜範圍：僅本機；全部為示意內容（mock 資料），不連任何外部服務、不收款。

## 路由

| 路由 | 內容 |
| --- | --- |
| `/courses` | 所有課程（最小版）：2 張課程卡，連到課程介紹 |
| `/courses/academic-teaching-agent` | 範例課程「學術教學 Agent」介紹頁（主要示範） |
| `/courses/ai-writing-basics` | 對照課（無試看、永久）；不存在的 slug → 404 |
| `/checkout/course/[id]` | 確認購買：**不含收款帳號**（OD-14／DQ-27），只顯示收款方與銀行；［建立訂單］ |
| `/orders/[code]` | 訂單已建立：示範轉帳資訊（帳號自此才顯示）、「您轉出帳號的後五碼」輸入；範例課程短碼固定 `K7Q2M9`，不保存 |

## 資料層

`fixtures/catalog/{courses,lessons}.ts`、`fixtures/seed/{orders,payment-info}.ts` → `lib/data/mock` → `getRepos(ctx)`（`catalog.getCourseById`、`orders.createDemoOrder／getDemoOrderByCode`、`settings.getPaymentInfo`）。頁面與元件不直接 import fixtures（ESLint 規則照舊生效）。

## 偏離計畫之處（請業主／設計確認）

1. **顯示單元時長**：使用者要求大綱含時長，因此顯示「12 分鐘」等示意值並標「單元時長為示意值」。設計計畫 §7.3.2／§14 I-37 原決定「不顯示時長」（技計 `lessons` 無時長欄位）。時長只在 fixture 的 `plannedMinutes`，要移除只需把 `CourseOutline` 的 `minutes` 傳 `null`。
2. **退款文字**：依使用者指示寫「開通影片觀看權限後不退款」（課程卡、FAQ、退款說明、確認頁、訂單頁）。003 AC-21 原要求 `/legal/refund` 不寫「一律不退」之類條件；此處為示意文字，FAQ 內註明「正式條款待專業審定」。
3. **「佔位，待業主提供」逐項標示**：使用者要求標示；設計計畫 §12.7.5 原建議不在畫面逐項標（避免干擾使用性測試）。標在：分類、價格／期限、適合對象、講師簡介；封面為抽象色塊並標「示範」。
4. **課程代號「03」不出現在畫面**：設計計畫 §12.7.1 規定課程代號不出現在任何文案。
5. **課名拆成標題＋副標**：`title` =「學術教學 Agent」、`subtitle` =「用 NotebookLM 與 Gemini Gem 做人機協作」（`CourseDTO` 新增 `subtitle`、`categoryName`、`highlights`、`audience`、`chapters`、`faq`、`demoNote`、`placeholderFields`；`LessonDTO` 新增 `plannedMinutes`；皆為展示欄位，技計無對應，見 I-40）。
6. **章**：計畫只有 6 個扁平單元；為了「章／單元」呈現，示意分 3 章（1／2＋3／4＋5＋6）。
7. **checkout、orders 放在 `(public)`**，不要求登入（登入／註冊於 PM2）；正式流程需先登入且確認頁在 `(member)`。訂單頁沒有截圖上傳、日期、金額、複製鈕與 8 種狀態（PM3）。
8. **購買卡只有訪客版本**（6 種身分變化於 PM3）。試看區為非播放占位，放在 `components/prototype/MockVideoPreview.tsx`。
9. `PurchaseSteps` 新增 `stacked` 屬性（購買卡內單欄）；未到步驟的圓圈加邊框（淺色主題原本幾乎看不到）。手機底部購買列存在時，`body` 底部預留 76px（`app/globals.css`，`:has()`）。
10. 頁首導覽新增「課程」；首頁 Hero 新增「看示範課程頁」「所有課程」連結。

## 測試

- vitest：`tests/unit/course-data.test.ts`（fixtures、章／單元對應、匿名講師、訂單短碼與付款截止、404 case）。
- Playwright：`e2e/course.spec.ts`（列表、內容、匿名講師、試看占位、FAQ／退款、桌機黏性購買卡、手機 76px 購買列、完整購買流程且確認頁 HTML 不含帳號、404）；新頁面也加入 G-05（無對外請求）、G-06（noindex）、G-08（色帶）、G-11（axe，深淺兩主題）、G-12（匿名）逐頁檢查。

## 截圖（`npm run screens`，正式建置）

`docs/screens/course-{1280,390}-{dark,light}.png`（全頁；手機全頁圖的底部購買列已移到頁尾以免漂在中間）、`course-390-bar-{dark,light}.png`（真實 viewport，購買列貼底）、`course-flow-checkout-1280-dark.png`、`course-flow-order-1280-dark.png`。
