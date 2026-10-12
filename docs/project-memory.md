# 專案記憶：仁品創課 prototype

最後更新：2026-10-11

## 目標
為面向一般大眾 AI 學習者的課程販售網站（站名「仁品創課」，公司：仁品創課有限公司）做可預覽的前端原型，驗證 4 條關鍵流程，之後再決定是否正式開發。

## 位置
- 原型專案（我的電腦）：`/workspace/ai-teaching-prototype`（已推送私有 GitHub repo Healon/ai-teaching-prototype；未部署 Vercel）
- 原型專案（使用者 Mac）：`~/ai-teaching-prototype`，用 `npm run dev` 預覽 http://127.0.0.1:3000
- 設計計畫：`/workspace/ai-teaching-web/docs/design/design_plan_v0.4.md`
- 工作計畫：`/workspace/design_ref/prototype_work_plan.md`
- 報告：`docs/PM0_REPORT.md`、`docs/pm0-notes.md`、`docs/course-page-notes.md`
- 截圖：`docs/screens/`

## 技術
Next.js App Router、TypeScript、Tailwind。Node 20。深色預設、可切淺色。風格參考 shifu.tw，只取風格與結構，自行重做。字型本機載入，建置不需對外網路。

## 已拍板的決定
- 站名「仁品創課」，預設中性示範名由設定帶入；深色預設可切淺色
- 原型只做 4 條關鍵流程，獨立專案與 repo；原型階段只用本機 git
- 開通時間不寫具體時數，只說核款後寄信通知
- 聯絡信箱先用 〔業主指定的聯絡信箱，見 OD-02；不寫入 repo〕；客服第一版只用 email
- 結帳選填統編與抬頭，由管理員人工開立；註冊必填會員姓名
- 退款採 BR-32：原則上不提供自願性退款，尚未開通、系統錯誤或重複轉帳請聯絡；示意文字待專業審定
- DQ-26 講師預設匿名，只顯示使用者自己
- DQ-27 確認頁不含收款帳號，建立訂單後才顯示
- DQ-28 帳號後五碼指會員轉出帳號
- 先不部署 Vercel，只在本機預覽
- 範例課程用「03 學術教學 Agent」，內容為示意

## 尚未決定
- DQ-29 原型完成後封存或續用（完成後再決定）
- 第一次要分享給受測者前：Vercel 方案、商業使用、保護方式
- 課程頁偏離計畫的 4 點是否採用：顯示示範時長、BR-32 退款示意文字、逐項標「佔位」、是否顯示課程代號「03」

## 進度
- PM0 完成：外殼、深淺色、截圖、lint/測試/建置全過
- 示範課程頁完成：`/courses`、`/courses/academic-teaching-agent`、確認頁、訂單頁；已同步到使用者 Mac
- 2026-10-11 示範課程頁試看區換成本機可播放影片（業主自有約 60 秒、6 MB，已 commit）；影片畫面含真人面孔與暱稱，僅限私有預覽；CI 全過（單元 159＋守門 29、E2E 72）
- 下一步：PM1 基礎元件與示範面板（前置：安裝 Radix primitives）

## 已知缺口
- G-12 真名比對尚未用真名實跑（需設 `PROTO_FORBIDDEN_STRINGS`）
- CI workflow 從未執行；字型載入未用真機 4G 量測
- `npm audit` 4 個 high，都在開發用 lint 工具鏈

## 使用者偏好
繁體中文；決定一題一題問，附選項與標示建議，並提供「全部照建議」；評估只給結果，不主動勸退；驅動 Claude Code 時要隨時追蹤進度。

## 2026-10-11 下午對話紀錄（更新）
- 示範影片：使用者提供自行剪好的約 60 秒檔，已放入 /courses/academic-teaching-agent 的真播放器（本機檔案，不嵌入 YouTube）；影片有真人面孔與暱稱，只限私下預覽，給受測者前要換或遮蔽。已推 GitHub 並同步使用者 Mac（Mac 的 git 紀錄較舊，之後使用者要自己從 GitHub 拉取）。
- 設計文件 PR #2 已合併進 ai-teaching-web main。原型 repo：Healon/ai-teaching-prototype（私有）。
- 金流商比較完成（/workspace/payment_research/payment_gateways.md）：建議綠界第 1、藍新第 2、PAYUNi 備選，Stripe 不可用、TapPay 不建議。使用者尚未決定是否開「線上付款」新規格；003 目前排除自動信用卡。
- Paperclip 已裝在我的電腦（/workspace/project_memory/paperclip.md）；Leader 完成 GOR-2，下一步清單存於 /workspace/project_memory/next_steps_ai_teaching_web_2026-10-11.md。
- PM1 內容（基礎元件、示範面板、模擬收件匣外殼、時間與格式工具、對比重跑、字型真機量測）已向使用者說明；字型真機量測建議延後；使用者尚未說「開始 PM1」。
- 使用者想法：頁面每個框框的文字與概念，等他詳細看過各頁面介面後再提供意見；結構已在設計計畫 v0.4 定案，文字可後續再改，會影響規格的文字（退款、付款期限、收款資訊、個資）要先定規則。
- 下一步：先整理一份「各頁面區塊與文字清單」讓使用者逐頁檢視，再請他回覆。

## 結帳階段 A（checkout-phase-a）
- 僅前端原型，沒有登入閘、會員寫回或訂單持久化；一單一商品，沒有購物車頁，結帳為商品確認入口。
- 購買卡瘦身為價格／期限／立即購買與佔位；結帳含 4 步列、唯讀購買人提示、必填台灣手機、商品／計時、銀行轉帳一句說明、收合發票、BR-32 退款與 FAQ、必勾同意、訂單明細。按鈕永不停用，錯誤摘要聚焦且保留值。
- 手機 `^09\d{8}$`，NFKC 與空白／連字號含 U+2212；099 接受。sessionStorage 只存手機字串供登入交接，回來消耗，成功建立或一般離開清除；同意／發票不暫存，OrderDTO 無手機。
- `termsBody=null`、`TERMS_VERSION="placeholder"`；條款只顯示固定佔位與 PlaceholderTag，不得空白條款上線。建立訂單才寫 ctx.now 同意時間與版本，讀取短碼兩者 null。
- 新增單元、390／1280 E2E、深淺 axe、三張結帳截圖與驗證計數見 `docs/course-page-notes.md`；此機 CI 用 3190，不干擾 3100；已提交 `87a1f40`，2026-10-12 推送至 GitHub 並合併進 `main`（GitHub CI 通過）。

階段 A 本機完整 CI：`E2E_PORT=3190 npm run ci` 全綠，Vitest 214、守門測試 29、E2E 106 通過／4 略過（基準 159／29／72＋4 略過）；對比 157 組，非預期不通過 0。G-12 目前只做結構檢查，真名禁用字串未提供。
