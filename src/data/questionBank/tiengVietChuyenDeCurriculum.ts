import { LessonMeta, TopicMeta } from '../../types/curriculum';

export const TIENG_VIET_CHUYEN_DE_TOPICS: TopicMeta[] = [
  {
    id: 'tv_hk2_cd_ngon_tu',
    subjectId: 'tieng_viet',
    title: 'Chuyên đề: Chinh phục ngôn từ',
    description:
      '8 phiếu luyện tập chuyên sâu rèn kĩ năng giải mã nghĩa từ trong ngữ cảnh, tích luỹ vốn từ miêu tả sinh động, mở rộng từ đồng nghĩa – trái nghĩa, từ tượng thanh và thử sức dùng từ viết đoạn.',
    order: 10,
    semester: 'hk2',
    topicCategory: 'skill',
  },
  {
    id: 'tv_hk2_cd_doc_hieu',
    subjectId: 'tieng_viet',
    title: 'Chuyên đề: Đọc hiểu và cảm nhận',
    description:
      '8 phiếu đọc hiểu – cảm thụ văn học theo từng chủ điểm lớp 4: truyện kể, tản văn, thư, thơ và thanh âm thiên nhiên; rèn kĩ năng sắp xếp sự việc, cảm thụ biện pháp nghệ thuật và rút ra thông điệp.',
    order: 11,
    semester: 'hk2',
    topicCategory: 'skill',
  },
  {
    id: 'tv_hk2_cd_ltvc',
    subjectId: 'tieng_viet',
    title: 'Chuyên đề: Luyện từ và câu',
    description:
      '10 phiếu chuyên đề ngữ pháp – dấu câu – biện pháp tu từ Tiếng Việt lớp 4: Danh từ, Động từ, Tính từ, Câu chủ đề, Chủ ngữ – Vị ngữ (câu đảo ngữ), Trạng ngữ, Dấu gạch ngang, Dấu ngoặc kép, Dấu ngoặc đơn và Nhân hoá.',
    order: 12,
    semester: 'hk2',
    topicCategory: 'skill',
  },
];

export const TIENG_VIET_CHUYEN_DE_LESSONS: LessonMeta[] = [
  // =========================================================================
  // CHUYÊN ĐỀ: CHINH PHỤC NGÔN TỪ (8 PHIẾU)
  // =========================================================================
  {
    id: 'tv_cd_nt_p1',
    topicId: 'tv_hk2_cd_ngon_tu',
    subjectId: 'tieng_viet',
    title: 'Phiếu 1: Mỗi người một vẻ',
    order: 1,
    estimatedMinutes: 20,
    summary:
      'Giải mã nghĩa từ trong đoạn văn về bàn chân bà nội, tích luỹ vốn từ miêu tả vườn hoa cụ Thái và đàn bướm (Vũ Tú Nam), thử sức dùng từ miêu tả hồ Y-rơ-pao.',
  },
  {
    id: 'tv_cd_nt_p2',
    topicId: 'tv_hk2_cd_ngon_tu',
    subjectId: 'tieng_viet',
    title: 'Phiếu 2: Trải nghiệm và khám phá',
    order: 2,
    estimatedMinutes: 20,
    summary:
      'Giải mã từ ngữ trong truyện Sâu Bướm (Trần Tùng Chinh), tích luỹ vốn từ tả cảm xúc và thiên nhiên (Bambi), điền từ gợi tả hành trình hoá bướm.',
  },
  {
    id: 'tv_cd_nt_p3',
    topicId: 'tv_hk2_cd_ngon_tu',
    subjectId: 'tieng_viet',
    title: 'Phiếu 3: Điều kì diệu',
    order: 3,
    estimatedMinutes: 20,
    summary:
      'Giải mã từ ngữ về Cung điện Ánh sáng (Trần Hoài Dương), mở rộng từ đồng nghĩa – trái nghĩa, giải nghĩa đặt câu và hoàn thiện đoạn văn giàu sức gợi.',
  },
  {
    id: 'tv_cd_nt_p4',
    topicId: 'tv_hk2_cd_ngon_tu',
    subjectId: 'tieng_viet',
    title: 'Phiếu 4: Chắp cánh ước mơ',
    order: 4,
    estimatedMinutes: 20,
    summary:
      'Giải mã từ ngữ trong “Câu chuyện của hai hạt mầm”, mở rộng vốn từ cùng nghĩa với “ước mơ” và điền từ sinh động hoàn thiện “Thư kể về ước mơ”.',
  },
  {
    id: 'tv_cd_nt_p5',
    topicId: 'tv_hk2_cd_ngon_tu',
    subjectId: 'tieng_viet',
    title: 'Phiếu 5: Quê hương trong tôi',
    order: 5,
    estimatedMinutes: 20,
    summary:
      'Giải nghĩa – đặt câu theo văn bản “Quê hương trong tôi”, tìm cặp từ đồng nghĩa – trái nghĩa trong “Ngọn đồi biết hát” và thử sức dùng từ gợi tả.',
  },
  {
    id: 'tv_cd_nt_p6',
    topicId: 'tv_hk2_cd_ngon_tu',
    subjectId: 'tieng_viet',
    title: 'Phiếu 6: Cuộc sống mến yêu',
    order: 6,
    estimatedMinutes: 20,
    summary:
      'Giải mã từ ngữ giàu sức gợi trong truyện Sâu Bướm hoá bướm, mở rộng cặp từ đồng nghĩa – trái nghĩa và điền từ ấn tượng vào đoạn truyện Bambi.',
  },
  {
    id: 'tv_cd_nt_p7',
    topicId: 'tv_hk2_cd_ngon_tu',
    subjectId: 'tieng_viet',
    title: 'Phiếu 7: Mảnh ghép yêu thương',
    order: 7,
    estimatedMinutes: 20,
    summary:
      'Giải mã từ ngữ trong “Bác rất thương loài vật”, giải nghĩa – đặt câu với “Kiến Mẹ và các con” và hoàn thiện đoạn văn giàu cảm xúc (Trần Tùng Chinh).',
  },
  {
    id: 'tv_cd_nt_p8',
    topicId: 'tv_hk2_cd_ngon_tu',
    subjectId: 'tieng_viet',
    title: 'Phiếu 8: Thanh âm đẹp đẽ',
    order: 8,
    estimatedMinutes: 20,
    summary:
      'Nối từ tượng thanh mô phỏng âm thanh rừng xanh, lọc từ mô phỏng âm thanh tiếng Hoạ Mi, điền từ hoàn thiện “Cây âm nhạc” – “Hoạ mi hót” và viết đoạn văn tả tiếng chim buổi sớm.',
  },

  // =========================================================================
  // CHUYÊN ĐỀ: ĐỌC HIỂU VÀ CẢM NHẬN (8 PHIẾU)
  // =========================================================================
  {
    id: 'tv_cd_dh_p1',
    topicId: 'tv_hk2_cd_doc_hieu',
    subjectId: 'tieng_viet',
    title: 'Phiếu 1: Mỗi người một vẻ',
    order: 1,
    estimatedMinutes: 20,
    summary:
      'Đọc hiểu “Ghét cái răng khểnh” (Nguyễn Ngọc Thuần), rút ra thông điệp trân trọng nét riêng của bản thân và khám phá điều bí mật đáng yêu quanh mình.',
  },
  {
    id: 'tv_cd_dh_p2',
    topicId: 'tv_hk2_cd_doc_hieu',
    subjectId: 'tieng_viet',
    title: 'Phiếu 2: Trải nghiệm và khám phá',
    order: 2,
    estimatedMinutes: 20,
    summary:
      'Đọc hiểu “Bướm tìm lối ra” (Đào Trung Uyên), rút ra bài học thay đổi hướng đi khi gặp bế tắc và sắp xếp 6 sự việc theo đúng trình tự.',
  },
  {
    id: 'tv_cd_dh_p3',
    topicId: 'tv_hk2_cd_doc_hieu',
    subjectId: 'tieng_viet',
    title: 'Phiếu 3: Điều kì diệu',
    order: 3,
    estimatedMinutes: 25,
    summary:
      'Đọc hiểu và cảm thụ hai câu chuyện nhân văn về phép màu từ sự kiên trì, sẻ chia: “Mai rùa nở hoa” (Đào Trung Uyên) và “Chú bù nhìn rơm đầu trái bưởi” (Trần Hoài Dương).',
  },
  {
    id: 'tv_cd_dh_p4',
    topicId: 'tv_hk2_cd_doc_hieu',
    subjectId: 'tieng_viet',
    title: 'Phiếu 4: Chắp cánh ước mơ',
    order: 4,
    estimatedMinutes: 20,
    summary:
      'Đọc hiểu bức thư chia sẻ ước mơ trở thành hoạ sĩ của bạn Nguyễn Lan Chi gửi Hương và mở rộng suy nghĩ về hành trình vượt khó theo đuổi ước mơ.',
  },
  {
    id: 'tv_cd_dh_p5',
    topicId: 'tv_hk2_cd_doc_hieu',
    subjectId: 'tieng_viet',
    title: 'Phiếu 5: Quê hương trong tôi',
    order: 5,
    estimatedMinutes: 25,
    summary:
      'Đọc hiểu tản văn “Quê hương”, cảm thụ hình ảnh thơ “Quê hương” (Đỗ Trung Quân) và viết đoạn văn ngắn giới thiệu quê hương thân yêu.',
  },
  {
    id: 'tv_cd_dh_p6',
    topicId: 'tv_hk2_cd_doc_hieu',
    subjectId: 'tieng_viet',
    title: 'Phiếu 6: Cuộc sống mến yêu',
    order: 6,
    estimatedMinutes: 20,
    summary:
      'Đọc hiểu và cảm thụ tình mẫu tử thiêng liêng qua văn bản “Cô gà mái Hoa Mơ” (Thân Phương Thu) và chia sẻ câu chuyện đẹp khiến em thêm yêu cuộc sống.',
  },
  {
    id: 'tv_cd_dh_p7',
    topicId: 'tv_hk2_cd_doc_hieu',
    subjectId: 'tieng_viet',
    title: 'Phiếu 7: Mảnh ghép yêu thương',
    order: 7,
    estimatedMinutes: 20,
    summary:
      'Đọc hiểu “Cây bưởi mẹ và Bưởi Út” (Trần Hoài Dương) và mở rộng thông điệp yêu thương từ dự án “Nấu ăn cho em”.',
  },
  {
    id: 'tv_cd_dh_p8',
    topicId: 'tv_hk2_cd_doc_hieu',
    subjectId: 'tieng_viet',
    title: 'Phiếu 8: Thanh âm đẹp đẽ',
    order: 8,
    estimatedMinutes: 25,
    summary:
      'Đọc hiểu văn bản “Hãy lắng nghe” (Băng Sơn), đối chiếu đặc điểm 7 thanh âm thiên nhiên và cảm thụ biện pháp nhân hoá trong khổ thơ “Tiếng chim buổi sáng” (Định Hải).',
  },

  // =========================================================================
  // CHUYÊN ĐỀ: LUYỆN TỪ VÀ CÂU (10 PHIẾU)
  // =========================================================================
  {
    id: 'tv_cd_ltvc_p1',
    topicId: 'tv_hk2_cd_ltvc',
    subjectId: 'tieng_viet',
    title: 'Phiếu 1: Danh từ',
    order: 1,
    estimatedMinutes: 20,
    summary:
      'Phân biệt danh từ chung – danh từ riêng, nhận diện danh từ theo ngữ cảnh câu, sửa lỗi viết hoa danh từ riêng trong ca dao và viết đoạn văn vận dụng.',
  },
  {
    id: 'tv_cd_ltvc_p2',
    topicId: 'tv_hk2_cd_ltvc',
    subjectId: 'tieng_viet',
    title: 'Phiếu 2: Động từ',
    order: 2,
    estimatedMinutes: 20,
    summary:
      'Tìm động từ trong đoạn văn, phân loại động từ chỉ hoạt động và động từ chỉ trạng thái, phân biệt từ nhiều từ loại và đặt câu – viết đoạn.',
  },
  {
    id: 'tv_cd_ltvc_p3',
    topicId: 'tv_hk2_cd_ltvc',
    subjectId: 'tieng_viet',
    title: 'Phiếu 3: Tính từ',
    order: 3,
    estimatedMinutes: 20,
    summary:
      'Phân loại Danh từ – Động từ – Tính từ trong “Dế Mèn phiêu lưu kí”, tạo tính từ mới, nhận diện tính từ sau “rất / vô cùng” và viết đoạn tả đồ vật.',
  },
  {
    id: 'tv_cd_ltvc_p4',
    topicId: 'tv_hk2_cd_ltvc',
    subjectId: 'tieng_viet',
    title: 'Phiếu 4: Câu chủ đề',
    order: 4,
    estimatedMinutes: 20,
    summary:
      'Xác định nội dung chính và câu chủ đề ở đầu đoạn, cuối đoạn; phân tích cấu tạo đoạn văn và thực hành viết đoạn từ câu chủ đề cho sẵn.',
  },
  {
    id: 'tv_cd_ltvc_p5',
    topicId: 'tv_hk2_cd_ltvc',
    subjectId: 'tieng_viet',
    title: 'Phiếu 5: Hai thành phần chính của câu',
    order: 5,
    estimatedMinutes: 25,
    summary:
      'Thêm Chủ ngữ hoặc Vị ngữ, chạm trực tiếp tách CN – VN – TN (kể cả câu đảo ngữ) trong 12 câu văn hay và thực hành đặt câu nâng cao.',
  },
  {
    id: 'tv_cd_ltvc_p6',
    topicId: 'tv_hk2_cd_ltvc',
    subjectId: 'tieng_viet',
    title: 'Phiếu 6: Trạng ngữ',
    order: 6,
    estimatedMinutes: 25,
    summary:
      'Bấm chọn gạch chân Trạng ngữ trực tiếp trong câu, phân loại 5 nhóm trạng ngữ (thời gian, nơi chốn, nguyên nhân, mục đích, phương tiện) và chữa câu thiếu thành phần chính.',
  },
  {
    id: 'tv_cd_ltvc_p7',
    topicId: 'tv_hk2_cd_ltvc',
    subjectId: 'tieng_viet',
    title: 'Phiếu 7: Dấu gạch ngang',
    order: 7,
    estimatedMinutes: 20,
    summary:
      'Nối công dụng dấu gạch ngang, phân tích dấu gạch ngang đánh dấu chú thích và ý liệt kê trong văn bản, phân biệt dấu gạch ngang với dấu gạch nối.',
  },
  {
    id: 'tv_cd_ltvc_p8',
    topicId: 'tv_hk2_cd_ltvc',
    subjectId: 'tieng_viet',
    title: 'Phiếu 8: Dấu ngoặc kép',
    order: 8,
    estimatedMinutes: 25,
    summary:
      'Phân biệt 3 công dụng của dấu ngoặc kép, điền trực tiếp dấu ngoặc kép vào ô trống trong câu văn, sửa lỗi dấu câu và viết đoạn giới thiệu sách.',
  },
  {
    id: 'tv_cd_ltvc_p9',
    topicId: 'tv_hk2_cd_ltvc',
    subjectId: 'tieng_viet',
    title: 'Phiếu 9: Dấu ngoặc đơn',
    order: 9,
    estimatedMinutes: 20,
    summary:
      'Phân biệt công dụng giải thích và bổ sung thông tin của dấu ngoặc đơn, điền trực tiếp cặp dấu ngoặc đơn vào đoạn văn, thay thế dấu câu và viết đoạn tả cảnh.',
  },
  {
    id: 'tv_cd_ltvc_p10',
    topicId: 'tv_hk2_cd_ltvc',
    subjectId: 'tieng_viet',
    title: 'Phiếu 10: Biện pháp nhân hoá',
    order: 10,
    estimatedMinutes: 20,
    summary:
      'Nhận diện cách nhân hoá trong thơ, điền từ ngữ nhân hoá trực tiếp vào câu văn và viết lại câu – viết đoạn văn có sử dụng biện pháp nhân hoá.',
  },
];
