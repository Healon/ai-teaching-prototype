# 克勞德的驗收標準（testing-policy）

克勞德驗收 Coco 的成果時照本檔判斷。沒有親自跑過的，一律寫「未驗證」。

## 1. 什麼才算「通過」

1. **全套 CI**：`E2E_PORT=3190 npm run ci` exit 0（lint → typecheck → test → guards → build → e2e）。本機一律用 3190，不要用 3100（留給其他工作）。
2. **數字附出處**：從 CI 輸出抄 Vitest 通過數、守門測試（`node --test`）通過數、E2E 通過／略過數、對比組數與「非預期不通過」數，註明紀錄檔路徑。
3. **和基準比**：基準取最近一次報告（`docs/PM*_REPORT.md`、`handoff.md` 或該階段計畫的結果段）。數字變少、略過變多，都要有卡片寫明的理由，否則不通過。
4. **兩種寬度都測**：Playwright 的 `mobile-390` 與 `desktop-1280` 兩個 project 都要跑到；畫面有改時要看 `npm run screens` 產生的 390 寬截圖。
5. **無障礙**：axe 檢查要在深色與淺色兩種主題都過。
6. **守門沒被放寬**：以下檔案若有改動，必須是卡片明確要求，否則不通過：`ci/`、`eslint-rules/`、`eslint.config.mjs`、`playwright.config.ts`、`vitest.config.ts`、`.github/`、`package.json`、`package-lock.json`。測試裡新增 `skip`、`only`、加長 timeout、加 retries 也算放寬。
7. **匿名**：`npm run guards` 通過；新檔不得有真名、真實站名、公司名、個人 email。
8. **沒有金流、不連外部服務**：不得出現金流商名稱、付款 SDK、外部 API 網址或新套件。
9. **範圍**：`git diff --name-only <基準>` 只含卡片列出的檔案。

## 2. 不穩定（flaky）的處理

- 不得自行加 retries、加長 timeout、改 workers 讓測試變綠。
- 可以為了「分類原因」重跑一次，兩次結果都要記下；仍失敗就寫成待決或修正卡。

## 3. 結論只有三種

- **通過**：上面全部符合。
- **有條件通過**：主要項目符合，列出未驗證或需業主確認的項目（例如要業主用手機親自看的地方）。
- **不通過**：列出原因與修正卡（交回 Coco）。

## 4. 驗收報告

寫在 `docs/handoff/<名稱>/VERIFY.md`：結論、跑過的指令與 exit code、數字與出處、和基準的差異、未驗證項目、要業主手機確認的清單。

## 5. 驗收時也要守的事

- 不讀秘密檔、不執行 `env`／`printenv`／`set`。
- 不 commit、不 push、不合併、不部署。
- 不刪檔；CI 產生的暫存（例如 `test-results/`）不清理，需要清理就列路徑問業主。
