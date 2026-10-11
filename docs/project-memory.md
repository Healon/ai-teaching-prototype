# 專案記憶：仁品創課 prototype

> 本檔是 `/workspace/project_memory/renpin-prototype.md` 的複本（2026-10-11 推送時；聯絡信箱已遮去）。以 handoff.md 與 spec.md 為準；內容若有出入，以較新者為準。

最後更新：2026-10-11

## 目標
為面向一般大眾 AI 學習者的課程販售網站（站名「仁品創課」，公司：仁品創課有限公司）做可預覽的前端原型，驗證 4 條關鍵流程，之後再決定是否正式開發。

## 位置
- 原型專案（我的電腦）：`/workspace/ai-teaching-prototype`（2026-10-11 已推送到私有 GitHub repo `Healon/ai-teaching-prototype`；未部署 Vercel）
- 原型專案（使用者 Mac）：`~/ai-teaching-prototype`，用 `npm run dev` 預覽 http://127.0.0.1:3000
- 設計計畫：`/workspace/ai-teaching-web/docs/design/design_plan_v0.4.md`
- 工作計畫：`/workspace/design_ref/prototype_work_plan.md`
- 報告：`docs/PM0_REPORT.md`、`docs/pm0-notes.md`、`docs/course-page-notes.md`
- 截圖：`docs/screens/`

## 技術
Next.js App Router、TypeScript、Tailwind。Node 20。深色預設、可切淺色。風格參考 shifu.tw，只取風格與結構，自行重做。字型本機載入，建置不需對外網路。

## 已拍板的決定
- 站名「仁品創課」，預設中性示範名由設定帶入；深色預設可切淺色
- 原型只做 4 條關鍵流程，獨立專案與 repo；原型階段只用本機 git（2026-10-11 業主指示改為推送私有 GitHub repo）
- 開通時間不寫具體時數，只說核款後寄信通知
- 聯絡信箱先用 （業主指定的聯絡信箱，見設計計畫 OD-02，不寫入 repo）；客服第一版只用 email
- 結帳選填統編與抬頭，由管理員人工開立；註冊必填會員姓名
- 開通影片觀看權限後不退款
- DQ-26 講師預設匿名，只顯示使用者自己
- DQ-27 確認頁不含收款帳號，建立訂單後才顯示
- DQ-28 帳號後五碼指會員轉出帳號
- 先不部署 Vercel，只在本機預覽
- 範例課程用「03 學術教學 Agent」，內容為示意

## 尚未決定
- DQ-29 原型完成後封存或續用（完成後再決定）
- 第一次要分享給受測者前：Vercel 方案、商業使用、保護方式
- 課程頁偏離計畫的 4 點是否採用：顯示示範時長、不退款文字、逐項標「佔位」、是否顯示課程代號「03」

## 進度
- PM0 完成：外殼、深淺色、截圖、lint/測試/建置全過
- 示範課程頁完成：`/courses`、`/courses/academic-teaching-agent`、確認頁、訂單頁；已同步到使用者 Mac
- 2026-10-11 示範課程頁試看區換成本機可播放影片（業主自有約 60 秒、6 MB）；影片畫面含真人面孔與暱稱，僅限私有預覽
- 下一步：PM1 基礎元件與示範面板（前置：安裝 Radix primitives）

## 已知缺口
- G-12 真名比對尚未用真名實跑（需設 `PROTO_FORBIDDEN_STRINGS`）
- CI workflow 從未執行；字型載入未用真機 4G 量測
- `npm audit` 4 個 high，都在開發用 lint 工具鏈

## 使用者偏好
繁體中文；決定一題一題問，附選項與標示建議，並提供「全部照建議」；評估只給結果，不主動勸退；驅動 Claude Code 時要隨時追蹤進度。
