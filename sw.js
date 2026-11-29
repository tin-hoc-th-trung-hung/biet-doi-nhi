/* Service worker: khi trang được mở trên mạng (GitHub Pages), lưu sẵn toàn bộ học liệu để dùng ngoại tuyến.
   Chiến lược: ưu tiên mạng (luôn lấy bản mới nhất), mất mạng thì dùng bản đã lưu. Danh sách tệp do công cụ đóng gói tạo tự động. */
var PHIEN_BAN = 'bdn-v2-202611290917';
var TEP = ['./', 'assets/bg/bao-tang-sang-tao.webp', 'assets/bg/cay-cau-van-minh.webp', 'assets/bg/kho-bau-bi-mat.webp', 'assets/bg/tham-tu-ai.webp', 'assets/bg/thanh-pho-so.webp', 'assets/bg/xuong-sang-tao.webp', 'assets/icons/icon.svg', 'assets/icons/icon-192.png', 'assets/icons/icon-512.png', 'assets/nv/an.webp', 'assets/nv/an-chao.webp', 'assets/nv/an-chucmung.webp', 'assets/nv/an-giaithich.webp', 'assets/nv/an-suynghi.webp', 'assets/nv/bibi.webp', 'assets/nv/bibi-chao.webp', 'assets/nv/bibi-chucmung.webp', 'assets/nv/bibi-giaithich.webp', 'assets/nv/bibi-suynghi.webp', 'assets/nv/may.webp', 'assets/nv/may-boiroi.webp', 'assets/nv/may-sachnhieu.webp', 'assets/nv/may-tinhnghich.webp', 'assets/nv/may-xinloi.webp', 'assets/nv/vinh.webp', 'assets/nv/vinh-boiroi.webp', 'assets/nv/vinh-chao.webp', 'assets/nv/vinh-chucmung.webp', 'assets/nv/vinh-thamtu.webp', 'css/style.css', 'index.html', 'js/app.js', 'js/art.js', 'js/data.js', 'js/qr.js', 'js/sound.js', 'js/stickers.js', 'manifest.webmanifest'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(PHIEN_BAN).then(function (c) {
    return Promise.all(TEP.map(function (u) { return c.add(new Request(u, { cache: 'reload' })).catch(function () { }); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf('bdn-') === 0 && k !== PHIEN_BAN; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
  // Tệp âm thanh: trình duyệt đòi theo đoạn (Range). Có bản đã lưu thì cắt đúng đoạn từ bản đó (phát được cả khi mất mạng).
  if (r.headers.get('range')) {
    e.respondWith(caches.match(r.url, { ignoreSearch: true }).then(function (co) {
      if (!co) return fetch(r);
      return co.arrayBuffer().then(function (buf) {
        var m = /bytes=(\d*)-(\d*)/.exec(r.headers.get('range') || ''), n = buf.byteLength;
        var dau = m && m[1] ? +m[1] : 0, cuoi = m && m[2] ? Math.min(+m[2], n - 1) : n - 1;
        return new Response(buf.slice(dau, cuoi + 1), { status: 206, statusText: 'Partial Content', headers: {
          'Content-Type': co.headers.get('Content-Type') || 'audio/mpeg', 'Content-Range': 'bytes ' + dau + '-' + cuoi + '/' + n,
          'Content-Length': String(cuoi - dau + 1), 'Accept-Ranges': 'bytes' } });
      });
    }).catch(function () { return fetch(r); }));
    return;
  }
  e.respondWith(fetch(r).then(function (res) {
    if (res && res.ok && res.status === 200 && res.type === 'basic') { var sao = res.clone(); caches.open(PHIEN_BAN).then(function (c) { c.put(r, sao); }); }
    return res;
  }).catch(function () {
    return caches.match(r, { ignoreSearch: true }).then(function (co) { return co || (r.mode === 'navigate' ? caches.match('index.html') : Response.error()); });
  }));
});
