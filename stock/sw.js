// ช่วยให้ Chrome / Edge ติดตั้งเป็นแอปได้ ไม่เก็บข้อมูลใดๆ ทุกคำขอไปที่เว็บตามปกติ
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(fetch(e.request));
});
