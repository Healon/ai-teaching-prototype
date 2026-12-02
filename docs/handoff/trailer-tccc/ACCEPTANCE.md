# trailer-tccc 驗收清單

- 寫作：克勞德，2026-12-02（台北時間）
- 用途：Coco 施工完成後，克勞德逐項複查。對應 `SPEC.md`；判斷標準依 `.claude/rules/testing-policy.md`，但本輪的指令限制以 `SPEC.md` §2、§4 為準（不跑 `npm run ci`／`npm run guards`／`npm test`）。
- 結論只有三種：通過／有條件通過／不通過。沒親自跑過的寫「未驗證」。
- 複查時自己的暫存與紀錄放 `tmp-trailer/review/`；不改 Coco 的成果、不 commit。
- 2026-12-02 20:48 修訂：依業主 20:47 決定（SPEC O-12、§9；`OWNER.txt` 決定 1）更新 D5、D7、E4、E 末段與 F。舊文保留，有衝突以修訂註記為準。

---

## A. 素材：檔案複製且未重編碼、舊檔仍在

| # | 檢查 | 怎麼驗 | 預期 | 對應 |
| --- | --- | --- | --- | --- |
| A1 | 新影片存在、與來源逐位元相同 | `stat -c %s public/media/tccc-desert-making-of-5min.mp4`；`sha256sum` 新檔與來源；`cmp` 兩檔 | 14448281；兩邊都是 `27da31f3f37d3a47ccbf633733c7b17ecf6c2ca9ab6d09ff8c94664988ba3498`；cmp exit 0 無輸出 | SPEC D-1、步驟 2；業主 O-1 |
| A2 | 規格沒變（輔助證明沒重編碼） | `ffprobe -v error -show_entries format=duration,bit_rate:stream=codec_name,width,height,r_frame_rate,sample_rate,channels -of default=nw=1` | duration 289.000000、h264 1920×1080 30/1、aac 24000 Hz 1 聲道、bit_rate 約 399952 | SPEC D-1 |
| A3 | 海報是較小的 JPG | `ffprobe` 海報；`stat -c %s` | mjpeg 1280×720；≤ 250000 bytes（試轉值 155,361）；用 Read 看一眼，是開場關鍵畫面、無人名／網址／信箱 | SPEC D-2 |
| A4 | 舊檔仍在、沒被覆蓋 | `ls -l public/media/`；`git diff --quiet -- public/media/sample-clip.mp4 public/media/sample-clip-poster.jpg` | 4 個檔；sample-clip.mp4 6229430、poster 183270；diff exit 0 | 業主 O-2 |
| A5 | 來源資料夾沒被動 | `ls -la /workspace/tccc-desert-tutorial/film/ /workspace/tccc-desert-tutorial/keyframes-5min/`，比對檔案大小與時間 | 與 PLAN／本清單記錄相同（成片 2026-12-01 10:28、key-01 694036 bytes 2026-11-30 23:15），沒有多出檔案 | SPEC §1.1 |

## B. 畫面與資料

| # | 檢查 | 怎麼驗 | 預期 | 對應 |
| --- | --- | --- | --- | --- |
| B1 | fixture 指向新檔、新標示 | 讀 `fixtures/catalog/courses.ts` 第 20～30 行 | `previewVideo` = 新 src／poster、label「教學預告：沙漠救護訓練遊戲製作經過」；`trailer.title` 同字串；`videoUid` 仍 `mock-trailer-ata` | SPEC D-3、D-8；O-3、O-6 |
| B2 | 區塊主標含「教學預告」 | 讀 `app/(public)/courses/[slug]/page.tsx` 試看區；E2E 新增斷言 A | `<SectionTitle id="trailer-title">教學預告</SectionTitle>`；沒有標題叫「試看」 | SPEC D-6；O-3 |
| B3 | 大綱不再寫「有公開試看片段」 | 讀 page.tsx 組 `chapters` 的地方；E2E 第 41 行改寫後的斷言 | `note:` 那行已刪；大綱不含「有公開試看片段」 | SPEC D-7；O-6 |
| B4 | 比例 16:9 | 讀 `MockVideoPreview.tsx`；E2E `toBeCloseTo(1920 / 1080, 2)` | `width={1920}`、`height={1080}`、class 含 `aspect-video`、不再有 `1668` | SPEC D-5；O-4 |
| B5 | 字幕說明 | 讀元件；E2E 可見文字＋`toHaveAccessibleDescription` | 「本片畫面已含繁體中文字幕」；沒有「示範影片尚無字幕」；沒有 `<track>` | SPEC D-4；O-5 |
| B6 | 舊字串在程式與測試清零 | SPEC 步驟 7 的 `git grep`（app components fixtures lib tests e2e） | 無輸出 | O-3、O-5、O-6 |
| B7 | 截圖看得到標示與播放器 | 用 Read 看 `docs/handoff/trailer-tccc/screenshots/course-video-{1440,390}-{dark,light}.png` 與 `docs/screens/course-video-{1280,390}-{dark,light}.png` 共 8 張 | 每張都有：標題「教學預告」、新海報、16:9 播放器、兩行說明；390 說明不被底部購買列蓋住；深淺色都清楚 | SPEC 步驟 6 |
| B8 | 文件已更新 | 讀 `docs/course-page-notes.md` | 第 28、35 行改字；「本機教學預告影片（2026-12-02 更換…）」整節與 SPEC 步驟 4 相同；其他段落沒變（`git diff` 只動這三處） | SPEC 步驟 4；O-11 |

## C. 不迴歸：對照課與首頁

| # | 檢查 | 怎麼驗 | 預期 | 對應 |
| --- | --- | --- | --- | --- |
| C1 | 對照課沒有試看 | 單元測試「對照課沒有試看（001 AC-07）」原樣；E2E 對照課測試含新增斷言 B | `trailer`／`previewVideo` 皆 null；頁面沒有 `video-preview`、沒有 `main video`、沒有「教學預告」 | O-8 |
| C2 | 對照課 fixture 沒被改 | `git diff -U0 fixtures/catalog/courses.ts` | 只動第 22～27 行附近（`academicTeachingAgent`），第 64 行之後沒變 | SPEC §1.1 |
| C3 | 首頁沒有影片區 | `git diff --name-only` 不含首頁相關檔；E2E `home.spec.ts:86`（`main video, main iframe, main embed, main object` 數量 0）照跑通過 | 首頁檔案沒改、斷言通過 | O-7 |
| C4 | 課程卡徽章照舊 | `CourseCard.tsx`、`app/(public)/page.tsx`、`app/(public)/courses/page.tsx` 沒改 | 「有試看」徽章條件仍是 `trailer !== null` | SPEC D-8 |
| C5 | 沒有外部嵌入、沒有新網路請求 | E2E `no-network.spec.ts`（G-05，會在課程頁實際 `play()`）通過；`git diff` 沒有 iframe、外部網址 | 通過 | AGENTS 規則 4 |

## D. 範圍與守門沒被放寬

| # | 檢查 | 怎麼驗 | 預期 |
| --- | --- | --- | --- |
| D1 | 改動範圍 | `git status --short`、`git diff --name-only f93046b` | 只含 SPEC §5 清單；未追蹤只有 2 個新 media、`docs/handoff/trailer-tccc/`、`tmp-trailer/` |
| D2 | 守門檔沒動 | `git diff --name-only -- ci eslint-rules eslint.config.mjs playwright.config.ts vitest.config.ts .github package.json package-lock.json scripts vercel.json proxy.ts lib/data/types.ts` | 無輸出 |
| D3 | 測試沒放寬 | `git diff e2e tests` 裡找 `skip`、`only`、`retries`、`timeout`、`setTimeout` | 沒有新增；`test`／`it` 數量不變 |
| D4 | 沒有新套件、金流、外部服務 | D2 已涵蓋 package；`git diff` 掃金流商名稱與 `http` 網址 | 無 |
| D5 | 匿名 | 新文字只含「教學預告：沙漠救護訓練遊戲製作經過」「本片畫面已含繁體中文字幕」「TCCC 沙漠探索模式製作經過」等；海報畫面無人名 | 無真名、個人 email。G-12 結構檢查本輪不跑 → **未驗證**。（§9 修訂：G-12 對測試暫存 repo 的 3 項故意失敗測試在 E4 的 90 項內跑；**對本 repo 的結構檢查**仍未驗證） |
| D6 | 沒有 commit／push | `git log --oneline -1` 仍是 `f93046b`；`git status -sb` 沒有 ahead | 符合 |
| D7 | 3190 沒被碰 | `ss -ltn` | 3190 仍在監聽；3210 已釋放。（§9 修訂：只要求 3210 已釋放。3190 在不在監聽都不算缺陷，20:47 時它就沒在聽；報告照實記狀態，不要啟動或碰它） |

## E. 測試指令與預期數字

環境與包裝見 `SPEC.md` §3 開頭的 `RUN`（`TMPDIR=/workspace/trailer-tccc/tmp-trailer`、`E2E_PORT=3210`、子程序 unset `CLOUDFLARE_STREAM_API_TOKEN`）。複查時自己重跑，log 放 `tmp-trailer/review/logs/`。

| # | 指令 | 預期 | 基準出處 |
| --- | --- | --- | --- |
| E1 | `npx eslint . --max-warnings=0 --ignore-pattern 'tmp-*/**' --ignore-pattern '**/.pwcache/**'` | exit 0 | — |
| E2 | `npm run typecheck` | exit 0 | — |
| E3 | `npx vitest run` | exit 0；26 檔／463 通過（或 Coco 步驟 0 記下的本樹基準，數字不得變少） | `docs/handoff/jpmaker-build-b4-fix-review/SUMMARY.md:62` |
| E4 | `node --test --test-skip-pattern='目前 repo 結構檢查通過' ci/__tests__/*.test.mjs` | exit 0；90 通過／0 失敗；log 中「目前 repo 通過」1 次、「目前 repo 結構檢查通過」0 次。（§9：這 90 項包含 G-04 對測試暫存目錄的 3 項與 G-12 對測試暫存 repo 的 3 項，第 119 行會讀測試做的假 `.env.example`，業主 20:47 已允許；Coco 的 `node-base.log`、`node-test.log` 都必須存在且 exit 0，沒跑或因此 STOP 都不算數） | 同 SUMMARY 第 76 行；業主 19:21 接受 90／0；業主 20:47 允許假檔（O-12） |
| E5 | `node ci/guard-deps.mjs` | exit 0 | — |
| E6 | `node ci/guard-build-env.mjs` | exit 0 | — |
| E7 | `npm run contrast` | exit 0；198 組、非預期不通過 0 | 同 SUMMARY 第 60 行 |
| E8 | `npm run build` | exit 0（第一次 `SecurityFatalError` 可原樣重跑一次） | — |
| E9 | `npx playwright test`（3210） | exit 0；296 通過／4 略過／0 失敗；mobile-390、desktop-1280 各 148／2 | 同 SUMMARY 第 66 行 |
| E10 | Coco 的紅燈紀錄 `tmp-trailer/logs/vitest-red.log` | exit 1，只有 course-data「sample course…」1 項失敗 | SPEC 步驟 1c |

不跑：`npm run ci`、`npm run guards`、`npm test`、`npm run screens`、`ci/guard-env.mjs`（G-04）、`ci/anonymity-grep.mjs`（G-12 結構檢查）。這些在報告寫「未驗證（本輪依業主指示不跑）」。

（§9 修訂）上面的「不跑」指**對本 repo 直接執行**。E4 裡由測試自己啟動、指向測試暫存目錄的 G-04／G-12 子程序要跑。複查時也一樣：只跑 E4 的固定指令，不要自己對本 repo 跑這兩支腳本，也不要打開本 repo 真正的 `.env.example` 或 `tmp-trailer/` 底下測試留下的假檔。複查跑完 E4 後，`tmp-trailer/` 底下新的 `proto-*` 目錄也照 SPEC 步驟 5-4 的方式整個 `mv -n`，不要打開。

## F. 一定是「未驗證」或要業主親自確認的

- G-04、G-12 結構檢查、`npm run ci` 全套：本輪不跑。（§9 修訂：精確寫法是「G-04、G-12 的故意失敗測試已在 E4 跑過（測試暫存目錄、假檔）；G-04、G-12 **對本 repo 的實際檢查**與 `npm run ci` 全套未驗證，因為本 repo 真正的 `.env.example` 依業主指示不讀」。）
- E2E 紅燈：SPEC 允許不跑。
- 真機手機：業主用手機開課程頁，確認 (1) 4:49 影片按播放後能順利開始（14.4 MB，用行動網路會花流量），(2) 燒入字幕在 390 寬看得清楚，(3) 全螢幕播放正常。
- 內容與課程不對題：業主已知情（O-11），報告只需再提一句，不列為缺陷。
- 正式站：`vercel.json` main 不自動部署；正式站會不會出現新片，要另看部署流程。本輪不處理。

## G. 判定

- **通過**：A～E 全部符合。
- **有條件通過**：A～E 符合，只剩 F 的未驗證與業主手機確認項。（本輪預期落在這裡，因為 G-04／G-12／全套 CI 依指示不跑。）
- **不通過**：A～E 任一項不符；寫修正卡交回 Coco。
