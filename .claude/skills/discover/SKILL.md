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
