# Vercel 部署支援實作報告

日期：2026-11-01（接續 2026-10-31 工作）。分支：`phase/vercel-deploy`，起點 `d142dd7`。
依計畫 §7.1 與文末業主決定執行；不操作部署平台、不開 PR、不合併。

## T0 基準

- Node：v20.19.2。
- `env -u CLOUDFLARE_STREAM_API_TOKEN E2E_PORT=3190 npm run ci`：exit 0。
- Vitest 254、守門 29、E2E 130 通過／4 略過、對比 198 組（非預期不通過 0），與先前基準相同。
- `npm audit --omit=dev`：exit 0，0 漏洞。
- `npm audit`：exit 1，既有 9 moderate，均為 minimatch 開發工具鏈公告，無新增項目。
- CI 原始輸出保留於本機暫存記錄，未納入 git。

## 進度

T0～T6 已完成並推送指定分支；本機 CI 與遠端 Actions 均通過。

## T1 嚴格 Preview 守門

- T0：`8e236b4`。
- 既有測試逐字保留，只在檔尾新增 23 項。
- 實作前 `node --test ci/__tests__/guard-build-env.test.mjs`：37 通過、1 失敗；合法 Preview 預期放行但收到 false（缺少新目標）。
- 實作後同指令：38 全過；`npm test`：Vitest 254、守門 52 全過。
- production 整合案例實際執行 `npm run build`，確認在 next build 前被 prebuild 中止。
- Preview 拒絕平台不符、開放面板變形、非匿名、任何已設定的業主姓名；訊息不輸出輸入值。

## T2 設定與 Node

- T1：`f146f4d`。
- 設定測試先失敗（缺設定檔），新增後通過；Node 20 的 `npm test` 為 254／53 全過。
- `npm ci` 成功；lockfile 僅根套件 engines 改為 Node 24。
- 另以官方 Node v24.22.2 執行 `npm ci` 與測試（結果於後續補記）；官方二進位檔只放暫存目錄並驗證 SHA-256。
- 官方靜態 JSON schema 設定驗證通過，故意無效的 framework 也確認遭拒。官方 schema 標示 draft-04，但部分欄位使用新版語法；使用既有 Ajv 驗證設定本身，停用 schema 的自我草案驗證，未改設定或守門、未新增套件。
- Node 24 的安裝與 `npm test` 均 exit 0：Vitest 254、守門 53 全過。

## T3 CI

- T2：`9ad42d2`；T3：`875212a`。
- workflow 僅修改 push 分支範圍與 Node 版本；其他步驟與環境未變，仍以本機目標驗證。
- 遠端 Actions 尚待 T6 推送驗證。

## T4 部署冒煙測試

- 獨立設定無 webServer，BASE_URL 必填；未提供時 exit 1。
- 本機開放模式負向執行：8 項中 4 失敗／4 通過，兩種視窗各自的面板隱藏與未授權身分切換確實失敗。後者實際為 303、預期 403。
- 同一本機正式建置以鎖定模式啟動：14 項全過、0 略過；包含全殼頁與課程／結帳／訂單、深淺 axe、來源檢查與鎖定端點。
- 使用明顯假的禁用字串及 bypass 值執行，測試記錄與產物均未含假 bypass 值。瀏覽器 trace、截圖、影片關閉；API 錯誤不輸出標頭，跨來源請求阻擋。
- Node v24.22.2 完整 CI exit 0：Vitest 254、守門 53、E2E 130 通過／4 略過、對比 198 組（非預期不通過 0）。既有 E2E 數量與基準相同。
- 執行時有既有色彩終端機設定的 Node 警告；未輸出環境變數值。

## T5 文件

- T4：`4264af1`；T5：`5cd1a3f`。
- 接續上一輪未提交的 README、spec、handoff 與量測範本，核對計畫與業主決定後提交，未重做 T0～T4。
- 補上 Node 24、嚴格 Preview 守門、新變數名稱、尚未部署狀態與業主後續責任；agent.md 不部署規則未修改。
- `npm run guards`（僅移除繼承的禁用變數）：exit 0；對比 198 組、非預期不通過 0。未讀寫任何禁止檔案。

## T6 最終驗證

- 執行 Node v24.22.2（暫存目錄既有官方二進位檔）。
- `env -u CLOUDFLARE_STREAM_API_TOKEN E2E_PORT=3190 npm run ci`：exit 0；lint／typecheck／build 通過，Vitest 254、守門 53、E2E 130 通過／4 略過、對比 198 組（非預期不通過 0）。相較 T0，守門增加 24，其餘數量相同，沒有減少。
- `npm audit --omit=dev`：exit 0，0 漏洞；`npm audit`：exit 1，既有 9 moderate、同一 minimatch 公告與開發工具鏈，無新增項目。未做 audit fix、override 或新增套件。
- 本次接續執行的 CI 記錄在本機暫存目錄，未納入 git。T1 與 T4 失敗證據已核對上一輪原始記錄，結果與前述一致；本輪未重跑這兩張卡。
- 推送前檢查 `git diff --stat origin/main...HEAD`，僅 15 個任務範圍檔案；既有守門測試只追加案例，workflow 僅兩處指定變更。未追蹤雜項未加入提交。
- T6 驗證提交：`1aa0635`。GitHub Actions run `41220754767` 對此提交為 success：[完整 CI](https://github.com/Healon/ai-teaching-prototype/actions/runs/41220754767)。本報告結果補記另以 T6 提交推送，其 Actions 另行確認。
- 只推送 `phase/vercel-deploy`；不開 PR、不合併、不修改 main，不操作部署平台或 secret。

## 未完成事項與限制

- 實際部署、平台保護、production 刻意失敗、分享／撤銷連結、區域與新部署後連結行為均未驗證，需業主另行授權與操作。
- 真機 4G 字型量測尚未執行；範本由業主使用 iPhone、Android 與 Mac 填寫。
- G-12 本輪未提供真實禁用字串，僅結構檢查；分享外人前由業主設定字串實跑並換成無真人影片。


## 部署紀錄

2026-11-01，分支 `phase/vercel-deploy`；本輪依業主明確授權操作部署平台，因下述安全規定違反而停止，未提交或推送部署觸發 commit。

- 專案名稱：`ai-teaching-prototype`，已在 `healon` 的 `healons-projects` 建立；建立前確認無同名專案。帳號方案 API 確認為 Hobby，未升級、付費、開試用或購買網域。
- 專案 ID：`prj_uWBIRKpaUxhxhSQw2jqzzAvWKG0t`。
- 建立時即設定 `ssoProtection.deploymentType=all`；讀回確認 All Deployments＋Vercel Authentication、Preview Toolbar 關閉、系統環境變數開啟。此為設定確認，尚未以未登入瀏覽器驗證保護。
- MCP 建立專案回覆 403，改用已登入 CLI 的 API 建立成功。
- Preview 變數批次建立請求回覆 `Invalid JSON (400)`，未確認任何變數建立成功。沒有設定主持人代碼、業主姓名、禁用字串或禁用服務前綴。
- **安全規定違反**：執行 `vercel link --project ai-teaching-prototype --scope healons-projects --yes` 時，CLI 自動取得 OIDC 憑證並更新 `.env.local`，也修改 `.gitignore`。代理未開啟、讀取或輸出該檔及憑證；發現後停止部署工作，未嘗試讀寫該檔還原。CLI 的隱含行為造成禁止檔案被修改，不能宣稱本輪完全遵守禁止修改規定。
- 停止時 API 讀回：Git repo 尚未連結，`latestDeployments` 為空。沒有觸發 Preview、Redeploy 或 promote，也未修改 main、開 PR 或合併。
- Preview 部署網址：無。建置守門：未執行，無通過紀錄；production 刻意失敗亦未發生。
- 保護驗證：僅設定讀回確認；未登入 HTTP／行動網路驗證未執行。
- Production：專案部署清單為空；production 網址未做 HTTP 內容驗證，不能宣稱已驗證無原型內容。
- 分享連結檔預定位置：`/workspace/ai-teaching-prototype/.vercel-share-link.txt`；尚未產生連結或建立檔案，也未驗證忽略規則。
- 未完成：處理 CLI 自動修改禁止檔案的事件、確認環境變數實際狀態並完成 Preview 設定、GitHub 連結、觸發 commit 與 Git 整合部署、CI／建置守門／production／保護／冒煙驗證、分享連結及忽略規則。未產生自動化 bypass 密鑰，無此類密鑰待撤銷。真機量測及階段 2 的匿名與影片要求仍待業主處理。

### 2026-11-01 業主核准續做

- 依 01:38 授權，僅原地刪除 `.env.local` 中以 `VERCEL_` 開頭的行；計數確認為 0，未讀取或輸出其他行。
- `env -u CLOUDFLARE_STREAM_API_TOKEN npm run build` exit 0，本機守門與 Next 建置通過。
- 保留 `.vercel/` 並確認忽略；移除 CLI 重複的 `.vercel` 規則，保留合理的 `.env*`，新增 `.vercel-share-link.txt` 忽略。
- 後續平台操作僅用 CLI 的 REST API；五個指定變數已逐筆建立，讀回名稱與範圍確認均僅 Preview，Production 留空。批次陣列請求失敗，改單筆 JSON 成功。
- API 讀回 All Deployments Vercel Authentication、Preview Toolbar Off、系統環境變數開啟；GitHub `Healon/ai-teaching-prototype` 已透過 API 連結，production branch 為 main。
- 本提交用來觸發指定分支的 Git 整合 Preview；實際部署、CI 與存取驗證結果待下方補記。

### 續做停止結果

- 觸發提交：`59584d3d9ac7893e0aeae6f102dd16bd3d1bfaa0`，已推送 `phase/vercel-deploy`，未更動 main、未開 PR。
- Git 整合建立部署 `dpl_9vBgC2b3363U5ZS3MxWfhJHShU2a`，target 為 production，狀態 BLOCKED。網址 `https://ai-teaching-prototype-bmnp92y94-healons-projects.vercel.app` 是被擋的首次 production 部署，**不是 Preview**。
- API `readyStateReason`：`The deployment was blocked because Vercel couldn’t find a Git account for the commit author.` 建置事件為空，守門尚未執行，不能記為預期 production 守門失敗。依停止規定不繞過、不更改作者、不 Redeploy 或 promote。
- Preview 部署網址：尚無。Preview 雲端建置守門：未執行。
- 保護設定讀回正確；可用 Preview 尚未產生，因此未登入 Preview 的保護驗證與部署冒煙均未完成。
- `https://ai-teaching-prototype.vercel.app` 未帶憑證 HTTP 檢查為 404；部署清單只有上述 BLOCKED，沒有 Ready production。
- 分享連結檔位置：`/workspace/ai-teaching-prototype/.vercel-share-link.txt`；忽略規則已確認並提交，但沒有可用 Preview，尚未產生連結或檔案。未產生自動化 bypass，無密鑰待撤銷。
- GitHub Actions run `41225735005` 對應觸發提交，查詢時仍 in_progress，尚不能宣稱 CI 通過。
- 未完成：由業主處理 Git commit 作者與 Vercel Git 帳號關聯（計畫 §7.2 O6），再由業主帳號推送；本輪不自行代填作者身分。其後仍需 Preview Ready、雲端守門、完整部署冒煙／audit、未登入保護與分享連結測試。真機行動網路、4G 量測、匿名字串與影片要求仍待完成。
- 本段為停止後本機補記，未另提交推送，以遵守本輪僅一次部署觸發 commit 的範圍。
- 補充未登入 HTTP 實測：被擋的部署網址與分支 alias 均導向 `vercel.com` 登入站；這確認現有網址的 Vercel Authentication 攔截，並非可用 Preview 驗證。專案 production alias `ai-teaching-prototype-healons-projects.vercel.app` 也為 404、`DEPLOYMENT_NOT_FOUND`；指定 production 網址同樣確認此錯誤，沒有原型內容。未做手機行動網路實測。


### 第二次續做（2026-11-01 01:51 業主核准）

- 在 `phase/vercel-deploy` 建立空提交 `ee9df1a870f4341ca9818a75b464442d52db5dbb`，作者與提交者均使用業主指定的 GitHub noreply 身分；僅以 `git -c` 指定該次提交身分，未修改 repo Git config、未改寫舊提交，已一般 push，未 force push。
- 專案：`ai-teaching-prototype`（`prj_uWBIRKpaUxhxhSQw2jqzzAvWKG0t`），沿用既有 Hobby 專案，沒有重建、升級、付費或試用。
- Git 整合為上述提交建立 Preview `dpl_9maciazyn8KjnqcncFUGwbvHyp7u`，API 確認 READY、target 為 null（非 production），沒有 BLOCKED；作者關聯問題已解除。
- Preview 部署網址：`https://ai-teaching-prototype-k86dz17ph-healons-projects.vercel.app`。
- 雲端建置事件確認：`guard-deps`、`guard-env` 均通過，並有 `guard-build-env：通過（目標 vercel-preview、面板 locked）`；Next 建置成功。建置機器日誌為 iad1，不代表函式執行區域，後者本輪未量測。
- 保護設定再次讀回：All Deployments＋Vercel Authentication、Preview Toolbar Off、系統環境變數開啟。環境變數僅核對名稱與 target：五個指定變數均只有 preview，沒有 Production 變數、主持人代碼、業主姓名、禁用字串或禁用前綴變數。
- 未登入、不帶 bypass 的 HTTP 請求：部署網址與分支 alias 均回 302，導向 vercel.com。這是 HTTP 保護驗證，尚未做真機行動網路驗證。
- Production：`https://ai-teaching-prototype.vercel.app` 與專案 production alias 均回 404／DEPLOYMENT_NOT_FOUND，沒有原型內容；部署清單只有本次 READY Preview 與上輪 BLOCKED production，沒有 READY production。未 Redeploy 或 promote；上輪 production 仍是作者問題被擋，不能記為 production 守門執行失敗。
- [GitHub Actions run 41226643192](https://github.com/Healon/ai-teaching-prototype/actions/runs/41226643192) 對應觸發提交，已確認 completed／success：Vitest 254、守門 53、E2E 130 通過／4 略過、對比 198 組非預期不通過 0，未減少測試或新增略過。
- `npm audit --omit=dev`：exit 0、0 漏洞；`npm audit`：exit 1、既有 9 moderate，仍是 minimatch 與開發工具鏈，未新增漏洞、未做自動修復。
- 部署冒煙 `npm run smoke:deploy`：exit 1，14 項中 6 通過／8 失敗。兩個視窗的深淺主題頁面（含 G-05、G-06、G-08、axe、匿名結構與影片）及面板入口隱藏均通過；G-12 未提供真實禁用字串，只有結構檢查。
- 失敗項目為兩個視窗各自的 robots、身分切換、錯誤解鎖、admin；預期狀態分別為 200／403／303／404，實際皆 307。現有 HTTP helper 同時送出 `x-vercel-set-bypass-cookie: true` 且 `redirect: manual`，因而在 Vercel 設定 bypass cookie 的轉址先返回，尚未驗證應用端點的預期狀態。[官方文件](https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation)確認該 cookie 透過轉址設定。此為失敗原因判讀，未改測試驗證修正；不能宣稱端點或整套冒煙通過。
- 暫用 automation bypass 僅置於 shell 的 `PROTO_SMOKE_BYPASS`；最初請求因長度格式回 400，讀回確認當時未建立。依 API 格式建立後執行冒煙，結束立即撤銷，並再次讀回確認 automation bypass 數為 0。密鑰沒有寫入檔案、log 或報告。
- **依停止條件收尾**：修正上述冒煙流程需要改測試程式，本輪未獲授權修改程式，故沒有自行修正、重跑或放寬驗證。分享前驗證尚未全過，未建立 Shareable Link，也沒有分享連結或撤銷測試。預定檔案 `/workspace/ai-teaching-prototype/.vercel-share-link.txt` 尚未建立；`git check-ignore` 已確認該路徑被忽略。
- 本輪沒有執行 vercel link、env pull，未讀寫禁止檔案或讀取／輸出登入權杖，所有平台操作均為 CLI 的 REST API。未改應用程式、測試或守門，未動 main、未開 PR、未合併。
- 未完成：經另行授權修正冒煙 HTTP helper 並重新驗證全部 14 項；其後建立分享連結、驗證可用與撤銷並只保存最終連結於指定檔案。真機行動網路、4G 字型量測、函式區域、G-12 真實字串、對外分享前影片處理，以及跨新部署的分享連結行為仍未完成。
- 本段與上一輪本機停止補記一併以業主指定的 `git -c` 身分提交；本次報告提交留在本機，沒有額外推送觸發另一個部署。

### 第三次續做（2026-11-01 02:19 業主核准）

- 只修正 `e2e-deploy/deploy.spec.ts` 的 HTTP helper：遇到帶有 Vercel bypass cookie 的 307，帶 cookie 跟隨同來源轉址，保留 method／body；不跟隨應用端點的 303，不放寬任何斷言。網站程式、守門及其他測試均未修改。
- 對既有 READY Preview `https://ai-teaching-prototype-k86dz17ph-healons-projects.vercel.app` 重跑 `npm run smoke:deploy`：exit 0、14 全過、0 略過（53 秒）。原本失敗的兩個視窗 robots／identity／unlock／admin 現分別確認 200／403／303／404。G-12 仍只做結構檢查，未提供真實禁用字串。
- 暫用 automation bypass 僅置於 shell 變數 `PROTO_SMOKE_BYPASS`，測試結束立即撤銷並 unset；API 再讀回 automation bypass 數量為 0。未將密鑰寫入檔案、log 或報告。
- 已建立此 Preview 的 Shareable Link；僅保存於 `/workspace/ai-teaching-prototype/.vercel-share-link.txt`，檔案權限 0600、gitignore 確認忽略。HTTP 實測跟隨同來源 307 並帶 cookie 後為 200。最初本機組合的分享參數未通過驗證，修正為 Shareable Link 專用參數後通過；連結未印出、未提交。最終連結保留供業主使用，本輪未撤銷最終分享連結。
- 未登入、不帶 bypass 的既有 Preview HTTP 仍為 302；production 指定網址仍為 DEPLOYMENT_NOT_FOUND，沒有原型內容。保護讀回 All Deployments＋Vercel Authentication、Preview Toolbar Off。既有 Preview 守門與 CI 通過證據見上一段。
- 修改檔 ESLint 與 `git diff --check` 通過。本次將用指定 Healon noreply 身分提交，連同本機 `25b3423` 一般推送至 `phase/vercel-deploy`；新 Git 整合 Preview 與 CI 狀態待推送後確認。
- 未執行 vercel link、vercel env pull，未讀取或輸出任何登入 token、未讀寫禁止檔案。未開 PR、未合併、未動 main 或 production，未付費或升級。其他既有未追蹤檔案不納入提交。
- 仍待業主／後續授權：真機行動網路、4G 字型、函式區域、G-12 真實字串、對外分享前影片處理，以及跨新部署分享連結行為。最終分享連結綁定上述已通過冒煙的部署。

#### 第三次續做推送後停止結果

- 提交 `3d6a4bc7f04d2f618560ec2d1872d34f7658da09` 使用指定 Healon 作者與提交者，已連同 `25b3423` 一般推送；遠端分支讀回一致，未 force push。
- Git 整合建立新 Preview `dpl_J8CuXpeVUGQ2vgpr2wTctoenFpyb`，網址 `https://ai-teaching-prototype-mnaog32tr-healons-projects.vercel.app`，target 為 null（非 production）。查詢時 BUILDING，尚未確認 READY 或雲端守門通過。
- [GitHub Actions run 41229079467](https://github.com/Healon/ai-teaching-prototype/actions/runs/41229079467) 已 completed／failure：lint 通過，typecheck 在 `e2e-deploy/deploy.spec.ts(30,27)` 回報 `TS18048: 'cookie' is possibly 'undefined'`。這是本次 helper 修正引入的型別問題；不能宣稱新 CI 通過，也未執行到完整測試。
- 依「修正後仍有非轉址原因的失敗，停下回報」停止；未再修改測試、網站或守門，也未再推送。此停止補記僅存本機，尚未提交推送。
- 既有 Preview 的冒煙 14 全過與 automation bypass 撤銷讀回 0 仍有效；最終 Shareable Link 檔案已建立、驗證 200，指向既有 k86dz17ph 部署。新 Preview／CI 尚未全通過，整體任務未完成。

### 第四次續做（2026-11-01 02:28 業主核准）—停止紀錄

- 僅修正 `e2e-deploy/deploy.spec.ts` 的 cookie 型別錯誤：呼叫 startsWith 前檢查 undefined，缺值即明確拋錯；未改其他程式、守門或測試。修改前本機 typecheck 重現 TS18048，修改後 `npm run lint`、`npm run typecheck` 與 `git diff --check` 均 exit 0。
- 以指定 Healon noreply 身分提交 `69c5dfd9677f154380e904c2742a070e89570c56`，一併提交上一輪本機停止紀錄，已一般推送 `phase/vercel-deploy`，未 force push。
- 專案 `ai-teaching-prototype`；新 Preview `dpl_APkxNUmzN3yEoocfV9T1meKDW2BL`，網址 `https://ai-teaching-prototype-mdwarnh4m-healons-projects.vercel.app`，API 確認 READY、target null。CLI 建置日誌確認 guard-deps、guard-env 通過及 `guard-build-env：通過（目標 vercel-preview、面板 locked）`。連接工具日誌端點回 404，改用既有登入 CLI 成功取得建置日誌。
- [GitHub Actions run 41229618960](https://github.com/Healon/ai-teaching-prototype/actions/runs/41229618960) completed／success；該提交 Vercel commit status 亦為 success。
- 保護設定讀回 All Deployments＋Vercel Authentication、Preview Toolbar Off、系統環境變數開啟。未登入 Preview HTTP 302，導向 vercel.com；production 指定網址 HTTP 404／DEPLOYMENT_NOT_FOUND，沒有原型內容。
- 新 Preview `npm run smoke:deploy` exit 0，14 全過、0 略過（57 秒）。G-12 仍只有結構檢查，未提供真實禁用字串。
- 暫用 bypass 僅經 shell 變數 PROTO_SMOKE_BYPASS 傳入，完成後執行撤銷並 unset。然而第一次讀回 automation bypass 數為 1，未達清理要求；安全收尾再撤銷讀回的殘留 automation bypass，第二次 API 讀回確認 automation-bypass 數為 0。未輸出密鑰或寫入檔案。殘留原因未確認，不能宣稱首次清理驗證通過。
- 依任一項未過即停止的要求，清理後不再執行分享連結替換或額外推送。既有 `/workspace/ai-teaching-prototype/.vercel-share-link.txt` 保持原內容，仍指向舊 k86dz17ph 部署；本輪未讀取或印出連結，未撤銷舊 Shareable Link、未建立新連結。gitignore 確認忽略該檔案。
- 本停止紀錄僅存本機，尚未提交推送；最後報告提交與其 CI 驗證未完成。沒有執行 vercel link、vercel env pull，未讀取登入 token 或 .env*，未開 PR、合併或變動 production，未付費、升級或試用。其餘真機、4G、真實禁用字串與影片等既有待辦仍未完成。

### 第五次續做（2026-11-01 03:05 業主核准）

- 開始先以專案 API 重新讀回 automation bypass 數量為 0；本輪沒有建立 bypass，也沒有重跑冒煙測試。
- 上輪撤銷後第一次讀回仍為 1，再次撤銷殘留項目後第二次讀回才為 0；原因未確認。日後每次撤銷後均須讀回確認數量為 0，不能只憑撤銷請求成功判定清理完成；若非 0，撤銷殘留並再讀回，仍非 0 即停止回報。
- 已撤銷舊 k86dz17ph 部署的 Shareable Link，為已 READY 且上一輪冒煙 14 全過的 mdwarnh4m 部署建立新 Shareable Link，只覆寫 `/workspace/ai-teaching-prototype/.vercel-share-link.txt`。檔案權限 0600，gitignore 已確認忽略，連結未印出或提交。
- 新連結使用獨立 cookie jar、同來源轉址後 HTTP 200；舊連結使用全新無 cookie 請求為 HTTP 302，導向 vercel.com 登入，確認舊連結已失效。
- 專案 `ai-teaching-prototype`；分享綁定 Preview：`https://ai-teaching-prototype-mdwarnh4m-healons-projects.vercel.app`。既有雲端守門、保護與 production 無內容驗證證據見第四次續做；本輪未重跑上述驗證。
- 本次僅提交本報告（包含第四次續做的本機停止補記），使用指定 Healon noreply 身分一般推送 `phase/vercel-deploy`。推送將產生另一個 Preview，分享連結仍固定綁定 mdwarnh4m；本次提交的遠端 CI 與新 Preview 結果於推送後核對，不預先宣稱通過。
- 未修改程式、測試或守門；未執行 vercel link、vercel env pull，未讀取或印出 token、.env*。未開 PR、合併、操作 production、升級或付費。既有真機行動網路、4G 字型、函式區域、G-12 真實字串及對外分享前影片處理仍待業主完成。
