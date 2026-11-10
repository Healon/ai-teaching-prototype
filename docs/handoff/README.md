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
