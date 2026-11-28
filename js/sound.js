/* Âm thanh: hiệu ứng tạo bằng mã (Web Audio), nhạc nền tạo bằng mã, giọng đọc tiếng Việt.
   Giọng đọc ưu tiên: (1) tệp ghi âm assets/audio/<mã lời thoại>.mp3 nếu có; (2) giọng tiếng Việt của trình duyệt;
   (3) không có giọng: chỉ hiện chữ. Không dùng nhạc, giọng nói có bản quyền của bên thứ ba. */
'use strict';

var AmThanh = (function () {
  var ctx = null, nhacNode = null, nhacTimer = null;
  var cai = { bat: true, giong: 'auto', toc: 1, nhac: false, docGiaiThich: true };
  var dangDoc = null; // { audio, utter, xong }
  var giongVi = { nu: null, nam: null, co: false };

  function napCaiDat(c) { for (var k in c) if (k in cai) cai[k] = c[k]; }

  function ac() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try { ctx = new AC(); } catch (e) { return null; }
    }
    if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) { } }
    return ctx;
  }

  function not(tan, batDau, dai, loai, am, dich) {
    var c = ac(); if (!c) return;
    var o = c.createOscillator(), g = c.createGain(), t = c.currentTime + batDau;
    o.type = loai || 'sine'; o.frequency.setValueAtTime(tan, t);
    if (dich) o.frequency.exponentialRampToValueAtTime(dich, t + dai);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(am || 0.12, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dai);
    o.connect(g); g.connect(c.destination);
    o.start(t); o.stop(t + dai + 0.05);
  }

  var HIEU_UNG = {
    bam: function () { not(880, 0, 0.06, 'triangle', 0.05); },
    dung: function () { not(659, 0, 0.14, 'sine', 0.12); not(988, 0.1, 0.22, 'sine', 0.12); },
    sai: function () { not(311, 0, 0.16, 'triangle', 0.08); not(233, 0.13, 0.24, 'triangle', 0.08); },
    huyhieu: function () { [523, 659, 784, 1047].forEach(function (f, i) { not(f, i * 0.11, 0.28, 'sine', 0.11); }); not(1568, 0.48, 0.5, 'sine', 0.05); },
    khien: function () { not(220, 0, 0.9, 'sine', 0.08, 880); [784, 988, 1175, 1568].forEach(function (f, i) { not(f, 0.55 + i * 0.09, 0.35, 'triangle', 0.07); }); },
    mo: function () { not(523, 0, 0.1, 'sine', 0.06); not(784, 0.07, 0.14, 'sine', 0.06); },
    lat: function () { not(1200, 0, 0.05, 'square', 0.025); }
  };

  function hieuUng(ten) { if (!cai.bat) return; try { (HIEU_UNG[ten] || HIEU_UNG.bam)(); } catch (e) { } }

  /* Nhạc nền nhẹ (ngũ cung), tạo bằng mã – mặc định tắt */
  function batNhac(on) {
    cai.nhac = !!on;
    if (nhacTimer) { clearInterval(nhacTimer); nhacTimer = null; }
    if (!on || !cai.bat) return;
    var c = ac(); if (!c) return;
    var thang = [392, 440, 523, 587, 659, 784, 880], buoc = 0;
    var hop = [[0, 2, 4], [1, 3, 5], [2, 4, 6], [0, 3, 5]];
    nhacTimer = setInterval(function () {
      if (!cai.bat || !cai.nhac) return;
      var h = hop[Math.floor(buoc / 8) % hop.length];
      var f = thang[h[buoc % 3]] / (buoc % 8 === 0 ? 2 : 1);
      not(f, 0, 0.42, 'sine', 0.025);
      if (buoc % 4 === 0) not(thang[h[0]] / 4, 0, 1.1, 'sine', 0.02);
      buoc++;
    }, 300);
  }

  function chonGiong() {
    if (!('speechSynthesis' in window)) return;
    var ds = window.speechSynthesis.getVoices() || [];
    var vi = ds.filter(function (v) { return /^vi(-|_|$)/i.test(v.lang || '') || /Vietnam|Tiếng Việt/i.test(v.name || ''); });
    if (!vi.length) { giongVi.co = false; return; }
    giongVi.co = true;
    giongVi.nu = vi.filter(function (v) { return /HoaiMy|Hoài My|Female|Nữ|Linh/i.test(v.name); })[0] || vi[0];
    giongVi.nam = vi.filter(function (v) { return /NamMinh|Nam Minh|Male|\bAn\b/i.test(v.name); })[0] || giongVi.nu;
  }
  if ('speechSynthesis' in window) {
    chonGiong();
    try { window.speechSynthesis.addEventListener('voiceschanged', chonGiong); } catch (e) { window.speechSynthesis.onvoiceschanged = chonGiong; }
  }

  function dung() {
    if (dangDoc) {
      var d = dangDoc; dangDoc = null;
      try { if (d.audio) { d.audio.pause(); d.audio.src = ''; } } catch (e) { }
      if (d.xong) d.xong();
    }
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) { }
  }

  function docTTS(loi, ma, nv, xong) {
    if (!('speechSynthesis' in window) || !giongVi.co) { xong(); return; }
    var u = new SpeechSynthesisUtterance(loi);
    var g = (window.NHAN_VAT && NHAN_VAT[nv] && NHAN_VAT[nv].giong) || { nu: true, pitch: 1, rate: 1 };
    u.voice = g.nu ? giongVi.nu : giongVi.nam;
    u.lang = (u.voice && u.voice.lang) || 'vi-VN';
    u.pitch = g.pitch || 1; u.rate = (g.rate || 1) * (cai.toc || 1);
    var cho = setTimeout(xong, 2500 + loi.length * 120);
    u.onend = u.onerror = function () { clearTimeout(cho); xong(); };
    if (dangDoc) dangDoc.utter = u;
    // Chrome đôi khi bỏ qua câu nói nếu gọi speak() ngay sau cancel(): chờ một nhịp ngắn
    setTimeout(function () {
      if (!dangDoc || dangDoc.utter !== u) { clearTimeout(cho); return; }
      try { window.speechSynthesis.speak(u); } catch (e) { clearTimeout(cho); xong(); }
    }, 60);
  }

  /* Đọc một lời thoại. Trả về Promise khi đọc xong (hoặc ngay nếu tắt tiếng / không có giọng). */
  function doc(ma, loi, nv) {
    dung();
    return new Promise(function (ketThuc) {
      if (!cai.bat || cai.giong === 'off' || !loi) { ketThuc(false); return; }
      var daXong = false;
      var me = { audio: null, utter: null, xong: null };
      me.xong = function () { if (daXong) return; daXong = true; if (dangDoc === me) dangDoc = null; ketThuc(true); };
      dangDoc = me;
      var daChuyen = false;
      var thuTTS = function () {
        if (daChuyen) return; daChuyen = true; me.audio = null;
        if (dangDoc !== me) return;
        if (cai.giong === 'file') { me.xong(); return; }
        docTTS(loi, ma, nv, me.xong);
      };
      if (ma && (cai.giong === 'auto' || cai.giong === 'file')) {
        var a = new Audio();
        me.audio = a;
        a.preload = 'auto';
        a.onended = me.xong;
        a.onerror = thuTTS;
        a.src = 'assets/audio/' + ma + '.mp3';
        var p = a.play();
        if (p && p.catch) p.catch(thuTTS);
      } else thuTTS();
    });
  }

  return {
    cai: cai, napCaiDat: napCaiDat, hieuUng: hieuUng, batNhac: batNhac, doc: doc, dung: dung,
    coGiongVi: function () { chonGiong(); return giongVi.co; },
    tenGiong: function () { chonGiong(); return giongVi.co ? (giongVi.nu && giongVi.nu.name) + (giongVi.nam && giongVi.nam !== giongVi.nu ? ' / ' + giongVi.nam.name : '') : ''; },
    moKhoa: function () { ac(); }
  };
})();
