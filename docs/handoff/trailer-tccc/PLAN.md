# GB-15 教學預告影片投放計畫（唯讀調查）

- 調查時間：2026-12-02 20:24～20:35（台北時間）
- 範圍：成片規格核對，以及 `Healon/ai-teaching-prototype` 的 `origin/main`（`f93046b`，PR #7 合併）現況。
- 本輪只做調查與提案，**沒有改 repo、沒有切分支、沒有 commit／push／deploy、沒有啟動 Coco**。對 `/workspace/jpmaker-build` 只做 `git fetch origin main` 與 `git show`／`git ls-tree`／`git grep`／`git cat-file`，**沒有 checkout、沒有改工作區**。沒有讀 `.env*`、`.env.example`、密鑰或秘密檔。沒有動 3190 伺服器或 `/workspace/proto-main`。

---

## 1. 成片規格（已確認檔案存在）

路徑：`/workspace/tccc-desert-tutorial/film/tccc-desert-making-of-5min.mp4`  
檔案時間：2026-12-01 10:28（台北時間）

| 項目 | 數值 |
| --- | --- |
| 檔案大小 | 14,448,281 bytes（約 13.78 MiB；`ls` 顯示 14M） |
| 片長 | 289.000 秒（4:49.0；8,670 格） |
| 解析度／畫幅 | 1920×1080、16:9、progressive |
| 畫面 | H.264 High、yuv420p、30 fps、約 287.5 kbps |
| 聲音 | AAC LC、24 kHz、單聲道、約 106.1 kbps |
| 總位元率 | 約 400 kbps |
| 封裝 | MP4（isom / avc1） |

其他已知內容（來自該專案 `SUMMARY.md`／分鏡，本輪未重解整片）：

- 類型：TCCC 沙漠探索模式「製作經過」完整版；曉臻旁白、無配樂無音效。
- 繁體中文字幕**已燒在畫面下方**（52px 深色帶），**沒有獨立的 `.vtt`／`.srt` 字幕檔**。
- 畫面是圖卡／紀錄動畫，**沒有真人臉、沒有人名、沒有網址或信箱**。
- 一句話：用 5 個步驟，說明這款「你先判斷，AI 把關」的沙漠救護訓練遊戲，如何在 23 天裡用 Claude Code、Codex、Godot 做出來。

同資料夾另有 1 分鐘前導片（**本次業主指定的不是這支**，只供對照）：

- `/workspace/tccc-desert-tutorial/film/tccc-desert-making-of-teaser.mp4`
- 4,007,408 bytes（約 3.9 MiB）、61.133 秒、1920×1080、H.264 + AAC 單聲道。

可當海報的現成關鍵畫面（1920×1080 PNG）：

- `/workspace/tccc-desert-tutorial/keyframes-5min/key-01-0m11-開場-23天滾輪與98次提交.png`（約 678 KB）
- 另有鏡 11、片尾回顧兩張。實作時應另存較小的 JPG，不要把 678 KB 的 PNG 直接當 poster。

---

## 2. 原型現況（`origin/main` = `f93046b`）

### 2.1 現有示範影片

| 檔案 | 大小 | 規格 |
| --- | --- | --- |
| `public/media/sample-clip.mp4` | 6,229,430 bytes（約 5.94 MiB） | 約 60.4 秒、1668×1080（約 1.54:1，**不是 16:9**）、H.264 High 30 fps 約 689 kbps、AAC LC 44.1 kHz 立體聲約 128 kbps |
| `public/media/sample-clip-poster.jpg` | 183,270 bytes | JPEG、1280×828 |

- 寫入時間：2026-10-11，commit `f20a196`（Coco 依業主自有頻道剪好的約 60 秒片，做成 HTML5 播放器；本機 `/media` 檔，無外部嵌入）。
- **沒有 Git LFS**（`origin/main` 沒有 `.gitattributes`）。這兩支檔是一般 git blob。目前 repo 裡最大的單一檔就是這支 6.2 MB 的 mp4。
- 畫面含**真人面孔與暱稱**。文件原本寫「只限私下預覽」；2026-11-13 業主 Q2-C 改為維持原片公開（「影片中為合作授課老師，已取得同意」）。

### 2.2 出現在哪些頁面

- **會真正播放**：只有 `/courses/academic-teaching-agent`（學術教學 Agent）的「試看」區。元件是 `components/prototype/MockVideoPreview.tsx`（原生 `<video controls>`、`preload="metadata"`、不自動播放、無 iframe）。標示為「示範影片（僅示意）」與「示範影片尚無字幕」。畫面比例寫死 **1668／1080**。
- **只顯示「有試看」徽章**（不播放影片）：首頁課程卡、`/courses` 列表卡。條件是 `course.trailer !== null`。
- **課程大綱第一課**若該課有 `trailer`，會加註「有公開試看片段」。學術教學 Agent 第一課課名是「人機協作：學術報告裡 AI 能做什麼、不能做什麼」。
- **對照課** `/courses/ai-writing-basics`：`trailer` 與 `previewVideo` 皆為 `null`，不顯示試看區。這是刻意留下的對照。
- **首頁沒有影片區、也不嵌入外部影片**（業主 Q5=A，見 `docs/home-notes.md`、`docs/plan/HOME_plan.md`）。原因：外部嵌入會違反 G-05；當時示範片有真人臉，首頁規定不得出現真人照片。課程卡已用「有試看」把人帶到課程頁。

### 2.3 資料模型裡的「預告／試看」

`CourseDTO`（`lib/data/types.ts`）已有兩個相關欄位：

- `previewVideo: { src: "/media/…"; poster: "/media/…"; label: string } | null`  
  **真正用來播放的本機檔**。學術教學 Agent 目前指向 `sample-clip.mp4`／`sample-clip-poster.jpg`，label 為「示範影片（僅示意）」。
- `trailer: { videoUid: string; title: string } | null`  
  目前是示意值 `{ videoUid: "mock-trailer-ata", title: "第 1 單元精華（獨立剪輯短版）" }`。`videoUid` 看來是以後給串流服務用的代號，**現在沒有真正去拉遠端影片**。它只影響「有試看」徽章、大綱「有公開試看片段」，以及播放器占位時的標題。有 `previewVideo` 時，畫面上的標籤用的是 `previewVideo.label`，不是 `trailer.title`。

單元本身另有 `LessonDTO.videoUid`（同樣是 `mock-ata01` 這類示意值），與試看播放器無關。

`fixtures/media/captions/` 只有空的 `.gitkeep`，尚未接上 `<track>` 字幕。

### 2.4 大小限制與是否需要重編碼

- **GitHub**：單一檔警示約 50 MB、硬上限 100 MB。14.4 MB 遠低於警示線，**不必開 Git LFS**。若用新檔名加進去、舊 6.2 MB 也留著，repo 大約再增加 14.4 MB。
- **Vercel**：官方 Limits 頁寫的「Static File uploads」是 **CLI 上傳原始檔**上限（Hobby 100 MB、Pro 1 GB），不是「每個 public 檔不能超過多少」。此專案是 Git 連動的 Next.js，14.4 MB 的 `public/` 靜態檔對部署體積與 CDN 都屬常見範圍。現有 6.2 MB 的 mp4 已經用同一方式上線過。
- **不必為了體積改成 720p**。這支 1080p 成片總位元率只有約 400 kbps，已經相當小。字幕與圖卡文字是燒在 1080p 畫面上的，再壓成 720p 對清晰度不划算，省下的容量也很有限。
- 成片 14.4 MB、preload 已是 `metadata`，使用者按播放才會下載整檔；對手機流量仍需知情，但作為 4:49 教學片可以接受。
- 附帶：`vercel.json` 目前是 `"git": { "deploymentEnabled": { "main": false } }`，**main 不會自動跑正式站部署**。這不阻擋把影片推進 repo，但合併後正式站是否出現新片，要另看部署流程（與 PR #7 合併後正式站紀錄未出現的情況同類）。本輪不處理部署。

### 2.5 測試會卡住的地方

若只換檔、不改測試，至少這些會失敗或變得不正確：

- `tests/unit/course-data.test.ts`：寫死 `src`／`poster`／`label`。
- `e2e/course.spec.ts`：寫死海報路徑、`aria-label`「示範影片（僅示意）」、可見文字「示範影片尚無字幕」、畫面比例 1668／1080。**沒有寫死片長**，播放測試只要求按空白鍵後 `currentTime > 0`。
- 對照課「沒有試看區」不應被破壞。
- G-05（`e2e/no-network.spec.ts`）會在課程頁實際呼叫 `video.play()`；本機 `/media` 檔沒問題，不可改成外部嵌入。

文件需同步（實作時，不在本輪改）：`docs/course-page-notes.md`「本機示範影片」節、以及視情況更新 prod-open／project-memory 對舊 60 秒片的描述。

---

## 3. 內容是否適合放進現有課程

**不太適合直接當成「學術教學 Agent」這門課的單元精華或課程預告。**

| 課程 | 內容 | 與成片的關係 |
| --- | --- | --- |
| 學術教學 Agent（目前唯一有試看的課） | 用 NotebookLM 與 Gemini Gem，把文獻整理成有出處的教案草稿 | 工具、主題都不同。大綱第一課若再寫「有公開試看片段」，而片子是沙漠救護遊戲製作經過，會讓人以為這就是該單元的內容。 |
| （示範）AI 寫作入門 | 日常文件起草與查核；刻意「無試看、永久觀看」的對照課 | 更不合。若把試看加在這裡，對照課的測試與規格都會被打破。 |

成片本身是一支完整的**教學／製作經過**影片，主題是「你先判斷，AI 把關」的沙漠救護訓練遊戲怎麼做。若要內容對得上，比較合適的是**另開一門對應課**（例如「沙漠救護訓練遊戲製作經過」或「用 AI 協作開發教學遊戲」），而不是掛在現有兩門示範課之下。

不過業主原話是「放到仁品創課的示範影片裡面，當作是一個真實的教學預告影片」，指的比較像**現有那格示範播放器**，以及把「僅示意」改成真實預告，而不是先新開一門課。下列方案 A 是最貼近這句話的最小改法，但必須改標籤，且不可再寫成「第 1 單元精華」。

另外：現有 60 秒片是業主已同意公開的合作講師影片。換成新片等於它不再出現在畫面上。檔案本身不刪（要刪需另經業主同意，並列出路徑）。

---

## 4. 投放方案

### 方案 A★（建議）：換成學術教學 Agent 試看區的那支真實教學預告

做什麼：

- 把成片加進 `public/media/`（建議**新檔名**，例如 `tccc-desert-making-of-5min.mp4`，不要覆蓋 `sample-clip.mp4`）。舊檔留在 repo，只是頁面不再指向它。
- 從成片或 `key-01` 另存一張較小的 JPG 海報。
- 更新 `fixtures/catalog/courses.ts` 的 `previewVideo`（路徑、海報、label）。label 建議改成明白的名稱，例如「教學預告：沙漠救護訓練遊戲製作經過」，不要再用「示範影片（僅示意）」。
- 同步改 `trailer.title`，拿掉「第 1 單元精華（獨立剪輯短版）」；大綱「有公開試看片段」若會讓人以為是第一課精華，應改寫或拿掉。
- 播放器比例改為 **16:9（1920／1080）**。
- 「示範影片尚無字幕」必須改掉：畫面**已有**燒入的繁中字幕，只是沒有獨立字幕軌。可改成「本片畫面已含繁體中文字幕」。
- 更新單元測試、E2E、課程頁截圖與 `docs/course-page-notes.md`。

檔案大小：14.4 MB 可直接進 git 與 Vercel，**不建議重編碼**。

風險與限制：

- **課程主題對不上**（見第 3 節）。這是這個方案最大的問題。若業主不能接受「在 NotebookLM 課程頁播放沙漠遊戲製作片」，就不要走 A，改考慮另開對應課。
- 舊 60 秒片從畫面消失（檔案仍留著）。
- 測試與畫面比例、文案都會改，屬小範圍、可預期的修改。

### 方案 B：新片與舊 60 秒片並存

做什麼：在同一課程頁「試看」區放兩組播放器（或「課程示範」+「教學預告」兩塊）。舊片維持原標示，新片用新檔名、16:9、正確的字幕說明。資料模型可能要從單一 `previewVideo` 擴成列表，或另加欄位。測試、對照課規則都要一併調整。

檔案大小：6.2 MB + 14.4 MB，仍遠低於 GitHub／Vercel 上限。

風險：

- 主題對不上的問題**沒有解除**，頁面上還會同時出現兩支不相干的影片，更容易混淆。
- 改動比 A 大（元件、資料、測試、版面）。
- 適合的情況只有：業主明確希望舊的合作講師片繼續給人看。

### 方案 C：課程頁以外，再放到首頁

做什麼：在 A 或 B 之外，於首頁加本機 HTML5 播放器（仍用 `/media`，不嵌入外部網站，以免違反 G-05）。

風險：

- **直接抵觸已定案的 Q5=A**（首頁不做影片區）。即使新片沒有真人臉，原本「首頁不放影片」的決定仍然在，必須業主重新批准才能做。
- 首頁會變重，也要補首頁 E2E／截圖。
- **不建議作為第一輪作法。**

### 較對題、但超出原話的作法（供選擇，不是主方案）

另開一門與成片主題相符的示範課，把 4:49 成片放在那一頁的試看／教學預告；學術教學 Agent 的 60 秒片與對照課都不動。內容最清楚，但要新的課程資料、單元、測試、課程卡，工作量明顯較大，需業主另准。

1 分鐘前導片（3.9 MB）較接近一般「預告」長度；若業主希望課程頁先放短片、成片當完整教學，可以以後再問，本次不預設採用。

---

## 5. 建議

**建議先做方案 A★**：把這支 4:49 成片放進學術教學 Agent 現有的示範播放器，當作真實教學預告；改標籤、改 16:9、改字幕說明；舊檔不刪、只是不再使用。這最接近業主「放到示範影片裡面當作真實教學預告」的指示，改動也最小，檔案大小不用再壓。

動手之前，建議業主先確認這一件事：**可否接受這支「沙漠救護訓練遊戲製作經過」出現在「學術教學 Agent」（NotebookLM／Gemini）課程頁？** 若不能接受，就不要做 A，改討論另開對應課。

實作仍需另行授權（開分支、commit、push、開 PR、合併、部署都要各准一次）。本輪沒有開始實作。

---

## 6. 實作時會動到的檔（尚未修改）

- 新增：`public/media/tccc-desert-making-of-5min.mp4`、對應 poster JPG
- 修改：`fixtures/catalog/courses.ts`、`components/prototype/MockVideoPreview.tsx`、`tests/unit/course-data.test.ts`、`e2e/course.spec.ts`、`docs/course-page-notes.md`，以及課程頁影片截圖
- 視標籤而定：課程頁「試看」區標題是否改成「教學預告」
- 不刪：`public/media/sample-clip.mp4`、`sample-clip-poster.jpg`（要刪須先列出路徑並取得同意）
