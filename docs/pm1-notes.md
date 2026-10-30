# PM1 實作紀錄

非產品原型，僅本機預覽。

## T0

- 起點：最新 main e5438b3（fetch 後與 origin/main 無差異），分支 phase/pm1-ui。
- node_modules/next/dist/docs/ 不存在；依業主指示沿用 repo 既有寫法與安裝型別，不升級 Next。
- 個別 Radix 精確版本：react-dialog 1.3.1、react-dropdown-menu 2.2.1、react-tabs 1.2.1、react-toast 1.3.1。Dialog peer 包含 React／ReactDOM ^19.0，涵蓋既有 19.3。
- Q1～Q7 依業主選 A；Q8 依業主選 B。字型首屏真機 4G 量測延後至決定部署方式（PC-11）後，於受保護預覽網址量測。
- 安裝回報 4 項漏洞（2 moderate、1 high、1 critical），未執行 audit fix；詳細稽核留待 T9。
- T0 驗證：npm ci、guard-deps、lint、typecheck、Vitest 214、node:test 29 通過。首次 build 編譯完成後被 Next 安全升級提醒以 exit 1 中止；原指令重跑 exit 0，仍顯示已知漏洞提醒。依業主規則不升級。
