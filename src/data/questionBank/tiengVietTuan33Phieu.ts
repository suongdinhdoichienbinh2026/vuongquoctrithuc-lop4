import { Question } from '../../types/curriculum';

// =========================================================================
// NGỮ LIỆU ĐỌC HIỂU — BỘ PHIẾU LUYỆN TẬP MỞ RỘNG – NÂNG CAO TUẦN 33
// Chủ điểm: Vì một thế giới bình yên (5 phiếu: Thứ Hai – Thứ Sáu)
// =========================================================================

const PASSAGE_T33_T2_KI_BLANK = `CÁC CÂU VĂN CẦN ĐIỀN TỪ CÓ TIẾNG “KÌ”
Kho từ ngữ cho sẵn: kì quan, kì tích, kì tài, thời kì, kì ảo, chu kì

• Vịnh Hạ Long (Quảng Ninh) được UNESCO công nhận là một trong những (1) ............... thiên nhiên mới của thế giới.
• Chinh phục được ngọn núi Ê-vơ-rét là một (2) ............... của đoàn thám hiểm.
• Người Ai Cập cổ đại là những công nhân xây dựng (3) ...............; ở (4) ............... tiền sử, con người dùng đá làm công cụ.`;

const PASSAGE_T33_T2_B2_BLANK = `CÁC CÂU VĂN CHỌN TỪ NGỮ PHÙ HỢP NHẤT
Kho từ ngữ cho sẵn: thành quả, thành tích, phát hiện ra, tìm kiếm, quyết tâm, kiên trì, bí mật, bí ẩn, độc đáo, cô độc, kì vĩ, định kì

a) Ruộng bậc thang là (1) ............... (thành công / thành tích / thành quả) lao động của những người nông dân vùng Tây Bắc.
b) Vào năm 1990, một người dân Quảng Bình đã (2) ............... (trông thấy / tìm kiếm / phát hiện ra) hang Sơn Đoòng.
c) Các vận động viên khuyết tật đã nêu cao (3) ............... (quyết tâm / dũng cảm / kiên trì) vượt lên số phận.
d) Một số truyền thuyết cho rằng kim tự tháp là nơi người Ai Cập bảo vệ các (4) ............... (bí hiểm / bí ẩn / bí mật) lớn nhất của mình.
e) Nhà hát Con Sò (Ô-xtrây-li-a) là công trình có kiến trúc (5) ............... (cô độc / độc đáo / đơn độc), còn vịnh Hạ Long có hàng nghìn hòn đảo (6) ............... (kì vĩ / kì tài / định kì) và sống động.`;

const PASSAGE_T33_T2_DU_BLANK = `CÁC CÂU VĂN CẦN ĐIỀN TỪ CÓ TIẾNG “DU”
Kho từ ngữ cho sẵn: du lịch, du học, du khách, du kí, du ngoạn, du xuân

• Trong chuyến (1) ............... đầu năm, cả nhà em đi (2) ............... tại đảo Cát Bà, nơi thu hút rất đông (3) ............... tới tham quan.
• Anh trai em đang (4) ............... tại Thuỵ Điển; mỗi kì nghỉ hè, anh lại (5) ............... xem nhiều cảnh đẹp ở đó.
• (6) ............... là thể loại kí ghi chép về những chuyến đi tới các vùng đất, các xứ sở nào đó.`;

const PASSAGE_T33_T3_DULICH = `ĐOẠN TRÍCH “CHUYẾN DU LỊCH THÚ VỊ” (Theo Dương Thuỵ – SGK tr. 123–124)
“Đứng trên quảng trường Thô-ca-đê-rô rộng lớn, Dương được ngắm nhìn toàn cảnh tháp Ép-phen cao sừng sững trên nền trời xanh bao la. Vẻ đẹp của tháp vượt xa những hình ảnh mà Dương thấy trên phim ảnh. Bà Mi-su nói:
– Tháp Ép-phen được lắp đặt hệ thống gồm 20 000 ngọn đèn và 336 máy chiếu sáng, tạo nên một cảnh tượng tuyệt đẹp. Vào buổi tối, ánh sáng đèn lung linh làm nổi bật kiến trúc độc đáo của tháp. Đó là lí do vì sao mọi người lại gọi Pa-ri là kinh đô của ánh sáng.”`;

const PASSAGE_T33_T3_VUI_BLANK = `CÁC CÂU VĂN CẦN ĐIỀN TỪ CÓ TIẾNG “VUI”
Kho từ ngữ cho sẵn: vui đùa, vui vẻ, vui tính, vui lòng, vui nhộn

• Các bạn nhỏ đang (1) ............... ngoài công viên; giờ ra chơi chúng em chơi đùa rất (2) ...............
• Bố em là người rất (3) ...............; em học hành chăm chỉ để bố mẹ (4) ...............; em thích xem phim hài kịch (5) ...............`;

const PASSAGE_T33_T4_BANGTAN = `BÀI ĐỌC “BĂNG TAN” (Theo Trịnh Xuân Thuận, Phạm Văn Thiều dịch – SGK tr. 120)
“Trái Đất nóng lên là một trong những nguyên nhân dẫn đến hiện tượng băng tan ở cả Nam Cực và Bắc Cực. Băng tan làm thay đổi môi trường sống của nhiều loài động vật khiến chúng có nguy cơ tuyệt chủng. Điển hình là loài gấu Bắc Cực. Với tình trạng băng tan như hiện nay, gấu Bắc Cực buộc phải bơi xa hơn để kiếm ăn, mất dần môi trường sống. Cùng cảnh ngộ đó, chim cánh cụt ở Nam Cực cũng không có nguồn thức ăn và mất nơi cư trú. Băng tan khiến mực nước biển dâng cao và làm thay đổi bản đồ thế giới. Khi biển xâm nhập sâu vào đất liền, các vùng đất ven biển nhiễm mặn ngày càng nhiều, nước ngọt sẽ ít hơn. Các đảo và quần đảo có thể bị nhấn chìm. Con người có thể mất đất, mất nhà. Để thoát khỏi những thảm hoạ do băng tan, mỗi người cần chung tay bảo vệ môi trường. Đó cũng là cách bảo vệ sự sống của chính mình và nhân loại.”`;

const PASSAGE_T33_T4_NHAHAT = `THÔNG TIN CÔNG TRÌNH KIẾN TRÚC “NHÀ HÁT CON SÒ” (Theo Tạp chí Kiến trúc)
“Nhà hát Con Sò (Nhà hát Ô-pê-ra Xít-ni) là một trong những công trình kiến trúc tiêu biểu nhất của thế kỉ XX, toạ lạc bên bến cảng Xít-ni, nước Ô-xtrây-li-a. Công trình gây ấn tượng mạnh với hệ thống mái vòm trắng muốt được thiết kế tựa như những cánh buồm căng gió vươn mình ra khơi xa.”`;

const PASSAGE_T33_T5_EMAIL_MAU = `VĂN BẢN “BỨC THƯ ĐIỆN TỬ MẪU” (SGK tr. 125)
Đến: anlamnguyen@gmail.com | Chủ đề: Chúc mừng sinh nhật cô
“Cô An thương yêu! Sắp đến sinh nhật cô, cháu chúc cô dồi dào sức khoẻ và hạnh phúc. Chúc cô có một sinh nhật tràn đầy niềm vui bên gia đình. Cháu gửi tặng cô những tấm ảnh cả nhà mình đi du lịch Phú Quốc, cô nhé. Tạm biệt cô yêu quý!
Cháu của cô: Minh Khôi.”
[Tệp đính kèm: Ảnh cả nhà đi du lịch Phú Quốc năm 2022.jpg (268K)]`;

const PASSAGE_T33_T5_THU_BLANK = `VĂN BẢN “BỨC THƯ ĐIỆN TỬ THĂM BẠN” (Vở TLV 4, tr. 57–58)
Kho từ ngữ cho sẵn: dự định, Đà Nẵng, gặp lại bạn, mạnh khoẻ, môn Toán, tự đạp xe

Đến: kimngan14@gmail.com | Chủ đề: Thư thăm bạn
“Kim Ngân xa nhớ! Đã lâu rồi tớ chưa gặp bạn. Bạn và gia đình có khoẻ không? Bạn vẫn học giỏi (1) ............... đúng không? Từ ngày gia đình bạn chuyển vào (2) ..............., cả nhà tớ thỉnh thoảng lại nhắc đến bạn đấy. Tớ biết đi xe đạp từ năm ngoái rồi và hi vọng năm sau sẽ (3) ............... đi học được. Hè này, bố mẹ tớ (4) ............... cho hai chị em tớ đi Đà Nẵng chơi. Tớ mong sẽ được (5) ............... tại Đà Nẵng. Chúc bạn và gia đình luôn (6) ............... và vui vẻ. Bạn của cậu.”`;

const PASSAGE_T33_T5_VETPHAN_BLANK = `ĐOẠN VĂN TƯỞNG TƯỢNG “KẾT THÚC KHÁC CHO VẾT PHẤN TRÊN MẶT BÀN” (Vở TLV 4, tr. 54)
Kho từ ngữ cho sẵn: vệt phấn, nụ cười, thoải mái, kỉ niệm, chia sẻ, Thi Ca

“Hôm nay, (1) ............... đã trở lại lớp. Cả lớp vui mừng chào đón bạn đi học. Khi Thi Ca đi vào chỗ ngồi, Minh khẽ nhích sang bên trái cho bạn (2) ............... Nhìn (3) ............... trên bàn tuy đã mờ nhưng vẫn còn, Thi Ca lặng lẽ ngồi nép bên phần bàn của mình. Minh nói lí nhí: ‘Cậu ngồi gần vào cho thoải mái. Tớ đã xoá vệt phấn trên bàn rồi.’ Thi Ca nở một (4) ............... sáng bừng khuôn mặt và khẽ nói: ‘Tớ cảm ơn cậu.’ Đó sẽ mãi là (5) ............... không thể nào quên của cả hai bạn, bởi từ đó các bạn học được cách sống biết đồng cảm, (6) ............... với nhau hơn.”`;

const PASSAGE_T33_T6_DEBAI = `ĐỀ BÀI & TIÊU CHÍ TỰ ĐỌC SOÁT ĐOẠN VĂN TƯỞNG TƯỢNG (SGK tr. 122 – Phiếu Thứ Sáu)
Đề bài: Viết đoạn văn tưởng tượng một kết thúc khác cho câu chuyện đã đọc, đã nghe.
Gợi ý chọn 1 trong 3 câu chuyện:
(1) “Vết phấn trên mặt bàn” (bạn Thi Ca trở lại lớp khi đã được chữa lành cánh tay phải);
(2) “Bài học quý” (thay đổi trong cách đối xử với bạn bè của chim sẻ từ sau khi nhận bài học quý);
(3) “Đôi cánh của ngựa trắng” (sự khôn lớn, trưởng thành của ngựa trắng sau chuyến đi xa cùng đại bàng).

Tiêu chí tự đọc soát & chỉnh sửa đoạn văn (Bài 3):
[ ] Kết thúc mới có kết nối hợp lí với câu chuyện gốc, mang thông điệp nhân văn, ý nghĩa không?
[ ] Đoạn văn có câu mở đầu, triển khai các chi tiết tưởng tượng sinh động và câu kết trọn vẹn không?
[ ] Đã chọn lọc từ ngữ gợi tả, dùng đúng Trạng ngữ/dấu câu, câu đủ CN–VN và không sai chính tả chưa?`;

export const TIENG_VIET_TUAN33_PHIEU_QUESTIONS: Question[] = [
  // =========================================================================
  // TUẦN 33 · THỨ HAI (tv_hk2_t33_t2) — Tiếng “kì”, tiếng “du” & Dùng từ chính xác
  // =========================================================================
  {
    id: 'tv_t33_t2_b1a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan33',
    lessonId: 'tv_hk2_t33_t2',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'co_ban',
    prompt: 'Phân loại từ ngữ có tiếng “kì”: Xếp 10 từ sau vào đúng 2 nhóm nghĩa thích hợp:',
    instruction: 'Kéo hoặc chạm chọn từng từ vào đúng nhóm nghĩa của tiếng “kì”.',
    points: 5,
    items: [
      { id: 'k1', label: 'kì tài' },
      { id: 'k2', label: 'chu kì' },
      { id: 'k3', label: 'học kì' },
      { id: 'k4', label: 'kì diệu' },
      { id: 'k5', label: 'thời kì' },
      { id: 'k6', label: 'kì ảo' },
      { id: 'k7', label: 'kì quan' },
      { id: 'k8', label: 'kì tích' },
      { id: 'k9', label: 'định kì' },
      { id: 'k10', label: 'kì vĩ' },
    ],
    zones: [
      {
        id: 'la',
        label: '“Kì” có nghĩa là lạ',
        description: 'Gợi điều lạ lùng, đặc sắc, phi thường',
        acceptedItemIds: ['k1', 'k4', 'k6', 'k7', 'k8', 'k10'],
        pointsPerItem: 0.5,
      },
      {
        id: 'thoi_han',
        label: '“Kì” có nghĩa là thời hạn',
        description: 'Chỉ khoảng thời gian, mốc thời gian nhất định',
        acceptedItemIds: ['k2', 'k3', 'k5', 'k9'],
        pointsPerItem: 0.5,
      },
    ],
    hints: {
      step1: '“chu kì”, “học kì”, “thời kì”, “định kì” đều liên quan đến thời gian, thời hạn (4 từ).',
      step2: '6 từ còn lại (kì tài, kì diệu, kì ảo, kì quan, kì tích, kì vĩ) có tiếng “kì” mang nghĩa lạ, khác thường.',
      step3: 'Nhóm “lạ”: 6 từ; Nhóm “thời hạn”: 4 từ.',
    },
    rubricGuide: 'Phân loại chính xác cả 10 từ có tiếng “kì” (mỗi từ 0,5 điểm).',
  },
  {
    id: 'tv_t33_t2_b1b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan33',
    lessonId: 'tv_hk2_t33_t2',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T33_T2_KI_BLANK,
    prompt: 'Chọn từ có tiếng “kì” thích hợp từ kho từ cho sẵn điền vào 4 chỗ trống (1)–(4):',
    expression: '',
    points: 2,
    steps: [
      { id: 's1', label: 'Ô trống (1)', placeholder: 'Chọn từ (1)', acceptedAnswers: ['kì quan'], displayAnswer: 'kì quan', points: 0.5 },
      { id: 's2', label: 'Ô trống (2)', placeholder: 'Chọn từ (2)', acceptedAnswers: ['kì tích'], displayAnswer: 'kì tích', points: 0.5 },
      { id: 's3', label: 'Ô trống (3)', placeholder: 'Chọn từ (3)', acceptedAnswers: ['kì tài'], displayAnswer: 'kì tài', points: 0.5 },
      { id: 's4', label: 'Ô trống (4)', placeholder: 'Chọn từ (4)', acceptedAnswers: ['thời kì'], displayAnswer: 'thời kì', points: 0.5 },
    ],
    hints: {
      step1: 'Vịnh Hạ Long là “kì quan” thiên nhiên; chinh phục Ê-vơ-rét là một “kì tích”.',
      step2: 'Công nhân xây dựng tài giỏi phi thường gọi là “kì tài”; khoảng thời gian tiền sử gọi là “thời kì”.',
      step3: 'Thứ tự: kì quan – kì tích – kì tài – thời kì.',
    },
    rubricGuide: 'Điền đúng cả 4 từ có tiếng “kì” (mỗi chỗ 0,5 điểm).',
  },
  {
    id: 'tv_t33_t2_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan33',
    lessonId: 'tv_hk2_t33_t2',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T33_T2_B2_BLANK,
    prompt:
      'Chọn từ ngữ phù hợp nhất trong ngoặc đơn (hoặc chạm từ ở kho từ) điền vào 6 chỗ trống (1)–(6) để câu văn đúng và hay:',
    expression: '',
    points: 3,
    steps: [
      { id: 'c1', label: 'Ô trống (1)', placeholder: 'Chọn từ (1)', acceptedAnswers: ['thành quả'], displayAnswer: 'thành quả', points: 0.5 },
      { id: 'c2', label: 'Ô trống (2)', placeholder: 'Chọn từ (2)', acceptedAnswers: ['phát hiện ra'], displayAnswer: 'phát hiện ra', points: 0.5 },
      { id: 'c3', label: 'Ô trống (3)', placeholder: 'Chọn từ (3)', acceptedAnswers: ['quyết tâm'], displayAnswer: 'quyết tâm', points: 0.5 },
      { id: 'c4', label: 'Ô trống (4)', placeholder: 'Chọn từ (4)', acceptedAnswers: ['bí mật'], displayAnswer: 'bí mật', points: 0.5 },
      { id: 'c5', label: 'Ô trống (5)', placeholder: 'Chọn từ (5)', acceptedAnswers: ['độc đáo'], displayAnswer: 'độc đáo', points: 0.5 },
      { id: 'c6', label: 'Ô trống (6)', placeholder: 'Chọn từ (6)', acceptedAnswers: ['kì vĩ'], displayAnswer: 'kì vĩ', points: 0.5 },
    ],
    hints: {
      step1: '“thành quả lao động” là kết quả tạo ra từ công sức; tìm thấy hang động chưa ai biết dùng “phát hiện ra”.',
      step2: '“nêu cao quyết tâm”; bảo vệ các “bí mật” lớn nhất của mình.',
      step3: 'Kiến trúc “độc đáo”; hàng nghìn hòn đảo “kì vĩ” và sống động.',
    },
    rubricGuide: 'Chọn đúng cả 6 từ ngữ phù hợp nhất theo ngữ cảnh (mỗi chỗ 0,5 điểm).',
  },
  {
    id: 'tv_t33_t2_b3a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan33',
    lessonId: 'tv_hk2_t33_t2',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'van_dung',
    prompt: 'Mở rộng vốn từ có tiếng “du”: Xếp 10 từ sau vào đúng 2 nhóm nghĩa của tiếng “du”:',
    instruction: 'Kéo hoặc chạm chọn từng từ vào đúng nhóm nghĩa thích hợp.',
    points: 5,
    items: [
      { id: 'du1', label: 'du lịch' },
      { id: 'du2', label: 'du học' },
      { id: 'du3', label: 'du kích' },
      { id: 'du4', label: 'du canh' },
      { id: 'du5', label: 'du cư' },
      { id: 'du6', label: 'du khách' },
      { id: 'du7', label: 'du kí' },
      { id: 'du8', label: 'du ngoạn' },
      { id: 'du9', label: 'du mục' },
      { id: 'du10', label: 'du xuân' },
    ],
    zones: [
      {
        id: 'di_choi',
        label: 'Tiếng “du” có nghĩa là “đi chơi”',
        description: 'Chỉ việc đi thăm thú, ngắm cảnh, vui chơi',
        acceptedItemIds: ['du1', 'du6', 'du7', 'du8', 'du10'],
        pointsPerItem: 0.5,
      },
      {
        id: 'khong_co_dinh',
        label: 'Tiếng “du” có nghĩa là “không cố định”',
        description: 'Chỉ sự di chuyển, lưu động, đi xa nơi ở gốc',
        acceptedItemIds: ['du2', 'du3', 'du4', 'du5', 'du9'],
        pointsPerItem: 0.5,
      },
    ],
    hints: {
      step1: 'Đi chơi, thăm ngắm cảnh đẹp gồm: du lịch, du khách, du kí, du ngoạn, du xuân.',
      step2: 'Di chuyển không cố định nơi ở/công việc gồm: du học, du kích, du canh, du cư, du mục.',
      step3: 'Mỗi nhóm gồm đúng 5 từ.',
    },
    rubricGuide: 'Phân loại chính xác cả 10 từ có tiếng “du” vào 2 nhóm (mỗi từ 0,5 điểm).',
  },
  {
    id: 'tv_t33_t2_b3b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan33',
    lessonId: 'tv_hk2_t33_t2',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T33_T2_DU_BLANK,
    prompt: 'Chọn từ có tiếng “du” thích hợp từ kho từ cho sẵn điền vào 6 chỗ trống (1)–(6):',
    expression: '',
    points: 3,
    steps: [
      { id: 'd1', label: 'Ô trống (1)', placeholder: 'Chọn từ (1)', acceptedAnswers: ['du xuân'], displayAnswer: 'du xuân', points: 0.5 },
      { id: 'd2', label: 'Ô trống (2)', placeholder: 'Chọn từ (2)', acceptedAnswers: ['du lịch'], displayAnswer: 'du lịch', points: 0.5 },
      { id: 'd3', label: 'Ô trống (3)', placeholder: 'Chọn từ (3)', acceptedAnswers: ['du khách'], displayAnswer: 'du khách', points: 0.5 },
      { id: 'd4', label: 'Ô trống (4)', placeholder: 'Chọn từ (4)', acceptedAnswers: ['du học'], displayAnswer: 'du học', points: 0.5 },
      { id: 'd5', label: 'Ô trống (5)', placeholder: 'Chọn từ (5)', acceptedAnswers: ['du ngoạn'], displayAnswer: 'du ngoạn', points: 0.5 },
      { id: 'd6', label: 'Ô trống (6)', placeholder: 'Chọn từ (6)', acceptedAnswers: ['Du kí', 'du kí'], displayAnswer: 'Du kí', points: 0.5 },
    ],
    hints: {
      step1: 'Chuyến đi chơi đầu năm là “du xuân”; đi tham quan đảo Cát Bà là “du lịch” và thu hút đông “du khách”.',
      step2: 'Đi học ở nước ngoài là “du học”; đi ngắm nhiều cảnh đẹp là “du ngoạn”.',
      step3: 'Thể loại kí ghi chép về các chuyến đi là “Du kí”.',
    },
    rubricGuide: 'Điền đúng cả 6 từ có tiếng “du” vào chỗ trống (mỗi chỗ 0,5 điểm).',
  },

  // =========================================================================
  // TUẦN 33 · THỨ BA (tv_hk2_t33_t3) — Đọc hiểu “Chuyến du lịch thú vị”, Dấu gạch ngang & Tính từ
  // =========================================================================
  {
    id: 'tv_t33_t3_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan33',
    lessonId: 'tv_hk2_t33_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T33_T3_DULICH,
    prompt:
      'Đọc đoạn trích từ bài “Chuyến du lịch thú vị” ở khung trên và trả lời: Qua con mắt Dương và lời kể của bà Mi-su, tháp Ép-phen đẹp như thế nào? Vì sao Pa-ri được gọi là “kinh đô của ánh sáng”?',
    points: 2,
    minWords: 22,
    placeholder: 'Nêu vẻ đẹp của tháp Ép-phen và lí do Pa-ri được gọi là “kinh đô của ánh sáng”...',
    criteria: [
      {
        id: 'c1',
        label: 'Nêu được vẻ đẹp tháp Ép-phen: cao sừng sững trên nền trời xanh bao la, vượt xa phim ảnh, kiến trúc độc đáo',
        keywords: ['sừng sững', 'trời xanh', 'vượt xa', 'phim ảnh', 'kiến trúc', 'độc đáo'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Tháp Ép-phen cao sừng sững trên nền trời xanh bao la, có vẻ đẹp vượt xa những hình ảnh trên phim ảnh.',
      },
      {
        id: 'c2',
        label: 'Giải thích đúng lí do gọi Pa-ri là “kinh đô của ánh sáng” nhờ hệ thống 20 000 ngọn đèn và 336 máy chiếu sáng lung linh buổi tối',
        keywords: ['20 000', 'ngọn đèn', '336', 'chiếu sáng', 'lung linh', 'buổi tối'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Buổi tối, tháp được thắp sáng bởi 20 000 ngọn đèn và 336 máy chiếu sáng lung linh làm nổi bật kiến trúc độc đáo nên Pa-ri được gọi là “kinh đô của ánh sáng”.',
      },
    ],
    modelAnswer: `Tháp Ép-phen hiện lên cao sừng sững trên nền trời xanh bao la với vẻ đẹp vượt xa hình ảnh trên phim ảnh. Vào buổi tối, tháp được thắp sáng bằng hệ thống 20 000 ngọn đèn và 336 máy chiếu sáng lung linh làm nổi bật kiến trúc độc đáo, tạo nên cảnh tượng tuyệt đẹp. Vì thế Pa-ri được mọi người gọi là “kinh đô của ánh sáng”.`,
    hints: {
      step1: 'Đọc câu 1–2 để nêu cảm nhận của Dương khi ngắm tháp ban ngày.',
      step2: 'Đọc lời bà Mi-su để ghi rõ số ngọn đèn (20 000) và máy chiếu sáng (336) vào buổi tối.',
      step3: 'Liên kết hai ý thành câu trả lời mạch lạc, đầy đủ.',
    },
    rubricGuide: 'Nêu đúng vẻ đẹp của tháp Ép-phen (1đ) và giải thích đúng tên gọi “kinh đô của ánh sáng” (1đ).',
  },
  {
    id: 'tv_t33_t3_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan33',
    lessonId: 'tv_hk2_t33_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T33_T3_DULICH,
    prompt: `Luyện tập về Dấu gạch ngang dựa vào đoạn trích ở khung trên:
a) Dấu gạch ngang trong đoạn trích “Chuyến du lịch thú vị” được dùng với công dụng gì?
b) Đặt 2 câu có sử dụng dấu gạch ngang theo 2 công dụng khác nhau: (1) Đánh dấu các ý liệt kê; (2) Nối các từ ngữ trong một liên danh.`,
    points: 3,
    minWords: 24,
    placeholder: 'Trả lời công dụng ở ý a) và đặt 2 câu vận dụng ở ý b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Xác định đúng công dụng: đánh dấu chỗ bắt đầu lời nói của nhân vật (bà Mi-su)',
        keywords: ['lời nói', 'nhân vật', 'bắt đầu', 'bà mi-su'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Đánh dấu chỗ bắt đầu lời nói của nhân vật (bà Mi-su).',
      },
      {
        id: 'c2',
        label: 'Ý b) Đặt được câu có dấu gạch ngang đánh dấu các ý liệt kê và câu nối các từ ngữ trong một liên danh',
        keywords: ['–', '-'],
        minMatches: 1,
        points: 2,
        sampleDetail:
          '(1) Tháp Ép-phen đẹp với: – Hệ thống 20 000 ngọn đèn lung linh. – Kiến trúc sắt độc đáo vút cao. (2) Tuyến đường sắt Hà Nội – Lào Cai đưa du khách đến với vùng núi Sa Pa.',
      },
    ],
    modelAnswer: `a) Dấu gạch ngang trong đoạn trích dùng để đánh dấu chỗ bắt đầu lời nói của nhân vật (bà Mi-su).
b) Gợi ý 2 câu vận dụng:
(1) Đánh dấu các ý liệt kê: Tháp Ép-phen nổi tiếng bởi hai điểm đặc sắc:
– Hệ thống 20 000 ngọn đèn chiếu sáng lung linh.
– Kiến trúc bằng sắt độc đáo, vút cao.
(2) Nối các từ ngữ trong một liên danh: Tuyến đường sắt Hà Nội – Lào Cai đưa du khách đến với vùng núi Sa Pa thơ mộng.`,
    hints: {
      step1: 'Nhìn vị trí dấu gạch ngang ngay sau “Bà Mi-su nói:” → đánh dấu chỗ bắt đầu lời nói nhân vật.',
      step2: 'Câu liệt kê: nêu câu dẫn có dấu hai chấm (:) rồi xuống dòng gạch đầu dòng các ý.',
      step3: 'Câu liên danh: dùng các cụm quen thuộc như Hà Nội – Lào Cai, Việt – Lào, Hà Nội – Thành phố Hồ Chí Minh.',
    },
    rubricGuide: 'Ý a nêu đúng công dụng (1đ); ý b đặt đúng 2 câu cho 2 công dụng khác nhau (2đ).',
  },
  {
    id: 'tv_t33_t3_b3a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan33',
    lessonId: 'tv_hk2_t33_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T33_T3_DULICH,
    prompt: `Tìm 2 tính từ đồng nghĩa có thể thay thế cho mỗi từ sau trong đoạn trích “Chuyến du lịch thú vị” ở khung trên:
a) rộng lớn → ...
b) sừng sững → ...
c) bao la → ...`,
    points: 1.5,
    minWords: 9,
    placeholder: 'Ghi 2 tính từ đồng nghĩa cho từng mục a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Tìm được 2 tính từ đồng nghĩa với “rộng lớn” (bao la, mênh mông, bát ngát, thênh thang, rộng rãi...)',
        keywords: ['bao la', 'mênh mông', 'bát ngát', 'thênh thang', 'rộng rãi'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'rộng lớn → bao la, mênh mông, bát ngát.',
      },
      {
        id: 'c2',
        label: 'Ý b) Tìm được 2 tính từ đồng nghĩa với “sừng sững” (lừng lững, cao vút, chót vót, uy nghi, hiên ngang...)',
        keywords: ['lừng lững', 'cao vút', 'chót vót', 'uy nghi', 'vời vợi', 'hiên ngang'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'sừng sững → lừng lững, cao vút.',
      },
      {
        id: 'c3',
        label: 'Ý c) Tìm được 2 tính từ đồng nghĩa với “bao la” (mênh mông, bát ngát, hùng vĩ, vô tận, thênh thang...)',
        keywords: ['mênh mông', 'bát ngát', 'hùng vĩ', 'thênh thang', 'vô tận', 'rộng lớn'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'bao la → mênh mông, bát ngát, hùng vĩ.',
      },
    ],
    modelAnswer: `a) rộng lớn → bao la, mênh mông, bát ngát.
b) sừng sững → lừng lững, cao vút.
c) bao la → mênh mông, bát ngát, hùng vĩ.`,
    hints: {
      step1: '“rộng lớn” và “bao la” đều chỉ không gian rộng mênh mông, bát ngát, thênh thang.',
      step2: '“sừng sững” gợi dáng đứng rất cao, to lớn và nổi bật (lừng lững, cao vút, chót vót).',
      step3: 'Mỗi mục viết ít nhất 2 tính từ phù hợp.',
    },
    rubricGuide: 'Tìm đúng 2 tính từ đồng nghĩa cho mỗi từ đã cho (mỗi mục 0,5 điểm).',
  },
  {
    id: 'tv_t33_t3_b3b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan33',
    lessonId: 'tv_hk2_t33_t3',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T33_T3_VUI_BLANK,
    prompt: 'Chọn từ có tiếng “vui” thích hợp từ kho từ cho sẵn điền vào 5 chỗ trống (1)–(5):',
    expression: '',
    points: 2.5,
    steps: [
      { id: 'v1', label: 'Ô trống (1)', placeholder: 'Chọn từ (1)', acceptedAnswers: ['vui đùa'], displayAnswer: 'vui đùa', points: 0.5 },
      { id: 'v2', label: 'Ô trống (2)', placeholder: 'Chọn từ (2)', acceptedAnswers: ['vui vẻ'], displayAnswer: 'vui vẻ', points: 0.5 },
      { id: 'v3', label: 'Ô trống (3)', placeholder: 'Chọn từ (3)', acceptedAnswers: ['vui tính'], displayAnswer: 'vui tính', points: 0.5 },
      { id: 'v4', label: 'Ô trống (4)', placeholder: 'Chọn từ (4)', acceptedAnswers: ['vui lòng'], displayAnswer: 'vui lòng', points: 0.5 },
      { id: 'v5', label: 'Ô trống (5)', placeholder: 'Chọn từ (5)', acceptedAnswers: ['vui nhộn'], displayAnswer: 'vui nhộn', points: 0.5 },
    ],
    hints: {
      step1: 'Các bạn nhỏ đang “vui đùa” ngoài công viên; giờ ra chơi chơi đùa rất “vui vẻ”.',
      step2: 'Tính cách hay pha trò, cởi mở gọi là “vui tính”; làm bố mẹ hài lòng, phấn khởi là “vui lòng”.',
      step3: 'Phim hài kịch mang lại không khí “vui nhộn”.',
    },
    rubricGuide: 'Điền đúng cả 5 từ có tiếng “vui” (mỗi chỗ 0,5 điểm).',
  },

  // =========================================================================
  // TUẦN 33 · THỨ TƯ (tv_hk2_t33_t4) — Đọc hiểu “Băng tan”, Ngữ pháp & Nhà hát Con Sò
  // =========================================================================
  {
    id: 'tv_t33_t4_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan33',
    lessonId: 'tv_hk2_t33_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T33_T4_BANGTAN,
    prompt: `Đọc bài “Băng tan” ở khung trên và trả lời các câu hỏi:
a) Nêu nguyên nhân gây băng tan và hậu quả của hiện tượng này đối với động vật và cuộc sống con người.
b) Nêu ngắn gọn nội dung của 3 phần (Phần đầu – Phần chính – Phần cuối) trong bài đọc trên.`,
    points: 2,
    minWords: 34,
    placeholder: 'Trả lời đầy đủ ý a) và ý b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Nêu đúng nguyên nhân (Trái Đất nóng lên) và hậu quả với động vật (gấu Bắc Cực, chim cánh cụt) cùng con người (nước biển dâng, nhiễm mặn, mất đất/nhà)',
        keywords: ['trái đất nóng lên', 'gấu bắc cực', 'chim cánh cụt', 'tuyệt chủng', 'nước biển', 'nhiễm mặn', 'nhấn chìm', 'mất đất'],
        minMatches: 4,
        points: 1,
        sampleDetail:
          'Nguyên nhân: Trái Đất nóng lên. Hậu quả: Động vật (gấu Bắc Cực, chim cánh cụt) mất nơi cư trú, thiếu thức ăn, có nguy cơ tuyệt chủng; con người đối mặt nước biển dâng, nhiễm mặn, thiếu nước ngọt, đảo bị nhấn chìm, mất đất mất nhà.',
      },
      {
        id: 'c2',
        label: 'Ý b) Tóm tắt đúng nội dung 3 phần: Phần đầu (nguyên nhân băng tan) – Phần chính (hậu quả với động vật và con người) – Phần cuối (kêu gọi bảo vệ môi trường)',
        keywords: ['nguyên nhân', 'hậu quả', 'bảo vệ môi trường', 'phần đầu', 'phần chính', 'phần cuối'],
        minMatches: 3,
        points: 1,
        sampleDetail:
          'Phần đầu: Nguyên nhân băng tan; Phần chính: Hậu quả băng tan đối với động vật và con người; Phần cuối: Kêu gọi mọi người chung tay bảo vệ môi trường.',
      },
    ],
    modelAnswer: `a) Nguyên nhân gây băng tan là do Trái Đất nóng lên. Hậu quả:
- Đối với động vật: Gấu Bắc Cực, chim cánh cụt mất môi trường sống, thiếu thức ăn và đứng trước nguy cơ tuyệt chủng.
- Đối với con người: Mực nước biển dâng cao, đất ven biển nhiễm mặn, thiếu nước ngọt, các đảo và quần đảo có thể bị nhấn chìm, con người mất đất, mất nhà.
b) Nội dung 3 phần:
- Phần đầu: Nêu nguyên nhân dẫn đến hiện tượng băng tan.
- Phần chính: Trình bày hậu quả nghiêm trọng của băng tan đối với động vật và con người.
- Phần cuối: Kêu gọi mọi người chung tay bảo vệ môi trường để bảo vệ sự sống nhân loại.`,
    hints: {
      step1: 'Câu đầu bài đọc nêu ngay nguyên nhân (“Trái Đất nóng lên”).',
      step2: 'Lọc rõ hai nhóm hậu quả: với động vật (gấu Bắc Cực, chim cánh cụt) và với con người (nước biển dâng, nhiễm mặn, mất đất/nhà).',
      step3: 'Hai câu cuối cùng chính là Phần cuối (lời kêu gọi bảo vệ môi trường).',
    },
    rubricGuide: 'Ý a nêu đủ nguyên nhân và hai nhóm hậu quả (1đ); ý b tóm gọn đúng bố cục 3 phần (1đ).',
  },
  {
    id: 'tv_t33_t4_b2a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan33',
    lessonId: 'tv_hk2_t33_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Xác định Trạng ngữ (TN) và dùng dấu gạch chéo (/) tách Chủ ngữ – Vị ngữ của câu sau: “Với tình trạng băng tan như hiện nay, gấu Bắc Cực buộc phải bơi xa hơn để kiếm ăn, mất dần môi trường sống.”',
    points: 2,
    minWords: 12,
    placeholder: 'Chạm chọn từ làm Trạng ngữ và chạm khoảng trống giữa CN / VN...',
    criteria: [
      {
        id: 'c1',
        label: 'Xác định đúng Trạng ngữ: “Với tình trạng băng tan như hiện nay”',
        keywords: ['với tình trạng băng tan như hiện nay', 'tn'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Với tình trạng băng tan như hiện nay (TN)',
      },
      {
        id: 'c2',
        label: 'Tách đúng Chủ ngữ “gấu Bắc Cực” / Vị ngữ “buộc phải bơi xa hơn để kiếm ăn, mất dần môi trường sống.”',
        keywords: ['gấu bắc cực / buộc phải', 'gấu bắc cực'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'gấu Bắc Cực / buộc phải bơi xa hơn để kiếm ăn, mất dần môi trường sống.',
      },
    ],
    modelAnswer: 'Với tình trạng băng tan như hiện nay (TN), gấu Bắc Cực / buộc phải bơi xa hơn để kiếm ăn, mất dần môi trường sống.',
    hints: {
      step1: 'Cụm từ trước dấu phẩy (“Với tình trạng băng tan như hiện nay”) là Trạng ngữ.',
      step2: 'Đặt câu hỏi: Con gì buộc phải bơi xa hơn để kiếm ăn? → Chủ ngữ là “gấu Bắc Cực”.',
      step3: 'Đặt dấu gạch chéo (/) ngay sau “gấu Bắc Cực”.',
    },
    rubricGuide: 'Chọn đúng Trạng ngữ (1đ) và tách đúng Chủ ngữ / Vị ngữ (1đ).',
  },
  {
    id: 'tv_t33_t4_b2b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan33',
    lessonId: 'tv_hk2_t33_t4',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T33_T4_BANGTAN,
    prompt: 'Xếp 6 từ trích từ bài đọc “Băng tan” ở khung trên vào đúng 3 nhóm Từ loại (Danh từ, Động từ, Tính từ):',
    instruction: 'Kéo hoặc chạm chọn từng từ vào đúng nhóm từ loại.',
    points: 3,
    items: [
      { id: 'bt1', label: 'môi trường' },
      { id: 'bt2', label: 'xâm nhập' },
      { id: 'bt3', label: 'sâu' },
      { id: 'bt4', label: 'thảm hoạ' },
      { id: 'bt5', label: 'nhấn chìm' },
      { id: 'bt6', label: 'cao' },
    ],
    zones: [
      {
        id: 'danh_tu',
        label: 'Danh từ',
        description: 'Từ chỉ sự vật, hiện tượng',
        acceptedItemIds: ['bt1', 'bt4'],
        pointsPerItem: 0.5,
      },
      {
        id: 'dong_tu',
        label: 'Động từ',
        description: 'Từ chỉ hoạt động, tác động',
        acceptedItemIds: ['bt2', 'bt5'],
        pointsPerItem: 0.5,
      },
      {
        id: 'tinh_tu',
        label: 'Tính từ',
        description: 'Từ chỉ đặc điểm, mức độ',
        acceptedItemIds: ['bt3', 'bt6'],
        pointsPerItem: 0.5,
      },
    ],
    hints: {
      step1: '“môi trường”, “thảm hoạ” là Danh từ.',
      step2: '“xâm nhập”, “nhấn chìm” là Động từ.',
      step3: '“sâu”, “cao” là Tính từ.',
    },
    rubricGuide: 'Phân loại chính xác cả 6 từ vào 3 nhóm từ loại (mỗi từ 0,5 điểm).',
  },
  {
    id: 'tv_t33_t4_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan33',
    lessonId: 'tv_hk2_t33_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T33_T4_NHAHAT,
    prompt: `Đọc mở rộng Tuần 33 (SGK tr. 126): Đọc thông tin về công trình kiến trúc nổi tiếng ở khung trên và hoàn thành Phiếu đọc sách:
a) Tên sách (báo) / nguồn thông tin.
b) Tên công trình kiến trúc & Thuộc quốc gia nào?
c) Điểm độc đáo của công trình kiến trúc đó.`,
    points: 3,
    minWords: 20,
    placeholder: 'Điền ngắn gọn thông tin Phiếu đọc sách cho từng mục a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Ghi đúng nguồn: Tạp chí Kiến trúc',
        keywords: ['tạp chí kiến trúc'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'Tên báo: Tạp chí Kiến trúc.',
      },
      {
        id: 'c2',
        label: 'Ý b) Ghi đúng tên công trình Nhà hát Con Sò (Nhà hát Ô-pê-ra Xít-ni) thuộc nước Ô-xtrây-li-a',
        keywords: ['nhà hát con sò', 'ô-pê-ra xít-ni', 'ô-xtrây-li-a'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Công trình: Nhà hát Con Sò (Nhà hát Ô-pê-ra Xít-ni) – Quốc gia: Ô-xtrây-li-a.',
      },
      {
        id: 'c3',
        label: 'Ý c) Nêu đúng điểm độc đáo: hệ thống mái vòm trắng muốt thiết kế tựa như những cánh buồm căng gió vươn ra khơi xa',
        keywords: ['mái vòm', 'trắng muốt', 'cánh buồm', 'căng gió', 'khơi xa'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Hệ thống mái vòm trắng muốt được thiết kế tựa như những cánh buồm căng gió vươn mình ra khơi xa.',
      },
    ],
    modelAnswer: `a) Tên báo: Tạp chí Kiến trúc.
b) Tên công trình: Nhà hát Con Sò (Nhà hát Ô-pê-ra Xít-ni) – Thuộc quốc gia: Ô-xtrây-li-a.
c) Điểm độc đáo: Hệ thống mái vòm trắng muốt được thiết kế tựa như những cánh buồm căng gió vươn mình ra khơi xa bên bến cảng Xít-ni.`,
    hints: {
      step1: 'Xem dòng tiêu đề nguồn tài liệu để ghi mục a.',
      step2: 'Tìm tên công trình và tên quốc gia ở câu 1 của đoạn thông tin.',
      step3: 'Đọc câu 2 để ghi lại hình ảnh mái vòm độc đáo.',
    },
    rubricGuide: 'Hoàn thành chính xác cả 3 mục của Phiếu đọc sách (mỗi mục 1 điểm).',
  },

  // =========================================================================
  // TUẦN 33 · THỨ NĂM (tv_hk2_t33_t5) — Hướng dẫn viết thư điện tử & Hoàn thiện đoạn văn
  // =========================================================================
  {
    id: 'tv_t33_t5_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan33',
    lessonId: 'tv_hk2_t33_t5',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T33_T5_EMAIL_MAU,
    prompt: `Đọc bức thư điện tử mẫu của bạn Minh Khôi ở khung trên và trả lời các câu hỏi:
a) Bức thư điện tử trên viết về điều gì? Dựa vào đâu để nhận biết nhanh nội dung thư?
b) Minh Khôi đã gửi ảnh tặng cô bằng cách nào? Khi viết thư điện tử cần thực hiện theo mấy bước?`,
    points: 2,
    minWords: 26,
    placeholder: 'Trả lời đầy đủ hai ý a) và b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Nêu đúng nội dung (chúc mừng sinh nhật cô An & gửi tặng ảnh đi Phú Quốc) và nhận biết nhanh nhờ dòng “Chủ đề”',
        keywords: ['chúc mừng sinh nhật', 'chủ đề', 'ảnh', 'phú quốc'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Bức thư viết để chúc mừng sinh nhật cô An và gửi tặng ảnh đi du lịch Phú Quốc; nhận biết nhanh nhờ dòng “Chủ đề: Chúc mừng sinh nhật cô”.',
      },
      {
        id: 'c2',
        label: 'Ý b) Nêu đúng cách gửi (tệp đính kèm .jpg) và 3 bước viết thư điện tử (tạo chủ đề → viết thư & đính kèm tệp → kiểm tra & bấm Gửi)',
        keywords: ['tệp đính kèm', '3 bước', 'chủ đề', 'kiểm tra', 'gửi'],
        minMatches: 3,
        points: 1,
        sampleDetail:
          'Gửi qua tệp đính kèm (.jpg). Viết thư điện tử gồm 3 bước: Bước 1: Tạo chủ đề ngắn gọn; Bước 2: Viết thư & đính kèm tệp; Bước 3: Kiểm tra lỗi chính tả, địa chỉ email người nhận rồi bấm “Gửi”.',
      },
    ],
    modelAnswer: `a) Bức thư điện tử viết để chúc mừng sinh nhật cô An và gửi tặng những tấm ảnh cả nhà đi du lịch Phú Quốc. Ta nhận biết nhanh nội dung thư dựa vào dòng “Chủ đề: Chúc mừng sinh nhật cô”.
b) Minh Khôi đã gửi ảnh tặng cô qua tệp đính kèm (.jpg). Khi viết thư điện tử cần thực hiện theo 3 bước:
- Bước 1: Nhập địa chỉ người nhận và tạo dòng Chủ đề ngắn gọn.
- Bước 2: Viết nội dung thư và đính kèm tệp (nếu có).
- Bước 3: Kiểm tra lại lỗi chính tả, địa chỉ email người nhận rồi bấm “Gửi”.`,
    hints: {
      step1: 'Dòng “Chủ đề” giúp người nhận biết ngay mục đích bức thư trước khi mở đọc.',
      step2: 'Xem dòng cuối cùng trong ngoặc vuông “[Tệp đính kèm: ...]” để trả lời cách gửi ảnh.',
      step3: 'Nhớ 3 bước cơ bản khi gửi email: Chủ đề & Người nhận → Viết thư & Đính kèm → Kiểm tra & Gửi.',
    },
    rubricGuide: 'Trả lời chính xác cả hai ý a) và b) (mỗi ý 1 điểm).',
  },
  {
    id: 'tv_t33_t5_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan33',
    lessonId: 'tv_hk2_t33_t5',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T33_T5_THU_BLANK,
    prompt:
      'Chọn từ ngữ thích hợp từ kho từ cho sẵn điền vào 6 chỗ trống (1)–(6) để hoàn thiện bức thư điện tử thăm bạn:',
    expression: '',
    points: 3,
    steps: [
      { id: 'e1', label: 'Ô trống (1)', placeholder: 'Chọn từ (1)', acceptedAnswers: ['môn Toán'], displayAnswer: 'môn Toán', points: 0.5 },
      { id: 'e2', label: 'Ô trống (2)', placeholder: 'Chọn từ (2)', acceptedAnswers: ['Đà Nẵng'], displayAnswer: 'Đà Nẵng', points: 0.5 },
      { id: 'e3', label: 'Ô trống (3)', placeholder: 'Chọn từ (3)', acceptedAnswers: ['tự đạp xe'], displayAnswer: 'tự đạp xe', points: 0.5 },
      { id: 'e4', label: 'Ô trống (4)', placeholder: 'Chọn từ (4)', acceptedAnswers: ['dự định'], displayAnswer: 'dự định', points: 0.5 },
      { id: 'e5', label: 'Ô trống (5)', placeholder: 'Chọn từ (5)', acceptedAnswers: ['gặp lại bạn'], displayAnswer: 'gặp lại bạn', points: 0.5 },
      { id: 'e6', label: 'Ô trống (6)', placeholder: 'Chọn từ (6)', acceptedAnswers: ['mạnh khoẻ', 'mạnh khỏe'], displayAnswer: 'mạnh khoẻ', points: 0.5 },
    ],
    hints: {
      step1: '“học giỏi môn Toán”; gia đình chuyển vào “Đà Nẵng”.',
      step2: 'Biết đi xe đạp nên hi vọng sẽ “tự đạp xe” đi học; hè này bố mẹ “dự định” cho đi Đà Nẵng chơi.',
      step3: 'Mong được “gặp lại bạn” tại Đà Nẵng; chúc bạn và gia đình luôn “mạnh khoẻ”.',
    },
    rubricGuide: 'Điền đúng cả 6 từ ngữ vào bức thư điện tử thăm bạn (mỗi chỗ 0,5 điểm).',
  },
  {
    id: 'tv_t33_t5_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan33',
    lessonId: 'tv_hk2_t33_t5',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T33_T5_VETPHAN_BLANK,
    prompt:
      'Chọn từ ngữ thích hợp từ kho từ cho sẵn điền vào 6 chỗ trống (1)–(6) để hoàn thiện đoạn văn tưởng tượng kết thúc khác cho truyện “Vết phấn trên mặt bàn”:',
    expression: '',
    points: 3,
    steps: [
      { id: 'vp1', label: 'Ô trống (1)', placeholder: 'Chọn từ (1)', acceptedAnswers: ['Thi Ca'], displayAnswer: 'Thi Ca', points: 0.5 },
      { id: 'vp2', label: 'Ô trống (2)', placeholder: 'Chọn từ (2)', acceptedAnswers: ['thoải mái'], displayAnswer: 'thoải mái', points: 0.5 },
      { id: 'vp3', label: 'Ô trống (3)', placeholder: 'Chọn từ (3)', acceptedAnswers: ['vệt phấn'], displayAnswer: 'vệt phấn', points: 0.5 },
      { id: 'vp4', label: 'Ô trống (4)', placeholder: 'Chọn từ (4)', acceptedAnswers: ['nụ cười'], displayAnswer: 'nụ cười', points: 0.5 },
      { id: 'vp5', label: 'Ô trống (5)', placeholder: 'Chọn từ (5)', acceptedAnswers: ['kỉ niệm'], displayAnswer: 'kỉ niệm', points: 0.5 },
      { id: 'vp6', label: 'Ô trống (6)', placeholder: 'Chọn từ (6)', acceptedAnswers: ['chia sẻ'], displayAnswer: 'chia sẻ', points: 0.5 },
    ],
    hints: {
      step1: '“Hôm nay, Thi Ca đã trở lại lớp”; Minh nhích sang trái cho bạn “thoải mái”.',
      step2: 'Nhìn “vệt phấn” trên bàn tuy đã mờ nhưng vẫn còn; Thi Ca nở một “nụ cười” sáng bừng khuôn mặt.',
      step3: 'Đó sẽ mãi là “kỉ niệm” không thể nào quên; các bạn học cách biết đồng cảm, “chia sẻ”.',
    },
    rubricGuide: 'Điền đúng cả 6 từ ngữ vào đoạn văn tưởng tượng (mỗi chỗ 0,5 điểm).',
  },

  // =========================================================================
  // TUẦN 33 · THỨ SÁU (tv_hk2_t33_t6) — Thực hành viết Kết thúc khác cho câu chuyện
  // =========================================================================
  {
    id: 'tv_t33_t6_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan33',
    lessonId: 'tv_hk2_t33_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T33_T6_DEBAI,
    prompt: `Lập dàn ý nhanh cho đề bài ở khung trên (chọn 1 trong 3 câu chuyện gợi ý):
a) Tên câu chuyện em chọn & Nhân vật chính.
b) Kết thúc cũ của truyện gốc là gì?
c) Kết thúc mới mà em tưởng tượng ra (hợp lí, giàu ý nghĩa nhân văn).`,
    points: 2,
    minWords: 28,
    placeholder: 'Ghi ngắn gọn các ý chuẩn bị cho 3 mục a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Nêu rõ tên câu chuyện và nhân vật chính đã chọn',
        keywords: ['vết phấn', 'bài học quý', 'ngựa trắng', 'thi ca', 'minh', 'chim sẻ', 'chim chích', 'đại bàng'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Truyện “Vết phấn trên mặt bàn” – Nhân vật chính: Thi Ca và Minh.',
      },
      {
        id: 'c2',
        label: 'Ý b) Tóm gọn đúng kết thúc gốc của câu chuyện',
        keywords: ['kết thúc', 'truyện', 'bàn', 'lỗi', 'chia sẻ', 'bay', 'trở về', 'cánh tay'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'Minh hối hận khi biết Thi Ca bị đau cánh tay phải và lặng lẽ xoá vệt phấn ranh giới trên mặt bàn.',
      },
      {
        id: 'c3',
        label: 'Ý c) Xây dựng được kết thúc mới hợp lí, tự nhiên và giàu ý nghĩa nhân văn',
        keywords: ['tưởng tượng', 'trở lại', 'xin lỗi', 'cảm ơn', 'bạn thân', 'chia sẻ', 'giúp đỡ', 'vui'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'Thi Ca khỏi tay trở lại lớp, Minh tặng bạn hộp phấn màu và cả hai cùng vẽ bức tranh tình bạn, trở thành đôi bạn thân.',
      },
    ],
    modelAnswer: `a) Câu chuyện: “Vết phấn trên mặt bàn” – Nhân vật chính: Thi Ca và Minh.
b) Kết thúc cũ: Sau khi biết Thi Ca phải vào viện chữa cánh tay phải, Minh vô cùng hối hận và tự tay xoá sạch vệt phấn ranh giới trên mặt bàn.
c) Kết thúc mới em tưởng tượng: Một tháng sau, Thi Ca khỏi tay trở lại lớp. Minh chân thành xin lỗi, nhường phần bàn rộng rãi và cùng Thi Ca dùng những viên phấn màu viết nét chữ thật đẹp; từ đó hai bạn trở thành đôi bạn thân luôn giúp đỡ nhau.`,
    hints: {
      step1: 'Chọn câu chuyện em yêu thích nhất trong 3 gợi ý ở đề bài.',
      step2: 'Nhớ lại chi tiết khép lại truyện gốc để nối tiếp mạch truyện thật tự nhiên.',
      step3: 'Tạo một tình huống mới ấm áp, thể hiện sự trưởng thành và tình bạn đẹp của nhân vật.',
    },
    rubricGuide: 'Chuẩn bị đầy đủ, mạch lạc cả 3 mục dàn ý (2 điểm).',
  },
  {
    id: 'tv_t33_t6_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan33',
    lessonId: 'tv_hk2_t33_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    contextPassage: PASSAGE_T33_T6_DEBAI,
    prompt:
      'Thực hành viết đoạn văn tưởng tượng hoàn chỉnh (8–10 câu) kể đoạn kết thúc khác cho 1 trong 3 câu chuyện gợi ý ở khung trên (dựa vào dàn ý đã chuẩn bị). Yêu cầu nâng cao: Bám sát câu chuyện gốc, giữ tính hợp lí và nhân văn; sử dụng ít nhất 2 từ ngữ gợi tả đặc sắc và 1 câu có Trạng ngữ hoặc Dấu gạch ngang/Dấu ngoặc kép; tự đọc soát chính tả và câu đủ CN–VN.',
    points: 5,
    minWords: 80,
    placeholder: 'Viết đoạn văn tưởng tượng hoàn chỉnh (8–10 câu) kể kết thúc mới cho câu chuyện...',
    criteria: [
      {
        id: 'c1',
        label: 'Kết thúc mới kết nối tự nhiên, hợp lí với cốt truyện gốc và mang thông điệp nhân văn',
        keywords: ['thi ca', 'minh', 'chim sẻ', 'chim chích', 'ngựa trắng', 'bạn', 'xin lỗi', 'cảm ơn', 'chia sẻ'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Nối tiếp hợp lí cảnh Thi Ca trở lại lớp khi đã lành cánh tay phải và tình bạn ấm áp với Minh.',
      },
      {
        id: 'c2',
        label: 'Đoạn văn có câu mở đầu, triển khai chi tiết tưởng tượng sinh động và câu kết trọn vẹn',
        keywords: ['hôm nay', 'sau', 'cuối cùng', 'từ đó', 'kỉ niệm', 'vui', 'hạnh phúc'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Mở đầu giới thiệu ngày trở lại, triển khai cuộc trò chuyện cảm động và kết bằng bài học tình bạn.',
      },
      {
        id: 'c3',
        label: 'Sử dụng từ ngữ gợi tả đặc sắc và có Trạng ngữ hoặc dấu gạch ngang / dấu ngoặc kép',
        keywords: ['“', '”', '–', 'rạng rỡ', 'sáng bừng', 'ấm áp', 'ngại ngùng', 'chân thành', 'khi'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Dùng lời thoại trong ngoặc kép hoặc dấu gạch ngang cùng các từ gợi tả như rạng rỡ, sáng bừng.',
      },
      {
        id: 'c4',
        label: 'Diễn đạt mạch lạc (8–10 câu), đủ CN–VN, không sai chính tả',
        keywords: ['.', ','],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Đoạn văn liền mạch, câu văn chuẩn xác, giàu cảm xúc.',
      },
    ],
    modelAnswer: `Sau một tháng điều trị, hôm nay bạn Thi Ca đã vui vẻ trở lại lớp học với cánh tay phải hoàn toàn khoẻ mạnh. Vừa bước vào lớp, cả tập thể 4A đồng loạt vỗ tay rào rào chào đón bạn. Khi Thi Ca tiến về chỗ ngồi cũ, cô bạn thoáng chút ngập ngừng vì nhớ đến vệt phấn trắng từng chia đôi mặt bàn ngày nào. Thế nhưng, trên mặt bàn gỗ sạch bóng hôm nay chẳng còn dấu vết gì ngoài một hộp bút màu mới tinh đặt ngay ngắn. Minh đứng dậy, gương mặt hơi đỏ bừng vì ngại ngùng nhưng ánh mắt vô cùng chân thành, khẽ nói: “Tớ xin lỗi cậu vì trước kia đã ích kỉ. Từ giờ chúng mình cùng ngồi chung thật thoải mái cậu nhé!”. Nghe lời xin lỗi ấy, Thi Ca nở một nụ cười rạng rỡ sáng bừng cả khuôn mặt và vui vẻ đáp: “Tớ cảm ơn cậu, Minh tốt bụng lắm!”. Giờ Tập viết hôm đó, hai bạn cùng nhau nắn nót từng nét chữ mềm mại và ríu rít trò chuyện không ngớt. Kỉ niệm nhỏ bé ấy đã trở thành sợi dây gắn kết tuyệt đẹp, dạy cả hai hiểu rằng sự bao dung và sẻ chia luôn làm nên tình bạn bền lâu.`,
    hints: {
      step1: 'Mở đầu bằng một Trạng ngữ chỉ thời gian để nối tiếp tự nhiên với câu chuyện gốc.',
      step2: 'Thêm 1–2 lời thoại ngắn của nhân vật (đặt trong dấu ngoặc kép hoặc dùng dấu gạch ngang) để đoạn văn sinh động hơn.',
      step3: 'Khép đoạn bằng 1 câu nêu ý nghĩa đẹp đẽ của kết thúc mới.',
    },
    rubricGuide: 'Kết nối hợp lí, giàu nhân văn (1,5đ); bố cục đoạn văn rõ ràng (1,5đ); dùng từ gợi tả hay + TN/dấu câu (1đ); diễn đạt mạch lạc, chuẩn chính tả (1đ).',
  },
];
