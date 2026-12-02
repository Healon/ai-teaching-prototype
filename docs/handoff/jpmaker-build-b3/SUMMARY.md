READY_FOR_OWNER

# 仁品創課第 3 批交接

2026-12-02（台北時間）｜`feat/jpmaker-home`｜基準 `bbd9dad`

## 完成內容

- ISSUE-02 已將 `p2_11_11.png` 的替代文字修為「腿部結構設計(復健用)」。同步補上精確斷言並更新第 2 批審查文件。
- 色帶標題使用 `text-balance`。1024px 下末行完整顯示「線上課程為示範」，390px 與 1440px 下都換成兩行。各寬度的亮暗主題、預設與啟用模擬時間共 12 組量測中，右側標籤各維持一行，頁面無水平溢出。1024px 和 1279px 的七項導覽也都維持一行。[瀏覽器量測](../../../tmp-b3/screens-verified.log)
- `/services#how` 新增洽詢、確認報價與時段、建立訂單並轉帳、核款後確認上課四步。原本的寫信洽詢仍可用，服務價格仍顯示待確認。
- 示範管理員可查看和建立報價，學員可從模擬收件匣的連結確認報價。無效、過期、已使用的報價均無法建單。同一瀏覽器首次同時開啟兩個分頁送出同一報價，實測只建一單。
- 確認報價共用既有結帳表單、付款方式和退款說明。完整示範帳號只出現在訂單頁。使用原有表單回報轉帳後，可用示範面板核款。訂單顯示「已確認，等候上課」與時段，學員在模擬收件匣收到確認信。服務核款無觀看權限或「開始學習」入口。

## 驗證

`E2E_PORT=3193 npm run ci` 最終 exit 0。3190 仍由原本的 Next.js 程序使用。本批在 `tmp-b3/.build` 的同版來源副本驗收。首次建置遇 Next.js 安全提醒時依指示原樣重跑。最終建置 exit 0 並保留提醒，套件與鎖檔完整保留。[完整本機 CI](../../../tmp-b3/ci-verified.log)

| 項目 | 第 2 批基準 | 本批 |
| --- | ---: | ---: |
| Lint、型別檢查、正式建置 | 通過 | 通過 |
| Vitest | 437 | 458（+21） |
| Node 守門測試 | 91 | 91 |
| 對比組合 | 198 | 198，非預期失敗 0 |
| E2E | 270 通過，4 略過 | 290 通過（+20），4 略過 |

- 四個略過與基準一致。手機和桌機各略過一個 G-12 禁字比對，另外有兩個原本限定桌機或手機的課程測試。G-12 本機實跑結構檢查，未提供禁用字串。[原工作樹守門](../../../tmp-b3/root-guards-verified.log)
- 新流程通過 375／1440px 亮暗 axe 檢查，無 serious 或 critical 問題，測得主內容的連結與按鈕至少 44px 高。確認報價頁也加入 `COMPANY_PAGES` 的逐頁守門。
- 報價確認頁沿用 BR-32 的斷言、`#how` 四步與原有零表單／零按鈕斷言、管理員守門、模擬信件和無觀看權限皆有瀏覽器測試。[完整本機 CI](../../../tmp-b3/ci-verified.log)

## 截圖

共 42 張 PNG。下列各寬度都有 `dark` 與 `light`，檔名遵循 `<名稱>-<寬度>-<主題>.png`。[截圖資料夾](screenshots/) · [擷取與量測紀錄](../../../tmp-b3/screens-verified.log)

| 內容 | 寬度 | 檔名開頭 |
| --- | --- | --- |
| 色帶 | 1024、1440、390 | `banner` |
| 服務四步 `/services#how` | 1440、390 | `services-how` |
| 確認報價，有效／已過期 | 1024、1440、390 | `service-quote-valid`、`service-quote-expired` |
| 已使用報價 | 1440、390 | `service-quote-used` |
| 服務訂單，待付款／已確認 | 1440、390 | `service-order-pending`、`service-order-approved` |
| 報價列表與建立報價 | 1440、390 | `admin-quotes`、`admin-quotes-new` |

## 本批檔案

- 頁面與動作 — `app/(public)/services/page.tsx`、`app/(public)/services/order/[quote]/{page.tsx,actions.ts}`、`app/(public)/orders/[code]/page.tsx`、`app/(public)/checkout/course/[id]/page.tsx`、`app/(admin)/admin/page.tsx`、`app/(admin)/admin/quotes/page.tsx`、`app/(admin)/admin/quotes/new/{page.tsx,actions.ts}`、`app/dev/mailbox/page.tsx`、`app/dev/reset/route.ts`、`app/layout.tsx`。
- 共用元件 — `components/domain/{CheckoutForm,CheckoutRefund,CopyButton,HomeSteps,OrderLive,OrderStatusView,OrganizerInfo,ReportPaymentForm,ServiceQuoteForm,ServiceSteps,TransferInfo}.tsx`、`components/prototype/{DemoPanel,MockMailbox,PrototypeBanner}.tsx`。
- 資料與規則 — `fixtures/company/services.ts`、`fixtures/seed/service-quotes.ts`、`lib/auth-proto.ts`、`lib/service-session.ts`、`lib/client-store/{demo,index,payment-report,service-order}.ts`、`lib/copy/service-order.ts`、`lib/data/{repos,types}.ts`、`lib/data/mock/{index,service-quotes}.ts`、`lib/format/index.ts`、`lib/rules/{checkout,service-order}.ts`。
- 驗證與截圖 — `e2e/company.spec.ts`、`e2e/helpers/session.ts`、`e2e/service-order.spec.ts`、`tests/unit/{company-content,service-order-rules,service-quote-repo}.test.ts`、`scripts/{screens,screens-services}.mjs`。
- 文件 — 本資料夾的 `SUMMARY.md`、`DRAFTS.md`、`PROGRESS.md`、`DONE`、`screenshots/`，以及 `docs/jpmaker-service-order-notes.md`、`docs/handoff/PITFALLS.md`、`docs/handoff/jpmaker-build-b2-review/{ISSUES,PITFALLS,PROGRESS,SUMMARY}.md`。

## 待業主確認

- 確認第 3 批暫行字面，尤其是確認報價頁沿用 BR-32 時提到影片觀看權限。服務版主辦單位說明與兩筆欄位驗證文字已列入「Coco 追加」。[DRAFTS.md](DRAFTS.md#coco-追加)
- `/me` 服務訂單列表依決定延到會員區實作。新建報價與訂單會隨本機 Next.js 程序重啟重設。示範收件與核款流程在同一瀏覽器操作。[實作註記](../../jpmaker-service-order-notes.md)
