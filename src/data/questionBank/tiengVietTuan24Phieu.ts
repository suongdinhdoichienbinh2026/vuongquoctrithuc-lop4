import { Question } from '../../types/curriculum';

// =========================================================================
// NGỮ LIỆU ĐỌC HIỂU — BỘ PHIẾU LUYỆN TẬP MỞ RỘNG – NÂNG CAO TUẦN 24
// Chủ điểm: Uống nước nhớ nguồn (5 phiếu: Thứ Hai – Thứ Sáu)
// =========================================================================

const PASSAGE_T24_T3_NGOQUYEN = `ĐOẠN VĂN LỊCH SỬ VỀ NGÔ QUYỀN
“(1) Năm 938, trên sông Bạch Đằng, Ngô Quyền đã chỉ huy quân dân ta đánh bại quân Nam Hán. (2) Sau chiến thắng oanh liệt đó, ông lên ngôi vua và chọn Cổ Loa làm kinh đô. (3) Ngày nay, đền thờ và lăng Ngô Quyền ở phường Sơn Tây (Hà Nội) đã trở thành một địa chỉ lịch sử nổi tiếng.”`;

const PASSAGE_T24_T4_BACHO = `CÂU CHUYỆN “BÁC RẤT THƯƠNG LOÀI VẬT”
“Lúc ở chiến khu, Bác Hồ nuôi một con chó, một con mèo và một con khỉ. Thông thường thì ba loài đó vốn chẳng ưa nhau. Không biết Bác dạy thế nào mà chúng lại quấn quýt nhau, thường đùa giỡn, không trêu chọc nhau bao giờ.
Mỗi lần dời nhà đi, có khi phải hai ngày mới tới chỗ mới, bao giờ con khỉ cũng nhảy phốc lên ngồi trên lưng con chó to. Hễ chó đi chậm, con khỉ cấu hai tai chó giật giật. Con chó chạy sải thì khỉ gò lưng như người phi ngựa. Chó chạy thong thả, khỉ buông thõng hai tay, ngồi ngúc nga ngúc ngắc. Ai trông thấy cũng phải cười. Con mèo đen có đốm trắng thì ngao ngao, lững thững chạy theo.
Con khỉ này rất nghịch nên các anh bảo vệ thường phải cột dây. Khi Bác ăn cơm, Bác mở dây và cho nó ăn. Bữa nọ, Bác vừa quay lưng ngó ra sân, nó bèn rón rén bốc trộm cơm của Bác và ngồi yên, giấu nắm cơm trong tay vờ như không có gì xảy ra. Tôi vội kêu: “Sao mày bốc cơm của Bác?” Con khỉ vội lom khom chạy đi, vừa chạy vừa quay lại nhìn như sợ Bác giận. Bác mỉm cười, nụ cười rất hiền lành.”
(Chinh phục Tiếng Việt 4, trang 27)`;

const PASSAGE_T24_T5_KIENBOCAU_BLANK = `ĐOẠN VĂN NÊU Ý KIẾN VỀ CÂU CHUYỆN “KIẾN VÀ CHIM BỒ CÂU”
Kho từ ngữ cho sẵn: ý chí phi thường, trái tim ấm áp, đền ơn đáp nghĩa, kịch tính, hành động, nhân hậu

Câu chuyện “Kiến và chim bồ câu” chứa đựng bao ý nghĩa sâu sắc, đẹp đẽ. Tình huống truyện (1) ............... khiến tôi vô cùng hồi hộp, lo lắng. Kiến nhỏ ngã nhào xuống hồ nước sâu, chim bồ câu rơi vào tầm ngắm của thợ săn. Tâm lí, tính cách của nhân vật thể hiện rõ nét thông qua những (2) ............... được miêu tả sinh động, giàu sức gợi. Kiến nhỏ với (3) ............... không bỏ cuộc khi khó khăn gần kề. Cậu vô cùng dũng cảm khi cứu giúp chim bồ câu thoát khỏi gã thợ săn. Chim bồ câu, với sự (4) ............... và tốt bụng, không ngần ngại ra tay cứu giúp bạn bè khi gặp hoạn nạn. Tôi vô cùng xúc động trước (5) ............... của chim bồ câu và kiến nhỏ. Các nhân vật đáng mến ấy đã hoàn thành xuất sắc nhiệm vụ, truyền tải trọn vẹn thông điệp ý nghĩa mà tác giả muốn gửi gắm – bài học về sự (6) ...............
(Theo Phương Thanh – Tập làm văn 4, trang 35)`;

const PASSAGE_T24_T5_KIENBOCAU_FULL = `ĐOẠN VĂN HOÀN CHỈNH “KIẾN VÀ CHIM BỒ CÂU” (Theo Phương Thanh)
(Câu 1) Câu chuyện “Kiến và chim bồ câu” chứa đựng bao ý nghĩa sâu sắc, đẹp đẽ.
(Câu 2) Tình huống truyện kịch tính khiến tôi vô cùng hồi hộp, lo lắng.
(Câu 3) Kiến nhỏ ngã nhào xuống hồ nước sâu, chim bồ câu rơi vào tầm ngắm của thợ săn.
(Câu 4) Tâm lí, tính cách của nhân vật thể hiện rõ nét thông qua những hành động được miêu tả sinh động, giàu sức gợi.
(Câu 5) Kiến nhỏ với ý chí phi thường không bỏ cuộc khi khó khăn gần kề.
(Câu 6) Cậu vô cùng dũng cảm khi cứu giúp chim bồ câu thoát khỏi gã thợ săn.
(Câu 7) Chim bồ câu, với sự nhân hậu và tốt bụng, không ngần ngại ra tay cứu giúp bạn bè khi gặp hoạn nạn.
(Câu 8) Tôi vô cùng xúc động trước trái tim ấm áp của chim bồ câu và kiến nhỏ.
(Câu 9) Các nhân vật đáng mến ấy đã hoàn thành xuất sắc nhiệm vụ, truyền tải trọn vẹn thông điệp ý nghĩa mà tác giả muốn gửi gắm – bài học về sự đền ơn đáp nghĩa.`;

const PASSAGE_T24_T6_CADAO = `CÁC CÂU CA DAO VỀ LÒNG BIẾT ƠN
“Công cha như núi ngất trời,
Nghĩa mẹ như nước ở ngoài biển Đông.
Núi cao biển rộng mênh mông,
Cù lao chín chữ ghi lòng con ơi!”
(Ca dao)`;

export const TIENG_VIET_TUAN24_PHIEU_QUESTIONS: Question[] = [
  // =========================================================================
  // TUẦN 24 · THỨ HAI (tv_hk2_t24_t2)
  // =========================================================================
  {
    id: 'tv_t24_t2_b1a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan24',
    lessonId: 'tv_hk2_t24_t2',
    examIds: [],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    prompt: 'Nối mỗi câu văn ở cột trái với đúng loại thông tin mà Trạng ngữ ở đầu câu bổ sung cho câu:',
    instruction: 'Đọc thành phần Trạng ngữ ở đầu mỗi câu rồi nối với loại thông tin tương ứng ở cột phải.',
    leftColumnTitle: 'Câu văn có Trạng ngữ',
    rightColumnTitle: 'Thông tin Trạng ngữ bổ sung',
    points: 2.5,
    pairs: [
      { id: 'tn1', leftText: 'a) Trên đường vào xứ Huế, mái ngói đỏ tươi của nhà ga Phò Trạch đã hiện ra như hoa phượng vĩ nở giữa ngày xuân.', rightText: 'Chỉ nơi chốn' },
      { id: 'tn2', leftText: 'b) Chỉ trong vài hôm, chim chóc ở khu rừng nằm dọc bên một cái hồ lớn đã về đông đủ.', rightText: 'Chỉ thời gian' },
      { id: 'tn3', leftText: 'c) Vì thương Kiến Mẹ quá vất vả, bác Cú Mèo đã nghĩ ra một cách.', rightText: 'Chỉ nguyên nhân' },
      { id: 'tn4', leftText: 'd) Bằng tất cả tình thương, Sẻ mẹ cố gắng giúp Sẻ con đạt được ước mơ của mình.', rightText: 'Chỉ phương tiện' },
      { id: 'tn5', leftText: 'e) Để tìm ra người chiến thắng, ban giám khảo đã cân nhắc rất kĩ.', rightText: 'Chỉ mục đích' },
    ],
    rightOrder: ['tn3', 'tn5', 'tn2', 'tn1', 'tn4'],
    hints: {
      step1: 'Quan sát từ mở đầu Trạng ngữ: “Trên đường...” (nơi chốn); “Chỉ trong vài hôm” (thời gian); “Vì...” (nguyên nhân).',
      step2: '“Bằng tất cả tình thương” trả lời cho câu hỏi “Bằng cái gì?” → phương tiện; “Để tìm ra...” trả lời cho “Để làm gì?” → mục đích.',
      step3: 'Đáp án: a – nơi chốn; b – thời gian; c – nguyên nhân; d – phương tiện; e – mục đích.',
    },
    rubricGuide: 'Nối chính xác cả 5 Trạng ngữ với 5 loại thông tin bổ sung (mỗi cặp đúng 0,5 điểm).',
  },
  {
    id: 'tv_t24_t2_b1b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan24',
    lessonId: 'tv_hk2_t24_t2',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    prompt: 'Chép lại chính xác bộ phận Trạng ngữ có trong mỗi câu văn sau:',
    expression: '',
    points: 2.5,
    steps: [
      {
        id: 's1',
        label: 'a) Trên đường vào xứ Huế, mái ngói đỏ tươi của nhà ga Phò Trạch đã hiện ra như hoa phượng vĩ nở giữa ngày xuân.',
        placeholder: 'Nhập Trạng ngữ câu a...',
        acceptedAnswers: ['Trên đường vào xứ Huế'],
        displayAnswer: 'Trên đường vào xứ Huế',
        points: 0.5,
      },
      {
        id: 's2',
        label: 'b) Chỉ trong vài hôm, chim chóc ở khu rừng nằm dọc bên một cái hồ lớn đã về đông đủ.',
        placeholder: 'Nhập Trạng ngữ câu b...',
        acceptedAnswers: ['Chỉ trong vài hôm'],
        displayAnswer: 'Chỉ trong vài hôm',
        points: 0.5,
      },
      {
        id: 's3',
        label: 'c) Vì thương Kiến Mẹ quá vất vả, bác Cú Mèo đã nghĩ ra một cách.',
        placeholder: 'Nhập Trạng ngữ câu c...',
        acceptedAnswers: ['Vì thương Kiến Mẹ quá vất vả'],
        displayAnswer: 'Vì thương Kiến Mẹ quá vất vả',
        points: 0.5,
      },
      {
        id: 's4',
        label: 'd) Bằng tất cả tình thương, Sẻ mẹ cố gắng giúp Sẻ con đạt được ước mơ của mình.',
        placeholder: 'Nhập Trạng ngữ câu d...',
        acceptedAnswers: ['Bằng tất cả tình thương'],
        displayAnswer: 'Bằng tất cả tình thương',
        points: 0.5,
      },
      {
        id: 's5',
        label: 'e) Để tìm ra người chiến thắng, ban giám khảo đã cân nhắc rất kĩ.',
        placeholder: 'Nhập Trạng ngữ câu e...',
        acceptedAnswers: ['Để tìm ra người chiến thắng'],
        displayAnswer: 'Để tìm ra người chiến thắng',
        points: 0.5,
      },
    ],
    hints: {
      step1: 'Trong cả 5 câu trên, Trạng ngữ đều đứng ở đầu câu và ngăn cách với Chủ ngữ – Vị ngữ bằng dấu phẩy (,).',
      step2: 'Chép chính xác cụm từ đứng trước dấu phẩy ở từng câu.',
      step3: '5 Trạng ngữ: Trên đường vào xứ Huế; Chỉ trong vài hôm; Vì thương Kiến Mẹ quá vất vả; Bằng tất cả tình thương; Để tìm ra người chiến thắng.',
    },
    rubricGuide: 'Chép đúng bộ phận Trạng ngữ của cả 5 câu (mỗi câu đúng 0,5 điểm).',
  },
  {
    id: 'tv_t24_t2_b2a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan24',
    lessonId: 'tv_hk2_t24_t2',
    examIds: [],
    type: 'multiple_choice',
    difficulty: 'nang_cao',
    prompt: 'Phân biệt Trạng ngữ với thành phần phụ của Chủ ngữ: Trong hai câu sau, cụm từ “trên bầu trời đêm” ở câu nào là Trạng ngữ?',
    options: [
      { id: 'A', text: 'A. Những ngôi sao trên bầu trời đêm đang thắp ngàn ngọn đèn lấp lánh.' },
      { id: 'B', text: 'B. Trên bầu trời đêm, những ngôi sao đang thắp ngàn ngọn đèn lấp lánh.' },
    ],
    correctOptionId: 'B',
    explanation:
      'Chọn B vì “Trên bầu trời đêm” đứng đầu câu, ngăn cách với Chủ ngữ – Vị ngữ bằng dấu phẩy và bổ sung thông tin nơi chốn cho cả câu; còn ở câu A nó bổ sung trực tiếp cho cụm danh từ “Những ngôi sao” thuộc Chủ ngữ.',
    points: 1,
    hints: {
      step1: 'Xác định bộ phận Chủ ngữ của câu A và câu B.',
      step2: 'Ở câu A, “Những ngôi sao trên bầu trời đêm” là một cụm danh từ trọn vẹn làm Chủ ngữ; ở câu B, “Trên bầu trời đêm” tách ra trước dấu phẩy.',
      step3: 'Đáp án đúng là câu B.',
    },
    rubricGuide: 'Chọn chính xác phương án B (1 điểm).',
  },
  {
    id: 'tv_t24_t2_b2b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan24',
    lessonId: 'tv_hk2_t24_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Đặt dấu phẩy (,) vào vị trí thích hợp để tách Trạng ngữ với hai thành phần chính trong các câu sau (viết lại cả câu hoàn chỉnh):
a) Ngày 2 tháng 9 năm 1945 tại Quảng trường Ba Đình Bác Hồ đọc Tuyên ngôn Độc lập.
b) Để giữ gìn môi trường xanh sạch đẹp lớp em tích cực trồng cây gây rừng.`,
    points: 2,
    minWords: 20,
    placeholder: 'Viết lại 2 câu đã đặt đúng dấu phẩy (,) cho từng ý a) và b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Ngày 2 tháng 9 năm 1945, tại Quảng trường Ba Đình, Bác Hồ đọc Tuyên ngôn Độc lập.',
        keywords: ['ngày 2 tháng 9 năm 1945,', 'tại quảng trường ba đình,'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Ngày 2 tháng 9 năm 1945, tại Quảng trường Ba Đình, Bác Hồ đọc Tuyên ngôn Độc lập.',
      },
      {
        id: 'c2',
        label: 'Ý b) Để giữ gìn môi trường xanh sạch đẹp, lớp em tích cực trồng cây gây rừng.',
        keywords: ['để giữ gìn môi trường xanh sạch đẹp,'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'Để giữ gìn môi trường xanh sạch đẹp, lớp em tích cực trồng cây gây rừng.',
      },
    ],
    modelAnswer: `a) Ngày 2 tháng 9 năm 1945, tại Quảng trường Ba Đình, Bác Hồ đọc Tuyên ngôn Độc lập.
b) Để giữ gìn môi trường xanh sạch đẹp, lớp em tích cực trồng cây gây rừng.`,
    hints: {
      step1: 'Câu a có 2 Trạng ngữ đứng liền nhau: Trạng ngữ thời gian (“Ngày 2 tháng 9 năm 1945”) và Trạng ngữ nơi chốn (“tại Quảng trường Ba Đình”).',
      step2: 'Câu b có Trạng ngữ chỉ mục đích (“Để giữ gìn môi trường xanh sạch đẹp”).',
      step3: 'Đặt dấu phẩy tách rõ giữa các Trạng ngữ và trước Chủ ngữ (“Bác Hồ”, “lớp em”).',
    },
    rubricGuide: 'Đặt đúng vị trí tất cả các dấu phẩy trong cả 2 câu (mỗi câu 1 điểm).',
  },
  {
    id: 'tv_t24_t2_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan24',
    lessonId: 'tv_hk2_t24_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Thêm Trạng ngữ thích hợp (về thời gian, nơi chốn hoặc mục đích) vào đầu mỗi câu sau để câu văn thêm sinh động, rõ nghĩa:
a) ..., các bạn học sinh lớp 4A đến thăm viện bảo tàng lịch sử.
b) ..., những hàng tre xanh vẫn rì rào toả bóng mát.
c) ..., thế hệ trẻ hôm nay luôn ra sức học tập và rèn luyện.`,
    points: 3,
    minWords: 24,
    placeholder: 'Viết lại 3 câu hoàn chỉnh đã thêm Trạng ngữ thích hợp ở đầu câu...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Thêm Trạng ngữ phù hợp (thời gian/mục đích) trước dấu phẩy cho câu lớp 4A đi thăm viện bảo tàng',
        keywords: ['các bạn học sinh lớp 4a', 'bảo tàng lịch sử'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Cuối tuần vừa qua, các bạn học sinh lớp 4A đến thăm viện bảo tàng lịch sử.',
      },
      {
        id: 'c2',
        label: 'Ý b) Thêm Trạng ngữ phù hợp (nơi chốn/thời gian) trước dấu phẩy cho câu về hàng tre xanh',
        keywords: ['những hàng tre xanh', 'bóng mát'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Ở góc làng quê thanh bình, những hàng tre xanh vẫn rì rào toả bóng mát.',
      },
      {
        id: 'c3',
        label: 'Ý c) Thêm Trạng ngữ phù hợp (mục đích/nguyên nhân) trước dấu phẩy cho câu về thế hệ trẻ hôm nay',
        keywords: ['thế hệ trẻ hôm nay', 'học tập và rèn luyện'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Để xứng đáng với công ơn cha ông, thế hệ trẻ hôm nay luôn ra sức học tập và rèn luyện.',
      },
    ],
    modelAnswer: `a) Cuối tuần vừa qua, các bạn học sinh lớp 4A đến thăm viện bảo tàng lịch sử.
b) Ở góc làng quê thanh bình, những hàng tre xanh vẫn rì rào toả bóng mát.
c) Để xứng đáng với công ơn cha ông, thế hệ trẻ hôm nay luôn ra sức học tập và rèn luyện.`,
    hints: {
      step1: 'Ý a phù hợp thêm Trạng ngữ thời gian (Sáng Chủ nhật, Cuối tuần vừa qua...).',
      step2: 'Ý b phù hợp thêm Trạng ngữ nơi chốn (Nơi đầu làng, Bên con đường quê...).',
      step3: 'Ý c phù hợp thêm Trạng ngữ mục đích (Để xứng đáng với công ơn cha ông, Để xây dựng đất nước giàu đẹp...).',
    },
    rubricGuide: 'Thêm đúng loại Trạng ngữ giàu sức gợi, đặt dấu phẩy chuẩn cho cả 3 câu (mỗi câu 1 điểm).',
  },

  // =========================================================================
  // TUẦN 24 · THỨ BA (tv_hk2_t24_t3)
  // =========================================================================
  {
    id: 'tv_t24_t3_b1a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan24',
    lessonId: 'tv_hk2_t24_t3',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'co_ban',
    prompt: 'Phân biệt nghĩa của tiếng “tài”: Xếp 7 từ dưới đây vào đúng 2 nhóm nghĩa:',
    instruction: 'Kéo hoặc chạm chọn từng từ vào đúng nhóm nghĩa của tiếng “tài”.',
    points: 1.75,
    items: [
      { id: 'w1', label: 'tài nghệ' },
      { id: 'w2', label: 'tài sản' },
      { id: 'w3', label: 'tài hoa' },
      { id: 'w4', label: 'tài trợ' },
      { id: 'w5', label: 'tài năng' },
      { id: 'w6', label: 'tài nguyên' },
      { id: 'w7', label: 'tài đức' },
    ],
    zones: [
      {
        id: 'kha_nang',
        label: '“tài” nghĩa là có khả năng hơn người bình thường',
        description: 'Chỉ năng lực, tài trí, phẩm chất xuất sắc của con người',
        acceptedItemIds: ['w1', 'w3', 'w5', 'w7'],
        pointsPerItem: 0.25,
      },
      {
        id: 'cua_cai',
        label: '“tài” mang nghĩa khác (của cải, tiền bạc, giúp đỡ...)',
        description: 'Chỉ của cải, vật chất, nguồn lực hoặc sự hỗ trợ vật chất',
        acceptedItemIds: ['w2', 'w4', 'w6'],
        pointsPerItem: 0.25,
      },
    ],
    hints: {
      step1: '“tài nghệ, tài hoa, tài năng, tài đức” đều khen ngợi năng lực, trí tuệ xuất sắc của con người.',
      step2: '“tài sản” (của cải), “tài trợ” (giúp đỡ kinh phí), “tài nguyên” (nguồn của cải thiên nhiên) thuộc nhóm nghĩa thứ hai.',
      step3: 'Nhóm 1: tài nghệ, tài hoa, tài năng, tài đức. Nhóm 2: tài sản, tài trợ, tài nguyên.',
    },
    rubricGuide: 'Phân loại chính xác cả 7 từ có tiếng “tài” (mỗi từ đúng 0,25 điểm).',
  },
  {
    id: 'tv_t24_t3_b1b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan24',
    lessonId: 'tv_hk2_t24_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: `NHÓM TỪ CÓ TIẾNG “TÀI” NGHĨA LÀ CÓ KHẢ NĂNG HƠN NGƯỜI:
tài nghệ  •  tài hoa  •  tài năng  •  tài đức`,
    prompt:
      'Đặt 1 câu hoàn chỉnh có dùng một từ ở khung trên và có thành phần Trạng ngữ ở đầu câu (ghi rõ Trạng ngữ vừa dùng):',
    points: 1.5,
    minWords: 10,
    placeholder: 'Ví dụ: Từ thuở nhỏ (TN), Phạm Ngũ Lão đã nổi tiếng là người có tài năng xuất chúng.',
    criteria: [
      {
        id: 'c1',
        label: 'Dùng đúng một trong 4 từ: tài nghệ, tài hoa, tài năng, tài đức',
        keywords: ['tài nghệ', 'tài hoa', 'tài năng', 'tài đức'],
        minMatches: 1,
        points: 0.75,
        sampleDetail: 'Từ thuở nhỏ, Phạm Ngũ Lão đã nổi tiếng là người có tài năng xuất chúng.',
      },
      {
        id: 'c2',
        label: 'Có Trạng ngữ ở đầu câu ngăn cách bằng dấu phẩy và chỉ rõ Trạng ngữ (TN)',
        keywords: [',', 'tn', 'trạng ngữ'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'Từ thuở nhỏ (TN), Phạm Ngũ Lão đã nổi tiếng là người có tài năng xuất chúng.',
      },
    ],
    modelAnswer: 'Từ thuở nhỏ (TN), Phạm Ngũ Lão đã nổi tiếng là người có tài năng xuất chúng.',
    hints: {
      step1: 'Chọn 1 từ trong nhóm 1: tài nghệ, tài hoa, tài năng hoặc tài đức.',
      step2: 'Mở đầu câu bằng một Trạng ngữ thời gian/nơi chốn có dấu phẩy ngăn cách, rồi ghi chú (TN).',
      step3: 'Gợi ý: “Từ thuở nhỏ (TN), Phạm Ngũ Lão đã nổi tiếng là người có tài năng xuất chúng.”',
    },
    rubricGuide: 'Dùng đúng từ nhóm 1 (0,75đ); đặt câu có Trạng ngữ đầu câu và ghi chú rõ (0,75đ).',
  },
  {
    id: 'tv_t24_t3_b2a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan24',
    lessonId: 'tv_hk2_t24_t3',
    examIds: [],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    prompt: 'Nối mỗi thành ngữ ở cột A với nghĩa tương ứng ở cột B:',
    instruction: 'Chọn thành ngữ ở cột A rồi nối với lời giải nghĩa chính xác ở cột B.',
    leftColumnTitle: 'Cột A (Thành ngữ)',
    rightColumnTitle: 'Cột B (Nghĩa tương ứng)',
    points: 2,
    pairs: [
      { id: 'tn1', leftText: '1. Văn võ song toàn', rightText: 'Toàn năng, vừa có tài văn chương vừa giỏi võ nghệ.' },
      { id: 'tn2', leftText: '2. Bách chiến bách thắng', rightText: 'Đánh trận nào thắng trận đó, không có đối thủ.' },
      { id: 'tn3', leftText: '3. Bài binh bố trận', rightText: 'Bố trí lực lượng, trận địa để chuẩn bị chiến đấu.' },
      { id: 'tn4', leftText: '4. Hao binh tổn tướng', rightText: '(Trận đánh) thiệt hại nhiều.' },
    ],
    rightOrder: ['tn2', 'tn3', 'tn4', 'tn1'],
    hints: {
      step1: '“Văn võ song toàn” = giỏi cả văn lẫn võ; “Bách chiến bách thắng” = trăm trận trăm thắng.',
      step2: '“Bài binh bố trận” = bày binh bố trí trận địa; “Hao binh tổn tướng” = tổn thất nhiều quân lính, tướng lĩnh.',
      step3: 'Kết quả nối: 1–Toàn năng...; 2–Đánh trận nào thắng trận đó...; 3–Bố trí lực lượng...; 4–Thiệt hại nhiều.',
    },
    rubricGuide: 'Nối chính xác cả 4 thành ngữ với nghĩa tương ứng (mỗi cặp đúng 0,5 điểm).',
  },
  {
    id: 'tv_t24_t3_b2b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan24',
    lessonId: 'tv_hk2_t24_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: `4 THÀNH NGỮ ĐÃ HỌC:
Văn võ song toàn  •  Bách chiến bách thắng  •  Bài binh bố trận  •  Hao binh tổn tướng`,
    prompt: 'Chọn 1 thành ngữ ở khung trên để đặt 1 câu hoàn chỉnh có sử dụng thành phần Trạng ngữ:',
    points: 1.5,
    minWords: 10,
    placeholder: 'Ví dụ: Dưới sự chỉ huy của Trần Hưng Đạo, quân dân nhà Trần đã lập nên những chiến công bách chiến bách thắng.',
    criteria: [
      {
        id: 'c1',
        label: 'Dùng đúng 1 trong 4 thành ngữ lịch sử đã học',
        keywords: ['văn võ song toàn', 'bách chiến bách thắng', 'bài binh bố trận', 'hao binh tổn tướng'],
        minMatches: 1,
        points: 0.75,
        sampleDetail: 'Dưới sự chỉ huy của Trần Hưng Đạo, quân dân nhà Trần đã lập nên những chiến công bách chiến bách thắng.',
      },
      {
        id: 'c2',
        label: 'Câu có thành phần Trạng ngữ ngăn cách bằng dấu phẩy và diễn đạt mạch lạc',
        keywords: [','],
        minMatches: 1,
        points: 0.75,
        sampleDetail: 'Trạng ngữ ở đầu câu tách bằng dấu phẩy rõ ràng.',
      },
    ],
    modelAnswer: 'Dưới sự chỉ huy của Trần Hưng Đạo, quân dân nhà Trần đã lập nên những chiến công bách chiến bách thắng.',
    hints: {
      step1: 'Chọn thành ngữ dễ gắn với nhân vật lịch sử như Trần Hưng Đạo, Ngô Quyền, Phạm Ngũ Lão, Quang Trung...',
      step2: 'Thêm Trạng ngữ ở đầu câu (Năm..., Trong cuộc kháng chiến..., Dưới sự chỉ huy của...) rồi đặt dấu phẩy.',
      step3: 'Gợi ý: “Dưới sự chỉ huy của Trần Hưng Đạo, quân dân nhà Trần đã lập nên những chiến công bách chiến bách thắng.”',
    },
    rubricGuide: 'Dùng đúng thành ngữ (0,75đ) và đặt câu có Trạng ngữ chuẩn ngữ pháp (0,75đ).',
  },
  {
    id: 'tv_t24_t3_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan24',
    lessonId: 'tv_hk2_t24_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    contextPassage: PASSAGE_T24_T3_NGOQUYEN,
    prompt: `Đọc đoạn văn lịch sử về Ngô Quyền ở khung trên rồi thực hiện các yêu cầu sau:
a) Tách Trạng ngữ (TN) và dùng dấu gạch chéo (/) phân tách Chủ ngữ – Vị ngữ của Câu (1).
b) Tách Trạng ngữ (TN) và dùng dấu gạch chéo (/) phân tách Chủ ngữ – Vị ngữ của Câu (2).
c) Tách Trạng ngữ (TN) và dùng dấu gạch chéo (/) phân tách Chủ ngữ – Vị ngữ của Câu (3).
d) Ghi lại riêng các Trạng ngữ chỉ thời gian và Trạng ngữ chỉ nơi chốn có trong đoạn văn.`,
    points: 3,
    minWords: 28,
    placeholder: 'Phân tích TN – CN / VN cho từng câu a), b), c) và phân loại TN ở ý d)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Năm 938 (TN), trên sông Bạch Đằng (TN), Ngô Quyền (CN) / đã chỉ huy quân dân ta đánh bại quân Nam Hán (VN)',
        keywords: ['năm 938', 'trên sông bạch đằng', 'ngô quyền', '/'],
        minMatches: 3,
        points: 0.75,
        sampleDetail: 'Năm 938, trên sông Bạch Đằng (TN), Ngô Quyền / đã chỉ huy quân dân ta đánh bại quân Nam Hán.',
      },
      {
        id: 'c2',
        label: 'Ý b) Sau chiến thắng oanh liệt đó (TN), ông (CN) / lên ngôi vua và chọn Cổ Loa làm kinh đô (VN)',
        keywords: ['sau chiến thắng oanh liệt đó', 'ông', '/'],
        minMatches: 3,
        points: 0.75,
        sampleDetail: 'Sau chiến thắng oanh liệt đó (TN), ông / lên ngôi vua và chọn Cổ Loa làm kinh đô.',
      },
      {
        id: 'c3',
        label: 'Ý c) Ngày nay (TN), đền thờ và lăng Ngô Quyền ở phường Sơn Tây (Hà Nội) (CN) / đã trở thành một địa chỉ lịch sử nổi tiếng (VN)',
        keywords: ['ngày nay', 'đền thờ và lăng ngô quyền', '/'],
        minMatches: 3,
        points: 0.75,
        sampleDetail: 'Ngày nay (TN), đền thờ và lăng Ngô Quyền ở phường Sơn Tây (Hà Nội) / đã trở thành một địa chỉ lịch sử nổi tiếng.',
      },
      {
        id: 'c4',
        label: 'Ý d) TN thời gian: Năm 938, Sau chiến thắng oanh liệt đó, Ngày nay | TN nơi chốn: trên sông Bạch Đằng',
        keywords: ['năm 938', 'sau chiến thắng oanh liệt đó', 'ngày nay', 'trên sông bạch đằng'],
        minMatches: 4,
        points: 0.75,
        sampleDetail: 'TN thời gian: Năm 938, Sau chiến thắng oanh liệt đó, Ngày nay. TN nơi chốn: trên sông Bạch Đằng.',
      },
    ],
    modelAnswer: `a) Năm 938 (TN thời gian), trên sông Bạch Đằng (TN nơi chốn), Ngô Quyền (CN) / đã chỉ huy quân dân ta đánh bại quân Nam Hán (VN).
b) Sau chiến thắng oanh liệt đó (TN thời gian), ông (CN) / lên ngôi vua và chọn Cổ Loa làm kinh đô (VN).
c) Ngày nay (TN thời gian), đền thờ và lăng Ngô Quyền ở phường Sơn Tây (Hà Nội) (CN) / đã trở thành một địa chỉ lịch sử nổi tiếng (VN).
d) Phân loại Trạng ngữ:
- Trạng ngữ chỉ thời gian: Năm 938; Sau chiến thắng oanh liệt đó; Ngày nay.
- Trạng ngữ chỉ nơi chốn: trên sông Bạch Đằng.`,
    hints: {
      step1: 'Chú ý Câu (1) có 2 Trạng ngữ liên tiếp ở đầu câu: “Năm 938” (thời gian) và “trên sông Bạch Đằng” (nơi chốn).',
      step2: 'Ở Câu (3), cụm “ở phường Sơn Tây (Hà Nội)” bổ sung trực tiếp cho “đền thờ và lăng Ngô Quyền” nên thuộc Chủ ngữ, không phải Trạng ngữ.',
      step3: 'Liệt kê đầy đủ 3 Trạng ngữ thời gian và 1 Trạng ngữ nơi chốn ở ý d.',
    },
    rubricGuide: 'Phân tích chính xác TN – CN / VN cho 3 câu và liệt kê đúng 2 loại Trạng ngữ (mỗi ý 0,75 điểm).',
  },

  // =========================================================================
  // TUẦN 24 · THỨ TƯ (tv_hk2_t24_t4)
  // =========================================================================
  {
    id: 'tv_t24_t4_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan24',
    lessonId: 'tv_hk2_t24_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T24_T4_BACHO,
    prompt: `Đọc câu chuyện “Bác rất thương loài vật” và trả lời các câu hỏi đọc hiểu sau:
a) Những chi tiết nào cho thấy ba con vật được Bác Hồ nuôi rất quấn quýt, gắn bó với nhau mỗi lần dời nhà đi?
b) Khi thấy con khỉ tinh nghịch bốc trộm cơm, thái độ của Bác Hồ như thế nào? Điều đó cho thấy đức tính gì ở Bác?
c) Câu chuyện gợi cho em cảm nghĩ gì về tình yêu thương thiên nhiên, loài vật của Bác Hồ?`,
    points: 3,
    minWords: 36,
    placeholder: 'Trả lời đầy đủ, rõ ý cho từng câu hỏi a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Kể được các chi tiết: khỉ nhảy phốc ngồi trên lưng chó to, cấu tai giật giật, gò lưng như phi ngựa, ngồi ngúc ngắc; mèo đen lững thững chạy theo',
        keywords: ['lưng', 'chó', 'khỉ', 'cấu', 'phi ngựa', 'mèo', 'chạy theo'],
        minMatches: 3,
        points: 1,
        sampleDetail:
          'Con khỉ nhảy phốc lên ngồi trên lưng con chó to; chó đi chậm thì khỉ cấu tai giật giật; chó chạy sải thì khỉ gò lưng như phi ngựa; chó chạy thong thả thì khỉ buông thõng hai tay ngồi ngúc ngắc; con mèo lững thững chạy theo.',
      },
      {
        id: 'c2',
        label: 'Ý b) Nêu thái độ Bác không hề giận mà mỉm cười rất hiền lành → tấm lòng nhân hậu, bao dung, yêu thương loài vật',
        keywords: ['mỉm cười', 'hiền lành', 'không giận', 'nhân hậu', 'bao dung', 'yêu thương'],
        minMatches: 3,
        points: 1,
        sampleDetail:
          'Bác không hề giận mà chỉ mỉm cười rất hiền lành; điều đó cho thấy tấm lòng nhân hậu, bao dung và tình yêu thương loài vật sâu sắc của Bác.',
      },
      {
        id: 'c3',
        label: 'Ý c) Bày tỏ cảm nhận chân thành về sự gần gũi, nhân ái, kính yêu đối với Bác Hồ',
        keywords: ['kính yêu', 'yêu thương', 'gần gũi', 'nhân ái', 'thiên nhiên', 'loài vật', 'cảm động', 'học tập'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Em càng thêm kính yêu và cảm phục trái tim nhân ái, gần gũi với thiên nhiên và muôn loài của Bác Hồ.',
      },
    ],
    modelAnswer: `a) Mỗi lần dời nhà đi, con khỉ nhảy phốc lên ngồi trên lưng con chó to; hễ chó đi chậm thì khỉ cấu hai tai giật giật; chó chạy sải thì khỉ gò lưng như người phi ngựa; chó chạy thong thả thì khỉ buông thõng hai tay ngồi ngúc nga ngúc ngắc; còn con mèo đen đốm trắng thì ngao ngao, lững thững chạy theo.
b) Khi thấy con khỉ tinh nghịch bốc trộm cơm, Bác không hề tức giận mà chỉ mỉm cười, nụ cười rất hiền lành. Điều đó cho thấy tấm lòng nhân hậu, bao dung và tình yêu thương loài vật sâu sắc của Bác Hồ.
c) Câu chuyện khiến em vô cùng xúc động và kính yêu Bác Hồ. Dù bận trăm công nghìn việc ở chiến khu, Bác vẫn dành tình cảm ấm áp, gần gũi và bao dung cho cả những loài vật nhỏ bé quanh mình.`,
    hints: {
      step1: 'Đọc đoạn 2 của câu chuyện để tìm các chi tiết vui nhộn về bộ ba chó – mèo – khỉ khi dời nhà đi.',
      step2: 'Đọc câu cuối cùng của câu chuyện để thấy thái độ hiền lành, bao dung của Bác.',
      step3: 'Bày tỏ tình cảm kính yêu và bài học em học được từ tình thương loài vật của Bác.',
    },
    rubricGuide: 'Trả lời đầy đủ, bám sát văn bản cả 3 câu hỏi đọc hiểu (mỗi ý 1 điểm).',
  },
  {
    id: 'tv_t24_t4_b2a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan24',
    lessonId: 'tv_hk2_t24_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T24_T4_BACHO,
    prompt:
      'Tìm trong câu chuyện “Bác rất thương loài vật” 2 câu có thành phần Trạng ngữ ở đầu câu. Chép lại 2 câu đó, nêu rõ Trạng ngữ và cho biết mỗi Trạng ngữ bổ sung thông tin gì:',
    points: 2,
    minWords: 20,
    placeholder: 'Chép 2 câu có Trạng ngữ ở đầu câu, chỉ rõ Trạng ngữ và loại thông tin bổ sung...',
    criteria: [
      {
        id: 'c1',
        label: 'Tìm được câu thứ nhất có Trạng ngữ đầu câu (ví dụ “Lúc ở chiến khu,...” hoặc “Mỗi lần dời nhà đi,...”) và nêu đúng loại thông tin',
        keywords: ['lúc ở chiến khu', 'mỗi lần dời nhà đi', 'khi bác ăn cơm', 'bữa nọ'],
        minMatches: 1,
        points: 1,
        sampleDetail: '“Lúc ở chiến khu, Bác Hồ nuôi một con chó, một con mèo và một con khỉ.” → Trạng ngữ: Lúc ở chiến khu (thời gian/nơi chốn).',
      },
      {
        id: 'c2',
        label: 'Tìm được câu thứ hai có Trạng ngữ đầu câu và nêu đúng loại thông tin (thời gian/nơi chốn)',
        keywords: ['thời gian', 'nơi chốn'],
        minMatches: 1,
        points: 1,
        sampleDetail: '“Khi Bác ăn cơm, Bác mở dây và cho nó ăn.” → Trạng ngữ: Khi Bác ăn cơm (thời gian).',
      },
    ],
    modelAnswer: `1. “Lúc ở chiến khu, Bác Hồ nuôi một con chó, một con mèo và một con khỉ.”
→ Trạng ngữ: “Lúc ở chiến khu” (bổ sung thông tin về thời gian/nơi chốn).
2. “Khi Bác ăn cơm, Bác mở dây và cho nó ăn.” (Có thể chọn: “Bữa nọ, Bác vừa quay lưng ngó ra sân...” hoặc “Mỗi lần dời nhà đi,...”)
→ Trạng ngữ: “Khi Bác ăn cơm” (bổ sung thông tin về thời gian).`,
    hints: {
      step1: 'Tìm các câu mở đầu bằng cụm từ chỉ thời gian, nơi chốn ngăn cách bởi dấu phẩy (,).',
      step2: 'Trong bài có các Trạng ngữ rất rõ như: “Lúc ở chiến khu”, “Mỗi lần dời nhà đi”, “Khi Bác ăn cơm”, “Bữa nọ”.',
      step3: 'Chép nguyên văn 2 câu, chỉ rõ Trạng ngữ và ghi chú loại thông tin (thời gian / nơi chốn).',
    },
    rubricGuide: 'Tìm đúng 2 câu có Trạng ngữ đầu câu và xác định đúng loại thông tin bổ sung (mỗi câu 1 điểm).',
  },
  {
    id: 'tv_t24_t4_b2b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan24',
    lessonId: 'tv_hk2_t24_t4',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'co_ban',
    prompt: 'Xác định từ loại (Danh từ, Động từ hay Tính từ) của 4 từ trích trong câu chuyện “Bác rất thương loài vật”:',
    instruction: 'Kéo hoặc chạm chọn từng từ vào đúng nhóm Danh từ, Động từ hoặc Tính từ.',
    points: 2,
    items: [
      { id: 't1', label: 'chiến khu' },
      { id: 't2', label: 'quấn quýt' },
      { id: 't3', label: 'rón rén' },
      { id: 't4', label: 'hiền lành' },
    ],
    zones: [
      {
        id: 'dt',
        label: 'Danh từ',
        description: 'Từ chỉ sự vật, địa điểm',
        acceptedItemIds: ['t1'],
        pointsPerItem: 0.5,
      },
      {
        id: 'dongt',
        label: 'Động từ',
        description: 'Từ chỉ hoạt động, trạng thái',
        acceptedItemIds: ['t2', 't3'],
        pointsPerItem: 0.5,
      },
      {
        id: 'tt',
        label: 'Tính từ',
        description: 'Từ chỉ tính chất, đặc điểm',
        acceptedItemIds: ['t4'],
        pointsPerItem: 0.5,
      },
    ],
    hints: {
      step1: '“chiến khu” gọi tên vùng căn cứ kháng chiến → Danh từ.',
      step2: '“hiền lành” miêu tả đặc điểm nụ cười của Bác → Tính từ.',
      step3: '“quấn quýt” và “rón rén” chỉ hoạt động, trạng thái của các con vật → Động từ.',
    },
    rubricGuide: 'Phân loại đúng cả 4 từ vào 3 nhóm từ loại (mỗi từ đúng 0,5 điểm).',
  },

  // =========================================================================
  // TUẦN 24 · THỨ NĂM (tv_hk2_t24_t5)
  // =========================================================================
  {
    id: 'tv_t24_t5_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan24',
    lessonId: 'tv_hk2_t24_t5',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Rèn kĩ năng Trả bài văn kể lại một câu chuyện: Đọc các câu văn còn khô khan dưới đây và viết lại cho sinh động, đúng ngữ pháp (có sử dụng Trạng ngữ ở đầu câu):
a) “Phạm Ngũ Lão ngồi đan sọt nên không biết quân của Trần Hưng Đạo đi qua.” → Viết lại hay hơn, làm nổi bật sự say mê suy nghĩ việc nước.
b) “Phạm Ngũ Lão đánh thắng nhiều trận nên mọi người rất nể phục ông.” → Viết lại hay hơn, có sử dụng 1 thành ngữ (văn võ song toàn / bách chiến bách thắng / bài binh bố trận).`,
    points: 2,
    minWords: 24,
    placeholder: 'Viết lại từng câu cho sinh động, có Trạng ngữ đầu câu cho cả ý a) và ý b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Có Trạng ngữ ở đầu câu (ngăn cách bằng dấu phẩy) và làm nổi bật sự mải mê suy nghĩ binh thư/việc nước',
        keywords: [',', 'phạm ngũ lão', 'đan sọt', 'trần hưng đạo'],
        minMatches: 3,
        points: 1,
        sampleDetail:
          'Dù ngoài đường chiêng trống huyên náo, Phạm Ngũ Lão vẫn mải mê đan sọt và suy nghĩ mấy câu trong binh thư đến mức không biết quân của Trần Hưng Đạo đi qua.',
      },
      {
        id: 'c2',
        label: 'Ý b) Có Trạng ngữ ở đầu câu và sử dụng 1 thành ngữ (bách chiến bách thắng / văn võ song toàn / bài binh bố trận)',
        keywords: ['bách chiến bách thắng', 'văn võ song toàn', 'bài binh bố trận'],
        minMatches: 1,
        points: 1,
        sampleDetail:
          'Sau khi được khổ luyện ở kinh đô, Phạm Ngũ Lão trở thành vị tướng bách chiến bách thắng khiến kẻ thù vô cùng khiếp sợ.',
      },
    ],
    modelAnswer: `a) Dù ngoài đường chiêng trống huyên náo, Phạm Ngũ Lão vẫn mải mê đan sọt và suy nghĩ mấy câu trong binh thư đến mức không biết quân của Trần Hưng Đạo đi qua.
b) Sau khi được khổ luyện ở kinh đô, Phạm Ngũ Lão trở thành vị tướng bách chiến bách thắng khiến kẻ thù vô cùng khiếp sợ và nhân dân hết lòng kính phục.`,
    hints: {
      step1: 'Ý a: thêm Trạng ngữ đầu câu (Giữa lúc ngoài đường chiêng trống rộn ràng / Dù ngoài đường...) và từ ngữ gợi sự tập trung (mải mê, say sưa suy nghĩ binh thư...).',
      step2: 'Ý b: mở đầu bằng Trạng ngữ thời gian (Sau khi..., Trong các cuộc kháng chiến...) và thay “đánh thắng nhiều trận” bằng thành ngữ “bách chiến bách thắng” hoặc “văn võ song toàn”.',
      step3: 'Kiểm tra dấu phẩy sau Trạng ngữ và dấu chấm cuối câu.',
    },
    rubricGuide: 'Mỗi ý viết lại sinh động, có Trạng ngữ đầu câu và đáp ứng đúng yêu cầu nâng cấp (mỗi ý 1 điểm).',
  },
  {
    id: 'tv_t24_t5_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan24',
    lessonId: 'tv_hk2_t24_t5',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T24_T5_KIENBOCAU_BLANK,
    prompt: 'Chọn 6 từ ngữ trong kho cho sẵn điền vào chỗ trống (1)–(6) để hoàn thiện đoạn văn nêu ý kiến về câu chuyện “Kiến và chim bồ câu”:',
    expression: '',
    points: 3,
    steps: [
      {
        id: 'k1',
        label: 'Chỗ trống (1): Tình huống truyện (1) khiến tôi vô cùng hồi hộp, lo lắng.',
        placeholder: 'Nhập từ ngữ (1)',
        acceptedAnswers: ['kịch tính'],
        displayAnswer: 'kịch tính',
        points: 0.5,
      },
      {
        id: 'k2',
        label: 'Chỗ trống (2): ...thông qua những (2) được miêu tả sinh động, giàu sức gợi.',
        placeholder: 'Nhập từ ngữ (2)',
        acceptedAnswers: ['hành động'],
        displayAnswer: 'hành động',
        points: 0.5,
      },
      {
        id: 'k3',
        label: 'Chỗ trống (3): Kiến nhỏ với (3) không bỏ cuộc khi khó khăn gần kề.',
        placeholder: 'Nhập từ ngữ (3)',
        acceptedAnswers: ['ý chí phi thường'],
        displayAnswer: 'ý chí phi thường',
        points: 0.5,
      },
      {
        id: 'k4',
        label: 'Chỗ trống (4): Chim bồ câu, với sự (4) và tốt bụng...',
        placeholder: 'Nhập từ ngữ (4)',
        acceptedAnswers: ['nhân hậu'],
        displayAnswer: 'nhân hậu',
        points: 0.5,
      },
      {
        id: 'k5',
        label: 'Chỗ trống (5): Tôi vô cùng xúc động trước (5) của chim bồ câu và kiến nhỏ.',
        placeholder: 'Nhập từ ngữ (5)',
        acceptedAnswers: ['trái tim ấm áp'],
        displayAnswer: 'trái tim ấm áp',
        points: 0.5,
      },
      {
        id: 'k6',
        label: 'Chỗ trống (6): ...bài học về sự (6).',
        placeholder: 'Nhập từ ngữ (6)',
        acceptedAnswers: ['đền ơn đáp nghĩa'],
        displayAnswer: 'đền ơn đáp nghĩa',
        points: 0.5,
      },
    ],
    hints: {
      step1: '“hồi hộp, lo lắng” đi với tình huống “kịch tính”; “không bỏ cuộc” thể hiện “ý chí phi thường”.',
      step2: '“với sự ... và tốt bụng” → “nhân hậu”; bài học cuối truyện Kiến và chim bồ câu là “đền ơn đáp nghĩa”.',
      step3: 'Thứ tự: (1) kịch tính; (2) hành động; (3) ý chí phi thường; (4) nhân hậu; (5) trái tim ấm áp; (6) đền ơn đáp nghĩa.',
    },
    rubricGuide: 'Điền chính xác cả 6 từ ngữ vào đoạn văn (mỗi chỗ đúng 0,5 điểm).',
  },
  {
    id: 'tv_t24_t5_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan24',
    lessonId: 'tv_hk2_t24_t5',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T24_T5_KIENBOCAU_FULL,
    prompt: `Phân tích cấu tạo 3 phần của đoạn văn nêu ý kiến về “Kiến và chim bồ câu” ở khung trên:
a) Mở đầu là câu mấy và nêu nội dung gì?
b) Phần Triển khai gồm các câu nào và nêu những lí do nào khiến người viết yêu thích câu chuyện?
c) Phần Kết thúc là câu mấy và khẳng định lại điều gì?`,
    points: 3,
    minWords: 28,
    placeholder: 'Phân tích đủ 3 phần a) Mở đầu, b) Triển khai, c) Kết thúc...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Mở đầu là Câu 1: giới thiệu tên câu chuyện và nêu ý kiến chung giàu ý nghĩa sâu sắc',
        keywords: ['câu 1', 'giới thiệu', 'ý nghĩa'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Mở đầu: Câu 1 (giới thiệu tên câu chuyện và nêu ý kiến chung là câu chuyện chứa đựng nhiều ý nghĩa sâu sắc).',
      },
      {
        id: 'c2',
        label: 'Ý b) Triển khai từ Câu 2 đến Câu 8: nêu lí do (tình huống kịch tính, hành động dũng cảm của kiến nhỏ, sự nhân hậu của chim bồ câu)',
        keywords: ['2', '8', 'kịch tính', 'dũng cảm', 'nhân hậu'],
        minMatches: 3,
        points: 1,
        sampleDetail:
          'Triển khai: Câu 2–8 (nêu lí do: tình huống truyện kịch tính; hành động dũng cảm, ý chí của kiến nhỏ; sự nhân hậu của chim bồ câu kèm dẫn chứng cụ thể).',
      },
      {
        id: 'c3',
        label: 'Ý c) Kết thúc là Câu 9: khẳng định giá trị nhân vật và thông điệp đền ơn đáp nghĩa',
        keywords: ['câu 9', 'thông điệp', 'đền ơn đáp nghĩa'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Kết thúc: Câu 9 (khẳng định thông điệp đền ơn đáp nghĩa).',
      },
    ],
    modelAnswer: `a) Mở đầu: Câu 1 — giới thiệu tên câu chuyện “Kiến và chim bồ câu” và nêu ý kiến chung rằng câu chuyện chứa đựng nhiều ý nghĩa sâu sắc, đẹp đẽ.
b) Triển khai: Từ Câu 2 đến Câu 8 — nêu các lí do yêu thích kèm dẫn chứng cụ thể: tình huống truyện kịch tính; tâm lí, hành động dũng cảm và ý chí phi thường của kiến nhỏ; sự nhân hậu, tốt bụng của chim bồ câu cùng trái tim ấm áp của hai nhân vật.
c) Kết thúc: Câu 9 — khẳng định các nhân vật đã truyền tải trọn vẹn thông điệp ý nghĩa về bài học đền ơn đáp nghĩa.`,
    hints: {
      step1: 'Đoạn văn có 9 câu được đánh số sẵn trong khung ngữ liệu.',
      step2: 'Câu 1 là Mở đầu, Câu 2–8 là Triển khai (nêu lí do và dẫn chứng), Câu 9 là Kết thúc.',
      step3: 'Tóm gọn nội dung chính của từng phần bằng lời văn rõ ràng.',
    },
    rubricGuide: 'Phân tích chính xác số câu và nội dung của cả 3 phần (mỗi phần 1 điểm).',
  },

  // =========================================================================
  // TUẦN 24 · THỨ SÁU (tv_hk2_t24_t6)
  // =========================================================================
  {
    id: 'tv_t24_t6_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan24',
    lessonId: 'tv_hk2_t24_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T24_T6_CADAO,
    prompt: `Đọc mở rộng các câu ca dao về lòng biết ơn ở khung trên và hoàn thành Phiếu đọc sách:
a) Nêu chủ đề của bài ca dao.
b) Chỉ ra hình ảnh so sánh nổi bật và điều làm em ấn tượng nhất trong bài ca dao.`,
    points: 2,
    minWords: 20,
    placeholder: 'Điền đầy đủ 2 mục a) Chủ đề và b) Hình ảnh so sánh, điều ấn tượng nhất...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Nêu đúng chủ đề: Lòng biết ơn, công lao sinh thành dưỡng dục to lớn của cha mẹ',
        keywords: ['biết ơn', 'công lao', 'cha mẹ', 'sinh thành', 'dưỡng dục'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Chủ đề: Lòng biết ơn, công lao sinh thành dưỡng dục của cha mẹ.',
      },
      {
        id: 'c2',
        label: 'Ý b) Nêu đúng hình ảnh so sánh “Công cha như núi ngất trời / Nghĩa mẹ như nước ở ngoài biển Đông” và cảm nhận ấn tượng',
        keywords: ['núi ngất trời', 'biển đông', 'so sánh', 'to lớn', 'mênh mông', 'công cha', 'nghĩa mẹ'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Hình ảnh so sánh “Công cha như núi ngất trời / Nghĩa mẹ như nước ở ngoài biển Đông” gợi lên công lao to lớn, mênh mông không gì sánh bằng.',
      },
    ],
    modelAnswer: `a) Chủ đề bài ca dao: Ca ngợi công lao sinh thành, dưỡng dục to lớn của cha mẹ và nhắc nhở con cháu phải luôn ghi lòng tạc dạ, biết ơn cha mẹ.
b) Hình ảnh so sánh và điều ấn tượng nhất: Hình ảnh so sánh “Công cha như núi ngất trời / Nghĩa mẹ như nước ở ngoài biển Đông” gợi lên công lao vĩ đại, mênh mông không gì sánh bằng, nhắc em luôn hiếu thảo với bố mẹ.`,
    hints: {
      step1: 'Bài ca dao nói về “Công cha”, “Nghĩa mẹ” và lời dặn “ghi lòng con ơi” → chủ đề lòng biết ơn cha mẹ.',
      step2: 'Tìm 2 vế có từ so sánh “như” ở hai dòng thơ đầu và nêu ý nghĩa của hình ảnh núi cao, biển rộng.',
      step3: 'Viết câu trả lời rõ ràng cho cả 2 mục.',
    },
    rubricGuide: 'Xác định đúng chủ đề (1đ) và nêu được hình ảnh so sánh kèm cảm nhận ấn tượng (1đ).',
  },
  {
    id: 'tv_t24_t6_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan24',
    lessonId: 'tv_hk2_t24_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Lập dàn ý nhanh cho đoạn văn nêu lí do em yêu thích một câu chuyện về tình yêu thương hoặc lòng biết ơn (ví dụ: “Bác rất thương loài vật”, “Kiến và chim bồ câu”, “Mai rùa nở hoa”...):
a) Mở đầu (tên câu chuyện, tác giả, ý kiến chung).
b) Triển khai (2 lí do yêu thích kèm dẫn chứng hành động/lời nói nhân vật).
c) Kết thúc (suy nghĩ, cảm xúc và khẳng định lại ý kiến).`,
    points: 3,
    minWords: 32,
    placeholder: 'Lập dàn ý ngắn gọn cho đủ 3 phần a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Mở đầu nêu được tên câu chuyện, tác giả (nếu có) và ý kiến chung yêu thích',
        keywords: ['câu chuyện', 'truyện', 'yêu thích', 'ý nghĩa', 'ấn tượng'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Mở đầu: Giới thiệu câu chuyện “Bác rất thương loài vật” và khẳng định đây là câu chuyện rất ấm áp, giàu ý nghĩa.',
      },
      {
        id: 'c2',
        label: 'Ý b) Triển khai nêu được 2 lí do yêu thích kèm dẫn chứng cụ thể về hành động/lời nói nhân vật',
        keywords: ['lí do', 'dẫn chứng', 'hành động', 'lời nói', 'nhân vật', 'yêu thương', 'bao dung', 'dũng cảm', 'nhân hậu'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Triển khai: Lí do 1 (câu chuyện giàu chi tiết ngộ nghĩnh) + Lí do 2 (tấm lòng nhân hậu của nhân vật kèm dẫn chứng).',
      },
      {
        id: 'c3',
        label: 'Ý c) Kết thúc nêu cảm xúc, bài học và khẳng định lại ý kiến yêu thích',
        keywords: ['bài học', 'cảm xúc', 'yêu quý', 'khẳng định', 'biết ơn', 'trân trọng'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Kết thúc: Khẳng định câu chuyện để lại bài học sâu sắc về tình yêu thương và lòng biết ơn.',
      },
    ],
    modelAnswer: `a) Mở đầu: Giới thiệu câu chuyện “Bác rất thương loài vật” và ý kiến chung: đây là câu chuyện giản dị nhưng vô cùng ấm áp, ý nghĩa.
b) Triển khai:
- Lí do 1: Câu chuyện miêu tả rất sinh động, dí dỏm sự quấn quýt đáng yêu của ba con vật chó, mèo, khỉ mỗi lần dời nhà đi.
- Lí do 2: Câu chuyện làm nổi bật tấm lòng nhân hậu, bao dung của Bác Hồ qua chi tiết Bác mở dây cho khỉ ăn và mỉm cười hiền lành khi khỉ bốc trộm cơm.
c) Kết thúc: Bày tỏ niềm kính yêu Bác Hồ, khẳng định em rất yêu thích câu chuyện và tự nhủ luôn yêu thương, bảo vệ loài vật quanh mình.`,
    hints: {
      step1: 'Chọn 1 câu chuyện em vừa đọc trong các phiếu tuần 21–24 để có dẫn chứng chính xác nhất.',
      step2: 'Nêu rõ ít nhất 2 lí do khác nhau (ví dụ: về tình huống/cách kể chuyện và về phẩm chất/ý nghĩa của nhân vật).',
      step3: 'Hoàn chỉnh phần Kết thúc khẳng định lại sự yêu thích và bài học rút ra.',
    },
    rubricGuide: 'Dàn ý đủ 3 phần rõ ràng, có 2 lí do kèm dẫn chứng cụ thể (mỗi phần 1 điểm).',
  },
  {
    id: 'tv_t24_t6_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan24',
    lessonId: 'tv_hk2_t24_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt:
      'Thực hành viết đoạn văn (8–10 câu) nêu lí do em yêu thích một câu chuyện về tình yêu thương hoặc lòng biết ơn (yêu cầu đủ 3 phần Mở đầu – Triển khai – Kết thúc, có dẫn chứng cụ thể và có ít nhất 1 câu sử dụng Trạng ngữ ở đầu câu, ghi chú rõ (TN) cho Trạng ngữ đó).',
    points: 4,
    minWords: 75,
    placeholder: 'Viết đoạn văn hoàn chỉnh 8–10 câu nêu lí do yêu thích câu chuyện và đánh dấu (TN) cho Trạng ngữ đầu câu...',
    criteria: [
      {
        id: 'c1',
        label: 'Mở đầu giới thiệu câu chuyện và nêu rõ ý kiến yêu thích',
        keywords: ['câu chuyện', 'truyện', 'yêu thích', 'ý nghĩa', 'ấn tượng'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Trong những câu chuyện về Bác Hồ mà em từng đọc, em đặc biệt yêu thích câu chuyện “Bác rất thương loài vật”.',
      },
      {
        id: 'c2',
        label: 'Triển khai nêu rõ các lí do yêu thích kèm dẫn chứng cụ thể về hành động/lời nói nhân vật',
        keywords: ['vì', 'lí do', 'chi tiết', 'hành động', 'nhân hậu', 'yêu thương', 'bao dung', 'dũng cảm', 'biết ơn'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Nêu rõ lí do yêu thích kết hợp dẫn chứng sinh động từ câu chuyện.',
      },
      {
        id: 'c3',
        label: 'Kết thúc khẳng định lại ý kiến và có sử dụng, đánh dấu đúng ít nhất 1 Trạng ngữ (TN) ở đầu câu',
        keywords: ['tn', 'trạng ngữ', ','],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Khi đọc đến đoạn cuối (TN), em vô cùng xúc động trước nụ cười hiền lành của Bác.',
      },
    ],
    modelAnswer: `Trong những câu chuyện về tình yêu thương mà em đã đọc, em đặc biệt yêu thích câu chuyện “Bác rất thương loài vật”. Trước hết, em bị cuốn hút bởi những chi tiết miêu tả vô cùng hồn nhiên, dí dỏm về ba con vật chó, mèo, khỉ được Bác nuôi lúc ở chiến khu. Dù vốn là những loài ít ưa nhau, dưới bàn tay chăm sóc của Bác, chúng lại quấn quýt đùa giỡn thật đáng yêu. Mỗi lần dời nhà đi (TN), chú khỉ lại nhảy phốc lên lưng chú chó to như người phi ngựa, còn chú mèo đen đốm trắng lững thững chạy theo khiến ai nhìn cũng bật cười. Lí do thứ hai khiến em yêu mến câu chuyện là tình thương bao la và tấm lòng nhân hậu của Bác Hồ. Khi thấy chú khỉ tinh nghịch rón rén bốc trộm cơm của mình, Bác chẳng hề trách mắng mà chỉ mỉm cười rất hiền lành. Nụ cười ấy cho thấy Bác luôn bao dung, gần gũi và trân trọng từng sinh linh bé nhỏ quanh mình. Khép lại câu chuyện ngắn gọn mà sâu sắc này, em càng thêm kính yêu Bác Hồ biết bao! Câu chuyện đã để lại cho em bài học quý giá về lòng nhân ái và ý thức yêu thương, bảo vệ thiên nhiên, loài vật.`,
    hints: {
      step1: 'Mở đầu (1–2 câu): Giới thiệu tên câu chuyện và nêu ý kiến chung của em.',
      step2: 'Triển khai (5–6 câu): Dùng từ nối (“Trước hết...”, “Lí do thứ hai...”) để trình bày lí do yêu thích kèm dẫn chứng cụ thể.',
      step3: 'Đảm bảo có ít nhất 1 câu mở đầu bằng Trạng ngữ có dấu phẩy ngăn cách và ghi chú (TN) ngay sau Trạng ngữ đó.',
    },
    rubricGuide:
      'Đủ 8–10 câu, đủ 3 phần (Mở đầu 1đ; Triển khai lí do + dẫn chứng rõ ràng 1,5đ; Kết thúc + dùng và ghi chú đúng Trạng ngữ 1,5đ).',
  },
];
