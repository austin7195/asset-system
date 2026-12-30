/* 亞衛資產管理系統 service worker
   本檔案必須放在網站根目錄、與 index.html 同一層，檔名 sw.js
   （GitHub Pages 上傳時與 index.html、assets/ 一起放在最上層）。
   不要只放在 assets/ 裡：放在 assets/ 作用範圍只涵蓋該資料夾，
   無法控制根目錄的 index.html，Chrome 會判定不可安裝。
   assets/sw.js 是內容完全相同的來源副本，部署以根目錄這份為準，
   修改時兩份要同步。
   只快取 App 外殼（index.html、manifest、圖示、logo）與
   assets/ocr 掃描元件（用到時才快取）；資產清冊、盤點結果、
   帳號與操作紀錄等資料不進 Cache Storage，仍走本機存檔
   （localStorage）／即時讀取。 */
"use strict";

var CACHE_NAME = "atv-asset-shell-v1";
var SHELL_FILES = [
  "./",
  "index.html",
  "assets/manifest.webmanifest",
  "assets/atv-logo-transparent.png",
  "assets/icon-192.png",
  "assets/icon-512.png",
  "assets/icon-maskable-512.png",
  "assets/apple-touch-icon.png",
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(SHELL_FILES);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        return key === CACHE_NAME ? null : caches.delete(key);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET") return;
  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  /* 頁面導覽：先抓網路最新版（更新後立刻生效），
     離線時才用快取的 App 外殼開啟 */
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).then(function (response) {
        var copy = response.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put("index.html", copy);
        });
        return response;
      }).catch(function () {
        return caches.match("index.html", { ignoreSearch: true });
      })
    );
    return;
  }

  /* 靜態資源（圖示、logo、assets/ocr 掃描元件等）：
     快取優先，沒有才抓網路並存入快取，離線也能掃描辨識 */
  if (url.pathname.indexOf("/assets/") >= 0) {
    event.respondWith(
      caches.match(request, { ignoreSearch: true }).then(function (cached) {
        if (cached) return cached;
        return fetch(request).then(function (response) {
          if (response && response.ok) {
            var copy = response.clone();
            caches.open(CACHE_NAME).then(function (cache) {
              cache.put(request, copy);
            });
          }
          return response;
        });
      })
    );
    return;
  }

  /* 其他請求一律走網路，不快取資料 */
  event.respondWith(fetch(request));
});
