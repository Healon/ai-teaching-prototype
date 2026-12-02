READY_FOR_OWNER

# 仁品創課第 2 批：克勞德審查結論

2026-12-02 09:30（台北時間）｜`/workspace/jpmaker-build`｜分支 `feat/jpmaker-home`｜基準 `bbd9dad`（`git log -1` 確認仍是 bbd9dad，沒有新 commit）

## 結論：有條件通過

第 2 批（ISSUE-01 色帶修復、`/about`、`/services`）我逐項對過規格 v0.5 第 5.0～5.3、5.5、8.1～8.5 節和 b2 的 DRAFTS，也對過舊站 `pages/` 原文。只找到 1 個低優先問題，不擋交付。CI 每一段我都在本機重跑過，全部通過。唯一的例外是 `next build` 第一次跑會出現 SecurityFatalError，這和第 1 批相同；同一個指令重跑就 exit 0。

「有條件」是指下面幾件事：

1. **ISSUE-02（低）**：第 3 批已將 3D 作品圖的替代文字修為「腿部結構設計(復健用)」。見 [ISSUES.md](ISSUES.md)。
2. 〔新寫〕字面仍是暫行稿，要業主核定（第 4 節）。
3. 有兩處原文處理方式要業主知道（第 4 節最後）：課綱拿掉「免費」兩字，以及桌遊贈品拿掉市價括號。
4. Next.js 16.4.3 有已知安全公告，要不要升級請業主另案決定。我沒有升級，也沒有執行建置訊息要求的 `next upgrade`。
5. G-12 只跑了結構檢查，因為本機沒有提供禁用字串。我沒有讀 `.anonymity-strings`、`.env*`。

## 1. 改動對照規格

| 項目 | 規格 | 結果 |
| --- | --- | --- |
| ISSUE-01 色帶 | b1 ISSUES、DRAFTS A | ✅ 只改樣式：3 個 `<dt>` 加 `whitespace-nowrap`，`<dl>` 加 `md:shrink-0`；另外檔頭註解改了一句。`prototypeBanner` 字面和 G-08 斷言都沒改。我量了 `/`、`/about`、`/services` 三頁，在 375、390、1024、1279、1440 寬、淺深兩種主題下，「示範身分：」「模擬時間：」和日期都只占 1 行；375、390 寬的 `scrollWidth` 等於視窗寬度（`screenshots/measure.json`）|
| `/about` h1、跳轉列 | 5.2-1、2 | ✅ h1「關於我們」；`<nav aria-label="本頁目錄">` 裡有 3 顆次要按鈕：創辦人故事→`#story`、師資→`#teachers`、聯絡我們→`#contact`，可換行、不黏頂，高度 ≥44px |
| 創辦人照片 | 5.2-3、Q11 | ✅ 390 寬是 240×300（4:5，`founder-4x5.jpg`）；1280／1440 寬是 280×373（3:4，`founder-3x4.jpg`）。圖說「創辦人 許瀚仁」。3 個裁切檔的 EXIF 都是 0 筆 |
| 引言 | Q12 A | ✅ `<figure><blockquote>`『只有錢跟知識不會背叛你』，`text-xl`（實測 24px），左側 `border-bar` 色條，署名「—— 許瀚仁」。第一段原文裡的同一句也保留 |
| 第二段 | Q19 A | ✅ 原文「…各式臨床好用之物品，將以線上購物服務。公司平台…」改成「…各式臨床好用之物品。公司平台…」，其他字和 `about.asp.html` 相同。TYPO-13 只在資料檔註記，畫面上沒有「待校稿」 |
| 師資 | 5.2-4、8.4 | ✅ 許瀚仁（`#hsu`，照片 96px／200px，執行長）：直接顯示授課領域、學歷、臨床醫療經歷-22年；專業團體經歷、證照、特殊成就、著作各自收合。熊忠磊（`#hsiung`，中性圖示，護理專家）：專長、學歷、證照直接顯示，TYPO-14 依附錄 C 去掉字間空格。卡底連結「他開的服務：…」都指向 `/services#experts` |
| 聯絡 | 5.2-5 | ✅ Email 用 `text-xl`、`break-all`，主要按鈕「寫信給我們」（`mailto:`）是本頁唯一的主要按鈕。h3「上課地點」用 `<address>`，地址、交通、「實體教學(世貿一館7F 辦公室)」都是原文。「登記地址」另列一行，值是原文。服務時間、統編、電話 3 行都是 `PlaceholderTag` |
| 地圖 | 5.2-5 | ✅ 「在 Google 地圖開啟」是次要按鈕，`target="_blank"`、`rel="noopener noreferrer"`，有外部連結圖示和 `sr-only`「（另開新視窗）」。網址只用上課地址組成；登記地址沒有地圖連結；沒有 iframe |
| 不放 | G1、Q1、Q16 | ✅ 沒有 QR（`qr.src` 和 `target` 都是 `null`，`public/` 沒有 qrcode 檔）、沒有帳號、沒有合約 |
| 底部 CTA | 5.2-6 | ✅ 「看服務項目」→`/services`、「看線上課程」→`/courses`，都是次要按鈕 |
| `/services` h1、說明框 | 5.3-1、2 | ✅ 「服務項目」；`Alert` 的字和 DRAFTS 一字不差，連結「洽詢與付款方式」→`#how` |
| 分類跳轉 | 5.3-3 | ✅ `<nav aria-label="服務分類">`，4 項分別連到 `#stats`、`#coaching`、`#experts`、`#ltc`，375 寬沒有水平捲動 |
| 統計諮詢 | 5.3-4、Q20、Q21 | ✅ 桌機用表格（`caption`、`th scope`），手機改成 6 張小卡；畫面上看不到 T007～T012 代號。專案計價 3 級加上「總價格…」照原文；第 5 點只留包套句（TYPO-07 註記），`{email}` 會換成公司 Email。第 6 點「可以使用電話…」和流程圖都沒放（畫面文字搜尋沒有「電話」「流程」）|
| 單人教練班 | 5.3-5 | ✅ 共同條件 3 項照原文；5 張課卡，`lg` 以上排兩欄；人數分別是 1-3／1-6／1-4／1-4／1-4；大綱收合；價格「待確認」 |
| 跨領域專家 | 5.3-6 | ✅ 3D 列印連到 `/about#hsiung`，有專長、專業服務、作品圖 4 張（268px，保持原尺寸，沒有放大或燈箱）、4 個收費項目。職場生存連到 `/about#hsu`，4 個行為描述有 TYPO-03～06 註記，收費項目「線上諮商：2小時」。這一區沒有學歷和證照。**ISSUE-02**：第 4 張圖的 alt 有錯字 |
| 長照 | 5.3-7 | ✅ 專長原文（TYPO-02 註記），服務地區「北區、中區、南區」，2 個收費項目，金額待確認 |
| 價格 | 5.5、Q10 | ✅ 每個價格都是灰字「待確認」加 Hourglass 圖示（`aria-hidden`），`sr-only` 讓報讀成「價格待確認」。全頁共 21 處（E2E 斷言）。沒有舊金額、原價、特價、「免費」或刪除線 |
| mailto | 5.0 | ✅ 4 個分類洽詢連結的主旨依序是「詢問：統計諮詢」「詢問：單人教練班」「詢問：跨領域專家服務」「詢問：長照創業輔導」，旁邊都顯示 Email |
| `#how` | DRAFTS B | ✅ 只有主要按鈕「寫信洽詢」（主旨「詢問：服務項目」）、Email 文字和「聯絡我們」→`/about#contact`。沒有 `ServiceSteps`、沒有 `/services/order`、沒有表單或報價頁（E2E 斷言 `#how` 內 form／ol／button 為 0）|
| 禁用字樣 | 5.0、硬規則 5 | ✅ 兩頁的畫面文字和程式裡都沒有「購買／立即購買／加入購物車」。我用清冊 §8 的帳號號碼比對整個工作樹，0 個檔案符合（比對時沒有把號碼印出來）|
| 資料層 | AGENTS 規則 8 | ✅ 兩頁只透過 `getRepos(ctx).company` 取資料；`app/`、`components/` 沒有 import fixtures；新元件只接收 props |
| 套件與守門 | testing-policy 6 | ✅ `package.json`、`package-lock.json`、`playwright.config.ts`、`vitest.config.ts`、`eslint*`、`.github/` 都沒有 diff；`ci/` 只有第 1 批改的那行註解。新測試沒有 `skip`、`only`、`retries`、加長的 timeout |
| 第 1 批沒被回退 | | ✅ 第 1 批改的 28 個檔仍在 diff 裡；E2E 的 home／course／shell 測試全部通過；截圖裡頁首 7 項導覽、Logo、頁尾公司名和 Email 都還在 |

原文逐字核對的方法：寫一支小程式把 `fixtures/company/*.ts` 裡所有中文字串拿去和 `pages/*.html`（去掉標籤和空白、保留 HTML 註解）比對。比不到的 9 句都有理由：Q19 刪字的那一段、規格給的標籤（上課方式、可預約時段、北區…、線上諮詢（google meet）），以及 4 張圖的 alt（來自圖上的字，其中 1 張打錯，就是 ISSUE-02）。

## 2. 我重跑的測試

指令都在子程序裡執行：只 `unset CLOUDFLARE_STREAM_API_TOKEN`（G-04），另外帶 `PROTOTYPE=1 PROTO_DEPLOY_TARGET=local NEXT_TELEMETRY_DISABLED=1`、`TMPDIR=tmp-b2r/.rt`、`PWTEST_CACHE_DIR=docs/handoff/jpmaker-build-b2-review/.pwcache`。3190 已經被一個從本工作樹啟動的 next-server 占用（不是我開的，沒動它），3191 是 Coco 用過的埠，所以我改用 3192。

| # | 指令 | 時間 | 結果 |
| --- | --- | --- | --- |
| 0 | `E2E_PORT=3192 npm run ci`（沒帶 `PROTOTYPE=1`） | 09:24 | exit 1。在 typecheck 被 G-01 擋下（缺原型旗標），屬環境設定，不是程式問題。紀錄 `tmp-b2r/ci-1.log` |
| 1 | `E2E_PORT=3192 npm run ci` | 09:24～09:25:02 | **exit 1，只因為 build**。lint 0 錯誤 0 警告；typecheck 通過；Vitest 24 檔／**437** 通過；守門測試（`node --test`）**91** 通過／0 失敗／0 略過；`npm run guards` 通過（guard-deps、guard-env、guard-build-env、G-12 結構檢查）；對比 **198** 組，非預期不通過 0、預期不通過 3、token 不一致 0。`next build` 產生 28 頁後丟出 `SecurityFatalError`。紀錄 `tmp-b2r/ci-2.log` |
| 2 | `npm run build`（重跑一次，用來分類原因） | 09:25:13 起 | **exit 0** |
| 3 | `E2E_PORT=3192 npm run e2e` | ～09:27:01 | **exit 0**：**270 通過、4 略過**、0 失敗、0 flaky（1.7 分鐘）。略過的 4 項是：G-12 禁用字串比對 ×2（沒有提供字串）、課程頁的手機／桌機條件案例各 1。紀錄 `tmp-b2r/build-e2e.log` |

和基準比（第 1 批審查報告 `docs/handoff/jpmaker-build-b1-review/SUMMARY.md`）：Vitest 437→437、守門測試 91→91、對比 198→198；E2E 252→**270** 通過（多 18 項，都是新的 `e2e/company.spec.ts` 和逐頁清單加進兩頁），略過 4→4。和 Coco 自己回報的數字一致。

我另外跑了量測和截圖腳本（`tmp-b2r/scripts/shots.mjs`，自己用 `next start` 在 3192 啟動，用完已停掉）。兩頁在 375、390、1280、1440 寬、淺深兩種主題下都回 200，都沒有水平捲動；`main` 裡所有連結和按鈕高度都 ≥44px；`/services` 沒有小於 16px 的字；`/about` 只有 3 個 `PlaceholderTag` 是 15px（標籤允許用 `text-xs`）；每頁只有 1 個主要按鈕。完整數字在 `screenshots/measure.json`。axe 深淺兩種主題的結果以 E2E 為準（已通過），我沒有另外再跑。

## 3. 截圖

我自己重新拍了一套（1 倍解析度、全頁，拍之前先把圖片捲進畫面、等載入完成），放在 [screenshots/](screenshots/)。也和 Coco 在 `jpmaker-build-b2/screenshots/` 的那套比對過：尺寸相同（例如 about-1440 都是 1440×4024，services-390 都是 390×8921）。Coco 的原圖沒有動。

| 對象 | 寬度 | 淺色 | 深色 |
| --- | --- | --- | --- |
| `/about` | 390 | [about-390-light](screenshots/about-390-light.png) | [about-390-dark](screenshots/about-390-dark.png) |
| `/about` | 1440 | [about-1440-light](screenshots/about-1440-light.png) | [about-1440-dark](screenshots/about-1440-dark.png) |
| `/services` | 390 | [services-390-light](screenshots/services-390-light.png) | [services-390-dark](screenshots/services-390-dark.png) |
| `/services` | 1440 | [services-1440-light](screenshots/services-1440-light.png) | [services-1440-dark](screenshots/services-1440-dark.png) |
| 色帶 | 1024 | [banner-1024-light](screenshots/banner-1024-light.png) | [banner-1024-dark](screenshots/banner-1024-dark.png) |
| 色帶 | 1440 | [banner-1440-light](screenshots/banner-1440-light.png) | [banner-1440-dark](screenshots/banner-1440-dark.png) |

截圖裡看到、但不算偏差的地方：1024 寬時，色帶左邊的標題被擠成 3 行，最後一行只剩一個「範」字。這是第 1 批字面變長後就有的情況，ISSUE-01 只要求修右邊的標籤。如果業主覺得不好看，可以另外開題處理。

## 4. 待業主核定的新字面

兩頁畫面最上方都有一行小字「待業主核定字面」。字面集中在 `lib/copy/company.ts`，和 [b2 DRAFTS §B](../jpmaker-build-b2/DRAFTS.md) 一字不差：

- `/about`：h1「關於我們」；跳轉列「創辦人故事｜師資｜聯絡我們」；署名「—— 許瀚仁」；「他開的服務：職場生存-如何與小人相處」「他開的服務：醫療3D列印客製化」；「寫信給我們」；「登記地址」；「在 Google 地圖開啟」＋「（另開新視窗）」；「看服務項目」「看線上課程」。
- `/services`：h1「服務項目」；說明框「價格待確認。請先洽詢，我們回覆報價與時段後，才會建立訂單與付款。」；「洽詢與付款方式」；4 個「洽詢○○」連結；「寫信洽詢」；mailto 主旨「詢問：<服務名稱>」（`#how` 的按鈕主旨是「詢問：服務項目」）；價格「待確認」。
- 頁面裡直接寫死、沒放進 `lib/copy` 的小標籤：上課地點、服務時間、統編、電話、統計方法、常見案例、價格、專案計價、作品展示、收費、服務地區。這些名稱是規格或原文本來就有的，但規格 4.9 要求〔新寫〕的字放在 `lib/copy`。這點不影響畫面，所以不開題；第 4 批收尾時可以一起搬。

原文處理方式要業主知道的兩處（Coco 做的取捨，我認為符合規格 5.5「不顯示『免費』與舊價」，但這等於動了原文）：

- google workspace 實作班的大綱第 1 點，原文是「免費google相關雲端行政高效率工具與技巧」，畫面改成「google相關雲端行政高效率工具與技巧」。
- 心理桌遊運課班的「送2-plus『換言一新』桌遊一組(市價580)」，畫面拿掉了「(市價580)」。

另外，`#how` 的標題是「洽詢與付款方式」，但這批只放洽詢按鈕，沒有付款步驟（第 3 批才做）。請業主用手機看時，順便確認這樣會不會讓人困惑。

## 5. 要業主用手機親自確認

`/about` 的長度和跳轉列好不好用；「上課地點」和「登記地址」會不會搞混；`/services` 在手機上大約 8,900px 長，要不要加「回到服務分類」連結；`mailto` 能不能開出郵件軟體、主旨對不對；「在 Google 地圖開啟」能不能開出地圖 App；1024 寬色帶標題最後一行剩一個字，能不能接受。

## 6. 其他

- 沒有 commit、push、stash、reset、checkout、merge，也沒有部署。沒有刪除檔案，也沒有改程式。這次寫入的檔案只有本資料夾（SUMMARY、PROGRESS、PITFALLS、ISSUES、screenshots/、`.pwcache/`）、`tmp-b2r/`，以及追加內容到 `docs/handoff/PITFALLS.md`。
- 沒有做第 3～4 批。沒有改 `/workspace/proto-main`，也沒有改 b1 的 DRAFTS。
- 沒有讀 `.env*`、`.anonymity-strings`、`~/.secrets`、`auth.json`，也沒有執行 `env`、`printenv`、`set`。
- `tmp-b2r/.acct.txt` 是比對帳號時暫存候選號碼的檔案，比對完我已經清空（0 bytes），沒有刪除。要不要刪這個檔、`tmp-b2r/`、`.pwcache/`，等業主決定。
