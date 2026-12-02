READY_FOR_OWNER

# 第 4 批收尾：克勞德獨立複查（有條件通過）

2026-12-02 19:40（台北時間）｜克勞德｜工作樹 `/workspace/jpmaker-build`｜分支 `feat/jpmaker-home`｜基準 `bbd9dad`（全部未提交）

## 結論：有條件通過（不是 PASS）

Coco 這批照 SPEC 施工，我自己重跑的數字和基準一樣（Vitest 463、E2E 296 通過／4 略過、contrast 198 組非預期失敗 0）。A～F 六項必查都符合。沒找到缺陷。

**為什麼是有條件**：下面這些**未執行：等業主決定**，不算通過：

- G-04（`node ci/guard-env.mjs`）
- G-12（`node ci/anonymity-grep.mjs`）
- node --test 裡被 `--test-skip-pattern` 排除的「目前 repo 結構檢查通過」1 項
- `npm run guards`、`npm run ci`、`npm test`

另外還有手機實機沒看（見最後一節）。

## 最推薦看的 3 張截圖

1. [mailbox-service-390-light.png](screenshots/mailbox-service-390-light.png)：390 收件匣，兩封服務信主旨已經沒有單獨一個「詢」的末行
2. [mail-course-approved-390-light.png](screenshots/mail-course-approved-390-light.png)：課程開通信底部是「聯絡信箱：」＋公司 Email，寄件人仍是「示範課程網」
3. [about-390-light.png](screenshots/about-390-light.png)：`/about` 標題下已經沒有「待業主核定字面」

## 依據

只以業主親答為準：`docs/handoff/jpmaker-build-b4-fix/OWNER.txt`（Q-F1: C 19:12；node --test 與 lint 19:21）、`SPEC.md`（19:14 依 C 更新）、`docs/handoff/jpmaker-build-b4-review/ISSUES.md` 的 ISSUE-07。Coco 的 SUMMARY 只拿來對照，數字都是我自己重跑的。

## 範圍（D）

我拿第 4 批複查留下的副本 `tmp-b4r/node_modules/.bak-build/`（359 檔）逐檔和現在的原樹比對（`cmp`）。清單 359 檔，和那時一樣；改過的只有 14 個檔，全部在 SPEC 第 7 節允許的範圍內：

- 程式（9 檔）：`components/prototype/MockMailbox.tsx`、`app/dev/mailbox/page.tsx`、`lib/copy/index.ts`、`app/(public)/about/page.tsx`、`app/(public)/services/page.tsx`、`app/(public)/services/order/[quote]/page.tsx`、`app/(public)/orders/[code]/page.tsx`、`app/(admin)/admin/quotes/page.tsx`、`app/(admin)/admin/quotes/new/page.tsx`
- 測試（4 檔）：`e2e/company.spec.ts`、`e2e/service-order.spec.ts`、`e2e/mailbox.spec.ts`、`e2e/helpers/auth.ts`
- 文件（1 檔）：`docs/jpmaker-service-order-notes.md`（只在檔尾加 1 行）
- 另外 `docs/handoff/jpmaker-build-b2/DRAFTS.md` 檔尾多了 1 行，字面和 SPEC 8.2 相同（`docs/handoff/` 不在副本清單裡，所以只看了檔尾）。

`ci/`、`eslint-rules/`、`eslint.config.mjs`、`playwright.config.ts`、`vitest.config.ts`、`.github/`、`package.json`、`package-lock.json`、`lib/copy/company.ts`、`lib/rules/service-order.ts`、`lib/client-store/demo.ts`、`components/ui/**`、`PrototypeBanner`、`PurchaseSteps`、`ServiceSteps` 這批**都沒改**。

### 測試誠信

- 逐行看了 diff。斷言的變更只有 SPEC 4.2、4.3、8.1 列的這些：
  - `company.spec.ts`：2 條「小字看得到」改成「整頁計數 0」
  - `service-order.spec.ts`：加 5 條「小字計數 0」、1 條主旨按鈕 `text-wrap-style: balance`；兩封服務信各加「footer 完整文字」和「沒有［聯絡信箱佔位］」2 條
  - `mailbox.spec.ts`：加課程開通信 footer 和佔位字 2 條，並 import `companyContent`
  - `helpers/auth.ts`：驗證信加 footer 1 條
  - Email 一律用 `companyContent.contactEmail`。測試裡沒有另外抄一份 Email
- `skip`／`only`／`fixme`／`retries`／`timeout:`／`setTimeout(` 的出現次數，`e2e/` 加 `tests/` 合計：副本 10、現在 10。`test(`／`it(` 的行數：副本 281、現在 281。沒有新增測試，也沒有放寬。
- 作廢的反向斷言（「課程信不含公司 Email」）沒有加。課程信「寄件人：示範課程網」的斷言還在。

## 我實際跑的指令與數字（E）

共同環境：`PROTOTYPE=1 PROTO_DEPLOY_TARGET=local NEXT_TELEMETRY_DISABLED=1 HYPERFRAMES_NO_TELEMETRY=1 TZ=Asia/Taipei TMPDIR=/workspace/jpmaker-build/tmp-b4fixr`，子程序 `unset CLOUDFLARE_STREAM_API_TOKEN`（只 unset，沒有讀也沒有印）。各步的 exit code 都在 `tmp-b4fixr/logs/exits.log`。

| 項目 | 在哪裡 | 指令 | exit | 結果 | 基準 | 紀錄 |
| --- | --- | --- | ---: | --- | --- | --- |
| guard-deps（G-03） | 原樹 | `node ci/guard-deps.mjs` | 0 | 通過（package.json＋lock） | exit 0 | `tmp-b4fixr/logs/guard-deps.log` |
| guard-build-env | 原樹 | `node ci/guard-build-env.mjs` | 0 | 通過 | exit 0 | `guard-build-env.log` |
| contrast（G-10） | 原樹 | `npm run contrast` | 0 | **198 組，非預期不通過 0**（預期不通過 3、token 不一致 0） | 198／0 | `contrast.log` |
| lint | 原樹 | 見下方指令 | 0 | 0 錯誤 0 警告 | exit 0 | `lint.log`；收尾再跑一次 `lint-after.log` exit 0 |
| Vitest | 原樹 | `npx vitest run` | 0 | **26 檔、463 通過** | 463 | `vitest.log` |
| node --test | 原樹 | SPEC 5.3 第 2 段原指令（同一個 skip-pattern，沒改） | 0 | **tests 90、pass 90、skipped 0、fail 0、cancelled 0**，`# SKIP` 0 行 | 業主 19:21 接受 90／0 | `node.log`、`node-check.log` |
| 副本 typecheck | `tmp-b4fixr/.build` | `npx next typegen && npx tsc --noEmit` | 0 | 通過 | exit 0 | `copy-typecheck.log` |
| 副本 build | 副本 | `npx next build` | 第 1 次 1（`SecurityFatalError`）→ 原樣重跑 0 | 通過 | exit 0 | `copy-build-1.log`、`copy-build-2.log` |
| 副本 E2E | 副本 | `E2E_PORT=3202 npx playwright test` | 0 | **296 通過、4 略過、0 失敗**；mobile-390 148／2、desktop-1280 148／2 | 296／4 | `copy-e2e.log` |

Lint 實際用的指令（業主 19:21 核定的作法；沒刪檔，也沒改設定檔）：

```bash
npx eslint . --max-warnings=0 --ignore-pattern 'tmp-b*/**' --ignore-pattern '**/.pwcache/**'
```

補充：

- **node --test 交叉核對**：`node.log` 裡「目前 repo 通過」（G-03，要照跑）出現 1 次，「目前 repo 結構檢查通過」（被排除）出現 0 次，所以排除的只有那 1 項。跑前用 grep 確認 3 個測試檔中那個名稱只出現 1 次（`guards.test.mjs:126`），記在 `node-precheck.log`。測試在 `TMPDIR` 底下產生 11 個 `proto-*` 暫存目錄，**我沒有打開**，用 `mv -n` 搬到 `tmp-b4fixr/node_modules/.bak-guards/`。
- **4 個略過**都是既有的：G-12 禁用字串比對（兩個 project 各 1 項），以及另一種視窗尺寸的購買列測試（各 1 項）。
- **副本**：用 `git ls-files -co --exclude-standard` 產生清單，排除 `tmp-`、`docs/handoff/`、檔名以 `.env` 開頭的檔和其他秘密檔名。結果 359 檔，以 `.env` 開頭的 0 個；逐檔 sha256 比對 359 列，不同 0 個（`copy-identity.log`、`copy-sha256.tsv`）。`node_modules` 用 `cp -al` 硬連結。副本沒有 `.env.example`，各步都沒有因此失敗，所以沒寫 STOP.json。
- **build 的升級提示**：第 1 次 build 停下，並要求執行 `next upgrade`。照指示**沒有升級**，只原樣重跑一次。要升級得由業主另外授權。
- **3202**：E2E 由 Playwright 自己起停；量測用 `serve.sh` 起 `next start`，停之前確認 PID 的 cwd 是副本，連同子程序整組停掉。3190（PID 1451611）從頭到尾沒碰，現在仍在監聽。
- **沒跑的**：G-04、G-12、`npm run guards`、`npm run ci`、`npm test`。全程沒讀任何 `.env*`。

## 量測（A、B、C）

我自己寫的腳本：`tmp-b4fixr/node_modules/.review/measure.mjs`。在副本的 `next start -p 3202` 上量，Chrome `deviceScaleFactor 1`；每次換寬度後等兩個 requestAnimationFrame。暗色有沒有生效，看 `html[data-theme]` 有沒有變成 `dark`（紀錄裡有）。

### A. ISSUE-07 收件匣主旨（`tmp-b4fixr/logs/subjects.jsonl`，32 組）

4 種信 × 390／1024／1280／1440 × 亮暗。同一頁先拿掉 `text-balance` 量一次（＝修改前），放回去再量一次（＝修改後）。390 亮暗結果相同：

| 信 | 390 修改前 | 390 修改後 | 行數 | 按鈕高 | 末行字數 |
| --- | --- | --- | --- | --- | --- |
| 報價通知 | 【報價通知】仁品創課｜服務：統／計諮詢 | 【報價通知】仁品創／課｜服務：統計諮詢 | 2 → 2 | 72.375 → 72.375 | 3 → 9 |
| 已確認上課 | 【已確認上課】仁品創課｜統計諮／**詢** | 【已確認上課】仁／品創課｜統計諮詢 | 2 → 2 | 72.375 → 72.375 | **1 → 8** |
| 課程開通 | 【已開通】示範課程網｜範例課程／可以開始觀看了 | 【已開通】示範課程網｜／範例課程可以開始觀看了 | 2 → 2 | 72.375 → 72.375 | 7 → 11 |
| 註冊驗證 | 【示範課程網】請驗證您的電子郵／**件** | 【示範課程網】請／驗證您的電子郵件 | 2 → 2 | 72.375 → 72.375 | 1 → 8 |

（末行字數連標點一起算；空白不算。）

- 390：已經沒有 1 字末行，「詢」不再單獨一行。4 種信的行數和按鈕高度都**沒有增加**。
- 1024／1280／1440 亮暗共 24 組：都是 1 行，按鈕高 48，和拿掉 class 時一樣。
- 32 組按鈕的 `text-wrap-style` 都是 `balance`（拿掉 class 時是 `auto`）。
- 對話框 `h2` 不受這個 class 影響；逐行結果記在同一個檔裡。
- 兩封服務信的「修改前」和第 4 批複查（`tmp-b4r`）記錄的一致。我的數字也和 Coco 的 `subjects-compare.log` 一致。

### B. 信件底部與課程訂單頁（`footers.jsonl` 16 組、`order-contact.jsonl` 2 組）

- 4 類信 × 390／1280 × 亮暗：底部都是「聯絡信箱：」＋公司 Email。用程式比對，和「已確認上課」信內文「請來信 …」的 Email **完全相同**（同一個來源：`repos.company.get(ctx)` 的 `contactEmail`）。
- 16 組都找不到「［聯絡信箱佔位］」，底部也都沒有 `contact.demo@example.com`。程式裡 `MockMailbox` 也沒有引用 `CONTACT_EMAIL_DEMO`。
- 寄件人：兩封服務信是「寄件人：仁品創課」，課程開通信和驗證信仍是「寄件人：示範課程網」。主旨也沒變。
- 390 的 footer、article 和整頁都沒有水平溢出。Email 在 `@` 前換行，是 `EmailAddress` 的 `<wbr>` 造成的，屬於預期。
- `m_chang` 的 `/orders/T5G7VA`，390 和 1280 亮色都量了：狀態區含 `contact.demo@example.com`、不含公司 Email；`supplement-mailto` 以 `mailto:contact.demo@example.com?` 開頭；複製按鈕的值是 `contact.demo@example.com`。課程訂單頁仍是**示範信箱**，沒動。
- 程式上：`uiCopy.contact` 原字未改，`ErrorBlock` 照用；`lib/copy/index.ts` 只在 `mailboxCopy` 加了 `contact:'聯絡信箱'`。

### C. 6 頁 7 處小字（`labels.jsonl`，390／1280 亮）

- 這幾頁整頁 `innerText` 都**找不到「待業主核定字面」**，390 都沒有水平溢出：`/admin/quotes`、`/admin/quotes/new`、`/about`、`/services`、確認報價（有效）、服務訂單頁、確認報價失效頁（用過的 S7Q2M9 和不存在的 MISSING 各量一次）。`h1` 文字和程式來源一致。
- 程式裡 `companyDraftLabel` 只剩 `lib/copy/company.ts` 的常數定義（SPEC 要求保留）和 e2e 的反向斷言。
- 待專業審的標記都還在：
  - 確認報價頁（390／1280）：退款句尾「（此為示意文字，正式條款待專業審定。）」看得到，條款 `PlaceholderTag` 1 個
  - `/signup`：「（內容待專業審定）」
  - `/about`：缺值的 `PlaceholderTag` 3 個
  - `/services`：「待確認」
  - 程式：`TERMS_VERSION = "placeholder"`（`lib/copy/index.ts:80`）、`refundNote`（`:115`）、`CheckoutForm.tsx:170`

## 截圖（F）

`docs/handoff/jpmaker-build-b4-fix-review/screenshots/`，共 17 張，我逐張都看過：

- 收件匣：`mailbox-service-390-light`、`mailbox-service-390-dark`、`mailbox-service-1280-light`、`mailbox-course-390-light`、`mailbox-verify-390-light`
- 信件底部：`mail-service-confirmed-390-light`、`-dark`、`mail-service-quote-390-light`、`mail-course-approved-390-light`、`mail-verify-390-light`
- 頁面：`order-course-390-light`、`about-390-light`、`services-390-light`、`service-quote-390-light`、`service-quote-invalid-390-light`、`service-order-390-light`、`admin-quotes-390-light`

`mailbox-service-390-dark` 的第二顆按鈕有焦點框，因為量測時關掉對話框後焦點回到按鈕上。這是正常行為，不是缺陷。

## 未驗證／要業主決定

- **未執行：等業主決定**：G-04、G-12、node --test 被排除的那 1 項、`npm run guards`、`npm run ci`、`npm test`。
- 手機實機沒看（我只用 Chrome 模擬 390 寬）。
- Next.js 16.4.3 的安全升級提示：沒升級，要升級得由業主另外授權。
- 觀察事項（不是缺陷）見 [ISSUES.md](ISSUES.md)。

## 要業主用手機確認

1. 用王淑芬身分開 `/dev/mailbox`（亮、暗都看）。兩封服務信主旨變成「【報價通知】仁品創／課｜服務：統計諮詢」「【已確認上課】仁／品創課｜統計諮詢」。「詢」不再單獨一行，但「仁品創課」會被拆到兩行（OBS-1）。請看這樣能不能接受。
2. 打開任一封信捲到底，看「聯絡信箱：公司 Email」的換行，以及能不能水平捲動。
3. `/about`、`/services` 標題下已經沒有小字。

## 暫存（都沒刪）

- `tmp-b4fixr/logs/`：全部紀錄
- `tmp-b4fixr/filelist.txt`：副本清單
- `tmp-b4fixr/node_modules/.review/`：`measure.mjs`、`serve.sh`
- `tmp-b4fixr/node_modules/.bak-build/`：副本，用 `mv -n` 從 `.build` 搬來，避免原樹的 lint／tsc 掃到
- `tmp-b4fixr/node_modules/.bak-guards/`：node --test 的暫存測例，沒打開
- `docs/handoff/jpmaker-build-b4-fix-review/.pwcache/`：Playwright 轉譯快取
- `tmp-b4fixr/` 下的 Chrome／Claude 暫存目錄

要清理的話，請業主列路徑同意後再處理。
