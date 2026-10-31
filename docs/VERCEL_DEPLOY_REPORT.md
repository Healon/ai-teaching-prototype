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
