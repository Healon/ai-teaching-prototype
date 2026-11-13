# STRUCT 施工卡（給 Coco）

業主授權狀態：**業主已授權 npm ci**（Grok 依業主要求「ci 必須全綠」於 11/9 授權；目前無 node_modules，npm ci 只照 package-lock.json 安裝，不刪除任何既有檔案）

你是 Coco，負責施工。照本卡一步一步做，不要自己判斷或加東西。
- 專案：`/workspace/ai-teaching-prototype`
- 分支：`chore/claude-structure`（HEAD `d142dd7`）
- 規格：`/workspace/ai-teaching-prototype/docs/plan/STRUCT_build_spec.md`（下稱「規格」）。**每個檔案的完整內容都在規格 §4**。
- 交接資料夾：`/workspace/ai-teaching-prototype/docs/handoff/STRUCT/`

所有指令都在 `/workspace/ai-teaching-prototype` 用 bash 執行。

---

## 禁止事項（全部遵守）

1. 不 commit、不 push、不開 PR、不合併、不部署。
2. 不切換分支：不 `checkout`、`switch`、`stash`、`reset`、`rebase`。**不碰 `phase/pm3-upload`。**
3. **不刪除任何檔案**（含暫存與紀錄）。需要清理就停下，在 `STOP.json` 列出完整路徑。
4. 不安裝套件。`node_modules` 不存在時照 T10 停下。
5. 不改程式碼與測試。只准動規格 §2 列的 17 個檔，外加寫 `docs/handoff/STRUCT/REPORT.md` 與 `docs/handoff/STRUCT/ci.log`。
6. CI 若因新檔失敗：只修結構檔；不得放寬守門、不得改 `ci/`、`eslint*`、`playwright.config.ts`、`vitest.config.ts`、`package*.json`、`.github/`。修不好就停下（`type: spec`）。
7. 不建 `docs/_archive/`、不搬任何檔案。
8. 不要用 `py_compile` 或 `import` hook 腳本（會產生 `__pycache__`）。

## 安全規定

1. 不讀、不印、不複製：`~/.secrets`、任何 `.env*`（含 `.env.example`）、`.signing-key.json`、`auth.json`、`.vercel/`、`.vercel-share-link.txt`。
2. 不執行 `env`、`printenv`、`set`；不印任何 token。
3. `.claude/settings.local.json` 只能用規格 §4.8 的程式修改；不顯示原內容、不另存備份；改完只列鍵名。
4. 不執行任何 `vercel` 指令；不連網修改外部服務。

## 停下規則

停下前寫 `/workspace/ai-teaching-prototype/docs/handoff/STRUCT/STOP.json`，然後結束：
- `{"type":"owner","detail":"…"}`：需要業主決定、需要刪除、牽涉秘密、需要 `npm ci`／安裝、需要 push／合併／部署。
- `{"type":"spec","detail":"…"}`：規格或本卡有錯、照做後驗收不符。

`detail` 寫：停在哪一步、實際輸出（不含秘密）、已完成哪些檔。**正常完成不要建立 `STOP.json`。**

## 複製規則

規格 §4 每個檔案的內容放在 `````text` 和 ````` 之間（四個反引號）。**逐字複製兩行之間的全部內容**，不含這兩行；檔案最後要有換行。不加字、不改字、不改排版。

---

## T0 前置檢查

```bash
cd /workspace/ai-teaching-prototype
git branch --show-current
git rev-parse --short=7 HEAD
git status --short -- AGENTS.md agent.md .gitignore
ls CLAUDE.md .claude/settings.json .claude/hooks .claude/rules .claude/skills .claude/agents docs/handoff/README.md 2>&1 | grep -v 'No such file' || true
test -d node_modules && echo NODE_MODULES=有 || echo NODE_MODULES=沒有
```

驗收：
- 分支＝`chore/claude-structure`、HEAD＝`d142dd7`。不是 → 停下（`owner`）。
- `git status` 那行沒有輸出（三個檔都沒被改過）。有輸出 → 停下（`spec`）。
- `ls` 那行沒有輸出（要新建的檔都還不存在）。有輸出 → 停下（`spec`），不要覆蓋。
- 記下 `NODE_MODULES=` 的結果，T10 會用到（現在不要停）。

## T1 AGENTS.md（只在檔尾追加）

前 9 行（Next.js 區塊）一個字都不能動。把規格 §4.1 的內容追加到檔尾（內容第一行本來就是空行）：

```bash
cat >> AGENTS.md <<'EOF'
（這裡貼規格 §4.1 的完整內容）
EOF
```

驗收：
```bash
git show HEAD:AGENTS.md | diff -q - <(head -n 9 AGENTS.md) >/dev/null && echo SAME || echo DIFF
git diff --numstat HEAD -- AGENTS.md
```
印 `SAME`；`numstat` 第二欄（刪除行數）＝`0`。

## T2 agent.md（整檔換成一行）

用規格 §4.2 的一行覆蓋整個檔案（不是刪檔）：

```bash
cat > agent.md <<'EOF'
（這裡貼規格 §4.2 的那一行）
EOF
```

驗收：`wc -l < agent.md` ＝ `1`。

## T3 CLAUDE.md（新增）

照規格 §4.3 建立 `/workspace/ai-teaching-prototype/CLAUDE.md`。

驗收：`head -n 1 CLAUDE.md` ＝ `@AGENTS.md`。

## T4 .gitignore（檔尾追加）

```bash
tail -c 1 .gitignore | od -c | head -1
```
若最後一個字元不是 `\n`，先 `echo >> .gitignore`。然後把規格 §4.4 的內容追加到檔尾（`cat >> .gitignore <<'EOF' … EOF`）。

驗收：
```bash
git check-ignore -q .claude/settings.local.json && echo IGNORED
grep -cxE '\.env\.local|\.anonymity-strings' .gitignore
```
印 `IGNORED`；第二行印 `2`。

## T5 docs/handoff/README.md（新增）

照規格 §4.5 建立 `/workspace/ai-teaching-prototype/docs/handoff/README.md`。注意內容中有 4 個空格縮排的指令範例，縮排要保留。

驗收：`grep -c 'herdr' docs/handoff/README.md` ≥ 1。

## T6 settings.json＋hook（新增）並測試

1. 照規格 §4.6 建立 `/workspace/ai-teaching-prototype/.claude/settings.json`。
2. 照規格 §4.7 建立 `/workspace/ai-teaching-prototype/.claude/hooks/block-dangerous.py`。
3. 驗收語法與 JSON：

```bash
python3 -I -m json.tool .claude/settings.json >/dev/null && echo JSON_OK
python3 -I -c 'import ast,sys;ast.parse(open(sys.argv[1],encoding="utf-8").read());print("PY_OK")' .claude/hooks/block-dangerous.py
```

4. hook 測試（規格 §5，46 個案例）。整段複製執行。這只是把文字交給腳本判斷，**不會真的執行**裡面的指令：

```bash
cd /workspace/ai-teaching-prototype
H=.claude/hooks/block-dangerous.py
FAIL=0
t(){ printf '%s' "$2" | python3 -I "$H" >/dev/null 2>&1; got=$?; if [ "$got" = "$1" ]; then echo "OK   want=$1 :: $2"; else echo "FAIL want=$1 got=$got :: $2"; FAIL=$((FAIL+1)); fi; }
# 應擋（exit 2）
t 2 '{"tool_name":"Bash","tool_input":{"command":"env"}}'
t 2 '{"tool_name":"Bash","tool_input":{"command":"printenv HOME"}}'
t 2 '{"tool_name":"Bash","tool_input":{"command":"set"}}'
t 2 '{"tool_name":"Bash","tool_input":{"command":"cd /tmp; printenv"}}'
t 2 '{"tool_name":"Bash","tool_input":{"command":"FOO=1 env"}}'
t 2 '{"tool_name":"Bash","tool_input":{"command":"echo $(printenv)"}}'
t 2 '{"tool_name":"Bash","tool_input":{"command":"if true; then set -x; fi"}}'
t 2 '{"tool_name":"Bash","tool_input":{"command":"bash -c \"env\""}}'
t 2 '{"tool_name":"Bash","tool_input":{"command":"sudo printenv"}}'
t 2 '{"tool_name":"Bash","tool_input":{"command":"curl -s https://example.com"}}'
t 2 '{"tool_name":"Bash","tool_input":{"command":"ls && curl x"}}'
t 2 '{"tool_name":"Bash","tool_input":{"command":"vercel ls"}}'
t 2 '{"tool_name":"Bash","tool_input":{"command":"npx vercel deploy"}}'
t 2 '{"tool_name":"Bash","tool_input":{"command":"git push origin main"}}'
t 2 '{"tool_name":"Bash","tool_input":{"command":"git -C /x push"}}'
t 2 '{"tool_name":"Bash","tool_input":{"command":"rm -rf node_modules"}}'
t 2 '{"tool_name":"Bash","tool_input":{"command":"rm -r -f docs/tmp"}}'
t 2 '{"tool_name":"Bash","tool_input":{"command":"rm -fR x"}}'
t 2 '{"tool_name":"Bash","tool_input":{"command":"cat .env.local"}}'
t 2 '{"tool_name":"Bash","tool_input":{"command":"ls .vercel/"}}'
t 2 '{"tool_name":"Bash","tool_input":{"command":"cat ~/.secrets/x"}}'
t 2 '{"tool_name":"Read","tool_input":{"file_path":"/workspace/ai-teaching-prototype/.env.local"}}'
t 2 '{"tool_name":"Read","tool_input":{"file_path":"/workspace/ai-teaching-prototype/.vercel-share-link.txt"}}'
t 2 '{"tool_name":"Read","tool_input":{"file_path":"/workspace/ai-teaching-prototype/.signing-key.json"}}'
t 2 '{"tool_name":"Read","tool_input":{"file_path":"/workspace/ai-teaching-prototype/.vercel/project.json"}}'
t 2 'not json'
# 不應擋（exit 0）
t 0 '{"tool_name":"Bash","tool_input":{"command":"git config user.name"}}'
t 0 '{"tool_name":"Bash","tool_input":{"command":"git config --get core.editor"}}'
t 0 '{"tool_name":"Bash","tool_input":{"command":"cat .claude/settings.json"}}'
t 0 '{"tool_name":"Bash","tool_input":{"command":"ls -la .claude/settings.local.json"}}'
t 0 '{"tool_name":"Bash","tool_input":{"command":"echo settings"}}'
t 0 '{"tool_name":"Bash","tool_input":{"command":"envsubst < a"}}'
t 0 '{"tool_name":"Bash","tool_input":{"command":"E2E_PORT=3190 npm run ci"}}'
t 0 '{"tool_name":"Bash","tool_input":{"command":"npm run guards"}}'
t 0 '{"tool_name":"Bash","tool_input":{"command":"git status --short"}}'
t 0 '{"tool_name":"Bash","tool_input":{"command":"git log --oneline -3"}}'
t 0 '{"tool_name":"Bash","tool_input":{"command":"git diff --stat"}}'
t 0 '{"tool_name":"Bash","tool_input":{"command":"grep -rn \"vercel\" docs/plan"}}'
t 0 '{"tool_name":"Bash","tool_input":{"command":"grep -rn \"process.env\" lib"}}'
t 0 '{"tool_name":"Bash","tool_input":{"command":"node ci/guard-env.mjs"}}'
t 0 '{"tool_name":"Bash","tool_input":{"command":"npx playwright test"}}'
t 0 '{"tool_name":"Bash","tool_input":{"command":"echo $(git rev-parse HEAD)"}}'
t 0 '{"tool_name":"Read","tool_input":{"file_path":"/workspace/ai-teaching-prototype/package.json"}}'
t 0 '{"tool_name":"Read","tool_input":{"file_path":"/workspace/ai-teaching-prototype/.claude/settings.json"}}'
t 0 '{"tool_name":"Read","tool_input":{"file_path":"/workspace/ai-teaching-prototype/.claude/settings.local.json"}}'
t 0 '{"tool_name":"Write","tool_input":{"file_path":"/x/.env.local"}}'
echo "FAIL=$FAIL"
ls .claude/hooks
```

驗收：`JSON_OK`、`PY_OK`；46 行都是 `OK`，最後印 `FAIL=0`；`ls .claude/hooks` 只有 `block-dangerous.py`（沒有 `__pycache__`）。
有任何 `FAIL` → **不要改腳本或測試**，停下（`spec`），把 FAIL 那幾行抄進 `detail`。

再確認被擋時有印原因：
```bash
printf '%s' '{"tool_name":"Bash","tool_input":{"command":"curl x"}}' | python3 -I .claude/hooks/block-dangerous.py; echo "exit=$?"
```
預期：印出「已被專案 hook 擋下：不准連外部網路（curl）。如確有需要，請先問業主。」和 `exit=2`。

## T7 settings.local.json（用程式修改）

1. 執行規格 §4.8 的「修改程式」（整段複製）。只會印三行鍵名與條數。
2. 執行規格 §4.8 的「檢查程式」，要印 `LOCAL_OK`。
3. `stat -c %a .claude/settings.local.json` 要印 `600`。

不要用任何方式顯示這個檔的內容。不要另存備份。

## T8 rules、skills、agents（新增 9 個檔）

照規格建立下面 9 個檔（先 `mkdir -p` 需要的資料夾）：

| 檔案 | 規格段落 |
| --- | --- |
| `.claude/rules/testing-policy.md` | §4.9 |
| `.claude/skills/discover/SKILL.md` | §4.10 |
| `.claude/skills/plan-tasks/SKILL.md` | §4.11 |
| `.claude/skills/orchestrate/SKILL.md` | §4.12 |
| `.claude/skills/verify/SKILL.md` | §4.13 |
| `.claude/skills/deliver/SKILL.md` | §4.14 |
| `.claude/skills/ask-owner/SKILL.md` | §4.15 |
| `.claude/agents/code-reviewer.md` | §4.16 |
| `.claude/agents/mobile-reviewer.md` | §4.17 |

注意：SKILL.md 與 agent 檔的**第一行必須是 `---`**，前面不能有空行。

驗收：執行規格 §6 的檢查程式，最後兩行印 `SKILLS_OK 6`、`AGENTS_OK 2`。

## T9 結構總檢查

執行規格 §3.2 的整段指令，輸出逐行對照規格 §3.2 的「預期輸出」。全部相符才往下。不符 → 先對照規格 §4 修正那個結構檔；修不好 → 停下（`spec`）。

## T10 全套 CI

1. 看 T0 記下的 `NODE_MODULES=`：
   - 「沒有」且本卡最上方**不是**「業主已授權 npm ci」→ 停下，寫：
     `{"type":"owner","detail":"T1～T9 已完成且結構檢查全部相符；node_modules 不存在，E2E_PORT=3190 npm run ci 需要先執行 npm ci（只照 package-lock.json 安裝，不新增套件），請業主授權。"}`
   - 「沒有」但本卡最上方是「業主已授權 npm ci」→ 執行 `npm ci`（只能是 `npm ci`，不能 `npm install`）。exit 不是 0 → 停下（`owner`）。
2. CI 前記指紋：`sha256sum AGENTS.md CLAUDE.md`
3. 跑 CI（約數分鐘）：
```bash
E2E_PORT=3190 npm run ci > docs/handoff/STRUCT/ci.log 2>&1; echo "CI_EXIT=$?"
tail -n 60 docs/handoff/STRUCT/ci.log
```
4. 若 `CI_EXIT` 不是 0：
   - 失敗在 `guard-env` 且訊息是 `process.env: <變數名>`（環境繼承的禁用變數）→ 只對那些**變數名**重跑：`( unset <變數名1> <變數名2>; E2E_PORT=3190 npm run ci ) > docs/handoff/STRUCT/ci.log 2>&1; echo "CI_EXIT=$?"`。不讀不印其值；記進 `REPORT.md`。
   - 失敗和新結構檔有關（例如 lint 或 guards 指到 `.claude/`、`CLAUDE.md`、`AGENTS.md`）→ 只修結構檔後重跑；修不好停下（`spec`）。
   - 其他失敗（和本次無關的測試失敗等）→ 不修，停下（`spec`），`detail` 附失敗段落。
5. CI 後再記指紋：`sha256sum AGENTS.md CLAUDE.md`，要和第 2 步完全相同；不同 → 停下（`spec`）。
6. 從 `ci.log` 抄數字，要和基準相同：Vitest 254、守門測試 29、E2E 130 通過／4 略過、對比 198（非預期不通過 0）。不同 → 停下（`spec`），附數字與出處行。
7. 再跑一次 T9（確認 CI 沒改到結構檔）。

## T11 完成回報

建立 `/workspace/ai-teaching-prototype/docs/handoff/STRUCT/REPORT.md`，內容：

1. 每一步（T0～T10）：執行的指令、exit code、關鍵輸出（T6 的 `FAIL=0`、T7 的三行鍵名與 `LOCAL_OK`、T8 的兩行 OK、T9 的整段輸出、T10 的 `CI_EXIT` 與數字）。
2. 新增與修改的檔案清單（完整路徑）。
3. 沒照卡片做的地方（沒有就寫「無」）。
4. 有沒有用到 `unset`（有就列變數**名稱**）。
5. 最後一行寫：`未 commit、未 push、未切換分支、未刪除任何檔案。`

正常完成**不要**建立 `STOP.json`。
