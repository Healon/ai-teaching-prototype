# 第 4 批最後驗收：逐項結果（規格 v0.5 全頁）

2026-12-02 15:20（台北時間）｜克勞德｜`/workspace/jpmaker-build`｜`feat/jpmaker-home`｜基準 `bbd9dad`（全部未提交）

照 [`../jpmaker-build-b4/ACCEPTANCE.md`](../jpmaker-build-b4/ACCEPTANCE.md) 逐項填。✅ 通過／❌ 不通過／⏸ 未執行／🟡 等業主。**全部是我自己重跑或重量的結果，沒有採用 Coco 的數字。**

依據代號：
- **E2E「…」**：我在自己的副本 `tmp-b4r/.build`（收尾後移到 `tmp-b4r/node_modules/.bak-build`）用 3198 跑 `npx playwright test`，紀錄 `tmp-b4r/logs/copy-e2e.log`；兩個 project（mobile-390、desktop-1280）都通過才算。
- **量測**：我的腳本在 `tmp-b4r/node_modules/.review/`，對 3198 的 `next start` 跑；紀錄在 `tmp-b4r/logs/`。
- **截圖**：`screenshots/` 底下，我逐張看過。

---

## 1. 共用版面

### 1.1 頁首、導覽、Logo

| # | 結果 | 依據 |
| --- | --- | --- |
| H-1 | ✅（附註） | 量測 `build-full.log` HEADER：`alt`「仁品創課有限公司」；1024／1279／1440 高 36px，640／768／1023 高 32px。375／390 顯示文字品牌「仁品創課」，不顯示圖。這符合規格第 309 行「`sm` 以下改文字品牌」，所以「手機 28px」實際不會出現（第 1～3 批就是這樣）。沒有「（原型）」小字 |
| H-2 | ✅ | `grep bg-white components/domain` = 0；截圖 `home-firstscreen-unlocked-768-dark.png` 深色 Logo 有白底板 |
| H-3 | ✅ | 375 量測：文字品牌「仁品創課」，頁面 `scrollWidth` 375 |
| H-4 | ✅ | E2E「首頁與頁首導覽都連到課程」；量測 1440 導覽 7 項順序「首頁｜課程｜服務項目｜關於我們｜聯絡我們｜我的學習｜示範工具」，「聯絡我們」→`/about#contact` |
| H-5 | ✅ | 量測 1024／1279／1440 亮暗：7 項、1 列、導覽 `scrollWidth`＝`clientWidth`、頁面不溢出；1023 以下收成「選單」 |
| H-6 | ✅ | 量測 390 亮暗：選單 9 列每列 48px，「我的學習／登入／註冊」在最下面、前有 1 條分隔線；截圖 `menu-open-390-light/dark.png` |
| H-7 | ✅ | 量測首頁 `title`「首頁｜仁品創課（原型）」、`robots` noindex；E2E G-06 三項通過 |

### 1.2 原型色帶（含 ISSUE-05）

| # | 結果 | 依據 |
| --- | --- | --- |
| B-1 | ✅ | E2E「G-08：每頁都有原型色帶…」；截圖字面相符 |
| B-2 | ✅ | E2E「G-08：每頁都有原型色帶與模擬時間標示（預設時間）」「G-08：模擬時間非預設時…」兩個 project 都過 |
| B-3 | ✅ | E2E「ISSUE-01：light／dark 色帶標籤不斷行…」；我的定點量測 `dt` 全部 1 行 |
| B-4 | ✅ | E2E「ISSUE-05：light／dark 解鎖色帶在平板寬度直排、不溢出」兩個 project 都過；定點量測 `build-banner-points.jsonl`：768／820／834／900／1023 × 16 組全部直排、不溢出、「示範面板」1 行且右緣在畫面內、「原型」1 行、標題末行 ≥2 字且不是「範」、高度不超過同組 766px |
| B-5 | ✅ | 我自己掃 768～1030 每 2px × **16 組全跑**（不只抽 2 組）＝2,112 筆，`build-banner-sweep.jsonl`：溢出 **0**、檢查不通過 0。基準同樣掃：溢出 42 筆（768～792px，解鎖＋王淑芬的 4 組） |
| B-6 | ✅ | 390／1024／1279／1440 × 16 組＝64 對色帶截圖，**sha256 全部相同**，差異像素 0（`banner-pixels.jsonl`）；DOM 量測（高度、標題各行、`dt`／按鈕行數、`scrollWidth`、排列方向）64 組全部相同（`banner-analysis.log`） |
| B-7 | ✅ | 量測組合含「訪客」與「王淑芬（示範）」兩種身分，各 1,056＋72 筆 |

### 1.3 頁尾

| # | 結果 | 依據 |
| --- | --- | --- |
| F-1 | ✅ | 量測頁尾文字順序：公司全名 → 課程、服務項目、關於我們、聯絡我們 → Email（`mailto`）→ 聲明 → ©；截圖多張 |
| F-2 | ✅ | 量測聲明字面相符 |
| F-3 | ✅ | 帶 `proto_now=2027-01-05` 時頁尾變「© 2027」，預設時「© 2026」 |
| F-4 | ✅ | 頁尾 `img` 0、不含帳號、地址、QR |
| F-5 | ✅ | 390 頁尾連結高 44px、字 16px |

### 1.4 主辦單位資訊

| # | 結果 | 依據 |
| --- | --- | --- |
| O-1 | ✅ | 量測首頁 `organizer-info`：仁品創課有限公司、公司 Email、上課地點信義地址 |
| O-2 | ✅ | 客服時間、統編、電話三列「佔位，待業主提供」；標籤「統編」 |
| O-3 | ✅ | 首頁「…本站線上課程購買為示範流程，不收款。」；`/orders/S5K8BH` 截圖「…本站服務訂單為示範流程，不收款。」 |

## 2. 首頁

| # | 結果 | 依據 |
| --- | --- | --- |
| P-1 | ✅ | E2E「首頁：區塊順序、只有一個 h1、標題、不橫向捲動」；量測 h1＝1、區塊順序 hero→audience→courses→outcomes→steps→instructors→about→faq→contact |
| P-2 | ✅ | E2E「首頁：首屏只有報名、洽詢與主打課程連結…」；本批沒有改 `lib/copy/home.ts`（和 `.bak-base` 相同） |
| P-3～P-5 | ✅ | E2E「首頁：適合誰、課程主打、學完帶走什麼」；量測 `home-courses` 不含服務名稱 |
| P-6 | ✅ | E2E「首頁：課程怎麼進行 4 步驟與常見問題 8 題（無退款）」 |
| P-7 | ✅ | E2E「首頁：兩位講師只有一張照片…」 |
| P-8 | ✅ | E2E「首頁：關於導引顯示完整原文與兩個文字連結」 |
| P-9 | ✅ | E2E 同 P-6；Vitest 463 含 `home-content.test.ts` |
| P-10 | ✅ | E2E「首頁：洽詢按鈕捲到最後行動呼籲…」 |
| P-11 | ✅ | E2E「首頁 375：捲過首屏才出現底部固定行動列…」「首頁 1280：底部固定行動列不出現」 |
| P-12 | ✅ | 量測首頁 `main`：「待確認」0、引言 0、帳號不在 HTML。附註：首頁課程卡標題連結在 390 高 29px（不是本批新增，第 1 批起就是如此，24px 以上符合 WCAG 2.5.8 AA） |

## 3. 輔助頁與服務流程

### 3.1 `/about`

| # | 結果 | 依據 |
| --- | --- | --- |
| A-1～A-4 | ✅ | E2E「關於我們顯示創辦人原文、兩位師資及分開的聯絡地址」「/about 公司頁排除舊價、購買字樣、合約、地圖嵌入與 QR」「公司的頁內與跨頁錨點完整露出…」（375／1440）；量測 `/about` 帳號不在 HTML、無「購買」、無 iframe、390 無小於 44px 的點擊區 |
| A-5 | ✅ | E2E 同上（本批沒動 `/about`） |
| A-6 | ✅ | E2E「375px／1440px 公司頁 › 頁內與跨頁錨點完整露出，無水平溢出」 |

本次沒有另拍 `/about` 全頁截圖（本批沒改 `/about`，第 3 批審查已看過）。

### 3.2 `/services` 與 `#how`

| # | 結果 | 依據 |
| --- | --- | --- |
| S-1～S-7 | ✅ | E2E「服務項目顯示四分類、待確認價格及帶主旨的洽詢連結」「/services 公司頁排除…」；量測 `/services`「待確認」22 處、無「NT$」、無「購買」 |
| S-8 | ✅ | E2E「確認報價與服務說明不帶收款帳號，洽詢區有四步」；量測四步 `text-wrap-style: pretty`，390／1024／1280／1440 末行沒有 1 字（2 字末行見 ISSUES OBS-1）；截圖 `services-how-*` |
| S-9 | ✅ | E2E 錨點測試含 375 溢出檢查 |

### 3.3 確認報價頁

| # | 結果 | 依據 |
| --- | --- | --- |
| Q-1 | ✅ | E2E「確認報價、建立訂單、回報轉帳、核款並收到已確認上課信」；截圖 `service-quote-1440／1024／390-light／dark` |
| Q-2 | ✅ | E2E「確認報價與服務說明不帶收款帳號…」；量測 HTML 不含示範帳號（390／1440 × 亮暗） |
| Q-3 | ✅ | E2E「無報價、無效、過期與已使用報價都不能建單」；量測 `S9Q4M3`、`S8Q3M2`、`ZZZZZZ` 的 `main` 只有「確認報價／待業主核定字面／這個報價連結已失效，請重新洽詢。／洽詢與付款方式」；截圖 `service-quote-invalid-*` |
| Q-4 | ✅ | 量測確認報價頁與課程結帳頁 `checkout-refund` 文字完全相同（80 字） |
| Q-5 | ✅ | E2E「同一瀏覽器兩個分頁同時送出只會建立一筆訂單」 |
| Q-6 | ✅ | E2E「ISSUE-06：服務步驟說明使用 text-pretty」；量測 `build-steps.jsonl`：1 字末行 基準 6 處（1024 第 2 步「結。」、1280／1440 第 1 步「間。」，亮暗各一）→ 0；截圖 `service-quote-steps-1440／1280／1024／390-light` |

### 3.4 服務訂單頁

| # | 結果 | 依據 |
| --- | --- | --- |
| R-1 | ✅ | E2E「確認報價、建立訂單…」；截圖 `service-order-confirmed-1440-light`（「服務：統計SPSS實作衝刺班｜NT$ 2,345（示意金額）」、時段、報價編號） |
| R-2 | ✅ | E2E「購買流程…」、E-P3U-11～14；量測帳號只在訂單頁 HTML |
| R-3 | ✅ | E2E「確認報價、建立訂單…」（徽章、無「開始學習」、grants 空） |
| R-4 | ✅ | `lib/client-store/demo.ts` 和 `.bak-base` 相同；我的流程核准結果「已模擬核准，服務訂單已確認上課。訂單編號：V65S7X。」編號和剛建立的訂單相同 |
| R-5 | ✅ | 量測服務訂單頁 `main` 無「購買」 |
| R-6 | ✅ | 同 Q-6（`/orders/S5K8BH`） |

### 3.5 管理員報價

| # | 結果 | 依據 |
| --- | --- | --- |
| M-1 | ✅ | E2E「只有示範管理員能查看或建立報價…」、G-07 五項 |
| M-2 | ✅ | 截圖 `admin-quotes-390-light`（手機卡片、信箱在 `@` 前換行、三種狀態） |
| M-3 | ✅ | E2E 同 M-1；我的流程建立報價後收件匣有報價通知信 |

### 3.6 示範信件（含 Q4）

| # | 結果 | 依據 |
| --- | --- | --- |
| L-1 | ✅ | 量測 `build-mails.jsonl`：報價通知主旨「【報價通知】仁品創課｜服務：統計諮詢」、已確認上課「【已確認上課】仁品創課｜統計諮詢」，亮暗 × 4 寬度都不含「示範課程網」，寄件人「仁品創課」；Vitest、E2E 新斷言通過；截圖 `mail-service-quote-390-light`、`mail-service-confirmed-390-light` |
| L-2 | ✅ | 課程開通信「【已開通】示範課程網｜範例課程 可以開始觀看了」、驗證信「【示範課程網】請驗證您的電子郵件」，寄件人都是「示範課程網」，和基準相同；截圖 `mail-course-approved-390-light`、`mail-verify-390-light` |
| L-3 | ✅ | `lib/copy/index.ts:7` `SITE_NAME_DEMO = "示範課程網"` 未改；`lib/rules/service-order.ts` 只換 2 個參數為 `COMPANY_SHORT_NAME`，不 import fixtures |
| L-4 | ✅ | E2E `not.toContainText(accountNumber／accountName)`；兩封服務信開頭「您好：」 |
| L-5 | ✅ | 390 報價金額末行從「額）」變「金額）」；各信段落 `text-wrap-style: pretty`。另見 ISSUES：ISSUE-07（收件匣列表主旨按鈕 1 字末行）、OBS-1（2 字末行） |

### 3.7 課程不迴歸

| # | 結果 | 依據 |
| --- | --- | --- |
| C-1 | ✅ | E2E `course.spec.ts` 全部（2 項依尺寸略過，與基準相同）；截圖 `course-page-1440／390-light` |
| C-2 | ✅ | E2E「講師資訊、示範影片與 FAQ…」 |
| C-3 | ✅ | E2E `checkout.spec.ts` 全部；「ISSUE-06」反向斷言通過；量測課程結帳四步 390／1280 亮暗：行數與字面和基準**完全相同**，`text-wrap-style` 仍是 `auto` |
| C-4 | ✅ | E2E `payment-report`、`order-states`、`demo-panel`、`mailbox`；量測課程訂單四步和基準完全相同 |

## 4. 橫向規則

| # | 結果 | 依據 |
| --- | --- | --- |
| X-1 | ✅（比對未驗證） | 限定目錄搜尋 `@gmail|@yahoo|@hotmail`：只有公司 Email，和測試用的假地址（`tester@gmail.com`、`a@gmail.com`，之前就有）；`public/company/` 只有 `founder-*`、`logo.png`、`3d/`。G-12 禁用字串**實際比對未驗證**（E2E 那 1 項兩個 project 都略過：本機沒有清單） |
| X-2 | ⏸ 未執行：等業主決定 | G-12 結構檢查會讀 `.env.example`（Q1） |
| X-3 | ⏸ 未執行：等業主決定 | G-04 會讀 `.env.*`（Q1） |
| X-4 | ✅ | `git diff bbd9dad -- fixtures/seed/payment-info.ts` 為空；本批改動的 12 檔中，8 位以上數字只有 5 處，全是台灣手機格式（`09` 開頭 10 碼示範手機），且都是之前就有的行 |
| X-5 | ✅ | 量測 HTML（390／1440 × 亮暗）：首頁、`/about`、`/services`、確認報價頁（有效／失效）、管理員報價頁、課程頁、課程結帳頁**不含**示範帳號；只有 `/orders/S5K8BH`、`/orders/K7Q2M9` 含 |
| X-6 | ✅ | 量測 `main`：`/about`、`/services`、確認報價頁、服務訂單頁、`/admin/quotes`、`/admin/quotes/new` 的「購買」都是 0；兩封服務信內文無「購買」 |
| X-7 | ✅ | `node ci/guard-deps.mjs` exit 0；`package.json`／`package-lock.json` 和 `bbd9dad` 相同 |
| X-8 | ✅ | E2E「G-05：殼頁與互動不產生任何對外請求」「G-05 自我檢查…」「字體自我託管…」；量測各頁 iframe 0 |
| X-9 | ✅ | E2E「服務項目顯示四分類、待確認價格…」「…公司頁排除舊價…」；量測首頁與 `/about` 無「待確認」價目、`/services` 無「NT$」 |
| X-10 | ✅ | 量測「示意金額」只出現在確認報價頁（3）、服務訂單頁（1）、管理員頁（3／1）、報價信；`/services` 無「NT$」 |
| X-11 | ✅ | `app components lib` 搜尋 `new Date()`／`Date.now()`：0 筆；lint exit 0 |
| X-12 | ✅ | `app components` 搜尋 `fixtures/`：0；`localStorage`／`sessionStorage` 在 `lib/client-store` 以外：0；lint exit 0 |
| X-13 | ✅ | E2E「375px／1440px 服務報價 › 報價與訂單無水平溢出、觸控目標足夠並通過 axe」；量測 390 的 `/about`、`/services`、服務訂單頁、管理員報價頁沒有小於 44px 的點擊區（確認報價頁的勾選框本體 20px，整列標籤可點；首頁課程卡標題見 P-12 附註） |
| X-14 | ✅ | E2E「text-xs 編譯後為 15px…」；量測 390 各頁 15px 只用在「主打課程（示範）」「示範」徽章與「佔位，待業主提供」標籤，正文 18px、連結 16px 以上，沒有小於 15px 的字 |
| X-15 | ✅ | `npm run contrast` exit 0：198 組，非預期不通過 0、預期不通過 3、token 值不一致 0；本批沒有改 `styles/` |
| X-16 | ✅ | E2E `a11y.spec.ts` 6 項、`mailbox.spec.ts` 2 項、服務報價主題 4 項、E-P3U-14 12 項、面板 axe 2 項，兩個 project 都過 |
| X-17 | ✅ | 守門檔和 `bbd9dad` 比：只有 `ci/anonymity.mjs` 第 1 行註解（第 1 批）；和開工前快照 `.bak-base` 比：0 檔改動。`e2e`／`tests` 裡 `skip`／`only`／`fixme`／`retries`／`timeout` 相關行和 `.bak-base` 逐行相同（`test.skip`／`.only` 5 行、`timeout:` 5 行） |
| X-18 | ✅ | 和 `.bak-base` 比，只有 12 檔不同，全在 SPEC 第 5 節第 15 條清單內；另 `DRAFTS.md`、`PITFALLS.md` 只在檔尾追加（`DRAFTS.md` 原文沒有快照可逐字比，**未驗證**，只確認 E-1、E-2 原文還在） |

## 5. 指令與數字（我自己重跑）

| 指令 | 在哪裡 | 結果 | 紀錄 |
| --- | --- | --- | --- |
| `node ci/guard-deps.mjs` | 原樹 | ✅ exit 0 | `tmp-b4r/logs/guard-deps.log` |
| `node ci/guard-build-env.mjs` | 原樹 | ✅ exit 0 | `guard-build-env.log` |
| `npm run contrast` | 原樹 | ✅ exit 0，198 組 | `contrast.log` |
| `npx eslint . --max-warnings=0` | 原樹（前、後各一次） | ✅ exit 0 ／ exit 0 | `lint.log`、`lint-after.log` |
| `npx vitest run` | 原樹 | ✅ 26 檔、**463** 通過（基準 463） | `vitest.log` |
| `npx next typegen && npx tsc --noEmit` | 副本 | ✅ exit 0 | `copy-typegen.log`、`copy-typecheck.log` |
| `npx next build` | 副本 | ✅ 第 1 次 `SecurityFatalError` exit 1，原樣重跑 exit 0（沒有升級） | `copy-build-1.log`、`copy-build-2.log` |
| `E2E_PORT=3198 npx playwright test` | 副本 | ✅ **296 通過／4 略過／0 失敗**，mobile-390 148／2、desktop-1280 148／2（基準 290／4，+6 為本批新增） | `copy-e2e.log` |
| `node --test ci/__tests__/*.test.mjs`、`npm test` | — | ⏸ 未執行：等業主決定 | 其中 1 項會讀 `.env.example` |
| G-04、G-12 結構檢查、`npm run guards`、`npm run ci` | — | ⏸ 未執行：等業主決定 | Q1 |

所有 exit code：`tmp-b4r/logs/exits.log`。副本：`git ls-files -co --exclude-standard` 排除 `tmp-*`、`docs/handoff/`、檔名以 `.env` 開頭的檔與其他秘密檔後 359 檔，`grep -c` 確認 `.env` 為 0；原樹與副本 sha256 不同數 0（`copy-identity.log`）。

## 6. 截圖

見 SUMMARY 第 5 節。

## 7、8. 業主待辦與延後項目

照 ACCEPTANCE.md 第 7、8 節，現況沒有變：G1～G7 都還沒完成（G7 的 GitHub secret 我看不到，未驗證）。`PROD_open_plan.md` 短修訂還沒寫。

## 9. 要業主用手機或平板確認

1. 平板直向（iPad 768／810／820／834）解鎖示範面板後，色帶改成直排（解鎖高 152～176px），好不好讀、會不會太高。看 `screenshots/banner-unlocked-768-light.png`、`home-firstscreen-unlocked-768-light.png`。
2. 手機收件匣：服務信主旨「仁品創課」、課程信主旨「示範課程網」會不會混淆；「【已確認上課】仁品創課｜統計諮／詢」換行可不可以接受（ISSUE-07）。
3. 報價通知信「報價金額：NT$ 1,234（示意／金額）」在手機上的換行。
4. ACCEPTANCE.md 第 9 節第 4 點列的其他手機項目仍有效。
