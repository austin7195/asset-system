# 亞衛資產管理系統 — GitHub Pages 版

這是 Chrome 靜態版的最新匯出（2026-12-22 16:53 匯出），直接放在 GitHub Pages 上，用手機頂層 HTTPS 開啟，不經過 Muse 的 iframe，所以即時鏡頭掃描可以正常跳授權、正常使用。

## 這個資料夾裡有什麼

| 檔案 | 說明 |
| --- | --- |
| `index.html`（1,597,673 bytes） | 系統本體，內含 757 筆資產清冊 |
| `assets/ocr/tesseract.min.js`、`worker.min.js`、`tesseract-core-*.wasm.js`、`eng.traineddata.gz` | 舊式財產貼紙 OCR 元件，第一次掃描時才載入，只從同源路徑載入，不連外部 CDN |
| `assets/ocr/LICENSE-*.md / *.txt` | OCR 元件授權文件，請一併上傳，不要刪除 |

`index.html` 與 `assets/ocr/` 的相對位置不能改，改了貼紙 OCR 會載入失敗。

## 上傳步驟（新 repo，最簡單）

1. 到 GitHub，右上角 `+` → `New repository`，取一個名字，例如 `asset-system`，選 `Public`，按 `Create repository`。
2. 在新 repo 頁面按 `Add file` → `Upload files`，把這個資料夾裡的 **全部檔案**（`index.html`、`README.md`、`assets/` 整個資料夾）拖進去，按 `Commit changes`。
   - 注意：`assets/ocr/` 裡 7 個檔案都要在，缺了貼紙 OCR 不能用。
   - GitHub 網頁上傳單一檔案上限 25 MB，這裡最大的檔案約 3.9 MB，沒問題。整個 repo 約 13 MB。
3. 進 repo 的 `Settings` → 左邊 `Pages` → `Build and deployment` 的 `Source` 選 `Deploy from a branch`，`Branch` 選 `main`，資料夾選 `/ (root)`，按 `Save`。
4. 等 1–2 分鐘，重新整理 Pages 設定頁，上方會出現網址，格式是：

   `https://<你的 GitHub 帳號>.github.io/<repo 名稱>/`

   例如帳號是 `austin7195`、repo 是 `asset-system`，網址就是 `https://austin7195.github.io/asset-system/`
5. 用手機 Chrome 或 Safari 直接開這個網址，不要在 Muse、LINE 或其他 App 裡面點連結開（App 內嵌視窗的相機一樣會被擋）。
6. 登入：測試期間帳號密碼留空，點「登入」即以 IT 進入。

## 如果要放在現有的 repo

也可以在現有 repo（例如 `kidsplayer-data`）裡新增一個資料夾（例如 `asset-system/`），把上面全部檔案放進那個資料夾，Pages 的 Branch 同樣選 `main`、資料夾選 `/ (root)`，網址會是：

`https://<你的 GitHub 帳號>.github.io/<repo 名稱>/asset-system/`

不要把檔案放在 repo 根目錄以外的其他位置後又改路徑，`index.html` 與 `assets/ocr/` 必須在同一個資料夾層級。

## 之後要更新版本

每次系統有改版，重新匯出最新的 `index.html`（`assets/ocr/` 通常不用換），覆蓋上傳到同一個 repo，GitHub Pages 幾分鐘內會自動更新，不用再按同步。

## 已知限制（請先看完再給同事用）

- **不會存檔**：這是靜態版，盤點、異動、設定等操作都不會真的存下來，重新整理頁面就回到原始的 757 筆清冊。正式版要等公司伺服器版。
- **即時鏡頭在這裡可以用**：因為是頂層 HTTPS 直接開啟，不在 iframe 裡，手機 Chrome / Safari 會正常跳「允許使用鏡頭」，點允許就能掃 QR Code 和貼紙。第一次用貼紙 OCR 會載入 `assets/ocr/`，需要一點時間。
- **沒有內網限制**：這個版本沒有檢查公司內網，任何人拿到網址、在任何網路下都能開。正式上線前不要把它當成正式系統。
- **帳號密碼留空即以 IT 進入**：測試方便用的設定，正式上線前必須移除，改成公司帳號驗證。
- **真實清冊內嵌在頁面裡**：757 筆資產與員工姓名、員編都寫在 `index.html` 的程式碼裡，任何人拿到連結都能從原始碼看到。不要把這個連結公開轉發，只給測試的同事。
