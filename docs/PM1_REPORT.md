# PM1 執行報告

2026-10-31，分支 `phase/pm1-ui`。非產品原型，僅本機 mock；未部署、未開 PR、未合併。
接續時依 git log 確認 T0–T7 已提交，從 T8 未提交修改接續，未重建分支或重做卡片。

## 每卡提交

| 卡 | commit | 內容 |
| --- | --- | --- |
| T0 | 984395e | 安裝精確版本 Radix、前置確認 |
| T1 | 42d4820 | clock／format 與日期邊界 |
| T2 | e646ac2 | 表單與靜態元件 |
| T3 | bd26ff1 | Dialog、Drawer、Tabs、NavTabs、Menu、Toast |
| T4 | 2718141 | 元件展示頁、axe、鍵盤驗證 |
| T5 | ec0a11d | seed、重設、模擬核准 |
| T6 | 7281f87 | 主持人模式、身分切換、面板、重設流程 |
| T7 | 5d10cbb | 身分收件匣、固定淺色信件 Dialog |
| T8 | 861c807 | 新色組、Overlay 與淺色焦點環驗證 |
| T9 | 本報告所在提交（`docs(pm1): T9 complete verification screenshots and handoff`） | 完整驗收、8 張截圖、文件與最終審查修正 |

T9 hash 以 `git log -1 --format=%h -- docs/PM1_REPORT.md` 查詢，避免文件自我引用 hash。

## PM1 驗收對照

| 工作計畫 §6.2 PM1 項目 | 實作與驗證 |
| --- | --- |
| 基礎 UI 全部 | 靜態／表單元件及 Radix 包裝完成，`/dev/components` 可檢視變體與狀態 |
| 示範面板 | Drawer、主持人 locked/open/off、代碼解鎖、身分切換與 admin 權限、二次確認重設、核准與 Toast／頁面結果 |
| 模擬資料 | 僅 #P4W8RT submitted seed；依身分隔離，核准產生事件、授權與模擬信 |
| 收件匣 | 空狀態、列表與鍵盤 Dialog；信件固定淺色、不寄真實信件 |
| 時間與格式 | 台北午夜、星期、跨月／年、秒數、期限三型、短碼、24 小時邊界單元測試 |
| 無障礙 | 展示頁及面板深淺 axe serious／critical 0；Dialog 焦點鎖定／回復、Tabs／Menu 鍵盤與焦點環 E2E |
| G-10 | 198 組、非預期不通過 0、token 不一致 0；Hero 琥珀與淺色 Dialog／面板藍環保留驗證 |
| 全套驗證／截圖 | 見以下實際結果與 docs/screens/pm1-*.png |

## 實際測試與基準

最終指令：`env -u CLOUDFLARE_STREAM_API_TOKEN E2E_PORT=3190 npm run ci`。
只於子程序移除繼承的禁用變數，未讀取或輸出值。最終 exit code 0（lint → typecheck → test → guards → build → e2e 全部通過）。

| 項目 | 基準 | 最終實際 |
| --- | --- | --- |
| Vitest | 214 | 254 通過（+40） |
| 守門 node:test | 29 | 29 通過（不變） |
| E2E | 106 通過／4 略過 | 130 通過／4 略過（+24 通過） |
| 對比 | 157 | 198（+41）；非預期不通過 0、token 不一致 0 |

T8 全套 CI 已 exit 0（254／29／128 通過＋4 略過），新增三個 spec 重複兩次 44 通過。
最終新增重設回歸後全套 exit 0；新增三個 spec 最終 `--repeat-each=2` 為 48 通過（含兩 viewport 的直接開啟完成頁回歸）。
4 個既有略過：兩種 viewport 各有不適用的桌機案例，以及未提供禁用字串的 G-12 字串比對；G-12 結構檢查已跑，不能宣稱真名比對完成。

## 截圖

`SCREEN_SCOPE=pm1 E2E_PORT=3190 npm run screens`（本次使用正式 E2E 伺服器 BASE_URL）。
`pm1-components-{390,1280}-{dark,light}.png`、`pm1-panel-{390,1280}-{dark,light}.png`，共 8 張。保留原有 screens 範圍。

## 最終審查與偏離

- 已做一次獨立唯讀整分支審查，無 Critical；兩項 Important 已修正。
- 重設完成頁直接 GET 會清 storage 但保留身分 cookie：新增回歸測試，修正前兩個 viewport 都失敗；改為 POST 發出 60 秒 HttpOnly 待重設旗標、消耗後才清 storage，直接 GET 不清資料。
- 色帶 secondary 按鈕透明，對比檢查改為實際 neutral 背景；不調 token 或門檻。修正隨 T9 驗收提交，不改寫 T8 歷史。
- Minor 延後：對比報表保留信件 CTA 白字／primary 的額外色組，實際信件 CTA 是 Link，accent／surface 已另驗證；不影響 UI。
- 淺色 SegmentedChoice 淡粉底深紅字已由業主決定沿用。
- 本輪 Next 本機指南已存在，已讀 CSS 與 cookies 指南。首次 build 會因 Next 已知安全版本提醒 exit 1，相同指令重跑可成功；依範圍未升級。
- `npm audit` 全量 13（11 moderate、1 high、1 critical），`--omit=dev` 1 critical；未 audit fix。須另安排安全升級。

## 業主決定、延後與待確認

Q1–Q7 已選 A、Q8 已選 B，沒有依建議但未經業主確認的 Q 題。

延後：字型首屏真機 4G 量測至 PC-11 決定部署方式後，在受保護預覽網址量測；方法與重新開啟條件見 pm1-notes。
完整九筆訂單 fixture 與訂單頁核准狀態、domain 表單改用新元件、時間旅行與後續面板控制項、正式服務、部署、報讀器與手機實機均依原計畫延後。

待業主後續確認：PC-11 部署與保護方式、G-12 禁用字串、既有示範影片分享前處理、後續安全升級時程；本輪無阻擋 PM1 的新產品決策。

## 推送與工作目錄

推送交付：此報告與 T9 提交一併使用 `git push -u origin phase/pm1-ui` 推送；不開 PR、不 merge。
推送成功以本機 HEAD 與 `origin/phase/pm1-ui` 相同為準，實際結果另列最終交付回覆；若推送失敗必須明確回報，不宣稱成功。
只 stage 明確路徑；開工前既有 `.claude/`、log、提示檔、`docs/plan/` 保留未追蹤，不納入提交。
禁止檔案未人工讀取或輸出；既有 Next／測試／守門工具依既有流程載入環境設定。未使用 git add -A／git add .。
