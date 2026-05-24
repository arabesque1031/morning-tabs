// 最小限のService Worker
// PWAとしてインストール可能にするために必要

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // 通常通りネットワークから取得
  event.respondWith(fetch(event.request).catch(() => {
    // オフライン時はそのままエラーを返す
    return new Response('オフラインです', { status: 503 });
  }));
});
