import { Question } from '../../types/curriculum';
import {
  IMG_B17_CULTURE,
  LSDL_B17_LESSON_ID,
  SVG_B17_CARDS_101,
  SVG_B17_CARDS_102,
  SVG_B17_CARDS_103,
  mkDragDrop,
  mkEssay,
  mkMatch,
  mkMc,
  mkTf,
} from './lichSuDiaLiKnttB15B17Helpers';

const L = LSDL_B17_LESSON_ID;

export const LICH_SU_KNTT_BAI17_QUESTIONS: Question[] = [
  // =========================================================================
  // BÀI 17 — MÃ ĐỀ 101 (40 phút, 12 câu, 10,0 điểm)
  // =========================================================================
  mkMatch({
    id: 'lsdl_b17_m101_q1',
    lessonId: L,
    examId: 'lsdl_b17_m101',
    prompt: 'Nối mỗi di sản (hoặc nơi lưu giữ) ở cột A với địa phương phù hợp ở cột B.',
    points: 2,
    pairs: [
      { id: 'p1', leftText: 'Thành nhà Hồ', rightText: 'Thanh Hoá' },
      { id: 'p2', leftText: 'Vườn quốc gia Phong Nha – Kẻ Bàng', rightText: 'Quảng Trị' },
      { id: 'p3', leftText: 'Phố cổ Hội An', rightText: 'Thành phố Đà Nẵng' },
      { id: 'p4', leftText: 'Nhã nhạc cung đình Huế', rightText: 'Thành phố Huế' },
    ],
    rightOrder: ['p3', 'p1', 'p4', 'p2'], // 1-B, 2-D, 3-A, 4-C
  }),
  mkMc({
    id: 'lsdl_b17_m101_q2a',
    lessonId: L,
    examId: 'lsdl_b17_m101',
    prompt: 'Lễ Rước cá Ông bắt nguồn từ tục thờ loài vật nào?',
    options: ['Cá heo.', 'Cá voi.', 'Rùa biển.', 'Cá chép.'],
    correct: 'b',
    explanation: 'Lễ Rước cá Ông gắn với tục thờ cá voi của cư dân ven biển.',
  }),
  mkMc({
    id: 'lsdl_b17_m101_q2b',
    lessonId: L,
    examId: 'lsdl_b17_m101',
    prompt: 'Lễ hội Ka-tê là lễ hội truyền thống của đồng bào dân tộc nào?',
    options: ['Ba Na.', 'Ê Đê.', 'Gia Rai.', 'Chăm.'],
    correct: 'd',
    explanation: 'Ka-tê là lễ hội truyền thống đặc sắc của đồng bào Chăm.',
  }),
  mkMc({
    id: 'lsdl_b17_m101_q3a',
    lessonId: L,
    examId: 'lsdl_b17_m101',
    prompt: 'Nhà sinh hoạt cộng đồng tiêu biểu của người Ba Na, Gia Rai là:',
    options: ['Nhà rông.', 'Nhà dài.', 'Nhà nổi.', 'Nhà ngói.'],
    correct: 'a',
    explanation: 'Nhà rông là nơi sinh hoạt cộng đồng tiêu biểu của người Ba Na, Gia Rai.',
    imageUrl: IMG_B17_CULTURE,
    imageCaption: 'Kiến trúc nhà truyền thống và các di sản văn hoá vùng Bắc Trung Bộ và Nam Trung Bộ',
  }),
  mkMc({
    id: 'lsdl_b17_m101_q3b',
    lessonId: L,
    examId: 'lsdl_b17_m101',
    prompt: 'Vật liệu truyền thống thường dùng làm nhà ở vùng ven biển miền Trung trước đây là:',
    options: ['Thép và kính.', 'Bê tông và nhôm.', 'Gỗ, tre, nứa, lá.', 'Nhựa và tôn.'],
    correct: 'c',
    explanation: 'SGK nêu gỗ, tre, nứa, lá là một số vật liệu truyền thống làm nhà ở trước đây.',
  }),
  mkMc({
    id: 'lsdl_b17_m101_q4a',
    lessonId: L,
    examId: 'lsdl_b17_m101',
    difficulty: 'van_dung',
    prompt: 'Một nhóm học sinh muốn tìm hiểu dấu ấn kiến trúc Chăm cổ. Nhóm nên chọn nội dung nào?',
    options: ['Lễ đua thuyền.', 'Thánh địa Mỹ Sơn.', 'Nhã nhạc cung đình.', 'Nghề dệt thổ cẩm.'],
    correct: 'b',
    explanation: 'Thánh địa Mỹ Sơn có các công trình đền tháp tiêu biểu của văn hoá Chăm.',
  }),
  mkMc({
    id: 'lsdl_b17_m101_q4b',
    lessonId: L,
    examId: 'lsdl_b17_m101',
    difficulty: 'van_dung',
    prompt: 'Vì sao người dân ven biển tổ chức lễ hội gắn với biển cả?',
    options: [
      'Để đón mừng một vụ lúa bội thu.',
      'Để tưởng nhớ người có công dựng buôn làng cao nguyên.',
      'Để cầu mong cây trồng phát triển trên đồi núi.',
      'Để thể hiện niềm tin, mong chuyến biển bình an.',
    ],
    correct: 'd',
    explanation: 'Lễ hội ven biển phản ánh đời sống ngư dân, lòng biết ơn và mong muốn đi biển bình an.',
  }),
  mkTf({
    id: 'lsdl_b17_m101_q5',
    lessonId: L,
    examId: 'lsdl_b17_m101',
    statements: [
      {
        label: 'a',
        text: 'Lễ Khao lề thế lính Hoàng Sa góp phần nhắc nhở thế hệ trẻ về trách nhiệm gìn giữ biển đảo quê hương.',
        isTrue: true,
        explanation: 'Lễ hội có ý nghĩa tri ân đội Hoàng Sa và giáo dục trách nhiệm với biển đảo.',
      },
      {
        label: 'b',
        text: 'Việc lưu giữ những ngôi nhà truyền thống là không cần thiết khi người dân xây nhà hiện đại.',
        isTrue: false,
        explanation: 'Nhà truyền thống chứa đựng giá trị văn hoá cần được gìn giữ dù đời sống thay đổi.',
      },
      {
        label: 'c',
        text: 'Không gian văn hoá Cồng chiêng Tây Nguyên gắn với đời sống tinh thần và sinh hoạt của cộng đồng.',
        isTrue: true,
        explanation: 'Cồng chiêng là một phần quan trọng trong sinh hoạt văn hoá của các cộng đồng Tây Nguyên.',
      },
      {
        label: 'd',
        text: 'Lễ hội truyền thống chỉ có giá trị vui chơi, không góp phần thể hiện bản sắc dân tộc.',
        isTrue: false,
        explanation: 'Lễ hội còn lưu giữ truyền thống, niềm tin và bản sắc cộng đồng.',
      },
    ],
  }),
  mkEssay({
    id: 'lsdl_b17_m101_q6',
    lessonId: L,
    examId: 'lsdl_b17_m101',
    difficulty: 'van_dung',
    prompt:
      'Đọc ba thẻ thông tin trong góc triển lãm di sản (A, B, C).\na) Chọn thẻ phù hợp để tìm hiểu nghệ thuật xây thành xưa. Vì sao?\nb) Chọn thẻ phù hợp để tìm hiểu tư liệu lịch sử bằng chữ khắc. Vì sao?',
    imageUrl: SVG_B17_CARDS_101,
    imageCaption: 'Ba thẻ thông tin trong góc triển lãm di sản (Bài 17 – Mã đề 101)',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c6a',
        label: 'Chọn thẻ A (Thành nhà Hồ) và giải thích',
        keywords: ['thẻ a', 'chọn a', 'thành nhà hồ', 'khối đá lớn', 'thành cổ', 'xây thành'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Chọn thẻ A vì Thành nhà Hồ là dấu tích thành cổ với các khối đá lớn cho thấy kĩ thuật xây thành xưa.',
      },
      {
        id: 'c6b',
        label: 'Chọn thẻ C (Mộc bản Triều Nguyễn) và giải thích',
        keywords: ['thẻ c', 'chọn c', 'mộc bản', 'bản gỗ', 'khắc chữ', 'tư liệu'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Chọn thẻ C vì Mộc bản Triều Nguyễn là các bản gỗ khắc chữ lưu giữ tư liệu lịch sử.',
      },
    ],
    modelAnswer:
      'a) Chọn thẻ A (Thành nhà Hồ) vì đây là dấu tích thành cổ với những khối đá lớn, thể hiện nghệ thuật và kĩ thuật xây thành xưa.\nb) Chọn thẻ C (Mộc bản Triều Nguyễn) vì đây là các bản gỗ khắc chữ lưu giữ tư liệu lịch sử quý giá.',
    step2Hint:
      'Đọc thông tin trên 3 thẻ: nghệ thuật xây thành cổ bằng đá lớn → Thẻ A; bản gỗ khắc chữ lưu giữ tư liệu → Thẻ C.',
  }),
  mkEssay({
    id: 'lsdl_b17_m101_q7',
    lessonId: L,
    examId: 'lsdl_b17_m101',
    difficulty: 'van_dung',
    prompt:
      'Khi tham quan một di tích, em thấy bạn định viết tên lên bức tường cổ. Em sẽ nói gì với bạn và làm thêm việc gì để bảo vệ di tích? Nêu lí do của mỗi việc.',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c7a',
        label: 'Lời nhắc bạn không viết lên tường cổ và lí do',
        keywords: ['không viết', 'tường cổ', 'hư hại', 'di tích', 'mất mỹ quan', 'bảo vệ'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Khuyên bạn không viết lên tường cổ vì có thể làm hư hại di tích.',
      },
      {
        id: 'c7b',
        label: 'Việc làm thêm bảo vệ di tích và lí do',
        keywords: ['giáo viên', 'người hướng dẫn', 'nội quy', 'hiện trạng', 'bỏ rác', 'giữ gìn'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Báo giáo viên/người hướng dẫn hoặc nhắc cả nhóm tuân thủ nội quy để giữ gìn hiện trạng di tích.',
      },
    ],
    modelAnswer:
      'Em sẽ khuyên bạn không viết tên lên bức tường cổ vì việc đó làm hư hại và mất mỹ quan di tích. Ngoài ra, em sẽ nhắc cả nhóm tuân thủ nội quy tham quan (hoặc báo giáo viên, người hướng dẫn nếu cần) để giữ gìn nguyên vẹn hiện trạng di tích.',
    step2Hint:
      'Nêu lời khuyên bạn không viết bậy lên tường kèm lí do, rồi đề xuất thêm việc làm như tuân thủ nội quy / báo giáo viên.',
  }),
  mkEssay({
    id: 'lsdl_b17_m101_q8',
    lessonId: L,
    examId: 'lsdl_b17_m101',
    difficulty: 'van_dung',
    prompt:
      'Trong ngày hội văn hoá ở trường, lớp em muốn giới thiệu nét đẹp của một dân tộc trong vùng. Em đề xuất hai việc làm thể hiện sự tôn trọng bản sắc văn hoá và nêu ích lợi của mỗi việc.',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c8a',
        label: 'Việc làm 1 (tìm hiểu thông tin chính xác) và ích lợi',
        keywords: ['tìm hiểu', 'thông tin đúng', 'trang phục', 'phong tục', 'lễ hội', 'giới thiệu sai'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Tìm hiểu thông tin đúng về trang phục, phong tục hoặc lễ hội để tránh giới thiệu sai.',
      },
      {
        id: 'c8b',
        label: 'Việc làm 2 (lắng nghe, cư xử lịch sự, không chê bai) và ích lợi',
        keywords: ['lắng nghe', 'lịch sự', 'không chê bai', 'tôn trọng', 'đoàn kết'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Lắng nghe, cư xử lịch sự, không chê bai phong tục hay trang phục khác mình; góp phần tôn trọng và đoàn kết.',
      },
    ],
    modelAnswer:
      'Thứ nhất, tìm hiểu thông tin chính xác về trang phục, phong tục và lễ hội của dân tộc đó để tránh giới thiệu sai lệch. Thứ hai, lắng nghe, cư xử lịch sự và không chê bai phong tục hay trang phục khác mình để thể hiện sự tôn trọng và tăng thêm tình đoàn kết.',
    step2Hint:
      'Đề xuất 2 việc: tìm hiểu thông tin đúng trước khi giới thiệu và cư xử lịch sự, không chê bai bản sắc các dân tộc.',
  }),
  mkEssay({
    id: 'lsdl_b17_m101_q9',
    lessonId: L,
    examId: 'lsdl_b17_m101',
    difficulty: 'van_dung',
    prompt:
      'Em hãy viết 2–3 câu giới thiệu một lễ hội tiêu biểu của vùng cho khách đến tham quan: tên lễ hội, một hoạt động hoặc đặc điểm nổi bật và ý nghĩa của lễ hội.',
    points: 1,
    minWords: 14,
    criteria: [
      {
        id: 'c9a',
        label: 'Nêu đúng tên lễ hội và một hoạt động/đặc điểm nổi bật',
        keywords: ['ka-tê', 'rước cá ông', 'khao lề thế lính hoàng sa', 'đua voi', 'đền tháp', 'múa quạt', 'đua thuyền', 'tế lễ', 'cá voi'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Ví dụ: Lễ hội Ka-tê của người Chăm diễn ra ở đền tháp, có múa quạt (hoặc Lễ rước cá Ông / Khao lề thế lính Hoàng Sa).',
      },
      {
        id: 'c9b',
        label: 'Nêu ý nghĩa phù hợp của lễ hội',
        keywords: ['tưởng nhớ', 'thần linh', 'tổ tiên', 'ấm no', 'tri ân', 'bình an', 'biển đảo', 'biết ơn', 'truyền thống'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Nêu ý nghĩa phù hợp: tưởng nhớ thần linh, tổ tiên và cầu ấm no; hoặc tri ân Hải đội Hoàng Sa; hoặc cầu bình an đi biển.',
      },
    ],
    modelAnswer:
      'Em xin giới thiệu Lễ hội Ka-tê — lễ hội truyền thống đặc sắc của đồng bào Chăm diễn ra tại các đền tháp với nghi lễ trang trọng, điệu múa quạt và các trò chơi dân gian. Lễ hội mang ý nghĩa tưởng nhớ thần linh, tổ tiên và cầu mong cuộc sống ấm no, mùa màng bội thu.',
    step2Hint:
      'Chọn 1 lễ hội đã học (Ka-tê, Rước cá Ông, Khao lề thế lính Hoàng Sa) và nêu đủ 3 ý: tên lễ hội, hoạt động/đặc điểm, ý nghĩa.',
  }),

  // =========================================================================
  // BÀI 17 — MÃ ĐỀ 102 (40 phút, 12 câu, 10,0 điểm)
  // =========================================================================
  mkMatch({
    id: 'lsdl_b17_m102_q1',
    lessonId: L,
    examId: 'lsdl_b17_m102',
    prompt: 'Nối mỗi di sản (hoặc nơi lưu giữ) ở cột A với địa phương phù hợp ở cột B.',
    points: 2,
    pairs: [
      { id: 'p1', leftText: 'Thánh địa Mỹ Sơn', rightText: 'Thành phố Đà Nẵng' },
      { id: 'p2', leftText: 'Nơi lưu giữ Mộc bản Triều Nguyễn', rightText: 'Lâm Đồng' },
      { id: 'p3', leftText: 'Vườn quốc gia Phong Nha – Kẻ Bàng', rightText: 'Quảng Trị' },
      { id: 'p4', leftText: 'Thành nhà Hồ', rightText: 'Thanh Hoá' },
    ],
    rightOrder: ['p2', 'p4', 'p3', 'p1'], // 1-D, 2-A, 3-C, 4-B
  }),
  mkMc({
    id: 'lsdl_b17_m102_q2a',
    lessonId: L,
    examId: 'lsdl_b17_m102',
    prompt: 'Lễ hội Ka-tê thường diễn ra vào khoảng thời gian nào theo dương lịch?',
    options: ['Tháng 9–10.', 'Tháng 1–2.', 'Tháng 4–5.', 'Tháng 6–7.'],
    correct: 'a',
    explanation: 'SGK nêu Ka-tê thường tổ chức khoảng tháng 9–10 dương lịch, tức tháng 7 theo lịch Chăm.',
  }),
  mkMc({
    id: 'lsdl_b17_m102_q2b',
    lessonId: L,
    examId: 'lsdl_b17_m102',
    prompt: 'Lễ hội Đua voi truyền thống được bài học giới thiệu gắn với địa danh nào?',
    options: ['Lý Sơn.', 'Hội An.', 'Buôn Đôn.', 'Phong Nha.'],
    correct: 'c',
    explanation: 'Lễ hội Đua voi cổ truyền gắn với Buôn Đôn, Đắk Lắk.',
  }),
  mkMc({
    id: 'lsdl_b17_m102_q3a',
    lessonId: L,
    examId: 'lsdl_b17_m102',
    prompt: 'Kiểu nhà tiêu biểu gắn với người Ê Đê ở vùng cao nguyên là:',
    options: ['Nhà mái ngói thấp tầng.', 'Nhà dài.', 'Nhà nổi trên sông.', 'Nhà rông.'],
    correct: 'b',
    explanation: 'Nhà dài là kiểu kiến trúc đặc trưng của người Ê Đê.',
    imageUrl: IMG_B17_CULTURE,
    imageCaption: 'Nhà rông, nhà dài cao nguyên và nhà truyền thống ven biển miền Trung',
  }),
  mkMc({
    id: 'lsdl_b17_m102_q3b',
    lessonId: L,
    examId: 'lsdl_b17_m102',
    prompt: 'Theo bài học, nhà ở truyền thống vùng Bắc Trung Bộ và duyên hải Nam Trung Bộ trước đây thường có dạng nào?',
    options: ['Nhà chung cư nhiều tầng.', 'Nhà tháp cao nhiều tầng.', 'Nhà nổi trên mặt nước.', 'Nhà thấp tầng.'],
    correct: 'd',
    explanation: 'SGK mô tả nhà truyền thống ở khu vực ven biển miền Trung trước đây thường thấp tầng.',
  }),
  mkMc({
    id: 'lsdl_b17_m102_q4a',
    lessonId: L,
    examId: 'lsdl_b17_m102',
    difficulty: 'van_dung',
    prompt: 'Một bạn muốn biết vì sao người xưa tổ chức lễ Khao lề thế lính Hoàng Sa. Giải thích nào phù hợp nhất?',
    options: [
      'Để mở rộng ruộng lúa.',
      'Để mừng mùa thu hoạch.',
      'Để tri ân đội Hoàng Sa và cầu bình an.',
      'Để thi tài làm nhà rông.',
    ],
    correct: 'c',
    explanation: 'Tập tục có từ thời đội Hoàng Sa, tri ân những người làm nhiệm vụ và cầu bình an.',
  }),
  mkMc({
    id: 'lsdl_b17_m102_q4b',
    lessonId: L,
    examId: 'lsdl_b17_m102',
    difficulty: 'van_dung',
    prompt: 'Ở nơi thường có mưa bão, mái nhà dốc có lợi ích gì trực tiếp khi trời mưa?',
    options: [
      'Giúp nước mưa thoát nhanh hơn.',
      'Giúp mặt mái giữ nước lâu hơn.',
      'Giúp tăng lượng ánh sáng vào nhà.',
      'Giúp chắn nước lũ từ sông tràn vào.',
    ],
    correct: 'a',
    explanation: 'Mái dốc giúp thoát nước mưa nhanh, thể hiện sự thích ứng của nhà ở với điều kiện khí hậu.',
  }),
  mkTf({
    id: 'lsdl_b17_m102_q5',
    lessonId: L,
    examId: 'lsdl_b17_m102',
    statements: [
      {
        label: 'a',
        text: 'Mộc bản Triều Nguyễn là di sản thiên nhiên vì được làm từ gỗ.',
        isTrue: false,
        explanation: 'Mộc bản là di sản tư liệu, không phải di sản thiên nhiên.',
      },
      {
        label: 'b',
        text: 'Làng bản cùng sử dụng nhà sinh hoạt cộng đồng để gặp gỡ và tổ chức những hoạt động chung.',
        isTrue: true,
        explanation: 'Nhà chung là không gian gặp gỡ, sinh hoạt văn hoá của cộng đồng.',
      },
      {
        label: 'c',
        text: 'Khi sống trong nhà hiện đại, người dân sẽ không còn cách nào gìn giữ truyền thống văn hoá.',
        isTrue: false,
        explanation: 'Nếp sống hiện đại vẫn có thể song hành với việc lưu giữ truyền thống, tri thức và kiến trúc.',
      },
      {
        label: 'd',
        text: 'Lễ hội của các dân tộc trong vùng giúp người tham gia hiểu thêm về truyền thống của cộng đồng.',
        isTrue: true,
        explanation: 'Lễ hội lưu giữ và truyền lại các giá trị văn hoá.',
      },
    ],
  }),
  mkEssay({
    id: 'lsdl_b17_m102_q6',
    lessonId: L,
    examId: 'lsdl_b17_m102',
    difficulty: 'van_dung',
    prompt:
      'Đọc bảng thông tin về ba di sản (M, N, P).\na) Thẻ nào phù hợp với chủ đề tìm hiểu cảnh quan thiên nhiên? Vì sao?\nb) Thẻ nào phù hợp với chủ đề kiến trúc đền tháp cổ? Vì sao?',
    imageUrl: SVG_B17_CARDS_102,
    imageCaption: 'Bảng thông tin về ba di sản (Bài 17 – Mã đề 102)',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c6a',
        label: 'Chọn thẻ M (Phong Nha – Kẻ Bàng) và giải thích',
        keywords: ['thẻ m', 'chọn m', 'phong nha', 'núi đá vôi', 'hang động', 'rừng', 'thiên nhiên'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Chọn thẻ M vì núi đá vôi, hang động, rừng là đặc điểm cảnh quan thiên nhiên.',
      },
      {
        id: 'c6b',
        label: 'Chọn thẻ P (Mỹ Sơn) và giải thích',
        keywords: ['thẻ p', 'chọn p', 'mỹ sơn', 'đền tháp', 'người chăm', 'kiến trúc'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Chọn thẻ P vì Mỹ Sơn là quần thể đền tháp phản ánh kiến trúc của người Chăm xưa.',
      },
    ],
    modelAnswer:
      'a) Chọn thẻ M (Phong Nha – Kẻ Bàng) vì núi đá vôi, hang động và rừng là những đặc điểm tiêu biểu của cảnh quan thiên nhiên.\nb) Chọn thẻ P (Mỹ Sơn) vì đây là quần thể đền tháp cổ phản ánh kiến trúc đặc sắc của người Chăm xưa.',
    step2Hint:
      'Quan sát 3 thẻ: cảnh quan thiên nhiên (núi đá vôi, hang động, rừng) → Thẻ M; kiến trúc đền tháp Chăm xưa → Thẻ P.',
  }),
  mkEssay({
    id: 'lsdl_b17_m102_q7',
    lessonId: L,
    examId: 'lsdl_b17_m102',
    difficulty: 'van_dung',
    prompt:
      'Khi thăm phố cổ, em thấy một số bạn vứt rác và leo lên bậc đá ở nơi có biển cấm. Em đề xuất hai việc làm phù hợp để giữ gìn di tích. Nêu ích lợi của mỗi việc.',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c7a',
        label: 'Việc làm 1 (bỏ rác đúng nơi, giữ vệ sinh) và ích lợi',
        keywords: ['bỏ rác', 'đúng nơi', 'vệ sinh', 'sạch đẹp', 'cảnh quan'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Bỏ rác đúng nơi quy định, nhắc bạn giữ vệ sinh để cảnh quan phố cổ sạch đẹp.',
      },
      {
        id: 'c7b',
        label: 'Việc làm 2 (tuân thủ biển cấm, không leo trèo) và ích lợi',
        keywords: ['biển cấm', 'không leo', 'báo người hướng dẫn', 'hư hại', 'an toàn', 'nội quy'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Nhắc bạn tuân thủ biển cấm, không leo bậc đá (hoặc báo người hướng dẫn nếu cần) để tránh hư hại di tích và mất an toàn.',
      },
    ],
    modelAnswer:
      'Thứ nhất, bỏ rác đúng nơi quy định và nhắc bạn giữ vệ sinh để cảnh quan phố cổ luôn sạch đẹp. Thứ hai, nhắc bạn tuân thủ biển cấm, không leo lên bậc đá (và báo người hướng dẫn nếu cần) để tránh làm hư hại di tích và bảo đảm an toàn.',
    step2Hint:
      'Đề xuất 2 việc xử lí trực tiếp 2 hành vi sai: bỏ rác đúng nơi và tuân thủ biển cấm, không leo trèo kèm ích lợi.',
  }),
  mkEssay({
    id: 'lsdl_b17_m102_q8',
    lessonId: L,
    examId: 'lsdl_b17_m102',
    difficulty: 'van_dung',
    prompt:
      'Lớp em được mời xem biểu diễn văn hoá truyền thống của một cộng đồng dân tộc. Em đề xuất hai cách ứng xử lịch sự trong buổi biểu diễn và nêu ích lợi của mỗi cách.',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c8a',
        label: 'Cách ứng xử 1 (chăm chú xem, giữ trật tự) và ích lợi',
        keywords: ['chăm chú', 'trật tự', 'gián đoạn', 'tôn trọng', 'nghệ nhân', 'lắng nghe'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Chăm chú xem, giữ trật tự, không gây gián đoạn để thể hiện sự tôn trọng nghệ nhân.',
      },
      {
        id: 'c8b',
        label: 'Cách ứng xử 2 (vỗ tay đúng lúc / xin phép chụp ảnh / không chế giễu) và ích lợi',
        keywords: ['vỗ tay', 'lịch sự', 'xin phép', 'chụp ảnh', 'không chế giễu', 'giao lưu', 'tích cực'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Vỗ tay đúng lúc, hỏi lịch sự, xin phép trước khi chụp ảnh hoặc không chế giễu để giúp giao lưu văn hoá tích cực.',
      },
    ],
    modelAnswer:
      'Thứ nhất, chăm chú xem biểu diễn, giữ trật tự và không làm gián đoạn chương trình để thể hiện sự tôn trọng các nghệ nhân. Thứ hai, vỗ tay cổ vũ đúng lúc, xin phép trước khi chụp ảnh và không chế giễu để buổi giao lưu văn hoá thêm vui vẻ, tích cực.',
    step2Hint:
      'Nêu 2 phép lịch sự khi xem biểu diễn (giữ trật tự – chăm chú xem; vỗ tay đúng lúc / xin phép khi chụp ảnh) kèm ích lợi.',
  }),
  mkEssay({
    id: 'lsdl_b17_m102_q9',
    lessonId: L,
    examId: 'lsdl_b17_m102',
    difficulty: 'van_dung',
    prompt:
      'Làm một thẻ giới thiệu di sản thế giới của vùng. Em hãy viết 2–3 câu nêu tên di sản, địa phương hoặc một đặc điểm nổi bật, và giá trị của di sản.',
    points: 1,
    minWords: 14,
    criteria: [
      {
        id: 'c9a',
        label: 'Nêu tên di sản và địa phương hoặc đặc điểm nổi bật',
        keywords: ['hội an', 'mỹ sơn', 'thành nhà hồ', 'phong nha', 'cố đô huế', 'nhã nhạc', 'mộc bản', 'cồng chiêng', 'ví, dặm', 'bài chòi', 'đà nẵng', 'huế', 'thanh hoá', 'quảng trị', 'lâm đồng'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Ví dụ: Phố cổ Hội An ở thành phố Đà Nẵng, có kiến trúc phố xưa, nhà cổ và hội quán.',
      },
      {
        id: 'c9b',
        label: 'Nêu giá trị phù hợp của di sản',
        keywords: ['giá trị', 'lịch sử', 'kiến trúc', 'giao thương', 'văn hoá', 'du lịch', 'tự hào', 'lưu giữ', 'bản sắc'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Lưu giữ dấu ấn lịch sử giao thương và kiến trúc độc đáo, góp phần bảo tồn văn hoá và phát triển du lịch.',
      },
    ],
    modelAnswer:
      'Phố cổ Hội An nằm ở thành phố Đà Nẵng, nổi bật với những dãy nhà cổ mái ngói, hội quán và Chùa Cầu mang nét kiến trúc xưa. Di sản này có giá trị lớn trong việc lưu giữ dấu ấn lịch sử giao thương, kiến trúc độc đáo và thu hút du khách khắp nơi.',
    step2Hint:
      'Chọn 1 di sản thế giới trong vùng (Phố cổ Hội An, Thành nhà Hồ, Phong Nha – Kẻ Bàng, Cố đô Huế...) rồi viết tên, địa phương/đặc điểm và giá trị.',
  }),

  // =========================================================================
  // BÀI 17 — MÃ ĐỀ 103 (40 phút, 12 câu, 10,0 điểm)
  // =========================================================================
  mkMatch({
    id: 'lsdl_b17_m103_q1',
    lessonId: L,
    examId: 'lsdl_b17_m103',
    prompt: 'Nối mỗi di sản (hoặc nơi lưu giữ) ở cột A với địa phương phù hợp ở cột B.',
    points: 2,
    pairs: [
      { id: 'p1', leftText: 'Nhã nhạc cung đình Huế', rightText: 'Thành phố Huế' },
      { id: 'p2', leftText: 'Nơi lưu giữ Mộc bản Triều Nguyễn', rightText: 'Lâm Đồng' },
      { id: 'p3', leftText: 'Phố cổ Hội An', rightText: 'Thành phố Đà Nẵng' },
      { id: 'p4', leftText: 'Thành nhà Hồ', rightText: 'Thanh Hoá' },
    ],
    rightOrder: ['p4', 'p2', 'p1', 'p3'], // 1-C, 2-B, 3-D, 4-A
  }),
  mkMc({
    id: 'lsdl_b17_m103_q2a',
    lessonId: L,
    examId: 'lsdl_b17_m103',
    prompt: 'Lễ Khao lề thế lính Hoàng Sa được bài học giới thiệu ở địa phương nào?',
    options: [
      'Buôn Đôn (Đắk Lắk).',
      'Hội An (Đà Nẵng).',
      'Lý Sơn (Quảng Ngãi).',
      'Phú Thuỷ (Lâm Đồng).',
    ],
    correct: 'c',
    explanation: 'SGK nêu lễ Khao lề thế lính Hoàng Sa ở đặc khu Lý Sơn, Quảng Ngãi.',
  }),
  mkMc({
    id: 'lsdl_b17_m103_q2b',
    lessonId: L,
    examId: 'lsdl_b17_m103',
    prompt: 'Hoạt động dân gian nào được bài học nêu trong phần hội của lễ hội Ka-tê?',
    options: ['Đi cà kheo.', 'Kéo co trên thuyền.', 'Đua voi.', 'Đua thuyền tứ linh.'],
    correct: 'a',
    explanation: 'Đi cà kheo là trò chơi dân gian được nêu cùng với đội nước vượt chướng ngại vật trong phần hội Ka-tê.',
  }),
  mkMc({
    id: 'lsdl_b17_m103_q3a',
    lessonId: L,
    examId: 'lsdl_b17_m103',
    prompt: 'Một số dân tộc ở khu vực cao nguyên trước đây thường sinh sống trong kiểu nhà nào?',
    options: ['Nhà nổi.', 'Nhà sàn.', 'Nhà chung cư.', 'Nhà kính.'],
    correct: 'b',
    explanation: 'Một số dân tộc vùng cao nguyên sinh sống trong nhà sàn.',
    imageUrl: IMG_B17_CULTURE,
    imageCaption: 'Kiến trúc nhà sàn, nhà rông cao nguyên và không gian văn hoá miền Trung',
  }),
  mkMc({
    id: 'lsdl_b17_m103_q3b',
    lessonId: L,
    examId: 'lsdl_b17_m103',
    prompt: 'Nhà rông của một số dân tộc vùng cao nguyên có chức năng tiêu biểu nào?',
    options: ['Làm bến tàu.', 'Làm kho chứa muối.', 'Làm xưởng chế tác đá.', 'Làm nơi sinh hoạt chung.'],
    correct: 'd',
    explanation: 'Nhà rông là không gian sinh hoạt cộng đồng chung của buôn làng.',
  }),
  mkMc({
    id: 'lsdl_b17_m103_q4a',
    lessonId: L,
    examId: 'lsdl_b17_m103',
    difficulty: 'van_dung',
    prompt: 'Vì sao việc bảo quản Mộc bản Triều Nguyễn có ý nghĩa đối với việc học lịch sử?',
    options: [
      'Vì cho biết cách làm gỗ hiện nay.',
      'Vì chủ yếu lưu giữ mẫu trang trí nội thất.',
      'Vì lưu giữ nhiều tư liệu quý về quá khứ.',
      'Vì chủ yếu giới thiệu các loài cây trong rừng.',
    ],
    correct: 'c',
    explanation: 'Các bản gỗ khắc chữ lưu giữ thông tin lịch sử, trong đó có tư liệu về chủ quyền biển đảo.',
  }),
  mkMc({
    id: 'lsdl_b17_m103_q4b',
    lessonId: L,
    examId: 'lsdl_b17_m103',
    difficulty: 'van_dung',
    prompt: 'Khi tìm hiểu nhà ở ven biển và nhà ở vùng cao nguyên, nhận xét nào hợp lí nhất?',
    options: [
      'Kiểu nhà phản ánh điều kiện sống và văn hoá từng cộng đồng.',
      'Kiểu nhà chủ yếu phụ thuộc vào số người cùng sinh sống.',
      'Kiểu nhà thường chỉ thay đổi theo sở thích màu sắc.',
      'Kiểu nhà ở vùng nào cũng phản ánh cùng một phong tục.',
    ],
    correct: 'a',
    explanation: 'Sự khác biệt về điều kiện tự nhiên và cách sinh hoạt góp phần tạo nên nét riêng của kiến trúc.',
  }),
  mkTf({
    id: 'lsdl_b17_m103_q5',
    lessonId: L,
    examId: 'lsdl_b17_m103',
    statements: [
      {
        label: 'a',
        text: 'Lễ Rước cá Ông phản ánh một nét tín ngưỡng gắn với đời sống của cư dân làm nghề đi biển.',
        isTrue: true,
        explanation: 'Tục thờ cá voi gắn với niềm tin và đời sống ngư dân.',
      },
      {
        label: 'b',
        text: 'Không gian văn hoá Cồng chiêng Tây Nguyên là một nét văn hoá cần được truyền lại cho thế hệ sau.',
        isTrue: true,
        explanation: 'Các hoạt động gìn giữ, trao truyền giúp duy trì di sản.',
      },
      {
        label: 'c',
        text: 'Một lễ hội chỉ có thể mang bản sắc riêng nếu các dân tộc khác không được tìm hiểu về lễ hội ấy.',
        isTrue: false,
        explanation: 'Việc tìm hiểu, giao lưu văn hoá với thái độ tôn trọng góp phần gìn giữ và chia sẻ giá trị.',
      },
      {
        label: 'd',
        text: 'Những ngôi nhà thấp tầng, mái dốc của cư dân ven biển trước đây cho thấy họ không cần thích ứng với thời tiết.',
        isTrue: false,
        explanation: 'Kiểu nhà truyền thống thấp tầng, mái dốc thể hiện sự thích ứng với điều kiện khí hậu mưa bão.',
      },
    ],
  }),
  mkEssay({
    id: 'lsdl_b17_m103_q6',
    lessonId: L,
    examId: 'lsdl_b17_m103',
    difficulty: 'van_dung',
    prompt:
      'Đọc bảng thông tin về nội dung ba khu trưng bày (X, Y, Z).\na) Chọn thẻ phù hợp để tìm hiểu không gian đô thị xưa. Vì sao?\nb) Chọn thẻ phù hợp để tìm hiểu nét văn hoá kết hợp sinh hoạt vui chơi với biểu diễn. Vì sao?',
    imageUrl: SVG_B17_CARDS_103,
    imageCaption: 'Bảng thông tin về nội dung ba khu trưng bày (Bài 17 – Mã đề 103)',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c6a',
        label: 'Chọn thẻ X (Phố cổ Hội An) và giải thích',
        keywords: ['thẻ x', 'chọn x', 'hội an', 'nhà cổ', 'dãy phố', 'hội quán', 'đô thị xưa'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Chọn thẻ X vì dãy phố, nhà cổ và hội quán của Phố cổ Hội An phản ánh không gian đô thị xưa.',
      },
      {
        id: 'c6b',
        label: 'Chọn thẻ Z (Nghệ thuật Bài chòi) và giải thích',
        keywords: ['thẻ z', 'chọn z', 'bài chòi', 'trò chơi dân gian', 'diễn xướng', 'biểu diễn'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Chọn thẻ Z vì Nghệ thuật Bài chòi kết hợp trò chơi dân gian và diễn xướng.',
      },
    ],
    modelAnswer:
      'a) Chọn thẻ X (Phố cổ Hội An) vì các dãy phố, nhà cổ và hội quán phản ánh rõ nét không gian đô thị xưa.\nb) Chọn thẻ Z (Nghệ thuật Bài chòi) vì đây là loại hình kết hợp giữa trò chơi dân gian vui chơi với nghệ thuật diễn xướng, biểu diễn.',
    step2Hint:
      'Đọc 3 thẻ X, Y, Z: không gian đô thị xưa (dãy phố, nhà cổ, hội quán) → Thẻ X; trò chơi dân gian kết hợp diễn xướng → Thẻ Z.',
  }),
  mkEssay({
    id: 'lsdl_b17_m103_q7',
    lessonId: L,
    examId: 'lsdl_b17_m103',
    difficulty: 'van_dung',
    prompt:
      'Một bạn muốn chạm tay vào hiện vật ở bảo tàng dù có biển nhắc không chạm. Em sẽ khuyên bạn thế nào và có thể làm thêm việc gì để giữ gìn hiện vật? Nêu lí do của mỗi việc.',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c7a',
        label: 'Lời khuyên không chạm vào hiện vật và lí do',
        keywords: ['không chạm', 'hiện vật', 'bẩn', 'hư hỏng', 'bảo quản'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Nhắc bạn không chạm tay vào hiện vật vì hiện vật có thể bị bẩn hoặc hư hỏng.',
      },
      {
        id: 'c7b',
        label: 'Việc làm thêm giữ gìn hiện vật và lí do',
        keywords: ['nội quy', 'khoảng cách', 'người phụ trách', 'an toàn', 'hướng dẫn'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Đọc và tuân thủ nội quy, giữ khoảng cách an toàn hoặc báo người phụ trách nếu cần để bảo quản hiện vật an toàn.',
      },
    ],
    modelAnswer:
      'Em sẽ khuyên bạn không chạm tay vào hiện vật vì mồ hôi và va chạm có thể làm hiện vật bị bẩn hoặc hư hỏng. Ngoài ra, em sẽ cùng bạn đọc và tuân thủ nội quy bảo tàng, giữ khoảng cách quan sát an toàn để bảo quản hiện vật lâu dài.',
    step2Hint:
      'Khuyên bạn không chạm vào hiện vật vì dễ làm bẩn/hư hỏng, và nêu thêm việc tuân thủ nội quy, giữ khoảng cách an toàn.',
  }),
  mkEssay({
    id: 'lsdl_b17_m103_q8',
    lessonId: L,
    examId: 'lsdl_b17_m103',
    difficulty: 'van_dung',
    prompt:
      'Ở ngày hội văn hoá, em nghe một bạn chê trang phục truyền thống của dân tộc khác. Em đề xuất hai lời nói hoặc việc làm để thể hiện sự tôn trọng và nêu ích lợi của mỗi việc.',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c8a',
        label: 'Lời nhắc không chê bai và ích lợi',
        keywords: ['không chê bai', 'nét đẹp riêng', 'tôn trọng', 'mỗi dân tộc'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Nhắc bạn không chê bai vì mỗi dân tộc đều có nét đẹp riêng; thể hiện sự tôn trọng.',
      },
      {
        id: 'c8b',
        label: 'Việc làm giao lưu tích cực và ích lợi',
        keywords: ['tìm hiểu', 'ý nghĩa', 'lắng nghe', 'xin phép', 'hiểu biết', 'đoàn kết'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Mời bạn tìm hiểu ý nghĩa trang phục, lắng nghe giới thiệu hoặc xin phép chụp ảnh để hiểu biết và đoàn kết hơn.',
      },
    ],
    modelAnswer:
      'Thứ nhất, em nhắc bạn không nên chê bai vì trang phục của mỗi dân tộc đều có nét đẹp riêng, điều đó thể hiện sự tôn trọng mọi người. Thứ hai, em mời bạn cùng tìm hiểu ý nghĩa hoa văn trang phục và lắng nghe giới thiệu để thêm hiểu biết và gắn kết, đoàn kết hơn.',
    step2Hint:
      'Nêu 2 hành động tích cực: nhắc bạn không chê bai vì mỗi dân tộc có nét đẹp riêng; mời bạn cùng tìm hiểu ý nghĩa trang phục để thêm đoàn kết.',
  }),
  mkEssay({
    id: 'lsdl_b17_m103_q9',
    lessonId: L,
    examId: 'lsdl_b17_m103',
    difficulty: 'van_dung',
    prompt:
      'Em hãy viết 2–3 câu giới thiệu một nét văn hoá đặc sắc của vùng (lễ hội, nghệ thuật hoặc nhà truyền thống). Nêu tên, một đặc điểm và ý nghĩa của nét văn hoá đó.',
    points: 1,
    minWords: 14,
    criteria: [
      {
        id: 'c9a',
        label: 'Nêu tên và một đặc điểm của nét văn hoá',
        keywords: ['nhà dài', 'nhà rông', 'cồng chiêng', 'bài chòi', 'nhã nhạc', 'ví, dặm', 'ka-tê', 'rước cá ông', 'khao lề', 'nhà sàn', 'mái cao'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Ví dụ: Nhà dài của người Ê Đê, dạng nhà sàn kéo dài làm từ vật liệu truyền thống (hoặc Nhà rông, Cồng chiêng, Bài chòi...).',
      },
      {
        id: 'c9b',
        label: 'Nêu ý nghĩa của nét văn hoá',
        keywords: ['ý nghĩa', 'gìn giữ', 'kiến trúc', 'cộng đồng', 'gia đình', 'bản sắc', 'tự hào', 'truyền thống', 'tinh thần'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Gìn giữ nét riêng trong kiến trúc và đời sống gia đình, cộng đồng của các dân tộc trong vùng.',
      },
    ],
    modelAnswer:
      'Nhà dài của người Ê Đê ở vùng cao nguyên là kiểu nhà sàn bằng gỗ, tre nứa kéo dài rất độc đáo. Kiểu nhà này có ý nghĩa gìn giữ nét riêng trong kiến trúc truyền thống và gắn kết đời sống sinh hoạt ấm cúng của đại gia đình người Ê Đê.',
    step2Hint:
      'Chọn 1 nét văn hoá (nhà dài Ê Đê, nhà rông, Cồng chiêng, Bài chòi, lễ hội...) rồi nêu đủ tên, đặc điểm nổi bật và ý nghĩa.',
  }),

  // =========================================================================
  // BÀI 17 — BỘ 3 ĐỀ ÔN TẬP: ĐỀ SỐ 01 (25–30 phút, 11 câu, 10,0 điểm)
  // =========================================================================
  mkMatch({
    id: 'lsdl_b17_de01_q1',
    lessonId: L,
    examId: 'lsdl_b17_de01',
    prompt: 'Nối mỗi di sản ở cột A với loại hình di sản phù hợp ở cột B.',
    points: 1,
    pairs: [
      { id: 'p1', leftText: 'Thành nhà Hồ, Phố cổ Hội An, Thánh địa Mỹ Sơn', rightText: 'Di sản văn hoá vật thể.' },
      { id: 'p2', leftText: 'Vườn quốc gia Phong Nha – Kẻ Bàng', rightText: 'Di sản thiên nhiên thế giới.' },
      { id: 'p3', leftText: 'Nhã nhạc cung đình Huế, Dân ca Ví, Dặm', rightText: 'Di sản văn hoá phi vật thể.' },
      { id: 'p4', leftText: 'Mộc bản triều Nguyễn', rightText: 'Di sản tư liệu thế giới.' },
    ],
    rightOrder: ['p3', 'p4', 'p1', 'p2'], // 1-(3), 2-(4), 3-(1), 4-(2)
  }),
  mkMc({
    id: 'lsdl_b17_de01_q2a',
    lessonId: L,
    examId: 'lsdl_b17_de01',
    prompt: 'Di sản văn hoá vật thể nổi tiếng nào nằm ở tỉnh Thanh Hoá?',
    options: ['Thành nhà Hồ.', 'Phố cổ Hội An.', 'Thánh địa Mỹ Sơn.', 'Cố đô Huế.'],
    correct: 'a',
    explanation: 'Thành nhà Hồ nằm ở tỉnh Thanh Hoá, là di sản văn hoá vật thể tiêu biểu của vùng.',
  }),
  mkMc({
    id: 'lsdl_b17_de01_q2b',
    lessonId: L,
    examId: 'lsdl_b17_de01',
    prompt: 'Di sản nào sau đây ở vùng Bắc Trung Bộ và Nam Trung Bộ là di sản thiên nhiên thế giới?',
    options: [
      'Nhã nhạc cung đình Huế.',
      'Vườn quốc gia Phong Nha – Kẻ Bàng.',
      'Mộc bản triều Nguyễn.',
      'Nghệ thuật Bài chòi.',
    ],
    correct: 'b',
    explanation: 'Vườn quốc gia Phong Nha – Kẻ Bàng được UNESCO ghi danh là di sản thiên nhiên thế giới.',
  }),
  mkMc({
    id: 'lsdl_b17_de01_q3a',
    lessonId: L,
    examId: 'lsdl_b17_de01',
    prompt: 'Quần thể di tích Cố đô Huế, Phố cổ Hội An và Thánh địa Mỹ Sơn thuộc loại hình di sản nào?',
    options: [
      'Di sản thiên nhiên thế giới.',
      'Di sản tư liệu thế giới.',
      'Di sản văn hoá vật thể.',
      'Di sản văn hoá phi vật thể.',
    ],
    correct: 'c',
    explanation: 'Đây đều là các công trình kiến trúc, di tích lịch sử thuộc nhóm di sản văn hoá vật thể.',
    imageUrl: IMG_B17_CULTURE,
    imageCaption: 'Một số công trình kiến trúc và di sản tiêu biểu của vùng Bắc Trung Bộ và Nam Trung Bộ',
  }),
  mkMc({
    id: 'lsdl_b17_de01_q3b',
    lessonId: L,
    examId: 'lsdl_b17_de01',
    prompt: 'Di sản văn hoá phi vật thể nào gắn liền với vùng đất Nghệ An và Hà Tĩnh?',
    options: ['Hát quan họ.', 'Đờn ca tài tử.', 'Hát xoan.', 'Dân ca Ví, Dặm.'],
    correct: 'd',
    explanation: 'Dân ca Ví, Dặm là di sản văn hoá phi vật thể nổi tiếng ở Nghệ An và Hà Tĩnh.',
  }),
  mkMc({
    id: 'lsdl_b17_de01_q4a',
    lessonId: L,
    examId: 'lsdl_b17_de01',
    prompt: 'Di sản nào sau đây thuộc nhóm di sản tư liệu thế giới ở vùng Bắc Trung Bộ và Nam Trung Bộ?',
    options: [
      'Thành nhà Hồ.',
      'Mộc bản triều Nguyễn.',
      'Thánh địa Mỹ Sơn.',
      'Vườn quốc gia Phong Nha – Kẻ Bàng.',
    ],
    correct: 'b',
    explanation: 'Mộc bản triều Nguyễn là di sản tư liệu thế giới quý giá của nước ta.',
  }),
  mkMc({
    id: 'lsdl_b17_de01_q4b',
    lessonId: L,
    examId: 'lsdl_b17_de01',
    prompt: 'Loại hình nào dưới đây là di sản văn hoá phi vật thể nổi bật ở khu vực cao nguyên thuộc vùng?',
    options: [
      'Phố cổ Hội An.',
      'Thành nhà Hồ.',
      'Thánh địa Mỹ Sơn.',
      'Không gian văn hoá Cồng chiêng Tây Nguyên.',
    ],
    correct: 'd',
    explanation: 'Không gian văn hoá Cồng chiêng Tây Nguyên là di sản văn hoá phi vật thể tiêu biểu của khu vực cao nguyên.',
  }),
  mkTf({
    id: 'lsdl_b17_de01_q5',
    lessonId: L,
    examId: 'lsdl_b17_de01',
    prompt: 'Đúng ghi Đ, sai ghi S vào ô trống.',
    statements: [
      {
        label: 'a',
        text: 'Vùng Bắc Trung Bộ và Nam Trung Bộ có nhiều di sản thế giới với các loại hình rất đa dạng.',
        isTrue: true,
        explanation: 'Vùng hội tụ cả di sản thiên nhiên, vật thể, phi vật thể và tư liệu.',
      },
      {
        label: 'b',
        text: 'Phố cổ Hội An và Thánh địa Mỹ Sơn đều là di sản thiên nhiên thế giới.',
        isTrue: false,
        explanation: 'Hai nơi này là di sản văn hoá vật thể, không phải di sản thiên nhiên.',
      },
      {
        label: 'c',
        text: 'Nhã nhạc cung đình Huế là một trong những di sản văn hoá phi vật thể tiêu biểu của vùng.',
        isTrue: true,
        explanation: 'Nhã nhạc cung đình Huế được UNESCO ghi danh là di sản văn hoá phi vật thể.',
      },
      {
        label: 'd',
        text: 'Thành nhà Hồ nằm ở thành phố Đà Nẵng.',
        isTrue: false,
        explanation: 'Thành nhà Hồ nằm ở tỉnh Thanh Hoá.',
      },
    ],
  }),
  mkEssay({
    id: 'lsdl_b17_de01_q6',
    lessonId: L,
    examId: 'lsdl_b17_de01',
    difficulty: 'van_dung',
    prompt:
      'Kể tên 4 di sản thế giới ở vùng Bắc Trung Bộ và Nam Trung Bộ. Với mỗi di sản, cho biết di sản đó thuộc loại hình nào (thiên nhiên / văn hoá vật thể / văn hoá phi vật thể / tư liệu).',
    points: 1.5,
    minWords: 18,
    criteria: [
      {
        id: 'c6_1',
        label: 'Kể đúng 4 di sản thế giới thuộc vùng',
        keywords: ['thành nhà hồ', 'hội an', 'cố đô huế', 'mỹ sơn', 'phong nha', 'nhã nhạc', 'mộc bản', 'ví, dặm', 'cồng chiêng', 'bài chòi'],
        minMatches: 4,
        points: 0.75,
        sampleDetail: 'Ví dụ: Phong Nha – Kẻ Bàng, Phố cổ Hội An, Nhã nhạc cung đình Huế, Mộc bản triều Nguyễn.',
      },
      {
        id: 'c6_2',
        label: 'Phân loại đúng loại hình tương ứng',
        keywords: ['thiên nhiên', 'vật thể', 'phi vật thể', 'tư liệu'],
        minMatches: 3,
        points: 0.75,
        sampleDetail: 'Phong Nha – Kẻ Bàng (thiên nhiên), Hội An (văn hoá vật thể), Nhã nhạc cung đình Huế (phi vật thể), Mộc bản triều Nguyễn (tư liệu).',
      },
    ],
    modelAnswer:
      'Bốn di sản thế giới tiêu biểu của vùng gồm: (1) Vườn quốc gia Phong Nha – Kẻ Bàng — Di sản thiên nhiên thế giới; (2) Phố cổ Hội An — Di sản văn hoá vật thể; (3) Nhã nhạc cung đình Huế — Di sản văn hoá phi vật thể; (4) Mộc bản triều Nguyễn — Di sản tư liệu thế giới.',
    step2Hint:
      'Chọn 4 di sản đại diện cho các loại hình (thiên nhiên, vật thể, phi vật thể, tư liệu) và ghi rõ loại hình bên cạnh từng di sản.',
  }),
  mkEssay({
    id: 'lsdl_b17_de01_q7',
    lessonId: L,
    examId: 'lsdl_b17_de01',
    difficulty: 'van_dung',
    prompt:
      'Theo em, việc vùng Bắc Trung Bộ và Nam Trung Bộ có nhiều di sản thế giới mang lại những lợi ích và niềm tự hào gì cho người dân địa phương và cả nước?',
    points: 1.5,
    minWords: 16,
    criteria: [
      {
        id: 'c7_1',
        label: 'Giá trị văn hoá – lịch sử và niềm tự hào dân tộc',
        keywords: ['truyền thống', 'bản sắc', 'tự hào', 'văn hoá', 'lịch sử'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'Giúp giữ gìn truyền thống, bản sắc văn hoá và khơi dậy niềm tự hào dân tộc.',
      },
      {
        id: 'c7_2',
        label: 'Lợi ích phát triển du lịch, việc làm, thu nhập',
        keywords: ['du lịch', 'du khách', 'việc làm', 'thu nhập', 'kinh tế'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'Thu hút khách du lịch trong và ngoài nước, tạo việc làm và tăng thu nhập cho người dân.',
      },
    ],
    modelAnswer:
      'Việc có nhiều di sản thế giới giúp giữ gìn truyền thống lịch sử, bản sắc văn hoá và mang lại niềm tự hào lớn cho người dân địa phương và cả nước. Đồng thời, các di sản còn thu hút đông đảo khách du lịch trong và ngoài nước, góp phần phát triển kinh tế, tạo việc làm và nâng cao thu nhập cho người dân.',
    step2Hint:
      'Nêu 2 mặt ý nghĩa: giá trị tinh thần (bản sắc văn hoá, niềm tự hào dân tộc) và lợi ích kinh tế (thu hút du lịch, tăng việc làm và thu nhập).',
  }),
  mkEssay({
    id: 'lsdl_b17_de01_q8',
    lessonId: L,
    examId: 'lsdl_b17_de01',
    difficulty: 'nang_cao',
    prompt:
      'Khi đi tham quan một di sản văn hoá (như Phố cổ Hội An, Cố đô Huế hay Thành nhà Hồ), em hãy nêu 2 việc nên làm và 2 việc không nên làm để góp phần giữ gìn di sản.',
    points: 2,
    minWords: 20,
    criteria: [
      {
        id: 'c8_1',
        label: 'Nêu đúng 2 việc nên làm khi tham quan di sản',
        keywords: ['nội quy', 'giữ vệ sinh', 'bỏ rác', 'tuyên truyền', 'giới thiệu', 'trật tự'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Tuân thủ nội quy tham quan; giữ vệ sinh, bỏ rác đúng nơi quy định; tuyên truyền, giới thiệu nét đẹp di sản.',
      },
      {
        id: 'c8_2',
        label: 'Nêu đúng 2 việc không nên làm khi tham quan di sản',
        keywords: ['không viết', 'vẽ bậy', 'không xả rác', 'không phá hoại', 'không chạm', 'không leo'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Không viết, vẽ bậy lên tường di tích; không xả rác bừa bãi; không phá hoại cảnh quan, hiện vật.',
      },
    ],
    modelAnswer:
      'Hai việc nên làm: tuân thủ nghiêm nội quy tham quan, bỏ rác đúng nơi quy định và tích cực giới thiệu nét đẹp di sản với bạn bè. Hai việc không nên làm: không viết, vẽ bậy lên tường di tích và không xả rác bừa bãi hay phá hoại cảnh quan, hiện vật.',
    step2Hint:
      'Chia 2 phần rõ ràng: 2 việc nên làm (tuân thủ nội quy, bỏ rác đúng nơi) và 2 việc không nên làm (không viết vẽ bậy, không xả rác/phá hoại).',
  }),

  // =========================================================================
  // BÀI 17 — BỘ 3 ĐỀ ÔN TẬP: ĐỀ SỐ 02 (25–30 phút, 11 câu, 10,0 điểm)
  // =========================================================================
  mkMatch({
    id: 'lsdl_b17_de02_q1',
    lessonId: L,
    examId: 'lsdl_b17_de02',
    prompt: 'Nối mỗi lễ hội hoặc kiểu nhà ở cột A với đặc điểm phù hợp ở cột B.',
    points: 1,
    pairs: [
      { id: 'p1', leftText: 'Lễ rước cá Ông', rightText: 'Cầu cho trời yên biển lặng, ngư dân may mắn, được mùa tôm cá.' },
      { id: 'p2', leftText: 'Lễ hội Ka-tê', rightText: 'Lễ hội đặc sắc của đồng bào Chăm tưởng nhớ các vị thần.' },
      { id: 'p3', leftText: 'Lễ khao lề thế lính Hoàng Sa', rightText: 'Tri ân Hải đội Hoàng Sa, giáo dục trách nhiệm giữ gìn biển đảo.' },
      { id: 'p4', leftText: 'Nhà rông, nhà dài', rightText: 'Không gian sinh hoạt cộng đồng của một số dân tộc ở cao nguyên.' },
    ],
    rightOrder: ['p4', 'p1', 'p2', 'p3'], // 1-(2), 2-(3), 3-(4), 4-(1)
  }),
  mkMc({
    id: 'lsdl_b17_de02_q2a',
    lessonId: L,
    examId: 'lsdl_b17_de02',
    prompt: 'Lễ hội Ka-tê là lễ hội truyền thống tiêu biểu của đồng bào dân tộc nào?',
    options: ['Đồng bào Thái.', 'Đồng bào Chăm.', 'Đồng bào Mường.', 'Đồng bào Kinh.'],
    correct: 'b',
    explanation: 'Lễ hội Ka-tê là lễ hội đặc sắc của đồng bào Chăm, thường tổ chức khoảng tháng 9–10 hằng năm.',
  }),
  mkMc({
    id: 'lsdl_b17_de02_q2b',
    lessonId: L,
    examId: 'lsdl_b17_de02',
    prompt: 'Lễ rước cá Ông của ngư dân ven biển miền Trung thể hiện điều gì?',
    options: [
      'Niềm vui sau vụ thu hoạch cà phê trên cao nguyên.',
      'Truyền thống đua voi ở buôn làng.',
      'Lòng biết ơn, sự tôn kính cá Ông và cầu mưa thuận gió hoà, được mùa tôm cá.',
      'Phong tục làm nhà sàn mới của người dân miền núi.',
    ],
    correct: 'c',
    explanation: 'Lễ rước cá Ông thể hiện lòng biết ơn đối với cá Ông và cầu trời yên biển lặng, ngư dân bình an, bội thu.',
  }),
  mkMc({
    id: 'lsdl_b17_de02_q3a',
    lessonId: L,
    examId: 'lsdl_b17_de02',
    prompt: 'Vì sao trước đây nhà ở của người dân vùng Bắc Trung Bộ và duyên hải Nam Trung Bộ thường thấp tầng và có mái dốc?',
    options: [
      'Để chống bão lũ, thích ứng với khí hậu khắc nghiệt.',
      'Để tuyết mùa đông dễ rơi xuống đất.',
      'Vì người dân chỉ làm nghề đi biển cả đời.',
      'Vì vùng không có đủ đất bằng phẳng để xây nhà.',
    ],
    correct: 'a',
    explanation: 'Nhà thấp tầng, mái dốc giúp chống chọi với bão lũ và khí hậu khắc nghiệt của miền Trung.',
    imageUrl: IMG_B17_CULTURE,
    imageCaption: 'So sánh nhà truyền thống ven biển mái dốc và nhà sàn cộng đồng ở cao nguyên',
  }),
  mkMc({
    id: 'lsdl_b17_de02_q3b',
    lessonId: L,
    examId: 'lsdl_b17_de02',
    prompt: 'Ngôi nhà dài là không gian sinh hoạt cộng đồng đặc trưng của dân tộc nào?',
    options: ['Người Kinh.', 'Người Chăm.', 'Người Thái.', 'Người Ê Đê.'],
    correct: 'd',
    explanation: 'Mỗi buôn làng có ngôi nhà chung sinh hoạt cộng đồng: nhà rông (Ba Na, Gia Rai…), nhà dài (Ê Đê…).',
  }),
  mkMc({
    id: 'lsdl_b17_de02_q4a',
    lessonId: L,
    examId: 'lsdl_b17_de02',
    prompt: 'Lễ khao lề thế lính Hoàng Sa góp phần giáo dục thế hệ trẻ điều gì?',
    options: [
      'Trách nhiệm giữ gìn, bảo vệ chủ quyền biển đảo quê hương.',
      'Kỹ thuật trồng cây cà phê và hồ tiêu.',
      'Cách làm muối trên các cánh đồng muối ven biển.',
      'Kỹ năng xây dựng các nhà máy thuỷ điện.',
    ],
    correct: 'a',
    explanation: 'Lễ khao lề thế lính Hoàng Sa tri ân Hải đội Hoàng Sa năm xưa và giáo dục ý thức bảo vệ biển đảo.',
  }),
  mkMc({
    id: 'lsdl_b17_de02_q4b',
    lessonId: L,
    examId: 'lsdl_b17_de02',
    prompt: 'Hai dân tộc nào gắn liền với kiến trúc nhà rông truyền thống ở khu vực cao nguyên?',
    options: [
      'Người Kinh và người Hoa.',
      'Người Ba Na và người Gia Rai.',
      'Người Tày và người Nùng.',
      'Người Chăm và người Khơ-me.',
    ],
    correct: 'b',
    explanation: 'Nhà rông là ngôi nhà chung sinh hoạt cộng đồng tiêu biểu của người Ba Na, Gia Rai.',
  }),
  mkTf({
    id: 'lsdl_b17_de02_q5',
    lessonId: L,
    examId: 'lsdl_b17_de02',
    prompt: 'Đúng ghi Đ, sai ghi S vào ô trống.',
    statements: [
      {
        label: 'a',
        text: 'Các lễ hội ở vùng Bắc Trung Bộ và Nam Trung Bộ thường nhằm tôn vinh truyền thống và giá trị văn hoá tốt đẹp.',
        isTrue: true,
        explanation: 'Đúng kiến thức Bài 17 KNTT.',
      },
      {
        label: 'b',
        text: 'Lễ rước cá Ông chỉ được tổ chức ở khu vực cao nguyên xa biển.',
        isTrue: false,
        explanation: 'Lễ rước cá Ông là lễ hội của ngư dân vùng ven biển.',
      },
      {
        label: 'c',
        text: 'Ngày nay, nhà ở của người dân vùng Bắc Trung Bộ và Nam Trung Bộ đã thay đổi theo hướng hiện đại và tiện nghi hơn.',
        isTrue: true,
        explanation: 'Nhà ở hiện nay khang trang, tiện nghi hơn nhưng vẫn thích ứng với khí hậu.',
      },
      {
        label: 'd',
        text: 'Nhà rông và nhà dài là những ngôi nhà riêng nhỏ bé chỉ dành cho một người ở.',
        isTrue: false,
        explanation: 'Đây là ngôi nhà chung, không gian sinh hoạt cộng đồng của cả buôn làng.',
      },
    ],
  }),
  mkEssay({
    id: 'lsdl_b17_de02_q6',
    lessonId: L,
    examId: 'lsdl_b17_de02',
    difficulty: 'van_dung',
    prompt:
      'Kể tên 3 lễ hội tiêu biểu ở vùng Bắc Trung Bộ và Nam Trung Bộ. Với mỗi lễ hội, nêu ngắn gọn 1 ý nghĩa hoặc hoạt động nổi bật.',
    points: 1.5,
    minWords: 18,
    criteria: [
      {
        id: 'c6_1',
        label: 'Kể đúng 3 lễ hội tiêu biểu của vùng',
        keywords: ['rước cá ông', 'ka-tê', 'khao lề thế lính hoàng sa', 'đua voi'],
        minMatches: 3,
        points: 0.75,
        sampleDetail: 'Lễ rước cá Ông; Lễ hội Ka-tê; Lễ khao lề thế lính Hoàng Sa.',
      },
      {
        id: 'c6_2',
        label: 'Nêu đúng ý nghĩa hoặc hoạt động nổi bật tương ứng',
        keywords: ['ngư dân', 'bình an', 'người chăm', 'thần linh', 'tri ân', 'hải đội hoàng sa', 'biển đảo', 'đua thuyền'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'Lễ rước cá Ông (cầu đi biển bình an); Ka-tê (tưởng nhớ thần linh, tổ tiên của người Chăm); Khao lề thế lính Hoàng Sa (tri ân Hải đội Hoàng Sa, bảo vệ biển đảo).',
      },
    ],
    modelAnswer:
      'Ba lễ hội tiêu biểu là: (1) Lễ rước cá Ông của ngư dân ven biển nhằm cầu trời yên biển lặng, đi biển bình an, bội thu tôm cá; (2) Lễ hội Ka-tê của đồng bào Chăm tưởng nhớ thần linh, tổ tiên và cầu ấm no; (3) Lễ khao lề thế lính Hoàng Sa có tế lễ cổ truyền, đua thuyền tứ linh để tri ân Hải đội Hoàng Sa và giáo dục trách nhiệm bảo vệ biển đảo.',
    step2Hint:
      'Kể đủ 3 lễ hội tiêu biểu (Rước cá Ông, Ka-tê, Khao lề thế lính Hoàng Sa) và ghi kèm ý nghĩa/hoạt động của từng lễ hội.',
  }),
  mkEssay({
    id: 'lsdl_b17_de02_q7',
    lessonId: L,
    examId: 'lsdl_b17_de02',
    difficulty: 'van_dung',
    prompt:
      'So sánh nhà ở truyền thống của người dân vùng ven biển miền Trung với nhà ở, nhà sinh hoạt cộng đồng ở khu vực cao nguyên (về kiểu nhà hoặc vai trò).',
    imageUrl: IMG_B17_CULTURE,
    imageCaption: 'Nhà rông, nhà dài ở cao nguyên và nhà thấp tầng mái dốc ở ven biển',
    points: 1.5,
    minWords: 16,
    criteria: [
      {
        id: 'c7_1',
        label: 'Đặc điểm nhà truyền thống vùng ven biển / đồng bằng',
        keywords: ['thấp tầng', 'mái dốc', 'gỗ', 'tre', 'nứa', 'chống bão', 'ven biển'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'Ven biển/đồng bằng trước đây: nhà thấp tầng, mái dốc, làm bằng gỗ, tre, nứa, lá để chống bão lũ.',
      },
      {
        id: 'c7_2',
        label: 'Đặc điểm nhà ở, nhà cộng đồng khu vực cao nguyên',
        keywords: ['nhà sàn', 'nhà rông', 'nhà dài', 'sinh hoạt cộng đồng', 'cao nguyên', 'họp mặt'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'Khu vực cao nguyên: ở nhà sàn; mỗi buôn làng có nhà sinh hoạt cộng đồng (nhà rông, nhà dài) làm nơi họp mặt, sinh hoạt chung.',
      },
    ],
    modelAnswer:
      'Ở vùng ven biển miền Trung trước đây, người dân thường làm nhà thấp tầng, mái dốc bằng gỗ, tre, nứa, lá để chống bão lũ và thoát nước mưa nhanh. Còn ở khu vực cao nguyên, người dân thường sống trong nhà sàn và mỗi buôn làng có ngôi nhà sinh hoạt cộng đồng (nhà rông của người Ba Na, Gia Rai; nhà dài của người Ê Đê) làm nơi họp mặt, tổ chức sinh hoạt chung.',
    step2Hint:
      'So sánh rõ hai vùng: ven biển (nhà thấp tầng, mái dốc chống bão) và cao nguyên (nhà sàn, có nhà rông/nhà dài sinh hoạt cộng đồng).',
  }),
  mkEssay({
    id: 'lsdl_b17_de02_q8',
    lessonId: L,
    examId: 'lsdl_b17_de02',
    difficulty: 'nang_cao',
    prompt:
      'Theo em, vì sao Lễ khao lề thế lính Hoàng Sa lại được gìn giữ qua nhiều thế hệ? Em học được bài học gì từ lễ hội này?',
    points: 2,
    minWords: 18,
    criteria: [
      {
        id: 'c8_1',
        label: 'Giải thích vì sao lễ hội được gìn giữ qua nhiều thế hệ',
        keywords: ['tri ân', 'hải đội hoàng sa', 'chủ quyền', 'biển đảo', 'lịch sử', 'vượt sóng'],
        minMatches: 2,
        points: 1.25,
        sampleDetail: 'Để tri ân Hải đội Hoàng Sa năm xưa đã vượt sóng bảo vệ biển đảo và là cơ sở lịch sử khẳng định chủ quyền biển đảo.',
      },
      {
        id: 'c8_2',
        label: 'Nêu bài học bản thân rút ra',
        keywords: ['biết ơn', 'yêu quê hương', 'yêu nước', 'bảo vệ biển đảo', 'trách nhiệm', 'tự hào'],
        minMatches: 1,
        points: 0.75,
        sampleDetail: 'Biết ơn thế hệ đi trước, yêu quê hương đất nước và có ý thức bảo vệ chủ quyền biển đảo.',
      },
    ],
    modelAnswer:
      'Lễ khao lề thế lính Hoàng Sa được gìn giữ qua nhiều thế hệ để tri ân công lao của Hải đội Hoàng Sa năm xưa đã vượt sóng ra khơi bảo vệ biển đảo, đồng thời là minh chứng lịch sử khẳng định chủ quyền biển đảo của nước ta. Qua lễ hội, em học được bài học về lòng biết ơn các thế hệ cha ông đi trước, thêm yêu quê hương đất nước và có ý thức trách nhiệm giữ gìn biển đảo.',
    step2Hint:
      'Gồm 2 ý: (1) lí do gìn giữ (tri ân Hải đội Hoàng Sa, khẳng định chủ quyền biển đảo); (2) bài học của em (biết ơn, yêu quê hương, ý thức bảo vệ biển đảo).',
  }),

  // =========================================================================
  // BÀI 17 — BỘ 3 ĐỀ ÔN TẬP: ĐỀ SỐ 03 (25–30 phút, 11 câu, 10,0 điểm)
  // =========================================================================
  mkMatch({
    id: 'lsdl_b17_de03_q1',
    lessonId: L,
    examId: 'lsdl_b17_de03',
    prompt: 'Nối mỗi địa danh / khu vực ở cột A với nét văn hoá nổi bật ở cột B.',
    points: 1,
    pairs: [
      { id: 'p1', leftText: 'Thành phố Huế', rightText: 'Quần thể di tích Cố đô Huế, Nhã nhạc cung đình Huế.' },
      { id: 'p2', leftText: 'Tỉnh Thanh Hoá', rightText: 'Thành nhà Hồ – di sản văn hoá vật thể.' },
      { id: 'p3', leftText: 'Vùng ven biển miền Trung', rightText: 'Lễ rước cá Ông, Lễ khao lề thế lính Hoàng Sa.' },
      { id: 'p4', leftText: 'Khu vực cao nguyên', rightText: 'Nhà rông, nhà dài, Cồng chiêng Tây Nguyên.' },
    ],
    rightOrder: ['p4', 'p1', 'p2', 'p3'], // 1-(2), 2-(3), 3-(4), 4-(1)
  }),
  mkMc({
    id: 'lsdl_b17_de03_q2a',
    lessonId: L,
    examId: 'lsdl_b17_de03',
    prompt: 'Hoạt động nào dưới đây thường diễn ra trong Lễ khao lề thế lính Hoàng Sa?',
    options: [
      'Tế lễ cổ truyền và lễ đua thuyền tứ linh.',
      'Lễ hội chọi trâu và hát quan họ.',
      'Chợ nổi trên sông và đờn ca tài tử.',
      'Hội xuân vùng cao và múa khèn.',
    ],
    correct: 'a',
    explanation: 'Lễ khao lề thế lính Hoàng Sa gồm nhiều hoạt động như tế lễ cổ truyền, lễ đua thuyền tứ linh.',
  }),
  mkMc({
    id: 'lsdl_b17_de03_q2b',
    lessonId: L,
    examId: 'lsdl_b17_de03',
    prompt: 'Lễ hội Ka-tê của đồng bào Chăm thường được tổ chức vào khoảng thời gian nào hằng năm?',
    options: [
      'Tháng 1 – 2 dương lịch.',
      'Tháng 4 – 5 dương lịch.',
      'Khoảng tháng 9 – 10 hằng năm.',
      'Tháng 12 hằng năm.',
    ],
    correct: 'c',
    explanation: 'Lễ hội Ka-tê của đồng bào Chăm thường diễn ra vào khoảng tháng 9 – 10 hằng năm.',
  }),
  mkMc({
    id: 'lsdl_b17_de03_q3a',
    lessonId: L,
    examId: 'lsdl_b17_de03',
    prompt: 'Những vật liệu truyền thống nào thường được dùng để làm nhà ở trước đây của người dân vùng Bắc Trung Bộ và Nam Trung Bộ?',
    options: [
      'Sắt thép, kính cường lực và bê tông.',
      'Gỗ, tre, nứa, lá.',
      'Nhựa tái chế và tôn lạnh.',
      'Đá hoa cương và gạch men cao cấp.',
    ],
    correct: 'b',
    explanation: 'Trước đây, nhà ở thường làm bằng vật liệu truyền thống như gỗ, tre, nứa, lá…',
  }),
  mkMc({
    id: 'lsdl_b17_de03_q3b',
    lessonId: L,
    examId: 'lsdl_b17_de03',
    prompt: 'Cặp di sản nào sau đây đều thuộc nhóm di sản văn hoá phi vật thể?',
    options: [
      'Thành nhà Hồ và Phố cổ Hội An.',
      'Vườn quốc gia Phong Nha – Kẻ Bàng và Cố đô Huế.',
      'Mộc bản triều Nguyễn và Thánh địa Mỹ Sơn.',
      'Nhã nhạc cung đình Huế và Dân ca Ví, Dặm.',
    ],
    correct: 'd',
    explanation: 'Nhã nhạc cung đình Huế và Dân ca Ví, Dặm đều là di sản văn hoá phi vật thể.',
  }),
  mkMc({
    id: 'lsdl_b17_de03_q4a',
    lessonId: L,
    examId: 'lsdl_b17_de03',
    prompt: 'Hành động nào sau đây em KHÔNG nên làm khi tham quan di tích lịch sử, văn hoá?',
    options: [
      'Nghe hướng dẫn viên giới thiệu về di tích.',
      'Giữ trật tự, đi nhẹ nói khẽ nơi tôn nghiêm.',
      'Viết, vẽ bậy lên tường di tích và xả rác bừa bãi.',
      'Bỏ rác đúng nơi quy định và bảo vệ cảnh quan.',
    ],
    correct: 'c',
    explanation: 'Viết, vẽ bậy và xả rác bừa bãi làm hư hại di tích, mất mỹ quan và vi phạm nội quy tham quan.',
  }),
  mkMc({
    id: 'lsdl_b17_de03_q4b',
    lessonId: L,
    examId: 'lsdl_b17_de03',
    prompt: 'Điểm nổi bật về nhà ở của người dân vùng Bắc Trung Bộ và Nam Trung Bộ ngày nay là gì?',
    options: [
      'Thay đổi theo hướng hiện đại và tiện nghi hơn.',
      'Chỉ được phép làm bằng tre, nứa, lá.',
      'Hoàn toàn không có mái che.',
      'Tất cả đều chuyển thành nhà nổi trên sông.',
    ],
    correct: 'a',
    explanation: 'Ngày nay, đời sống nâng cao nên nhà ở thay đổi theo hướng hiện đại và tiện nghi hơn.',
  }),
  mkTf({
    id: 'lsdl_b17_de03_q5',
    lessonId: L,
    examId: 'lsdl_b17_de03',
    prompt: 'Đúng ghi Đ, sai ghi S vào ô trống.',
    statements: [
      {
        label: 'a',
        text: 'Vườn quốc gia Phong Nha – Kẻ Bàng là di sản thiên nhiên thế giới nổi tiếng ở vùng.',
        isTrue: true,
        explanation: 'Đúng kiến thức Bài 17 KNTT.',
      },
      {
        label: 'b',
        text: 'Nghệ thuật Bài chòi và Nhã nhạc cung đình Huế đều là di sản văn hoá vật thể.',
        isTrue: false,
        explanation: 'Cả hai đều là di sản văn hoá phi vật thể.',
      },
      {
        label: 'c',
        text: 'Tuyên truyền nét đẹp văn hoá và thực hiện nội quy tham quan giúp giữ gìn di sản.',
        isTrue: true,
        explanation: 'Đúng, đây là những việc nên làm để bảo tồn văn hoá.',
      },
      {
        label: 'd',
        text: 'Lễ hội Ka-tê do ngư dân vùng biển tổ chức để cầu cá Ông bảo vệ tàu thuyền.',
        isTrue: false,
        explanation: 'Lễ hội Ka-tê là của đồng bào Chăm tưởng nhớ các vị thần; cầu cá Ông là Lễ rước cá Ông.',
      },
    ],
  }),
  mkDragDrop({
    id: 'lsdl_b17_de03_q6',
    lessonId: L,
    examId: 'lsdl_b17_de03',
    prompt:
      'Hãy phân loại 6 di sản sau vào đúng 3 nhóm (Di sản thiên nhiên; Di sản văn hoá vật thể; Di sản văn hoá phi vật thể và tư liệu).',
    instruction: 'Kéo thả (hoặc bấm chọn) từng di sản vào đúng nhóm di sản tương ứng.',
    points: 1.5,
    items: [
      { id: 'd_tnh', label: 'Thành nhà Hồ' },
      { id: 'd_pnkb', label: 'Vườn quốc gia Phong Nha – Kẻ Bàng' },
      { id: 'd_ha', label: 'Phố cổ Hội An' },
      { id: 'd_nnh', label: 'Nhã nhạc cung đình Huế' },
      { id: 'd_mbtn', label: 'Mộc bản triều Nguyễn' },
      { id: 'd_vd', label: 'Dân ca Ví, Dặm' },
    ],
    zones: [
      {
        id: 'z_thien_nhien',
        label: 'Di sản thiên nhiên',
        description: 'Cảnh quan tự nhiên nổi bật (1 di sản)',
        acceptedItemIds: ['d_pnkb'],
        pointsPerItem: 0.25,
      },
      {
        id: 'z_vat_the',
        label: 'Di sản văn hoá vật thể',
        description: 'Công trình kiến trúc, di tích lịch sử (2 di sản)',
        acceptedItemIds: ['d_tnh', 'd_ha'],
        pointsPerItem: 0.25,
      },
      {
        id: 'z_phi_vat_the_tu_lieu',
        label: 'Di sản văn hoá phi vật thể và tư liệu',
        description: 'Nghệ thuật trình diễn, âm nhạc dân gian và tư liệu (3 di sản)',
        acceptedItemIds: ['d_nnh', 'd_mbtn', 'd_vd'],
        pointsPerItem: 0.25,
      },
    ],
    step2Hint:
      'Phân biệt: cảnh quan hang động tự nhiên → Di sản thiên nhiên; công trình thành cổ/phố cổ → Vật thể; âm nhạc/dân ca và bản gỗ khắc chữ → Phi vật thể và tư liệu.',
    answerSummary:
      'Di sản thiên nhiên: Vườn quốc gia Phong Nha – Kẻ Bàng (0,25đ); Di sản văn hoá vật thể: Thành nhà Hồ, Phố cổ Hội An (0,5đ); Di sản văn hoá phi vật thể và tư liệu: Nhã nhạc cung đình Huế, Dân ca Ví, Dặm, Mộc bản triều Nguyễn (0,75đ).',
  }),
  mkEssay({
    id: 'lsdl_b17_de03_q7',
    lessonId: L,
    examId: 'lsdl_b17_de03',
    difficulty: 'van_dung',
    prompt:
      'Nêu 3 việc làm cụ thể của bản thân em để góp phần giữ gìn và quảng bá những nét đẹp văn hoá ở vùng Bắc Trung Bộ và Nam Trung Bộ.',
    points: 1.5,
    minWords: 16,
    criteria: [
      {
        id: 'c7_1',
        label: 'Việc làm 1: Tìm hiểu, sưu tầm tranh ảnh / kiến thức về di sản, lễ hội',
        keywords: ['tìm hiểu', 'sưu tầm', 'tranh ảnh', 'học tập', 'đọc sách'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Tìm hiểu, sưu tầm tranh ảnh và kiến thức về di sản, lễ hội của vùng.',
      },
      {
        id: 'c7_2',
        label: 'Việc làm 2: Thực hiện đúng nội quy, giữ vệ sinh khi tham quan',
        keywords: ['nội quy', 'giữ vệ sinh', 'bỏ rác', 'không vẽ bậy', 'bảo vệ di tích'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Thực hiện đúng nội quy, giữ vệ sinh sạch sẽ khi tham quan di tích.',
      },
      {
        id: 'c7_3',
        label: 'Việc làm 3: Chia sẻ, giới thiệu vẻ đẹp văn hoá với bạn bè, người thân',
        keywords: ['chia sẻ', 'giới thiệu', 'quảng bá', 'tuyên truyền', 'bạn bè', 'người thân'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Chia sẻ, giới thiệu vẻ đẹp văn hoá của vùng với bạn bè và người thân.',
      },
    ],
    modelAnswer:
      'Ba việc làm cụ thể của bản thân em là: (1) Chủ động tìm hiểu, sưu tầm tranh ảnh về các di sản và lễ hội của vùng; (2) Thực hiện đúng nội quy, giữ gìn vệ sinh và không vẽ bậy khi đi tham quan di tích; (3) Chia sẻ, giới thiệu những nét đẹp văn hoá quê hương với bạn bè và người thân.',
    step2Hint:
      'Nêu 3 hành động gắn với học sinh lớp 4: tìm hiểu/sưu tầm tranh ảnh, tuân thủ nội quy giữ vệ sinh khi tham quan, và chia sẻ giới thiệu với mọi người.',
  }),
  mkEssay({
    id: 'lsdl_b17_de03_q8',
    lessonId: L,
    examId: 'lsdl_b17_de03',
    difficulty: 'nang_cao',
    prompt:
      'Nếu được chọn một di sản thế giới hoặc một lễ hội ở vùng Bắc Trung Bộ và Nam Trung Bộ để giới thiệu với bạn bè (hoặc làm bộ sưu tập tranh ảnh), em sẽ chọn di sản/lễ hội nào? Viết 3–4 câu giới thiệu hấp dẫn.',
    imageUrl: IMG_B17_CULTURE,
    imageCaption: 'Gợi ý các di sản văn hoá, kiến trúc và lễ hội đặc sắc của vùng',
    points: 2,
    minWords: 22,
    criteria: [
      {
        id: 'c8_1',
        label: 'Chọn đúng 1 di sản/lễ hội thuộc vùng và nêu đặc điểm/ý nghĩa',
        keywords: ['hội an', 'mỹ sơn', 'cố đô huế', 'thành nhà hồ', 'phong nha', 'nhã nhạc', 'mộc bản', 'cồng chiêng', 'ví, dặm', 'bài chòi', 'ka-tê', 'rước cá ông', 'hoàng sa'],
        minMatches: 1,
        points: 1.25,
        sampleDetail: 'Chọn đúng 1 di sản hoặc lễ hội thuộc vùng và nêu đúng tối thiểu 2 thông tin về đặc điểm hoặc ý nghĩa.',
      },
      {
        id: 'c8_2',
        label: 'Lời giới thiệu 3–4 câu sinh động, thể hiện niềm tự hào và mong muốn giữ gìn',
        keywords: ['tự hào', 'giữ gìn', 'bảo tồn', 'vẻ đẹp', 'quê hương', 'truyền thống', 'độc đáo', 'nổi tiếng'],
        minMatches: 1,
        points: 0.75,
        sampleDetail: 'Lời giới thiệu 3–4 câu sinh động, thể hiện sự tự hào và mong muốn giữ gìn văn hoá quê hương.',
      },
    ],
    modelAnswer:
      'Em chọn giới thiệu Phố cổ Hội An — Di sản văn hoá thế giới nổi tiếng ở thành phố Đà Nẵng. Nơi đây hấp dẫn với những ngôi nhà cổ tường vàng mái ngói rêu phong, Chùa Cầu cổ kính và ánh đèn lồng lung linh mỗi buổi tối. Phố cổ Hội An lưu giữ dấu ấn lịch sử giao thương sầm uất của cha ông ngày xưa. Em rất tự hào về di sản quê hương và mong muốn mọi người cùng chung tay giữ gìn vẻ đẹp cổ kính này.',
    step2Hint:
      'Chọn 1 di sản hoặc lễ hội em yêu thích trong Bài 17, viết 3–4 câu nêu tên, đặc điểm/ý nghĩa nổi bật và bày tỏ niềm tự hào, ý thức giữ gìn.',
  }),
];
