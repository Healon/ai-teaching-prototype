# trailer-tccc 複查報告（教學預告成片投放）

- 複查：克勞德，2026-12-02 20:58～21:05（台北時間）
- 對象：Coco 的施工成果（`DONE`、`SUMMARY.md` 第一行 `READY_FOR_OWNER`、`REPORT.md`）
- 對照：`SPEC.md`（含 §8、§9）、`ACCEPTANCE.md`、`OWNER.txt`、`.claude/rules/testing-policy.md`
- 分支 `feat/trailer-tccc`，HEAD `f93046b5d6d0fc492fbdcc53ecef17c815d1b07d`（未 commit，`git status -sb` 沒有 ahead）
- 複查自己的紀錄：`tmp-trailer/review/logs/`（`assets-scope.log`、`strings-scope.log`、`lint.log`、`vitest.log`、`node-test.log`、`guard-deps.log`、`guard-build-env.log`、`contrast.log`、`node-test-moves.log`），每份末行是 `EXIT=<數字>`

## 結論：有條件通過（可以本機 commit）

A～E 全部符合。剩下的只有 F 類：依業主指示不跑的對本 repo G-04／G-12 實際檢查、`npm run ci` 全套，以及要業主用手機親自看的項目。B6 的偏離判定為**可接受**（見下方裁決），不用退回 Coco，不需要再跑一輪。

---

## A. 素材

| # | 結果 | 實際（出處 `tmp-trailer/review/logs/assets-scope.log`） |
| --- | --- | --- |
| A1 | 通過 | 新檔與來源都是 14,448,281 bytes；sha256 都是 `27da31f3f37d3a47ccbf633733c7b17ecf6c2ca9ab6d09ff8c94664988ba3498`；`cmp` exit 0、無輸出 |
| A2 | 通過 | duration 289.000000、h264 1920×1080 30/1、aac 24000 Hz 1 聲道、bit_rate 399952 |
| A3 | 通過 | mjpeg 1280×720、155,361 bytes（上限 250,000）；和克勞德規劃時的試轉檔 `tmp-trailer/poster-trial/poster-q3.jpg` 逐位元相同（`cmp` exit 0）。截圖裡看到的海報是開場關鍵畫面，沒有人名、網址、信箱 |
| A4 | 通過 | `public/media/` 4 個檔：`sample-clip.mp4` 6,229,430、`sample-clip-poster.jpg` 183,270、新 mp4、新海報；`git diff --quiet` 舊兩檔 exit 0。舊檔沒有被任何程式或測試引用（下方 B6 的 `sample-clip` 搜尋 0 筆） |
| A5 | 通過 | 來源 `film/` 兩個檔、`keyframes-5min/` 4 個檔，修改時間都在 2026-12-01 10:30 以前（成片 2026-12-01 10:28、key-01 694,036 bytes 2026-11-30 23:15），本輪沒有新檔或改動 |

## B. 畫面與資料

| # | 結果 | 說明 |
| --- | --- | --- |
| B1 | 通過 | `fixtures/catalog/courses.ts` 只改第 22、24～26 行：`trailer.title`、`previewVideo.src`／`poster`／`label` 都是規格值；`videoUid` 仍是 `mock-trailer-ata`，`trailer` 不是 `null` |
| B2 | 通過 | `page.tsx`：`<SectionTitle id="trailer-title">教學預告</SectionTitle>`；E2E 斷言「教學預告」標題可見、「試看」標題 0 個 |
| B3 | 通過 | `note: … "有公開試看片段"` 那行已刪；`CourseOutline.tsx` 沒改；E2E 斷言大綱不含此字 |
| B4 | 通過 | `width={1920}`、`height={1080}`、class 改 `aspect-video`，其他 class 沒動；E2E `toBeCloseTo(1920 / 1080, 2)` 兩個 project 都過。截圖量：1440 寬播放器約 771×433（目測截圖）；390 寬 358×201.375 CSS px（`tmp-trailer/logs/screenshots.log` 第 5、6、9、10 行），比值約 1.78 |
| B5 | 通過 | 字幕說明「本片畫面已含繁體中文字幕」；E2E 可見＋`toHaveAccessibleDescription`；`git grep "<track"` 0 筆 |
| B6 | **偏離，可接受** | 見下方「B6 裁決」 |
| B7 | 通過 | 8 張截圖都看過，見下方「截圖觀察」 |
| B8 | 通過 | `docs/course-page-notes.md` 只動第 28、35 行與「本機教學預告影片」整節；整節和 SPEC 步驟 4 逐字相同（用 python 比對，結果 `True`） |

## C. 不迴歸

| # | 結果 | 說明 |
| --- | --- | --- |
| C1 | 通過 | 單元測試「對照課沒有試看」沒動；E2E 對照課測試多了 `main video` 0 個、`main` 不含「教學預告」，兩個 project 都過（`tmp-trailer/logs/e2e.log` 第 84、243 行） |
| C2 | 通過 | `git diff -U0` 只有 `@@ -22` 與 `@@ -24,3` 兩段，都在 `academicTeachingAgent`；第 64 行以後沒變 |
| C3 | 通過 | 首頁檔案沒改；`home.spec.ts:67`「首頁：兩位講師只有一張照片，沒有影片…」兩個 project 都過（e2e.log 第 99、258 行） |
| C4 | 通過 | `CourseCard.tsx` 沒改，「有試看」徽章仍看 `hasTrailer`；`trailer` 不是 `null`，所以徽章照舊 |
| C5 | 通過 | `no-network.spec.ts` G-05 兩個 project 都過（e2e.log 第 139、299 行）；diff 裡沒有 `http(s)://`、iframe、YouTube／Vimeo、金流商名稱 |

## D. 範圍與守門

| # | 結果 | 說明 |
| --- | --- | --- |
| D1 | 通過 | 已追蹤修改 11 檔，正好是 SPEC §5＋§8（`PITFALLS.md`）；未追蹤只有 2 個新 media、`docs/handoff/trailer-tccc/`、`tmp-trailer/` |
| D2 | 通過 | `ci`、`eslint-rules`、`eslint.config.mjs`、`playwright.config.ts`、`vitest.config.ts`、`.github`、`package*.json`、`scripts`、`vercel.json`、`proxy.ts`、`lib/data/types.ts`、首頁、`components/domain`、`no-network`／`a11y`／`anonymity` spec 全部沒改 |
| D3 | 通過 | 新增行沒有 `skip`／`only`／`retries`／`timeout`／`fixme`／`slow`；`test(` 數 11→11、`it(` 數 10→10 |
| D4 | 通過 | 沒有新套件、金流、外部網址 |
| D5 | 通過（G-12 對本 repo 未驗證） | 新文字只有規格列的字串；海報無人名。G-12 對測試暫存 repo 的 3 項在 node --test 90 項內跑過；對本 repo 的結構檢查未驗證 |
| D6 | 通過 | HEAD 仍是 `f93046b`，沒有 ahead |
| D7 | 通過 | 21:00 `ss -ltn`：3210 沒人監聽（已釋放）；3190 也沒人監聽，照 §9.3 記下、沒有碰也沒有啟動 |

PITFALLS.md 只有追加（20 行新增、0 行刪除）。

## E. 測試數字

| # | 指令 | 誰跑 | Exit | 數字 | 出處 | 和基準比 |
| --- | --- | --- | ---: | --- | --- | --- |
| E1 | `npx eslint . --max-warnings=0 --ignore-pattern 'tmp-*/**' --ignore-pattern '**/.pwcache/**'` | 克勞德重跑 | 0 | 0 錯誤 0 警告（log 只有 EXIT 行） | `tmp-trailer/review/logs/lint.log` | 相同 |
| E2 | `npm run typecheck` | Coco（本輪複查沒重跑） | 0 | — | `tmp-trailer/logs/typecheck.log` | — |
| E3 | `npx vitest run` | 克勞德重跑 | 0 | 26 檔／463 通過 | `tmp-trailer/review/logs/vitest.log` | 等於基準 26／463 |
| E4 | `node --test --test-skip-pattern='目前 repo 結構檢查通過' ci/__tests__/*.test.mjs` | 克勞德重跑 | 0 | tests 90、pass 90、fail 0、skipped 0；「目前 repo 通過」1 次、「目前 repo 結構檢查通過」0 次 | `tmp-trailer/review/logs/node-test.log` | 等於基準 90／0 |
| E5 | `node ci/guard-deps.mjs` | 克勞德重跑 | 0 | 通過 | `…/guard-deps.log` | — |
| E6 | `node ci/guard-build-env.mjs` | 克勞德重跑 | 0 | 通過（PROTOTYPE=1、local、無平台變數、遙測關閉） | `…/guard-build-env.log` | — |
| E7 | `npm run contrast` | 克勞德重跑 | 0 | 198 組、非預期不通過 0、預期不通過 3、token 不一致 0 | `…/contrast.log` | 等於基準 198／0 |
| E8 | `npm run build` | Coco；核對 log | 1 → 0 | 第一次 `SecurityFatalError`（`build-1.log` 第 68 行），原樣重跑成功（`build-2.log`，30 頁） | `tmp-trailer/logs/build-1.log`、`build-2.log` | 符合 SPEC 5-8 允許的重跑 |
| E9 | `npx playwright test`（3210） | Coco；核對 log | 0 | 296 通過、4 略過、0 失敗；mobile-390 148／2、desktop-1280 148／2 | `tmp-trailer/logs/e2e.log` 第 323～324 行 | 等於基準 296／4 |
| E10 | 紅燈 `npx vitest run` | Coco；核對 log | 1 | 只有 `course-data.test.ts` 的 sample course 1 項失敗（舊 `trailer.title`），462 通過 | `tmp-trailer/logs/vitest-red.log` 第 9～10、26～27 行 | 符合 SPEC 1c |

環境：`PROTOTYPE=1 PROTO_DEPLOY_TARGET=local NEXT_TELEMETRY_DISABLED=1 HYPERFRAMES_NO_TELEMETRY=1 TMPDIR=/workspace/trailer-tccc/tmp-trailer E2E_PORT=3210`，子程序 `unset CLOUDFLARE_STREAM_API_TOKEN`（沒有印值）。包裝腳本：`tmp-trailer/review/run.sh`。

**為什麼不重跑 build 與 e2e**：程式與測試檔最後修改是 20:53:12（測試）、20:53:51（程式），`build-2.log` 寫於 20:54:46、`e2e.log` 寫於 20:56:53，之後這些檔都沒再改；Playwright 的 `webServer` 是 `next start`、`reuseExistingServer: false`，用的就是 build-2 的產物。兩個 project 的教學預告測試（e2e.log 第 87、250 行）、對照課、首頁、G-05、axe 都有通過紀錄，數字和基準相同。所以核對 log 就夠，不另外占 3210。

node --test 跑完在 `tmp-trailer/` 產生 11 個 `proto-*` 目錄，沒打開，整批 `mv -n` 到 `tmp-trailer/.bak-guards-20261202-210108-review/`（明細 `tmp-trailer/review/logs/node-test-moves.log`）。

---

## B6 裁決：可接受的偏離

**狀況**：SPEC 步驟 7 的舊字串搜尋把 `e2e` 也列進去，要求零命中；但同一份 SPEC 步驟 1b 又要 Coco 在 `e2e/course.spec.ts` 加 4 條用舊字串的反向斷言。兩條要求互相矛盾，是克勞德寫規格時的錯，不是 Coco 的錯。

**我重跑的結果**（`tmp-trailer/review/logs/strings-scope.log`）：

- 搜尋 `app components fixtures lib tests e2e`：4 筆，全部在 `e2e/course.spec.ts` 第 41、100、101、102 行。
- 搜尋 `app components fixtures lib tests`（不含 e2e）：0 筆（exit 1）。
- `1668`、`sample-clip` 兩個字串在包含 e2e 的範圍也是 0 筆。

**這 4 條有沒有真的在測「頁面不顯示舊文」**：有。

| 行 | 斷言 | 為什麼不是空轉 |
| --- | --- | --- |
| 41 | `getByTestId("outline")` 不含「有公開試看片段」 | 下一行 42 對同一個 `outline` 做正向 `toContainText("共 3 章、6 個單元")`，元素確定存在；舊程式會讓第 1 單元顯示這段字，這條就會失敗 |
| 100 | `getByText("示範影片（僅示意）")` 數量 0 | 同一個測試前面已正向確認新標示、新字幕說明可見，頁面確實載入；`getByText` 預設是包含比對，舊標示出現在任何元素都會被抓到 |
| 101 | `getByText("示範影片尚無字幕")` 數量 0 | 同上 |
| 102 | `body` 不含「第 1 單元精華」 | `body` 一定存在；舊 `trailer.title` 若回到頁面（例如占位分支用 `trailer.title`）就會失敗 |

兩個 project 都通過這 4 條。拿掉它們只是為了讓 grep 字面零命中，反而會讓舊文案回來時沒人發現，所以**保留，不改**。步驟 7 的正確意圖是「產品程式與單元測試裡沒有舊字串」，這一點已經做到（0 筆）。已把這個規格寫法的坑追加到 `docs/handoff/PITFALLS.md`。

---

## 截圖觀察

看過的 8 張：交接 `screenshots/course-video-1440-{dark,light}.png`（1440×900）、`course-video-390-{dark,light}.png`（780×1688，即 390 寬 ×2），以及 `docs/screens/course-video-1280-{dark,light}.png`（1280×800）、`course-video-390-{dark,light}.png`（780×1688）。

- 每張都看得到：紅色左線的區塊標題「教學預告」、新海報（「製作經過／TCCC 沙漠探索模式」、2.5D 沙漠地圖、「前後 23 天」「98 次提交」「你先判斷，AI 再把關」）、原生控制列顯示 `0:00 / 4:49`、下方兩行「教學預告：沙漠救護訓練遊戲製作經過」「本片畫面已含繁體中文字幕」。
- 16:9：播放器外框和海報比例一致，沒有上下黑邊或被裁切。
- 深淺色：兩種主題下標題與兩行說明都清楚；播放器本身固定深色外框（`fixed-dark`），淺色主題下也合理。
- 390 寬：兩行說明完整顯示在播放器下方，底部購買列（NT$ 2,400／立即購買）在更下面，沒有蓋住說明；Coco 量的說明下緣 541.55px、購買列上緣 768px（`tmp-trailer/logs/screenshots.log` 第 5、6、9、10 行）和截圖一致。
- **小觀察（不擋 commit）**：
  1. 海報取自成片 0:11 的關鍵畫面，畫面最底下本來就有一行燒入字幕「一共九十八次提交。」。暫停時原生控制列蓋在這一行上，1280／1440 看得到半截，390 寬幾乎看不到，看起來像一條模糊字跡。
  2. 390 寬時原生控制列也壓到海報底排的「5 位傷者・24 題・2.5D 沙漠地圖」「你先判斷，AI 再把關」兩張小卡的下緣。這是 Chrome 原生控制列的正常行為，按播放後會收起；iPhone Safari 顯示方式不同，要業主用手機看。
  3. 如果業主介意第 1 點，可以另開一輪換一張沒有字幕列的關鍵畫面當海報。本輪不改。

## F. 未驗證與要業主確認的項目

- **未驗證**：G-04、G-12 **對本 repo 的實際檢查**與 `npm run ci` 全套。G-04、G-12 的故意失敗測試已在 node --test 的 90 項內跑過（測試暫存目錄、假檔）；本 repo 真正的 `.env.example` 依業主指示沒有讀。
- **未驗證**：E2E 紅燈（SPEC 允許不跑）；`npm run typecheck` 本次複查沒重跑（看 Coco 的 log exit 0）。
- **未驗證**：正式站會不會出現新片（要看部署流程；本輪不處理）。
- **要業主用手機親自看**（課程頁 `/courses/academic-teaching-agent`）：
  1. 按播放後 4:49 影片能順利開始（檔案 14.4 MB，行動網路會用掉流量）。
  2. 燒入的繁中字幕在 390 寬看得清楚。
  3. 全螢幕播放正常、退出後版面沒跳。
  4. 暫停時控制列壓在海報底部那行字幕，能不能接受（見上方小觀察）。
- 內容和課程不完全對題：業主已知情（O-11），不列為缺陷。

## 要業主分別授權的動作（本輪都沒做）

- 本機 commit（O-9 已允許本輪可 commit，作者 `Healon <126311604+Healon@users.noreply.github.com>`，前綴 `feat:`，用明確路徑 `git add`，見 SPEC §6）。`docs/handoff/trailer-tccc/**` 要不要進 git 由業主決定；`tmp-trailer/**` 不進 git。
- push、開 PR、合併、部署：各要另外授權，本輪都不做。
- 舊 `sample-clip*` 兩檔要不要刪：要先列路徑問業主，本輪不刪。
