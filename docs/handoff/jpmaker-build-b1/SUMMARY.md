STOP:Next.js SecurityFatalError

# 仁品創課第 1 批施工交接

2026-12-02 08:44（台北時間）｜`/workspace/jpmaker-build`｜`feat/jpmaker-home`｜基準 `bbd9dad`

第 1 批實作與本機 E2E 已完成。Next.js 16.4.3 編譯、型別檢查與輸出產物後，建置指令回傳 `SecurityFatalError` 並以 exit 1 結束。完整 CI 未通過，安全修補待業主另案決定。見 [STOP.json](STOP.json) 與 [完整 CI 紀錄](../jpmaker-spec-tmp/b1/ci-b1-fourth.log)。

## 實作

- 公司原文集中在 `fixtures/company/`，容器經 `getRepos(ctx).company` 取得。首頁與課程頁顯示許瀚仁與熊忠磊的原文簡介，兩位的介紹連結已就位。熊忠磊使用中性圖示，創辦人使用 288×288、10,728 bytes 的頭肩裁切。以 Pillow 驗證輸出 EXIF 欄位為 0。Logo 原檔 400×89，以 `cmp` 驗證與清冊 PNG 相同。QR 的目標為 `null`。
- 首頁加入「關於仁品創課」及完整團隊簡介，排在講師區與 FAQ 之間。FAQ 第 6 題只追加指定末句。更新頁首導覽、色帶、頁尾與分頁標題。頁尾年份取 `ctx.now` 的台北年份，主辦單位使用公司 Email 與信義上課地點原文，客服時間、統編、電話顯示佔位。
- 訂單保留「轉帳資訊（示範值）」與「示範有限公司」。轉帳表新增核對提醒和防詐騙說明，後者使用公司 Email。訂單回報、補件和發票的示範流程使用示範聯絡信箱，示範郵件保留原寄件站名。E2E 驗證確認購買頁的 HTML 沒有完整示範帳號。
- 更新 `AGENTS.md` 規則 3、匿名註解及第 1 批測試。課程頁逐一斷言原有三個需要佔位的區塊。發票隱私測例換用可與示範帳號獨立辨識的測試值，繼續檢查整個訂單主內容。G-12 結構斷言及掃描程式沿用原邏輯，課程資料仍以 A／B 槽位表示師資。

## 驗證

| 指令 | 結果 |
| --- | --- |
| `E2E_PORT=3190 npm run ci` | exit 1。Lint、型別、Vitest 437 項、Node 守門測試 91 項、`npm run guards` 均通過。對比 198 組，非預期不通過 0。建置安全檢查回傳 `SecurityFatalError`。見 [CI 紀錄](../jpmaker-spec-tmp/b1/ci-b1-fourth.log)。 |
| `E2E_PORT=3190 npm run e2e` | 用上述指令已產生的建置輸出執行，exit 0，252 通過、4 略過。兩項 G-12 字串比對因未提供禁用字串而略過，另兩項為手機／桌機專用案例。深淺主題 axe 及確認購買頁帳號斷言均通過。見 [E2E 紀錄](../jpmaker-spec-tmp/b1/e2e-b1.log)。 |
| `node docs/handoff/jpmaker-spec-tmp/b1/measure-b1.mjs` | exit 0。375／390／640／1024／1279／1440px 的訪客、既有會員與長名示範會員沒有水平溢出，1024／1279／1440px 七項導覽都維持單行。手機展開選單連結高度 48px。375px 若保留 28px Logo 與現有控制項約需 395px，因此採規格的 `sm` 以下文字品牌；640px Logo 為 32px，桌機為 36px。390px 新內容連結高度至少 44px、字級至少 16px，375px 另以 Playwright 實測相同門檻。以跨年模擬時間驗證頁尾顯示台北年份。見 [量測紀錄](../jpmaker-spec-tmp/b1/measure-b1.log)。 |
| `git diff --check` | exit 0。 |

驗證子程序使用本機原型旗標並關閉遙測。依 G-04 輸出，只在驗證子程序移除禁用的環境變數名稱。G-12 只驗證了結構，未查看或修改禁用字串設定。

## 截圖

- [首頁 390px 深色](screenshots/home-390-dark.png) · [首頁 390px 淺色](screenshots/home-390-light.png)
- [頁首 1440px 深色](screenshots/header-1440-dark.png) · [訂單轉帳區 390px 深色](screenshots/order-transfer-390-dark.png)

## 待業主核定字面

- [DRAFTS A](DRAFTS.md) 的色帶、頁尾、師資說明與連結、「關於」導引、FAQ 末句、主辦單位欄位與說明、課程頁示範提醒，以及訂單核對與防詐騙文字。
- `AGENTS.md` 規則 3 逐字採用 DRAFTS B。正式上線計畫的 [修訂稿](PROD_open_plan-amendment-draft.md) 逐字複製 DRAFTS C。原 `docs/plan/PROD_open_plan.md` 未修改。
- 熊忠磊簡介的「積體製造法」依原文呈現，資料檔註記待校稿。

未 commit、push、合併或部署。沒有實作第 2～4 批。`/about`、`/services` 在這批只有連結，逐頁 E2E 清單沒有新增這兩條路徑。等克勞德審查。
