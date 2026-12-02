# 第 4 批複查進度（克勞德）

時間皆為 2026-12-02 台北時間。

- 14:57 讀 SPEC、ACCEPTANCE、Coco 的 SUMMARY／PROGRESS／STOP.json、ENV-EXAMPLE-INVENTORY、b3fix-review ISSUES。
- 14:58 範圍：工作樹和 `tmp-b4/node_modules/.bak-base` 比，12 檔不同，全在允許清單；和 `.bak-build` 0 差異。`.bak-base` 和我上次的 `tmp-b3fixr/node_modules/.bak-build` 359 檔相同。逐檔看程式與測試 diff，和施工卡相符。守門檔本批 0 改動；skip／only／timeout 相關行逐行相同。
- 14:59 原樹：guard-deps、guard-build-env、contrast（198 組）、lint、Vitest（463）全部 exit 0。
- 14:59 建副本時，指令裡多寫的 `find -name '.env*'`（只列檔名）被專案 hook 擋下。沒有讀到任何檔。拿掉這個多餘檢查，只用檔案清單的 `grep -c` 確認（使用者指定的做法）。
- 15:00 副本 `tmp-b4r/.build` 359 檔，sha256 不同數 0。typecheck exit 0；build 第 1 次 `SecurityFatalError`，原樣重跑 exit 0（沒有升級）。
- 15:02 E2E（3198）296 通過／4 略過／0 失敗。
- 15:03 建基準副本 `tmp-b4r/.base` 並 build（同樣第 1 次 `SecurityFatalError`，重跑 exit 0）。
- 15:05～15:07 色帶量測：基準與修改後各 2,288 筆。修改後溢出 0、不通過 0；64 對截圖 sha256 全同。
- 15:08～15:10 四步與信件量測（修改後）；全頁抽測與截圖。
- 15:12 基準四步與信件量測、對照：1 字末行 14 → 0；課程四步不變。
- 15:13 發現 390 收件匣列表主旨按鈕「統計諮／詢」→ 補量基準與修改後各 8 組，確認是 Q4 後新出現（ISSUE-07）。
- 15:15 截圖逐張看（重要的原尺寸，其餘拼貼縮圖）。
- 15:17 停掉 3198、副本 `mv -n` 到 `tmp-b4r/node_modules/.bak-*`、原樹 lint 再跑 exit 0。3190 全程沒動。
- 15:20 寫 ISSUES、ACCEPTANCE-RESULT、SUMMARY，追加 PITFALLS，寫 DONE。
