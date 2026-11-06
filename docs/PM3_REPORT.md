# PM3 執行報告

執行者：Coco（Codex）。日期：2026-11-05～2026-11-06。T8 最終驗收完成：CI exit 0（Vitest 426、守門29、E2E232 passed／4 skipped）、新 spec 三次重複156 passed、兩尺寸鍵盤通過、16張截圖保留。依 §5.8 提交後只一般推送 phase/pm3-upload，最終 hash 與推送實際結果記於 docs/handoff/PM3c/RESULT。Q1～Q11 全 ★A，業主已確認。以下舊輪次紀錄保留，最新驗收以文末 T8 最終驗收結果為準。

## 開工基準

| 指令 | 實際結果 |
| --- | --- |
| `cd /workspace/ai-teaching-prototype` | 工具工作目錄為此路徑 |
| `git branch --show-current` | `phase/pm2-auth` |
| `git rev-parse HEAD` | `0429f43d5e6846ab855928e82610c2e12436a73c` |
| `git status --short | grep -v '^??'` | 無輸出；grep exit 1 表示無符合行，已追蹤檔無修改 |
| `git fetch origin` | 未執行；必讀發現規格矛盾，依 §10.1 第 4 項停工 |
| `git rev-parse --short origin/phase/pm2-auth` | 未執行；未確認遠端基準 |
| `git switch -c phase/pm3-upload 0429f43d5e6846ab855928e82610c2e12436a73c` | 未執行；未建立施工分支 |

T0 基準 CI 未執行；Vitest、守門、E2E 通過／略過數均未取得。未執行 lint、typecheck、npm test、build、E2E、screens 或任何 CI；不得視為通過。

## 已讀文件與只讀範本

- `docs/plan/PM3_plan.md` 全文（含 §0、§2、§3.2、§4、§5、§6.3、§10）。
- `AGENTS.md`。
- `node_modules/next/dist/docs/01-app/01-getting-started/05-server-and-client-components.md`。
- `node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/page.md`。
- `node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/not-found.md`。
- `components/prototype/DemoPanel.tsx`。
- `components/domain/FormErrorSummary.tsx`。
- `tests/unit/client-store-seed.test.ts`。
- `e2e/demo-panel.spec.ts`。

本機文件確認 client 邊界、server 元件作為 props、Promise params 與 notFound 慣例；尚未編寫程式。

## 各卡狀態

| 卡 | 狀態 | commit hash | 測試數字 | 偏離 |
| --- | --- | --- | --- | --- |
| T0 | 未完成，依 §10.1 第 4 項停工 | 無（T0 不 commit） | 產品測試未執行；靜態規格字串檢查命中 1 處 | 無自行變更規格；基準流程因停工未完成 |
| T1～T8 | 未開始 | 無 | 未執行 | 未施工 |

## 業主決定

Q1～Q11：全部 ★A，業主已確認（2026-11-05 14:52 台北時間）。Q9＝A：完成後只一般推送 `phase/pm3-upload`。本次停工未推送。

## 驗收與延後項目

A1～A16 均未驗證；本次未修改應用程式或測試。PM3 16 張截圖、主持人手冊、鍵盤紀錄與交付 RESULT 尚未產生。報讀器：未驗證，延後至 PC-5 實機到位。

## 停工紀錄

- type：`spec`；card：`T0`。
- step：開工必讀／規格一致性檢查。

§4.6.1 要求表單顯示 reportCopy.ackLabel，§4.12 要求逐字使用的 ackLabel 含「已收到您的付款截圖」；§4.6.4 的失敗與回應中斷流程保留表單，E-P3U-05 並要求勾選保留。但 §4.7.1 第 3 條、§6.2 E-P3U-05／06 的 mainText 斷言及 A4 禁止同一畫面出現「已收到您的付款截圖」。依指定文案與 DOM 無法同時滿足。

原文證據：

```text
586:    - `"interrupted"`：`record = { …(同 success), confirmPending: true }`；`saveReport` 成功 → `clearReportDraft`、`setInterrupted(true)`、聚焦 `report-interrupted`；失敗 → `setSaveFailed(true)`。**不呼叫 `onSubmitted`**。結束。
596: 3. 失敗、回應中斷、無法記錄三種情況，畫面**不得**出現「成功」「已送出」「已付款」「已核准」「已收到您的付款截圖」任何字樣；並且明說「沒有看到綠色通知＝報名尚未完成，請重新填寫」。
796:   ackLabel: "我知道了：送出後，這一頁會出現綠色的「已收到您的付款截圖與轉帳資料」通知，看到通知才算完成報名；如果沒有看到通知，代表報名尚未完成，必須重新填寫並上傳截圖。",
949: | E-P3U-05 失敗 | `setNextResult("fail")` → `fillValid` → 送出 → `evidence-error` 含「截圖沒有上傳完成」與 `contact.demo@example.com`；`#report-evidence` 聚焦；`mainText` 不符 `/成功\|已送出\|已收到您的付款截圖/`；日期、金額、後五碼值保留、`report-ack` 仍勾選；`report-success` 0；report 鍵為 null；next-upload-result 鍵為 null；再 `uploadPng` → 送出 → `report-success` 可見 |
950: | E-P3U-06 回應中斷 | `setNextResult("interrupted")` → `fillValid` → 送出 → `report-interrupted` 可見且聚焦區內含 `report-reload`；`report-success` 0；`mainText` 不符 `/成功\|已送出\|已收到您的付款截圖/`；再按一次送出 → 仍只有 `report-interrupted`，report 鍵的 `version` 為 1；點 `report-reload` → `order-confirming` 可見 → `report-success` 與 `report-confirmed` 可見；再 `reload` → `report-success` 可見、`report-confirmed` 0 |
1019: | A4 | 失敗：無通知、無「成功」「已送出」「已收到您的付款截圖」；訊息含重選指示與聯絡信箱；其他欄位與勾選保留 | E2E E-P3U-05 | O3、003 AC-05、AC-06 |
```

靜態檢查：以 `成功|已送出|已收到您的付款截圖` 比對規格中的 ackLabel，命中「已收到您的付款截圖」。這是規格字串檢查，並非 E2E 失敗結果。

日誌：`/tmp/pm3-spec-conflict.log`。完整交接：`docs/handoff/PM3/STOP.json`（type=spec，含 detail 與 §10.2 所需欄位；不提交）。

建議：請規劃者先統一 ackLabel 與失敗／中斷畫面的禁字條件，再依修訂規格恢復施工。未擅改文案、隱藏必勾欄位或縮小測試斷言。

已提交 commit 清單：無。未提交新增：本報告與 STOP.json；既有未追蹤檔保留。未修改已追蹤檔，未 fetch、未建分支、未推送、未建立 RESULT。等待規格修訂，不繼續後續卡。


## 停工紀錄（PM3fix 恢復後，本次最新）

已讀修訂後 `docs/plan/PM3_plan.md` 全文；先前 ackLabel 衝突已修正，本次不再以該項停工。指定三份 Next 本機文件及四個只讀範本均已讀，檔名見上方「已讀文件與只讀範本」。Next 文件與 server slot、Promise params、notFound 的規格可對應。本次在必讀階段發現下列另一項矛盾，依 §10.1 第 4 項停止，未開始 T1。

### 卡片順序與必填 props 的衝突

- §4.6（規格第 527～534 行）要求 `ReportPaymentForm` 必填 `mode`、`identity`、`order`、`now`、`contactEmail`、`prefill`、`previous`、`onSubmitted`。
- 現有 `app/(public)/orders/[code]/page.tsx:79` 呼叫仍為 `<ReportPaymentForm />`，未傳任何 props。
- §2.2 與 §5：T4 整檔改寫表單；T5 才改寫 caller 頁面與新增 OrderLive。每卡需先通過 lint／typecheck／單元測試才可提交，不可跳卡。因此依序完成 T4 時，尚未修改的頁面會因缺少 8 個必填 props 無法通過 typecheck；不能自行提前施工 T5、改成可選 props 或加未規定的相容分支。

### 唯讀證據與測試數字

以既有 TypeScript compiler API，只在記憶體 compiler host 中用 §4.6 的必填介面替代舊表單匯出；未將虛擬來源寫入 repo。尚未建立的 ReportRecord 在此檢查以 unknown 佔位，不影響缺少 props 的診斷。訂單頁取得 1 條診斷：

```text
app/(public)/orders/[code]/page.tsx:79:12 TS2740: Type '{}' is missing the following properties from type '{ mode: "new" | "correction"; identity: ProtoIdentity; order: OrderDTO; now: string; contactEmail: string; prefill: { paidOn: string; amount: string; last5: string; } | null; previous: { ...; } | null; onSubmitted: (record: unknown) => void; }': mode, identity, order, now, and 4 more.
```

這是虛擬介面檢查，**不是實際 `npm run typecheck` 或產品測試結果**。日誌：`/tmp/pm3-t4-contract.log`。本次 lint、typecheck、npm test、build、E2E、CI、screens 均未執行，沒有可宣稱通過的產品測試數字。

### 本次開工基準與卡片狀態

| 指令／項目 | 本次結果 |
| --- | --- |
| 工作目錄 | `/workspace/ai-teaching-prototype` |
| `git branch --show-current` | `phase/pm2-auth` |
| `git rev-parse HEAD` | `0429f43d5e6846ab855928e82610c2e12436a73c` |
| `git status --short` | 只有既有未追蹤檔 |
| `git status --short \| grep -v '^??'` | 無輸出 |
| `git diff --stat` | 無輸出 |
| `git fetch origin` | 未執行；必讀發現矛盾後停工 |
| `git rev-parse --short origin/phase/pm2-auth` | 未執行，遠端基準尚未核對 |
| `git switch -c phase/pm3-upload …` | 未執行 |
| T0 | 未完成；commit 無（T0 不提交）；產品測試未執行；未自行偏離規格 |
| T1～T8 | 未開始；無 commit；無測試結果 |

Q1～Q11：全選 ★A，**業主已確認**（2026-11-05 14:52 台北時間）；Q9 一般推送已授權，本次因停工未執行。

A1～A16：均尚未驗證。最終 CI 數字、16 張 PM3 截圖、主持人手冊與鍵盤操作紀錄尚未產生。報讀器：未驗證，延後至 PC-5 實機到位。

### STOP 交接

- type：`spec`；card：`T0`；step：開工必讀／T4 與 T5 介面及逐卡檢查一致性。
- numbers：唯讀虛擬介面檢查：訂單頁 TS2740 1 條。lint/typecheck/npm test/build/E2E/CI 均未執行，產品測試通過數未取得。
- suggestion：請規劃者修訂 T4／T5 卡片邊界，例如合併兩卡，或明訂可通過 T4 檢查的相容介面與移除時點；執行者未自行採用任一方案。
- state：本次無提交；HEAD=0429f43d5e6846ab855928e82610c2e12436a73c，仍在 phase/pm2-auth；已追蹤檔無修改；本次只更新既有未追蹤 docs/PM3_REPORT.md，新增兩份不提交的 STOP.json 與 /tmp/pm3-t4-contract.log；未 fetch、未建分支、未推送。既有未追蹤檔全部保留；既有 RESULT/DONE 非本次產物，本次未建立 RESULT。

已寫 `docs/handoff/PM3/STOP.json`（§10.2 完整欄位）與 `docs/handoff/PM3b/STOP.json`（自動交接 type=spec、detail）。兩者均不提交。本次未建立 RESULT。等待規劃者修訂卡片，不繼續、不推送。


## 本次重開：自動修正 1（最新紀錄）

已讀修訂後 PM3_plan.md 全文與 docs/handoff/PM3b/claude_0.log。T4／T5 提交邊界已由 §5.2 修正，本次不以該項停工。使用 using-superpowers、executing-plans 檢查流程；以使用者指定唯一規格、逐卡順序、禁止並行與禁止新增範圍外檔案為準，未新增其他施工計畫或工作目錄。

### T0 開工基準（逐條實跑）

| 指令 | 實際結果 |
| --- | --- |
| cd /workspace/ai-teaching-prototype | 工具 cwd 為此路徑 |
| git branch --show-current | phase/pm2-auth |
| git rev-parse HEAD | 0429f43d5e6846ab855928e82610c2e12436a73c |
| git status --short \| grep -v '^??' | 無輸出（grep exit 1；已追蹤檔無修改） |
| git fetch origin | exit 0，無輸出 |
| git rev-parse --short origin/phase/pm2-auth | 0429f43 |
| git switch -c phase/pm3-upload 0429f43d5e6846ab855928e82610c2e12436a73c | exit 0；Switched to a new branch 'phase/pm3-upload' |

§2.2 所列 12 個修改檔均已確認存在。指定三份本機 Next 文件本次均重新讀取：

- node_modules/next/dist/docs/01-app/01-getting-started/05-server-and-client-components.md
- node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/page.md
- node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/not-found.md

已重新讀 AGENTS.md、DemoPanel.tsx、FormErrorSummary.tsx、client-store-seed.test.ts、demo-panel.spec.ts 四個只讀範本。文件可對應 server slot、client 邊界、Promise params 與 notFound，未發現 Next API 差異。

### T0 基準 CI 與卡片結果

實跑命令：

`(unset CLOUDFLARE_STREAM_API_TOKEN; E2E_PORT=3190 npm run ci) > /tmp/pm3-t0-ci.log 2>&1`

EXIT=0；一次完成，無重跑。lint、typecheck、npm test、guards、build、E2E 均完成。

- Vitest：18 files passed；334 tests passed。
- Node 守門單元測試：29 pass、0 fail、0 skip。
- 守門檢查：全部 exit 0；contrast 198 組，非預期不通過 0、預期不通過 3、token 不一致 0。
- E2E：180 passed、4 skipped（1.4m）。
- T0：基準檢查與報告草稿完成；commit 無（T0 不提交）；無自行偏離規格。
- T1～T8：未開始，無提交。T4／T5 預定依自動修正 1 合併提交，本次尚未施工。

Q1～Q11：全選 ★A，業主已確認；Q9 一般推送已授權，惟本次依停工規則未推送。A1～A16 PM3 新功能尚未驗證；上列為原分支基準結果，不能視為 PM3 驗收完成。報讀器：未驗證，延後至 PC-5 實機到位。

### 停工紀錄（本次最新：T6 status 契約衝突）

T0 重開完成基準 CI 後，比對發現 T6 的 §4.11 與不可修改的既有測試衝突：規格要求在 Drawer 新增常駐 <p role="status" data-testid="demo-upload-result-status">，同時保留原有核准 <p role="status">；e2e/demo-panel.spec.ts:26 用 page.getByRole('dialog').getByRole('status') 單一元素斷言。以 Playwright 對規定 DOM 做唯讀契約驗證，status count=2，原斷言拋出 strict mode violation。§2.3、§6.3 禁止修改此既有測試，§4.11 禁止動其他面板區塊。未修改產品程式，未將此契約驗證宣稱為產品 E2E 失敗。

證據：

- PM3_plan.md:713（§4.11）：要求新增常駐 role=status 段落。
- components/prototype/DemoPanel.tsx：原有核准區塊亦包含 role=status 段落；§4.11 要求其他區塊不動。
- e2e/demo-panel.spec.ts:26：dialog 內 getByRole('status') 未限定目標，toHaveText 要求單一元素。
- §2.3 與 §6.3：此測試不在兩段唯一允許替換內，不可修改。

以 Playwright／系統 Chrome 對最小規定 DOM 做獨立驗證，不連任何服務、不改產品或測試，取得 status count=2 與以下原錯誤：

```text
唯讀 DOM 契約驗證：§4.11 指定的新狀態段落＋DemoPanel 原有核准狀態段落；未修改或執行產品 E2E。
dialog status count = 2
Error: expect(locator).toHaveText(expected) failed

Locator: getByRole('dialog').getByRole('status')
Expected: "已模擬核准，課程已開通。"
Error: strict mode violation: getByRole('dialog').getByRole('status') resolved to 2 elements:
    1) <p role="status" data-testid="demo-upload-result-status"></p> aka getByTestId('demo-upload-result-status')
    2) <p role="status">已模擬核准，課程已開通。</p> aka getByText('已模擬核准，課程已開通。')

Call log:
  - Expect "toHaveText" getByRole('dialog').getByRole('status') with timeout 1000ms
  - waiting for getByRole('dialog').getByRole('status')
```

此為唯讀 DOM 契約驗證，不是修改產品後的 E2E 執行；既有基準 E2E 實際全過。

- type：spec；card：T0；step：基準 CI 完成後／T6 示範面板指定 DOM 與既有測試契約比對。
- logs：/tmp/pm3-panel-status-contract.log、/tmp/pm3-t0-ci.log。
- suggestion：請規劃者明訂可消除重複 status 定位的修訂，例如允許精準替換 demo-panel.spec.ts:26 的 locator，或調整 §4.11 新狀態段落的渲染規格；須保留核准驗證與可及性要求。執行者未自行採用任一方案。重新開工須明訂沿用目前 phase/pm3-upload 的 T0 基準，不重建同名分支。
- state：已 fetch origin 並確認 origin/phase/pm2-auth=0429f43；已由指定基準建立 phase/pm3-upload，HEAD=0429f43d5e6846ab855928e82610c2e12436a73c；無新提交，已追蹤檔無修改。T1～T8 未開始。只更新未追蹤 docs/PM3_REPORT.md、輪替 PM3/STOP.json 為 stop_2.json、寫兩份不提交 STOP.json 及 /tmp/pm3-* 日誌。未推送、未建立本次 RESULT；既有 RESULT/DONE 保留。
- 已將舊 PM3/STOP.json 改名為 docs/handoff/PM3/stop_2.json，新增 docs/handoff/PM3/STOP.json（完整欄位）與 docs/handoff/PM3b/STOP.json（自動交接 type=spec、detail）。均不提交。

未自行改變指定 DOM、測試 locator、ARIA 角色或渲染時機。等待規劃者修訂，不繼續、不推送。

## 自動修正 2 恢復（本輪最新）

依修訂後 §5.3 恢復，保留上次紀錄；上述停工已由規劃者修正。本輪已重新讀 PM3_plan.md 全文、AGENTS.md、指定三份 Next 文件與四個只讀範本，API 與規格可對應。

| 恢復指令 | 實際輸出 |
| --- | --- |
| cd /workspace/ai-teaching-prototype | cwd 相符 |
| git branch --show-current | phase/pm3-upload |
| git rev-parse HEAD | 0429f43d5e6846ab855928e82610c2e12436a73c |
| git status --short \| grep -v '^??' | 無輸出 |
| git log --oneline 0429f43..HEAD \| wc -l | 0 |
| git fetch origin | exit 0 |
| git rev-parse --short origin/phase/pm2-auth | 0429f43 |

T0 視為完成，無 commit；依 §5.3 沿用 T0 基準：CI exit 0、Vitest 334 通過、守門 29 通過、E2E 180 通過／4 略過（/tmp/pm3-t0-ci.log），本輪沒有重跑基準 CI。無偏離。Q1～Q11 全 ★A：業主已確認。從 T1 開始；T4／T5 依 §5.2 合併提交。

### T1 完成

commit：ce7137a（feat(pm3): T1 order detail data, payment rules and copy）。lint／typecheck／npm test exit 0；Vitest 20 files、411 tests 通過；守門 29 通過、0 失敗。日誌 /tmp/pm3-t1-check.log。舊文案 grep 0 筆，git diff --check 無輸出。初次 typecheck 的新程式陣列索引型別錯誤已修正並重跑通過；無既有測試失敗、無規格偏離。

### T2 完成

commit：2e53321（feat(pm3): T2 verified report storage and drafts）。lint／typecheck／npm test exit 0；Vitest 21 files、426 tests 通過；守門 29 通過、0 失敗。日誌 /tmp/pm3-t2-check.log。git diff --check 無輸出。無偏離。

### T3 完成

commit：ec6fa1c（feat(pm3): T3 transfer, organizer, invoice and order status views）。lint／typecheck／npm test exit 0；Vitest 21 files、426 tests 通過；守門 29 通過、0 失敗。日誌 /tmp/pm3-t3-check.log。git diff --check 無輸出；依 T3 尚未接頁面，不跑 E2E。無偏離。


## 停工紀錄（自動修正 2 恢復後，本輪最新）

卡：T3 已完成、T4 尚未開始。type：spec。T1～T3 commit：ce7137a、2e53321、ec6fa1c。HEAD：ec6fa1cf0885c209d97567c0b4483bb4c1fc51a9.

### T6／E-P3U-10 面板核准缺少 pending 刷新

T1～T3 已完成；接續前發現 §4.11 與 §6.2 E-P3U-10／A14 的面板核准流程缺少必要狀態刷新。DemoPanel.tsx:15 只在 [identity,seed] effect 讀 pendingOrder；:22 以 !pending 停用核准鈕，沒有 store 事件訂閱。依 §4.3 saveReport 寫 submitted 訂單會發出 proto-store-change，但 pending 不更新；§4.11 新 open effect 只規定讀 uploadChoice，且要求其他區塊不動。隔離瀏覽器契約驗證：m_wang 初始 disabled=true；寫入 demo-K7Q2M9（userId=u_m_wang,status=submitted）並派發事件後，重開面板仍 disabled=true、沒有待核准的訂單=true；toBeEnabled 得到 Expected enabled / Received disabled。無法按 E-P3U-10 直接開面板核准，需規劃者明訂 pending 刷新方式與允許修改範圍。這是既有面板與指定 storage 寫入的隔離契約驗證；尚未實作或執行 PM3 上傳 E2E，未修改面板或既有測試。

原文與來源：

- components/prototype/DemoPanel.tsx:15：`useEffect(()=>{ensureSeeded(identity,seed);const hasPending=Boolean(pendingOrder(identity));Promise.resolve().then(()=>{setPending(hasPending);setReady(true);});},[identity,seed]);`
- :16 的 approve 只有按下後才重算 pending；:22 的核准按鈕 `disabled={!ready||!pending}`。全檔沒有 proto-store-change 或 storage 訂閱。
- lib/client-store/index.ts:38～40：writeJSON 寫入後派發 proto-store-change；T2 saveReport 依 §4.3 經此方法 upsert submitted 訂單。
- app/layout.tsx:78：面板在 layout 掛載。§4.4 的 OrderLive onSubmitted 僅更新 island 本身 state，沒有頁面重新整理。
- §4.11：新 open effect 讀下一次上傳結果、只新增指定區塊且不動其他區塊。§6.2 E-P3U-10：成功回報後直接開面板按核准，之後才 reload；A14 要求此銜接。

隔離瀏覽器驗證原輸出（非產品 E2E）：

```text
ISOLATED CONTRACT PROBE: existing DemoPanel + specified PM3 orders write/event; upload UI not implemented or tested.
initial approval button disabled = true
orders after specified write = [{"id":"demo-K7Q2M9","userId":"u_m_wang","status":"submitted"}]
approval button disabled after reopen = true
no-pending message visible = true
CONTRACT MISMATCH:
expect(locator).toBeEnabled() failed

Locator:  getByRole('button', { name: '模擬管理員已核准', exact: true })
Expected: enabled
Received: disabled
Timeout:  1500ms

Call log:
  - Expect "toBeEnabled" getByRole('button', { name: '模擬管理員已核准', exact: true }) with timeout 1500ms
  - waiting for getByRole('button', { name: '模擬管理員已核准', exact: true })
    16 × locator resolved to <button disabled type="button" class="inline-flex items-center justify-center gap-2 rounded-md border font-bold leading-[1.4] no-underline transition-colors duration-150 ease-standard cursor-pointer disabled:cursor-not-allowed disabled:border-line disabled:bg-input disabled:text-fg-disabled disabled:shadow-none border-transparent bg-cta text-on-cta shadow-glow hover:bg-cta-hover active:bg-cta-active min-h-tap-lg px-5 py-2.5 text-base">模擬管理員已核准</button>
       - unexpected value "disabled"
```

這次先 npm run build，exit 0，未遇安全版本提醒；確認 3190 空閒後啟動本輪 next start，僅在本機隔離 browser context 寫入測試訂單與事件，無外部服務。程序 session 3360 已由本輪 Ctrl+C 關閉（exit 130）。未修改 DemoPanel、既有測試或 T4～T8 產品程式；未放寬核准驗證。

logs：/tmp/pm3-panel-refresh-contract.log、/tmp/pm3-panel-refresh-contract.mjs、/tmp/pm3-panel-refresh-build.log。各卡檢查日誌見 T1～T3 段。最新已跑產品測試為 Vitest 426 通過、守門 29 通過；lint/typecheck/test exit 0。**本輪未跑產品 E2E、全套最終 CI、repeat、screens 或鍵盤冒煙，不宣稱通過。** A1～A16 整體尚未完成；Q1～Q11 全 ★A 業主已確認；報讀器未驗證，延後至 PC-5 實機到位。

建議：請規劃者明訂 T6 開面板時刷新 pending，或訂閱既有 store 事件，並修訂 §4.11 的修改邊界；恢復規則需接受已完成的三個提交。執行者未自行選擇或施工。T4～T8 等待修訂，不繼續、不推送。

已將舊 PM3/STOP.json 輪替為 docs/handoff/PM3/stop_3.json，寫入 docs/handoff/PM3/STOP.json（完整欄位）與 docs/handoff/PM3b/STOP.json（type=spec、detail）；均不提交。docs/PM3_REPORT.md 保持待 T8 提交。已追蹤檔無未提交修改；既有未追蹤檔全部保留。未建立本輪 RESULT、未推送。


## 自動修正 3 恢復（本輪最新）

先前「T6／E-P3U-10 面板核准缺少 pending 刷新」停工紀錄：已由自動修正 3 處理。本輪已讀修訂後 PM3_plan.md 全文、AGENTS.md、指定三份 Next 本機文件及四個只讀範本，並讀 docs/handoff/PM3b/claude_2.log 末段。Next 文件與規格可對應，沒有 API 差異。

| 恢復指令 | 實際輸出 |
| --- | --- |
| cd /workspace/ai-teaching-prototype | cwd 相符 |
| git branch --show-current | phase/pm3-upload |
| git rev-parse --short HEAD | ec6fa1c |
| git status --short \| grep -v '^??' | 無輸出 |
| git log --oneline 0429f43..HEAD | ec6fa1c T3、2e53321 T2、ce7137a T1，恰好 3 行 |
| git rev-parse --verify -q origin/phase/pm3-upload | 無輸出，exit 1，尚無本機遠端追蹤 ref |

接受 T1～T3 既有提交，T0～T3 視為完成，沿用 T0 基準（CI exit 0、Vitest 334、守門 29、E2E 180 通過／4 略過）與上列 T1～T3 數字，不重跑基準 CI。Q1～Q11 全 ★A：業主已確認。/tmp/pm3-panel-refresh-contract.mjs 存在。依 §5.2 從 T4 繼續，T4 不單獨提交，併入 T5 commit。

### T4 完成（依自動修正 1 不單獨提交，併入 T5 commit）

LINT_EXIT=0、TEST_EXIT=0；Vitest 21 files、426 tests 通過，守門 29 通過／0 失敗。TC_EXIT=2；error TS 共 1 條、指定 page.tsx(79,12) TS2740 共 1 條，缺 mode、identity、order、now 等必填 props；與 §5.2 完全相符。禁止檔案讀取 API grep 0 筆、disabled= grep 0 筆。日誌：/tmp/pm3-t4-lint.log、/tmp/pm3-t4-test.log、/tmp/pm3-t4-typecheck.log。T4 未 git add、未 commit。無自行偏離。


### T5 未完成（停工，T4＋T5 未提交）

先以 sed -n 確認 checkout.spec.ts 88～90 行、course.spec.ts 172～181 行原文；僅依 §6.3 替換指定兩段，git diff 已核對。OrderLive、page 接線完成後，npm run lint && npm run typecheck && npm test exit 0；Vitest 21 files、426 tests 通過，守門 29 通過／0 失敗。npm run build exit 0，一次完成（/tmp/pm3-t5-build.log）。git diff --check 無輸出。

實跑指定命令：

`(unset CLOUDFLARE_STREAM_API_TOKEN; E2E_PORT=3190 npm run e2e -- e2e/checkout.spec.ts e2e/course.spec.ts e2e/a11y.spec.ts e2e/no-network.spec.ts e2e/anonymity.spec.ts e2e/noindex.spec.ts) > /tmp/pm3-t5-e2e.log 2>&1`

E2E_EXIT=1：63 passed、7 failed、4 skipped（1.5m）。此結果未達卡片完成條件。commit：無，依 §5.2 T4＋T5 未提交。沒有自行更改規格或既有測試其他區段；失敗後依規格停工。390px 寬度、§5.1 成功與八狀態冒煙尚未執行，不能宣稱通過；暫存腳本 /tmp/pm3-t5-smoke.mjs 僅建立。

## 停工紀錄（自動修正 3 恢復後，本輪最新）

- type：test；card：T5。
- step：完成 lint/typecheck/npm test/build 後，執行規定六個既有 E2E spec。
- 依據：§10.1 第 3 項既有測試失敗須停下；本次為 T5 指定 E2E，非全套 CI，因此不適用「全套 CI 首次逾時、受測程式相同時重跑一次」例外。本輪未自行重跑或修正。

原文錯誤：

```text
E2E_EXIT=1; 7 failed, 4 skipped, 63 passed (1.5m).
[mobile-390] e2e/a11y.spec.ts:9:3 dark: Test timeout of 30000ms exceeded.
[mobile-390] e2e/a11y.spec.ts:9:3 light: Error: page.evaluate: Test timeout of 30000ms exceeded.
[mobile-390] e2e/checkout.spec.ts:93:1 E-P1-27: Test timeout of 30000ms exceeded; getByTestId('checkout-form') Expected: "true" / Received: "false".
[mobile-390] e2e/checkout.spec.ts:101:1 E-P1-34: Test timeout of 30000ms exceeded while setting up "page".
[mobile-390] e2e/no-network.spec.ts:22:1: Test timeout of 30000ms exceeded; Error: page.goto: net::ERR_ABORTED; maybe frame was detached? at page.goto("/admin", { waitUntil: "networkidle" }).
[mobile-390] and [desktop-1280] e2e/course.spec.ts:179: Error: expect(locator).toHaveValue(expected) failed; Locator: getByLabel('您轉出帳號的後五碼'); Expected: "12345"; Received: ""; Timeout: 5000ms.
```

5 個 §6.3 替換段以外的既有案例逾時，另 2 個在允許替換的 course.spec.ts 區段中未通過後五碼值斷言；未修改既有測試以迴避錯誤。未據此判定已通過 axe，亦未宣稱找到或解決根因。

相關測試數字：T4 lint=0、npm test=0（Vitest 426，守門29）；typecheck=2，只有指定 page.tsx(79,12) TS2740 1條。T5 lint/typecheck/npm test=0（Vitest21 files/426 tests，守門29/0失敗）；build=0；指定E2E exit1：63通過、7失敗、4略過。尚無本輪最終CI或新PM3 E2E結果。

建議：請規劃者確認既有測試逾時後的恢復／重跑範圍，以及 §4.6.1 錯誤陣列變更即聚焦摘要與 §4.6.2 任一欄變更清除該欄錯誤、§6.3 pressSequentially 輸入契約的處理；本輪未自行修正、未重跑。

狀態：已提交 T1 ce7137a、T2 2e53321、T3 ec6fa1c；HEAD=ec6fa1cf0885c209d97567c0b4483bb4c1fc51a9，phase/pm3-upload。T4 完成規定檢查、依 §5.2 不單獨提交。T5 尚未完成：未提交修改 components/domain/ReportPaymentForm.tsx、app/(public)/orders/[code]/page.tsx、e2e/checkout.spec.ts、e2e/course.spec.ts；未追蹤新增 components/domain/EvidenceUpload.tsx、components/domain/OrderLive.tsx；更新未追蹤 docs/PM3_REPORT.md。T5 冒煙腳本僅建立於 /tmp/pm3-t5-smoke.mjs，未執行。T6～T8 未開始。未推送、未建立本輪 RESULT，既有未追蹤檔保留。

已將既有 PM3/STOP.json 輪替為 docs/handoff/PM3/stop_4.json，寫 docs/handoff/PM3/STOP.json（§10.2 完整欄位）與 docs/handoff/PM3b/STOP.json（自動交接 type=spec、detail），均不提交。A1～A16 未完成最終驗收；T7／T8 CI、repeat、16 張截圖、主持人手冊與鍵盤紀錄未執行。報讀器：未驗證，延後至 PC-5 實機到位。Q1～Q11 全 ★A，業主已確認。等待規劃者處理，不繼續、不推送。

## 自動修正 4 恢復（PM3fix2，本輪最新）

先前 T5 停工紀錄已由自動修正 4（PM3fix2）處理。本輪重讀 PM3_plan.md 全文、AGENTS.md、指定三份 Next 本機文件（05-server-and-client-components.md、page.md、not-found.md）與四個只讀範本；Next client 邊界、server slot、Promise params、notFound 可對應規格。保留所有既有工作，不重跑 T0～T3、不重跑 T4 舊 TS2740 檢查。Q1～Q11 全 ★A：業主已確認。

| §5.5 A 指令 | 實際輸出 |
| --- | --- |
| cd /workspace/ai-teaching-prototype | cwd 相符 |
| git branch --show-current | phase/pm3-upload |
| git rev-parse --short HEAD | ec6fa1c |
| git log --oneline 0429f43..HEAD | ec6fa1c T3、2e53321 T2、ce7137a T1，恰好 3 行 |
| git diff --name-only \| sort | app/(public)/orders/[code]/page.tsx、components/domain/ReportPaymentForm.tsx、e2e/checkout.spec.ts、e2e/course.spec.ts，恰好 4 行 |
| git diff --cached --name-only | 無輸出 |
| git ls-files --others --exclude-standard components/domain \| sort | EvidenceUpload.tsx、OrderLive.tsx，恰好 2 行 |
| git rev-parse --verify -q origin/phase/pm3-upload | 無輸出，尚無本機遠端追蹤 ref |
| sed -n '88,90p' e2e/checkout.spec.ts | 與 §6.3 換成的 3 行逐字相符 |
| sed -n '172,181p' e2e/course.spec.ts | 與 §6.3 換成的 10 行逐字相符 |

交接檔整理：依規呼叫 rot docs/handoff/PM3c 與 rot docs/handoff/PM3；兩處 STOP.json 均不存在，無改名輸出，未動 PM3b。

§5.5 B：備份 /tmp/pm3-t5b-form-before.tsx，只改指定 4 處。diff 新增側 4 行、刪除側 3 行；[errors] focus effect 0 筆；setSummaryFocus(n => n + 1) 1 筆；[summaryFocus] effect 1 筆。無偏離，未修改測試。

### T4＋T5 完成（PM3fix2）

T4、T5 共用 commit：9b9e815695f5d31a0137523387fa589a47123b99（feat(pm3): T4+T5 evidence upload, report form and order page wiring）。git show --stat 恰好 6 個指定檔案，無偏離。T4 舊檢查沿用原段數字。

§5.5 C：LINT_EXIT=0、TC_EXIT=0、TEST_EXIT=0；Vitest 21 files／426 tests、守門 29 通過／0 失敗。檔案內容 API grep 與 disabled= grep 均 0 筆。BUILD_EXIT=0；LAST5_EXIT=0（course.spec.ts:143，2 passed）；六 spec E2E_EXIT=0（70 passed、4 skipped，35.5s）。一次通過，沒有 §10.1.1 重跑。提交前再次 lint && typecheck && npm test，EXIT=0（426／29）。

§5.1：npm run build exit 0 後啟動本輪 next start；沿用 /tmp/pm3-t5-smoke.mjs，SMOKE_EXIT=0。390×844 m_wang：課程 → 立即購買 → 建立訂單 → PNG → 已上傳 → 2026-10-10／2400／54321 → 勾選 → 鍵盤送出 → 綠色通知、標題聚焦 → 重整通知仍在。八短碼實測：P4W8RT submitted、H3X6CN submitted_bank_proof、B9D2FE needs_correction、T5G7VA needs_supplement、M2R8KS approved、Y6N3ZP expired、W8J4QB cancelled、C3V9XH refund_revoked。K7Q2M9 與 T5G7VA 均 scrollWidth=390、clientWidth=390。只關閉本輪啟動程序（session 93798，exit 130）。

logs：/tmp/pm3-t5b-lint.log、/tmp/pm3-t5b-typecheck.log、/tmp/pm3-t5b-test.log、/tmp/pm3-t5b-build.log、/tmp/pm3-t5b-last5.log、/tmp/pm3-t5b-e2e.log、/tmp/pm3-t5b-smoke-build.log、/tmp/pm3-t5b-smoke.log、/tmp/pm3-t5b-final-test.log。

### T6 完成

commit：49973f3aa11f8c5ce873934703e30adadd8d2306（feat(pm3): T6 demo panel next upload result）。只改 DemoPanel.tsx。§5.4 刪除側只有型別 import 行；既有掛載 effect、approve()、核准區 JSX 均一字不動。role="status" 1 筆；demo-upload-result-status 1 行且含 aria-live="polite" 與 aria-atomic="true"；output 0、proto-store-change 0、逐字 open effect 1；既有測試與 demo.ts diff 無輸出。

lint／typecheck／npm test EXIT=0（Vitest 21 files／426 tests、守門 29／0 失敗）。build exit 0；E2E_EXIT=0（demo-panel.spec.ts 兩專案 12 passed，7.0s），無逾時重跑。/tmp/pm3-panel-refresh-contract.mjs 存在；3190 空閒後本輪啟動 next start。PROBE_EXIT=0、CONTRACT PASSED 1、CONTRACT MISMATCH 0；initial disabled=true、重開 disabled=false。探針舊提示「upload UI not implemented」是原腳本文字，不代表本輪實作狀態。只關閉本輪程序（session 34489，exit 130）。無偏離。

logs：/tmp/pm3-t6-test.log、/tmp/pm3-t6-e2e.log、/tmp/pm3-t6-refresh-contract.log、/tmp/pm3-t6-start.log。


### T7 未完成（PM3fix2）

新增 e2e/helpers/report.ts、e2e/payment-report.spec.ts、e2e/order-states.spec.ts，均尚未 git add／commit。依 §6.2 實作 E-P3U-01～14；所有新測試送出使用 submitByKeyboard，沒有固定 waitForTimeout 或 force click，沒有改既有測試／設定。lint、typecheck、npm test EXIT=0（21 files、426 tests；守門 29 通過／0 失敗），npm run build BUILD_EXIT=0。git diff --check 無輸出。

實跑：

`(unset CLOUDFLARE_STREAM_API_TOKEN; E2E_PORT=3190 npm run e2e -- e2e/payment-report.spec.ts e2e/order-states.spec.ts --repeat-each=3) > /tmp/pm3-t7-repeat.log 2>&1`

REPEAT_EXIT=1：153 passed、3 failed（1.5m）。未達卡片完成條件，**沒有重跑**，沒有再修改程式或測試，未執行 T7 全套 CI。無自行偏離；依 §10.1 第 5 項停工。新 spec 重複執行的失敗不適用 §10.1.1。

## 停工紀錄（PM3fix2，已由 §5.6 處理）

日期：2026-11-06（台北時間）。card=T7。type=spec（提示詞末尾【自動交接規則】指定結果與卡片不符用 spec；本次實際問題為測試失敗）。唯一 STOP.json：docs/handoff/PM3c/STOP.json；本輪未寫第二份，未動 PM3b。

三例均為 desktop-1280，原始 Error Context 路徑含 repeat2：

| 案例 | 失敗位置／原文 | 結果 |
| --- | --- | --- |
| e2e/payment-report.spec.ts:19 E-P3U-02 | helpers/report.ts:20，呼叫 spec:30；Error: expect(locator).toHaveAttribute(expected) failed；Locator: getByTestId('evidence-field')；Expected: "uploaded"；Received: "uploading"；Timeout: 5000ms | 失敗 |
| e2e/payment-report.spec.ts:129 E-P3U-07(b) | helpers/report.ts:20，呼叫 fillValid spec:138；Error: expect(locator).toHaveAttribute(expected) failed；Expected: "uploaded"；Received: "uploading"；Timeout: 5000ms | 失敗 |
| e2e/payment-report.spec.ts:174 E-P3U-10 | helpers/report.ts:20，呼叫 fillValid spec:187；Error: expect(locator).toHaveAttribute(expected) failed；Expected: "uploaded"；Received: "checking"；Timeout: 5000ms | 失敗 |

失敗區塊沒有 Test timeout of 字串；依 §10.1.1 定義為斷言類，而且新 spec repeat 本即不可重跑。沒有據此宣稱根因、判定既有不穩或延長等待。日誌 /tmp/pm3-t7-repeat.log 保留完整原文；前置日誌 /tmp/pm3-t7-test.log、/tmp/pm3-t7-build.log。

建議：請規劃者檢視三例上傳狀態等待失敗的原始日誌，確認原因並明訂恢復指示；本輪不自行改 timeout、workers、retries、測試斷言或上傳計時常數。

狀態：phase/pm3-upload，HEAD=49973f3aa11f8c5ce873934703e30adadd8d2306。已提交 ce7137a T1、2e53321 T2、ec6fa1c T3、9b9e815 T4＋T5、49973f3 T6；已追蹤檔無未提交修改、暫存區空。未追蹤新增 e2e/helpers/report.ts、e2e/payment-report.spec.ts、e2e/order-states.spec.ts，更新未追蹤 docs/PM3_REPORT.md；所有既有未追蹤檔保留。

最新數字：Vitest 426、守門 29；T5 後五碼單跑 2 passed，六 spec 70 passed／4 skipped；T6 12 passed，刷新探針通過；T7 repeat 153 passed／3 failed。T7 全套 CI、T8 最終 CI／repeat／16 張截圖／鍵盤紀錄／主持人手冊／最終驗收尚未執行，不宣稱完成 A1～A16。Q1～Q11 全 ★A 業主已確認。報讀器：未驗證，延後至 PC-5 實機到位。未推送，未建立 RESULT，等待規劃者處理，不繼續後續卡。


## T7 自動修正 1 恢復（2026-11-06 PM3c）

本輪讀 PM3_plan.md 全文、AGENTS.md、docs/handoff/PM3c/claude_0.log 末段及四份指定只讀範本。重讀 Next 文件：
- node_modules/next/dist/docs/01-app/01-getting-started/05-server-and-client-components.md
- node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/page.md
- node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/not-found.md

§5.6 A：cwd=/workspace/ai-teaching-prototype；branch=phase/pm3-upload；HEAD=49973f3；已追蹤修改與暫存區皆無輸出；三個指定 e2e 檔存在。修改前 timeout: 5000 helper=1；UPLOAD_WAIT_MS helper=0、payment-report=0。$H=docs/handoff/PM3c；STOP.json 不存在（既有 stop_0.json 保留），無需改名。接受 T1～T6 已完成提交，不重跑 T0～T6。

第一次 repeat 結果 153 passed／3 failed 沿用原紀錄；規劃者判定：計時器在負載下延遲，原因未確認；等待上限 5000→15000ms，程式未改。§5.6 B 逐字修改僅兩個未追蹤測試檔；修改後 timeout: 5000 兩檔皆0，UPLOAD_WAIT_MS helper=2、payment-report=5；已追蹤修改仍無輸出。備份 /tmp/pm3-t7-report-before.ts、/tmp/pm3-t7-payment-before.ts。Q1～Q11 全 ★A，業主已確認。


### T7 自動修正 1 本輪結果（未完成、未提交）

§5.6 B：LINT=0、TC=0。C 指令 `(unset CLOUDFLARE_STREAM_API_TOKEN; E2E_PORT=3190 npm run e2e -- e2e/payment-report.spec.ts e2e/order-states.spec.ts --repeat-each=3)`，日誌 /tmp/pm3-t7-repeat2.log；EXIT=0，156 passed (1.6m)，0 failed，僅執行一次。D 指令 `(unset CLOUDFLARE_STREAM_API_TOKEN; E2E_PORT=3190 npm run ci)`，日誌 /tmp/pm3-t7-ci.log；CI_EXIT=1。前段 lint/typecheck/npm test/guards/build 通過；Vitest 21 files／426 tests passed、守門29 passed／0 failed。E2E 228 passed (2.3m)、4 failed、4 skipped。

commit：無，T7 完成條件尚未成立。§5.6 指定修改範圍以外沒有變更，無自行偏離。未跑隔離或整套重跑；T8 全套 CI、T8 repeat、screens、鍵盤紀錄、主持人手冊均未執行。不得宣稱完成 A1～A16。Q1～Q11 全 ★A：業主已確認。報讀器：未驗證，延後至 PC-5 實機到位。

## 停工紀錄（T7 自動修正 1，stop_1 已由 §5.7 處理）

依 §5.6 修改後新 spec --repeat-each=3 首次執行 exit 0，156 passed。接著 T7 全套 CI exit 1：Vitest 426、守門 29 通過；E2E 228 passed、4 failed、4 skipped。desktop-1280 no-network.spec.ts:22 在 :30 的 expect.poll(video.currentTime).toBeGreaterThan(0) 斷言 Expected >0／Received 0，區塊沒有 Test timeout of，屬斷言類；另外三例為含 Test timeout of 的逾時類。依 §10.1.1 第 1 步，只要一例斷言類就立即停工，不隔離重跑、不整套重跑、不改程式或測試。T7 未提交，T8 未開始，未推送。

每個失敗原文與耗時（原日誌）：

```text
  ✘  219 [desktop-1280] › e2e/payment-report.spec.ts:129:1 › E-P3U-07(b) 無法記錄時沒有完成通知 (50.7s)
  ✘  213 [desktop-1280] › e2e/payment-report.spec.ts:19:1 › E-P3U-02 單檔格式、空檔、10 MB 邊界、取代與移除 (57.0s)
  ✘  192 [desktop-1280] › e2e/no-network.spec.ts:22:1 › G-05：殼頁與互動不產生任何對外請求 (1.1m)
  ✘  218 [desktop-1280] › e2e/payment-report.spec.ts:120:1 › E-P3U-07(a) 我知道了必勾 (50.9s)

  1) [desktop-1280] › e2e/no-network.spec.ts:22:1 › G-05：殼頁與互動不產生任何對外請求 ────────────────────────────

    Error: expect(received).toBeGreaterThan(expected)

    Expected: > 0
    Received:   0

    Call Log:
    - Timeout 5000ms exceeded while waiting on the predicate

      28 |   const video = page.locator("video");
      29 |   await video.evaluate((el: HTMLVideoElement) => el.play());
    > 30 |   await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.currentTime)).toBeGreaterThan(0);
         |                                                                                     ^
      31 |   await video.evaluate((el: HTMLVideoElement) => el.pause());
      32 |   await page.goto("/", { waitUntil: "networkidle" });
      33 |   await page.getByTestId("theme-toggle").click();
        at /workspace/ai-teaching-prototype/e2e/no-network.spec.ts:30:85

    Error Context: test-results/no-network-G-05：殼頁與互動不產生任何對外請求-desktop-1280/error-context.md

  2) [desktop-1280] › e2e/payment-report.spec.ts:19:1 › E-P3U-02 單檔格式、空檔、10 MB 邊界、取代與移除 ────────────

    Test timeout of 30000ms exceeded.

    Error: expect(locator).toHaveAttribute(expected) failed

    Locator:  getByTestId('evidence-field')
    Expected: "uploaded"
    Received: "uploading"
    Timeout:  15000ms

    Call log:
      - Expect "toHaveAttribute" getByTestId('evidence-field') with timeout 15000ms
      - waiting for getByTestId('evidence-field')
        5 × locator resolved to <div data-state="checking" data-testid="evidence-field" class="flex flex-col gap-1.5">…</div>
          - unexpected value "checking"
        - locator resolved to <div data-state="uploading" data-testid="evidence-field" class="flex flex-col gap-1.5">…</div>
        - unexpected value "uploading"


       at helpers/report.ts:21

      19 | export async function uploadPng(page: Page, file = pngFile()) {
      20 |   await page.getByTestId('report-evidence').setInputFiles(file);
    > 21 |   await expect(page.getByTestId('evidence-field')).toHaveAttribute('data-state', 'uploaded', { timeout: UPLOAD_WAIT_MS });
         |                                                    ^
      22 | }
      23 | export async function fillValid(page: Page) {
      24 |   await uploadPng(page);
        at uploadPng (/workspace/ai-teaching-prototype/e2e/helpers/report.ts:21:52)
        at /workspace/ai-teaching-prototype/e2e/payment-report.spec.ts:30:3

    Error Context: test-results/payment-report-E-P3U-02-單檔格式、空檔、10-MB-邊界、取代與移除-desktop-1280/error-context.md

  3) [desktop-1280] › e2e/payment-report.spec.ts:120:1 › E-P3U-07(a) 我知道了必勾 ────────────────────────

    Test timeout of 30000ms exceeded.

    Error: expect(locator).toHaveAttribute(expected) failed

    Locator: getByTestId('order-live')
    Expected: "true"
    Error: Test timeout of 30000ms exceeded.

    Call log:
      - Expect "toHaveAttribute" getByTestId('order-live') with timeout 5000ms
      - waiting for getByTestId('order-live')
      - Test timeout of 30000ms exceeded.


       at helpers/report.ts:14

      12 |   await setIdentity(context, baseURL, identity);
      13 |   await page.goto(`/orders/${code}`);
    > 14 |   await expect(page.getByTestId('order-live')).toHaveAttribute('data-ready', 'true');
         |                                                ^
      15 | }
      16 | export async function setNextResult(page: Page, value: NextUploadResult) {
      17 |   await page.evaluate(v => localStorage.setItem('proto:v1:demo:next-upload-result', JSON.stringify(v)), value);
        at openOrder (/workspace/ai-teaching-prototype/e2e/helpers/report.ts:14:48)
        at /workspace/ai-teaching-prototype/e2e/payment-report.spec.ts:121:3

    Error Context: test-results/payment-report-E-P3U-07-a-我知道了必勾-desktop-1280/error-context.md

  4) [desktop-1280] › e2e/payment-report.spec.ts:129:1 › E-P3U-07(b) 無法記錄時沒有完成通知 ───────────────────

    Test timeout of 30000ms exceeded while setting up "page".

    Error Context: test-results/payment-report-E-P3U-07-b-無法記錄時沒有完成通知-desktop-1280/error-context.md

  4 failed
    [desktop-1280] › e2e/no-network.spec.ts:22:1 › G-05：殼頁與互動不產生任何對外請求 ─────────────────────────────
    [desktop-1280] › e2e/payment-report.spec.ts:19:1 › E-P3U-02 單檔格式、空檔、10 MB 邊界、取代與移除 ─────────────
    [desktop-1280] › e2e/payment-report.spec.ts:120:1 › E-P3U-07(a) 我知道了必勾 ─────────────────────────
    [desktop-1280] › e2e/payment-report.spec.ts:129:1 › E-P3U-07(b) 無法記錄時沒有完成通知 ────────────────────
  4 skipped
  228 passed (2.3m)
```

分類：no-network.spec.ts:22 的編號 1 區塊沒有 Test timeout of，只有 Timeout 5000ms exceeded while waiting on the predicate，因此為斷言類；E-P3U-02、E-P3U-07(a)、E-P3U-07(b) 編號 2～4 區塊均含 Test timeout of，為逾時類。依 §10.1.1 第1步，有任一斷言類即不重跑；本輪不推斷根因，不自行修正。按照提示詞末尾自動交接規則，結果與卡片不符使用 type=spec（實際問題為測試失敗）。

logs：/tmp/pm3-t7-repeat2.log、/tmp/pm3-t7-ci.log、/tmp/pm3-t7-resume-lint.log、/tmp/pm3-t7-resume-tc.log。建議規劃者檢視 no-network.spec.ts:22 的原始失敗並明訂恢復指示。

狀態：HEAD=49973f3aa11f8c5ce873934703e30adadd8d2306；phase/pm3-upload；已追蹤檔無未提交修改、暫存區空。三個新 e2e 檔保持未追蹤；本輪僅修改 helper 與 payment-report 的指定等待，產品程式未改。docs/PM3_REPORT.md 未追蹤更新。STOP.json 僅寫 docs/handoff/PM3c/STOP.json，既有 stop_0.json 保留；無第二份 STOP、未建立 RESULT、未推送。等待規劃者，不繼續後續卡。

## T7 自動修正 2 恢復（2026-11-06 PM3c2）

本輪重讀 PM3_plan.md 全文、AGENTS.md、三份指定 Next 文件（檔名見「已讀文件與只讀範本」）、四份只讀範本及 docs/handoff/PM3c/claude_1.log 末段。依 §5.7 從 D 步續做，不重跑 T0～T6 或 §5.6 A～C；不修改程式或任何測試，不改設定。Q1～Q11 全 ★A，業主已確認。

### §5.7 A 前置檢查

| 指令 | 實際輸出 |
| --- | --- |
| cd /workspace/ai-teaching-prototype | cwd 相符 |
| git branch --show-current | phase/pm3-upload |
| git rev-parse --short HEAD | 49973f3 |
| git status --short \| grep -v '^??' | 無輸出 |
| git diff --cached --name-only | 無輸出 |
| grep -c UPLOAD_WAIT_MS e2e/helpers/report.ts | 2 |
| grep -c UPLOAD_WAIT_MS e2e/payment-report.spec.ts | 5 |
| grep -c "timeout: 5000" 兩檔 | helper=0、payment-report=0 |
| tail -5 /tmp/pm3-t7-repeat2.log \| grep -c "156 passed" | 1 |
| grep -cE 四失敗／228 passed 摘要 /tmp/pm3-t7-ci.log | 2 |
| grep -E '^\s+✘' /tmp/pm3-t7-ci.log | 恰好 4 行，全部 desktop-1280（:129 50.7s、:19 57.0s、no-network:22 1.1m、:120 50.9s） |
| ls .next/BUILD_ID | .next/BUILD_ID |

$H=docs/handoff/PM3c；STOP.json 本輪開始時不存在，既有 stop_0.json、stop_1.json 保留，無需改名。未新增第二份交接檔。

### §5.7 B 重新分類

直接檢查原 /tmp/pm3-t7-ci.log，未重跑首次 CI。Test timeout of 共 5 筆；exceeded while waiting on the predicate 共 1 筆。逐一檢查四個編號區塊：G-05 含後者；E-P3U-02、07(a)、07(b) 含前者，四例全屬新版 §10.1.1 逾時類。舊 stop_1 的斷言分類已由 §5.7 修訂處理。

### §5.7 C 逾時類重跑（通過）

隔離指令依 §5.7 C1 執行，僅 desktop-1280 四例；/tmp/pm3-t7-iso1.log：4 passed (16.8s)，第一次通過。原指令整套重跑日誌 /tmp/pm3-t7-rerun1.log；RERUN1=0，Vitest 21 files／426 passed，守門 29 passed／0 failed，E2E 232 passed／0 failed／4 skipped (1.4m)。原 repeat2 156 passed／0 failed 沿用 §5.6 C 已完成證據，不另重跑該步。

| 案例（全部 desktop-1280） | 原錯誤首行／分類依據 | 隔離重跑 | 整套重跑 | log |
| --- | --- | --- | --- | --- |
| e2e/no-network.spec.ts:22 G-05 | Error: expect(received).toBeGreaterThan(expected)；含 Timeout 5000ms exceeded while waiting on the predicate | 第 1 次通過（14.4s） | 第 1 次 CI exit 0 | /tmp/pm3-t7-ci.log、/tmp/pm3-t7-iso1.log、/tmp/pm3-t7-rerun1.log |
| e2e/payment-report.spec.ts:19 E-P3U-02 | Test timeout of 30000ms exceeded. | 第 1 次通過（7.7s） | 第 1 次 CI exit 0 | 同上 |
| e2e/payment-report.spec.ts:120 E-P3U-07(a) | Test timeout of 30000ms exceeded. | 第 1 次通過（2.6s） | 第 1 次 CI exit 0 | 同上 |
| e2e/payment-report.spec.ts:129 E-P3U-07(b) | Test timeout of 30000ms exceeded while setting up "page". | 第 1 次通過（2.6s） | 第 1 次 CI exit 0 | 同上 |

既有逾時不穩（整批同時卡住；G-05 為 expect.poll 等待上限），重跑通過，原因未確認；程式與測試未改。未使用 iso2、rerun2，未修改 retries／timeout／workers。stop_0 已由 §5.6 處理，stop_1 已由 §5.7 處理。

### T7 完成（§5.7 D、E）

commit：53595004b1556c022e21f2c687d4c1f2c638e4ca（test(pm3): T7 payment report and order state e2e）。git show --stat HEAD 恰好指定 3 個 e2e 檔；提交後已追蹤檔無未提交修改。T7 repeat2 沿用 156 passed／0 failed；CI 隔離 4 passed，完整重跑 exit 0（426／29／232，4 skipped）。無自行偏離；從 T8 接續。

## T8 進度（未完成、未提交）

只修改 scripts/screens.mjs，依 §6.4 加 SCREEN_SCOPE=pm3，先檢查全部16個檔名，存在即拒絕覆蓋；既有 scope 的截圖流程保留。主持人手冊草稿 docs/pm3-notes.md 已寫入下一次結果操作、8種狀態及銀行證明變體、對應身分、重設、R10訪客限制、§3.1差異、Q1～Q11全★A業主已確認與延後項目。

node --check、git diff --check 無錯；npm run lint && npm run typecheck && npm test：CHECK_EXIT=0（Vitest21 files／426 tests passed，守門29 passed／0 failed）。npm run build：BUILD_EXIT=0。SCREEN_SCOPE=pm3 E2E_PORT=3190 npm run screens：SCREENS_EXIT=0，新增16張 pm3-*（四狀態×兩尺寸×兩主題），未覆蓋或刪除任何既有圖。已查看390深色通知與1280淺色選檔完成圖。

§6.5 腳本 /tmp/pm3-t8-keyboard.mjs 只以鍵盤導航／輸入；Enter觸發 filechooser 後依規定以 setInputFiles 代選，不使用 click、fill、check 或直接 focus。390×844 深色：日期鍵入後值為2026-10-10，金額2400、後五碼54321、Space勾選、Enter送出，通知標題取得焦點，KEYBOARD PASS。1280×800 淺色在 Enter 開檔後未收到 filechooser，等30000ms逾時。整個腳本 KEYBOARD_EXIT=1；未重跑。

本輪只關閉自行啟動的 next start（session21813，exit130）。尚未執行 T8 最終 CI、最終 repeat 與其餘驗收指令，不宣稱 A1～A16 最終驗收完成；T7 的通過證據不冒充 T8 最終結果。報讀器：未驗證，延後至 PC-5 實機到位。

## 停工紀錄（T8 鍵盤 filechooser，stop_2 已由 §5.8 處理）

T7 已依 §5.7 完成，commit 5359500；原 CI 四例隔離 4 passed，整套 CI 重跑 exit 0（Vitest 426、守門 29、E2E 232 passed／4 skipped）。T8 截圖腳本與 16 張新圖已完成，lint／typecheck／單元／守門及 build 通過，鍵盤紀錄 390×844 深色通過；1280×800 淺色在 Enter 開檔時 page.waitForEvent("filechooser") 等待 30000ms 逾時，KEYBOARD_EXIT=1。錯誤不含 Test timeout of 或 exceeded while waiting on the predicate，未符合 §10.1.1 可重跑字串；規格未另定此人工鍵盤情況的恢復方式，依自動交接規則以 type=spec 停工。不重跑、不修改產品或測試、不推送。T8 最終 CI 與 repeat 尚未執行。

原始日誌：

```text
390 dark date after keyboard: 2026-10-10
KEYBOARD PASS 390x844 dark: Tab → Enter file chooser → setInputFiles → keyboard date/amount/last5 → Space ack → Enter submit → success title focused
node:internal/modules/run_main:123
    triggerUncaughtException(
    ^

page.waitForEvent: Timeout 30000ms exceeded while waiting for event "filechooser"
=========================== logs ===========================
waiting for event "filechooser"
============================================================
    at /tmp/pm3-t8-keyboard.mjs:22:26 {
  log: [],
  name: 'TimeoutError'
}

Node.js v20.19.2
```

日誌與暫存腳本：/tmp/pm3-t8-keyboard.log、/tmp/pm3-t8-keyboard.mjs、/tmp/pm3-t8-screens.log、/tmp/pm3-t8-check.log、/tmp/pm3-t8-build.log、/tmp/pm3-t7-iso1.log、/tmp/pm3-t7-rerun1.log。

請規劃者檢視 /tmp/pm3-t8-keyboard.mjs:22 與 /tmp/pm3-t8-keyboard.log，明訂人工鍵盤 filechooser 等待失敗的恢復指示。16張圖片已存在，續做時須保留且不得覆蓋或刪除；本輪未修改開檔方式、timeout、Playwright設定或產品程式。

phase/pm3-upload；HEAD=53595004b1556c022e21f2c687d4c1f2c638e4ca。已提交 T1 ce7137a、T2 2e53321、T3 ec6fa1c、T4+T5 9b9e815、T6 49973f3、T7 5359500。已追蹤未提交修改只有 scripts/screens.mjs；暫存區空。未追蹤新增 docs/pm3-notes.md、docs/screens/pm3-* 16張，更新既有未追蹤 docs/PM3_REPORT.md；全部既有未追蹤檔保留。本輪 next start（session 21813）已關閉 exit130；T8 未提交，未推送、未建立 RESULT。

STOP.json 僅寫 docs/handoff/PM3c/STOP.json（type=spec，含 detail 與完整交接欄位），舊 stop_0／stop_1保留；無第二份、未建立 RESULT。不繼續後續驗收，不推送。


## T8 自動修正 3 恢復（2026-11-06 PM3c3）

本輪已讀修訂後 PM3_plan.md 全文、AGENTS.md、三份指定 Next 本機文件與四份只讀範本（檔名見「已讀文件與只讀範本」），並讀 docs/handoff/PM3c/claude_2.log 末段。依 §5.8 接續 T8，接受 T1～T7 既有提交；未重跑 T0～T7、screens 或獨立 build／check。原 T8 CHECK_EXIT=0、BUILD_EXIT=0、SCREENS_EXIT=0 沿用既有紀錄。產品程式與測試未改，scripts/screens.mjs 原未提交修改保留。

### §5.8 A 前置檢查

| 指令 | 實際輸出 |
| --- | --- |
| git branch --show-current | phase/pm3-upload |
| git rev-parse --short HEAD | 5359500 |
| git status --short（排除 ??） | 恰好一行：` M scripts/screens.mjs` |
| git diff --cached --name-only | 無輸出 |
| ls docs/screens/pm3-*.png（計數） | 16 |
| ls docs/pm3-notes.md docs/PM3_REPORT.md .next/BUILD_ID | 三者存在 |
| 舊 log 的 KEYBOARD PASS 390x844 dark 計數 | 1 |
| ss -ltn 的 :3190 計數 | 0 |

$H=docs/handoff/PM3c。STOP.json 本輪開始時不存在，未執行改名；既有 stop_0.json、stop_1.json、stop_2.json 保留，沒有 stop_3.json。stop_2 已由 §5.8 處理；未建立新的 STOP 或第二份交接檔。

規劃者判定：暫存腳本在按 Enter 前才註冊 filechooser 監聽，攔截未開好就送出 Enter；規劃者診斷舊寫法 30 次 3 次失敗、新寫法 70 次全過；產品與測試未改。這些診斷次數引用規劃者紀錄，本輪未重做診斷。

### §5.8 C、D 鍵盤紀錄

新腳本 /tmp/pm3-t8-keyboard2.mjs 內容逐字取自 §5.8 C heredoc；舊腳本與舊 log 保留不動。page.on('filechooser' 計數=1；waitForEvent 計數=0。導頁前註冊監聽，只用鍵盤導航與輸入，Enter 開檔後依規格用 setInputFiles 代選。

自行啟動 next start：HTTP=200；腳本只執行一次，KEYBOARD2_EXIT=0；KEYBOARD PASS 計數=2。全文：

```text
390 dark date after keyboard: 2026-10-10
KEYBOARD PASS 390x844 dark: Tab → Enter file chooser → setInputFiles → keyboard date/amount/last5 → Space ack → Enter submit → success title focused
1280 light date after keyboard: 2026-10-10
KEYBOARD PASS 1280x800 light: Tab → Enter file chooser → setInputFiles → keyboard date/amount/last5 → Space ack → Enter submit → success title focused
```

日誌：/tmp/pm3-t8-keyboard2.log、/tmp/pm3-t8-kb2-server.log。只關閉自己啟動的 server PID 2511781，關閉後 :3190 計數=0。16 張截圖未重拍、未覆蓋、未刪除；SHA-256 對照 /tmp/pm3-t8-screens-before.sha256 全部16張 OK。兩尺寸鍵盤紀錄以本次新 log 為準。


### T8 驗收對照（§7 A1～A16）

以下測試對應本輪最終 CI 與最終 repeat，實際數字及結果記於後續「T8 最終驗收結果」。鍵盤紀錄為 /tmp/pm3-t8-keyboard2.log。

| 條件 | 對應測試／紀錄 |
| --- | --- |
| A1 單檔、四格式、10 MB 邊界及錯誤 | E-P3U-02「單檔格式、空檔、10 MB 邊界、取代與移除」；payment-report-rules.test.ts 的 checkEvidenceFiles 各案 |
| A2 未上傳／上傳中擋送出，按鈕可聚焦 | E-P3U-01「空送出依欄位順序列錯誤並聚焦摘要」、E-P3U-03「上傳中送出可聚焦並顯示上傳中錯誤」；disabled= 掃描 |
| A3 常駐通知、焦點、紀錄與清草稿 | E-P3U-04「通知常駐、摘要、焦點、草稿清除與同源請求」；/tmp/pm3-t8-keyboard2.log 兩尺寸通過 |
| A4 失敗保留欄位與勾選、禁字及重選指示 | E-P3U-05「失敗保留欄位與勾選、沒有通知、重選可重送」；單元「失敗類文案」「常駐文案禁字掃描」 |
| A5 中斷、去重、重整確認與通知 | E-P3U-06「回應中斷重送不重複，重整確認後通知常駐」 |
| A6 本機無法記錄 | E-P3U-07(b)「無法記錄時沒有完成通知」；store 單元「setItem failure returns false」 |
| A7 必勾、不存勾選草稿 | E-P3U-07(a)「我知道了必勾」、E-P3U-08「草稿只回填三欄、不回填截圖與勾選」 |
| A8 主辦單位與電子發票 | E-P3U-11「固定狀態、通知、開通期限、資訊區塊與 404」；repo 單元「organizer uses demo constants」；16 張圖 |
| A9 無外部請求、無付款服務 | E-P3U-04 同源請求、既有 no-network.spec.ts G-05；提示詞指定來源掃描 |
| A10 四欄複製值與播報 | E-P3U-09「四欄複製值、剪貼簿與播報」 |
| A11 日期範圍、金額提醒、後五碼 | E-P3U-04、E-P3U-12；payment-report-rules.test.ts 日期／金額驗證；course.spec.ts「購買流程」指定替換段 |
| A12 八狀態與銀行證明變體 | E-P3U-11、12、13；T5 §5.1 八短碼 data-view 冒煙紀錄 |
| A13 更正無重傳、version 2；email 補件 | E-P3U-12「更正保留截圖、預填、必勾與 version 2」、E-P3U-13「補件 mailto、複製值與無站內上傳」 |
| A14 下次結果與 PM1 核准接手 | E-P3U-10「面板結果用一次、同頁送出後重開可核准」；store 單元「PM1 can approve saved report」 |
| A15 兩尺寸深淺無水平捲動、axe | E-P3U-14 dark／light × 六狀態（初始、錯誤、成功、更正、補件、開通），兩專案；serious／critical=0 由測試斷言驗證 |
| A16 最終 CI、數量不低於基準、既有測試範圍 | /tmp/pm3-ci.log；T0 基準334／29／180 passed、4 skipped；git diff 0429f43 -- e2e tests 僅八個允許路徑；兩個既有 spec diff 僅 §6.3 指定段 |

報讀器：未驗證，延後至 PC-5 實機到位。Q1～Q11 全 ★A，業主已確認；正式主辦單位地址、客服時間及發票資訊仍為佔位。HEIC、訪客登入閘、固定截止邊界、我的訂單列表、伺服器持久化、真實寄信與管理端核對維持規格所列延後／範圍外項目。


## T8 最終驗收結果

T8 已完成規格內容：SCREEN_SCOPE=pm3 截圖腳本、主持人手冊、本報告及16張新圖；本輪依 §5.8 保留先前已完成的截圖與程式，不重拍、不重建獨立檢查。最終 CI 內含完整 build，使用規定指令，未修改任何程式、測試或設定。無自行偏離；歷次問題均依規劃者修訂規格處理。

| 驗收指令／項目 | 實際結果 |
| --- | --- |
| `(unset CLOUDFLARE_STREAM_API_TOKEN; E2E_PORT=3190 npm run ci) > /tmp/pm3-ci.log 2>&1; echo "EXIT=$?"` | EXIT=0，一次通過；lint／typecheck／test／guards／build／E2E 均通過 |
| Vitest | 21 files／426 tests passed，0 failed |
| Node 守門單元測試 | 29 passed／0 failed |
| 守門與對比 | 全部 exit 0；contrast198組，非預期不通過0、預期不通過3、token值不一致0 |
| 最終 CI E2E | 232 passed／0 failed／4 skipped（1.7m） |
| `(unset CLOUDFLARE_STREAM_API_TOKEN; E2E_PORT=3190 npm run e2e -- e2e/payment-report.spec.ts e2e/order-states.spec.ts --repeat-each=3) > /tmp/pm3-repeat.log 2>&1; echo "EXIT=$?"` | EXIT=0，156 passed／0 failed（1.4m），只跑一次 |
| 提示詞指定服務名稱 grep（app components lib fixtures） | 0筆，只有 matches above should be none 提示 |
| 指定三元件 FileReader／arrayBuffer／createObjectURL／fetch( grep | 0筆 |
| ReportPaymentForm.tsx 的 disabled= grep | 0筆 |
| git diff --stat 0429f43 -- e2e tests | 8個允許路徑，451 insertions、3 deletions；清單見下 |
| git status --short（排除 ??，提交前） | 只有 scripts/screens.mjs；文件及16張圖尚未追蹤，依 §5.8 明確加入 |
| ls docs/screens/pm3-*.png（計數） | 16；本輪前後 SHA-256 全部相同 |
| git diff --check | 無輸出 |
| §6.5 鍵盤 | /tmp/pm3-t8-keyboard2.log：KEYBOARD2_EXIT=0、兩尺寸各1行 PASS；日期皆2026-10-10、通知標題聚焦 |

T8 最終 CI 與 repeat 均未出現失敗，不需要 §10.1.1 隔離或完整重跑。T0 基準為 Vitest334／守門29／E2E180 passed、4 skipped；最終426／29／232 passed、4 skipped，通過數均不低於基準。A1～A16 對應上表與前節測試，全部通過。

測試差異只有：e2e/checkout.spec.ts、e2e/course.spec.ts、e2e/helpers/report.ts、e2e/order-states.spec.ts、e2e/payment-report.spec.ts、tests/unit/order-detail-repo.test.ts、tests/unit/payment-report-rules.test.ts、tests/unit/payment-report-store.test.ts。兩個既有 spec 的 diff 已逐段核對，只有 §6.3 允許替換內容；其他既有測試未改。

### 完成卡片與提交索引

| 卡 | commit hash | 測試結果 | 偏離 |
| --- | --- | --- | --- |
| T0 | 無（不提交） | 基準334／29／180 passed、4 skipped | 無 |
| T1 | ce7137a | 411 Vitest、29守門 | 無 |
| T2 | 2e53321 | 426 Vitest、29守門 | 無 |
| T3 | ec6fa1c | 426 Vitest、29守門 | 無 |
| T4＋T5 | 9b9e815695f5d31a0137523387fa589a47123b99 | 426／29；後五碼2 passed、六spec70 passed／4 skipped；冒煙通過 | 依 §5.2 合併提交、§5.5 聚焦修正 |
| T6 | 49973f3aa11f8c5ce873934703e30adadd8d2306 | 426／29；面板12 passed、刷新契約通過 | 依 §5.4 |
| T7 | 53595004b1556c022e21f2c687d4c1f2c638e4ca | repeat156 passed；隔離4 passed；CI426／29／232 passed、4 skipped | 依 §5.6、§5.7 修正與重跑 |
| T8 | 本報告所在提交：`git log -1 --format=%H -- docs/PM3_REPORT.md`（完整值交付於 $H/RESULT） | 最終CI426／29／232 passed、4 skipped；repeat156 passed；鍵盤2通過、截圖16張 | 依 §5.8，不自行偏離 |

T8 提交訊息：docs(pm3): T8 screenshots, host notes and report；結尾 Co-Authored-By: Codex <noreply@openai.com>。提交路徑恰為 scripts/screens.mjs、docs/pm3-notes.md、docs/PM3_REPORT.md 與16張 docs/screens/pm3-*.png，共19檔。提交後的19檔統計、已追蹤檔無修改、一般推送及本機／origin hash 相等結果，於交付 RESULT 記錄實際值；RESULT 不提交。

業主決定 Q1～Q11：全選 ★A，業主已確認（2026-11-05 14:52 台北時間）。Q9只執行 git push -u origin phase/pm3-upload。報讀器：未驗證，延後至 PC-5 實機到位。其餘延後與範圍外項目見主持人手冊；正式主辦單位與發票資訊維持佔位。正常完成不建立 STOP.json；歷史 stop_0、stop_1、stop_2 保留，stop_2 已由 §5.8 處理。
