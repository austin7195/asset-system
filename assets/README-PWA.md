# 亞衛資產管理系統 — 手機安裝成 App（PWA）

手機版可以安裝成網頁 App（PWA）：安裝後從主畫面點圖示開啟，
全螢幕顯示、沒有瀏覽器網址列，像一般 App 一樣使用。
安裝需要用 https 網址開啟（GitHub Pages 網址即可）。

## Android（Chrome）

1. 用 Chrome 開啟系統網址（https）。
2. 點右上角「⋮」選單。
3. 點「安裝應用程式」或「加到主畫面」（依 Chrome 版本顯示不同）。
4. 按「安裝」確認，主畫面會出現「亞衛資產管理」圖示。
5. 之後從主畫面點圖示開啟即可，全螢幕、沒有網址列。

## iPhone（Safari）

1. 用 Safari 開啟系統網址（https）。注意：iPhone 要用 Safari，
   Chrome 無法加到主畫面。
2. 點下方「分享」按鈕（方框加向上箭頭）。
3. 往下滑，點「加入主畫面」。
4. 名稱保持「亞衛資產管理」，按右上角「加入」。
5. 之後從主畫面點圖示開啟即可，全螢幕、沒有網址列。

## 注意事項

- 安裝的 App 與瀏覽器開啟的是同一個系統；本機存檔存在該裝置上，
  不同手機／電腦之間不會同步（正式版公司內網伺服器版才會共用資料）。
- 離線時可以開啟 App 外殼；資產資料仍以本機存檔為準，
  掃描辨識元件（OCR）第一次用過後會快取，之後離線也能辨識。
- 系統更新後，連上網路重新開啟 App 就會載入最新版；
  圖示或名稱沒更新時，把主畫面圖示移除後重新加入一次。

## 部署備註（給 IT／維護者）

- `assets/manifest.webmanifest`：App 名稱、圖示、主題色，
  `start_url` 與 `scope` 都是相對路徑，不要改成絕對路徑。
- `sw.js`（service worker）在網站根目錄、與 `index.html` 同一層，
  上傳 GitHub Pages 時要把 `index.html`、`sw.js`、`assets/` 三個
  一起拖上去（資料夾本身不要拖）。只放在 `assets/` 裡作用範圍
  只涵蓋該資料夾，無法控制首頁，Chrome 會判定不可安裝；
  `assets/sw.js` 只是內容完全相同的來源副本，不能取代根目錄那份。
- 圖示：`assets/icon-192.png`、`assets/icon-512.png`、
  `assets/icon-maskable-512.png`、`assets/apple-touch-icon.png`，
  由公司 logo 去背圖製作。
