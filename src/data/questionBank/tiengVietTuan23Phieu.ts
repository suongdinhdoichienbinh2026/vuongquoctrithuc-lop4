import { Question } from '../../types/curriculum';

// =========================================================================
// NGỮ LIỆU ĐỌC HIỂU — BỘ PHIẾU LUYỆN TẬP MỞ RỘNG – NÂNG CAO TUẦN 23
// Chủ điểm: Uống nước nhớ nguồn (5 phiếu: Thứ Hai – Thứ Sáu)
// =========================================================================

const PASSAGE_T23_T4_QUEHUONG = `ĐOẠN VĂN VỀ QUÊ HƯƠNG
“Dù xa quê hương đã nhiều năm, hình ảnh những buổi chiều nơi đồng làng vẫn in đậm trong tâm trí tôi, da diết và đằm sâu. Quê hương là nơi có lời ru ngọt ngào của mẹ, có cánh võng kẽo kẹt của bà bên hiên nhà, có bờ đê lộng gió nâng cánh diều tuổi thơ bay cao. Quê hương xứ sở là điều thiêng liêng đã thấm sâu vào máu thịt mỗi người con đất Việt. Dù đi đâu về đâu, chốn quê hương vẫn luôn là bến đỗ bình yên nhất để ta tìm về với trọn vẹn yêu thương.”`;

const PASSAGE_T23_T5_QUACAM_BLANK = `BÀI VĂN KỂ CHUYỆN “BÓP NÁT QUẢ CAM” (CHỌN CÂU ĐIỀN VÀO CHỖ TRỐNG)
Các câu văn cho sẵn:
(A) Quốc Toản quyết tâm đợi gặp nhà vua để xin đánh giặc.
(B) Vua khen ngợi lòng yêu nước và ban cho cậu một quả cam quý.
(C) Một trong những người thiếu niên anh hùng tiêu biểu là Trần Quốc Toản.
(D) Câu chuyện là tấm gương sáng ngời về tinh thần yêu nước của tuổi trẻ Việt Nam.

Lịch sử dân tộc ta ghi danh biết bao anh hùng đã dũng cảm đứng lên bảo vệ non sông. (1) ............... Hồi giặc Nguyên cho sứ thần sang hạch sách, thấy quân giặc ngang ngược, cậu vô cùng căm giận. Biết vua họp bàn việc nước dưới thuyền rồng, (2) ............... Đợi mãi không được gặp, cậu xô lính gác xuống bến, quỳ tâu xin đánh và tự đặt gươm lên gáy xin chịu tội. Tuy làm trái phép nước nhưng thấy cậu còn nhỏ đã biết lo việc lớn, (3) ............... Ấm ức vì chưa được dự bàn việc nước, cậu nghiến răng, hai tay siết chặt đến mức quả cam quý nát nhừ lúc nào không hay. (4) ...............`;

const PASSAGE_T23_T5_QUACAM_FULL = `BÀI VĂN KỂ CHUYỆN HOÀN CHỈNH “BÓP NÁT QUẢ CAM”
Lịch sử dân tộc ta ghi danh biết bao anh hùng đã dũng cảm đứng lên bảo vệ non sông. Một trong những người thiếu niên anh hùng tiêu biểu là Trần Quốc Toản.
Hồi giặc Nguyên cho sứ thần sang hạch sách, thấy quân giặc ngang ngược, cậu vô cùng căm giận. Biết vua họp bàn việc nước dưới thuyền rồng, Quốc Toản quyết tâm đợi gặp nhà vua để xin đánh giặc. Đợi mãi không được gặp, cậu xô lính gác xuống bến, quỳ tâu xin đánh và tự đặt gươm lên gáy xin chịu tội. Tuy làm trái phép nước nhưng thấy cậu còn nhỏ đã biết lo việc lớn, vua khen ngợi lòng yêu nước và ban cho cậu một quả cam quý. Ấm ức vì chưa được dự bàn việc nước, cậu nghiến răng, hai tay siết chặt đến mức quả cam quý nát nhừ lúc nào không hay.
Câu chuyện là tấm gương sáng ngời về tinh thần yêu nước của tuổi trẻ Việt Nam.`;

export const TIENG_VIET_TUAN23_PHIEU_QUESTIONS: Question[] = [
  // =========================================================================
  // TUẦN 23 · THỨ HAI (tv_hk2_t23_t2)
  // =========================================================================
  {
    id: 'tv_t23_t2_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan23',
    lessonId: 'tv_hk2_t23_t2',
    examIds: [],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    prompt: 'Kết hợp Chủ ngữ ở cột A với Vị ngữ thích hợp ở cột B để tạo thành câu hoàn chỉnh nói về các anh hùng và di tích lịch sử:',
    instruction: 'Chọn từng Chủ ngữ ở cột A rồi nối với Vị ngữ phù hợp ở cột B.',
    leftColumnTitle: 'Cột A (Chủ ngữ)',
    rightColumnTitle: 'Cột B (Vị ngữ)',
    points: 2,
    pairs: [
      { id: 'h1', leftText: '(1) Trần Quốc Toản', rightText: 'đã bóp nát quả cam vì lòng căm thù giặc.' },
      { id: 'h2', leftText: '(2) Đền Hùng', rightText: 'là nơi thờ các vị vua Hùng có công dựng nước.' },
      { id: 'h3', leftText: '(3) Yết Kiêu', rightText: 'có tài bơi lặn phi thường dưới nước.' },
      { id: 'h4', leftText: '(4) Hai Bà Trưng', rightText: 'đã phất cờ khởi nghĩa giành lại độc lập cho đất nước.' },
    ],
    rightOrder: ['h2', 'h4', 'h3', 'h1'],
    hints: {
      step1: 'Gắn mỗi nhân vật/địa danh lịch sử với chiến công hoặc đặc điểm nổi tiếng tương ứng.',
      step2: 'Trần Quốc Toản gắn với sự tích bóp nát quả cam; Đền Hùng thờ các vua Hùng; Yết Kiêu nổi tiếng tài bơi lặn; Hai Bà Trưng phất cờ khởi nghĩa.',
      step3: 'Kết quả nối: (1)–bóp nát quả cam; (2)–nơi thờ các vị vua Hùng; (3)–tài bơi lặn phi thường; (4)–phất cờ khởi nghĩa.',
    },
    rubricGuide: 'Nối chính xác cả 4 cặp Chủ ngữ – Vị ngữ (mỗi cặp đúng 0,5 điểm).',
  },
  {
    id: 'tv_t23_t2_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan23',
    lessonId: 'tv_hk2_t23_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt: `Xác định Chủ ngữ (CN) và Vị ngữ (VN) trong các câu có cấu trúc nâng cao sau (lưu ý dấu phẩy và câu đảo ngữ):
a) Càng lên cao, ánh trăng càng trong sáng và dịu mát.
b) Chùm hoa bưởi trắng muốt nở rộ trong nắng sớm.
c) Bên bờ sông lịch sử, vang vọng mãi những chiến công hào hùng của cha ông.`,
    points: 3,
    minWords: 20,
    placeholder: 'Ghi rõ CN và VN cho từng câu a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) CN: ánh trăng | VN: càng trong sáng và dịu mát',
        keywords: ['ánh trăng', 'càng trong sáng và dịu mát'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'CN: ánh trăng | VN: càng trong sáng và dịu mát (Càng lên cao là thành phần phụ).',
      },
      {
        id: 'c2',
        label: 'Ý b) CN: Chùm hoa bưởi trắng muốt | VN: nở rộ trong nắng sớm',
        keywords: ['chùm hoa bưởi trắng muốt', 'nở rộ trong nắng sớm'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'CN: Chùm hoa bưởi trắng muốt | VN: nở rộ trong nắng sớm.',
      },
      {
        id: 'c3',
        label: 'Ý c) Câu đảo ngữ — VN: vang vọng mãi | CN: những chiến công hào hùng của cha ông',
        keywords: ['vang vọng mãi', 'những chiến công hào hùng của cha ông'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Câu đảo ngữ: VN: vang vọng mãi | CN: những chiến công hào hùng của cha ông.',
      },
    ],
    modelAnswer: `a) CN: ánh trăng | VN: càng trong sáng và dịu mát. (“Càng lên cao” là thành phần phụ.)
b) CN: Chùm hoa bưởi trắng muốt | VN: nở rộ trong nắng sớm. (“trắng muốt” không có dấu phẩy nên bổ sung cho cụm CN.)
c) Câu đảo ngữ: VN: vang vọng mãi | CN: những chiến công hào hùng của cha ông. (“Bên bờ sông lịch sử” là Trạng ngữ.)`,
    hints: {
      step1: 'Ở câu a, “Càng lên cao” ngăn cách bởi dấu phẩy nên là thành phần phụ; Chủ ngữ là “ánh trăng”.',
      step2: 'Ở câu b, không có dấu phẩy sau “Chùm hoa bưởi” nên “trắng muốt” nằm trong cụm Chủ ngữ.',
      step3: 'Ở câu c, tự hỏi “Cái gì vang vọng mãi?” → “những chiến công hào hùng của cha ông” là Chủ ngữ đứng sau Vị ngữ “vang vọng mãi”.',
    },
    rubricGuide: 'Xác định đúng CN và VN cho cả 3 câu, đặc biệt nhận ra câu đảo ngữ ở ý c (mỗi câu 1 điểm).',
  },
  {
    id: 'tv_t23_t2_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan23',
    lessonId: 'tv_hk2_t23_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Đặt 3 câu nói về truyền thống “Uống nước nhớ nguồn” hoặc một người anh hùng dân tộc theo yêu cầu về Vị ngữ và ghi rõ bộ phận Vị ngữ (VN) ở mỗi câu:
a) Câu có vị ngữ nêu hoạt động hoặc trạng thái.
b) Câu có vị ngữ nêu đặc điểm.
c) Câu có vị ngữ giới thiệu hoặc nhận xét.`,
    points: 3,
    minWords: 22,
    placeholder: 'Viết 3 câu hoàn chỉnh và ghi rõ (VN) ở mỗi câu cho từng ý a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Đặt câu đúng chủ đề có Vị ngữ nêu hoạt động/trạng thái và ghi rõ VN',
        keywords: ['vn', 'vị ngữ'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'Chúng em / luôn ghi nhớ công ơn của các anh hùng liệt sĩ (VN).',
      },
      {
        id: 'c2',
        label: 'Ý b) Đặt câu đúng chủ đề có Vị ngữ nêu đặc điểm (dũng cảm, quả cảm, anh hùng, vẻ vang...) và ghi rõ VN',
        keywords: ['vn', 'vị ngữ'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'Tinh thần chiến đấu của nghĩa quân Lam Sơn / thật quả cảm (VN).',
      },
      {
        id: 'c3',
        label: 'Ý c) Đặt câu đúng chủ đề có Vị ngữ giới thiệu/nhận xét (có từ “là”) và ghi rõ VN',
        keywords: ['là', 'vn', 'vị ngữ'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Thánh Gióng / là biểu tượng bất diệt của lòng yêu nước (VN).',
      },
    ],
    modelAnswer: `a) Chúng em / luôn ghi nhớ công ơn của các anh hùng liệt sĩ (VN).
b) Tinh thần chiến đấu của nghĩa quân Lam Sơn / thật quả cảm (VN).
c) Thánh Gióng / là biểu tượng bất diệt của lòng yêu nước (VN).`,
    hints: {
      step1: 'Ý a dùng động từ (ghi nhớ, tưởng niệm, dâng hương, chiến đấu...); ý b dùng tính từ (quả cảm, anh hùng, vẻ vang...).',
      step2: 'Ý c dùng từ “là” ở đầu Vị ngữ để giới thiệu hoặc nhận xét về một người anh hùng hoặc truyền thống quý báu.',
      step3: 'Kiểm tra dấu chấm cuối câu và ghi rõ (VN) cho cả 3 câu.',
    },
    rubricGuide: 'Mỗi ý đặt đúng chủ đề, đúng loại vị ngữ và chỉ rõ VN (mỗi ý 1 điểm).',
  },

  // =========================================================================
  // TUẦN 23 · THỨ BA (tv_hk2_t23_t3)
  // =========================================================================
  {
    id: 'tv_t23_t3_b1a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan23',
    lessonId: 'tv_hk2_t23_t3',
    examIds: [],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    prompt: 'Nối mỗi từ ở cột trái với nghĩa thích hợp ở cột phải:',
    instruction: 'Chọn từ ở cột trái rồi nối với lời giải nghĩa chính xác ở cột phải.',
    leftColumnTitle: 'Từ ngữ',
    rightColumnTitle: 'Nghĩa tương ứng',
    points: 2,
    pairs: [
      { id: 't1', leftText: '1. Tự hào', rightText: 'Cảm thấy vui sướng và kiêu hãnh một cách chính đáng.' },
      { id: 't2', leftText: '2. Tự trọng', rightText: 'Coi trọng và giữ gìn phẩm giá, danh dự của mình.' },
      { id: 't3', leftText: '3. Tự tin', rightText: 'Tin vào năng lực của bản thân mình.' },
      { id: 't4', leftText: '4. Tự lập', rightText: 'Tự làm lấy việc của mình, không ỷ lại vào người khác.' },
    ],
    rightOrder: ['t3', 't4', 't2', 't1'],
    hints: {
      step1: 'Dựa vào nghĩa tiếng thứ hai: “tin” (tin vào bản thân), “lập” (tự đứng vững, tự làm lấy), “trọng” (coi trọng danh dự), “hào” (kiêu hãnh chính đáng).',
      step2: 'Nối lần lượt 4 cặp từ với định nghĩa tương ứng.',
      step3: 'Đáp án: Tự hào – vui sướng, kiêu hãnh; Tự trọng – giữ gìn phẩm giá; Tự tin – tin vào năng lực; Tự lập – tự làm lấy việc của mình.',
    },
    rubricGuide: 'Nối chính xác cả 4 từ với nghĩa tương ứng (mỗi cặp đúng 0,5 điểm).',
  },
  {
    id: 'tv_t23_t3_b1b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan23',
    lessonId: 'tv_hk2_t23_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    prompt: 'Đặt 1 câu hoàn chỉnh có sử dụng từ “tự hào” nói về lịch sử dân tộc Việt Nam:',
    points: 1,
    minWords: 8,
    placeholder: 'Ví dụ: Em rất tự hào về truyền thống anh hùng bất khuất của dân tộc Việt Nam.',
    criteria: [
      {
        id: 'c1',
        label: 'Có dùng từ “tự hào” đúng ngữ cảnh về lịch sử, truyền thống dân tộc',
        keywords: ['tự hào'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Em rất tự hào về truyền thống anh hùng bất khuất của dân tộc Việt Nam.',
      },
      {
        id: 'c2',
        label: 'Câu văn trọn ý, nói về lịch sử/truyền thống/cha ông/anh hùng dân tộc',
        keywords: ['lịch sử', 'dân tộc', 'việt nam', 'truyền thống', 'anh hùng', 'cha ông', 'chiến công'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Nhắc tới lịch sử, truyền thống anh hùng của dân tộc Việt Nam.',
      },
    ],
    modelAnswer: 'Em rất tự hào về truyền thống anh hùng bất khuất của dân tộc Việt Nam.',
    hints: {
      step1: 'Nghĩ về một chiến công, truyền thống tốt đẹp hoặc lịch sử bốn nghìn năm dựng nước và giữ nước.',
      step2: 'Dùng từ “tự hào” kết hợp với “rất”, “vô cùng” để câu văn thêm giàu cảm xúc.',
      step3: 'Gợi ý: “Em rất tự hào về truyền thống anh hùng bất khuất của dân tộc Việt Nam.”',
    },
    rubricGuide: 'Đặt câu đúng từ “tự hào”, đúng chủ đề lịch sử dân tộc và đúng quy tắc viết câu (1 điểm).',
  },
  {
    id: 'tv_t23_t3_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan23',
    lessonId: 'tv_hk2_t23_t3',
    examIds: [],
    type: 'multi_part_choice',
    difficulty: 'nang_cao',
    prompt: 'Phân biệt từ loại (Động từ – Danh từ) theo ngữ cảnh: Xác định từ đặt trong ngoặc kép ở mỗi câu sau là Động từ hay Danh từ:',
    trueLabel: 'Động từ',
    falseLabel: 'Danh từ',
    points: 3,
    statements: [
      {
        id: 'st1',
        label: '1',
        text: '“Đề nghị” cả lớp giữ trật tự khi nghe kể chuyện lịch sử.',
        isTrue: true,
        points: 0.5,
        explanation: '“Đề nghị” nêu hoạt động yêu cầu, nêu ý kiến trực tiếp nên là Động từ.',
      },
      {
        id: 'st2',
        label: '2',
        text: 'Đó là một “đề nghị” rất thiết thực.',
        isTrue: false,
        points: 0.5,
        explanation: 'Đứng sau số từ “một” và trước tính từ “rất thiết thực” nên “đề nghị” là Danh từ.',
      },
      {
        id: 'st3',
        label: '3',
        text: 'Cha ông luôn “hi vọng” thế hệ trẻ biết gìn giữ non sông.',
        isTrue: true,
        points: 0.5,
        explanation: 'Đứng sau chủ ngữ “Cha ông” và phó từ “luôn” để nêu trạng thái mong mỏi nên là Động từ.',
      },
      {
        id: 'st4',
        label: '4',
        text: 'Những “hi vọng” ấy đã thành hiện thực.',
        isTrue: false,
        points: 0.5,
        explanation: 'Đứng sau từ chỉ lượng “Những” và trước “ấy” làm Chủ ngữ nên “hi vọng” là Danh từ.',
      },
      {
        id: 'st5',
        label: '5',
        text: 'Cô giáo “yêu cầu” học sinh lập dàn ý trước khi viết bài.',
        isTrue: true,
        points: 0.5,
        explanation: 'Nêu hoạt động của chủ ngữ “Cô giáo” nên “yêu cầu” là Động từ.',
      },
      {
        id: 'st6',
        label: '6',
        text: 'Đề bài có hai “yêu cầu” quan trọng.',
        isTrue: false,
        points: 0.5,
        explanation: 'Đứng sau số từ “hai” và trước tính từ “quan trọng” nên “yêu cầu” là Danh từ.',
      },
    ],
    hints: {
      step1: 'Dấu hiệu nhận biết nhanh Danh từ: thường đứng sau các từ chỉ số lượng như “một”, “những”, “hai”.',
      step2: 'Dấu hiệu Động từ: làm vị ngữ trực tiếp cho Chủ ngữ hoặc nêu mệnh lệnh/hoạt động.',
      step3: 'Đáp án: Câu 1, 3, 5 là Động từ; Câu 2, 4, 6 là Danh từ.',
    },
    rubricGuide: 'Phân biệt chính xác Động từ và Danh từ ở cả 6 câu (mỗi câu đúng 0,5 điểm).',
  },
  {
    id: 'tv_t23_t3_b3a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan23',
    lessonId: 'tv_hk2_t23_t3',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: `HAI CÂU CA DAO CẦN ĐIỀN ĐỘNG TỪ (“nhớ” hoặc “thương”):
• “Bầu ơi (1) ............... lấy bí cùng / Tuy rằng khác giống nhưng chung một giàn.”
• “Ra về (2) ............... nước giếng khơi / (3) ............... điếu ăn thuốc, (4) ............... cơi đựng trầu.”`,
    prompt: 'Điền động từ thích hợp (“nhớ” hoặc “thương”) trực tiếp vào từng chỗ trống (1)–(4) trong hai câu ca dao sau:',
    expression: '',
    points: 2,
    steps: [
      {
        id: 'cd1',
        label: 'Chỗ trống (1): “Bầu ơi (1) lấy bí cùng...”',
        placeholder: 'nhớ hoặc thương',
        acceptedAnswers: ['thương'],
        displayAnswer: 'thương',
        points: 0.5,
      },
      {
        id: 'cd2',
        label: 'Chỗ trống (2): “Ra về (2) nước giếng khơi...”',
        placeholder: 'nhớ hoặc thương',
        acceptedAnswers: ['nhớ'],
        displayAnswer: 'nhớ',
        points: 0.5,
      },
      {
        id: 'cd3',
        label: 'Chỗ trống (3): “(3) điếu ăn thuốc...”',
        placeholder: 'nhớ hoặc thương',
        acceptedAnswers: ['nhớ', 'Nhớ'],
        displayAnswer: 'nhớ',
        points: 0.5,
      },
      {
        id: 'cd4',
        label: 'Chỗ trống (4): “...(4) cơi đựng trầu.”',
        placeholder: 'nhớ hoặc thương',
        acceptedAnswers: ['nhớ'],
        displayAnswer: 'nhớ',
        points: 0.5,
      },
    ],
    hints: {
      step1: 'Câu ca dao thứ nhất nói về tình đoàn kết, yêu thương đùm bọc nhau.',
      step2: 'Câu ca dao thứ hai bày tỏ nỗi nhớ da diết những hình ảnh thân thuộc quê nhà khi ra về.',
      step3: 'Thứ tự điền: (1) thương; (2) nhớ; (3) nhớ; (4) nhớ.',
    },
    rubricGuide: 'Điền chính xác cả 4 chỗ trống trong 2 câu ca dao (mỗi chỗ đúng 0,5 điểm).',
  },
  {
    id: 'tv_t23_t3_b3b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan23',
    lessonId: 'tv_hk2_t23_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Đặt 1 câu hoàn chỉnh có sử dụng thành ngữ “quê cha đất tổ” hoặc “nơi chôn rau cắt rốn”, sau đó xác định rõ Chủ ngữ (CN) và Vị ngữ (VN) của câu vừa đặt:',
    points: 1.5,
    minWords: 10,
    placeholder: 'Ví dụ: Dù đi xa, mỗi người Việt Nam (CN) / vẫn luôn hướng về quê cha đất tổ (VN).',
    criteria: [
      {
        id: 'c1',
        label: 'Sử dụng chính xác thành ngữ “quê cha đất tổ” hoặc “nơi chôn rau cắt rốn”',
        keywords: ['quê cha đất tổ', 'nơi chôn rau cắt rốn'],
        minMatches: 1,
        points: 0.75,
        sampleDetail: 'Dù đi xa, mỗi người Việt Nam vẫn luôn hướng về quê cha đất tổ.',
      },
      {
        id: 'c2',
        label: 'Xác định rõ Chủ ngữ (CN) và Vị ngữ (VN) của câu',
        keywords: ['cn', 'vn', 'chủ ngữ', 'vị ngữ'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'Dù đi xa, mỗi người Việt Nam (CN) / vẫn luôn hướng về quê cha đất tổ (VN).',
      },
    ],
    modelAnswer: 'Dù đi xa, mỗi người Việt Nam (CN) / vẫn luôn hướng về quê cha đất tổ (VN).',
    hints: {
      step1: 'Cả hai thành ngữ “quê cha đất tổ” và “nơi chôn rau cắt rốn” đều chỉ quê hương, cội nguồn thân thương.',
      step2: 'Đặt câu thể hiện lòng yêu quý, gắn bó với quê hương rồi phân tích CN – VN.',
      step3: 'Gợi ý: “Dù đi xa, mỗi người Việt Nam (CN) / vẫn luôn hướng về quê cha đất tổ (VN).”',
    },
    rubricGuide: 'Dùng đúng thành ngữ hợp nghĩa (0,75đ) và xác định chính xác CN – VN (0,75đ).',
  },

  // =========================================================================
  // TUẦN 23 · THỨ TƯ (tv_hk2_t23_t4)
  // =========================================================================
  {
    id: 'tv_t23_t4_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan23',
    lessonId: 'tv_hk2_t23_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T23_T4_QUEHUONG,
    prompt: `Đọc đoạn văn về quê hương ở khung trên và trả lời các câu hỏi đọc hiểu sau:
a) Trong nỗi nhớ của người viết, quê hương gắn liền với những hình ảnh thân thuộc nào?
b) Giải nghĩa ngắn gọn các từ “da diết” và “thiêng liêng” trong đoạn văn trên.
c) Em hiểu thế nào về câu: “chốn quê hương vẫn luôn là bến đỗ bình yên nhất để ta tìm về”?`,
    points: 3,
    minWords: 34,
    placeholder: 'Trả lời đầy đủ từng câu hỏi a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Kể đủ các hình ảnh thân thuộc: lời ru của mẹ, cánh võng của bà, bờ đê lộng gió, cánh diều tuổi thơ, buổi chiều đồng làng',
        keywords: ['lời ru', 'cánh võng', 'bờ đê', 'cánh diều', 'đồng làng'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Hình ảnh lời ru ngọt ngào của mẹ, cánh võng kẽo kẹt của bà bên hiên nhà, bờ đê lộng gió nâng cánh diều tuổi thơ.',
      },
      {
        id: 'c2',
        label: 'Ý b) Giải nghĩa sát từ “da diết” (sâu nặng, day dứt khôn nguôi) và “thiêng liêng” (cao quý, đáng tôn kính sâu sắc)',
        keywords: ['sâu nặng', 'day dứt', 'khôn nguôi', 'cao quý', 'tôn kính', 'sâu sắc'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Da diết: tình cảm sâu nặng, day dứt khôn nguôi; Thiêng liêng: cao quý, đáng tôn kính sâu sắc.',
      },
      {
        id: 'c3',
        label: 'Ý c) Hiểu được quê hương là nơi bình yên, che chở, nuôi dưỡng tâm hồn mỗi người',
        keywords: ['bình yên', 'che chở', 'yêu thương', 'nuôi dưỡng', 'tâm hồn', 'trở về', 'chỗ dựa'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Quê hương luôn là nơi bình yên, che chở, mang lại tình yêu thương và nuôi dưỡng tâm hồn mỗi người.',
      },
    ],
    modelAnswer: `a) Trong nỗi nhớ của người viết, quê hương gắn liền với hình ảnh những buổi chiều nơi đồng làng, lời ru ngọt ngào của mẹ, cánh võng kẽo kẹt của bà bên hiên nhà và bờ đê lộng gió nâng cánh diều tuổi thơ bay cao.
b) Giải nghĩa:
- “Da diết”: tình cảm sâu nặng, thấm thía, day dứt khôn nguôi.
- “Thiêng liêng”: cao quý, đáng trân trọng và tôn kính sâu sắc.
c) Câu văn có nghĩa là: Dù mỗi người có đi xa đến đâu, quê hương vẫn luôn là nơi bình yên, ấm áp nhất, luôn dang rộng vòng tay che chở và nuôi dưỡng tâm hồn ta.`,
    hints: {
      step1: 'Đọc câu thứ hai của đoạn văn để liệt kê đầy đủ các hình ảnh thân thuộc của quê hương.',
      step2: 'Đặt từ “da diết” và “thiêng liêng” trong mạch câu để giải thích ý nghĩa gần gũi, dễ hiểu nhất.',
      step3: 'Hình ảnh “bến đỗ bình yên” gợi lên nơi trú ẩn an toàn, nơi chứa đầy yêu thương để con người tìm về.',
    },
    rubricGuide: 'Trả lời đầy đủ, rõ ràng cả 3 câu hỏi đọc hiểu (mỗi ý 1 điểm).',
  },
  {
    id: 'tv_t23_t4_b2a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan23',
    lessonId: 'tv_hk2_t23_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    contextPassage: `MẪU TÁCH CHỦ NGỮ – VỊ NGỮ:
Quê hương xứ sở / là điều thiêng liêng đã thấm sâu vào máu thịt mỗi người.`,
    prompt: `Dùng dấu gạch chéo (/) tách Chủ ngữ và Vị ngữ của 2 câu sau:
a) Những buổi chiều nơi đồng làng vẫn in đậm trong tâm trí tôi.
b) Cánh võng của bà khẽ đung đưa bên hiên nhà đầy nắng.`,
    points: 2,
    minWords: 16,
    placeholder: 'Viết lại 2 câu có đặt dấu gạch chéo (/) tách CN / VN...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Những buổi chiều nơi đồng làng / vẫn in đậm trong tâm trí tôi.',
        keywords: ['những buổi chiều nơi đồng làng', 'vẫn in đậm', '/'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Những buổi chiều nơi đồng làng / vẫn in đậm trong tâm trí tôi.',
      },
      {
        id: 'c2',
        label: 'Ý b) Cánh võng của bà / khẽ đung đưa bên hiên nhà đầy nắng.',
        keywords: ['cánh võng của bà', 'khẽ đung đưa', '/'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Cánh võng của bà / khẽ đung đưa bên hiên nhà đầy nắng.',
      },
    ],
    modelAnswer: `a) Những buổi chiều nơi đồng làng / vẫn in đậm trong tâm trí tôi.
b) Cánh võng của bà / khẽ đung đưa bên hiên nhà đầy nắng.`,
    hints: {
      step1: 'Đặt câu hỏi “Cái gì vẫn in đậm trong tâm trí tôi?” → “Những buổi chiều nơi đồng làng”.',
      step2: 'Đặt câu hỏi “Cái gì khẽ đung đưa bên hiên nhà đầy nắng?” → “Cánh võng của bà”.',
      step3: 'Đặt dấu gạch chéo (/) ngay trước “vẫn in đậm...” và “khẽ đung đưa...”.',
    },
    rubricGuide: 'Tách đúng ranh giới CN / VN cho cả 2 câu (mỗi câu 1 điểm).',
  },
  {
    id: 'tv_t23_t4_b2b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan23',
    lessonId: 'tv_hk2_t23_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Viết 2–3 câu nêu cảm nghĩ của em về sự kiên cường của những người lính đảo đang ngày đêm bảo vệ biển trời Tổ quốc, rồi ghi rõ Chủ ngữ (CN) của câu đầu tiên:',
    points: 2,
    minWords: 24,
    placeholder: 'Viết 2–3 câu nêu cảm nghĩ về người lính đảo và ghi rõ (CN) ở câu đầu tiên...',
    criteria: [
      {
        id: 'c1',
        label: 'Viết được 2–3 câu bày tỏ lòng biết ơn, cảm phục sự kiên cường của người lính đảo',
        keywords: ['lính đảo', 'biển', 'kiên cường', 'tổ quốc', 'bảo vệ', 'biết ơn', 'khâm phục', 'cảm phục', 'trường sa'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Những người lính đảo luôn kiên cường bám trụ giữa trùng khơi sóng gió. Nụ cười rạng rỡ của các anh tiếp thêm niềm tin cho đất liền.',
      },
      {
        id: 'c2',
        label: 'Xác định rõ Chủ ngữ (CN) của câu đầu tiên',
        keywords: ['cn', 'chủ ngữ'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'Những người lính đảo (CN) luôn kiên cường bám trụ giữa trùng khơi sóng gió.',
      },
    ],
    modelAnswer: `Những người lính đảo (CN) luôn kiên cường bám trụ giữa trùng khơi sóng gió để bảo vệ biển trời Tổ quốc. Nụ cười rạng rỡ và ý chí sắt đá của các anh tiếp thêm niềm tin cho đất liền. Em vô cùng khâm phục và biết ơn sự hi sinh thầm lặng của các chú bộ đội hải quân!`,
    hints: {
      step1: 'Gợi nhớ bài đọc “Cảm xúc Trường Sa” về hình ảnh các chú bộ đội vượt nắng gió bảo vệ biển đảo.',
      step2: 'Viết 2–3 câu giàu tình cảm (dùng từ như: kiên cường, cảm phục, biết ơn, tự hào...).',
      step3: 'Ghi rõ (CN) ngay sau bộ phận Chủ ngữ của câu đầu tiên.',
    },
    rubricGuide: 'Viết đủ 2–3 câu giàu cảm xúc về người lính đảo (1đ) và chỉ đúng CN câu đầu tiên (1đ).',
  },

  // =========================================================================
  // TUẦN 23 · THỨ NĂM (tv_hk2_t23_t5)
  // =========================================================================
  {
    id: 'tv_t23_t5_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan23',
    lessonId: 'tv_hk2_t23_t5',
    examIds: [],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T23_T5_QUACAM_BLANK,
    prompt: 'Nối mỗi vị trí (1)–(4) với câu văn thích hợp (A, B, C, D) để hoàn thiện bài văn kể chuyện “Bóp nát quả cam”:',
    instruction: 'Chọn vị trí chỗ trống ở cột trái rồi nối với câu văn phù hợp ở cột phải.',
    leftColumnTitle: 'Vị trí trong bài văn',
    rightColumnTitle: 'Câu văn cần điền',
    points: 2,
    pairs: [
      { id: 'q1', leftText: 'Vị trí (1) — Giới thiệu nhân vật ở Mở bài', rightText: '(C) Một trong những người thiếu niên anh hùng tiêu biểu là Trần Quốc Toản.' },
      { id: 'q2', leftText: 'Vị trí (2) — Biết vua họp bàn việc nước dưới thuyền rồng,...', rightText: '(A) Quốc Toản quyết tâm đợi gặp nhà vua để xin đánh giặc.' },
      { id: 'q3', leftText: 'Vị trí (3) — Tuy làm trái phép nước nhưng thấy cậu còn nhỏ đã biết lo việc lớn,...', rightText: '(B) Vua khen ngợi lòng yêu nước và ban cho cậu một quả cam quý.' },
      { id: 'q4', leftText: 'Vị trí (4) — Khẳng định ý nghĩa ở Kết bài', rightText: '(D) Câu chuyện là tấm gương sáng ngời về tinh thần yêu nước của tuổi trẻ Việt Nam.' },
    ],
    rightOrder: ['q2', 'q3', 'q1', 'q4'],
    hints: {
      step1: 'Xét vị trí Mở bài (1) → giới thiệu nhân vật Trần Quốc Toản (C); Kết bài (4) → nêu ý nghĩa tấm gương sáng ngời (D).',
      step2: 'Xét trình tự Thân bài: đợi gặp vua xin đánh giặc (A) → được vua khen và ban cam (B) → bóp nát quả cam.',
      step3: 'Đáp án: (1)–C; (2)–A; (3)–B; (4)–D.',
    },
    rubricGuide: 'Nối đúng cả 4 vị trí theo trình tự bài văn kể chuyện (mỗi cặp đúng 0,5 điểm).',
  },
  {
    id: 'tv_t23_t5_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan23',
    lessonId: 'tv_hk2_t23_t5',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T23_T5_QUACAM_FULL,
    prompt: `Phân tích cấu tạo 3 phần của bài văn kể chuyện “Bóp nát quả cam” ở khung trên:
a) Mở bài được viết theo cách trực tiếp hay gián tiếp? Vì sao?
b) Thân bài gồm những sự việc chính nào? Chi tiết nào làm nổi bật lòng yêu nước của Trần Quốc Toản?`,
    points: 2,
    minWords: 28,
    placeholder: 'Phân tích ngắn gọn, rõ ý cho cả hai mục a) và b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Xác định đúng Mở bài gián tiếp (đi từ truyền thống anh hùng của dân tộc rồi dẫn vào Trần Quốc Toản)',
        keywords: ['gián tiếp', 'truyền thống', 'anh hùng', 'lịch sử'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Mở bài gián tiếp (đi từ truyền thống anh hùng bảo vệ non sông của dân tộc rồi giới thiệu Trần Quốc Toản).',
      },
      {
        id: 'c2',
        label: 'Ý b) Nêu được các sự việc chính (đợi gặp vua xin đánh; tự đặt gươm xin tội được vua ban cam; ấm ức bóp nát quả cam) và chi tiết nổi bật',
        keywords: ['xin đánh', 'đặt gươm', 'quả cam', 'bóp nát', 'xô lính gác'],
        minMatches: 3,
        points: 1,
        sampleDetail:
          '3 sự việc chính: (1) Đợi gặp vua xin đánh giặc; (2) Xô lính gác, đặt gươm xin tội và được vua ban cam; (3) Ấm ức bóp nát quả cam. Chi tiết nổi bật: xô lính gác, quỳ tâu xin đánh, tự đặt gươm lên gáy xin chịu tội và bóp nát quả cam.',
      },
    ],
    modelAnswer: `a) Bài văn mở bài theo cách gián tiếp: đi từ truyền thống lịch sử anh hùng của dân tộc ta rồi mới dẫn vào giới thiệu người thiếu niên anh hùng Trần Quốc Toản.
b) Thân bài gồm 3 sự việc chính:
- Sự việc 1: Thấy sứ giặc ngang ngược, Quốc Toản căm giận và quyết tâm đợi gặp nhà vua xin đánh giặc.
- Sự việc 2: Đợi mãi không được, cậu xô lính gác xuống bến, quỳ tâu xin đánh và tự đặt gươm lên gáy xin chịu tội; nhà vua khen ngợi lòng yêu nước và ban cho quả cam quý.
- Sự việc 3: Ấm ức vì còn nhỏ chưa được dự bàn việc nước, cậu vô tình siết chặt tay làm nát nhừ quả cam.
Chi tiết làm nổi bật lòng yêu nước của Trần Quốc Toản: xô lính gác xuống bến, quỳ tâu xin đánh giặc, tự đặt gươm lên gáy chịu tội và bóp nát quả cam quý lúc nào không hay.`,
    hints: {
      step1: 'Mở bài không giới thiệu ngay tên truyện từ câu đầu mà dẫn từ truyền thống lịch sử dân tộc → Mở bài gián tiếp.',
      step2: 'Chia phần Thân bài thành 3 chặng sự việc nối tiếp nhau theo trình tự thời gian.',
      step3: 'Chỉ ra những hành động mạnh mẽ nhất bộc lộ lòng yêu nước và căm thù giặc của Trần Quốc Toản.',
    },
    rubricGuide: 'Xác định đúng kiểu mở bài gián tiếp (1đ); nêu đủ 3 sự việc chính và chi tiết nổi bật (1đ).',
  },
  {
    id: 'tv_t23_t5_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan23',
    lessonId: 'tv_hk2_t23_t5',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Lập dàn ý nhanh cho bài văn kể lại câu chuyện về một nhân vật lịch sử mà em yêu thích (ví dụ: Hai Bà Trưng, Thánh Gióng, Kim Đồng, Yết Kiêu, Trần Quốc Toản...):
a) Mở bài (giới thiệu câu chuyện & nhân vật).
b) Thân bài (sự việc 1 – sự việc 2 – sự việc 3, hành động/suy nghĩ nổi bật).
c) Kết bài (cảm nghĩ, bài học mở rộng).`,
    points: 3,
    minWords: 36,
    placeholder: 'Lập dàn ý chi tiết 3 phần a) Mở bài, b) Thân bài, c) Kết bài...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Mở bài giới thiệu được tên câu chuyện và nhân vật lịch sử',
        keywords: ['nhân vật', 'câu chuyện', 'lịch sử', 'trần quốc toản', 'hai bà trưng', 'thánh gióng', 'kim đồng', 'yết kiêu', 'anh hùng'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Mở bài: Giới thiệu câu chuyện về anh hùng Yết Kiêu (hoặc Kim Đồng / Hai Bà Trưng / Trần Quốc Toản).',
      },
      {
        id: 'c2',
        label: 'Ý b) Thân bài sắp xếp được các sự việc theo trình tự thời gian và làm nổi bật hành động, phẩm chất',
        keywords: ['sự việc', 'giặc', 'dũng cảm', 'chiến đấu', 'lòng yêu nước', 'hành động', 'đánh'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Thân bài: Sự việc 1 (hoàn cảnh đất nước có giặc) → Sự việc 2 (hành động quả cảm, mưu trí) → Sự việc 3 (chiến công vang dội).',
      },
      {
        id: 'c3',
        label: 'Ý c) Kết bài nêu cảm nghĩ khâm phục, tự hào và bài học cho bản thân',
        keywords: ['tự hào', 'khâm phục', 'biết ơn', 'học tập', 'rèn luyện', 'noi theo', 'bài học'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Kết bài: Bày tỏ lòng khâm phục, tự hào và lời hứa chăm ngoan học tập để xứng đáng với cha ông.',
      },
    ],
    modelAnswer: `a) Mở bài: Giới thiệu truyền thống yêu nước của dân tộc và nhân vật lịch sử Yết Kiêu trong câu chuyện về người anh hùng có tài bơi lặn phi thường đời Trần.
b) Thân bài:
- Sự việc 1: Giặc Nguyên đem thuỷ quân sang xâm lược nước ta, Yết Kiêu xin vua cho đi đánh giặc một mình dưới nước.
- Sự việc 2: Nhờ tài lặn sâu và chiếc dùi sắt, ông bí mật đục thủng hàng loạt thuyền chiến của giặc khiến quân địch khiếp sợ.
- Sự việc 3: Có lần bị giặc bắt, ông vẫn mưu trí đánh lừa rồi nhảy xuống nước trốn thoát an toàn, tiếp tục lập công lớn.
c) Kết bài: Nêu niềm tự hào, khâm phục tài trí và lòng yêu nước của Yết Kiêu; tự nhủ phải chăm chỉ học tập, rèn luyện để góp phần xây dựng quê hương.`,
    hints: {
      step1: 'Chọn một nhân vật lịch sử mà em nhớ rõ nhất các chi tiết câu chuyện.',
      step2: 'Phần Thân bài nhớ chia theo đúng trình tự thời gian: Mở đầu sự việc → Cao trào → Kết quả.',
      step3: 'Phần Kết bài gắn với trách nhiệm học tập, rèn luyện của thế hệ trẻ hôm nay.',
    },
    rubricGuide: 'Dàn ý đủ 3 phần mạch lạc, đúng trình tự thời gian và nhấn mạnh phẩm chất anh hùng (mỗi phần 1 điểm).',
  },

  // =========================================================================
  // TUẦN 23 · THỨ SÁU (tv_hk2_t23_t6)
  // =========================================================================
  {
    id: 'tv_t23_t6_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan23',
    lessonId: 'tv_hk2_t23_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Nói và nghe (Chủ đề: Những tấm gương sáng): Viết 3–4 câu trình bày ý kiến, sự cảm phục của em về một tấm gương dũng cảm hoặc hi sinh vì cuộc sống bình yên của mọi người (gợi ý: các chiến sĩ cứu hộ trong mưa bão, chú lính cứu hoả, các y bác sĩ tận tâm hoặc người lính hải quân nơi đảo xa...).',
    points: 2,
    minWords: 30,
    placeholder: 'Viết 3–4 câu trình bày suy nghĩ và niềm cảm phục của em về một tấm gương sáng...',
    criteria: [
      {
        id: 'c1',
        label: 'Giới thiệu được tấm gương cụ thể và nêu việc làm dũng cảm/tận tâm của họ',
        keywords: ['cứu hoả', 'cứu hỏa', 'cứu hộ', 'bác sĩ', 'hải quân', 'lính', 'chiến sĩ', 'dũng cảm', 'bảo vệ', 'cứu người'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Em vô cùng khâm phục các chiến sĩ cảnh sát phòng cháy chữa cháy. Dù đối mặt với ngọn lửa hung dữ và khói độc, các chú vẫn dũng cảm lao vào cứu người.',
      },
      {
        id: 'c2',
        label: 'Thể hiện rõ sự cảm phục, lòng biết ơn và ý thức noi theo',
        keywords: ['khâm phục', 'cảm phục', 'biết ơn', 'tấm gương', 'noi theo', 'bình yên', 'trân trọng'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Tinh thần quả cảm vì dân phục vụ của các chú là tấm gương sáng để chúng em noi theo.',
      },
    ],
    modelAnswer: `Em vô cùng khâm phục các chiến sĩ cảnh sát phòng cháy chữa cháy. Dù phải đối mặt với ngọn lửa hung dữ và khói độc nguy hiểm, các chú vẫn dũng cảm lao vào cứu người và bảo vệ tài sản cho nhân dân. Tinh thần quả cảm, hết lòng vì cuộc sống bình yên của mọi người là tấm gương sáng để chúng em kính trọng và noi theo.`,
    hints: {
      step1: 'Chọn một tấm gương sáng gần gũi trong đời sống (chú lính cứu hoả, y bác sĩ, chiến sĩ biên phòng/hải quân...).',
      step2: 'Nêu rõ khó khăn, hiểm nguy họ vượt qua để giúp đỡ nhân dân.',
      step3: 'Kết bằng câu bày tỏ lòng biết ơn và thái độ noi gương.',
    },
    rubricGuide: 'Viết đủ 3–4 câu chân thành, nêu rõ hành động đẹp (1đ) và bày tỏ sự cảm phục, ý thức noi theo (1đ).',
  },
  {
    id: 'tv_t23_t6_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan23',
    lessonId: 'tv_hk2_t23_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Luyện viết Mở bài gián tiếp và Kết bài mở rộng cho câu chuyện lịch sử em đã lập dàn ý:
a) Mở bài gián tiếp (dẫn từ truyền thống yêu nước hoặc kỉ niệm đọc sách).
b) Kết bài mở rộng (nêu ý nghĩa lịch sử và liên hệ trách nhiệm học tập của bản thân).`,
    points: 2,
    minWords: 28,
    placeholder: 'Viết hoàn chỉnh đoạn Mở bài gián tiếp ở ý a) và Kết bài mở rộng ở ý b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Mở bài gián tiếp tự nhiên (dẫn từ truyền thống yêu nước / trang sử / kỉ niệm đọc sách rồi giới thiệu nhân vật)',
        keywords: ['lịch sử', 'truyền thống', 'trang sử', 'đọc sách', 'anh hùng', 'câu chuyện', 'yêu nước'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Mỗi lần đọc những trang sử hào hùng của dân tộc, em lại nhớ ngay đến câu chuyện về người thiếu niên anh hùng Trần Quốc Toản.',
      },
      {
        id: 'c2',
        label: 'Ý b) Kết bài mở rộng nêu ý nghĩa và liên hệ trách nhiệm học tập, rèn luyện của thế hệ trẻ',
        keywords: ['tấm gương', 'nhắc nhở', 'học tập', 'rèn luyện', 'xứng đáng', 'truyền thống', 'cha ông'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Tấm gương của Trần Quốc Toản nhắc nhở thế hệ trẻ chúng em hôm nay phải ra sức học tập, rèn luyện để xứng đáng với truyền thống cha ông.',
      },
    ],
    modelAnswer: `a) Mở bài gián tiếp: Mỗi lần đọc những trang sử hào hùng của dân tộc Việt Nam, em lại nhớ ngay đến câu chuyện “Bóp nát quả cam” kể về người thiếu niên anh hùng Trần Quốc Toản.
b) Kết bài mở rộng: Câu chuyện về Trần Quốc Toản không chỉ là niềm tự hào của lịch sử dân tộc mà còn nhắc nhở thế hệ trẻ chúng em hôm nay phải ra sức học tập, rèn luyện để xứng đáng với công ơn và truyền thống yêu nước của cha ông.`,
    hints: {
      step1: 'Mở bài gián tiếp: bắt đầu từ cảm xúc khi đọc sách lịch sử hoặc truyền thống yêu nước rồi mới nêu tên câu chuyện.',
      step2: 'Kết bài mở rộng: không chỉ khép lại câu chuyện mà còn nêu bài học, lời hứa của em hôm nay.',
      step3: 'Kiểm tra câu văn trôi chảy, đúng chính tả.',
    },
    rubricGuide: 'Viết đúng kiểu Mở bài gián tiếp (1đ) và Kết bài mở rộng có liên hệ bản thân (1đ).',
  },
  {
    id: 'tv_t23_t6_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan23',
    lessonId: 'tv_hk2_t23_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt:
      'Thực hành viết bài văn hoàn chỉnh (10–14 câu) kể lại câu chuyện về một nhân vật lịch sử mà em yêu thích. Đảm bảo đủ 3 phần Mở bài – Thân bài – Kết bài, sử dụng từ ngữ kết nối trình tự thời gian hợp lí và làm nổi bật suy nghĩ, hành động của nhân vật.',
    points: 4,
    minWords: 90,
    placeholder: 'Viết bài văn hoàn chỉnh 10–14 câu kể lại câu chuyện lịch sử (đủ Mở bài – Thân bài – Kết bài)...',
    criteria: [
      {
        id: 'c1',
        label: 'Mở bài: Giới thiệu rõ câu chuyện và nhân vật lịch sử',
        keywords: ['lịch sử', 'dân tộc', 'anh hùng', 'câu chuyện', 'yêu nước'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Mỗi lần đọc những trang sử hào hùng của dân tộc, em lại vô cùng khâm phục người thiếu niên anh hùng Trần Quốc Toản.',
      },
      {
        id: 'c2',
        label: 'Thân bài: Kể đủ các sự việc theo trình tự thời gian (dùng từ nối: Hồi ấy, Khi đó, Sau đó, Cuối cùng...) và nêu hành động, suy nghĩ nhân vật',
        keywords: ['hồi ấy', 'khi', 'sau đó', 'cuối cùng', 'dũng cảm', 'giặc', 'quyết tâm'],
        minMatches: 3,
        points: 2,
        sampleDetail: 'Các sự việc nối tiếp mạch lạc, khắc hoạ rõ lời nói, suy nghĩ và hành động quả cảm của nhân vật.',
      },
      {
        id: 'c3',
        label: 'Kết bài: Nêu ý nghĩa câu chuyện, cảm xúc và liên hệ bản thân',
        keywords: ['tự hào', 'khâm phục', 'tấm gương', 'học tập', 'rèn luyện', 'xứng đáng', 'truyền thống'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Tấm gương ấy mãi nhắc nhở chúng em chăm chỉ học tập, rèn luyện để xứng đáng với cha ông.',
      },
    ],
    modelAnswer: `Mỗi lần lật mở những trang sử hào hùng của dân tộc, em lại nhớ ngay đến câu chuyện về người thiếu niên anh hùng Trần Quốc Toản.
Hồi ấy, giặc Nguyên sang xâm lược nước ta, chúng cho sứ thần sang hạch sách vô cùng ngang ngược. Nhìn thấy cảnh quân giặc hống hách, Trần Quốc Toản căm giận sôi sục trong lòng. Nghe tin vua Trần họp các vương hầu bàn việc nước dưới thuyền rồng ở bến Bình Than, cậu quyết tâm tìm gặp nhà vua để xin đi đánh giặc. Đứng đợi từ sáng đến trưa vẫn không được vào, cậu liền xô mấy người lính gác, xăm xăm xuống bến. Đến trước mặt nhà vua, Quốc Toản quỳ xuống tâu xin đánh giặc rồi tự đặt thanh gươm lên gáy xin chịu tội vì đã làm trái phép nước. Thấy cậu tuy còn nhỏ tuổi mà đã sớm biết lo việc lớn, vua không những không trách phạt mà còn khen ngợi và ban cho cậu một quả cam quý. Quốc Toản tạ ơn vua bước lên bờ nhưng trong lòng vẫn ấm ức vì chưa được dự bàn việc đánh giặc. Nghĩ tới cảnh nước nhà lâm nguy, cậu nghiến răng, hai bàn tay siết chặt đến nỗi quả cam quý nát nhừ lúc nào không hay. Sau đó, cậu trở về chiêu mộ binh lính, thêu lá cờ sáu chữ vàng “Phá cường địch, báo hoàng ân” và lập nhiều chiến công lừng lẫy.
Câu chuyện về Trần Quốc Toản đã để lại trong em niềm tự hào và khâm phục sâu sắc. Tấm gương sáng ngời ấy nhắc nhở thế hệ học sinh chúng em hôm nay phải ra sức học tập, rèn luyện để xứng đáng với truyền thống anh hùng của cha ông.`,
    hints: {
      step1: 'Dùng đoạn Mở bài gián tiếp và Kết bài mở rộng em vừa luyện viết để bài văn ấn tượng hơn.',
      step2: 'Ở Thân bài, sử dụng từ ngữ liên kết thời gian (Hồi ấy, Khi đó, Đợi mãi, Sau đó, Cuối cùng...) và miêu tả rõ thái độ, suy nghĩ nhân vật.',
      step3: 'Đọc soát lại toàn bài: đủ 3 phần MB–TB–KB, câu đủ CN–VN, không sai chính tả.',
    },
    rubricGuide:
      'Đủ 10–14 câu, bố cục 3 phần rõ ràng (Mở bài 1đ; Thân bài đúng trình tự + nổi bật hành động/suy nghĩ 2đ; Kết bài + chính tả, ngữ pháp 1đ).',
  },
];
