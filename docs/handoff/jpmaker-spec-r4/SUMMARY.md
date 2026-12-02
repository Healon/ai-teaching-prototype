READY_FOR_OWNER

# jpmaker-spec r4 交接摘要（2026-12-01，台北時間）

## 規格路徑

`/workspace/ai-teaching-prototype/docs/spec-jpmaker-content.md`（**v0.5 最終草案**，開頭標「業主看過最終規格、點頭後才開工」）。改之前的 v0.4 備份在 `docs/spec-jpmaker-content.md.bak-jpmaker-spec-r4`（`cp -n` 建立，當下 `cmp` 相同）。

## 變更摘要（10 行內）

1. 依業主 22:29 澄清改主軸：新增第 1 節「首頁補強對照」放最前，首頁每一塊逐列寫「現況／用哪段舊站原文／維持什麼／受哪個決定影響」；`/about`、`/services` 降為輔助頁。
2. 業主全部決定（D-1、Q0～Q21）寫進規格；第 10 節改成已決議表，**規格裡沒有待決題了**。
3. 和決定衝突的句子都改掉：講師 A／B→真名（Q4 B）、服務只走 mailto→服務訂單流程（Q6 B）、匯款三案→只放訂單頁（Q1 A）、內湖地址→放 `/about#contact`（Q14 B）、客服時間→待補標記（Q15 C）。
4. 新寫第 6 節「服務訂單流程」：洽詢→確認報價與時段→建立訂單並轉帳→核款後確認上課；沒有報價碼就不能下單，帳號只在訂單頁。
5. 新寫 9.3「開工時要改的匿名規則與測試」清單與 9.4「`PROD_open_plan.md` 短修訂要點」（只列，不改）。
6. 新增附錄 C 錯字對照表（15 條）與附錄 D Coco 施工計畫。
7. 規格裡原本寫著的**匯款帳號號碼已刪除**（Q1：帳號不進 repo），改指清冊 §8。
8. 新增 0.3「業主檢查閘門」G1～G7（下面列）。

## 首頁補強對照（精簡版；完整版在規格 1.2）

| 區塊 | 怎麼補強 | 依據 |
| --- | --- | --- |
| 頁首 | 「示範課程網」→ Logo（手機放不下用「仁品創課」）；導覽加「服務項目、關於我們、聯絡我們」（共 7 項，`lg` 斷點） | D-1、Q3 A、Q7 A、Q8 A |
| 原型色帶 | 保留，只改字面：「公司與師資資訊為真實資料，線上課程為示範」 | Q3 A |
| hero（eyebrow、標題、導言、按鈕、主打課程卡） | **維持現況**（沒有對應舊站原文；主打課程仍是示範） | — |
| 適合這樣的你 | **維持** | — |
| 課程 | **維持**（示範課；服務不混進來） | Q6 B |
| 學完帶走什麼 | **維持** | — |
| 課程怎麼進行（4 步） | **維持**（只適用影片課；服務步驟放 `/services#how`） | Q6 B |
| 講師 | 講師 A→許瀚仁（執行長，創辦人照片）、講師 B→熊忠磊（護理專家，先用圖示）；簡介用舊站原文；加「看完整介紹」；說明改成「老師是真的、示範課是示意，不代表兩位老師在開這些課」 | Q4 B、Q5 A、Q11 |
| 【新增】關於仁品創課 | 團隊簡介完整原文＋「認識我們」「看服務項目」兩個連結（講師後、FAQ 前） | Q8 A |
| 常見問題 | 題目不動；第 6 題答案加一句指向「服務項目」 | Q9 A |
| #contact 深色 CTA | 文字維持；洽詢信箱換成公司 Email | D-1 |
| 主辦單位資訊 | 真實公司名、Email、信義上課地點；客服時間、統編、電話放「待補」標記；說明改字面 | D-1、Q15 C、Q3 A |
| 手機固定列 | **維持** | — |
| 頁尾 | 公司全名、連結、Email、©；「不收款」保留只改字面；不放合約、QR、帳號 | D-1、Q3 A、Q16 A |
| 分頁標題 | 「示範課程網（原型）」→「仁品創課（原型）」 | D-1、Q3 A |

課程頁講師卡同首頁做法（規格 1.4）。

## 錯字清單

- `/workspace/ai-teaching-prototype/docs/handoff/jpmaker-spec-r4/TYPOS.md`（＝規格附錄 C）：15 條，確定 7 條、疑似或用字不一 8 條；另附 1 條「不是錯字但內容可能過時」（Jamboard）。
- 暫行作法：多數先用原文、資料檔註記「待校稿」，畫面不顯示「待校稿」字樣；2 條本來就不上畫面；字間空格那條建議直接去空格（等業主一併點頭）。
- 熊忠磊專長「積體製造法」（TYPO-09）會出現在首頁講師卡，建議優先校。

## 尚未完成的業主檢查項（不擋開工，只擋該項上畫面；G7 除外）

| # | 檢查項 |
| --- | --- |
| G1 | 用手機掃 QR，告知目標與是否有效（確認前不放） |
| G2 | 向公司要熊忠磊照片與授權（之前用圖示） |
| G3 | 服務時間、統編、電話的實際內容（之前是「待補」標記） |
| G4 | 錯字清單校稿（TYPOS.md） |
| G5 | 正式上線前向公司確認匯款帳號仍有效（帳號不寫進 repo） |
| G6 | Logo 原檔（向量檔或 1200px 以上，最好有反白版） |
| G7 | **開工前**：如果本機禁用字串清單或 GitHub secret 裡有「仁品創課」「許瀚仁」「熊忠磊」或公司 Email，請業主自己拿掉（代理人不讀那些檔；不拿掉 G-12 會擋） |

另外要業主核定（開工前克勞德會寫好稿）：`AGENTS.md` 規則 3 新措辭（規格 9.3）、`PROD_open_plan.md` 短修訂（規格 9.4）、規格裡所有〔新寫〕字面（色帶、頁尾、講師說明、FAQ 那一句等）。

## Coco 施工計畫（等業主點頭才開工）

- **開工前**：業主看過 v0.5 並點頭、完成 G7、同意建立施工 worktree 與分支（例如 `/workspace/jpmaker-build`、`feat/jpmaker-home`，從 `phase/home-v1` 或已合併的 `main` 開；不在 `/workspace/proto-main` 施工）。克勞德用 `plan-tasks` 寫 `docs/plan/JPMAKER_plan.md` 的 4 張施工卡。
- **分批**（每批克勞德驗收後才進下一批；Coco 不 commit、不 push）：
  1. 首頁補強＋共用殼（頁首、頁尾、色帶字面、主辦單位資訊、講師真名、「關於」塊、FAQ、課程頁講師卡、`TransferInfo` 提醒）＋匿名規則與相關測試
  2. 輔助頁 `/about`、`/services`
  3. 服務訂單流程（報價、確認報價頁、訂單頁服務品項、核款後狀態）
  4. 收尾：e2e、截圖、兩主題 axe、四種寬度；克勞德寫 VERIFY.md
- **指令形態**（herdr pane 內，於施工 worktree）：

  ```bash
  HYPERFRAMES_NO_TELEMETRY=1 codex exec -c model_reasoning_effort=high -s danger-full-access --skip-git-repo-check -C /workspace/jpmaker-build "$(cat /workspace/ai-teaching-prototype/docs/handoff/JPMAKER-b1/prompt.txt)"
  ```

  `danger-full-access` 權限大，每張卡 prompt 開頭都重申禁令（不 commit／push／部署、不刪檔、不讀秘密、不跑 `env`、不裝套件、不改守門）。

## 本輪做了什麼、沒做什麼

- 寫入：`docs/spec-jpmaker-content.md`（v0.4→v0.5）、備份 `.bak-jpmaker-spec-r4`、本資料夾 `SUMMARY.md`、`PROGRESS.md`、`PITFALLS.md`、`TYPOS.md`；新建 `docs/handoff/PITFALLS.md`（原本不存在，只放 r4 條目）。
- 唯讀：`/workspace/proto-main`（首頁、copy、頁首頁尾、主辦單位、TransferInfo、PaymentMethodSection、Faq、HomeStickyCta、InstructorCard、`lib/instructor.ts`、匿名守門與相關測試、`PROD_open_plan.md` §7、§10）；清冊與 `pages/`、`extracted/`。
- 檢查：本 repo `git diff` 為空（沒有已追蹤檔被改）；`/workspace/proto-main` 仍在 `bbd9dad`，只有原本 3 個未追蹤資料夾。
- **沒有 commit、push、stash、reset、checkout；沒有啟動 Coco；沒有改 `app/` 等程式**；沒有刪檔；沒有讀秘密檔、沒跑 `env`；沒有連網、沒跑 dev server、沒裝套件。`docs/handoff/jpmaker-spec-tmp/r4/` 本輪沒有放暫存檔（裡面原有的 `claude-1000/` 不是本輪產生，沒動）。

## 未驗證

- `phase/home-v1` 是否已合併進 `main`、正式站是否等於 `bbd9dad`。
- 本機禁用字串清單內容（G7）。
- 導覽 7 項＋Logo 在 1024／1279／1440、Logo 在 375 的寬度（只有估算）。
- 錯字「疑似」各條的正確寫法；Jamboard 已停服是克勞德的一般知識，沒連網查證。
- 本輪沒寫程式，沒跑 CI、沒截圖。
