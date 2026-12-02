READY_FOR_OWNER

# 第 3 批審查後小修第 2 輪

2026-12-02（台北時間）｜Coco｜`feat/jpmaker-home`｜基準 `bbd9dad`

## 修正結果

- 服務的「報價通知」與「已確認上課」寄件人使用公司短名「仁品創課」，主旨沿用「示範課程網」。課程開通信和驗證信沿用預設寄件人「示範課程網」。單元測試與亮暗 E2E 驗證服務信和課程開通信，驗證信也有 E2E 斷言。[報價通知](screenshots/mail-service-quote.png) · [已確認上課](screenshots/mail-service-confirmed.png) · [課程開通信](screenshots/mail-course-approved.png)
- 示範面板先核准最後送出回報的待核准訂單。先比回報的 `submittedAt`，同一時刻再比寫入序號。種子訂單沒有瀏覽器回報時仍可核准。同時刻的舊回報若都沒有寫入序號，沿用建單時間處理。單元測試涵蓋時間優先於寫入順序、兩種訂單各自在同一時刻最後寫入，以及處理剩餘待核准訂單。
- 瀏覽器實測依序送出服務、課程回報，兩筆使用同一模擬時刻。解鎖面板先核准課程 `K7Q2M9`，再核准服務 `HWA942`。兩次結果都顯示訂單編號。服務核准後保留既有課程觀看權限的單元斷言，也確認服務訂單沒有新增觀看權限。[課程核准結果](screenshots/panel-approved-course.png) · [服務核准結果](screenshots/panel-approved-service.png) · [實測紀錄](../../../tmp-b3fix/logs/screens.log)
- 確認報價頁依業主核定沿用 BR-32 原文。業主核定及本輪新增的面板完整字面已記錄，服務訂單註記已反映實際核准行為。[Coco 追加](../jpmaker-build-b3/DRAFTS.md#coco-追加) · [服務訂單註記](../../jpmaker-service-order-notes.md)

## 解鎖色帶

4 種寬度、亮暗兩主題、預設與自訂模擬時間，共量測 16 組。每組面板按鈕與標籤都維持一行，標題沒有單獨一行的「範」，頁面和色帶都沒有水平溢出。390px 亮暗截圖與第 1 輪逐像素一致。[量測](../../../tmp-b3fix/logs/screens.log) · [逐像素比對](../../../tmp-b3fix/logs/delivery-check.log)

| 視窗 | 標題行數 | 截圖 |
| --- | ---: | --- |
| 390px | 2 | [亮](screenshots/banner-unlocked-390-light.png) · [暗](screenshots/banner-unlocked-390-dark.png) |
| 1024px | 3 | [亮](screenshots/banner-unlocked-1024-light.png) · [暗](screenshots/banner-unlocked-1024-dark.png) |
| 1279px | 2 | [亮](screenshots/banner-unlocked-1279-light.png) · [暗](screenshots/banner-unlocked-1279-dark.png) |
| 1440px | 2 | [亮](screenshots/banner-unlocked-1440-light.png) · [暗](screenshots/banner-unlocked-1440-dark.png) |

## 本機驗證

3190 持續由原工作樹的 Next.js 程序使用。建置和 3195 E2E 在 `tmp-b3fix/.build` 執行，253 個來源與設定檔的 SHA-256 逐檔一致。[雜湊清單](../../../tmp-b3fix/logs/source-identity.sha256) · [核對結果](../../../tmp-b3fix/logs/delivery-check.log)

| 項目 | 第 1 輪基準 | 第 2 輪本機結果 |
| --- | ---: | --- |
| Lint、型別檢查、正式建置 | 通過 | 通過 |
| Vitest | 459 | 463 通過（26 檔） |
| Node 守門測試 | 91 | 91 通過 |
| 守門與對比 | 198 組 | 198 組，非預期不通過 0 |
| E2E | 290 通過／4 略過 | 290 通過／4 略過 |

G-12 結構檢查通過。這次本機沒有提供禁用清單，實際禁字比對未驗證。E2E 的 4 項原有略過包含 2 項禁字比對和 2 項桌機／手機專屬檢查。[原工作樹守門](../../../tmp-b3fix/logs/root-guards-final.log) · [原工作樹 Lint](../../../tmp-b3fix/logs/root-lint-final.log)

Next.js 16.4.3 首次建置回傳 `SecurityFatalError`，原樣重跑後通過。整串 `E2E_PORT=3195 npm run ci` 遇到同一提示，原樣重跑得到 exit 0。這次的 G7 誤停及重跑方式已記進踩坑紀錄。[首次建置](../../../tmp-b3fix/logs/build-first.log) · [完整 CI 重跑](../../../tmp-b3fix/logs/ci-full-retry.log) · [踩坑紀錄](../PITFALLS.md)
