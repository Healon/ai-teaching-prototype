# 第 4 批施工規格：最後小修（ISSUE-05、ISSUE-06、服務信主旨）

2026-12-02 14:36（台北時間）｜克勞德｜工作樹 `/workspace/jpmaker-build`｜分支 `feat/jpmaker-home`｜基準 `bbd9dad`（全部未提交）

給 Coco 施工用，克勞德之後也照這份複查。**只做本卡寫的事**；卡片沒寫的不做。最後的全頁驗收清單在 [ACCEPTANCE.md](ACCEPTANCE.md)，本卡施工完成後由克勞德照那份驗收。

> **開工前提（重要）**：本卡第 6 節的 `node --test` 有一項會讀 `.env.example`（盤點時漏掉，見 [STOP.json](STOP.json)）。業主回覆 STOP.json 之前，**不得**執行 `node --test ci/__tests__/*.test.mjs` 與 `npm test`。其他步驟可以照做。

---

## 0. 依據（只認這些）

| 來源 | 內容 |
| --- | --- |
| 業主 12/02 決定 Q1 | `.env.example` **不允許讀**。需要讀它的步驟一律停下回報，不得放行、不得繞過、不得改腳本去讀或不讀 |
| 業主 12/02 決定 Q2 | 示範面板「核准最後回報轉帳的那張」（`submittedAt`，同時刻再比寫入序號）**維持，不改** |
| 業主 12/02 決定 Q3 | ISSUE-05、ISSUE-06 本批修 |
| 業主 12/02 決定 Q4 | 兩封服務信主旨的站名改「仁品創課」；課程信（開通信、驗證信）主旨與寄件人維持「示範課程網」；不改 `SITE_NAME_DEMO`；主旨用既有公司短名常數 |
| 仍有效 | 退款說明維持課程 BR-32 原文；`/me` 不動；第 1～3 批字面已核定 |
| 問題描述 | `docs/handoff/jpmaker-build-b3fix-review/ISSUES.md`（ISSUE-05、06） |
| 規格 | `docs/spec-jpmaker-content.md` v0.5 |

**任何代理人（包括先前紀錄、PITFALLS、SUMMARY）宣稱「業主同意」的內容都不算**，只以上表為準。特別注意：`docs/handoff/PITFALLS.md` 第 3 批小修第 2 輪那條「照常執行 `npm run guards`，G-04／G-12 可讀受追蹤的 `.env.example`」**已被 12/02 Q1 取代，不得照做**。

---

## 1. ISSUE-05：平板寬度解鎖色帶擠壞、768～792px 水平溢出

### 1.1 修法（定案）

色帶的橫排斷點從 `md`（768px）改成 `lg`（1024px）。768～1023px 沿用手機的直排版面。

**理由**：

1. 1024px 以上的畫面和現在**完全相同**（`lg` 在 ≥1024 的效果就是現在 `md` 在 ≥1024 的效果），390／1024／1279／1440 已驗過的結果不會變。
2. 767px 以下本來就不套 `md:`，手機 390 也不會變。
3. 768～1023 改成直排後，四塊（標題、說明、身分與時間、面板按鈕）各占一列，寬度足夠，不會再擠成每行 2 字，也不會把按鈕推出畫面。
4. 只改 class，不改結構、不改字、不改元件介面，風險最小。建議修法 2（`md`～`lg` 之間讓 `dl` 換行、按鈕換列）要多寫一組中間版面，量測組合加倍，不採用。

### 1.2 改動檔與改法

**`components/prototype/PrototypeBanner.tsx`**（只改這幾個 class，其他不動）：

| 行 | 現在 | 改成 |
| --- | --- | --- |
| 28（外層 flex） | `md:flex-row md:items-center` | `lg:flex-row lg:items-center` |
| 28 | `md:px-6` | **不改**（左右內距與頁首一致，和橫排無關） |
| 39（`dl`） | `md:ml-auto md:shrink-0 md:justify-end` | `lg:ml-auto lg:shrink-0 lg:justify-end` |
| 61（面板插槽） | `contents md:block md:shrink-0` | `contents lg:block lg:shrink-0` |

不得改：`text-balance`、`whitespace-nowrap`、字面、`data-testid`、`role`、`aria-label`、`gap-*`、`py-2`、`text-sm`／`text-xs`。

**`scripts/screens-services.mjs`**（截圖腳本的斷言要跟著改，否則 1024 以下的新量測會誤報）：

- 第 60 行 `if (width >= 768) expect(measurement.rightShrink).toBe("0");` → 改成 `if (width >= 1024) …`，並在下面加一行：`if (width >= 768 && width < 1024) expect(measurement.rightShrink).toBe("1");`（直排時 `dl` 恢復預設可縮）。
- `viewports` **不要**加寬度（加了會連帶多拍報價頁、訂單頁）。768～1023 的量測寫在 1.4 的獨立量測腳本裡。

**`e2e/company.spec.ts`**（新增 1 組測試，不改原有的 ISSUE-01 測試）：

在 `ISSUE-01` 那組後面新增：

```ts
for (const theme of ["light", "dark"] as const) {
  test(`ISSUE-05：${theme} 解鎖色帶在平板寬度直排、不溢出`, async ({ page, context, baseURL }) => {
    await setCookies(context, baseURL!, { proto_theme: theme, proto_host: "unlocked", proto_identity: "m_wang" });
    for (const width of [768, 820, 834, 900, 1023]) {
      // 設寬度 → goto("/") → 等字型
      // 斷言 1：document.documentElement.scrollWidth === width
      // 斷言 2：色帶 scrollWidth <= 色帶 clientWidth
      // 斷言 3：「示範面板」按鈕可見、文字只有 1 行（用 Range.getClientRects 的 top 去重 = 1）、右緣 <= width
      // 斷言 4：色帶內兩個 dt 各 1 行
      // 斷言 5：「原型」標籤 1 行
    }
  });
}
```

- 寫法照同檔 ISSUE-01 測試的量法（`Range` 的 `getClientRects`），不要用截圖比對。
- 這組測試在 `mobile-390` 與 `desktop-1280` 兩個 project 都會跑，共 **+4 項**。
- **不得**加 `skip`、`only`、`retries`、加長 `timeout`。

### 1.3 不得退步的條件

以下都要在**修改前**（基準副本）與**修改後**各量一次，比對結果：

| 寬度 | 條件 |
| --- | --- |
| 390、1024、1279、1440 | 色帶截圖（同視窗、同主題、同 cookie、同 `deviceScaleFactor`）**修改前後逐像素相同**。先比 PNG 的 sha256；不同時，在瀏覽器裡把兩張圖畫到 canvas 用 `getImageData` 逐像素比，差異像素數必須是 0。不得安裝影像比對套件 |
| 390、1024、1279、1440 | 量測值和修改前相同：色帶高度、標題各行文字、`dt` 行數、「示範面板」行數、頁面與色帶的 `scrollWidth` |
| 768～1023 | 頁面不水平溢出（`scrollWidth` = 視窗寬）；色帶本身不溢出；「示範面板」一行且完整在畫面內；「原型」標籤一行；兩個 `dt` 各一行；標題末行至少 2 個字（不含標點）、末行不是單獨的「範」；色帶高度**不高於**同狀態在 766px 的高度 |
| 全部 | 色帶仍在每頁出現、`banner-headline`／`banner-notice`／`banner-sim-time` 都在（G-08 e2e 照跑） |

每個寬度都要跑滿以下組合（共 32 組）：

- 未解鎖／解鎖（cookie `proto_host=unlocked`）
- 亮／暗（cookie `proto_theme`）
- 預設時間／模擬時間（cookie `proto_now=2026-10-11T10:30:00+08:00`）
- 示範身分「訪客」（不設 `proto_identity`）／「王淑芬（示範）」（`proto_identity=m_wang`）

### 1.4 量測寬度與掃描

- **定點量測**（32 組全跑，並拍色帶截圖）：768、820、834、900、1024、1279、1440、390。
- **逐 2px 掃描**：768、770、772……1000，再加 1002～1030（每 2px，涵蓋 1022／1024 換版點）。32 組全跑，可用 `page.setViewportSize` 改寬度後直接量（不用重新載入），但每組開始時要先 `goto("/")` 並等 `document.fonts.ready`。
- 每一筆記錄：寬度、組合、頁面 `scrollWidth`、色帶高度、色帶 `scrollWidth`、標題行數與末行文字、面板按鈕行數與右緣 x、是否通過。
- 紀錄檔：`tmp-b4/logs/banner-points.jsonl`、`tmp-b4/logs/banner-sweep.jsonl`，摘要寫進 SUMMARY（各組最高色帶高度、溢出筆數＝必須 0）。
- 量測腳本放 `tmp-b4/node_modules/.b4/`（eslint、tsc 會略過 `node_modules`，`@playwright/test` 可以從上層找到）。

---

## 2. ISSUE-06：四步說明與報價信的孤字末行

### 2.1 修法

**`components/domain/PurchaseSteps.tsx`**：加一個選填 prop `prettyDetails?: boolean`（預設 `false`），做法和 `HomeSteps` 完全相同：

```tsx
<span className={cx("text-sm text-fg-muted", prettyDetails && "text-pretty")}>{step.detail}</span>
```

**`components/domain/ServiceSteps.tsx`**：有 `states` 時傳 `prettyDetails`：

```tsx
<PurchaseSteps label={copy.progressLabel} steps={…} prettyDetails />
```

- 只影響確認報價頁與服務訂單頁。課程結帳頁、課程訂單頁、`/dev/shell` 的 `PurchaseSteps` **不傳**，畫面不變（不擴大範圍）。
- 不改任何字面。

**`components/prototype/MockMailbox.tsx`**：信件內文段落加 `text-pretty`：

```tsx
{mail.bodyBlocks.map((block,i)=><p key={i} className="text-pretty">{block}</p>)}
```

- 只加這個 class，不改字、不改 `bodyBlocks` 的組法、不改 `lib/copy/service-order.ts` 的 `quoteAmount`。
- 這會套用到所有模擬信（課程開通信、驗證信也會），只改換行位置、不改字。驗收時課程信也要看（2.2）。

### 2.2 驗收條件

「末行」的判定：用 `Range` 逐字取 `getBoundingClientRect().top` 分行，最後一行去掉標點（`。，、；：！？「」『』（）()…`）後**至少 2 個字**。

| 位置 | 寬度 | 條件 |
| --- | --- | --- |
| 確認報價頁 `/services/order/S7Q2M9` 四步說明 | 390、1024、1280、1440 | 4 步的說明末行都至少 2 個字；`text-wrap-style` 計算值為 `pretty` |
| 服務訂單頁 `/orders/S5K8BH` 四步說明 | 同上 | 同上 |
| `/services#how` 四步說明 | 同上 | 維持現況（已修好），不得退步 |
| 課程結帳頁 `/checkout/course/<id>`、課程訂單頁的四步 | 390、1280 | 字面、行數和修改前相同（沒有傳 `prettyDetails`，應該完全不變） |
| 報價通知信內文（每一段） | 390、1024、1280、1440 | 每段末行至少 2 個字；特別是「報價金額：NT$ 1,234（示意金額）」390 不再只剩「額）」 |
| 已確認上課信、課程開通信、驗證信內文 | 390、1440 | 每段末行至少 2 個字，或和修改前相同（不得多出新的孤字） |

亮暗主題各量一次。紀錄：`tmp-b4/logs/steps-orphans.log`、`tmp-b4/logs/mail-orphans.log`。

**如果 `text-pretty` 之後報價信 390 仍只剩 1 個字**：不要自己改字面、不要拆字串、不要加 `&nbsp;` 或零寬字元。寫 `STOP.json`（`{"type":"spec","detail":"…量測結果…"}`）停下，由克勞德決定。

### 2.3 e2e

在 `e2e/service-order.spec.ts` 新增 1 項測試（兩個 project 共 **+2 項**）：

- `ISSUE-06：服務步驟說明使用 text-pretty`：打開確認報價頁 `/services/order/S7Q2M9` 與服務訂單頁 `/orders/S5K8BH`，斷言 `[aria-label="服務訂單 4 步驟（示意）"] li` 裡的說明 `span` 計算樣式 `text-wrap-style` 為 `pretty`（4 個都要）；再打開課程結帳頁，斷言課程四步說明**不是** `pretty`（證明沒有擴大範圍）。

並在同檔既有兩個開信的測試（`【報價通知】`、`【已確認上課】`）裡，各加一行：信件內文第一個 `p`（`bodyBlocks` 那些段落）`text-wrap-style` 為 `pretty`。不增加測試數。

不做「末行字數」的 e2e（字型和寬度一動就不穩），那部分只在量測腳本與截圖驗。

---

## 3. Q4：服務信主旨改用「仁品創課」

### 3.1 最終字面（業主 12/02 Q4 已核定）

| 信 | 寄件人 | 主旨 |
| --- | --- | --- |
| 報價通知 | 仁品創課（不變） | 【報價通知】仁品創課｜服務：<服務名稱> |
| 已確認上課 | 仁品創課（不變） | 【已確認上課】仁品創課｜<服務名稱> |
| 課程開通信 | 示範課程網（不變） | 【已開通】示範課程網｜<課名> 可以開始觀看了（不變） |
| 驗證信 | 示範課程網（不變） | 【示範課程網】請驗證您的電子郵件（不變） |

### 3.2 改動檔

**`lib/rules/service-order.ts`**：

- 第 96 行 `mail.quoteSubject(SITE_NAME_DEMO, title)` → `mail.quoteSubject(COMPANY_SHORT_NAME, title)`
- 第 108 行 `mail.confirmedSubject(SITE_NAME_DEMO, order.productTitleSnapshot)` → `mail.confirmedSubject(COMPANY_SHORT_NAME, order.productTitleSnapshot)`
- 第 2 行 import 拿掉已不用的 `SITE_NAME_DEMO`（否則 lint 會擋）。`COMPANY_SHORT_NAME` 第 3 行已經 import（來自 `lib/copy/company.ts`）。

**不得改**：`lib/copy/index.ts` 的 `SITE_NAME_DEMO`、`approvedMail.subject`、`authCopy.mail.subject`、`mailboxCopy.tips`；`lib/copy/service-order.ts` 的 `quoteSubject`／`confirmedSubject` 函式本身（它們已經吃參數）；`MockMailbox` 的 `mail.sender ?? SITE_NAME_DEMO`；`lib/copy/company.ts`。不得在元件或規則裡 import `fixtures/`。

### 3.3 測試要改的斷言（只改這些，逐條列在 SUMMARY）

| 檔案 | 現在 | 改成 |
| --- | --- | --- |
| `tests/unit/service-quote-repo.test.ts:36` | `subject: "【報價通知】示範課程網｜服務：統計諮詢"` | `subject: "【報價通知】仁品創課｜服務：統計諮詢"`；下一行加 `expect(mail?.subject).not.toContain("示範課程網");` |
| `tests/unit/payment-report-store.test.ts:58` | `subject: '【已確認上課】示範課程網｜統計諮詢'` | `subject: '【已確認上課】仁品創課｜統計諮詢'`；下一行加 `expect(mails[0]?.subject).not.toContain('示範課程網');` |
| `tests/unit/payment-report-store.test.ts:61-67`（課程開通信） | 已有 `subject: expect.stringContaining('示範課程網')`、`sender` 為 `undefined` | **不改**（它就是「課程信仍是示範課程網」的單元斷言）；另加 `expect(mail?.subject).not.toContain('仁品創課');` |
| `e2e/service-order.spec.ts:72` | 按鈕名 `"【已確認上課】示範課程網｜統計諮詢"` | `"【已確認上課】仁品創課｜統計諮詢"`（仍 `exact: true`）；並加：收件匣裡沒有任何名稱含「示範課程網」的服務信按鈕（`getByRole("button", { name: /【已確認上課】示範課程網/ })` 數量 0） |
| `e2e/service-order.spec.ts:166` | 按鈕名 `"【報價通知】示範課程網｜服務：統計諮詢"` | `"【報價通知】仁品創課｜服務：統計諮詢"`（仍 `exact: true`）；同樣加「舊主旨數量 0」 |
| `e2e/mailbox.spec.ts:14` | `getByRole('button',{name:/【已開通】/})` | 改成 `{name:/^【已開通】示範課程網｜/}`（變嚴：課程信主旨仍含示範課程網）；第 16 行寄件人斷言不動 |
| `e2e/helpers/auth.ts:48-50`（驗證信） | 已用 `authCopy.mail.subject` 精確比對、寄件人「示範課程網」 | **不改** |

測試數不變（只改斷言、加斷言）。

### 3.4 文件註記

**`docs/handoff/jpmaker-build-b3/DRAFTS.md`**：只在檔尾「## Coco 追加」節**最後加一條**，原文（E 節主旨、第 0 節等）一字不改：

> - 業主 12/02（Q4）核定：「報價通知」「已確認上課」兩封服務信的主旨站名改為「仁品創課」，即「【報價通知】仁品創課｜服務：<服務名稱>」「【已確認上課】仁品創課｜<服務名稱>」；寄件人維持「仁品創課」。課程開通信與驗證信的主旨、寄件人維持「示範課程網」。E-1、E-2 原文保留作紀錄，以本條為準。

**`docs/jpmaker-service-order-notes.md`**：檔尾加一行同義註記（規則 10「偏離記在 notes」）。

---

## 4. 字面需求

除 Q4 主旨外，本批**沒有**新字面需求：ISSUE-05 只改 class，ISSUE-06 只加 `text-pretty`。

- 待業主核定的新字面：**無**。
- 若施工中發現非改字不可（例如 2.2 的情況），寫 `STOP.json` type spec，不要自己決定。

---

## 5. 不得做的事

1. **不讀 `.env.example`、任何 `.env*`**、`~/.secrets`、`auth.json`、`.signing-key.json`、`.anonymity-strings`、`.env.collector`、`.vercel/`。不開啟、不印出、不複製、不算 sha256、不 grep 到它（見 6.3 的副本做法）。
2. **不執行** `node ci/guard-env.mjs`（G-04）、`node ci/anonymity-grep.mjs`（G-12 結構檢查）、`npm run guards`、`npm run ci`、`npm test`、`npm run e2e`（它和 `npm test` 一樣都是包裝指令；e2e 直接用 `npx playwright test`，見第 6 節）。
3. **在業主回覆 STOP.json 前，不執行** `node --test ci/__tests__/*.test.mjs`（其中 `ci/__tests__/guards.test.mjs` 的「目前 repo 結構檢查通過」會對本 repo 跑 G-12，讀 `.env.example`）。
4. 不改守門與設定：`ci/`、`eslint-rules/`、`eslint.config.mjs`、`playwright.config.ts`、`vitest.config.ts`、`next.config.ts`、`tsconfig.json`、`.github/`、`package.json`、`package-lock.json`。不改腳本讓它「讀或不讀」`.env.example`，不設環境變數繞過。
5. 不改 Q2 的核准規則（`lib/client-store/demo.ts` 的 `pendingOrder`／`simulateAdminApproval` 不動）。
6. 不改退款說明（BR-32 原文）、不動 `/me`、不改第 1～3 批已核定字面、不改 `SITE_NAME_DEMO`、課程信主旨與寄件人。
7. 不加 `skip`／`only`／`retries`、不加長 `timeout`、不改 workers。
8. 不 commit、不 push、不 merge、不 stash、不 reset、不 checkout、不部署。
9. 不刪檔（不 `rm`）。要移走用 `mv -n` 改名成 `.bak-*`；需要清理就列路徑寫進 SUMMARY 問業主。
10. 不裝套件、不升 Next.js（`SecurityFatalError` 提示要你升級時也不照做）。
11. 不跑 `env`／`printenv`／`set`；腳本與 heredoc 也不要寫 shell 的 set 選項（hook 會擋）；不印任何 token。
12. 不寫系統 `/tmp`；暫存一律在 `/workspace/jpmaker-build/tmp-b4/`（已存在的 `tmp-b4/claude-1000/` 不動）。
13. 不動 3190 的 next-server（PID 1451611）；不改 `/workspace/proto-main`；不動 `tmp-b2`、`tmp-b2r`、`tmp-b3`、`tmp-b3r`、`tmp-b3fix`、`tmp-b3fixr`、`tmp-b4r`、`docs/handoff/jpmaker-build-b2-review/.pwcache`、`docs/handoff/jpmaker-spec-tmp/**`。
14. 不連外部網路與服務；不新增套件、金流、外部網址。
15. 範圍外的檔案不改。本批允許改動的檔案只有：`components/prototype/PrototypeBanner.tsx`、`components/domain/PurchaseSteps.tsx`、`components/domain/ServiceSteps.tsx`、`components/prototype/MockMailbox.tsx`、`lib/rules/service-order.ts`、`scripts/screens-services.mjs`、`e2e/company.spec.ts`、`e2e/service-order.spec.ts`、`e2e/mailbox.spec.ts`、`tests/unit/service-quote-repo.test.ts`、`tests/unit/payment-report-store.test.ts`、`docs/handoff/jpmaker-build-b3/DRAFTS.md`（只追加）、`docs/jpmaker-service-order-notes.md`（只追加）、`docs/handoff/jpmaker-build-b4/` 底下的交接檔、`docs/handoff/PITFALLS.md`（只追加）。

**遇到下列情況寫 `docs/handoff/jpmaker-build-b4/STOP.json` 後停下**（已有 STOP.json 時，先 `mv -n` 成 `STOP.json.bak-<時間>` 再寫新的）：

- 任何步驟需要讀 `.env.example`／`.env*` → `{"type":"env-example","detail":"…"}`
- 需要業主決定、刪檔、秘密、推送／合併／部署 → `{"type":"owner","detail":"…"}`
- 卡片或規格有錯、照做會退步、需要新字面 → `{"type":"spec","detail":"…"}`

---

## 6. 驗證指令與順序

### 6.1 共同環境（每個子程序都帶）

```bash
cd /workspace/jpmaker-build
export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local NEXT_TELEMETRY_DISABLED=1 HYPERFRAMES_NO_TELEMETRY=1 TZ=Asia/Taipei
export TMPDIR=/workspace/jpmaker-build/tmp-b4
unset CLOUDFLARE_STREAM_API_TOKEN   # 只 unset 名稱，不讀、不印值
```

- `TMPDIR` 照業主指定用 `/workspace/jpmaker-build/tmp-b4`，不要改成別的路徑。這個路徑夠短，Chrome 的 SingletonSocket 不會超長。
- 原工作樹的 `eslint .` 會掃到 `tmp-b4/` 底下的 `.ts`／`.js`。`node --test` 若之後經業主同意執行，它會在 `TMPDIR` 產生刻意寫壞的測例（`tmp-b4/proto-guard-*`）：跑完立刻用 `mv -n` 移到 `tmp-b4/node_modules/.bak-guards/`，再跑 lint。自己的量測腳本一律放 `tmp-b4/node_modules/.b4/`。
- `PWTEST_CACHE_DIR=/workspace/jpmaker-build/docs/handoff/jpmaker-build-b4/.pwcache`（ESLint 會忽略 `docs/`）。
- E2E 與截圖用 **3197**（`E2E_PORT=3197`）。3190 不動。

### 6.2 順序

| # | 指令 | 在哪裡跑 | 紀錄檔（`tmp-b4/logs/`） |
| --- | --- | --- | --- |
| 0 | 建**基準副本** `tmp-b4/.base`（修改前的樹，做法同 6.3），在副本 build，起 `next start -p 3197`，跑 1.3／1.4／2.2 的「修改前」量測與色帶截圖，停掉 3197 | 基準副本 | `base-build-*.log`、`base-banner-*.jsonl`、`base-steps.log` |
| 1 | 施工（第 1～3 節） | 原工作樹 | — |
| 2 | `node ci/guard-deps.mjs` | 原工作樹 | `guard-deps.log` |
| 3 | `node ci/guard-build-env.mjs` | 原工作樹 | `guard-build-env.log` |
| 4 | `npm run contrast` | 原工作樹 | `contrast.log` |
| 5 | `npx eslint . --max-warnings=0`（＝`npm run lint`） | 原工作樹 | `lint.log` |
| 6 | `npx vitest run` | 原工作樹 | `vitest.log` |
| 7 | **等業主回覆 STOP.json 後**才跑 `node --test ci/__tests__/*.test.mjs`（或業主指定的替代做法） | 原工作樹 | `node.log` |
| 8 | 建**施工副本** `tmp-b4/.build`（6.3），sha256 比對 | 施工副本 | `copy-identity.log`、`source.sha256` |
| 9 | `npx next typegen && npx tsc --noEmit`（＝`npm run typecheck`） | 施工副本 | `copy-typecheck.log` |
| 10 | `npx next build`（＝`npm run build`，`prebuild` 的 `guard-build-env` 已在第 3 步跑過；用 `npm run build` 也可以） | 施工副本 | `copy-build-1.log`（若需要再加 `-2`） |
| 11 | `E2E_PORT=3197 npx playwright test`（兩個 project 全跑） | 施工副本 | `copy-e2e.log` |
| 12 | 起 `npx next start -H 127.0.0.1 -p 3197`，跑 1.3／1.4／2.2 的「修改後」量測、ACCEPTANCE 第 4 節截圖、`SCREEN_SCOPE=services SCREEN_OUT_DIR=docs/handoff/jpmaker-build-b4/screenshots/services BASE_URL=http://127.0.0.1:3197 node scripts/screens.mjs`（**一定要帶 `SCREEN_OUT_DIR`**，不帶會覆寫第 3 批的截圖） | 施工副本 | `after-*.jsonl`、`screens-services.log` |
| 13 | 停掉自己開的 3197（先確認該 PID 的 cwd 是副本，連 next-server 子程序一起停） | — | `server-3197.log` |
| 14 | 收尾：副本 `mv -n` 到 `tmp-b4/node_modules/.bak-build`、`.bak-base`；原樹再跑一次 lint | 原工作樹 | `lint-after.log` |

- **build 第一次若出現 `SecurityFatalError`**：原樣重跑同一個指令**一次**，不升級、不改設定；第二次仍失敗就寫 STOP.json（type owner）。
- 任一步 exit 非 0：記下、不改測試讓它變綠；可以為了分類原因原樣重跑一次，兩次結果都記。
- 不用 `npm run e2e`：它會先跑 `scripts/ensure-build.mjs`，在副本裡沒有必要；直接 `npx playwright test`。

### 6.3 副本做法（不碰 `.env*`）

1. 檔案清單：`git ls-files -co --exclude-standard`，**排除**：`tmp-*`、`docs/handoff/`、以及**檔名以 `.env` 開頭的任何檔**、`.anonymity-strings`、`.signing-key.json`、`auth.json`、`.vercel*`。清單寫到 `tmp-b4/filelist.txt`；寫完後用 `grep -c '\(^\|/\)\.env'` 確認為 0 並記錄。
2. 照清單複製到副本（保留目錄），`node_modules` 用硬連結（`cp -al`）。
3. sha256：只對清單內的檔案、在原樹與副本各算一次，比對**不同數必須 0**，記錄檔案總數。
4. 副本沒有 `.env.example` 是刻意的。build、typecheck、e2e 都不需要它（見 `ENV-EXAMPLE-INVENTORY.md`）。如果任何步驟因為副本缺 `.env.example` 失敗，**不要補上**，寫 STOP.json（type env-example）。

### 6.4 預期數字（基準＝第 3 批小修審查 `jpmaker-build-b3fix-review/SUMMARY.md` 第 3 節）

| 項目 | 基準 | 本批預期 | 說明 |
| --- | ---: | ---: | --- |
| Vitest | 463 | **463** | 只改／加斷言，不加測試 |
| node --test | 91 | 等業主決定 | 見 STOP.json |
| G-04、G-12 結構檢查、`npm run guards` | 198 組 | **未執行：等業主決定** | Q1 |
| guard-deps、guard-build-env | 通過 | exit 0 | — |
| contrast（G-10） | 含在 guards 內 | exit 0，組數照實記錄 | 單獨跑時的組數和 guards 合計不同是正常的，照實寫 |
| lint、typecheck | 通過 | exit 0 | — |
| E2E | 290 通過／4 略過 | **296 通過／4 略過** | +4（ISSUE-05，2 主題 × 2 project）＋2（ISSUE-06，1 × 2 project） |

數字和預期不同時：逐項說明原因；少了或略過變多就是不通過，除非本卡寫明。

---

## 7. 交接（寫在 `docs/handoff/jpmaker-build-b4/`）

- `PROGRESS.md`：時間（台北）＋做了什麼，簡短。
- `SUMMARY.md`：第一行 `READY_FOR_REVIEW` 或 `STOP`。內容：改了哪些檔（每檔一句）；第 6.4 表的實際數字與紀錄檔路徑；1.3／1.4／2.2 量測摘要（修改前後對照）；改了哪些斷言（逐條）；G-04、G-12、`npm run guards`、`npm run ci` 標「未執行：等業主決定」；node --test 依業主回覆標記；未驗證項目；需要業主用手機或平板確認的事。
- `screenshots/`：ACCEPTANCE.md 第 4 節列的檔名。
- 踩坑追加到 `docs/handoff/PITFALLS.md`。
- 做完寫空檔 `DONE`。
