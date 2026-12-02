STOP

# 第 4 批規劃摘要（最後驗收＋小修）

2026-12-02 14:39（台北時間）｜克勞德｜`/workspace/jpmaker-build`｜`feat/jpmaker-home`｜基準 `bbd9dad`（全部未提交）

## 結論

施工規格和最後驗收清單都寫好了。第一行標 **STOP**，原因只有一個：我發現 `node --test` 裡有 1 項會讀 `.env.example`，之前的盤點漏了這一處。這一步要等業主決定（見下方「要業主決定的事」）。其他施工步驟不受影響，業主同意派工後 Coco 就可以開始。

## 產出

| 檔案 | 內容 |
| --- | --- |
| [SPEC.md](SPEC.md) | 給 Coco 的施工規格：ISSUE-05、ISSUE-06、Q4 服務信主旨、不得做的事、驗證順序、預期數字 |
| [ACCEPTANCE.md](ACCEPTANCE.md) | 規格 v0.5 全頁最後驗收清單（約 90 項，每項寫怎麼驗、對應哪一段規格）、G1～G7 現況、待補清單、截圖清單 |
| [STOP.json](STOP.json) | `node --test` 會讀 `.env.example` 的問題（type `env-example`） |
| `PROGRESS.md`、`PLAN-DONE` | 進度紀錄、完成標記 |

## 這批要修的三件事

1. **ISSUE-05（平板解鎖色帶擠壞）**：色帶從 1024px 起才橫排，768～1023 改用和手機一樣的直排。只改 `PrototypeBanner.tsx` 的 3 個 class。1024 以上和 390 的畫面要和修改前**逐像素相同**。量 8 種寬度，768～1030 每 2px 掃一次，每個寬度都要跑滿解鎖／未解鎖 × 亮暗 × 預設／模擬時間 × 「訪客」／「王淑芬（示範）」共 32 種組合。水平溢出必須 0 筆。
2. **ISSUE-06（孤字）**：確認報價頁、服務訂單頁的四步說明加 `text-pretty`。做法是 `PurchaseSteps` 加一個選填參數，只有服務用，課程頁不變。模擬信件內文也加 `text-pretty`。都不改字。如果報價信在 390 還是只剩「額）」，Coco 要停下來回報，不能自己改字。
3. **Q4（服務信主旨）**：改成「【報價通知】仁品創課｜服務：…」「【已確認上課】仁品創課｜…」。只改 `lib/rules/service-order.ts` 的 2 行，加上拿掉一個用不到的 import。課程信、驗證信、`SITE_NAME_DEMO` 都不動。單元測試和 e2e 要確認服務信主旨有「仁品創課」、沒有「示範課程網」，課程信主旨仍有「示範課程網」。

新字面需求：**沒有**（Q4 主旨已經核定）。

## 預期數字（基準：第 3 批小修審查）

Vitest 463→**463**；E2E 290／4 略過→**296／4 略過**（ISSUE-05 新增 4 項、ISSUE-06 新增 2 項）。G-04、G-12 結構檢查、`npm run guards`、`npm run ci` 都標「**未執行：等業主決定**」，**不算通過**。因為有這些未執行的項目，最後驗收最好的結論是「有條件通過」。

## 要業主決定的事

**問題 1：`node --test` 裡會讀 `.env.example` 的那 1 項怎麼處理？**

`ci/__tests__/guards.test.mjs` 的「目前 repo 結構檢查通過」會對本 repo 跑 G-12 結構檢查，所以會讀 `.env.example`。整組 `node --test`（91 項）和 `npm test` 都包含這一項。

- A. 第 4 批整組 `node --test` 都不跑，91 項全部標「未執行」。
- **B. ★推薦**：跑 `node --test`，但用 Node 內建的 `--test-skip-pattern` 跳過這 1 項，其他 90 項照跑；這 1 項和 G-12 一樣標「未執行：等業主決定」。不改任何檔案。這算不算「繞過」要請業主認定：它沒有讓檢查變成通過，只是不執行，和 G-12 目前的處理方式相同。
- C. 只授權這 1 項讀 `.env.example`。

可以回「全部照建議」（＝B）。

## 要業主知道的事

- **我自己的失誤**：規劃時我對 repo 根目錄跑了一次 `grep -r`（找「env.example」這個字串出現在哪些檔）。這個指令會掃到包括 `.env.example` 在內的所有檔案。它只列出了符合的檔名，沒有印出 `.env.example` 的內容；`.env.example` 本身也沒有出現在符合清單裡。不過依 Q1，這仍然算讀到了。之後我都改成限定目錄或用 `git grep` 指定路徑。這個踩坑已經寫進 PITFALLS，SPEC 和 ACCEPTANCE 也明寫不要這樣做。
- `docs/handoff/PITFALLS.md` 裡第 3 批小修第 2 輪那條「業主已釐清，照常執行 `npm run guards`」已經被 12/02 Q1 取代。SPEC 第 0 節已經寫明不能照做。
- 副本（build／e2e 用）這次明確排除所有 `.env*` 檔，sha256 比對也不算它們。第 3 批審查的副本是照 `git ls-files` 複製的，可能包含 `.env.example`，當時還沒有 Q1。

## 接下來要業主分別授權的動作

1. 回覆上面的問題 1。
2. 同意派工給 Coco（照 SPEC 施工）。
3. commit、push、合併、部署：本批都不做，各自要另外授權。

## 我做了什麼、沒做什麼

- 只寫了 `docs/handoff/jpmaker-build-b4/` 裡的 SPEC、ACCEPTANCE、PLAN-SUMMARY、PROGRESS、STOP.json、PLAN-DONE，並追加 `docs/handoff/PITFALLS.md`。
- 沒有改程式、測試、package 或守門檔；沒有跑任何測試、build 或伺服器；沒有 commit、stash 或刪檔。3190 的 next-server（PID 1451611）沒有動。
- 沒有開啟或印出 `.env*` 與秘密檔的內容（但有上面那次 `grep -r` 掃描）。
