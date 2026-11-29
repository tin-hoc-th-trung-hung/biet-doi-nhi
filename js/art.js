/* Đồ họa vẽ bằng mã: biểu tượng, chiếc khiên 5 mảnh, huy hiệu, thẻ tuyên truyền và giấy chứng nhận (Canvas).
   Toàn bộ hình vẽ ở tệp này do học liệu tự tạo, không dùng tài nguyên bên ngoài. */
'use strict';

var Ve = (function () {
  var ICON = {
    home: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',
    map: 'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15',
    book: 'M4 19V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM8 7h7M8 11h5',
    quiz: 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 12l3 3 5-6',
    teacher: 'M2 9l10-5 10 5-10 5zM6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5M22 9v6',
    soundOn: 'M4 9h4l5-4v14l-5-4H4zM16 9a3 3 0 0 1 0 6M18.5 6.5a7 7 0 0 1 0 11',
    soundOff: 'M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6',
    full: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
    external: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',
    play: 'M7 4l13 8-13 8z',
    next: 'M9 5l7 7-7 7',
    back: 'M15 5l-7 7 7 7',
    skip: 'M5 5l8 7-8 7zM13 5l7 7-7 7',
    refresh: 'M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7',
    download: 'M12 4v11M7 10l5 5 5-5M5 20h14',
    print: 'M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z',
    qr: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM20 14v3M14 20h3M20 20h1',
    palette: 'M12 3a9 9 0 1 0 0 18c1.2 0 1.8-.8 1.8-1.7 0-1.2-1-1.5-1-2.6 0-.9.7-1.6 1.7-1.6H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3zM7.5 11.5h.01M9.5 7.5h.01M14.5 7.5h.01',
    lock: 'M5 11h14v10H5zM8 11V8a4 4 0 0 1 8 0v3M12 15v2',
    search: 'M11 5a6 6 0 1 1 0 12 6 6 0 0 1 0-12zM20 20l-4.6-4.6',
    heart: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z',
    star: 'M12 3l2.8 6 6.2.5-4.8 4.1 1.6 6.4-5.8-3.4-5.8 3.4 1.6-6.4L3 9.5 9.2 9z',
    shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
    check: 'M5 12l5 5 9-10',
    x: 'M6 6l12 12M18 6L6 18',
    eye: 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z',
    bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V17h5v-1.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z',
    clock: 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM12 7v5l3 2',
    chat: 'M4 5h16v11H9l-5 4z',
    trophy: 'M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9 17h6',
    sliders: 'M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1M15 4v4M9 10v4M17 16v4',
    info: 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM12 11v6M12 7.5v.5',
    bridge: 'M3 16h18M5 16v4M19 16v4M3 12c3-4 15-4 18 0M8 10.2V16M12 9.5V16M16 10.2V16',
    users: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3 2.7-5 6-5s6 2 6 5M16 5.5a3 3 0 0 1 0 5.6M18 15c2 .6 3 2.2 3 5',
    sparkle: 'M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8'
  };

  function icon(ten, cls) {
    var d = ICON[ten] || ICON.star;
    return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + d + '"/></svg>';
  }

  /* ---------- Chiếc khiên 5 mảnh ---------- */
  var KHIEN_PATH = 'M100 8 L184 38 V112 C184 168 148 206 100 222 C52 206 16 168 16 112 V38 Z';
  var TAM = [100, 116];
  function diem(goc, r) { var a = (goc - 90) * Math.PI / 180; return [TAM[0] + r * Math.cos(a), TAM[1] + r * Math.sin(a)]; }
  function khienSVG(daCo, opt) {
    opt = opt || {};
    var id = 'k' + Math.random().toString(36).slice(2, 7);
    var s = '<svg class="khien ' + (opt.cls || '') + '" viewBox="0 0 200 230" role="img" aria-label="Chiếc khiên công dân số: đã có ' + daCo.filter(Boolean).length + ' trên 5 mảnh">';
    s += '<defs><clipPath id="' + id + 'c"><path d="' + KHIEN_PATH + '"/></clipPath>';
    s += '<linearGradient id="' + id + 'g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>';
    s += '<filter id="' + id + 'f" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter></defs>';
    var full = daCo.every(Boolean);
    if (full) s += '<path d="' + KHIEN_PATH + '" fill="#ffd54a" opacity=".55" filter="url(#' + id + 'f)"/>';
    for (var i = 0; i < 5; i++) {
      var a0 = i * 72, p1 = diem(a0, 260), p2 = diem(a0 + 36, 260), p3 = diem(a0 + 72, 260);
      var giua = diem(a0 + 36, 40);
      var dx = (giua[0] - TAM[0]) * 0.9, dy = (giua[1] - TAM[1]) * 0.9;
      var mau = NHIEM_VU[i].mau, co = !!daCo[i];
      s += '<g class="manh ' + (co ? 'co' : 'chua') + '" style="--dx:' + dx.toFixed(1) + 'px;--dy:' + dy.toFixed(1) + 'px;--tre:' + (i * 0.18) + 's" clip-path="url(#' + id + 'c)">';
      s += '<polygon points="' + TAM.join(',') + ' ' + p1.join(',') + ' ' + p2.join(',') + ' ' + p3.join(',') + '" fill="' + (co ? mau : '#1b2c4f') + '" stroke="#06142c" stroke-width="3"/>';
      if (co) s += '<polygon points="' + TAM.join(',') + ' ' + p1.join(',') + ' ' + p2.join(',') + ' ' + p3.join(',') + '" fill="url(#' + id + 'g)"/>';
      s += '</g>';
    }
    s += '<path d="' + KHIEN_PATH + '" fill="none" stroke="' + (full ? '#ffe27a' : '#5d7fb8') + '" stroke-width="5"/>';
    s += '<circle cx="100" cy="116" r="25" fill="#06142c" stroke="' + (full ? '#ffe27a' : '#5d7fb8') + '" stroke-width="4"/>';
    s += '<path transform="translate(86 102) scale(1.17)" d="' + ICON.star + '" fill="' + (full ? '#ffd54a' : '#3a5687') + '"/>';
    s += '</svg>';
    return s;
  }

  /* ---------- Huy hiệu ---------- */
  function huyHieuSVG(nv, daCo, kichThuoc) {
    var id = 'h' + Math.random().toString(36).slice(2, 7), m = daCo ? nv.mau : '#4a5b7c';
    var s = '<svg class="huyhieu ' + (daCo ? 'co' : 'chua') + '" viewBox="0 0 120 140" width="' + (kichThuoc || 96) + '" role="img" aria-label="Huy hiệu ' + nv.huyHieu + (daCo ? ' – đã nhận' : ' – chưa nhận') + '">';
    s += '<defs><radialGradient id="' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".25" stop-color="' + m + '"/><stop offset="1" stop-color="#0b1e3f"/></radialGradient></defs>';
    s += '<path d="M38 92 L28 134 L46 124 L56 138 L60 96Z" fill="' + (daCo ? '#e11d48' : '#3b4a66') + '"/><path d="M82 92 L92 134 L74 124 L64 138 L60 96Z" fill="' + (daCo ? '#be123c' : '#334260') + '"/>';
    s += '<circle cx="60" cy="58" r="52" fill="' + (daCo ? '#ffd54a' : '#5b6b8a') + '"/>';
    s += '<circle cx="60" cy="58" r="45" fill="url(#' + id + ')"/>';
    s += '<circle cx="60" cy="58" r="45" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-dasharray="3 5"/>';
    s += '<g transform="translate(36 34) scale(2)" fill="none" stroke="' + (daCo ? '#fff' : '#9aa8c4') + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + ICON[nv.icon] + '"/></g>';
    s += '</svg>';
    return s;
  }

  /* ---------- Canvas: tiện ích ---------- */
  function bo(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function chiaDong(g, chu, rong) {
    var tu = String(chu || '').trim().split(/\s+/), dong = [], cur = '';
    for (var i = 0; i < tu.length; i++) {
      var thu = cur ? cur + ' ' + tu[i] : tu[i];
      if (g.measureText(thu).width > rong && cur) { dong.push(cur); cur = tu[i]; } else cur = thu;
    }
    if (cur) dong.push(cur);
    return dong;
  }
  /* Vừa khít: thử cỡ chữ giảm dần đến khi đủ số dòng (và không vượt chiều cao tối đa nếu có) */
  function vuaKhit(g, chu, rong, maxDong, coLon, coNho, kieu, heSo, caoMax) {
    for (var c = coLon; c >= coNho; c -= 2) {
      g.font = kieu.replace('{c}', c);
      var d = chiaDong(g, chu, rong);
      if (d.length <= maxDong && (!caoMax || d.length * c * (heSo || 1.2) <= caoMax)) return { co: c, dong: d };
    }
    g.font = kieu.replace('{c}', coNho);
    return { co: coNho, dong: chiaDong(g, chu, rong).slice(0, maxDong) };
  }
  function veIcon(g, ten, x, y, s, mau, net) {
    var p = new Path2D(ICON[ten] || ICON.star);
    g.save(); g.translate(x, y); g.scale(s, s);
    g.strokeStyle = mau; g.lineWidth = (net || 2); g.lineCap = 'round'; g.lineJoin = 'round';
    g.stroke(p); g.restore();
  }
  function taiAnh(src) {
    return new Promise(function (ok) {
      if (!src) { ok(null); return; }
      var im = new Image(); im.onload = function () { ok(im); }; im.onerror = function () { ok(null); }; im.src = src;
    });
  }
  var FONT = '"Segoe UI", "Be Vietnam Pro", Roboto, Arial, sans-serif';

  /* ---------- Thẻ tuyên truyền (Xưởng sáng tạo) 1080 x 1350 ---------- */
  function vePoster(cv, p) {
    var g = cv.getContext('2d'), W = 1080, H = 1350;
    cv.width = W; cv.height = H;
    var m = XUONG.mau.filter(function (x) { return x.id === p.mau; })[0] || XUONG.mau[0];
    var gr = g.createLinearGradient(0, 0, W * 0.4, H);
    gr.addColorStop(0, m.a); gr.addColorStop(1, m.b);
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    // họa tiết mạch điện tử
    g.save(); g.globalAlpha = 0.12; g.strokeStyle = m.c; g.lineWidth = 3;
    var hat = 7;
    function ngauNhien() { hat = (hat * 9301 + 49297) % 233280; return hat / 233280; }
    for (var i = 0; i < 26; i++) {
      var x = ngauNhien() * W, y = ngauNhien() * H, d1 = 40 + ngauNhien() * 120, d2 = 30 + ngauNhien() * 90;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + d1, y); g.lineTo(x + d1 + d2 * 0.7, y + d2 * 0.7); g.stroke();
      g.beginPath(); g.arc(x + d1 + d2 * 0.7, y + d2 * 0.7, 7, 0, Math.PI * 2); g.stroke();
    }
    g.restore();
    g.save(); g.globalAlpha = 0.1; g.fillStyle = '#fff';
    g.beginPath(); g.arc(W - 90, 150, 260, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(80, H - 120, 200, 0, Math.PI * 2); g.fill();
    g.restore();
    // viền
    g.strokeStyle = m.c; g.globalAlpha = 0.85; g.lineWidth = 6; bo(g, 28, 28, W - 56, H - 56, 34); g.stroke(); g.globalAlpha = 1;
    // đầu thẻ
    g.textAlign = 'center'; g.fillStyle = '#fff';
    g.font = '700 34px ' + FONT; g.fillText('TRƯỜNG TIỂU HỌC TRUNG HƯNG', W / 2, 104);
    g.fillStyle = m.c; g.font = '600 26px ' + FONT; g.fillText('BIỆT ĐỘI NHÍ • CÔNG DÂN SỐ THÔNG MINH', W / 2, 146);
    // biểu tượng
    var cx = W / 2, cy = 300;
    var rg = g.createRadialGradient(cx, cy, 20, cx, cy, 150); rg.addColorStop(0, 'rgba(255,255,255,.55)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = rg; g.beginPath(); g.arc(cx, cy, 150, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(6,20,44,.55)'; g.beginPath(); g.arc(cx, cy, 98, 0, Math.PI * 2); g.fill();
    g.strokeStyle = m.c; g.lineWidth = 6; g.beginPath(); g.arc(cx, cy, 98, 0, Math.PI * 2); g.stroke();
    veIcon(g, p.bieuTuong || 'shield', cx - 66, cy - 66, 5.5, '#fff', 1.9);
    // tiêu đề (khối cao tối đa 220 px, bắt đầu y = 430)
    g.fillStyle = '#fff'; g.textAlign = 'center';
    var t = vuaKhit(g, (p.tieuDe || '').toUpperCase(), W - 150, 3, 84, 40, '800 {c}px ' + FONT, 1.12, 220);
    var y = 430;
    g.save(); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 14; g.shadowOffsetY = 4;
    t.dong.forEach(function (d, k) { g.fillText(d, W / 2, y + t.co * 0.92 + k * t.co * 1.12); });
    g.restore();
    y += t.dong.length * t.co * 1.12 + 24;
    // thông điệp trong khung kính (cao tối đa 200 px)
    var tm = vuaKhit(g, p.thongDiep || '', W - 230, 3, 46, 26, '600 {c}px ' + FONT, 1.28, 140);
    var hk = tm.dong.length * tm.co * 1.28 + 52;
    g.fillStyle = 'rgba(255,255,255,.16)'; bo(g, 90, y, W - 180, hk, 28); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 2; bo(g, 90, y, W - 180, hk, 28); g.stroke();
    g.fillStyle = m.c;
    tm.dong.forEach(function (d, k) { g.fillText(d, W / 2, y + 26 + tm.co * 0.95 + k * tm.co * 1.28); });
    // nhân vật (góc phải dưới, cao tối đa 330 px)
    var hinh = p._hinh;
    if (hinh) {
      var hh = 330, ww = hinh.width * hh / hinh.height;
      if (ww > 400) { ww = 400; hh = hinh.height * ww / hinh.width; }
      g.drawImage(hinh, W - ww - 70, H - hh - 122, ww, hh);
    }
    // giá trị
    g.textAlign = 'left'; g.fillStyle = '#fff'; g.font = '700 30px ' + FONT;
    var gt = ['Trung thực', 'An toàn', 'Thông thái', 'Tử tế', 'Sáng tạo'];
    gt.forEach(function (v, k) {
      var yy = 950 + k * 56;
      g.fillStyle = m.c; g.beginPath(); g.arc(104, yy - 10, 12, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#fff'; g.fillText(v, 130, yy);
    });
    // chân thẻ
    g.fillStyle = 'rgba(6,20,44,.55)'; g.fillRect(28, H - 112, W - 56, 84);
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '500 23px ' + FONT;
    var nhom = (p.nhom || '').trim();
    g.fillText('Thông điệp: ' + (nhom ? nhom : 'nhóm học sinh tự viết') + '  •  ' + new Date().toLocaleDateString('vi-VN'), W / 2, H - 76);
    g.font = '400 20px ' + FONT; g.fillStyle = m.c;
    g.fillText('Nguồn hình: Học liệu “Biệt đội nhí” – Trường Tiểu học Trung Hưng (dùng cho học tập)', W / 2, H - 44);
    return cv;
  }

  /* ---------- Giấy chứng nhận 1600 x 1131 ---------- */
  function veChungNhan(cv, d) {
    var g = cv.getContext('2d'), W = 1600, H = 1131;
    cv.width = W; cv.height = H;
    var gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#fffdf5'); gr.addColorStop(1, '#eef7ff');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    // họa tiết góc
    g.save(); g.globalAlpha = 0.08; g.fillStyle = '#1d4ed8';
    for (var i = 0; i < 40; i++) { g.beginPath(); g.arc((i * 137) % W, (i * 241) % H, 6 + (i % 5) * 4, 0, Math.PI * 2); g.fill(); }
    g.restore();
    g.strokeStyle = '#0b2a63'; g.lineWidth = 14; g.strokeRect(34, 34, W - 68, H - 68);
    g.strokeStyle = '#f5b700'; g.lineWidth = 5; g.strokeRect(58, 58, W - 116, H - 116);
    g.textAlign = 'center';
    g.fillStyle = '#0b2a63'; g.font = '700 34px ' + FONT; g.fillText('TRƯỜNG TIỂU HỌC TRUNG HƯNG', W / 2, 140);
    g.font = '600 26px ' + FONT; g.fillStyle = '#1d6fb8'; g.fillText('Học liệu “Biệt đội nhí – Làm chủ AI, an toàn trên không gian số” • Tin học 5', W / 2, 184);
    g.fillStyle = '#c2410c'; g.font = '900 96px ' + FONT; g.fillText('CHỨNG NHẬN', W / 2, 300);
    g.fillStyle = '#b8860b'; g.font = '800 54px ' + FONT; g.fillText('CÔNG DÂN SỐ THÔNG MINH', W / 2, 372);
    var ten = (d.ten || '').trim();
    g.fillStyle = '#0b2a63';
    if (ten) { var tk = vuaKhit(g, ten, 900, 1, 64, 36, '800 {c}px ' + FONT); g.fillText(tk.dong[0], W / 2, 478); }
    else { g.strokeStyle = '#94a3b8'; g.lineWidth = 2; g.setLineDash([6, 8]); g.beginPath(); g.moveTo(W / 2 - 360, 478); g.lineTo(W / 2 + 360, 478); g.stroke(); g.setLineDash([]); }
    g.fillStyle = '#334155'; g.font = '500 30px ' + FONT;
    g.fillText('đã hoàn thành ' + d.soNV + '/5 nhiệm vụ của Biệt đội nhí với ' + d.diem + '/' + THONG_TIN.tongDiem + ' điểm', W / 2, 552);
    // 5 huy hiệu vẽ bằng canvas
    var bx = W / 2 - 2 * 210;
    NHIEM_VU.forEach(function (nv, k) {
      var x = bx + k * 210, y = 700, co = d.huyHieu[k];
      g.fillStyle = co ? '#ffd54a' : '#cbd5e1'; g.beginPath(); g.arc(x, y, 66, 0, Math.PI * 2); g.fill();
      g.fillStyle = co ? nv.mau : '#94a3b8'; g.beginPath(); g.arc(x, y, 56, 0, Math.PI * 2); g.fill();
      veIcon(g, nv.icon, x - 30, y - 30, 2.5, '#fff', 2.2);
      g.fillStyle = co ? '#0b2a63' : '#94a3b8'; g.font = '700 21px ' + FONT;
      var dl = chiaDong(g, nv.huyHieu, 190);
      dl.forEach(function (s, j) { g.fillText(s, x, y + 100 + j * 26); });
    });
    // nhân vật hai bên
    // nhân vật hai góc dưới, không che hàng huy hiệu (huy hiệu chiếm khoảng x 285–1315, y tới ~830)
    if (d._trai) { var h1 = 230, w1 = d._trai.width * h1 / d._trai.height; if (w1 > 200) { w1 = 200; h1 = d._trai.height * w1 / d._trai.width; } g.drawImage(d._trai, 78, H - h1 - 76, w1, h1); }
    if (d._phai) { var h2 = 230, w2 = d._phai.width * h2 / d._phai.height; if (w2 > 200) { w2 = 200; h2 = d._phai.height * w2 / d._phai.width; } g.drawImage(d._phai, W - w2 - 78, H - h2 - 76, w2, h2); }
    g.fillStyle = '#0b2a63'; g.font = '700 28px ' + FONT;
    g.fillText('Trung thực • An toàn • Thông thái • Tử tế • Sáng tạo', W / 2, 920);
    g.fillStyle = '#334155'; g.font = 'italic 500 26px ' + FONT;
    g.fillText('Trung Hưng, ngày ' + new Date().toLocaleDateString('vi-VN'), W / 2 + 230, 990);
    g.font = '600 26px ' + FONT; g.fillText('Giáo viên', W / 2 + 230, 1030);
    g.font = '400 18px ' + FONT; g.fillStyle = '#64748b';
    g.fillText('Chứng nhận do học liệu tạo tự động, không lưu thông tin học sinh.', W / 2 - 230, 1018);
    // dòng bản quyền ở dưới cùng
    if (THONG_TIN.banQuyen) { g.font = '600 20px ' + FONT; g.fillStyle = '#0b2a63'; g.fillText(THONG_TIN.banQuyen, W / 2 - 230, 1052); }
    return cv;
  }

  /* ---------- Chiếc khiên trên canvas ---------- */
  function veKhienCanvas(g, x, y, s, daCo) {
    var p = new Path2D(KHIEN_PATH);
    g.save(); g.translate(x, y); g.scale(s, s);
    g.save(); g.clip(p);
    for (var i = 0; i < 5; i++) {
      var a0 = i * 72, p1 = diem(a0, 260), p2 = diem(a0 + 36, 260), p3 = diem(a0 + 72, 260);
      g.beginPath(); g.moveTo(TAM[0], TAM[1]); g.lineTo(p1[0], p1[1]); g.lineTo(p2[0], p2[1]); g.lineTo(p3[0], p3[1]); g.closePath();
      g.fillStyle = daCo[i] ? NHIEM_VU[i].mau : '#1b2c4f'; g.fill();
      g.lineWidth = 3; g.strokeStyle = '#06142c'; g.stroke();
    }
    var gl = g.createLinearGradient(0, 0, 0, 230); gl.addColorStop(0, 'rgba(255,255,255,.45)'); gl.addColorStop(.5, 'rgba(255,255,255,0)');
    g.fillStyle = gl; g.fillRect(0, 0, 200, 230);
    g.restore();
    g.lineWidth = 6; g.strokeStyle = '#ffe27a'; g.stroke(p);
    g.beginPath(); g.arc(100, 116, 25, 0, Math.PI * 2); g.fillStyle = '#06142c'; g.fill(); g.lineWidth = 4; g.stroke();
    g.translate(86, 102); g.scale(1.17, 1.17); g.fillStyle = '#ffd54a'; g.fill(new Path2D(ICON.star));
    g.restore();
  }
  function veAnhPhu(g, im, x, y, w, h) { // vẽ ảnh phủ kín khung (cover)
    var r = Math.max(w / im.width, h / im.height), sw = w / r, sh = h / r;
    g.drawImage(im, (im.width - sw) / 2, (im.height - sh) / 2, sw, sh, x, y, w, h);
  }

  /* ---------- Poster trưng bày A4/A3 dọc 2480 x 3508 (có mã QR nếu có địa chỉ) ---------- */
  function vePosterTrungBay(cv, d) {
    var g = cv.getContext('2d'), W = 2480, H = 3508;
    cv.width = W; cv.height = H;
    var nen = g.createLinearGradient(0, 0, 0, H); nen.addColorStop(0, '#061433'); nen.addColorStop(.5, '#0b1e3f'); nen.addColorStop(1, '#071a3d');
    g.fillStyle = nen; g.fillRect(0, 0, W, H);
    if (d.nen) { g.save(); g.globalAlpha = .9; veAnhPhu(g, d.nen, 0, 0, W, 1620); g.restore(); }
    var ph = g.createLinearGradient(0, 0, 0, 1620); ph.addColorStop(0, 'rgba(6,20,51,.92)'); ph.addColorStop(.42, 'rgba(6,20,51,.55)'); ph.addColorStop(.8, 'rgba(6,20,51,.55)'); ph.addColorStop(1, 'rgba(6,20,51,1)');
    g.fillStyle = ph; g.fillRect(0, 0, W, 1620);
    // lưới mờ
    g.save(); g.globalAlpha = .06; g.strokeStyle = '#2ee6ff'; g.lineWidth = 2;
    for (var gx = 0; gx < W; gx += 80) { g.beginPath(); g.moveTo(gx, 1620); g.lineTo(gx, H); g.stroke(); }
    for (var gy = 1620; gy < H; gy += 80) { g.beginPath(); g.moveTo(0, gy); g.lineTo(W, gy); g.stroke(); }
    g.restore();
    g.textAlign = 'center';
    g.fillStyle = '#fff'; g.font = '800 76px ' + FONT; g.fillText('TRƯỜNG TIỂU HỌC TRUNG HƯNG', W / 2, 170);
    g.fillStyle = '#7ff0ff'; g.font = '700 46px ' + FONT; g.fillText('HỌC LIỆU SỐ TƯƠNG TÁC • TIN HỌC 5 • KẾT NỐI TRI THỨC VỚI CUỘC SỐNG', W / 2, 256);
    var vg = g.createLinearGradient(0, 330, 0, 600); vg.addColorStop(0, '#fff6c9'); vg.addColorStop(.55, '#ffc83d'); vg.addColorStop(1, '#ff9d00');
    g.save(); g.shadowColor = 'rgba(255,176,0,.55)'; g.shadowBlur = 40; g.fillStyle = vg; g.font = '900 300px ' + FONT; g.fillText('BIỆT ĐỘI NHÍ', W / 2, 590); g.restore();
    g.fillStyle = '#fff'; var st = vuaKhit(g, 'LÀM CHỦ AI – AN TOÀN TRÊN KHÔNG GIAN SỐ', 2250, 1, 112, 70, '900 {c}px ' + FONT); g.fillText(st.dong[0], W / 2, 750);
    // nhân vật
    var nv = d.nv || {};
    function veNV(im, cx, day, cao) { if (!im) return; var w = im.width * cao / im.height; g.drawImage(im, cx - w / 2, day - cao, w, cao); }
    var ell = g.createRadialGradient(W / 2, 1560, 50, W / 2, 1560, 900); ell.addColorStop(0, 'rgba(46,230,255,.45)'); ell.addColorStop(1, 'rgba(46,230,255,0)');
    g.fillStyle = ell; g.fillRect(0, 1300, W, 400);
    veNV(nv.bibi, 520, 1590, 640); veNV(nv.an, 1060, 1600, 720); veNV(nv.vinh, 1520, 1600, 720); veNV(nv.may, 2040, 1260, 470);
    // khiên + tiêu đề hành trình
    veKhienCanvas(g, 1960, 1250, 1.55, [true, true, true, true, true]);
    g.textAlign = 'left'; g.fillStyle = '#ffc83d';
    var td = vuaKhit(g, 'HÀNH TRÌNH 5 NHIỆM VỤ – KHÔI PHỤC CHIẾC KHIÊN CÔNG DÂN SỐ', 2200, 1, 78, 50, '900 {c}px ' + FONT); g.fillText(td.dong[0], 140, 1760);
    var mo = ['Xin phép, ghi nguồn – không nhận sản phẩm của người khác là của mình', 'Phân loại thông tin cần bảo vệ trước khi dùng công cụ AI', 'Tìm lỗi câu trả lời AI mô phỏng – quy tắc 3 bước kiểm chứng', 'Đèn xanh – Đèn đỏ: ứng xử văn minh, tôn trọng quyền riêng tư', 'Tự thiết kế thẻ tuyên truyền, ghi nguồn, xuất ảnh PNG'];
    NHIEM_VU.forEach(function (m, i) {
      var y = 1830 + i * 196;
      g.fillStyle = 'rgba(255,255,255,.06)'; bo(g, 140, y, W - 280, 170, 40); g.fill();
      g.strokeStyle = m.mau; g.lineWidth = 4; bo(g, 140, y, W - 280, 170, 40); g.stroke();
      g.fillStyle = m.mau; g.beginPath(); g.arc(250, y + 85, 62, 0, Math.PI * 2); g.fill();
      veIcon(g, m.icon, 250 - 39, y + 85 - 39, 3.25, '#0b1e3f', 2.4);
      g.fillStyle = '#fff'; g.font = '800 62px ' + FONT; g.fillText(m.so + '. ' + m.ten, 350, y + 76);
      g.fillStyle = '#b6cdef'; g.font = '500 42px ' + FONT; g.fillText(mo[i], 350, y + 134);
      g.textAlign = 'right'; g.fillStyle = m.mau; g.font = '800 52px ' + FONT; g.fillText(m.diem + ' điểm', W - 190, y + 76);
      g.fillStyle = '#fff'; g.font = '600 36px ' + FONT; g.fillText(m.huyHieu, W - 190, y + 130); g.textAlign = 'left';
    });
    // điểm nổi bật
    var dn = [['star', '200 điểm • 5 huy hiệu • chứng nhận'], ['lock', 'Không tài khoản, không thu thập dữ liệu'], ['shield', 'Chạy ngoại tuyến, đăng trực tuyến miễn phí'], ['soundOn', 'Lời thoại tiếng Việt, hiệu ứng âm thanh'], ['quiz', 'Kiểm tra nhanh trước – sau bài học'], ['teacher', 'Góc giáo viên: tiến trình 35 phút, đáp án']];
    dn.forEach(function (x, i) {
      var cx = 140 + (i % 3) * 740, y = 2820 + Math.floor(i / 3) * 150;
      g.fillStyle = 'rgba(46,230,255,.1)'; bo(g, cx, y, 700, 120, 60); g.fill();
      g.strokeStyle = 'rgba(46,230,255,.5)'; g.lineWidth = 3; bo(g, cx, y, 700, 120, 60); g.stroke();
      veIcon(g, x[0], cx + 30, y + 24, 3, '#ffc83d', 2.2);
      g.fillStyle = '#fff'; g.font = '700 36px ' + FONT;
      var dl = chiaDong(g, x[1], 560); dl.slice(0, 2).forEach(function (s2, k) { g.fillText(s2, cx + 120, y + (dl.length > 1 ? 52 + k * 42 : 72)); });
    });
    // chân poster: thông điệp + QR
    var yb = 3110;
    g.fillStyle = 'rgba(255,200,61,.12)'; bo(g, 140, yb, 1700, 240, 40); g.fill();
    g.strokeStyle = 'rgba(255,200,61,.6)'; g.lineWidth = 4; bo(g, 140, yb, 1700, 240, 40); g.stroke();
    g.fillStyle = '#ffc83d'; g.font = 'italic 700 48px ' + FONT;
    ['“Công nghệ giúp em học tốt hơn. AI giúp em sáng tạo hơn.', 'Nhưng chính em quyết định dùng công nghệ', 'thông minh, an toàn và có trách nhiệm.”'].forEach(function (s3, k) { g.fillText(s3, 190, yb + 74 + k * 62); });
    // ô mã QR vuông 340 x 340
    g.fillStyle = '#fff'; bo(g, 1960, 3110, 340, 340, 24); g.fill();
    if (d.qr) { g.imageSmoothingEnabled = false; g.drawImage(d.qr, 1975, 3125, 310, 310); g.imageSmoothingEnabled = true; }
    else { g.strokeStyle = '#0b1e3f'; g.setLineDash([16, 12]); g.lineWidth = 6; g.strokeRect(1990, 3140, 280, 280); g.setLineDash([]); g.fillStyle = '#0b1e3f'; g.textAlign = 'center'; g.font = '800 40px ' + FONT; g.fillText('MÃ QR', 2130, 3270); g.font = '500 28px ' + FONT; g.fillText('trang web học liệu', 2130, 3315); g.textAlign = 'left'; }
    // dưới khung thông điệp: địa chỉ truy cập và dòng bản quyền (cách mép dưới khoảng 5 mm khi in)
    g.textAlign = 'left'; g.fillStyle = '#b6cdef';
    var u1 = vuaKhit(g, d.url ? 'Quét mã QR hoặc truy cập: ' + d.url : 'Quét mã QR để trải nghiệm học liệu trên máy tính, máy tính bảng, điện thoại', 1760, 1, 32, 20, '500 {c}px ' + FONT);
    g.font = '500 ' + u1.co + 'px ' + FONT; g.fillText(u1.dong[0], 150, 3398);
    if (THONG_TIN.banQuyen) { g.fillStyle = '#ffe27a'; g.font = '700 34px ' + FONT; g.fillText(THONG_TIN.banQuyen, 150, 3446); }
    return cv;
  }

  return { icon: icon, ICON: ICON, khienSVG: khienSVG, huyHieuSVG: huyHieuSVG, vePoster: vePoster, veChungNhan: veChungNhan, vePosterTrungBay: vePosterTrungBay, taiAnh: taiAnh, veIcon: veIcon, bo: bo, chiaDong: chiaDong, vuaKhit: vuaKhit, FONT: FONT };
})();
