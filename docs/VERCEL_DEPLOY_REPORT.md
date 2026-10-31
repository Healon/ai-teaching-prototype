# Vercel 部署支援實作報告

日期：2026-10-31。分支：`phase/vercel-deploy`，起點 `d142dd7`。
依計畫 §7.1 與文末業主決定執行；不操作部署平台、不開 PR、不合併。

## T0 基準

- Node：v20.19.2。
- `env -u CLOUDFLARE_STREAM_API_TOKEN E2E_PORT=3190 npm run ci`：exit 0。
- Vitest 254、守門 29、E2E 130 通過／4 略過、對比 198 組（非預期不通過 0），與先前基準相同。
- `npm audit --omit=dev`：exit 0，0 漏洞。
- `npm audit`：exit 1，既有 9 moderate，均為 minimatch 開發工具鏈公告，無新增項目。
- CI 原始輸出保留於本機暫存記錄，未納入 git。

## 進度

T0 完成；T1～T6 尚未完成。各卡提交於後續補記。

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
