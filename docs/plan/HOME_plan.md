# 首頁（第一頁）規格

- 狀態：**定案（第 3 輪），可以施工**。業主 2026-11-15 約 05:00（台北時間）回覆 §11 的 Q1～Q8，全部照 ★（都選 A），並授權 Coco 在 `phase/home-v1` 分支施工、所有測試通過後**只在本機 commit 一次**（不 push、不開 PR、不合併、不部署）。全文已依答案收斂，沒有任何要 Coco 自己判斷的分支。
- 撰寫：2026-11-15（台北時間）｜撰寫者：克勞德（規劃）｜第 3 輪（定案）：2026-11-15
- 第 3.1 輪（2026-11-15，只修施工指令，**內容與程式碼一字未改**）：Coco 在 T2 停下（`docs/handoff/home-build-1115-0501-5922/stop_1.json`，type=spec），原因是 T1～T5 的指令沒帶原型旗標、被 G-01 擋下。本輪修正：① §10 新增「執行環境」，T1～T7 每個指令都寫成帶同一套環境設定、可直接照抄的完整形式；② 修正 §2.2、§7.1、§10 T4-a 裡 `e2e/anonymity.spec.ts`、`e2e/no-network.spec.ts`、`e2e/noindex.spec.ts` 的錯誤行號；③ T7 依本次派工指示改為 26 個路徑（見檔頭「參考站」那一條）；④ §10 新增「續作說明」
- 第 3.2 輪（2026-11-15，只修一個樣式 class 與續作指令）：Coco 在 T4 停下（`docs/handoff/home-build-1115-0501-5922/stop_2.json`，type=spec）。原因是淺色主題下，主打課程卡（`HeroCourseCard`）的 axe 文字對比不通過：E2E 84 通過、2 失敗、4 略過，兩次都一樣（`/tmp/home-t4-e2e.log:116-170`、`/tmp/home-t4-e2e-run2.log`）。根因是卡片用了 `bg-surface`，卻放在 `fixed-dark` 首屏裡；`.fixed-dark`（`styles/tokens.css:193-207`）只覆寫文字、框線、`--bg-input`，**沒有覆寫 `--bg-surface`**。淺色主題下底色因此變成白色 `#FFFFFF`，文字卻是深色帶用的淺色字，量到 2.42、1.21、2.47:1（克勞德重現：`/tmp/claude-fix2-a11y.log`、`/tmp/claude-fix2-probe3.log`）。本輪修正：① §10 T2 的 `HeroCourseCard` 只把 `bg-surface` 換成 `bg-input`（兩種主題實際都是 `#252729`，四組文字色都已在 G-10 對比表內，見 §4.5「對比」列）；② §4.5 加一條規則：`fixed-dark` 裡只准用 `.fixed-dark` 有覆寫的 token；③ 同類風險檢查結果寫在 §4.5（首屏其他元素、H9、底部固定列、登出提示都已實測通過）；④ 改寫「續作說明」，並在 T4 加上續作用的新紀錄檔名；⑤ 克勞德計算對比時產生了未追蹤的 `ci/contrast/__pycache__/`，續作檢查與 T6、T7 的範圍都寫明它只記錄、不 add、不刪（刪除要業主同意）。axe 與 G-10 的規則、門檻、斷言**都沒有放寬**；其他文案、版面數值、程式碼一字未改
- 基準：分支 `phase/home-v1`，HEAD `96d4b56`（= `main`，PR #5 合併點；克勞德 2026-11-15 以 `git rev-parse --short HEAD` 查過）。第 2 輪基準 `phase/prod-open` `47d6e02` 的檔案內容與它相同（業主提供），本文行號沿用不變
- 依據：業主 2026-11-15 指示「參考業主指定的參考站首頁骨架，寫仁品創課首頁規格」；第 2 輪業主指示「別忘記我們有 webdesign 可以諮詢」，併入 webdesign 建議（`docs/plan/refs/HOME_webdesign_advice.md`，2026-11-15 01:34，只讀）。其他依據：`AGENTS.md`、`CLAUDE.md`、`spec.md`、`handoff.md`、`README.md`、`docs/plan/PROD_open_plan.md`、`docs/prod-open-notes.md`、`docs/course-page-notes.md`、`docs/project-memory.md`、`docs/PM*_REPORT.md`，以及下文列出的程式檔。
- 本文件只是規格：沒有改程式、沒有動 Vercel、沒有部署、沒有 commit；沒有讀任何 `.env*`、`.vercel/` 或秘密檔，也沒有執行 vercel 指令。
- 參考站：只寫「參考站」與它由上往下的 9 塊（R1～R9，業主提供的描述）。參考站的名稱與網址不寫進本檔（`AGENTS.md` 規則 3）。克勞德**沒有**親自瀏覽參考站；參考站的文字、圖片與素材一律不取用。注意：`docs/plan/refs/HOME_webdesign_advice.md` 第 2 行寫有參考站網址；業主 2026-11-15 05:00 指示這份檔案隨本次本機 commit 一起進 git（§10 T7），克勞德不改它。commit 前的 `npm run guards` 會掃到它（`ci/anonymity-grep.mjs` 也掃未追蹤檔）；若有命中照停下規則交業主。**第 3.1 輪更正**：本次派工指示（`docs/handoff/home-build-1115-0501-5922/coco.txt:17`）以 `AGENTS.md` 規則 3 為由，覆寫為**這份檔案本次不 commit**、維持未追蹤、留待業主決定；§10 T7 已照此改成 26 個路徑。業主若要它進 git，另行指示。
- 文中「未驗證」是克勞德沒有親自跑過或查過的事，施工或驗收時要實測。

## 1. 一句話結論

把現在的首頁（PM0 樣式展示頁）搬到 `/dev/shell`，原位置改成真正的首頁：照 webdesign 建議的 10 段說服順序（首屏→適合誰→課程主打→學完帶走什麼→課程怎麼進行→匿名講師→〔合作單位／回饋，沒有真實資料先不放〕→常見問題→最後行動呼籲→聯絡資訊），以 **375 寬手機**為基準、首屏不捲動就看得到大標與主按鈕、捲過首屏才出現底部固定行動列；內容只用 repo 已有的資料（示範課程、學習重點、課綱、報名 4 步驟、主辦單位）與業主待提供的明顯佔位；**不放 YouTube、不放講師真名或照片、不放合作單位、不放任何數字、沒有金流字樣**；全部通過現有守門（G-05 不對外請求、G-06 noindex、G-12 匿名、自訂 lint），noindex 三層一字不動。

定案重點（業主 2026-11-15 05:00，Q1～Q8 全部 A）：舊首頁搬到 `/dev/shell`、6 個既有測試只改網址（Q1）；首屏＝大字價值主張＋「報名課程」＋主打課程卡（Q2）；個人報名為主按鈕、「單位或團體洽詢」為次（Q3）；合作單位／學員回饋／信任數字本機與正式站都不放（Q4）；首頁沒有影片區（Q5）；講師匿名「講師 A／B」、簡介格式固定、內容佔位（Q6）；站名維持「示範課程網（原型）」（Q7）；文案先照 §10 T1 草稿施工（Q8）。375／390／1280 三種寬度都有 E2E 實測（§9.2）。施工完、測試全過後，Coco 在 `phase/home-v1` 本機 commit 一次（§10 T7）。

## 2. 現況

### 2.1 目前首頁有什麼（`app/(public)/page.tsx`，144 行）

這一頁是 PM0 留下的**樣式展示殼頁**，不是給學員看的首頁：

| 行號 | 內容 |
| --- | --- |
| `:12` | `metadata.title = "PM0 殼頁"` |
| `:25-27` | 讀 `searchParams.signedOut`，登出後顯示「已登出這台裝置」 |
| `:31-62` | 固定深色 Hero（`data-testid="hero"`）：「PM0 骨架與守門｜殼頁」、h1「示範課程網原型：設計系統與守門骨架」、4 個按鈕（看示範課程頁、看元件樣式、所有課程、示範工具） |
| `:40` | 登出提示（`data-testid="signed-out-notice"`） |
| `:65-76` | 購買 4 步驟示意（`PurchaseSteps`） |
| `:78-99` | 按鈕樣式展示 |
| `:101-115` | 字級表（`data-testid="type-text-xs"` 等） |
| `:117-127` | 狀態徽章 |
| `:129-140` | 講師顯示模式（`data-testid="instructor-mode"`、`instructor-names`） |

全站外框在 `app/layout.tsx`：原型色帶（`:77-82`）、頁首導覽「首頁／課程／我的學習／示範工具」（`:83-100`）、頁尾「不收集真實個資、不連真實服務、不收款」（`:104`）、meta robots noindex（`:41`）、標題樣板 `%s｜示範課程網（原型）`（`:39`）。**這些首頁都直接沿用，不改 layout。**

### 2.2 有哪些既有測試依賴目前首頁的內容（搬家時要跟著改路徑）

| 測試 | 行號 | 依賴什麼 |
| --- | --- | --- |
| `e2e/shell.spec.ts` | `:7-14` | h1「設計系統與守門骨架」、按鈕「主要按鈕」 |
| `e2e/shell.spec.ts` | `:82-87` | `type-text-xs`、`type-text-base` |
| `e2e/shell.spec.ts` | `:101-112` | `data-testid="hero"` 內的連結焦點環 |
| `e2e/anonymity.spec.ts` | `:12-21` | `instructor-mode`、`instructor-names` |
| `e2e/no-network.spec.ts` | `:32-35` | 首頁的「看元件樣式」連結 |
| `e2e/course.spec.ts` | `:18-22` | 首頁的「看示範課程頁」「所有課程」連結 |
| `scripts/screens.mjs` | `:69-71` | 拍 `/` 存成 `pm0-home-*.png` |

其他寫到 `/` 的測試只用到 layout 層（主題切換、色帶、字型、noindex、頁首、登出），新首頁照樣滿足，**不改**：`e2e/shell.spec.ts` 其餘案例、`e2e/noindex.spec.ts:14`、`e2e/auth-signout.spec.ts:25-26`（新首頁要保留 `signed-out-notice`）、`e2e/auth-login.spec.ts:87`、`e2e/checkout.spec.ts:176`、`e2e/helpers/auth.ts:22`。

`e2e/helpers/session.ts:16` 的 `SHELL_PAGES` 含 `/`，所以新首頁會自動被 G-05（不對外請求）、G-06（noindex）、G-08（色帶）、G-12（匿名 DOM）檢查；`e2e/a11y.spec.ts:6` 含 `/`，會自動跑深淺兩主題 axe。這些檢查都是在**同一個測試案例裡**逐頁跑（例：`e2e/no-network.spec.ts:22-26`、`e2e/noindex.spec.ts:6-11`），清單加一頁不會增加 E2E 案例數。

### 2.3 可沿用的資料

| 資料 | 來源 | 取法 |
| --- | --- | --- |
| 示範課程 2 門（學術教學 Agent、AI 寫作入門），順序固定 | `fixtures/catalog/courses.ts`；`lib/data/mock/index.ts:41`（照 fixture 順序過濾已發布） | `getRepos(ctx).catalog.listCourses(ctx)` |
| 單元數、示意時長 | `LessonDTO.plannedMinutes`（`lib/data/types.ts:71`） | `listLessons(ctx, id)`，加總方式同課程頁 `app/(public)/courses/[slug]/page.tsx:56` |
| 學習重點（5 點、3 點） | `CourseDTO.highlights` | 同上 |
| 課綱錨點 | 課程頁 `#outline`（`app/(public)/courses/[slug]/page.tsx:190`） | 連結 `/courses/<slug>#outline` |
| 適合對象 | 課程頁「適合對象」（`:172-175`） | 常見問題只指路過去，不複製 |
| 講師槽位 A／B | `CourseDTO.instructors`、`lib/instructor.ts:17-20` | `instructorLabel(slot)`，一律回「講師 A／B」 |
| 報名 4 步驟、付款提醒 | `lib/copy/index.ts:53-65`（`courseCopy.steps`、`courseCopy.paymentNotice`） | 直接 import |
| 主辦單位（示範名稱、示範信箱、地址與客服時間佔位） | `fixtures/seed/organizer.ts` | `getRepos(ctx).settings.getOrganizerInfo(ctx)` |
| 佔位字樣「佔位，待業主提供」 | `lib/copy/index.ts:51`（`PLACEHOLDER_TEXT`） | 經 `PlaceholderTag` 元件 |
| 站名 | `lib/copy/index.ts:7`（`SITE_NAME_DEMO = "示範課程網"`） | layout 已顯示；首頁不另寫站名（Q7=A 定案） |

repo **沒有**的資料（因此首頁不能寫）：開課日期、上課時數以外的時程、名額、實體地點、證書、課後支援內容、學員人數、合作單位、評價、講師年資與經歷。課程全是錄好的線上影片課。

注意：介面上的站名是中性示範名「示範課程網」，不是「仁品創課」（`lib/copy/index.ts:2-3` 註明實際站名只由部署設定帶入、不寫進 repo）。首頁沿用這個規則。

## 3. 區塊清單（由上往下）

以 webdesign 建議的 10 段順序（W1～W10）為基準。H7 本次不施工（Q4=A 定案），所以畫面上實際出現 9 段。

| # | 區塊（`data-testid`） | 目的 | 內容 | 內容來源 | 對應 webdesign／參考站 |
| --- | --- | --- | --- | --- | --- |
| H1 | 首屏 `home-hero` | 3 秒內知道教什麼、下一步按哪裡 | 小標、主標（學完能做到什麼）、一句說明、主按鈕「報名課程」、次按鈕「單位或團體洽詢」、**主打課程卡**（第 1 門示範課的課名、副標、形式／單元數／示意總長／觀看期限、「看課程內容」連結）。不放信任數字 | 主標與說明：克勞德草稿（Q8=A，先用草稿）；課程卡：repo 現有資料 | W1；R1 改編（拿掉 3 個數字，Q2=A） |
| H2 | 適合誰 `home-audience` | 讓學員覺得「說的就是我」 | 4 句具體情境，手機直排、不加卡片框 | 克勞德草稿（Q8=A），一般敘述，不是學員原話、不加引號、不署名 | W2；R2 |
| H3 | 課程主打 `home-courses` | 直接把人帶到能報名的課 | 2 張示範課程卡（沿用 `CourseCard`）：課名、副標、`線上影片課｜N 個單元｜示意總長約 N 分鐘｜觀看期限`、價格、「有試看」標示；「看所有課程」 | repo 現有資料 | W3（部分採用：沒有日期與名額）；R7 改編 |
| H4 | 學完帶走什麼 `home-outcomes` | 用看得到的學習重點建立信任 | 每門課一組：課名＋學習重點清單＋「看完整課程大綱」連結到課程頁 `#outline` | repo 現有資料（`highlights`） | W4（部分採用：先用學習重點與課綱，課堂成果截圖等業主提供，C5） |
| H5 | 課程怎麼進行 `home-steps` | 把「轉帳＋上傳截圖」講清楚，減少疑慮 | 4 步驟（建立訂單→7 天內轉帳→回報轉帳→核款後開通）＋一句「開通後到『我的學習』上課」＋付款提醒 | repo 現有文案 `courseCopy.steps`、`courseCopy.paymentNotice` | W5（對齊現有 4 步驟）；參考站沒有 |
| H6 | 講師 `home-instructors` | 匿名下仍說得出誰在教 | 「講師 A」「講師 B」兩張卡（沿用 `InstructorCard`：無照片、無職稱、無單位），簡介位置先放佔位；簡介格式寫死為「教學年資｜專長｜經歷類別」，內容由業主提供 | repo 現有資料＋佔位（C4、Q6=A） | W6；R5 改編 |
| H7 | 合作單位／學員回饋／數字（`home-proof`） | 社會證明 | **本次不施工、不出現在畫面**。業主提供真實資料與依據後，克勞德另寫施工卡 | 業主提供（C6～C8），本次不顯示 | W7（Q4=A）；R1 數字、R6 |
| H8 | 常見問題 `home-faq` | 回答報名前最常問的事 | 8 題手風琴：怎麼報名、怎麼付款、多久開通、發票、要不要會寫程式、線上或實體、費用、單位或團體洽詢。**不放退款題**（見 §7.2） | 由 repo 既有規則與文案改寫（§10 T1 寫死，Q8=A） | W8（部分採用）；R8 |
| H9 | 最後行動呼籲 `home-contact`（`id="contact"`） | 看完的人有地方按 | 固定深色帶：標題、一句話、「報名課程」（主）、「單位或團體洽詢」（次，`mailto:` 示範信箱） | 文案草稿（Q8=A）＋repo 主辦單位信箱；主次依 Q3=A | W9；R9 |
| H10 | 聯絡資訊 `home-info` | 聯絡方式 | 沿用 `OrganizerInfo`（示範名稱、示範信箱、地址與客服時間佔位）；隱私說明由 layout 頁尾既有的一句話負責 | repo 現有資料 | W10；R9 頁尾 |
| — | 底部固定行動列 `home-sticky-cta` | 手機捲動中隨時能報名 | 「報名課程」（主）＋「洽詢」（次，到 `#contact`）；只在手機、且首屏與 H9 都不在畫面上時出現 | 文案草稿（Q8=A）；主次依 Q3=A | webdesign 手機規則 |
| — | 頁尾 | — | 沿用 layout 的 `SiteFooter`，不改 | 既有 | — |

### 3.1 參考站不適用或改編的部分，與理由

| 參考站區塊 | 處理 | 理由 |
| --- | --- | --- |
| R1「大標＋3 個信任數字」 | **拿掉數字**，首屏主角改成主打課程卡（Q2=A） | 數字沒有資料，不能捏造；webdesign 也指出這是要避免的模板 |
| R3 最新影片（嵌入 YouTube） | **首頁不做影片區**（Q5=A） | ① 嵌入 YouTube 頁面一打開就會向外部網站要資料，違反 G-05「不對外請求」（`e2e/no-network.spec.ts` 會失敗）與 `AGENTS.md` 規則 4；② 示範影片畫面有真人臉（`docs/prod-open-notes.md:9`），首頁限制是不得出現真人照片；③ 「最新影片」需要持續產出。課程卡已有「有試看」標示，影片留在課程頁 |
| R4 服務項目 4 張卡 | **不做**（第 1 輪的 H3 服務卡刪除） | webdesign：這是服務公司的邏輯，課程網要以課程為主角；而且 4 張裡只有 1 張有事實可寫 |
| R5 講師照片、座右銘、3 點經歷 | **改編**為匿名職能卡（Q6=A） | 正式站是匿名模式（`docs/plan/PROD_open_plan.md` §3.1 P5／P6 守門強制） |
| R6 合作單位 logo | **先不做**（Q4=A） | 真實單位名稱與 logo 屬「公司名」，`AGENTS.md` 規則 3 規定不進 git；空框像在暗示有合作 |
| R7 近期授課（實體場次） | **改編**為「課程主打」 | repo 沒有任何場次、日期、地點、名額；寫了就是捏造 |
| 社群連結、聯絡表單 | **不做** | 社群帳號是真實帳號（匿名問題）；表單要送資料，原型不寄信、不存資料。洽詢只用 `mailto:` 示範信箱（不發出網路請求） |

## 4. 手機優先的版面

### 4.1 基準與斷點

- **設計基準 375 寬**（webdesign 建議；iPhone SE 類小螢幕，高 667）。驗收另看 390（業主常用手機、Playwright 既有 `mobile-390` project）與 1280。三種寬度都有 E2E 實測，做法寫死在 §9.2：375 用 `e2e/home.spec.ts` 裡的 `test.use({ viewport: 375×667, isMobile, hasTouch })`，**不新增 project、不改 `playwright.config.ts`**。
- 斷點沿用 repo：`sm` 640、`md` 768、`lg` 1024（Tailwind 預設）；`styles/theme.css:14` 的 `xs` 390 本頁不用。**不新增 375 斷點**：375～639 都走手機排法。
- 最寬：既有 `Container`（`max-w-site` 1200px，左右留白手機 16px、`md` 以上 24px，`components/ui/Container.tsx`）。webdesign 寫「擴到 1440」——1440 螢幕上內容仍以 1200 置中，以 repo 為準。
- 375 寬時內容寬 = 375 − 32 = 343px。

### 4.2 手機（< 640px）規則

| 項目 | 規定 |
| --- | --- |
| 單欄 | 全部區塊單欄、由上往下；不使用多欄卡片 |
| 首屏 | 375×667 不捲動就**完整看得到 h1 與主按鈕「報名課程」**（E2E 驗）。為此首屏上下留白 `py-8`、說明用 `text-base`（18px），`md` 以上才放大 |
| 主標 | `text-2xl`（28px）；`md` 以上 `text-4xl`（40px） |
| 正文 | 預設 `text-base`（18px、行高 1.75，`styles/theme.css:22`）；註記用 `text-sm`（16px）或 `text-xs`（15px）；不得用比 15px 更小的字（`proto/no-small-text` lint 會擋） |
| 按鈕 | 既有 `ButtonLink` 預設 `md`：高 48px（`min-h-tap-lg`）；首屏與 H9 的兩顆按鈕**上下排、滿版寬**（`flex flex-col gap-3`，按鈕 `w-full`），`sm` 以上改左右並排 |
| 其他可點元素 | 文字連結至少 44px 高（`min-h-tap`）；常見問題標題沿用 `Faq` 的 48px |
| 底部固定行動列 | 見 §4.3 |
| 區塊間距 | 手機 64px（`gap-16`）、`md` 以上 96px（`md:gap-24`）；以留白分段，H2 不加卡片框 |
| 不得橫向捲動 | 375 與 390 寬時 `scrollWidth` 不得大於視窗寬（E2E 驗） |
| 圖片 | **首頁不放任何 `<img>`**。課程卡封面沿用既有抽象色塊（`CourseCard`，16:9，CSS 漸層）；圖示只用既有 `lucide-react` 內嵌 SVG（`Check`），**不用 emoji** |
| 影片 | 首頁**沒有** `<video>`、`<iframe>`，不下載任何影片位元組 |
| 動效 | 不新增任何動畫或轉場：新檔不得出現 `animate-`、`transition`、`@keyframes`（單元測試掃描）。唯一動效是既有 `Faq` 展開時箭頭旋轉 150ms；首屏載入動畫本次不做（見 §12）。系統「減少動態」設定由 `styles/tokens.css:221-228` 統一處理 |

### 4.3 底部固定行動列（`HomeStickyCta`）

| 項目 | 規定 |
| --- | --- |
| 何時出現 | 只在 `< 768px`（`md:hidden`）；首屏 `#home-hero` 與最後行動呼籲 `#contact` **都不在畫面上**時才出現（`IntersectionObserver`）。剛進頁面、捲回首屏、捲到 H9 時都收起，所以同一畫面不會同時有兩顆紅色主按鈕 |
| 高度 | 列高沿用 repo 既有手機購買列 **76px**（`h-mobile-cta`，`styles/tokens.css:141`），內含 **48px** 高按鈕。webdesign 寫 48px，以 repo 為準：48px 是按鈕高，列本身含上下留白與 iPhone 底部安全區 |
| 內容 | 左右兩顆各半寬：「報名課程」（主，到 `/courses`）、「洽詢」（次，到 `#contact`） |
| 頁尾不被遮住 | 列上加 `data-mobile-purchase-bar` 屬性，沿用 `app/globals.css:18-23` 既有規則：手機時整頁底部自動留 76px。**不改 `globals.css`** |
| 沒有 JS 時 | 不出現（預設收起），首屏與 H9 的按鈕仍可用 |
| 動效 | 直接出現、直接收起，沒有滑入動畫 |

### 4.4 桌機（≥ 768px）差異

| 區塊 | 桌機排法 |
| --- | --- |
| H1 | 主標 40px、說明 `md:text-lg`（20px）、上下留白 `md:py-16`；按鈕左右排；主打課程卡最寬 680px（`max-w-content`） |
| H2 | 仍為一欄清單，最寬 `max-w-content` |
| H3 | 與 `/courses` 相同：`sm:grid-cols-2`、`lg:grid-cols-3` |
| H4 | `md:grid-cols-2`（兩門課並排） |
| H5 | `md:grid-cols-4`（一列 4 格） |
| H6 | `md:grid-cols-2` |
| H8 | 最寬 `max-w-content` |
| H9 | 按鈕左右排；上下留白 `md:py-24` |
| 底部固定列 | 不顯示 |

### 4.5 視覺方向（已核對 repo 實際數值；與 webdesign 不同處以 repo 為準）

| 項目 | webdesign 建議 | repo 實際（出處） | 本規格採用 |
| --- | --- | --- | --- |
| 深色首屏 | 深色 hero | 舊殼頁與課程頁都用 `fixed-dark`＋紅色光暈漸層（`app/(public)/page.tsx:31-33`、`components/domain/CourseCard.tsx:19`） | 沿用：H1 與 H9 用 `fixed-dark`，兩種主題都是深色 |
| 強調色 | 「琥珀強調，一屏最多一處」 | **主色是紅**：按鈕底 `#C71F48`、強調文字深色 `#FF7A96`／淺色 `#B4193C`（`styles/tokens.css:45-49`、`:168`）；**琥珀 `#FFC857` 只用在焦點框**（`:67`，刻意不與主色混淆） | 以 repo 為準：強調色用紅，琥珀維持只做焦點框。「一屏最多一處」改成「一屏最多一顆紅色主按鈕」（§4.3 讓固定列避開 H1、H9） |
| 中段淺底 | 深色只用於首屏與最後 CTA，中段淺底 | 全站深色預設、可切淺色（`ThemeToggle`），axe 兩種主題都要過 | 部分採用：H1、H9 固定深色；中段**跟隨使用者選的主題**，不強制淺底（理由見 §12） |
| 字級 | hero 40／28、區塊標題 24、卡片標題 20、內文 18、註記 15 | `text-4xl` 40、`text-2xl` 28、`text-xl` 24（`SectionTitle`）、`text-lg` 20、`text-base` 18、`text-xs` 15（`styles/theme.css:19-26`） | 完全一致，只用這些級距 |
| 內文行高 | 1.7–1.8 | `text-base` 1.75、`text-sm` 1.7 | 一致 |
| 留白 | 桌機 96–120、手機 56–72 | Tailwind 預設間距可用 | 桌機 96（`md:gap-24`）、手機 64（`gap-16`） |
| 點擊範圍 | ≥ 44px | `--spacing-tap` 44、`--spacing-tap-lg` 48（`styles/theme.css:72-73`） | 一致 |
| 對比 | ≥ 4.5:1 | token 已標對比值（例 CTA 白字 5.65:1，`styles/tokens.css:45`），G-10 檢查 198 組 | 只用既有 token 與類別，不新增顏色，G-10 組數不變。**第 3.2 輪規則：`fixed-dark` 區塊（H1、H9）裡只准用 `.fixed-dark` 有覆寫的 token**，也就是文字 `text-fg-strong`／`text-fg`／`text-fg-muted`、連結與強調 `text-accent`、底色 `bg-input`、框線 `border-line-subtle`／`border-line`／`border-line-input`，或是不設底色、直接透出深色漸層。**不准用 `bg-surface`、`bg-surface-2`、`bg-page`、`bg-sticky`**，因為 `.fixed-dark` 沒覆寫這幾個（`styles/tokens.css:193-207`），淺色主題下會變成白底配淺色字。主打課程卡因此用 `bg-input`（`#252729`），卡內四組顏色都已在 G-10 表內：`--text-muted`／`--bg-input` 6.19:1、白字／`--bg-input` 14.99:1、chip 文字 `#E8E9ED`／`--bg-input` 12.36:1、`--color-accent-text`／input 6.05:1（`ci/contrast/contrast.py` DARK 組；比值是克勞德用該檔的 `ratio()` 算的）。同類風險檢查（克勞德 2026-11-15 用攔截本機 HTML、把卡片 class 換成 `bg-input` 的方式，在 390 與 1280、深淺兩種主題跑 axe，紀錄在 `/tmp/claude-fix2-probe3.log`）：整頁 0 項 serious／critical；H1 其他元素（標籤膠囊 `bg-input`、主按鈕、透明次按鈕）、`/?signedOut=1` 的登出提示（`Alert` 用 status 成對 token，兩種主題都是同一主題的一組）、H9（透明底＋漸層）都通過；底部固定列不在 `fixed-dark` 裡，跟隨頁面主題（淺色 `rgba(255,255,255,.97)`／深色 `rgba(22,24,26,.96)`），捲到中段出現時 axe 通過。注意：既有 `a11y.spec.ts` 只在頁面剛載入時掃描，那時固定列是隱藏的，所以**它不會掃到固定列**；這一項是克勞德一次性實測，沒有寫進自動測試（不在本卡範圍） |
| 圖像 | 不用講師照片、不用 AI 圖庫人像；用課堂成果截圖、課綱／流程資訊圖、程序化圖形；不用 emoji | 課程卡已有抽象色塊封面 | 採用：本次只用抽象色塊、文字課綱與 4 步驟；課堂成果截圖等業主提供（C5）另開卡 |
| 品牌色 | 「有 S03 品牌色再替換」 | repo 沒有 S03 資料 | 不改；業主提供品牌色時另寫規格（會影響 G-10 對比組） |

### 4.6 匿名下的信任策略

1. **可驗證的內容優先**：H3 課程資訊、H4 學習重點與「看完整課程大綱」、H5 報名到開通的 4 步驟與付款提醒，全部來自 repo 現有資料，訪客點進課程頁就能對得上。
2. **講師職能化**：只顯示「講師 A／B」＋簡介。簡介格式固定為「【N】年【領域】教學經驗｜專長：【類別】｜經歷類別：【產業類別】」，例如年資的數字一律是佔位、由業主提供；不寫姓名、照片、職稱、任職或合作單位名稱、學校名、可辨識的獎項或專案名。簡介和其他文案一樣受 §7.1 的匿名與禁用字串檢查。
3. **透明報名流程**：H5 直接重用課程頁的 4 步驟文字，保證兩處一致（E2E 比對）。
4. **退費規則**：依業主 2026-10-18 決定只在結帳頁說明（§7.2），首頁不寫。
5. **寧缺勿假**：學員回饋、數字、合作單位沒有真實資料就不放（H7 不施工）。

## 5. 沿用的頁面與元件

| 類型 | 檔名 | 用在哪 | 改不改 |
| --- | --- | --- | --- |
| 外框 | `app/layout.tsx` | 色帶、頁首、頁尾（含隱私說明）、noindex meta、主題 | **不改** |
| 樣式 | `app/globals.css` | 手機固定列的底部留白（`:18-23`） | **不改** |
| 元件 | `components/ui/Container.tsx` | 全部區塊 | 不改 |
| 元件 | `components/ui/SectionTitle.tsx` | H2～H9 標題 | 不改 |
| 元件 | `components/ui/Button.tsx`（`ButtonLink`、`buttonClasses`） | H1、H9、固定列按鈕 | 不改 |
| 元件 | `components/ui/PlaceholderTag.tsx` | 講師簡介等佔位（經 `InstructorCard`） | 不改 |
| 元件 | `components/ui/Alert.tsx` | 登出提示 | 不改 |
| 元件 | `components/ui/Badge.tsx` | 講師「示意內容」 | 不改 |
| 元件 | `components/ui/cx.ts` | 固定列 class 合併 | 不改 |
| 元件 | `components/domain/CourseCard.tsx` | H3 | 不改 |
| 元件 | `components/domain/InstructorCard.tsx` | H6 | 不改 |
| 元件 | `components/domain/Faq.tsx` | H8 | 不改 |
| 元件 | `components/domain/OrganizerInfo.tsx` | H10 | 不改 |
| 頁面 | `app/(public)/courses/page.tsx` | H3 課程卡組法 | 不改 |
| 頁面 | `app/(public)/courses/[slug]/page.tsx` | H1、H4 連結目的地（`#outline` 在 `:190`） | 不改 |
| 流程 | `/checkout/course/[id]`、`/orders/[code]` | 「報名課程」最後走到的既有轉帳＋上傳截圖流程 | 不改 |
| 資料 | `lib/data/get-repos.ts`、`lib/copy/index.ts`、`lib/instructor.ts`、`lib/auth-proto.ts`、`lib/format` | 見 §2.3 | 不改 |

新增（§10 施工）：`lib/copy/home.ts`（首頁文案）、`components/domain/HeroCourseCard.tsx`、`components/domain/HomeSteps.tsx`、`components/domain/HomeStickyCta.tsx`、`app/dev/shell/page.tsx`（舊殼頁搬家）。第 1 輪規劃的 `HomeStatList`、`ServiceCardGrid`、`VideoTeaserCard` **取消**。

## 6. 業主要提供的內容

**本次（v1）C1～C12 全部用草稿、佔位，或不顯示**；克勞德與 Coco 不填任何數字、單位、評價、經歷。業主日後提供內容時，由克勞德改卡、Coco 照卡替換。「本次畫面」欄的三種寫法意思是：

- **草稿**：畫面顯示 §10 T1 的克勞德草稿原文（Q8=A），**不加**佔位標記，看起來像正式文字；上線前要業主定稿。
- **佔位標記**：畫面顯示既有 `PlaceholderTag` 的「佔位，待業主提供」（或既有「尚未提供」字樣），訪客看得出缺內容。
- **不顯示**：畫面上完全沒有這個區塊或欄位，也沒有空框。

| # | 項目 | 用途 | 格式 | 字數／尺寸 | 本次畫面 |
| --- | --- | --- | --- | --- | --- |
| C1 | 首屏主標與說明定稿 | H1 | 文字 | 主標 20 字內、說明 40 字內（375 寬首屏要放得下） | **草稿**（§10 T1 `hero`） |
| C2 | 「適合誰」4 句定稿 | H2 | 一般敘述，不是學員原話 | 每句 30 字內 | **草稿**（§10 T1 `audience`） |
| C3 | 常見問題 8 題確認（特別是「費用」「單位或團體洽詢」兩題） | H8 | 文字 | 每題回答 80 字內 | **草稿**（§10 T1 `faq`） |
| C4 | 講師 A、B 簡介 | H6 | 「【N】年【領域】教學經驗｜專長：【類別】｜經歷類別：【產業類別】」；不含姓名、單位名、學校名、可辨識經歷 | 每位 60 字內 | **佔位標記**：`bios` 全為 `null`，`InstructorCard` 顯示既有「講師簡介尚未提供。」＋「佔位，待業主提供」 |
| C5 | 課堂實作成果截圖（學員或示範作品畫面，不含人臉與真實姓名） | H4（之後） | PNG／WebP，16:9，寬至少 1200px，每張 300 KB 內，2～4 張，附「可公開」確認 | — | **不顯示**（首頁不放 `<img>`；要放時另寫規格放寬） |
| C6 | 信任數字：學員人數、合作單位數、認證或獎項，每項附依據（統計截止日、算法、證明） | H7（之後） | 數字＋單位 | 每項 12 字內 | **不顯示**（Q4=A，本機與正式站都不放） |
| C7 | 合作單位（依企業／政府／學校／非營利分類）與公開授權 | H7（之後） | 名稱或 SVG／透明 PNG logo、高 64px 以上 | — | **不顯示**（Q4=A；名稱不能進 repo，日後要另寫「由部署設定帶入」的規格） |
| C8 | 學員回饋：原文、本人公開同意、要不要匿名署名 | H7（之後） | 文字 | 每則 60 字內 | **不顯示**（Q4=A） |
| C9 | 主辦單位地址、客服時間 | H10（既有欄位） | 文字 | 各 40 字內 | **佔位標記**：沿用 `OrganizerInfo` 既有佔位（`fixtures/seed/organizer.ts:8-9` 為 `null`）；名稱與信箱是既有示範值 |
| C10 | 近期開課日期、形式、名額或課程動態，並承諾定期更新 | 「近期開課」區（未建） | 每則：日期、標題、一句說明 | 每則 40 字內 | **不顯示**（Q5=A 首頁不做影片區或動態區；只有日後業主要加這一區才需要） |
| C11 | （選填）品牌色 | 全站 | 色碼 | — | **不顯示**為新色：維持現有紅色主色 |
| C12 | 講師真名、照片 | H6 | 照片 1:1、至少 400×400、JPG／WebP、200 KB 內 | — | **不顯示**（Q6=A 維持匿名；只有日後改成實名才需要，且要另寫規格） |

課程本身的正式價格、期限、分類、封面、適合對象，沿用課程頁既有佔位（`fixtures/catalog/courses.ts` 的 `placeholderFields`），不在首頁另外收。首頁 H3 卡片顯示的是既有示意價格。

### 6.1 上線後待業主提供（清單）

正式對外前，業主要提供或確認下列項目；本次全部沒有，畫面照上表呈現。

1. **要定稿（現在畫面是草稿）**：C1 首屏主標與說明、C2「適合誰」4 句、C3 常見問題 8 題的回答。
2. **要補內容（現在畫面是佔位標記）**：C4 講師 A、B 簡介（照固定格式）；C9 主辦單位地址與客服時間。
3. **有真實資料與依據才加（現在不顯示）**：C5 課堂成果截圖、C6 信任數字、C7 合作單位與授權、C8 學員回饋與本人同意。
4. **選填或日後才需要（現在不顯示）**：C10 近期開課／課程動態、C11 品牌色、C12 講師真名與照片（要先改匿名規則）。
5. **課程頁既有佔位**：正式價格、期限、分類、封面、適合對象（`placeholderFields`）。

## 7. 隱私與合規

### 7.1 匿名（G-12）

- 首頁講師只經 `instructorLabel(slot)` 取得「講師 A／B」（`lib/instructor.ts:17-20`）。首頁 `<main>` 內不得有 `<img>`（E2E 驗），所以不會出現真人照片。
- 新文案集中在 `lib/copy/home.ts`，不含人名、單位名、站名、個人信箱；講師簡介現在全是 `null`（單元測試驗）。業主日後提供的簡介也進同一檔，同樣被下列檢查掃到。信箱只用既有示範值（經 `getOrganizerInfo`，不寫死在首頁）。
- 會被以下檢查：`npm run guards` 的 `ci/anonymity-grep.mjs`（有禁用字串清單時以 `git grep` 掃已追蹤檔案，**也掃未追蹤檔案**，`:69-74`）；`e2e/anonymity.spec.ts:23-42` 對 `SHELL_PAGES`（含 `/` 與新增的 `/dev/shell`）的 HTML、RSC、title、alt、meta 比對。目前禁用字串清單是否已實跑以業主本機為準（未驗證）。
- Q6=A 已定案：本次不放真名與照片。（備註：日後若要改成實名，至少要改：`lib/instructor.ts`（姓名注入）、`ci/guard-build-env.mjs` 的 Production 條件 P5（必須匿名）與 P6（不得設業主姓名）及其測試 `ci/__tests__/guard-build-env.test.mjs`、`e2e/anonymity.spec.ts`、`spec.md` 決定 DQ-26／OD-13、`docs/plan/PROD_open_plan.md` §3.1；照片放進 `public/` 就等於公開給任何人下載。這是另一份規格，不在本次範圍。）

### 7.2 禁用字串與 lint

| 規則 | 首頁會不會碰到 | 怎麼避免 |
| --- | --- | --- |
| `proto/no-direct-time` | 首頁不需要時間 | 不寫 `Date`、不呼叫無參數 `toLocale*String()` |
| `proto/no-direct-storage` | 固定列不需要記狀態 | 不碰 `localStorage`／`sessionStorage` |
| `proto/no-small-text` | 可能 | 不用 `text-[13px]` 這類小於 15px 的寫法 |
| `proto/no-focus-offset-zero` | 可能 | 不用 `outline-offset-0`、`ring-inset` |
| `proto/no-external-fetch` | 不需要 | 不寫任何 `fetch` |
| `react-hooks`（`npm run lint` 為 `--max-warnings=0`） | 固定列用 `useEffect` | 依賴陣列照 §10 T2 寫死；`setVisible` 只在觀察器回呼裡呼叫 |
| `no-restricted-imports` | 會 | 頁面不 import `@/fixtures`、`@/lib/data/mock`；`components/domain/*` 不 import `components/prototype` |
| G-03 禁用套件、G-04 禁用環境變數 | 不加套件、不加變數 | 固定列只用瀏覽器內建 `IntersectionObserver` |
| 金流字樣 | 會 | 單元測試掃 `homeCopy` 不得含「信用卡、刷卡、線上付款、金流、分期、購物車、退款、退費」；按鈕只准「報名」「洽詢」字樣 |
| emoji | 會 | 單元測試掃 `homeCopy` 不得含 emoji |

退款：依 2026-10-18 業主決定（`spec.md:105`），退款說明只在結帳頁，所以首頁常見問題**不放退款／退費題**（webdesign 建議的 FAQ 有「退費」，本規格不採用，見 §12）。

### 7.3 影片與外部嵌入（YouTube）

- 嵌入 YouTube（含「隱私加強模式」網域）時，頁面一載入就會向 YouTube／Google 的網域要播放器程式與縮圖，按播放後還會寫入瀏覽器儲存、可能用於追蹤。這會：① 讓 G-05 測試失敗、違反 `AGENTS.md` 規則 4；② 讓每位訪客的瀏覽紀錄送到第三方；③ 與頁尾「不連真實服務」的說法矛盾。
- noindex 只管**我們的網站**不被搜尋引擎收錄；YouTube 上的影片本身是否公開、會不會被搜到，由 YouTube 那邊的設定決定，和我們的 noindex 無關。
- 所以首頁不嵌入、也不做影片區（Q5=A 定案）。課程頁本機示範影片（業主已同意公開，`docs/prod-open-notes.md:9`）不動。

### 7.4 noindex

三層一字不改：`next.config.ts:15-21`（`X-Robots-Tag: noindex, nofollow`）、`app/layout.tsx:41`（meta robots）、`app/robots.ts:4-6`（`Disallow: /`）。首頁 `metadata` **只准設 `title`**，不得設 `robots`、`openGraph`、`alternates`。既有 `e2e/noindex.spec.ts` 已涵蓋 `/`。webdesign 提到常見問題有助 SEO：在 noindex 期間沒有這個效果，本規格不為 SEO 做任何事。

## 8. 驗收標準（可勾選）

**範圍與守門**

- [ ] T7 的 commit 前：`git diff --name-only HEAD` 加上 `git status --short` 的新檔，只含 §10「可以動的檔案」清單，加上開工前就有的未追蹤檔（本規格、`docs/plan/refs/`、`docs/handoff/` 底下的交接資料夾）；T0 基準跑完就已出現的檔案變動（若有）照 §10 T0 記錄，不算施工範圍；克勞德第 3.2 輪產生的未追蹤 `ci/contrast/__pycache__/` 也不算（不 add、不刪，見 §10「續作說明」第 4 點）
- [ ] 沒有改動：`app/layout.tsx`、`app/globals.css`、`app/robots.ts`、`next.config.ts`、`styles/`、`ci/`、`eslint-rules/`、`eslint.config.mjs`、`playwright.config.ts`、`vitest.config.ts`、`.github/`、`package.json`、`package-lock.json`、`vercel.json`、`fixtures/`、`public/`、既有元件
- [ ] 既有測試只有 §10 T4-a 的「路徑換成 `/dev/shell`」與 T4-b 清單新增，其他一字未改；沒有新增 `skip`／`only`／retries／加長 timeout；`playwright.config.ts` 的 project 仍只有 `mobile-390`、`desktop-1280`
- [ ] 沒有新套件

**各區塊（375、390、1280 都有 E2E；對照表見 §9.2）**

- [ ] 畫面區塊順序：`home-hero`→`home-audience`→`home-courses`→`home-outcomes`→`home-steps`→`home-instructors`→`home-faq`→`home-contact`→`home-info`；只有一個 h1；沒有 `home-proof`
- [ ] H1：主按鈕「報名課程」（到 `/courses`）、次按鈕「單位或團體洽詢」（到 `#contact`）；主打課程卡連到 `/courses/academic-teaching-agent`；首屏沒有任何數字統計
- [ ] H2：4 句（草稿），沒有引號、沒有署名、沒有卡片框
- [ ] H3：2 張示範課程卡，每張有「線上影片課」與單元數；「看所有課程」
- [ ] H4：2 組學習重點，條數與各課 `highlights` 相同；各有「看完整課程大綱」連到 `#outline`
- [ ] H5：4 步驟文字與 `courseCopy.steps` 相同，有開通後說明與付款提醒
- [ ] H6：只出現「講師 A」「講師 B」，簡介顯示佔位標記；`<main>` 內沒有 `<img>`、`<video>`、`<iframe>`
- [ ] H8：8 題（草稿），題目照 §10 T1；沒有退款、退費字樣
- [ ] H9：固定深色帶；「報名課程」「單位或團體洽詢」（`mailto:` 示範信箱）
- [ ] H10：主辦單位資訊（地址、客服時間為佔位標記）
- [ ] §6 表中「不顯示」的 C5～C8、C10～C12 在畫面上沒有任何區塊或空框
- [ ] 登出後 `/?signedOut=1` 仍顯示「已登出這台裝置」
- [ ] 舊殼頁內容在 `/dev/shell` 完整可見，`/dev` 有連結

**手機與寬度**

- [ ] 375×667（案例 7、8，實測 `window.innerWidth === 375`）：不捲動就完整看得到 h1 與「報名課程」；沒有橫向捲動；H1、H9 按鈕上下排、寬 ≥ 340px、高 ≥ 48px；固定列剛進頁面不出現、捲過首屏出現（兩顆按鈕高 ≥ 48px）、捲到 H9 收起
- [ ] 390（`mobile-390` project 跑案例 1～6，實測 `window.innerWidth === 390`）：沒有橫向捲動，各區塊內容齊全
- [ ] 1280（`desktop-1280` project 跑案例 1～6，案例 9 實測 `window.innerWidth === 1280`）：沒有橫向捲動；固定列捲動後仍不出現
- [ ] 頁尾不被固定列遮住（截圖 `home-390-*`、`home-375-sticky-dark` 目視）
- [ ] 沒有新增動畫或轉場（單元測試掃描）
- [ ] 截圖 7 張由克勞德目視：`docs/screens/home-375-top-dark.png`、`home-375-top-light.png`、`home-375-sticky-dark.png`、`home-390-dark.png`、`home-390-light.png`、`home-1280-dark.png`、`home-1280-light.png`
- [ ] 業主用自己的手機看一次（深色、淺色各一次），特別確認固定列出現與收起的時機、iPhone 底部安全區（Playwright 測不到，交付時列給業主）

**匿名、noindex、金流、捏造**

- [ ] `npm run guards` 通過；G-12 結果只記「無命中／有命中／清單為空未比對」
- [ ] 本機 `/` 回應有 `x-robots-tag: noindex, nofollow`（既有 E2E 已涵蓋）
- [ ] 首頁文字沒有金流商名稱、信用卡、線上付款、購物車、退款、退費字樣；沒有 emoji
- [ ] 沒有任何數字、合作單位、學員評價、引言、講師經歷是捏造的（克勞德逐字比對 `lib/copy/home.ts` 與本規格 §10 T1）

**建置與測試（指令寫死在 §9.4）**

- [ ] T6 的 6 個指令（lint、typecheck、test、guards、build、e2e）每個 exit 0，REPORT 記下每個的 exit code 與通過／失敗數
- [ ] 和 T0 基準比：Vitest 通過 +8、E2E 通過 +18；守門測試（`node --test`）通過數與對比組數不變；E2E 略過數不增加；失敗數 0
- [ ] 深淺兩主題 axe 在 `/` 與 `/dev/shell` 都沒有 serious／critical（`e2e/a11y.spec.ts`）
- [ ] 克勞德驗收時另跑一次 `E2E_PORT=3190 npm run ci`，exit 0（`.claude/rules/testing-policy.md` 1-1）

**commit（§10 T7）**

- [ ] `git rev-list --count 96d4b56..HEAD` = 1；`git log -1 --format='%an <%ae>|%s'` = `Healon <126311604+Healon@users.noreply.github.com>|feat: 首頁 v1（依 HOME_plan.md）`
- [ ] `git show --name-only --format= HEAD` 恰好是 §10 T7 的 26 個路徑（不含 `docs/plan/refs/HOME_webdesign_advice.md`）；沒有任何 `docs/handoff/` 底下的檔案
- [ ] commit 之後沒有 push、沒有 PR、沒有切換分支（`git branch --show-current` = `phase/home-v1`；REPORT 的指令紀錄裡沒有任何推送或開 PR 的指令）

## 9. 測試計畫

### 9.1 新增單元測試（Vitest，共 8 項）

- `tests/unit/home-content.test.ts`（6 項）：行動按鈕文字寫死；適合誰 4 句、每句 30 字內、無引號；常見問題 8 題、題目順序寫死、無退款／退費；講師簡介全為 `null`；所有按鈕只含「報名」或「洽詢」；不含金流字樣、外部網址、emoji。
- `tests/unit/home-components.test.ts`（2 項）：`HomeSteps` 輸出 4 步與「第 1 步：」報讀文字、沒有進度狀態文字；首頁新檔原始碼沒有 `animate-`／`transition`／`@keyframes`。含 `next/link` 的 `HeroCourseCard`、`HomeStickyCta` 只在 E2E 驗。

### 9.2 新增 E2E（`e2e/home.spec.ts`，9 個案例 × 2 個既有 project = 18 次）

**375 的做法（已定案，寫死）**：在 `e2e/home.spec.ts` 用 `test.describe` ＋ `test.use({ viewport: { width: 375, height: 667 }, isMobile: true, hasTouch: true })` 包住案例 7、8；案例 9 用 `test.use({ viewport: { width: 1280, height: 800 }, isMobile: false, hasTouch: false })`。每個寬度案例開頭都斷言 `window.innerWidth` 等於設定值，證明真的在那個寬度跑。案例 1 斷言 `window.innerWidth` 等於所在 project 的寬度（390 或 1280）。

**為什麼不新增 `mobile-375` project**：新增 project 要改 `playwright.config.ts`（守門檔，testing-policy 1-6），而且會讓**所有既有 spec** 在 375 再跑一次（既有 E2E 約多一倍、CI 時間也多一倍），偏離「只動首頁」的範圍。用 `test.use` 只影響首頁的 3 個案例，既有 E2E 數一個都不變。

**副作用（照寫、不處理）**：`test.use` 會蓋過 project 的寬度設定，所以案例 7～9 在 `mobile-390` 與 `desktop-1280` 兩個 project 各跑一次，兩次設定完全相同、結果應相同；這是刻意保留的重複（不加 `skip`，因為加 `skip` 會讓略過數變多，算放寬）。

| # | 案例 | 跑在哪個寬度（實際 viewport） | 次數 |
| --- | --- | --- | --- |
| 1 | 區塊順序、h1、標題、該寬度不橫向捲動、`innerWidth` 等於 project 寬度 | 390（mobile-390）、1280（desktop-1280） | 2 |
| 2 | 首屏按鈕與主打課程卡；頁面沒有購買或付款按鈕 | 390、1280 | 2 |
| 3 | 適合誰、課程主打、學完帶走什麼 | 390、1280 | 2 |
| 4 | 匿名講師、沒有圖片影片、沒有社會證明區 | 390、1280 | 2 |
| 5 | 4 步驟與常見問題 8 題 | 390、1280 | 2 |
| 6 | 洽詢按鈕捲到 H9；聯絡資訊 | 390、1280 | 2 |
| 7 | **375×667 首屏**：`innerWidth`=375；h1 與主按鈕完整可見、不橫向捲動、按鈕滿版 ≥340px 與 ≥48px、固定列收起 | 375（兩個 project 都是 375） | 2 |
| 8 | **375 固定列**：`innerWidth`=375；捲過首屏出現、按鈕 48px 與連結、捲到 H9 收起 | 375（兩個 project 都是 375） | 2 |
| 9 | **1280 固定列**：`innerWidth`=1280；捲動後仍不出現 | 1280（兩個 project 都是 1280） | 2 |
| | **合計** | 375：4 次、390：6 次、1280：8 次 | **18** |

對既有測試數的影響：既有 E2E 案例數**不變**（T4-a 只換網址、T4-b 只在逐頁清單加一頁，§2.2）；E2E 通過數 = T0 ＋ 18；略過數 = T0。

### 9.3 修改既有測試（只換路徑）

見 §10 T4-a。另外 `e2e/helpers/session.ts` 的 `SHELL_PAGES`、`e2e/a11y.spec.ts` 的 `pages` 各加一個 `/dev/shell`，讓舊殼頁繼續被 G-05／G-06／G-08／G-11／G-12 檢查（不增加案例數，§2.2）。

### 9.4 要跑的指令（寫死；T0 與 T6 都照跑）

這 6 個指令就是 `package.json` 的 `ci` 腳本（`lint && typecheck && test && guards && build && e2e`）拆開來跑，好記下每一步的 exit code；6 個都 exit 0 等於 `npm run ci` exit 0。`<步驟>` 換成 `t0` 或 `t6`。**一定要在 `/workspace/proto-main` 下、整段貼進同一個 shell 執行**（環境變數只在括號內有效；前一個失敗也照樣往下跑，以便全部記錄）。**括號內這一套環境設定（`unset CLOUDFLARE_STREAM_API_TOKEN` ＋ `export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190`）適用於本卡 T0～T7 的每一個指令**，不只這 6 個；§10 每一步都已寫成帶這套設定的完整指令（見 §10「執行環境」）。不帶設定直接跑 `npm run typecheck`／`build`／`e2e`／`screens` 會被 G-01（缺少 `PROTOTYPE=1`）擋下。

```bash
cd /workspace/proto-main
S=<步驟>
( unset CLOUDFLARE_STREAM_API_TOKEN
  export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190
  npm run lint      > /tmp/home-$S-1-lint.log 2>&1;      echo "lint EXIT=$?"
  npm run typecheck > /tmp/home-$S-2-typecheck.log 2>&1; echo "typecheck EXIT=$?"
  npm test          > /tmp/home-$S-3-test.log 2>&1;      echo "test EXIT=$?"
  npm run guards    > /tmp/home-$S-4-guards.log 2>&1;    echo "guards EXIT=$?"
  npm run build     > /tmp/home-$S-5-build.log 2>&1;     echo "build EXIT=$?"
  npm run e2e       > /tmp/home-$S-6-e2e.log 2>&1;       echo "e2e EXIT=$?"
) | tee /tmp/home-$S-exit.txt
```

| # | 指令 | 內容 | REPORT 要抄的數字（附紀錄檔路徑與行號） |
| --- | --- | --- | --- |
| 1 | `npm run lint` | ESLint（含 `proto/*` 自訂規則，`--max-warnings=0`） | exit code；錯誤數、警告數（通過時兩者 0） |
| 2 | `npm run typecheck` | `next typegen` ＋ `tsc --noEmit` | exit code；錯誤數（通過時 0） |
| 3 | `npm test` | 單元測試：Vitest ＋ 守門測試 `node --test ci/__tests__/*.test.mjs` | exit code；Vitest 的測試檔數、通過、失敗；`node --test` 的 `# pass`、`# fail`、`# skipped` |
| 4 | `npm run guards` | G-03 套件、G-04 環境變數、建置守門、G-12 匿名掃描、G-10 對比 | exit code；G-12 結果（三種之一）；對比組數與非預期不通過數 |
| 5 | `npm run build` | `prebuild` 建置守門（`ci/guard-build-env.mjs`）＋ `next build` | exit code；建置是否完成（抄成功那一行） |
| 6 | `npm run e2e` | Playwright 全套，`mobile-390`＋`desktop-1280`，port 3190 | exit code；通過、失敗、略過、flaky 數；`e2e/home.spec.ts` 18 次的通過數 |

截圖（只在 T5 跑）：

```bash
cd /workspace/proto-main
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190
  SCREEN_SCOPE=home npm run screens ) > /tmp/home-t5-screens.log 2>&1; echo "screens EXIT=$?"
```

參考基準（以 T0 實跑為準）：PROD 階段最終 Vitest 426、守門測試 91、E2E 232 通過／4 略過、對比 198（`/workspace/ai-teaching-prototype/docs/handoff/PROD/REPORT.md:30-34`；該報告不在本 repo，且早於 `96d4b56`，未驗證）。預期：Vitest +8、E2E 通過 +18、守門測試與對比組數不變、略過數不變、失敗 0。

## 10. Coco 施工卡

**名稱**：`HOME`｜工作位置：`/workspace/proto-main`｜分支：`phase/home-v1`（不切換、不新建）｜交接資料夾：`/workspace/proto-main/docs/handoff/home-build-1115-0501-5922/`

- 施工紀錄寫 `/workspace/proto-main/docs/handoff/home-build-1115-0501-5922/REPORT.md`（格式見本卡「REPORT」）。
- 停下時寫 `/workspace/proto-main/docs/handoff/home-build-1115-0501-5922/STOP.json`，格式依 `docs/handoff/README.md`：`{"type":"owner","detail":"…"}` 或 `{"type":"spec","detail":"…"}`；正常完成**不要**建立。
- 這兩個檔案與交接資料夾裡的其他檔案**都不 commit**。

### 執行環境（T0～T7 每個指令一律適用，第 3.1 輪新增）

本卡**每一個**指令（npm、npx、git 都算）都用下面這個樣板執行：先 `cd /workspace/proto-main`，指令包在括號（子 shell）裡、前面帶同一套環境設定，與 §9.4 T0 完全相同。環境設定只在括號內有效，所以**每一行都要完整帶上**，不能只在第一行設定一次。

```bash
cd /workspace/proto-main
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; <指令> ) > <紀錄檔> 2>&1; echo "EXIT=$?"
```

- 下面 T1～T7 已經把每個指令照這個樣板寫好，**整行照抄即可，不要改寫、不要拿掉環境設定、不要另加其他環境變數**（尤其不得自行設定 `PROTO_FORBIDDEN_STRINGS`）。
- `unset` 只清掉 G-04 禁用的變數名稱，不讀、不印它的值；不執行 `env`、`printenv`、`set`。
- `echo "EXIT=$?"` 印出的就是括號內最後一個指令的 exit code，照抄進 REPORT。
- git 的檢查指令不寫紀錄檔，直接看輸出（樣板裡的 `> <紀錄檔> 2>&1` 省略），其他相同。

### 續作說明（第 3.2 輪；2026-11-15 第 2 次施工在 T4 停下之後）

前兩次施工的紀錄：第 1 次 `docs/handoff/home-build-1115-0501-5922/REPORT_run1.md`（停工檔 `stop_1.json`，在 T2 停下，第 3.1 輪已修）；第 2 次 `REPORT_run2.md`（停工檔 `stop_2.json`，在 T4 停下，就是本輪要修的問題）。

1. **已完成、不重做**（不要重寫、不要覆蓋；只有第 2 點那一個 class 要改）：
   - T0：開工檢查與 §9.4 的 6 個基準指令都 exit 0（`/tmp/home-t0-exit.txt:1-6`）。基準數字沿用 REPORT_run1：Vitest 21 檔／426 通過、守門測試 91 通過／0 失敗／0 略過、E2E 232 通過／4 略過、對比 198 組／非預期不通過 0。**T0 不重跑**。
   - T1（exit 0）：`lib/copy/home.ts`、`tests/unit/home-content.test.ts`，6 個案例通過，lint 0 錯 0 警告。
   - T2（exit 0）：`components/domain/HeroCourseCard.tsx`、`components/domain/HomeSteps.tsx`、`components/domain/HomeStickyCta.tsx`、`tests/unit/home-components.test.ts`；typecheck 以 `/tmp/home-t2-tsc-run2.log` 為準。
   - T3（exit 0）：`app/dev/shell/page.tsx`（新增）、`app/dev/page.tsx`、`app/(public)/page.tsx`（修改）；lint `/tmp/home-t3-lint.log`、typecheck `/tmp/home-t3-tsc.log`、`home-components.test.ts` 2 個案例都過（`/tmp/home-t3-unit.log:5-6`）。
   - T4 的改檔已完成：T4-a／T4-b 改了 `e2e/shell.spec.ts`、`e2e/anonymity.spec.ts`、`e2e/no-network.spec.ts`、`e2e/course.spec.ts`、`e2e/helpers/session.ts`、`e2e/a11y.spec.ts`，共 8 行（`/tmp/home-t4-diff.log`），T4-c 新增 `e2e/home.spec.ts`。第 2 次的 T4 build exit 0，但 E2E 兩次都 exit 1：84 通過、2 失敗、4 略過；`home.spec.ts` 18/18 通過，失敗的只有兩個 project 的「axe：light 主題殼頁」。這些測試檔**都不改**。
   - T5～T7 都還沒做。
2. **續作的第一件事：只改 `components/domain/HeroCourseCard.tsx` 第 20 行的一個 class**，把 `bg-surface` 換成 `bg-input`，那一行的其他字、檔案其他行一字不動。改完後整檔要和 §10 T2 的 `HeroCourseCard.tsx` code block 完全一樣。
   - 改前第 20 行：`    <div data-testid="hero-course" className="mt-8 max-w-content rounded-lg border border-line bg-surface p-4">`
   - 改後第 20 行：`    <div data-testid="hero-course" className="mt-8 max-w-content rounded-lg border border-line bg-input p-4">`
   - 改完執行 `grep -n "bg-" components/domain/HeroCourseCard.tsx`，輸出必須只有一行，而且是上面的「改後第 20 行」（行首帶 `20:`）。不符 → `STOP.json`（`type: spec`）。
   - 不准改 `styles/tokens.css`、`styles/theme.css`、`ci/contrast/`、`e2e/a11y.spec.ts` 的斷言或任何守門，也不准改其他元件或頁面的 class 來「湊」通過。
3. **接著從 T4 的「第 3 次施工（續作）從這裡開始」那 5 行開始**（lint → vitest → build → E2E → git diff，紀錄檔都帶 `-run3`），然後照順序做 T5、T6、T7。T6 會在同一套環境下把 6 個指令全部重跑一次。
4. 開始續作前（改檔之前），先確認工作樹沒變，結果抄進 REPORT 的續作段：

```bash
cd /workspace/proto-main
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; git branch --show-current; git rev-parse --short HEAD; git status --short; git diff --cached --name-only ); echo "EXIT=$?"
```

   必須是：`phase/home-v1`、`96d4b56`；`git status --short` 是第 2 次停工時（`/tmp/home-run2-status.log`）的 20 行，**再加上 1 行 `?? ci/contrast/__pycache__/`**，共 21 行。這一行是克勞德第 3.2 輪用 Python 載入 `ci/contrast/contrast.py` 計算對比時自動產生的（`ci/contrast/__pycache__/contrast.cpython-313.pyc`），不是 Coco 的產物：**不 add、不 commit、不刪**，在 REPORT 記一句就好，也不算超出範圍；要不要刪由業主決定。其餘 20 行：8 個 ` M`（`app/(public)/page.tsx`、`app/dev/page.tsx`、`e2e/a11y.spec.ts`、`e2e/anonymity.spec.ts`、`e2e/course.spec.ts`、`e2e/helpers/session.ts`、`e2e/no-network.spec.ts`、`e2e/shell.spec.ts`），以及 12 個 `??`（`app/dev/shell/`、`components/domain/HeroCourseCard.tsx`、`components/domain/HomeSteps.tsx`、`components/domain/HomeStickyCta.tsx`、`docs/handoff/home-build-1115-0501-5922/`、`docs/handoff/home-plan-1115-0133-c0cb/`、`docs/plan/HOME_plan.md`、`docs/plan/refs/`、`e2e/home.spec.ts`、`lib/copy/home.ts`、`tests/unit/home-components.test.ts`、`tests/unit/home-content.test.ts`）；`git diff --cached --name-only` 沒有輸出。不符 → `STOP.json`（`type: owner`）。
5. REPORT：**接著寫在** `docs/handoff/home-build-1115-0501-5922/REPORT.md` 的最後面，新增一段「## 續作（第 3 次施工）」；前面的內容保留不改。`REPORT_run1.md`、`REPORT_run2.md`、`stop_1.json`、`stop_2.json` 都不動。REPORT 裡寫一句：「`HeroCourseCard.tsx` 第 20 行 `bg-surface`→`bg-input` 是依規格第 3.2 輪修改，不是 Coco 的偏離」。
6. 紀錄檔：T4 續作一律用 `-run3` 新檔名，不覆蓋第 2 次的 `/tmp/home-t4-build.log`、`/tmp/home-t4-e2e.log`、`/tmp/home-t4-e2e-run2.log`、`/tmp/home-t4-diff.log`（停工證據）。T5、T6、T7 還沒跑過，照原卡的檔名。
7. T7 依本次派工指示**不 add** `docs/plan/refs/HOME_webdesign_advice.md`，仍是 26 個路徑（`components/domain/HeroCourseCard.tsx` 本來就在清單內，不必增減）；這不是 Coco 的偏離，REPORT 照實記一句即可。
8. 預期數字不變：T6 對 T0 的差值仍是 Vitest +8、E2E 通過 +18、守門測試、對比組數（198）、略過數都不變、失敗 0。這次只換一個已存在的 class，G-10 不新增組合。

**前提（已滿足）**：業主 2026-11-15 約 05:00 回覆 §11，Q1～Q8 全部選 A（★），並授權本卡施工與 T7 的一次本機 commit。下面每一步都已照這些答案寫死，Coco 照做即可，不得自行改編。

**開工前必讀**：`AGENTS.md`、本規格 §2～§9、`node_modules/next/dist/docs/` 中 App Router 頁面、`metadata`、`Link`、Client Component 的指南、本卡提到的每個既有檔案。

**本卡可以動的檔案（只有這些）**

| 新增 | 修改 |
| --- | --- |
| `lib/copy/home.ts` | `app/(public)/page.tsx`（整檔改寫） |
| `components/domain/HeroCourseCard.tsx` | `app/dev/page.tsx`（加一個工具連結） |
| `components/domain/HomeSteps.tsx` | `e2e/helpers/session.ts`（`SHELL_PAGES` 加一項） |
| `components/domain/HomeStickyCta.tsx` | `e2e/a11y.spec.ts`（`pages` 加一項） |
| `app/dev/shell/page.tsx` | `e2e/shell.spec.ts`、`e2e/anonymity.spec.ts`、`e2e/no-network.spec.ts`、`e2e/course.spec.ts`（只換路徑，見 T4-a） |
| `tests/unit/home-content.test.ts`、`tests/unit/home-components.test.ts` | `scripts/screens.mjs`（見 T5） |
| `e2e/home.spec.ts` | |
| `docs/home-notes.md` | |
| `docs/screens/home-375-top-dark.png`、`home-375-top-light.png`、`home-375-sticky-dark.png`、`home-390-dark.png`、`home-390-light.png`、`home-1280-dark.png`、`home-1280-light.png` | |

另外**只 commit、不修改**（開工前就存在的未追蹤檔，T7 一起加入）：`docs/plan/HOME_plan.md`（本規格）。`docs/plan/refs/HOME_webdesign_advice.md` 依本次派工指示**不 commit**、維持未追蹤（第 3.1 輪，見檔頭「參考站」那一條）。可以寫入但**不 commit**：`docs/handoff/home-build-1115-0501-5922/REPORT.md`、必要時 `STOP.json`。

### T0 開工與基準（不改檔）

- 做（結果全部抄進 REPORT）：
  - `git branch --show-current`（必須是 `phase/home-v1`）
  - `git rev-parse --short HEAD`（必須是 `96d4b56`）
  - `git status --short | grep -v '^??'`（必須沒有輸出）
  - `git config user.name`（必須是 `Healon`）、`git config user.email`（必須是 `126311604+Healon@users.noreply.github.com`）
  - 任何一項不符 → 寫 `STOP.json`（`type: owner`）。**不切換分支、不開新分支、不改 git config。**
- 跑 §9.4 的 6 個指令（`S=t0`）。
- 跑完再做一次 `git status --short | grep -v '^??'`，結果抄進 REPORT。若有輸出（例如建置工具自動改了已追蹤檔），**不還原、不 commit**，在 REPORT 記為「T0 基準產生的變動」，繼續施工。
- 完成條件：6 個指令都 exit 0；把每個指令的 exit code 與 §9.4 表格要求的數字抄進 REPORT，附紀錄檔路徑與行號。任何一個不是 exit 0 → `STOP.json`（`type: owner`）。

### T1 文案檔 `lib/copy/home.ts`（新增，內容一字照抄）

```ts
// 首頁文案（docs/plan/HOME_plan.md）。null = 待業主提供，畫面顯示 PlaceholderTag，不得填任何數字、名稱或經歷。
// 金流字樣、退款／退費說明、人名、單位名、外部網址、emoji 都不得出現在本檔（tests/unit/home-content.test.ts）。
import type { InstructorSlot } from "@/lib/data/types";

export interface HomeCopy {
  metaTitle: string;
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    featuredLabel: string;
    featuredLink: string;
  };
  audience: { title: string; items: string[] };
  courses: { title: string; lead: string; format: string; more: string };
  outcomes: { title: string; lead: string; outlineLink: string };
  steps: { title: string; label: string; afterNote: string };
  instructors: { title: string; badge: string; note: string; bios: Record<InstructorSlot, string | null> };
  faq: { title: string; items: Array<{ q: string; a: string }> };
  contact: { title: string; lead: string; primaryCta: string; secondaryCta: string };
  info: { label: string };
  sticky: { label: string; primaryCta: string; secondaryCta: string };
}

export const homeCopy: HomeCopy = {
  metaTitle: "首頁",
  hero: {
    eyebrow: "給一般成人的 AI 實作課",
    title: "跟著做，把 AI 用進你的工作與教學",
    lead: "不需寫程式，會基本電腦操作就能開始，一步一步做出自己的成果。",
    primaryCta: "報名課程",
    secondaryCta: "單位或團體洽詢",
    featuredLabel: "主打課程（示範）",
    featuredLink: "看課程內容",
  },
  audience: {
    title: "適合這樣的你",
    items: [
      "聽說 AI 很好用，打開之後卻不知道該問什麼。",
      "AI 給的答案看起來很像樣，但不確定哪裡可以相信。",
      "網路教學很多，看完還是不知道怎麼用在自己的工作上。",
      "想整理資料、寫文件或備課，每次都花太多時間。",
    ],
  },
  courses: {
    title: "課程",
    lead: "示範資料：課程內容皆為示意，不是正式開課資訊。",
    format: "線上影片課",
    more: "看所有課程",
  },
  outcomes: {
    title: "學完帶走什麼",
    lead: "各課程的學習重點（示範資料），完整單元列在課程大綱。",
    outlineLink: "看完整課程大綱",
  },
  steps: {
    title: "課程怎麼進行",
    label: "報名到開始上課 4 步驟",
    afterNote: "開通後，到「我的學習」依觀看期限隨時上課。",
  },
  instructors: {
    title: "講師",
    badge: "示意內容",
    note: "講師預設匿名，不放姓名、照片與任職單位；介紹只寫教學年資、專長與經歷類別。",
    bios: { A: null, B: null },
  },
  faq: {
    title: "常見問題",
    items: [
      {
        q: "怎麼報名？",
        a: "在課程頁按「立即購買」，填寫手機號碼並勾選同意條款後建立訂單。收款帳號會在訂單頁顯示。",
      },
      {
        q: "要怎麼付款？",
        a: "付款方式為銀行轉帳。建立訂單後請在 7 天內轉帳，並在訂單頁上傳轉帳截圖、填寫您轉出帳號的後五碼。逾期未回報，訂單會自動失效，不會收費。",
      },
      {
        q: "付款後多久可以開始上課？",
        a: "管理員核對轉帳無誤後就會開通，並寄信通知您。",
      },
      {
        q: "可以開發票嗎？",
        a: "可以。核款後由主辦單位人工開立電子發票，並寄到您的通知信箱；需要統編與抬頭，請在確認購買頁填寫。",
      },
      {
        q: "需要會寫程式嗎？",
        a: "不需要。會基本電腦操作就能開始；各課程要準備的帳號或工具，寫在課程頁的「適合對象」。",
      },
      {
        q: "是線上課還是實體課？",
        a: "目前提供的是線上影片課程。開通後在「我的學習」觀看，不需要到現場。",
      },
      {
        q: "課程費用是多少？",
        a: "各課程的價格寫在課程頁與確認購買頁；目前顯示的是示意價格。",
      },
      {
        q: "單位或團體可以洽詢嗎？",
        a: "可以。請按本頁下方的「單位或團體洽詢」來信，說明單位類型、人數與需求。",
      },
    ],
  },
  contact: {
    title: "準備好開始了嗎？",
    lead: "個人學習可以直接報名；單位或團體想了解課程安排，歡迎來信洽詢。",
    primaryCta: "報名課程",
    secondaryCta: "單位或團體洽詢",
  },
  info: { label: "聯絡資訊" },
  sticky: { label: "快速報名與洽詢", primaryCta: "報名課程", secondaryCta: "洽詢" },
};
```

- 單元測試 `tests/unit/home-content.test.ts`（新增，照抄）：

```ts
import { describe, expect, it } from "vitest";
import { homeCopy } from "@/lib/copy/home";

const BANNED = ["信用卡", "刷卡", "線上付款", "金流", "分期", "購物車", "退款", "退費"];
const all = JSON.stringify(homeCopy);

describe("首頁文案（HOME_plan §10 T1）", () => {
  it("行動按鈕：主為報名課程、次為單位或團體洽詢；固定列為報名課程與洽詢", () => {
    expect([homeCopy.hero.primaryCta, homeCopy.hero.secondaryCta]).toEqual(["報名課程", "單位或團體洽詢"]);
    expect([homeCopy.contact.primaryCta, homeCopy.contact.secondaryCta]).toEqual(["報名課程", "單位或團體洽詢"]);
    expect([homeCopy.sticky.primaryCta, homeCopy.sticky.secondaryCta]).toEqual(["報名課程", "洽詢"]);
  });
  it("適合誰 4 句，每句 30 字內、不用引號", () => {
    expect(homeCopy.audience.items).toHaveLength(4);
    for (const p of homeCopy.audience.items) {
      expect(p.length).toBeLessThanOrEqual(30);
      expect(p).not.toMatch(/[「」『』"“”]/);
    }
  });
  it("常見問題 8 題，題目與順序固定，不放退款／退費題", () => {
    expect(homeCopy.faq.items.map((i) => i.q)).toEqual([
      "怎麼報名？",
      "要怎麼付款？",
      "付款後多久可以開始上課？",
      "可以開發票嗎？",
      "需要會寫程式嗎？",
      "是線上課還是實體課？",
      "課程費用是多少？",
      "單位或團體可以洽詢嗎？",
    ]);
  });
  it("講師簡介全部待業主提供（不得自行填年資或經歷）", () => {
    expect(homeCopy.instructors.bios).toEqual({ A: null, B: null });
  });
  it("所有行動按鈕只有報名或洽詢", () => {
    const labels = [homeCopy.hero, homeCopy.contact, homeCopy.sticky].flatMap((x) => [x.primaryCta, x.secondaryCta]);
    for (const label of labels) expect(label).toMatch(/報名|洽詢/);
  });
  it("不含金流字樣、外部網址與 emoji", () => {
    for (const w of BANNED) expect(all, w).not.toContain(w);
    expect(all).not.toMatch(/https?:|www\./);
    expect(all).not.toMatch(/\p{Extended_Pictographic}/u);
  });
});
```

- 指令（逐行照抄；續作時 T1 已完成，不必重跑）：

```bash
cd /workspace/proto-main
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; npx vitest run tests/unit/home-content.test.ts ) > /tmp/home-t1.log 2>&1; echo "EXIT=$?"
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; npm run lint ) > /tmp/home-t1-lint.log 2>&1; echo "EXIT=$?"
```

- 完成條件：兩者 exit 0，6 個案例通過。

### T2 元件（新增 3 檔，照抄；都只吃 props，不 import `components/prototype`、`@/fixtures`、`@/lib/data/mock`）

`components/domain/HeroCourseCard.tsx`（第 3.2 輪：底色由 `bg-surface` 改成 `bg-input`，只改這一個 class，理由見 §4.5「對比」列；這張卡只放在 `fixed-dark` 首屏裡）：

```tsx
import Link from "next/link";

/** 首屏主打課程卡：文字卡，不放圖片。純展示、只吃 props。 */
export function HeroCourseCard({
  label,
  title,
  subtitle,
  facts,
  href,
  linkLabel,
}: {
  label: string;
  title: string;
  subtitle: string;
  facts: string;
  href: string;
  linkLabel: string;
}) {
  return (
    <div data-testid="hero-course" className="mt-8 max-w-content rounded-lg border border-line bg-input p-4">
      <p className="text-xs text-fg-muted">{label}</p>
      <p className="mt-1 text-lg font-bold text-fg-strong">{title}</p>
      <p>{subtitle}</p>
      <p className="mt-1 text-sm text-fg-muted">{facts}</p>
      <Link href={href} data-testid="hero-course-link" className="mt-2 inline-flex min-h-tap items-center font-bold">
        {linkLabel}
      </Link>
    </div>
  );
}
```

`components/domain/HomeSteps.tsx`：

```tsx
/** 首頁報名流程：只說明順序，不表示目前進度（與 PurchaseSteps 不同，不輸出狀態文字）。純展示、只吃 props。 */
export function HomeSteps({ label, steps }: { label: string; steps: ReadonlyArray<{ title: string; detail: string }> }) {
  return (
    <ol aria-label={label} data-testid="home-steps-list" className="grid gap-3 md:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.title} className="flex gap-3 rounded-lg border border-line-subtle bg-surface p-4">
          <span aria-hidden className="grid size-9 flex-none place-items-center rounded-full bg-cta font-bold text-on-cta">
            {i + 1}
          </span>
          <span className="flex flex-col">
            <span className="font-bold text-fg-strong">
              <span className="sr-only">第 {i + 1} 步：</span>
              {s.title}
            </span>
            <span className="text-sm text-fg-muted">{s.detail}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
```

`components/domain/HomeStickyCta.tsx`：

```tsx
"use client";

import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { cx } from "@/components/ui/cx";

interface StickyAction {
  href: string;
  text: string;
}

/**
 * 首頁手機底部固定行動列（列高 76px、按鈕 48px）：watchIds 指定的區塊都不在畫面內時才出現；md 以上不顯示。
 * 沒有動畫。data-mobile-purchase-bar 沿用 app/globals.css 的手機底部留白規則。只吃 props。
 */
export function HomeStickyCta({
  label,
  primary,
  secondary,
  watchIds,
}: {
  label: string;
  primary: StickyAction;
  secondary: StickyAction;
  watchIds: string[];
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const targets = watchIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (targets.length === 0) return;
    const inView = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) inView.add(entry.target);
        else inView.delete(entry.target);
      }
      setVisible(inView.size === 0);
    });
    for (const t of targets) observer.observe(t);
    return () => observer.disconnect();
  }, [watchIds]);

  return (
    <div
      role="region"
      aria-label={label}
      data-testid="home-sticky-cta"
      data-mobile-purchase-bar
      className={cx(
        "fixed inset-x-0 bottom-0 z-40 h-mobile-cta items-center gap-3 border-t border-line bg-sticky px-4 pb-[env(safe-area-inset-bottom)] md:hidden",
        visible ? "flex" : "hidden",
      )}
    >
      <ButtonLink href={primary.href} className="flex-1" data-testid="sticky-enroll">
        {primary.text}
      </ButtonLink>
      <ButtonLink href={secondary.href} variant="secondary" className="flex-1" data-testid="sticky-contact">
        {secondary.text}
      </ButtonLink>
    </div>
  );
}
```

- 單元測試 `tests/unit/home-components.test.ts`（新增，照抄）：

```ts
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { HomeSteps } from "@/components/domain/HomeSteps";
import { courseCopy } from "@/lib/copy";

it("HomeSteps：4 步驟、有報讀序號、沒有進度狀態文字", () => {
  const html = renderToStaticMarkup(createElement(HomeSteps, { label: "報名到開始上課 4 步驟", steps: courseCopy.steps }));
  expect(html.match(/<li/g)).toHaveLength(4);
  expect(html).toContain("第 1 步：");
  expect(html).not.toMatch(/目前步驟|已完成|未到/);
});

it("首頁新檔沒有新增動畫或轉場（動效只留既有 FAQ 展開）", () => {
  for (const f of [
    "app/(public)/page.tsx",
    "components/domain/HeroCourseCard.tsx",
    "components/domain/HomeSteps.tsx",
    "components/domain/HomeStickyCta.tsx",
  ]) {
    expect(readFileSync(f, "utf8"), f).not.toMatch(/animate-|transition|@keyframes/);
  }
});
```

- 注意：第 2 個案例會讀 `app/(public)/page.tsx`，T3 完成前它會掃到舊殼頁。T2 只跑第 1 個案例（`-t` 是指令列篩選，不是在測試檔加 `only`）；第 2 個案例在 T3 後跑。
- 指令（逐行照抄）：

```bash
cd /workspace/proto-main
# 第 1 次施工已 exit 0，續作不必重跑這兩行：
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; npx vitest run tests/unit/home-components.test.ts -t "HomeSteps" ) > /tmp/home-t2.log 2>&1; echo "EXIT=$?"
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; npm run lint ) > /tmp/home-t2-lint.log 2>&1; echo "EXIT=$?"
# 第 2 次施工從這裡開始（新紀錄檔名，不覆蓋第 1 次的 /tmp/home-t2-tsc.log）；已 exit 0，第 3 次施工不必重跑：
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; npm run typecheck ) > /tmp/home-t2-tsc-run2.log 2>&1; echo "EXIT=$?"
```

- 完成條件：三者 exit 0（typecheck 以 `/tmp/home-t2-tsc-run2.log` 為準），`HomeSteps` 案例通過。typecheck 若因照抄的程式碼型別錯誤而失敗 → `STOP.json`（`type: spec`），不要自行改寫。

### T3 頁面組裝

**T3-a 舊殼頁搬家** `app/dev/shell/page.tsx`（新增）：把目前 `app/(public)/page.tsx` 整檔複製過去，只做這 4 處修改，其他一字不改：

1. 刪除 `import { Alert } from "@/components/ui/Alert";`，並把 `import { authCopy, instructorModeLabels } from "@/lib/copy";` 改成 `import { instructorModeLabels } from "@/lib/copy";`
2. 函式簽名改成 `export default function DevShellPage() {`（不再是 async、不收 `searchParams`）
3. 刪除 `const signedOut = (await searchParams).signedOut === "1";` 這一行
4. 刪除登出提示那一行（原 `:40`，以 `{signedOut ? <div role="status" data-testid="signed-out-notice">` 開頭）

**T3-b `/dev` 加連結** `app/dev/page.tsx`：`tools` 陣列最前面加一項 `{ href: "/dev/shell", name: "PM0 樣式殼頁", when: "PM0" },`，其他不改。

**T3-c 新首頁** `app/(public)/page.tsx`（整檔改寫，照抄）：

```tsx
// 首頁（docs/plan/HOME_plan.md）。資料只經 getRepos(ctx)；文案在 lib/copy/home.ts。
// 舊 PM0 樣式殼頁已搬到 /dev/shell。metadata 只准設 title（noindex 由 layout 統一處理）。
// H7 合作單位／學員回饋／數字：沒有真實資料，本次不放（HOME_plan Q4）。
import type { Metadata } from "next";
import { Check } from "lucide-react";
import Link from "next/link";
import { CourseCard } from "@/components/domain/CourseCard";
import { Faq } from "@/components/domain/Faq";
import { HeroCourseCard } from "@/components/domain/HeroCourseCard";
import { HomeStickyCta } from "@/components/domain/HomeStickyCta";
import { HomeSteps } from "@/components/domain/HomeSteps";
import { InstructorCard } from "@/components/domain/InstructorCard";
import { OrganizerInfo } from "@/components/domain/OrganizerInfo";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink, buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { getRequestCtx } from "@/lib/auth-proto";
import { authCopy, courseCopy } from "@/lib/copy";
import { homeCopy } from "@/lib/copy/home";
import { getRepos } from "@/lib/data/get-repos";
import { formatNtd } from "@/lib/format";
import { instructorLabel } from "@/lib/instructor";

export const metadata: Metadata = { title: homeCopy.metaTitle };

export default async function HomePage({ searchParams }: { searchParams: Promise<{ signedOut?: string | string[] }> }) {
  const signedOut = (await searchParams).signedOut === "1";
  const ctx = await getRequestCtx();
  const repos = getRepos(ctx);
  const courses = await repos.catalog.listCourses(ctx);
  const cards = await Promise.all(
    courses.map(async (c) => {
      const lessons = await repos.catalog.listLessons(ctx, c.id);
      const minutes = lessons.reduce((n, l) => n + (l.plannedMinutes ?? 0), 0);
      const facts = [
        homeCopy.courses.format,
        `${lessons.length} 個單元`,
        minutes > 0 ? `示意總長約 ${minutes} 分鐘` : null,
        c.durationDays ? `可觀看 ${c.durationDays} 天` : "永久觀看",
      ]
        .filter(Boolean)
        .join("｜");
      return { c, facts };
    }),
  );
  const featured = cards[0] ?? null;
  const slots = [...new Set(courses.flatMap((c) => c.instructors))].sort();
  const organizer = await repos.settings.getOrganizerInfo(ctx);

  return (
    <>
      <section
        id="home-hero"
        aria-labelledby="home-title"
        data-testid="home-hero"
        className="fixed-dark border-b border-line-subtle bg-[radial-gradient(60%_90%_at_82%_40%,rgba(227,38,82,.38),transparent_70%),linear-gradient(180deg,#0B0C0D,#000)]"
      >
        <Container className="py-8 md:py-16">
          {signedOut ? (
            <div role="status" data-testid="signed-out-notice" className="mb-4">
              <Alert tone="success">{authCopy.signout.done}</Alert>
            </div>
          ) : null}
          <p className="inline-flex min-h-8 items-center rounded-pill border border-line bg-input px-3.5 text-sm">
            {homeCopy.hero.eyebrow}
          </p>
          <h1 id="home-title" className="mt-4 mb-3 text-2xl font-bold text-fg-strong md:text-4xl">
            {homeCopy.hero.title}
          </h1>
          <p className="max-w-measure md:text-lg">{homeCopy.hero.lead}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/courses" className="w-full sm:w-auto" data-testid="hero-enroll">
              {homeCopy.hero.primaryCta}
            </ButtonLink>
            <ButtonLink href="#contact" variant="secondary" className="w-full sm:w-auto" data-testid="hero-contact">
              {homeCopy.hero.secondaryCta}
            </ButtonLink>
          </div>
          {featured ? (
            <HeroCourseCard
              label={homeCopy.hero.featuredLabel}
              title={featured.c.title}
              subtitle={featured.c.subtitle}
              facts={featured.facts}
              href={`/courses/${featured.c.slug}`}
              linkLabel={homeCopy.hero.featuredLink}
            />
          ) : null}
        </Container>
      </section>

      <Container className="flex flex-col gap-16 py-16 md:gap-24 md:py-24">
        <section aria-labelledby="audience-title" data-testid="home-audience" className="max-w-content">
          <SectionTitle id="audience-title">{homeCopy.audience.title}</SectionTitle>
          <ul className="flex list-disc flex-col gap-3 pl-6 text-lg text-fg-strong">
            {homeCopy.audience.items.map((p) => (
              <li key={p} data-testid="audience-item">
                {p}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="courses-title" data-testid="home-courses">
          <SectionTitle id="courses-title">{homeCopy.courses.title}</SectionTitle>
          <p className="mb-6 text-fg-muted">{homeCopy.courses.lead}</p>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map(({ c, facts }) => (
              <CourseCard
                key={c.id}
                href={`/courses/${c.slug}`}
                title={c.title}
                subtitle={c.subtitle}
                meta={facts}
                priceText={formatNtd(c.price)}
                hasTrailer={c.trailer !== null}
              />
            ))}
          </ul>
          <Link href="/courses" className="mt-4 inline-flex min-h-tap items-center font-bold" data-testid="home-courses-more">
            {homeCopy.courses.more}
          </Link>
        </section>

        <section aria-labelledby="outcomes-title" data-testid="home-outcomes">
          <SectionTitle id="outcomes-title">{homeCopy.outcomes.title}</SectionTitle>
          <p className="mb-6 text-fg-muted">{homeCopy.outcomes.lead}</p>
          <div className="grid gap-10 md:grid-cols-2">
            {courses.map((c) => (
              <div key={c.id} data-testid="outcome-group">
                <h3 className="mb-3 text-lg font-bold text-fg-strong">{c.title}</h3>
                <ul className="flex flex-col gap-2">
                  {c.highlights.map((h) => (
                    <li key={h} data-testid="outcome-item" className="flex gap-2">
                      <Check aria-hidden size={20} className="mt-1 flex-none text-accent" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/courses/${c.slug}#outline`}
                  data-testid="outcome-outline"
                  className="mt-3 inline-flex min-h-tap items-center font-bold"
                >
                  {homeCopy.outcomes.outlineLink}
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="steps-title" data-testid="home-steps">
          <SectionTitle id="steps-title">{homeCopy.steps.title}</SectionTitle>
          <HomeSteps label={homeCopy.steps.label} steps={courseCopy.steps} />
          <p className="mt-4 max-w-content">{homeCopy.steps.afterNote}</p>
          <p className="mt-2 max-w-content text-sm text-fg-muted">{courseCopy.paymentNotice}</p>
        </section>

        <section aria-labelledby="instructors-title" data-testid="home-instructors">
          <SectionTitle id="instructors-title">{homeCopy.instructors.title}</SectionTitle>
          <p className="mb-4 flex flex-wrap items-center gap-2">
            <Badge tone="warning">{homeCopy.instructors.badge}</Badge>
            <span className="text-sm text-fg-muted">{homeCopy.instructors.note}</span>
          </p>
          <ul className="grid gap-3 md:grid-cols-2">
            {slots.map((slot) => (
              <InstructorCard key={slot} name={instructorLabel(slot)} bio={homeCopy.instructors.bios[slot]} />
            ))}
          </ul>
        </section>

        <section aria-labelledby="faq-title" data-testid="home-faq" className="max-w-content">
          <SectionTitle id="faq-title">{homeCopy.faq.title}</SectionTitle>
          <Faq items={homeCopy.faq.items} />
        </section>
      </Container>

      <section
        id="contact"
        aria-labelledby="contact-title"
        data-testid="home-contact"
        className="fixed-dark scroll-mt-24 border-y border-line-subtle bg-[linear-gradient(180deg,#0B0C0D,#000)]"
      >
        <Container className="py-16 md:py-24">
          <SectionTitle id="contact-title">{homeCopy.contact.title}</SectionTitle>
          <p className="max-w-measure">{homeCopy.contact.lead}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/courses" className="w-full sm:w-auto" data-testid="contact-enroll">
              {homeCopy.contact.primaryCta}
            </ButtonLink>
            <a
              href={`mailto:${organizer.contactEmail}`}
              className={buttonClasses("secondary", "md", "w-full sm:w-auto")}
              data-testid="contact-mail"
            >
              {homeCopy.contact.secondaryCta}
            </a>
          </div>
        </Container>
      </section>

      <Container className="pb-16">
        <section aria-label={homeCopy.info.label} data-testid="home-info">
          <OrganizerInfo info={organizer} />
        </section>
      </Container>

      <HomeStickyCta
        label={homeCopy.sticky.label}
        primary={{ href: "/courses", text: homeCopy.sticky.primaryCta }}
        secondary={{ href: "#contact", text: homeCopy.sticky.secondaryCta }}
        watchIds={["home-hero", "contact"]}
      />
    </>
  );
}
```

- 指令（逐行照抄）：

```bash
cd /workspace/proto-main
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; npm run lint ) > /tmp/home-t3-lint.log 2>&1; echo "EXIT=$?"
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; npm run typecheck ) > /tmp/home-t3-tsc.log 2>&1; echo "EXIT=$?"
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; npx vitest run tests/unit/home-components.test.ts ) > /tmp/home-t3-unit.log 2>&1; echo "EXIT=$?"
```

- 完成條件：三者 exit 0，`home-components.test.ts` 2 個案例都通過。若 `buttonClasses` 參數順序、`InstructorSlot` 型別、`Badge` 的 `tone` 值、`text-accent` class、`react-hooks` 規則與上面寫法不合導致錯誤 → 寫 `STOP.json`（`type: spec`），不要自行改寫。

### T4 E2E

**T4-a 既有測試只換路徑**（每處只把字串 `"/"` 換成 `"/dev/shell"`，測試名稱、斷言、其他行一字不改）：

| 檔案 | 位置（基準行號） | 改法 |
| --- | --- | --- |
| `e2e/shell.spec.ts` | `:8`（「首頁殼頁可載入」案例） | `page.goto("/")` → `page.goto("/dev/shell")` |
| `e2e/shell.spec.ts` | `:83`（「text-xs 編譯後為 15px」案例） | 同上 |
| `e2e/shell.spec.ts` | `:103`（「淺色主題下 Hero 內焦點環」案例） | 同上 |
| `e2e/anonymity.spec.ts` | `:18`（「G-12 結構檢查」案例，`:12-21`） | 同上 |
| `e2e/no-network.spec.ts` | `:32`（「G-05：殼頁與互動」案例內、`:35` 點「看元件樣式」之前那一行） | `page.goto("/", { waitUntil: "networkidle" })` → `page.goto("/dev/shell", { waitUntil: "networkidle" })` |
| `e2e/course.spec.ts` | `:19`（「首頁與頁首導覽都連到課程」案例） | `page.goto("/")` → `page.goto("/dev/shell")` |

其他 `goto("/")`（`shell.spec.ts:17、25、54、76、90`，`no-network.spec.ts:43`（G-05 自我檢查），`noindex.spec.ts:14` 等）**不改**。

**T4-b 清單各加一項**：

- `e2e/helpers/session.ts:16`：`SHELL_PAGES` 陣列在 `"/"` 後面插入 `"/dev/shell"`。
- `e2e/a11y.spec.ts:6`：`pages` 陣列在 `"/"` 後面插入 `"/dev/shell"`。

**T4-c 新增 `e2e/home.spec.ts`**（照抄）：

```ts
// 首頁（docs/plan/HOME_plan.md §8）：區塊順序、CTA、匿名、375 首屏、底部固定行動列。
// noindex、無對外請求、色帶、匿名 DOM、axe 由既有 spec 以 SHELL_PAGES／a11y pages 涵蓋 "/"。
import { expect, test, type Page } from "@playwright/test";
import { CONTACT_EMAIL_DEMO, courseCopy, instructorPlaceholders, PLACEHOLDER_TEXT } from "../lib/copy";
import { homeCopy } from "../lib/copy/home";

const ORDER = [
  "home-hero",
  "home-audience",
  "home-courses",
  "home-outcomes",
  "home-steps",
  "home-instructors",
  "home-faq",
  "home-contact",
  "home-info",
];

async function noHorizontalScroll(page: Page) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
}

test("首頁：區塊順序、只有一個 h1、標題、不橫向捲動", async ({ page }, testInfo) => {
  await page.goto("/");
  // 證明真的在該 project 的寬度跑（mobile-390 → 390、desktop-1280 → 1280）
  expect(await page.evaluate(() => window.innerWidth)).toBe(testInfo.project.use.viewport?.width);
  const ids = await page.locator('main section[data-testid^="home-"]').evaluateAll((els) => els.map((e) => e.getAttribute("data-testid")));
  expect(ids).toEqual(ORDER);
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(homeCopy.hero.title);
  await expect(page).toHaveTitle(/首頁｜.*（原型）/);
  await noHorizontalScroll(page);
});

test("首頁：首屏只有報名、洽詢與主打課程連結，頁面沒有購買或付款按鈕", async ({ page }) => {
  await page.goto("/");
  const hero = page.getByTestId("home-hero");
  await expect(hero.getByRole("link")).toHaveCount(3);
  await expect(page.getByTestId("hero-enroll")).toHaveText(homeCopy.hero.primaryCta);
  await expect(page.getByTestId("hero-enroll")).toHaveAttribute("href", "/courses");
  await expect(page.getByTestId("hero-contact")).toHaveText(homeCopy.hero.secondaryCta);
  await expect(page.getByTestId("hero-contact")).toHaveAttribute("href", "#contact");
  await expect(page.getByTestId("hero-course")).toContainText(homeCopy.courses.format);
  await expect(page.getByTestId("hero-course-link")).toHaveAttribute("href", "/courses/academic-teaching-agent");
  await expect(hero).not.toContainText(PLACEHOLDER_TEXT);
  await expect(page.locator("main").getByRole("link", { name: /購買|付款|結帳/ })).toHaveCount(0);
  await expect(page.locator("main").getByRole("button", { name: /購買|付款|結帳/ })).toHaveCount(0);
});

test("首頁：適合誰、課程主打、學完帶走什麼", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("audience-item")).toHaveCount(4);
  const cards = page.getByTestId("home-courses").getByTestId("course-card");
  await expect(cards).toHaveCount(2);
  for (let i = 0; i < 2; i++) await expect(cards.nth(i)).toContainText(homeCopy.courses.format);
  await expect(page.getByTestId("home-courses-more")).toHaveAttribute("href", "/courses");
  const groups = page.getByTestId("outcome-group");
  await expect(groups).toHaveCount(2);
  await expect(groups.nth(0).getByTestId("outcome-item")).toHaveCount(5);
  await expect(groups.nth(1).getByTestId("outcome-item")).toHaveCount(3);
  await expect(page.getByTestId("outcome-outline").first()).toHaveAttribute("href", "/courses/academic-teaching-agent#outline");
});

test("首頁：匿名講師、沒有圖片與影片、沒有合作單位或回饋區", async ({ page }) => {
  await page.goto("/");
  const instructors = page.getByTestId("home-instructors").getByTestId("instructor-card");
  await expect(instructors).toHaveCount(2);
  await expect(instructors.nth(0)).toContainText(instructorPlaceholders.A);
  await expect(instructors.nth(1)).toContainText(instructorPlaceholders.B);
  for (let i = 0; i < 2; i++) await expect(instructors.nth(i)).toContainText(PLACEHOLDER_TEXT);
  await expect(page.locator("main img")).toHaveCount(0);
  await expect(page.locator("main video, main iframe, main embed, main object")).toHaveCount(0);
  await expect(page.getByTestId("home-proof")).toHaveCount(0);
  await expect(page.locator("main")).not.toContainText("合作單位");
});

test("首頁：課程怎麼進行 4 步驟與常見問題 8 題（無退款）", async ({ page }) => {
  await page.goto("/");
  const steps = page.getByTestId("home-steps-list").locator("li");
  await expect(steps).toHaveCount(4);
  for (const [i, s] of courseCopy.steps.entries()) await expect(steps.nth(i)).toContainText(s.title);
  await expect(page.getByTestId("home-steps")).toContainText(homeCopy.steps.afterNote);
  await expect(page.getByTestId("home-steps")).toContainText(courseCopy.paymentNotice);
  await expect(page.getByTestId("home-faq").locator("details")).toHaveCount(8);
  await expect(page.getByTestId("home-faq")).not.toContainText(/退款|退費/);
});

test("首頁：洽詢按鈕捲到最後行動呼籲，有報名、來信與聯絡資訊", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("hero-contact").click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.getByTestId("home-contact")).toBeInViewport();
  await expect(page.getByTestId("contact-enroll")).toHaveAttribute("href", "/courses");
  await expect(page.getByTestId("contact-mail")).toHaveAttribute("href", `mailto:${CONTACT_EMAIL_DEMO}`);
  await expect(page.getByTestId("home-info").getByTestId("organizer-info")).toBeVisible();
});

// 375×667 設計基準寬度：用 test.use 寫死，不新增 project、不改 playwright.config.ts（HOME_plan §9.2）。
// test.use 會蓋過 project 設定，所以本區塊在 mobile-390、desktop-1280 兩個 project 各跑一次，設定相同。
test.describe("首頁 375×667", () => {
  test.use({ viewport: { width: 375, height: 667 }, isMobile: true, hasTouch: true });

  test("首頁 375：首屏不捲動就看得到大標與主按鈕，按鈕滿版 48px，固定列收起", async ({ page }) => {
    await page.goto("/");
    expect(await page.evaluate(() => window.innerWidth)).toBe(375);
    await expect(page.getByRole("heading", { level: 1 })).toBeInViewport({ ratio: 1 });
    await expect(page.getByTestId("hero-enroll")).toBeInViewport({ ratio: 1 });
    await noHorizontalScroll(page);
    for (const id of ["hero-enroll", "hero-contact", "contact-enroll", "contact-mail"]) {
      const box = await page.getByTestId(id).boundingBox();
      expect(box, id).not.toBeNull();
      expect(box!.height, id).toBeGreaterThanOrEqual(48);
      expect(box!.width, id).toBeGreaterThanOrEqual(340);
    }
    await expect(page.getByTestId("home-sticky-cta")).toBeHidden();
  });

  test("首頁 375：捲過首屏才出現底部固定行動列，捲到最後行動呼籲時收起", async ({ page }) => {
    await page.goto("/");
    expect(await page.evaluate(() => window.innerWidth)).toBe(375);
    const bar = page.getByTestId("home-sticky-cta");
    await expect(bar).toBeHidden();
    await page.getByTestId("home-outcomes").scrollIntoViewIfNeeded();
    await expect(bar).toBeVisible();
    for (const id of ["sticky-enroll", "sticky-contact"]) {
      const box = await page.getByTestId(id).boundingBox();
      expect(box, id).not.toBeNull();
      expect(box!.height, id).toBeGreaterThanOrEqual(48);
    }
    await expect(page.getByTestId("sticky-enroll")).toHaveAttribute("href", "/courses");
    await expect(page.getByTestId("sticky-contact")).toHaveAttribute("href", "#contact");
    await page.getByTestId("contact-enroll").scrollIntoViewIfNeeded();
    await expect(bar).toBeHidden();
  });
});

test.describe("首頁 1280×800", () => {
  test.use({ viewport: { width: 1280, height: 800 }, isMobile: false, hasTouch: false });

  test("首頁 1280：底部固定行動列不出現", async ({ page }) => {
    await page.goto("/");
    expect(await page.evaluate(() => window.innerWidth)).toBe(1280);
    await page.getByTestId("home-outcomes").scrollIntoViewIfNeeded();
    await expect(page.getByTestId("home-sticky-cta")).toBeHidden();
  });
});
```

- 指令（逐行照抄；先建置，因為 `npx playwright test` 用 `next start` 起伺服器、不會自己建置；建置也要帶旗標，否則 `prebuild` 的 G-01 會擋下）：

```bash
cd /workspace/proto-main
# 第 2 次施工已跑過這三行（紀錄是停工證據，續作不要重跑、不要覆蓋）：
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; npm run build ) > /tmp/home-t4-build.log 2>&1; echo "EXIT=$?"
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; npx playwright test e2e/home.spec.ts e2e/shell.spec.ts e2e/anonymity.spec.ts e2e/no-network.spec.ts e2e/course.spec.ts e2e/a11y.spec.ts e2e/noindex.spec.ts e2e/auth-signout.spec.ts ) > /tmp/home-t4-e2e.log 2>&1; echo "EXIT=$?"
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; git diff -U0 -- e2e/shell.spec.ts e2e/anonymity.spec.ts e2e/no-network.spec.ts e2e/course.spec.ts e2e/helpers/session.ts e2e/a11y.spec.ts ) > /tmp/home-t4-diff.log 2>&1; echo "EXIT=$?"
# 第 3 次施工（續作）從這裡開始：先改好 HeroCourseCard.tsx 的那一個 class（見「續作說明」），再逐行照抄（新紀錄檔名，加 -run3）：
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; npm run lint ) > /tmp/home-t4-lint-run3.log 2>&1; echo "EXIT=$?"
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; npx vitest run tests/unit/home-components.test.ts ) > /tmp/home-t4-unit-run3.log 2>&1; echo "EXIT=$?"
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; npm run build ) > /tmp/home-t4-build-run3.log 2>&1; echo "EXIT=$?"
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; npx playwright test e2e/home.spec.ts e2e/shell.spec.ts e2e/anonymity.spec.ts e2e/no-network.spec.ts e2e/course.spec.ts e2e/a11y.spec.ts e2e/noindex.spec.ts e2e/auth-signout.spec.ts ) > /tmp/home-t4-e2e-run3.log 2>&1; echo "EXIT=$?"
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; git diff -U0 -- e2e/shell.spec.ts e2e/anonymity.spec.ts e2e/no-network.spec.ts e2e/course.spec.ts e2e/helpers/session.ts e2e/a11y.spec.ts ) > /tmp/home-t4-diff-run3.log 2>&1; echo "EXIT=$?"
```

- 續作時（第 3 次施工）以 `-run3` 紀錄為準。完成條件：lint、vitest（`home-components.test.ts` 2 個案例都過）、build、E2E 都 exit 0。E2E 預期是 **86 通過、0 失敗、4 略過**：第 2 次是 84 通過＋2 失敗，失敗的就是兩個 project 的「axe：light 主題殼頁」，改完後應轉為通過（這是克勞德依 `/tmp/claude-fix2-probe3.log` 推算的預期，未在改檔後實跑，未驗證）。`/tmp/home-t4-diff-run3.log` 必須和 `/tmp/home-t4-diff.log` 內容相同。
- 完成條件（原文，續作同樣適用；續作時「前兩行」指 `-run3` 的 build 與 E2E）：前兩行都 exit 0；`home.spec.ts` 18 次（9 個案例 × 2 project，其中 375 實跑 4 次、390 實跑 6 次、1280 實跑 8 次，對照 §9.2 表）全過，REPORT 抄下 `home.spec.ts` 各案例在兩個 project 的結果。`/tmp/home-t4-diff.log` 只有 T4-a、T4-b 列出的行（T4-a 6 處、T4-b 2 處，共 8 行改動）。
- 失敗時：可為分類原因重跑一次，兩次都記（第 3 次施工的重跑存成 `/tmp/home-t4-e2e-run3b.log`，不覆蓋 `-run3`）；仍失敗 → `STOP.json`（`type: spec`），不得改斷言、不得改版面數值、不得加 `skip`／timeout。特別是「375 首屏看不到主按鈕」不得自行縮字或改留白，交回克勞德改規格。

### T5 截圖

`scripts/screens.mjs` 只做 3 處修改：

1. `:20` 後新增一行 `const homeOnly = process.env.SCREEN_SCOPE === "home";`
2. `:58`、`:77`、`:248`、`:270` 四個條件裡，原本 `pm3Only` 的位置後面都加上 `|| homeOnly`（例：`(checkoutOnly || pm1Only || pm2Only || pm3Only || homeOnly) ? [] : viewports`；`:248` 變 `!pm1Only && !pm2Only && !pm3Only && !homeOnly`；`:270` 變 `!checkoutOnly && !pm1Only && !pm2Only && !pm3Only && !homeOnly`）。`:69` 的 `base + "/"` 改成 `base + "/dev/shell"`（檔名 `pm0-home-*` 不改）。
3. 在 `await browser.close();` 前插入：

```js
  // 首頁：390／1280 × 深／淺全頁圖；375×667 首屏（深／淺）與捲動後固定列（深）（docs/plan/HOME_plan.md §8）
  if (homeOnly) {
    for (const vp of courseViewports) {
      for (const theme of themes) {
        const context = await browser.newContext({
          viewport: { width: vp.width, height: vp.height },
          deviceScaleFactor: vp.mobile ? 2 : 1,
          isMobile: vp.mobile,
          hasTouch: vp.mobile,
          reducedMotion: "reduce",
        });
        await context.addCookies([{ name: "proto_theme", value: theme, url: base }]);
        const page = await context.newPage();
        await page.goto(base + "/", { waitUntil: "networkidle" });
        await page.evaluate(() => document.fonts.ready);
        const file = path.join(outDir, `home-${vp.name}-${theme}.png`);
        await page.screenshot({ path: file, fullPage: true });
        console.log("saved", path.relative(process.cwd(), file));
        await context.close();
      }
    }
    for (const theme of themes) {
      const context = await browser.newContext({
        viewport: { width: 375, height: 667 },
        deviceScaleFactor: 2,
        isMobile: true,
        hasTouch: true,
        reducedMotion: "reduce",
      });
      await context.addCookies([{ name: "proto_theme", value: theme, url: base }]);
      const page = await context.newPage();
      await page.goto(base + "/", { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      const top = path.join(outDir, `home-375-top-${theme}.png`);
      await page.screenshot({ path: top });
      console.log("saved", path.relative(process.cwd(), top));
      if (theme === "dark") {
        await page.getByTestId("home-outcomes").scrollIntoViewIfNeeded();
        await page.getByTestId("home-sticky-cta").waitFor();
        const sticky = path.join(outDir, "home-375-sticky-dark.png");
        await page.screenshot({ path: sticky });
        console.log("saved", path.relative(process.cwd(), sticky));
      }
      await context.close();
    }
  }
```

- 指令（逐行照抄；第 1 行與 §9.4 的截圖指令相同）：

```bash
cd /workspace/proto-main
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; SCREEN_SCOPE=home npm run screens ) > /tmp/home-t5-screens.log 2>&1; echo "screens EXIT=$?"
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; git status --short docs/screens ); echo "EXIT=$?"
```

- 完成條件：截圖 exit 0；第 2 行輸出**恰好** 7 行、全是 `??`，就是 §10 清單中的 7 張 `docs/screens/home-*.png`；不得出現其他既有圖被修改（`M`）（`SCREEN_SCOPE=home` 不會重拍其他圖）。

### T6 偏離紀錄與最終驗證

- 新增 `docs/home-notes.md`，記：
  1. 舊殼頁搬到 `/dev/shell`，以及 T4-a 改了哪些測試路徑（Q1=A）；
  2. 首頁沒有影片區、沒有嵌入 YouTube 的理由（Q5=A；G-05、真人臉）；
  3. H7 合作單位／回饋／數字本機與正式站都不放（Q4=A）；
  4. 底部固定列沿用 `data-mobile-purchase-bar` 屬性取得 `app/globals.css` 的 76px 底部留白（列高 76、按鈕 48，與 webdesign 寫的 48px 不同，以 repo 為準）；
  5. 強調色用 repo 的紅色，琥珀只做焦點框；中段跟隨主題，不強制淺底；
  6. `CourseCard` 標題是 h2、在首頁區塊 h2 之下（與 `/courses` 一致，未改元件）；
  7. 375 以 `test.use` 在 `e2e/home.spec.ts` 實測、不新增 project；案例 7～9 在兩個 project 各跑一次（§9.2）；
  8. commit 作者依業主 2026-11-15 指示用 `Healon <126311604+Healon@users.noreply.github.com>`，與 `AGENTS.md` 規則 7 寫的 `Prototype Dev <proto@localhost>` 不同（以業主最新指示為準）；
  9. 文案全是草稿、講師簡介與地址／客服時間是佔位，上線前待業主提供（§6.1）；
  10. 施工中遇到的任何其他偏離（沒有就寫「無其他偏離」）。
  不寫任何真名、站名、網址。
- 跑 §9.4 的 6 個指令，已代入 `S=t6`，整段貼進同一個 shell 照抄：

```bash
cd /workspace/proto-main
S=t6
( unset CLOUDFLARE_STREAM_API_TOKEN
  export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190
  npm run lint      > /tmp/home-$S-1-lint.log 2>&1;      echo "lint EXIT=$?"
  npm run typecheck > /tmp/home-$S-2-typecheck.log 2>&1; echo "typecheck EXIT=$?"
  npm test          > /tmp/home-$S-3-test.log 2>&1;      echo "test EXIT=$?"
  npm run guards    > /tmp/home-$S-4-guards.log 2>&1;    echo "guards EXIT=$?"
  npm run build     > /tmp/home-$S-5-build.log 2>&1;     echo "build EXIT=$?"
  npm run e2e       > /tmp/home-$S-6-e2e.log 2>&1;       echo "e2e EXIT=$?"
) | tee /tmp/home-$S-exit.txt
```

- 再跑下面兩行，結果抄進 REPORT：

```bash
cd /workspace/proto-main
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; git status --short ); echo "EXIT=$?"
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; git diff --name-only ); echo "EXIT=$?"
```

- 預期數字（T0 基準取自 `REPORT_run1.md`）：Vitest 測試檔 21 → **23**、通過 426 → **434**、守門測試 **91**、E2E 通過 232 → **250**、略過 **4**、對比 **198** 組、非預期不通過 **0**。
- 完成條件：6 個指令都 exit 0；Vitest 通過 = T0 ＋ 8、E2E 通過 = T0 ＋ 18，守門測試通過數與對比組數 = T0，E2E 略過數 = T0，所有失敗數 = 0；變更檔案只在本卡清單內（加上 T0 記錄的基準變動，以及「續作說明」第 4 點的 `ci/contrast/__pycache__/`：只記錄、不 add、不刪）；G-12 只記「無命中／有命中／清單為空未比對」。任何一項不符 → **不 commit**，照停下規則寫 `STOP.json`。

### T7 本機 commit（只有一個；T6 全部符合才做）

業主 2026-11-15 05:00 授權：在 `phase/home-v1` 本機 commit **恰好一次**。不 push、不開 PR、不合併、不部署——這幾件沒有授權。

1. 再確認一次（任何一項不符 → `STOP.json` `type: owner`，不 commit、不改 git config）。逐行照抄，輸出依序必須是 `phase/home-v1`、`96d4b56`（T0 之後沒有任何 commit）、`Healon`、`126311604+Healon@users.noreply.github.com`：

```bash
cd /workspace/proto-main
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; git branch --show-current ); echo "EXIT=$?"
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; git rev-parse --short HEAD ); echo "EXIT=$?"
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; git config user.name ); echo "EXIT=$?"
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; git config user.email ); echo "EXIT=$?"
```

2. 加入檔案——**只能用下面這一個指令，逐一寫明路徑**（不得用 `git add .`、`-A`、`-u` 或目錄）。共 **26 個路徑**；`docs/plan/refs/HOME_webdesign_advice.md` 依本次派工指示**不加入**（第 3.1 輪，見檔頭「參考站」那一條）：

```bash
cd /workspace/proto-main
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; git add -- \
  "app/(public)/page.tsx" app/dev/page.tsx app/dev/shell/page.tsx \
  lib/copy/home.ts \
  components/domain/HeroCourseCard.tsx components/domain/HomeSteps.tsx components/domain/HomeStickyCta.tsx \
  tests/unit/home-content.test.ts tests/unit/home-components.test.ts \
  e2e/home.spec.ts e2e/helpers/session.ts e2e/a11y.spec.ts e2e/shell.spec.ts e2e/anonymity.spec.ts e2e/no-network.spec.ts e2e/course.spec.ts \
  scripts/screens.mjs \
  docs/home-notes.md \
  docs/screens/home-375-top-dark.png docs/screens/home-375-top-light.png docs/screens/home-375-sticky-dark.png \
  docs/screens/home-390-dark.png docs/screens/home-390-light.png docs/screens/home-1280-dark.png docs/screens/home-1280-light.png \
  docs/plan/HOME_plan.md ); echo "EXIT=$?"
```

3. 檢查暫存區（照抄）：

```bash
cd /workspace/proto-main
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; git diff --cached --name-only ); echo "EXIT=$?"
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; git diff --cached --name-only | wc -l ); echo "EXIT=$?"
```

   輸出必須**恰好是上面 26 個路徑**（第 2 行印 `26`），沒有 `docs/plan/refs/` 也沒有任何 `docs/handoff/` 開頭的路徑。不符 → 不 commit，`STOP.json`（`type: spec`）。
4. commit，訊息一字照抄：

```bash
cd /workspace/proto-main
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; git commit -m "feat: 首頁 v1（依 HOME_plan.md）" ) > /tmp/home-t7-commit.log 2>&1; echo "EXIT=$?"
```

   - 不加 `--no-verify`、不加 `--amend`、不加 `--author`。若有 git hook 擋下（exit 不是 0）→ 不重試、不繞過，`STOP.json`（`type: owner`）。
5. commit 後照抄下面 4 行，輸出抄進 REPORT（第 3 行必須是 `1`）：

```bash
cd /workspace/proto-main
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; git log -1 --format='%h %an <%ae> %s' ); echo "EXIT=$?"
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; git show --name-only --format= HEAD ); echo "EXIT=$?"
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; git rev-list --count 96d4b56..HEAD ); echo "EXIT=$?"
( unset CLOUDFLARE_STREAM_API_TOKEN; export PROTOTYPE=1 PROTO_DEPLOY_TARGET=local PROTO_INSTRUCTOR_MODE=anonymous NEXT_TELEMETRY_DISABLED=1 E2E_PORT=3190; git status --short ); echo "EXIT=$?"
```

6. 到這裡就結束。**不再做任何 git 寫入**（不再 commit、不 amend、不 rebase、不 tag）。

### REPORT（`/workspace/proto-main/docs/handoff/home-build-1115-0501-5922/REPORT.md`，不 commit）

1. 開頭：G-12 結果（三種之一）、commit 短雜湊（T7 沒做到就寫「未 commit」與原因）。
2. T0 檢查結果（分支、HEAD、乾淨與否、git config 兩項）。
3. **每個指令一列**的表：步驟、完整指令、紀錄檔路徑、exit code、通過數、失敗數（另有略過／flaky 的也寫）。T0 與 T6 的 6 個指令（§9.4 表格的數字全部要有）、T1～T5 每步的指令、T7 的每個 git 指令都要列。沒有計數的指令（例如 build）通過／失敗欄寫「—」並抄成功或失敗那一行。
4. T0 與 T6 數字對照表：Vitest、守門測試（`node --test`）、E2E 通過／失敗／略過、`home.spec.ts` 18 次的通過數（分 375／390／1280）、對比組數、非預期不通過；差值與 §8 預期（+8、+18、其他不變）逐項比對，每格附紀錄檔路徑與行號。
5. `git status --short`、`git diff --name-only`（T6）與 T7 的 commit 檢查結果。
6. 產生的暫存檔完整路徑（`/tmp/home-*.log`、`/tmp/home-*-exit.txt`、`test-results/` 等；只列、不刪）。
7. 偏離與未驗證項目。

### Coco 不准做的事

- **只准 T7 那一個本機 commit**；不 push、不開 PR、不合併、不切換或新建分支、不 amend、不 rebase、不改 git config（`AGENTS.md` 硬規則 1；推送、PR、合併沒有授權）。
- 不 commit `docs/handoff/` 底下任何檔案（含 REPORT、STOP）。
- **不部署、不執行任何 vercel 指令、不使用 Vercel MCP／API、不改 Vercel 任何設定。**
- 不刪任何檔案（含 `test-results/`、`/tmp` 紀錄、`docs/screens/` 舊圖）；需要清理就在 REPORT 列完整路徑。
- **不捏造內容**：不填任何數字、單位名、認證名、學員評價、引言、講師年資或經歷、開課日期或名額；文案只能照 T1 原文。
- 不讀、不開、不印：任何 `.env*`（含 `.env.local`、`.env.example`）、`.anonymity-strings`、`.vercel/`、`.vercel-share-link.txt`、`.signing-key.json`、`auth.json`、`~/.secrets`、任何 token；不執行 `env`、`printenv`、`set`；不自行設定 `PROTO_FORBIDDEN_STRINGS`。
- 不改本卡清單以外的檔案，尤其 `app/layout.tsx`、`app/globals.css`、`app/robots.ts`、`next.config.ts`、`styles/`、`ci/`、`eslint-rules/`、`eslint.config.mjs`、`playwright.config.ts`、`vitest.config.ts`、`.github/`、`package.json`、`package-lock.json`、`vercel.json`、`fixtures/`、`public/`、`docs/plan/refs/`、既有元件。
- 不加套件；不加任何金流、付款、外部服務、外部嵌入（YouTube、地圖、社群外掛）、外部字型或圖片；不加動畫。
- 不改既有測試的斷言；不加 `skip`／`only`／retries／加長 timeout、不改 workers。
- 不 `git add .`／`-A`、不 `stash`／`reset`／`clean`／`checkout`。

### 停下規則

寫 `/workspace/proto-main/docs/handoff/home-build-1115-0501-5922/STOP.json`（格式依 `docs/handoff/README.md`：`{"type":"owner","detail":"…"}` 或 `{"type":"spec","detail":"…"}`；detail 不含秘密或任何字串清單）後停止，**不 commit**：

- 需要改清單外的檔案、程式與卡片寫法不合、照抄的程式碼型別或 lint 不過、測試修兩次仍失敗、375 首屏放不下、T6 數字和預期不符、T7 暫存區不是那 26 個路徑 → `type: spec`
- 開工檢查不符（分支、HEAD、工作區不乾淨、git config 不是 Healon）、T0 有指令不是 exit 0、G-12 有命中、git hook 擋下 commit、需要刪檔、推送、開 PR、合併、部署、讀秘密 → `type: owner`

## 11. 業主答案（已定案）

業主於 **2026-11-15 約 05:00（台北時間）** 回覆，**Q1～Q8 全部選 A（★）**，並授權：規格更新後，Coco 在 `phase/home-v1` 施工，所有測試通過後只在本機 commit（不 push、不開 PR、不部署）。第 2 輪的題目與選項原文見 `docs/handoff/home-build-1115-0501-5922/HOME_plan_before.md` §11（不進 git）；下表只留定案與一句未選備註。

| 題 | 問題 | 業主答案（2026-11-15 05:00） | 本規格落在哪 | 未選選項備註 |
| --- | --- | --- | --- | --- |
| Q1 | 舊首頁（樣式展示頁）怎麼處理 | **A**：搬到 `/dev/shell`，6 個既有測試只改網址 | §10 T3-a、T3-b、T4-a、T4-b | 刪除舊頁（B）或保留在新首頁下方（C）都不做。 |
| Q2 | 首屏的主角 | **A**：大字價值主張＋報名按鈕＋主打課程卡 | §3 H1；§10 T1 `hero`、T2 `HeroCourseCard`、T3-c | 課堂成果畫面（B）、信任數字（C）要等業主提供真實資料，另寫規格。 |
| Q3 | 主要行動按鈕偏向誰 | **A**：個人「報名課程」為主（紅色），「單位或團體洽詢」為次 | §3 H1／H9／固定列；§10 T1、T3-c | 單位為主（B）、只放個人（C）不做。 |
| Q4 | 合作單位／學員回饋／信任數字沒有真實資料 | **A**：本機與正式站都先不放 | §3 H7；§6 C6～C8（不顯示）；E2E 案例 4 | 顯示佔位（B）、依環境切換（C）不做，所以不新增判斷部署環境的程式。 |
| Q5 | 參考站的「最新影片」 | **A**：首頁不放影片區，影片留在課程頁 | §3.1、§7.3；E2E 案例 4 | 連結卡（B）、近期開課區（C，§6 C10）、嵌入 YouTube（D）都不做。 |
| Q6 | 講師區怎麼呈現 | **A**：匿名「講師 A／B」，簡介格式固定，內容佔位由業主日後提供 | §3 H6、§4.6、§6 C4；§10 T1 `bios` 全 `null` | 實名與照片（B，§6 C12）不做，要改匿名守門須另寫規格。 |
| Q7 | 首頁要不要直接寫實際站名 | **A**：維持「示範課程網（原型）」 | §2.3；layout 標題樣板不改；E2E 案例 1 驗 title | 改寫實際站名（B）不做。 |
| Q8 | 首屏文字、適合誰 4 句、常見問題 8 題 | **A**：先照克勞德草稿施工，看畫面再改 | §10 T1（一字照抄）；§6 C1～C3（草稿） | 業主先改字再施工（B）不採用；改字日後只動 `lib/copy/home.ts`。 |

同時定案（業主 2026-11-15 05:00 同一則指示）：

- commit 作者用 `Healon <126311604+Healon@users.noreply.github.com>`（與 `AGENTS.md` 規則 7 的 `Prototype Dev` 不同，以業主最新指示為準，記入 `docs/home-notes.md`）。
- `docs/plan/HOME_plan.md` 與 `docs/plan/refs/HOME_webdesign_advice.md` 隨本次 commit 進 git；`docs/handoff/` 底下的檔案一律不 commit。
- 首頁常見問題不放退款／退費題：沿用業主 2026-10-18 決定（退款說明只放結帳頁），本次沒有變更。

## 12. 與 webdesign 建議的對照

依據：`docs/plan/refs/HOME_webdesign_advice.md`（以下 §1～§4 指該檔的段落）。

| # | webdesign 建議 | 處理 | 理由／本規格位置 |
| --- | --- | --- | --- |
| 1 | 敘事順序：我是誰→痛點→能做什麼→誰教→誰找過→FAQ→行動呼籲（§1） | 採用 | §3 H1～H10 |
| 2 | 參考站不適合：信任全壓在講師、大標＋3 大數字、最新影片、4 張服務卡、只有一條行動（§1） | 採用 | 拿掉數字與服務卡、不做影片、講師匿名、個人＋單位兩條行動（§3.1） |
| 3 | 首屏：「學完能做到什麼」大標＋副標＋主按鈕＋次按鈕「單位包班洽詢」，主角是課程（§2-1） | 部分採用 | 採用大標、說明、兩顆按鈕、主打課程卡；次按鈕寫「單位或團體洽詢」而不是「包班」——repo 沒有包班服務的資料，用「洽詢」不承諾服務內容（Q3=A、Q8=A） |
| 4 | 適合誰／痛點：3–4 個具體情境，手機直排不用卡片框（§2-2） | 採用 | H2：4 句、清單直排、無框 |
| 5 | 課程主打：近期 1–2 門，日期、時數、形式、名額狀態、報名按鈕（§2-3） | 部分採用 | 採用形式、單元數、示意總長、觀看期限、價格；**不採用日期與名額**——全是錄影課，repo 沒有資料，寫了就是捏造；每張卡不另加報名按鈕——不改 `CourseCard`，報名從課程頁開始（與現有流程一致） |
| 6 | 學完帶走什麼：課堂實作成果示意（§2-4） | 部分採用 | 先用各課學習重點＋課綱連結（repo 有、可驗證）；成果截圖要業主提供，且要放寬「首頁不放圖片」，列為 C5（本次不顯示） |
| 7 | 課程怎麼進行：報名→課前準備→上課→課後支援，對齊 4 步驟元件（§2-5） | 部分採用 | 對齊現有 `courseCopy.steps`（建立訂單→轉帳→回報→開通），另加一句開通後怎麼上課；**不寫「課前準備」「課後支援」**——repo 沒有內容，不能捏造 |
| 8 | 講師匿名版：職能描述＋教學理念＋經歷類別（§2-6、§3） | 採用（內容佔位） | H6 與 §4.6：格式寫死、數字與類別由業主提供（C4）；教學理念併入簡介，不另開欄位 |
| 9 | 合作單位／學員回饋：僅有真實資料後顯示（§2-7） | 採用 | H7 本次不施工（Q4=A） |
| 10 | FAQ 手風琴 6–8 題（費用、退費、證書、是否需基礎、包班、地點／線上）（§2-8） | 部分採用 | 8 題，含費用、是否需基礎、單位或團體洽詢、線上或實體；**不採用退費**（業主決定只在結帳頁）、**不採用證書**（沒有資料） |
| 11 | 最後行動呼籲：個人報名與單位洽詢並排（§2-9） | 部分採用 | `sm`（640）以上並排；375 寬時兩顆並排放不下完整文字，改上下排 |
| 12 | 頁尾：聯絡方式、隱私說明（§2-10） | 採用 | H10 `OrganizerInfo`＋layout 頁尾既有隱私說明 |
| 13 | 375 基準再擴到 1440（§2 手機） | 部分採用 | 375 為基準並有 E2E；寬螢幕以 repo 最寬 1200 置中（§4.1） |
| 14 | 首屏不捲動可見大標與主按鈕（§2 手機） | 採用 | §4.2；E2E 案例 7 |
| 15 | 捲過首屏才出現底部固定行動列 48px（§2 手機） | 採用（高度以 repo 為準） | §4.3：列高 76、按鈕 48，沿用既有手機購買列規格；另加「到最後行動呼籲時收起」避免兩顆主按鈕同畫面；E2E 案例 8、9 |
| 16 | 正文 18px、點擊 ≥ 44px、對比 ≥ 4.5:1（§2 手機） | 採用 | repo 現值相同（§4.5） |
| 17 | 少用多欄卡片（§2 手機） | 採用 | 手機全部單欄；H2 不用卡片 |
| 18 | 動效只做首屏載入與 FAQ 展開（§2 手機） | 部分採用 | FAQ 沿用既有；**首屏載入動畫不做**——沒有它也不影響理解，少一項動效就少一項「減少動態」與截圖穩定性的風險；新檔禁止動畫（單元測試） |
| 19 | 沿用深色 hero＋琥珀強調（§3） | 部分採用 | 深色 hero 沿用；**強調色以 repo 為準用紅色**，琥珀在 repo 只做焦點框（`styles/tokens.css:67`），挪作強調會讓焦點框不再醒目，且要新增對比組 |
| 20 | 深色只用於首屏與最後 CTA，中段淺底（§3） | 部分採用 | H1、H9 固定深色；中段跟隨使用者選的主題——repo 有深／淺切換且兩種都要過 axe，強制淺底會蓋掉使用者的選擇 |
| 21 | 琥珀一屏最多一處（§3） | 改寫後採用 | 改成「一屏最多一顆紅色主按鈕」 |
| 22 | 有 S03 品牌色再替換（§3） | 採用（待資料） | C11；替換時另寫規格 |
| 23 | 字級沿用現有：40／28／24／20／18／15，行高 1.7–1.8（§3） | 採用 | 與 `styles/theme.css` 完全一致（§4.5） |
| 24 | 留白：桌機 96–120、手機 56–72，以留白取代框線（§3） | 採用 | 桌機 96、手機 64；H2 無框；其他卡片沿用既有元件的框線（不改元件） |
| 25 | 圖像：不用講師照片、AI 圖庫人像、emoji；用成果截圖、資訊圖、程序化圖形（§3） | 採用 | 首頁無 `<img>`、無 emoji（單元測試）；只用抽象色塊與內嵌 SVG 圖示 |
| 26 | 匿名信任：公開課綱、成果、流程、退費規則；講師「講師 A｜年資｜專長」；寧缺勿假（§3） | 部分採用 | 課綱、流程、講師格式、寧缺勿假都採用；成果待 C5；**退費規則不放首頁**（業主決定） |
| 27 | 候選 A 首屏主角（§4） | 採用 | Q2=A 定案，與 webdesign 相同 |
| 28 | 候選 B 主要行動呼籲（§4） | 採用 | Q3=A 定案：個人報名為主——目前唯一做好的流程 |
| 29 | 候選 C 無資料時：原型占位、正式隱藏（§4） | 不採用 | Q4=A 定案：本機與正式站都不放——repo 沒有在畫面上分辨「正式站」的機制，不為此加程式 |
| 30 | 「最新影片」改為「近期開課／課程動態」（§4） | 不採用 | Q5=A 定案：首頁不放影片區，也不做近期開課區（§6 C10，日後有資料再議） |
| 31 | FAQ 兼顧 SEO（§1） | 不採用 | 正式站 noindex 維持開啟，沒有 SEO 效果（§7.4） |
