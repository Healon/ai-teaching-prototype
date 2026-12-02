READY_FOR_REVIEW

業主於 2026-12-02 19:21（台北時間）接受上一輪 Node 的 90／0 報表，並核定 lint 的暫存資料夾排除參數。本輪從第 5.2 節的施工副本接續，原工作樹的 359 個清單內檔案與副本建立時的 SHA-256 相同。分支 `feat/jpmaker-home`，基準 `bbd9dad`，全部未提交。見 [OWNER.txt](OWNER.txt) 和 [原樹收尾雜湊](../../../tmp-b4fix/logs/source-after.log)。

## 已施工

業主於 2026-12-02 19:12（台北時間）親答 Q-F1 選 C。四類模擬信共用 `repos.company.get(ctx)` 的 `contactEmail`，這次例外限底部聯絡信箱一行。見 [OWNER.txt](OWNER.txt)。

| 檔案 | 改動 |
| --- | --- |
| `components/prototype/MockMailbox.tsx` | 列表主旨按鈕加 `text-balance`，共用 footer 用 `EmailAddress` 顯示傳入的公司 Email。 |
| `app/dev/mailbox/page.tsx` | 從 `repos.company.get(ctx)` 取公司資料，把 Email 傳給收件匣。 |
| `lib/copy/index.ts` | `mailboxCopy` 加「聯絡信箱」標籤。 |
| `app/(public)/about/page.tsx` | 拿掉關於我們標題下的小字。 |
| `app/(public)/services/page.tsx` | 拿掉服務項目標題下的小字。 |
| `app/(public)/services/order/[quote]/page.tsx` | 拿掉有效與失效報價標題下的小字各一處。 |
| `app/(public)/orders/[code]/page.tsx` | 拿掉只在服務訂單標題下出現的小字。 |
| `app/(admin)/admin/quotes/page.tsx` | 拿掉管理員報價列表標題下的小字。 |
| `app/(admin)/admin/quotes/new/page.tsx` | 拿掉建立報價標題下的小字。 |
| `e2e/company.spec.ts` | 把 `/about`、`/services` 各一條小字可見斷言改為整頁計數 0。 |
| `e2e/service-order.spec.ts` | 加 5 條小字計數、1 條主旨 CSS 斷言、兩封服務信各 2 條底部斷言。 |
| `e2e/mailbox.spec.ts` | 加課程開通信的底部文字與佔位字斷言。 |
| `e2e/helpers/auth.ts` | 在 `openLatestVerifyMail` 加驗證信底部文字斷言。 |
| `docs/jpmaker-service-order-notes.md` | 檔尾追加業主核定內容與信件底部例外。 |
| `docs/handoff/jpmaker-build-b2/DRAFTS.md` | 檔尾追加小字核定結果。 |
| `docs/handoff/PITFALLS.md` | 追加 Node 報表、lint 快取、Next 建置提醒與量測腳本載入紀錄。 |
| `docs/handoff/jpmaker-build-b4-fix/PROGRESS.md` | 追加施工、上一輪停點與本輪驗證時間。 |
| `docs/handoff/jpmaker-build-b4-fix/STOP.json.bak-node-check-20261202` | 保存上一輪的 Node 報表停點，業主 19:21 已核定可續做。 |
| `docs/handoff/jpmaker-build-b4-fix/SUMMARY.md` | 更新測試、量測、截圖與待決項目。 |
| `docs/handoff/jpmaker-build-b4-fix/screenshots/` | 收錄第 6 節的 20 張驗收截圖。 |
| `docs/handoff/jpmaker-build-b4-fix/DONE` | 空檔，代表本輪交接完成。 |

核對程式位置，6 頁 7 處都是大標題下的整頁小字，標題來源照舊。退款 BR-32 句尾的「（此為示意文字，正式條款待專業審定。）」、條款本文的 `PlaceholderTag`、`TERMS_VERSION = "placeholder"`、註冊頁的「（內容待專業審定）」、`/about` 缺資料處的 `PlaceholderTag`、服務價格「待確認」都留在原位置。兩字末行相關文案、全域 `uiCopy.contact`、示範寄件人及課程訂單聯絡信箱也沿用原程式。有效報價頁的退款句尾與條款佔位已在 390／1280 瀏覽器複查，其餘標記本輪核對程式來源。

### 既有 E2E 斷言的變更

- `company.spec.ts` 的 `/about` 和 `/services` 各改一條，整頁小字計數為 0。
- `service-order.spec.ts` 的有效報價、失效報價、服務訂單、報價列表和建立報價各加一條，整頁小字計數為 0。
- `service-order.spec.ts` 在點開已確認上課信前，加主旨按鈕的 `text-wrap-style: balance`。
- `service-order.spec.ts` 的已確認上課信、報價通知信各驗 footer 完整文字，並各驗信件無「［聯絡信箱佔位］」。
- `mailbox.spec.ts` 驗課程開通信 footer 完整文字及信件無「［聯絡信箱佔位］」。
- `helpers/auth.ts` 在開啟驗證信時驗 footer 完整文字。四類信的預期 Email 都由 `companyContent.contactEmail` 取得。


## 驗證結果

| 項目 | 實際結果 | 紀錄 |
| --- | --- | --- |
| guard-deps | 上一輪 exit 0 | [guard-deps.log](../../../tmp-b4fix/logs/guard-deps.log) |
| guard-build-env | 上一輪 exit 0 | [guard-build-env.log](../../../tmp-b4fix/logs/guard-build-env.log) |
| contrast（G-10） | 上一輪 exit 0，198 組，非預期不通過 0 | [contrast.log](../../../tmp-b4fix/logs/contrast.log) |
| Vitest | 上一輪 exit 0，26 檔、463 項通過 | [vitest.log](../../../tmp-b4fix/logs/vitest.log) |
| node --test | 上一輪 exit 0，90 通過、0 跳過、0 失敗。完整名稱排除的 1 項未執行，業主 19:21 接受本結果 | [node.log](../../../tmp-b4fix/logs/node.log)、[node-check.log](../../../tmp-b4fix/logs/node-check.log) |
| 施工副本 | exit 0，359 檔，同前次複查。清單中以 `.env` 開頭的檔名 0 個，兩側 SHA-256 不同數 0 | [filelist.txt](../../../tmp-b4fix/filelist.txt)、[copy-identity.log](../../../tmp-b4fix/logs/copy-identity.log)、[逐檔 SHA-256](../../../tmp-b4fix/logs/copy-sha256.tsv) |
| 副本 typecheck | `npx next typegen && npx tsc --noEmit`，exit 0 | [copy-typecheck.log](../../../tmp-b4fix/logs/copy-typecheck.log) |
| 副本 build | `npx next build` 第一次 exit 1（`SecurityFatalError`），原樣重跑一次 exit 0。Next.js 16.4.3 第二次仍顯示已知漏洞及升級提醒 | [第一次](../../../tmp-b4fix/logs/copy-build-1.log)、[第二次](../../../tmp-b4fix/logs/copy-build-2.log) |
| 副本 E2E | `E2E_PORT=3201 npx playwright test`，exit 0，296 通過、4 既有略過、0 失敗。`mobile-390` 與 `desktop-1280` 各 148 通過、2 略過 | [copy-e2e.log](../../../tmp-b4fix/logs/copy-e2e.log) |
| 原樹 lint | 上一輪 `npx eslint . --max-warnings=0`，exit 1，既有快取 1 個錯誤。本輪依業主核定加排除參數，接續及收尾皆 exit 0 | [上一輪](../../../tmp-b4fix/logs/lint.log)、[本輪接續](../../../tmp-b4fix/logs/lint-resume.log)、[本輪收尾](../../../tmp-b4fix/logs/lint-after.log) |
| 瀏覽器量測與截圖 | 量測 exit 0，未達標 0。20 張截圖檔名與尺寸核對 exit 0 | [measure.log](../../../tmp-b4fix/logs/measure.log)、[screenshots-check.log](../../../tmp-b4fix/logs/screenshots-check.log) |

原樹接續及收尾實際執行同一條 lint 指令，兩次 exit 0。副本沒有另跑 lint。各步退出碼見 [exits.log](../../../tmp-b4fix/logs/exits.log)。

```bash
npx eslint . --max-warnings=0 --ignore-pattern 'tmp-b*/**' --ignore-pattern '**/.pwcache/**'
```

上一輪 `node-check.log` 的核對原文如下。最後一行 `0` 是 `# SKIP` 行數，當時核對 exit 1。業主接受這份實際報表，本輪沿用同一筆結果。

```text
ℹ tests 90
ℹ suites 10
ℹ pass 90
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
0
```

### 未執行：等業主決定

- `--test-skip-pattern` 排除的「目前 repo 結構檢查通過」1 項。上一輪報表的 `skipped 0` 不含這一項。
- G-04、G-12 結構檢查、`npm run guards`、`npm run ci`、`npm test`。上一輪指定 Node 檔內的隔離測例依施工卡執行。

E2E 自有的 G-12 禁用字串比對在兩個專案各略過 1 項，其餘 2 項略過是另一種視窗尺寸的購買元件測試。數字與第 5.5 節基準相同。

## 量測

### 2.2 主旨按鈕

四種信乘四種寬度及兩種主題共 32 組，每組在同一頁暫時移除 `text-balance` 量基準，再加回量修改後，共 64 筆。兩封服務信的基準換行與前次複查一致。390 亮暗結果相同，四種信的行數都是 2 → 2，按鈕高度均為 72.375 → 72.375 px。表內 `/` 表示換行。見 [subjects.jsonl](../../../tmp-b4fix/logs/subjects.jsonl) 與 [subjects-compare.log](../../../tmp-b4fix/logs/subjects-compare.log)。

| 390 信件 | 基準 → 修改後 | 末行字數 |
| --- | --- | ---: |
| 報價通知 | `【報價通知】仁品創課｜服務：統/計諮詢` → `【報價通知】仁品創/課｜服務：統計諮詢` | 3 → 9 |
| 已確認上課 | `【已確認上課】仁品創課｜統計諮/詢` → `【已確認上課】仁/品創課｜統計諮詢` | 1 → 8 |
| 課程開通 | `【已開通】示範課程網｜範例課程/可以開始觀看了` → `【已開通】示範課程網｜/範例課程 可以開始觀看了` | 7 → 12 |
| 註冊驗證 | `【示範課程網】請驗證您的電子郵/件` → `【示範課程網】請/驗證您的電子郵件` | 1 → 8 |

1024、1280、1440 亮暗的按鈕共 24 組均為一行，文字與高度 48 px 都和基準一致。32 組按鈕的 `text-wrap-style` 都由 `auto` 變成 `balance`，對話框 `h2` 的逐行文字都和基準一致。

### 3.3 信件底部與課程訂單

- 390／1280 亮暗合計 16 組。施工前使用共用聯絡信箱佔位，修改後四類信都是「聯絡信箱：」加公司 Email，逐筆與已確認上課信內文的 Email 相符。各封信都找不到舊佔位或底部示範信箱。兩封服務信的寄件人是仁品創課，課程開通和驗證信為示範課程網。390 的 footer 和 article 都無水平溢出。見 [footers.jsonl](../../../tmp-b4fix/logs/footers.jsonl)。
- `m_chang` 的 `/orders/T5G7VA` 亮色 390／1280 共 2 組。狀態區有 `contact.demo@example.com`，不含公司 Email。連結以 `mailto:contact.demo@example.com?` 開頭，複製按鈕值也是示範信箱。見 [order-contact.jsonl](../../../tmp-b4fix/logs/order-contact.jsonl)。

### 5.6 頁面小字

7 種狀態各量 390／1280 的亮色，共 14 組。原先的 7 處小字全數移除，整頁文字都找不到「待業主核定字面」。各頁 `h1` 與先前快照的標題來源一致，390 沒有水平溢出。有效報價頁兩種寬度仍顯示完整 BR-32 退款說明及條款 `PlaceholderTag`。見 [labels.jsonl](../../../tmp-b4fix/logs/labels.jsonl) 和 [heading-source.log](../../../tmp-b4fix/logs/heading-source.log)。

## 截圖

第 6 節的 20 張 PNG 已放在 [screenshots/](screenshots/)，使用 `deviceScaleFactor: 1`。手機圖為 390 × 844，桌機圖為 1280 × 800，課程訂單圖裁到狀態區塊。對話框先捲到底部再拍，兩張課程開通信相關截圖也拍到流程的核准通知。見 [截圖檔名及尺寸](../../../tmp-b4fix/logs/screenshots-check.log)。

- 收件匣列表：[服務信 390 亮](screenshots/mailbox-service-390-light.png)、[390 暗](screenshots/mailbox-service-390-dark.png)、[1280 亮](screenshots/mailbox-service-1280-light.png)、[課程開通](screenshots/mailbox-course-390-light.png)、[驗證信](screenshots/mailbox-verify-390-light.png)。
- 信件底部：[已確認上課亮](screenshots/mail-service-confirmed-390-light.png)、[暗](screenshots/mail-service-confirmed-390-dark.png)、[報價通知](screenshots/mail-service-quote-390-light.png)、[課程開通](screenshots/mail-course-approved-390-light.png)、[驗證信](screenshots/mail-verify-390-light.png)。
- 頁面：[課程訂單](screenshots/order-course-390-light.png)、[關於我們 390](screenshots/about-390-light.png)、[1280](screenshots/about-1280-light.png)、[服務項目 390](screenshots/services-390-light.png)、[1280](screenshots/services-1280-light.png)、[有效報價](screenshots/service-quote-390-light.png)、[失效報價](screenshots/service-quote-invalid-390-light.png)、[服務訂單](screenshots/service-order-390-light.png)、[管理員報價列表](screenshots/admin-quotes-390-light.png)、[建立報價](screenshots/admin-quote-new-390-light.png)。

## 交接與未驗證項目

- 手機實機尚未驗證。業主可用手機確認服務信列表在亮暗模式的末行、開信捲到底後的信箱換行與水平捲動，以及 `/about`、`/services` 標題下的小字。
- 量測腳本第一次因 `jiti` 缺少 TypeScript 的 `@/` 對應而未開始。修正暫存腳本的載入設定後，完整量測 exit 0。首次錯誤留在 `tmp-b4fix/logs/measure.log.bak-*`。
- 3201 量測伺服器及子程序在核對 cwd 屬於施工副本後停止，3201 已無監聽。3190 持續由原 PID 1451611 監聽。見 [server-3201.log](../../../tmp-b4fix/logs/server-3201.log)。
- 副本以 `mv -n` 留在 `tmp-b4fix/node_modules/.bak-build/`。11 個 Node 暫存目錄以 `mv -n` 移到 `tmp-b4fix/node_modules/.bak-guards/`，未開啟內容。量測腳本與 npm 快取在 `tmp-b4fix/node_modules/.b4fix/`，紀錄在 `tmp-b4fix/logs/`，Playwright 快取使用本交接目錄的 `.pwcache/`。
