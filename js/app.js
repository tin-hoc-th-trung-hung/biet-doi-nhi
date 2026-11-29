/* BIỆT ĐỘI NHÍ – điều khiển chính: định tuyến, sân khấu nhân vật, 7 dạng trò chơi, điểm, huy hiệu, chứng nhận.
   Chạy được khi mở trực tiếp index.html (không cần mạng) và khi đăng trên GitHub Pages / nhúng Google Sites.
   Không đăng nhập, không gửi dữ liệu ra ngoài; tiến trình chỉ lưu tạm trong trình duyệt (sessionStorage). */
'use strict';
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var main = $('#main');
  var ic = Ve.icon;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function tron(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function ngauNhien(a) { return a[Math.floor(Math.random() * a.length)]; }

  /* ---------- Lưu trữ an toàn (có thể bị chặn trong khung nhúng / chế độ riêng tư) ---------- */
  var KHO = 'bdn-trang-thai-v2', KHO_CAI = 'bdn-cai-dat-v2';
  function docKho(loai, khoa) { try { var s = window[loai].getItem(khoa); return s ? JSON.parse(s) : null; } catch (e) { return null; } }
  function ghiKho(loai, khoa, gt) { try { window[loai].setItem(khoa, JSON.stringify(gt)); } catch (e) { } }

  function moi() { return { muc: {}, xong: {}, poster: null, kiemTra: {}, tenNhom: '', daXemMoDau: false }; }
  var S = docKho('sessionStorage', KHO) || moi();
  var CAI = docKho('localStorage', KHO_CAI) || {};
  AmThanh.napCaiDat(CAI);
  if (CAI.chuLon) document.documentElement.classList.add('chu-lon');
  function luu() { ghiKho('sessionStorage', KHO, S); capNhatThanh(); }
  function luuCai() { var c = AmThanh.cai; ghiKho('localStorage', KHO_CAI, { bat: c.bat, giong: c.giong, toc: c.toc, nhac: c.nhac, docGiaiThich: c.docGiaiThich, chuLon: document.documentElement.classList.contains('chu-lon') }); }

  /* ---------- Điểm và tiến trình ---------- */
  function dsMuc(nv) {
    var ds = [];
    nv.tro.forEach(function (t) {
      if (t.loai === 'xuong') ds.push({ khoa: nv.id + '.xuong', diem: t.diemMoi });
      else if (t.loai === 'tracnghiem') t.cau.forEach(function (c) { ds.push({ khoa: nv.id + '.tracnghiem.' + c.id, diem: t.diemMoi }); });
      else t.muc.forEach(function (m) { ds.push({ khoa: nv.id + '.' + t.loai + '.' + m.id, diem: t.diemMoi }); });
    });
    return ds;
  }
  function trangThaiMuc(k) { return S.muc[k] || { lan1: null, xong: false, lan: 0 }; }
  function diemNV(nv) { return dsMuc(nv).reduce(function (s, m) { var t = trangThaiMuc(m.khoa); return s + (t.lan1 === true ? m.diem : 0); }, 0); }
  function xongNV(nv) { return dsMuc(nv).every(function (m) { return trangThaiMuc(m.khoa).xong; }); }
  function tyLeDungLan1(nv) { var ds = dsMuc(nv), d = 0; ds.forEach(function (m) { if (trangThaiMuc(m.khoa).lan1 === true) d++; }); return ds.length ? d / ds.length : 0; }
  function soSao(nv) { if (!xongNV(nv)) return 0; var r = tyLeDungLan1(nv); return r >= 0.85 ? 3 : r >= 0.6 ? 2 : 1; }
  function tongDiem() { return NHIEM_VU.reduce(function (s, nv) { return s + diemNV(nv); }, 0); }
  function soNVXong() { return NHIEM_VU.filter(xongNV).length; }
  function ghiNhan(k, dung) {
    var m = S.muc[k] || (S.muc[k] = { lan1: null, xong: false, lan: 0 });
    m.lan++;
    var lanDau = m.lan1 === null;
    if (lanDau) m.lan1 = !!dung;
    if (dung) m.xong = true;
    luu();
    return { lanDau: lanDau, lan1: m.lan1 };
  }
  function nvGoiY() { for (var i = 0; i < NHIEM_VU.length; i++) if (!xongNV(NHIEM_VU[i])) return NHIEM_VU[i]; return null; }

  /* ---------- Thanh trên ---------- */
  function capNhatThanh() {
    var c = $('#chipDiem');
    if (c) c.innerHTML = ic('star') + ' ' + tongDiem() + '/' + THONG_TIN.tongDiem + ' <span aria-hidden="true">·</span> ' + ic('shield') + ' ' + soNVXong() + '/5';
    var am = $('#nutAm');
    if (am) { am.innerHTML = ic(AmThanh.cai.bat ? 'soundOn' : 'soundOff'); am.setAttribute('aria-label', AmThanh.cai.bat ? 'Đang bật âm thanh – bấm để tắt' : 'Đang tắt âm thanh – bấm để bật'); am.title = am.getAttribute('aria-label'); am.setAttribute('aria-pressed', AmThanh.cai.bat ? 'true' : 'false'); }
  }
  function danhDauMenu(r) {
    var map = { '': 'trang-chu', 'trang-chu': 'trang-chu', 'khoi-dong': 'ban-do', 'ban-do': 'ban-do', 'nhiem-vu': 'ban-do', 'ket-qua': 'ban-do', 'bi-kip': 'bi-kip', 'kiem-tra': 'kiem-tra', 'giao-vien': 'giao-vien' };
    $$('.menu a').forEach(function (a) { var dang = a.getAttribute('data-r') === (map[r] || 'trang-chu'); a.classList.toggle('dang', dang); if (dang) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  }

  /* ---------- Thông báo, hộp thoại, pháo hoa ---------- */
  function thongBao(chu, ms) {
    var hop = $('#thongBao'); if (!hop) return;
    var d = document.createElement('div'); d.textContent = chu; hop.appendChild(d);
    setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, ms || 3600);
  }
  function hopThoai(o) {
    return new Promise(function (ok) {
      var cu = document.activeElement;
      var h = document.createElement('div'); h.className = 'hop-thoai'; h.setAttribute('role', 'dialog'); h.setAttribute('aria-modal', 'true');
      h.innerHTML = '<div><h2 id="htTieuDe">' + o.tieuDe + '</h2>' + (o.noiDung || '') + '<div class="hang" style="justify-content:center;margin-top:16px">' +
        (o.nut || [{ chu: 'Đóng', chinh: true }]).map(function (n, i) { return '<button class="nut ' + (n.chinh ? '' : 'phu') + '" data-i="' + i + '">' + n.chu + '</button>'; }).join('') + '</div></div>';
      h.setAttribute('aria-labelledby', 'htTieuDe');
      function dong(i) { document.removeEventListener('keydown', phim); if (h.parentNode) h.parentNode.removeChild(h); try { if (cu && cu.focus) cu.focus(); } catch (e) { } ok(i); }
      function phim(e) { if (e.key === 'Escape') dong(-1); }
      h.addEventListener('click', function (e) { var b = e.target.closest('button[data-i]'); if (b) dong(+b.getAttribute('data-i')); else if (e.target === h) dong(-1); });
      document.addEventListener('keydown', phim);
      document.body.appendChild(h);
      var f = h.querySelector('button.nut:not(.phu)') || h.querySelector('button'); if (f) f.focus();
    });
  }
  function phaoHoa() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var cv = $('#phaoHoa'); if (!cv) return;
    var g = cv.getContext('2d'), W = cv.width = innerWidth, H = cv.height = innerHeight;
    var mau = ['#ffc83d', '#2ee6ff', '#34d399', '#f472b6', '#a78bfa', '#ffffff'], hat = [];
    for (var i = 0; i < 160; i++) hat.push({ x: W / 2 + (Math.random() - .5) * 200, y: H * .35, vx: (Math.random() - .5) * 14, vy: -Math.random() * 13 - 4, s: 4 + Math.random() * 6, m: ngauNhien(mau), r: Math.random() * 6, vr: (Math.random() - .5) * .3 });
    var t0 = performance.now();
    (function khung(t) {
      g.clearRect(0, 0, W, H);
      hat.forEach(function (p) { p.vy += 0.35; p.x += p.vx; p.y += p.vy; p.r += p.vr; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.m; g.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); g.restore(); });
      if (t - t0 < 2600) requestAnimationFrame(khung); else g.clearRect(0, 0, W, H);
    })(t0);
  }

  /* Ảnh nhân vật dạng data URL (js/stickers.js) chỉ nạp khi cần vẽ canvas – tránh lỗi canvas khi mở tệp trực tiếp */
  var henSticker = null;
  function canSticker() {
    if (window.STICKERS) return Promise.resolve(window.STICKERS);
    if (henSticker) return henSticker;
    henSticker = new Promise(function (ok) {
      var s = document.createElement('script'); s.src = 'js/stickers.js';
      s.onload = function () { ok(window.STICKERS || {}); };
      s.onerror = function () { ok({}); };
      document.head.appendChild(s);
    });
    return henSticker;
  }
  function anhSticker(k) { return canSticker().then(function (st) { return Ve.taiAnh(st[k]); }); }

  /* ---------- Nhân vật và sân khấu ---------- */
  function anhNV(id, tu) { return 'assets/nv/' + id + '-' + tu + '.webp'; }
  function ganDuPhong(img, id) { img.onerror = function () { if (!img.getAttribute('data-dp')) { img.setAttribute('data-dp', '1'); img.src = 'assets/nv/' + id + '.webp'; } }; }
  function imgNV(id, tu, cls, them) {
    return '<img class="' + (cls || '') + '" src="' + anhNV(id, tu || NHAN_VAT[id].tuThe[0]) + '" alt="' + esc(NHAN_VAT[id].ten) + '" data-nv="' + id + '" ' + (them || '') + ' onerror="if(!this.dataset.dp){this.dataset.dp=1;this.src=\'assets/nv/' + id + '.webp\'}">';
  }
  function taiTruoc(ids) { ids.forEach(function (id) { NHAN_VAT[id].tuThe.forEach(function (t) { var i = new Image(); i.src = anhNV(id, t); }); }); }

  var phien = 0; // tăng mỗi lần chuyển màn để hủy lời thoại đang chạy
  function sanKhauHTML(dan) {
    return '<aside class="san-khau" aria-label="Nhân vật">' +
      '<div class="bong-thoai" id="bongThoai" aria-live="polite"><div class="ai" id="btAi"></div><p id="btLoi"></p><div class="dieu-khien" id="btNut"></div></div>' +
      '<div class="nv-chinh"><img id="nvChinh" alt="" src=""></div>' +
      '<div class="dan-nv">' + dan.map(function (id) { return imgNV(id, null, '', 'title="' + esc(NHAN_VAT[id].ten) + '"'); }).join('') + '</div></aside>';
  }
  function noi(id, tu, loi, ma, docLuon) {
    var nv = NHAN_VAT[id]; if (!nv) return Promise.resolve();
    var ai = $('#btAi'), p = $('#btLoi'), im = $('#nvChinh');
    if (!ai || !p || !im) return Promise.resolve();
    ai.textContent = nv.ten; ai.style.color = id === 'an' ? '#b7791f' : id === 'vinh' ? '#1d4ed8' : id === 'may' ? '#7c3aed' : '#0e7490';
    p.textContent = loi;
    var bt = $('#bongThoai'); if (bt) { bt.style.animation = 'none'; void bt.offsetWidth; bt.style.animation = ''; }
    var src = anhNV(id, tu || nv.tuThe[0]);
    im.removeAttribute('data-dp'); ganDuPhong(im, id);
    im.classList.remove('doi'); void im.offsetWidth; im.classList.add('doi');
    im.src = src; im.alt = nv.ten + (tu ? ' – ' + tu : '');
    $$('.dan-nv img').forEach(function (x) { x.classList.toggle('dang-noi', x.getAttribute('data-nv') === id); });
    if (docLuon === false) return Promise.resolve();
    return AmThanh.doc(ma, loi, id);
  }
  function nutThoai(ds) {
    var hop = $('#btNut'); if (!hop) return;
    hop.innerHTML = ds.map(function (n, i) { return '<button type="button" class="' + (n.chinh ? 'chinh' : '') + '" data-i="' + i + '"' + (n.nhan ? ' aria-label="' + n.nhan + '" title="' + n.nhan + '"' : '') + '>' + n.chu + '</button>'; }).join('');
    $$('button', hop).forEach(function (b) { b.addEventListener('click', function () { AmThanh.hieuUng('bam'); ds[+b.getAttribute('data-i')].ham(); }); });
  }
  /* Chạy một đoạn hội thoại; trả về Promise (true nếu xem hết, false nếu bị hủy) */
  function chayThoai(dong, nutCuoi) {
    var my = phien;
    return new Promise(function (xong) {
      var i = 0;
      function hien() {
        if (my !== phien) { xong(false); return; }
        if (i >= dong.length) { xong(true); return; }
        var d = dong[i];
        noi(d.ai, d.tu, d.loi, d.id);
        var cuoi = i === dong.length - 1;
        var ds = [];
        if (!cuoi) ds.push({ chu: ic('skip') + '<span class="an-nho"> Bỏ qua</span>', nhan: 'Bỏ qua lời thoại', ham: function () { AmThanh.dung(); i = dong.length; xong(true); } });
        ds.push({ chu: (cuoi ? (nutCuoi || 'Tiếp tục') : 'Tiếp') + ' ' + ic('next'), chinh: true, ham: function () { AmThanh.dung(); i++; hien(); } });
        nutThoai(ds);
      }
      hien();
    });
  }
  var PHAN_UNG_MAY = { dung: ['Hừm… lại đúng nữa rồi!', 'Ối! Không lừa được bạn rồi!'], sai: ['Hí hí, mắc bẫy rồi! Thử lại đi!', 'Hí hí! Đọc kỹ lại nào!'] };
  /* Phản hồi sau mỗi lựa chọn: lời khen/nhắc ngẫu nhiên + lời giải thích (đọc bằng giọng của trình duyệt nếu có) */
  function phanUng(dan, dung, giaiThich) {
    var tu, loi;
    if (dan === 'may') { tu = dung ? 'boiroi' : 'tinhnghich'; loi = ngauNhien(dung ? PHAN_UNG_MAY.dung : PHAN_UNG_MAY.sai); }
    else { tu = dung ? 'chucmung' : (dan === 'vinh' ? 'boiroi' : 'suynghi'); loi = ngauNhien(dung ? PHAN_HOI.dung : PHAN_HOI.sai); }
    var full = loi + (giaiThich ? ' ' + giaiThich : '');
    noi(dan, tu, full, null, false);
    if (AmThanh.cai.docGiaiThich) AmThanh.doc(null, full, dan);
    nutThoai([]);
  }

  /* ---------- Định tuyến ---------- */
  var TUYEN = {};
  function dieuHuong() {
    phien++;
    AmThanh.dung();
    dongHoDung();
    var h = location.hash.replace(/^#\/?/, '').split('/');
    var f = TUYEN[h[0]] || TUYEN['trang-chu'];
    document.body.style.setProperty('--scene', 'none');
    f(h[1], h[2]);
    danhDauMenu(h[0]);
    try { main.focus({ preventScroll: true }); } catch (e) { }
    window.scrollTo(0, 0);
  }
  // đường dẫn tuyệt đối: trình duyệt Chromium tính url() trong biến CSS theo thư mục css/ (sẽ thành css/assets/bg/… – không có tệp)
  function datNen(bg) { document.body.style.setProperty('--scene', bg ? 'url("' + new URL('assets/bg/' + bg + '.webp', location.href).href + '")' : 'none'); }
  function di(h) { if (location.hash === h) dieuHuong(); else location.hash = h; }

  /* ---------- Trang chủ ---------- */
  TUYEN['trang-chu'] = function () {
    datNen('thanh-pho-so');
    var tiep = S.daXemMoDau ? (nvGoiY() ? '#/nhiem-vu/' + nvGoiY().id : '#/ket-qua') : '#/khoi-dong';
    main.innerHTML =
      '<section class="trang-chu"><div class="hero">' +
      '<div class="tieu-de-nho">' + esc(THONG_TIN.truong) + ' • ' + esc(THONG_TIN.mon) + ' • ' + esc(THONG_TIN.boSach) + '</div>' +
      '<h1>BIỆT ĐỘI NHÍ</h1><div class="phu-de">Làm chủ AI – An toàn trên không gian số</div>' +
      '<p class="mo-ta">Cùng Robot Bibi, bạn An và bạn Vinh vượt qua 5 nhiệm vụ, thu thập 5 mảnh ghép để khôi phục <b>chiếc khiên công dân số</b> – và giúp Mây Nhiễu học cách sửa sai!</p>' +
      '<div class="hang"><a class="nut lon" href="' + tiep + '">' + ic('play') + (S.daXemMoDau ? ' Tiếp tục hành trình' : ' Bắt đầu hành trình') + '</a>' +
      '<a class="nut phu" href="#/ban-do">' + ic('map') + ' Bản đồ nhiệm vụ</a><a class="nut phu" href="#/bi-kip">' + ic('book') + ' Bí kíp công dân số</a></div>' +
      '<div class="dai-thong-tin"><div><b>5</b><span>nhiệm vụ tương tác</span></div><div><b>' + THONG_TIN.tongDiem + '</b><span>điểm thưởng tối đa</span></div><div><b>35’</b><span>một tiết học</span></div><div><b>0</b><span>tài khoản, dữ liệu cá nhân cần nhập</span></div></div>' +
      '</div><div class="nhom-nv" aria-hidden="true"><div class="vong-sang"></div>' +
      imgNV('bibi', 'chao', 'n1') + imgNV('an', 'chao', 'n2') + imgNV('vinh', 'chao', 'n3') + imgNV('may', 'tinhnghich', 'n4') +
      '</div></section>' +
      '<h2 style="margin-top:28px">Gặp gỡ biệt đội</h2><div class="luoi">' +
      Object.keys(NHAN_VAT).map(function (id) {
        var nv = NHAN_VAT[id];
        return '<button type="button" class="kinh the-nv" data-nv="' + id + '">' + imgNV(id, id === 'may' ? 'tinhnghich' : 'chao') + '<h3 style="color:' + nv.mau + '">' + esc(nv.ten) + '</h3><p><b>' + esc(nv.vaiTro) + '.</b> ' + esc(nv.tinhCach) + '</p></button>';
      }).join('') + '</div>';
    $$('.the-nv').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-nv'), nv = NHAN_VAT[id];
        AmThanh.doc('gioi-thieu-' + id, 'Mình là ' + nv.ten + '. ' + nv.tinhCach, id);
        thongBao(nv.ten + ': ' + nv.tinhCach, 4200);
      });
    });
  };
  TUYEN[''] = TUYEN['trang-chu'];

  /* ---------- Khởi động ---------- */
  TUYEN['khoi-dong'] = function () {
    datNen(MO_DAU.bg);
    taiTruoc(['bibi', 'may', 'an', 'vinh']);
    main.innerHTML = '<div class="man">' + sanKhauHTML(['bibi', 'an', 'vinh', 'may']) +
      '<div class="bang"><section class="kinh the"><div class="tieu-de-nho">Khởi động • 4 phút</div><h2>Lời cầu cứu từ thành phố số</h2>' +
      '<div class="khung-khien">' + Ve.khienSVG([false, false, false, false, false], { cls: 'tach' }) + '<p class="nho">Chiếc khiên công dân số đã vỡ thành 5 mảnh!</p></div>' +
      '<div class="thao-luan"><b>' + ic('chat') + ' Cùng thảo luận:</b> ' + esc(MO_DAU.thaoLuan) + '</div>' +
      '<div class="hang" style="margin-top:16px"><a class="nut" href="#/ban-do" id="nhanNV">' + ic('map') + ' Nhận nhiệm vụ</a><a class="nut phu" href="#/nhiem-vu/m1">' + ic('play') + ' Vào nhiệm vụ 1</a></div></section></div></div>';
    chayThoai(MO_DAU.thoai, 'Nhận nhiệm vụ').then(function (het) {
      if (!het) return;
      S.daXemMoDau = true; luu();
      noi('bibi', 'chucmung', 'Cảm ơn các bạn! Hãy mở bản đồ và bắt đầu từ Nhiệm vụ 1 nhé!', null, false);
      nutThoai([{ chu: ic('map') + ' Mở bản đồ', chinh: true, ham: function () { di('#/ban-do'); } }]);
    });
    $('#nhanNV').addEventListener('click', function () { S.daXemMoDau = true; luu(); });
  };

  /* ---------- Bản đồ ---------- */
  TUYEN['ban-do'] = function () {
    datNen('thanh-pho-so');
    var goiY = nvGoiY(), co = NHIEM_VU.map(xongNV);
    main.innerHTML = '<div class="ban-do"><section><div class="tieu-de-nho">Bản đồ hành trình</div><h2>Năm nhiệm vụ – năm mảnh ghép</h2>' +
      '<p class="nho">Nên đi theo thứ tự 1 → 5. Giáo viên có thể mở bất kỳ nhiệm vụ nào để trình chiếu.</p>' +
      (!S.daXemMoDau ? '<a class="nut phu nho-nut" href="#/khoi-dong" style="margin-bottom:14px">' + ic('play') + ' Xem phần khởi động trước</a>' : '') +
      '<div class="the-nv-map">' + NHIEM_VU.map(function (nv, i) {
        var x = co[i], d = diemNV(nv), sao = soSao(nv);
        return '<button type="button" class="o-nv ' + (x ? 'xong' : '') + (goiY === nv ? ' goi-y' : '') + '" data-id="' + nv.id + '" aria-label="Nhiệm vụ ' + nv.so + ': ' + esc(nv.ten) + (x ? ' – đã hoàn thành' : '') + '">' +
          '<div class="anh" style="background-image:url(\'assets/bg/' + nv.bg + '.webp\')"><span class="so-tron" style="background:' + nv.mau + '">' + nv.so + '</span>' +
          '<span class="trang-thai">' + (x ? '<span class="nhan luc">' + ic('check') + ' Hoàn thành</span>' : goiY === nv ? '<span class="nhan vang">' + ic('play') + ' Tiếp theo</span>' : '') + '</span></div>' +
          '<div class="noi-dung"><h3>' + ic(nv.icon) + ' ' + esc(nv.ten) + '</h3><div class="nho">' + nv.phut + ' phút • ' + d + '/' + nv.diem + ' điểm' + (sao ? ' • ' + '★★★'.slice(0, sao) + '☆☆☆'.slice(0, 3 - sao) : '') + '</div>' +
          '<div class="nho">Huy hiệu: <b style="color:' + nv.mau + '">' + esc(nv.huyHieu) + '</b></div></div></button>';
      }).join('') + '</div></section>' +
      '<aside class="kinh khung-khien"><div class="tieu-de-nho">Chiếc khiên công dân số</div>' + Ve.khienSVG(co, { cls: 'tach' }) +
      '<div class="thanh-tien" role="progressbar" aria-valuemin="0" aria-valuemax="5" aria-valuenow="' + soNVXong() + '" aria-label="Số mảnh ghép"><span style="width:' + soNVXong() * 20 + '%"></span></div>' +
      '<p><b>' + soNVXong() + '/5</b> mảnh ghép • <b style="color:var(--vang)">' + tongDiem() + '/' + THONG_TIN.tongDiem + '</b> điểm</p>' +
      '<div class="dai-huy-hieu">' + NHIEM_VU.map(function (nv, i) { return Ve.huyHieuSVG(nv, co[i], 54); }).join('') + '</div>' +
      '<div class="hang" style="justify-content:center;margin-top:14px">' + (goiY ? '<a class="nut" href="#/nhiem-vu/' + goiY.id + '">' + ic('play') + ' Nhiệm vụ ' + goiY.so + '</a>' : '') +
      '<a class="nut phu" href="#/ket-qua">' + ic('trophy') + ' Kết quả</a></div></aside></div>';
    $$('.o-nv').forEach(function (b) { b.addEventListener('click', function () { AmThanh.hieuUng('mo'); di('#/nhiem-vu/' + b.getAttribute('data-id')); }); });
  };

  /* ---------- Nhiệm vụ ---------- */
  function timNV(id) { return NHIEM_VU.filter(function (n) { return n.id === id; })[0]; }
  TUYEN['nhiem-vu'] = function (id, cheDo) {
    var nv = timNV(id) || NHIEM_VU[0];
    datNen(nv.bg);
    var dan = uniq([nv.dan].concat(nv.thoai.map(function (d) { return d.ai; })).concat(nv.ketThuc.map(function (d) { return d.ai; })));
    taiTruoc(dan);
    main.innerHTML = '<div class="man">' + sanKhauHTML(dan) + '<div class="bang">' +
      '<section class="kinh the"><div class="dau-nv"><span class="so" style="background:' + nv.mau + '">' + nv.so + '</span><div><div class="tieu-de-nho">Nhiệm vụ ' + nv.so + '/5 • ' + nv.phut + ' phút • tối đa ' + nv.diem + ' điểm</div><h2>' + esc(nv.ten) + '</h2></div></div>' +
      '<p class="nho"><b>Mục tiêu:</b> ' + esc(nv.mucTieu) + '</p><div class="thao-luan"><b>' + ic('chat') + ' Thảo luận:</b> ' + esc(nv.thaoLuan) + '</div></section>' +
      '<section class="kinh the" id="vungTro"></section></div></div>';
    var vung = $('#vungTro');
    if (xongNV(nv) && cheDo !== 'lam') { hienHoanThanh(nv, vung, false); return; }
    vung.innerHTML = '<p class="nho">' + ic('chat') + ' Nghe các bạn trò chuyện, rồi bấm <b>Bắt đầu</b> để vào hoạt động.</p><button class="nut" id="batDau">' + ic('play') + ' Bắt đầu hoạt động</button>';
    var daBatDau = false;
    var TU_HD = { bibi: 'giaithich', an: 'giaithich', vinh: 'chao', may: 'tinhnghich' };
    var LOI_HD = {
      m1: 'Các bạn đọc từng tình huống rồi chọn Đúng hoặc Chưa đúng nhé!',
      m2: 'Chọn từng thẻ thông tin rồi bỏ vào hòm phù hợp giúp mình nhé!',
      m3: 'Thám tử nhí ơi, hãy đọc thật kỹ câu trả lời trên màn hình!',
      m4: 'Hí hí, xem các bạn có vượt qua được thử thách của ta không nào!',
      m5: 'Hãy tự viết thông điệp của nhóm, chọn hình và kiểm tra đủ 5 tiêu chí nhé!'
    };
    function batDau() {
      if (daBatDau) return; daBatDau = true; AmThanh.dung();
      noi(nv.dan, TU_HD[nv.dan], LOI_HD[nv.id] || 'Nào, cùng thực hiện nhiệm vụ nhé!', null, false);
      nutThoai([]);
      chayTro(nv, vung, 0);
    }
    $('#batDau').addEventListener('click', batDau);
    chayThoai(nv.thoai, 'Bắt đầu').then(function (het) { if (het) batDau(); });
  };
  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }

  function buocHD(nv, dang) {
    return '<div class="buoc-hd">' + nv.tro.map(function (t, i) {
      return '<span class="' + (i === dang ? 'dang' : i < dang ? 'xong' : '') + '">' + (i < dang ? '✓ ' : '') + 'Hoạt động ' + (i + 1) + '</span>';
    }).join('') + '</div>';
  }
  function chayTro(nv, vung, i) {
    if (i >= nv.tro.length) { hoanThanhNV(nv, vung); return; }
    var t = nv.tro[i];
    var tiep = function () { chayTro(nv, vung, i + 1); };
    vung.innerHTML = buocHD(nv, i) + '<h3>' + esc(t.tieuDe) + '</h3>' + (t.huongDan ? '<p class="nho">' + esc(t.huongDan) + '</p>' : '') + '<div id="troChoi"></div><div class="hang" style="margin-top:16px;justify-content:flex-end"><button class="nut" id="nutTiep" disabled>' + (i === nv.tro.length - 1 ? ic('trophy') + ' Hoàn thành nhiệm vụ' : 'Hoạt động tiếp ' + ic('next')) + '</button></div>';
    var nut = $('#nutTiep');
    nut.addEventListener('click', tiep);
    var xong = function () { nut.disabled = false; nut.focus({ preventScroll: true }); try { nut.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { } };
    var f = TRO_CHOI[t.loai];
    f(nv, t, $('#troChoi'), xong);
    vung.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function chipDiem(lanDau, dung, diem) { return lanDau && dung ? ' <span class="diem-cong">+' + diem + ' điểm</span>' : (!lanDau && dung ? ' <span class="nho">(làm lại – không cộng điểm)</span>' : ''); }

  var TRO_CHOI = {
    /* Đúng / Chưa đúng */
    dungsai: function (nv, t, hop, xong) {
      hop.innerHTML = '<div class="tinh-huong">' + t.muc.map(function (m, i) {
        return '<div class="muc-ds" data-i="' + i + '"><div><b>' + (i + 1) + '.</b> ' + esc(m.noiDung) + '</div><div class="chon"><button type="button" data-c="1">👍 Đúng</button><button type="button" data-c="0">👎 Chưa đúng</button></div><p class="giai" hidden></p></div>';
      }).join('') + '</div>';
      function kiemXong() { if (t.muc.every(function (m) { return trangThaiMuc(nv.id + '.dungsai.' + m.id).xong; })) xong(); }
      $$('.muc-ds', hop).forEach(function (o) {
        var m = t.muc[+o.getAttribute('data-i')], k = nv.id + '.dungsai.' + m.id;
        var giai = $('.giai', o);
        function khoa(chon) {
          $$('button', o).forEach(function (b) { b.disabled = true; if (+b.getAttribute('data-c') === (m.dung ? 1 : 0)) b.classList.add('da-chon-dung'); });
          o.classList.remove('sai'); o.classList.add('dung'); giai.hidden = false;
        }
        if (trangThaiMuc(k).xong) { khoa(); giai.innerHTML = '✓ ' + esc(m.giaiThich); }
        $$('button', o).forEach(function (b) {
          b.addEventListener('click', function () {
            var chon = b.getAttribute('data-c') === '1', dung = chon === m.dung, r = ghiNhan(k, dung);
            AmThanh.hieuUng(dung ? 'dung' : 'sai');
            if (dung) { khoa(); giai.innerHTML = '✓ ' + esc(m.giaiThich) + chipDiem(r.lanDau, true, t.diemMoi); kiemXong(); }
            else { o.classList.remove('sai'); void o.offsetWidth; o.classList.add('sai'); b.classList.add('da-chon-sai'); setTimeout(function () { b.classList.remove('da-chon-sai'); }, 900); giai.hidden = false; giai.innerHTML = '✗ Chưa đúng. ' + esc(m.giaiThich) + ' Hãy chọn lại!'; }
            phanUng(nv.dan, dung, m.giaiThich);
          });
        });
      });
      kiemXong();
    },

    /* Trắc nghiệm A/B/C (lần lượt từng câu) */
    tracnghiem: function (nv, t, hop, xong) {
      var j = 0;
      for (; j < t.cau.length; j++) if (!trangThaiMuc(nv.id + '.tracnghiem.' + t.cau[j].id).xong) break;
      if (j >= t.cau.length) j = 0;
      function ve() {
        var c = t.cau[j], k = nv.id + '.tracnghiem.' + c.id, daXong = trangThaiMuc(k).xong;
        hop.innerHTML = (t.cau.length > 1 ? '<span class="nhan">Câu ' + (j + 1) + '/' + t.cau.length + '</span>' : '') + '<p class="cau-hoi">' + esc(c.hoi) + '</p><div class="lua-chon">' +
          c.chon.map(function (x, i) { return '<button type="button" data-i="' + i + '"><span class="ky">' + 'ABCD'[i] + '</span><span>' + esc(x) + '</span></button>'; }).join('') + '</div><div id="phTN" aria-live="polite"></div><div class="hang" style="margin-top:10px" id="dieuHuongTN"></div>';
        var btns = $$('.lua-chon button', hop);
        function sauKhiDung(r) {
          btns.forEach(function (b) { b.disabled = true; if (+b.getAttribute('data-i') === c.dung) b.classList.add('dung'); });
          $('#phTN').innerHTML = '<div class="phan-hoi tot">' + ic('check') + '<div><b>Chính xác!' + (r ? chipDiem(r.lanDau, true, t.diemMoi) : '') + '</b>' + esc(c.giaiThich) + '</div></div>';
          var con = j < t.cau.length - 1;
          $('#dieuHuongTN').innerHTML = con ? '<button class="nut phu nho-nut" id="cauTiep">Câu tiếp ' + ic('next') + '</button>' : '';
          if (con) $('#cauTiep').addEventListener('click', function () { j++; ve(); });
          if (t.cau.every(function (cc) { return trangThaiMuc(nv.id + '.tracnghiem.' + cc.id).xong; })) xong();
        }
        if (daXong) sauKhiDung(null);
        btns.forEach(function (b) {
          b.addEventListener('click', function () {
            var i = +b.getAttribute('data-i'), dung = i === c.dung, r = ghiNhan(k, dung);
            AmThanh.hieuUng(dung ? 'dung' : 'sai');
            if (dung) sauKhiDung(r);
            else { b.classList.add('sai'); b.disabled = true; $('#phTN').innerHTML = '<div class="phan-hoi chua">' + ic('x') + '<div><b>Chưa đúng rồi.</b>Gợi ý: ' + esc(c.giaiThich) + ' Hãy chọn lại!</div></div>'; }
            phanUng(nv.dan, dung, c.giaiThich);
          });
        });
      }
      ve();
    },

    /* Phân loại thẻ vào hai hòm (bấm chọn hoặc kéo – thả) */
    phanloai: function (nv, t, hop, xong) {
      var chon = null, thuTu = tron(t.muc);
      hop.innerHTML = '<div class="kho-the" id="khoThe" aria-label="Các thẻ thông tin chưa phân loại"></div><div class="hom-doi">' +
        t.nhom.map(function (g) { return '<button type="button" class="hom" data-g="' + g.id + '" style="border-color:' + g.mau + '"><span class="ten-hom" style="color:' + g.mau + '">' + ic(g.icon) + ' ' + esc(g.ten) + '</span><span class="ds"></span></button>'; }).join('') +
        '</div><div id="phPL" aria-live="polite"></div>';
      var kho = $('#khoThe');
      function veThe() {
        kho.innerHTML = '';
        thuTu.forEach(function (m) {
          var k = nv.id + '.phanloai.' + m.id;
          if (trangThaiMuc(k).xong) return;
          var b = document.createElement('button'); b.type = 'button'; b.className = 'the-tt'; b.textContent = m.noiDung; b.draggable = true; b.setAttribute('data-id', m.id);
          b.addEventListener('click', function () { AmThanh.hieuUng('lat'); chon = chon === m.id ? null : m.id; capNhatChon(); });
          b.addEventListener('dragstart', function (e) { chon = m.id; capNhatChon(); try { e.dataTransfer.setData('text/plain', m.id); } catch (er) { } });
          kho.appendChild(b);
        });
        if (!kho.children.length) kho.innerHTML = '<span class="nho">' + ic('check') + ' Đã phân loại xong tất cả thẻ!</span>';
        $$('.hom', hop).forEach(function (h) {
          var g = h.getAttribute('data-g'), ds = $('.ds', h);
          ds.innerHTML = t.muc.filter(function (m) { return m.nhom === g && trangThaiMuc(nv.id + '.phanloai.' + m.id).xong; }).map(function (m) { return '<span class="the-tt xong">' + esc(m.noiDung) + '</span>'; }).join('');
        });
      }
      function capNhatChon() {
        $$('.the-tt', kho).forEach(function (b) { b.classList.toggle('chon', b.getAttribute('data-id') === chon); });
        $$('.hom', hop).forEach(function (h) { h.classList.toggle('san-sang', !!chon); });
      }
      function bo(g) {
        if (!chon) { thongBao('Hãy chọn một thẻ thông tin trước, rồi bấm vào hòm.'); return; }
        var m = t.muc.filter(function (x) { return x.id === chon; })[0], k = nv.id + '.phanloai.' + m.id, dung = m.nhom === g, r = ghiNhan(k, dung);
        AmThanh.hieuUng(dung ? 'dung' : 'sai');
        var tenNhom = t.nhom.filter(function (x) { return x.id === m.nhom; })[0].ten;
        if (dung) { $('#phPL').innerHTML = '<div class="phan-hoi tot">' + ic('check') + '<div><b>“' + esc(m.noiDung) + '” → ' + esc(tenNhom) + chipDiem(r.lanDau, true, t.diemMoi) + '</b>' + esc(m.giaiThich) + '</div></div>'; chon = null; veThe(); capNhatChon(); }
        else {
          $('#phPL').innerHTML = '<div class="phan-hoi chua">' + ic('x') + '<div><b>Chưa đúng: “' + esc(m.noiDung) + '”</b>' + esc(m.giaiThich) + ' Hãy đặt lại vào hòm khác!</div></div>';
          var b = kho.querySelector('[data-id="' + m.id + '"]'); if (b) { b.classList.remove('sai'); void b.offsetWidth; b.classList.add('sai'); }
        }
        phanUng(nv.dan, dung, m.giaiThich);
        if (t.muc.every(function (x) { return trangThaiMuc(nv.id + '.phanloai.' + x.id).xong; })) xong();
      }
      $$('.hom', hop).forEach(function (h) {
        h.addEventListener('click', function () { bo(h.getAttribute('data-g')); });
        h.addEventListener('dragover', function (e) { e.preventDefault(); h.classList.add('keo-qua'); });
        h.addEventListener('dragleave', function () { h.classList.remove('keo-qua'); });
        h.addEventListener('drop', function (e) { e.preventDefault(); h.classList.remove('keo-qua'); bo(h.getAttribute('data-g')); });
      });
      veThe();
      if (t.muc.every(function (x) { return trangThaiMuc(nv.id + '.phanloai.' + x.id).xong; })) xong();
    },

    /* Tìm chỗ sai trong câu trả lời AI (mô phỏng) */
    timloi: function (nv, t, hop, xong) {
      var m = t.muc[0], k = nv.id + '.timloi.' + m.id;
      hop.innerHTML = '<div class="man-ai"><div class="dau">' + ic('sparkle') + ' Câu trả lời của Robot Bibi <span class="canh-bao">⚠ Câu trả lời AI mô phỏng – cố ý có lỗi để luyện kiểm chứng</span></div>' +
        '<div class="cau-ai">' + m.manh.map(function (x, i) { return '<button type="button" data-i="' + i + '">' + esc(x) + '</button>'; }).join(' ') + '</div></div><div id="phTL" aria-live="polite"></div>';
      function daTim(r) {
        $$('.cau-ai button', hop).forEach(function (b) { b.disabled = true; if (+b.getAttribute('data-i') === m.sai) { b.classList.add('dung'); if (!b.nextElementSibling || !b.nextElementSibling.classList.contains('sua')) b.insertAdjacentHTML('afterend', '<span class="sua">→ của thành phố Cần Thơ.</span>'); } });
        $('#phTL').innerHTML = '<div class="phan-hoi tot">' + ic('search') + '<div><b>Phát hiện chỗ sai!' + (r ? chipDiem(r.lanDau, true, t.diemMoi) : '') + '</b>' + esc(m.giaiThich) + '</div></div>';
        xong();
      }
      if (trangThaiMuc(k).xong) { daTim(null); return; }
      $$('.cau-ai button', hop).forEach(function (b) {
        b.addEventListener('click', function () {
          var i = +b.getAttribute('data-i'), dung = i === m.sai, r = ghiNhan(k, dung);
          AmThanh.hieuUng(dung ? 'dung' : 'sai');
          if (dung) daTim(r);
          else { b.classList.add('khong-loi'); b.disabled = true; $('#phTL').innerHTML = '<div class="phan-hoi chua">' + ic('x') + '<div><b>Phần này không sai.</b>Hãy đọc kỹ và tìm phần thông tin chưa đúng khác!</div></div>'; }
          phanUng(nv.dan, dung, dung ? m.giaiThich : 'Phần đó đúng rồi, hãy tìm tiếp!');
        });
      });
    },

    /* Sắp xếp các bước theo thứ tự */
    sapxep: function (nv, t, hop, xong) {
      var m = t.muc[0], k = nv.id + '.sapxep.' + m.id, dat = 0, thuTu = tron(m.buoc.map(function (b, i) { return i; }));
      if (thuTu.join() === '0,1,2') thuTu = [2, 0, 1];
      hop.innerHTML = '<div class="sap-xep"><div class="nguon">' + thuTu.map(function (i) { return '<button type="button" class="the-tt" data-i="' + i + '">' + esc(m.buoc[i]) + '</button>'; }).join('') + '</div>' +
        '<div class="dich">' + m.buoc.map(function (b, i) { return '<div class="o-buoc" data-o="' + i + '"><span class="so-buoc">' + (i + 1) + '</span><span>Bước ' + (i + 1) + '</span></div>'; }).join('') + '</div></div><div id="phSX" aria-live="polite"></div>';
      function datVao(i) { var o = hop.querySelector('[data-o="' + i + '"]'); o.classList.add('co'); o.innerHTML = '<span class="so-buoc">' + (i + 1) + '</span><span>' + esc(m.buoc[i]) + '</span>'; var b = hop.querySelector('.nguon [data-i="' + i + '"]'); if (b) b.remove(); }
      if (trangThaiMuc(k).xong) { m.buoc.forEach(function (b, i) { datVao(i); }); $('#phSX').innerHTML = '<div class="phan-hoi tot">' + ic('check') + '<div><b>Quy tắc 3 bước</b>' + esc(m.giaiThich) + '</div></div>'; xong(); return; }
      var saiLan = false;
      $$('.nguon button', hop).forEach(function (b) {
        b.addEventListener('click', function () {
          var i = +b.getAttribute('data-i');
          if (i === dat) {
            AmThanh.hieuUng('dung'); datVao(i); dat++;
            if (dat === m.buoc.length) {
              var r = ghiNhan(k, !saiLan);
              if (saiLan) ghiNhan(k, true);
              $('#phSX').innerHTML = '<div class="phan-hoi tot">' + ic('check') + '<div><b>Đúng thứ tự!' + chipDiem(r.lanDau, !saiLan, t.diemMoi) + '</b>' + esc(m.giaiThich) + '</div></div>';
              phanUng(nv.dan, true, m.giaiThich); xong();
            } else $('#phSX').innerHTML = '';
          } else {
            saiLan = true; AmThanh.hieuUng('sai'); b.classList.remove('sai'); void b.offsetWidth; b.classList.add('sai');
            var goiY = ['Đầu tiên, em cần làm gì với thông tin vừa nhận được?', 'Đọc xong rồi, em kiểm tra lại bằng gì?', 'Khi nào em mới được dùng thông tin đó?'][dat] || '';
            $('#phSX').innerHTML = '<div class="phan-hoi chua">' + ic('x') + '<div><b>Chưa đúng thứ tự.</b>Bước ' + (dat + 1) + ': ' + goiY + '</div></div>';
            phanUng(nv.dan, false, '');
          }
        });
      });
    },

    /* Đèn xanh – đèn đỏ + thắp sáng cây cầu */
    denxanhdo: function (nv, t, hop, xong) {
      var j = 0;
      for (; j < t.muc.length; j++) if (!trangThaiMuc(nv.id + '.denxanhdo.' + t.muc[j].id).xong) break;
      function cauSVG() {
        var n = t.muc.length, s = '<svg class="cau-svg" viewBox="0 0 600 120" role="img" aria-label="Cây cầu văn minh: đã sáng ' + t.muc.filter(function (m) { return trangThaiMuc(nv.id + '.denxanhdo.' + m.id).xong; }).length + ' trên ' + n + ' nhịp">';
        s += '<path d="M20 70 Q300 -10 580 70" fill="none" stroke="#5d7fb8" stroke-width="6"/>';
        for (var i = 0; i < n; i++) {
          var x = 30 + i * (540 / n), w = 540 / n - 10, sang = trangThaiMuc(nv.id + '.denxanhdo.' + t.muc[i].id).xong;
          var y = 70 - Math.sin(((x + w / 2 - 20) / 560) * Math.PI) * 38;
          s += '<rect class="nhip ' + (sang ? 'sang' : '') + '" x="' + x + '" y="' + (y + 10) + '" width="' + w + '" height="18" rx="5"/>';
          s += '<line x1="' + (x + w / 2) + '" y1="' + (y + 28) + '" x2="' + (x + w / 2) + '" y2="110" stroke="#3d5c92" stroke-width="4"/>';
        }
        s += '<path d="M0 110 H600" stroke="#2ee6ff" stroke-opacity=".5" stroke-width="3"/></svg>';
        return s;
      }
      function ve() {
        if (j >= t.muc.length) {
          hop.innerHTML = cauSVG() + '<div class="phan-hoi tot">' + ic('bridge') + '<div><b>Cây cầu văn minh đã sáng rực!</b>Các bạn đã chọn đúng tất cả tình huống.</div></div>';
          xong(); return;
        }
        var m = t.muc[j], k = nv.id + '.denxanhdo.' + m.id;
        hop.innerHTML = cauSVG() + '<div class="den"><div class="tien-do">' + t.muc.map(function (x, i) { return '<i class="' + (i < j ? 'xong' : i === j ? 'dang' : '') + '"></i>'; }).join('') + '</div>' +
          '<div class="tinh-huong-lon">' + (j + 1) + '. ' + esc(m.noiDung) + '</div>' +
          '<div class="hai-den"><button type="button" class="bat-xanh" data-c="1"><span class="bong-den" style="background:#bbf7d0;box-shadow:0 0 18px #4ade80"></span> Nên làm</button><button type="button" class="bat-do" data-c="0"><span class="bong-den" style="background:#fecdd3;box-shadow:0 0 18px #fb7185"></span> Không nên làm</button></div>' +
          '<div id="phDen" aria-live="polite"></div><div class="hang" id="tiepDen" style="justify-content:flex-end"></div></div>';
        $$('.hai-den button', hop).forEach(function (b) {
          b.addEventListener('click', function () {
            var chon = b.getAttribute('data-c') === '1', dung = chon === m.nen, r = ghiNhan(k, dung);
            AmThanh.hieuUng(dung ? 'dung' : 'sai');
            if (dung) {
              $$('.hai-den button', hop).forEach(function (x) { x.disabled = true; x.style.opacity = x === b ? 1 : .35; });
              $('.cau-svg', hop).outerHTML = cauSVG();
              $('#phDen').innerHTML = '<div class="phan-hoi tot">' + ic('check') + '<div><b>' + (m.nen ? '🟢 Nên làm!' : '🔴 Không nên làm!') + chipDiem(r.lanDau, true, t.diemMoi) + '</b>' + esc(m.giaiThich) + '</div></div>';
              $('#tiepDen').innerHTML = '<button class="nut phu nho-nut" id="nutDenTiep">' + (j < t.muc.length - 1 ? 'Tình huống tiếp ' + ic('next') : 'Xem cây cầu ' + ic('next')) + '</button>';
              $('#nutDenTiep').addEventListener('click', function () { j++; ve(); });
            } else {
              b.classList.add('sai');
              $('#phDen').innerHTML = '<div class="phan-hoi chua">' + ic('x') + '<div><b>Chưa đúng rồi!</b>' + esc(m.giaiThich) + ' Hãy chọn lại!</div></div>';
            }
            phanUng(nv.dan, dung, m.giaiThich);
          });
        });
      }
      ve();
    },

    /* Xưởng sáng tạo: thiết kế thẻ tuyên truyền, tự kiểm tra, xuất PNG */
    xuong: function (nv, t, hop, xong) {
      var k = nv.id + '.xuong';
      var P = S.poster || (S.poster = { tieuDe: XUONG.goiYTieuDe[0], thongDiep: '', mau: 'xanh', bieuTuong: 'shield', hinh: 'an', nhom: S.tenNhom || '', tc: [false, false, false, false, false] });
      var hinhDS = [['an', 'Bạn An'], ['vinh', 'Bạn Vinh'], ['bibi', 'Robot Bibi'], ['may-sach', 'Mây (đã sạch nhiễu)']];
      hop.innerHTML = '<div class="xuong"><div><canvas id="cvPoster" width="1080" height="1350" aria-label="Bản xem trước thẻ tuyên truyền"></canvas>' +
        '<div class="hang" style="margin-top:12px"><button class="nut phu nho-nut" id="xuatPNG">' + ic('download') + ' Xuất ảnh PNG</button><button class="nut phu nho-nut" id="inThe">' + ic('print') + ' In thẻ</button></div>' +
        '<p class="nho" style="margin-top:8px">Hình nhân vật thuộc học liệu “Biệt đội nhí”, được phép dùng cho học tập; nguồn tự động ghi ở chân thẻ.</p></div>' +
        '<div><div class="truong"><label for="tdP">Tiêu đề <span class="dem" id="demTD"></span></label><input id="tdP" type="text" maxlength="48" value="' + esc(P.tieuDe) + '"><div class="goi-y-chip">' + XUONG.goiYTieuDe.map(function (x) { return '<button type="button" data-td="' + esc(x) + '">' + esc(x) + '</button>'; }).join('') + '</div></div>' +
        '<div class="truong"><label for="tdM">Thông điệp của nhóm em <span class="dem" id="demTM"></span></label><textarea id="tdM" maxlength="120" placeholder="Viết bằng lời của em…">' + esc(P.thongDiep) + '</textarea><div class="goi-y-chip"><span class="nho" style="font-size:13px">Gợi ý để tham khảo:</span>' + XUONG.goiYThongDiep.map(function (x) { return '<button type="button" data-tm="' + esc(x) + '">' + esc(x) + '</button>'; }).join('') + '</div><div class="canh-bao-tt" id="canhBao" aria-live="polite"></div></div>' +
        '<div class="truong"><label>Màu nền</label><div class="chon-mau">' + XUONG.mau.map(function (m) { return '<button type="button" data-mau="' + m.id + '" title="' + esc(m.ten) + '" aria-label="' + esc(m.ten) + '" aria-pressed="' + (P.mau === m.id) + '" style="background:linear-gradient(135deg,' + m.a + ',' + m.b + ')"></button>'; }).join('') + '</div></div>' +
        '<div class="truong"><label>Biểu tượng</label><div class="chon-bt">' + XUONG.bieuTuong.map(function (b) { return '<button type="button" data-bt="' + b.id + '" title="' + esc(b.ten) + '" aria-label="' + esc(b.ten) + '" aria-pressed="' + (P.bieuTuong === b.id) + '">' + ic(b.id) + '</button>'; }).join('') + '</div></div>' +
        '<div class="truong"><label>Nhân vật trên thẻ</label><div class="chon-hinh">' + hinhDS.map(function (h) { var id = h[0] === 'may-sach' ? 'may' : h[0], tu = h[0] === 'may-sach' ? 'sachnhieu' : 'chucmung'; return '<button type="button" data-hinh="' + h[0] + '" title="' + esc(h[1]) + '" aria-label="' + esc(h[1]) + '" aria-pressed="' + (P.hinh === h[0]) + '">' + imgNV(id, tu) + '</button>'; }).join('') + '</div></div>' +
        '<div class="truong"><label for="tdN">Tên nhóm (không bắt buộc – ví dụ: Nhóm 3, lớp 5A; không ghi họ tên đầy đủ)</label><input id="tdN" type="text" maxlength="32" value="' + esc(P.nhom) + '"></div>' +
        '</div></div><h3 style="margin-top:14px">' + ic('check') + ' Tự kiểm tra trước khi hoàn thành</h3><div class="tieu-chi">' +
        XUONG.tieuChi.map(function (c, i) { return '<label><input type="checkbox" data-tc="' + i + '" ' + (P.tc[i] ? 'checked' : '') + '> ' + esc(c) + '</label>'; }).join('') +
        '</div><div class="hang" style="margin-top:10px"><button class="nut" id="xongXuong">' + ic('star') + ' Hoàn thành thẻ (+' + t.diemMoi + ' điểm)</button><span class="nho" id="ttXuong" aria-live="polite"></span></div>';
      var cv = $('#cvPoster'), hinhCache = {};
      function layHinh(key) {
        if (hinhCache[key] !== undefined) return Promise.resolve(hinhCache[key]);
        return anhSticker(key).then(function (im) { hinhCache[key] = im; return im; });
      }
      var hen = 0;
      function ve() {
        var my = ++hen;
        layHinh(P.hinh).then(function (im) { if (my !== hen) return; P._hinh = im; Ve.vePoster(cv, P); delete P._hinh; });
        $('#demTD').textContent = P.tieuDe.length + '/48'; $('#demTM').textContent = P.thongDiep.length + '/120';
      }
      function kiemTraRiengTu(s) {
        var loi = [];
        if (/(\d[\s.\-]?){9,}/.test(s)) loi.push('có dãy số giống số điện thoại');
        if (/\S+@\S+\.\S+/.test(s)) loi.push('có địa chỉ thư điện tử');
        if (/mật\s*khẩu\s*[:=]/i.test(s)) loi.push('có mật khẩu');
        return loi;
      }
      function trangThai() {
        var rt = kiemTraRiengTu(P.tieuDe + ' ' + P.thongDiep + ' ' + P.nhom);
        $('#canhBao').textContent = rt.length ? '⚠ Nội dung ' + rt.join(', ') + '. Hãy xóa thông tin cá nhân!' : '';
        var du = P.tieuDe.trim().length >= 4 && P.thongDiep.trim().length >= 10 && P.tc.every(Boolean) && !rt.length;
        var daXong = trangThaiMuc(k).xong;
        $('#xongXuong').disabled = !du;
        $('#ttXuong').textContent = daXong ? '✓ Đã hoàn thành xưởng sáng tạo.' : du ? 'Sẵn sàng hoàn thành!' : (P.thongDiep.trim().length < 10 ? 'Hãy viết thông điệp (ít nhất 10 kí tự). ' : '') + (P.tc.every(Boolean) ? '' : 'Đánh dấu đủ 5 tiêu chí.');
      }
      function doiNoiDung() { P.tc = [false, false, false, false, false]; $$('[data-tc]', hop).forEach(function (c) { c.checked = false; }); }
      $('#tdP').addEventListener('input', function (e) { P.tieuDe = e.target.value; doiNoiDung(); luu(); ve(); trangThai(); });
      $('#tdM').addEventListener('input', function (e) { P.thongDiep = e.target.value; doiNoiDung(); luu(); ve(); trangThai(); });
      $('#tdN').addEventListener('input', function (e) { P.nhom = e.target.value; S.tenNhom = P.nhom; luu(); ve(); trangThai(); });
      $$('[data-td]', hop).forEach(function (b) { b.addEventListener('click', function () { P.tieuDe = b.getAttribute('data-td'); $('#tdP').value = P.tieuDe; doiNoiDung(); luu(); ve(); trangThai(); }); });
      $$('[data-tm]', hop).forEach(function (b) { b.addEventListener('click', function () { P.thongDiep = b.getAttribute('data-tm'); $('#tdM').value = P.thongDiep; doiNoiDung(); luu(); ve(); trangThai(); thongBao('Gợi ý đã được chép vào ô. Em hãy sửa lại bằng lời của nhóm mình nhé!'); }); });
      function nhomNut(sel, khoa, attr) { $$(sel, hop).forEach(function (b) { b.addEventListener('click', function () { P[khoa] = b.getAttribute(attr); $$(sel, hop).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); AmThanh.hieuUng('bam'); luu(); ve(); }); }); }
      nhomNut('[data-mau]', 'mau', 'data-mau'); nhomNut('[data-bt]', 'bieuTuong', 'data-bt'); nhomNut('[data-hinh]', 'hinh', 'data-hinh');
      $$('[data-tc]', hop).forEach(function (c) { c.addEventListener('change', function () { P.tc[+c.getAttribute('data-tc')] = c.checked; luu(); trangThai(); }); });
      $('#xuatPNG').addEventListener('click', function () { xuatAnh(cv, 'The_tuyen_truyen_cong_dan_so.png'); });
      $('#inThe').addEventListener('click', function () { inAnh(cv, 'Thẻ tuyên truyền'); });
      $('#xongXuong').addEventListener('click', function () {
        if ($('#xongXuong').disabled) return;
        var r = trangThaiMuc(k).xong ? null : ghiNhan(k, true);
        AmThanh.hieuUng('dung');
        if (r) thongBao('+' + t.diemMoi + ' điểm! Thẻ tuyên truyền của nhóm em đã hoàn thành.');
        trangThai(); xong();
        noi('bibi', 'chucmung', 'Tấm thẻ thật tuyệt! Nhóm em hãy xuất ảnh PNG và trình bày ý tưởng cho cả lớp nhé!', null, true);
      });
      ve(); trangThai();
      if (trangThaiMuc(k).xong) xong();
    }
  };

  /* Xuất ảnh: tải về; nếu trình duyệt chặn (ví dụ trong khung nhúng) thì mở ảnh để lưu thủ công */
  function xuatAnh(cv, ten) {
    try {
      cv.toBlob(function (blob) {
        if (!blob) { thongBao('Không tạo được ảnh. Hãy thử trình duyệt Chrome hoặc Edge.'); return; }
        var url = URL.createObjectURL(blob), a = document.createElement('a');
        a.href = url; a.download = ten; document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
        thongBao('Đã xuất ảnh “' + ten + '”. Nếu không thấy tệp, hãy bấm “Mở cửa sổ riêng” rồi xuất lại.');
      }, 'image/png');
    } catch (e) { thongBao('Trình duyệt chặn xuất ảnh: ' + e.message); }
  }
  function inAnh(cv, tieuDe) {
    try {
      var url = cv.toDataURL('image/png'), w = window.open('', '_blank');
      if (!w) { thongBao('Trình duyệt chặn cửa sổ in. Hãy dùng nút Xuất ảnh PNG rồi in ảnh.'); return; }
      w.document.write('<!doctype html><title>' + tieuDe + '</title><style>@page{margin:10mm}body{margin:0;text-align:center}img{max-width:100%;max-height:96vh}</style><img src="' + url + '" onload="setTimeout(function(){print()},300)">');
      w.document.close();
    } catch (e) { thongBao('Không in được: ' + e.message); }
  }

  /* ---------- Hoàn thành nhiệm vụ ---------- */
  function hoanThanhNV(nv, vung) {
    var lanDau = !S.xong[nv.id];
    S.xong[nv.id] = Date.now(); luu();
    hienHoanThanh(nv, vung, lanDau);
    if (lanDau) {
      AmThanh.hieuUng('huyhieu'); phaoHoa();
      hopThoai({ tieuDe: 'Nhận huy hiệu!', noiDung: Ve.huyHieuSVG(nv, true, 140) + '<h3>' + esc(nv.huyHieu) + '</h3><p>Biệt đội đã tìm lại <b>' + esc(nv.manh) + '</b>.<br>Điểm nhiệm vụ: <b style="color:var(--vang)">' + diemNV(nv) + '/' + nv.diem + '</b> • ' + '★★★'.slice(0, soSao(nv)) + '☆☆☆'.slice(0, 3 - soSao(nv)) + '</p>',
        nut: [{ chu: 'Tuyệt vời!', chinh: true }] }).then(function () {
        chayThoai(nv.ketThuc, soNVXong() === 5 ? 'Xem vinh danh' : 'Về bản đồ').then(function (het) { if (het && soNVXong() === 5) di('#/ket-qua'); });
      });
    }
  }
  function hienHoanThanh(nv, vung, moi) {
    var sao = soSao(nv), sau = NHIEM_VU[NHIEM_VU.indexOf(nv) + 1];
    vung.innerHTML = '<div class="hoan-thanh">' + Ve.huyHieuSVG(nv, true, 120) + '<div class="tieu-de-nho">Hoàn thành nhiệm vụ ' + nv.so + '</div><h2>' + esc(nv.huyHieu) + '</h2>' +
      '<div class="sao" aria-label="' + sao + ' sao">' + '★★★'.slice(0, sao) + '<span class="tat">' + '★★★'.slice(0, 3 - sao) + '</span></div>' +
      '<p>Điểm: <b style="color:var(--vang)">' + diemNV(nv) + '/' + nv.diem + '</b> (tính theo lựa chọn lần đầu) • ' + esc(nv.manh) + '</p></div>' +
      '<div class="ghi-nho"><h3>' + ic('bulb') + ' Ghi nhớ</h3><p style="margin:0">' + esc(nv.ghiNho) + '</p></div>' +
      '<div class="hang" style="margin-top:16px;justify-content:center">' + (sau ? '<a class="nut" href="#/nhiem-vu/' + sau.id + '">' + ic('play') + ' Nhiệm vụ ' + sau.so + ': ' + esc(sau.ten) + '</a>' : '<a class="nut" href="#/ket-qua">' + ic('trophy') + ' Xem vinh danh</a>') +
      '<a class="nut phu" href="#/ban-do">' + ic('map') + ' Bản đồ</a><button class="nut phu" id="lamLai">' + ic('refresh') + ' Làm lại nhiệm vụ</button></div>';
    $('#lamLai').addEventListener('click', function () {
      hopThoai({ tieuDe: 'Làm lại nhiệm vụ?', noiDung: '<p>Điểm và huy hiệu của nhiệm vụ “' + esc(nv.ten) + '” sẽ được tính lại từ đầu.</p>', nut: [{ chu: 'Làm lại', chinh: true }, { chu: 'Hủy' }] }).then(function (i) {
        if (i !== 0) return;
        dsMuc(nv).forEach(function (m) { delete S.muc[m.khoa]; });
        delete S.xong[nv.id]; if (nv.id === 'm5') { S.poster = null; }
        luu(); di('#/nhiem-vu/' + nv.id + '/lam');
      });
    });
    if (!moi) noi(nv.dan === 'may' ? 'may' : nv.dan, nv.dan === 'may' ? 'xinloi' : 'chucmung', nv.dan === 'may' ? 'Các bạn đã giúp ta hiểu thế nào là cư xử tử tế!' : 'Nhiệm vụ này đã hoàn thành rồi! Cùng ôn lại phần ghi nhớ nhé.', null, false);
  }

  /* ---------- Kết quả, vinh danh, chứng nhận ---------- */
  TUYEN['ket-qua'] = function () {
    datNen('thanh-pho-so');
    var co = NHIEM_VU.map(xongNV), du = co.every(Boolean), diem = tongDiem();
    taiTruoc(['bibi', 'may', 'an', 'vinh']);
    var canOn = [];
    NHIEM_VU.forEach(function (nv) {
      nv.tro.forEach(function (t) {
        if (t.loai === 'xuong') return;
        var ds = t.loai === 'tracnghiem' ? t.cau : t.muc;
        var nhan = { timloi: 'Tìm chỗ sai trong câu trả lời AI', sapxep: 'Sắp xếp quy tắc 3 bước kiểm chứng' };
        ds.forEach(function (m) { var tt = trangThaiMuc(nv.id + '.' + t.loai + '.' + m.id); if (tt.lan1 === false) canOn.push({ nv: nv, giai: m.giaiThich, nd: m.noiDung || m.hoi || nhan[t.loai] || t.tieuDe }); });
      });
    });
    main.innerHTML = '<div class="man">' + sanKhauHTML(['bibi', 'an', 'vinh', 'may']) + '<div class="bang">' +
      '<section class="kinh the"><div class="ket-qua-dau"><div class="khung-khien">' + Ve.khienSVG(co, { cls: 'lap' }) + '</div><div>' +
      '<div class="tieu-de-nho">Vinh danh biệt đội</div><div class="danh-hieu">' + (du ? 'CÔNG DÂN SỐ THÔNG MINH' : 'HÀNH TRÌNH CỦA EM') + '</div>' +
      '<div class="gia-tri">' + NHIEM_VU.map(function (nv, i) { return '<span style="' + (co[i] ? 'border-color:' + nv.mau + ';color:' + nv.mau : 'opacity:.5') + '">' + esc(nv.giaTri) + '</span>'; }).join('') + '</div>' +
      '<p style="font-size:22px">Tổng điểm: <b style="color:var(--vang);font-size:30px">' + diem + '</b>/' + THONG_TIN.tongDiem + ' • ' + soNVXong() + '/5 mảnh ghép</p>' +
      '<p class="nho">Điểm tính theo lựa chọn lần đầu; thẻ tuyên truyền là tự đánh giá, giáo viên nhận xét chất lượng. Kết quả chỉ lưu tạm trên trình duyệt này.</p></div></div></section>' +
      '<section class="kinh the"><h3>' + ic('trophy') + ' Kết quả từng nhiệm vụ</h3><div class="cuon"><table class="bang-kq"><thead><tr><th>Nhiệm vụ</th><th>Điểm</th><th>Sao</th><th>Huy hiệu</th></tr></thead><tbody>' +
      NHIEM_VU.map(function (nv, i) { var s = soSao(nv); return '<tr><td><a href="#/nhiem-vu/' + nv.id + '">' + nv.so + '. ' + esc(nv.ten) + '</a></td><td><b>' + diemNV(nv) + '</b>/' + nv.diem + '</td><td style="color:var(--vang)">' + (co[i] ? '★★★'.slice(0, s) + '☆☆☆'.slice(0, 3 - s) : '–') + '</td><td>' + (co[i] ? '✓ ' + esc(nv.huyHieu) : '<span class="nho">Chưa hoàn thành</span>') + '</td></tr>'; }).join('') +
      '</tbody></table></div>' +
      (canOn.length ? '<h3 style="margin-top:16px">' + ic('book') + ' Cần ôn lại (' + canOn.length + ')</h3><ul class="on-tap">' + canOn.map(function (x) { return '<li><b style="color:' + x.nv.mau + '">' + esc(x.nv.ten) + ':</b> ' + esc(x.nd) + ' – <span class="nho">' + esc(x.giai) + '</span></li>'; }).join('') + '</ul>' : (du ? '<p class="nhan luc" style="margin-top:12px">' + ic('check') + ' Tuyệt vời! Không có nội dung nào cần ôn lại.</p>' : '')) +
      '</section>' +
      '<section class="kinh the"><h3>' + ic('star') + ' Giấy chứng nhận</h3>' + (du ? '' : '<p class="nho">Hoàn thành đủ 5 nhiệm vụ để nhận chứng nhận “Công dân số thông minh”. Vẫn có thể xem trước.</p>') +
      '<div class="truong"><label for="tenCN">Tên nhóm hoặc biệt danh (không bắt buộc, không ghi họ tên đầy đủ)</label><input id="tenCN" type="text" maxlength="40" value="' + esc(S.tenNhom) + '"></div>' +
      '<canvas id="cvCN" width="1600" height="1131" style="width:100%;height:auto;border-radius:14px;background:#fff"></canvas>' +
      '<div class="hang" style="margin-top:12px"><button class="nut" id="taiCN">' + ic('download') + ' Tải chứng nhận PNG</button><button class="nut phu" id="inCN">' + ic('print') + ' In chứng nhận</button><a class="nut phu" href="#/ban-do">' + ic('map') + ' Bản đồ</a><button class="nut phu" id="choiLai">' + ic('refresh') + ' Hành trình mới</button></div></section></div></div>';
    var cv = $('#cvCN');
    function veCN() {
      Promise.all([anhSticker('bibi'), anhSticker('an')]).then(function (a) {
        Ve.veChungNhan(cv, { ten: S.tenNhom, diem: tongDiem(), soNV: soNVXong(), huyHieu: co, _trai: a[0], _phai: a[1] });
      });
    }
    $('#tenCN').addEventListener('input', function (e) { S.tenNhom = e.target.value; luu(); veCN(); });
    $('#taiCN').addEventListener('click', function () { xuatAnh(cv, 'Chung_nhan_cong_dan_so_thong_minh.png'); });
    $('#inCN').addEventListener('click', function () { inAnh(cv, 'Chứng nhận Công dân số thông minh'); });
    $('#choiLai').addEventListener('click', datLai);
    veCN();
    if (du) {
      AmThanh.hieuUng('khien');
      setTimeout(phaoHoa, 900);
      chayThoai(KET_THUC, 'Hoàn thành').then(function (het) { if (het) noi('bibi', 'chucmung', 'Hẹn gặp lại các công dân số thông minh!', null, false); });
    } else {
      noi('bibi', 'giaithich', 'Còn ' + (5 - soNVXong()) + ' mảnh ghép nữa! Hãy quay lại bản đồ để hoàn thành các nhiệm vụ còn lại nhé.', null, false);
      nutThoai([{ chu: ic('map') + ' Mở bản đồ', chinh: true, ham: function () { di('#/ban-do'); } }]);
    }
  };
  function datLai() {
    hopThoai({ tieuDe: 'Bắt đầu hành trình mới?', noiDung: '<p>Toàn bộ điểm, huy hiệu và thẻ tuyên truyền trên máy này sẽ được xóa để nhóm khác sử dụng.</p>', nut: [{ chu: 'Xóa và bắt đầu lại', chinh: true }, { chu: 'Hủy' }] }).then(function (i) {
      if (i !== 0) return;
      var kt = S.kiemTra; S = moi(); S.kiemTra = {}; void kt; luu(); thongBao('Đã đặt lại hành trình.'); di('#/trang-chu');
    });
  }

  /* ---------- Bí kíp công dân số ---------- */
  TUYEN['bi-kip'] = function () {
    datNen('bao-tang-sang-tao');
    main.innerHTML = '<div class="tieu-de-nho">Kiến thức trọng tâm • ' + esc(THONG_TIN.baiHoc) + '</div><h2>Bí kíp công dân số</h2>' +
      '<p class="nho">' + esc(THONG_TIN.chuDe) + ' – mở rộng: an toàn thông tin cá nhân, sử dụng AI có trách nhiệm, ứng xử văn minh.</p><div class="bi-kip">' +
      BI_KIP.map(function (b, i) { return '<article class="kinh">' + imgNV(b.nv, NHAN_VAT[b.nv].tuThe[1]) + '<div><h3>' + ic(b.icon) + ' ' + (i + 1) + '. ' + esc(b.ten) + '</h3><p style="margin:0">' + esc(b.noiDung) + '</p></div></article>'; }).join('') +
      '</div><div class="hang" style="margin-top:20px"><a class="nut" href="#/kiem-tra">' + ic('quiz') + ' Kiểm tra nhanh 10 câu</a><a class="nut phu" href="#/ban-do">' + ic('map') + ' Bản đồ nhiệm vụ</a></div>';
  };

  /* ---------- Kiểm tra nhanh 10 câu (trước / sau bài học) ---------- */
  TUYEN['kiem-tra'] = function (cheDo) {
    datNen('tham-tu-ai');
    var tenCheDo = { truoc: 'Trước bài học', sau: 'Sau bài học' };
    if (!tenCheDo[cheDo]) {
      var kt = S.kiemTra || {};
      main.innerHTML = '<section class="kinh the" style="max-width:860px;margin:0 auto"><div class="tieu-de-nho">Kiểm tra nhanh • 10 câu • khoảng 5 phút</div><h2>Em hiểu bài đến đâu?</h2>' +
        '<p>Làm bài <b>trước</b> khi học để biết mình đã biết gì, và làm lại <b>sau</b> khi học để thấy mình tiến bộ. Kết quả chỉ hiện trên máy này, không gửi đi đâu.</p>' +
        '<div class="hang"><a class="nut" href="#/kiem-tra/truoc">' + ic('quiz') + ' Trước bài học</a><a class="nut" href="#/kiem-tra/sau">' + ic('quiz') + ' Sau bài học</a></div>' +
        ((kt.truoc || kt.sau) ? '<p style="margin-top:16px">Kết quả trên máy này: ' + (kt.truoc ? 'Trước bài học <b>' + kt.truoc + '/10</b>' : '') + (kt.truoc && kt.sau ? ' → ' : '') + (kt.sau ? 'Sau bài học <b style="color:var(--vang)">' + kt.sau + '/10</b>' : '') + '</p>' : '') +
        '<p class="nho">Giáo viên có thể in phiếu giấy tương đương trong hồ sơ để thống kê kết quả của cả lớp.</p></section>';
      return;
    }
    var bo = tron(KIEM_TRA.map(function (c, i) { return i; })), j = 0, dung = 0, sai = [];
    function ve() {
      if (j >= bo.length) {
        S.kiemTra = S.kiemTra || {}; S.kiemTra[cheDo] = dung; luu();
        var kt2 = S.kiemTra;
        main.innerHTML = '<section class="kinh the" style="max-width:860px;margin:0 auto;text-align:center"><div class="tieu-de-nho">' + tenCheDo[cheDo] + '</div><h2>Em trả lời đúng ' + dung + '/10 câu</h2>' +
          (kt2.truoc != null && kt2.sau != null ? '<p style="font-size:20px">Trước bài học: <b>' + kt2.truoc + '/10</b> → Sau bài học: <b style="color:var(--vang)">' + kt2.sau + '/10</b></p>' : '') +
          (sai.length ? '<div style="text-align:left"><h3>Cùng xem lại:</h3><ul class="on-tap">' + sai.map(function (c) { return '<li><b>' + esc(c.hoi) + '</b><br>Đáp án: ' + esc(c.chon[c.dung]) + ' – <span class="nho">' + esc(c.giaiThich) + '</span></li>'; }).join('') + '</ul></div>' : '<p class="nhan luc">' + ic('check') + ' Tuyệt vời, đúng hết!</p>') +
          '<div class="hang" style="justify-content:center;margin-top:12px"><a class="nut" href="#/kiem-tra">' + ic('quiz') + ' Về trang kiểm tra</a><a class="nut phu" href="#/ban-do">' + ic('map') + ' Bản đồ</a></div></section>';
        if (dung >= 8) { AmThanh.hieuUng('huyhieu'); phaoHoa(); }
        return;
      }
      var c = KIEM_TRA[bo[j]];
      main.innerHTML = '<section class="kinh the" style="max-width:860px;margin:0 auto"><div class="hang" style="justify-content:space-between"><span class="nhan">' + tenCheDo[cheDo] + ' • Câu ' + (j + 1) + '/10</span><span class="nhan vang">Đúng: ' + dung + '</span></div>' +
        '<div class="thanh-tien"><span style="width:' + (j * 10) + '%"></span></div><p class="cau-hoi">' + esc(c.hoi) + '</p><div class="lua-chon">' +
        c.chon.map(function (x, i) { return '<button type="button" data-i="' + i + '"><span class="ky">' + 'ABC'[i] + '</span><span>' + esc(x) + '</span></button>'; }).join('') + '</div><div id="phKT" aria-live="polite"></div><div class="hang" style="justify-content:flex-end;margin-top:10px"><button class="nut" id="ktTiep" disabled>' + (j === 9 ? 'Xem kết quả' : 'Câu tiếp') + ' ' + ic('next') + '</button></div></section>';
      $$('.lua-chon button').forEach(function (b) {
        b.addEventListener('click', function () {
          var i = +b.getAttribute('data-i'), ok = i === c.dung;
          if (ok) dung++; else sai.push(c);
          AmThanh.hieuUng(ok ? 'dung' : 'sai');
          $$('.lua-chon button').forEach(function (x) { x.disabled = true; var xi = +x.getAttribute('data-i'); if (xi === c.dung) x.classList.add('dung'); else if (xi === i) x.classList.add('sai'); });
          $('#phKT').innerHTML = '<div class="phan-hoi ' + (ok ? 'tot' : 'chua') + '">' + ic(ok ? 'check' : 'x') + '<div><b>' + (ok ? 'Chính xác!' : 'Chưa đúng.') + '</b>' + esc(c.giaiThich) + '</div></div>';
          $('#ktTiep').disabled = false; $('#ktTiep').focus();
        });
      });
      $('#ktTiep').addEventListener('click', function () { j++; ve(); });
    }
    ve();
  };

  /* ---------- Góc giáo viên ---------- */
  var dongHo = null;
  function dongHoDung() { if (dongHo) { clearInterval(dongHo.t); dongHo = null; } }
  TUYEN['giao-vien'] = function (tab) {
    datNen('xuong-sang-tao');
    var TAB = [['tong-quan', 'Tổng quan', 'info'], ['tien-trinh', 'Tiến trình 35 phút', 'clock'], ['dap-an', 'Đáp án', 'check'], ['danh-gia', 'Đánh giá', 'quiz'], ['cai-dat', 'Cài đặt', 'sliders'], ['qr', 'Mã QR & chia sẻ', 'qr'], ['nguon', 'Nguồn & AI', 'book']];
    tab = TAB.some(function (x) { return x[0] === tab; }) ? tab : 'tong-quan';
    main.innerHTML = '<div class="tieu-de-nho">Dành cho giáo viên</div><h2>Góc giáo viên</h2><div class="tab" role="tablist">' +
      TAB.map(function (x) { return '<button type="button" role="tab" aria-selected="' + (x[0] === tab) + '" data-tab="' + x[0] + '">' + ic(x[2]) + ' ' + x[1] + '</button>'; }).join('') + '</div><section class="kinh the" id="noiDungGV" role="tabpanel"></section>';
    $$('.tab button').forEach(function (b) { b.addEventListener('click', function () { di('#/giao-vien/' + b.getAttribute('data-tab')); }); });
    GV[tab]($('#noiDungGV'));
  };
  var GV = {
    'tong-quan': function (h) {
      h.innerHTML = '<div class="cuon"><table class="bang-gv"><tbody>' +
        [['Tên sản phẩm', THONG_TIN.tenSanPham], ['Đơn vị', THONG_TIN.truong], ['Môn học – lớp', THONG_TIN.mon + ' – bộ sách ' + THONG_TIN.boSach], ['Bài học nền tảng', THONG_TIN.baiHoc + ' (' + THONG_TIN.chuDe + ')'], ['Nội dung tích hợp', 'Giáo dục trí tuệ nhân tạo (AI), năng lực số, an toàn thông tin cá nhân, ứng xử văn minh, giáo dục địa phương (Cần Thơ)'], ['Thời lượng', THONG_TIN.thoiLuong], ['Hình thức', 'Học liệu điện tử tương tác, trò chơi hóa; dùng trình chiếu cả lớp hoặc nhóm đôi tại phòng máy'], ['Năm học', THONG_TIN.namHoc], ['Phiên bản', THONG_TIN.phienBan]]
          .map(function (r) { return '<tr><th style="width:220px">' + r[0] + '</th><td>' + esc(r[1]) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
        '<h3 style="margin-top:18px">Yêu cầu cần đạt</h3><ul>' +
        '<li><b>Kiến thức:</b> nêu được sản phẩm số có tác giả và có bản quyền; biết khi dùng sản phẩm của người khác phải kiểm tra quyền sử dụng, xin phép khi cần và ghi nguồn; nhận biết thông tin cá nhân cần bảo vệ; biết AI có thể trả lời sai.</li>' +
        '<li><b>Năng lực tin học / năng lực số:</b> sử dụng học liệu số để giải quyết nhiệm vụ; kiểm chứng thông tin bằng nguồn đáng tin cậy; tạo một sản phẩm số đơn giản có ghi nguồn.</li>' +
        '<li><b>Năng lực chung:</b> tự chủ – tự học, giao tiếp – hợp tác (thảo luận nhóm đôi), giải quyết vấn đề (xử lý tình huống).</li>' +
        '<li><b>Phẩm chất:</b> trung thực (không nhận sản phẩm của người khác), trách nhiệm (với nội dung mình tạo và chia sẻ), nhân ái (tôn trọng quyền riêng tư, cảm xúc của bạn).</li></ul>' +
        '<h3>Cách tổ chức gợi ý</h3><ul><li><b>Trình chiếu cả lớp:</b> giáo viên điều khiển, học sinh giơ thẻ Đúng/Sai hoặc thảo luận nhóm đôi rồi trả lời; bật chế độ toàn màn hình (phím F).</li><li><b>Phòng máy:</b> mỗi nhóm đôi một máy, tự thực hiện 5 nhiệm vụ; giáo viên quan sát, hỗ trợ. Sau mỗi nhóm bấm “Hành trình mới” ở trang Kết quả.</li><li><b>Tự học ở nhà:</b> học sinh mở trang web cùng phụ huynh.</li></ul>' +
        '<h3>Phím tắt</h3><p>F: toàn màn hình • M: bật/tắt âm thanh • H: trang chủ • B: bản đồ</p>' +
        '<h3>An toàn dữ liệu</h3><p>Không đăng nhập, không thu thập thông tin học sinh, không kết nối công cụ AI trực tuyến. Câu trả lời “AI” trong Nhiệm vụ 3 là mô phỏng, được giáo viên soạn sẵn. Tiến trình chỉ lưu tạm trong trình duyệt (sessionStorage) và tự xóa khi đóng trình duyệt.</p>';
    },
    'tien-trinh': function (h) {
      h.innerHTML = '<p class="nho">Bấm ▶ để bật đồng hồ đếm ngược cho từng hoạt động; bấm tên hoạt động để mở màn hình tương ứng.</p><div class="cuon"><table class="bang-gv"><thead><tr><th>Hoạt động</th><th>Thời gian</th><th>Giáo viên</th><th>Học sinh</th><th>Đồng hồ</th></tr></thead><tbody>' +
        TIEN_TRINH.map(function (r, i) { return '<tr><td><a href="' + r.link + '">' + esc(r.hd) + '</a></td><td>' + r.phut + ' phút</td><td>' + esc(r.gv) + '</td><td>' + esc(r.hs) + '</td><td><span class="dong-ho" id="dh' + i + '">' + r.phut + ':00</span> <button class="nut phu nho-nut" data-dh="' + i + '" aria-label="Bật đồng hồ ' + esc(r.hd) + '">' + ic('play') + '</button></td></tr>'; }).join('') +
        '<tr><th>Tổng</th><th>' + TIEN_TRINH.reduce(function (s, r) { return s + r.phut; }, 0) + ' phút</th><td colspan="3"></td></tr></tbody></table></div>';
      $$('[data-dh]', h).forEach(function (b) {
        b.addEventListener('click', function () {
          var i = +b.getAttribute('data-dh'), con = TIEN_TRINH[i].phut * 60, el = $('#dh' + i);
          dongHoDung();
          dongHo = { t: setInterval(function () { con--; el.textContent = Math.floor(con / 60) + ':' + ('0' + con % 60).slice(-2); if (con <= 0) { dongHoDung(); el.textContent = 'Hết giờ'; AmThanh.hieuUng('huyhieu'); thongBao('Hết thời gian: ' + TIEN_TRINH[i].hd); } }, 1000) };
          thongBao('Bắt đầu: ' + TIEN_TRINH[i].hd + ' (' + TIEN_TRINH[i].phut + ' phút)');
        });
      });
    },
    'dap-an': function (h) {
      h.innerHTML = NHIEM_VU.map(function (nv) {
        var s = '<details><summary style="color:' + nv.mau + '">Nhiệm vụ ' + nv.so + ': ' + esc(nv.ten) + ' (' + nv.diem + ' điểm)</summary>';
        nv.tro.forEach(function (t) {
          s += '<p><b>' + esc(t.tieuDe) + '</b></p><ol>';
          if (t.loai === 'dungsai') t.muc.forEach(function (m) { s += '<li>' + esc(m.noiDung) + ' → <b>' + (m.dung ? 'Đúng' : 'Chưa đúng') + '</b>. ' + esc(m.giaiThich) + '</li>'; });
          if (t.loai === 'tracnghiem') t.cau.forEach(function (c) { s += '<li>' + esc(c.hoi) + ' → <b>' + 'ABCD'[c.dung] + '. ' + esc(c.chon[c.dung]) + '</b>. ' + esc(c.giaiThich) + '</li>'; });
          if (t.loai === 'phanloai') t.muc.forEach(function (m) { s += '<li>' + esc(m.noiDung) + ' → <b>' + (m.nhom === 'dung' ? 'Có thể dùng' : 'Cần bảo vệ') + '</b>. ' + esc(m.giaiThich) + '</li>'; });
          if (t.loai === 'timloi') t.muc.forEach(function (m) { s += '<li>Chỗ sai: <b>' + esc(m.manh[m.sai]) + '</b> ' + esc(m.giaiThich) + '</li>'; });
          if (t.loai === 'sapxep') t.muc.forEach(function (m) { s += '<li>' + m.buoc.map(esc).join(' → ') + '</li>'; });
          if (t.loai === 'denxanhdo') t.muc.forEach(function (m) { s += '<li>' + esc(m.noiDung) + ' → <b>' + (m.nen ? 'Nên làm' : 'Không nên làm') + '</b>. ' + esc(m.giaiThich) + '</li>'; });
          if (t.loai === 'xuong') s += '<li>Sản phẩm đạt khi: tiêu đề và thông điệp do nhóm tự viết; đủ 5 tiêu chí tự kiểm tra; không chứa thông tin cá nhân (học liệu tự cảnh báo dãy số điện thoại, thư điện tử).</li>';
          s += '</ol>';
        });
        return s + '<p class="nho"><b>Ghi nhớ:</b> ' + esc(nv.ghiNho) + '</p></details>';
      }).join('') + '<details><summary>Kiểm tra nhanh 10 câu</summary><ol>' + KIEM_TRA.map(function (c) { return '<li>' + esc(c.hoi) + ' → <b>' + esc(c.chon[c.dung]) + '</b></li>'; }).join('') + '</ol></details>' +
        '<button class="nut phu" onclick="window.print()">' + ic('print') + ' In đáp án</button>';
      $$('details', h).forEach(function (d) { d.open = true; });
    },
    'danh-gia': function (h) {
      h.innerHTML = '<p>Đánh giá thường xuyên bằng nhận xét theo Thông tư 27/2020/TT-BGDĐT: quan sát học sinh giải thích lựa chọn, kết quả lần đầu trong từng nhiệm vụ và sản phẩm thẻ tuyên truyền. Điểm và huy hiệu tự động chỉ là căn cứ tham khảo.</p>' +
        '<div class="cuon"><table class="bang-gv"><thead><tr><th>Tiêu chí</th><th>Hoàn thành tốt</th><th>Hoàn thành</th><th>Chưa hoàn thành</th></tr></thead><tbody>' +
        TIEU_CHI_DANH_GIA.map(function (r) { return '<tr>' + r.map(function (c, i) { return i ? '<td>' + esc(c) + '</td>' : '<th>' + esc(c) + '</th>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>' +
        '<h3 style="margin-top:16px">Minh chứng hiệu quả</h3><p>Cho học sinh làm <a href="#/kiem-tra">Kiểm tra nhanh 10 câu</a> trước và sau tiết học (hoặc phiếu giấy A/B trong hồ sơ), ghi số câu đúng của từng học sinh vào bảng tổng hợp để so sánh. Không dùng số liệu giả định.</p>';
    },
    'cai-dat': function (h) {
      var c = AmThanh.cai, coGiong = AmThanh.coGiongVi();
      h.innerHTML = '<div class="cai-dat">' +
        '<div class="dong"><div><b>Âm thanh</b><div class="nho">Bật/tắt toàn bộ giọng đọc và hiệu ứng (phím M).</div></div><label class="cong-tac"><input type="checkbox" id="cdBat" ' + (c.bat ? 'checked' : '') + '><span></span></label></div>' +
        '<div class="dong"><div><b>Giọng đọc lời thoại</b><div class="nho">' + (coGiong ? 'Giọng tiếng Việt của trình duyệt: ' + esc(AmThanh.tenGiong()) : 'Trình duyệt này chưa có giọng tiếng Việt: lời thoại chỉ hiện chữ. Dùng Microsoft Edge (có mạng) để nghe giọng đọc.') + '</div></div>' +
        '<select id="cdGiong"><option value="auto">Giọng tiếng Việt của trình duyệt</option><option value="off">Tắt giọng đọc (chỉ hiện chữ)</option></select></div>' +
        '<div class="dong"><div><b>Tốc độ đọc</b></div><select id="cdToc"><option value="0.85">Chậm</option><option value="1">Vừa</option><option value="1.15">Nhanh</option></select></div>' +
        '<div class="dong"><div><b>Tự đọc phản hồi, giải thích</b><div class="nho">Tắt khi cả lớp làm trên nhiều máy để phòng máy đỡ ồn.</div></div><label class="cong-tac"><input type="checkbox" id="cdGT" ' + (c.docGiaiThich ? 'checked' : '') + '><span></span></label></div>' +
        '<div class="dong"><div><b>Nhạc nền nhẹ</b><div class="nho">Nhạc tạo bằng mã, không có bản quyền bên thứ ba.</div></div><label class="cong-tac"><input type="checkbox" id="cdNhac" ' + (c.nhac ? 'checked' : '') + '><span></span></label></div>' +
        '<div class="dong"><div><b>Chữ lớn (trình chiếu)</b></div><label class="cong-tac"><input type="checkbox" id="cdChu" ' + (document.documentElement.classList.contains('chu-lon') ? 'checked' : '') + '><span></span></label></div>' +
        '<div class="dong"><div><b>Thử giọng</b></div><button class="nut phu nho-nut" id="cdThu">' + ic('soundOn') + ' Nghe Bibi</button></div>' +
        '<div class="dong"><div><b>Đặt lại hành trình</b><div class="nho">Xóa điểm, huy hiệu trên máy này để nhóm khác dùng.</div></div><button class="nut phu nho-nut" id="cdDatLai">' + ic('refresh') + ' Đặt lại</button></div></div>';
      $('#cdGiong').value = c.giong === 'off' ? 'off' : 'auto'; $('#cdToc').value = String(c.toc);
      $('#cdBat').addEventListener('change', function (e) { c.bat = e.target.checked; if (!c.bat) { AmThanh.dung(); AmThanh.batNhac(false); c.nhac = $('#cdNhac').checked; } else if (c.nhac) AmThanh.batNhac(true); luuCai(); capNhatThanh(); });
      $('#cdGiong').addEventListener('change', function (e) { c.giong = e.target.value; luuCai(); });
      $('#cdToc').addEventListener('change', function (e) { c.toc = parseFloat(e.target.value); luuCai(); });
      $('#cdGT').addEventListener('change', function (e) { c.docGiaiThich = e.target.checked; luuCai(); });
      $('#cdNhac').addEventListener('change', function (e) { AmThanh.batNhac(e.target.checked); luuCai(); });
      $('#cdChu').addEventListener('change', function (e) { document.documentElement.classList.toggle('chu-lon', e.target.checked); luuCai(); });
      $('#cdThu').addEventListener('click', function () { AmThanh.moKhoa(); AmThanh.doc(null, MO_DAU.thoai[0].loi, 'bibi').then(function (co) { if (!co) thongBao('Âm thanh hoặc giọng đọc đang tắt.'); }); if (!AmThanh.coGiongVi()) thongBao('Máy chưa có giọng tiếng Việt: lời thoại chỉ hiện chữ. Mở bằng Microsoft Edge (có mạng) để nghe giọng đọc.'); });
      $('#cdDatLai').addEventListener('click', datLai);
    },
    'qr': function (h) {
      // đang chạy trên mạng thật: lấy địa chỉ trang; chạy ngoại tuyến hoặc trên máy (localhost): dùng địa chỉ đã đăng trong data.js
      var trenMang = /^https?:/.test(location.protocol) && !/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
      var macDinh = trenMang ? location.href.split('#')[0] : (THONG_TIN.diaChiWeb || '');
      h.innerHTML = '<div class="qr-vung"><canvas id="cvQR" width="600" height="600" aria-label="Mã QR"></canvas><div>' +
        '<p>Dán địa chỉ trang web sau khi đăng lên mạng (GitHub Pages hoặc Google Sites) để tạo mã QR in lên poster. Mã QR được tạo ngay trên máy, không gửi dữ liệu đi đâu.</p>' +
        '<div class="truong"><label for="qrUrl">Địa chỉ trang web</label><input id="qrUrl" type="text" placeholder="https://..." value="' + esc(macDinh) + '"></div>' +
        '<div class="hang"><button class="nut" id="qrTao">' + ic('qr') + ' Tạo mã QR</button><button class="nut phu" id="qrTai" disabled>' + ic('download') + ' Tải mã QR (PNG)</button></div><p class="nho" id="qrTT" aria-live="polite"></p>' +
        '<p class="nho">Sau khi in, hãy quét thử bằng camera điện thoại để chắc chắn mã mở đúng trang.</p></div></div>' +
        '<h3 style="margin-top:20px">' + ic('print') + ' Poster trưng bày có mã QR</h3><p class="nho">Poster khổ dọc A4/A3 (2480 × 3508 điểm ảnh) giới thiệu học liệu; nếu đã nhập địa chỉ ở trên, mã QR được in sẵn trên poster.</p>' +
        '<div class="hang"><button class="nut" id="ptTao">' + ic('sparkle') + ' Tạo poster</button><button class="nut phu" id="ptTai" disabled>' + ic('download') + ' Tải poster (PNG)</button><button class="nut phu" id="ptIn" disabled>' + ic('print') + ' In poster</button></div>' +
        '<canvas id="cvPT" width="2480" height="3508" style="display:none;width:min(100%,520px);height:auto;margin-top:12px;border-radius:12px"></canvas>';
      var cv = $('#cvQR'), coQR = false;
      function tao() {
        var u = $('#qrUrl').value.trim();
        if (!u) { $('#qrTT').textContent = 'Hãy nhập địa chỉ trang web.'; coQR = false; return; }
        try { var kq = MaQR.veLenCanvas(cv, u, { kichThuoc: 600 }); $('#qrTT').textContent = 'Đã tạo mã QR (phiên bản ' + kq.phienBan + ', mức sửa lỗi M).'; $('#qrTai').disabled = false; coQR = true; }
        catch (e) { $('#qrTT').textContent = e.message; coQR = false; }
      }
      $('#qrTao').addEventListener('click', tao);
      $('#qrTai').addEventListener('click', function () { xuatAnh(cv, 'Ma_QR_Biet_doi_nhi.png'); });
      // Đổi địa chỉ thì mã QR cũ hết hiệu lực (tránh in/tải mã không khớp địa chỉ)
      $('#qrUrl').addEventListener('input', function () {
        if (!coQR) return; coQR = false; $('#qrTai').disabled = true;
        cv.getContext('2d').clearRect(0, 0, cv.width, cv.height);
        $('#qrTT').textContent = 'Địa chỉ đã thay đổi – bấm “Tạo mã QR” để tạo lại.';
      });
      var pt = $('#cvPT');
      $('#ptTao').addEventListener('click', function () {
        var u = $('#qrUrl').value.trim(); if (u) tao(); else coQR = false; // mã QR luôn theo địa chỉ đang nhập
        $('#ptTao').disabled = true;
        Promise.all(['nen', 'bibi', 'an', 'vinh', 'may-sach'].map(anhSticker)).then(function (a) {
          Ve.vePosterTrungBay(pt, { nen: a[0], nv: { bibi: a[1], an: a[2], vinh: a[3], may: a[4] }, qr: coQR ? cv : null, url: coQR ? u : '' });
          pt.style.display = 'block'; $('#ptTai').disabled = false; $('#ptIn').disabled = false; $('#ptTao').disabled = false;
        });
      });
      $('#ptTai').addEventListener('click', function () { xuatAnh(pt, 'Poster_trung_bay_Biet_doi_nhi.png'); });
      $('#ptIn').addEventListener('click', function () { inAnh(pt, 'Poster Biệt đội nhí'); });
      if (macDinh) tao();
    },
    'nguon': function (h) {
      h.innerHTML = '<h3>Nguồn tài nguyên và việc sử dụng AI</h3><div class="cuon"><table class="bang-gv"><thead><tr><th>Tài nguyên</th><th>Nguồn / cách tạo</th><th>Phạm vi sử dụng</th></tr></thead><tbody>' +
        '<tr><td>Nhân vật Robot Bibi, bạn An, bạn Vinh, Mây Nhiễu</td><td>Giáo viên thiết kế ý tưởng, mô tả; bộ nhân vật Chibi (16 tư thế) tạo bằng công cụ AI tạo ảnh (ChatGPT) theo lệnh của giáo viên, không logo, phù hiệu; cắt tư thế, nén ảnh bằng công cụ của học liệu.</td><td>Dùng cho học tập, giảng dạy, giới thiệu sản phẩm của nhà trường.</td></tr>' +
        '<tr><td>6 bối cảnh: Thành phố số, Bảo tàng sáng tạo, Kho báu bí mật, Thám tử AI, Cây cầu văn minh, Xưởng sáng tạo</td><td>Tạo bằng công cụ AI tạo ảnh (ChatGPT) theo mô tả của giáo viên.</td><td>Như trên.</td></tr>' +
        '<tr><td>Biểu tượng, khiên, huy hiệu, thẻ tuyên truyền, chứng nhận, mã QR</td><td>Vẽ bằng mã lập trình của học liệu.</td><td>Như trên.</td></tr>' +
        '<tr><td>Hiệu ứng âm thanh, nhạc nền</td><td>Tạo bằng mã (Web Audio), không dùng nhạc có bản quyền.</td><td>Như trên.</td></tr>' +
        '<tr><td>Giọng đọc</td><td>Giọng tiếng Việt có sẵn của trình duyệt (nếu máy có); học liệu không kèm tệp ghi âm, không dùng giọng thật của học sinh.</td><td>Như trên.</td></tr>' +
        '<tr><td>Nội dung bài học, câu hỏi, lời thoại</td><td>Giáo viên biên soạn trên cơ sở SGK Tin học 5 (Kết nối tri thức với cuộc sống), có AI hỗ trợ gợi ý; giáo viên kiểm duyệt.</td><td>Như trên.</td></tr>' +
        '<tr><td>Mã nguồn website (HTML, CSS, JavaScript)</td><td>Giáo viên xây dựng với sự hỗ trợ của AI lập trình; không dùng thư viện bên ngoài.</td><td>Như trên.</td></tr></tbody></table></div>' +
        '<p style="margin-top:14px"><b>Nguyên tắc dùng AI có trách nhiệm trong sản phẩm:</b> con người quyết định nội dung; mọi nội dung do AI hỗ trợ đều được giáo viên kiểm tra; không đưa dữ liệu học sinh vào công cụ AI; không mô phỏng người thật; không sử dụng hình ảnh, logo chính thức khi chưa được phép.</p>' +
        '<p class="nho">' + esc(THONG_TIN.tenSanPham) + ' • ' + esc(THONG_TIN.truong) + ' • Phiên bản ' + esc(THONG_TIN.phienBan) + '</p>';
    }
  };

  /* ---------- Toàn màn hình, phím tắt, khung nhúng ---------- */
  function toanManHinh() {
    var d = document, e = d.documentElement;
    if (d.fullscreenElement || d.webkitFullscreenElement) { (d.exitFullscreen || d.webkitExitFullscreen).call(d); return; }
    var f = e.requestFullscreen || e.webkitRequestFullscreen;
    if (!f) { thongBao('Trình duyệt không hỗ trợ toàn màn hình. Hãy nhấn F11.'); return; }
    try {
      var p = f.call(e);
      if (p && p.catch) p.catch(function () { thongBao(document.documentElement.classList.contains('nhung') ? 'Trong trang nhúng, hãy bấm “Mở cửa sổ riêng” rồi bật toàn màn hình.' : 'Trình duyệt chặn toàn màn hình. Hãy nhấn F11.'); });
    } catch (er) { thongBao('Hãy nhấn F11 để toàn màn hình.'); }
  }
  function batTatAm() { AmThanh.cai.bat = !AmThanh.cai.bat; if (!AmThanh.cai.bat) { AmThanh.dung(); AmThanh.batNhac(false); AmThanh.cai.nhac = !!CAI.nhac; } else if (AmThanh.cai.nhac) AmThanh.batNhac(true); luuCai(); capNhatThanh(); thongBao(AmThanh.cai.bat ? 'Đã bật âm thanh' : 'Đã tắt âm thanh', 1500); }

  function khoiTao() {
    var nhung = false; try { nhung = window.self !== window.top; } catch (e) { nhung = true; }
    if (nhung) document.documentElement.classList.add('nhung');
    $('#nutToan').addEventListener('click', toanManHinh);
    $('#nutAm').addEventListener('click', batTatAm);
    $('#moRieng').href = location.href.split('#')[0];
    document.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var t = e.target && e.target.tagName; if (/INPUT|TEXTAREA|SELECT/.test(t)) return;
      if ($('.hop-thoai')) return;
      var k = (e.key || '').toLowerCase();
      if (k === 'f') { toanManHinh(); } else if (k === 'm') { batTatAm(); } else if (k === 'h') { di('#/trang-chu'); } else if (k === 'b') { di('#/ban-do'); }
    });
    var moKhoa = function () { AmThanh.moKhoa(); if (AmThanh.cai.nhac) AmThanh.batNhac(true); document.removeEventListener('pointerdown', moKhoa); document.removeEventListener('keydown', moKhoa); };
    document.addEventListener('pointerdown', moKhoa); document.addEventListener('keydown', moKhoa);
    window.addEventListener('hashchange', dieuHuong);
    capNhatThanh();
    dieuHuong();
    // Ứng dụng ngoại tuyến khi đăng trên mạng (không áp dụng khi mở tệp trực tiếp)
    if (/^https?:$/.test(location.protocol)) {
      try { var l = document.createElement('link'); l.rel = 'manifest'; l.href = 'manifest.webmanifest'; document.head.appendChild(l); } catch (e) { }
      if ('serviceWorker' in navigator) { try { navigator.serviceWorker.register('sw.js').catch(function () { }); } catch (e) { } }
    }
  }

  window.BDN = { S: function () { return S; }, tongDiem: tongDiem, xongNV: xongNV, diemNV: diemNV, dsMuc: dsMuc, di: di, phien: function () { return phien; } };
  khoiTao();
})();
