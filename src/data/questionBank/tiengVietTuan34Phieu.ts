import { Question } from '../../types/curriculum';

// =========================================================================
// NGỮ LIỆU ĐỌC HIỂU — BỘ PHIẾU LUYỆN TẬP MỞ RỘNG – NÂNG CAO TUẦN 34
// Chủ điểm: Vì một thế giới bình yên (5 phiếu: Thứ Hai – Thứ Sáu)
// =========================================================================

const PASSAGE_T34_T2_B1_PUNCT = `ĐOẠN VĂN CẦN ĐIỀN DẤU CÂU (Dấu gạch ngang –)
“Qua biên giới Việt [1] Lào, chúng ta được đặt chân tới một đất nước có nhiều thắng cảnh độc đáo:
[2] Cố đô Luông Pha Bang cổ kính và yên bình.
[3] Cánh đồng Chum với hơn hai nghìn chiếc chum bằng đá đủ hình dạng, kích thước.
[4] Hồ thuỷ điện Nậm Ngừm thơ mộng bởi sự hoà hợp của trời nước cùng vô số hòn đảo lớn nhỏ.” (Theo Tiến Dũng)`;

const PASSAGE_T34_T2_B1_FILLED = `ĐOẠN VĂN “QUA BIÊN GIỚI VIỆT – LÀO” (Theo Tiến Dũng)
“Qua biên giới Việt – Lào, chúng ta được đặt chân tới một đất nước có nhiều thắng cảnh độc đáo:
– Cố đô Luông Pha Bang cổ kính và yên bình.
– Cánh đồng Chum với hơn hai nghìn chiếc chum bằng đá đủ hình dạng, kích thước.
– Hồ thuỷ điện Nậm Ngừm thơ mộng bởi sự hoà hợp của trời nước cùng vô số hòn đảo lớn nhỏ.”`;

const PASSAGE_T34_T3_NGAYHOI = `BA KHỔ THƠ TRÍCH TỪ BÀI “NGÀY HỘI” (Định Hải – SGK tr. 131)
“Như trăm sông dồn biển
Bầu bạn tụ về đây
Thế giới thu nhỏ lại
Trong khu trại hè này.

Tung lên, bồ câu trắng
Nào, các bạn da đen
Cùng da vàng, da đỏ
Bàn tay ơi, tung lên!

Bàn tay ơi, tung lên!
Cả một trời chim trắng
Cả một trời ánh nắng
Cả một trời cao xanh.”`;

const PASSAGE_T34_T3_B2B_PUNCT = `ĐOẠN VĂN CẦN ĐIỀN DẤU HAI CHẤM (:) HOẶC DẤU GẠCH NGANG (–)
Bài đọc “Lễ hội ở Nhật Bản” đã đưa chúng ta đến với những lễ hội độc đáo [1] [2] Lễ hội Hoa anh đào; [3] Lễ hội Búp bê; [4] Tết Thiếu nhi.`;

const PASSAGE_T34_T3_NHANHOA_BLANK = `ĐOẠN VĂN SỬ DỤNG BIỆN PHÁP NHÂN HOÁ (Từ và câu NC 4, tr. 129)
Kho từ ngữ cho sẵn: lắng nghe, thì thào, náo nức

“Đêm xuống thật nhanh. Làng quê chìm vào giấc ngủ êm ả. Những giọt sương nằm nghiêng nghiêng trên phiến lá, (1) ............... tiếng đêm thì thầm. Sương nghe tiếng (2) ............... của chị gió. Sương nghe tiếng của mầm xanh (3) ............... cựa mình chờ nắng mai.”`;

const PASSAGE_T34_T4_UOCMO = `VĂN BẢN “CHẮP CÁNH ƯỚC MƠ” (Chinh phục Tiếng Việt 4, tr. 49–50)
Hà Nội, ngày 26 tháng 8 năm 2018
“Hương thân mến! Tớ thấy vui buồn lẫn lộn khi nhận được thư của cậu. Vui vì cậu vẫn mạnh khoẻ và làm quen với nhiều bạn mới. Buồn vì hai chúng mình học hai trường khác nhau. Hôm nay, tớ muốn kể cho cậu nghe về ước mơ của tớ. Tớ muốn trở thành hoạ sĩ cực kì! Ước mơ này chợt hiện lên khi tớ được đi xem một cuộc triển lãm tranh vào buổi chiều đầy nắng. Trong buổi triển lãm đó, tớ được nhìn thấy các bức tranh vẽ theo cảm xúc khác nhau như: vui, buồn, lo lắng, tựa như muốn khuyên bảo mọi người những gì nên làm và không nên làm. Vậy nên tối hôm đó, tớ bỗng mơ mình là một hoạ sĩ thực thụ. Tớ quyết tâm chăm chỉ học hành để ước mơ trở thành hiện thực. Chúc cậu luôn mạnh khoẻ và chăm chỉ học hành! Bạn thân của cậu: Nguyễn Lan Chi.”`;

const PASSAGE_T34_T5_GIAYMOI_MAU = `VĂN BẢN “MẪU GIẤY MỜI” (SGK tr. 132)
GIẤY MỜI THAM DỰ BUỔI THI KỂ CHUYỆN SÁNG TẠO
Thân mời: Bạn Ngô Minh Loan, lớp trưởng lớp 4B
Đến dự buổi thi Kể chuyện sáng tạo của lớp 4A
– Thời gian: 15 giờ 30 phút, thứ Năm, ngày 11 tháng 4 năm 2024
– Địa điểm: Phòng học lớp 4A
Rất vui được đón tiếp bạn!
Thay mặt tập thể lớp 4A – Lớp trưởng: Vũ Mạnh Hoàn`;

const PASSAGE_T34_T5_GIAYMOI_BLANK = `VĂN BẢN “GIẤY MỜI THAM DỰ BUỔI THI HÙNG BIỆN TIẾNG VIỆT” (Vở TLV 4, tr. 59)
Kho từ ngữ cho sẵn: 4A, 4B, Phòng học lớp 4A, Nguyễn Minh Anh, 14 giờ 30 phút

GIẤY MỜI THAM DỰ BUỔI THI HÙNG BIỆN TIẾNG VIỆT
Thân mời: Bạn (1) ..............., lớp trưởng lớp (2) ...............
Đến dự buổi thi Hùng biện tiếng Việt của lớp (3) ............... – Thời gian: (4) ..............., thứ Sáu, ngày 10 tháng 5 năm 2024. – Địa điểm: (5) ............... Rất vui được đón tiếp bạn!`;

const PASSAGE_T34_T6_DEBAI = `ĐỀ BÀI & TIÊU CHÍ TỰ ĐỌC SOÁT THƯ ĐIỆN TỬ / GIẤY MỜI (Phiếu Thứ Sáu)
Chọn 1 trong 2 đề bài:
• Đề 1: Viết thư điện tử cho một người bạn ở xa mà em lâu ngày chưa gặp.
• Đề 2: Viết giấy mời mời một bạn lớp bên tới dự buổi thi Hùng biện tiếng Việt (hoặc Ngày hội đọc sách) do lớp em tổ chức.

Tiêu chí tự đọc soát & chỉnh sửa bài viết (Bài 3):
[ ] Đủ các phần của thư điện tử (Đến, Chủ đề, Lời xưng hô, Nội dung, Kí tên) hoặc đủ 7 mục của giấy mời.
[ ] Nội dung rõ ràng, chân thành (hoặc lịch sự, đầy đủ thời gian, địa điểm, sự kiện).
[ ] Đúng địa chỉ email, tệp đính kèm (nếu có); sử dụng đúng dấu câu đã ôn và không sai chính tả.`;

export const TIENG_VIET_TUAN34_PHIEU_QUESTIONS: Question[] = [
  // =========================================================================
  // TUẦN 34 · THỨ HAI (tv_hk2_t34_t2) — Luyện tập tổng hợp về dấu câu
  // =========================================================================
  {
    id: 'tv_t34_t2_b1a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan34',
    lessonId: 'tv_hk2_t34_t2',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T34_T2_B1_PUNCT,
    prompt: 'Điền dấu câu thích hợp trực tiếp vào 4 ô trống [1]–[4] trong đoạn văn dưới đây:',
    expression: '',
    points: 2,
    steps: [
      { id: 'p1', label: 'Ô trống [1]', placeholder: '[1]', acceptedAnswers: ['–', '-'], displayAnswer: '–', points: 0.5 },
      { id: 'p2', label: 'Ô trống [2]', placeholder: '[2]', acceptedAnswers: ['–', '-'], displayAnswer: '–', points: 0.5 },
      { id: 'p3', label: 'Ô trống [3]', placeholder: '[3]', acceptedAnswers: ['–', '-'], displayAnswer: '–', points: 0.5 },
      { id: 'p4', label: 'Ô trống [4]', placeholder: '[4]', acceptedAnswers: ['–', '-'], displayAnswer: '–', points: 0.5 },
    ],
    hints: {
      step1: 'Ô [1] nối hai nước trong liên danh “Việt – Lào” → dùng dấu gạch ngang (–).',
      step2: 'Các ô [2], [3], [4] đứng đầu 3 dòng liệt kê các thắng cảnh của nước Lào → dùng dấu gạch ngang (–).',
      step3: 'Cả 4 ô trống đều điền dấu gạch ngang (–).',
    },
    rubricGuide: 'Điền chính xác dấu gạch ngang (–) vào cả 4 ô trống (mỗi ô 0,5 điểm).',
  },
  {
    id: 'tv_t34_t2_b1b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan34',
    lessonId: 'tv_hk2_t34_t2',
    examIds: [],
    type: 'multi_part_choice',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T34_T2_B1_FILLED,
    prompt: 'Đọc đoạn văn ở khung trên và xác định 2 tác dụng ĐÚNG của dấu gạch ngang (–) được dùng trong đoạn văn:',
    trueLabel: 'Tác dụng đúng',
    falseLabel: 'Không có trong đoạn',
    points: 2,
    statements: [
      {
        id: 'td_a',
        label: 'A',
        text: 'Đánh dấu chỗ bắt đầu lời nói của nhân vật',
        isTrue: false,
        points: 0.5,
        explanation: 'Đoạn văn không có lời đối thoại của nhân vật nào.',
      },
      {
        id: 'td_b',
        label: 'B',
        text: 'Đánh dấu các ý liệt kê',
        isTrue: true,
        points: 0.5,
        explanation:
          'Đúng — các dấu gạch ngang ở đầu 3 dòng liệt kê 3 thắng cảnh nổi tiếng của nước Lào (Cố đô Luông Pha Bang, Cánh đồng Chum, Hồ thuỷ điện Nậm Ngừm).',
      },
      {
        id: 'td_c',
        label: 'C',
        text: 'Đánh dấu phần chú thích trong câu',
        isTrue: false,
        points: 0.5,
        explanation: 'Đoạn văn không dùng cặp dấu gạch ngang để xen phần chú thích.',
      },
      {
        id: 'td_d',
        label: 'D',
        text: 'Nối các từ ngữ trong một liên danh',
        isTrue: true,
        points: 0.5,
        explanation: 'Đúng — dấu gạch ngang nối hai từ ngữ trong liên danh “Việt – Lào”.',
      },
    ],
    hints: {
      step1: 'Xem lại vai trò của dấu gạch ngang ở “Việt – Lào” (liên danh) và ở đầu 3 dòng thắng cảnh (liệt kê).',
      step2: 'Đoạn văn không có lời nói nhân vật và không có phần chú thích.',
      step3: 'Hai tác dụng đúng là B và D.',
    },
    rubricGuide: 'Xác định chính xác cả 4 nhận định (mỗi ý 0,5 điểm).',
  },
  {
    id: 'tv_t34_t2_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan34',
    lessonId: 'tv_hk2_t34_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Đặt dấu ngoặc kép (“...”) hoặc dấu ngoặc đơn (...) vào vị trí thích hợp trong các đoạn văn dưới đây:
a) Nàng Bạch Tuyết và bảy chú lùn là phim hoạt hình nổi tiếng của Oan Đi-xni. Phim được chuyển thể từ câu chuyện Nàng Bạch Tuyết trong tập Truyện cổ Grim. (Theo Liên Vũ)
b) Trần Văn Cẩn 1910 – 1994 là một trong những hoạ sĩ tài năng bậc nhất Việt Nam. Ông sáng tác bức tranh Em Thuý 1943 dựa trên nguyên mẫu cô cháu gái đáng yêu của mình. Bức tranh đã được chuyên gia người Ô-xtrây-li-a phục chế năm 2004. (Theo Nguyễn Hoàng Anh)`,
    points: 2,
    minWords: 28,
    placeholder: 'Viết lại từng đoạn a) và b) đã đặt đúng dấu ngoặc kép (“...”) và dấu ngoặc đơn (...)',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Đặt dấu ngoặc kép cho tên 3 tác phẩm: “Nàng Bạch Tuyết và bảy chú lùn”, “Nàng Bạch Tuyết”, “Truyện cổ Grim”',
        keywords: ['“Nàng Bạch Tuyết và bảy chú lùn”', '“Nàng Bạch Tuyết”', '“Truyện cổ Grim”', '"Nàng Bạch Tuyết và bảy chú lùn"', '"Truyện cổ Grim"'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          '“Nàng Bạch Tuyết và bảy chú lùn” là phim hoạt hình nổi tiếng của Oan Đi-xni. Phim được chuyển thể từ câu chuyện “Nàng Bạch Tuyết” trong tập “Truyện cổ Grim”.',
      },
      {
        id: 'c2',
        label: 'Ý b) Đặt dấu ngoặc đơn cho (1910 – 1994), (1943) và dấu ngoặc kép cho tên bức tranh “Em Thuý”',
        keywords: ['(1910 – 1994)', '(1910 - 1994)', '“Em Thuý”', '"Em Thuý"', '“Em Thúy”', '(1943)'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Trần Văn Cẩn (1910 – 1994) là một trong những hoạ sĩ tài năng bậc nhất Việt Nam. Ông sáng tác bức tranh “Em Thuý” (1943) dựa trên nguyên mẫu cô cháu gái đáng yêu của mình.',
      },
    ],
    modelAnswer: `a) “Nàng Bạch Tuyết và bảy chú lùn” là phim hoạt hình nổi tiếng của Oan Đi-xni. Phim được chuyển thể từ câu chuyện “Nàng Bạch Tuyết” trong tập “Truyện cổ Grim”.
b) Trần Văn Cẩn (1910 – 1994) là một trong những hoạ sĩ tài năng bậc nhất Việt Nam. Ông sáng tác bức tranh “Em Thuý” (1943) dựa trên nguyên mẫu cô cháu gái đáng yêu của mình. Bức tranh đã được chuyên gia người Ô-xtrây-li-a phục chế năm 2004.`,
    hints: {
      step1: 'Tên phim, tên câu chuyện, tên tập truyện, tên bức tranh đặt trong dấu ngoặc kép (“...”).',
      step2: 'Năm sinh – năm mất (1910 – 1994) và năm sáng tác (1943) bổ sung thông tin đặt trong dấu ngoặc đơn (...).',
      step3: 'Dùng nút chép câu mẫu rồi thêm trực tiếp các cặp dấu câu cho thật chính xác.',
    },
    rubricGuide: 'Đặt đúng toàn bộ dấu ngoặc kép và dấu ngoặc đơn ở cả hai đoạn (mỗi đoạn 1 điểm).',
  },
  {
    id: 'tv_t34_t2_b3a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan34',
    lessonId: 'tv_hk2_t34_t2',
    examIds: [],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    prompt: 'Nối mỗi câu ở cột trái với đúng tác dụng của dấu câu tương ứng ở cột phải:',
    instruction: 'Chọn từng câu văn ở cột trái rồi nối với đúng tác dụng dấu câu ở cột phải.',
    leftColumnTitle: 'Câu văn có dấu câu',
    rightColumnTitle: 'Tác dụng của dấu câu',
    points: 1.5,
    pairs: [
      { id: 'dc1', leftText: 'a) Bác Hồ (lúc nhỏ tên là Nguyễn Sinh Cung) quê ở làng Sen.', rightText: 'Dấu ngoặc đơn đánh dấu phần chú thích.' },
      { id: 'dc2', leftText: 'b) Lan rất thích đọc truyện “Thần đồng đất Việt”.', rightText: 'Dấu ngoặc kép đánh dấu tên tác phẩm.' },
      { id: 'dc3', leftText: 'c) Ưu điểm của đèn LED: – Tiết kiệm điện. – Ánh sáng cân đối.', rightText: 'Dấu gạch ngang đánh dấu các ý liệt kê.' },
    ],
    rightOrder: ['dc3', 'dc1', 'dc2'],
    hints: {
      step1: 'Câu a có dấu ngoặc đơn (...) chú thích tên lúc nhỏ của Bác Hồ.',
      step2: 'Câu b có dấu ngoặc kép (“...”) bao quanh tên bộ truyện “Thần đồng đất Việt”.',
      step3: 'Câu c có dấu gạch ngang (–) liệt kê ưu điểm của đèn LED.',
    },
    rubricGuide: 'Nối chính xác cả 3 cặp câu và tác dụng dấu câu (mỗi cặp 0,5 điểm).',
  },
  {
    id: 'tv_t34_t2_b3b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan34',
    lessonId: 'tv_hk2_t34_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Đặt 2 câu vận dụng các dấu câu đã ôn tập:
a) Đặt 1 câu có dấu gạch ngang (–) đánh dấu các ý liệt kê.
b) Đặt 1 câu có dấu ngoặc kép (“...”) hoặc dấu ngoặc đơn (...).`,
    points: 2,
    minWords: 16,
    placeholder: 'Viết câu vận dụng cho từng ý a) và b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Đặt câu có dấu hai chấm (:) kết hợp dấu gạch ngang (–) đánh dấu rõ các ý liệt kê',
        keywords: [':', '–', '-'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Vườn nhà bà có nhiều loài hoa: – Hoa hồng nhung; – Hoa cúc vàng.',
      },
      {
        id: 'c2',
        label: 'Ý b) Đặt câu sử dụng đúng dấu ngoặc kép (“...”) cho tên tác phẩm/lời trích hoặc dấu ngoặc đơn (...) chú thích',
        keywords: ['“', '”', '"', '(', ')'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Em rất thích đọc truyện “Dế Mèn phiêu lưu kí” (của nhà văn Tô Hoài).',
      },
    ],
    modelAnswer: `a) Vườn nhà bà em trồng nhiều loài hoa đẹp:
– Hoa hồng nhung rực rỡ;
– Hoa cúc vàng tươi.
b) Em rất thích đọc truyện “Dế Mèn phiêu lưu kí” (của nhà văn Tô Hoài).`,
    hints: {
      step1: 'Ý a: Dùng dấu hai chấm (:) trước khi liệt kê 2–3 ý bằng dấu gạch ngang (–).',
      step2: 'Ý b: Giới thiệu một cuốn sách em yêu thích (tên sách trong ngoặc kép) và chú thích tác giả trong ngoặc đơn.',
      step3: 'Kiểm tra viết hoa danh từ riêng và dấu chấm kết câu.',
    },
    rubricGuide: 'Đặt đúng và rõ ràng cả 2 câu theo đúng yêu cầu dấu câu (mỗi câu 1 điểm).',
  },

  // =========================================================================
  // TUẦN 34 · THỨ BA (tv_hk2_t34_t3) — Đọc hiểu “Ngày hội” – “Lễ hội ở Nhật Bản” & Nhân hoá
  // =========================================================================
  {
    id: 'tv_t34_t3_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan34',
    lessonId: 'tv_hk2_t34_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T34_T3_NGAYHOI,
    prompt: `Đọc 3 khổ thơ trích từ bài “Ngày hội” ở khung trên và thực hiện yêu cầu:
a) Tìm các tính từ chỉ màu sắc trong đoạn thơ trên và đặt 1 câu với 1 tính từ vừa tìm được.
b) Tìm câu thơ có sử dụng biện pháp nhân hoá và nêu tác dụng của biện pháp nhân hoá trong câu thơ đó.`,
    points: 2,
    minWords: 24,
    placeholder: 'Trả lời đầy đủ hai ý a) và b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Tìm đủ các tính từ chỉ màu sắc (trắng, đen, vàng, đỏ, xanh) và đặt được 1 câu hoàn chỉnh',
        keywords: ['trắng', 'đen', 'vàng', 'đỏ', 'xanh'],
        minMatches: 4,
        points: 1,
        sampleDetail: 'Tính từ chỉ màu sắc: trắng, đen, vàng, đỏ, xanh. Đặt câu: Đàn chim bồ câu trắng bay lượn trên bầu trời cao xanh.',
      },
      {
        id: 'c2',
        label: 'Ý b) Tìm đúng câu thơ nhân hoá (“Bàn tay ơi, tung lên!” hoặc “Tung lên, bồ câu trắng”) và nêu tác dụng gợi niềm vui, sự hào hứng, khát vọng hoà bình',
        keywords: ['bàn tay ơi', 'bồ câu trắng', 'gọi', 'thân thiết', 'niềm vui', 'hào hứng', 'hoà bình'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Câu thơ nhân hoá: “Bàn tay ơi, tung lên!” – gọi bàn tay như người bạn thân thiết, thể hiện niềm vui, sự hào hứng và khát vọng hoà bình.',
      },
    ],
    modelAnswer: `a) Các tính từ chỉ màu sắc trong đoạn thơ: trắng, đen, vàng, đỏ, xanh.
Đặt câu: Đàn chim bồ câu trắng tung cánh bay lượn trên bầu trời cao xanh.
b) Câu thơ sử dụng biện pháp nhân hoá: “Bàn tay ơi, tung lên!” (hoặc “Tung lên, bồ câu trắng”). Tác dụng: Trò chuyện, gọi bàn tay/chim bồ câu như người bạn thân thiết, làm nổi bật niềm vui rộn ràng, sự hào hứng và khát vọng hoà bình của thiếu nhi toàn thế giới.`,
    hints: {
      step1: 'Lướt khổ 2 và khổ 3 để nhặt đủ 5 màu sắc: trắng, đen, vàng, đỏ, xanh.',
      step2: 'Tìm câu thơ có tiếng gọi thân mật “ơi” như trò chuyện với con người.',
      step3: 'Nêu rõ cảm xúc vui tươi, đoàn kết, yêu hoà bình mà biện pháp nhân hoá đem lại.',
    },
    rubricGuide: 'Ý a tìm đúng 5 tính từ màu sắc và đặt câu hay (1đ); ý b chỉ đúng câu thơ nhân hoá và nêu tác dụng (1đ).',
  },
  {
    id: 'tv_t34_t3_b2a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan34',
    lessonId: 'tv_hk2_t34_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Ôn tập bài đọc “Lễ hội ở Nhật Bản” (SGK tr. 128): So sánh Lễ hội Búp bê (03/3) và Tết Thiếu nhi (05/5) ở Nhật Bản — mỗi lễ hội dành cho ai và có hoạt động đặc trưng nào?',
    points: 2,
    minWords: 24,
    placeholder: 'So sánh rõ đối tượng và hoạt động đặc trưng của hai lễ hội ở Nhật Bản...',
    criteria: [
      {
        id: 'c1',
        label: 'Nêu đúng Lễ hội Búp bê (03/3) dành cho bé gái: trưng bày búp bê Hi-na, ăn cơm đậu đỏ, bánh hi-si-mô-chi, cầu may mắn và sức khoẻ',
        keywords: ['bé gái', 'búp bê', 'hi-na', 'cơm đậu đỏ', 'hi-si-mô-chi', 'may mắn'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Lễ hội Búp bê (03/3) dành cho bé gái: trưng bày búp bê Hi-na, ăn cơm đậu đỏ, bánh hi-si-mô-chi để cầu may mắn và sức khoẻ.',
      },
      {
        id: 'c2',
        label: 'Nêu đúng Tết Thiếu nhi (05/5) dành cho bé trai: treo cờ hình cá chép nhiều màu trên nóc nhà, ước mong sức khoẻ và thành công',
        keywords: ['bé trai', 'cờ', 'cá chép', 'nóc nhà', 'sức khoẻ', 'thành công'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Tết Thiếu nhi (05/5) dành cho bé trai: treo cờ hình cá chép nhiều màu trên nóc nhà, ước mong sức khoẻ và thành công.',
      },
    ],
    modelAnswer: `- Lễ hội Búp bê (ngày 03/3) dành cho các bé gái: gia đình trưng bày bộ búp bê Hi-na, thưởng thức cơm đậu đỏ và bánh hi-si-mô-chi để cầu mong sự may mắn, sức khoẻ.
- Tết Thiếu nhi (ngày 05/5) dành cho các bé trai: các gia đình treo cờ hình cá chép nhiều màu sắc trên nóc nhà với ước mong con trai mạnh khoẻ, kiên cường và thành công.`,
    hints: {
      step1: 'Lễ hội Búp bê (03/3) gắn với bé gái và bộ búp bê Hi-na.',
      step2: 'Tết Thiếu nhi (05/5) gắn với bé trai và cờ cá chép nhiều màu trên nóc nhà.',
      step3: 'Nêu thêm ý nghĩa cầu chúc sức khoẻ, may mắn, thành công của mỗi lễ hội.',
    },
    rubricGuide: 'So sánh đầy đủ đối tượng và hoạt động đặc trưng của cả hai lễ hội (mỗi lễ hội 1 điểm).',
  },
  {
    id: 'tv_t34_t3_b2b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan34',
    lessonId: 'tv_hk2_t34_t3',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T34_T3_B2B_PUNCT,
    prompt: 'Điền dấu hai chấm (:) hoặc dấu gạch ngang (–) trực tiếp vào 4 ô trống [1]–[4] trong đoạn văn dưới đây:',
    expression: '',
    points: 2,
    steps: [
      { id: 'lh1', label: 'Ô trống [1]', placeholder: '[1]', acceptedAnswers: [':'], displayAnswer: ':', points: 0.5 },
      { id: 'lh2', label: 'Ô trống [2]', placeholder: '[2]', acceptedAnswers: ['–', '-'], displayAnswer: '–', points: 0.5 },
      { id: 'lh3', label: 'Ô trống [3]', placeholder: '[3]', acceptedAnswers: ['–', '-'], displayAnswer: '–', points: 0.5 },
      { id: 'lh4', label: 'Ô trống [4]', placeholder: '[4]', acceptedAnswers: ['–', '-'], displayAnswer: '–', points: 0.5 },
    ],
    hints: {
      step1: 'Ô [1] đứng ngay trước phần liệt kê các lễ hội độc đáo → dùng dấu hai chấm (:).',
      step2: 'Các ô [2], [3], [4] đứng trước tên từng lễ hội được liệt kê → dùng dấu gạch ngang (–).',
      step3: 'Thứ tự điền: [:] – [–] – [–] – [–].',
    },
    rubricGuide: 'Điền chính xác dấu hai chấm và dấu gạch ngang vào cả 4 ô trống (mỗi ô 0,5 điểm).',
  },
  {
    id: 'tv_t34_t3_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan34',
    lessonId: 'tv_hk2_t34_t3',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T34_T3_NHANHOA_BLANK,
    prompt:
      'Chọn từ ngữ thích hợp từ kho từ cho sẵn điền vào 3 chỗ trống (1)–(3) để hoàn thiện đoạn văn sử dụng biện pháp nhân hoá:',
    expression: '',
    points: 1.5,
    steps: [
      { id: 'nh1', label: 'Ô trống (1)', placeholder: 'Chọn từ (1)', acceptedAnswers: ['lắng nghe'], displayAnswer: 'lắng nghe', points: 0.5 },
      { id: 'nh2', label: 'Ô trống (2)', placeholder: 'Chọn từ (2)', acceptedAnswers: ['thì thào'], displayAnswer: 'thì thào', points: 0.5 },
      { id: 'nh3', label: 'Ô trống (3)', placeholder: 'Chọn từ (3)', acceptedAnswers: ['náo nức'], displayAnswer: 'náo nức', points: 0.5 },
    ],
    hints: {
      step1: 'Giọt sương “lắng nghe” tiếng đêm thì thầm.',
      step2: 'Tiếng “thì thào” của chị gió.',
      step3: 'Mầm xanh “náo nức” cựa mình chờ nắng mai.',
    },
    rubricGuide: 'Điền đúng cả 3 từ nhân hoá vào đoạn văn (mỗi chỗ 0,5 điểm).',
  },

  // =========================================================================
  // TUẦN 34 · THỨ TƯ (tv_hk2_t34_t4) — Đọc hiểu “Chắp cánh ước mơ” & Ngữ pháp
  // =========================================================================
  {
    id: 'tv_t34_t4_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan34',
    lessonId: 'tv_hk2_t34_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T34_T4_UOCMO,
    prompt: `Đọc bức thư “Chắp cánh ước mơ” ở khung trên và trả lời các câu hỏi:
a) Ước mơ của Lan Chi là gì và ước mơ ấy xuất hiện trong hoàn cảnh nào?
b) Theo em, Lan Chi sẽ làm gì để đạt được ước mơ ấy? Em có suy nghĩ gì về ước mơ của bạn?
c) Bức thư trên gồm mấy phần chính? Ghi lại nội dung phần đầu thư và phần cuối thư.`,
    points: 3,
    minWords: 36,
    placeholder: 'Trả lời lần lượt các ý a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Nêu đúng ước mơ trở thành hoạ sĩ và hoàn cảnh (khi đi xem cuộc triển lãm tranh vào buổi chiều đầy nắng)',
        keywords: ['hoạ sĩ', 'họa sĩ', 'triển lãm tranh', 'buổi chiều đầy nắng'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Lan Chi mơ ước trở thành hoạ sĩ; ước mơ xuất hiện khi bạn đi xem một cuộc triển lãm tranh vào buổi chiều đầy nắng.',
      },
      {
        id: 'c2',
        label: 'Ý b) Nêu việc làm (quyết tâm chăm chỉ học hành, rèn luyện vẽ) và nhận xét tích cực về ước mơ đẹp, giàu ý nghĩa',
        keywords: ['chăm chỉ', 'học hành', 'rèn luyện', 'vẽ', 'đẹp', 'ý nghĩa', 'thông điệp'],
        minMatches: 3,
        points: 1,
        sampleDetail:
          'Lan Chi sẽ quyết tâm chăm chỉ học hành và rèn luyện vẽ; đó là ước mơ rất đẹp vì những bức tranh có thể truyền thông điệp tốt đẹp cho mọi người.',
      },
      {
        id: 'c3',
        label: 'Ý c) Nêu đủ bố cục 3 phần và trích đúng Đầu thư (Hà Nội, ngày 26/8/2018; Hương thân mến!) cùng Cuối thư (Chúc cậu...; Bạn thân của cậu: Nguyễn Lan Chi)',
        keywords: ['3 phần', 'hà nội', 'hương thân mến', 'chúc cậu', 'nguyễn lan chi'],
        minMatches: 3,
        points: 1,
        sampleDetail:
          'Bố cục 3 phần: Đầu thư (Hà Nội, ngày 26 tháng 8 năm 2018; Hương thân mến!), Nội dung chính, Cuối thư (Chúc cậu luôn mạnh khoẻ và chăm chỉ học hành! Bạn thân của cậu: Nguyễn Lan Chi.).',
      },
    ],
    modelAnswer: `a) Lan Chi mơ ước trở thành hoạ sĩ. Ước mơ ấy chợt hiện lên khi bạn được đi xem một cuộc triển lãm tranh vào buổi chiều đầy nắng.
b) Để đạt được ước mơ, Lan Chi sẽ quyết tâm chăm chỉ học hành và rèn luyện vẽ mỗi ngày. Em thấy ước mơ của bạn thật đẹp và ý nghĩa vì những bức tranh giàu cảm xúc có thể nhắn gửi nhiều bài học tốt đẹp cho mọi người.
c) Bức thư gồm 3 phần chính (Đầu thư – Nội dung chính – Cuối thư):
- Phần đầu thư: Địa điểm, thời gian (“Hà Nội, ngày 26 tháng 8 năm 2018”) và lời xưng hô (“Hương thân mến!”).
- Phần cuối thư: Lời chúc (“Chúc cậu luôn mạnh khoẻ và chăm chỉ học hành!”) và chữ kí (“Bạn thân của cậu: Nguyễn Lan Chi.”).`,
    hints: {
      step1: 'Đọc câu 5–6 của bức thư để trả lời ý a.',
      step2: 'Đọc câu gần cuối (“Tớ quyết tâm...”) để trả lời ý b và nêu cảm nhận của riêng em.',
      step3: 'Nhớ cấu trúc bức thư 3 phần: Đầu thư – Nội dung chính – Cuối thư.',
    },
    rubricGuide: 'Trả lời chính xác, đầy đủ cả 3 câu hỏi đọc hiểu (mỗi ý 1 điểm).',
  },
  {
    id: 'tv_t34_t4_b2a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan34',
    lessonId: 'tv_hk2_t34_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Xác định Trạng ngữ (TN) và dùng dấu gạch chéo (/) tách Chủ ngữ – Vị ngữ của câu sau: “Vào buổi chiều đầy nắng, tớ được đi xem một cuộc triển lãm tranh.”',
    points: 2,
    minWords: 10,
    placeholder: 'Chạm chọn từ làm Trạng ngữ và chạm khoảng trống giữa CN / VN...',
    criteria: [
      {
        id: 'c1',
        label: 'Xác định đúng Trạng ngữ chỉ thời gian: “Vào buổi chiều đầy nắng”',
        keywords: ['vào buổi chiều đầy nắng', 'tn'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Vào buổi chiều đầy nắng (TN)',
      },
      {
        id: 'c2',
        label: 'Tách đúng Chủ ngữ “tớ” / Vị ngữ “được đi xem một cuộc triển lãm tranh.”',
        keywords: ['tớ / được đi xem', 'tớ'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'tớ / được đi xem một cuộc triển lãm tranh.',
      },
    ],
    modelAnswer: 'Vào buổi chiều đầy nắng (TN), tớ / được đi xem một cuộc triển lãm tranh.',
    hints: {
      step1: 'Cụm từ trước dấu phẩy chỉ thời gian (“Vào buổi chiều đầy nắng”) là Trạng ngữ.',
      step2: 'Đặt câu hỏi: Ai được đi xem một cuộc triển lãm tranh? → Chủ ngữ là “tớ”.',
      step3: 'Đặt dấu gạch chéo (/) ngay sau “tớ”.',
    },
    rubricGuide: 'Chọn đúng Trạng ngữ (1đ) và tách đúng Chủ ngữ / Vị ngữ (1đ).',
  },
  {
    id: 'tv_t34_t4_b2b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan34',
    lessonId: 'tv_hk2_t34_t4',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T34_T4_UOCMO,
    prompt: 'Xếp 6 từ trích từ bài đọc “Chắp cánh ước mơ” ở khung trên vào đúng 3 nhóm Từ loại (Danh từ, Động từ, Tính từ):',
    instruction: 'Kéo hoặc chạm chọn từng từ vào đúng nhóm từ loại.',
    points: 3,
    items: [
      { id: 'um1', label: 'hoạ sĩ' },
      { id: 'um2', label: 'bức tranh' },
      { id: 'um3', label: 'thức giấc' },
      { id: 'um4', label: 'vẽ lên' },
      { id: 'um5', label: 'mạnh khoẻ' },
      { id: 'um6', label: 'chăm chỉ' },
    ],
    zones: [
      {
        id: 'danh_tu',
        label: 'Danh từ',
        description: 'Từ chỉ người, sự vật',
        acceptedItemIds: ['um1', 'um2'],
        pointsPerItem: 0.5,
      },
      {
        id: 'dong_tu',
        label: 'Động từ',
        description: 'Từ chỉ hoạt động, trạng thái',
        acceptedItemIds: ['um3', 'um4'],
        pointsPerItem: 0.5,
      },
      {
        id: 'tinh_tu',
        label: 'Tính từ',
        description: 'Từ chỉ đặc điểm, phẩm chất',
        acceptedItemIds: ['um5', 'um6'],
        pointsPerItem: 0.5,
      },
    ],
    hints: {
      step1: '“hoạ sĩ”, “bức tranh” là Danh từ.',
      step2: '“thức giấc”, “vẽ lên” là Động từ.',
      step3: '“mạnh khoẻ”, “chăm chỉ” là Tính từ.',
    },
    rubricGuide: 'Phân loại chính xác cả 6 từ vào 3 nhóm từ loại (mỗi từ 0,5 điểm).',
  },

  // =========================================================================
  // TUẦN 34 · THỨ NĂM (tv_hk2_t34_t5) — Cấu tạo Giấy mời & Nói – Nghe “Cuộc sống xanh”
  // =========================================================================
  {
    id: 'tv_t34_t5_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan34',
    lessonId: 'tv_hk2_t34_t5',
    examIds: [],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T34_T5_GIAYMOI_MAU,
    prompt: 'Đọc mẫu Giấy mời ở khung trên và nối mỗi mục cấu tạo (1)–(7) với đúng thông tin tương ứng:',
    instruction: 'Chọn từng mục cấu tạo của Giấy mời ở cột trái rồi nối với thông tin tương ứng ở cột phải.',
    leftColumnTitle: '7 mục cấu tạo Giấy mời',
    rightColumnTitle: 'Thông tin trong mẫu Giấy mời',
    points: 3.5,
    pairs: [
      { id: 'gm1', leftText: '(1) Tiêu đề giấy mời', rightText: 'GIẤY MỜI THAM DỰ BUỔI THI KỂ CHUYỆN SÁNG TẠO' },
      { id: 'gm2', leftText: '(2) Người mời', rightText: 'Tập thể lớp 4A – Lớp trưởng: Vũ Mạnh Hoàn' },
      { id: 'gm3', leftText: '(3) Người được mời', rightText: 'Bạn Ngô Minh Loan, lớp trưởng lớp 4B' },
      { id: 'gm4', leftText: '(4) Sự kiện mời', rightText: 'Buổi thi Kể chuyện sáng tạo của lớp 4A' },
      { id: 'gm5', leftText: '(5) Thời gian', rightText: '15 giờ 30 phút, thứ Năm, ngày 11 tháng 4 năm 2024' },
      { id: 'gm6', leftText: '(6) Địa điểm', rightText: 'Phòng học lớp 4A' },
      { id: 'gm7', leftText: '(7) Mong muốn và đề nghị', rightText: 'Rất vui được đón tiếp bạn!' },
    ],
    rightOrder: ['gm3', 'gm6', 'gm1', 'gm5', 'gm7', 'gm2', 'gm4'],
    hints: {
      step1: 'Tiêu đề nằm ở dòng đầu in hoa; Người mời kí tên ở cuối giấy mời; Người được mời đứng sau “Thân mời:”.',
      step2: 'Sự kiện mời đứng sau “Đến dự...”; Thời gian và Địa điểm có sẵn dấu gạch ngang chú thích rõ ràng.',
      step3: 'Mong muốn và đề nghị là câu “Rất vui được đón tiếp bạn!”.',
    },
    rubricGuide: 'Nối chính xác cả 7 mục cấu tạo của Giấy mời (mỗi cặp 0,5 điểm).',
  },
  {
    id: 'tv_t34_t5_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan34',
    lessonId: 'tv_hk2_t34_t5',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T34_T5_GIAYMOI_BLANK,
    prompt: 'Chọn từ ngữ thích hợp từ kho từ cho sẵn điền vào 5 chỗ trống (1)–(5) để hoàn thiện Giấy mời:',
    expression: '',
    points: 2.5,
    steps: [
      { id: 'g1', label: 'Ô trống (1)', placeholder: 'Chọn từ (1)', acceptedAnswers: ['Nguyễn Minh Anh'], displayAnswer: 'Nguyễn Minh Anh', points: 0.5 },
      { id: 'g2', label: 'Ô trống (2)', placeholder: 'Chọn từ (2)', acceptedAnswers: ['4B'], displayAnswer: '4B', points: 0.5 },
      { id: 'g3', label: 'Ô trống (3)', placeholder: 'Chọn từ (3)', acceptedAnswers: ['4A'], displayAnswer: '4A', points: 0.5 },
      { id: 'g4', label: 'Ô trống (4)', placeholder: 'Chọn từ (4)', acceptedAnswers: ['14 giờ 30 phút'], displayAnswer: '14 giờ 30 phút', points: 0.5 },
      { id: 'g5', label: 'Ô trống (5)', placeholder: 'Chọn từ (5)', acceptedAnswers: ['Phòng học lớp 4A'], displayAnswer: 'Phòng học lớp 4A', points: 0.5 },
    ],
    hints: {
      step1: 'Thân mời Bạn “Nguyễn Minh Anh”, lớp trưởng lớp “4B” (lớp bên).',
      step2: 'Địa điểm là “Phòng học lớp 4A” nên buổi thi là của lớp “4A”.',
      step3: 'Thời gian là “14 giờ 30 phút”, thứ Sáu, ngày 10 tháng 5 năm 2024.',
    },
    rubricGuide: 'Điền chính xác cả 5 thông tin hoàn thiện Giấy mời (mỗi chỗ 0,5 điểm).',
  },
  {
    id: 'tv_t34_t5_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan34',
    lessonId: 'tv_hk2_t34_t5',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Nói và nghe (“Cuộc sống xanh” – SGK tr. 133): Viết 3–4 câu kể lại một việc em đã tham gia góp phần giữ môi trường sống xanh, sạch, đẹp (trồng cây, quét dọn ngõ, phân loại rác...) và nêu cảm nghĩ, có dùng ít nhất 1 Trạng ngữ (ghi chú rõ Trạng ngữ đã dùng):',
    points: 2,
    minWords: 30,
    placeholder: 'Viết 3–4 câu kể việc tham gia bảo vệ môi trường xanh, sạch, đẹp và ghi chú Trạng ngữ...',
    criteria: [
      {
        id: 'c1',
        label: 'Kể được việc làm cụ thể bảo vệ môi trường (trồng cây, tổng vệ sinh, nhặt rác, tưới cây, phân loại rác)',
        keywords: ['trồng cây', 'nhặt rác', 'vệ sinh', 'tưới cây', 'phân loại rác', 'sạch đẹp', 'xanh', 'môi trường'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Lớp em đã tham gia tổng vệ sinh sân trường, nhặt rác, trồng thêm hoa và tưới cây.',
      },
      {
        id: 'c2',
        label: 'Nêu được cảm nghĩ tự hào/vui vẻ và sử dụng ít nhất 1 Trạng ngữ đúng ngữ pháp',
        keywords: ['để', 'sáng', 'cuối tuần', 'trên sân trường', 'tự hào', 'vui', 'yêu'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Để góp phần giữ cho sân trường luôn sạch đẹp (TN), sáng thứ Bảy tuần trước (TN), lớp em đã tổng vệ sinh và trồng hoa.',
      },
    ],
    modelAnswer: `Để góp phần giữ cho sân trường luôn sạch đẹp (TN chỉ mục đích), sáng thứ Bảy tuần trước (TN chỉ thời gian), lớp em đã tham gia buổi tổng vệ sinh và trồng thêm hoa. Em cùng các bạn phân loại rác, quét lá khô và tưới nước cho từng bồn cây rất vui vẻ. Nhìn sân trường xanh mát, sạch tinh tươm, em cảm thấy vô cùng tự hào và thêm yêu trường lớp hơn.`,
    hints: {
      step1: 'Mở đầu câu 1 bằng 1 Trạng ngữ chỉ thời gian (“Sáng Chủ nhật vừa qua,...”) hoặc mục đích (“Để góp phần bảo vệ môi trường,...”).',
      step2: 'Kể ngắn gọn việc em và các bạn đã làm.',
      step3: 'Kết bằng 1 câu bày tỏ niềm vui, niềm tự hào khi thấy không gian xanh sạch đẹp.',
    },
    rubricGuide: 'Kể rõ việc làm bảo vệ môi trường (1đ), nêu cảm nghĩ chân thành và dùng đúng Trạng ngữ (1đ).',
  },

  // =========================================================================
  // TUẦN 34 · THỨ SÁU (tv_hk2_t34_t6) — Thực hành viết Thư điện tử / Giấy mời
  // =========================================================================
  {
    id: 'tv_t34_t6_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan34',
    lessonId: 'tv_hk2_t34_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Lập dàn ý nhanh cho 1 trong 2 đề Viết Tuần 34 (Đề 1: Viết thư điện tử cho một người bạn ở xa mà em lâu ngày chưa gặp | Đề 2: Viết giấy mời mời một bạn lớp bên tới dự buổi thi Hùng biện tiếng Việt hoặc Ngày hội đọc sách do lớp em tổ chức):
a) Đề bài em chọn & Người nhận (ghi rõ địa chỉ email nếu là Đề 1).
b) Chủ đề thư / Tiêu đề giấy mời & Nội dung chính (thăm hỏi – kể chuyện – dự định, hoặc thời gian – địa điểm – sự kiện).`,
    points: 2,
    minWords: 24,
    placeholder: 'Ghi nhanh các ý chuẩn bị cho mục a) và mục b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Xác định rõ đề chọn và thông tin người nhận (có email nếu chọn Thư điện tử)',
        keywords: ['đề', 'bạn', 'lớp', '@', 'email', 'giấy mời', 'thư điện tử'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Chọn Đề 1: Viết thư điện tử cho bạn Minh Quân (minhquan4a@gmail.com).',
      },
      {
        id: 'c2',
        label: 'Ý b) Nêu đủ Chủ đề/Tiêu đề và các ý chính phù hợp thể thức của đề đã chọn',
        keywords: ['chủ đề', 'tiêu đề', 'thăm hỏi', 'kể', 'dự định', 'thời gian', 'địa điểm', 'sự kiện'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Chủ đề: Thư thăm bạn dịp cuối năm học. Nội dung: hỏi thăm sức khoẻ học tập, kể chuyện lớp 4, hẹn dịp hè gặp lại.',
      },
    ],
    modelAnswer: `a) Em chọn Đề 2: Viết Giấy mời mời bạn Lê Thảo Chi, lớp trưởng lớp 4B tới dự Ngày hội đọc sách của lớp 4A.
b) Tiêu đề: GIẤY MỜI THAM DỰ NGÀY HỘI ĐỌC SÁCH. Nội dung chính: Thời gian 14 giờ 30 phút, thứ Sáu, ngày 17 tháng 5 năm 2024; Địa điểm: Thư viện xanh trường Tiểu học; Mong muốn đón tiếp bạn và tập thể lớp 4A kí tên.`,
    hints: {
      step1: 'Chọn 1 trong 2 đề: Thư điện tử (nhớ có địa chỉ email & dòng Chủ đề) hoặc Giấy mời (nhớ đủ 7 mục).',
      step2: 'Ghi ngắn gọn các thông tin chính để viết hoàn chỉnh thật chuẩn thể thức ở Bài 2.',
      step3: 'Kiểm tra tên riêng và mốc thời gian hợp lí.',
    },
    rubricGuide: 'Chuẩn bị đầy đủ, chính xác thông tin cho cả 2 mục a) và b) (2 điểm).',
  },
  {
    id: 'tv_t34_t6_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan34',
    lessonId: 'tv_hk2_t34_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    contextPassage: PASSAGE_T34_T6_DEBAI,
    prompt:
      'Thực hành viết Bức thư điện tử (hoặc Giấy mời) hoàn chỉnh cho 1 trong 2 đề bài ở khung trên (dựa vào dàn ý đã chuẩn bị). Yêu cầu nâng cao: Trình bày đúng thể thức các phần (Thư điện tử đủ Đến, Chủ đề, Lời xưng hô, Nội dung, Kí tên, Tệp đính kèm nếu có; Giấy mời đủ 7 mục); dùng từ lịch sự, chân thành; sử dụng đúng ít nhất 1 dấu câu đã ôn (hai chấm, gạch ngang, ngoặc kép hoặc ngoặc đơn) và tự đọc soát chính tả.',
    points: 5,
    minWords: 65,
    placeholder: 'Viết hoàn chỉnh Bức thư điện tử hoặc Giấy mời đúng thể thức...',
    criteria: [
      {
        id: 'c1',
        label: 'Đúng thể thức: đủ các phần của Thư điện tử (Đến, Chủ đề, Lời chào, Nội dung, Kí tên) hoặc đủ 7 mục của Giấy mời',
        keywords: ['đến:', 'chủ đề:', 'giấy mời', 'thân mời', 'thời gian', 'địa điểm', 'chúc', 'lớp trưởng'],
        minMatches: 3,
        points: 2,
        sampleDetail: 'Trình bày chuẩn thể thức Thư điện tử hoặc đủ 7 mục của Giấy mời.',
      },
      {
        id: 'c2',
        label: 'Nội dung rõ ràng, lịch sự, chân thành (thăm hỏi – kể chuyện – dự định hoặc sự kiện – thời gian – địa điểm – lời mong đợi)',
        keywords: ['sức khoẻ', 'học tập', 'kể', 'dự định', 'đến dự', 'đón tiếp', 'vui', 'thân mến'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Nội dung tự nhiên, giàu tình cảm hoặc trang trọng, lịch sự.',
      },
      {
        id: 'c3',
        label: 'Sử dụng chính xác ít nhất 1 dấu câu đã ôn (hai chấm, gạch ngang, ngoặc kép hoặc ngoặc đơn) và đúng chính tả',
        keywords: [':', '–', '-', '“', '”', '(', ')'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Sử dụng đúng dấu hai chấm, dấu gạch ngang, dấu ngoặc kép hoặc ngoặc đơn.',
      },
    ],
    modelAnswer: `Đến: minhquan4a@gmail.com
Chủ đề: Thư thăm bạn dịp cuối năm học lớp 4

Minh Quân thân mến!
Đã lâu lắm rồi tớ mới viết thư cho cậu. Dạo này cậu và gia đình vẫn mạnh khoẻ chứ? Việc học tập ở ngôi trường mới (Trường Tiểu học Lê Lợi) có nhiều điều thú vị không?
Cuối năm học này, lớp tớ vừa tổ chức Ngày hội đọc sách rất vui. Tớ đã giới thiệu cuốn “Dế Mèn phiêu lưu kí” và nhận được giải Nhì đấy! Tớ có đính kèm tấm ảnh chụp cả lớp mình trong buổi sinh hoạt để cậu xem cho đỡ nhớ.
Hè này, gia đình tớ dự định sẽ vào thăm Đà Nẵng. Tớ rất mong hai đứa mình sẽ được gặp lại nhau để cùng đi tắm biển và ôn lại bao kỉ niệm đẹp.
Chúc cậu và gia đình luôn mạnh khoẻ, hạnh phúc và đạt kết quả thật cao trong kì thi cuối năm nhé!
Bạn thân của cậu,
Nguyễn Gia Bảo
[Tệp đính kèm: Anh_ngay_hoi_doc_sach_4A.jpg]`,
    hints: {
      step1: 'Nếu viết Thư điện tử: mở đầu bằng dòng “Đến: ...” và “Chủ đề: ...”, kết thúc bằng lời chúc, chữ kí và ghi chú tệp đính kèm (nếu có).',
      step2: 'Nếu viết Giấy mời: rà soát đủ 7 mục (Tiêu đề, Người mời, Người được mời, Sự kiện, Thời gian, Địa điểm, Mong muốn đón tiếp).',
      step3: 'Đưa vào ít nhất 1 cặp dấu ngoặc kép/ngoặc đơn hoặc dấu hai chấm – gạch ngang cho đúng yêu cầu nâng cao.',
    },
    rubricGuide: 'Đúng thể thức (2đ); nội dung rõ ràng, chân thành/lịch sự (1,5đ); dùng đúng dấu câu đã ôn và chuẩn chính tả (1,5đ).',
  },
];
