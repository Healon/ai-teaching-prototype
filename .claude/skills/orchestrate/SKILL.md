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
