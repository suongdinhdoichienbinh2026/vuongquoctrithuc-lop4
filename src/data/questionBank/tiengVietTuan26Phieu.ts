import { Question } from '../../types/curriculum';

// =========================================================================
// NGỮ LIỆU ĐỌC HIỂU — BỘ PHIẾU LUYỆN TẬP MỞ RỘNG – NÂNG CAO TUẦN 26
// Chủ điểm: Uống nước nhớ nguồn (5 phiếu: Thứ Hai – Thứ Sáu)
// =========================================================================

const PASSAGE_T26_T2_B1 = `BỐN CÂU VĂN CÓ THÀNH PHẦN TRẠNG NGỮ:
a) Nhờ sự dìu dắt tận tình của cô giáo, bạn ấy đã vươn lên đứng đầu lớp trong học tập.
b) Vì thương con, mẹ tôi không quản thức khuya dậy sớm lo cơm gạo cho anh em tôi ăn học.
c) Để thu hút ong bướm, hoa khoe sắc rực rỡ, toả hương nồng nàn.
d) Nhằm tăng cường vốn hiểu biết thực tế cho học sinh, nhà trường đã tổ chức cho học sinh đi tham quan, dã ngoại.`;

const PASSAGE_T26_T3_GACON = `ĐOẠN VĂN TẢ ĐÀN GÀ CON
“Chiếp... chiếp... chiếp! Đó là tiếng những chú gà con nối đuôi nhau theo mẹ đi kiếm mồi. Những chú gà con mới đẹp làm sao: vàng óng, nhỏ xinh như cục bông, lon ton chạy theo mẹ. Để đến được nơi có mồi ngon, đàn gà phải đi qua sân nhà tôi rồi rẽ sang bãi đất trống bên cạnh. Do còn non kinh nghiệm, việc kiếm mồi của lũ gà nhép trông gượng gạo lắm. Nhờ sự chỉ dạy tận tình của gà mẹ, một loáng sau, con gà nào cũng no bụng. Chúng nô đùa cùng nhau, chạy đuổi nhau trông rất vui mắt.”`;

const PASSAGE_T26_T3_COTRANG = `ĐOẠN VĂN VỀ CÔ GIÁO TRANG
“Năm học lớp Một, cô Trang là cô giáo chủ nhiệm của lớp em. Nhờ cô luôn ân cần ở bên, chúng em đã tiến bộ từng ngày. Giờ học Tiếng Việt, cả lớp chăm chú nghe cô giảng. Để các bạn viết chữ đẹp hơn, cô luôn tỉ mỉ hướng dẫn từng bạn. Em nhớ nhất là khi cô cười, nụ cười của cô giống như những tia nắng ấm áp. Đầu tiết học, cô luôn có những trò chơi khởi động thú vị để chúng em hứng khởi hơn. Khi có bạn mắc lỗi, cô luôn nhắc nhở bằng giọng dịu dàng mà nghiêm trang. Chúng em rất yêu quý và kính trọng cô.”`;

const PASSAGE_T26_T4_CHUBINH = `ĐOẠN VĂN VỀ CÔ GIÁO CHU BÌNH (Chinh phục Tiếng Việt 4, trang 145)
“Suốt những năm tháng học Tiểu học, tôi đã gặp được nhiều thầy cô giáo tuyệt vời, trong đó có một cô giáo khiến tôi nhớ mãi. Cô giáo ấy tên là Chu Bình, là giáo viên chủ nhiệm lớp tôi vào năm tôi học lớp Ba. Cô có một giọng nói nhẹ nhàng và ánh mắt luôn chan chứa cái nhìn trìu mến. Mỗi khi nhìn vào ánh mắt sâu lắng của cô, nghe giọng nói dịu dàng của cô, trong lòng tôi đều trào dâng một niềm kính phục và cảm thấy tình cảm cô trò thật gần gũi, sâu sắc.
Suốt cả năm học lớp Ba, giữa tôi và cô đã có biết bao kỉ niệm. Sau đó, tuy không còn được học với cô nữa, nhưng thỉnh thoảng tôi vẫn có dịp trò chuyện với cô. Bây giờ, khi lễ tốt nghiệp Tiểu học đã gần kề, tôi sắp phải xa cô, những kỉ niệm ngày còn học với cô lần lượt hiện ra trong tâm trí tôi như một thước phim quay chậm... Trong lòng tôi lại dậy lên biết bao cảm xúc. Tôi muốn nói với cô: “Cô Bình ơi, ngay giây phút này đây, em muốn nói với cô muôn ngàn lời biết ơn. Cảm ơn cô đã không quản vất vả, khó nhọc vì em.””`;

const PASSAGE_T26_T5_BAOTANG = `ĐOẠN THÂN BÀI THUẬT LẠI BUỔI “THĂM BẢO TÀNG LỊCH SỬ”
“...Bước vào phòng trưng bày, chúng em lặng người trước những hiện vật giản dị của các chiến sĩ năm xưa: chiếc mũ tai bèo bạc màu, đôi dép cao su mòn vẹt và những lá thư viết vội gửi về hậu phương. Cô hướng dẫn viên kể lại từng trận đánh hào hùng khiến cả lớp ai nấy đều chăm chú lắng nghe, mắt rưng rưng xúc động...”`;

export const TIENG_VIET_TUAN26_PHIEU_QUESTIONS: Question[] = [
  // =========================================================================
  // TUẦN 26 · THỨ HAI (tv_hk2_t26_t2)
  // =========================================================================
  {
    id: 'tv_t26_t2_b1a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan26',
    lessonId: 'tv_hk2_t26_t2',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T26_T2_B1,
    prompt: 'Đọc bốn câu văn ở khung trên và xếp các Trạng ngữ vào đúng 2 nhóm (Trạng ngữ chỉ nguyên nhân hay Trạng ngữ chỉ mục đích):',
    instruction: 'Kéo hoặc chạm chọn từng Trạng ngữ vào đúng nhóm ý nghĩa mà nó bổ sung cho câu.',
    points: 2,
    items: [
      { id: 'tn_a', label: 'Nhờ sự dìu dắt tận tình của cô giáo' },
      { id: 'tn_b', label: 'Vì thương con' },
      { id: 'tn_c', label: 'Để thu hút ong bướm' },
      { id: 'tn_d', label: 'Nhằm tăng cường vốn hiểu biết thực tế cho học sinh' },
    ],
    zones: [
      {
        id: 'nguyen_nhan',
        label: 'Trạng ngữ chỉ nguyên nhân',
        description: 'Trả lời cho câu hỏi Vì sao? / Nhờ đâu? / Tại sao?',
        acceptedItemIds: ['tn_a', 'tn_b'],
        pointsPerItem: 0.5,
      },
      {
        id: 'muc_dich',
        label: 'Trạng ngữ chỉ mục đích',
        description: 'Trả lời cho câu hỏi Để làm gì? / Nhằm mục đích gì?',
        acceptedItemIds: ['tn_c', 'tn_d'],
        pointsPerItem: 0.5,
      },
    ],
    hints: {
      step1: 'Trạng ngữ chỉ nguyên nhân thường mở đầu bằng các từ: Vì, Do, Nhờ, Tại...',
      step2: 'Trạng ngữ chỉ mục đích thường mở đầu bằng các từ: Để, Nhằm, Vì (lợi ích hướng tới)...',
      step3: 'TN nguyên nhân: câu a, câu b. TN mục đích: câu c, câu d.',
    },
    rubricGuide: 'Phân loại chính xác cả 4 Trạng ngữ vào 2 nhóm (mỗi mục đúng 0,5 điểm).',
  },
  {
    id: 'tv_t26_t2_b1b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan26',
    lessonId: 'tv_hk2_t26_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T26_T2_B1,
    prompt: `Đặt câu hỏi cho bộ phận Trạng ngữ trong từng câu văn ở khung trên:
a) Nhờ sự dìu dắt tận tình của cô giáo, bạn ấy đã vươn lên đứng đầu lớp trong học tập.
b) Vì thương con, mẹ tôi không quản thức khuya dậy sớm lo cơm gạo cho anh em tôi ăn học.
c) Để thu hút ong bướm, hoa khoe sắc rực rỡ, toả hương nồng nàn.
d) Nhằm tăng cường vốn hiểu biết thực tế cho học sinh, nhà trường đã tổ chức cho học sinh đi tham quan, dã ngoại.`,
    points: 4,
    minWords: 36,
    placeholder: 'Đặt câu hỏi đúng cho bộ phận Trạng ngữ của từng câu a), b), c), d)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Dùng từ hỏi “Nhờ đâu” / “Vì sao” và giữ đúng vế câu còn lại, có dấu hỏi (?)',
        keywords: ['nhờ đâu', 'vì sao', 'vươn lên đứng đầu lớp', '?'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Nhờ đâu bạn ấy đã vươn lên đứng đầu lớp trong học tập?',
      },
      {
        id: 'c2',
        label: 'Ý b) Dùng từ hỏi “Vì sao” / “Tại sao” cho Trạng ngữ “Vì thương con”',
        keywords: ['vì sao', 'tại sao', 'mẹ tôi', 'ăn học', '?'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Vì sao mẹ tôi không quản thức khuya dậy sớm lo cơm gạo cho anh em tôi ăn học?',
      },
      {
        id: 'c3',
        label: 'Ý c) Dùng từ hỏi “để làm gì” cho Trạng ngữ mục đích “Để thu hút ong bướm”',
        keywords: ['để làm gì', 'hoa khoe sắc', '?'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Hoa khoe sắc rực rỡ, toả hương nồng nàn để làm gì?',
      },
      {
        id: 'c4',
        label: 'Ý d) Dùng từ hỏi “nhằm mục đích gì” / “để làm gì” cho Trạng ngữ ở câu d',
        keywords: ['nhằm mục đích gì', 'để làm gì', 'nhà trường', 'tham quan', '?'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Nhà trường đã tổ chức cho học sinh đi tham quan, dã ngoại nhằm mục đích gì?',
      },
    ],
    modelAnswer: `a) Nhờ đâu bạn ấy đã vươn lên đứng đầu lớp trong học tập?
b) Vì sao mẹ tôi không quản thức khuya dậy sớm lo cơm gạo cho anh em tôi ăn học?
c) Hoa khoe sắc rực rỡ, toả hương nồng nàn để làm gì?
d) Nhà trường đã tổ chức cho học sinh đi tham quan, dã ngoại nhằm mục đích gì?`,
    hints: {
      step1: 'Trạng ngữ mở đầu bằng “Nhờ...” hỏi bằng “Nhờ đâu?”; mở đầu bằng “Vì...” hỏi bằng “Vì sao?”.',
      step2: 'Trạng ngữ mở đầu bằng “Để...” hỏi bằng “để làm gì?”; mở đầu bằng “Nhằm...” hỏi bằng “nhằm mục đích gì?”.',
      step3: 'Bỏ phần Trạng ngữ, thay bằng từ để hỏi thích hợp và đặt dấu chấm hỏi (?) cuối câu.',
    },
    rubricGuide: 'Đặt đúng từ để hỏi và giữ nguyên vế chính cho cả 4 câu a, b, c, d (mỗi câu 1 điểm).',
  },
  {
    id: 'tv_t26_t2_b2a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan26',
    lessonId: 'tv_hk2_t26_t2',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    prompt: 'Phân biệt sắc thái nghĩa của từ nối Trạng ngữ: Điền từ thích hợp (“Nhờ”, “Tại”, “Để”) vào chỗ trống trong 3 câu sau:',
    expression: '',
    points: 1.5,
    steps: [
      {
        id: 's1',
        label: '(1) ............... bác lao công và ý thức của các bạn học sinh, sân trường lúc nào cũng sạch sẽ.',
        placeholder: 'Nhập từ (Nhờ / Tại / Để)',
        acceptedAnswers: ['Nhờ', 'nhờ'],
        displayAnswer: 'Nhờ',
        points: 0.5,
      },
      {
        id: 's2',
        label: '(2) ............... ngủ dậy muộn, Tuấn đã đến lớp trễ mười phút.',
        placeholder: 'Nhập từ (Nhờ / Tại / Để)',
        acceptedAnswers: ['Tại', 'tại'],
        displayAnswer: 'Tại',
        points: 0.5,
      },
      {
        id: 's3',
        label: '(3) ............... giúp đỡ các bạn có hoàn cảnh khó khăn, trường em đã thành lập quỹ “Vì bạn nghèo”.',
        placeholder: 'Nhập từ (Nhờ / Tại / Để)',
        acceptedAnswers: ['Để', 'để'],
        displayAnswer: 'Để',
        points: 0.5,
      },
    ],
    hints: {
      step1: 'Câu (1) có kết quả tốt đẹp (sân trường sạch sẽ) → dùng “Nhờ”.',
      step2: 'Câu (2) có kết quả không mong muốn (đến lớp trễ) → dùng “Tại”.',
      step3: 'Câu (3) nêu mục đích thành lập quỹ → dùng “Để”.',
    },
    rubricGuide: 'Điền đúng cả 3 từ nối Trạng ngữ: Nhờ – Tại – Để (mỗi câu đúng 0,5 điểm).',
  },
  {
    id: 'tv_t26_t2_b2b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan26',
    lessonId: 'tv_hk2_t26_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: `HAI CÂU VĂN CẦN PHÂN TÍCH SẮC THÁI TỪ:
• Câu 1: Nhờ bác lao công và ý thức của các bạn học sinh, sân trường lúc nào cũng sạch sẽ.
• Câu 2: Tại ngủ dậy muộn, Tuấn đã đến lớp trễ mười phút.`,
    prompt:
      'Vì sao ở câu đầu ta dùng “nhờ” mà không dùng “tại”, còn ở câu thứ hai lại dùng “tại” mà không dùng “nhờ”?',
    points: 2,
    minWords: 16,
    placeholder: 'Giải thích ngắn gọn sự khác nhau về sắc thái nghĩa giữa từ “nhờ” và từ “tại”...',
    criteria: [
      {
        id: 'c1',
        label: 'Giải thích đúng: dùng “nhờ” vì vế sau nêu kết quả tốt đẹp, tích cực (sân trường sạch sẽ)',
        keywords: ['nhờ', 'tốt đẹp', 'tích cực', 'sạch sẽ', 'kết quả'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Dùng “nhờ” vì vế sau nêu kết quả tốt đẹp (sân trường luôn sạch sẽ).',
      },
      {
        id: 'c2',
        label: 'Giải thích đúng: dùng “tại” vì vế sau nêu kết quả xấu, không mong muốn (đến lớp trễ)',
        keywords: ['tại', 'không mong muốn', 'xấu', 'tiêu cực', 'trễ', 'muộn'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Dùng “tại” vì vế sau nêu kết quả không mong muốn (Tuấn đến lớp trễ mười phút).',
      },
    ],
    modelAnswer:
      'Ở câu đầu dùng “nhờ” vì vế sau nêu kết quả tốt đẹp, tích cực (sân trường lúc nào cũng sạch sẽ); còn ở câu thứ hai dùng “tại” vì vế sau nêu kết quả không mong muốn (Tuấn bị đến lớp trễ mười phút).',
    hints: {
      step1: 'So sánh kết quả ở vế sau của hai câu: “sân trường sạch sẽ” là điều tốt hay xấu?',
      step2: 'Còn “đến lớp trễ mười phút” là kết quả mong muốn hay không mong muốn?',
      step3: '“Nhờ” gắn với nguyên nhân mang lại kết quả tốt đẹp; “Tại” gắn với nguyên nhân gây ra hậu quả không tốt.',
    },
    rubricGuide: 'Giải thích rõ sắc thái nghĩa của “nhờ” (1đ) và “tại” (1đ) gắn với hai câu văn.',
  },
  {
    id: 'tv_t26_t2_b3a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan26',
    lessonId: 'tv_hk2_t26_t2',
    examIds: [],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    prompt: 'Nối Trạng ngữ ở cột trái với vế câu thích hợp ở cột phải để tạo thành câu văn hoàn chỉnh:',
    instruction: 'Chọn từng Trạng ngữ ở cột trái rồi nối với vế câu phù hợp ở cột phải.',
    leftColumnTitle: 'Trạng ngữ',
    rightColumnTitle: 'Vế câu (Chủ ngữ – Vị ngữ)',
    points: 1.5,
    pairs: [
      { id: 'a', leftText: 'a) Để bảo vệ biên giới,', rightText: 'các chiến sĩ biên phòng luôn nâng cao cảnh giác.' },
      { id: 'b', leftText: 'b) Vì thường xuyên tuần tra,', rightText: 'lực lượng kiểm lâm đã phát hiện ra nhóm phá rừng.' },
      { id: 'c', leftText: 'c) Nhờ có ngựa biên phòng,', rightText: 'công việc của các chiến sĩ đã đỡ vất vả hơn nhiều.' },
    ],
    rightOrder: ['c', 'b', 'a'],
    hints: {
      step1: 'Mục đích “Để bảo vệ biên giới” gắn với việc “các chiến sĩ biên phòng luôn nâng cao cảnh giác”.',
      step2: 'Nguyên nhân “Vì thường xuyên tuần tra” → “lực lượng kiểm lâm đã phát hiện ra nhóm phá rừng”.',
      step3: 'Đáp án: a – 3; b – 2; c – 1.',
    },
    rubricGuide: 'Nối chính xác cả 3 cặp câu (mỗi cặp đúng 0,5 điểm).',
  },
  {
    id: 'tv_t26_t2_b3b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan26',
    lessonId: 'tv_hk2_t26_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Tự đặt 2 câu mới theo chủ đề “Uống nước nhớ nguồn”:
a) Đặt 1 câu có Trạng ngữ chỉ nguyên nhân.
b) Đặt 1 câu có Trạng ngữ chỉ mục đích.`,
    points: 2,
    minWords: 18,
    placeholder: 'Viết 1 câu có Trạng ngữ chỉ nguyên nhân (ý a) và 1 câu có Trạng ngữ chỉ mục đích (ý b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Đặt câu có Trạng ngữ chỉ nguyên nhân (Vì / Nhờ / Do...) về chủ đề Uống nước nhớ nguồn, có dấu phẩy và đủ CN–VN',
        keywords: ['vì', 'nhờ', 'do', ','],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Vì luôn ghi nhớ công ơn các anh hùng liệt sĩ, chúng em tích cực chăm sóc nghĩa trang địa phương.',
      },
      {
        id: 'c2',
        label: 'Ý b) Đặt câu có Trạng ngữ chỉ mục đích (Để / Nhằm...) về chủ đề Uống nước nhớ nguồn, có dấu phẩy và đủ CN–VN',
        keywords: ['để', 'nhằm', ','],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Để tỏ lòng biết ơn thầy cô, lớp em chuẩn bị những bó hoa tươi thắm nhân ngày 20/11.',
      },
    ],
    modelAnswer: `a) Vì luôn ghi nhớ công ơn các anh hùng liệt sĩ, chúng em tích cực chăm sóc nghĩa trang địa phương.
b) Để tỏ lòng biết ơn thầy cô, lớp em chuẩn bị những bó hoa tươi thắm nhân ngày 20/11.`,
    hints: {
      step1: 'Ý a: Bắt đầu bằng “Vì...” hoặc “Nhờ...”, sau đó đặt dấu phẩy rồi viết Chủ ngữ – Vị ngữ.',
      step2: 'Ý b: Bắt đầu bằng “Để...” hoặc “Nhằm...” nêu mục đích tri ân cha ông, thầy cô hoặc người có công.',
      step3: 'Kiểm tra chữ cái đầu viết hoa, dấu phẩy tách Trạng ngữ và dấu chấm cuối câu.',
    },
    rubricGuide: 'Đặt đúng cấu trúc Trạng ngữ và đúng chủ đề cho mỗi ý (mỗi ý 1 điểm).',
  },

  // =========================================================================
  // TUẦN 26 · THỨ BA (tv_hk2_t26_t3)
  // =========================================================================
  {
    id: 'tv_t26_t3_b1a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan26',
    lessonId: 'tv_hk2_t26_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T26_T3_GACON,
    prompt:
      'Đọc đoạn văn tả đàn gà con ở khung trên. Chép lại câu văn có sử dụng biện pháp so sánh trong đoạn văn và chỉ rõ hai sự vật được so sánh với nhau:',
    points: 2,
    minWords: 16,
    placeholder: 'Chép lại nguyên văn câu có hình ảnh so sánh và nêu rõ 2 sự vật được so sánh...',
    criteria: [
      {
        id: 'c1',
        label: 'Chép đúng câu văn có biện pháp so sánh (“Những chú gà con mới đẹp làm sao: vàng óng, nhỏ xinh như cục bông, lon ton chạy theo mẹ.”)',
        keywords: ['những chú gà con', 'vàng óng', 'nhỏ xinh như cục bông', 'chạy theo mẹ'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Những chú gà con mới đẹp làm sao: vàng óng, nhỏ xinh như cục bông, lon ton chạy theo mẹ.',
      },
      {
        id: 'c2',
        label: 'Chỉ rõ hai sự vật được so sánh: “những chú gà con” với “cục bông” (ở đặc điểm vàng óng, nhỏ xinh)',
        keywords: ['gà con', 'cục bông'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'So sánh những chú gà con với cục bông ở đặc điểm vàng óng, nhỏ xinh.',
      },
    ],
    modelAnswer: `Câu văn có sử dụng biện pháp so sánh: “Những chú gà con mới đẹp làm sao: vàng óng, nhỏ xinh như cục bông, lon ton chạy theo mẹ.”
Hai sự vật được so sánh với nhau: “những chú gà con” được so sánh với “cục bông” (ở đặc điểm vàng óng, nhỏ xinh).`,
    hints: {
      step1: 'Tìm câu văn có từ so sánh “như” ở ngay phần đầu đoạn văn.',
      step2: 'Xác định sự vật A đứng trước từ “như” và sự vật B đứng sau từ “như”.',
      step3: 'Sự vật được so sánh là “những chú gà con” và “cục bông”.',
    },
    rubricGuide: 'Chép đúng câu so sánh (1đ) và nêu đúng 2 sự vật được so sánh (1đ).',
  },
  {
    id: 'tv_t26_t3_b1b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan26',
    lessonId: 'tv_hk2_t26_t3',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T26_T3_GACON,
    prompt: 'Xếp 3 Trạng ngữ có trong đoạn văn tả đàn gà con vào đúng 2 nhóm (Trạng ngữ chỉ nguyên nhân hay Trạng ngữ chỉ mục đích):',
    instruction: 'Kéo hoặc chạm chọn từng Trạng ngữ vào đúng nhóm.',
    points: 1.5,
    items: [
      { id: 'ga1', label: 'Để đến được nơi có mồi ngon' },
      { id: 'ga2', label: 'Do còn non kinh nghiệm' },
      { id: 'ga3', label: 'Nhờ sự chỉ dạy tận tình của gà mẹ' },
    ],
    zones: [
      {
        id: 'nguyen_nhan',
        label: 'Trạng ngữ chỉ nguyên nhân',
        description: 'Giải thích lí do dẫn đến sự việc (Do..., Nhờ...)',
        acceptedItemIds: ['ga2', 'ga3'],
        pointsPerItem: 0.5,
      },
      {
        id: 'muc_dich',
        label: 'Trạng ngữ chỉ mục đích',
        description: 'Nêu mục đích của hành động (Để...)',
        acceptedItemIds: ['ga1'],
        pointsPerItem: 0.5,
      },
    ],
    hints: {
      step1: '“Do còn non kinh nghiệm” và “Nhờ sự chỉ dạy tận tình của gà mẹ” chỉ nguyên nhân.',
      step2: '“Để đến được nơi có mồi ngon” trả lời cho câu hỏi “để làm gì?” → Trạng ngữ chỉ mục đích.',
      step3: 'TN nguyên nhân: 2 mục; TN mục đích: 1 mục.',
    },
    rubricGuide: 'Phân loại chính xác cả 3 Trạng ngữ (mỗi mục đúng 0,5 điểm).',
  },
  {
    id: 'tv_t26_t3_b2a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan26',
    lessonId: 'tv_hk2_t26_t3',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T26_T3_COTRANG,
    prompt: 'Đọc đoạn văn về cô giáo Trang ở khung trên và phân loại 6 Trạng ngữ đầu câu vào 3 nhóm thích hợp:',
    instruction: 'Xếp mỗi Trạng ngữ vào đúng nhóm: Thời gian, Nguyên nhân hoặc Mục đích.',
    points: 3,
    items: [
      { id: 'ct1', label: 'Năm học lớp Một' },
      { id: 'ct2', label: 'Nhờ cô luôn ân cần ở bên' },
      { id: 'ct3', label: 'Giờ học Tiếng Việt' },
      { id: 'ct4', label: 'Để các bạn viết chữ đẹp hơn' },
      { id: 'ct5', label: 'Đầu tiết học' },
      { id: 'ct6', label: 'Khi có bạn mắc lỗi' },
    ],
    zones: [
      {
        id: 'thoi_gian',
        label: 'Trạng ngữ chỉ thời gian',
        description: 'Cho biết thời điểm diễn ra sự việc (Khi nào?)',
        acceptedItemIds: ['ct1', 'ct3', 'ct5', 'ct6'],
        pointsPerItem: 0.5,
      },
      {
        id: 'nguyen_nhan',
        label: 'Trạng ngữ chỉ nguyên nhân',
        description: 'Cho biết nguyên nhân (Nhờ đâu? / Vì sao?)',
        acceptedItemIds: ['ct2'],
        pointsPerItem: 0.5,
      },
      {
        id: 'muc_dich',
        label: 'Trạng ngữ chỉ mục đích',
        description: 'Cho biết mục đích (Để làm gì?)',
        acceptedItemIds: ['ct4'],
        pointsPerItem: 0.5,
      },
    ],
    hints: {
      step1: 'Các cụm chỉ mốc thời gian học tập: Năm học lớp Một, Giờ học Tiếng Việt, Đầu tiết học, Khi có bạn mắc lỗi.',
      step2: '“Nhờ cô luôn ân cần ở bên” chỉ nguyên nhân; “Để các bạn viết chữ đẹp hơn” chỉ mục đích.',
      step3: 'TN thời gian: 4 mục | TN nguyên nhân: 1 mục | TN mục đích: 1 mục.',
    },
    rubricGuide: 'Phân loại chính xác cả 6 Trạng ngữ vào 3 nhóm (mỗi mục đúng 0,5 điểm).',
  },
  {
    id: 'tv_t26_t3_b2b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan26',
    lessonId: 'tv_hk2_t26_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T26_T3_COTRANG,
    prompt: 'Chép lại câu văn sử dụng biện pháp so sánh để tả nụ cười của cô Trang trong đoạn văn trên:',
    points: 1,
    minWords: 10,
    placeholder: 'Chép nguyên văn câu so sánh tả nụ cười của cô Trang...',
    criteria: [
      {
        id: 'c1',
        label: 'Chép chính xác câu: “Em nhớ nhất là khi cô cười, nụ cười của cô giống như những tia nắng ấm áp.”',
        keywords: ['nụ cười của cô', 'giống như', 'những tia nắng ấm áp'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Em nhớ nhất là khi cô cười, nụ cười của cô giống như những tia nắng ấm áp.',
      },
    ],
    modelAnswer: 'Em nhớ nhất là khi cô cười, nụ cười của cô giống như những tia nắng ấm áp.',
    hints: {
      step1: 'Đọc câu thứ 5 trong đoạn văn về cô giáo Trang.',
      step2: 'Tìm câu có cụm từ so sánh “giống như”.',
      step3: 'Chép nguyên văn câu và kiểm tra đúng chính tả, dấu câu.',
    },
    rubricGuide: 'Chép đúng nguyên văn câu văn có biện pháp so sánh (1 điểm).',
  },
  {
    id: 'tv_t26_t3_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan26',
    lessonId: 'tv_hk2_t26_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt: `Vận dụng nâng cao (Kết hợp Trạng ngữ và Biện pháp So sánh):
a) Viết 1 câu tả chú ngựa biên phòng hoặc cảnh rừng núi biên cương có dùng biện pháp so sánh.
b) Viết 1 câu về việc học tập của em có dùng Trạng ngữ chỉ mục đích và hình ảnh so sánh.`,
    points: 3,
    minWords: 22,
    placeholder: 'Viết 2 câu văn giàu hình ảnh tương ứng với từng ý a) và b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Tả chú ngựa biên phòng hoặc cảnh rừng núi biên cương và có từ so sánh (như, tựa, giống như...)',
        keywords: ['như', 'tựa', 'giống', 'ngựa', 'rừng', 'núi', 'biên cương', 'biên phòng'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Bốn vó chú ngựa biên phòng vững chãi như sắt thép, vượt qua mọi dốc núi hiểm trở.',
      },
      {
        id: 'c2',
        label: 'Ý b) Nói về việc học tập, có Trạng ngữ chỉ mục đích (Để / Nhằm...,) và có hình ảnh so sánh',
        keywords: ['để', 'nhằm', ',', 'như', 'học', 'đọc sách'],
        minMatches: 3,
        points: 1.5,
        sampleDetail: 'Để đạt thành tích tốt tặng thầy cô, em chăm chỉ đọc sách như chú ong cần mẫn hút mật.',
      },
    ],
    modelAnswer: `a) Bốn vó chú ngựa biên phòng vững chãi như sắt thép, vượt qua mọi dốc núi hiểm trở.
b) Để đạt thành tích tốt tặng thầy cô, em chăm chỉ đọc sách như chú ong cần mẫn hút mật.`,
    hints: {
      step1: 'Ý a: Dùng các từ so sánh “như”, “tựa như”, “giống như” để gợi tả sức mạnh của chú ngựa hoặc vẻ hùng vĩ của rừng núi biên cương.',
      step2: 'Ý b: Mở đầu bằng “Để...” hoặc “Nhằm...” (có dấu phẩy), sau đó dùng thêm 1 hình ảnh so sánh (ví dụ: như chú ong chăm chỉ, như búp măng vươn lên...).',
      step3: 'Đọc lại để bảo đảm mỗi câu đều đủ Chủ ngữ – Vị ngữ và trọn ý.',
    },
    rubricGuide: 'Ý a tả đúng đối tượng và có so sánh hay (1,5đ); ý b đủ cả TN mục đích và hình ảnh so sánh (1,5đ).',
  },

  // =========================================================================
  // TUẦN 26 · THỨ TƯ (tv_hk2_t26_t4)
  // =========================================================================
  {
    id: 'tv_t26_t4_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan26',
    lessonId: 'tv_hk2_t26_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T26_T4_CHUBINH,
    prompt: `Đọc đoạn văn về cô giáo Chu Bình và trả lời các câu hỏi đọc hiểu kết hợp ghi Phiếu đọc sách:
a) Những nét đẹp nào của cô giáo Chu Bình đã để lại ấn tượng sâu sắc cho bạn nhỏ?
b) Hình ảnh so sánh “những kỉ niệm... hiện ra trong tâm trí tôi như một thước phim quay chậm” giúp em cảm nhận được điều gì?
c) Hoàn thành Phiếu đọc sách cho đoạn văn trên gồm 3 ý: Nhân vật được nói đến; Lời nói hoặc chi tiết làm em xúc động nhất; Bài học em rút ra về lòng biết ơn.`,
    points: 4,
    minWords: 40,
    placeholder: 'Trả lời đầy đủ từng ý a), b), c) vào các ô bên dưới...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Nêu được giọng nói nhẹ nhàng, dịu dàng; ánh mắt sâu lắng chan chứa trìu mến; sự tận tâm không quản vất vả vì học trò',
        keywords: ['giọng nói', 'nhẹ nhàng', 'dịu dàng', 'ánh mắt', 'sâu lắng', 'trìu mến', 'vất vả', 'tận tâm'],
        minMatches: 3,
        points: 1,
        sampleDetail:
          'Giọng nói nhẹ nhàng, dịu dàng và ánh mắt sâu lắng, luôn chan chứa cái nhìn trìu mến; sự tận tâm, không quản vất vả vì học trò.',
      },
      {
        id: 'c2',
        label: 'Ý b) Cảm nhận được những kỉ niệm hiện lên rõ nét, chậm rãi, đầy lưu luyến và trân trọng trước ngày chia tay',
        keywords: ['rõ nét', 'chậm rãi', 'lưu luyến', 'trân trọng', 'kỉ niệm', 'xúc động', 'chia tay'],
        minMatches: 2,
        points: 1.5,
        sampleDetail:
          'Giúp cảm nhận những kỉ niệm với cô hiện lên thật rõ nét, chậm rãi, đầy lưu luyến và trân trọng trước ngày chia tay.',
      },
      {
        id: 'c3',
        label: 'Ý c) Phiếu đọc sách đầy đủ 3 mục: cô giáo Chu Bình; lời cảm ơn/chi tiết xúc động; bài học ghi nhớ, biết ơn thầy cô',
        keywords: ['chu bình', 'cảm ơn', 'biết ơn', 'thầy cô', 'dạy dỗ'],
        minMatches: 3,
        points: 1.5,
        sampleDetail:
          'Nhân vật: Cô giáo Chu Bình. Chi tiết xúc động: Lời cảm ơn chân thành gửi cô trước ngày tốt nghiệp Tiểu học. Bài học: Luôn ghi nhớ, biết ơn công lao dạy dỗ của thầy cô giáo.',
      },
    ],
    modelAnswer: `a) Những nét đẹp của cô giáo Chu Bình để lại ấn tượng sâu sắc: cô có giọng nói nhẹ nhàng, dịu dàng; ánh mắt sâu lắng luôn chan chứa cái nhìn trìu mến; cô luôn tận tâm, gần gũi và không quản vất vả, khó nhọc vì học trò.
b) Hình ảnh so sánh “những kỉ niệm... hiện ra trong tâm trí tôi như một thước phim quay chậm” giúp em cảm nhận những kỉ niệm bên cô hiện lên vô cùng rõ nét, chậm rãi, chan chứa niềm lưu luyến và sự trân trọng sâu sắc trước ngày chia tay mái trường Tiểu học.
c) Phiếu đọc sách:
- Nhân vật được nói đến: Cô giáo Chu Bình.
- Lời nói / chi tiết làm em xúc động nhất: Lời cảm ơn chân thành bạn nhỏ gửi cô Bình trước ngày tốt nghiệp Tiểu học (“Cô Bình ơi, ngay giây phút này đây, em muốn nói với cô muôn ngàn lời biết ơn...”).
- Bài học về lòng biết ơn: Luôn ghi nhớ, trân trọng và biết ơn công lao dạy dỗ tận tụy của các thầy cô giáo.`,
    hints: {
      step1: 'Ý a: Đọc đoạn 1 để tìm chi tiết về giọng nói, ánh mắt và tấm lòng của cô Chu Bình.',
      step2: 'Ý b: “Thước phim quay chậm” gợi cảm giác từng khoảnh khắc hiện về rất rõ ràng, sâu lắng và đầy lưu luyến.',
      step3: 'Ý c: Trình bày đủ 3 gạch đầu dòng của Phiếu đọc sách (Nhân vật – Chi tiết xúc động – Bài học).',
    },
    rubricGuide: 'Ý a đúng nét đẹp (1đ); ý b cảm thụ sâu sắc hình ảnh so sánh (1,5đ); ý c đủ 3 mục Phiếu đọc sách (1,5đ).',
  },
  {
    id: 'tv_t26_t4_b2a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan26',
    lessonId: 'tv_hk2_t26_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T26_T4_CHUBINH,
    prompt: 'Đặt 1 câu có Trạng ngữ chỉ nguyên nhân nói về sự tiến bộ của bạn nhỏ nhờ có cô giáo Chu Bình:',
    points: 2,
    minWords: 10,
    placeholder: 'Viết 1 câu có Trạng ngữ chỉ nguyên nhân (Nhờ..., Vì...) nói về cô giáo Chu Bình...',
    criteria: [
      {
        id: 'c1',
        label: 'Có Trạng ngữ chỉ nguyên nhân mở đầu bằng “Nhờ...” hoặc “Vì...”, ngăn cách bằng dấu phẩy',
        keywords: ['nhờ', 'vì', ','],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Nhờ sự chỉ bảo tận tình của cô giáo Chu Bình, ...',
      },
      {
        id: 'c2',
        label: 'Nói đúng về sự tiến bộ của bạn nhỏ/học trò nhờ cô giáo Chu Bình, câu đủ CN–VN',
        keywords: ['chu bình', 'tiến bộ', 'học', 'cô giáo'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Nhờ sự chỉ bảo tận tình của cô giáo Chu Bình, chúng em đã tiến bộ từng ngày.',
      },
    ],
    modelAnswer: 'Nhờ sự chỉ bảo tận tình của cô giáo Chu Bình, bạn nhỏ đã tiến bộ từng ngày trong học tập.',
    hints: {
      step1: 'Dùng từ nối “Nhờ...” vì kết quả phía sau là điều tốt đẹp (tiến bộ trong học tập).',
      step2: 'Gợi ý: “Nhờ sự dạy dỗ ân cần của cô giáo Chu Bình, ...”',
      step3: 'Nhớ đặt dấu phẩy sau Trạng ngữ và dấu chấm kết thúc câu.',
    },
    rubricGuide: 'Đúng Trạng ngữ nguyên nhân + dấu phẩy (1đ) và đúng nội dung, ngữ pháp (1đ).',
  },
  {
    id: 'tv_t26_t4_b2b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan26',
    lessonId: 'tv_hk2_t26_t4',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'co_ban',
    prompt: 'Xếp 6 từ ngữ trích từ bài đọc về cô giáo Chu Bình vào 3 nhóm từ loại thích hợp:',
    instruction: 'Kéo hoặc chạm chọn từng từ vào đúng nhóm Danh từ, Động từ hoặc Tính từ.',
    points: 3,
    items: [
      { id: 'w1', label: 'thước phim' },
      { id: 'w2', label: 'kính phục' },
      { id: 'w3', label: 'sâu lắng' },
      { id: 'w4', label: 'kỉ niệm' },
      { id: 'w5', label: 'trò chuyện' },
      { id: 'w6', label: 'nhẹ nhàng' },
    ],
    zones: [
      {
        id: 'dt',
        label: 'Danh từ',
        description: 'Từ chỉ sự vật, khái niệm',
        acceptedItemIds: ['w1', 'w4'],
        pointsPerItem: 0.5,
      },
      {
        id: 'dongt',
        label: 'Động từ',
        description: 'Từ chỉ hoạt động, trạng thái tình cảm',
        acceptedItemIds: ['w2', 'w5'],
        pointsPerItem: 0.5,
      },
      {
        id: 'tt',
        label: 'Tính từ',
        description: 'Từ chỉ đặc điểm, tính chất',
        acceptedItemIds: ['w3', 'w6'],
        pointsPerItem: 0.5,
      },
    ],
    hints: {
      step1: '“thước phim” và “kỉ niệm” gọi tên sự vật, khái niệm → Danh từ.',
      step2: '“trò chuyện” (hoạt động giao tiếp) và “kính phục” (trạng thái cảm phục) → Động từ.',
      step3: '“sâu lắng” và “nhẹ nhàng” miêu tả đặc điểm ánh mắt, giọng nói → Tính từ.',
    },
    rubricGuide: 'Phân loại chính xác cả 6 từ vào 3 nhóm từ loại (mỗi từ đúng 0,5 điểm).',
  },

  // =========================================================================
  // TUẦN 26 · THỨ NĂM (tv_hk2_t26_t5)
  // =========================================================================
  {
    id: 'tv_t26_t5_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan26',
    lessonId: 'tv_hk2_t26_t5',
    examIds: [],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    prompt: 'Sắp xếp lại 4 câu văn dưới đây theo đúng trình tự thời gian của một sự việc (chú ý các từ nối Đầu tiên, Sau đó, Cuối cùng):',
    instruction: 'Nối mỗi vị trí thứ tự (1–4) ở cột trái với đúng câu văn ở cột phải.',
    leftColumnTitle: 'Thứ tự thời gian',
    rightColumnTitle: 'Câu văn thuật lại sự việc',
    points: 2,
    pairs: [
      {
        id: 'p1',
        leftText: 'Câu thứ 1 (Mở đầu sự việc)',
        rightText: '(D) Sáng Chủ nhật vừa qua, lớp em tổ chức đến thăm hỏi gia đình bà cụ có công với cách mạng.',
      },
      {
        id: 'p2',
        leftText: 'Câu thứ 2 (Việc làm đầu tiên)',
        rightText: '(C) Đầu tiên, chúng em chia nhóm quét dọn sân vườn, lau bàn ghế giúp bà thật sạch sẽ.',
      },
      {
        id: 'p3',
        leftText: 'Câu thứ 3 (Việc làm tiếp theo)',
        rightText: '(A) Sau đó, các bạn tặng quà, đọc thơ và múa hát chúc mừng bà cụ sống neo đơn.',
      },
      {
        id: 'p4',
        leftText: 'Câu thứ 4 (Kết thúc sự việc)',
        rightText: '(B) Cuối cùng, cả lớp quây quần nghe bà kể chuyện kháng chiến xưa rồi mới ra về.',
      },
    ],
    rightOrder: ['p3', 'p4', 'p2', 'p1'],
    hints: {
      step1: 'Câu giới thiệu thời gian và sự việc (“Sáng Chủ nhật vừa qua...”) đứng đầu tiên → (D).',
      step2: 'Các từ nối chỉ trình tự tiếp theo: “Đầu tiên” → (C); “Sau đó” → (A); “Cuối cùng” → (B).',
      step3: 'Thứ tự đúng: (D) → (C) → (A) → (B).',
    },
    rubricGuide: 'Sắp xếp đúng trình tự cả 4 câu (mỗi vị trí đúng 0,5 điểm).',
  },
  {
    id: 'tv_t26_t5_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan26',
    lessonId: 'tv_hk2_t26_t5',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Rèn kĩ năng Trả bài văn thuật lại một sự việc — Phát hiện lỗi và viết lại các câu văn sau cho đúng ngữ pháp, sinh động hơn:
a) Sửa lỗi thiếu Chủ ngữ: “Để tưởng nhớ công ơn các anh hùng liệt sĩ, đã trang nghiêm cúi đầu mặc niệm.”
b) Sửa lỗi kể khô khan, thiếu cảm xúc: “Chúng em đi thăm viện bảo tàng xem súng, xem mũ rồi đi về.” (Viết lại hay hơn, có Trạng ngữ chỉ mục đích hoặc nguyên nhân và nêu rõ cảm xúc tự hào).`,
    points: 3,
    minWords: 26,
    placeholder: 'Viết lại câu đúng ngữ pháp cho ý a) và câu văn giàu cảm xúc cho ý b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Thêm Chủ ngữ phù hợp (toàn trường em / thầy cô và học sinh / chúng em) sau dấu phẩy',
        keywords: ['để tưởng nhớ công ơn các anh hùng liệt sĩ', ',', 'trang nghiêm cúi đầu mặc niệm'],
        minMatches: 3,
        points: 1.5,
        sampleDetail: 'Để tưởng nhớ công ơn các anh hùng liệt sĩ, toàn trường em đã trang nghiêm cúi đầu mặc niệm.',
      },
      {
        id: 'c2',
        label: 'Ý b) Viết lại sinh động hơn có Trạng ngữ mục đích/nguyên nhân (Nhằm / Để / Vì / Nhờ...) và thể hiện cảm xúc tự hào, biết ơn',
        keywords: ['nhằm', 'để', 'vì', 'nhờ', 'bảo tàng', 'tự hào', 'biết ơn', 'xúc động'],
        minMatches: 3,
        points: 1.5,
        sampleDetail:
          'Nhằm tìm hiểu sâu hơn về lịch sử dựng nước và giữ nước của cha ông, lớp em đã đến thăm Bảo tàng Lịch sử. Nhìn những chiếc mũ tai bèo và đôi dép cao su của các chiến sĩ năm xưa, lòng em trào dâng niềm tự hào và biết ơn vô hạn.',
      },
    ],
    modelAnswer: `a) Để tưởng nhớ công ơn các anh hùng liệt sĩ, toàn trường em đã trang nghiêm cúi đầu mặc niệm.
b) Nhằm tìm hiểu sâu hơn về lịch sử dựng nước và giữ nước của cha ông, lớp em đã đến thăm Bảo tàng Lịch sử. Nhìn những chiếc mũ tai bèo và đôi dép cao su của các chiến sĩ năm xưa, lòng em trào dâng niềm tự hào và biết ơn vô hạn.`,
    hints: {
      step1: 'Ở ý a, cụm “Để tưởng nhớ công ơn các anh hùng liệt sĩ” chỉ là Trạng ngữ nên sau dấu phẩy phải thêm Chủ ngữ (ví dụ: toàn trường em, chúng em...).',
      step2: 'Ở ý b, mở đầu bằng Trạng ngữ mục đích (Để tìm hiểu lịch sử... / Nhằm ôn lại truyền thống...) rồi miêu tả hiện vật gợi cảm xúc tự hào, biết ơn.',
      step3: 'Đọc lại để bảo đảm câu văn trọn ý, không lặp từ và đúng chính tả.',
    },
    rubricGuide: 'Ý a sửa đúng lỗi thiếu Chủ ngữ (1,5đ); ý b viết lại sinh động, có TN và cảm xúc tự hào (1,5đ).',
  },
  {
    id: 'tv_t26_t5_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan26',
    lessonId: 'tv_hk2_t26_t5',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T26_T5_BAOTANG,
    prompt:
      'Đọc đoạn Thân bài thuật lại buổi “Thăm Bảo tàng Lịch sử” ở khung trên và viết tiếp 2–3 câu Kết bài hoàn chỉnh (nêu suy nghĩ, cảm xúc và lời hứa/việc làm để xứng đáng với thế hệ cha anh):',
    points: 3,
    minWords: 24,
    placeholder: 'Viết tiếp 2–3 câu Kết bài giàu cảm xúc cho buổi thăm Bảo tàng Lịch sử...',
    criteria: [
      {
        id: 'c1',
        label: 'Nêu được ý nghĩa của chuyến thăm Bảo tàng Lịch sử (hiểu sâu sắc hơn lịch sử, giá trị hoà bình, sự hi sinh của cha ông)',
        keywords: ['bảo tàng', 'chuyến thăm', 'hoà bình', 'hi sinh', 'cha anh', 'lịch sử', 'biết ơn'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Chuyến thăm bảo tàng đã giúp em hiểu sâu sắc hơn giá trị của hoà bình hôm nay.',
      },
      {
        id: 'c2',
        label: 'Nêu được cảm xúc chân thành và lời hứa chăm chỉ học tập, rèn luyện để xứng đáng',
        keywords: ['tự hứa', 'hứa', 'học tập', 'rèn luyện', 'xứng đáng', 'chăm chỉ', 'ghi nhớ'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Em tự hứa sẽ chăm chỉ học tập, rèn luyện thật tốt để xứng đáng với sự hi sinh cao cả của các thế hệ cha anh.',
      },
    ],
    modelAnswer:
      'Chuyến thăm Bảo tàng Lịch sử đã giúp em hiểu sâu sắc hơn giá trị thiêng liêng của hoà bình hôm nay. Trong lòng em càng thêm tự hào và biết ơn các thế hệ cha anh đã ngã xuống vì Tổ quốc. Em tự hứa sẽ chăm chỉ học tập, rèn luyện thật tốt để xứng đáng với sự hi sinh cao cả ấy.',
    hints: {
      step1: 'Câu 1 của Kết bài nêu suy nghĩ/ý nghĩa rút ra sau chuyến đi thăm bảo tàng.',
      step2: 'Câu 2–3 bộc lộ cảm xúc biết ơn, tự hào và lời hứa học tập, rèn luyện của bản thân.',
      step3: 'Kiểm tra độ dài 2–3 câu, mạch lạc và ăn khớp với đoạn Thân bài.',
    },
    rubricGuide: 'Đủ 2–3 câu Kết bài hoàn chỉnh, nêu rõ ý nghĩa chuyến đi (1,5đ) và cảm xúc + lời hứa (1,5đ).',
  },

  // =========================================================================
  // TUẦN 26 · THỨ SÁU (tv_hk2_t26_t6)
  // =========================================================================
  {
    id: 'tv_t26_t6_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan26',
    lessonId: 'tv_hk2_t26_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Luyện viết Mở bài và Kết bài cho đề bài: Thuật lại một sự việc thể hiện truyền thống “Uống nước nhớ nguồn” (gợi ý: Lễ tri ân thầy cô 20/11, Chăm sóc nghĩa trang liệt sĩ, Thăm bảo tàng, Thăm hỏi gia đình thương binh...):
a) Viết đoạn Mở bài (nêu rõ tên sự việc, thời gian, địa điểm, người tham gia).
b) Viết đoạn Kết bài (nêu suy nghĩ, cảm xúc và việc làm tiếp theo để giữ gìn truyền thống).`,
    points: 3,
    minWords: 36,
    placeholder: 'Viết Mở bài (ý a) và Kết bài (ý b) rõ ràng, giàu cảm xúc...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Mở bài giới thiệu rõ tên sự việc thể hiện truyền thống Uống nước nhớ nguồn, thời gian, địa điểm và người tham gia',
        keywords: ['ngày', 'sáng', 'trường', 'lớp', 'chúng em', 'tham gia', 'tri ân', 'thăm', 'nghĩa trang', 'bảo tàng'],
        minMatches: 3,
        points: 1.5,
        sampleDetail:
          'Sáng ngày 20 tháng 11 vừa qua, tại sân trường Tiểu học thân yêu, chúng em đã tham gia buổi lễ tri ân thầy cô giáo vô cùng ấm áp.',
      },
      {
        id: 'c2',
        label: 'Ý b) Kết bài nêu rõ suy nghĩ, cảm xúc biết ơn và lời hứa/việc làm tiếp theo để giữ gìn truyền thống',
        keywords: ['biết ơn', 'xúc động', 'tự hào', 'hứa', 'học', 'rèn luyện', 'giữ gìn', 'truyền thống'],
        minMatches: 3,
        points: 1.5,
        sampleDetail:
          'Buổi lễ đã khắc sâu trong lòng em lòng biết ơn đối với các thầy cô. Em xin hứa sẽ luôn chăm ngoan, học giỏi để đền đáp công ơn dạy dỗ của thầy cô.',
      },
    ],
    modelAnswer: `a) Mở bài: Sáng ngày 20 tháng 11 vừa qua, tại sân trường Tiểu học thân yêu, toàn thể thầy cô và học sinh trường em đã tham gia buổi lễ tri ân các thầy cô giáo vô cùng trang trọng và ấm áp.
b) Kết bài: Buổi lễ đã khắc sâu trong lòng em lòng biết ơn sâu sắc đối với công lao dạy dỗ của các thầy cô. Em xin hứa sẽ luôn chăm ngoan, học giỏi và rèn luyện thật tốt để xứng đáng với tình yêu thương của thầy cô và giữ gìn truyền thống “Uống nước nhớ nguồn” của dân tộc.`,
    hints: {
      step1: 'Ý a: Trả lời đủ 4 thông tin — Khi nào? Ở đâu? Ai tham gia? Sự việc gì?',
      step2: 'Ý b: Nêu cảm xúc đọng lại sau sự việc và lời hứa thiết thực của bản thân.',
      step3: 'Tránh kể lể diễn biến chi tiết ở Mở bài hoặc Kết bài; phần diễn biến sẽ dành cho bài văn hoàn chỉnh.',
    },
    rubricGuide: 'Mở bài đầy đủ thông tin (1,5đ); Kết bài giàu cảm xúc và có lời hứa giữ gìn truyền thống (1,5đ).',
  },
  {
    id: 'tv_t26_t6_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan26',
    lessonId: 'tv_hk2_t26_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt:
      'Thực hành viết bài văn hoàn chỉnh (12–15 câu) thuật lại một sự việc thể hiện truyền thống “Uống nước nhớ nguồn” mà em đã tham gia hoặc chứng kiến. Yêu cầu nâng cao: Thuật đúng trình tự thời gian (dùng từ nối Đầu tiên, Tiếp theo, Sau đó, Cuối cùng...); sử dụng ít nhất 1 Trạng ngữ chỉ nguyên nhân và 1 Trạng ngữ chỉ mục đích (ghi chú (TN) sau các Trạng ngữ đó), sau đó tự đọc soát lỗi bố cục, nội dung và chính tả.',
    points: 5,
    minWords: 110,
    placeholder: 'Viết bài văn hoàn chỉnh đủ 3 phần Mở bài – Thân bài – Kết bài (12–15 câu)...',
    criteria: [
      {
        id: 'c1',
        label: 'Đủ bố cục 3 phần rõ ràng (Mở bài – Thân bài – Kết bài), đúng chủ đề truyền thống “Uống nước nhớ nguồn”',
        keywords: ['tri ân', 'biết ơn', 'truyền thống', 'buổi lễ', 'nghĩa trang', 'thầy cô', 'bảo tàng', 'thương binh'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Mở bài giới thiệu sự việc; Thân bài kể diễn biến cụ thể; Kết bài nêu cảm xúc và lời hứa.',
      },
      {
        id: 'c2',
        label: 'Sắp xếp diễn biến đúng trình tự thời gian và dùng các từ nối (Đầu tiên, Tiếp theo, Sau đó, Cuối cùng...)',
        keywords: ['đầu tiên', 'tiếp theo', 'sau đó', 'cuối cùng'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Dùng mạch lạc các từ ngữ nối thời gian để dẫn dắt từng hoạt động.',
      },
      {
        id: 'c3',
        label: 'Sử dụng đúng ít nhất 1 Trạng ngữ chỉ nguyên nhân (Vì/Nhờ...) và 1 Trạng ngữ chỉ mục đích (Để/Nhằm...) có ghi chú (TN)',
        keywords: ['nhờ', 'vì', 'để', 'nhằm', 'tn'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Để bày tỏ lòng biết ơn (TN mục đích), ... Nhờ sự chuẩn bị chu đáo (TN nguyên nhân), ...',
      },
      {
        id: 'c4',
        label: 'Diễn đạt tự nhiên, giàu cảm xúc, câu văn đủ Chủ ngữ – Vị ngữ, đúng chính tả',
        keywords: ['xúc động', 'tự hào', 'trang nghiêm', 'hứa', 'công ơn', 'ấm áp'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Lời văn chân thực, bộc lộ lòng biết ơn sâu sắc và ít lỗi chính tả.',
      },
    ],
    modelAnswer: `Sáng ngày 20 tháng 11 vừa qua, tại sân trường Tiểu học thân yêu, toàn thể thầy cô và học sinh trường em đã tham gia buổi lễ tri ân các thầy cô giáo vô cùng trang trọng và ấm áp. Đây là dịp để chúng em bày tỏ tấm lòng kính trọng đối với những người lái đò thầm lặng.
Để chuẩn bị thật chu đáo cho buổi lễ (TN mục đích), ngay từ hôm trước, lớp em đã cùng nhau trang trí lớp học và tập luyện tiết mục văn nghệ. Đúng 7 giờ 30 phút sáng, cả sân trường rực rỡ cờ hoa và tiếng cười nói rộn ràng. Đầu tiên, thầy hiệu trưởng đọc diễn văn chúc mừng ngày Nhà giáo Việt Nam và ôn lại truyền thống “Tôn sư trọng đạo” quý báu của dân tộc. Tiếp theo, đại diện học sinh toàn trường bước lên sân khấu tặng những bó hoa tươi thắm gửi tới các thầy cô. Sau đó, các tiết mục hát múa ca ngợi thầy cô vang lên đầy sôi nổi và xúc động. Nhờ tập luyện chăm chỉ suốt hai tuần liền (TN nguyên nhân), tiết mục múa hát của lớp em đã nhận được những tràng pháo tay cổ vũ không ngớt. Khi bài hát “Bụi phấn” cất lên, nhiều bạn mắt rưng rưng nhìn về phía cô giáo chủ nhiệm đang mỉm cười hiền hậu. Cuối cùng, chúng em trở về lớp, trao tận tay cô những tấm thiệp tự tay vẽ cùng lời chúc sức khoẻ chân thành nhất.
Buổi lễ đã khép lại nhưng dư âm ấm áp vẫn còn đọng mãi trong trái tim em. Nhờ buổi lễ ý nghĩa ấy (TN nguyên nhân), em càng hiểu sâu sắc hơn công lao dạy dỗ to lớn của thầy cô. Em tự hứa sẽ luôn chăm chỉ học tập, rèn luyện thật tốt để xứng đáng với niềm tin yêu của thầy cô giáo.`,
    hints: {
      step1: 'Lập khung 3 phần: Mở bài (thời gian, địa điểm, sự việc) → Thân bài (Đầu tiên – Tiếp theo – Sau đó – Cuối cùng) → Kết bài (cảm nghĩ, lời hứa).',
      step2: 'Chèn ít nhất 1 câu mở đầu bằng “Để...”/“Nhằm...” (TN mục đích) và 1 câu mở đầu bằng “Vì...”/“Nhờ...” (TN nguyên nhân), đánh dấu (TN).',
      step3: 'Tự đọc soát cuối bài theo 3 tiêu chí: đủ 3 phần – đúng trình tự thời gian – đủ CN–VN và đúng chính tả.',
    },
    rubricGuide: 'Bố cục 3 phần rõ (1,5đ); trình tự thời gian & từ nối (1,5đ); đủ TN nguyên nhân & mục đích (1đ); diễn đạt cảm xúc, chuẩn chính tả (1đ).',
  },
];
