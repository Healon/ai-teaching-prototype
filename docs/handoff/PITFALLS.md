# 施工踩坑紀錄

## 2026-12-02　仁品創課第 1 批

- 本機守門先回報 G-04 禁用變數名稱。只在驗證子程序 `unset CLOUDFLARE_STREAM_API_TOKEN`；本機 CI 同時需要 `PROTOTYPE=1`、`PROTO_DEPLOY_TARGET=local`、`NEXT_TELEMETRY_DISABLED=1`。守門輸出確認 G-12 完成結構檢查，本次未提供禁用字串。
- 守門測試會在 `TMPDIR` 產生刻意無法通過型別檢查的 TypeScript 測例。若 `TMPDIR` 在工作樹內的一般目錄，後續 Next.js 建置會讀到這些測例。保留既有產物，以 `mv -n` 移至本批暫存根目錄下的 `.runtime`，重跑時也使用該目錄，維持原本型別檢查範圍。
- 轉帳帳號的報讀文字含有結帳 E2E 先前輸入的 8 位數統編字串。測例改用可獨立辨識的統編測試值，繼續對整個訂單主內容檢查資料未洩漏。課程頁分別在分類、購買資訊與適合對象檢查佔位，因兩個講師簡介佔位已有原文。
- 1280px 訂單表單送出後，axe 在深、淺兩主題都抓到戶名複製按鈕被黏性頁首局部遮住。將防詐騙說明設為正文 18px 並調整上距，重新執行相同的 axe 測試。
- 鎖定的 Next.js 16.4.3 在建置產生輸出後回傳 `SecurityFatalError`，使完整 CI exit 1。使用現有建置產物另跑本機 E2E，252 通過、4 略過。安全檢查、套件及 lockfile 維持原樣，完整 CI 結果仍為失敗。

## 2026-12-02　仁品創課第 1 批審查（克勞德）

- E2E 和截圖的 TMPDIR 不能放太深：Chrome 的 SingletonSocket 路徑超過約 107 字元就起不來，例如 `jpmaker-spec-tmp/b1-review/.runtime`。`npm test`／`build` 用點開頭的 `.runtime`；E2E 改用較短的路徑。
- Next.js 16.4.3 的 `SecurityFatalError` 是代理人升級提醒（`experimental.agentUpgrade` 預設為 `security`）：第一次 build 一定 exit 1，5 分鐘內重跑就會放行。不要照訊息執行 `next upgrade`，要升級須業主另案授權。
- next/image 預設延遲載入：拍全頁截圖前，先把 `main img` 捲進畫面並等載入完成，否則講師照片會是空白。
- 專案 hook 連本機的 HTTP 指令列工具也擋，命令文字裡出現該工具名稱也會被擋。判斷伺服器是否就緒改看伺服器紀錄；不要繞過。

## 2026-12-02　仁品創課第 2 批（Coco）

- 3190 已有同施工樹的 Next.js 程序。本批用 3191 跑 CI、E2E 和截圖，保留既有程序。
- Chrome 的暫存目錄除了要夠短，也須避開 Tailwind／Turbopack 掃描。在 `tmp-b2` 直接跑瀏覽器時，`SingletonSocket` 的符號連結使開發伺服器回 500；使用較短且隱藏的 `tmp-b2/.runtime` 後成功，同時讓守門測例留在型別掃描範圍之外。
- Next.js 16.4.3 的代理人安全升級提醒在開發啟動與正式建置分別觸發。首次建置回傳 `SecurityFatalError`，重跑原建置指令 exit 0。套件、鎖檔與安全守門維持原樣。
- 短而隱藏的 `TMPDIR` 可避開 Turbopack，但 ESLint 仍會讀其中的 Playwright 轉譯快取。將快取移入交接暫存區，透過 `PWTEST_CACHE_DIR` 指定，保留原本的 Lint 規則。

## 2026-12-02　仁品創課第 2 批審查（克勞德）

- 本機沒有 `.env.local`，所以完整 CI 一定要在子程序帶 `PROTOTYPE=1 PROTO_DEPLOY_TARGET=local NEXT_TELEMETRY_DISABLED=1`，並且 unset G-04 變數名稱；少帶旗標時，typecheck 的 `next typegen` 就會被 G-01 擋下。
- TMPDIR 用隱藏的短路徑（例如 `tmp-b2r/.rt`），`PWTEST_CACHE_DIR` 放在 `docs/` 底下（ESLint 會忽略），就不需要搬移任何產物。
- `npx next start` 會留下 next-server 子程序；只 kill npx 的 PID，埠還是會被占用。停掉前要先確認是自己開的那一個。
- 比對帳號號碼時不要寫成暫存檔，用管線處理就好。
- 舊站圖片沒有 alt 時，以圖上印的字為原文，核對時要放大來看。

## 2026-12-02　仁品創課第 3 批暫行文字稿（克勞德）

- 規格 6.3 寫「管理員核款：複用」「`/me` 小改」，但目前 `/admin` 和 `/me` 都是佔位頁，沒有東西可以複用。核款實際上只有示範面板的「模擬管理員已核准」（`lib/client-store/demo.ts`），而且它在 `courseId` 為空時直接回「沒有待核准」。寫卡前要先打開頁面確認，不要只看規格。
- 在清冊或 `pages/` 用 grep 找數字時，命中的那行可能就是匯款帳號那一行。輸出前先用 `sed -E 's/[0-9]{8,}/<長數字略>/g'` 把長數字遮掉，只看上下文。
- 在 Bash 裡 `cd` 到另一個工作目錄（例如清冊）之後，主工作目錄會跟著變。查完要用絕對路徑回到施工樹，或者把查詢包在子 shell `( cd … && … )` 裡。
- `e2e/company.spec.ts` 鎖住「`#how` 裡沒有 ol／form／button」。第 3 批一放 4 步就會失敗，必須由施工卡明寫怎麼改測試，不能讓 Coco 自己放寬。

## 2026-12-02 第 3 批服務訂單

- 3190 的 Next.js 正在讀施工樹的建置。僅改測試埠仍會覆寫它的 `.next`，本批在 `tmp-b3/.build` 用來源副本與現有依賴的硬連結建置，3193 專供本批驗收。
- `TMPDIR` 保持 `/workspace/jpmaker-build/tmp-b3`。守門測試結束後，把這次產生的測例用 `mv -n` 移到 `tmp-b3/.guards`，避免 TypeScript 收進刻意寫壞的測例。Playwright 轉譯快取放在隔離副本以外。
- 管理員建立報價的錯誤摘要與 Next.js 路由播報都是 `role="alert"`。焦點檢查請用主內容中的錯誤摘要，保留欄位錯誤數量的驗證。
- Chrome 的跨分頁鎖涵蓋第一次服務異動的 cookie 寫入。把 cookie 放在表單初次 GET 各自建立會產生競態，晚回來的分頁可能覆蓋前一筆訂單的瀏覽器識別。
- 本次完整 CI 的第一次正式建置在 Next.js 安全升級提醒停下。按施工指示重跑原指令，維持原有套件、設定與守門。

## 2026-12-02 第 3 批審查（克勞德）

- 色帶截圖要另外拍一組 `proto_host=unlocked`（示範面板解鎖）狀態。沒解鎖時色帶上沒有「示範面板」按鈕，第 2 批的 `md:shrink-0` 把那顆按鈕擠成直排，在未解鎖的截圖裡看不出來。
- 放在 repo 根目錄的暫存資料夾（例如 `tmp-b3r/`）會被 `eslint .` 和 tsconfig 的 `**/*.ts` 掃到。裡面如果有來源副本、還原的測試檔或腳本，會干擾原工作樹的 lint 和 typecheck。用完要 `mv -n` 到暫存資料夾下的 `node_modules/.bak-*`，這兩個工具都會略過那裡。
- 自寫的 shell 腳本或 heredoc 裡不要出現 shell 內建的 set 選項寫法。專案 hook 會當成印環境變數的指令擋下來，直接不用就好（本來就不需要）。要寫含這類字樣的文件，用 Write／Edit 工具寫，不要用 heredoc。
- 要知道上一批的測試長什麼樣，可以讀上一批審查 `.pwcache/*.map` 裡的 `sourcesContent` 還原（只讀不改），就能確認這批實際改了哪幾條斷言。

## 2026-12-02 第 3 批審查後小修第 1 輪（Coco）

- 390px 的報價卡在信箱太長時，即使使用 `break-words` 仍會在網域中途換行。在 `@` 前加 `<wbr>` 指定可換行的位置，並以瀏覽器的實際字元位置檢查網域是否完整。
- 包住色帶插槽的外層在手機也形成區塊時，390px 解鎖色帶底部會少 4px。外層改為手機使用 `contents`、桌機使用 `md:block md:shrink-0`。以相同的視窗、主題、縮放比例和主持人狀態重拍前一批建置，才能直接逐像素比對。

## 2026-12-02 第 3 批審查後小修第 2 輪（Coco）

- 上一輪誤把 G-04／G-12 讀取受 Git 追蹤的 `.env.example` 判為 G7，導致守門尚未啟動就停工。[誤停紀錄](jpmaker-build-b3-fix2/STOP.json.bak-false-g7-20261202)
- 業主已釐清，照常執行 `npm run guards`，其中 G-04／G-12 可由既有腳本讀取受追蹤的 `.env.example`。只有 G-12 或測試實際被業主本機禁字清單或 GitHub secret 擋下，才寫 `STOP.json`（`type: g7`）。清單與未追蹤的環境檔保持不開啟、不輸出。
- Next.js 的 `SecurityFatalError` 重跑機會只能用一次。若拆開重跑 `npm run build`，下一次整串 CI 開始建置時仍會觸發提示。要驗證整串 CI，在它因該提示結束後直接原樣重跑整串指令。

## 2026-12-02 第 3 批小修審查（克勞德）

- 色帶要量**整段寬度**，不能只量 390／1024／1279／1440。這次在 768～830px 解鎖時，色帶被擠到 665px 高，768～792px 還會水平溢出，但卡片指定的 4 種寬度都正常。版面從 `md:`（768）開始橫排時，至少要加量 768、820、900。
- 色帶標題的行數會跟著示範身分的名字長度變。訪客和「王淑芬（示範）」量到的行數不同，比較別人報的數字前，先確認用的是同一個身分。
- 同一段文字可能出現在好幾個元件。`/services#how` 的四步說明修好了，但確認報價頁和訂單頁用的是 `PurchaseSteps`，同一段字還有單字末行。修斷行時要用 grep 找出所有用到這段文字的地方。
- 新開的瀏覽器裡，模擬收件匣是空的。要量信件的斷行，得先在同一個瀏覽器裡核准一筆訂單，產生信件。
- `#how` 這個錨點是標題本身，不是整個區塊。要拍四步清單，改用 `section:has([data-testid="service-steps-list"])`。
- 自己寫的量測腳本放在 `tmp-*/node_modules/.review/`：eslint 和 tsc 都會略過 `node_modules`，`@playwright/test` 也能從上層的 `node_modules` 找到，不用事後再搬。

## 2026-12-02 第 4 批規劃（克勞德）

- **業主 12/02 Q1 取代前一條**：上面「第 3 批審查後小修第 2 輪」說「照常執行 `npm run guards`，G-04／G-12 可讀 `.env.example`」，這條已經**作廢**。現在 `.env.example` 一律不讀；G-04、G-12、`npm run guards`、`npm run ci` 都不執行，標「未執行：等業主決定」。
- `.env.example` 不只 G-04、G-12 會讀。`ci/__tests__/guards.test.mjs` 的「目前 repo 結構檢查通過」會對本 repo 跑 `anonymity-grep.mjs`，所以 `node --test ci/__tests__/*.test.mjs` 和 `npm test` 也會讀到。查「誰會讀某個檔」時，除了腳本本身，也要查測試裡有沒有呼叫它，而且是不是對真正的 repo 根目錄跑（沒帶 `--cwd`／`--dir` 時預設就是 repo 根目錄）。
- 不要對 repo 根目錄跑 `grep -r`，就算只想找檔名也不行。它會打開 `.env*` 和其他秘密檔。要搜尋時限定目錄（`grep -rn … app components lib`），或用 `git grep … -- <路徑>` 指定路徑。`git grep` 不指定路徑、或只用 `':!docs'` 排除時，仍然會搜到受追蹤的 `.env.example`。
- 做 build／e2e 用的副本時，`git ls-files -co` 的清單會包含受追蹤的 `.env.example`。複製和 sha256 比對前，先排除所有檔名以 `.env` 開頭的檔和其他秘密檔名。
- 色帶的橫排斷點改了以後，`scripts/screens-services.mjs` 的 `rightShrink` 斷言（`width >= 768`）要跟著改，不然 768～1023 的新量測會誤報。
- `SCREEN_SCOPE=services` 的截圖預設輸出到第 3 批的資料夾。別的批次要用時，一定要帶 `SCREEN_OUT_DIR`，不然會覆寫舊截圖。

## 2026-12-02 第 4 批施工（Coco）

- Playwright 調整 viewport 後，立即取色帶的 DOM 數值可能和下一張截圖不一致。這次在每次換寬度後等兩個 `requestAnimationFrame`，兩份副本的固定寬度讀值才和 64 對相同雜湊的 PNG 對上。第一輪量測另存 `tmp-b4/logs/.bak-first-resize/`。
- 從建置副本執行服務截圖腳本時，相對的 `SCREEN_OUT_DIR` 會寫到副本底下。這次等腳本成功後才將 `services/` 搬回第 4 批交接位置。
- 環境檔相關指令依 12/02 Q1 停在 `STOP.json`。兩份建置副本只使用篩選後各 359 檔的清單，`.env*` 為 0，再逐檔比對 sha256。

## 2026-12-02 第 4 批複查（克勞德）

- 主旨或標題改字後，**收件匣列表的主旨按鈕**也要量換行。這次站名從 5 字變 4 字，390 的「【已確認上課】仁品創課｜統計諮詢」變成第 2 行只剩「詢」。施工卡只量了信件內文段落，沒有量列表按鈕，所以沒抓到。改字面時，把同一段字出現的每個位置（列表按鈕、對話框標題、內文）都列進量測。
- 建副本時，不要在 shell 指令或 heredoc 裡寫環境檔的萬用字元（例如 `find … -name` 加環境檔樣式），就算只列檔名，專案 hook 也會擋；寫文件提到它時也一樣，改用 Write／Edit 工具。確認副本沒有環境檔，用檔案清單的 `grep -c` 就夠了（副本完全照清單複製）。
- 量色帶的「最高高度」要寫清楚範圍。768～1030 的掃描含 1024～1030 的橫排寬度，那段比 766px 的直排還高（未解鎖 125.75 > 124.19），不代表 768～1023 超標。比較「直排不高於 766px」時只算 768～1022。
- 「末行至少幾個字」要在卡片寫成數字，並和業主或使用者的說法對齊。這次卡片寫「至少 2 字」，複查指示寫「不得只剩 1～2 字」，兩種標準結果不同，報告裡兩種都要列。

## 2026-12-02 第 4 批收尾規劃（克勞德）

- 用 `--test-skip-pattern` 跳過單一測試時，pattern 要寫完整測試名稱，而且先 grep 確認只出現 1 次。`guards.test.mjs` 有「目前 repo 通過」（G-03）和「目前 repo 結構檢查通過」（G-12）兩個很像的名字，寫成「目前 repo」會把兩項一起跳過。
- 共用的字串常數改之前，先查還有誰在用。`uiCopy.contact` 除了模擬信底部，錯誤區塊 `ErrorBlock` 也在用，所以只能在信件元件裡改顯示，不能改常數。
- 「每封信都用公司 Email」要先分清服務信和課程信。課程信的寄件人和課程訂單頁的聯絡信箱都還是示範值，硬換成公司資料會前後不一致，這種情況要問業主，不要讓施工的人自己決定。
- 在副本裡跑 `node --test` 不一定比較安全。副本在原 repo 底下，不是獨立的 git repo，`vercel-config.test.mjs` 的 `git ls-files` 在副本裡會變成空清單，測試等於沒有檢查到東西。所以 node --test 照舊在原樹跑。
- 業主選了不推薦的選項（例如 Q-F1 選 C），規格裡「回這個就停下」的條款要一起改掉，而且開工前提、做法、不得做、量測、斷言、停下條件、文件追加句都要逐節對過；只改做法一節，施工的人會照舊停下或加錯斷言（例如留著「課程信不含公司 Email」的反向斷言）。改完 grep 一次「選 A／選 B／回 C」之類的舊字。
- 業主放寬一處例外時，SPEC 要把「不動的地方」列成表，寫清楚範圍只到哪裡，免得施工的人把例外當成可以順手改其他示範資料。

## 第 4 批收尾（Coco）

- 本機 Node v24.22.1 使用施工卡指定的完整 `--test-skip-pattern` 時，指令 exit 0、90 項通過，但報表總數是 90、跳過是 0，沒有 `# SKIP` 行。符合施工卡列出的停點，這輪只執行一次。紀錄在 `tmp-b4fix/logs/node-check.log`。
- 原樹 ESLint 也掃到既有 `tmp-b4r/.pwcache` 產物，因其中的 `_email` 未使用而報 1 個錯誤。這輪保留該快取與既有設定。紀錄在 `tmp-b4fix/logs/lint.log`。

- 2026-12-02 第 4 批收尾續跑，業主 19:21 接受 Node 已過濾測試的 90／0 報表。兩次原樹 lint 使用指定的兩條 `--ignore-pattern` 後均 exit 0，紀錄在 `tmp-b4fix/logs/lint-resume.log` 和 `lint-after.log`。
- 副本第一次 `npx next build` 報 `SecurityFatalError`，照卡片原樣重跑一次 exit 0，仍顯示安全提醒。兩次完整輸出在 `tmp-b4fix/logs/copy-build-1.log` 和 `copy-build-2.log`。
- 獨立瀏覽器量測腳本用 `jiti` 載入 TypeScript 時，需明確指定 `@/` 為施工副本根目錄。修正在暫存腳本中完成，第一次錯誤保留在 `tmp-b4fix/logs/measure.log.bak-*`。

## 2026-12-02 第 4 批收尾複查（克勞德）

- 要知道「這一批」改了什麼，不能只用 `git diff bbd9dad`，因為前幾批也都沒提交。用上一次複查留下、sha256 核對過的副本（例如 `tmp-b4r/node_modules/.bak-build/`），照同一份清單逐檔 `cmp`，就能精確列出這批改過的檔。
- Node 的 `--test-skip-pattern` 被排除的測試**不會**算進 `skipped`，連總數都會少 1，也不會有 `# SKIP` 行。要證明排除的只有那 1 項，到 spec 報表裡數名稱：要照跑的相近名稱（G-03「目前 repo 通過」）出現 1 次，被排除的出現 0 次。
- 中文用 `text-balance` 只求每行一樣長，可能從專有名詞中間斷開（例如「仁品創／課」）。量末行字數時，也要看斷點有沒有落在公司名稱或關鍵詞中間，一起寫進報告讓業主判斷。
- 判斷伺服器有沒有起來，看 `ss -ltn` 有沒有在監聽那個埠，不用 HTTP 工具（hook 會擋）。
