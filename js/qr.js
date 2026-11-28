/* Tạo mã QR ngoại tuyến (chuẩn ISO/IEC 18004: chế độ byte UTF-8, mức sửa lỗi M, phiên bản 1–15).
   Viết riêng cho học liệu; không gửi dữ liệu ra ngoài. Dùng: MaQR.taoMaTran('https://...') -> mảng 2 chiều true/false. */
'use strict';

var MaQR = (function () {
  // Bảng cho mức M (chỉ số = phiên bản): số mã sửa lỗi mỗi khối và số khối
  var EC_MOI_KHOI = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24];
  var SO_KHOI = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10];
  var MUC_M = 0; // bit định dạng của mức M

  function soModuleDuLieu(v) {
    var r = (16 * v + 128) * v + 64;
    if (v >= 2) {
      var na = Math.floor(v / 7) + 2;
      r -= (25 * na - 10) * na - 55;
      if (v >= 7) r -= 36;
    }
    return r;
  }
  function soMaDuLieu(v) { return Math.floor(soModuleDuLieu(v) / 8) - EC_MOI_KHOI[v] * SO_KHOI[v]; }

  // Trường Galois GF(256), đa thức 0x11D
  function nhanGF(x, y) {
    var z = 0;
    for (var i = 7; i >= 0; i--) {
      z = (z << 1) ^ ((z >>> 7) * 0x11D);
      z ^= ((y >>> i) & 1) * x;
    }
    return z & 0xFF;
  }
  function daThucSinh(bac) {
    var kq = []; for (var i = 0; i < bac - 1; i++) kq.push(0); kq.push(1);
    var goc = 1;
    for (var i2 = 0; i2 < bac; i2++) {
      for (var j = 0; j < kq.length; j++) {
        kq[j] = nhanGF(kq[j], goc);
        if (j + 1 < kq.length) kq[j] ^= kq[j + 1];
      }
      goc = nhanGF(goc, 0x02);
    }
    return kq;
  }
  function phanDu(duLieu, sinh) {
    var kq = sinh.map(function () { return 0; });
    duLieu.forEach(function (b) {
      var f = b ^ kq.shift(); kq.push(0);
      sinh.forEach(function (c, i) { kq[i] ^= nhanGF(c, f); });
    });
    return kq;
  }

  function maUTF8(s) {
    var b = [], t = unescape(encodeURIComponent(s));
    for (var i = 0; i < t.length; i++) b.push(t.charCodeAt(i));
    return b;
  }

  function taoMaTran(chu) {
    var bytes = maUTF8(chu);
    var v = 1;
    for (; v <= 15; v++) {
      var bitDem = v <= 9 ? 8 : 16;
      if (4 + bitDem + bytes.length * 8 <= soMaDuLieu(v) * 8) break;
    }
    if (v > 15) throw new Error('Đường dẫn quá dài để tạo mã QR.');
    // dãy bit dữ liệu
    var bits = [];
    function them(gt, n) { for (var i = n - 1; i >= 0; i--) bits.push((gt >>> i) & 1); }
    them(4, 4); them(bytes.length, v <= 9 ? 8 : 16);
    bytes.forEach(function (b) { them(b, 8); });
    var dungLuong = soMaDuLieu(v) * 8;
    them(0, Math.min(4, dungLuong - bits.length));
    them(0, (8 - bits.length % 8) % 8);
    for (var pad = 0xEC; bits.length < dungLuong; pad ^= 0xEC ^ 0x11) them(pad, 8);
    var duLieu = [];
    for (var i = 0; i < bits.length; i += 8) { var x = 0; for (var k = 0; k < 8; k++) x = (x << 1) | bits[i + k]; duLieu.push(x); }
    // chia khối + mã sửa lỗi + xen kẽ
    var soKhoi = SO_KHOI[v], ec = EC_MOI_KHOI[v], tongMa = Math.floor(soModuleDuLieu(v) / 8);
    var soKhoiNgan = soKhoi - tongMa % soKhoi, daiKhoiNgan = Math.floor(tongMa / soKhoi);
    var sinh = daThucSinh(ec), khoi = [], vt = 0;
    for (var b2 = 0; b2 < soKhoi; b2++) {
      var dai = daiKhoiNgan - ec + (b2 < soKhoiNgan ? 0 : 1);
      var khoiDL = duLieu.slice(vt, vt + dai); vt += dai;
      var e = phanDu(khoiDL, sinh);
      if (b2 < soKhoiNgan) khoiDL.push(-1); // chỗ trống để xen kẽ thẳng hàng
      khoi.push(khoiDL.concat(e));
    }
    var cuoi = [];
    for (var c = 0; c < khoi[0].length; c++) khoi.forEach(function (kb) { if (kb[c] !== -1) cuoi.push(kb[c]); });
    // ma trận
    var n = v * 4 + 17, M = [], CN = [];
    for (var y = 0; y < n; y++) { M.push(new Array(n).fill(false)); CN.push(new Array(n).fill(false)); }
    function dat(x, y, den) { M[y][x] = den; CN[y][x] = true; }
    for (var t = 0; t < n; t++) { dat(6, t, t % 2 === 0); dat(t, 6, t % 2 === 0); }
    function timViTri(x0, y0) {
      for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) {
        var d = Math.max(Math.abs(dx), Math.abs(dy)), xx = x0 + dx, yy = y0 + dy;
        if (xx >= 0 && xx < n && yy >= 0 && yy < n) dat(xx, yy, d !== 2 && d !== 4);
      }
    }
    timViTri(3, 3); timViTri(n - 4, 3); timViTri(3, n - 4);
    // mẫu căn chỉnh
    var can = [];
    if (v > 1) {
      var na = Math.floor(v / 7) + 2, buoc = Math.ceil((v * 4 + 4) / (na * 2 - 2)) * 2;
      can = [6];
      for (var p = n - 7; can.length < na; p -= buoc) can.splice(1, 0, p);
    }
    can.forEach(function (a, i1) {
      can.forEach(function (b, j1) {
        if ((i1 === 0 && j1 === 0) || (i1 === 0 && j1 === can.length - 1) || (i1 === can.length - 1 && j1 === 0)) return;
        for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) dat(a + dx, b + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
      });
    });
    // chỗ dành cho thông tin định dạng / phiên bản
    veDinhDang(0);
    if (v >= 7) {
      var r = v; for (var q = 0; q < 12; q++) r = (r << 1) ^ ((r >>> 11) * 0x1F25);
      var bv = (v << 12) | r;
      for (var q2 = 0; q2 < 18; q2++) {
        var bit = ((bv >>> q2) & 1) !== 0, aa = n - 11 + q2 % 3, bb = Math.floor(q2 / 3);
        dat(aa, bb, bit); dat(bb, aa, bit);
      }
    }
    function veDinhDang(mask) {
      var d = (MUC_M << 3) | mask, r2 = d;
      for (var q = 0; q < 10; q++) r2 = (r2 << 1) ^ ((r2 >>> 9) * 0x537);
      var bitsDD = ((d << 10) | r2) ^ 0x5412;
      function b(i) { return ((bitsDD >>> i) & 1) !== 0; }
      for (var i = 0; i <= 5; i++) dat(8, i, b(i));
      dat(8, 7, b(6)); dat(8, 8, b(7)); dat(7, 8, b(8));
      for (var i3 = 9; i3 < 15; i3++) dat(14 - i3, 8, b(i3));
      for (var i4 = 0; i4 < 8; i4++) dat(n - 1 - i4, 8, b(i4));
      for (var i5 = 8; i5 < 15; i5++) dat(8, n - 15 + i5, b(i5));
      dat(8, n - 8, true);
    }
    // đặt dữ liệu theo đường zíc zắc
    var idx = 0;
    for (var phai = n - 1; phai >= 1; phai -= 2) {
      if (phai === 6) phai = 5;
      for (var dong = 0; dong < n; dong++) {
        for (var j2 = 0; j2 < 2; j2++) {
          var xx = phai - j2, len = ((phai + 1) & 2) === 0, yy = len ? n - 1 - dong : dong;
          if (!CN[yy][xx] && idx < cuoi.length * 8) {
            M[yy][xx] = ((cuoi[idx >>> 3] >>> (7 - (idx & 7))) & 1) !== 0;
            idx++;
          }
        }
      }
    }
    // chọn mặt nạ có điểm phạt thấp nhất
    function apMat(mask) {
      for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) {
        if (CN[y][x]) continue;
        var dao;
        switch (mask) {
          case 0: dao = (x + y) % 2 === 0; break;
          case 1: dao = y % 2 === 0; break;
          case 2: dao = x % 3 === 0; break;
          case 3: dao = (x + y) % 3 === 0; break;
          case 4: dao = (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0; break;
          case 5: dao = x * y % 2 + x * y % 3 === 0; break;
          case 6: dao = (x * y % 2 + x * y % 3) % 2 === 0; break;
          default: dao = ((x + y) % 2 + x * y % 3) % 2 === 0;
        }
        if (dao) M[y][x] = !M[y][x];
      }
    }
    function diemPhat() {
      var s = 0, x, y;
      for (y = 0; y < n; y++) { var chay = 1; for (x = 1; x < n; x++) { if (M[y][x] === M[y][x - 1]) { chay++; if (chay === 5) s += 3; else if (chay > 5) s++; } else chay = 1; } }
      for (x = 0; x < n; x++) { var chay2 = 1; for (y = 1; y < n; y++) { if (M[y][x] === M[y - 1][x]) { chay2++; if (chay2 === 5) s += 3; else if (chay2 > 5) s++; } else chay2 = 1; } }
      for (y = 0; y < n - 1; y++) for (x = 0; x < n - 1; x++) { var c0 = M[y][x]; if (c0 === M[y][x + 1] && c0 === M[y + 1][x] && c0 === M[y + 1][x + 1]) s += 3; }
      var mau1 = [true, false, true, true, true, false, true, false, false, false, false], mau2 = mau1.slice().reverse();
      function khop(get, len) { for (var i = 0; i + 11 <= len; i++) { var a = true, b = true; for (var k = 0; k < 11; k++) { var vv = get(i + k); if (vv !== mau1[k]) a = false; if (vv !== mau2[k]) b = false; } if (a) s += 40; if (b) s += 40; } }
      for (y = 0; y < n; y++) khop(function (i) { return M[y][i]; }, n);
      for (x = 0; x < n; x++) khop(function (i) { return M[i][x]; }, n);
      var den = 0; for (y = 0; y < n; y++) for (x = 0; x < n; x++) if (M[y][x]) den++;
      var tong = n * n, kk = Math.ceil(Math.abs(den * 20 - tong * 10) / tong) - 1;
      s += Math.max(0, kk) * 10;
      return s;
    }
    var tot = 0, diemTot = Infinity;
    for (var mk = 0; mk < 8; mk++) {
      apMat(mk); veDinhDang(mk);
      var dp = diemPhat();
      if (dp < diemTot) { diemTot = dp; tot = mk; }
      apMat(mk);
    }
    apMat(tot); veDinhDang(tot);
    return { maTran: M, phienBan: v, mat: tot };
  }

  function veLenCanvas(cv, chu, opt) {
    opt = opt || {};
    var kq = taoMaTran(chu), M = kq.maTran, n = M.length, le = opt.le == null ? 4 : opt.le;
    var o = opt.o || Math.max(4, Math.floor((opt.kichThuoc || 512) / (n + le * 2)));
    cv.width = cv.height = (n + le * 2) * o;
    var g = cv.getContext('2d');
    g.fillStyle = opt.nen || '#fff'; g.fillRect(0, 0, cv.width, cv.height);
    g.fillStyle = opt.mau || '#000';
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (M[y][x]) g.fillRect((x + le) * o, (y + le) * o, o, o);
    return kq;
  }

  return { taoMaTran: taoMaTran, veLenCanvas: veLenCanvas };
})();
