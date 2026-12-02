# 教學預告投放施工報告

2026-12-02（台北時間）｜Coco｜`feat/trailer-tccc`｜HEAD `f93046b5d6d0fc492fbdcc53ecef17c815d1b07d`。

學術教學 Agent 課程頁已換上「教學預告：沙漠救護訓練遊戲製作經過」。播放器維持原生控制，改用 16:9，並顯示「本片畫面已含繁體中文字幕」。大綱已移除舊試看片段註記。成片講的是沙漠救護訓練遊戲製作，與本課的 NotebookLM／Gemini Gem 單元主題不同，已依業主選擇記入 [課程頁實作紀錄](../../course-page-notes.md)。

## 指令與結果

下表的 log 都在 `tmp-trailer/logs/`，末行為實際 exit code。執行環境為 `PROTOTYPE=1 PROTO_DEPLOY_TARGET=local NEXT_TELEMETRY_DISABLED=1 HYPERFRAMES_NO_TELEMETRY=1 TMPDIR=/workspace/trailer-tccc/tmp-trailer E2E_PORT=3210`。各指令只在子程序 unset `CLOUDFLARE_STREAM_API_TOKEN`。

| 步驟 | 指令 | Exit | 實際結果 | Log |
| --- | --- | ---: | --- | --- |
| 0.1～0.3 | `git rev-parse HEAD`、`git status --short --branch`、`ss -H -ltn 'sport = :3210'`、來源 `sha256sum`、`ls -l public/media/` | 0 | HEAD 與分支正確，工作樹符合 §8，3210 空著，來源雜湊吻合，媒體目錄原有兩檔 | `preflight-resume.log` |
| 0.4 排除條件 | `node --version`、`git grep -n '目前 repo 結構檢查通過' -- ci/__tests__` | 0 | Node v24.22.1，排除名稱只在 `guards.test.mjs:126` 出現一次 | `preflight-resume.log` |
| 0.4 基準 | `npx vitest run` | 0 | 26 檔、463 項通過 | `vitest-base.log` |
| 0.4 基準 | `node --test --test-skip-pattern='目前 repo 結構檢查通過' ci/__tests__/*.test.mjs` | 0 | 90 通過、0 失敗、0 略過 | `node-base.log` |
| 1 測試差異 | `git diff --check -- tests/unit/course-data.test.ts e2e/course.spec.ts` | 0 | 測試 diff 格式檢查通過 | `tests-diff.log` |
| 1 紅燈 | `npx vitest run` | 1 | 1 檔失敗、25 檔通過。唯一失敗是 `course-data.test.ts` 的 `sample course…`，舊 `trailer.title` 與新斷言不符。其餘 462 項通過 | `vitest-red.log` |
| 2 素材 | `cp -n`、`ffmpeg -n … -vf scale=1280:720 -q:v 3`、`stat`、`sha256sum`、`cmp`、`ffprobe`、舊媒體 `git diff --quiet`、`ls -l`／`ls -la` | 0 | 成片逐位元相同，海報符合上限，舊檔和來源資料夾已核對 | `assets.log` |
| 4 文件 | `python3 -` | 0 | 套用規格指定的三處文字 | `course-notes.log` |
| 5-1 | `npx eslint . --max-warnings=0 --ignore-pattern 'tmp-*/**' --ignore-pattern '**/.pwcache/**'` | 0 | 0 錯誤、0 警告 | `lint.log` |
| 5-2 | `npm run typecheck` | 0 | Next 路由型別產生與 TypeScript 檢查通過 | `typecheck.log` |
| 5-3 | `npx vitest run` | 0 | 26 檔、463 項通過，與步驟 0 基準相同 | `vitest.log` |
| 5-4 | `node --test --test-skip-pattern='目前 repo 結構檢查通過' ci/__tests__/*.test.mjs` | 0 | 90 通過、0 失敗、0 略過，與步驟 0 基準相同 | `node-test.log` |
| 5-5 | `node ci/guard-deps.mjs` | 0 | 套件守門通過 | `guard-deps.log` |
| 5-6 | `node ci/guard-build-env.mjs` | 0 | 建置環境守門通過 | `guard-build-env.log` |
| 5-7 | `npm run contrast` | 0 | 198 組，非預期不通過 0，規則已處理的預期不通過 3，token 不一致 0 | `contrast.log` |
| 5-8 第一次 | `npm run build` | 1 | `SecurityFatalError` | `build-1.log` |
| 5-8 原樣重跑 | `npm run build` | 0 | 建置成功，Next.js 仍顯示安全更新提示，版本維持 16.4.3 | `build-2.log` |
| 5-9 前置 | `ss -H -ltn 'sport = :3210'` | 0 | 3210 空著，由 Playwright 起停伺服器 | `before-e2e.log` |
| 5-9 | `npx playwright test` | 0 | 296 通過、4 項為原有略過、0 失敗。mobile-390／desktop-1280 各 148 通過、2 略過 | `e2e.log` |
| 6 | `npx next start -H 127.0.0.1 -p 3210` | 143 | 完成後核對 PID 的工作目錄，再送 SIGTERM 停止本輪伺服器 | `shoot-server.log`、`shoot-server.pid` |
| 6 | `python3 tmp-trailer/shoot-session.py` 執行 `node tmp-trailer/shoot-trailer.mjs` | 0 | 8 張截圖，3210 已釋放 | `screenshots.log` |
| 7 | 規格所列的舊字串 `git grep`，包含 `e2e` | 0 | 只命中步驟 1b 指定的 4 條反向斷言，詳見下方 B6 | `old-strings-all.log` |
| 7 | 同一組舊字串 `git grep`，搜尋 `app components fixtures lib tests` | 1 | 0 筆 | `old-strings-app.log` |
| 7 | 規格所列的兩組新字串 `git grep` | 0 | 影片標示命中 6 行，字幕說明命中 3 行 | `new-strings.log` |
| 7 | `git status`、`git diff --name-only`、`git diff --check`，另核對測試差異、媒體、PNG 尺寸與 3210 | 0 | 11 個追蹤檔改動符合 §5／§8，未追蹤路徑符合規格，測試數不變，3210 無監聽者 | `final-scope.log` |

`node-base.log` 與 `node-test.log` 都各有 1 次「目前 repo 通過」、0 次「目前 repo 結構檢查通過」。G-04 與 G-12 各 3 項對測試自建暫存目錄的案例皆已執行。兩輪測試各產生 11 個 `proto-*` 目錄，已原樣 `mv -n` 備份，路徑見 [PROGRESS.md](PROGRESS.md) 與 `node-base-moves.log`、`node-test-moves.log`。

## 素材與畫面

- 成片 14,448,281 bytes，來源與複本的 SHA-256 都是 `27da31f3f37d3a47ccbf633733c7b17ecf6c2ca9ab6d09ff8c94664988ba3498`，`cmp` 無差異。片長 289 秒，H.264 1920×1080、30 fps，AAC 24 kHz 單聲道，總位元率 399,952 bps。來源大小、時間和舊媒體核對見 `assets.log`。
- 海報 1280×720 JPG，155,361 bytes，目視為指定的開場關鍵畫面，無人名、網址或信箱。
- E2E 在兩個視窗確認新片與海報同源回應、16:9、空白鍵播放、播放前後尺寸一致、字幕說明與無障礙描述。首頁無影片，對照課無預告，無對外請求與 axe 檢查通過。
- 8 張圖均已目視確認標題、新海報、播放器和兩行說明。390px 的說明文字下緣為 541.55px，購買列上緣為 768px，沿用指定捲動量即可完整顯示。拍攝尺寸與量測見 `screenshots.log`、`final-scope.log`。
- 交接截圖。1440px [深色](screenshots/course-video-1440-dark.png)／[淺色](screenshots/course-video-1440-light.png)，390px [深色](screenshots/course-video-390-dark.png)／[淺色](screenshots/course-video-390-light.png)。
- 文件截圖。1280px [深色](../../screens/course-video-1280-dark.png)／[淺色](../../screens/course-video-1280-light.png)，390px [深色](../../screens/course-video-390-dark.png)／[淺色](../../screens/course-video-390-light.png)。

## 驗收落差與未驗證項目

- **B6 請複查確認。** 步驟 1b 要用四個舊字串檢查頁面沒有顯示它們，步驟 7 又要求搜尋包含 E2E 的原始碼時零命中。保留原樣斷言，完整搜尋因此為 4 筆，位置都在 `e2e/course.spec.ts`。另外搜尋應用程式與單元測試為零筆，兩個 E2E 專案都通過這四個斷言。已追加 [PITFALLS.md](../PITFALLS.md)。
- 未驗證本 repo 的 G-04、G-12 腳本實際檢查與 `npm run ci` 全套。依業主指示，本 repo 真正的 `.env.example` 全程未讀。E2E 紅燈、真機手機播放、字幕清晰度與全螢幕、正式站均未驗證。
- 本輪只查 3210。3190 沿用派工記錄的 20:47 未監聽資訊。本輪施工沒有 commit，HEAD 維持基準。
