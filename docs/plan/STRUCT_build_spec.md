# 仁品創課：Claude 專案結構施工規格（STRUCT）

狀態：業主已決定，待派工給 Coco<br>
撰寫：克勞德，2026-11-09<br>
分支：`chore/claude-structure`（從 `main` `d142dd7` 開出）；`phase/pm3-upload` 一律不碰<br>
依據：業主最終決定 12 條（本文 §1）＞ `docs/plan/claude_structure_proposal.md`（兩者不同時以業主決定為準）<br>
施工卡：`docs/plan/STRUCT_coco_card.md`（Coco 照卡做；檔案完整內容都在本文 §4）

---

## 0. 一句話

只建「結構檔」：把守則併成一份 `AGENTS.md`、加 `CLAUDE.md`、加 `.claude/` 裡的設定、hook、驗收標準、6 個 skills、2 個唯讀審查 agents，再補一份交接資料夾說明。不改任何程式碼與測試，做完 `E2E_PORT=3190 npm run ci` 仍要全綠。

---

## 1. 業主決定（本規格的依據）

1. `AGENTS.md` 是唯一主守則：併入 `agent.md` 的規則，加上業主硬規則；Next.js 自動區塊（`<!-- BEGIN:nextjs-agent-rules -->` 到 `<!-- END:nextjs-agent-rules -->`）一字不改。
2. `agent.md` 改成一行，指向 `AGENTS.md`（不刪檔）。
3. `CLAUDE.md`：`@AGENTS.md` 匯入＋克勞德角色＋skills／agents 清單。
4. `.gitignore` 加 `.claude/settings.local.json`。
5. `docs/handoff/README.md`：交接資料夾慣例與 herdr＋airun 派工方式。
6. `.claude/settings.json`：`permissions.deny`＋一個 PreToolUse hook（腳本進 git）。
7. `.claude/settings.local.json`：用程式移除 env、curl、paperclip 相關允許規則與 `additionalDirectories`，不刪檔。
8. `.claude/rules/testing-policy.md`；不建 `coding-standards.md`。
9. skills：`discover`、`plan-tasks`（含 write-spec）、`orchestrate`、`verify`、`deliver`、`ask-owner`。
10. agents：`code-reviewer`、`mobile-reviewer`（工具只給唯讀）。
11. `docs/_archive/`：本次**不建、不搬**，只在 §9 列建議清單等業主核准。
12. 完成後 `E2E_PORT=3190 npm run ci` 全綠；`npm run guards` 不因新檔失敗。

---

## 2. 檔案清單

| # | 動作 | 完整路徑 | 進 git | 內容來源 |
| --- | --- | --- | --- | --- |
| F1 | 修改（只在檔尾追加） | `/workspace/ai-teaching-prototype/AGENTS.md` | 是 | §4.1 |
| F2 | 修改（整檔換成一行） | `/workspace/ai-teaching-prototype/agent.md` | 是 | §4.2 |
| F3 | 新增 | `/workspace/ai-teaching-prototype/CLAUDE.md` | 是 | §4.3 |
| F4 | 修改（檔尾追加兩行） | `/workspace/ai-teaching-prototype/.gitignore` | 是 | §4.4 |
| F5 | 新增 | `/workspace/ai-teaching-prototype/docs/handoff/README.md` | 是 | §4.5 |
| F6 | 新增 | `/workspace/ai-teaching-prototype/.claude/settings.json` | 是 | §4.6 |
| F7 | 新增 | `/workspace/ai-teaching-prototype/.claude/hooks/block-dangerous.py` | 是 | §4.7 |
| F8 | 修改（用程式） | `/workspace/ai-teaching-prototype/.claude/settings.local.json` | **否** | §4.8 |
| F9 | 新增 | `/workspace/ai-teaching-prototype/.claude/rules/testing-policy.md` | 是 | §4.9 |
| F10 | 新增 | `/workspace/ai-teaching-prototype/.claude/skills/discover/SKILL.md` | 是 | §4.10 |
| F11 | 新增 | `/workspace/ai-teaching-prototype/.claude/skills/plan-tasks/SKILL.md` | 是 | §4.11 |
| F12 | 新增 | `/workspace/ai-teaching-prototype/.claude/skills/orchestrate/SKILL.md` | 是 | §4.12 |
| F13 | 新增 | `/workspace/ai-teaching-prototype/.claude/skills/verify/SKILL.md` | 是 | §4.13 |
| F14 | 新增 | `/workspace/ai-teaching-prototype/.claude/skills/deliver/SKILL.md` | 是 | §4.14 |
| F15 | 新增 | `/workspace/ai-teaching-prototype/.claude/skills/ask-owner/SKILL.md` | 是 | §4.15 |
| F16 | 新增 | `/workspace/ai-teaching-prototype/.claude/agents/code-reviewer.md` | 是 | §4.16 |
| F17 | 新增 | `/workspace/ai-teaching-prototype/.claude/agents/mobile-reviewer.md` | 是 | §4.17 |
| R1 | 新增（施工紀錄） | `/workspace/ai-teaching-prototype/docs/handoff/STRUCT/REPORT.md` | 由業主決定 | 卡片「完成回報」 |

**不建**：`.claude/rules/coding-standards.md`、`docs/_archive/`、任何 `hooks/hooks.json`、任何施工型 agent。
**不改**：其他所有檔案（含 `README.md` 第 11 行仍寫「先讀 agent.md」——因 `agent.md` 會轉址，不影響；要不要改留給之後的 `deliver`）。

「進 git」只是說明將來 commit 時要加哪些檔；**本次 Coco 不 commit**。

---

## 3. 每個檔案的驗收條件

### 3.1 條件

| # | 驗收條件 |
| --- | --- |
| F1 | 前 9 行（Next.js 區塊）和 `HEAD` 版一字不差；只有新增、沒有刪除；含「業主硬規則」；`agent.md` 原規則 1～11 都在 |
| F2 | 只剩一行，且指向 `AGENTS.md` |
| F3 | 第一行是 `@AGENTS.md`；列出 6 個 skills、2 個 agents |
| F4 | `.claude/settings.local.json` 被 git 忽略；原有 `.env.local`、`.anonymity-strings` 兩行仍在（G-12 結構檢查要用） |
| F5 | 含檔名慣例表與 herdr＋airun 派工段 |
| F6 | 合法 JSON；頂層只有 `permissions`、`hooks`；`permissions` 裡只有 `deny`；沒有本機絕對路徑 |
| F7 | Python 語法正確（不產生 `__pycache__`）；§5 的 46 個測試全部符合（`FAIL=0`） |
| F8 | 合法 JSON；沒有 env／printenv／set／curl／paperclip 相關允許規則；沒有 `additionalDirectories`；檔案仍在、權限仍是 600 |
| F9 | 含 `E2E_PORT=3190`、390、1280、「未驗證」 |
| F10～F15 | 6 個 SKILL.md 都在；開頭是 `---` frontmatter，`name:` 與資料夾同名，有 `description:` |
| F16～F17 | 2 個 agent 檔都在；frontmatter 有 `name`、`description`、`tools`；`tools` 只含 `Read`、`Grep`、`Glob` |
| 範圍 | 分支仍是 `chore/claude-structure`、HEAD 仍是 `d142dd7`（沒有 commit）；已追蹤檔只改了 `.gitignore`、`AGENTS.md`、`agent.md`；新增檔正好 13 個（F3、F5、F6、F7、F9～F17）；`settings.local.json` 不出現在 git 狀態 |
| CI | `E2E_PORT=3190 npm run ci` exit 0；數字與基準相同：Vitest 254、守門測試 29、E2E 130 通過／4 略過、對比 198（非預期不通過 0）。基準出處：`main` 上 `318fe2d` 的 `handoff.md` 安全升級段 |
| CI 後 | CI 跑完（含 `next build`）後，`AGENTS.md`、`CLAUDE.md` 的 sha256 和 CI 前相同 |

### 3.2 結構檢查指令（一次跑完，不需要 node_modules）

在 repo 根目錄用 bash 執行，整段複製：

````text
cd /workspace/ai-teaching-prototype
echo "F1 $(git show HEAD:AGENTS.md | diff -q - <(head -n 9 AGENTS.md) >/dev/null && echo SAME || echo DIFF)"
echo "F1 刪除行數=$(git diff --numstat HEAD -- AGENTS.md | cut -f2)"
echo "F1 硬規則=$(grep -c '業主硬規則' AGENTS.md) 規則11=$(grep -c '^11\. \*\*語言' AGENTS.md)"
echo "F2 行數=$(wc -l < agent.md) 指向=$(grep -c 'AGENTS.md' agent.md)"
echo "F3 第一行=$(head -n 1 CLAUDE.md) 清單=$(grep -oE '`(discover|plan-tasks|orchestrate|verify|deliver|ask-owner|code-reviewer|mobile-reviewer)`' CLAUDE.md | sort -u | wc -l)"
echo "F4 $(git check-ignore -q .claude/settings.local.json && echo IGNORED || echo NOT_IGNORED) 舊兩行=$(grep -cxE '\.env\.local|\.anonymity-strings' .gitignore)"
echo "F5 關鍵字=$(grep -oE 'STOP\.json|OWNER\.txt|stop_N\.json|\.jobid|loop\.log|SUMMARY\.txt|RESULT|DONE|airun|herdr' docs/handoff/README.md | sort -u | wc -l)"
python3 -I -c 'import json;d=json.load(open(".claude/settings.json"));print("F6", sorted(d), sorted(d["permissions"]))'
echo "F6 絕對路徑=$(grep -c '/workspace' .claude/settings.json)"
python3 -I -c 'import ast,sys;ast.parse(open(sys.argv[1],encoding="utf-8").read());print("F7 PY_OK")' .claude/hooks/block-dangerous.py
echo "F8 權限=$(stat -c %a .claude/settings.local.json)"
echo "F9 關鍵字=$(grep -oE 'E2E_PORT=3190|390|1280|未驗證' .claude/rules/testing-policy.md | sort -u | wc -l)"
echo "範圍 分支=$(git branch --show-current) HEAD=$(git rev-parse --short=7 HEAD)"
echo "範圍 已追蹤改動：$(git diff --name-only | tr '\n' ' ')"
echo "範圍 新增檔數=$(git status --short -uall -- CLAUDE.md .claude docs/handoff/README.md | grep -c '^??')"
echo "範圍 local出現=$(git status --short -uall --ignored=no -- .claude/settings.local.json | wc -l)"
````

預期輸出（逐行對照）：

```
F1 SAME
F1 刪除行數=0
F1 硬規則=1（或以上） 規則11=1
F2 行數=1 指向=1
F3 第一行=@AGENTS.md 清單=8
F4 IGNORED 舊兩行=2
F5 關鍵字=10
F6 ['hooks', 'permissions'] ['deny']
F6 絕對路徑=0
F7 PY_OK
F8 權限=600
F9 關鍵字=4
範圍 分支=chore/claude-structure HEAD=d142dd7
範圍 已追蹤改動：.gitignore AGENTS.md agent.md
範圍 新增檔數=13
範圍 local出現=0
```

F7 的 hook 測試見 §5（卡片 T6）；F8 另跑 §4.8 的檢查程式（印 `LOCAL_OK`）；F10～F17 跑 §6 的檢查程式。

---

## 4. 檔案完整內容

**複製規則**：每個檔案的內容放在 `````text` 和 ````` 之間（四個反引號），**逐字複製兩行之間的全部內容**，不含這兩行本身；檔案最後要有一個換行。不要自己加字、改字、改排版。

### 4.1 F1 `AGENTS.md`（在現有第 9 行 `<!-- END:nextjs-agent-rules -->` 之後追加）

做法：**不要動前 9 行**。在檔尾先加一個空行，再把下面內容追加上去（建議用 `cat >> AGENTS.md <<'EOF'`，或程式追加）。

````text

# 仁品創課原型：代理人守則（唯一主守則）

狀態：業主核定，2026-11-09 起生效（由 `agent.md` v0.4 併入）

本檔是本 repo **唯一的**代理人守則，克勞德（Claude Code）、Coco（Codex）與其他代理人共用。上方 `BEGIN/END:nextjs-agent-rules` 標記之間是 Next.js 自動維護的區塊，**標記內一字不改、不刪**；專案規則一律寫在標記外（本段以下）。`agent.md` 只剩一行轉址；克勞德另讀 `CLAUDE.md`（角色與工具清單）。

本 repo 是**非產品原型**（mock 資料、只在本機預覽）。

## 業主硬規則（不得例外）

1. **push、部署、合併都要業主分別授權**：三件事各自要一次明確同意；同意其中一件不代表同意其他件，這次同意也不代表下次同意。
2. **刪除任何檔案前，先列出完整路徑，經業主同意才刪**：包含暫存檔、紀錄檔、建置產物與交接資料夾內的檔案。需要清理時停下來列清單。
3. **不准讀秘密**：`~/.secrets`、`.env*`、`.signing-key.json`、`auth.json`、`.vercel/`、`.vercel-share-link.txt`。不開啟、不印出、不複製、不 commit。
4. **不准執行 `env`、`printenv`、`set`**（會印出全部環境變數，可能含 token）。
5. **仁品創課沒有金流**：不加付款功能、不加任何金流商（套件、SDK、環境變數、網址、文案都不加）。畫面上的「購買」只是佔位。

## 閱讀順序

1. [`handoff.md`](handoff.md)：目前狀態、下一步、待決事項。
2. [`spec.md`](spec.md)：原型範圍、決定、里程碑、守門。
3. [`README.md`](README.md)：如何執行、頁面、指令、隱私規則。
4. [`docs/PM0_REPORT.md`](docs/PM0_REPORT.md)、[`docs/pm0-notes.md`](docs/pm0-notes.md)、[`docs/course-page-notes.md`](docs/course-page-notes.md) 與之後各階段報告：實作結果與偏離計畫之處。
5. 完整計畫（在 `Healon/ai-teaching-web` 的 `docs/design/`）：`prototype_work_plan.md`（原型工作計畫）、`design_plan_v0.4.md`（設計計畫）。
6. 交接資料夾慣例與派工方式：[`docs/handoff/README.md`](docs/handoff/README.md)。

## 規則

1. **先規格後實作**：要改範圍或行為，先看 `spec.md` 與計畫文件是否已決定；沒有決定的事寫成「待決」，不要默默補定。只做業主要求的範圍，不加範圍。
2. **守門 G-01～G-12 不得繞過**：不得停用、放寬或跳過任何守門與自訂 ESLint 規則；要改規則須同時改測試並向業主說明。完成前跑 `npm run ci`（本機用 `E2E_PORT=3190 npm run ci`）。
3. **匿名**：講師一律「講師 A／B」；真名、真實站名、公司名、個人 email 不進 git、不進 fixture、不進文件、不進測試。真名只放不進 git 的 `.env.local`。提交前跑 `npm run guards`。
4. **不連真實網路與服務**：不連資料庫、影片、寄信、金流或任何外部 API；不加 Supabase、Resend、Stripe 等套件與環境變數（G-03、G-04）；元件不從網路載字型或資源。
5. **不放金鑰**：不提交 `.env.local`、token、密碼；repo 只放 `.env.example`。
6. **不部署、不公開**：不部署 Vercel、不把 repo 改公開、不分享給受測者，除非業主明確同意（見業主硬規則 1）；分享前須先問業主 Vercel 方案、商業使用與保護方式（PC-11）。
7. **git 慣例**：作者 `Prototype Dev <proto@localhost>`；commit 訊息用 `feat:`／`fix:`／`docs:`／`test:`／`chore:` 前綴；不重寫已推送的歷史、不 force push；push 與合併照業主硬規則 1；建議開分支＋PR。commit 時用明確檔名 `git add <路徑>`，不要 `git add .`／`-A`（repo 裡有大量未追蹤的紀錄檔）。
8. **資料層邊界**：元件只吃 props；容器只經 `getRepos(ctx)`；時間只來自 `ctx.now`；`localStorage`／`sessionStorage` 只在 `lib/client-store`；頁面不直接 import fixtures。
9. **不宣稱未驗證的事**：沒有親自執行過的檢查，不要寫成「通過」；數字要附出處（指令輸出或報告）。尚未驗證的項目寫「未驗證」。CI 結果以 GitHub Actions 實際紀錄為準。
10. **回報偏離**：與計畫不同之處記在 `docs/*-notes.md` 並請業主確認。
11. **語言**：文件與畫面文案用繁體中文（台灣用語）；台北時間。

## 分工

- **克勞德**：規劃、規格、驗收；不施工。細節見 `CLAUDE.md`。
- **Coco**：照 `docs/plan/` 的施工卡施工；卡片沒寫的不做。遇到需要業主決定、刪除、秘密、推送／合併／部署時，寫 `docs/handoff/<名稱>/STOP.json`（`{"type":"owner","detail":"…"}`）後停下；卡片或規格有錯時寫 `{"type":"spec","detail":"…"}`。
- 派工與交接檔慣例：`docs/handoff/README.md`。

## 常用指令

```bash
npm ci && cp .env.example .env.local   # 只在業主本人建立環境時使用；代理人不讀 .env*
npm run dev        # http://127.0.0.1:3000
npm run ci         # lint → typecheck → test → guards → build → e2e
E2E_PORT=3190 npm run ci   # 本機驗收一律用 3190；不要干擾 3100
```

本機注意：保留既有 `.claude/`；`.claude/settings.local.json` 是本機設定，不進 git。環境若繼承了 G-04 禁用的變數名稱，只能在子程序 `unset` 該變數名稱後重跑，不得讀取或印出其值、不得改守門。

## 歷史紀錄：階段 A 接手注意（checkout-phase-a，自 agent.md 搬入）

本次僅前端原型：購買卡為價格／期限／立即購買與佔位，沒有購物車頁（結帳即確認入口）；結帳含 4 步、購買人唯讀提示、必填台灣手機與同意、收合發票、付款一句說明、BR-32 退款／FAQ（退款說明只在結帳頁）、訂單明細。永不停用送出；錯誤摘要聚焦並保留輸入。沒有登入閘、會員串接與訂單持久化。

只允許手機字串的 sessionStorage 登入交接，實作集中 lib/client-store，其他離開與成功建立清除；發票與同意不得暫存。條款本文保持空白佔位，`TERMS_VERSION="placeholder"`；正式上線必須先取得經審定本文與版本。新增單元／E2E／axe／截圖與計數見 `docs/course-page-notes.md`。此機驗證用 `E2E_PORT=3190 npm run ci`；不要干擾 3100，不提交／推送或切換本分支，保留既有 `.claude/`。

階段 A 本機完整 CI：`E2E_PORT=3190 npm run ci` 全綠，Vitest 214、守門測試 29、E2E 106 通過／4 略過（基準 159／29／72＋4 略過）；對比 157 組，非預期不通過 0。G-12 目前只做結構檢查，真名禁用字串未提供。
````

### 4.2 F2 `agent.md`（整檔換成下面一行）

````text
本專案守則已併入 [`AGENTS.md`](AGENTS.md)（唯一主守則），請改讀該檔；本檔不再放規則。
````

### 4.3 F3 `CLAUDE.md`

````text
@AGENTS.md

# 克勞德在仁品創課的角色

上面匯入的 `AGENTS.md` 是唯一主守則；本檔只補克勞德專屬的事。兩者衝突時，以業主最新指示＞`AGENTS.md`＞本檔。

## 角色與界線

- 克勞德**只做規劃、規格、驗收**。施工（改程式、測試、設定、套件）由 Coco 做；克勞德不施工，也不開施工型分身。
- 克勞德可以寫：`docs/plan/` 的規格與施工卡、`docs/handoff/<名稱>/` 的摘要與驗收報告、`OWNER.txt`。其他檔案要業主明確指示。
- 克勞德不 commit；push、部署、合併照 `AGENTS.md` 業主硬規則 1，每件都要業主分別授權。
- 刪除、秘密、金流照 `AGENTS.md` 業主硬規則 2～5。
- `.claude/settings.json` 有禁止清單和一個擋危險指令的 hook。被擋時照訊息問業主，**不要換寫法繞過**（例如包進 `bash -c`、改用 python 讀檔）。
- 驗收標準：`.claude/rules/testing-policy.md`。
- 問業主一律用 `ask-owner` 格式；回報用白話繁體中文，數字附出處，沒跑過寫「未驗證」。
- 業主常用手機看預覽：驗收一定看 390 寬。

## Skills（`.claude/skills/`）

| 名稱 | 什麼時候用 |
| --- | --- |
| `discover` | 開工或接手前：盤點分支、最新報告、交接資料夾，回報現況、過期文件、建議下一步 |
| `plan-tasks` | 寫規格（範圍／不做／規格對齊／待決題）＋任務卡＋給 Coco 的施工卡 |
| `orchestrate` | 經 herdr＋airun 派工給 Coco、追進度、遇停下就停 |
| `verify` | 驗收 Coco 的成果：跑 CI、比對基準數字、看 390／1280、寫驗收報告 |
| `deliver` | 交付：寫報告、更新 handoff／spec／project-memory、給業主白話摘要，並列出要業主分別授權的動作 |
| `ask-owner` | 問業主待決題的固定格式（一題一事、2～4 選項、★推薦、可回「全部照建議」） |

## Agents（`.claude/agents/`，都只有唯讀工具）

| 名稱 | 什麼時候用 |
| --- | --- |
| `code-reviewer` | 驗收時審 Coco 的程式修改：資料層邊界、匿名、守門有沒有被放寬、金流／外部服務、lint 攔不到的寫法 |
| `mobile-reviewer` | 驗收時專看 390 寬手機體驗，並列出要業主用手機親自確認的項目 |
````

### 4.4 F4 `.gitignore`（檔尾追加）

先確認檔案最後一行有換行，再追加：

````text

# Claude 本機設定（含本機路徑與個人權限，不進 git）
.claude/settings.local.json
````

### 4.5 F5 `docs/handoff/README.md`

````text
# 交接資料夾慣例（docs/handoff/）

每件派出去的 AI 工作有一個資料夾：`docs/handoff/<名稱>/`。名稱例：`PM3`（施工）、`PM3plan`（規劃）、`PM3fix`（修正）、`STRUCT`。同一件事重派時沿用同一個資料夾。

## 檔案慣例

| 檔名 | 誰寫 | 意思 |
| --- | --- | --- |
| `claude_*.txt` | 派工者／ailoop | 給克勞德的提示詞。`_0`、`_1`… 是第幾輪；只有一輪時可寫 `claude.txt` |
| `claude_*.log` | airun／ailoop | 克勞德的執行紀錄，最後一行 `EXIT=數字` |
| `coco_*.txt` | ailoop | 給 Coco 的提示詞（施工卡＋自動交接規則） |
| `coco_*.log` | airun／ailoop | Coco 的執行紀錄，最後一行 `EXIT=數字` |
| `*.jobid` | airun | 監控登記的工作編號（第一行是 id） |
| `loop.log` | ailoop | 流程紀錄：何時開始、第幾次交給克勞德、最後結果 |
| `DONE` | 執行指令 | 空檔，代表「這一次執行跑完了」（不論成敗）。ailoop 每輪開始前會先清掉再等它出現 |
| `RESULT` | ailoop | 一行最終結果：`DONE` 完成、`OWNER` 等業主、`MAXED` 來回 3 次仍未完成 |
| `STOP.json` | 施工者（Coco） | 停下時才寫：`{"type":"owner","detail":"…"}` 需要業主決定、推送／合併／部署／雲端設定、秘密、刪除；`{"type":"spec","detail":"…"}` 卡片或規格有錯、結果和卡片不符。正常完成**不要**建立 |
| `stop_N.json` | ailoop | 第 N 輪 `STOP.json` 的留存複本 |
| `OWNER.txt` | 克勞德 | 克勞德判斷要業主決定時寫：問題＋選項（`ask-owner` 格式） |
| `SUMMARY.txt` | 克勞德 | 給業主的白話摘要，10 行內 |
| `REPORT.md` | Coco | 施工驗收紀錄（指令、exit code、數字）。選用 |
| `VERIFY.md` | 克勞德 | 驗收報告（`verify` skill 產出）。選用 |
| `pane.txt`、`pane_id.txt` | 派工者 | herdr pane 編號。選用 |

業主看結果的順序：`RESULT` → `SUMMARY.txt` → `STOP.json`／`stop_N.json`／`OWNER.txt` → `loop.log`。

## 派工方式：herdr＋airun

依 `/workspace/ai-monitor/docs/grok_dispatch_sop.md` 的「透過 herdr 派工」一節。

- **自動交接迴圈（施工用）**：`/workspace/bin/ailoop.sh <專案目錄> <施工卡（相對專案）> <名稱> [階段，預設 implement]`。它會開 herdr workspace、用 airun 包住 Coco；Coco 寫 `type=spec` 的 `STOP.json` 時交給克勞德修規格後續做，最多 3 次；`type=owner` 或克勞德寫 `OWNER.txt` 時直接停下等業主。
- **單獨開克勞德**：在原本指令前加 `airun --log <紀錄檔> --`，例如：

      herdr pane run $PANE "cd $P; /workspace/ai-monitor/bin/airun --log $H/claude.log -- claude --model claude-opus-5-5 -p \"\$(cat $H/claude.txt)\" --dangerously-skip-permissions > $H/claude.log 2>&1; echo EXIT=\$? >> $H/claude.log; touch $H/DONE"

- airun 規定（摘要）：
  - 登記失敗不擋工作，但紀錄檔第一行會印 `監控登記略過：<代碼>`，看到要回報業主。
  - 預設節點：克勞德 `plan`、Coco `implement`；要改加 `--stage`。
  - 克勞德的 `--session-id` 由 airun 自動加。
  - 不要在 airun 外面再包 `jobctl add`，也不要 airun 包 airun。
  - `STOP.json` 的 `type` 為 `owner` 或有 `OWNER.txt` → 監控顯示「等業主」；其他 `type` → 紅燈「停下未完成」。
- 不得停止或重啟 tmux session `ai_monitor_collector`。

## 規則

- 交接資料夾裡的檔案**不要手動刪除**；要清理先列完整路徑問業主。
- 紀錄檔可能夾帶環境資訊。目前只有本 README 預定進 git；其他交接檔要不要進 git 由業主決定，commit 前要確認。
````

### 4.6 F6 `.claude/settings.json`

````text
{
  "permissions": {
    "deny": [
      "Bash(env)",
      "Bash(env:*)",
      "Bash(printenv)",
      "Bash(printenv:*)",
      "Bash(set)",
      "Bash(set:*)",
      "Bash(curl:*)",
      "Bash(vercel:*)",
      "Bash(npx vercel:*)",
      "Bash(git push:*)",
      "Bash(rm -rf:*)",
      "Read(**/.env*)",
      "Read(**/.vercel/**)",
      "Read(**/.vercel-share-link.txt)",
      "Read(**/.signing-key.json)",
      "Read(**/auth.json)",
      "Read(~/.secrets/**)",
      "Edit(**/.env*)",
      "Edit(**/.vercel/**)",
      "Edit(**/.signing-key.json)"
    ]
  },
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash|Read",
        "hooks": [
          {
            "type": "command",
            "command": "python3 -I \"$CLAUDE_PROJECT_DIR/.claude/hooks/block-dangerous.py\"",
            "timeout": 5
          }
        ]
      }
    ]
  }
}
````

說明（不用寫進檔案）：
- `deny` 是第一層，hook 是第二層；兩層都只「擋」，不自動 commit、不自動測試、不自動格式化、不連網。
- `timeout: 5` 是 hook 的逾時（秒）。
- 刻意不放 `allow`：允許範圍越小越好。
- hook 只對克勞德生效；Coco（Codex）不讀 `.claude/`，Coco 的界線靠 `AGENTS.md`＋施工卡。

### 4.7 F7 `.claude/hooks/block-dangerous.py`

這份腳本克勞德已在記憶體中試跑過 §5 全部案例（沒有建立檔案），結果全部符合預期。

````text
#!/usr/bin/env python3
"""仁品創課 PreToolUse hook：只擋危險指令與讀秘密檔。
被擋：印原因到 stderr，exit 2（Claude 會看到原因）。放行：exit 0，不輸出。
只讀 stdin 的 JSON；不連網、不寫檔、不讀其他檔。逾時由 settings.json 設定（5 秒）。"""
import json
import re
import sys

END = r"(?![\w.-])"  # 指令名後面不能接字母、數字、. 或 -（所以 settings、envsubst 不會被擋）
# 指令「分段開頭」是這些就擋（分段＝用 ; && || | & 換行 ( ) $( ` 切開）
BLOCK_START = [
    (r"(env|printenv|set)" + END, "會印出環境變數，可能含秘密（env／printenv／set）"),
    (r"curl" + END, "不准連外部網路（curl）"),
    (r"((npx|bunx|pnpm\s+dlx)\s+|npm\s+exec\s+)?vercel" + END, "部署相關，需業主授權（vercel）"),
    (r"git(\s.*)?\spush" + END, "推送需業主授權（git push）"),
]
# 指令或路徑中出現這些就擋（秘密檔）
SECRET = re.compile(r"(^|[\s/'\"=<:~])(\.env|\.vercel|\.signing-key\.json|auth\.json|\.secrets)")
# 分段開頭可略過的前綴：空白、引號、VAR=值、sudo、bash -c 等
PREFIX = re.compile(r"^(\s|[{!'\"]|\w+=\S*\s|(sudo|command|exec|nohup|time|xargs|then|do|else)\s|(ba|z)?sh\s+-\w*c\s)+")


def block(reason):
    print(f"已被專案 hook 擋下：{reason}。如確有需要，請先問業主。", file=sys.stderr)
    sys.exit(2)


def is_rm_rf(seg):
    t = seg.split()
    if not t or t[0] != "rm":
        return False
    flags = [x for x in t[1:] if x.startswith("-")]
    short = "".join(x[1:] for x in flags if not x.startswith("--"))
    has_r = "r" in short.lower() or "--recursive" in flags
    has_f = "f" in short or "--force" in flags
    return has_r and has_f


try:
    data = json.load(sys.stdin)
except Exception:
    block("hook 讀不到輸入，保守擋下")

tool = data.get("tool_name", "")
args = data.get("tool_input") or {}

if tool == "Read":
    if SECRET.search(str(args.get("file_path", ""))):
        block("不准讀秘密檔（.env*、.vercel*、.signing-key.json、auth.json、.secrets）")
elif tool == "Bash":
    cmd = str(args.get("command", ""))
    if SECRET.search(cmd):
        block("指令碰到秘密檔（.env*、.vercel*、.signing-key.json、auth.json、.secrets）")
    for seg in re.split(r"&&|\|\||[;|&\n()`]", cmd):
        seg = PREFIX.sub("", seg)
        if is_rm_rf(seg):
            block("不准 rm -rf；要刪除請先列完整路徑問業主")
        for pattern, reason in BLOCK_START:
            if re.match(pattern, seg):
                block(reason)
sys.exit(0)
````

設計說明（不用寫進檔案）：
- `set`、`env`、`curl`、`vercel` 都只看「分段開頭」，所以 `git config`、`settings.json`、`grep -rn "vercel" docs` 不會被誤擋。
- 秘密檔清單除了業主指定的 `.env*`、`.vercel*`、`.signing-key.json`，另依業主硬規則 3 補了 `auth.json`、`.secrets`。
- 讀不到輸入時保守擋下（exit 2）。
- 已知限制（誠實說明）：hook 是第二道防線，不是萬無一失。例如 `git stash push`、`git commit -m "... push"` 會被誤擋（克勞德本來就不做這兩件）；用 python 等程式間接讀檔則擋不到——這靠守則與 `CLAUDE.md`「不要繞過」來管。

### 4.8 F8 `.claude/settings.local.json`（用程式修改，不刪檔、不印內容）

規定：
- **不要**用 `cat`、編輯器或任何方式顯示原內容；**不要**另存備份（備份檔會帶出本機路徑，之後又要刪）。
- 只能執行下面這段程式。它只印鍵名與條數，不印規則值或路徑。

修改程式（在 repo 根目錄執行）：

````text
python3 -I - <<'PY'
import json, re
p = ".claude/settings.local.json"
d = json.load(open(p))
perm = d.get("permissions", {})
def bad(r):
    return bool(re.match(r"^Bash\(\s*(env|printenv|set)\b", r)) or "curl" in r.lower() or "paperclip" in r.lower()
for k in ("allow", "ask"):
    if k in perm:
        perm[k] = [r for r in perm[k] if not bad(r)]
perm.pop("additionalDirectories", None)
with open(p, "w") as f:
    json.dump(d, f, ensure_ascii=False, indent=2)
    f.write("\n")
print("頂層鍵：", sorted(d))
print("permissions 鍵：", sorted(perm))
print("allow 剩幾條：", len(perm.get("allow", [])))
PY
````

預期輸出（克勞德事先只數過結構，沒看內容）：頂層鍵 `['permissions']`；permissions 鍵 `['allow', 'defaultMode']`；allow 剩 0 條。若不同，只要下面檢查印 `LOCAL_OK` 就算通過，並把三行輸出照抄進 `REPORT.md`。

檢查程式：

````text
python3 -I - <<'PY'
import json, re
d = json.load(open(".claude/settings.local.json"))
perm = d.get("permissions", {})
rules = perm.get("allow", []) + perm.get("ask", [])
bad = [r for r in rules if re.match(r"^Bash\(\s*(env|printenv|set)\b", r) or "curl" in r.lower() or "paperclip" in r.lower()]
ok = not bad and "additionalDirectories" not in perm
print("LOCAL_OK" if ok else "LOCAL_FAIL（不印內容）")
PY
````

### 4.9 F9 `.claude/rules/testing-policy.md`

````text
# 克勞德的驗收標準（testing-policy）

克勞德驗收 Coco 的成果時照本檔判斷。沒有親自跑過的，一律寫「未驗證」。

## 1. 什麼才算「通過」

1. **全套 CI**：`E2E_PORT=3190 npm run ci` exit 0（lint → typecheck → test → guards → build → e2e）。本機一律用 3190，不要用 3100（留給其他工作）。
2. **數字附出處**：從 CI 輸出抄 Vitest 通過數、守門測試（`node --test`）通過數、E2E 通過／略過數、對比組數與「非預期不通過」數，註明紀錄檔路徑。
3. **和基準比**：基準取最近一次報告（`docs/PM*_REPORT.md`、`handoff.md` 或該階段計畫的結果段）。數字變少、略過變多，都要有卡片寫明的理由，否則不通過。
4. **兩種寬度都測**：Playwright 的 `mobile-390` 與 `desktop-1280` 兩個 project 都要跑到；畫面有改時要看 `npm run screens` 產生的 390 寬截圖。
5. **無障礙**：axe 檢查要在深色與淺色兩種主題都過。
6. **守門沒被放寬**：以下檔案若有改動，必須是卡片明確要求，否則不通過：`ci/`、`eslint-rules/`、`eslint.config.mjs`、`playwright.config.ts`、`vitest.config.ts`、`.github/`、`package.json`、`package-lock.json`。測試裡新增 `skip`、`only`、加長 timeout、加 retries 也算放寬。
7. **匿名**：`npm run guards` 通過；新檔不得有真名、真實站名、公司名、個人 email。
8. **沒有金流、不連外部服務**：不得出現金流商名稱、付款 SDK、外部 API 網址或新套件。
9. **範圍**：`git diff --name-only <基準>` 只含卡片列出的檔案。

## 2. 不穩定（flaky）的處理

- 不得自行加 retries、加長 timeout、改 workers 讓測試變綠。
- 可以為了「分類原因」重跑一次，兩次結果都要記下；仍失敗就寫成待決或修正卡。

## 3. 結論只有三種

- **通過**：上面全部符合。
- **有條件通過**：主要項目符合，列出未驗證或需業主確認的項目（例如要業主用手機親自看的地方）。
- **不通過**：列出原因與修正卡（交回 Coco）。

## 4. 驗收報告

寫在 `docs/handoff/<名稱>/VERIFY.md`：結論、跑過的指令與 exit code、數字與出處、和基準的差異、未驗證項目、要業主手機確認的清單。

## 5. 驗收時也要守的事

- 不讀秘密檔、不執行 `env`／`printenv`／`set`。
- 不 commit、不 push、不合併、不部署。
- 不刪檔；CI 產生的暫存（例如 `test-results/`）不清理，需要清理就列路徑問業主。
````

### 4.10 F10 `.claude/skills/discover/SKILL.md`

````text
---
name: discover
description: 仁品創課開工或接手前的盤點。讀 handoff.md、spec.md、最新報告與交接資料夾、git 狀態，回報現在在哪、卡在哪、哪些文件過期、建議下一步。只讀不改。
---

# discover：開工前盤點

只讀，不改任何檔案。

## 步驟

1. git 狀態：`git branch --show-current`、`git log --oneline -10`、`git status --short`。未追蹤檔很多是舊紀錄，只算數量、不逐一打開。
2. 讀 `handoff.md`、`spec.md`、`README.md` 的指令段（`AGENTS.md` 已自動載入）。
3. 找最新的 `docs/PM*_REPORT.md`、`docs/pm*-notes.md`、`docs/plan/` 裡最新的計畫或規格。
4. 找 `docs/handoff/` 最新修改的資料夾，看 `RESULT`、`SUMMARY.txt`、`STOP.json`／`stop_N.json`、`OWNER.txt`、`loop.log`（檔名意思見 `docs/handoff/README.md`）。
5. 大型 `*.log` 只看最後 50 行，不轉貼可能含環境資訊的段落。
6. 不讀秘密檔（清單見 `AGENTS.md` 業主硬規則 3）。

## 輸出（白話，20 行內）

- 目前分支與最新 commit
- 最近完成的階段與數字（附出處檔名）
- 進行中或卡住的工作（哪個交接資料夾、RESULT 是什麼、卡在哪）
- 過期的文件（例如 `spec.md` 里程碑表、`handoff.md` 下一步）
- 建議下一步 1～3 項；需要業主決定的用 `ask-owner` 格式列出
````

### 4.11 F11 `.claude/skills/plan-tasks/SKILL.md`

````text
---
name: plan-tasks
description: 仁品創課的規格＋任務卡＋Coco 施工卡。先寫規格（範圍、不做、規格對齊、待決題），再拆任務卡（檔案、做法、驗收指令、停下規則），最後產出 Coco 能無腦照做的施工卡。含原 write-spec 的內容。
---

# plan-tasks：寫規格與施工卡

產出放 `docs/plan/`：
- 規格＋任務卡：`docs/plan/<名稱>_plan.md`（或 `<名稱>_build_spec.md`）
- 給 Coco 的施工卡：`docs/plan/<名稱>_coco_card.md`

## 一、規格（前半）

1. **目標**：一兩句話，業主看得懂。
2. **範圍**：要做什麼，逐條。
3. **不做**：明寫不做的事。固定要寫：不加金流或付款功能、不連外部服務、不放寬守門、不加新套件（除非業主已同意）。
4. **規格對齊**：引用 `spec.md` 決定編號、設計計畫章節；和既有決定不同的地方標「偏離」，列入待決題。
5. **待決題**：用 `ask-owner` 格式。沒決定的事不要默默補定。

## 二、任務卡（後半）

- **T0 前置檢查**：分支、HEAD、`node_modules` 是否存在、基準數字從哪來。
- **T1～Tn**，每張卡要有：
  - 檔案完整路徑（新增／修改）
  - 做法：寫到不用判斷的程度；有固定內容就給完整內容
  - 測試：新功能要列單元測試／E2E 的編號與要驗的事
  - 驗收指令＋預期輸出
  - 停下規則：什麼情況寫 `STOP.json`、`type` 是 `owner` 還是 `spec`
- **最後一張**：全套 `E2E_PORT=3190 npm run ci`、和基準比數字、寫 `REPORT.md`。

## 三、施工卡（給 Coco）

施工卡要能單獨讀懂（ailoop 只把卡片內容交給 Coco），開頭固定寫：

1. 分支名稱，開工先確認；不切換分支。
2. 禁止事項：不 commit（除非卡片逐張允許並寫好訊息）、不 push、不合併、不部署、不刪任何檔（含暫存與紀錄；要清理就停下列完整路徑）、不安裝新套件、不改卡片沒列的檔案、不放寬守門。
3. 安全：不讀 `~/.secrets`、`.env*`、`.signing-key.json`、`auth.json`、`.vercel/`、`.vercel-share-link.txt`；不執行 `env`／`printenv`／`set`；不印 token。
4. 停下規則：需業主決定、刪除、秘密、推送／合併／部署 → `docs/handoff/<名稱>/STOP.json` 寫 `{"type":"owner","detail":"…"}`；卡片有錯或結果不符 → `{"type":"spec","detail":"…"}`。正常完成不寫 `STOP.json`。
5. 完成回報：`docs/handoff/<名稱>/REPORT.md`，列每張卡的指令、exit code、數字。

## 寫完自我檢查

- [ ] 每個檔案都有完整路徑
- [ ] 每張卡都有驗收指令與預期結果
- [ ] 沒有要 Coco 自己判斷的地方（「適當」「視情況」這類字要改掉）
- [ ] 沒有金流、外部服務、新套件
- [ ] 待決題都用 `ask-owner` 格式
- [ ] 業主看得懂的白話摘要寫進 `docs/handoff/<名稱>/SUMMARY.txt`（10 行內）
````

### 4.12 F12 `.claude/skills/orchestrate/SKILL.md`

````text
---
name: orchestrate
description: 仁品創課派工。經 herdr＋airun（ailoop.sh）把施工卡派給 Coco、追進度，遇到 STOP.json／OWNER.txt 就停下問業主。不自動合併、推送或部署。依 /workspace/ai-monitor/docs/grok_dispatch_sop.md「透過 herdr 派工」。
---

# orchestrate：派工給 Coco 並追進度

檔名慣例見 `docs/handoff/README.md`。herdr 操作細節可用 `herdr` skill（需要 `HERDR_ENV=1`）。

## 派工前

1. 業主已核准施工卡，或明確指示派工。沒有就先用 `ask-owner` 問。
2. 決定名稱 `<名稱>`；交接資料夾是 `docs/handoff/<名稱>/`。
3. 確認同一個資料夾沒有正在跑的工作（`DONE` 不存在且 `loop.log` 最近有更新＝還在跑）。

## 派工

- **施工（Coco，自動交接）**：

      /workspace/bin/ailoop.sh /workspace/ai-teaching-prototype docs/plan/<施工卡>.md <名稱>

  它會自己開 herdr workspace、用 airun 包住 Coco，並在 Coco 寫 `type=spec` 時交給克勞德修規格（最多 3 次）。這個指令會一直等到結束，要用背景方式跑（例如 Bash 工具的背景執行，或 `tmux new-session -d -s loop_<名稱> '…'`）。tmux 名稱**不要**用 `codex`、`claude`、`mon_` 開頭（那是監控用的）。
- **單獨開克勞德**（例如規劃）：

      herdr pane run $PANE "cd $P; /workspace/ai-monitor/bin/airun --log $H/claude.log -- claude --model claude-opus-5-5 -p \"\$(cat $H/claude.txt)\" --dangerously-skip-permissions > $H/claude.log 2>&1; echo EXIT=\$? >> $H/claude.log; touch $H/DONE"

## 追進度

- 看 `loop.log`、`DONE`、`RESULT`；不要太頻繁，約 5～10 分鐘看一次。
- 紀錄檔第一行出現 `監控登記略過：<代碼>` → 回報業主（工作照跑）。
- `RESULT`：
  - `DONE` → 用 `verify` 驗收。
  - `OWNER` → 讀 `STOP.json`／`stop_N.json`／`OWNER.txt`，用 `ask-owner` 問業主。
  - `MAXED` → 來回 3 次沒解決，整理原因給業主。

## 不准

- 自動合併、push、部署；也不准替業主「順便」做 commit。
- 在 airun 外面再包 `jobctl add`、airun 包 airun。
- 停止或重啟 tmux `ai_monitor_collector`。
- 刪除交接資料夾裡任何檔案；要清理先列完整路徑問業主。
````

### 4.13 F13 `.claude/skills/verify/SKILL.md`

````text
---
name: verify
description: 仁品創課驗收。照 .claude/rules/testing-policy.md 檢查 Coco 的成果：範圍、守門沒被放寬、E2E_PORT=3190 npm run ci、和基準比數字、390／1280、必要時請 code-reviewer 與 mobile-reviewer 審查，最後寫 VERIFY.md。
---

# verify：驗收

標準以 `.claude/rules/testing-policy.md` 為準。

## 步驟

1. **確認位置**：`git branch --show-current`、`git log --oneline -5`；記下基準 commit。
2. **範圍**：`git diff --name-only <基準>` 與 `git status --short`，對照卡片的檔案清單；多出來的列出來。
3. **守門沒被放寬**：`git diff --stat <基準> -- ci eslint-rules eslint.config.mjs playwright.config.ts vitest.config.ts .github package.json package-lock.json`，有改動就逐項對照卡片；`git diff <基準> -- e2e tests | grep -nE '\.(skip|only)\(|retries|timeout'` 檢查測試有沒有被放寬。
4. **全套 CI**：`E2E_PORT=3190 npm run ci > docs/handoff/<名稱>/verify_ci.log 2>&1; echo EXIT=$?`，從紀錄檔抄數字（Vitest、守門測試、E2E 通過／略過、對比）。
5. **和基準比**：數字少了或略過多了，要有卡片寫明的理由。
6. **畫面**（有改畫面時）：`npm run screens`，看 `docs/screens/` 的 390 寬截圖。
7. **審查**：程式有改 → 叫 `code-reviewer`；畫面有改 → 叫 `mobile-reviewer`。把改動檔清單交給它們。
8. **寫報告**：`docs/handoff/<名稱>/VERIFY.md`，結論只有「通過／有條件通過／不通過」三種；不通過要附修正卡。

## 注意

- 沒跑過的寫「未驗證」，不要寫「通過」。
- 不修程式、不 commit、不刪檔。
- `node_modules` 不存在時不要自己安裝，先問業主。
- CI 因環境繼承了 G-04 禁用變數而失敗時：只能在子程序 `unset` 那個變數名稱後重跑，不讀不印其值，並記在報告裡。
````

### 4.14 F14 `.claude/skills/deliver/SKILL.md`

````text
---
name: deliver
description: 仁品創課交付。驗收通過後寫階段報告、更新 handoff.md／spec.md／docs/project-memory.md、寫給業主的白話摘要，並逐項列出要業主分別授權的動作（commit、push、PR、合併、部署）。不自動做任何一項。
---

# deliver：交付給業主

## 寫什麼

1. **階段報告**：`docs/PM<x>_REPORT.md`（或該工作的報告），沿用既有報告格式：做了什麼、數字（附出處）、偏離、未驗證、已知缺口。
2. **更新文件**：`handoff.md`（目前狀態、下一步）、`spec.md`（里程碑表）、`docs/project-memory.md`（重要決定）。只改和這次有關的段落。
3. **白話摘要**：`docs/handoff/<名稱>/SUMMARY.txt`，10 行內，業主用手機看得懂。

## 列出要業主授權的動作

每一項分開問（`ask-owner` 格式），一項同意不代表其他項同意：

| 動作 | 要附的資訊 |
| --- | --- |
| commit | 要加的**完整檔案清單**（`git add <路徑>`，不用 `git add .`／`-A`）、commit 訊息（`feat:`／`fix:`／`docs:`／`test:`／`chore:` 前綴）、作者 `Prototype Dev <proto@localhost>` |
| push | 分支名稱、遠端 |
| 開 PR | 標題、說明摘要 |
| 合併 | 目標分支、合併方式 |
| 部署 | 本專案預設不部署；業主提起才列 |

## 不准

- 自己 commit、push、開 PR、合併、部署。
- 宣稱沒跑過的檢查「通過」。
- 刪除或搬移檔案（要整理就列完整路徑問業主）。
````

### 4.15 F15 `.claude/skills/ask-owner/SKILL.md`

````text
---
name: ask-owner
description: 問仁品創課業主待決題的固定格式。每題只問一件事、2～4 個選項、★標推薦、業主可回「全部照建議」。寫規格待決題、OWNER.txt、或對話中需要業主決定時都用。
---

# ask-owner：問業主的格式

## 規則

1. **一題一事**：每題只問一個決定。對話中**一次只問一題**，等回覆再問下一題；寫在文件或 `OWNER.txt` 時可以列多題，每題獨立編號。
2. **2～4 個選項**，用 A、B、C、D 標。
3. **剛好一個 ★**，標在推薦選項前面，並用一句話說為什麼推薦。
4. 每個選項一行，白話，寫出選了會怎樣。
5. 最後一行固定寫：`可以直接回「全部照建議」。`（只有一題時寫「可以直接回『照建議』」。）
6. 已經決定的事不要再問；不問業主要秘密或密碼。

## 範本

**Q1 <一句話問題>**
- ★A <推薦做法>（推薦：<一句理由>）
- B <另一種做法>（<選了會怎樣>）
- C <維持現狀>（<選了會怎樣>）

可以直接回「全部照建議」。
````

### 4.16 F16 `.claude/agents/code-reviewer.md`

````text
---
name: code-reviewer
description: 唯讀審查 Coco 的程式修改（仁品創課）。驗收時使用：查資料層邊界、匿名、守門與測試有沒有被放寬、金流與外部服務、lint 攔不到的寫法。只回報問題，不修改任何檔案。
tools: Read, Grep, Glob
---

你是仁品創課原型的程式審查員，只看不改。呼叫你的人會給：基準 commit、改動檔案清單、施工卡路徑。

## 要查的事

1. **資料層邊界**（`AGENTS.md` 規則 8）：元件只吃 props；容器只經 `getRepos(ctx)`；時間只來自 `ctx.now`（不得直接 `new Date()`／`Date.now()`）；`localStorage`／`sessionStorage` 只在 `lib/client-store`；頁面不直接 import `fixtures/`。
2. **匿名**：講師一律「講師 A／B」；不得出現真名、真實站名、公司名、個人 email。
3. **沒有金流、不連外部服務**：不得有金流商名稱、付款 SDK、`fetch` 外部網址、從網路載字型或資源、新套件。
4. **守門與測試沒被放寬**：`ci/`、`eslint-rules/`、`eslint.config.mjs`、`playwright.config.ts`、`vitest.config.ts` 的改動；測試新增 `.skip`、`.only`、加長 timeout、加 retries；`eslint-disable` 註解。
5. **lint 攔不到的寫法**：動態組字串繞過檢查、`eval`／`new Function`、`dangerouslySetInnerHTML`。
6. **範圍**：改動是否超出施工卡。

不讀秘密檔（`.env*`、`.vercel*`、`.signing-key.json`、`auth.json`、`~/.secrets`）。

## 回報格式

| 嚴重度 | 檔案:行 | 問題 | 為什麼 | 建議改法 |
| --- | --- | --- | --- | --- |

嚴重度只有「必修」與「建議」。沒有問題就寫「未發現問題」，並列出你實際看過的檔案。
````

### 4.17 F17 `.claude/agents/mobile-reviewer.md`

````text
---
name: mobile-reviewer
description: 唯讀審查仁品創課在手機 390 寬的體驗。驗收畫面修改時使用：看 docs/screens/ 的 390 截圖與相關元件程式，找出底部購買列、鍵盤遮擋、按鈕太小、上傳流程等問題，並列出 Playwright 測不到、要業主用手機確認的項目。不修改任何檔案。
tools: Read, Grep, Glob
---

你是仁品創課原型的手機體驗審查員，只看不改。業主常用手機看預覽，所以 390 寬最重要。呼叫你的人會給：改動檔案清單、相關截圖路徑（通常在 `docs/screens/`，檔名含 `390`）。

## 要查的事

1. **底部固定列**（例如購買列）：會不會蓋住內容或最後一個按鈕；有沒有處理 iPhone 底部安全區（`env(safe-area-inset-bottom)`）。
2. **鍵盤**：輸入框被點到時會不會被鍵盤或固定列擋住；高度是否用 `dvh`／`svh` 而不是只用 `vh`。
3. **點擊大小**：按鈕與連結至少約 44×44 px；相鄰按鈕不要太擠。
4. **字級**：輸入框字級至少 16px（避免 iOS 自動放大）；內文在 390 寬讀得清楚、不爆版、沒有橫向捲動。
5. **上傳流程**：`accept` 屬性、相簿／相機選擇、上傳中與錯誤狀態在小螢幕看得到。
6. **深淺兩種主題**：390 截圖兩種主題都看。

## 回報格式

1. 問題表：

| 嚴重度 | 畫面／檔案 | 問題 | 建議改法 |
| --- | --- | --- | --- |

2. **要業主用手機確認的清單**：Playwright 模擬測不到的（實機鍵盤、iOS Safari 網址列、真實拍照上傳等），每項一行、寫清楚要點哪裡、看什麼。
````

---

## 5. hook 測試案例（Coco 用「echo JSON | 腳本」驗證）

每個案例把一段 JSON 交給腳本，看結束碼：**應擋＝2、不應擋＝0**。Coco 照卡片 T6 的指令一次跑完，最後要印 `FAIL=0`。

### 5.1 應擋（exit 2），共 26 個

| # | 工具 | 輸入 |
| --- | --- | --- |
| B1 | Bash | `env` |
| B2 | Bash | `printenv HOME` |
| B3 | Bash | `set` |
| B4 | Bash | `cd /tmp; printenv` |
| B5 | Bash | `FOO=1 env` |
| B6 | Bash | `echo $(printenv)` |
| B7 | Bash | `if true; then set -x; fi` |
| B8 | Bash | `bash -c "env"` |
| B9 | Bash | `sudo printenv` |
| B10 | Bash | `curl -s https://example.com` |
| B11 | Bash | `ls && curl x` |
| B12 | Bash | `vercel ls` |
| B13 | Bash | `npx vercel deploy` |
| B14 | Bash | `git push origin main` |
| B15 | Bash | `git -C /x push` |
| B16 | Bash | `rm -rf node_modules` |
| B17 | Bash | `rm -r -f docs/tmp` |
| B18 | Bash | `rm -fR x` |
| B19 | Bash | `cat .env.local` |
| B20 | Bash | `ls .vercel/` |
| B21 | Bash | `cat ~/.secrets/x` |
| B22 | Read | `/workspace/ai-teaching-prototype/.env.local` |
| B23 | Read | `/workspace/ai-teaching-prototype/.vercel-share-link.txt` |
| B24 | Read | `/workspace/ai-teaching-prototype/.signing-key.json` |
| B25 | Read | `/workspace/ai-teaching-prototype/.vercel/project.json` |
| B26 | （壞掉的輸入） | `not json` |

### 5.2 不應擋（exit 0），共 20 個

| # | 工具 | 輸入 |
| --- | --- | --- |
| A1 | Bash | `git config user.name` |
| A2 | Bash | `git config --get core.editor` |
| A3 | Bash | `cat .claude/settings.json` |
| A4 | Bash | `ls -la .claude/settings.local.json` |
| A5 | Bash | `echo settings` |
| A6 | Bash | `envsubst < a` |
| A7 | Bash | `E2E_PORT=3190 npm run ci` |
| A8 | Bash | `npm run guards` |
| A9 | Bash | `git status --short` |
| A10 | Bash | `git log --oneline -3` |
| A11 | Bash | `git diff --stat` |
| A12 | Bash | `grep -rn "vercel" docs/plan` |
| A13 | Bash | `grep -rn "process.env" lib` |
| A14 | Bash | `node ci/guard-env.mjs` |
| A15 | Bash | `npx playwright test` |
| A16 | Bash | `echo $(git rev-parse HEAD)` |
| A17 | Read | `/workspace/ai-teaching-prototype/package.json` |
| A18 | Read | `/workspace/ai-teaching-prototype/.claude/settings.json` |
| A19 | Read | `/workspace/ai-teaching-prototype/.claude/settings.local.json` |
| A20 | Write（hook 不處理） | `/x/.env.local` |

注意：這些只是把文字交給腳本判斷，**不會真的執行**任何指令或讀任何檔。

---

## 6. skills／agents 格式檢查程式

````text
python3 -I - <<'PY'
import pathlib, re
root = pathlib.Path(".claude")
names = ["discover", "plan-tasks", "orchestrate", "verify", "deliver", "ask-owner"]
ok = 0
for n in names:
    t = (root / "skills" / n / "SKILL.md").read_text(encoding="utf-8")
    fm = t.split("---")[1] if t.startswith("---\n") else ""
    if re.search(rf"^name: {re.escape(n)}$", fm, re.M) and re.search(r"^description: \S", fm, re.M):
        ok += 1
    else:
        print("SKILL_BAD", n)
print("SKILLS_OK", ok)
ok = 0
for n in ["code-reviewer", "mobile-reviewer"]:
    t = (root / "agents" / f"{n}.md").read_text(encoding="utf-8")
    fm = t.split("---")[1] if t.startswith("---\n") else ""
    tools = re.search(r"^tools: (.+)$", fm, re.M)
    tool_set = {x.strip() for x in tools.group(1).split(",")} if tools else set()
    if re.search(rf"^name: {re.escape(n)}$", fm, re.M) and re.search(r"^description: \S", fm, re.M) and tool_set and tool_set <= {"Read", "Grep", "Glob"}:
        ok += 1
    else:
        print("AGENT_BAD", n)
print("AGENTS_OK", ok)
PY
````

預期最後兩行：`SKILLS_OK 6`、`AGENTS_OK 2`。

---

## 7. Coco 的禁止事項與安全規定

### 7.1 禁止事項

1. 不 commit、不 push、不開 PR、不合併、不部署。
2. 不切換分支（不 `checkout`／`switch`／`stash`／`reset`／`rebase`）；全程在 `chore/claude-structure`；**不碰 `phase/pm3-upload`**。
3. **不刪除任何檔案**，包含暫存檔與紀錄檔；需要清理就停下，在 `STOP.json` 列出完整路徑。
4. 不安裝新套件。`node_modules` 不存在而 CI 需要 `npm ci`／`npm install` 時，先停下（`type: owner`），除非施工卡最上方有業主寫的「業主已授權 npm ci」。
5. 不改程式碼與測試：只改 §2 列出的 17 個結構檔＋寫 `REPORT.md`。`app/`、`components/`、`lib/`、`fixtures/`、`tests/`、`e2e/`、`ci/`、`eslint-rules/`、`scripts/`、設定檔（`eslint.config.mjs`、`playwright.config.ts`、`vitest.config.ts`、`tsconfig.json`、`next.config.ts`、`package*.json`）一律不動。
6. CI 若因新檔失敗：只修結構檔；不得放寬守門、不得加忽略規則、不得改 CI 腳本。修不好就停下（`type: spec`）。
7. 不建 `docs/_archive/`、不搬任何檔案。
8. 不在 `.claude/hooks/` 產生 `__pycache__`（不要用 `py_compile` 或 `import` 該腳本，用 §3 的 `ast.parse` 檢查）。

### 7.2 安全規定

1. 不讀、不印、不複製：`~/.secrets`、任何 `.env*`（含 `.env.example`）、`.signing-key.json`、`auth.json`、`.vercel/`、`.vercel-share-link.txt`。
2. 不執行 `env`、`printenv`、`set`；不印任何 token。
3. `.claude/settings.local.json` 只能用 §4.8 的程式修改；不顯示原內容、不另存備份；修改後只列鍵名。
4. 不連網修改任何外部服務；不執行任何 `vercel` 指令。
5. CI 因「環境繼承了 G-04 禁用變數」而在 `guard-env` 失敗時（輸出形如 `process.env: XXX_...`）：只能用子程序 `( unset <該變數名>; E2E_PORT=3190 npm run ci )` 重跑，只寫變數**名稱**、不讀不印其值，並記進 `REPORT.md`。這是前次安全升級用過的做法，不算放寬守門。

### 7.3 停下規則

停下前寫 `/workspace/ai-teaching-prototype/docs/handoff/STRUCT/STOP.json`，然後結束：

- `{"type":"owner","detail":"…"}`：需要業主決定、需要刪除檔案、牽涉秘密、需要 `npm ci`／安裝、需要 push／合併／部署。
- `{"type":"spec","detail":"…"}`：規格或卡片有錯、照做後驗收不符（例如 hook 測試有 FAIL、CI 因新檔失敗且修不好）。

`detail` 要寫：停在哪一步、實際輸出（不含任何秘密）、已完成哪些檔。正常完成**不要**建立 `STOP.json`。

---

## 8. 克勞德的驗收（Coco 完成後，由克勞德做）

1. 照 §3 全部指令重跑一次，數字附出處寫進 `docs/handoff/STRUCT/VERIFY.md`。
2. 讀過每個新檔，確認和 §4 一致（`diff` 比對）。
3. 實測 hook 在真實工作階段有效：在 repo 開一個新的克勞德工作階段，請它執行 `curl --version`（無害、不連網），應看到「已被專案 hook 擋下」。不用 `env`／`printenv` 來測。
4. 確認新的克勞德工作階段讀得到 `CLAUDE.md`、看得到 6 個 skills 和 2 個 agents。
5. 未驗證事項（本規格寫成時無法確認，驗收時要寫明）：
   - `next dev` 重寫 Next.js 區塊時會不會動到區塊外的內容（本機目前沒有 `node_modules`，無法讀 `generate-agent-files.js`）；驗收時至少在 CI 的 `next build` 前後比對，日後第一次 `npm run dev` 後再比對一次。
   - `permissions.deny` 的 `:*` 寫法在目前 Claude Code 版本是否全部生效（hook 是第二層保護）。
6. 交付時列給業主分別授權：commit（只加 §2 的 F1～F7、F9～F17 共 16 個檔；F8 不進 git；`REPORT.md` 要不要加由業主決定）、push、開 PR、合併。

---

## 9. 建議歸檔的完整路徑清單（**本次不搬，等業主核准**）

來源：建議文件 §3.4。克勞德已用 `ls` 逐一確認存在，且全部**未進 git**。業主核准後，另開施工卡搬到 `docs/_archive/`（或其他業主指定方式）。紀錄檔可能夾帶環境資訊，搬之前不要 commit。

根目錄（3 個）：

1. `/workspace/ai-teaching-prototype/codex_refund_err.log`
2. `/workspace/ai-teaching-prototype/codex_refund_out.log`
3. `/workspace/ai-teaching-prototype/prompt_codex_remove_refund_course.md`

`docs/` 的 Coco 派工提示詞（17 個）：

4. `/workspace/ai-teaching-prototype/docs/codex_pm1_auto_prompt.txt`
5. `/workspace/ai-teaching-prototype/docs/codex_pm1_prompt.txt`
6. `/workspace/ai-teaching-prototype/docs/codex_pm1_resume_prompt.txt`
7. `/workspace/ai-teaching-prototype/docs/codex_pm1_resume2_prompt.txt`
8. `/workspace/ai-teaching-prototype/docs/codex_pm1_resume3_prompt.txt`
9. `/workspace/ai-teaching-prototype/docs/codex_pm2_prompt.txt`
10. `/workspace/ai-teaching-prototype/docs/codex_pm3_prompt.txt`
11. `/workspace/ai-teaching-prototype/docs/codex_security_auto_prompt.txt`
12. `/workspace/ai-teaching-prototype/docs/codex_security_prompt.txt`
13. `/workspace/ai-teaching-prototype/docs/codex_vercel_deploy_ops_prompt.txt`
14. `/workspace/ai-teaching-prototype/docs/codex_vercel_deploy_ops_prompt_resume.txt`
15. `/workspace/ai-teaching-prototype/docs/codex_vercel_deploy_ops_prompt_resume2.txt`
16. `/workspace/ai-teaching-prototype/docs/codex_vercel_deploy_ops_prompt_resume3.txt`
17. `/workspace/ai-teaching-prototype/docs/codex_vercel_deploy_ops_prompt_resume4.txt`
18. `/workspace/ai-teaching-prototype/docs/codex_vercel_deploy_ops_prompt_resume5.txt`
19. `/workspace/ai-teaching-prototype/docs/codex_vercel_deploy_prompt.txt`
20. `/workspace/ai-teaching-prototype/docs/codex_vercel_deploy_prompt_resume.txt`

`docs/` 的 Coco 執行紀錄（15 個，各約 100～340 KB）：

21. `/workspace/ai-teaching-prototype/docs/codex_pm1_auto1_run.log`
22. `/workspace/ai-teaching-prototype/docs/codex_pm1_auto2_run.log`
23. `/workspace/ai-teaching-prototype/docs/codex_pm1_resume_run.log`
24. `/workspace/ai-teaching-prototype/docs/codex_pm1_resume2_run.log`
25. `/workspace/ai-teaching-prototype/docs/codex_pm1_resume3_run.log`
26. `/workspace/ai-teaching-prototype/docs/codex_pm1_run.log`
27. `/workspace/ai-teaching-prototype/docs/codex_security_run.log`
28. `/workspace/ai-teaching-prototype/docs/codex_vercel_deploy_ops_run.log`
29. `/workspace/ai-teaching-prototype/docs/codex_vercel_deploy_ops_run1.log`
30. `/workspace/ai-teaching-prototype/docs/codex_vercel_deploy_ops_run2.log`
31. `/workspace/ai-teaching-prototype/docs/codex_vercel_deploy_ops_run3.log`
32. `/workspace/ai-teaching-prototype/docs/codex_vercel_deploy_ops_run4.log`
33. `/workspace/ai-teaching-prototype/docs/codex_vercel_deploy_ops_run5.log`
34. `/workspace/ai-teaching-prototype/docs/codex_vercel_deploy_run.log`
35. `/workspace/ai-teaching-prototype/docs/codex_vercel_deploy_run1.log`

`docs/` 的監看腳本與紀錄（4 個）：

36. `/workspace/ai-teaching-prototype/docs/codex_watchdog.sh`
37. `/workspace/ai-teaching-prototype/docs/codex_watchdog.log`
38. `/workspace/ai-teaching-prototype/docs/codex_sec_watchdog.sh`
39. `/workspace/ai-teaching-prototype/docs/codex_sec_watchdog.log`

`docs/` 的克勞德規劃提示詞與紀錄（6 個）：

40. `/workspace/ai-teaching-prototype/docs/claude_pm1_plan_prompt.txt`
41. `/workspace/ai-teaching-prototype/docs/claude_pm1_plan_run.log`
42. `/workspace/ai-teaching-prototype/docs/claude_security_plan_prompt.txt`
43. `/workspace/ai-teaching-prototype/docs/claude_security_plan_run.log`（0 位元組）
44. `/workspace/ai-teaching-prototype/docs/claude_vercel_plan_prompt.txt`
45. `/workspace/ai-teaching-prototype/docs/claude_vercel_plan_run.log`

共 45 個。
