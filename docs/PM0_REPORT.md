# PM0 報告（骨架與守門）

日期：2026-10-11（台北時間）　範圍：僅本機，未部署、未建 GitHub remote、未推送。

> 更新（2026-10-11）：本報告撰寫時尚無 remote；之後已依業主指示推送到私有 repo `Healon/ai-teaching-prototype`，見 `handoff.md`。

## 1. 現有內容
- Next.js 16.4.0＋TypeScript strict＋Tailwind v4 的獨立原型專案（`/workspace/ai-teaching-prototype`，本機 git，作者 `Prototype Dev <proto@localhost>`，無 remote）。
- 應用外殼：深色預設／淺色切換（cookie＋本機保存，伺服端直接輸出 `data-theme` 避免閃爍）、固定「原型」色帶與模擬時間標示、頁首頁尾、元件樣式展示頁（按鈕、字級、狀態語彙、講師顯示）。
- 設計 token（`styles/tokens.css`）、`lib/` 骨架、路由占位（`/`、`/login`、`/me`、`/admin`、`/dev/*`、`/wireframes`）。`/admin` 對訪客與會員回 404。
- 守門：G-01～G-04、G-10（對比）、G-12（匿名）等腳本，皆有故意失敗的測試；7 條自訂 ESLint 規則（含 RuleTester 測試）。
- 測試：vitest、node:test、Playwright（系統 Chrome，390／1280 兩種視窗）、axe 深淺兩主題。
- 截圖：`docs/screens/pm0-home-{desktop,mobile}-{dark,light}.png`（Claude 於正式建置拍攝）與 `verify-home-*.png`（本次獨立驗證，dev server 拍攝）。
- 其他文件：`README`、`docs/pm0-notes.md`（偏離計畫之處）、`AGENTS.md`（Next 自動產生）。

## 2. 本機執行方式
```bash
cd /workspace/ai-teaching-prototype
cp .env.example .env.local        # 已存在則略過；.env.local 已被 gitignore
npm run dev                        # http://127.0.0.1:3000（只綁本機）
# 或正式建置預覽
npm run build && npm run start     # http://127.0.0.1:3000
npm run ci                         # lint → typecheck → 單元測試 → 守門 → build → e2e
npm run screens                    # 重拍截圖到 docs/screens
```
需要 Node ≥ 20.9（本機 20.19.2）、系統 Chrome（`/usr/bin/google-chrome`，可用 `CHROME_PATH` 覆寫）。`.npmrc` 設 `legacy-peer-deps=true`（本機 npm 9.2 的安裝問題）。

## 3. 獨立驗證結果（本次親自執行）
| 項目 | 結果 |
| --- | --- |
| `npm run lint` | 0 錯誤、0 警告 |
| `npm run typecheck` | 通過 |
| `npm test` | vitest 5 檔 152 項通過；node:test 29 項通過、0 失敗 |
| `npm run guards` | guard-deps／env／build-env／anonymity-grep（僅結構檢查）／contrast 全通過；對比 157 組，非預期不通過 0，預期不通過 3（以規則處理），token 不一致 0 |
| `npm run build` | 通過（含 prebuild 守門），12 條路由 |
| `npm run e2e` | 52 通過、2 略過（無禁用字串時 G-12 字串比對本就不跑，兩視窗各 1 項）、0 失敗，約 21 秒 |
| 開發伺服器＋截圖 | dev 於 127.0.0.1:3111 回 200；深淺×桌機（1280）／手機（390）4 張，目視無版面破損、文字與背景對比正常（手機頁首已不再擠成兩行） |

## 4. 安全與隱私檢查
- `.env.local` 已 gitignore（`git check-ignore` 確認）；內容只是範例複本，無金鑰；`PROTO_FORBIDDEN_STRINGS` 與 `PROTO_OWNER_DISPLAY_NAME` 皆為空。
- git 追蹤檔只有 `.env.example`；git grep 找不到 email、金鑰樣式字串（唯一命中為測試中的假 token）、「仁品」站名（預設顯示中性示範名）。
- 無 remote（`git remote -v` 空）；歷史作者只有 `Prototype Dev`。
- 講師顯示預設匿名，示範資料為「講師 A／講師 B」。
- 未驗證：G-12 的真名比對尚未以真實姓名實跑（需先在 `.env.local` 設定 `PROTO_FORBIDDEN_STRINGS`），目前只做結構檢查。

## 5. 偏離計畫（完整見 `docs/pm0-notes.md` §5）
1. 版本：Next 16.4.0 寫死；TypeScript 6.0.3（typescript-eslint 只支援到 6.0）；vitest 4.1.11（5.x 需 Node 22）。
2. 字體：不用 `next/font/google`（建置不依賴對外網路）；Poppins 用 `next/font/local`，Noto Sans TC 直接載入 `@fontsource` CSS（保留分片載入）。
3. 色帶文字同時含兩句（「原型：示意內容，非正式產品」與 G-08 的「原型｜示範資料，非正式網站」）。
4. tokens.css 一併套用 TD-1（Hero 琥珀焦點環）、TD-3（數字字體），移除 500 字重。
5. 新增：全面關閉 Next 遙測並加入守門；dev／start 只綁 127.0.0.1。
6. 提前做的：G-10 對比、axe、Hero 焦點環檢查（原為 PM1）；焦點環 offset lint 套用全站。
7. 部署相關驗收（Vercel、保護方式、remote）依 v0.4 延後。
8. owner 模式目前也只顯示匿名講師，真名顯示留到 PM3。

## 6. 已知缺口
- ESLint 攔不到動態組字串（如 `w["Da"+"te"]`）、`Reflect.get`、`eval`，需 code review 補；小字級與焦點環規則不檢查 `.css`。
- `npm audit` 回報 4 個 high，均在開發用 lint 工具鏈，不影響執行，未降版。
- 字型首次載入量（每頁約 1.0～1.2 MB，估）尚未用真機 4G 量測。
- CI workflow（`.github/`）已寫但從未執行（沒有 remote）。
- dev 模式下 Next 的左下角開發指示圖示會出現在截圖中，屬 dev 專有，正式建置截圖沒有。
- 專案只有殼頁與展示頁；P1～P4 流程頁、mock 資料與示範面板都尚未開始。

## 7. PM1 就緒度
可開始。前置：安裝 Radix primitives；確認工時（18～25 人天，單人）；真機 4G 字型量測需實機；要分享給受測者前，須重新問業主 Vercel 方案、商業使用與保護方式。
