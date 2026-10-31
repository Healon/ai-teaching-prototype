# PM1 實作紀錄

非產品原型，僅本機預覽。

## T0

- 起點：最新 main e5438b3（fetch 後與 origin/main 無差異），分支 phase/pm1-ui。
- node_modules/next/dist/docs/ 不存在；依業主指示沿用 repo 既有寫法與安裝型別，不升級 Next。
- 個別 Radix 精確版本：react-dialog 1.3.1、react-dropdown-menu 2.2.1、react-tabs 1.2.1、react-toast 1.3.1。Dialog peer 包含 React／ReactDOM ^19.0，涵蓋既有 19.3。
- Q1～Q7 依業主選 A；Q8 依業主選 B。字型首屏真機 4G 量測延後至決定部署方式（PC-11）後，於受保護預覽網址量測。
- 安裝回報 4 項漏洞（2 moderate、1 high、1 critical），未執行 audit fix；詳細稽核留待 T9。
- T0 驗證：npm ci、guard-deps、lint、typecheck、Vitest 214、node:test 29 通過。首次 build 編譯完成後被 Next 安全升級提醒以 exit 1 中止；原指令重跑 exit 0，仍顯示已知漏洞提醒。依業主規則不升級。

## T1–T9（2026-10-31 接續驗收）

- 以 git log/status 為準，接續時 T0–T7 已提交；未重建分支或重做。
- 本輪已存在 Next 本機指南，已讀 CSS 與 cookies 指南；維持原 Next／React 版本。
- 補齊時間／格式、靜態與 Radix 元件、展示頁、seed、主持人面板、模擬信件。信件使用 Dialog 檢視，article 固定淺色。
- 業主已確認 SegmentedChoice 淺色淡粉底採深紅字；不再待確認。
- T8：198 組對比、非預期失敗 0、token 不一致 0；固定深色 Overlay 保持 .78 黑。T9 審查修正透明色帶按鈕檢查，背景改用實際 neutral token，不改門檻或 token。
- T9 最終審查修正：完成頁不再於每次 GET 清 storage；POST 重設清 cookie 並給 60 秒 HttpOnly 待執行旗標，client 消耗旗標後才清 storage。新增直接造訪回歸測試，修正前兩個 viewport 均因 sentinel 被清除而失敗。
- 額外預留的信件 CTA 白字／primary 對比仍保留；目前信件只有 Link，實際 accent／surface 已另驗證。此為審查 Minor，未影響實際 UI。
- 新 spec 修正前重複驗證 44 通過；修正後重複驗證 48 通過。最終 CI exit 0：254／29／130 通過＋4 略過／198 組對比，8 張截圖已產生，見 PM1_REPORT。
- 環境繼承禁用 CLOUDFLARE_STREAM_API_TOKEN，CI 子程序以 env -u 移除，未讀取或輸出值。首次 build 受 Next 既有安全版本提醒中止，相同 CI 重跑成功；未升級依賴。
- npm audit 全量：13（11 moderate、1 high、1 critical）；omit=dev：1 critical。僅記錄，未 audit fix；升級另列後續工作。
- 字型首屏真機 4G 量測依 Q8 B 延後至 PC-11 決定部署方式後，於受保護預覽網址進行；以真機冷啟動與清快取重複載入，記錄字型資源傳輸量與首屏文字顯示時間。未部署或區網分享。
- 完整九筆訂單 fixture、domain 表單改用新元件、時間旅行 UI、其他面板控制項、報讀器與手機實機仍依計畫延後。
