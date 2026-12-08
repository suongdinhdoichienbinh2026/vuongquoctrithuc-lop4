import { ExamMeta, LessonMeta, TopicMeta } from '../types/curriculum';

export const IMPORTED_TOPICS: TopicMeta[] = [
  // =========================================================================
  // TOÁN 4 – TẬP 1
  // =========================================================================
  {
    id: 'toan_sgk_cd1',
    subjectId: 'toan',
    order: 1,
    title: 'Chủ đề 1: Ôn tập và bổ sung',
    description: 'Ôn tập các phép tính trong phạm vi 100 000, số chẵn – số lẻ, biểu thức chứa chữ và giải bài toán có ba bước tính.',
  },
  {
    id: 'toan_sgk_cd2',
    subjectId: 'toan',
    order: 2,
    title: 'Chủ đề 2: Góc và đơn vị đo góc',
    description: 'Nhận diện góc nhọn, góc vuông, góc tù, góc bẹt qua hình vẽ trực quan.',
  },
  {
    id: 'toan_sgk_cd3',
    subjectId: 'toan',
    order: 3,
    title: 'Chủ đề 3: Số có nhiều chữ số',
    description: 'Hàng và lớp, đọc viết các số trong phạm vi lớp triệu, so sánh, sắp xếp và làm tròn số.',
  },
  {
    id: 'toan_sgk_cd4',
    subjectId: 'toan',
    order: 4,
    title: 'Chủ đề 4: Một số đơn vị đo đại lượng',
    description: 'Đổi đơn vị đo khối lượng (yến, tạ, tấn), diện tích (dm², m²) và thời gian (giờ, phút, giây).',
  },
  {
    id: 'toan_sgk_cd5',
    subjectId: 'toan',
    order: 5,
    title: 'Chủ đề 5: Phép cộng và phép trừ',
    description: 'Thực hành đặt tính và tính phép cộng, phép trừ các số có nhiều chữ số.',
  },
  {
    id: 'toan_sgk_cd7',
    subjectId: 'toan',
    order: 6,
    title: 'Chủ đề 7: Ôn tập tổng hợp',
    description: 'Ôn tập chung gồm tính bằng cách thuận tiện và thống kê kiểm đếm.',
  },

  // =========================================================================
  // TIẾNG VIỆT 4
  // =========================================================================
  {
    id: 'tv_hk1_cd1',
    subjectId: 'tieng_viet',
    order: 1,
    title: 'Chuyên đề 1: Đọc hiểu văn bản truyện kể',
    description: 'Đọc hiểu các câu chuyện giàu ý nghĩa và trả lời câu hỏi về nhân vật, chi tiết, bài học cuộc sống.',
  },
  {
    id: 'tv_hk1_cd2',
    subjectId: 'tieng_viet',
    order: 2,
    title: 'Chuyên đề 2: Kiến thức Tiếng Việt – Từ loại, Dấu câu & Nhân hóa',
    description: 'Nhận diện danh từ, động từ, tính từ, công dụng dấu gạch ngang và thực hành đặt câu có biện pháp nhân hóa.',
  },
  {
    id: 'tv_hk1_cd3',
    subjectId: 'tieng_viet',
    order: 3,
    title: 'Chuyên đề 3: Tập làm văn',
    description: 'Thực hành viết bài văn thuật lại sự việc, tả cây cối và tả con vật.',
  },

  // =========================================================================
  // KHOA HỌC 4
  // =========================================================================
  {
    id: 'kh_sgk_cd1',
    subjectId: 'khoa_hoc',
    order: 1,
    title: 'Chủ đề 1: Chất',
    description: 'Tính chất và sự chuyển thể của nước, bảo vệ nguồn nước, không khí, bảo vệ bầu không khí trong lành và gió, bão.',
  },
  {
    id: 'kh_sgk_cd2',
    subjectId: 'khoa_hoc',
    order: 2,
    title: 'Chủ đề 2: Năng lượng',
    description: 'Ánh sáng và sự truyền ánh sáng, âm thanh và chống tiếng ồn, nhiệt độ, sự truyền nhiệt và vật dẫn nhiệt tốt – kém.',
  },
  {
    id: 'kh_sgk_cd3',
    subjectId: 'khoa_hoc',
    order: 3,
    title: 'Chủ đề 3: Thực vật và động vật',
    description: 'Thực vật cần gì để sống, động vật cần gì để sống và cách chăm sóc cây trồng, vật nuôi.',
  },

  // =========================================================================
  // LỊCH SỬ VÀ ĐỊA LÍ 4
  // =========================================================================
  {
    id: 'lsdl_sgk_cd0',
    subjectId: 'lich_su_dia_li',
    order: 1,
    title: 'Mở đầu',
    description: 'Làm quen với phương tiện học tập môn Lịch sử và Địa lí (bản đồ, biểu đồ, bảng số liệu, trục thời gian, hiện vật).',
  },
  {
    id: 'lsdl_sgk_cd1',
    subjectId: 'lich_su_dia_li',
    order: 2,
    title: 'Chủ đề 1: Địa phương em (Tỉnh, Thành phố)',
    description: 'Thiên nhiên, con người, bản đồ hành chính năm 2025 và lịch sử, văn hóa truyền thống Thành phố Hồ Chí Minh.',
  },
  {
    id: 'lsdl_sgk_cd2',
    subjectId: 'lich_su_dia_li',
    order: 3,
    title: 'Chủ đề 2: Trung du và miền núi phía Bắc',
    description: 'Thiên nhiên, dân cư, hoạt động sản xuất ở vùng Trung du và miền núi phía Bắc; Đền Hùng và lễ giỗ Tổ Hùng Vương.',
  },
  {
    id: 'lsdl_sgk_cd3',
    subjectId: 'lich_su_dia_li',
    order: 4,
    title: 'Chủ đề 3: Đồng bằng Bắc Bộ',
    description: 'Thiên nhiên, dân cư, văn hóa Đồng bằng Bắc Bộ, sông Hồng và văn minh sông Hồng, Thăng Long – Hà Nội và Văn Miếu – Quốc Tử Giám.',
  },

  // =========================================================================
  // CÔNG NGHỆ 4
  // =========================================================================
  {
    id: 'cn_sgk_p1',
    subjectId: 'cong_nghe',
    order: 1,
    title: 'Phần Một: Công nghệ và đời sống',
    description: 'Trọn bộ 6 bài học về hoa, cây cảnh: lợi ích, các loài phổ biến, vật liệu – dụng cụ, gieo hạt, trồng và chăm sóc trong chậu.',
  },

  // =========================================================================
  // TOÁN VIOLYMPIC LỚP 4 — VÒNG CẤP TRƯỜNG
  // =========================================================================
  {
    id: 'vio_cd1',
    subjectId: 'toan_violympic',
    order: 1,
    title: 'Chuyên đề 1: Số tự nhiên, hàng lớp & Quy luật dãy số',
    description:
      'Đọc, viết, so sánh, làm tròn số nhiều chữ số, phân tích cấu tạo số, số chẵn – số lẻ, đếm số và tìm quy luật dãy số.',
  },
  {
    id: 'vio_cd2',
    subjectId: 'toan_violympic',
    order: 2,
    title: 'Chuyên đề 2: Phép tính, biểu thức & Thành phần chưa biết',
    description:
      'Tính giá trị biểu thức có chứa chữ, phép cộng trừ nhiều chữ số, phép chia có dư, bất đẳng thức số và suy luận biểu tượng.',
  },
  {
    id: 'vio_cd3',
    subjectId: 'toan_violympic',
    order: 3,
    title: 'Chuyên đề 3: Đại lượng đo lường & Hình học trực quan',
    description:
      'Đổi đơn vị khối lượng, thời gian, thế kỉ, lịch, đếm góc tù – góc nhọn, chu vi – diện tích ghép hình và quan sát khối lập phương.',
  },
  {
    id: 'vio_cd4',
    subjectId: 'toan_violympic',
    order: 4,
    title: 'Chuyên đề 4: Giải toán có lời văn & Tư duy logic Violympic',
    description:
      'Toán nhiều bước, bài toán mua bán thừa – thiếu, yếu tố xác suất và suy luận logic nguyên lí Dirichlet.',
  },

  // =========================================================================
  // TIẾNG ANH 4 — ĐỀ CƯƠNG ÔN TẬP HỌC KÌ I (PHÂN CHIA THEO DẠNG BÀI)
  // =========================================================================
  {
    id: 'ta_cd1_tu_vung_chinh_ta',
    subjectId: 'tieng_anh',
    order: 1,
    title: 'Chuyên đề 1: Từ vựng — Sắp xếp chữ cái & Điền chữ còn thiếu',
    description:
      'Luyện chính tả từ vựng Units 1–10 gồm tên quốc gia, môn học, hoạt động hằng ngày và các thứ trong tuần (Parts 1, 6, 8, 19).',
  },
  {
    id: 'ta_cd2_dong_ho_thoi_gian',
    subjectId: 'tieng_anh',
    order: 2,
    title: 'Chuyên đề 2: Xem đồng hồ & Nói giờ tiếng Anh',
    description:
      'Quan sát mặt đồng hồ kim đọc giờ tiếng Anh và đọc giờ tiếng Anh chọn đúng mặt đồng hồ (Parts 4, 5).',
  },
  {
    id: 'ta_cd3_trac_nghiem_ngu_phap',
    subjectId: 'tieng_anh',
    order: 3,
    title: 'Chuyên đề 3: Trắc nghiệm Ngữ pháp & Chọn từ khác loại',
    description:
      'Luyện mẫu câu hỏi giờ, sinh hoạt, phân loại từ vựng (Odd one out) và trắc nghiệm ngữ pháp tổng hợp Units 1–10 (Parts 7, 9, 25).',
  },
  {
    id: 'ta_cd4_sap_xep_cau',
    subjectId: 'tieng_anh',
    order: 4,
    title: 'Chuyên đề 4: Sắp xếp từ thành câu hoàn chỉnh',
    description:
      'Thực hành ghép thẻ từ thành câu hỏi và câu trả lời chuẩn ngữ pháp về quốc tịch, thứ ngày, sinh nhật và khả năng (Parts 2, 13, 14).',
  },
  {
    id: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    subjectId: 'tieng_anh',
    order: 5,
    title: 'Chuyên đề 5: Điền từ, Chia dạng từ & Tìm sửa lỗi sai',
    description:
      'Luyện động từ to be (is/isn\'t/are/aren\'t, was/were), điền từ theo ngữ cảnh, chia danh từ số nhiều và sửa lỗi ngữ pháp (Parts 15, 18, 20, 21, 23).',
  },
  {
    id: 'ta_cd6_nhin_tranh_noi_cap',
    subjectId: 'tieng_anh',
    order: 6,
    title: 'Chuyên đề 6: Nhìn tranh, Nối cặp & Đánh dấu Đúng/Sai',
    description:
      'Quan sát tranh minh họa hoàn thành câu, nối câu hỏi – câu trả lời, ghép 16 thẻ tranh từ vựng và đánh dấu Tick/Cross (Parts 10, 12, 22, 24).',
  },
  {
    id: 'ta_cd7_doc_hieu_dich_cau',
    subjectId: 'tieng_anh',
    order: 7,
    title: 'Chuyên đề 7: Đọc hiểu đoạn văn & Dịch câu sang tiếng Anh',
    description:
      'Dịch câu giao tiếp Việt–Anh, đọc đoạn văn trả lời câu hỏi, điền từ vào chỗ trống và xác định Đúng/Sai theo bài đọc (Parts 3, 11, 16, 17).',
  },
];

export const IMPORTED_LESSONS: LessonMeta[] = [
  // =========================================================================
  // TOÁN 4 – TẬP 1
  // =========================================================================
  {
    id: 'toan_sgk_b2',
    subjectId: 'toan',
    topicId: 'toan_sgk_cd1',
    order: 1,
    title: 'Bài 2. Ôn tập các phép tính trong phạm vi 100 000',
    summary: 'Luyện phép nhân và phép chia số có nhiều chữ số trong phạm vi 100 000.',
    estimatedMinutes: 20,
  },
  {
    id: 'toan_sgk_b3',
    subjectId: 'toan',
    topicId: 'toan_sgk_cd1',
    order: 2,
    title: 'Bài 3. Số chẵn, số lẻ',
    summary: 'Nhận biết nhanh số chẵn và số lẻ dựa vào chữ số tận cùng hàng đơn vị.',
    estimatedMinutes: 5,
  },
  {
    id: 'toan_sgk_b4',
    subjectId: 'toan',
    topicId: 'toan_sgk_cd1',
    order: 3,
    title: 'Bài 4. Biểu thức chứa chữ',
    summary: 'Thay giá trị của chữ vào biểu thức và tính theo đúng thứ tự thực hiện phép tính.',
    estimatedMinutes: 6,
  },
  {
    id: 'toan_sgk_b5',
    subjectId: 'toan',
    topicId: 'toan_sgk_cd1',
    order: 4,
    title: 'Bài 5. Giải bài toán có ba bước tính',
    summary: 'Giải bài toán có lời văn tính diện tích hình chữ nhật, hình vuông và phần còn lại.',
    estimatedMinutes: 25,
  },
  {
    id: 'toan_sgk_b8',
    subjectId: 'toan',
    topicId: 'toan_sgk_cd2',
    order: 5,
    title: 'Bài 8. Góc nhọn, góc tù, góc bẹt',
    summary: 'Quan sát hình vẽ góc hình học để phân biệt chính xác góc nhọn, góc vuông, góc tù và góc bẹt.',
    estimatedMinutes: 12,
  },
  {
    id: 'toan_sgk_b11',
    subjectId: 'toan',
    topicId: 'toan_sgk_cd3',
    order: 6,
    title: 'Bài 11. Hàng và lớp',
    summary: 'Xác định chính xác giá trị của từng chữ số theo hàng và lớp trong số có nhiều chữ số.',
    estimatedMinutes: 12,
  },
  {
    id: 'toan_sgk_b12',
    subjectId: 'toan',
    topicId: 'toan_sgk_cd3',
    order: 7,
    title: 'Bài 12. Các số trong phạm vi lớp triệu',
    summary: 'Đọc và viết chính xác các số có bảy chữ số trong phạm vi lớp triệu.',
    estimatedMinutes: 12,
  },
  {
    id: 'toan_sgk_b14',
    subjectId: 'toan',
    topicId: 'toan_sgk_cd3',
    order: 8,
    title: 'Bài 14. So sánh các số có nhiều chữ số',
    summary: 'So sánh từng hàng từ trái sang phải để chọn phép so sánh đúng.',
    estimatedMinutes: 12,
  },
  {
    id: 'toan_sgk_b16',
    subjectId: 'toan',
    topicId: 'toan_sgk_cd3',
    order: 9,
    title: 'Bài 16. Luyện tập chung (Sắp xếp & Làm tròn số)',
    summary: 'Sắp xếp dãy 4 số có sáu chữ số theo thứ tự từ bé đến lớn và làm tròn số đến hàng nghìn.',
    estimatedMinutes: 15,
  },
  {
    id: 'toan_sgk_b21',
    subjectId: 'toan',
    topicId: 'toan_sgk_cd4',
    order: 10,
    title: 'Bài 21. Luyện tập chung (Đổi đơn vị đo đại lượng)',
    summary: 'Tổng hợp đổi đơn vị diện tích (m², dm²), khối lượng (tạ, kg) và thời gian (giờ, phút).',
    estimatedMinutes: 15,
  },
  {
    id: 'toan_sgk_b22',
    subjectId: 'toan',
    topicId: 'toan_sgk_cd5',
    order: 11,
    title: 'Bài 22. Phép cộng các số có nhiều chữ số',
    summary: 'Thực hành phép cộng các số có sáu chữ số có nhớ và không nhớ.',
    estimatedMinutes: 15,
  },
  {
    id: 'toan_sgk_b23',
    subjectId: 'toan',
    topicId: 'toan_sgk_cd5',
    order: 12,
    title: 'Bài 23. Phép trừ các số có nhiều chữ số',
    summary: 'Thực hành phép trừ các số có sáu chữ số có nhớ sang hàng liền kề.',
    estimatedMinutes: 15,
  },
  {
    id: 'toan_sgk_b37',
    subjectId: 'toan',
    topicId: 'toan_sgk_cd7',
    order: 13,
    title: 'Bài 37. Ôn tập chung (Tính thuận tiện & Thống kê kiểm đếm)',
    summary: 'Luyện tính bằng cách thuận tiện và đọc bảng kiểm đếm xác suất.',
    estimatedMinutes: 20,
  },

  // =========================================================================
  // TIẾNG VIỆT 4
  // =========================================================================
  {
    id: 'tv_hk1_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk1_cd1',
    order: 1,
    title: 'Bài 1. Trắc nghiệm đọc hiểu truyện kể',
    summary: 'Đọc văn bản và trả lời các câu hỏi trắc nghiệm tìm chi tiết, ý nghĩa nhân vật.',
    estimatedMinutes: 15,
  },
  {
    id: 'tv_hk1_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk1_cd1',
    order: 2,
    title: 'Bài 2. Tự luận đọc hiểu – Bài học & Ứng xử',
    summary: 'Trả lời các câu hỏi tự luận phân tích nội dung truyện, nêu bài học và cách ứng xử.',
    estimatedMinutes: 20,
  },
  {
    id: 'tv_hk1_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk1_cd2',
    order: 3,
    title: 'Bài 3. Từ loại, Dấu gạch ngang & Biện pháp nhân hóa',
    summary: 'Phân biệt danh từ, động từ, tính từ, dấu câu và câu có hình ảnh nhân hóa.',
    estimatedMinutes: 10,
  },
  {
    id: 'tv_hk1_b4',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk1_cd2',
    order: 4,
    title: 'Bài 4. Thực hành đặt câu & Viết câu nhân hóa',
    summary: 'Thực hành đặt câu đúng ngữ pháp, đúng nghĩa và tả đồ vật bằng biện pháp nhân hóa.',
    estimatedMinutes: 15,
  },
  {
    id: 'tv_hk1_b5',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk1_cd3',
    order: 5,
    title: 'Bài 5. Luyện viết bài văn',
    summary: 'Viết bài văn thuật lại sự việc, tả cây cối, tả con vật kèm bài tham khảo.',
    estimatedMinutes: 30,
  },

  // =========================================================================
  // KHOA HỌC 4
  // =========================================================================
  {
    id: 'kh_sgk_b1',
    subjectId: 'khoa_hoc',
    topicId: 'kh_sgk_cd1',
    order: 1,
    title: 'Bài 1. Tính chất của nước và nước với cuộc sống',
    summary: 'Tìm hiểu nước không màu, không mùi, không vị, không có hình dạng nhất định và tính hòa tan, thấm qua.',
    estimatedMinutes: 10,
  },
  {
    id: 'kh_sgk_b2',
    subjectId: 'khoa_hoc',
    topicId: 'kh_sgk_cd1',
    order: 2,
    title: 'Bài 2. Sự chuyển thể của nước và vòng tuần hoàn của nước trong tự nhiên',
    summary: 'Nhận biết các quá trình nóng chảy, đông đặc, bay hơi, ngưng tụ qua sơ đồ và tình huống thực tế.',
    estimatedMinutes: 10,
  },
  {
    id: 'kh_sgk_b3',
    subjectId: 'khoa_hoc',
    topicId: 'kh_sgk_cd1',
    order: 3,
    title: 'Bài 3. Sự ô nhiễm và bảo vệ nguồn nước. Một số cách làm sạch nước',
    summary: 'Đề xuất hành động thiết thực giữ sạch hồ, sông và bảo vệ nguồn nước sinh hoạt.',
    estimatedMinutes: 8,
  },
  {
    id: 'kh_sgk_b4',
    subjectId: 'khoa_hoc',
    topicId: 'kh_sgk_cd1',
    order: 4,
    title: 'Bài 4. Không khí có ở đâu? Tính chất và thành phần của không khí',
    summary: 'Nhận biết sự tồn tại của không khí, hình dạng trong vật chứa và tỉ lệ khí ni-tơ, ô-xi.',
    estimatedMinutes: 10,
  },
  {
    id: 'kh_sgk_b5',
    subjectId: 'khoa_hoc',
    topicId: 'kh_sgk_cd1',
    order: 5,
    title: 'Bài 5. Vai trò của không khí và bảo vệ bầu không khí trong lành',
    summary: 'Giải thích tác hại của khói bụi khi đốt rác, lá cây và đề xuất việc làm bảo vệ không khí sạch.',
    estimatedMinutes: 8,
  },
  {
    id: 'kh_sgk_b6',
    subjectId: 'khoa_hoc',
    topicId: 'kh_sgk_cd1',
    order: 6,
    title: 'Bài 6. Gió, bão và phòng chống bão',
    summary: 'Nhận biết tác hại của gió bão mạnh và các biện pháp ứng xử an toàn khi có bão.',
    estimatedMinutes: 8,
  },
  {
    id: 'kh_sgk_b8',
    subjectId: 'khoa_hoc',
    topicId: 'kh_sgk_cd2',
    order: 7,
    title: 'Bài 8. Ánh sáng và sự truyền ánh sáng',
    summary: 'Phân biệt vật tự phát sáng với vật được chiếu sáng, sự truyền thẳng ánh sáng và sự tạo bóng.',
    estimatedMinutes: 12,
  },
  {
    id: 'kh_sgk_b9',
    subjectId: 'khoa_hoc',
    topicId: 'kh_sgk_cd2',
    order: 8,
    title: 'Bài 9. Vai trò của ánh sáng',
    summary: 'Hiểu vai trò của ánh sáng đối với sinh vật và cách bảo vệ đôi mắt khi học tập.',
    estimatedMinutes: 6,
  },
  {
    id: 'kh_sgk_b10',
    subjectId: 'khoa_hoc',
    topicId: 'kh_sgk_cd2',
    order: 9,
    title: 'Bài 10. Âm thanh và sự truyền âm thanh',
    summary: 'Xác định vật rung động phát ra âm thanh và con đường truyền âm qua các môi trường.',
    estimatedMinutes: 8,
  },
  {
    id: 'kh_sgk_b11',
    subjectId: 'khoa_hoc',
    topicId: 'kh_sgk_cd2',
    order: 10,
    title: 'Bài 11. Âm thanh trong cuộc sống',
    summary: 'Ứng dụng của âm thanh và biện pháp giảm tiếng ồn, bảo vệ thính giác trong sinh hoạt.',
    estimatedMinutes: 8,
  },
  {
    id: 'kh_sgk_b12',
    subjectId: 'khoa_hoc',
    topicId: 'kh_sgk_cd2',
    order: 11,
    title: 'Bài 12. Nhiệt độ và sự truyền nhiệt',
    summary: 'Xác định chiều truyền nhiệt từ vật nóng sang vật lạnh và giải thích sự tăng, giảm nhiệt độ.',
    estimatedMinutes: 8,
  },
  {
    id: 'kh_sgk_b13',
    subjectId: 'khoa_hoc',
    topicId: 'kh_sgk_cd2',
    order: 12,
    title: 'Bài 13. Vật dẫn nhiệt tốt, vật dẫn nhiệt kém',
    summary: 'So sánh tính dẫn nhiệt của gỗ, nhựa và kim loại để chọn dụng cụ nhà bếp an toàn.',
    estimatedMinutes: 8,
  },
  {
    id: 'kh_sgk_b15',
    subjectId: 'khoa_hoc',
    topicId: 'kh_sgk_cd3',
    order: 13,
    title: 'Bài 15. Thực vật cần gì để sống?',
    summary: 'Xác định các yếu tố nước, chất khoáng, không khí, ánh sáng, nhiệt độ và vai trò của rễ, lá.',
    estimatedMinutes: 8,
  },
  {
    id: 'kh_sgk_b16',
    subjectId: 'khoa_hoc',
    topicId: 'kh_sgk_cd3',
    order: 14,
    title: 'Bài 16. Động vật cần gì để sống?',
    summary: 'Phân tích nhu cầu thức ăn, nước, không khí, ánh sáng, nhiệt độ và trao đổi chất ở động vật.',
    estimatedMinutes: 15,
  },
  {
    id: 'kh_sgk_b17',
    subjectId: 'khoa_hoc',
    topicId: 'kh_sgk_cd3',
    order: 15,
    title: 'Bài 17. Chăm sóc cây trồng, vật nuôi',
    summary: 'Vận dụng kiến thức nhu cầu sống để chăm sóc cây trồng và vật nuôi đúng khoa học.',
    estimatedMinutes: 6,
  },

  // =========================================================================
  // LỊCH SỬ VÀ ĐỊA LÍ 4
  // =========================================================================
  {
    id: 'lsdl_sgk_b1',
    subjectId: 'lich_su_dia_li',
    topicId: 'lsdl_sgk_cd0',
    order: 1,
    title: 'Bài 1. Làm quen với phương tiện học tập môn Lịch sử và Địa lí',
    summary: 'Nhận diện bản đồ, trục thời gian, biểu đồ, bảng số liệu và hiện vật lịch sử.',
    estimatedMinutes: 10,
  },
  {
    id: 'lsdl_sgk_b2',
    subjectId: 'lich_su_dia_li',
    topicId: 'lsdl_sgk_cd1',
    order: 2,
    title: 'Bài 2. Thiên nhiên và con người ở địa phương em',
    summary: 'Quan sát bản đồ hành chính Việt Nam 2025 xác định vị trí và tìm hiểu hoạt động kinh tế TP. Hồ Chí Minh.',
    estimatedMinutes: 15,
  },
  {
    id: 'lsdl_sgk_b3',
    subjectId: 'lich_su_dia_li',
    topicId: 'lsdl_sgk_cd1',
    order: 3,
    title: 'Bài 3. Lịch sử và văn hóa truyền thống địa phương em',
    summary: 'Tìm hiểu ẩm thực cơm tấm, lễ hội Tết Trung thu và nét đẹp truyền thống của địa phương.',
    estimatedMinutes: 8,
  },
  {
    id: 'lsdl_sgk_b4',
    subjectId: 'lich_su_dia_li',
    topicId: 'lsdl_sgk_cd2',
    order: 4,
    title: 'Bài 4. Thiên nhiên vùng Trung du và miền núi phía Bắc',
    summary: 'Đặc điểm địa hình đồi núi và biện pháp trồng rừng, phòng chống sạt lở đất, cháy rừng.',
    estimatedMinutes: 10,
  },
  {
    id: 'lsdl_sgk_b5',
    subjectId: 'lich_su_dia_li',
    topicId: 'lsdl_sgk_cd2',
    order: 5,
    title: 'Bài 5. Dân cư và hoạt động sản xuất ở vùng Trung du và miền núi phía Bắc',
    summary: 'Nhận biết các dân tộc sinh sống trong vùng và cách khai thác tự nhiên (ruộng bậc thang, thủy điện).',
    estimatedMinutes: 14,
  },
  {
    id: 'lsdl_sgk_b7',
    subjectId: 'lich_su_dia_li',
    topicId: 'lsdl_sgk_cd2',
    order: 6,
    title: 'Bài 7. Đền Hùng và lễ giỗ Tổ Hùng Vương',
    summary: 'Quan sát sơ đồ khu di tích Đền Hùng, truyền thuyết Lạc Long Quân – Âu Cơ và lễ giỗ Tổ 10/3 âm lịch.',
    estimatedMinutes: 10,
  },
  {
    id: 'lsdl_sgk_b8',
    subjectId: 'lich_su_dia_li',
    topicId: 'lsdl_sgk_cd3',
    order: 7,
    title: 'Bài 8. Thiên nhiên vùng Đồng bằng Bắc Bộ',
    summary: 'Tìm hiểu địa hình bằng phẳng, đất phù sa màu mỡ, hệ thống đê và bảo vệ môi trường nước.',
    estimatedMinutes: 8,
  },
  {
    id: 'lsdl_sgk_b9',
    subjectId: 'lich_su_dia_li',
    topicId: 'lsdl_sgk_cd3',
    order: 8,
    title: 'Bài 9. Dân cư và hoạt động sản xuất ở vùng Đồng bằng Bắc Bộ',
    summary: 'Hoạt động trồng lúa nước, nghề thủ công truyền thống và sinh hoạt của cư dân đồng bằng.',
    estimatedMinutes: 8,
  },
  {
    id: 'lsdl_sgk_b10',
    subjectId: 'lich_su_dia_li',
    topicId: 'lsdl_sgk_cd3',
    order: 9,
    title: 'Bài 10. Một số nét văn hóa ở vùng Đồng bằng Bắc Bộ',
    summary: 'Khám phá làng quê truyền thống, lễ hội và đời sống văn hóa vùng Đồng bằng Bắc Bộ.',
    estimatedMinutes: 6,
  },
  {
    id: 'lsdl_sgk_b11',
    subjectId: 'lich_su_dia_li',
    topicId: 'lsdl_sgk_cd3',
    order: 10,
    title: 'Bài 11. Sông Hồng và văn minh sông Hồng',
    summary: 'Các tên gọi của sông Hồng, hoa văn trống đồng Ngọc Lũ và ý thức giữ gìn dòng sông.',
    estimatedMinutes: 10,
  },
  {
    id: 'lsdl_sgk_b12',
    subjectId: 'lich_su_dia_li',
    topicId: 'lsdl_sgk_cd3',
    order: 11,
    title: 'Bài 12. Thăng Long – Hà Nội',
    summary: 'Tìm hiểu lịch sử, vị trí và các hoạt động quảng bá, giữ gìn nét đẹp Thủ đô Hà Nội.',
    estimatedMinutes: 10,
  },
  {
    id: 'lsdl_sgk_b13',
    subjectId: 'lich_su_dia_li',
    topicId: 'lsdl_sgk_cd3',
    order: 12,
    title: 'Bài 13. Văn Miếu – Quốc Tử Giám',
    summary: 'Vai trò của Văn Miếu – Quốc Tử Giám, bia tiến sĩ và truyền thống hiếu học của dân tộc.',
    estimatedMinutes: 8,
  },

  // =========================================================================
  // CÔNG NGHỆ 4
  // =========================================================================
  {
    id: 'cn_sgk_b1',
    subjectId: 'cong_nghe',
    topicId: 'cn_sgk_p1',
    order: 1,
    title: 'Bài 1. Lợi ích của hoa, cây cảnh đối với đời sống',
    summary: 'Trình bày vai trò trang trí, làm quà tặng, tạo không gian xanh và đề xuất bố trí cây cảnh an toàn.',
    estimatedMinutes: 12,
  },
  {
    id: 'cn_sgk_b2',
    subjectId: 'cong_nghe',
    topicId: 'cn_sgk_p1',
    order: 2,
    title: 'Bài 2. Một số loại hoa, cây cảnh phổ biến',
    summary: 'Nhận biết đặc điểm hoa hướng dương, hoa giấy, hoa đào, mai vàng, hoa sen, lan hồ điệp, sen đá, lưỡi hổ, trầu bà.',
    estimatedMinutes: 12,
  },
  {
    id: 'cn_sgk_b3',
    subjectId: 'cong_nghe',
    topicId: 'cn_sgk_p1',
    order: 3,
    title: 'Bài 3. Vật liệu và dụng cụ trồng hoa, cây cảnh trong chậu',
    summary: 'Đặc điểm các loại chậu (nhựa, đất nung, sành, sứ, gỗ), các loại giá thể và cách dùng dụng cụ làm vườn.',
    estimatedMinutes: 15,
  },
  {
    id: 'cn_sgk_b4',
    subjectId: 'cong_nghe',
    topicId: 'cn_sgk_p1',
    order: 4,
    title: 'Bài 4. Gieo hạt hoa, cây cảnh trong chậu',
    summary: 'Thực hành đúng thứ tự các bước chuẩn bị, cho giá thể, gieo hạt, phủ giá thể và tưới giữ ẩm.',
    estimatedMinutes: 12,
  },
  {
    id: 'cn_sgk_b5',
    subjectId: 'cong_nghe',
    topicId: 'cn_sgk_p1',
    order: 5,
    title: 'Bài 5. Trồng hoa, cây cảnh trong chậu',
    summary: 'Quy trình trồng cây hoa con vào chậu: tạo hốc, tháo bầu nhẹ nhàng, đặt cây, lấp giá thể và cố định gốc.',
    estimatedMinutes: 12,
  },
  {
    id: 'cn_sgk_b6',
    subjectId: 'cong_nghe',
    topicId: 'cn_sgk_p1',
    order: 6,
    title: 'Bài 6. Chăm sóc hoa, cây cảnh trong chậu',
    summary: 'Kĩ thuật tưới nước, bón phân, làm cỏ, cắt tỉa lá khô và xử lí tình huống úng nước, sâu hại, gió mạnh.',
    estimatedMinutes: 15,
  },

  // =========================================================================
  // TOÁN VIOLYMPIC LỚP 4
  // =========================================================================
  {
    id: 'vio_b1',
    subjectId: 'toan_violympic',
    topicId: 'vio_cd1',
    order: 1,
    title: 'Bài 1. Cấu tạo số nhiều chữ số, so sánh và làm tròn số',
    summary: 'Đọc số, nhận biết số tròn triệu, giá trị chữ số theo hàng, tìm mật khẩu 7 chữ số và làm tròn liên tiếp.',
    estimatedMinutes: 15,
  },
  {
    id: 'vio_b2',
    subjectId: 'toan_violympic',
    topicId: 'vio_cd1',
    order: 2,
    title: 'Bài 2. Số chẵn, số lẻ, đếm số và quy luật dãy số',
    summary: 'Tính chất chẵn lẻ, đường đi số chẵn, tổng hai số chẵn liên tiếp, đếm số lẻ 6 chữ số và dãy số quy luật.',
    estimatedMinutes: 15,
  },
  {
    id: 'vio_b3',
    subjectId: 'toan_violympic',
    topicId: 'vio_cd2',
    order: 3,
    title: 'Bài 3. Biểu thức chứa chữ và tính chất phép cộng, phép trừ',
    summary: 'Tính giá trị biểu thức, tìm giá trị nhỏ nhất của biểu thức chứa chữ và quy luật thay đổi hiệu khi giảm số bị trừ.',
    estimatedMinutes: 15,
  },
  {
    id: 'vio_b4',
    subjectId: 'toan_violympic',
    topicId: 'vio_cd2',
    order: 4,
    title: 'Bài 4. Phép chia có dư, bất đẳng thức số và suy luận biểu tượng',
    summary: 'Tìm số chia trong phép chia có dư, tìm số lớn nhất thỏa mãn bất đẳng thức và giải hệ phép tính hình vuông – hình thoi.',
    estimatedMinutes: 15,
  },
  {
    id: 'vio_b5',
    subjectId: 'toan_violympic',
    topicId: 'vio_cd3',
    order: 5,
    title: 'Bài 5. Đo khối lượng, thời gian, thế kỉ và bài toán lịch',
    summary: 'Đổi yến – tạ – tấn, xác định năm cuối thế kỉ XIX, ước lượng thời gian, tính giờ thức dậy và tìm thứ trong tháng.',
    estimatedMinutes: 15,
  },
  {
    id: 'vio_b6',
    subjectId: 'toan_violympic',
    topicId: 'vio_cd3',
    order: 6,
    title: 'Bài 6. Góc, chu vi – diện tích ghép hình và khối lập phương',
    summary: 'Đếm góc tù, nhận biết góc nhọn, cắt ghép hình vuông – hình chữ nhật, lát gạch và quan sát hình chiếu khối lập phương.',
    estimatedMinutes: 20,
  },
  {
    id: 'vio_b7',
    subjectId: 'toan_violympic',
    topicId: 'vio_cd4',
    order: 7,
    title: 'Bài 7. Toán lời văn nhiều bước, mua bán và thừa – thiếu',
    summary: 'Sắp xếp trình tự các bước giải toán có lời văn, tính tổng tiền mua đồ chơi và giải bài toán mua bánh thừa – thiếu.',
    estimatedMinutes: 15,
  },
  {
    id: 'vio_b8',
    subjectId: 'toan_violympic',
    topicId: 'vio_cd4',
    order: 8,
    title: 'Bài 8. Xác suất trực quan và suy luận logic Dirichlet',
    summary: 'Nhận biết sự kiện chắc chắn – có thể – không thể và suy luận số bút đỏ, bút xanh theo nguyên lí Dirichlet.',
    estimatedMinutes: 12,
  },

  // =========================================================================
  // TIẾNG ANH 4 — 25 BÀI HỌC THEO DẠNG BÀI (PARTS 1–25)
  // =========================================================================
  {
    id: 'ta_b1_xep_chu_quoc_gia',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    order: 1,
    title: 'Dạng 1A. Sắp xếp chữ cái thành tên quốc gia (Part 1)',
    summary: 'Ôn chính tả 8 tên quốc gia quen thuộc: England, Britain, Japan, Australia, Vietnam, Malaysia, Thailand, France.',
    estimatedMinutes: 8,
  },
  {
    id: 'ta_b2_xep_chu_mon_hoc',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    order: 2,
    title: 'Dạng 1B. Sắp xếp chữ cái thành tên môn học (Part 19)',
    summary: 'Sắp xếp chữ cái tạo thành 6 môn học: Music, English, Science, Maths, Art, Vietnamese.',
    estimatedMinutes: 6,
  },
  {
    id: 'ta_b3_dien_chu_con_thieu_1',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    order: 3,
    title: 'Dạng 1C. Điền chữ cái còn thiếu — Sinh hoạt & Quốc gia (Part 6)',
    summary: 'Hoàn thiện chính tả 16 từ và cụm từ về hoạt động hằng ngày, bữa ăn, món ăn, thể thao và tên nước.',
    estimatedMinutes: 12,
  },
  {
    id: 'ta_b4_dien_chu_con_thieu_2',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    order: 4,
    title: 'Dạng 1D. Điền chữ cái còn thiếu — Thứ trong tuần & Hoạt động (Part 8)',
    summary: 'Hoàn thiện chính tả các thứ trong tuần (Monday, Wednesday, Sunday) và cụm hoạt động thường gặp.',
    estimatedMinutes: 8,
  },
  {
    id: 'ta_b5_xem_dong_ho_viet_gio',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd2_dong_ho_thoi_gian',
    order: 5,
    title: 'Dạng 2A. Quan sát đồng hồ và chọn giờ tiếng Anh (Part 4)',
    summary: 'Đọc đúng 6 mặt đồng hồ kim theo mẫu giờ chẵn (o\'clock), giờ rưỡi (thirty) và giờ lẻ (forty-five).',
    estimatedMinutes: 8,
  },
  {
    id: 'ta_b6_doc_gio_chon_dong_ho',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd2_dong_ho_thoi_gian',
    order: 6,
    title: 'Dạng 2B. Đọc giờ tiếng Anh và chọn mặt đồng hồ đúng (Part 5)',
    summary: 'Đọc giờ viết bằng chữ tiếng Anh và chọn mặt đồng hồ có vị trí kim giờ – kim phút chính xác.',
    estimatedMinutes: 8,
  },
  {
    id: 'ta_b7_trac_nghiem_gio_sinh_hoat',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd3_trac_nghiem_ngu_phap',
    order: 7,
    title: 'Dạng 3A. Trắc nghiệm hỏi giờ & sinh hoạt hằng ngày (Part 7)',
    summary: 'Luyện 10 câu trắc nghiệm mẫu câu What time is it?, What time do/does..., giới từ "at" và bữa ăn.',
    estimatedMinutes: 10,
  },
  {
    id: 'ta_b8_chon_tu_khac_loai',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd3_trac_nghiem_ngu_phap',
    order: 8,
    title: 'Dạng 3B. Chọn từ khác loại — Odd one out (Part 9)',
    summary: 'Phân biệt nhóm từ theo chủ đề: buổi trong ngày, thứ trong tuần, đồ ăn và màu sắc.',
    estimatedMinutes: 6,
  },
  {
    id: 'ta_b9_trac_nghiem_tong_hop',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd3_trac_nghiem_ngu_phap',
    order: 9,
    title: 'Dạng 3C. Trắc nghiệm ngữ pháp tổng hợp Units 1–10 (Part 25)',
    summary: 'Tổng hợp 10 câu hỏi về động từ to be, hỏi tuổi, How many, can, Would you like và từ để hỏi.',
    estimatedMinutes: 10,
  },
  {
    id: 'ta_b10_xep_cau_co_ban',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd4_sap_xep_cau',
    order: 10,
    title: 'Dạng 4A. Sắp xếp câu về quốc tịch, môn học & ăn uống (Part 2)',
    summary: 'Ghép thẻ từ thành 5 câu chuẩn cấu trúc Units 1–4.',
    estimatedMinutes: 8,
  },
  {
    id: 'ta_b11_xep_cau_thu_ngay_sinh_nhat',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd4_sap_xep_cau',
    order: 11,
    title: 'Dạng 4B. Sắp xếp câu về thứ, sinh nhật & bạn bè (Part 13)',
    summary: 'Ghép thẻ từ thành 6 câu hỏi – đáp về thứ trong tuần, tháng sinh nhật và hoạt động cuối tuần.',
    estimatedMinutes: 10,
  },
  {
    id: 'ta_b12_xep_cau_kha_nang_hoat_dong',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd4_sap_xep_cau',
    order: 12,
    title: 'Dạng 4C. Sắp xếp câu với "can" & lịch hoạt động (Part 14)',
    summary: 'Ghép thẻ từ thành 7 câu hỏi và câu khẳng định về khả năng (can) và lịch chơi đàn, đá bóng.',
    estimatedMinutes: 10,
  },
  {
    id: 'ta_b13_dong_tu_tobe_hien_tai',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    order: 13,
    title: 'Dạng 5A. Điền "is / isn\'t / are / aren\'t" (Part 15)',
    summary: 'Phân biệt chủ ngữ số ít – số nhiều và chọn đúng cặp khẳng định – phủ định của động từ to be.',
    estimatedMinutes: 8,
  },
  {
    id: 'ta_b14_chon_tu_hoan_thanh_cau',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    order: 14,
    title: 'Dạng 5B. Chọn từ trong khung hoàn thành câu (Part 18)',
    summary: 'Vận dụng 6 từ vựng trọng tâm (has, like, can, subject, subjects, name) điền vào ngữ cảnh phù hợp.',
    estimatedMinutes: 8,
  },
  {
    id: 'ta_b15_tim_va_sua_loi_sai',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    order: 15,
    title: 'Dạng 5C. Tìm lỗi sai và sửa lại cho đúng (Part 20)',
    summary: 'Phát hiện 5 lỗi ngữ pháp phổ biến: hòa hợp chủ–vị, How many/much, There is/are, do/does và What\'s.',
    estimatedMinutes: 8,
  },
  {
    id: 'ta_b16_chia_danh_tu_so_nhieu',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    order: 16,
    title: 'Dạng 5D. Chia danh từ số ít – số nhiều (Part 21)',
    summary: 'Nhận biết dấu hiệu số ít (does) và số nhiều (How many, Those are, these, two) để chia đúng danh từ.',
    estimatedMinutes: 8,
  },
  {
    id: 'ta_b17_dong_tu_was_were',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    order: 17,
    title: 'Dạng 5E. Nhìn tranh điền "was" hoặc "were" (Part 23)',
    summary: 'Luyện thì quá khứ đơn (Unit 10) với các địa điểm zoo, countryside, beach, campsite.',
    estimatedMinutes: 6,
  },
  {
    id: 'ta_b18_nhin_tranh_hoan_thanh_cau',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd6_nhin_tranh_noi_cap',
    order: 18,
    title: 'Dạng 6A. Nhìn tranh hoàn thành câu (Part 10)',
    summary: 'Quan sát 6 tranh minh họa quốc kì và hoạt động cuối tuần để điền đúng từ/cụm từ còn thiếu.',
    estimatedMinutes: 8,
  },
  {
    id: 'ta_b19_noi_hoi_dap',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd6_nhin_tranh_noi_cap',
    order: 19,
    title: 'Dạng 6B. Nối câu hỏi với câu trả lời tương ứng (Part 12)',
    summary: 'Ghép 5 cặp câu hỏi – trả lời về thứ, hoạt động, giờ, sinh nhật và ngày tháng.',
    estimatedMinutes: 6,
  },
  {
    id: 'ta_b20_noi_tranh_tu_vung',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd6_nhin_tranh_noi_cap',
    order: 20,
    title: 'Dạng 6C. Ghép 16 tranh với từ vựng tiếng Anh (Part 22)',
    summary: 'Thực hành 4 bảng nối tranh với từ vựng về môn học, môn thể thao, tháng trong năm và hoạt động.',
    estimatedMinutes: 10,
  },
  {
    id: 'ta_b21_nhin_tranh_tick_cross',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd6_nhin_tranh_noi_cap',
    order: 21,
    title: 'Dạng 6D. Nhìn tranh đánh dấu Đúng (✓) hay Sai (×) (Part 24)',
    summary: 'Đối chiếu câu mô tả địa điểm kì nghỉ với 4 tranh minh họa để xác định Đúng (Tick) hoặc Sai (Cross).',
    estimatedMinutes: 6,
  },
  {
    id: 'ta_b22_dich_cau_tieng_anh',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd7_doc_hieu_dich_cau',
    order: 22,
    title: 'Dạng 7A. Dịch câu giao tiếp sang tiếng Anh (Part 3)',
    summary: 'Luyện dịch 5 mẫu câu chào hỏi và hỏi – đáp quê quán từ tiếng Việt sang tiếng Anh.',
    estimatedMinutes: 8,
  },
  {
    id: 'ta_b23_doc_hieu_tra_loi_nhi',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd7_doc_hieu_dich_cau',
    order: 23,
    title: 'Dạng 7B. Đọc hiểu lịch sinh hoạt của Nhi (Part 11)',
    summary: 'Đọc đoạn văn về lịch đi học và chơi cầu lông của bạn Nhi rồi trả lời 3 câu hỏi.',
    estimatedMinutes: 8,
  },
  {
    id: 'ta_b24_doc_hieu_dien_tu_linh',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd7_doc_hieu_dich_cau',
    order: 24,
    title: 'Dạng 7C. Đọc hiểu tiệc sinh nhật của Linh (Part 16)',
    summary: 'Đọc đoạn văn mô tả bữa tiệc sinh nhật của Linh và điền thông tin còn thiếu vào 4 câu.',
    estimatedMinutes: 8,
  },
  {
    id: 'ta_b25_doc_hieu_dung_sai_alice',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd7_doc_hieu_dich_cau',
    order: 25,
    title: 'Dạng 7D. Đọc hiểu về Alice và bạn bè — True / False (Part 17)',
    summary: 'Đọc đoạn văn giới thiệu Alice, Thu Huyền, Jack, Maria và chọn Đúng/Sai cho 5 nhận định.',
    estimatedMinutes: 8,
  },
];

// =========================================================================
// 51 BỘ ĐỀ ÔN TẬP — ĐÁNH SỐ GỌN RÕ, KHÔNG TÓM TẮT ĐỀ, KHÔNG TIÊU ĐỀ TRƯỜNG/THI
// =========================================================================
const TOAN_PDF_EXAMS: ExamMeta[] = [
  {
    id: 'toan_pdf_de00',
    subjectId: 'toan',
    code: 'Đề số 01',
    title: 'Đề ôn tập số 01',
    description: '',
    durationMinutes: 40,
    difficulty: 'co_ban',
  },
  ...Array.from({ length: 14 }, (_, idx) => {
    const idCode = String(idx + 1).padStart(2, '0');
    const displayNum = String(idx + 2).padStart(2, '0');
    return {
      id: `toan_pdf_de${idCode}`,
      subjectId: 'toan' as const,
      code: `Đề số ${displayNum}`,
      title: `Đề ôn tập số ${displayNum}`,
      description: '',
      durationMinutes: 40,
      difficulty: idx + 2 >= 11 ? ('nang_cao' as const) : ('co_ban' as const),
    };
  }),
];

const TIENG_VIET_PDF_EXAMS: ExamMeta[] = ['101', '102', '103', '104', '105', '106'].map(
  (code, idx) => {
    const displayNum = String(idx + 1).padStart(2, '0');
    return {
      id: `tv_pdf_de${code}`,
      subjectId: 'tieng_viet' as const,
      code: `Đề số ${displayNum}`,
      title: `Đề ôn tập số ${displayNum}`,
      description: '',
      durationMinutes: 60,
      difficulty: idx >= 3 ? ('nang_cao' as const) : ('co_ban' as const),
    };
  },
);

const KHOA_HOC_PDF_EXAMS: ExamMeta[] = Array.from({ length: 10 }, (_, idx) => {
  const num = idx + 1;
  const code = String(num).padStart(2, '0');
  return {
    id: `kh_pdf_de${code}`,
    subjectId: 'khoa_hoc' as const,
    code: `Đề số ${code}`,
    title: `Đề ôn tập số ${code}`,
    description: '',
    durationMinutes: 40,
    difficulty: num >= 6 ? ('nang_cao' as const) : ('co_ban' as const),
  };
});

const LICH_SU_PDF_EXAMS: ExamMeta[] = Array.from({ length: 10 }, (_, idx) => {
  const num = idx + 1;
  const code = String(num).padStart(2, '0');
  return {
    id: `lsdl_pdf_de${code}`,
    subjectId: 'lich_su_dia_li' as const,
    code: `Đề số ${code}`,
    title: `Đề ôn tập số ${code}`,
    description: '',
    durationMinutes: 40,
    difficulty: num >= 6 ? ('nang_cao' as const) : ('co_ban' as const),
  };
});

const CONG_NGHE_PDF_EXAMS: ExamMeta[] = Array.from({ length: 10 }, (_, idx) => {
  const num = idx + 1;
  const code = String(num).padStart(2, '0');
  return {
    id: `cn_pdf_de${code}`,
    subjectId: 'cong_nghe' as const,
    code: `Đề số ${code}`,
    title: `Đề ôn tập số ${code}`,
    description: '',
    durationMinutes: 35,
    difficulty: num >= 6 ? ('nang_cao' as const) : ('co_ban' as const),
  };
});

const TOAN_VIOLYMPIC_EXAMS: ExamMeta[] = [
  {
    id: 'vio_vtruong_de01',
    subjectId: 'toan_violympic',
    code: 'Vòng cấp trường · Mã đề 01',
    title: 'Vòng Cấp Trường — Mã đề 01',
    description: '30 câu hỏi Toán Violympic lớp 4 Vòng Cấp Trường (trắc nghiệm và điền đáp án nhanh).',
    durationMinutes: 30,
    difficulty: 'co_ban',
  },
  {
    id: 'vio_vtruong_de02',
    subjectId: 'toan_violympic',
    code: 'Vòng cấp trường · Mã đề 02',
    title: 'Vòng Cấp Trường — Mã đề 02',
    description: '30 câu hỏi Toán Violympic lớp 4 Vòng Cấp Trường gồm toán quy luật, hình học, xác suất và tư duy logic.',
    durationMinutes: 30,
    difficulty: 'nang_cao',
  },
  {
    id: 'vio_v7_de01',
    subjectId: 'toan_violympic',
    code: 'Vòng 7 Cấp trường · Đề 01',
    title: 'Vòng 7 Cấp Trường — Đề số 01',
    description: '30 câu luyện thi Toán Violympic lớp 4 Vòng 7: tổng–hiệu, đổi đơn vị, biểu thức, cấu tạo số và hình ghép.',
    durationMinutes: 30,
    difficulty: 'co_ban',
  },
  {
    id: 'vio_v7_de02',
    subjectId: 'toan_violympic',
    code: 'Vòng 7 Cấp trường · Đề 02',
    title: 'Vòng 7 Cấp Trường — Đề số 02',
    description: '30 câu Vòng 7: toán tổng–hiệu nâng cao, đánh số trang, dãy hình quy luật, chu vi và diện tích hình khuyết.',
    durationMinutes: 30,
    difficulty: 'co_ban',
  },
  {
    id: 'vio_v7_de03',
    subjectId: 'toan_violympic',
    code: 'Vòng 7 Cấp trường · Đề 03',
    title: 'Vòng 7 Cấp Trường — Đề số 03',
    description: '30 câu Vòng 7: thế kỉ, bài toán lịch, đếm góc nhọn – góc tù, xác suất, số chính phương và đơn vị diện tích.',
    durationMinutes: 30,
    difficulty: 'co_ban',
  },
  {
    id: 'vio_v7_de04',
    subjectId: 'toan_violympic',
    code: 'Vòng 7 Cấp trường · Đề 04',
    title: 'Vòng 7 Cấp Trường — Đề số 04',
    description: '30 câu Vòng 7: đọc giờ đồng hồ, làm tròn số hàng triệu, bảng phép tính, ghép lưới màu và đếm khối lập phương.',
    durationMinutes: 30,
    difficulty: 'co_ban',
  },
  {
    id: 'vio_v7_de05',
    subjectId: 'toan_violympic',
    code: 'Vòng 7 Cấp trường · Đề 05',
    title: 'Vòng 7 Cấp Trường — Đề số 05',
    description: '30 câu Vòng 7 nâng cao: bất đẳng thức, phép chia có dư, làm tròn nhiều bước, dãy hình quy luật và đếm tam giác.',
    durationMinutes: 30,
    difficulty: 'nang_cao',
  },
  {
    id: 'vio_v7_de06',
    subjectId: 'toan_violympic',
    code: 'Vòng 7 Cấp trường · Đề 06',
    title: 'Vòng 7 Cấp Trường — Đề số 06',
    description: '30 câu Vòng 7: giá trị biểu thức, dãy số cách đều, ghép hình chữ nhật – viên gạch, đổi đơn vị đo lường và thế kỉ.',
    durationMinutes: 30,
    difficulty: 'nang_cao',
  },
  {
    id: 'vio_v7_de07',
    subjectId: 'toan_violympic',
    code: 'Vòng 7 Cấp trường · Đề 07',
    title: 'Vòng 7 Cấp Trường — Đề số 07',
    description: '30 câu Vòng 7 tổng hợp: bài toán mua sắm, cân thăng bằng, mảnh ghép số 9 chữ số, trọng tải và rút về đơn vị.',
    durationMinutes: 30,
    difficulty: 'nang_cao',
  },
  {
    id: 'vio_v7_de08',
    subjectId: 'toan_violympic',
    code: 'Vòng 7 Cấp trường · Đề 08',
    title: 'Vòng 7 Cấp Trường — Đề số 08',
    description: '40 câu Vòng 7 tổng ôn đặc biệt: hai đường thẳng vuông góc – song song, sơ đồ Ven, hình vuông lồng nhau và dãy Fibonacci.',
    durationMinutes: 40,
    difficulty: 'nang_cao',
  },
];

const TIENG_ANH_HK1_EXAMS: ExamMeta[] = [
  {
    id: 'ta_dc_hk1_full',
    subjectId: 'tieng_anh',
    code: 'Đề cương HK1 · 25 Phần',
    title: 'Đề cương Ôn tập Học kì I – Tiếng Anh 4',
    description:
      'Trọn bộ 25 phần ôn tập Học kì I (Units 1–10): từ vựng, xem đồng hồ, ngữ pháp, sắp xếp câu, điền từ, chia danh từ, sửa lỗi, nối tranh và đọc hiểu.',
    durationMinutes: 60,
    difficulty: 'co_ban',
  },
];

export const IMPORTED_EXAMS: ExamMeta[] = [
  ...TOAN_PDF_EXAMS,
  ...TIENG_VIET_PDF_EXAMS,
  ...TIENG_ANH_HK1_EXAMS,
  ...KHOA_HOC_PDF_EXAMS,
  ...LICH_SU_PDF_EXAMS,
  ...CONG_NGHE_PDF_EXAMS,
  ...TOAN_VIOLYMPIC_EXAMS,
];
