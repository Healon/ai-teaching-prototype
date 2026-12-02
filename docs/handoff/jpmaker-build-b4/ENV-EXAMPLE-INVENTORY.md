# `.env.example` 讀取盤點（業主 12/02 Q1：選 B，不允許；遇到就停）

2026-12-02 14:31（台北時間）｜只盤點，沒有讀 `.env.example` 內容，沒有改任何守門腳本。

## 現行程式中會讀 `.env.example` 的地方

| 哪裡 | 行 | 為何讀 | 影響的指令 |
| --- | --- | --- | --- |
| `ci/guard-env.mjs`（G-04） | 30–32（第 30 行 `readdirSync` 列出所有以 `.env` 開頭的檔，第 32 行 `readFileSync`） | 檢查專案內所有 `.env*` 檔的變數名稱有沒有禁用前綴（原型不得連真實服務） | `node ci/guard-env.mjs`、`npm run guards`、`npm run ci` |
| `ci/anonymity-grep.mjs`（G-12 結構檢查） | 33–41（第 35 行 `readFileSync`） | 確認 `.env.example` 的姓名與禁用字串欄位為空、`PROTO_INSTRUCTOR_MODE` 範例值為 anonymous | `node ci/anonymity-grep.mjs`、`npm run guards`、`npm run ci` |
| `.github/workflows/ci.yml` | 32（`cp .env.example .env.local`） | GitHub 上跑 CI 時建立 `.env.local`（只在 GitHub Actions，不在這台機器執行） | 不適用本機 |
| `next.config.ts` | 6（錯誤訊息文字提到 `cp .env.example .env.local`） | 只是文字提示，不讀檔 | 無 |

## 不會讀 `.env.example` 的地方（已確認）

- `ci/load-env.mjs` 用 `@next/env`，只載入 `.env`、`.env.local` 等，不載 `.env.example`；`next build`（含 `prebuild` 的 `guard-build-env`）、Playwright 設定同理。目前工作樹沒有 `.env.local`，所以這些步驟沒有讀到任何 `.env*` 檔。
- `ci/guard-deps.mjs`、`ci/contrast/run.mjs`、ESLint、tsc、Vitest、`ci/__tests__/*.test.mjs`（用暫存假目錄）、e2e 不讀本專案的 `.env.example`。

## 第 4 批的處理（遇到就停，不繞過）

- **不執行** G-04（`ci/guard-env.mjs`）與 G-12 結構檢查（`ci/anonymity-grep.mjs`），也不跑會包含它們的 `npm run guards`／`npm run ci`；不改成讀它、不複製檔案、不設環境變數繞過、不改腳本。
- 其餘檢查個別執行：`node ci/guard-deps.mjs`、`node ci/guard-build-env.mjs`、`npm run contrast`、lint、typecheck、vitest、`node --test ci/__tests__/*.test.mjs`、build、e2e。
- G-04、G-12 的結果在 SUMMARY 標「未執行：等業主決定」。是否授權、或改成其他驗證方式（例如把檢查改成不讀範本檔），由業主另外決定。
- 這是**未完成的驗證**，不是通過。
