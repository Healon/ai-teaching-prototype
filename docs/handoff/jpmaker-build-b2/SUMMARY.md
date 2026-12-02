READY_FOR_OWNER

# 仁品創課第 2 批施工交接

2026-12-02（台北時間）｜`/workspace/jpmaker-build`｜`feat/jpmaker-home`｜基準 `bbd9dad`

## 完成項目

- ISSUE-01 先完成。`PrototypeBanner` 的三個 `<dt>` 樣式加上 `whitespace-nowrap`，桌機的 `<dl>` 加上 `md:shrink-0`。色帶字面與原 G-08 斷言維持原樣。
- `/about` 加入團隊簡介、創辦人故事與引言、兩位師資、聯絡與底部導引。故事第二段依 Q19 在「各式臨床好用之物品。」結句。許瀚仁沿用頭肩照，故事區新增 840×1120、720×900 兩種 JPEG 裁切，已驗證無 EXIF。熊忠磊使用中性人像圖示。履歷依規格直接顯示或收合。
- 聯絡區分開列出上課地點與內湖登記地址。Google 地圖連結只使用上課地址，三個待補欄位使用 `PlaceholderTag`。兩頁均未放 QR、合約或匯款帳號。
- `/services` 顯示統計諮詢、五張教練班課卡、跨領域專家服務與長照創業輔導。統計案例以桌機表格、手機卡片呈現。各價格均為「待確認」，分類洽詢的 mailto 帶主旨，`#how` 提供寫信按鈕、Email 與聯絡連結。依禁列舊價的要求，省略 Workspace 課綱的「免費」字樣及桌遊贈品的市價括號。選用無人像的 `p2_11_02`、`04`、`05`、`11` 四張 268×180 作品圖，按原尺寸以內顯示。
- 公司原文取自舊站 `pages/`，資料由 `getRepos(ctx).company` 提供。原文疑似錯字在資料檔註記待校稿。將兩頁加入 G-05／G-06／G-08／G-11／G-12 逐頁清單，新增 18 個 E2E 執行案例。

## 驗證

| 指令 | 結果 |
| --- | --- |
| `E2E_PORT=3191 npm run ci` | 最終執行 exit 0。Lint、型別、Vitest 437 項、Node 守門測試 91 項、正式建置皆通過。對比 198 組，非預期不通過 0。E2E 270 通過、4 略過。見 [完整 CI 紀錄](../../../tmp-b2/b2-ci-verified.log)。 |
| `npm run build` | Next.js 16.4.3 首次建置輸出後出現 `SecurityFatalError`。原指令重跑 exit 0。見 [初次建置紀錄](../../../tmp-b2/b2-ci-retry.log)與[重跑紀錄](../../../tmp-b2/b2-build-retry.log)。 |
| `E2E_PORT=3191 npm run e2e -- --workers=4` | 使用重跑建置的輸出，exit 0，270 通過、4 略過。見 [E2E 紀錄](../../../tmp-b2/b2-e2e-initial.log)。 |
| `git diff --check` | exit 0。 |

- 3190 已有既有 Next.js 程序，本批在 3191 驗證並保留該程序。以 `tmp-b2/.runtime` 供瀏覽器及守門測例暫存，Playwright 轉譯快取在 `docs/handoff/jpmaker-spec-tmp/b2/.playwright-cache`。首次安全提醒後重跑原指令，套件與守門維持原樣。
- 1024／1440px 兩種主題的「示範身分」與「模擬時間」都是單行，375／390px 無水平捲動。兩頁在 375／390／1280／1440px 的頁內與跨頁錨點標題均完整露出，`tokens.css` 維持原樣。兩頁在深淺主題的 axe serious／critical 均為 0。
- G-12 完成結構檢查。4 項既有略過包括 2 項未提供禁用字串的 G-12 比對，以及手機／桌機各 1 項另一尺寸的條件案例。郵件與地圖連結已檢查網址及開啟屬性，實體手機的外部 App 開啟行為未驗證。

## 截圖

| 對象 | 寬度 | 淺色 | 深色 |
| --- | --- | --- | --- |
| `/about` | 390px | [淺色](screenshots/about-390-light.png) | [深色](screenshots/about-390-dark.png) |
| `/about` | 1440px | [淺色](screenshots/about-1440-light.png) | [深色](screenshots/about-1440-dark.png) |
| `/services` | 390px | [淺色](screenshots/services-390-light.png) | [深色](screenshots/services-390-dark.png) |
| `/services` | 1440px | [淺色](screenshots/services-1440-light.png) | [深色](screenshots/services-1440-dark.png) |
| 原型色帶 | 1024px | [淺色](screenshots/banner-1024-light.png) | [深色](screenshots/banner-1024-dark.png) |
| 原型色帶 | 1440px | [淺色](screenshots/banner-1440-light.png) | [深色](screenshots/banner-1440-dark.png) |

## 待業主核定字面

兩頁已標「待業主核定字面」。待核的是兩頁標題與跳轉列、引言署名、師資服務連結、聯絡與地圖按鈕、底部導引、服務說明框、洽詢連結與主旨，以及價格待確認標示。所有上畫面字面依第 2 批暫行稿，原字面集中在 `lib/copy/company.ts`。見 [DRAFTS §B](DRAFTS.md#b-aboutservices-的新寫字面)。

既有第 1 批改動及其已核定暫行稿已保留。本批未 commit、push、stash、reset、checkout、merge 或部署，也未做第 3～4 批。沒有新增報價頁、服務訂單元件或 `ServiceSteps`。無 `STOP.json`，等待克勞德審查。
