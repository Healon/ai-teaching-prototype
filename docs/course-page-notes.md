# 示範課程頁（模擬課程介紹＋最小購買流程）實作紀錄

日期：2026-10-11｜範圍：僅本機；全部為示意內容（mock 資料），不連任何外部服務、不收款。

## 路由

| 路由 | 內容 |
| --- | --- |
| `/courses` | 所有課程（最小版）：2 張課程卡，連到課程介紹 |
| `/courses/academic-teaching-agent` | 範例課程「學術教學 Agent」介紹頁（主要示範） |
| `/courses/ai-writing-basics` | 對照課（無試看、永久）；不存在的 slug → 404 |
| `/checkout/course/[id]` | 確認購買：**不含收款帳號**（OD-14／DQ-27），4 步列、購買人／手機、商品／計時、銀行付款、收合發票、退款／FAQ、同意條款與訂單明細；［建立訂單］ |
| `/orders/[code]` | 訂單已建立：示範轉帳資訊（帳號自此才顯示）、「您轉出帳號的後五碼」輸入；範例課程短碼固定 `K7Q2M9`，不保存 |

## 資料層

`fixtures/catalog/{courses,lessons}.ts`、`fixtures/seed/{orders,payment-info}.ts` → `lib/data/mock` → `getRepos(ctx)`（`catalog.getCourseById`、`orders.createDemoOrder／getDemoOrderByCode`、`settings.getPaymentInfo`）。頁面與元件不直接 import fixtures（ESLint 規則照舊生效）。

## 偏離計畫之處（請業主／設計確認）

1. **顯示單元時長**：使用者要求大綱含時長，因此顯示「12 分鐘」等示意值並標「單元時長為示意值」。設計計畫 §7.3.2／§14 I-37 原決定「不顯示時長」（技計 `lessons` 無時長欄位）。時長只在 fixture 的 `plannedMinutes`，要移除只需把 `CourseOutline` 的 `minutes` 傳 `null`。
2. **退款文字**：階段 A 已依業主決定改採 BR-32：「原則上不提供自願性退款」，尚未開通、系統錯誤或重複轉帳等情形請聯絡處理；標示「示意文字，正式條款待專業審定」。購買卡不放退款文字；結帳與課程 FAQ 提供說明，訂單頁只連 FAQ。
3. **「佔位，待業主提供」逐項標示**：使用者要求標示；設計計畫 §12.7.5 原建議不在畫面逐項標（避免干擾使用性測試）。標在：分類、價格／期限、適合對象、講師簡介；封面為抽象色塊並標「示範」。
4. **課程代號「03」不出現在畫面**：設計計畫 §12.7.1 規定課程代號不出現在任何文案。
5. **課名拆成標題＋副標**：`title` =「學術教學 Agent」、`subtitle` =「用 NotebookLM 與 Gemini Gem 做人機協作」（`CourseDTO` 新增 `subtitle`、`categoryName`、`highlights`、`audience`、`chapters`、`faq`、`demoNote`、`placeholderFields`；`LessonDTO` 新增 `plannedMinutes`；皆為展示欄位，技計無對應，見 I-40）。
6. **章**：計畫只有 6 個扁平單元；為了「章／單元」呈現，示意分 3 章（1／2＋3／4＋5＋6）。
7. **checkout、orders 放在 `(public)`**，不要求登入（登入／註冊於 PM2）；正式流程需先登入且確認頁在 `(member)`。訂單頁沒有截圖上傳、日期、金額、複製鈕與 8 種狀態（PM3）。
8. **購買卡只有訪客版本**（6 種身分變化於 PM3）。試看區（標題「教學預告」）依課程資料顯示本機教學預告影片或非播放占位，放在 `components/prototype/MockVideoPreview.tsx`。
9. `PurchaseSteps` 保留 `stacked` 屬性；階段 A 步驟列只在結帳與訂單頁，未到步驟的圓圈加邊框（淺色主題原本幾乎看不到）。手機底部購買列存在時，`body` 底部預留 76px（`app/globals.css`，`:has()`）。
10. 頁首導覽新增「課程」；首頁 Hero 新增「看示範課程頁」「所有課程」連結。

## 測試

- vitest：`tests/unit/course-data.test.ts`（fixtures、章／單元對應、匿名講師、訂單短碼與付款截止、404 case）。
- Playwright：`e2e/course.spec.ts`（列表、內容、匿名講師、本機教學預告影片、FAQ／退款、桌機黏性購買卡、手機 76px 購買列、完整購買流程且確認頁 HTML 不含帳號、404）；新頁面也加入 G-05（無對外請求）、G-06（noindex）、G-08（色帶）、G-11（axe，深淺兩主題）、G-12（匿名）逐頁檢查。

## 截圖（`npm run screens`，正式建置）

`docs/screens/course-{1280,390}-{dark,light}.png`（全頁；手機全頁圖的底部購買列已移到頁尾以免漂在中間）、`course-390-bar-{dark,light}.png`（真實 viewport，購買列貼底）、`course-flow-order-1280-dark.png`；階段 A 結帳改拍 `checkout-{collapsed,invoice,errors}-1280-dark.png`。

## 本機教學預告影片（2026-12-02 更換；原 2026-10-11 示範影片）

業主 2026-12-02 20:29（台北時間）選方案 A：「放學術教學 Agent 課程頁，換掉 60 秒示範片，標教學預告」。`/courses/academic-teaching-agent` 的播放器改放「TCCC 沙漠探索模式製作經過」成片，當作真實教學預告，仍經 `CourseDTO.previewVideo` 傳入元件。其他課程沒有檔案時沿用非影片占位；對照課仍不顯示試看區。首頁仍不放影片（Q5=A 未重新批准）。

- 內容與本課不完全對題：本片講沙漠救護訓練遊戲怎麼用 AI 協作做出來，不是本課 NotebookLM／Gemini Gem 的單元內容。業主已知情，仍決定放在本頁。為避免誤會，區塊標題由「試看」改為「教學預告」，大綱第 1 單元不再標「有公開試看片段」，`trailer.title` 也不再寫「第 1 單元精華」。
- 檔案：`public/media/tccc-desert-making-of-5min.mp4`（4:49、1920×1080、H.264 30fps／AAC 單聲道、14,448,281 bytes；原檔直接複製，未重編碼）及 `public/media/tccc-desert-making-of-5min-poster.jpg`（1280×720，由成片開場關鍵畫面轉成 JPG）。
- 畫面標示：區塊標題「教學預告」；影片名稱「教學預告：沙漠救護訓練遊戲製作經過」（同時是播放器的無障礙名稱）；說明「本片畫面已含繁體中文字幕」。字幕燒在畫面上，沒有獨立字幕檔，所以沒有 `<track>`，觀眾無法關閉或放大字幕。
- 原生 controls 支援鍵盤操作；不自動播放、只預載 metadata，以 16:9（1920／1080）固定比例預留空間，避免影片載入造成版面位移。片長不寫進測試。
- 影片與海報皆由 `/media/*` 同源提供；沒有外部嵌入、字型或 API 請求。`proxy.ts` 放行此路徑；目前未設定 CSP，無需變更守門。日後若加入 CSP，須允許 `media-src 'self'` 與同源海報圖片。
- 舊檔 `public/media/sample-clip.mp4`、`public/media/sample-clip-poster.jpg` 仍留在 repo，頁面與 fixture 不再引用；要刪須另經業主同意並先列出路徑。舊片含合作授課老師的真人面孔（業主 2026-11-13 已同意公開），換片後不再出現在畫面上。
- 替換方式：新檔用新檔名放進 `public/media/`，同步更新 `fixtures/catalog/courses.ts` 的 `previewVideo`（`src`／`poster`／`label`）、`trailer.title` 與測試；比例改變時更新元件寬高與 CSS aspect-ratio；有獨立字幕檔時再加 `<track>` 並改字幕說明。
- 驗證：單元測試確認課程影片資料與 `trailer.title`；E2E 在 390／1280 驗證本機來源、200 回應、海報、原生控制、實際播放、16:9 固定比例、標示文字與無障礙描述，對照課沒有影片也沒有「教學預告」字樣；G-05 的播放互動與 G-11（深淺兩主題）照舊涵蓋課程頁。
- 截圖：`docs/screens/course-video-{1280,390}-{dark,light}.png`（2026-12-02 重拍）。整頁截圖 `docs/screens/course-{1280,390}-{dark,light}.png` 與 `course-390-bar-*.png` 本輪沒有重拍，仍是舊片畫面。

## 結帳階段 A（checkout-phase-a）

僅前端原型，仍以固定短碼建立示範訂單，無登入閘、會員寫回或訂單持久化。一單一商品，沒有購物車頁；結帳頁就是商品確認與建立訂單的入口。購買卡已瘦身為價格、期限句、［立即購買］與既有佔位標記；手機底列維持 76px。

- 結帳 DOM 順序：錯誤摘要（失敗才出現）→ 回課程與標題 → 4 步列（第 1 步目前）→ 購買人 → 商品 → 計時說明 → 付款方式（一句說明）→ 發票（預設收合）→ BR-32 退款與 FAQ → 同意條款 → 訂單明細與［建立訂單］。桌機右欄黏性明細，手機最後呈現。
- 一個 client `CheckoutForm` 包住兩欄與主按鈕；商品、計時、付款、退款等 server 區塊以 slot 傳入。`useActionState` 與前後端共用驗證回傳錯誤；action 僅成功建立才 redirect。禁止 React 自動 reset，失敗保留所有值、勾選與發票開合。摘要為 alert、可聚焦，連結聚焦欄位；欄位修改即清除該欄錯誤，下一次送出重算摘要。按鈕永不停用，包括處理中。
- 手機必填：`lib/rules/phone.ts` 的 `TW_MOBILE_PATTERN = /^09\d{8}$/`。NFKC 半形化後移除所有空白與 `- － ‐ ‑ – — −`（含 U+2212）；正常驗證輸出為純數字。不接受市話、分機、括號、字母、點、+886／886。T2a (a) 保留 099 通過；不代表驗證號碼所有權。`MemberDTO.phone` 可空，`defaultPhone` 介面已留，階段 A 不串會員資料。
- 姓名與通知信箱以唯讀文字顯示「登入後帶入」。訪客提示保留正式流程說明，另說明階段 A 仍可建立示範訂單，並加「登入」連結到 `/login?next=<encoded checkout path>`。登入頁仍是原有佔位頁。
- 發票兩欄皆空可通過；統編只驗半形八碼，八碼統編有值才要求抬頭。格式錯誤時先報統編，依驗收的多重錯誤例不重複報抬頭。沒有優惠碼。
- 同意必勾，FormData 嚴格檢查 `=== "on"`。`checkoutCopy.termsBody = null`，條款框只有標題、固定「條款內容尚未提供。」與 `PlaceholderTag`，無連結。`TERMS_VERSION = "placeholder"`。正式上線前必須提供經專業審定的條款本文與正式版本；空白條款不得上線。
- `PaymentMethodSection` 只吃 props，可呈現單一靜態方式或多方式 radio 群組；設定仍只有銀行轉帳，銀行展示描述由 settings 提供且不含完整帳號。訂單帶 `paymentMethod: "bank_transfer"`；建立時同意時間取 `ctx.now`、版本為 placeholder，讀取短碼時兩者均 null。OrderDTO 無手機欄位，訂單頁不顯示手機、統編或同意，底部只連付款與退款 FAQ。

### 手機 sessionStorage 交接

所有 storage 存取集中在 `lib/client-store/checkout-phone.ts`。依 checkout 路徑區分兩個鍵，值永遠只有使用者輸入的手機字串（可為尚未正規化的輸入）；不儲存統編、抬頭、同意、時間或身分。輸入時寫草稿，點「登入」時把字串搬到登入交接鍵，不另外存布林標記。其他分頁開啟的修飾鍵點擊不啟動交接。

返回掛載時只讀登入交接鍵並立即移除，恢復手機欄；同意仍需重勾，發票欄空白。成功建立後 unmount、取消購買、一般 SPA 離開或 `pagehide` 均清除；唯經登入連結離開保留交接鍵。BFCache 恢復時重新同步並清空發票與同意。暫存限本分頁 session，交接只消耗一次，關閉分頁即失效；沒有真實登入或時間 TTL。storage 不可用時正常結帳，但無法跨登入恢復手機。

### 測試與截圖

新增手機、checkout/FormData 決策、注入 storage 的交接 helper、付款元件 node SSR 單元測試；補 repo 建立／讀取同意差異。E2E 覆蓋 E-P1-23～28、34～36、三種手機暫存情境、瀏覽器返回（交接消耗一次／一般離開／建立後清除）與 390／1280 版面，既有後五碼流程保留；axe 深淺兩主題涵蓋發票展開與錯誤摘要。

截圖用 `E2E_PORT=3190 SCREEN_SCOPE=checkout npm run screens`，只產生三張：`docs/screens/checkout-collapsed-1280-dark.png`、`checkout-invoice-1280-dark.png`、`checkout-errors-1280-dark.png`。完整本機驗證：`E2E_PORT=3190 npm run ci` 全綠，lint 0 錯誤／警告、typecheck／build 通過、Vitest 214、守門 node:test 29、E2E 106 通過／4 略過；對比 157 組，非預期不通過 0。基準 159／29／72 通過與 4 略過，新增單元 55、E2E 34。G-12 未提供禁用字串，僅結構檢查；真名比對仍未驗證。
