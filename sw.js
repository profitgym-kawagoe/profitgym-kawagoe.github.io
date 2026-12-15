// PROFIT GYM マイページの通知（2026-12-16）
// トレーナーが食事にアドバイスを送ると、秘書LINE（Apps Script）から中身なしの通知が届く → ここで文を出す
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener('push', function (e) {
  e.waitUntil(self.registration.showNotification('PROFIT GYM', {
    body: 'トレーナーから食事のアドバイスが届きました。開いて確認してください。',
    icon: 'icon-192.png',
    badge: 'icon-192.png',
    tag: 'advice',
    renotify: true
  }));
});

// 通知を押したらアプリを開く（開いていれば読み込み直して新着を出す）
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) {
      var w = list[i];
      if ('focus' in w) {
        return (w.navigate ? w.navigate('./').catch(function () { return w; }) : Promise.resolve(w))
          .then(function (x) { return (x || w).focus(); });
      }
    }
    return self.clients.openWindow('./');
  }));
});
