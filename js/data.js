/* =====================================================================
   BIỆT ĐỘI NHÍ – LÀM CHỦ AI, AN TOÀN TRÊN KHÔNG GIAN SỐ
   Trường Tiểu học Trung Hưng – Tin học 5 (Kết nối tri thức với cuộc sống)
   Tệp nội dung: nhân vật, lời thoại, nhiệm vụ, câu hỏi, bí kíp, kiểm tra nhanh.
   Giáo viên có thể sửa nội dung trực tiếp trong tệp này (giữ nguyên cấu trúc).
   ===================================================================== */
'use strict';

var THONG_TIN = {
  tenSanPham: 'Biệt đội nhí – Làm chủ AI, an toàn trên không gian số',
  truong: 'Trường Tiểu học Trung Hưng',
  mon: 'Tin học 5',
  boSach: 'Kết nối tri thức với cuộc sống',
  baiHoc: 'Bài 5. Bản quyền nội dung thông tin',
  chuDe: 'Chủ đề 4. Đạo đức, pháp luật và văn hoá trong môi trường số (chủ đề D trong Chương trình môn Tin học 2018)',
  thoiLuong: '1 tiết – 35 phút',
  namHoc: '2026 – 2027',
  phienBan: '2.0 (28/11/2026)',
  khauHieu: 'Học thông minh – Sáng tạo có trách nhiệm – An toàn trong thế giới số',
  tongDiem: 200,
  // Địa chỉ đã đăng (GitHub Pages): Góc giáo viên dùng làm sẵn cho mã QR, poster khi mở bản ngoại tuyến
  diaChiWeb: 'https://tin-hoc-th-trung-hung.github.io/biet-doi-nhi/',
  // Dòng bản quyền: chân trang, chân giấy chứng nhận, chân poster
  banQuyen: 'Copyright © Nguyễn Thị Thu Hồng – Trường TH Trung Hưng'
};

/* Nhân vật: ảnh tại assets/nv/<ma>-<tu-the>.webp; thiếu tư thế thì dùng assets/nv/<ma>.webp */
var NHAN_VAT = {
  bibi: { ten: 'Robot Bibi', mau: '#2ee6ff', vaiTro: 'Trợ lý AI của thành phố số',
    tinhCach: 'Thông minh, vui vẻ – nhưng cũng có lúc nhầm, nên luôn nhờ các bạn kiểm chứng.',
    tuThe: ['chao', 'giaithich', 'suynghi', 'chucmung'], giong: { nu: true, pitch: 1.3, rate: 1.05 } },
  an: { ten: 'Bạn An', mau: '#ffc93c', vaiTro: 'Học sinh lớp 5',
    tinhCach: 'Cẩn thận, trung thực, luôn xin phép và ghi nguồn khi dùng sản phẩm của người khác.',
    tuThe: ['chao', 'giaithich', 'suynghi', 'chucmung'], giong: { nu: true, pitch: 1.15, rate: 1 } },
  vinh: { ten: 'Bạn Vinh', mau: '#60a5fa', vaiTro: 'Học sinh lớp 5',
    tinhCach: 'Ham khám phá công nghệ, đôi lúc vội vàng – nhưng biết nhận ra lỗi và sửa sai.',
    tuThe: ['chao', 'boiroi', 'thamtu', 'chucmung'], giong: { nu: false, pitch: 1.1, rate: 1.05 } },
  may: { ten: 'Mây Nhiễu', mau: '#a78bfa', vaiTro: 'Đám mây thông tin nhiễu',
    tinhCach: 'Tinh nghịch, hay rủ rê làm điều chưa đúng – cuối hành trình sẽ học được cách sửa sai.',
    tuThe: ['tinhnghich', 'boiroi', 'xinloi', 'sachnhieu'], giong: { nu: false, pitch: 1.45, rate: 1.1 } }
};

/* Lời thoại mở đầu (Khởi động – 4 phút) */
var MO_DAU = {
  bg: 'thanh-pho-so',
  thoai: [
    { id: 'kd-1', ai: 'bibi', tu: 'chao', loi: 'Xin chào các bạn nhỏ Trường Tiểu học Trung Hưng! Mình là Robot Bibi, người bảo vệ thành phố số.' },
    { id: 'kd-2', ai: 'may', tu: 'tinhnghich', loi: 'Hí hí! Ta là Mây Nhiễu đây! Ta vừa thổi vỡ chiếc khiên công dân số rồi nhé!' },
    { id: 'kd-3', ai: 'bibi', tu: 'suynghi', loi: 'Ôi không! Chiếc khiên đã vỡ thành năm mảnh. Có bạn lấy tranh của người khác mà không xin phép, có bạn chia sẻ thông tin riêng tư, lại có bạn tin ngay mọi điều AI nói.' },
    { id: 'kd-4', ai: 'an', tu: 'giaithich', loi: 'Chúng mình sẽ giúp Bibi! Mỗi nhiệm vụ hoàn thành sẽ tìm lại được một mảnh khiên.' },
    { id: 'kd-5', ai: 'vinh', tu: 'chao', loi: 'Biệt đội nhí sẵn sàng! Các bạn có muốn cùng tụi mình lên đường không?' }
  ],
  thaoLuan: 'Theo em, chỉ cần biết sử dụng máy tính đã đủ để trở thành một công dân số thông minh chưa? Vì sao?'
};

/* Năm nhiệm vụ. Loại trò chơi: dungsai | tracnghiem | phanloai | timloi | sapxep | denxanhdo | xuong */
var NHIEM_VU = [
  {
    id: 'm1', so: 1, ten: 'Bảo tàng sáng tạo', bg: 'bao-tang-sang-tao', icon: 'palette', mau: '#ffb84d', phut: 7, diem: 40,
    huyHieu: 'Nhà sáng tạo trung thực', manh: 'Mảnh ghép Bản quyền', giaTri: 'Trung thực', dan: 'an',
    mucTieu: 'Hiểu bản quyền nội dung thông tin; biết xin phép, ghi nguồn; không nhận sản phẩm của người khác là của mình.',
    thoai: [
      { id: 'm1-1', ai: 'an', tu: 'giaithich', loi: 'Đây là bức tranh “Quê em Trung Hưng” mình tự vẽ để dự thi đó!' },
      { id: 'm1-2', ai: 'vinh', tu: 'chao', loi: 'Tranh đẹp quá! Mình chụp lại, ghi tên mình rồi nộp luôn được không ta?' },
      { id: 'm1-3', ai: 'may', tu: 'tinhnghich', loi: 'Cứ lấy đi! Có trên mạng là của chung mà!' },
      { id: 'm1-4', ai: 'bibi', tu: 'giaithich', loi: 'Khoan đã! Mỗi bức tranh, bài viết, bài hát hay video đều có tác giả. Chúng ta cần tôn trọng công sức của tác giả.' }
    ],
    thaoLuan: 'Nếu em là An, em sẽ cảm thấy thế nào khi tranh của mình bị người khác ghi tên? Vinh nên làm gì?',
    tro: [
      { loai: 'dungsai', tieuDe: 'Ai là nhà sáng tạo trung thực?', huongDan: 'Đọc từng tình huống, chọn 👍 Đúng hoặc 👎 Chưa đúng.', diemMoi: 5,
        muc: [
          { id: 'a', noiDung: 'An tự vẽ một bức tranh và ghi tên mình là tác giả.', dung: true, giaiThich: 'An là người tạo ra bức tranh nên An là tác giả của bức tranh đó.' },
          { id: 'b', noiDung: 'Vinh sao chép bài văn của bạn rồi ghi tên mình để nộp.', dung: false, giaiThich: 'Nhận sản phẩm của người khác là của mình là không trung thực và vi phạm bản quyền của tác giả.' },
          { id: 'c', noiDung: 'Lan kiểm tra quyền sử dụng của hình ảnh, xin phép khi cần và ghi rõ nguồn khi dùng.', dung: true, giaiThich: 'Lan đã tôn trọng tác giả và sử dụng hình ảnh đúng cách.' },
          { id: 'd', noiDung: 'Nam nghĩ: hình ảnh nào có trên Internet cũng được dùng tùy ý.', dung: false, giaiThich: 'Nhiều hình ảnh trên Internet có bản quyền. Muốn dùng phải xem điều kiện sử dụng, xin phép khi cần và ghi nguồn.' }
        ] },
      { loai: 'tracnghiem', tieuDe: 'Chọn cách làm đúng', huongDan: 'Chọn một đáp án em cho là đúng nhất.', diemMoi: 10,
        cau: [
          { id: 'q1', hoi: 'Em tìm được một bức tranh đẹp trên Internet để đưa vào bài trình chiếu. Em nên làm gì?',
            chon: ['Sao chép và ghi tên mình là tác giả.', 'Kiểm tra quyền sử dụng, xin phép khi cần và ghi nguồn.', 'Dùng tùy ý vì hình ảnh đã có trên Internet.'], dung: 1,
            giaiThich: 'Hình ảnh trên Internet không mặc nhiên được dùng tự do. Em cần kiểm tra quyền sử dụng, xin phép khi cần và ghi nguồn.' },
          { id: 'q2', hoi: 'Em đưa một đoạn thơ của nhà thơ vào bài trình chiếu. Em ghi thế nào cho đúng?',
            chon: ['Không cần ghi gì.', 'Ghi tên mình vì mình đã gõ lại đoạn thơ.', 'Ghi tên tác giả và tên bài thơ (nguồn).'], dung: 2,
            giaiThich: 'Ghi rõ tên tác giả, tên tác phẩm là cách thể hiện sự tôn trọng bản quyền.' }
        ] }
    ],
    ghiNho: 'Sản phẩm số (văn bản, hình ảnh, âm nhạc, video…) là thành quả lao động của tác giả. Khi sử dụng: xác định nguồn gốc → kiểm tra quyền sử dụng → xin phép khi cần → ghi nguồn. Không nhận sản phẩm của người khác là của mình.',
    ketThuc: [
      { id: 'm1-k1', ai: 'vinh', tu: 'boiroi', loi: 'Mình hiểu rồi. Mình sẽ không ghi tên mình vào tranh của An nữa. Xin lỗi An nhé!' },
      { id: 'm1-k2', ai: 'an', tu: 'chucmung', loi: 'Không sao đâu Vinh! Nếu muốn dùng tranh của mình, bạn chỉ cần hỏi và ghi tên tác giả là được.' }
    ]
  },
  {
    id: 'm2', so: 2, ten: 'Kho báu bí mật', bg: 'kho-bau-bi-mat', icon: 'lock', mau: '#34d399', phut: 5, diem: 40,
    huyHieu: 'Người bảo vệ bí mật', manh: 'Mảnh ghép Quyền riêng tư', giaTri: 'An toàn', dan: 'vinh',
    mucTieu: 'Nhận diện thông tin cá nhân cần bảo vệ; không tùy tiện đưa dữ liệu riêng tư lên mạng hay vào công cụ AI.',
    thoai: [
      { id: 'm2-1', ai: 'vinh', tu: 'chao', loi: 'Mình muốn nhờ một công cụ AI làm thiệp chúc mừng sinh nhật bạn!' },
      { id: 'm2-2', ai: 'may', tu: 'tinhnghich', loi: 'Nhập hết vào đi! Họ tên, địa chỉ nhà, mật khẩu, cả ảnh của bạn nữa!' },
      { id: 'm2-3', ai: 'an', tu: 'suynghi', loi: 'Khoan đã Vinh! Có những thông tin phải giữ bí mật. Mà dùng AI thì cần có thầy cô hoặc bố mẹ hướng dẫn nữa.' },
      { id: 'm2-4', ai: 'bibi', tu: 'giaithich', loi: 'Các bạn hãy giúp Vinh phân loại: thông tin nào có thể dùng, thông tin nào cần bảo vệ?' }
    ],
    thaoLuan: 'Những thông tin nào về em và gia đình mà em không nên chia sẻ cho người lạ hay đưa lên mạng?',
    tro: [
      { loai: 'phanloai', tieuDe: 'Phân loại thông tin trước khi dùng AI', huongDan: 'Chọn một thẻ thông tin, rồi bấm vào hòm phù hợp. (Có thể kéo – thả thẻ.)', diemMoi: 5,
        nhom: [ { id: 'dung', ten: 'Có thể dùng', icon: 'check', mau: '#34d399' }, { id: 'baove', ten: 'Cần bảo vệ', icon: 'lock', mau: '#fb7185' } ],
        muc: [
          { id: 'a', noiDung: 'Mật khẩu tài khoản học tập', nhom: 'baove', giaiThich: 'Mật khẩu là bí mật, không cung cấp cho ai, kể cả công cụ AI.' },
          { id: 'b', noiDung: 'Địa chỉ nhà em', nhom: 'baove', giaiThich: 'Địa chỉ nhà có thể giúp người lạ tìm đến em.' },
          { id: 'c', noiDung: 'Chủ đề: bảo vệ môi trường', nhom: 'dung', giaiThich: 'Đây là chủ đề học tập chung, không chứa thông tin riêng tư.' },
          { id: 'd', noiDung: 'Số điện thoại của bố mẹ', nhom: 'baove', giaiThich: 'Số điện thoại là thông tin cá nhân của gia đình em.' },
          { id: 'e', noiDung: 'Ảnh riêng tư của bạn cùng lớp', nhom: 'baove', giaiThich: 'Hình ảnh của người khác chỉ được dùng khi người đó và bố mẹ bạn cho phép.' },
          { id: 'f', noiDung: 'Ý tưởng vẽ một chú robot nhặt rác', nhom: 'dung', giaiThich: 'Ý tưởng sáng tạo chung, không có dữ liệu cá nhân.' },
          { id: 'g', noiDung: 'Họ tên đầy đủ kèm ngày sinh', nhom: 'baove', giaiThich: 'Họ tên kèm ngày sinh có thể bị kẻ xấu dùng để giả mạo em.' },
          { id: 'h', noiDung: 'Câu hỏi: Vì sao lá cây có màu xanh?', nhom: 'dung', giaiThich: 'Câu hỏi kiến thức chung. Hỏi khi có thầy cô hướng dẫn và nhớ kiểm chứng câu trả lời.' }
        ] }
    ],
    ghiNho: 'Không chia sẻ mật khẩu, địa chỉ, số điện thoại, ảnh riêng tư, họ tên kèm ngày sinh lên mạng hay vào công cụ AI. Chỉ dùng AI khi có thầy cô, cha mẹ hướng dẫn. Gặp yêu cầu lạ – hỏi người lớn tin cậy.',
    ketThuc: [
      { id: 'm2-k1', ai: 'vinh', tu: 'chucmung', loi: 'Cảm ơn các bạn! Mình chỉ nhập chủ đề và ý tưởng thôi, thông tin riêng tư thì cất vào kho báu bí mật!' },
      { id: 'm2-k2', ai: 'may', tu: 'boiroi', loi: 'Hừm… kho báu bị khóa chặt rồi, ta không lấy được gì cả!' }
    ]
  },
  {
    id: 'm3', so: 3, ten: 'Thám tử AI', bg: 'tham-tu-ai', icon: 'search', mau: '#38bdf8', phut: 5, diem: 30,
    huyHieu: 'Thám tử thông thái', manh: 'Mảnh ghép Kiểm chứng thông tin', giaTri: 'Thông thái', dan: 'bibi',
    mucTieu: 'Biết AI có thể trả lời sai; biết kiểm chứng thông tin bằng nguồn đáng tin cậy trước khi sử dụng.',
    thoai: [
      { id: 'm3-1', ai: 'vinh', tu: 'thamtu', loi: 'Bibi ơi, cho mình hỏi: Chợ nổi Cái Răng ở đâu vậy?' },
      { id: 'm3-2', ai: 'bibi', tu: 'giaithich', loi: 'Câu trả lời của mình hiện trên màn hình đây! Các bạn đọc kỹ nhé.' },
      { id: 'm3-3', ai: 'may', tu: 'tinhnghich', loi: 'Hí hí! AI nói gì cũng đúng hết! Chép ngay vào bài đi!' },
      { id: 'm3-4', ai: 'an', tu: 'suynghi', loi: 'Hình như có chỗ chưa đúng… Thám tử nhí ơi, hãy tìm giúp mình!' }
    ],
    thaoLuan: 'Vì sao AI rất thông minh mà vẫn có thể trả lời sai? Khi đó em nên làm gì?',
    traLoiAI: 'Chợ nổi Cái Răng là một địa điểm du lịch nổi tiếng của thành phố Đà Nẵng.',
    tro: [
      { loai: 'timloi', tieuDe: 'Bước 1 – Tìm chỗ sai', huongDan: 'Bấm vào phần thông tin CHƯA ĐÚNG trong câu trả lời AI (mô phỏng) dưới đây.', diemMoi: 10,
        muc: [ { id: 'loi', manh: ['Chợ nổi Cái Răng', 'là một địa điểm du lịch nổi tiếng', 'của thành phố Đà Nẵng.'], sai: 2,
          giaiThich: 'Chợ nổi Cái Răng ở thành phố Cần Thơ – quê hương của chúng ta – không phải ở Đà Nẵng.' } ] },
      { loai: 'tracnghiem', tieuDe: 'Bước 2 – Em sẽ làm gì?', huongDan: 'Chọn cách xử lý đúng nhất.', diemMoi: 10,
        cau: [ { id: 'q1', hoi: 'AI trả lời “Chợ nổi Cái Răng ở Đà Nẵng”. Em sẽ làm gì?',
          chon: ['Tin ngay vì AI rất thông minh.', 'Sao chép câu trả lời và nộp bài.', 'Kiểm tra trong tài liệu đáng tin cậy hoặc hỏi thầy cô.'], dung: 2,
          giaiThich: 'AI có thể sai. Hãy đối chiếu với sách giáo khoa, tài liệu chính thống hoặc hỏi thầy cô trước khi dùng.' } ] },
      { loai: 'sapxep', tieuDe: 'Bước 3 – Quy tắc 3 bước của thám tử', huongDan: 'Bấm lần lượt các bước theo đúng thứ tự.', diemMoi: 10,
        muc: [ { id: 'quytac', buoc: ['Đọc kỹ thông tin', 'Kiểm tra bằng nguồn đáng tin cậy', 'Chỉ sử dụng khi đã xác minh'],
          giaiThich: 'Đọc kỹ → Kiểm tra bằng nguồn đáng tin cậy → Chỉ sử dụng khi đã xác minh.' } ] }
    ],
    ghiNho: 'AI có thể trả lời sai. Quy tắc 3 bước: Đọc kỹ thông tin → Kiểm tra bằng nguồn đáng tin cậy (sách giáo khoa, thầy cô, trang thông tin chính thống) → Chỉ sử dụng khi đã xác minh.',
    ketThuc: [
      { id: 'm3-k1', ai: 'may', tu: 'boiroi', loi: 'Ơ… bị thám tử nhí phát hiện rồi!' },
      { id: 'm3-k2', ai: 'bibi', tu: 'chucmung', loi: 'Cảm ơn các thám tử! Chợ nổi Cái Răng ở Cần Thơ. Mình sẽ cẩn thận hơn, các bạn cũng nhớ kiểm chứng nhé!' }
    ]
  },
  {
    id: 'm4', so: 4, ten: 'Cây cầu văn minh', bg: 'cay-cau-van-minh', icon: 'heart', mau: '#f472b6', phut: 4, diem: 40,
    huyHieu: 'Công dân số tử tế', manh: 'Mảnh ghép Văn minh số', giaTri: 'Tử tế', dan: 'may',
    mucTieu: 'Lựa chọn hành vi văn minh, tôn trọng quyền riêng tư và cảm xúc của người khác trong môi trường số.',
    thoai: [
      { id: 'm4-1', ai: 'may', tu: 'tinhnghich', loi: 'Muốn qua cầu à? Phải vượt qua thử thách Đèn xanh – Đèn đỏ của ta!' },
      { id: 'm4-2', ai: 'an', tu: 'giaithich', loi: 'Việc nên làm thì bật đèn xanh, việc không nên làm thì bật đèn đỏ. Mỗi lựa chọn đúng sẽ thắp sáng một nhịp cầu!' }
    ],
    thaoLuan: 'Ở lớp em cần cư xử lịch sự với bạn bè. Trên mạng, em có cần như vậy không? Vì sao?',
    tro: [
      { loai: 'denxanhdo', tieuDe: 'Đèn xanh – Đèn đỏ', huongDan: 'Đọc tình huống, chọn 🟢 Nên làm hoặc 🔴 Không nên làm.', diemMoi: 8,
        muc: [
          { id: 'a', noiDung: 'Tự ý mở thư điện tử riêng của bạn khi bạn quên đăng xuất.', nen: false, giaiThich: 'Không xem trộm thư, tin nhắn của người khác. Hãy nhắc bạn đăng xuất.' },
          { id: 'b', noiDung: 'Xin phép bạn trước khi đăng ảnh có mặt bạn lên mạng.', nen: true, giaiThich: 'Tôn trọng hình ảnh và quyền riêng tư của bạn bè.' },
          { id: 'c', noiDung: 'Dùng AI tạo giọng nói giả của bạn để trêu chọc.', nen: false, giaiThich: 'Giả mạo người khác có thể làm bạn bị tổn thương và gây hiểu lầm.' },
          { id: 'd', noiDung: 'Góp ý lịch sự khi bạn trả lời sai trong nhóm học tập.', nen: true, giaiThich: 'Lời nói tử tế giúp mọi người cùng tiến bộ.' },
          { id: 'e', noiDung: 'Sao chép tệp bài làm của bạn trên máy dùng chung khi chưa được đồng ý.', nen: false, giaiThich: 'Tệp của bạn là của bạn. Muốn dùng phải được bạn đồng ý.' }
        ] }
    ],
    ghiNho: 'Trên mạng cũng như ngoài đời: tôn trọng – trung thực – tử tế. Không xem trộm, không sao chép khi chưa được phép, không giả mạo, không chế giễu người khác.',
    ketThuc: [
      { id: 'm4-k1', ai: 'may', tu: 'xinloi', loi: 'Ta… ta xin lỗi. Ta sẽ học cách cư xử tử tế như các bạn.' },
      { id: 'm4-k2', ai: 'an', tu: 'chucmung', loi: 'Cây cầu văn minh đã sáng rực rồi! Cùng sang xưởng sáng tạo nào!' }
    ]
  },
  {
    id: 'm5', so: 5, ten: 'Xưởng sáng tạo tương lai', bg: 'xuong-sang-tao', icon: 'star', mau: '#facc15', phut: 7, diem: 50,
    huyHieu: 'Chủ nhân công nghệ', manh: 'Mảnh ghép Sáng tạo có trách nhiệm', giaTri: 'Sáng tạo', dan: 'bibi',
    mucTieu: 'Vận dụng kiến thức để tạo một sản phẩm số: tự viết thông điệp, dùng hình được phép, ghi nguồn, không chứa dữ liệu cá nhân.',
    thoai: [
      { id: 'm5-1', ai: 'bibi', tu: 'giaithich', loi: 'Chào mừng đến Xưởng sáng tạo! Mỗi nhóm hãy thiết kế một tấm thẻ tuyên truyền “Công dân số thông minh”.' },
      { id: 'm5-2', ai: 'vinh', tu: 'chao', loi: 'Nhóm mình sẽ tự viết thông điệp, dùng hình được phép và ghi nguồn đầy đủ!' }
    ],
    thaoLuan: 'Một sản phẩm số tốt cần những điều gì? (Gợi ý: nội dung, hình ảnh, nguồn, an toàn)',
    tro: [ { loai: 'xuong', tieuDe: 'Thiết kế thẻ tuyên truyền', diemMoi: 50 } ],
    ghiNho: 'Sáng tạo có trách nhiệm: tự viết bằng lời của mình, dùng hình ảnh được phép, ghi nguồn đầy đủ, nội dung chính xác – tích cực, không chứa thông tin cá nhân.',
    ketThuc: [
      { id: 'm5-k1', ai: 'bibi', tu: 'chucmung', loi: 'Tấm thẻ thật tuyệt! Các bạn đã là những nhà sáng tạo có trách nhiệm.' }
    ]
  }
];

/* Xưởng sáng tạo: gợi ý, tiêu chí tự kiểm tra */
var XUONG = {
  goiYTieuDe: ['EM LÀ CÔNG DÂN SỐ THÔNG MINH', 'DÙNG AI THÔNG MINH – AN TOÀN', 'TÔN TRỌNG BẢN QUYỀN', 'NGHĨ KỸ TRƯỚC KHI CHIA SẺ'],
  goiYThongDiep: [
    'Hỏi trước khi dùng – Ghi nguồn khi chia sẻ.',
    'Giữ kín mật khẩu, địa chỉ và số điện thoại.',
    'AI có thể sai – em kiểm chứng trước khi dùng.',
    'Lời nói tử tế trên mạng làm mọi người vui hơn.'
  ],
  tieuChi: [
    'Thông điệp do nhóm em tự viết hoặc tự sửa bằng lời của mình.',
    'Hình nhân vật thuộc học liệu, được phép dùng cho học tập.',
    'Thẻ có ghi nguồn hình ảnh ở chân thẻ.',
    'Không có họ tên đầy đủ, số điện thoại, địa chỉ hay ảnh riêng tư.',
    'Nội dung chính xác, lịch sự, tích cực.'
  ],
  mau: [
    { id: 'xanh', ten: 'Xanh công nghệ', a: '#0b2a63', b: '#1d8fd8', c: '#9df3ff' },
    { id: 'la', ten: 'Xanh lá', a: '#063d31', b: '#13a37f', c: '#c9fde3' },
    { id: 'tim', ten: 'Tím sáng tạo', a: '#2e1065', b: '#8b5cf6', c: '#ead9ff' },
    { id: 'cam', ten: 'Cam năng động', a: '#7c2d12', b: '#f59e0b', c: '#fff1c2' }
  ],
  bieuTuong: [ { id: 'shield', ten: 'Chiếc khiên' }, { id: 'lock', ten: 'Ổ khóa' }, { id: 'search', ten: 'Kính lúp' }, { id: 'bulb', ten: 'Bóng đèn' }, { id: 'heart', ten: 'Trái tim' } ]
};

/* Phản hồi chung của nhân vật */
var PHAN_HOI = {
  dung: ['Chính xác! Giỏi quá!', 'Đúng rồi! Tuyệt vời!', 'Rất chính xác!', 'Xuất sắc!'],
  sai: ['Chưa đúng rồi, mình cùng xem lại nhé!', 'Gần đúng rồi, thử lại nào!', 'Chưa chính xác. Đọc kỹ gợi ý rồi thử lại nhé!']
};

/* Kết thúc hành trình */
var KET_THUC = [
  { id: 'kt-1', ai: 'bibi', tu: 'chucmung', loi: 'Tuyệt vời! Nhờ những quyết định thông minh của các bạn, chiếc khiên công dân số đã được khôi phục!' },
  { id: 'kt-2', ai: 'may', tu: 'sachnhieu', loi: 'Ta đã sạch nhiễu rồi! Từ nay ta chỉ mang đến thông tin đúng và tử tế thôi!' },
  { id: 'kt-3', ai: 'an', tu: 'chucmung', loi: 'Người giỏi công nghệ là người dùng công nghệ an toàn, trung thực và có trách nhiệm.' },
  { id: 'kt-4', ai: 'vinh', tu: 'chucmung', loi: 'Cảm ơn các công dân số thông minh của Trường Tiểu học Trung Hưng!' }
];

/* Bí kíp công dân số – kiến thức trọng tâm */
var BI_KIP = [
  { icon: 'book', ten: 'Sản phẩm số và tác giả', noiDung: 'Văn bản, hình ảnh, âm thanh, video… do con người tạo ra là sản phẩm số. Người tạo ra sản phẩm là tác giả.', nv: 'an' },
  { icon: 'palette', ten: 'Bản quyền', noiDung: 'Tác giả có quyền đối với sản phẩm của mình. Muốn dùng sản phẩm của người khác: kiểm tra quyền sử dụng, xin phép khi cần và ghi nguồn.', nv: 'an' },
  { icon: 'eye', ten: 'Quyền riêng tư', noiDung: 'Không xem trộm thư, tin nhắn của người khác. Không sao chép tệp của bạn khi chưa được đồng ý.', nv: 'vinh' },
  { icon: 'lock', ten: 'Thông tin cá nhân', noiDung: 'Mật khẩu, địa chỉ, số điện thoại, ảnh riêng tư, họ tên kèm ngày sinh… cần được giữ an toàn.', nv: 'vinh' },
  { icon: 'search', ten: 'AI có thể sai', noiDung: 'Đọc kỹ → Kiểm tra bằng nguồn đáng tin cậy → Chỉ dùng khi đã xác minh. Dùng AI khi có thầy cô, cha mẹ hướng dẫn.', nv: 'bibi' },
  { icon: 'heart', ten: 'Ứng xử văn minh', noiDung: 'Tôn trọng, trung thực, tử tế. Không giả mạo, không chế giễu, không lan truyền tin chưa kiểm chứng.', nv: 'may' },
  { icon: 'star', ten: 'Sáng tạo có trách nhiệm', noiDung: 'Tự làm bằng ý tưởng của mình, dùng tài nguyên được phép, ghi nguồn, nội dung chính xác và an toàn.', nv: 'bibi' }
];

/* Kiểm tra nhanh 10 câu (dùng trước và sau bài học) */
var KIEM_TRA = [
  { hoi: 'Người tự vẽ một bức tranh được gọi là gì của bức tranh đó?', chon: ['Tác giả', 'Người xem', 'Người chia sẻ'], dung: 0, giaiThich: 'Người tạo ra sản phẩm là tác giả.' },
  { hoi: 'Có được lấy bài làm của bạn rồi ghi tên mình không?', chon: ['Được, nếu bạn không biết', 'Không được', 'Được, nếu bài đó hay'], dung: 1, giaiThich: 'Không nhận sản phẩm của người khác là của mình.' },
  { hoi: 'Trước khi dùng hình ảnh trên Internet, em cần làm gì?', chon: ['Tải về và dùng ngay', 'Đổi tên tệp là xong', 'Kiểm tra quyền sử dụng, xin phép khi cần và ghi nguồn'], dung: 2, giaiThich: 'Hình ảnh trên Internet có thể có bản quyền.' },
  { hoi: 'Có được tự ý xem thư riêng của bạn không?', chon: ['Không được', 'Được, nếu bạn quên đăng xuất', 'Được, nếu chỉ xem một chút'], dung: 0, giaiThich: 'Tôn trọng quyền riêng tư của bạn.' },
  { hoi: 'Có nên nhập mật khẩu của mình vào công cụ AI không?', chon: ['Có, để AI nhớ giúp', 'Không', 'Có, nếu AI hỏi'], dung: 1, giaiThich: 'Mật khẩu phải được giữ bí mật.' },
  { hoi: 'AI có luôn trả lời chính xác không?', chon: ['Luôn chính xác', 'Chỉ sai khi máy hỏng', 'Không, AI có thể trả lời sai'], dung: 2, giaiThich: 'AI có thể sai, cần kiểm chứng.' },
  { hoi: 'Khi AI trả lời khác với sách giáo khoa, em nên làm gì?', chon: ['Kiểm chứng bằng nguồn đáng tin cậy và hỏi thầy cô', 'Tin ngay câu trả lời của AI', 'Bỏ qua, không cần quan tâm'], dung: 0, giaiThich: 'Đối chiếu nguồn đáng tin cậy, hỏi thầy cô.' },
  { hoi: 'Có được tự ý đưa ảnh của bạn lên công cụ AI không?', chon: ['Được, vì ảnh đẹp', 'Không, phải được bạn và người lớn cho phép', 'Được, nếu không ai biết'], dung: 1, giaiThich: 'Hình ảnh của người khác cần được cho phép.' },
  { hoi: 'Có nên dùng AI tạo thông tin giả về bạn bè để trêu đùa không?', chon: ['Có, cho vui', 'Có, nếu bạn không biết', 'Không, vì có thể làm bạn tổn thương và gây hiểu lầm'], dung: 2, giaiThich: 'Không giả mạo, không trêu chọc gây tổn thương.' },
  { hoi: 'Khi tạo một sản phẩm số, em cần chú ý điều gì?', chon: ['Chính xác, trung thực, an toàn và ghi nguồn', 'Càng nhiều hiệu ứng càng tốt', 'Chép thật nhanh từ mạng'], dung: 0, giaiThich: 'Sản phẩm số cần chính xác, trung thực, an toàn, ghi nguồn.' }
];

/* Góc giáo viên – tiến trình 35 phút */
var TIEN_TRINH = [
  { hd: 'Khởi động: Lời cầu cứu từ thành phố số', phut: 4, gv: 'Trình chiếu lời thoại mở đầu; nêu câu hỏi thảo luận.', hs: 'Nghe, quan sát, chia sẻ ý kiến.', link: '#/khoi-dong' },
  { hd: 'Nhiệm vụ 1: Bảo tàng sáng tạo', phut: 7, gv: 'Tổ chức thảo luận tình huống tranh của An; điều khiển trò chơi Đúng – Chưa đúng.', hs: 'Thảo luận nhóm đôi, chọn đáp án, giải thích.', link: '#/nhiem-vu/m1' },
  { hd: 'Nhiệm vụ 2: Kho báu bí mật', phut: 5, gv: 'Hướng dẫn phân loại thông tin; nhấn mạnh dùng AI cần người lớn hướng dẫn.', hs: 'Phân loại 8 thẻ thông tin vào hai hòm.', link: '#/nhiem-vu/m2' },
  { hd: 'Nhiệm vụ 3: Thám tử AI', phut: 5, gv: 'Đưa câu trả lời AI mô phỏng; hướng dẫn quy tắc 3 bước kiểm chứng.', hs: 'Tìm chỗ sai, chọn cách xử lý, sắp xếp quy tắc.', link: '#/nhiem-vu/m3' },
  { hd: 'Nhiệm vụ 4: Cây cầu văn minh', phut: 4, gv: 'Tổ chức trò chơi Đèn xanh – Đèn đỏ (có thể cho cả lớp giơ thẻ).', hs: 'Chọn Nên làm / Không nên làm, giải thích.', link: '#/nhiem-vu/m4' },
  { hd: 'Nhiệm vụ 5: Xưởng sáng tạo tương lai', phut: 7, gv: 'Giao nhiệm vụ thiết kế thẻ tuyên truyền theo nhóm; mời nhóm trình bày.', hs: 'Viết thông điệp, chọn hình, tự kiểm tra 5 tiêu chí, xuất ảnh PNG.', link: '#/nhiem-vu/m5' },
  { hd: 'Tổng kết, đánh giá, trao huy hiệu', phut: 3, gv: 'Chốt 5 điều ghi nhớ; nhận xét; trao chứng nhận.', hs: 'Tự đánh giá, nhận huy hiệu, nêu điều đã học.', link: '#/ket-qua' }
];

var TIEU_CHI_DANH_GIA = [
  ['Nhận biết bản quyền', 'Giải thích và xử lý đúng tình huống', 'Nhận biết được hành vi đúng, sai', 'Cần hướng dẫn thêm'],
  ['Bảo vệ dữ liệu cá nhân', 'Chủ động nhận diện dữ liệu riêng tư', 'Biết bảo vệ thông tin cơ bản', 'Chưa phân biệt được'],
  ['Sử dụng AI', 'Biết kiểm chứng và giải thích', 'Biết AI có thể sai', 'Tin ngay thông tin do AI cung cấp'],
  ['Ứng xử số', 'Chủ động lựa chọn hành vi văn minh', 'Nhận biết hành vi phù hợp', 'Cần nhắc nhở'],
  ['Sáng tạo số', 'Sản phẩm sáng tạo, đúng yêu cầu', 'Hoàn thành sản phẩm cơ bản', 'Chưa hoàn thành']
];
