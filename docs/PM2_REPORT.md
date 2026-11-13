# PM2 執行報告

執行：Coco；規格：docs/plan/PM2_plan.md（自動修正 1～7）；2026-11-03 開工，2026-11-04 續做。

本輪狀態：T6 已完成（`2ae909e`）；**T7 依 §8.0.7 隔離診斷重現既有 checkout 斷言失敗（23 通過／17 失敗，exit 1），停下，未提交、未推送**。依修正卡未執行完整 CI 重跑及後續步驟。前幾輪停工紀錄保留，最新錯誤原文及建議見最末節。報讀器實機未驗證。

以上「本輪狀態」保留 §8.0.7 停工當時紀錄；本次 §8.0.8 的修正與驗證結果見最末「T7 接續」節及更新後的 T7／A14 列。

## 開工基準（T0）

- git fetch origin 完成，origin/main = d142dd7；由此建立 phase/pm2-auth，未使用 phase/vercel-deploy。
- §2.2 所列修改檔全部存在。既有未追蹤檔保留且不加入提交。
- Q1～Q10：全部依 ★ 建議，業主已定案（2026-11-03 20:11）。
- 指定範本已讀：app/dev/identity/route.ts、app/(public)/checkout/course/[id]/actions.ts、components/domain/CheckoutForm.tsx。
- Next 本機文件（node_modules/next/dist/docs/ 下）：
  - 01-app/03-api-reference/04-functions/cookies.md
  - 01-app/02-guides/server-actions.md
  - 01-app/02-guides/forms.md（useActionState）
  - 01-app/01-getting-started/15-route-handlers.md
  - 01-app/03-api-reference/04-functions/redirect.md
  - 01-app/03-api-reference/03-file-conventions/page.md（Promise searchParams）
  - 01-app/03-api-reference/03-file-conventions/proxy.md
- CI exit 0：Vitest 254 通過（15 檔）、守門 29 通過、E2E 130 通過／4 略過；對比 198 組，非預期失敗 0。

## 各卡紀錄

T0：不 commit 程式，報告草稿留至 T7 提交。


T1：commit `a3cacf9`（feat(pm2): T1 auth rules, signup cookie and demo accounts）。
- lint、typecheck exit 0；Vitest 332 通過（17 檔）、守門 29 通過／0 失敗。
- 首輪 typecheck 的索引可能為 undefined 錯誤已修正一次，重跑通過。
- 無施工偏離。規格既定的 cookie／張雅婷 email 偏離留待 T7 主持人手冊說明。

T2：commit `966f47b`；自動修正 2 已實作。
- lint、typecheck exit 0；Vitest 332 通過、守門 29 通過。
- 三個指定 grep：1／1／0 筆。
- 390×844 瀏覽器實測：註冊成功、完整信箱、登入／忘記密碼／示範收件匣連結目的地與文字符合；收件匣新增 1 封驗證信；proto_signup HttpOnly、SameSite=Lax、path=/。
- 無施工偏離；依修正卡補 5 鍵。

T3：commit `66dc197`（feat(pm2): T3 verification branches, expired links and shared login）。
- lint、typecheck exit 0；Vitest 332 通過、守門 29 通過。
- 390px 瀏覽器實測 GET 未改 proto_signup；A 支 email／next 預填，錯密碼清空、正確註冊密碼回課程且身分 m_new；B 支成功；已用連結／無參數確認頁導失效；email 重寄成功。
- 面板切 B 成功；未解鎖 403、非法值 400；重設清除兩個新 cookie。無施工偏離。


T4：commit `9018ea2`（feat(pm2): T4 login page, unverified checkout block, distinct branch apply button）。
- 續做時 git fetch origin 完成，origin/main 仍為 `d142dd7`，沒有新提交；保留 T1～T3 與三個未提交的 T4 修改。
- 重新閱讀上列 Next 本機文件與三個指定範本、PM2_plan 全文及 claude_2.log 修訂交接。
- 自動修正 3 的四項檢查：applyBranch 文案 1 筆、c.apply 1 筆、c.applyBranch 1 筆、demo-panel.spec.ts 未修改。
- lint、typecheck exit 0；Vitest 332 通過（17 檔）、守門 29 通過。
- 指定全套 CI `(unset CLOUDFLARE_STREAM_API_TOKEN; E2E_PORT=3190 npm run ci)` exit 0，E2E 130 通過／4 略過。390／1280 的「鍵盤切換管理員與會員，管理區維持權限」均通過。
- 390px 瀏覽器實測：4 固定身分與已驗證 m_new 均能從 /login 成功登入，cookie 身分正確；面板「套用」與「套用分支」各 1 個，切 B 後 cookie=b、重開面板 B 仍選取。
- 無施工偏離；T3 commit `66dc197` 的同名按鈕依自動修正 3 於此卡修正。

T5：停工，未提交（依 §3.5.1、§8.1(3)）。
- 已施工 AccountMenu、SignOutButton、clearAllDraftsOnSignOut、POST /auth/signout、首頁登出提示、/me 按鈕與 layout 頁首 actions、新增 signout-drafts.test.ts。
- 首輪 typecheck 的 fake storage 型別錯誤修正一次後通過。lint、typecheck exit 0；Vitest 334 通過（18 檔）、守門 29 通過；本機正式 build exit 0。
- 390×844 深色訪客 /signup 頁首溢出：header.scrollWidth=405，document.documentElement.clientWidth=390，document.scrollWidth=405；選單右緣 404.75px。
- 錯誤原文：`Error: T5 390px header overflow: header.scrollWidth=405 > document.documentElement.clientWidth=390`。
- 截圖：`/tmp/pm2-t5-header-overflow-390-dark.png`。未調整 SiteHeader 或其他版面；未繼續其他人工驗收、T6、T7。
- 建議：規劃者修訂手機頁首配置及可修改檔案後續做。停工資訊已寫入 docs/handoff/PM2/STOP.json（type=spec）。
- T5 修改保留未提交；未推送、未部署。T6／T7 CI、16 張交付截圖、最終 A1～A17 對照與主持人手冊尚未完成；報讀器實機未驗證，延後至 PC-5 實機到位。


## T5 續做與再次停工（2026-11-04，自動修正 4）

- 續做分支 `phase/pm2-auth`，HEAD `9018ea2`；`git fetch origin` 成功，`origin/main` 仍為 `d142dd7`，`git log --oneline d142dd7..origin/main` 無輸出。保留原 T5 未提交修改與既有未追蹤檔。
- 開工重讀 PM2_plan 全文、AGENTS.md、上列七份 Next 本機文件（proxy 閱讀 API／cookies／headers 相關段落）與三份指定範本。Q1～Q10 全部「業主已定案」；手機訪客頁首收進 ☰ 亦為「業主已定案」。
- §8.0.4 已實作：SiteHeader 新增 HeaderMenuLink、menuLinks、手機選單驗證連結與 header-menu-toggle；layout 傳 authLinks，桌機組使用 hidden items-center gap-2 md:flex。其他 T5 工作保留。
- 四項指定 grep 結果依序 1／3／1／1，符合要求；git diff --check 通過。
- `npm run lint && npm run typecheck && npm test` exit 0：Vitest 334 通過（18 檔）、守門 29 通過／0 失敗。
- `(unset CLOUDFLARE_STREAM_API_TOKEN; E2E_PORT=3190 npm run ci)` exit 0：Vitest 334 通過、守門 29 通過、E2E 130 通過／4 略過。CI 記錄 `/tmp/pm2b-t5-ci.log`。
- 390×844 深色訪客 `/`、`/courses/academic-teaching-agent`、`/signup`、`/login`，收合與展開各量一次，8 次皆為 header.scrollWidth=390、documentElement.scrollWidth=390、clientWidth=390。舊 STOP.json 的訪客溢出已由本次未提交修改修正（尚無 T5 commit）。
- 訪客兩個 auth testid 各 2 個；390px 展開後各 1 個可見；點註冊導至 `/signup?next=%2Fcourses%2Facademic-teaching-agent`。1280px 各 1 個可見、選單 toggle 隱藏；外觀截圖 `/tmp/pm2-t5-header-1280-dark-guest.png`。
- 鍵盤：390px focus「選單」、Enter 展開，Tab 依序為首頁、課程、我的學習、示範工具、登入、註冊，通過。
- 訪客展開截圖 `/tmp/pm2-t5-header-390-dark-guest-open.png`。
- **停工條件 §8.1(3)**：390×844 深色 `m_wang` 首頁仍溢出，header.scrollWidth=443、documentElement.scrollWidth=443、clientWidth=390。實際錯誤原文：`Error: T5 390px header overflow: {"header":443,"document":443,"width":390}`。
- 失敗截圖 `/tmp/pm2b-t5-overflow.png`，驗收記錄 `/tmp/pm2b-t5-acceptance.log`，暫存量測腳本 `/tmp/pm2b-t5-check.mjs`（不提交）。截圖可見帳號名稱擠成直行，選單超出視窗右側。
- 依規格立即停止，不自行修改已登入頁首配置；`m_new` 後續量測與其他剩餘驗收未執行，不宣稱通過。
- 建議處理選項：規劃者修訂 §8.0.4 已登入手機頁首配置與對應驗收，例如允許帳號選單收進 ☰，或規定精簡帳號觸發鈕／其他可用空間配置；待修正規格後續做。
- 本次無額外施工偏離；T5 未完成、未提交，T6／T7 未開始；未推送、未開 PR、未合併、未部署。實機報讀器「未驗證，延後至 PC-5 實機到位」。
- 本次停止資訊已寫入 `docs/handoff/PM2b/STOP.json`（type=spec）。

## T5 完成（2026-11-04，自動修正 5）

- 本次重讀 PM2_plan 全文（含 §8.0.5）、AGENTS.md、上述七份 Next 文件及三份範本、docs/handoff/PM2b/claude_0.log；git fetch origin 成功，origin/main 仍為 d142dd7，無新提交。
- 保留原 T5 工作；SiteHeader 加 menuExtra，layout 傳手機 AccountMenu 並以 hidden md:block 包住桌機組；AccountMenu 本身未改。
- 指定 grep：自動修正 4＝1／3／1／1；自動修正 5＝4／1／1／2。lint、typecheck、npm test exit 0（Vitest 334、守門 29）；指定全套 CI exit 0（E2E 130 通過／4 略過）。記錄 /tmp/pm2c-t5-unit.log、/tmp/pm2c-t5-ci.log。
- 訪客 4 頁收合／展開 8 次、m_wang／m_new 首頁收合／展開 4 次，全部 header=390、document=390、clientWidth=390。兩種會員 account-menu 各 2 個，390 收合 0 可見、展開 1 可見；1280 各 1 可見。非訪客 auth testid 各 0；訪客各 2，展開手機或桌機各 1 可見。頁首註冊連結 next 正確。
- 鍵盤：訪客 summary Enter 後 Tab 依序經四個導覽、登入、註冊；m_wang 經四個導覽到帳號按鈕，Enter 開啟並以方向鍵到登出項目。兩會員均可由手機選單登出，網址 /?signedOut=1、signed-out-notice 可見。暫存腳本最初把王淑芬焦點文字寫成無「（示範）」的全等斷言，依既有 identityNames 修正一次後全部通過，未更動產品文字。
- 截圖：/tmp/pm2-t5-header-390-dark-guest-open.png、/tmp/pm2-t5-header-390-dark-mwang-open.png；桌機外觀 /tmp/pm2-t5-header-1280-dark-guest.png、/tmp/pm2-t5-header-1280-dark-m_wang.png、/tmp/pm2-t5-header-1280-dark-m_new.png。量測記錄 /tmp/pm2c-t5-acceptance.log。
- 舊 PM2 STOP.json 訪客溢出與 PM2b stop_0.json 已登入溢出均已修正；無額外施工偏離。手機頁首定案標「業主已定案」，自動修正 4／5 列入 T7 偏離清單。
- T5 commit：`e4bcef4`（feat(pm2): T5 header auth links in mobile menu, account menu and sign-out）。舊兩次手機頁首溢出均由此 commit 修正。

## T6 測試施工紀錄

- 新增 e2e/helpers/auth.ts、auth-signup.spec.ts、auth-login.spec.ts、auth-signout.spec.ts；clickHeaderAuth／openAccountMenu 依自動修正 4／5 先展開手機選單並篩選可見組。
- SHELL_PAGES 只加 /signup、/auth/link-expired；a11y.spec.ts 的獨立頁面清單只加相同兩頁。其他既有 spec 不改。
- 每案清 cookie／storage；全流程攔截外部網路。新 auth 頁面與狀態在 axe 輔助函式另驗 HTML／RSC noindex 與匿名（有禁用字串時）；無禁用字串時僅結構檢查並註記，不冒稱完成字串掃描。
- 首輪 typecheck 標頭集合推導包含 undefined，明確標為 Record<string,string>[] 修正一次後通過。
- 新測試第一次兩輪 80 通過／20 失敗：Alert 既有 aria-hidden 裝飾圖示 ⓘ 被文字全等斷言算入；只把新測試的提示文案改成包含 authCopy 常數，未改產品或既有測試。第二次 99 通過／1 失敗：SPA 驗證導頁後 axe 一次掃到 document-title: html；加明確等待站名 title 後再掃描，不忽略規則。補讀 Next 01-app/01-getting-started/14-metadata-and-og-images.md 的 Streaming metadata 段落。
- 最終新 spec --repeat-each=2 exit 0：100 通過（25 案 × 2 尺寸 × 2 次），記錄 /tmp/pm2c-t6-repeat-final.log。


## 歷次停工：T6 首次全套 CI 既有測試失敗（2026-11-04，已依自動修正 6 續做）

- T5 已完成並提交 `e4bcef4`；本次手機頁首修正通過全部量測。T6 尚未提交，T7 未開始、未推送。
- T6 指定完整 CI `(unset CLOUDFLARE_STREAM_API_TOKEN; E2E_PORT=3190 npm run ci)` **exit 1**。lint、typecheck 通過；Vitest 334 通過（18 檔），守門 29 通過，對比 198 組非預期不通過 0；E2E **175 通過／5 失敗／4 略過**（184 案）。記錄：`/tmp/pm2c-t6-ci.log`。
- 既有失敗：`[desktop-1280] e2e/no-network.spec.ts:22:1 G-05：殼頁與互動不產生任何對外請求`。錯誤原文：

```text
Test timeout of 30000ms exceeded.

Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "http://127.0.0.1:3190/courses/academic-teaching-agent", waiting until "networkidle"

at e2e/no-network.spec.ts:27:14
```

- 同次 CI 的新測試失敗（均桌機）：
  - auth-login.spec.ts:101，light 登入 axe：`Test timeout of 30000ms exceeded.`
  - auth-login.spec.ts:115，已驗證 m_new 登入：`Error: locator.fill: Test timeout of 30000ms exceeded.`，等待 login-email 可見／可編輯。
  - auth-signout.spec.ts:7，header 登出：`Test timeout of 30000ms exceeded.`；`Error: page.goto: net::ERR_ABORTED; maybe frame was detached?`，開 /login 等待 load。
  - auth-signout.spec.ts:7，me 登出：`Test timeout of 30000ms exceeded while setting up "page".`
- 以上新 spec 在前一個獨立 --repeat-each=2 執行已 100 通過，但完整 CI 的逾時原因尚未確認，不能據此宣稱 T6 通過，也未判定為環境問題。
- 依 PM2_plan §8.1(2)「既有測試失敗」立即停下；未修改 no-network.spec.ts、未重跑掩蓋失敗、未增加逾時或減少 workers。失敗的 Playwright 原始 error-context 保留在 test-results/ 對應目錄。
- T6 保留未提交：e2e/helpers/auth.ts、e2e/auth-signup.spec.ts、e2e/auth-login.spec.ts、e2e/auth-signout.spec.ts、e2e/helpers/session.ts、e2e/a11y.spec.ts。報告草稿、既有未追蹤檔均保留，不加入提交。
- 建議規劃者選項：①明確允許先以同一完整 CI 指令重跑一次，判斷逾時能否重現；②先核准調查執行資源與新 auth 測試隔離／等待條件，再修訂續做卡。不調整既有測試斷言。
- Q1～Q10 與手機頁首皆「業主已定案」。T7 的 16 張截圖、主持人手冊、完整 A1～A17 對照、最終 CI、A17 bundle grep 與推送均尚未執行；報讀器實機「未驗證，延後至 PC-5 實機到位」。
- 停止資訊寫入 docs/handoff/PM2b/STOP.json，type=spec。等待規劃者處理後從 T6 續做，不重做已完成 T5。

## T6 依自動修正 6 續做（2026-11-04）

- 重讀 PM2_plan 全文、AGENTS.md、上述七份 Next 本機文件與三份指定範本、docs/handoff/PM2b/claude_1.log。保留 T6 六個檔案原樣，沒有改動任何程式、測試或設定；未重建分支。
- `git fetch origin` 成功，origin/main 仍為 `d142dd7`，`git log --oneline d142dd7..origin/main` 無輸出。
- 前置檢查：3190 free；沒有 next start 服務（pgrep 只匹配檢查指令本身）；已追蹤變動僅 e2e/a11y.spec.ts、e2e/helpers/session.ts，其餘四個 T6 新檔未追蹤。既有未追蹤檔保留。
- 主機數字（只記錄）：nproc=8；free -m：Mem total=16002、used=10561、free=3157、shared=340、buff/cache=3013、available=5440；Swap total/used/free=0/0/0；uptime=`21:32:36 up 2 days, 19:18, 0 users, load average: 0.17, 1.88, 3.22`。
- 原紀錄 `/tmp/pm2c-t6-ci.log` 的 `Expected|Received` 為 0 筆，五例失敗均為規格定義的逾時類；lint、typecheck、Vitest、守門、build 已通過。
- 僅依 §8.0.6 以原完整指令重跑一次，`/tmp/pm2c-t6-ci-rerun1.log`：exit 0；Vitest 334（18 檔）、守門 29、E2E 180 通過／4 略過（1.2 分鐘）；既有 desktop G-05 14.0 秒通過。沒有增加 retries、timeout 或調整 workers。
- 結論：**原因未確認，重跑未重現**。首輪五例失敗名稱及錯誤原文保留於上一節。
- 提交前再次 `npm run lint && npm run typecheck && npm test` exit 0（Vitest 334、守門 29，`/tmp/pm2d-t6-test.log`）；commit `2ae909e` 僅含規格指定六檔。
- `git diff --quiet HEAD -- e2e/no-network.spec.ts playwright.config.ts` exit 0；未更動 G-05、Playwright 設定或任何既有斷言。無額外偏離。

## 不穩定測試

| 執行 | 紀錄 | 結果 |
| --- | --- | --- |
| T6 第一次完整 CI | `/tmp/pm2c-t6-ci.log` | exit 1；Vitest 334、守門 29、E2E 175 通過／5 失敗／4 略過 |
| T6 依 §8.0.6 原指令重跑一次 | `/tmp/pm2c-t6-ci-rerun1.log` | exit 0；Vitest 334、守門 29、E2E 180 通過／4 略過 |
| T7 首次 CI 與 §8.0.7 隔離 | `/tmp/pm2d-t7-ci.log`、`/tmp/pm2d-t7-isolate.log` | 首次 CI exit 1：179 通過／1 失敗／4 略過；desktop-1280 checkout.spec.ts:187 第 195 行 Expected not checked／Received checked，隔離 23 通過／17 失敗。→ 已依 §8.0.8 修正（見 T7 接續節），不再列為待觀察 |

五例皆 desktop-1280：`auth-login.spec.ts:101` light 登入 axe、`:115` 已驗證 m_new 登入、`auth-signout.spec.ts:7` header／me 兩例、`no-network.spec.ts:22` G-05。新 spec 前置重複測試 `/tmp/pm2c-t6-repeat-final.log` 為 100 通過。結論為「原因未確認，重跑未重現」，列待觀察；沒有以改測試、調整 workers 或逾時來處理，也沒有做隔離診斷（重跑成功，未達隔離條件）。

## T7 文件與交付

- `scripts/screens.mjs` 新增 `SCREEN_SCOPE=pm2`，只產生指定四種狀態、兩尺寸、深淺兩主題。執行 `SCREEN_SCOPE=pm2 E2E_PORT=3190 npm run screens` exit 0，新增 16 張圖；既有截圖未變。記錄 `/tmp/pm2d-t7-screens.log`。抽查四種狀態的實際圖像，文字、錯誤摘要、分支 A、未驗證提示可見。
- 鍵盤驗證：390×844 深色、1280×800 淺色；註冊空送出→摘要自動聚焦→Tab／Enter 點摘要連結→姓名欄聚焦；輸入資料、Space 切換密碼 aria-pressed；送出、重寄、按鈕停用；登入未驗證→重寄；開信→CTA→完成驗證；錯密碼→摘要聚焦與密碼清空→正確登入；手機先展開選單→帳號按鈕→方向鍵選登出→Enter；另從 `/me` 用 Space 登出。以上互動無滑鼠、無程式強制 focus／click／fill，使用 Tab、Enter、Space、方向鍵與鍵盤文字輸入。兩尺寸均通過，沒有對外請求。
- 暫存鍵盤腳本 `/tmp/pm2d-t7-keyboard.mjs`、記錄 `/tmp/pm2d-t7-keyboard.log`（exit 0）。另以本機 POST 驗證重設清除五個指定 auth／host／clock cookies，兩尺寸通過；先前 T3 已驗證面板切分支及重設。
- VoiceOver（iOS Safari）／TalkBack（Android Chrome）：**未驗證，延後至 PC-5 實機到位**；以上 Chrome 鍵盤驗證不代替實機報讀器。
- A17：`grep -r -l -F 'demo-pass-2026' .next/static` 回 1（代表無匹配）、輸出 0 行；記錄 `/tmp/pm2d-t7-password-matches.log`。最終 CI build 後複查仍 0 行，記錄 `/tmp/pm2d-t7-password-final.log`。
- 主持人手冊 `docs/pm2-notes.md` 包含固定示範密碼、A／B 切換、重設、偏離及測試數。
- T7 最終 CI：指定指令 exit 1；lint、typecheck、build 通過，Vitest 334（18 檔）、守門 29、E2E 179 通過／1 失敗／4 略過。非逾時類，依 §8.1(2) 停下，不重跑、不改既有測試、不提交 T7。記錄 `/tmp/pm2d-t7-ci.log`。

## 每卡提交與測試總表

| 卡 | commit | lint／typecheck | Vitest／守門 | 完整 CI E2E |
| --- | --- | --- | --- | --- |
| T0 | 不提交程式 | 通過 | 254／29 | 130 通過／4 略過 |
| T1 | `a3cacf9` | 通過 | 332／29 | 本卡未要求 |
| T2 | `966f47b` | 通過 | 332／29 | 本卡未要求 |
| T3 | `66dc197` | 通過 | 332／29 | 本卡未要求；同名按鈕於 T4 自動修正 3 處理 |
| T4 | `9018ea2` | 通過 | 332／29 | 130 通過／4 略過 |
| T5 | `e4bcef4` | 通過 | 334／29 | 130 通過／4 略過 |
| T6 | `2ae909e` | 通過 | 334／29 | 重跑 180 通過／4 略過；新 spec 重複 100 通過 |
| T7 | 本文件所在提交（`docs(pm2): T7 screenshots, host notes and report`） | 通過 | 334／29 | **180 通過／4 略過，exit 0**；`/tmp/pm2e-ci.log` |

## A1～A17 驗收對照

以下 E2E 除註明外均在 mobile-390 與 desktop-1280 執行，T6 重跑已通過；最終 CI 結果另記於 T7。

| 驗收 | 對應測試／人工紀錄 | 結果與限制 |
| --- | --- | --- |
| A1 | `auth-signup.spec.ts`「E-P2-01：分支 A、GET 不驗證、錯誤密碼後以註冊密碼回原課程」 | 通過；課程頁頁首註冊、完整信箱、一封正確主旨驗證信、落地頁僅完成按鈕、GET 無 set-cookie、內嵌 email／next 預填、註冊密碼登入返回課程 |
| A2 | 同 A1 | 通過；另一密碼顯示統一錯誤、清空密碼、身分仍訪客，再用原密碼成功 |
| A3 | `auth-login.spec.ts`「E-P2-02：未驗證不能登入、可重寄；只有 m_new 未驗證阻擋確認購買」 | 通過；正確密碼未驗證仍訪客，重寄後兩封信；m_new 無帳號 cookie 被擋、無 checkout-form，訪客仍有表單 |
| A4 | `auth-login.spec.ts` 四例「E-P2-03：固定帳號 m_wang／m_chen／m_chang／admin 登入成功」及「錯密碼與不存在的 email 使用同一錯誤」 | 通過；可見帳號名稱與 identityNames 一致 |
| A5 | `auth-login.spec.ts`「E-P2-03：next 回確認頁未建立訂單；外站 next 導回首頁」 | 通過；確認頁表單可見、非 orders 路徑、沒有 orders 資料；外站 next 回首頁 |
| A6 | `auth-signup.spec.ts`「E-P2-01：分支 B 驗證即登入並標示目前分支」及 A1 | 通過；B 身分 m_new、帳號選單兩個 DOM 實例，A／B 頁角分支標記均存在 |
| A7 | `auth-signout.spec.ts` 兩例「E-P2-04：header／me 登出清兩種草稿、保留帳號與其他 cookie／資料」 | 通過；draft／手機暫存清除，主題、訂單、進度、信件、seed 標記與帳號 cookie 保留；首頁提示、/me 重導登入；GET signout 405 |
| A8 | `auth-signup.spec.ts`「E-P2-05：24 小時、統一重寄訊息、按鈕停用與改信箱回填」；失效案例與 `openLatestVerifyMail` 的信件效期斷言 | 通過；24 小時文案、重寄訊息與 authCopy 完全一致、沒有剩餘數字／秒數，已重寄按鈕停用 |
| A9 | `auth-signup.spec.ts` 三例「E-P2-06：寄出後 24 小時又 1 分失效」「用過的連結失效」「重寄後舊信連結失效、失效頁三種 email 回應完全相同」 | 通過；三種失效都到失效頁，三種 email 重寄後 main.innerText 相同 |
| A10 | `auth-signup.spec.ts`「E-P2-01：註冊錯誤摘要聚焦、欄位保留與密碼顯示狀態」 | 通過；三條錯誤順序、摘要焦點、點連結聚焦姓名、非 example.com 與短密碼、值保留 |
| A11 | A8 的 E-P2-05 | 通過；改信箱後姓名與 email 預填，密碼空 |
| A12 | `auth-signup.spec.ts`「E-P2-05：固定身分註冊同樣請收信、收件匣沒有驗證信」 | 通過；請收信頁照常、收件匣空狀態 |
| A13 | auth-signup 的 dark／light「註冊錯誤、請收信、失效頁」「驗證落地與 A／B 結果」；auth-login 的 dark／light「登入錯誤與未驗證狀態」；既有 a11y 頁面清單 | 通過；兩尺寸、深淺主題 serious／critical 0；掃描前等待正確 metadata title |
| A14 | 指定完整 CI，T0 與 T6／T7 統計 | **通過**：`/tmp/pm2e-ci.log` exit 0，Vitest 334（18 檔）／守門 29／E2E 180 通過、4 略過；T0 基準 254／29／130 通過、4 略過。首次 exit 1（既有 checkout 案例斷言失敗），§8.0.7 隔離 17／40 失敗可重現；依 §8.0.8 修正 `CheckoutForm` 後隔離 40／40、全套 CI exit 0 |
| A15 | `anonymity.spec.ts` G-12 結構檢查、`no-network.spec.ts` G-05；新 auth spec 的 fixture 與 `assertAuthAxe` | 新頁納入，通過；沒有對外請求；未提供禁用字串，真名字串掃描未驗證，只有結構檢查與 noindex 驗證 |
| A16 | T7 人工檢查紀錄 | **未驗證，延後至 PC-5 實機到位**；不能宣稱完成實機報讀器冒煙 |
| A17 | T7 client bundle `grep -r` | 通過；最終 build 後複查匹配 0 筆，`/tmp/pm2d-t7-password-final.log` |

頁首附加驗收：`auth-login.spec.ts` E-P2-07 深色訪客四頁與 m_wang／m_new，兩尺寸均通過，390 收合／展開不溢出及 DOM／可見數量符合自動修正 4／5。T5 12 次人工量測皆 header=390、document=390、clientWidth=390；訪客與會員展開截圖路徑見 T5 段落。早先 PM2 STOP.json 與 PM2b stop_0.json 的頁首溢出由 `e4bcef4` 修正。

## Q1～Q10 狀態

全部依業主 2026-11-03 20:11 回覆標為「業主已定案」，沒有「依建議、待確認」項目。

| 題 | 決定 | 狀態 |
| --- | --- | --- |
| Q1 | A，HttpOnly cookie、密碼只存雜湊 | 業主已定案，已實作 |
| Q2 | A，註冊限 @example.com | 業主已定案，已實作 |
| Q3 | A，PM2 保留訪客進確認頁，PM3 再處理登入閘 | 業主已定案，已實作 |
| Q4 | A，條款一句說明＋佔位、不加勾選 | 業主已定案，已實作 |
| Q5 | A，重寄停用到離開或重新整理 | 業主已定案，已實作 |
| Q6 | A，固定示範密碼，值僅在指定 server-only 檔、E2E helper、主持人手冊 | 業主已定案，已實作；值見 pm2-notes |
| Q7 | A，預設驗證後未登入 | 業主已定案，已實作；B 可切換 |
| Q8 | A，張雅婷維持 chang.demo@example.com | 業主已定案，已實作 |
| Q9 | A，無 next 登入回首頁 | 業主已定案，已實作 |
| Q10 | A，一般推送 phase/pm2-auth，不開 PR、不合併、不部署 | 依業主 2026-11-04 23:18 決定，本輪不推送；Q10 推送待業主另行指示 |

手機頁首（業主 2026-11-04）：登入／註冊收進 ☰，「業主已定案」；已登入帳號選單依同一定案延伸收進 ☰（自動修正 5），已實作驗證。

## 偏離、未完成與延後

- 依業主 2026-11-04 23:18 決定，修改 §2 以外的 PM1 檔案 `components/domain/CheckoutForm.tsx`（§8.0.8）。

- 完整偏離清單見 `docs/pm2-notes.md`：cookie 方案、Menu 說明行、張雅婷 email、引號、T3 排序、補鍵／span、套用分支按鈕、手機訪客及會員選單、逾時重跑。均由規格或業主定案指定，沒有自行擴充行為。
- 實機報讀器 A16 未驗證，延後至 PC-5；G-12 真名字串比對因未提供禁用字串而未驗證。四例 E2E 略過包含兩尺寸的禁用字串掃描，以及各一例裝置限定測試在另一尺寸略過。
- 不穩定測試原因未確認，保留首輪失敗與重跑結果供追蹤。
- 真寄信、正式驗證後 session 決策（S6）、找信文案實測（V4）、重寄上限數字（畫面 Q08 佔位）維持規格後續事項；這個 Q08 佔位與本規格已定案的 Q8 email 題不同。
- 付款、訂單持久化、忘記密碼、我的學習內容皆未列入本次施工；未合併、未開 PR、未部署。

## T7 停工與接續（§8.0.7 自動修正 7）

卡號 T7；已產生 16 張截圖、完成鍵盤兩尺寸驗證與 A17、主持人手冊及報告草稿。T6 commit `2ae909e` 保留；T7 的 `scripts/screens.mjs`、兩份文件與 16 張新截圖全部保留未提交。

指定指令 `(unset CLOUDFLARE_STREAM_API_TOKEN; E2E_PORT=3190 npm run ci)`，記錄 `/tmp/pm2d-t7-ci.log`，exit 1：Vitest 334（18 檔）、守門 29、E2E 179 通過／1 失敗／4 略過；lint、typecheck、build 通過。失敗為 `[desktop-1280] e2e/checkout.spec.ts:187:1 › 瀏覽器返回：登入交接消耗一次，發票與同意清空`。

錯誤原文：

```text
Error: expect(locator).not.toBeChecked() failed

Locator:  getByTestId('terms-consent')
Expected: not checked
Received: checked
Timeout:  5000ms

Call log:
  - Expect "not toBeChecked" getByTestId('terms-consent') with timeout 5000ms
  - waiting for getByTestId('terms-consent')
    14 × locator resolved to <input required="" type="checkbox" id="terms-consent" aria-required="true" name="termsAccepted" data-testid="terms-consent" aria-describedby="terms-box" class="size-5 flex-none accent-cta"/>
       - unexpected value "checked"

  193 |   await expect(page.getByTestId("checkout-form")).toHaveAttribute("data-ready", "true");
  194 |   await expect(page.getByTestId("buyer-phone")).toHaveValue("0912-345-678");
> 195 |   await expect(page.getByTestId("terms-consent")).not.toBeChecked();
      |                                                       ^
  196 |   if (!(await page.getByTestId("tax-id").isVisible())) await page.getByTestId("invoice-toggle").click();
  197 |   await expect(page.getByTestId("tax-id")).toHaveValue(""); await expect(page.getByTestId("invoice-title")).toHaveValue("");
  198 |   await page.reload();
    at /workspace/ai-teaching-prototype/e2e/checkout.spec.ts:195:55
```

原始頁面快照保留於 `test-results/checkout-瀏覽器返回：登入交接消耗一次，發票與同意清空-desktop-1280/error-context.md`。此失敗有 Expected／Received 斷言不符，**不適用 §8.0.6 重跑例外**。未再次跑 CI 或隔離測試，未修改 checkout.spec.ts／CheckoutForm，未調整逾時或 workers，不推論原因。

建議處理選項（等待規劃者修訂卡片後才能施工）：

1. 明確核准一次隔離診斷及瀏覽器返回生命週期調查，保留現有斷言，依證據決定是否需要納入 `components/domain/CheckoutForm.tsx` 等目前 §2 以外的修正範圍。
2. 若規劃者要先確認非逾時失敗是否重現，需另訂允許重跑的精確指令、次數與停下條件；現行 §8.0.6 不能套用。

目前不宣稱 PM2 全部完成；A14、T7 commit、Q10 推送尚未完成。無新增施工偏離；停下資訊寫入 `docs/handoff/PM2b/STOP.json`（type=spec），等待後續指示。


### 最新停工：§8.0.7 第 2 步隔離診斷重現（2026-11-04）

- 本次重讀 PM2_plan 全文（含自動修正 7）、AGENTS.md、三份指定範本、`docs/handoff/PM2b/claude_2.log`。重讀開工基準所列 Next 本機文件（proxy 為 API／cookies／headers 相關段落），另讀 `01-app/01-getting-started/16-proxy.md`。沒有改任何程式或測試。
- 第 1 步前置檢查全部符合：分支 `phase/pm2-auth`、HEAD `2ae909e`；已追蹤修改只有 ` M scripts/screens.mjs`；指定受測程式與 `2ae909e` 比對 exit 0，checkout spec／CheckoutForm 與 `d142dd7` 比對 exit 0；原 CI log 的 ✘ 為 1；pm2 截圖 16 張；3190 free。本機既有 `origin/main=d142dd7`；本次未執行 fetch。
- 主機數字（只記錄）：nproc=8；free -m：Mem total=16002、used=10399、free=3230、shared=340、buff/cache=3103、available=5602；Swap total/used/free=0/0/0；uptime=`21:45:48 up 2 days, 19:31, 0 users, load average: 0.53, 1.87, 2.95`。
- 第 2 步只執行指定隔離指令一次：

```bash
(unset CLOUDFLARE_STREAM_API_TOKEN; E2E_PORT=3190 npm run e2e -- e2e/checkout.spec.ts:187 --repeat-each=20 --workers=4) > /tmp/pm2d-t7-isolate.log 2>&1; echo "EXIT=$?"
```

- 實際輸出：`EXIT=1`、`17 failed`、`23 passed (39.1s)`，共 40 次。`mobile-390` 11 通過／9 失敗；`desktop-1280` 12 通過／8 失敗。全部為 `e2e/checkout.spec.ts:187:1`「瀏覽器返回：登入交接消耗一次，發票與同意清空」，全部在第 195 行同意框斷言失敗。
- 隔離 log 中失敗執行編號：mobile-390＝1、7、6、8、11、12、15、16、17；desktop-1280＝24、27、31、32、33、34、35、36（編號為 Playwright 輸出）。17 個錯誤均為下列原文，完整 call log 與各次 project 見 `/tmp/pm2d-t7-isolate.log`：

```text
Error: expect(locator).not.toBeChecked() failed

Locator:  getByTestId('terms-consent')
Expected: not checked
Received: checked
Timeout:  5000ms

at /workspace/ai-teaching-prototype/e2e/checkout.spec.ts:195:55
```

- 判定：依 §8.0.7 第 2 步「任何失敗 → 可重現，停下，不跑第 3 步」。原因未確認；不將規劃者未證實的生命週期假說寫成結論。沒有跑完整 CI 重跑、A17 重查、提交前檢查或推送；沒有調整 workers、retries 或逾時，隔離的 workers=4 為卡片原指令。
- 診斷後再次確認受測程式與 `2ae909e` 一致、3190 free。T7 的 `scripts/screens.mjs`、兩份文件與 16 張截圖全部保留未提交；本輪僅更新報告與 STOP 交接，無施工偏離、無新 commit；HEAD 仍為 `2ae909e`。
- 完整 CI 最新結果仍為原 `/tmp/pm2d-t7-ci.log`：exit 1，Vitest 334／守門 29／E2E 179 通過、1 失敗、4 略過。A14、T7 commit、Q10 推送仍未完成；A16 未驗證，延後至 PC-5 實機到位。
- 建議處理選項：依 §8.0.7 末段，由規劃者另訂 PM1 `CheckoutForm` 回上一頁的表單狀態調查卡，明列可修改檔案、精確診斷指令、驗收與停下條件；目前 `CheckoutForm.tsx` 不在 PM2 §2，不自行修正，也不再重跑。
- 停止資訊已寫入 `docs/handoff/PM2b/STOP.json`（type=spec），等待修訂卡片。


## T7 接續：CheckoutForm 返回狀態修正（§8.0.8 自動修正 8）

【業主決定 2026-11-04 23:18】授權調查並修正 CheckoutForm 瀏覽器返回後同意與發票狀態未清空的問題（擴大範圍至 components/domain/CheckoutForm.tsx），完成 T7 並 commit；不推送。

前置檢查（§8.0.8.2）依序結果如下；皆符合卡片，沒有重建分支或執行 fetch：

| 指令／檢查 | 實際結果 |
| --- | --- |
| `git branch --show-current` | `phase/pm2-auth` |
| `git rev-parse --short HEAD` | `2ae909e` |
| `git status --short` 排除未追蹤檔 | 只有 ` M scripts/screens.mjs` |
| 與 `2ae909e` 比對 app、components、lib、fixtures、e2e、tests、ci、playwright.config.ts、next.config.ts、package.json、package-lock.json | exit 0，印出 `code == 2ae909e` |
| `ls docs/screens/pm2-*.png` 計數 | 16 |
| `test -f` 兩份 T7 文件 | 印出 `T7 docs present` |
| 3190 監聽埠檢查 | `3190 free` |
| `git ls-files -s e2e tests ci playwright.config.ts package.json package-lock.json` | 已寫入 `/tmp/pm2e-lock-before.txt` |
| `git hash-object e2e/checkout.spec.ts` | `8f14b5081fc4e6827ea202c60db259aec9c75d4a`，寫入 `/tmp/pm2e-spec-sha.txt` |

本次重讀 `docs/plan/PM2_plan.md` 全文、`AGENTS.md` 與三份指定範本：`app/dev/identity/route.ts`、`app/(public)/checkout/course/[id]/actions.ts`、`components/domain/CheckoutForm.tsx`。本次讀過的 Next 本機文件（相對 `node_modules/next/dist/docs/`）：

- `01-app/03-api-reference/04-functions/cookies.md`
- `01-app/02-guides/server-actions.md`
- `01-app/02-guides/forms.md`（useActionState）
- `01-app/01-getting-started/15-route-handlers.md`
- `01-app/03-api-reference/04-functions/redirect.md`
- `01-app/03-api-reference/03-file-conventions/page.md`（Promise searchParams）
- `01-app/01-getting-started/16-proxy.md`
- `01-app/03-api-reference/03-file-conventions/proxy.md`（開頭、Using Cookies、Setting Headers）

診斷（§8.0.8.3；只記錄數字）：

| 步驟 | log | exit／數字 |
| --- | --- | --- |
| 現行程式重新建置 | `/tmp/pm2e-build-base.log` | exit 0；未重跑 |
| 基準重現，repeat-each=20、workers=4 | `/tmp/pm2e-diag-base.log` | exit 1；30 通過／10 失敗，共 40；mobile-390 16 通過／4 失敗、desktop-1280 14 通過／6 失敗 |
| 單 worker 對照，repeat-each=20、workers=1 | `/tmp/pm2e-diag-w1.log` | exit 1；34 通過／6 失敗，共 40 |

基準位置統計原輸出：`60 checkout.spec.ts:187:1`、`10 checkout.spec.ts:195:55`。失敗錯誤為 `Error: expect(locator).not.toBeChecked() failed`、`Expected: not checked`／`Received: checked`，定位器 `getByTestId('terms-consent')`。版本 grep 原輸出：

```text
30:    "next": "16.4.3",
31:    "react": "19.3.0",
32:    "react-dom": "19.3.0",
```

`/tmp/pm2e-diag-code.txt` 原內容（修改前）：

```text
36:  const [termsAccepted, setTermsAccepted] = useState(false);
38:  const [ready, setReady] = useState(false);
50:    setReady(true);
53:      if (event.persisted) {
56:        setTaxId(""); setInvoiceTitle(""); setTermsAccepted(false);
60:    window.addEventListener("pagehide", leave);
61:    window.addEventListener("pageshow", resume);
62:    return () => { leave(); window.removeEventListener("pagehide", leave); window.removeEventListener("pageshow", resume); };
124:              <input id="buyer-phone" data-testid="buyer-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel-national" required aria-required="true" value={phone} onChange={(event) => {
147:              <input id="terms-consent" data-testid="terms-consent" name="termsAccepted" type="checkbox" required aria-required="true" checked={termsAccepted} onChange={(event) => { setTermsAccepted(event.target.checked); edit("terms"); }} aria-invalid={!!error("terms") || undefined} aria-describedby={`terms-box${error("terms") ? " terms-error" : ""}`} className="size-5 flex-none accent-cta" />
```

採用**修正 A**：逐字加入 `clearCarryOver`，掛載與 persisted resume 清空同意與發票的 React 狀態及 DOM，三欄在 name 屬性之後加 `autoComplete="off"`。沒有使用修正 B。範圍檢查只有 `components/domain/CheckoutForm.tsx` 與原有 `scripts/screens.mjs` 兩項已追蹤修改；鎖定檔案檢查均印出 `locked files untouched`、`spec sha ok`。

`git diff --stat 2ae909e -- components/domain/CheckoutForm.tsx` 輸出：

```text
 components/domain/CheckoutForm.tsx | 20 +++++++++++++++++---
 1 file changed, 17 insertions(+), 3 deletions(-)
```

驗收（§8.0.8.5～6）：

| 檢查 | log／指令 | 實際結果 |
| --- | --- | --- |
| 修正 A 靜態檢查 | `npm run lint && npm run typecheck && npm test` | exit 0；Vitest 334（18 檔）、守門 29 通過／0 失敗；未做打字修正 |
| 修正 A 重新建置 | `/tmp/pm2e-build-a.log` | exit 0；未重跑 |
| 修正 A 隔離驗收 | `/tmp/pm2e-fix-a.log` | exit 0；40／40 通過；mobile-390 20、desktop-1280 20；✘ 0、failed 0、flaky 0 |
| 整支 checkout spec 回歸 | `/tmp/pm2e-checkout-all.log` | exit 0；26 通過；失敗 0 |
| 指定全套 CI | `/tmp/pm2e-ci.log` | exit 0；lint、typecheck、guards、build 通過；Vitest 334（18 檔）、守門 29 通過／0 失敗、E2E 180 通過／4 略過、失敗 0、flaky 0；未重跑 |
| A17 build 後重查 | `/tmp/pm2e-password.log` | `grep -r` EXIT=1（無匹配）、`wc -l` 為 0；0 筆 |

原因未直接證實；規劃者假設為整頁重載時瀏覽器表單狀態還原與 hydration 時序（H1～H4），修正後 40／40 通過僅作佐證。

16 張 pm2 截圖與 `scripts/screens.mjs` 沿用既有未提交工作，未重拍、未修改。A16 仍為「未驗證，延後至 PC-5」。本卡依規定分成 `fix(checkout): clear consent and invoice fields after browser back`（僅 CheckoutForm）與 `docs(pm2): T7 screenshots, host notes and report`（19 檔）兩個提交；T7 hash 以本文件所在提交為準，最終兩個 hash 與提交範圍於交付回覆列出。

依業主 2026-11-04 23:18 決定，本輪不推送；Q10 推送待業主另行指示。
