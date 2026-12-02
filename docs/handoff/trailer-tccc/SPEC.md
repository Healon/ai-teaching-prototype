# trailer-tccc 施工規格：學術教學 Agent 課程頁換成「教學預告」成片

- 寫作：克勞德，2026-12-02 20:35～（台北時間）
- 工作樹：`/workspace/trailer-tccc`，分支 `feat/trailer-tccc`，基準 `origin/main` = `f93046b5d6d0fc492fbdcc53ecef17c815d1b07d`
- 前置調查：同資料夾 `PLAN.md`（唯讀調查，本規格遵守它的結論）
- 驗收清單：同資料夾 `ACCEPTANCE.md`
- 施工者：Coco。**照本檔做，本檔沒寫的不做。**
- 修訂：2026-12-02 20:40 追加 §8（開工補充）；2026-12-02 20:48 追加 §9（業主 20:47 決定：測試臨時做的假 `.env.example` 可讀；3190 不必在監聽）。舊文保留，**有衝突時以 §9 為準**。

---

## 0. 業主決定（只以這段為準）

2026-12-02 20:29 業主親選**方案 A**，原話：「放學術教學 Agent 課程頁，換掉 60 秒示範片，標教學預告」。

| 編號 | 業主決定 | 本規格怎麼落實 |
| --- | --- | --- |
| O-1 | 成片 `/workspace/tccc-desert-tutorial/film/tccc-desert-making-of-5min.mp4` 用新檔名複製進 `public/media/`，**不重編碼** | §3 步驟 3：`cp -n`，事後比 sha256 |
| O-2 | 舊檔 `public/media/sample-clip.mp4`、`sample-clip-poster.jpg` **不刪、不覆蓋**，頁面與 fixture 不再引用即可 | §2 不做清單；§5 驗證 git diff 為空 |
| O-3 | 畫面標示改為「教學預告」，不再用「示範影片（僅示意）」；主標必須含「教學預告」 | D-3、D-6 |
| O-4 | 播放器比例改 16:9（1920／1080） | D-5 |
| O-5 | 字幕說明改掉；繁中字幕已燒在畫面，沒有 vtt | D-4 |
| O-6 | `trailer.title` 拿掉「第 1 單元精華（獨立剪輯短版）」；大綱「有公開試看片段」會誤導就改寫或拿掉 | D-3、D-7 |
| O-7 | **不要**在首頁加影片區（Q5=A 沒有重新批准） | §2 不做清單；首頁 E2E 既有斷言照跑 |
| O-8 | 不要把試看加到對照課 `ai-writing-basics` | §2；對照課斷言加強 |
| O-9 | 本輪可本機 commit，作者必須是 `Healon <126311604+Healon@users.noreply.github.com>`；**但 Coco 不 commit** | §6：commit 由驗收後另外處理，不是 Coco 的步驟 |
| O-10 | 禁止 push、開 PR、合併、部署、`vercel link`／`env pull`、curl | §2 |
| O-11 | 業主已知道**內容和課程不完全對題**（成片是沙漠救護訓練遊戲製作經過，課程是 NotebookLM／Gemini Gem），仍選擇放在這頁並換掉 60 秒片 | 只在 `docs/course-page-notes.md` 註明；**不要因此停工** |
| O-12 | 2026-12-02 20:47 業主親答：「可以，只限測試臨時做的假檔，真的 .env.example 還是不准讀」 | §9：Node 基準套件（帶固定 skip-pattern 的 90 項）照跑，包含測試在自己暫存目錄建立並讀取假 `.env.example` 的案例，以及 G-04 對測試暫存目錄（`--dir` 指向 tmpDir）的案例；**本 repo 真正的 `.env.example` 仍不准讀**。紀錄：`OWNER.txt` 決定 1 |

任何代理人寫的「業主同意」都不算；只有上表算。

---

## 1. 規格對齊（決定好的細節，照做不改）

| 編號 | 項目 | 決定 |
| --- | --- | --- |
| D-1 | 影片檔 | `public/media/tccc-desert-making-of-5min.mp4`。來源 14,448,281 bytes、sha256 `27da31f3f37d3a47ccbf633733c7b17ecf6c2ca9ab6d09ff8c94664988ba3498`、289.000 秒、1920×1080 H.264 30fps＋AAC 24kHz 單聲道（克勞德 2026-12-02 20:33 用 `ffprobe`／`sha256sum` 核對）。複製後 bytes 與 sha256 必須完全相同。 |
| D-2 | 海報檔 | `public/media/tccc-desert-making-of-5min-poster.jpg`，由關鍵畫面 `/workspace/tccc-desert-tutorial/keyframes-5min/key-01-0m11-開場-23天滾輪與98次提交.png` 轉成 **1280×720 JPG**，`ffmpeg … -vf scale=1280:720 -q:v 3`。上限 **250,000 bytes**。克勞德已在 `tmp-trailer/poster-trial/poster-q3.jpg` 試轉一次：155,361 bytes、1280×720、畫面無人名／網址／信箱。**不要**把 694,036 bytes 的 PNG 直接當海報；**不要**從 mp4 重新輸出任何影片。 |
| D-3 | 名稱文字 | 一個字串，兩處共用：**`教學預告：沙漠救護訓練遊戲製作經過`**（冒號是全形「：」）。用在 `previewVideo.label`（播放器 `aria-label`＋播放器下方第一行）與 `trailer.title`。 |
| D-4 | 字幕說明 | `MockVideoPreview` 內 `id="preview-caption-note"` 那行改成 **`本片畫面已含繁體中文字幕`**。不加 `<track>`、不建立 vtt。 |
| D-5 | 比例 | `MockVideoPreview` 的 `<video>`：`width={1920}`、`height={1080}`，class 把 `aspect-[1668/1080]` 換成 `aspect-video`（16:9）。其他 class 不動。 |
| D-6 | 區塊標題 | 課程頁 `app/(public)/courses/[slug]/page.tsx` 第 185 行 `<SectionTitle id="trailer-title">試看</SectionTitle>` 的文字改成 **`教學預告`**。`id`、`aria-labelledby` 不動。理由：留「試看」會讓人以為是本課內容的試看，與 O-6 的目的衝突。 |
| D-7 | 大綱註記 | 同檔第 51 行 `note: course.trailer && l.position === 1 ? "有公開試看片段" : undefined,` **整行刪掉**（`note` 是選填欄位，`CourseOutline` 沒有 note 就不顯示）。不要改 `CourseOutline.tsx`。 |
| D-8 | 不動的資料 | `trailer.videoUid`（`"mock-trailer-ata"`）不動；`trailer` 仍不是 `null`，所以首頁／`/courses` 課程卡的「有試看」徽章照舊。`lib/data/types.ts` 不改型別。`MockVideoPreview` 沒有 `previewVideo` 時的占位分支不動。 |
| D-9 | 片長 | 測試**不得寫死片長**（現行也沒寫）。播放測試維持「按空白鍵後 `currentTime > 0`」。 |

### 1.1 不動的地方（範圍只到這裡）

| 檔案／東西 | 本輪 |
| --- | --- |
| `public/media/sample-clip.mp4`、`public/media/sample-clip-poster.jpg` | 不刪、不覆蓋、不改名 |
| `/workspace/tccc-desert-tutorial/**`（成片、關鍵畫面） | 只讀；不改、不搬、不在那裡產生檔案 |
| 首頁 `app/(public)/page.tsx`、`components/home/**`、`e2e/home.spec.ts` | 不改 |
| `components/domain/CourseCard.tsx`（「有試看」徽章）、`components/domain/CourseOutline.tsx` | 不改 |
| 對照課 `aiWritingBasics`（`fixtures/catalog/courses.ts` 第 64 行之後） | 不改 |
| `lib/data/types.ts` | 不改 |
| `e2e/no-network.spec.ts`、`e2e/a11y.spec.ts`、`e2e/anonymity.spec.ts` | 不改（照跑） |
| `ci/`、`eslint-rules/`、`eslint.config.mjs`、`playwright.config.ts`、`vitest.config.ts`、`.github/`、`package.json`、`package-lock.json`、`scripts/`、`vercel.json`、`proxy.ts` | 不改 |
| `handoff.md`、`spec.md`、`README.md`、`docs/project-memory.md`、`docs/prod-open-notes.md`、`docs/home-notes.md`、`docs/plan/**`、`docs/PM*_REPORT.md` | 不改（交付時由克勞德另外更新） |
| `docs/screens/course-{1280,390}-{dark,light}.png`、`course-390-bar-*.png` 等其他截圖 | 不改；只重拍 4 張 `course-video-*` |

---

## 2. 不得做的事

1. 不 commit、不 push、不開 PR、不合併、不部署；不 `vercel link`、`vercel env pull`；不用 curl／wget 或任何 HTTP 工具。
2. 不 `stash`、`reset`、`checkout`、`switch`、`rebase`、`restore`。
3. 不 `rm`。要移走東西用 `mv -n <檔> <檔>.bak-<時間>`，並記在 PROGRESS。CI 暫存（`test-results/`、`.next/` 等）不清。
4. 不讀 `.env*`（**含 `.env.example`**）、`~/.secrets`、`auth.json`、`.signing-key.json`、`.anonymity-strings`、`.env.collector`。不執行 `env`、`printenv`、`set`。不印任何 token。shell 指令與 heredoc 裡也不要寫環境檔的萬用字元樣式（hook 會擋，見 `docs/handoff/PITFALLS.md`）。
   - **§9 例外（O-12）**：Node 基準套件裡的測試，在自己的暫存目錄建立並讀取的**假** `.env*` 檔可以讓它跑。你自己仍然不打開、不印出那些假檔；本 repo 真正的 `.env.example` 仍不准讀、不准打開、不准複製、不准補。
5. **不要執行**：`ci/guard-env.mjs`（G-04）、`ci/anonymity-grep.mjs`（G-12 結構檢查）、`npm run guards`、`npm run ci`、`npm test`（會跑沒過濾的 node --test）、`npm run screens`（會覆蓋一大批無關截圖）。
   - **§9 說明（O-12）**：這條指的是**你自己對本 repo 直接執行**（`node ci/guard-env.mjs` 沒有 `--dir` 或 `--dir` 指向工作樹根；`node ci/anonymity-grep.mjs` 沒有 `--cwd` 或指向本 repo）。固定 node --test 指令裡，測試自己啟動、指向測試暫存目錄的 G-04／G-12 子程序**不算違反**，必須照跑，不得因此 STOP。
6. 遇到任何需要讀 `.env.example` 的步驟：**停下**，寫 `docs/handoff/trailer-tccc/STOP.json`：`{"type":"env-example","detail":"…"}`。不要補該檔、不要繞過。
   - **§9 說明（O-12）**：「`.env.example`」在這條指**本 repo 真正的 `.env.example`**。測試在自己暫存目錄臨時做的假檔不觸發這條。
7. 不裝套件、不升級 Next、不改 `package*.json`。
8. 不寫系統 `/tmp`；暫存一律在 `/workspace/trailer-tccc/tmp-trailer/`（已存在）。
9. 不動 3190 的 `next-server`（不停、不殺、不連）；不改 `/workspace/proto-main`、`/workspace/jpmaker-build`。
10. 不重編碼成片；不覆蓋舊 `sample-clip*`。
11. 不在首頁加影片；不給對照課加試看。
12. 不放寬測試：不加 `skip`／`only`／`retries`、不加長 timeout、不改 workers；不改 lint 設定，lint 只用 §4 的指令列參數。
13. 搜尋限定目錄或用 `git grep -- <路徑>`，**不要**在 repo 根目錄 `grep -r`（會掃到環境檔）。

---

## 3. 施工步驟（先測後改）

所有指令都在 `/workspace/trailer-tccc` 跑。每一步的輸出存到 `tmp-trailer/logs/<步驟>.log`，最後一行附 `EXIT=<數字>`。下面 `RUN` 代表這個包裝（子程序內 unset，不印值）：

```bash
cd /workspace/trailer-tccc
mkdir -p tmp-trailer/logs
# RUN <log名> <指令…>
RUN() {
  local log="tmp-trailer/logs/$1.log"; shift
  ( unset CLOUDFLARE_STREAM_API_TOKEN
    export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local NEXT_TELEMETRY_DISABLED=1 HYPERFRAMES_NO_TELEMETRY=1 \
           TMPDIR=/workspace/trailer-tccc/tmp-trailer E2E_PORT=3210
    "$@" ) > "$log" 2>&1
  local rc=$?; echo "EXIT=$rc" >> "$log"; return $rc
}
```

### 步驟 0：開工檢查（不改檔）

1. `git rev-parse HEAD` 必須是 `f93046b5d6d0fc492fbdcc53ecef17c815d1b07d`；`git status --short` 只有 `docs/handoff/trailer-tccc/` 與 `tmp-trailer/` 未追蹤。不符 → STOP（type `spec`）。
2. `ss -ltn` 確認 **3190 在監聽（不要碰）**、**3210 沒人用**。3210 被占用 → STOP（type `owner`），不要殺它。
   - **§9 修訂**：2026-12-02 20:47 用 `ss -ltn` 看時，3190 **沒有**在監聽。3190 的狀態**不是**開工條件：在聽就不要碰；不在聽也**不要啟動**；不要殺、不要連、不要去查它是什麼程序。**只要 3210 空著就繼續**，不要因為 3190 沒在聽而 STOP。
3. `sha256sum /workspace/tccc-desert-tutorial/film/tccc-desert-making-of-5min.mp4` 必須等於 D-1 的值；`ls -l public/media/` 確認新檔名還不存在。
4. 基準（未改程式前）：
   - `RUN vitest-base npx vitest run` → 預期 exit 0、**26 檔、463 通過**（基準出處：`docs/handoff/jpmaker-build-b4-fix-review/SUMMARY.md` 第 62 行）。
   - `RUN node-base node --test --test-skip-pattern='目前 repo 結構檢查通過' ci/__tests__/*.test.mjs` → 預期 exit 0、**90 通過、0 失敗**（被排除的那 1 項不會算進 skipped，這是已知現象，業主已接受 90／0／0）。**不要改 pattern。** 跑前先 `git grep -n '目前 repo 結構檢查通過' -- ci/__tests__` 確認只出現 1 次（`guards.test.mjs:126`）。
   - 本樹基準若和上面數字不同：照實記下，以本樹施工前數字為準，繼續做；施工後再比。
   - **§9 修訂（O-12）**：`node-base` 這個指令**必須執行**。它會讓 `guards.test.mjs` 第 42、48、55 行的 G-04 案例（`guard-env.mjs --dir <測試暫存目錄>`）和第 103、111、119 行的 G-12 案例（`anonymity-grep.mjs --cwd <測試暫存 repo>`，第 119 行會建立並讀取假 `.env.example`）一起跑。這些是業主 O-12 允許的範圍，**不要再因此寫 STOP**。被固定 pattern 排除的只有第 126 行「目前 repo 結構檢查通過」（會對本 repo 跑 G-12、讀到真檔），pattern 一字不改。
   - 跑完後 `tmp-trailer/` 底下會多出 `proto-*` 暫存目錄（內含測試做的假環境檔）：**不要打開、不要列內容**，照 5-4 的做法整個目錄 `mv -n` 到 `tmp-trailer/.bak-guards-<時間>/`，記在 PROGRESS。

### 步驟 1：先改測試（紅燈）

#### 1a. `tests/unit/course-data.test.ts`

只改既有的 `it("sample course: 6 lessons, …")`，**不新增 `it`**（Vitest 總數維持不變）：

- 第 30～34 行 `previewVideo` 的 `toEqual` 改成：
  ```ts
  expect(course!.previewVideo).toEqual({
    src: "/media/tccc-desert-making-of-5min.mp4",
    poster: "/media/tccc-desert-making-of-5min-poster.jpg",
    label: "教學預告：沙漠救護訓練遊戲製作經過",
  });
  ```
- 在第 29 行 `expect(course!.trailer).not.toBeNull();` 後面加：
  ```ts
  expect(course!.trailer!.title).toBe("教學預告：沙漠救護訓練遊戲製作經過");
  expect(course!.trailer!.title).not.toContain("單元");
  ```
- 「對照課沒有試看（001 AC-07）」那個 `it` 不動。

#### 1b. `e2e/course.spec.ts`

**不新增 `test`、不刪 `test`**（E2E 總數維持不變）。逐處改：

| 位置 | 現在 | 改成 |
| --- | --- | --- |
| 第 41 行（課程頁內容測試） | `await expect(lessons.first()).toContainText("有公開試看片段");` | `await expect(page.getByTestId("outline")).not.toContainText("有公開試看片段");` |
| 第 82 行測試名稱 | `本機示範影片有原生控制、海報、固定比例且可以播放` | `本機教學預告影片有原生控制、海報、16:9 固定比例且可以播放` |
| 第 86 行後（`source` src 那行之後）加一行 | — | `await expect(video.locator("source")).toHaveAttribute("src", "/media/tccc-desert-making-of-5min.mp4");`（原本 `/^\/media\//` 那行保留） |
| 第 88 行 | `"poster", "/media/sample-clip-poster.jpg"` | `"poster", "/media/tccc-desert-making-of-5min-poster.jpg"` |
| 第 93 行 | `"aria-label", "示範影片（僅示意）"` | `"aria-label", "教學預告：沙漠救護訓練遊戲製作經過"` |
| 第 94 行 | `getByText("示範影片（僅示意）", { exact: true })).toBeVisible()` | `getByText("教學預告：沙漠救護訓練遊戲製作經過", { exact: true })).toBeVisible()` |
| 第 95 行 | `getByText("示範影片尚無字幕", { exact: true })).toBeVisible()` | `getByText("本片畫面已含繁體中文字幕", { exact: true })).toBeVisible()` |
| 第 95 行後加 | — | 見下方「新增斷言 A」 |
| 第 100 行 | `request.get("/media/sample-clip-poster.jpg")` | `request.get("/media/tccc-desert-making-of-5min-poster.jpg")`，並把結果存成變數，多驗 `content-type` 含 `image/jpeg` |
| 第 104 行 | `toBeCloseTo(1668 / 1080, 2)` | `toBeCloseTo(1920 / 1080, 2)` |
| 第 119 行（對照課測試裡 `video-preview` count 0 那行）後加 | — | 見下方「新增斷言 B」 |

新增斷言 A（教學預告測試內，第 95 行後）：

```ts
await expect(video).toHaveAccessibleDescription("本片畫面已含繁體中文字幕");
await expect(page.getByRole("heading", { name: "教學預告", exact: true })).toBeVisible();
await expect(page.getByRole("heading", { name: "試看", exact: true })).toHaveCount(0);
await expect(page.getByText("示範影片（僅示意）")).toHaveCount(0);
await expect(page.getByText("示範影片尚無字幕")).toHaveCount(0);
await expect(page.locator("body")).not.toContainText("第 1 單元精華");
```

新增斷言 B（對照課測試內）：

```ts
await expect(page.locator("main video")).toHaveCount(0);
await expect(page.locator("main")).not.toContainText("教學預告");
```

其他測試（第 50 行講師／FAQ 測試、播放、尺寸不跳動、不橫向捲動等）**原樣保留**。不寫死片長。

#### 1c. 紅燈確認

- `RUN vitest-red npx vitest run` → 預期 **exit 1**，失敗只有 `tests/unit/course-data.test.ts` 的「sample course…」1 項，其他全部通過。結果不同（例如多處失敗、或沒失敗）→ STOP（type `spec`）。
- E2E 紅燈**不必跑**（要先用舊程式 build，成本高）；在 REPORT 註明「E2E 紅燈未跑」。

### 步驟 2：放影片與海報

```bash
cp -n /workspace/tccc-desert-tutorial/film/tccc-desert-making-of-5min.mp4 public/media/tccc-desert-making-of-5min.mp4
ffmpeg -hide_banner -loglevel error -n \
  -i "/workspace/tccc-desert-tutorial/keyframes-5min/key-01-0m11-開場-23天滾輪與98次提交.png" \
  -vf scale=1280:720 -q:v 3 public/media/tccc-desert-making-of-5min-poster.jpg
```

核對（輸出存 `tmp-trailer/logs/assets.log`）：

- `stat -c %s public/media/tccc-desert-making-of-5min.mp4` = `14448281`
- `sha256sum` = `27da31f3f37d3a47ccbf633733c7b17ecf6c2ca9ab6d09ff8c94664988ba3498`
- `cmp /workspace/tccc-desert-tutorial/film/tccc-desert-making-of-5min.mp4 public/media/tccc-desert-making-of-5min.mp4` 無輸出、exit 0
- `ffprobe -v error -show_entries format=duration:stream=codec_name,width,height -of default=nw=1` 新 mp4：duration 289.000000、h264 1920×1080、aac
- 海報：`ffprobe` 顯示 mjpeg 1280×720；`stat -c %s` ≤ 250000。超過 → 改 `-q:v 5` 重轉一次（目標檔要先 `mv -n` 成 `.bak-<時間>`）；仍超過 → STOP（type `spec`）
- `git diff --quiet -- public/media/sample-clip.mp4 public/media/sample-clip-poster.jpg` exit 0（舊檔沒變）

任何一項不符 → STOP（type `spec`），不要重編碼補救。

### 步驟 3：改程式（綠燈）

1. `fixtures/catalog/courses.ts`（只改 `academicTeachingAgent`）：
   - 第 22 行：`trailer: { videoUid: "mock-trailer-ata", title: "教學預告：沙漠救護訓練遊戲製作經過" },`
   - 第 23～27 行：
     ```ts
     previewVideo: {
       src: "/media/tccc-desert-making-of-5min.mp4",
       poster: "/media/tccc-desert-making-of-5min-poster.jpg",
       label: "教學預告：沙漠救護訓練遊戲製作經過",
     },
     ```
2. `components/prototype/MockVideoPreview.tsx`（只改有影片的分支）：
   - `width={1668}` → `width={1920}`
   - class 裡 `aspect-[1668/1080]` → `aspect-video`
   - `示範影片尚無字幕` → `本片畫面已含繁體中文字幕`
   - 第 4 行註解可改成「原型本機影片預覽（教學預告）；無影片資料時保留非播放占位。」，不改也可以。
3. `app/(public)/courses/[slug]/page.tsx`：
   - 刪第 51 行 `note: course.trailer && l.position === 1 ? "有公開試看片段" : undefined,`（D-7）
   - 第 185 行 `試看` → `教學預告`（D-6）

### 步驟 4：文件 `docs/course-page-notes.md`

1. 第 28 行「試看區依課程資料顯示本機示範影片或非播放占位」→「試看區（標題「教學預告」）依課程資料顯示本機教學預告影片或非播放占位」。
2. 第 35 行「本機示範影片」→「本機教學預告影片」。
3. 第 41～53 行整節（`## 本機示範影片（2026-10-11）` 到「注意：影片畫面含真人面孔…」那行）換成下面這節。**只換這節**，其他段落不動：

```markdown
## 本機教學預告影片（2026-12-02 更換；原 2026-10-11 示範影片）

業主 2026-12-02 20:29（台北時間）選方案 A：「放學術教學 Agent 課程頁，換掉 60 秒示範片，標教學預告」。`/courses/academic-teaching-agent` 的播放器改放「TCCC 沙漠探索模式製作經過」成片，當作真實教學預告，仍經 `CourseDTO.previewVideo` 傳入元件。其他課程沒有檔案時沿用非影片占位；對照課仍不顯示試看區。首頁仍不放影片（Q5=A 未重新批准）。

- 內容與本課不完全對題：本片講沙漠救護訓練遊戲怎麼用 AI 協作做出來，不是本課 NotebookLM／Gemini Gem 的單元內容。業主已知情，仍決定放在本頁。為避免誤會，區塊標題由「試看」改為「教學預告」，大綱第 1 單元不再標「有公開試看片段」，`trailer.title` 也不再寫「第 1 單元精華」。
- 檔案：`public/media/tccc-desert-making-of-5min.mp4`（4:49、1920×1080、H.264 30fps／AAC 單聲道、14,448,281 bytes；原檔直接複製，未重編碼）及 `public/media/tccc-desert-making-of-5min-poster.jpg`（1280×720，由成片開場關鍵畫面轉成 JPG）。
- 畫面標示：區塊標題「教學預告」；影片名稱「教學預告：沙漠救護訓練遊戲製作經過」（同時是播放器的無障礙名稱）；說明「本片畫面已含繁體中文字幕」。字幕燒在畫面上，沒有獨立字幕檔，所以沒有 `<track>`，觀眾無法關閉或放大字幕。
- 原生 controls 支援鍵盤操作；不自動播放、只預載 metadata，以 16:9（1920／1080）固定比例預留空間，避免影片載入造成版面位移。片長不寫進測試。
- 影片與海報皆由 `/media/*` 同源提供；沒有外部嵌入、字型或 API 請求。`proxy.ts` 放行此路徑；目前未設定 CSP，無需變更守門。日後若加入 CSP，須允許 `media-src 'self'` 與同源海報圖片。
- 舊檔 `public/media/sample-clip.mp4`、`public/media/sample-clip-poster.jpg` 仍留在 repo，頁面與 fixture 不再引用；要刪須另經業主同意並先列出路徑。舊片含合作授課老師的真人面孔（業主 2026-11-13 已同意公開），換片後不再出現在畫面上。
- 替換方式：新檔用新檔名放進 `public/media/`，同步更新 `fixtures/catalog/courses.ts` 的 `previewVideo`（`src`／`poster`／`label`）、`trailer.title` 與測試；比例改變時更新元件寬高與 CSS aspect-ratio；有獨立字幕檔時再加 `<track>` 並改字幕說明。
- 驗證：單元測試確認課程影片資料與 `trailer.title`；E2E 在 390／1280 驗證本機來源、200 回應、海報、原生控制、實際播放、16:9 固定比例、標示文字與無障礙描述，對照課沒有影片也沒有「教學預告」字樣；G-05 的播放互動與 G-11（深淺兩主題）照舊涵蓋課程頁。
- 截圖：`docs/screens/course-video-{1280,390}-{dark,light}.png`（2026-12-02 重拍）。整頁截圖 `docs/screens/course-{1280,390}-{dark,light}.png` 與 `course-390-bar-*.png` 本輪沒有重拍，仍是舊片畫面。
```

### 步驟 5：驗證（照順序；每步失敗先看 §7 停下規則）

| # | 指令 | 預期 |
| --- | --- | --- |
| 5-1 | `RUN lint npx eslint . --max-warnings=0 --ignore-pattern 'tmp-*/**' --ignore-pattern '**/.pwcache/**'` | exit 0 |
| 5-2 | `RUN typecheck npm run typecheck` | exit 0 |
| 5-3 | `RUN vitest npx vitest run` | exit 0；檔數與通過數 = 步驟 0 基準（預期 26 檔／463） |
| 5-4 | `RUN node-test node --test --test-skip-pattern='目前 repo 結構檢查通過' ci/__tests__/*.test.mjs` | exit 0；90 通過／0 失敗；在 log 裡「目前 repo 通過」出現 1 次、「目前 repo 結構檢查通過」出現 0 次 |
| 5-5 | `RUN guard-deps node ci/guard-deps.mjs` | exit 0 |
| 5-6 | `RUN guard-build-env node ci/guard-build-env.mjs` | exit 0 |
| 5-7 | `RUN contrast npm run contrast` | exit 0；198 組、非預期不通過 0（基準出處同步驟 0 的 SUMMARY 第 60 行） |
| 5-8 | `RUN build-1 npm run build` | exit 0。若報 `SecurityFatalError`：**原樣重跑一次** `RUN build-2 npm run build`，兩份 log 都留。仍失敗 → STOP |
| 5-9 | `RUN e2e npx playwright test` | exit 0；**296 通過／4 略過／0 失敗**，mobile-390 與 desktop-1280 各 148／2（基準出處：同 SUMMARY 第 66 行）。若本樹施工前另有基準，以該數為準 |

- 5-4 跑完後，`TMPDIR` 底下會多出 `proto-*` 暫存目錄：**不要打開**，用 `mv -n` 搬到 `tmp-trailer/.bak-guards-<時間>/`，記在 PROGRESS。
- 5-9 由 Playwright 自己在 3210 起停 `next start`；跑之前再確認一次 3210 空著。不要用 3100／3190／3200。
- 不跑 `npm run guards`、`npm run ci`、`npm test`、`ci/guard-env.mjs`、`ci/anonymity-grep.mjs`。G-12 結構檢查與 G-04 因此**未驗證**，照實寫在 REPORT。
  - **§9 說明（O-12）**：上面「不跑」指你自己對本 repo 直接執行。5-4 的 node --test 會由測試自己對暫存目錄啟動 G-04／G-12，這要照跑。REPORT 寫法：「G-04、G-12 的故意失敗測試（測試暫存目錄、假檔）已在 5-4 的 90 項內跑過；G-04、G-12 結構檢查**對本 repo 的實際檢查**本輪未驗證（依業主指示不讀真檔）」。

### 步驟 6：截圖

用一次性腳本 `tmp-trailer/shoot-trailer.mjs`（**不進 git、不改 `scripts/`**）。做法：

1. 自己在 3210 起 `npx next start -H 127.0.0.1 -p 3210`（用 RUN 的環境，背景執行，PID 記在 `tmp-trailer/logs/shoot-server.pid`），用 `ss -ltn` 等到 3210 在監聽。**不要和 5-9 同時跑。**
2. 腳本用 `import { chromium } from "@playwright/test"`，`executablePath: process.env.CHROME_PATH ?? "/usr/bin/google-chrome"`，`reducedMotion: "reduce"`，cookie `proto_theme` = `dark`／`light`。
3. 每張：`goto("http://127.0.0.1:3210/courses/academic-teaching-agent", { waitUntil: "networkidle" })` → `document.fonts.ready` → 等 `video.readyState >= 1` → 把「教學預告」標題捲到頂端（`scrollIntoView({ block: "start" })` 後 `scrollBy(0, -96)` 避開頁首）→ 等 500ms → `page.screenshot()`（**視窗截圖，不是整頁**）。
4. 產出：

| 檔案 | 視窗 | deviceScaleFactor | isMobile／hasTouch |
| --- | --- | --- | --- |
| `docs/screens/course-video-1280-dark.png`、`…-1280-light.png` | 1280×800 | 1 | 否 |
| `docs/screens/course-video-390-dark.png`、`…-390-light.png` | 390×844 | 2 | 是 |
| `docs/handoff/trailer-tccc/screenshots/course-video-1440-dark.png`、`…-1440-light.png` | 1440×900 | 1 | 否 |
| `docs/handoff/trailer-tccc/screenshots/course-video-390-dark.png`、`…-390-light.png` | 390×844 | 2 | 是 |

   `docs/screens/` 那 4 張是覆蓋既有、已追蹤的檔（git 有舊版，可以覆蓋）；`docs/handoff/trailer-tccc/screenshots/` 先 `mkdir -p`。
5. 每張都要看得到：區塊標題「教學預告」、播放器（顯示新海報、16:9）、下方兩行「教學預告：沙漠救護訓練遊戲製作經過」與「本片畫面已含繁體中文字幕」。390 若被底部購買列蓋住說明文字，把 `scrollBy` 改小再拍，並在 REPORT 註明。
6. 拍完停伺服器：先確認 PID 的 cwd 是 `/workspace/trailer-tccc`（`readlink /proc/<PID>/cwd`），再停該 PID 與其子程序；`ss -ltn` 確認 3210 已釋放、**3190 仍在監聽**。
   - **§9 修訂**：只確認 3210 已釋放。3190 在不在監聽都不是條件（20:47 時它就沒在聽）；在 REPORT 照實記下 `ss -ltn` 看到的 3190 狀態即可，不要啟動、不要碰它。

### 步驟 7：收尾檢查（不改檔）

- `git status --short` 與 `git diff --name-only`：已追蹤的修改只能是 §6 清單裡的「修改」項；未追蹤只能是 2 個新 media 檔、`docs/handoff/trailer-tccc/`、`tmp-trailer/`。多出任何檔 → STOP（type `spec`）。
- 舊字串清零：
  ```bash
  git grep -n -e "示範影片（僅示意）" -e "示範影片尚無字幕" -e "第 1 單元精華" -e "有公開試看片段" -e "1668" -e "sample-clip" \
    -- app components fixtures lib tests e2e
  ```
  預期**沒有輸出**（exit 1）。`docs/` 不在此列（`docs/course-page-notes.md` 歷史敘述可以提到舊檔名）。
- 新字串到位：`git grep -n "教學預告：沙漠救護訓練遊戲製作經過" -- fixtures tests e2e` 至少 4 處；`git grep -n "本片畫面已含繁體中文字幕" -- components e2e` 至少 2 處。
- `ls -l public/media/` 有 4 個檔：2 個舊、2 個新。
- 寫 `docs/handoff/trailer-tccc/REPORT.md`：每個指令、exit code、數字、log 路徑；紅燈結果；未驗證項目（G-04、G-12 結構檢查、E2E 紅燈、真機手機）；任何偏離。
- 正常完成寫空檔 `docs/handoff/trailer-tccc/DONE`。**不要建立 STOP.json。**

---

## 4. 環境與指令總表（摘要）

- 環境：`PROTOTYPE=1 PROTO_DEPLOY_TARGET=local NEXT_TELEMETRY_DISABLED=1 HYPERFRAMES_NO_TELEMETRY=1 TMPDIR=/workspace/trailer-tccc/tmp-trailer E2E_PORT=3210`；子程序 `unset CLOUDFLARE_STREAM_API_TOKEN`（不印值）。
- 可跑：lint（帶兩個 `--ignore-pattern`）、`npm run typecheck`、`npx vitest run`、node --test（帶固定 skip-pattern）、`node ci/guard-deps.mjs`、`node ci/guard-build-env.mjs`、`npm run contrast`、`npm run build`、`npx playwright test`（3210）、一次性截圖腳本、`ffprobe`／`ffmpeg`（只轉海報 PNG）、`sha256sum`／`cmp`／`stat`。
- 不可跑：`npm run guards`、`npm run ci`、`npm test`、`npm run screens`、`ci/guard-env.mjs`、`ci/anonymity-grep.mjs`、`env`／`printenv`／`set`。
- **§9 補充（O-12）**：「不可跑」的 `ci/guard-env.mjs`、`ci/anonymity-grep.mjs` 指對本 repo 直接執行。固定 node --test 指令中由測試啟動、指向測試暫存目錄的這兩支子程序是「可跑」，而且必須跑。

---

## 5. 預期改動清單（給驗收比對）

| 類型 | 路徑 |
| --- | --- |
| 新增 | `public/media/tccc-desert-making-of-5min.mp4` |
| 新增 | `public/media/tccc-desert-making-of-5min-poster.jpg` |
| 修改 | `fixtures/catalog/courses.ts` |
| 修改 | `components/prototype/MockVideoPreview.tsx` |
| 修改 | `app/(public)/courses/[slug]/page.tsx` |
| 修改 | `tests/unit/course-data.test.ts` |
| 修改 | `e2e/course.spec.ts` |
| 修改 | `docs/course-page-notes.md` |
| 修改（重拍） | `docs/screens/course-video-1280-dark.png`、`course-video-1280-light.png`、`course-video-390-dark.png`、`course-video-390-light.png` |
| 交接（是否進 git 由業主決定） | `docs/handoff/trailer-tccc/**`（含 `screenshots/` 4 張、`REPORT.md`、`DONE`） |
| 不進 git | `tmp-trailer/**` |

---

## 6. commit（**不是 Coco 的步驟**）

Coco 不 commit。驗收通過後，若業主要本機 commit，用明確路徑（§5 前三類），作者 `Healon <126311604+Healon@users.noreply.github.com>`，訊息前綴 `feat:`。`git add .`／`-A` 禁用。push、PR、合併、部署各要業主另外授權，本輪都不做。

---

## 7. 停下規則

寫 `docs/handoff/trailer-tccc/STOP.json` 後停下：

| 情況 | type |
| --- | --- |
| 任何步驟需要讀 `.env.example` | `env-example` |
| （§9 修訂）上一列只指**本 repo 真正的 `.env.example`**。固定 node --test 指令裡，測試在暫存目錄建立並讀取假 `.env.example`、或 G-04 對測試暫存目錄執行 → **不停下，照跑** | — |
| 3210 被占用；需要動 3190；需要 push／PR／合併／部署／雲端；需要刪檔；需要秘密 | `owner` |
| HEAD 不是基準、紅燈結果和 1c 不同、素材 sha256／bytes 不符、海報兩次都 > 250000 bytes | `spec` |
| build 原樣重跑一次仍失敗 | `spec`（附兩份 log 路徑） |
| 任何測試失敗：先原樣重跑一次分類原因（兩次結果都記），仍失敗 | `spec` |
| 數字和基準不同且本規格沒寫理由 | `spec` |
| 需要改 §1.1「不動」清單裡的任何檔案才能過 | `spec` |

---

## 8. 開工補充（2026-12-02 20:40 台北時間）

克勞德規劃時已追加 `docs/handoff/PITFALLS.md`（3 條 trailer-tccc 相關踩坑）。Coco 第一次開工檢查因此停下（STOP.json type spec）。這筆修改**視為開工基準的一部分，允許保留並繼續施工**，不必還原。

因此：

- 步驟 0.1：已追蹤的既有修改只允許 `docs/handoff/PITFALLS.md`；未追蹤仍只允許 `docs/handoff/trailer-tccc/` 與 `tmp-trailer/`。HEAD 仍須是 `f93046b5d6d0fc492fbdcc53ecef17c815d1b07d`。
- 步驟 7：已追蹤的修改除 §5「修改」項外，還允許 `docs/handoff/PITFALLS.md`（只准追加、不准刪舊文）。
- §5 清單追加：修改 `docs/handoff/PITFALLS.md`。
- 前一次的 `STOP.json` 已用 `mv -n` 改名備份。繼續施工時**不要建立新的 STOP.json**，除非再次觸發 §7 停下規則。從頭執行步驟 0（含基準測試數字）再依序做步驟 1～7。

---

## 9. 業主決定：測試臨時做的假 `.env.example` 可讀（2026-12-02 20:48 台北時間追加）

### 9.1 業主原話與範圍

2026-12-02 20:47（台北時間）業主親答（O-12，完整紀錄見 `OWNER.txt` 決定 1）：

> 「可以，只限測試臨時做的假檔，真的 .env.example 還是不准讀」

起因：Coco 第二次開工停在步驟 0.4（STOP type `env-example`，已改名備份為 `STOP.json.bak-stop-20261202-2048`；同批 `SUMMARY.md`、`REPORT.md` 也改名為 `.bak-stop-20261202-2048`）。

### 9.2 可以跑／仍不可跑

| | 內容 |
| --- | --- |
| **必須跑** | `node --test --test-skip-pattern='目前 repo 結構檢查通過' ci/__tests__/*.test.mjs`（步驟 0.4 的 `node-base`、步驟 5-4 的 `node-test`）。預期 90 通過／0 失敗。pattern 一字不改。 |
| 其中允許的子程序 | `guards.test.mjs` 第 42、48、55 行：`guard-env.mjs --dir <tmpDir>`（G-04，只看測試暫存目錄）。第 103、111、119 行：`anonymity-grep.mjs --cwd <測試暫存 repo>`（G-12；第 119 行在暫存 repo 建立並讀取假 `.env.example`）。這些屬於業主先前核准的 90 項，**不得再因此 STOP**。 |
| 被排除的 1 項 | 第 126 行「目前 repo 結構檢查通過」：對本 repo 跑 G-12，會讀到真檔，所以用固定 pattern 跳過。 |
| **仍不可跑** | `node ci/guard-env.mjs`（沒有 `--dir`，或 `--dir` 指向工作樹根）；`node ci/anonymity-grep.mjs`（沒有 `--cwd`，或 `--cwd` 指向本 repo）；`npm run guards`；`npm run ci`；`npm test`；`npm run screens`。 |
| **仍不准** | 讀、打開、複製、補本 repo 真正的 `.env.example`；讀其他環境檔與秘密檔；自己打開或印出測試做的假檔；`env`／`printenv`／`set`。 |
| 停下 | 任何步驟若會打開本 repo 真正的 `.env.example` → 停下，寫 `STOP.json`（type `env-example`）。 |

假檔落點：`ci/__tests__/helpers.mjs` 的 `tmpDir()` 用 `os.tmpdir()`，在本規格的環境下就是 `TMPDIR=/workspace/trailer-tccc/tmp-trailer`，所以假檔會在 `tmp-trailer/proto-guard-*`、`tmp-trailer/proto-anon-*` 裡。跑完照步驟 0.4／5-4 的說明整個目錄 `mv -n` 到 `tmp-trailer/.bak-guards-<時間>/`，不要打開。

克勞德 20:48 讀原始碼核對（只讀 `ci/__tests__/*.mjs`、`ci/guard-env.mjs`、`ci/anonymity-grep.mjs`、`ci/load-env.mjs`、`ci/guard-build-env.mjs`，沒有讀任何環境檔）：`ci/__tests__/` 四個檔中，只有 `guards.test.mjs:126` 會對本 repo 根目錄讀 `.env.example`；G-04 的 3 項都帶 `--dir d`；G-12 的另 3 項都帶 `--cwd d`。`ci/load-env.mjs` 用 `@next/env` 載入環境檔，該套件不載入 `.env.example`。

### 9.3 3190

2026-12-02 20:47 用 `ss -ltn` 看時，3190 **沒有**在監聽（出處：本輪派工指示）。規則：

- 3190 不要啟動、不要殺死、不要連、不要去查它是什麼程序。
- 在聽 → 不要碰；不在聽 → 也不要啟動。
- **只要 3210 空著就繼續**。不要因為 3190 沒在聽而 STOP。步驟 0.2、步驟 6.6、ACCEPTANCE D7 已照這條修訂。

### 9.4 從哪裡繼續

- 照 §8：從步驟 0 從頭做（0.1～0.4，含兩個基準測試），再依序做步驟 1～7。
- 步驟 0.1 的允許狀態不變：已追蹤修改只有 `docs/handoff/PITFALLS.md`（本輪克勞德又在末尾追加，仍屬 §8 允許）；未追蹤只有 `docs/handoff/trailer-tccc/`（本輪新增 `OWNER.txt` 與 3 個 `.bak-stop-20261202-2048` 備份，都在這個資料夾內）與 `tmp-trailer/`。HEAD 仍須是 `f93046b5d6d0fc492fbdcc53ecef17c815d1b07d`。
- 上一次的 `STOP.json` 已備份。**不要建立新的 STOP.json**，除非再次觸發 §7（含本節修訂）。
