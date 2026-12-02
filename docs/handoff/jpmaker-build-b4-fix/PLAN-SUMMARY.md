READY_FOR_OWNER

# 第 4 批收尾：規劃摘要

2026-12-02 19:10（台北時間）｜克勞德｜`/workspace/jpmaker-build`｜`feat/jpmaker-home`｜基準 `bbd9dad`（全部未提交）

施工規格：[SPEC.md](SPEC.md)。這次只寫文件，沒有改程式、測試或 package 檔，也沒有執行任何測試。

## 1. 這張卡做什麼

| 項目 | 做法 | 改哪裡 |
| --- | --- | --- |
| ISSUE-07 收件匣主旨只剩「詢」 | 列表主旨按鈕加 `text-balance`，不改字。量 4 種信 × 390／1024／1280／1440 × 亮暗；390 不得出現 1 字末行、行數和高度不得增加；1024 以上維持一行 | `MockMailbox.tsx` 1 行 |
| 信件底部「聯絡信箱：［聯絡信箱佔位］」 | 兩封服務信改成公司 Email，來源和已確認上課信內文相同（`repos.company.get(ctx)` 的 `contactEmail`），由收件匣頁傳進元件；不新寫 Email 字面。課程開通信、驗證信看 **Q-F1** | `MockMailbox.tsx`、`app/dev/mailbox/page.tsx`、`lib/copy/index.ts`（`mailboxCopy` 加 `contact:'聯絡信箱'`） |
| 拿掉「待業主核定字面」 | 6 頁 7 處的小字刪掉（確認報價頁有效頁和失效頁各 1 處）。常數 `companyDraftLabel` 和它的註解保留（測試的反向斷言還會用） | 6 個頁面檔 |
| node --test | 只用 `--test-skip-pattern='目前 repo 結構檢查通過'` 跳過 1 項，其他 90 項照跑。跑前先 grep 確認名稱只出現 1 次；跑完核對 tests 91／pass 90／skipped 1／fail 0，而且 SKIP 的就是那一項；不符就停（STOP.json type owner） | 不改任何檔 |
| 2 字末行 | 業主接受，不動 | — |

預期數字：Vitest 463、E2E 296 通過／4 略過、contrast 198 組非預期不通過 0、node --test 90 通過／1 跳過／0 失敗。G-04、G-12、`npm run guards`、`npm run ci`、`npm test` 和被跳過的那 1 項：未執行，等業主決定。

## 2. 盤點發現

- **各信內文的 Email**：只有「已確認上課」信內文有公司 Email（「需要更改時段，請來信 …」）。報價通知、課程開通、驗證信的內文都沒有 Email。
- **全部用公司 Email 會和示範流程衝突**：課程信的寄件人仍是「示範課程網」（Q4）；課程訂單頁的聯絡信箱用示範信箱 `CONTACT_EMAIL_DEMO`（`app/(public)/orders/[code]/page.tsx:32`）；規格 `docs/spec-jpmaker-content.md:398` 寫 `CONTACT_EMAIL_DEMO` 是示範流程、不換。所以課程信那部分要業主決定（Q-F1），Coco 不能自己決定。
- `uiCopy.contact` 也被錯誤區塊 `components/ui/ErrorBlock.tsx` 用，本卡不改它，只改信件底部。
- **「待業主核定字面」7 處都是標在頁面大標題下、標整頁的小字**，沒有一處是標退款、條款或個資，所以全部拿掉。下面這些「待專業審」標記不是這個小字，**保留不動**：
  - 退款說明句尾「（此為示意文字，正式條款待專業審定。）」（BR-32，課程結帳與確認報價頁）
  - 結帳條款本文的佔位標籤，`TERMS_VERSION="placeholder"`
  - 註冊頁「（內容待專業審定）」
  - `/about` 公司資料缺值的佔位標籤（客服時間、統編、電話）
  - `/services` 價格「待確認」
- node --test：「目前 repo 結構檢查通過」在 `ci/__tests__/guards.test.mjs:126`，第 127 行沒帶 `--cwd`，對 repo 根目錄跑 G-12，所以會讀 `.env.example`。同檔第 36 行「目前 repo 通過」（G-03）名字很像，pattern 不可以縮短，否則會一起被跳過。其他 G-04／G-12 測試都用暫存目錄。

## 3. 要業主決定（開工前提）

**Q-F1 課程開通信和驗證信的底部聯絡信箱要顯示什麼？**（這兩封內文沒有 Email，寄件人是「示範課程網」；兩封服務信一律改成公司 Email）
- ★A 改成示範信箱 `contact.demo@example.com`（推薦：和課程訂單頁的聯絡信箱同一個常數，佔位字全部消失，也不會把公司 Email 放進示範課程信）
- B 維持「聯絡信箱：［聯絡信箱佔位］」（只有服務信改；課程信底部還是佔位字）
- C 也改成公司 Email（不推薦：寄件人是示範課程網、課程訂單頁卻用示範信箱，會不一致，也違反規格把示範流程換成公司資料）

可以直接回「照建議」。

業主回覆請寫在 `docs/handoff/jpmaker-build-b4-fix/OWNER.txt`。沒有回覆前 Coco 不開工；回 C 或其他答案時 Coco 會停下（STOP.json type owner）。

## 4. 停下回報條件（摘要，全文在 SPEC 第 9 節）

- 沒有 Q-F1 的答案，或答案是 C → `owner`
- node --test 前檢查或跑完核對不符 → `owner`
- 要讀 `.env*`，或副本缺 `.env.example` 而失敗 → `env-example`
- `text-balance` 量測有任一條不符、需要改字、照做會讓 ISSUE-05／06 退步 → `spec`
- 發現某處小字其實在標待專業審內容 → `owner`

## 5. 新字面

**沒有新字面。** `mailboxCopy.contact` 的「聯絡信箱」是原本佔位字的前綴；Email 用既有的 `company.contactEmail` 與 `CONTACT_EMAIL_DEMO`。

## 6. 未驗證

這次只寫規格，沒有執行任何 build、測試或量測。`text-balance` 會不會讓 4 種主旨都符合標準：**未驗證**，由 Coco 量、克勞德複查。Node 用 `--test-skip-pattern` 時，被跳過的測試會不會算進 `skipped`（而不是直接不列出）：**未驗證**，SPEC 已規定不符時停下。

## 7. 仍要業主分別授權的事

commit、push、PR、合併、部署：都還沒做，每件都要業主分別授權。

## 19:12 更新（克勞德 2026-12-02 19:14 台北時間追加）

- 業主 19:12 在 `OWNER.txt` 親答 **Q-F1: C**。業主知道這和「示範流程不換成公司資料」不同，以這次決定為準。
- [SPEC.md](SPEC.md) 已改成**照 C 施工**，開工前提改為「`OWNER.txt` 已有 Q-F1: C，可以開工」。上面第 3、4 節「回 C 就停下」的說法作廢。
- 做法：4 類信（報價通知、已確認上課、課程開通、註冊驗證）底部都顯示「聯絡信箱：<公司 Email>」，全部用收件匣頁從 `repos.company.get(ctx)` 取的 `contactEmail`，不依信件種類分支，不新寫 Email 字面，不用 `CONTACT_EMAIL_DEMO`。
- 例外**只限信件底部這一行**。不動：`uiCopy.contact` 與錯誤區塊、課程訂單頁的示範信箱 `CONTACT_EMAIL_DEMO`、`SITE_NAME_DEMO`、課程信的寄件人／主旨／內文、服務信的產生函式、Q2 核准規則。
- 量測加了兩項：4 類信底部都是公司 Email、沒有佔位字也沒有示範信箱；課程訂單頁 `/orders/T5G7VA` 仍是示範信箱（既有 `e2e/order-states.spec.ts` 也驗這點，不改）。
- E2E 斷言改成：課程開通信與驗證信底部 = 公司 Email（`e2e/mailbox.spec.ts` 加 `companyContent` import；`e2e/helpers/auth.ts` 已有 import）。測試數不變，預期數字不變。
- SPEC 另修一個筆誤：第 5.2 第 13 步原寫「4.4 的量測」，第 4 節沒有 4.4，改成 5.6。
- 新字面：仍然**沒有**。這次只改文件，沒有改程式、測試、package，也沒有執行任何測試；照 C 的結果**未驗證**，等 Coco 施工、克勞德複查。
