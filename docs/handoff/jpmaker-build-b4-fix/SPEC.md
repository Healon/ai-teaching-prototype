# 第 4 批收尾施工規格：收件匣主旨換行、信件底部聯絡信箱、拿掉「待業主核定字面」、node --test 跳 1 項

2026-12-02 19:05（台北時間）｜克勞德｜工作樹 `/workspace/jpmaker-build`｜分支 `feat/jpmaker-home`｜基準 `bbd9dad`（全部未提交）｜交接資料夾 `docs/handoff/jpmaker-build-b4-fix/`
19:14 更新：業主 Q-F1 選 C，第 0、1.1、3、6、8、9 節改成照 C 施工。

給 Coco 施工用，克勞德之後也照這份獨立複查。**只做本卡寫的事**，卡片沒寫的不做。

> **開工前提**：`docs/handoff/jpmaker-build-b4-fix/OWNER.txt` 已有 **Q-F1: C**（業主 2026-12-02 19:12 親答），**可以開工**。開工前打開 `OWNER.txt` 確認那一行還在；不在、或答案不是 C，就寫 `STOP.json`（type `owner`）停下。
>
> **Q-F1 C 是業主核定的例外**：規格原本規定示範流程不換成公司資料（`docs/spec-jpmaker-content.md:398`）。業主知道這點，這次**只放寬「模擬信底部聯絡信箱」這一處**：4 類信（報價通知、已確認上課、課程開通、註冊驗證）底部都顯示公司 Email。其他示範資料一律不動（見 3.2）。

---

## 0. 依據（只認這些）

| 來源 | 內容 |
| --- | --- |
| 業主 12/02 18:53–18:55 決定 1 | `node --test` 只用 Node 內建 `--test-skip-pattern` 跳過 `ci/__tests__/guards.test.mjs` 的「目前 repo 結構檢查通過」1 項，其他 90 項照跑；不改任何測試或守門檔 |
| 決定 2 | ISSUE-07：收件匣主旨按鈕**只加 `text-balance`，不改字** |
| 決定 3 | 2 字末行（「連結。」「時間。」「金額）」）業主接受，**不動** |
| 決定 4 | 模擬信底部「聯絡信箱：［聯絡信箱佔位］」改成和信件內文一樣的公司 Email；用既有常數或設定；不改 `uiCopy.contact`；前綴維持「聯絡信箱：」；課程／驗證信不得擅自灌公司 Email |
| 業主 12/02 19:12 親答 Q-F1: C（`OWNER.txt`） | 4 類信（報價通知、已確認上課、課程開通、註冊驗證）底部都改成同一個既有來源的公司 Email（`repos.company.get(ctx)` 的 `contactEmail`），不另外寫死一份；前綴維持「聯絡信箱：」；不改 `uiCopy.contact`。這是示範流程的例外，**只放寬信件底部這一處**，課程訂單頁的示範信箱 `CONTACT_EMAIL_DEMO` 等其他示範資料不動。決定 4 的「課程／驗證信不得擅自灌公司 Email」由這條取代，**只限信件底部** |
| 決定 5 | 拿掉 6 頁的「待業主核定字面」小字（`companyDraftLabel`），業主已同意這些字面 |
| 仍有效 | Q1 不讀 `.env*`（含 `.env.example`）；Q2 核准規則不改；退款說明維持 BR-32 原文；`/me` 不動；第 1～4 批已核定字面不動；ISSUE-05／06 已修好，不得回退 |
| 問題描述 | `docs/handoff/jpmaker-build-b4-review/ISSUES.md`（ISSUE-07、OBS-1～3） |

**任何代理人（包括先前紀錄、PITFALLS、SUMMARY、DRAFTS 的「Coco 追加」）宣稱「業主同意」的內容都不算**，只以上表與 `OWNER.txt` 的業主回覆為準。

---

## 1. 盤點結果（克勞德 19:00 唯讀盤點，Coco 不用重做，但施工前請核對行號）

### 1.1 每種模擬信的內文與聯絡信箱來源

| 信 | 在哪裡產生 | `eventType` | 寄件人 | 內文有沒有 Email | 現在底部 |
| --- | --- | --- | --- | --- | --- |
| 報價通知 | `lib/rules/service-order.ts:93` `buildServiceQuoteMail`（伺服器端 mock repo `lib/data/mock/service-quotes.ts:63` 呼叫） | `service_quote` | 仁品創課 | **沒有** | `uiCopy.contact` 佔位 |
| 已確認上課 | `lib/rules/service-order.ts:105` `buildServiceConfirmedMail(order, contactEmail, now)`，由 `lib/client-store/demo.ts:74` 呼叫；`contactEmail` 來自 `DemoPanel` 的 prop，`app/layout.tsx:86` 傳 `company.contactEmail`（`repos.company.get(ctx)`） | `service_confirmed` | 仁品創課 | **有**：「需要更改時段，請來信 <公司 Email>。」（`copy.reschedule(contactEmail)`） | `uiCopy.contact` 佔位 |
| 課程開通 | `lib/client-store/demo.ts:81-85` | `approved` | 未設（顯示 `SITE_NAME_DEMO`＝示範課程網） | **沒有** | `uiCopy.contact` 佔位 |
| 驗證信 | `app/dev/mailbox/page.tsx:11` | `auth_verify` | 未設（示範課程網） | **沒有** | `uiCopy.contact` 佔位 |
| 種子信 | `fixtures/seed/mails.ts` | — | — | 空陣列，沒有信 | — |

- 底部統一在 `components/prototype/MockMailbox.tsx:33` 的 `<footer>{uiCopy.contact}</footer>`。
- `uiCopy.contact` 還被 `components/ui/ErrorBlock.tsx:3` 用（錯誤區塊），**不能改**。
- 課程訂單的聯絡信箱是示範信箱：`app/(public)/orders/[code]/page.tsx:32` `isService ? organizer.contactEmail : CONTACT_EMAIL_DEMO`；規格 `docs/spec-jpmaker-content.md:398` 也寫 `CONTACT_EMAIL_DEMO` 是「示範流程（不換）」。
- 結論：**「全部信件底部都用公司 Email」會和示範流程衝突**（課程信寄件人仍是示範課程網、課程訂單聯絡信箱是 `CONTACT_EMAIL_DEMO`）。所以服務信用公司 Email；課程信與驗證信怎麼顯示由業主 Q-F1 決定，Coco 不得自行裁決。
- **19:14 補記**：業主 19:12 回 Q-F1: C，知道上面的不一致，決定 4 類信底部都用公司 Email。不一致的部分（課程信寄件人仍是示範課程網、課程訂單頁仍是示範信箱）**照現狀保留**，不要為了「一致」去改它們。

### 1.2 `companyDraftLabel` 的 7 處引用（6 頁）

全部都是標在頁面大標題下面、標整頁字面的小字，**沒有一處是標在退款、條款或個資內容旁邊**，所以 7 處都拿掉。

| # | 檔案:行 | 頁面 |
| --- | --- | --- |
| 1 | `app/(public)/about/page.tsx:38` | `/about` |
| 2 | `app/(public)/services/page.tsx:201` | `/services` |
| 3 | `app/(public)/services/order/[quote]/page.tsx:34` | 確認報價頁的**失效頁** |
| 4 | `app/(public)/services/order/[quote]/page.tsx:61` | 確認報價頁（有效） |
| 5 | `app/(public)/orders/[code]/page.tsx:40` | 訂單頁（只在服務訂單 `isService` 時顯示） |
| 6 | `app/(admin)/admin/quotes/page.tsx:57` | `/admin/quotes` |
| 7 | `app/(admin)/admin/quotes/new/page.tsx:23` | `/admin/quotes/new` |

**不是 `companyDraftLabel`、本卡不動、必須保留的「待專業審」標記**（複查時會確認還在）：

| 位置 | 內容 |
| --- | --- |
| `lib/copy/index.ts:115` `refundNote`（課程結帳與確認報價頁的退款說明，BR-32） | 句尾「（此為示意文字，正式條款待專業審定。）」 |
| `components/domain/CheckoutForm.tsx:170` | 條款本文 `termsBody === null` 時的 `PlaceholderTag` |
| `lib/copy/index.ts:80` | `TERMS_VERSION = "placeholder"` |
| `lib/copy/index.ts:173` 註冊頁 | 「（內容待專業審定）」 |
| `app/(public)/about/page.tsx:101` | 公司資料缺值時的 `PlaceholderTag`（客服時間、統編、電話） |
| `/services` 的「待確認」價格（`servicesCopy.price`） | 價格佔位，不是核定小字 |

### 1.3 node --test 的目標測試（只讀測試檔，沒有執行，沒有讀 `.env*`）

- `ci/__tests__/guards.test.mjs:126`：`it("目前 repo 結構檢查通過", …)`，屬於 `describe("G-12 匿名（anonymity-grep）")`；第 127 行對 repo 根目錄跑 `node ci/anonymity-grep.mjs`（**沒有帶 `--cwd`**），所以會讀 `.env.example`。
- 這個字串在 3 個測試檔裡只出現這 1 次。容易混淆的相近名稱：同檔第 36 行「目前 repo 通過」（G-03 guard-deps，**要照跑**）、第 111 行「未提供字串：只做結構檢查…」（用暫存假 repo，**要照跑**）。
- 同檔其他 G-04、G-12 測試都帶 `--dir`／`--cwd` 指向 `TMPDIR` 底下的暫存目錄，不讀本 repo 的 `.env.example`。

---

## 2. ISSUE-07：收件匣主旨按鈕加 `text-balance`

### 2.1 改動

**`components/prototype/MockMailbox.tsx:30`**：只改列表的主旨按鈕。

```tsx
// 現在
trigger={<Button variant="secondary">{mail.subject}</Button>}
// 改成
trigger={<Button variant="secondary" className="text-balance">{mail.subject}</Button>}
```

- `Button` 已經接 `className`（`components/ui/Button.tsx:37`）。`text-wrap` 會繼承到按鈕裡的文字。
- **不改**：主旨字面、`Dialog` 的 `title`（打開後的 `h2`）、信件內文段落的 `text-pretty`、`Button` 元件本身。
- 不加 `&nbsp;`、`<wbr>`、`whitespace-nowrap`、不改欄寬。

### 2.2 量測（必做，紀錄 `tmp-b4fix/logs/subjects.jsonl`、摘要 `subjects-compare.log`）

在施工副本的 `next start -p 3201` 上量（見 5.2 第 13 步）。

- **4 種信**：報價通知、已確認上課（王淑芬 `m_wang` 的收件匣）；課程開通（`m_chang`）；驗證信（訪客註冊）。產生方式照現有 e2e：`e2e/service-order.spec.ts` 第 25～80 行與第 149～193 行、`e2e/mailbox.spec.ts`、`e2e/helpers/auth.ts` 的 `fillSignup`／`openLatestVerifyMail`。量測腳本放 `tmp-b4fix/node_modules/.b4fix/`，可以 import `e2e/helpers/*`，但不改它們。
- **寬度 × 主題**：390、1024、1280、1440 × 亮、暗（4 × 2 × 4 種信＝32 組）。每次換寬度後等兩個 `requestAnimationFrame` 再量。
- **每組記**：按鈕文字逐行（用 Range 取每個字的 `getClientRects()`，依 `top` 分行，行間用 `/` 連）、行數、末行字數、按鈕高度、`getComputedStyle(button).textWrapStyle`；另記打開後對話框 `h2` 的逐行結果。
- **基準**：同一頁面、同一封信，用 `page.evaluate` 暫時拿掉該按鈕的 `text-balance` class 量一次（＝修改前），再放回量一次（＝修改後）。兩筆都寫進紀錄。基準的服務信兩封要和第 4 批複查紀錄 `tmp-b4r/logs/build-subjects.jsonl`（390「【報價通知】仁品創課｜服務：統/計諮詢」、「【已確認上課】仁品創課｜統計諮/詢」；1024 以上一行）一致，不一致就在 SUMMARY 說明。

### 2.3 通過標準（全部要符合）

| # | 條件 |
| --- | --- |
| a | 390 亮暗：「【已確認上課】仁品創課｜統計諮詢」末行**至少 2 字**（不再只剩「詢」） |
| b | 390 亮暗：4 種信的主旨都**沒有 1 字末行** |
| c | 390 亮暗：每種信的行數 **≤ 基準**，按鈕高度 **≤ 基準** |
| d | 1024、1280、1440 亮暗：4 種信**都是 1 行**，文字與按鈕高度和基準相同 |
| e | 對話框 `h2` 每組逐行結果和基準相同（本卡沒動它） |
| f | 按鈕 `text-wrap-style` 是 `balance` |

任一條不符合：**不要換別的寫法**（不改字、不加不換行標記、不改寬度），寫 `STOP.json`（type `spec`），附紀錄。

---

## 3. 模擬信底部聯絡信箱（決定 4＋業主 19:12 Q-F1: C）

**照 C 施工。** 這是業主 2026-12-02 19:12 親答的例外，範圍**只限模擬信底部那一行**。4 類信的底部都顯示公司 Email，來源只有一個：

| 信 | `eventType` | 底部顯示 | 來源 |
| --- | --- | --- | --- |
| 報價通知 | `service_quote` | `聯絡信箱：<公司 Email>` | `app/dev/mailbox/page.tsx` 的 `repos.company.get(ctx)` → `contactEmail` → `MockMailbox` 的 `contactEmail` prop |
| 已確認上課 | `service_confirmed` | 同上 | 同上（和這封信內文「請來信 …」的 Email、`app/layout.tsx:86` 傳給 `DemoPanel` 的是同一個 `repos.company.get(ctx)` 的 `contactEmail`） |
| 課程開通 | `approved` | 同上 | 同上 |
| 註冊驗證 | `auth_verify` | 同上 | 同上 |

不依信件種類分支，所有信用同一個 prop。不新寫任何 Email 字面、不從 `fixtures/` import、不用 `CONTACT_EMAIL_DEMO`。

### 3.1 做法

**`lib/copy/index.ts`**：只在 `mailboxCopy`（第 154～158 行）**加一個 key**，其他一字不改，`uiCopy` 不動：

```ts
 recipient:'收件人', sender:'寄件人', loading:'載入模擬信件中。', contact:'聯絡信箱',
```

（「聯絡信箱」是 `uiCopy.contact` 原本的前綴，不是新字面。）

**`app/dev/mailbox/page.tsx`**：照現有寫法經 `getRepos(ctx)` 取公司資料，把公司 Email 傳給 `MockMailbox`（和 `app/layout.tsx:86` 傳給 `DemoPanel`、再寫進已確認上課信內文的是**同一個來源** `repos.company.get(ctx)` 的 `contactEmail`）：

```tsx
const company=await repos.company.get(ctx);
… <MockMailbox … contactEmail={company.contactEmail} />
```

- 不從 `fixtures/` import（資料層邊界）；不新寫任何 Email 字面。

**`components/prototype/MockMailbox.tsx`**：

1. props 加必填 `contactEmail: string`（目前只有 `app/dev/mailbox/page.tsx` 用這個元件）。既有的 `serviceEmail` prop 是收件人用的，**不動、不混用**。
2. 底部改成（和上面「收件人」那行同樣的寫法，`EmailAddress` 會在 `@` 前加 `<wbr>`，390 不會溢出）：

```tsx
<footer className="break-words">{c.contact}：<EmailAddress email={contactEmail} /></footer>
```

3. 4 類信都走這一行，**不用 `eventType` 分支**，不加 `SERVICE_MAIL_EVENTS` 之類的常數。
4. `uiCopy` 在這個檔只剩第 33 行底部那一處引用，改完後從第 10 行 import 拿掉 `uiCopy`（lint 會擋未使用的 import）；同一行的 `mailboxCopy as c`、`SITE_NAME_DEMO` 保留。
5. 改完若 `OWNER.txt` 的答案不是 C（例如業主又改回 A／B）：不要自己改寫法，寫 `STOP.json`（type `owner`）。

### 3.2 不得做（業主只放寬信件底部，其他示範資料維持原樣）

| 不得改動 | 說明 |
| --- | --- |
| `uiCopy.contact`（`lib/copy/index.ts:124`）、`components/ui/ErrorBlock.tsx` | 全域佔位，錯誤區塊還在用，不改 |
| `CONTACT_EMAIL_DEMO`（`lib/copy/index.ts:210`） | 常數本身不改，也不在信件元件引用 |
| 課程訂單頁 `app/(public)/orders/[code]/page.tsx:32` | 課程訂單仍是 `CONTACT_EMAIL_DEMO`，服務訂單仍是 `organizer.contactEmail`；這行不動（本檔只照第 4 節刪小字） |
| `SITE_NAME_DEMO` | 不改；課程開通信、驗證信的寄件人仍顯示「示範課程網」 |
| 課程開通信、驗證信的寄件人與主旨 | 寄件人「示範課程網」、主旨「【已開通】示範課程網｜…」與 `authCopy.mail.subject` 都不動 |
| 課程開通信、驗證信的內文、按鈕 | 不加公司 Email 或任何公司資料；公司 Email 只出現在底部那一行 |
| 服務信 `buildServiceQuoteMail`／`buildServiceConfirmedMail`（`lib/rules/service-order.ts`） | 不改；已確認上課信內文「請來信 …」照舊 |
| `MockMailDTO`、`lib/client-store/demo.ts` | 不在信件資料裡加欄位；Q2 核准規則不改 |
| 其他頁面的示範信箱（例如 `e2e/payment-report.spec.ts:82` 驗的回報付款錯誤訊息） | 不動 |

- 前綴維持「聯絡信箱：」（全形冒號），字面來自 `mailboxCopy.contact` ＋ 全形冒號。

### 3.3 量測（紀錄 `tmp-b4fix/logs/footers.jsonl`）

4 種信 × 390、1280 × 亮暗（16 組）：記 `footer` 的 `textContent`、是否溢出（`scrollWidth > clientWidth`，看 `footer` 和 `article`）、末行；另記該信的寄件人那一行。通過標準：

- **4 類信底部都是** `聯絡信箱：` ＋ 公司 Email，而且 Email 字串和已確認上課信內文「請來信 …」裡的 Email **完全相同**（用程式比對，不在腳本另抄一份 Email）。
- 整個收件匣（4 種信）都找不到「［聯絡信箱佔位］」。
- 4 類信底部都**不含** `contact.demo@example.com`。
- 課程開通信、驗證信的寄件人仍是「寄件人：示範課程網」；兩封服務信仍是「寄件人：仁品創課」。
- 390 沒有水平溢出。

**課程訂單頁仍是示範信箱**（紀錄 `tmp-b4fix/logs/order-contact.jsonl`）：以 `m_chang` 身分開 `/orders/T5G7VA`（種子課程訂單，狀態待補件）× 390、1280 × 亮，記：

- `[data-testid=order-status]` 的文字含 `contact.demo@example.com`、**不含**公司 Email；
- `[data-testid=supplement-mailto]` 的 `href` 以 `mailto:contact.demo@example.com?` 開頭；
- `[data-testid=copy-contact-email]` 的 `data-copy-value` 是 `contact.demo@example.com`。

（既有 `e2e/order-states.spec.ts:32、64、67` 已驗這幾點，本卡不改那個檔，第 12 步全跑時要照樣通過。）匯款資訊區塊 `TransferInfo` 原本就用 `organizer.contactEmail`，不在這項量測範圍，也不動。

---

## 4. 拿掉「待業主核定字面」小字（決定 5）

### 4.1 改動

1.2 表的 7 處：**只刪那一個 `<p …>{companyDraftLabel}</p>` 元素**（訂單頁是整段 `{isService && <p …>{companyDraftLabel}</p>}`），並從該檔的 import 拿掉 `companyDraftLabel`（同一行的 `aboutCopy`、`servicesCopy` 等其他名稱保留）。

- 不調整相鄰元素的 class 或間距；不改標題、導言、`demoNotice`、`Alert` 等任何正文。
- **`lib/copy/company.ts` 不改**：第 3 行註解和第 4 行 `companyDraftLabel` 常數保留（e2e 的反向斷言還會引用它，見 4.2）。
- `lib/copy/home.ts:3`、`lib/copy/index.ts:10` 的「待業主核定」註解不動（是程式註解，不在畫面上）。

### 4.2 要改的斷言

| 檔案 | 現在 | 改成 |
| --- | --- | --- |
| `e2e/company.spec.ts:19`（`/about`） | `await expect(main.getByText(companyDraftLabel, { exact: true })).toBeVisible();` | `await expect(page.getByText(companyDraftLabel, { exact: true })).toHaveCount(0);` |
| `e2e/company.spec.ts:84`（`/services`） | 同上 | 同上 |

### 4.3 加的斷言（加在既有測試裡，不新增測試）

`e2e/service-order.spec.ts` 第 8 行 import 加 `companyDraftLabel`（`import { companyDraftLabel, servicesCopy } from "../lib/copy/company";`），並在下列位置各加一行 `await expect(page.getByText(companyDraftLabel, { exact: true })).toHaveCount(0);`：

| 位置（找這一行，加在它後面） | 頁面 |
| --- | --- |
| 第 29 行 `checkout-title` 的斷言之後 | 確認報價頁 |
| 第 91～95 行迴圈裡 `await expect(main.getByText(copy.invalid)).toBeVisible();` | 失效頁 |
| 第 1 個測試中，建單後第一次確認 `order-status` 的那一行之後 | 服務訂單頁 |
| 第 160 行（第 159 行點 `admin.list` 連結後、檢查各狀態字的那一行）之後 | `/admin/quotes` |
| 第 161 行點 `admin.create` 連結之後、第 163 行按送出之前 | `/admin/quotes/new` |

找不到合適位置、或要改到別的斷言才能加：寫 `STOP.json`（type `spec`），不要自己重組測試。

---

## 5. 驗證

### 5.1 共同環境（每個子程序都帶）

```bash
cd /workspace/jpmaker-build
export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local NEXT_TELEMETRY_DISABLED=1 HYPERFRAMES_NO_TELEMETRY=1 TZ=Asia/Taipei
export TMPDIR=/workspace/jpmaker-build/tmp-b4fix
export PWTEST_CACHE_DIR=/workspace/jpmaker-build/docs/handoff/jpmaker-build-b4-fix/.pwcache
unset CLOUDFLARE_STREAM_API_TOKEN   # 只 unset 名稱，不讀、不印值
mkdir -p tmp-b4fix/logs tmp-b4fix/node_modules/.b4fix tmp-b4fix/node_modules/.bak-guards
```

- `tmp-b4fix/claude-1000/` 已存在，不動。`tmp-b4fixr/` 是克勞德複查用，不動。
- 量測腳本一律放 `tmp-b4fix/node_modules/.b4fix/`（eslint、tsc 會略過 `node_modules`）。
- 每一步的 exit code 追加到 `tmp-b4fix/logs/exits.log`（格式：`<步驟> exit=<碼> <台北時間>`）。
- E2E、量測、截圖都用 **3201**。3190 的 next-server 不動不殺。

### 5.2 順序

| # | 指令 | 在哪裡 | 紀錄（`tmp-b4fix/logs/`） |
| --- | --- | --- | --- |
| 1 | node --test 前檢查（5.3 第 1 段） | 原樹 | `node-precheck.log` |
| 2 | 施工（第 2～4 節） | 原樹 | — |
| 3 | `node ci/guard-deps.mjs` | 原樹 | `guard-deps.log` |
| 4 | `node ci/guard-build-env.mjs` | 原樹 | `guard-build-env.log` |
| 5 | `npm run contrast` | 原樹 | `contrast.log` |
| 6 | `npx eslint . --max-warnings=0` | 原樹 | `lint.log` |
| 7 | `npx vitest run` | 原樹 | `vitest.log` |
| 8 | node --test（5.3 第 2 段），跑完核對（5.3 第 3 段），再把暫存測例搬走（5.3 第 4 段） | 原樹 | `node.log`、`node-check.log` |
| 9 | 建施工副本 `tmp-b4fix/.build`（5.4） | — | `filelist.txt`、`copy-identity.log` |
| 10 | `npx next typegen && npx tsc --noEmit` | 副本 | `copy-typecheck.log` |
| 11 | `npx next build` | 副本 | `copy-build-1.log`（需要時 `-2`） |
| 12 | `E2E_PORT=3201 npx playwright test`（兩個 project 全跑） | 副本 | `copy-e2e.log` |
| 13 | `npx next start -H 127.0.0.1 -p 3201`（背景，PID 記到 `server-3201.log`），跑 2.2、3.3、5.6 的量測和第 6 節截圖 | 副本 | `subjects.jsonl`、`subjects-compare.log`、`footers.jsonl`、`order-contact.jsonl`、`labels.jsonl` |
| 14 | 停掉自己開的 3201（先確認 PID 的 cwd 是副本，連 next-server 子程序一起停；不碰 3190） | — | `server-3201.log` |
| 15 | 收尾：`mv -n tmp-b4fix/.build tmp-b4fix/node_modules/.bak-build`；原樹再跑 `npx eslint . --max-warnings=0` | 原樹 | `lint-after.log` |

- build 第一次若 `SecurityFatalError`：原樣重跑同一個指令**一次**，不升級 Next、不改設定；第二次仍失敗寫 `STOP.json`（type `owner`）。
- 任一步 exit 非 0：記下，不改測試讓它變綠；可以為了分類原因原樣重跑一次，兩次都記。
- 不用 `npm test`、`npm run e2e`、`npm run guards`、`npm run ci`。

### 5.3 node --test（業主決定 1）

**第 1 段：開工前檢查（只 grep 3 個指定的測試檔，不執行）**

```bash
cd /workspace/jpmaker-build
grep -c '目前 repo 結構檢查通過' ci/__tests__/guard-build-env.test.mjs ci/__tests__/guards.test.mjs ci/__tests__/vercel-config.test.mjs > tmp-b4fix/logs/node-precheck.log
grep -n '目前 repo 結構檢查通過' ci/__tests__/guards.test.mjs >> tmp-b4fix/logs/node-precheck.log
```

預期：`guard-build-env.test.mjs:0`、`guards.test.mjs:1`、`vercel-config.test.mjs:0`，第二行是 `126:  it("目前 repo 結構檢查通過", () => {`。不是這樣就**不要跑**，寫 `STOP.json`（type `owner`）。

**第 2 段：執行（可直接複製）**

```bash
cd /workspace/jpmaker-build
( unset CLOUDFLARE_STREAM_API_TOKEN
  PROTOTYPE=1 PROTO_DEPLOY_TARGET=local NEXT_TELEMETRY_DISABLED=1 HYPERFRAMES_NO_TELEMETRY=1 TZ=Asia/Taipei \
  TMPDIR=/workspace/jpmaker-build/tmp-b4fix \
  node --test --test-reporter=spec \
    --test-skip-pattern='目前 repo 結構檢查通過' \
    ci/__tests__/guard-build-env.test.mjs ci/__tests__/guards.test.mjs ci/__tests__/vercel-config.test.mjs
) > tmp-b4fix/logs/node.log 2>&1
echo "node-test exit=$? $(TZ=Asia/Taipei date '+%F %T')" >> tmp-b4fix/logs/exits.log
```

- pattern 就是那 1 項的完整名稱，用單引號包住；**不要**縮短成「目前 repo」（會連第 36 行 G-03「目前 repo 通過」一起跳過）、不要改成其他寫法。
- 三個測試檔明確列出，不用萬用字元。
- 在**原工作樹**跑（和第 3 批小修審查相同；`vercel-config.test.mjs` 的 `git ls-files` 需要真正的 repo）。

**第 3 段：跑完核對（寫進 `node-check.log`）**

```bash
cd /workspace/jpmaker-build
grep -E '^ℹ (tests|suites|pass|fail|cancelled|skipped|todo) ' tmp-b4fix/logs/node.log > tmp-b4fix/logs/node-check.log
grep -n '# SKIP' tmp-b4fix/logs/node.log >> tmp-b4fix/logs/node-check.log
grep -c '# SKIP' tmp-b4fix/logs/node.log >> tmp-b4fix/logs/node-check.log
```

必須**同時**符合：

| 項目 | 必須是 |
| --- | --- |
| `ℹ tests` | 91（基準 91） |
| `ℹ pass` | 90 |
| `ℹ fail` | 0 |
| `ℹ cancelled` | 0 |
| `ℹ skipped` | 1 |
| `# SKIP` 行 | 恰好 1 行，而且那一行是「目前 repo 結構檢查通過」 |
| exit code | 0 |

任何一項不符（例如跳過的是別項、跳過 0 項或 2 項以上、總數不是 91、被過濾的測試沒算進 skipped 而是不見了）：**不要改 pattern 重跑**，寫 `docs/handoff/jpmaker-build-b4-fix/STOP.json`：`{"type":"owner","detail":"node --test 核對不符：<實際數字與 SKIP 行>"}`，然後停下。

**第 4 段：搬走測試產生的暫存目錄**（它們在 `TMPDIR` 底下，裡面有測試自己寫的假環境檔，**不要打開、不要 grep**，只搬）：

```bash
cd /workspace/jpmaker-build
mv -n tmp-b4fix/proto-* tmp-b4fix/node_modules/.bak-guards/ 2>> tmp-b4fix/logs/node-check.log
ls tmp-b4fix >> tmp-b4fix/logs/node-check.log
```

- 搬完後 `tmp-b4fix/` 底下只能剩 `claude-1000`、`logs`、`node_modules`（還沒建副本時）。
- 被跳過的那 1 項、G-04、G-12 結構檢查、`npm run guards`、`npm run ci`、`npm test`：SUMMARY 一律寫「**未執行：等業主決定**」，不寫「通過」。

### 5.4 副本做法（不碰 `.env*`）

照第 4 批 SPEC 6.3，改路徑：

1. `git ls-files -co --exclude-standard` 產生清單，**排除** `tmp-` 開頭的路徑、`docs/handoff/`、**檔名以 `.env` 開頭的任何檔**、`.anonymity-strings`、`.signing-key.json`、`auth.json`、`.vercel` 開頭的檔與資料夾；寫到 `tmp-b4fix/filelist.txt`。用 `grep -c '\(^\|/\)\.env' tmp-b4fix/filelist.txt` 確認為 **0**，結果寫進 `copy-identity.log`。
2. 照清單逐檔複製到 `tmp-b4fix/.build/`（保留目錄、路徑含括號與中括號要加引號）；`node_modules` 用 `cp -al` 硬連結。
3. 只對清單內的檔案在原樹與副本各算一次 sha256，**不同數必須 0**，記錄檔案總數（第 4 批複查是 359 檔；本卡沒有新增或刪除檔案，數字應相同，不同要說明）。
4. 副本沒有 `.env.example` 是刻意的。若任何步驟因此失敗，**不要補上**，寫 `STOP.json`（type `env-example`）。
5. 不要在 shell 指令或 heredoc 寫環境檔的萬用字元（專案 hook 會擋）；被擋時照 hook 訊息停下，**不要換寫法繞過**。

### 5.5 預期數字

| 項目 | 基準（第 4 批複查） | 本卡預期 | 說明 |
| --- | ---: | ---: | --- |
| Vitest | 463 | **463** | 不動單元測試 |
| node --test | 91 | **90 通過／1 跳過／0 失敗** | 跳過的只能是「目前 repo 結構檢查通過」 |
| E2E | 296 通過／4 略過 | **296 通過／4 略過** | 只改斷言、在既有測試加斷言，不新增測試；mobile-390 148／2、desktop-1280 148／2 |
| contrast（G-10） | 198 組，非預期不通過 0 | **198 組，非預期不通過 0** | 沒有改顏色 |
| guard-deps、guard-build-env、lint、typecheck、build | exit 0 | exit 0 | — |
| G-04、G-12 結構檢查、`npm run guards`、`npm run ci`、`npm test` | 未執行 | **未執行：等業主決定** | Q1 |

數字和預期不同：逐項說明原因；少了、略過變多、失敗不為 0 都是不通過。

### 5.6 量測：小字拿掉（紀錄 `tmp-b4fix/logs/labels.jsonl`）

7 種狀態（`/about`、`/services`、確認報價有效、確認報價失效、服務訂單頁、`/admin/quotes`、`/admin/quotes/new`）× 390、1280 × 亮：

- 整頁 `document.body.innerText` 不含「待業主核定字面」。
- `h1` 文字和施工前相同（施工前先用 `git show bbd9dad:<檔>` 或原樹讀程式確認標題來源沒變即可，不用另外 build 基準副本）。
- 確認報價頁仍看得到 `refundNote` 句尾「（此為示意文字，正式條款待專業審定。）」和條款 `PlaceholderTag`。
- 390 沒有水平溢出（`document.documentElement.scrollWidth <= innerWidth`）。

---

## 6. 截圖（`docs/handoff/jpmaker-build-b4-fix/screenshots/`，Playwright `deviceScaleFactor 1`）

| 檔名 | 內容 |
| --- | --- |
| `mailbox-service-390-light.png`、`mailbox-service-390-dark.png` | 王淑芬收件匣列表，兩封服務信主旨按鈕（看「詢」不再單獨一行） |
| `mailbox-service-1280-light.png` | 同上，1280 一行 |
| `mailbox-course-390-light.png` | `m_chang` 收件匣，課程開通信主旨 |
| `mailbox-verify-390-light.png` | 訪客註冊後收件匣，驗證信主旨 |
| `mail-service-confirmed-390-light.png`、`-dark.png` | 打開的已確認上課信，**捲到底部**，看得到內文「請來信 …」和底部「聯絡信箱：…」 |
| `mail-service-quote-390-light.png` | 打開的報價通知信底部 |
| `mail-course-approved-390-light.png` | 打開的課程開通信底部（公司 Email；寄件人仍是示範課程網） |
| `mail-verify-390-light.png` | 打開的驗證信底部（公司 Email；寄件人仍是示範課程網） |
| `order-course-390-light.png` | `m_chang` 的 `/orders/T5G7VA` 狀態區塊，仍是示範信箱 |
| `about-390-light.png`、`about-1280-light.png` | `/about` 首屏，標題下沒有小字 |
| `services-390-light.png`、`services-1280-light.png` | `/services` 首屏 |
| `service-quote-390-light.png`、`service-quote-invalid-390-light.png` | 確認報價頁（有效、失效）標題區 |
| `service-order-390-light.png` | 服務訂單頁標題區 |
| `admin-quotes-390-light.png`、`admin-quote-new-390-light.png` | 管理員報價列表、建立報價 |

對話框在 390 高度超出畫面時，先把對話框內容捲到底部再拍（底部要入鏡）。

---

## 7. 允許改動的檔案（只有這些）

| 檔案 | 改什麼 |
| --- | --- |
| `components/prototype/MockMailbox.tsx` | 第 2、3 節 |
| `app/dev/mailbox/page.tsx` | 第 3 節（傳 `contactEmail`） |
| `lib/copy/index.ts` | 只在 `mailboxCopy` 加 `contact:'聯絡信箱'` |
| `app/(public)/about/page.tsx`、`app/(public)/services/page.tsx`、`app/(public)/services/order/[quote]/page.tsx`、`app/(public)/orders/[code]/page.tsx`、`app/(admin)/admin/quotes/page.tsx`、`app/(admin)/admin/quotes/new/page.tsx` | 第 4.1 節 |
| `e2e/company.spec.ts` | 4.2 的 2 條 |
| `e2e/service-order.spec.ts` | 4.3 的 import 與 5 條；8.1 的服務信斷言 |
| `e2e/mailbox.spec.ts` | 8.1 的課程信斷言（含需要的 import） |
| `e2e/helpers/auth.ts` | 8.1 的驗證信斷言（`openLatestVerifyMail` 裡加 1 行） |
| `docs/jpmaker-service-order-notes.md` | 檔尾**追加**一行（8.2） |
| `docs/handoff/jpmaker-build-b2/DRAFTS.md` | 檔尾**追加**一行（8.2），原文一字不改 |
| `docs/handoff/jpmaker-build-b4-fix/` 底下的交接檔、`docs/handoff/PITFALLS.md`（只追加） | 交接 |

其他檔一律不改，特別是：`lib/copy/company.ts`、`lib/rules/service-order.ts`、`lib/client-store/demo.ts`、`lib/data/**`、`fixtures/**`、`components/ui/**`、`ci/**`、`eslint-rules/**`、`eslint.config.mjs`、`playwright.config.ts`、`vitest.config.ts`、`next.config.ts`、`tsconfig.json`、`.github/**`、`package.json`、`package-lock.json`、`components/prototype/PrototypeBanner.tsx`、`components/domain/PurchaseSteps.tsx`、`components/domain/ServiceSteps.tsx`（ISSUE-05／06 不得回退）。

---

## 8. 測試與文件細節

### 8.1 信件相關斷言（加在既有測試裡，不新增測試）

| 檔案 | 位置 | 加什麼 |
| --- | --- | --- |
| `e2e/service-order.spec.ts` | 已確認上課信：第 79 行 `await expect(mail).toContainText(companyContent.contactEmail);` 之後 | `await expect(mail.locator("footer")).toHaveText(\`聯絡信箱：${companyContent.contactEmail}\`);`、`await expect(mail).not.toContainText("［聯絡信箱佔位］");`；並在第 73 行點按鈕**之前**加 `await expect(page.getByRole("button", { name: "【已確認上課】仁品創課｜統計諮詢", exact: true })).toHaveCSS("text-wrap-style", "balance");` |
| `e2e/service-order.spec.ts` | 報價通知信：第 185 行 `寄件人：仁品創課` 斷言之後 | `await expect(mail.locator("footer")).toHaveText(\`聯絡信箱：${companyContent.contactEmail}\`);`、`await expect(mail).not.toContainText("［聯絡信箱佔位］");` |
| `e2e/mailbox.spec.ts` | 第 16 行 `寄件人：示範課程網` 之後 | `await expect(content.locator('footer')).toHaveText(\`聯絡信箱：${companyContent.contactEmail}\`);`、`await expect(content).not.toContainText('［聯絡信箱佔位］');`。檔頭加 `import {companyContent} from '../fixtures/company';`（`e2e/service-order.spec.ts:3` 已有同樣的 import 寫法） |
| `e2e/helpers/auth.ts` | `openLatestVerifyMail` 裡第 50 行 `寄件人：示範課程網` 那行之後 | `await expect(page.getByTestId("mail-content").locator("footer")).toHaveText(\`聯絡信箱：${companyContent.contactEmail}\`);`（第 4 行已 import `companyContent`，不用補） |

- 斷言裡的「聯絡信箱：」前綴照寫字面即可（測試檔，不是畫面文案）；Email 一律用 `companyContent.contactEmail`，不在測試另抄一份。
- 舊版本節要求的「課程信 `not.toContainText(companyContent.contactEmail)`」和 `CONTACT_EMAIL_DEMO`／`uiCopy.contact` 斷言**作廢**，不要加。
- `e2e/mailbox.spec.ts` 第 16 行、`e2e/helpers/auth.ts` 第 50 行的「寄件人：示範課程網」斷言保留不動（課程信寄件人不換）。
- `e2e/order-states.spec.ts`（課程訂單頁示範信箱）不改。
- 測試數不變。SUMMARY 逐條列出改／加了哪些斷言（含 4.2、4.3）。

### 8.2 文件追加（只追加，原文不改）

- `docs/jpmaker-service-order-notes.md` 檔尾：
  > - 業主 12/02 核定：拿掉 `/about`、`/services`、確認報價頁（含失效頁）、服務訂單頁、`/admin/quotes`、`/admin/quotes/new` 標題下的「待業主核定字面」小字；模擬信底部聯絡信箱，報價通知、已確認上課、課程開通、註冊驗證 4 類信都改顯示公司 Email（業主 12/02 19:12 Q-F1 選 C，示範流程的例外，只限信件底部；課程訂單頁示範信箱、課程信寄件人與主旨不變）；收件匣主旨按鈕加 `text-balance`。
- `docs/handoff/jpmaker-build-b2/DRAFTS.md` 檔尾：
  > - 業主 12/02 核定本檔與第 3 批的頁面字面，畫面上的「待業主核定字面」小字已拿掉。退款、條款的「待專業審定」標記不在此列，維持。

---

## 9. 不得做的事

1. **不讀 `.env.example`、任何 `.env*`**、`~/.secrets`、`auth.json`、`.signing-key.json`、`.anonymity-strings`、`.env.collector`、`.vercel/`：不開啟、不印出、不複製、不算 sha256。不對 repo 根目錄跑 `grep -r`、未限定路徑的 `rg`、不帶路徑的 `git grep`；搜尋一律限定目錄或 `git grep … -- <路徑>`。
2. **不執行** `node ci/guard-env.mjs`（G-04）、`node ci/anonymity-grep.mjs`（G-12）、`npm run guards`、`npm run ci`、`npm test`、`npm run e2e`；`node --test` 只能用 5.3 的指令。
3. 不改任何守門、設定與測試基礎設施（第 7 節列的「其他檔」）；不改腳本讓它「讀或不讀」`.env.example`，不設環境變數繞過。
4. 不加 `skip`／`only`／`fixme`／`retries`、不加長 `timeout`、不改 workers。除 4.2、4.3、8.1 列的斷言外不改測試。
5. 不改 Q2 核准規則（`lib/client-store/demo.ts`）、退款說明（BR-32 原文）、`/me`、第 1～4 批已核定字面、`SITE_NAME_DEMO`、課程信主旨與寄件人、課程訂單頁的 `CONTACT_EMAIL_DEMO`。Q-F1 C 只放寬模擬信底部那一行，不能拿來當改其他示範資料的理由。2 字末行（「連結。」「時間。」「金額）」）不動。
6. 不 commit、不 push、不 merge、不 stash、不 reset、不 checkout、不部署。
7. 不 `rm`。要移走用 `mv -n` 改名成 `.bak-*` 或搬進 `tmp-b4fix/node_modules/.bak-*`；需要清理就列路徑寫進 SUMMARY 問業主。
8. 不裝套件、不升 Next.js（`SecurityFatalError` 叫你升級也不照做）。
9. 不跑 `env`／`printenv`／`set`；腳本與 heredoc 不寫 shell 的 set 選項；不印任何 token。
10. 不寫系統 `/tmp`；暫存一律在 `/workspace/jpmaker-build/tmp-b4fix/`。
11. 不動 3190；不改 `/workspace/proto-main`；不動 `tmp-b2*`、`tmp-b3*`、`tmp-b4`、`tmp-b4r`、`tmp-b4fixr`、`tmp-b4fix/claude-1000`、`docs/handoff/jpmaker-build-b2-review/.pwcache`、`docs/handoff/jpmaker-spec-tmp/**`。
12. 不連外部網路與服務；不新增套件、金流、外部網址。
13. 不新增畫面字面。若施工中發現非改字不可，寫 `STOP.json`（type `spec`）。

### 停下回報（寫 `docs/handoff/jpmaker-build-b4-fix/STOP.json` 後停；已有 STOP.json 先 `mv -n` 成 `STOP.json.bak-<時間>`）

| 情況 | type |
| --- | --- |
| 開工時 `OWNER.txt` 找不到「Q-F1: C」，或答案已被改成別的 | `owner` |
| 照 C 施工需要動到 3.2 表列的任何地方（課程訂單頁的示範信箱、`SITE_NAME_DEMO`、課程信寄件人／主旨／內文、`uiCopy.contact`、核准規則等） | `owner` |
| 任何步驟需要讀 `.env.example`／`.env*`；副本因缺 `.env.example` 失敗 | `env-example` |
| node --test 前檢查或跑完核對不符（5.3） | `owner` |
| 2.3 任一條不符；4.3 找不到加斷言的位置；需要改字或新字面；照做會讓 ISSUE-05／06 退步 | `spec` |
| 發現某處 `companyDraftLabel` 其實是在標退款、條款、個資等待專業審內容（盤點認為沒有） | `owner` |
| build 第二次仍失敗；需要刪檔、秘密、推送／合併／部署 | `owner` |

---

## 10. 交接（寫在 `docs/handoff/jpmaker-build-b4-fix/`）

- `PROGRESS.md`：追加施工進度（台北時間＋做了什麼）。
- `SUMMARY.md`：第一行 `READY_FOR_REVIEW` 或 `STOP`。內容：每個改動檔一句；5.5 表的實際數字與紀錄檔路徑；node --test 核對表（5.3 第 3 段）原文；2.2／3.3／5.6 量測摘要（修改前後對照，3.3 含課程訂單頁 `order-contact.jsonl`）；逐條列出改／加的斷言；Q-F1 照 C 施工（業主 19:12 親答）；第 1.2 節「保留的待專業審標記」複查結果；「未執行：等業主決定」清單；未驗證項目；要業主用手機確認的事；建立的暫存路徑。
- `screenshots/`：第 6 節的檔名。
- 踩坑追加到 `docs/handoff/PITFALLS.md`。
- 做完寫空檔 `DONE`。
