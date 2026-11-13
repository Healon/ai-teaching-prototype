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
