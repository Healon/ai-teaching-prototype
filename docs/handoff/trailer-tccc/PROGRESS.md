# trailer-tccc 進度

## 2026-12-02 規劃（克勞德，台北時間）

- 20:33　讀 `PLAN.md`；核對 HEAD = `f93046b`，工作樹只有 `docs/handoff/trailer-tccc/`、`tmp-trailer/` 未追蹤。
- 20:33　`ffprobe`／`sha256sum` 核對成片：14,448,281 bytes、289.000 秒、1920×1080 H.264 30fps、AAC 24kHz 單聲道、sha256 `27da31f3…3498`。成片與關鍵畫面只讀。
- 20:33　試轉海報：key-01 PNG → `tmp-trailer/poster-trial/poster-q3.jpg`（1280×720、155,361 bytes），看過畫面無人名／網址／信箱。這是試轉暫存，不是交付物，留著不刪。
- 20:34　讀現行程式與測試：`MockVideoPreview.tsx`、課程頁 `page.tsx`、`fixtures/catalog/courses.ts`、`tests/unit/course-data.test.ts`、`e2e/course.spec.ts`、`docs/course-page-notes.md`、`scripts/screens.mjs`、`playwright.config.ts`。`ss -ltn`：3190 在監聽（沒碰），3210 空著。
- 20:35～　寫 `SPEC.md`、`ACCEPTANCE.md`、`PLAN-SUMMARY.md`，在 `docs/handoff/PITFALLS.md` 末尾追加 3 條。
- 結束：寫空檔 `PLAN-DONE`。沒有改程式、測試、package、影片；沒有 commit／push；沒有讀環境檔或秘密檔。

## 2026-12-02 規格修訂（克勞德，台北時間）

- 20:40　§8：PITFALLS.md 規劃追加視為開工基準（Coco 第一次停在 0.1）。
- 20:46　Coco 第二次停在步驟 0.4（STOP type `env-example`）：固定 skip-pattern 外，同套件仍有測試讀暫存假 `.env.example`、啟動 G-04。
- 20:47　業主親答：「可以，只限測試臨時做的假檔，真的 .env.example 還是不准讀」。
- 20:48　核對：HEAD 仍是 `f93046b`；工作樹只有 `PITFALLS.md` 修改與 `docs/handoff/trailer-tccc/`、`tmp-trailer/` 未追蹤。讀 `ci/__tests__/*.mjs`、`ci/guard-env.mjs`、`ci/anonymity-grep.mjs`、`ci/load-env.mjs` 原始碼確認：G-04 的 3 項都 `--dir` 測試暫存目錄，G-12 的 3 項都 `--cwd` 測試暫存 repo，只有 `guards.test.mjs:126` 讀本 repo 真檔（已由固定 pattern 排除）。沒有讀任何環境檔。
- 20:48　`mv -n` 備份：`STOP.json`、`SUMMARY.md`、`REPORT.md` → `*.bak-stop-20261202-2048`（沒刪檔、沒重寫 STOP.json）。
- 20:48～　寫 `OWNER.txt`（決定 1）；`SPEC.md` 加 O-12、§9，並在 §2-4／5／6、步驟 0.2、0.4、5 末段、6.6、§4、§7 加「§9 修訂」註記（舊文保留）；`ACCEPTANCE.md` 加 D5、D7、E4、E 末段、F 的修訂註記；`docs/handoff/PITFALLS.md` 末尾追加 3 條。
- 3190：20:47 用 `ss -ltn` 查看時沒在監聽（出處：派工指示）。克勞德本輪沒查、沒碰 3190。
- 沒有改程式、測試、影片；沒有 commit／push；沒有啟動 Coco。下一步：派 Coco 從步驟 0 重新開工（要另外派工）。

## 2026-12-02 續跑施工（Coco，台北時間）

- 20:52　依 §8／§9 從步驟 0 重跑。HEAD、工作樹、3210 與成片 SHA-256 符合。Vitest 基準 26 檔／463 項全過，固定排除條件的 Node 基準 90 項全過。
- 20:52　基準測試的 11 個 `proto-*` 暫存目錄整批用 `mv -n` 移到 `tmp-trailer/.bak-guards-20261202-205243-base/`，明細見 `node-base-moves.log`，未打開目錄內容。
- 20:53　先改單元與 E2E 測試，確認 Vitest 紅燈只有指定課程的標題斷言。隨後複製成片、轉海報、改課程頁與實作紀錄。
- 20:54　施工後 Node 測試的 11 個 `proto-*` 暫存目錄整批用 `mv -n` 移到 `tmp-trailer/.bak-guards-20261202-205431-after/`，明細見 `node-test-moves.log`，未打開目錄內容。
- 20:54　第一次建置遇到 `SecurityFatalError`，原樣重跑後成功，紀錄為 `build-1.log` 和 `build-2.log`。
- 20:56　Playwright 在 3210 完成，296 項通過、4 項為原有略過，兩個 project 各 148／2。
- 20:57　依規格拍攝並目視確認 8 張截圖。核對程序工作目錄後停止截圖伺服器，3210 已釋放。
- 收尾　依 §5／§8 核對改動範圍。含 E2E 的舊字串搜尋只找到步驟 1b 指定的 4 條反向斷言，實際課程頁在兩個 project 都通過這些斷言。詳見 REPORT。

## 2026-12-02 複查（克勞德，台北時間）

- 20:58～21:05　對照 SPEC（含 §8、§9）、ACCEPTANCE、OWNER.txt 複查 Coco 的成果。HEAD 仍是 `f93046b`，沒有 commit。
- 素材 sha256／bytes／`cmp` 和來源相同；舊 `sample-clip` 兩檔沒變、沒被引用；來源資料夾沒動。
- 自己重跑 lint、Vitest、node --test（固定 skip-pattern）、guard-deps、guard-build-env、contrast，全部 exit 0，數字等於基準（log 在 `tmp-trailer/review/logs/`）。build／E2E 核對 Coco 的 log，沒有重跑，也沒占用 3210。21:00 時 3210、3190 都沒在監聽，沒碰也沒啟動 3190。
- node --test 留下的 11 個 `proto-*` 沒打開，整批 `mv -n` 到 `tmp-trailer/.bak-guards-20261202-210108-review/`（明細 `tmp-trailer/review/logs/node-test-moves.log`）。
- 8 張截圖都看過。B6 判定為可接受的偏離（e2e 的 4 條反向斷言保留）。
- 寫 `REVIEW.md`、`REVIEW-SUMMARY.md`（第一行 PASS），在 `docs/handoff/PITFALLS.md` 末尾追加 2 條。沒改程式、沒刪檔、沒 commit／push。
