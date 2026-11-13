# 仁品創課：Claude 專案結構建議（討論用）

狀態：討論用草案，待業主決定；本文件只提建議，沒有建立或修改任何結構檔<br>
撰寫：克勞德，2026-11-09<br>
依據：分支 `phase/pm3-upload`（HEAD `3362efa`）的現有檔案

---

## 1. 一句話結論

範本可以參考，但要先改成**「克勞德規劃驗收、Coco 施工」**的分工：CLAUDE.md 只當入口、規則仍以 `agent.md` 為準；skills 留下規劃、驗收、交付這幾個並改成本專案用語；施工型 agents 不用；hooks 先不用，改用 `settings.json` 的禁止清單擋住讀秘密和部署。

---

## 2. 對照表

說明：「留」＝照範本概念保留；「改」＝保留但內容改成本專案用；「不用」＝本專案不需要。

### 2.1 範本項目

| 範本項目 | 建議 | 理由（針對本專案） | 現有對應檔案 |
| --- | --- | --- | --- |
| `CLAUDE.md` | 改 | 只寫成「薄入口」：匯入 `AGENTS.md` 與 `agent.md`，再加克勞德專屬的角色與授權規則；不重抄守則，免得兩份不同步 | `agent.md`（實際守則）、`AGENTS.md`（Next.js 自動區塊） |
| `.claude/settings.json` | 留 | 進 git 給所有 Claude 工作階段共用；放「禁止」清單（讀秘密檔、vercel、push 等）和少量安全的允許（`npm run ci` 等） | 無（目前沒有） |
| `.claude/settings.local.json` | 留（但要整理） | 放這台機器專屬的設定；現有這份有安全疑慮，見 §4.3 | `.claude/settings.local.json`（已存在、未被 git 忽略） |
| `rules/coding-standards.md` | 不用 | 寫程式的是 Coco，Coco 不會讀 `.claude/rules/`；寫程式規則要放在 Coco 讀得到的 `agent.md`（規則 3、4、8、11）和 `eslint-rules/` | `agent.md` 規則段、`eslint-rules/index.mjs`、`eslint.config.mjs` |
| `rules/testing-policy.md` | 改 | 改成克勞德的「驗收判斷標準」：什麼才算通過（`E2E_PORT=3190 npm run ci` 全綠、390／1280 兩種寬度、axe 深淺兩主題、數字附出處、沒跑過就寫「未驗證」） | `agent.md` 規則 2、9；`playwright.config.ts`；各 `PMx_REPORT.md` 的驗證段 |
| `skills/discover` | 改 | 開工前盤點：讀 `handoff.md`、`spec.md`、最新 `PMx_REPORT`／`pmx-notes`、`git log`，回報「現在在哪、文件哪裡過期」 | `handoff.md`、`spec.md`、`docs/project-memory.md` |
| `skills/write-spec` | 改 | 產出本專案慣用的規格段落（範圍／不做／規格對齊／待決題）；明寫「不加金流、不連外部服務」 | `docs/plan/PM1_plan.md`～`PM3_plan.md` 前半 |
| `skills/plan-tasks` | 改 | 產出任務卡（T0～Tn、每張的驗收與停下規則）和給 Coco 的施工提示詞 | `docs/plan/PM3_plan.md` 任務卡段、`docs/codex_pm3_prompt.txt` |
| `skills/orchestrate` | 改 | 改成「經 herdr＋airun 派工給 Coco、追進度、遇停下規則就停」；不得自動合併、推送、部署 | `docs/handoff/<名稱>/`（DONE、RESULT、loop.log 等慣例） |
| `skills/verify` | 留 | 本專案最需要：跑 `E2E_PORT=3190 npm run ci`、與上次數字比對、看 390 寬截圖、對照任務卡驗收條件 | `npm run ci`、`scripts/screens.mjs`、`docs/screens/` |
| `skills/deliver` | 改 | 「交付」在這裡＝寫 `PMx_REPORT`、更新 `handoff.md`／`spec.md`／`project-memory.md`、給業主白話摘要，並**列出需要業主分別授權的動作**（commit、push、合併、部署各自一次）；不自動做任何一項 | `docs/PMx_REPORT.md`、`handoff.md`、`docs/handoff/*/SUMMARY.txt` |
| `skills/add-product/` | 改 → `add-course` | 新增示範課程的固定步驟：fixture、匿名講師「講師 A／B」、未定內容標「佔位，待業主提供」、影片只用本機檔；不碰價格以外的付款功能 | `fixtures/`、`/courses/*` 頁、`docs/course-page-notes.md` |
| `skills/copy-review/` | 留 | 文案是業主最在意的一塊：台灣繁中用語、匿名、佔位標記、不寫開通時數、退款字句只在結帳頁、不出現任何金流商或線上刷卡字樣 | `spec.md` §2 決定表、`docs/project-memory.md` |
| `skills/project-health/` | 改 | 檢查「文件是否過期」和「repo 是否堆了雜物」，例如 `spec.md` 里程碑表仍寫 PM2／PM3「未開始」、`handoff.md` 下一步仍寫 PM2、`docs/` 散落大量執行紀錄 | `ci/` 守門、`handoff.md`「已知缺口」 |
| `agents/frontend-worker.md` | 不用 | 施工是 Coco 的工作；克勞德另開施工分身會打亂分工、也難追責 | — |
| `agents/backend-worker.md` | 不用 | 原型沒有後端（mock 資料、不連任何服務，G-03／G-04 擋住） | — |
| `agents/code-reviewer.md` | 留 | 驗收 Coco 的修改時用：查資料層邊界（`getRepos(ctx)`、`ctx.now`、`lib/client-store`）、匿名、lint 攔不到的寫法（動態組字串、`eval`） | `agent.md` 規則 8、`handoff.md` 已知缺口 |
| `agents/copy-reviewer.md` | 不用（先） | 和 `copy-review` skill 重複；先只用 skill，頁面多到要平行檢查時再加 | — |
| `agents/mobile-reviewer.md` | 留 | 業主常在手機看預覽；專看 390 寬：底部購買列、鍵盤擋住輸入框、按鈕大小、上傳檔案流程；並列出「Playwright 測不到、要業主用手機確認」的項目 | `playwright.config.ts` 的 `mobile-390`、`scripts/screens.mjs` |
| `hooks/hooks.json` | 不用（先） | hooks 會在每次工具呼叫時自動執行指令，風險比好處大；而且專案層的 hooks 是寫在 `settings.json` 裡，`hooks/hooks.json` 是外掛（plugin）的格式。先用 `settings.json` 的禁止清單就夠，見 §4.4 | — |

### 2.2 建議新增（3 項）

| 新增項目 | 理由 |
| --- | --- |
| `.gitignore` 加一行 `.claude/settings.local.json` | 這個檔目前**沒被 git 忽略**；只要有人 `git add .` 就會把本機路徑和寬鬆權限推上 GitHub |
| `skills/ask-owner`（業主待決題格式） | 業主偏好固定：一題一題、每題 2～4 選項、★ 標推薦、可回「全部照建議」；寫成 skill 以後每份計畫的待決題格式一致 |
| `docs/handoff/README.md`（交接資料夾慣例說明） | `docs/handoff/<名稱>/` 已有 DONE、RESULT、SUMMARY.txt、stop_*.json 等慣例，但沒寫下來；`orchestrate` skill 和人工查看都要依同一份說明 |

---

## 3. 現有檔案如何對應（只建議，不動手）

### 3.1 `AGENTS.md`、`agent.md`、`CLAUDE.md` 三者關係

| 檔案 | 誰會自動讀 | 建議角色 |
| --- | --- | --- |
| `AGENTS.md` | Coco（Codex CLI 預設讀這個） | 保留 Next.js 自動區塊原樣不刪（`agent.md` 也這樣規定）。**發現**：Coco 自動讀到的只有這段 Next.js 提醒，讀不到 `agent.md` 的專案守則；目前靠派工提示詞補。建議在標記區塊**外面**加一行「專案守則見 `agent.md`，動手前必讀」（見待決 Q2） |
| `agent.md` | 沒有工具會自動讀 | 維持為**唯一的專案守則**（克勞德和 Coco 共用）。內容有些過期（版本 0.4、還在講階段 A），建議之後更新 |
| `CLAUDE.md`（新） | 克勞德 | 薄入口，約 30 行內：用 `@AGENTS.md`、`@agent.md` 匯入；只加克勞德專屬的事——角色（規劃、規格、驗收，不施工）、每次 commit／push／合併／部署都要業主分別授權、秘密檔不讀清單、沒有金流、手機優先 |

注意：業主 Mac 預設的檔案系統不分大小寫，但 `AGENTS.md` 和 `agent.md` 名字本來就不同（多一個 S），不會互相覆蓋。

### 3.2 `docs/plan/` 與 `write-spec`、`plan-tasks`

- 兩個 skill 的產出都放 `docs/plan/`，沿用現有檔名慣例：`docs/plan/PMx_plan.md`（規格＋任務卡同一份，和 PM1～PM3 一樣）。
- `write-spec` 負責前半（範圍、不做、規格對齊、待決題）；`plan-tasks` 負責後半（任務卡、測試、驗收、停下規則）和給 Coco 的提示詞。
- Coco 提示詞目前放在 `docs/codex_pmX_prompt.txt`。建議**之後的**改放 `docs/plan/` 或 `docs/handoff/<名稱>/`；舊的不搬，免得連結斷掉。
- 本文件也放在 `docs/plan/`，屬於同類「討論用計畫」。

### 3.3 其他現有檔案

| 現有 | 對應 | 建議 |
| --- | --- | --- |
| `handoff.md`、`spec.md`、`README.md` | `discover` 讀、`deliver` 更新 | 留在根目錄不搬。`spec.md` 第 3 節里程碑表、`handoff.md`「下一步」已過期，交給下一次 `deliver` 或 `project-health` 處理 |
| `docs/PMx_REPORT.md`、`docs/pmx-notes.md`、`docs/course-page-notes.md` | `verify`、`deliver` 產出 | 不動 |
| `docs/project-memory.md` | `deliver` 更新 | 不動；和克勞德自己的記憶分開，這份是給人看的複本 |
| `docs/handoff/<名稱>/` | `orchestrate` 的工作資料夾 | 不動；補說明檔（§2.2） |
| `tests/`、`e2e/`、`ci/`、`eslint-rules/`、`scripts/`、`.github/workflows/ci.yml` | `verify` 一律透過 `npm run …` 呼叫 | 不搬、不改；skills 不得放寬守門 |
| `.superpowers/sdd/PM1_plan/` | PM1 時期另一套流程的進度帳本（資料夾自帶 `.gitignore`，不進 git） | 不搬不刪，新結構不依賴它 |

### 3.4 建議業主日後決定是否整理的檔案（本次不刪不搬）

以下都是**未進 git** 的執行紀錄或暫存，堆在根目錄和 `docs/`，會讓 `discover` 和人工查看變吵。內容我沒有逐一讀；紀錄檔可能夾帶環境資訊，**整理前不要直接 commit**。

| 路徑 | 理由 |
| --- | --- |
| `/workspace/ai-teaching-prototype/codex_refund_err.log` | 根目錄的施工紀錄（約 120 KB） |
| `/workspace/ai-teaching-prototype/codex_refund_out.log` | 同上 |
| `/workspace/ai-teaching-prototype/prompt_codex_remove_refund_course.md` | 已完成的單次派工提示詞，放在根目錄 |
| `/workspace/ai-teaching-prototype/docs/codex_*_run*.log`（約 15 個，各 100～340 KB） | 施工紀錄，適合放 `docs/handoff/` 或加入 `.gitignore` |
| `/workspace/ai-teaching-prototype/docs/claude_*_run.log`、`docs/claude_*_prompt.txt` | 規劃派工紀錄與提示詞 |
| `/workspace/ai-teaching-prototype/docs/codex_*_prompt*.txt` | 派工提示詞（PM2、PM3 的可能還有參考價值） |
| `/workspace/ai-teaching-prototype/docs/codex_watchdog.sh`、`docs/codex_sec_watchdog.sh` 與對應 `.log` | 監看腳本，屬工具而非文件 |

建議做法：搬到 `docs/handoff/archive/`，或在 `.gitignore` 加規則；由業主決定，不刪除。

---

## 4. 注意事項

### 4.1 `settings.json` 與 `settings.local.json` 分工

| | `settings.json` | `settings.local.json` |
| --- | --- | --- |
| 進 git | 是，所有工作階段共用 | 否（**要先補 `.gitignore`**） |
| 放什麼 | 專案共同的「禁止」與少量安全「允許」 | 這台機器才有的路徑、個人習慣 |
| 不放什麼 | 任何秘密、本機絕對路徑 | 秘密值（秘密不寫進任何設定檔） |
| 誰能改 | 改動等同程式碼變更，要業主同意 | 業主本人 |

### 4.2 `settings.json` 建議的保守內容（大綱，不是最終設定）

- **禁止**：讀 `.env*`、`.vercel/`、`.vercel-share-link.txt`、`.signing-key.json`、`auth.json`；執行 `env`、`printenv`、`vercel`、`git push`、`git reset`、`rm`。
- **每次詢問**：`git commit`、`git checkout`／`switch`、`npm install`。
- **允許**（唯讀或本專案必要）：`npm run lint`、`typecheck`、`test`、`guards`、`ci`、`screens`；`git status`、`git log`、`git diff`、`git ls-files`。
- 誠實說明：檔案的「禁止讀」規則管得到讀檔工具，但用指令列印檔案（例如 `cat`）屬於另一類規則，規則比對也有繞過空間。所以設定只是第二道防線，第一道仍是守則寫清楚＋允許清單越小越好。

### 4.3 現有 `.claude/settings.local.json` 的疑慮（只描述，不列值）

我只看了結構，沒有印出任何規則內容或路徑。

1. **允許 `env` 指令**：有兩條，其中一條帶萬用字元。`env` 會印出全部環境變數（可能含 token），帶萬用字元時還能拿來執行任意指令。和本專案「不讀秘密」的規定衝突。
2. **允許 `curl` 且帶萬用字元**：等於允許對任何網址收送資料，和「不連外部服務」衝突。
3. **兩條允許規則以 repo 路徑開頭並帶萬用字元**：該路徑下任何程式加任何參數都不必詢問，範圍偏大。
4. **額外開放 6 個 repo 以外的資料夾**：讀寫範圍超出本專案。
5. **檔案沒被 git 忽略**（見 §2.2）。

建議：業主自己開檔，移除第 1、2 項，第 3、4 項縮到確實需要的範圍；或授權後由 Coco 依清單修改（見 Q6）。

### 4.4 hooks 的保守做法

hooks 是「每次 Claude 用工具時自動執行的指令」，寫錯會擋住工作，寫得太寬會在背景做沒人看到的事。建議：

1. **第一階段不建 hooks**，先用 §4.2 的禁止清單。
2. 真的要用時，只用「事前阻擋」型（在工具執行前判斷，不合規就擋下並說明），例如擋讀秘密檔、擋 `vercel`／`git push`。
3. 不做這些：自動 commit／push、自動格式化改檔、每次改檔自動跑 `npm run ci`（慢、且會搶 3100／3190 連接埠）、結束時自動派工給 Coco、任何連網動作。
4. hook 腳本要進 git、內容短到業主看得懂、不讀秘密、設短逾時；新增或修改都要業主同意。

---

## 5. 業主待決問題

可以直接回「全部照建議」。

**Q1 CLAUDE.md 怎麼寫？**
- ★A 薄入口：匯入 `AGENTS.md`、`agent.md`，只加克勞德角色與授權規則
- B 把 `agent.md` 內容整份搬進 CLAUDE.md
- C 不建 CLAUDE.md，維持現狀

**Q2 怎麼讓 Coco 確實讀到 `agent.md` 的守則？**
- ★A 在 `AGENTS.md` 的 Next.js 區塊外面加一行「動手前必讀 `agent.md`」
- B 維持現狀，每次派工提示詞寫明
- C 把 `agent.md` 內容併入 `AGENTS.md`（區塊外），`agent.md` 改成轉址

**Q3 skills 先做哪些？**
- ★A 分兩批：第一批 `discover`、`write-spec`、`plan-tasks`、`verify`、`deliver`、`ask-owner`；第二批 `orchestrate`、`copy-review`、`project-health`、`add-course`
- B 範本全套一次改名做完
- C 先只做 CLAUDE.md 和 settings，skills 之後再說

**Q4 子代理（agents）留哪些？**
- ★A 只留 `code-reviewer`、`mobile-reviewer`
- B 再加 `copy-reviewer`
- C 都不用，全部由克勞德自己看

**Q5 hooks 要不要用？**
- ★A 先不用，改用 `settings.json` 的禁止清單
- B 只加一個「擋讀秘密檔與 vercel／push」的事前阻擋 hook
- C 照範本建 `hooks.json`

**Q6 現有 `settings.local.json` 的疑慮怎麼處理？**
- ★A 業主自己開檔移除 `env`、`curl` 的允許並縮小範圍；`.gitignore` 加一行交給 Coco 跟結構一起做
- B 全部由 Coco 依清單修改（業主先授權）
- C 維持現狀

---

## 6. 建議的後續步驟

| 順序 | 誰 | 做什麼 |
| --- | --- | --- |
| 1 | 業主 | 回覆 Q1～Q6（或「全部照建議」）；指定新結構要放哪個分支（建議從 `main` 另開 `chore/claude-structure`，和 PM3 分開，因為 PM3 尚未合併） |
| 2 | 業主 | 若 Q6 選 A：自己整理 `.claude/settings.local.json` |
| 3 | 克勞德 | 依決定寫施工規格 `docs/plan/STRUCT_plan.md`（檔案清單、每個檔案的內容大綱、驗收條件）與 Coco 提示詞 |
| 4 | Coco | 經 herdr＋airun 接單，只建結構檔（CLAUDE.md、`.claude/settings.json`、選定的 skills／agents、`.gitignore` 一行等），不改程式碼；跑 `npm run lint` 與 `npm run guards`（確認新檔沒有真名等匿名問題） |
| 5 | 克勞德 | 驗收：用新 CLAUDE.md 開新工作階段試跑一次 `discover` 和 `verify`，確認禁止清單有效、Coco 讀得到守則；寫白話摘要 |
| 6 | 業主 | 看結果後**分別**授權 commit、push、開 PR、合併；這次不涉及部署 |
| 7（之後） | 業主決定 | 是否整理 §3.4 的雜物檔；是否更新過期的 `spec.md`／`handoff.md`／`agent.md`（可交給第一次 `deliver`） |
