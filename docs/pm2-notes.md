# PM2 主持人手冊

範圍：本機示範的會員註冊、信箱驗證、登入與登出。依 `docs/plan/PM2_plan.md`（自動修正 1～6）；Q1～Q10 及手機頁首均為「業主已定案」。畫面站名由 `SITE_NAME_DEMO` 取得。

## 固定帳號與示範密碼

四個固定帳號共用示範密碼：`demo-pass-2026`。密碼只供主持人操作，不顯示在畫面。

| 身分 | email |
| --- | --- |
| 王淑芬 | wang.shufen@example.com |
| 陳柏宇 | chen.boyu@example.com |
| 張雅婷 | chang.demo@example.com |
| 示範管理員 | admin@example.com |

新註冊 `m_new` 使用註冊時自行輸入的密碼，不能使用固定帳號的示範密碼代替。註冊僅收 `@example.com`；姓名用「測試用戶甲」，email 可用 `tester+任意代號@example.com`，密碼至少 8 字元，勿填真實個資或真實密碼。

## 一次示範

1. 訪客開 `/courses/academic-teaching-agent`，從頁首［註冊］開始。390px 先展開［選單］；登入後的帳號選單也在手機選單最後一項。
2. 填寫姓名、email、示範密碼；可先空白送出，展示錯誤摘要、欄位聚焦及輸入保留。
3. 請收信頁顯示完整 email、24 小時效期、改信箱與重寄入口。本站不真的寄信，點［示範收件匣］到 `/dev/mailbox`。
4. 開最上面一封驗證信，點［完成驗證］。落地頁仍須再按［完成驗證］才會改變驗證狀態；光開連結不驗證。
5. 預設分支 A 顯示內嵌登入，用註冊密碼登入後回原課程。可先輸入錯密碼，展示統一錯誤與密碼清空。
6. 登出可從頁首帳號選單或 `/me` 的［登出這台裝置］操作；成功回首頁並顯示「已登出這台裝置」。只清本機草稿與結帳手機暫存，不清訂單、進度、信件、主題或註冊帳號 cookie。

未驗證帳號用正確密碼登入會顯示警示及重寄入口。只有未驗證 `m_new` 被阻擋確認購買頁；訪客及其他身分沿用原行為。登入回確認頁不會自動建立訂單。

## 切換驗證後分支 A／B

1. 使用既有 `/dev/host` 及主持人提供的解鎖碼解鎖示範面板（本手冊不記錄解鎖碼）。
2. 開［示範面板］，在「驗證後分支」選 A 或 B，按［套用分支］；不要按「切換身分」區的［套用］。
3. A＝驗證後未登入，顯示內嵌登入；B＝按完成驗證後即登入。確認頁角的 S6 標記會顯示目前分支。
4. 各分支請用新註冊帳號示範；已用或重寄前的舊連結會失效。重設示範資料會清除分支設定，回到預設 A。

重寄後按鈕停用至離開或重新整理該頁。固定 email、不存在的 email、未驗證 email 都回同一句訊息，不顯示次數、秒數，也不計數；畫面的上限句仍是規格指定佔位文案。

## 重設示範資料

在已解鎖的［示範面板］按［重設示範資料］，再按確認鈕，等待重設完成。既有重設流程清除本機示範資料（主題保留）並重新載入訪客 seed；同時清除 `proto_identity`、`proto_now`、`proto_host`、`proto_signup`、`proto_verify_branch`。主持人需重新解鎖面板；新註冊帳號與驗證信會消失，固定帳號仍可登入。不要用登出取代重設，登出刻意保留 `proto_signup`。

資料只在同一瀏覽器，換裝置／瀏覽器無法接續同一註冊帳號。驗證信由 cookie 產生，不存入 localStorage。

## 偏離清單與已知事項

1. Q1：`m_new` 帳號改存 HttpOnly `proto_signup` cookie，密碼只存雜湊，偏離原工作計畫 localStorage 方案；業主已定案。這是原型資料替身。
2. 頁首 Menu 不支援說明行，僅放［登出這台裝置］；「其他裝置不受影響。」在 `/me` 顯示。
3. 張雅婷 email 保留既有 `chang.demo@example.com`，不改為原工作計畫的另一個地址；Q8 業主已定案。
4. 驗證文案引號統一為「完成驗證」。
5. `LoginForm`／`loginAction` 從 T4 前移 T3，依自動修正 1。
6. §3.6 補 5 鍵、`/login` 線框標記改 span（自動修正 2）。
7. 示範面板分支按鈕改為「套用分支」，§3.6 補 `demoPanelCopy.applyBranch`（自動修正 3）；T3 同名按鈕於 T4 修正。
8. 手機頁首訪客［登入］［註冊］收進 ☰（業主 2026-11-04 定案），`SiteHeader.tsx` 加 `menuLinks` prop 與 `header-menu-toggle`；`header-login`／`header-signup` 在 DOM 各 2 個、同時只 1 個可見（自動修正 4）。
9. 窄螢幕已登入的帳號選單（含［登出這台裝置］）收進 ☰（依業主 2026-11-04 定案延伸，自動修正 5）；`SiteHeader.tsx` 加 `menuExtra` prop；`account-menu` 在 DOM 2 個、同時最多 1 個可見。
10. T6 全套 CI 首次出現 desktop-1280 逾時 5 例（4 例新 auth spec 同時卡住＋既有 G-05），同指令重跑通過；原因未確認，列為待觀察的不穩定測試（自動修正 6）。
11. VoiceOver／TalkBack：未驗證，延後至 PC-5 實機到位。G-12 未提供禁用字串，僅結構檢查；真名比對未驗證。

12. 依業主 2026-11-04 23:18 決定修正 PM1 `CheckoutForm`：瀏覽器返回（整頁重載）時一律清空同意與發票欄位，三欄加 `autoComplete="off"`（§8.0.8）。

## 驗證與截圖

- T0 基準：Vitest 254、守門 29、E2E 130 通過／4 略過。
- T6 完整 CI 重跑：Vitest 334（18 檔）、守門 29、E2E 180 通過／4 略過；新 auth spec `--repeat-each=2` 為 100 通過。
- T7 最終 CI 及完整 A1～A17 證據見 `docs/PM2_REPORT.md`。
- T7 本次最終 CI exit 1：Vitest 334、守門 29、E2E 179 通過／1 失敗／4 略過。既有 desktop checkout 瀏覽器返回案例的同意勾選未清空，屬斷言失敗，不適用逾時重跑規則；T7 保留未提交、未推送，等待修訂卡片。
- 鍵盤：390px 深色、1280px 淺色，註冊／摘要連結／顯示密碼／重寄／開信驗證／錯誤與成功登入／頁首與 `/me` 登出通過；操作以 Tab、Enter、Space、方向鍵及文字輸入完成，無滑鼠。
- 截圖：`docs/screens/pm2-{signup-error,check-email,confirm-a,login-unverified}-{390,1280}-{dark,light}.png`，共 16 張；沒有覆蓋既有檔。
- 截圖指令：`SCREEN_SCOPE=pm2 E2E_PORT=3190 npm run screens`。同名檔已存在時拒絕覆蓋；先保留本次交付，不要刪檔重拍。
- 完整 CI：`(unset CLOUDFLARE_STREAM_API_TOKEN; E2E_PORT=3190 npm run ci)`。
