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
