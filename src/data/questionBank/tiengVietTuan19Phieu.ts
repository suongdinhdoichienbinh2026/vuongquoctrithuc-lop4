import { Question } from '../../types/curriculum';

// =========================================================================
// NGỮ LIỆU ĐỌC HIỂU — BỘ PHIẾU LUYỆN TẬP MỞ RỘNG – NÂNG CAO TUẦN 19
// Chủ điểm: Sống để yêu thương (5 phiếu: Thứ Hai – Thứ Sáu)
// =========================================================================

const PASSAGE_T19_T2_B1 = `NGỮ LIỆU ĐỌC HIỂU (Tuần 19 · Thứ Hai)
“Bà vừa vớt bánh chưng vừa nướng chả trên đống than đỏ rực. Mẹ bận gói giò tai – món khoái khẩu của bố. Chị hái những nắm mùi già đun một nồi nước tắm tất niên thật to. Sóc quanh quẩn dọn dẹp, thỉnh thoảng lại chạy ra đảo giúp mẹ mẻ mứt gừng, mứt bí. Bố từ đơn vị về mang theo một cành đào. Cành đào nhỏ thôi nhưng chứa đựng cả mùa xuân của núi rừng Tây Bắc.”
(Theo Vũ Thị Huyền Trang)`;

const PASSAGE_T19_T4_MAI = `CÂU CHUYỆN VỀ BÉ MAI VÀ ÔNG TẤN (Tuần 19 · Thứ Tư)
“Mai không hay biết thế giới ngoài kia đang xôn xao nghĩ về mình. Mai chỉ nghĩ về mấy người bạn trong thế giới lặng im của riêng nó. Nhưng sáng nay, cánh cam biến mất rồi. Mai ngơ ngác nhìn quanh. Đôi mắt long lanh như hai giọt nước biến thành ngọn đèn soi trên từng lớp đất nâu, lướt trên từng nhánh cỏ, len trong từng bụi rậm. Và một ngày dài hơn nỗi đợi chờ và hi vọng, Mai không thể gặp lại con cánh cam một lần nữa...
Thêm một buổi sáng, Mai thức dậy và nhận ra rằng con chuồn chuồn kim cũng biến mất. Nó đã đi đâu? Cô bé lại rong ruổi cả buổi trưa để tìm kiếm. Nhưng con chuồn chuồn kim chẳng ở đâu xa, nó nằm ngay trên mặt ao mặc cho gió đưa đẩy. Không chút chần chừ, Mai lội xuống ao mặc cho mình đang chìm dần xuống nước...
Mai tỉnh giấc sau giấc ngủ từ chiều qua đến sáng hôm nay. Ông Tấn đứng bên giường Mai tự khi nào. Cô bé nhìn bố trong giây lát rồi đưa mắt nhìn ra phía cửa sổ.
– Chuồn chuồn kim chết rồi bố ạ!
Câu nói tựa hồ như giọt nước vừa tan vào lòng ông. Chưa bao giờ ông thấy đôi mắt con buồn đến thế!
– Bố đưa con ra vườn, được không bố?
Mai lấy sức ngồi dậy rồi nắm lấy bàn tay thô ráp đang run run của ông. Lần đầu tiên trong cuộc đời, ông Tấn biết mình có thể chậm rãi và khẽ khàng trong những bước đi. Khoảng cách từ nhà đến góc vườn trở thành một cuộc hành trình xa tắp.
Thế giới như sống dậy trước mắt ông. Mấy con bướm trắng dập dờn bay lượn. Con ếch cốm thích thú nhảy nhót. Con dế chui ra hân hoan, mừng rỡ. Ông quay sang nhìn cô con gái đang mỉm cười với chúng. Một nụ cười trong veo như giọt nắng đầu tiên của ngày mới.
Và ông hiểu ra, đánh cắp con cánh cam hay con chuồn chuồn kim không phải cách để ông kéo con về thế giới có ông ở đó. Ông sẽ bước vào thế giới của con – ở bất cứ nơi đâu, chỉ cần con luôn mỉm cười, đó mới là thế giới bình yên nhất!”
(Dương Hằng – Tập làm văn 4)`;

const PASSAGE_T19_T5_B3_BLANK = `ĐOẠN VĂN CẦN ĐIỀN TỪ (Tuần 19 · Thứ Năm · Bài 3)
Kho từ cho sẵn: tết tóc, hướng dẫn, dạy dỗ, cảm động, thủ thỉ, yêu mẹ, mạnh khoẻ, vô cùng, một tấm thiệp

Trong gia đình, mẹ là người mà em (1) ............... yêu quý. Mẹ đã bảo ban, chăm sóc, (2) ............... em khôn lớn. Hằng ngày, mẹ thức dậy sớm, chuẩn bị đồ ăn sáng cho cả nhà. Em bé nhất nhà nên em được mẹ nấu riêng món ăn mà em thích. Sau đó, mẹ (3) ............... cho em rồi mới đưa em đi học. Buổi tối, mẹ (4) ..............., trò chuyện cùng em và hỏi han em về ngày học tập của em ở trường. Em thích nhất là những ngày nghỉ, em được ở bên cạnh mẹ cả ngày. Mẹ (5) ............... em làm một số việc nhà. Tuần trước, nhân ngày sinh nhật của mẹ, em đã làm tặng mẹ (6) ............... Trên tấm thiệp ấy, em ghi lời chúc cùng những tình cảm của em dành cho mẹ. Nhận tấm thiệp, mẹ (7) ............... lắm. Mẹ nói rằng mẹ sẽ để tấm thiệp ấy ở đầu giường, mỗi ngày mẹ sẽ đọc nó trước khi ngủ. Em (8) ............... hơn bất kì điều gì trên thế gian này. Em mong mẹ luôn vui vẻ và (9) ............... để em được ở bên mẹ mãi mãi.`;

const PASSAGE_T19_T5_B3_FULL = `ĐOẠN VĂN HOÀN CHỈNH (Tuần 19 · Thứ Năm · Bài 3)
(1) Trong gia đình, mẹ là người mà em vô cùng yêu quý. (2) Mẹ đã bảo ban, chăm sóc, dạy dỗ em khôn lớn. (3) Hằng ngày, mẹ thức dậy sớm, chuẩn bị đồ ăn sáng cho cả nhà. (4) Em bé nhất nhà nên em được mẹ nấu riêng món ăn mà em thích. (5) Sau đó, mẹ tết tóc cho em rồi mới đưa em đi học. (6) Buổi tối, mẹ thủ thỉ, trò chuyện cùng em và hỏi han em về ngày học tập của em ở trường. (7) Em thích nhất là những ngày nghỉ, em được ở bên cạnh mẹ cả ngày. (8) Mẹ hướng dẫn em làm một số việc nhà. (9) Tuần trước, nhân ngày sinh nhật của mẹ, em đã làm tặng mẹ một tấm thiệp. (10) Trên tấm thiệp ấy, em ghi lời chúc cùng những tình cảm của em dành cho mẹ. (11) Nhận tấm thiệp, mẹ cảm động lắm. (12) Mẹ nói rằng mẹ sẽ để tấm thiệp ấy ở đầu giường, mỗi ngày mẹ sẽ đọc nó trước khi ngủ. (13) Em yêu mẹ hơn bất kì điều gì trên thế gian này. (14) Em mong mẹ luôn vui vẻ và mạnh khoẻ để em được ở bên mẹ mãi mãi.`;

const PASSAGE_T19_T6_SUTU = `TRÍCH ĐOẠN TRUYỆN NGỤ NGÔN “SƯ TỬ VÀ CHUỘT NHẮT” (La Fontaine)
“Vài ngày sau, sư tử rơi vào bẫy của những người thợ săn. Dù có cố gắng vùng vẫy thế nào nó cũng không thể làm rách chiếc lưới. Chú chuột nhỏ được tha mạng lần trước vô tình đi ngang qua đó. Nghe thấy tiếng gào thét tuyệt vọng của sư tử, nó vội chạy tới xem chuyện gì xảy ra.
Ngay khi nhìn thấy sư tử đang gặp nguy hiểm, chuột nhỏ không ngần ngại nhảy lên chiếc lưới và bắt đầu dùng những chiếc răng sắc nhọn của mình để cắn mắt lưới. Một lúc sau, cuối cùng nó cũng mở được một lỗ hổng đủ to cho sư tử thoát ra ngoài. Qua cơn hiểm nguy, chúa tể rừng xanh quay sang cảm ơn vị cứu tinh nhỏ bé:
“Ngươi đã tới giải cứu khi ta cần giúp đỡ. Hãy tha thứ cho sự kiêu căng của ta lúc trước.”
Chuột nhỏ đáp lời:
“Vì ngài đã tha mạng cho tôi nên bất cứ khi nào ngài gặp hiểm nguy, hãy gầm lên thật to và tôi sẽ lập tức tới ngay!”
Sau đó, sư tử và chuột cùng hứa sẽ luôn giúp đỡ nhau và kể từ đó, chúng trở thành đôi bạn thân.”`;

export const TIENG_VIET_TUAN19_PHIEU_QUESTIONS: Question[] = [
  // =========================================================================
  // TUẦN 19 · THỨ HAI (tv_hk2_t19_t2)
  // =========================================================================
  {
    id: 'tv_t19_t2_b1a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan19',
    lessonId: 'tv_hk2_t19_t2',
    examIds: [],
    type: 'multiple_choice',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T19_T2_B1,
    prompt: 'Đoạn văn trên có mấy câu? Khoanh vào đáp án đúng:',
    points: 1,
    options: [
      { id: 'A', text: '4 câu' },
      { id: 'B', text: '5 câu' },
      { id: 'C', text: '6 câu' },
      { id: 'D', text: '7 câu' },
    ],
    correctOptionId: 'C',
    explanation:
      'Đoạn văn gồm 6 câu: (1) Bà vừa vớt bánh chưng... đỏ rực. (2) Mẹ bận gói giò tai... của bố. (3) Chị hái những nắm mùi già... thật to. (4) Sóc quanh quẩn dọn dẹp... mứt bí. (5) Bố từ đơn vị về... cành đào. (6) Cành đào nhỏ thôi... Tây Bắc.',
    hints: {
      step1: 'Đếm số dấu chấm kết thúc câu trong toàn bộ đoạn văn của Vũ Thị Huyền Trang.',
      step2: 'Mỗi câu hoàn chỉnh bắt đầu bằng chữ cái viết hoa và kết thúc bằng một dấu ngắt câu (ở đoạn này là dấu chấm).',
      step3: 'Đếm đủ từ câu “Bà vừa vớt bánh chưng...” đến câu “Cành đào nhỏ thôi...” ta có 6 câu. Đáp án đúng là C.',
    },
    rubricGuide: 'Chọn đúng đáp án C (6 câu).',
  },
  {
    id: 'tv_t19_t2_b1bc',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan19',
    lessonId: 'tv_hk2_t19_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T19_T2_B1,
    prompt: `Dựa vào đoạn văn trên, em hãy trả lời hai câu hỏi sau:
a) Dấu hiệu nào giúp em nhận biết chính xác số câu của đoạn văn trên?
b) Theo em, vì sao tác giả viết: “Cành đào nhỏ thôi nhưng chứa đựng cả mùa xuân của núi rừng Tây Bắc”?`,
    points: 2,
    minWords: 20,
    placeholder: 'Viết câu trả lời rõ ràng cho từng ý a) và b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Nêu được dấu hiệu nhận biết câu (viết hoa chữ cái đầu, kết thúc bằng dấu chấm)',
        keywords: ['viết hoa', 'chữ cái đầu', 'dấu chấm', 'kết thúc'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Mỗi câu bắt đầu bằng chữ cái viết hoa và kết thúc bằng dấu chấm (.).',
      },
      {
        id: 'c2',
        label: 'Ý b) Giải thích được ý nghĩa cành đào (món quà từ đơn vị/Tây Bắc, tình cảm gia đình, không khí Tết sum vầy)',
        keywords: ['món quà', 'đơn vị', 'tây bắc', 'gia đình', 'ấm áp', 'sum vầy', 'tết', 'yêu thương', 'biên giới'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Cành đào tuy nhỏ nhưng là món quà bố mang từ đơn vị biên giới/miền núi xa xôi về, tượng trưng cho tình cảm gia đình ấm áp và không khí Tết sum vầy nơi núi rừng Tây Bắc.',
      },
    ],
    modelAnswer: `a) Dấu hiệu giúp em nhận biết chính xác số câu là mỗi câu đều bắt đầu bằng chữ cái viết hoa và kết thúc bằng dấu chấm (.).
b) Tác giả viết như vậy vì cành đào tuy nhỏ nhưng là món quà bố mang từ đơn vị biên giới xa xôi về, tượng trưng cho tình cảm gia đình ấm áp và mang trọn không khí Tết sum vầy của núi rừng Tây Bắc về ngôi nhà thân yêu.`,
    hints: {
      step1: 'Đọc lại hai câu hỏi: ý a hỏi về dấu hiệu hình thức của câu; ý b hỏi về ý nghĩa sâu sắc của hình ảnh cành đào bố mang về.',
      step2: 'Về hình thức: đầu câu viết hoa, cuối câu có dấu chấm. Về nội dung: nghĩ xem bố đi công tác ở đâu và cành đào mang theo tình cảm gì.',
      step3: 'Ý a: Mỗi câu bắt đầu bằng chữ cái viết hoa và kết thúc bằng dấu chấm. Ý b: Cành đào là món quà từ đơn vị xa xôi, chứa đựng tình cảm gia đình ấm áp và không khí Tết sum vầy nơi núi rừng Tây Bắc.',
    },
    rubricGuide: 'Nêu đủ dấu hiệu nhận biết câu (1đ) và giải thích hợp lí ý nghĩa cành đào (1đ).',
  },
  {
    id: 'tv_t19_t2_b2a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan19',
    lessonId: 'tv_hk2_t19_t2',
    examIds: [],
    type: 'multi_part_choice',
    difficulty: 'co_ban',
    prompt:
      'Xét các dòng sau đây (đã lược bỏ một số dấu câu) và xác định dòng nào là câu hoàn chỉnh, dòng nào chưa phải là câu:',
    trueLabel: 'Câu hoàn chỉnh',
    falseLabel: 'Chưa phải là câu',
    points: 3.5,
    statements: [
      {
        id: 's_a',
        label: 'a.',
        text: 'chăm sóc con',
        isTrue: false,
        points: 0.5,
        explanation: '“chăm sóc con” mới là cụm động từ, thiếu chủ ngữ và dấu kết thúc câu nên chưa phải là câu.',
      },
      {
        id: 's_b',
        label: 'b.',
        text: 'Mẹ chăm sóc con.',
        isTrue: true,
        points: 0.5,
        explanation: 'Diễn đạt một ý trọn vẹn (Ai? Làm gì?), viết hoa chữ cái đầu và có dấu chấm cuối câu.',
      },
      {
        id: 's_c',
        label: 'c.',
        text: 'Người con rất cảm động.',
        isTrue: true,
        points: 0.5,
        explanation: 'Có đủ Chủ ngữ – Vị ngữ, diễn đạt ý trọn vẹn, viết hoa đầu câu và kết thúc bằng dấu chấm.',
      },
      {
        id: 's_d',
        label: 'd.',
        text: 'Con có mệt lắm không?',
        isTrue: true,
        points: 0.5,
        explanation: 'Câu hỏi hoàn chỉnh, diễn đạt trọn vẹn ý hỏi, có chữ cái đầu viết hoa và dấu chấm hỏi.',
      },
      {
        id: 's_e',
        label: 'e.',
        text: 'Mẹ con',
        isTrue: false,
        points: 0.5,
        explanation: '“Mẹ con” mới là cụm danh từ, chưa nêu hoạt động hay đặc điểm và thiếu dấu kết thúc câu.',
      },
      {
        id: 's_g',
        label: 'g.',
        text: 'đang bị sốt',
        isTrue: false,
        points: 0.5,
        explanation: '“đang bị sốt” mới là cụm từ nêu trạng thái, thiếu chủ ngữ, không viết hoa và không có dấu kết thúc câu.',
      },
      {
        id: 's_h',
        label: 'h.',
        text: 'Con cảm ơn mẹ ạ.',
        isTrue: true,
        points: 0.5,
        explanation: 'Diễn đạt lời cảm ơn trọn vẹn, có đủ thành phần câu, viết hoa đầu câu và có dấu chấm.',
      },
    ],
    hints: {
      step1: 'Một câu hoàn chỉnh phải diễn đạt một ý trọn vẹn, đầu câu viết hoa và cuối câu có dấu ngắt câu (., ?, !).',
      step2: 'Kiểm tra từng dòng xem có đủ chủ thể và hoạt động/trạng thái, có dấu câu kết thúc chưa.',
      step3: 'Các dòng là câu hoàn chỉnh: b, c, d, h. Các dòng chưa phải là câu: a, e, g.',
    },
    rubricGuide: 'Xác định đúng 7 dòng: câu hoàn chỉnh (b, c, d, h); chưa phải là câu (a, e, g).',
  },
  {
    id: 'tv_t19_t2_b2b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan19',
    lessonId: 'tv_hk2_t19_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: `XÉT 3 DÒNG SAU ĐÂY (CHƯA PHẢI LÀ CÂU HOÀN CHỈNH):
• chăm sóc con
• Mẹ con
• đang bị sốt`,
    prompt:
      'Quan sát 3 dòng ở khung trên và giải thích: Vì sao chúng chưa phải là câu hoàn chỉnh?',
    points: 1,
    minWords: 10,
    placeholder:
      'Gợi ý: Các dòng này mới chỉ là cụm từ, còn thiếu điều gì về ý nghĩa (thành phần chính) và hình thức (dấu kết thúc câu)?...',
    criteria: [
      {
        id: 'c1',
        label: 'Chỉ ra được 3 dòng trên mới chỉ là cụm từ, chưa diễn đạt ý trọn vẹn',
        keywords: ['cụm từ', 'trọn vẹn', 'chưa diễn đạt', 'chưa đủ ý'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Cả 3 dòng (“chăm sóc con”, “Mẹ con”, “đang bị sốt”) mới chỉ là cụm từ, chưa diễn đạt một ý trọn vẹn.',
      },
      {
        id: 'c2',
        label: 'Nêu được thiếu thành phần chính (chủ ngữ/vị ngữ) hoặc thiếu dấu kết thúc câu',
        keywords: ['thành phần', 'chủ ngữ', 'vị ngữ', 'dấu', 'kết thúc'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Thiếu thành phần chính của câu (chủ ngữ hoặc vị ngữ) và thiếu dấu kết thúc câu.',
      },
    ],
    modelAnswer:
      'Cả 3 dòng (“chăm sóc con”, “Mẹ con”, “đang bị sốt”) chưa phải là câu vì chúng mới chỉ là cụm từ, chưa diễn đạt một ý trọn vẹn (thiếu thành phần chính là chủ ngữ hoặc vị ngữ) và thiếu dấu kết thúc câu.',
    hints: {
      step1: 'Nhớ lại hai dấu hiệu quan trọng của một câu hoàn chỉnh: nội dung (ý trọn vẹn) và hình thức (viết hoa, dấu kết thúc câu).',
      step2: 'So sánh “chăm sóc con”, “Mẹ con”, “đang bị sốt” với “Mẹ chăm sóc con.”.',
      step3: 'Cả 3 dòng trên mới chỉ là cụm từ, chưa diễn đạt ý trọn vẹn (thiếu thành phần chính) và chưa có dấu kết thúc câu.',
    },
    rubricGuide: 'Nêu đúng 2 ý: chỉ là cụm từ chưa trọn vẹn ý (0,5đ) và thiếu thành phần chính/dấu kết thúc câu (0,5đ).',
  },
  {
    id: 'tv_t19_t2_b3a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan19',
    lessonId: 'tv_hk2_t19_t2',
    examIds: [],
    type: 'sentence_order',
    difficulty: 'co_ban',
    prompt: 'Sắp xếp các từ ngữ và dấu câu sau thành câu hoàn chỉnh:',
    instruction: 'Bấm lần lượt từng thẻ từ và dấu câu theo thứ tự đúng để ghép thành câu.',
    words: ['muốn', 'cô giáo', '.', 'Em', 'trở thành'],
    correctSentence: 'Em muốn trở thành cô giáo.',
    translationHint: 'Kiểu câu: Câu kể (kết thúc bằng dấu chấm).',
    points: 1,
    hints: {
      step1: 'Tìm từ viết hoa để đặt ở đầu câu (“Em”) và dấu chấm đặt ở cuối câu.',
      step2: 'Ghép theo cấu trúc: Ai + muốn + làm gì/trở thành ai.',
      step3: 'Câu hoàn chỉnh: Em muốn trở thành cô giáo. (Câu kể).',
    },
    rubricGuide: 'Sắp xếp đúng thành câu: “Em muốn trở thành cô giáo.”',
  },
  {
    id: 'tv_t19_t2_b3b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan19',
    lessonId: 'tv_hk2_t19_t2',
    examIds: [],
    type: 'sentence_order',
    difficulty: 'co_ban',
    prompt: 'Sắp xếp các từ ngữ và dấu câu sau thành câu hoàn chỉnh:',
    instruction: 'Bấm lần lượt từng thẻ từ và dấu câu theo thứ tự đúng để ghép thành câu.',
    words: ['quá', 'Chị ấy', 'mọi người', 'chu đáo', '!', 'chăm sóc'],
    correctSentence: 'Chị ấy chăm sóc mọi người chu đáo quá!',
    translationHint: 'Kiểu câu: Câu cảm (bộc lộ sự khen ngợi, kết thúc bằng dấu chấm than).',
    points: 1,
    hints: {
      step1: 'Tìm cụm từ viết hoa đứng đầu câu (“Chị ấy”) và từ cảm thán “quá” cùng dấu chấm than “!” ở cuối câu.',
      step2: 'Xác định hoạt động: chăm sóc mọi người → mức độ: chu đáo quá!',
      step3: 'Câu hoàn chỉnh: Chị ấy chăm sóc mọi người chu đáo quá! (Câu cảm).',
    },
    rubricGuide: 'Sắp xếp đúng thành câu: “Chị ấy chăm sóc mọi người chu đáo quá!”',
  },
  {
    id: 'tv_t19_t2_b3c',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan19',
    lessonId: 'tv_hk2_t19_t2',
    examIds: [],
    type: 'sentence_order',
    difficulty: 'van_dung',
    prompt: 'Sắp xếp các từ ngữ và dấu câu sau thành câu hoàn chỉnh:',
    instruction: 'Bấm lần lượt từng thẻ từ và dấu câu theo thứ tự đúng để ghép thành câu.',
    words: ['mượn bút', 'nhé', 'Cậu', 'cho tớ', '?'],
    correctSentence: 'Cậu cho tớ mượn bút nhé?',
    translationHint: 'Kiểu câu: Câu hỏi (dùng với ý đề nghị lịch sự, kết thúc bằng dấu chấm hỏi).',
    points: 1,
    hints: {
      step1: 'Tìm từ viết hoa đầu câu (“Cậu”) và từ tình thái “nhé” cùng dấu chấm hỏi “?” ở cuối câu.',
      step2: 'Ghép lời đề nghị lịch sự giữa hai người bạn: Cậu + cho tớ + mượn bút + nhé?',
      step3: 'Câu hoàn chỉnh: Cậu cho tớ mượn bút nhé? (Câu hỏi dùng với ý đề nghị lịch sự).',
    },
    rubricGuide: 'Sắp xếp đúng thành câu: “Cậu cho tớ mượn bút nhé?”',
  },
  {
    id: 'tv_t19_t2_b3d',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan19',
    lessonId: 'tv_hk2_t19_t2',
    examIds: [],
    type: 'sentence_order',
    difficulty: 'van_dung',
    prompt: 'Sắp xếp các từ ngữ và dấu câu sau thành câu hoàn chỉnh:',
    instruction: 'Bấm lần lượt từng thẻ từ và dấu câu theo thứ tự đúng để ghép thành câu.',
    words: ['mà', 'thế này', '?', 'Bác', 'tất tả', 'đi đâu'],
    correctSentence: 'Bác đi đâu mà tất tả thế này?',
    translationHint: 'Kiểu câu: Câu hỏi (có từ nghi vấn “đâu” và kết thúc bằng dấu chấm hỏi).',
    points: 1,
    hints: {
      step1: 'Tìm từ viết hoa đứng đầu câu (“Bác”) và dấu chấm hỏi “?” đặt ở cuối câu.',
      step2: 'Ghép các vế theo quan hệ hỏi tự nhiên: Bác + đi đâu + mà + tất tả + thế này?',
      step3: 'Câu hoàn chỉnh: Bác đi đâu mà tất tả thế này? (Câu hỏi).',
    },
    rubricGuide: 'Sắp xếp đúng thành câu: “Bác đi đâu mà tất tả thế này?”',
  },
  {
    id: 'tv_t19_t2_b3_kieu',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan19',
    lessonId: 'tv_hk2_t19_t2',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'van_dung',
    prompt:
      'Xác định kiểu câu (Câu kể, Câu hỏi, Câu khiến hay Câu cảm) cho mỗi câu sau:',
    expression: '',
    points: 2,
    steps: [
      {
        id: 'k1',
        label: 'a) Em muốn trở thành cô giáo.',
        placeholder: 'Ví dụ: Câu kể',
        acceptedAnswers: ['Câu kể', 'kể'],
        displayAnswer: 'Câu kể',
        points: 0.5,
      },
      {
        id: 'k2',
        label: 'b) Chị ấy chăm sóc mọi người chu đáo quá!',
        placeholder: 'Ví dụ: Câu cảm',
        acceptedAnswers: ['Câu cảm', 'cảm', 'Câu cảm thán'],
        displayAnswer: 'Câu cảm',
        points: 0.5,
      },
      {
        id: 'k3',
        label: 'c) Cậu cho tớ mượn bút nhé?',
        placeholder: 'Ví dụ: Câu hỏi',
        acceptedAnswers: ['Câu hỏi', 'hỏi', 'Câu hỏi (đề nghị lịch sự)', 'Câu hỏi dùng với ý đề nghị lịch sự'],
        displayAnswer: 'Câu hỏi (dùng với ý đề nghị lịch sự)',
        points: 0.5,
      },
      {
        id: 'k4',
        label: 'd) Bác đi đâu mà tất tả thế này?',
        placeholder: 'Ví dụ: Câu hỏi',
        acceptedAnswers: ['Câu hỏi', 'hỏi'],
        displayAnswer: 'Câu hỏi',
        points: 0.5,
      },
    ],
    hints: {
      step1: 'Quan sát dấu kết thúc câu (., !, ?) và các từ ngữ đặc trưng (quá, nhé, đâu).',
      step2: 'Câu kết thúc bằng dấu chấm thường là câu kể; câu có “quá” + “!” là câu cảm; câu kết thúc bằng “?” là câu hỏi.',
      step3: 'Đáp án: a) Câu kể; b) Câu cảm; c) Câu hỏi (dùng với ý đề nghị lịch sự); d) Câu hỏi.',
    },
    rubricGuide: 'Xác định chính xác kiểu câu cho cả 4 câu (mỗi câu đúng 0,5 điểm).',
  },

  // =========================================================================
  // TUẦN 19 · THỨ BA (tv_hk2_t19_t3)
  // =========================================================================
  {
    id: 'tv_t19_t3_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan19',
    lessonId: 'tv_hk2_t19_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: `ĐOẠN VĂN VIẾT LIỀN CẦN TÁCH CÂU:
“Em luôn được ở trong vòng tay chăm sóc, yêu thương của mẹ mẹ lo cho em từng li từng tí lúc nào mẹ cũng lo em không được no, không được mát, không được ấm em lớn rồi mà mỗi bữa ăn mẹ vẫn ngồi gắp thức ăn, trông cho em ăn được sang bát thứ hai, mẹ mới xới cơm cho mình.”`,
    prompt:
      'Tách đoạn văn viết liền trong khung thành 4 câu hoàn chỉnh, viết hoa chữ cái đầu câu và điền dấu kết thúc câu thích hợp:',
    points: 2,
    minWords: 45,
    placeholder: 'Chép lại đoạn văn sau khi đã ngắt thành 4 câu hoàn chỉnh, viết hoa đầu câu và đặt dấu chấm đúng vị trí...',
    criteria: [
      {
        id: 'c1',
        label: 'Tách đúng câu 1: “Em luôn được ở trong vòng tay chăm sóc, yêu thương của mẹ.”',
        keywords: ['yêu thương của mẹ'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Em luôn được ở trong vòng tay chăm sóc, yêu thương của mẹ.',
      },
      {
        id: 'c2',
        label: 'Tách đúng câu 2: “Mẹ lo cho em từng li từng tí.”',
        keywords: ['mẹ lo cho em từng li từng tí'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Mẹ lo cho em từng li từng tí.',
      },
      {
        id: 'c3',
        label: 'Tách đúng câu 3: “Lúc nào mẹ cũng lo em không được no, không được mát, không được ấm.”',
        keywords: ['lúc nào mẹ cũng lo', 'không được ấm'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Lúc nào mẹ cũng lo em không được no, không được mát, không được ấm.',
      },
      {
        id: 'c4',
        label: 'Tách đúng câu 4: “Em lớn rồi mà mỗi bữa ăn mẹ vẫn ngồi gắp thức ăn, trông cho em ăn được sang bát thứ hai, mẹ mới xới cơm cho mình.”',
        keywords: ['em lớn rồi', 'bát thứ hai', 'xới cơm cho mình'],
        minMatches: 2,
        points: 0.5,
        sampleDetail:
          'Em lớn rồi mà mỗi bữa ăn mẹ vẫn ngồi gắp thức ăn, trông cho em ăn được sang bát thứ hai, mẹ mới xới cơm cho mình.',
      },
    ],
    modelAnswer: `Em luôn được ở trong vòng tay chăm sóc, yêu thương của mẹ. Mẹ lo cho em từng li từng tí. Lúc nào mẹ cũng lo em không được no, không được mát, không được ấm. Em lớn rồi mà mỗi bữa ăn mẹ vẫn ngồi gắp thức ăn, trông cho em ăn được sang bát thứ hai, mẹ mới xới cơm cho mình.`,
    hints: {
      step1: 'Đọc thầm đoạn văn và lắng nghe chỗ ngắt nghỉ tự nhiên sau mỗi ý trọn vẹn.',
      step2: 'Tìm 4 ranh giới ý: (1) ...của mẹ / (2) Mẹ lo... từng tí / (3) Lúc nào... không được ấm / (4) Em lớn rồi... cho mình.',
      step3: 'Đặt dấu chấm (.) sau “của mẹ”, “từng tí”, “không được ấm”, “cho mình” và viết hoa chữ cái đầu của các từ “Mẹ”, “Lúc”, “Em”.',
    },
    rubricGuide: 'Ngắt đúng 4 câu hoàn chỉnh, viết hoa chữ cái đầu câu và đặt đúng 4 dấu chấm (mỗi câu 0,5 điểm).',
  },
  {
    id: 'tv_t19_t3_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan19',
    lessonId: 'tv_hk2_t19_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Đặt cặp câu linh hoạt theo yêu cầu sau:
a) Đặt một câu có cụm từ “Thủ đô của nước ta” đứng đầu câu và một câu có cụm từ “Thủ đô của nước ta” đứng cuối câu.
b) Đặt một câu có cụm từ “Cánh đồng làng” đứng đầu câu và một câu có cụm từ “cánh đồng làng” đứng cuối câu.`,
    points: 2,
    minWords: 20,
    placeholder: 'Viết đủ 2 câu cho mỗi phần a) và b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Đặt câu có cụm từ “Thủ đô của nước ta” đúng ngữ pháp (đầu câu & cuối câu)',
        keywords: ['thủ đô của nước ta', 'hà nội'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'Thủ đô của nước ta là Hà Nội. / Hà Nội là thủ đô của nước ta.',
      },
      {
        id: 'c2',
        label: 'Ý b) Đặt câu có cụm từ “Cánh đồng làng” đúng ngữ pháp (đầu câu & cuối câu)',
        keywords: ['cánh đồng làng'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'Cánh đồng làng rộng mênh mông. / Em rất yêu cánh đồng làng.',
      },
    ],
    modelAnswer: `a) Thủ đô của nước ta là Hà Nội. / Hà Nội là thủ đô của nước ta.
b) Cánh đồng làng rộng mênh mông. / Em rất yêu cánh đồng làng.`,
    hints: {
      step1: 'Mỗi ý cần viết 2 câu: câu 1 đặt cụm từ ở vị trí đầu câu (làm Chủ ngữ), câu 2 đặt cụm từ ở vị trí cuối câu (nằm trong Vị ngữ).',
      step2: 'Chú ý quy tắc viết hoa đầu câu và dấu chấm kết thúc câu.',
      step3: 'Gợi ý: a) “Thủ đô của nước ta là Hà Nội.” & “Hà Nội là thủ đô của nước ta.” b) “Cánh đồng làng rộng mênh mông.” & “Em rất yêu cánh đồng làng.”',
    },
    rubricGuide: 'Đặt đúng cặp câu cho mỗi ý (đúng vị trí cụm từ, đúng ngữ pháp, viết hoa và dấu câu), mỗi ý 1 điểm.',
  },
  {
    id: 'tv_t19_t3_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan19',
    lessonId: 'tv_hk2_t19_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt: `Phân biệt và vận dụng tính từ chỉ đặc điểm của sự vật với tính từ chỉ đặc điểm của hoạt động:
a) Đặt một câu có từ “đẹp” là tính từ chỉ đặc điểm của sự vật và một câu có từ “đẹp” là tính từ chỉ đặc điểm của hoạt động.
b) Mở rộng: Đặt một câu có từ “ấm áp” chỉ đặc điểm của sự vật (nụ cười, ánh nắng,...) và một câu có từ “ấm áp” chỉ đặc điểm của hoạt động (lời nói, cái ôm,...).`,
    points: 2,
    minWords: 22,
    placeholder: 'Đặt đủ 2 câu (chỉ sự vật + chỉ hoạt động) cho mỗi ý a) và b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Vận dụng từ “đẹp” chỉ đặc điểm sự vật và đặc điểm hoạt động',
        keywords: ['đẹp'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'Căn phòng này rất đẹp. (sự vật) / Bạn Lan viết chữ rất đẹp. (hoạt động).',
      },
      {
        id: 'c2',
        label: 'Ý b) Vận dụng từ “ấm áp” chỉ đặc điểm sự vật và đặc điểm hoạt động',
        keywords: ['ấm áp'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'Nụ cười của bà thật ấm áp. (sự vật) / Mẹ ôm em thật ấm áp. (hoạt động).',
      },
    ],
    modelAnswer: `a) Căn phòng này rất đẹp. (tính từ chỉ đặc điểm của sự vật) / Bạn Lan viết chữ rất đẹp. (tính từ chỉ đặc điểm của hoạt động).
b) Nụ cười của bà thật ấm áp. (tính từ chỉ đặc điểm của sự vật) / Mẹ ôm em thật ấm áp. (tính từ chỉ đặc điểm của hoạt động).`,
    hints: {
      step1: 'Tính từ chỉ đặc điểm của sự vật thường đứng sau danh từ (căn phòng đẹp, nụ cười ấm áp); tính từ chỉ đặc điểm của hoạt động thường đứng sau động từ (viết đẹp, ôm ấm áp, nói ấm áp).',
      step2: 'Chọn sự vật và hoạt động quen thuộc: căn phòng / bức tranh – viết chữ / vẽ; nụ cười / ánh nắng – ôm / trò chuyện.',
      step3: 'Gợi ý: a) “Căn phòng này rất đẹp.” / “Bạn Lan viết chữ rất đẹp.” b) “Nụ cười của bà thật ấm áp.” / “Mẹ ôm em thật ấm áp.”',
    },
    rubricGuide: 'Đặt đúng 2 cặp câu phân biệt rõ tính từ miêu tả sự vật và tính từ miêu tả hoạt động (mỗi ý 1 điểm).',
  },

  // =========================================================================
  // TUẦN 19 · THỨ TƯ (tv_hk2_t19_t4)
  // =========================================================================
  {
    id: 'tv_t19_t4_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan19',
    lessonId: 'tv_hk2_t19_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T19_T4_MAI,
    prompt: `Đọc câu chuyện trên và trả lời hai câu hỏi đọc hiểu:
a) Tìm những chi tiết cho thấy bé Mai rất yêu quý và gắn bó với các bạn nhỏ trong khu vườn.
b) Vì sao khi ra vườn cùng con, ông Tấn lại nhận ra: “đánh cắp con cánh cam hay con chuồn chuồn kim không phải cách để ông kéo con về thế giới có ông ở đó”?`,
    points: 2,
    minWords: 28,
    placeholder: 'Trả lời rõ ràng, đầy đủ chi tiết cho từng ý a) và b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Nêu được ít nhất 2 chi tiết bé Mai gắn bó với bạn nhỏ trong vườn (tìm cánh cam, rong ruổi tìm chuồn chuồn kim, lội ao cứu, mỉm cười trong veo...)',
        keywords: ['cánh cam', 'chuồn chuồn kim', 'lội xuống ao', 'rong ruổi', 'ngơ ngác', 'mỉm cười', 'bướm trắng', 'ếch cốm'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Mai ngơ ngác soi tìm con cánh cam; rong ruổi cả buổi trưa tìm chuồn chuồn kim; không chút chần chừ lội xuống ao cứu chuồn chuồn kim; mỉm cười trong veo với bướm trắng, ếch cốm, dế.',
      },
      {
        id: 'c2',
        label: 'Ý b) Hiểu được bài học của ông Tấn: không thể ép buộc, cần kiên nhẫn bước vào thế giới của con và trân trọng niềm vui của con',
        keywords: ['bước vào thế giới', 'ép', 'kiên nhẫn', 'trân trọng', 'niềm vui', 'mỉm cười', 'yêu thương', 'thấu hiểu'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Ông Tấn hiểu không thể ép con rời bỏ thế giới riêng bằng cách lấy đi các bạn nhỏ của con; muốn gần con, ông cần kiên nhẫn bước vào thế giới của con, yêu thương và trân trọng niềm vui của con.',
      },
    ],
    modelAnswer: `a) Những chi tiết cho thấy bé Mai rất yêu quý và gắn bó với các bạn nhỏ trong khu vườn: khi cánh cam biến mất, Mai ngơ ngác nhìn quanh, đôi mắt long lanh soi tìm khắp lớp đất nâu, nhánh cỏ, bụi rậm; khi chuồn chuồn kim biến mất, Mai rong ruổi cả buổi trưa tìm kiếm và không chút chần chừ lội xuống ao cứu bạn; khi ra vườn thấy bướm trắng, ếch cốm, con dế, Mai mỉm cười trong veo như giọt nắng đầu tiên của ngày mới.
b) Ông Tấn nhận ra điều đó vì ông hiểu rằng không thể ép con rời bỏ thế giới riêng bằng cách lấy đi những người bạn nhỏ của con; muốn gần gũi con, ông phải kiên nhẫn bước vào thế giới của con, yêu thương và trân trọng niềm vui của con.`,
    hints: {
      step1: 'Đọc kĩ đoạn 1, đoạn 2 (khi cánh cam, chuồn chuồn kim biến mất) và hai đoạn cuối (khi ông Tấn đưa Mai ra vườn).',
      step2: 'Tìm các hành động và biểu cảm của Mai dành cho các con vật; tìm sự thay đổi trong suy nghĩ của ông Tấn ở đoạn cuối.',
      step3: 'Ý a: Soi tìm cánh cam, rong ruổi tìm và lội ao cứu chuồn chuồn kim, mỉm cười trong veo bên bướm, ếch, dế. Ý b: Không thể ép con mà phải kiên nhẫn bước vào thế giới của con, trân trọng niềm vui của con.',
    },
    rubricGuide: 'Tìm đúng các chi tiết ở ý a (1đ) và giải thích sâu sắc suy nghĩ của ông Tấn ở ý b (1đ).',
  },
  {
    id: 'tv_t19_t4_b3a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan19',
    lessonId: 'tv_hk2_t19_t4',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'van_dung',
    prompt:
      'Xếp 12 từ dưới đây vào 3 nhóm từ loại thích hợp (Danh từ, Động từ, Tính từ):',
    instruction: 'Kéo hoặc chạm chọn từng thẻ từ rồi đặt đúng vào nhóm Danh từ, Động từ hoặc Tính từ.',
    points: 3,
    items: [
      { id: 'w1', label: 'cánh cam' },
      { id: 'w2', label: 'long lanh' },
      { id: 'w3', label: 'lội' },
      { id: 'w4', label: 'nụ cười' },
      { id: 'w5', label: 'thô ráp' },
      { id: 'w6', label: 'mỉm cười' },
      { id: 'w7', label: 'giọt nắng' },
      { id: 'w8', label: 'chậm rãi' },
      { id: 'w9', label: 'tỉnh giấc' },
      { id: 'w10', label: 'bàn tay' },
      { id: 'w11', label: 'trong veo' },
      { id: 'w12', label: 'nhảy nhót' },
    ],
    zones: [
      {
        id: 'dt',
        label: 'Danh từ',
        description: 'Từ chỉ sự vật (người, con vật, đồ vật, hiện tượng, khái niệm)',
        acceptedItemIds: ['w1', 'w4', 'w7', 'w10'],
        pointsPerItem: 0.25,
      },
      {
        id: 'dongt',
        label: 'Động từ',
        description: 'Từ chỉ hoạt động, trạng thái',
        acceptedItemIds: ['w3', 'w6', 'w9', 'w12'],
        pointsPerItem: 0.25,
      },
      {
        id: 'tt',
        label: 'Tính từ',
        description: 'Từ chỉ đặc điểm, tính chất',
        acceptedItemIds: ['w2', 'w5', 'w8', 'w11'],
        pointsPerItem: 0.25,
      },
    ],
    hints: {
      step1: 'Phân biệt nhanh: Danh từ (gọi tên sự vật, đứng sau “một/những/con/cái”); Động từ (hoạt động, kết hợp “đang/đã”); Tính từ (đặc điểm, kết hợp “rất/thật”).',
      step2: 'Chú ý cặp dễ nhầm: “nụ cười” là Danh từ (một nụ cười), còn “mỉm cười” là Động từ (đang mỉm cười).',
      step3: 'Danh từ: cánh cam, nụ cười, giọt nắng, bàn tay. Động từ: lội, mỉm cười, tỉnh giấc, nhảy nhót. Tính từ: long lanh, thô ráp, chậm rãi, trong veo.',
    },
    rubricGuide: 'Xếp đúng cả 12 từ vào 3 nhóm từ loại (mỗi từ đúng 0,25 điểm).',
  },
  {
    id: 'tv_t19_t4_b3b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan19',
    lessonId: 'tv_hk2_t19_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt: `Phân biệt từ loại theo ngữ cảnh — Ghi rõ từ trong ngoặc kép là Danh từ (DT), Động từ (ĐT) hay Tính từ (TT) và nêu ngắn gọn dấu hiệu nhận biết:
a) Mai không thể gặp lại con cánh cam trong nỗi đợi chờ và “hi vọng”.
b) Ông Tấn luôn “hi vọng” con gái mình sẽ mãi giữ được nụ cười bình yên.
c) Lần đầu tiên trong cuộc đời, ông Tấn biết mình có thể “chậm rãi” trong từng “bước đi”.`,
    points: 3,
    minWords: 20,
    placeholder: 'Ghi rõ từ loại và dấu hiệu nhận biết cho từng ý a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) “hi vọng” là Danh từ (đứng sau từ “nỗi”)',
        keywords: ['danh từ', 'dt', 'nỗi'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'Danh từ (DT) – đứng sau từ “nỗi”, gọi tên trạng thái tâm lí như một sự vật.',
      },
      {
        id: 'c2',
        label: 'Ý b) “hi vọng” là Động từ (làm vị ngữ sau chủ ngữ “Ông Tấn” và từ “luôn”)',
        keywords: ['động từ', 'đt', 'vị ngữ', 'luôn'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'Động từ (ĐT) – làm vị ngữ sau chủ ngữ “Ông Tấn” và từ “luôn”.',
      },
      {
        id: 'c3',
        label: 'Ý c) “chậm rãi” là Tính từ (chỉ đặc điểm) và “bước đi” là Danh từ (đứng sau “từng”)',
        keywords: ['tính từ', 'tt', 'danh từ', 'từng'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          '“chậm rãi”: Tính từ (TT) – chỉ đặc điểm, có thể kết hợp với “rất”; “bước đi”: Danh từ (DT) – đứng sau từ chỉ lượng “từng”.',
      },
    ],
    modelAnswer: `a) “hi vọng”: Danh từ (DT) – dấu hiệu: đứng sau từ “nỗi” (nỗi đợi chờ và hi vọng), gọi tên trạng thái tâm lí như một sự vật.
b) “hi vọng”: Động từ (ĐT) – dấu hiệu: làm vị ngữ chỉ trạng thái mong mỏi sau chủ ngữ “Ông Tấn” và phó từ “luôn”.
c) “chậm rãi”: Tính từ (TT) – dấu hiệu: chỉ đặc điểm, có thể kết hợp với “rất”. “bước đi”: Danh từ (DT) – dấu hiệu: đứng sau từ chỉ lượng “từng”.`,
    hints: {
      step1: 'Cùng một từ nhưng đặt trong ngữ cảnh khác nhau có thể thuộc từ loại khác nhau (hiện tượng chuyển loại từ).',
      step2: 'Quan sát từ đứng liền trước: sau “nỗi”, “từng” là Danh từ; sau chủ ngữ và phó từ “luôn” là Động từ.',
      step3: 'a) “hi vọng”: Danh từ (sau “nỗi”). b) “hi vọng”: Động từ (làm vị ngữ sau “luôn”). c) “chậm rãi”: Tính từ; “bước đi”: Danh từ (sau “từng”).',
    },
    rubricGuide: 'Xác định đúng từ loại và nêu được dấu hiệu nhận biết hợp lí cho cả 3 câu (mỗi câu 1 điểm).',
  },
  {
    id: 'tv_t19_t4_b4',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan19',
    lessonId: 'tv_hk2_t19_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    contextPassage: PASSAGE_T19_T4_MAI,
    prompt: `Luyện tập ngôn ngữ & Viết đoạn cảm nhận ngắn:
a) Tìm 1 câu hỏi và 1 câu cảm trong câu chuyện trên, cho biết mỗi câu bộc lộ điều gì.
b) Viết 3–4 câu nêu cảm xúc của em về tình yêu thương mà ông Tấn dành cho cô con gái bé bỏng.`,
    points: 2,
    minWords: 35,
    placeholder: 'Hoàn thành cả hai phần a) và b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Tìm đúng 1 câu hỏi & 1 câu cảm trong truyện và nêu được điều câu bộc lộ',
        keywords: ['đi đâu', 'được không bố', 'chết rồi', 'buồn đến thế', 'bình yên nhất', 'lo lắng', 'mong muốn', 'buồn', 'yêu thương'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Câu hỏi: “Nó đã đi đâu?” hoặc “Bố đưa con ra vườn, được không bố?” (lo lắng, mong muốn). Câu cảm: “Chuồn chuồn kim chết rồi bố ạ!” (buồn bã) hoặc “...đó mới là thế giới bình yên nhất!” (yêu thương sâu sắc).',
      },
      {
        id: 'c2',
        label: 'Ý b) Viết được 3–4 câu nêu cảm xúc chân thành về tình yêu thương của ông Tấn',
        keywords: ['ông tấn', 'yêu thương', 'xúc động', 'chăm sóc', 'con gái', 'tình phụ tử', 'chậm rãi', 'ân cần'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Ông Tấn là một người bố vô cùng yêu thương con. Sự thay đổi chậm rãi, khẽ khàng và cách ông kiên nhẫn bước vào thế giới của Mai khiến em rất xúc động về tình phụ tử thiêng liêng.',
      },
    ],
    modelAnswer: `a) Câu hỏi: “Bố đưa con ra vườn, được không bố?” (bộc lộ mong muốn thiết tha của bé Mai được ra thăm khu vườn cùng bố). Câu cảm: “Chuồn chuồn kim chết rồi bố ạ!” (bộc lộ nỗi buồn bã, hụt hẫng của bé Mai).
b) Ông Tấn là một người bố vô cùng yêu thương con. Dù lúc đầu chưa hiểu thế giới riêng của Mai, ông vẫn ân cần đứng bên giường chăm sóc con. Sự thay đổi chậm rãi, khẽ khàng trong từng bước đi của ông khi nắm tay con ra vườn khiến em rất xúc động. Qua câu chuyện, em càng cảm nhận sâu sắc tình phụ tử thiêng liêng và ấm áp.`,
    hints: {
      step1: 'Tìm câu kết thúc bằng dấu “?” (câu hỏi) và câu kết thúc bằng dấu “!” (câu cảm) trong bài đọc.',
      step2: 'Khi viết 3–4 câu cảm nhận ở ý b, hãy nêu cảm xúc (xúc động, khâm phục) gắn với hành động cụ thể của ông Tấn (đứng bên giường, chậm rãi nắm tay con ra vườn).',
      step3: 'Câu hỏi: “Nó đã đi đâu?” / “Bố đưa con ra vườn, được không bố?”. Câu cảm: “Chuồn chuồn kim chết rồi bố ạ!” / “Chưa bao giờ ông thấy đôi mắt con buồn đến thế!”.',
    },
    rubricGuide: 'Tìm đúng câu hỏi – câu cảm kèm ý nghĩa (1đ) và viết đoạn 3–4 câu giàu cảm xúc về ông Tấn (1đ).',
  },

  // =========================================================================
  // TUẦN 19 · THỨ NĂM (tv_hk2_t19_t5)
  // =========================================================================
  {
    id: 'tv_t19_t5_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan19',
    lessonId: 'tv_hk2_t19_t5',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'co_ban',
    prompt:
      'Phân loại các từ ngữ sinh động sau vào 4 nhóm thích hợp để chuẩn bị viết đoạn văn tả người thân:',
    instruction: 'Kéo hoặc chạm chọn từng từ ngữ vào đúng nhóm miêu tả phù hợp.',
    points: 3,
    items: [
      { id: 't1', label: 'hoa râm' },
      { id: 't2', label: 'phúc hậu' },
      { id: 't3', label: 'ân cần' },
      { id: 't4', label: 'ấm áp' },
      { id: 't5', label: 'trìu mến' },
      { id: 't6', label: 'hiền hậu' },
      { id: 't7', label: 'dịu dàng' },
      { id: 't8', label: 'chăm chút' },
      { id: 't9', label: 'trong trẻo' },
      { id: 't10', label: 'long lanh' },
      { id: 't11', label: 'khuyên nhủ' },
      { id: 't12', label: 'kính trọng' },
    ],
    zones: [
      {
        id: 'ngoai_hinh',
        label: 'Ngoại hình (khuôn mặt, mái tóc, ánh mắt)',
        acceptedItemIds: ['t1', 't2', 't10'],
        pointsPerItem: 0.25,
      },
      {
        id: 'giong_noi',
        label: 'Giọng nói',
        acceptedItemIds: ['t4', 't7', 't9'],
        pointsPerItem: 0.25,
      },
      {
        id: 'tinh_cach',
        label: 'Tính cách',
        acceptedItemIds: ['t3', 't6'],
        pointsPerItem: 0.25,
      },
      {
        id: 'hanh_dong',
        label: 'Hành động, cử chỉ, tình cảm',
        acceptedItemIds: ['t5', 't8', 't11', 't12'],
        pointsPerItem: 0.25,
      },
    ],
    hints: {
      step1: 'Thử ghép từng từ với danh từ tương ứng: mái tóc hoa râm, khuôn mặt phúc hậu, đôi mắt long lanh...',
      step2: 'Nhóm Giọng nói gồm: ấm áp, dịu dàng, trong trẻo. Nhóm Tính cách gồm: hiền hậu, ân cần.',
      step3: 'Hành động, cử chỉ, tình cảm gồm 4 từ còn lại: chăm chút, khuyên nhủ, trìu mến, kính trọng.',
    },
    rubricGuide: 'Xếp chính xác cả 12 từ vào 4 nhóm (mỗi từ đúng 0,25 điểm).',
  },
  {
    id: 'tv_t19_t5_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan19',
    lessonId: 'tv_hk2_t19_t5',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: `KHO TỪ NGỮ GIA TĂNG CẢM XÚC GỢI Ý:
vô cùng  •  biết bao  •  biết nhường nào  •  ngập tràn  •  đong đầy  •  xiết bao  •  nhiều lắm!`,
    prompt: `Sử dụng các từ ngữ gia tăng cảm xúc ở khung trên để viết lại 4 câu văn sau cho giàu cảm xúc hơn:
a) Khi mới chuyển trường, tôi rất nhớ Thu – cô bạn thân thiết của tôi.
b) Nụ cười của ông rất ấm áp.
c) Ánh mắt của bố có rất nhiều yêu thương.
d) Tôi rất nhớ những kỉ niệm chứa yêu thương của bà.`,
    points: 2,
    minWords: 28,
    placeholder: 'Viết lại từng câu a), b), c), d) có dùng từ ngữ gia tăng cảm xúc...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Viết lại câu về bạn Thu giàu cảm xúc hơn',
        keywords: ['biết bao', 'biết nhường nào', 'xiết bao', 'vô cùng', 'nhiều lắm', 'thu'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Khi mới chuyển trường, tôi nhớ Thu – cô bạn thân thiết của tôi biết bao.',
      },
      {
        id: 'c2',
        label: 'Ý b) Viết lại câu về nụ cười của ông giàu cảm xúc hơn',
        keywords: ['nụ cười', 'ông', 'ấm áp', 'biết nhường nào', 'biết bao', 'vô cùng'],
        minMatches: 3,
        points: 0.5,
        sampleDetail: 'Nụ cười của ông ấm áp biết nhường nào!',
      },
      {
        id: 'c3',
        label: 'Ý c) Viết lại câu về ánh mắt của bố bằng từ “ngập tràn / đong đầy”',
        keywords: ['ánh mắt', 'bố', 'ngập tràn', 'đong đầy', 'yêu thương'],
        minMatches: 3,
        points: 0.5,
        sampleDetail: 'Ánh mắt của bố ngập tràn (hoặc đong đầy) tình yêu thương.',
      },
      {
        id: 'c4',
        label: 'Ý d) Viết lại câu về kỉ niệm với bà giàu cảm xúc hơn',
        keywords: ['kỉ niệm', 'bà', 'xiết bao', 'biết bao', 'đong đầy', 'ngập tràn', 'vô cùng'],
        minMatches: 3,
        points: 0.5,
        sampleDetail: 'Tôi nhớ xiết bao những kỉ niệm đong đầy yêu thương của bà.',
      },
    ],
    modelAnswer: `a) Khi mới chuyển trường, tôi nhớ Thu – cô bạn thân thiết của tôi biết bao.
b) Nụ cười của ông ấm áp biết nhường nào!
c) Ánh mắt của bố ngập tràn tình yêu thương.
d) Tôi nhớ xiết bao những kỉ niệm đong đầy yêu thương của bà.`,
    hints: {
      step1: 'Thay các từ chỉ mức độ thông thường (“rất”, “có rất nhiều”, “chứa”) bằng từ ngữ gia tăng cảm xúc gợi hình, gợi cảm.',
      step2: 'Có thể chuyển câu b thành câu cảm có dấu chấm than (“...ấm áp biết nhường nào!”).',
      step3: 'Gợi ý: a) ...nhớ Thu... biết bao. b) Nụ cười của ông ấm áp biết nhường nào! c) Ánh mắt của bố ngập tràn/đong đầy tình yêu thương. d) Tôi nhớ xiết bao những kỉ niệm đong đầy yêu thương của bà.',
    },
    rubricGuide: 'Viết lại trọn vẹn 4 câu có sử dụng từ ngữ gia tăng cảm xúc tự nhiên, đúng dấu câu (mỗi câu 0,5 điểm).',
  },
  {
    id: 'tv_t19_t5_b3a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan19',
    lessonId: 'tv_hk2_t19_t5',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T19_T5_B3_BLANK,
    prompt:
      'Chọn từ ngữ thích hợp trong kho từ cho sẵn điền vào 9 chỗ trống để hoàn thiện đoạn văn về mẹ:',
    expression: '',
    points: 4.5,
    steps: [
      {
        id: 'b1',
        label: 'Chỗ trống (1): ...mẹ là người mà em (1) yêu quý.',
        placeholder: 'Nhập từ điền vào (1)',
        acceptedAnswers: ['vô cùng'],
        displayAnswer: 'vô cùng',
        points: 0.5,
      },
      {
        id: 'b2',
        label: 'Chỗ trống (2): Mẹ đã bảo ban, chăm sóc, (2) em khôn lớn.',
        placeholder: 'Nhập từ điền vào (2)',
        acceptedAnswers: ['dạy dỗ'],
        displayAnswer: 'dạy dỗ',
        points: 0.5,
      },
      {
        id: 'b3',
        label: 'Chỗ trống (3): Sau đó, mẹ (3) cho em rồi mới đưa em đi học.',
        placeholder: 'Nhập từ điền vào (3)',
        acceptedAnswers: ['tết tóc'],
        displayAnswer: 'tết tóc',
        points: 0.5,
      },
      {
        id: 'b4',
        label: 'Chỗ trống (4): Buổi tối, mẹ (4), trò chuyện cùng em...',
        placeholder: 'Nhập từ điền vào (4)',
        acceptedAnswers: ['thủ thỉ'],
        displayAnswer: 'thủ thỉ',
        points: 0.5,
      },
      {
        id: 'b5',
        label: 'Chỗ trống (5): Mẹ (5) em làm một số việc nhà.',
        placeholder: 'Nhập từ điền vào (5)',
        acceptedAnswers: ['hướng dẫn'],
        displayAnswer: 'hướng dẫn',
        points: 0.5,
      },
      {
        id: 'b6',
        label: 'Chỗ trống (6): ...em đã làm tặng mẹ (6)',
        placeholder: 'Nhập từ điền vào (6)',
        acceptedAnswers: ['một tấm thiệp'],
        displayAnswer: 'một tấm thiệp',
        points: 0.5,
      },
      {
        id: 'b7',
        label: 'Chỗ trống (7): Nhận tấm thiệp, mẹ (7) lắm.',
        placeholder: 'Nhập từ điền vào (7)',
        acceptedAnswers: ['cảm động'],
        displayAnswer: 'cảm động',
        points: 0.5,
      },
      {
        id: 'b8',
        label: 'Chỗ trống (8): Em (8) hơn bất kì điều gì trên thế gian này.',
        placeholder: 'Nhập từ điền vào (8)',
        acceptedAnswers: ['yêu mẹ'],
        displayAnswer: 'yêu mẹ',
        points: 0.5,
      },
      {
        id: 'b9',
        label: 'Chỗ trống (9): Em mong mẹ luôn vui vẻ và (9)...',
        placeholder: 'Nhập từ điền vào (9)',
        acceptedAnswers: ['mạnh khoẻ', 'mạnh khỏe'],
        displayAnswer: 'mạnh khoẻ',
        points: 0.5,
      },
    ],
    hints: {
      step1: 'Đọc câu trước và câu sau mỗi chỗ trống để chọn từ ngữ hợp nghĩa và hợp từ loại.',
      step2: 'Chú ý manh mối: câu sau (6) nhắc “Trên tấm thiệp ấy” → (6) là “một tấm thiệp”; trước “lắm” ở (7) là cảm xúc “cảm động”.',
      step3: 'Thứ tự đúng: (1) vô cùng; (2) dạy dỗ; (3) tết tóc; (4) thủ thỉ; (5) hướng dẫn; (6) một tấm thiệp; (7) cảm động; (8) yêu mẹ; (9) mạnh khoẻ.',
    },
    rubricGuide: 'Điền đúng cả 9 từ ngữ theo ngữ cảnh đoạn văn (mỗi chỗ trống đúng 0,5 điểm).',
  },
  {
    id: 'tv_t19_t5_b3bc',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan19',
    lessonId: 'tv_hk2_t19_t5',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T19_T5_B3_FULL,
    prompt: `Quan sát đoạn văn hoàn chỉnh trong khung và thực hiện hai yêu cầu:
a) Xác định bố cục 3 phần của đoạn văn (Câu Mở đầu, Phần Triển khai từ câu nào đến câu nào, Câu Kết thúc).
b) Viết lại 2 chi tiết hoặc từ ngữ trong đoạn văn thể hiện trực tiếp tình cảm yêu thương của em dành cho mẹ.`,
    points: 2,
    minWords: 22,
    placeholder: 'Trình bày rõ ràng từng ý a) và b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Xác định đúng 3 phần: Mở đầu (câu 1), Triển khai (từ câu 2 đến câu 12), Kết thúc (câu 13–14)',
        keywords: ['mở đầu', 'triển khai', 'kết thúc', 'câu 1', 'yêu quý', 'mãi mãi'],
        minMatches: 3,
        points: 1,
        sampleDetail:
          'Mở đầu: Câu 1 (“Trong gia đình, mẹ là người mà em vô cùng yêu quý.”). Triển khai: Câu 2 đến câu 12. Kết thúc: Hai câu cuối (câu 13–14).',
      },
      {
        id: 'c2',
        label: 'Ý b) Nêu đúng ít nhất 2 từ ngữ/chi tiết thể hiện trực tiếp tình cảm yêu thương mẹ',
        keywords: ['vô cùng yêu quý', 'yêu mẹ hơn bất kì điều gì', 'mong mẹ luôn vui vẻ', 'mạnh khoẻ', 'mạnh khỏe', 'ở bên mẹ mãi mãi'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          '“vô cùng yêu quý”, “yêu mẹ hơn bất kì điều gì trên thế gian này”, “mong mẹ luôn vui vẻ và mạnh khoẻ để em được ở bên mẹ mãi mãi”.',
      },
    ],
    modelAnswer: `a) Bố cục 3 phần của đoạn văn:
- Mở đầu: Câu 1 (“Trong gia đình, mẹ là người mà em vô cùng yêu quý.”).
- Triển khai: Từ câu 2 (“Mẹ đã bảo ban, chăm sóc...”) đến câu 12 (“...mỗi ngày mẹ sẽ đọc nó trước khi ngủ.”).
- Kết thúc: Hai câu cuối – câu 13 và câu 14 (“Em yêu mẹ hơn bất kì điều gì... để em được ở bên mẹ mãi mãi.”).
b) Hai chi tiết/từ ngữ thể hiện trực tiếp tình cảm yêu thương của em dành cho mẹ là: “vô cùng yêu quý” và “Em yêu mẹ hơn bất kì điều gì trên thế gian này” (hoặc “Em mong mẹ luôn vui vẻ và mạnh khoẻ để em được ở bên mẹ mãi mãi”).`,
    hints: {
      step1: 'Mở đầu giới thiệu người thân và tình cảm chung; Triển khai kể các việc làm, kỉ niệm cụ thể; Kết thúc khẳng định lại tình cảm và lời chúc/mong ước.',
      step2: 'Tìm các từ ngữ bộc lộ tình cảm trực tiếp ở câu mở đầu và hai câu kết thúc.',
      step3: 'Mở đầu: câu 1; Triển khai: câu 2 đến câu 12; Kết thúc: câu 13–14. Từ ngữ tình cảm trực tiếp: “vô cùng yêu quý”, “yêu mẹ hơn bất kì điều gì trên thế gian này”.',
    },
    rubricGuide: 'Xác định đúng bố cục 3 phần (1đ) và trích đúng 2 chi tiết/từ ngữ bộc lộ tình cảm trực tiếp (1đ).',
  },

  // =========================================================================
  // TUẦN 19 · THỨ SÁU (tv_hk2_t19_t6)
  // =========================================================================
  {
    id: 'tv_t19_t6_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan19',
    lessonId: 'tv_hk2_t19_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T19_T6_SUTU,
    prompt: `Đọc trích đoạn truyện ngụ ngôn “Sư tử và Chuột nhắt” và thực hiện 3 yêu cầu sau:
a) Câu chuyện muốn gửi gắm bài học gì về tình bạn và lòng biết ơn?
b) Tìm trong đoạn trên 1 câu kể và 1 câu khiến.
c) Tình huống Nói – Viết (Giúp bạn): Nếu một bạn trong lớp em có hoàn cảnh khó khăn hoặc đang gặp chuyện buồn, em sẽ nói và làm gì để giúp đỡ bạn? (Viết 2–3 câu)`,
    points: 3,
    minWords: 40,
    placeholder: 'Trả lời đầy đủ cả 3 ý a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Nêu được bài học về tình bạn, lòng biết ơn (yêu thương, giúp đỡ lẫn nhau, không kiêu căng, biết đền đáp)',
        keywords: ['yêu thương', 'giúp đỡ', 'kiêu căng', 'biết ơn', 'ghi nhớ', 'đền đáp', 'ở hiền gặp lành', 'tình bạn'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Trong cuộc sống cần biết yêu thương, giúp đỡ lẫn nhau, không nên kiêu căng; khi nhận được sự giúp đỡ phải biết ghi nhớ và đền đáp.',
      },
      {
        id: 'c2',
        label: 'Ý b) Tìm đúng 1 câu kể và 1 câu khiến trong đoạn văn',
        keywords: ['hãy tha thứ', 'hãy gầm lên', 'rơi vào bẫy', 'đôi bạn thân', 'câu kể', 'câu khiến'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Câu kể: “Vài ngày sau, sư tử rơi vào bẫy của những người thợ săn.” / Câu khiến: “Hãy tha thứ cho sự kiêu căng của ta lúc trước.” (hoặc “...hãy gầm lên thật to...”).',
      },
      {
        id: 'c3',
        label: 'Ý c) Nêu được lời nói động viên và việc làm thiết thực để giúp bạn (2–3 câu)',
        keywords: ['hỏi thăm', 'động viên', 'chia sẻ', 'giúp', 'sách vở', 'đồ dùng', 'quyên góp', 'chép bài', 'giảng bài', 'an ủi'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Em sẽ nhẹ nhàng hỏi thăm, động viên bạn đừng buồn; chia sẻ sách vở, đồ dùng học tập và giúp bạn chép bài, giảng bài để bạn theo kịp lớp.',
      },
    ],
    modelAnswer: `a) Câu chuyện gửi gắm bài học: Trong cuộc sống chúng ta cần biết yêu thương, giúp đỡ lẫn nhau và không nên kiêu căng, coi thường người khác; khi nhận được sự giúp đỡ thì phải luôn ghi nhớ lòng biết ơn và sẵn sàng đền đáp.
b) Câu kể: “Vài ngày sau, sư tử rơi vào bẫy của những người thợ săn.” Câu khiến: “Hãy tha thứ cho sự kiêu căng của ta lúc trước.”
c) Nếu một bạn trong lớp gặp chuyện buồn hoặc có hoàn cảnh khó khăn, em sẽ nhẹ nhàng hỏi thăm, an ủi và động viên bạn đừng buồn. Nếu bạn thiếu sách vở hay đồ dùng học tập, em sẽ chia sẻ với bạn hoặc rủ các bạn trong tổ cùng quyên góp, giúp bạn chép bài và giảng bài để bạn theo kịp lớp.`,
    hints: {
      step1: 'Câu chuyện thể hiện sự thay đổi của sư tử và hành động trả ơn kịp thời của chuột nhắt.',
      step2: 'Câu khiến thường có các từ “hãy, đừng, chớ” (tìm câu có từ “Hãy” trong lời thoại của sư tử hoặc chuột nhỏ).',
      step3: 'Ở ý c, viết đủ 2 phần: em nói gì để động viên bạn + em làm việc cụ thể nào để giúp bạn.',
    },
    rubricGuide: 'Ý a nêu đúng bài học (1đ); ý b trích đúng 1 câu kể & 1 câu khiến (1đ); ý c viết 2–3 câu lịch sự, thiết thực (1đ).',
  },
  {
    id: 'tv_t19_t6_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan19',
    lessonId: 'tv_hk2_t19_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: `MẪU CÂU GỢI Ý CHO Ý b):
• Câu mở đầu: “Trong trái tim tôi, ... là người mà tôi yêu quý nhất.”
• Câu kết thúc: “Tôi yêu/biết ơn/trân trọng ... biết nhường nào!”`,
    prompt: `Tìm ý nhanh (3 phần) và luyện viết câu mở đầu, kết thúc giàu cảm xúc về người ông kính yêu hoặc người bố thân yêu:
a) Lập dàn ý nhanh gồm 3 phần: Mở đầu (giới thiệu ai, tình cảm chung) – Triển khai (ngoại hình/tính cách, việc làm/kỉ niệm đáng nhớ) – Kết thúc (tình cảm bền chặt, lời chúc/mong ước).
b) Viết 1 câu mở đầu và 1 câu kết thúc giàu cảm xúc theo hai mẫu gợi ý ở khung trên.`,
    points: 2,
    minWords: 30,
    placeholder: 'Lập dàn ý 3 phần ở ý a) và viết cặp câu mở đầu – kết thúc giàu cảm xúc ở ý b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Lập đủ dàn ý 3 phần (Mở đầu, Triển khai, Kết thúc) cho ông hoặc bố',
        keywords: ['mở đầu', 'triển khai', 'kết thúc', 'ông', 'bố', 'kỉ niệm', 'ngoại hình', 'tính cách', 'lời chúc'],
        minMatches: 3,
        points: 1,
        sampleDetail:
          'Mở đầu: Giới thiệu ông nội/bố và tình cảm kính yêu. Triển khai: Mái tóc hoa râm, nụ cười hiền hậu, đôi bàn tay ấm áp; kỉ niệm cùng ông chăm cây / được bố cõng khi ốm. Kết thúc: Khẳng định tình cảm sâu nặng và lời chúc sức khoẻ.',
      },
      {
        id: 'c2',
        label: 'Ý b) Viết đúng mẫu câu mở đầu và câu kết thúc giàu cảm xúc',
        keywords: ['trong trái tim tôi', 'yêu quý nhất', 'biết nhường nào', 'biết ơn', 'trân trọng', 'yêu'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Mở đầu: Trong trái tim tôi, ông nội là người mà tôi yêu quý nhất. / Kết thúc: Tôi yêu thương và biết ơn bố biết nhường nào!',
      },
    ],
    modelAnswer: `a) Dàn ý nhanh về ông nội kính yêu:
- Mở đầu: Giới thiệu ông nội và tình cảm kính yêu sâu sắc của em dành cho ông.
- Triển khai: Ngoại hình, tính cách (mái tóc hoa râm, khuôn mặt phúc hậu, nụ cười hiền hậu, giọng nói ấm áp); kỉ niệm đáng nhớ (mỗi chiều ông dạy em tưới hoa, chăm sóc vườn cây và kể chuyện cổ tích).
- Kết thúc: Khẳng định tình cảm bền chặt và lời chúc ông luôn mạnh khoẻ, sống vui bên con cháu.
b) Câu mở đầu: Trong trái tim tôi, ông nội là người mà tôi yêu quý nhất.
Câu kết thúc: Tôi yêu thương và biết ơn ông nội biết nhường nào!`,
    hints: {
      step1: 'Chọn một người thân em có nhiều kỉ niệm nhất: ông nội/ông ngoại hoặc bố.',
      step2: 'Vận dụng kho từ ngữ ở Phiếu Thứ Năm (hoa râm, phúc hậu, ấm áp, ân cần, chăm chút...) để dàn ý thêm sinh động.',
      step3: 'Ở ý b, điền trực tiếp vào hai khung mẫu gợi ý và nhớ đặt dấu chấm than (!) ở cuối câu kết thúc.',
    },
    rubricGuide: 'Dàn ý đủ 3 phần rõ ý (1đ); viết đúng mẫu câu mở đầu và câu kết thúc giàu cảm xúc (1đ).',
  },
  {
    id: 'tv_t19_t6_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan19',
    lessonId: 'tv_hk2_t19_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt:
      'Thực hành viết đoạn văn (8–10 câu) nêu tình cảm, cảm xúc của em về người ông kính yêu hoặc người bố thân yêu (có sử dụng ít nhất 2 từ ngữ gia tăng cảm xúc và 1 câu cảm):',
    points: 4,
    minWords: 70,
    placeholder:
      'Viết đoạn văn 8–10 câu hoàn chỉnh (Mở đoạn – Thân đoạn – Kết đoạn), dùng ít nhất 2 từ gia tăng cảm xúc (vô cùng, biết bao, biết nhường nào, đong đầy...) và 1 câu cảm (!)...',
    criteria: [
      {
        id: 'c1',
        label: 'Giới thiệu được người ông hoặc người bố và tình cảm khái quát ở mở đoạn',
        keywords: ['ông', 'bố', 'yêu quý', 'kính yêu', 'thân yêu', 'gia đình', 'trái tim'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Mở đoạn giới thiệu người ông kính yêu (hoặc người bố thân yêu) và tình cảm khái quát.',
      },
      {
        id: 'c2',
        label: 'Nêu được nét ngoại hình/tính cách và kỉ niệm, việc làm đáng nhớ',
        keywords: ['nụ cười', 'mái tóc', 'hoa râm', 'hiền hậu', 'ấm áp', 'bàn tay', 'chăm sóc', 'kỉ niệm', 'ân cần', 'vườn cây', 'cõng'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Nêu đặc điểm nổi bật (nụ cười hiền hậu, mái tóc hoa râm, bàn tay ấm áp) và kỉ niệm đáng nhớ.',
      },
      {
        id: 'c3',
        label: 'Sử dụng ít nhất 2 từ ngữ gia tăng cảm xúc',
        keywords: ['vô cùng', 'biết bao', 'biết nhường nào', 'ngập tràn', 'đong đầy', 'xiết bao', 'nhiều lắm'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Dùng từ ngữ gia tăng cảm xúc như “vô cùng”, “biết nhường nào”, “đong đầy”, “biết bao”...',
      },
      {
        id: 'c4',
        label: 'Có câu kết khẳng định tình cảm, lời chúc sức khoẻ và thể hiện tình cảm sâu sắc',
        keywords: ['biết ơn', 'trân trọng', 'mạnh khoẻ', 'mạnh khỏe', 'sức khoẻ', 'sức khỏe', 'mong', 'chúc', 'tự hào', 'mãi mãi'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Khẳng định tình cảm bền chặt, gửi lời chúc sức khoẻ và có câu cảm kết thúc bằng dấu chấm than (!).',
      },
    ],
    modelAnswer: `Trong trái tim tôi, ông nội là người mà tôi vô cùng kính yêu. Năm nay ông đã ngoài bảy mươi tuổi, mái tóc hoa râm nhưng khuôn mặt lúc nào cũng rạng rỡ nụ cười hiền hậu. Giọng nói của ông trầm ấm, dịu dàng như gió mùa thu. Đôi bàn tay ông tuy đã nhiều vết chai sần nhưng luôn ân cần chăm chút cho khu vườn nhỏ và cho cháu gái bé bỏng. Tôi nhớ xiết bao những buổi chiều hai ông cháu cùng nhau tưới hoa, nhổ cỏ ngoài mảnh sân trước nhà. Ông kiên nhẫn dạy tôi cách nhận biết từng loài cây và kể cho tôi nghe bao câu chuyện cổ tích lí thú. Có lần tôi bị ốm mệt, ông ngồi bên giường nhẹ nhàng quạt mát và đút từng thìa cháo ấm nóng cho tôi. Ánh mắt ông lúc ấy đong đầy tình yêu thương khiến tôi xúc động vô cùng. Tôi yêu quý và biết ơn ông nội biết nhường nào! Tôi luôn mong ông thật mạnh khoẻ, sống vui lâu thật lâu để mãi ở bên gia đình tôi.`,
    hints: {
      step1: 'Dựa trực tiếp vào dàn ý 3 phần và cặp câu mở đầu – kết thúc em vừa chuẩn bị ở Bài 2.',
      step2: 'Đảm bảo đủ 8–10 câu, kể ít nhất 1 kỉ niệm cụ thể gắn với cảm xúc của em và lồng ghép ít nhất 2 từ gia tăng cảm xúc (“vô cùng”, “đong đầy”, “biết nhường nào”...).',
      step3: 'Đọc soát lại đoạn văn để chắc chắn có ít nhất 1 câu cảm (kết thúc bằng dấu “!”), đúng chính tả và viết liền mạch thành một đoạn văn.',
    },
    rubricGuide: 'Đủ 8–10 câu, bố cục 3 phần rõ ràng, kể được kỉ niệm chân thật, dùng ít nhất 2 từ gia tăng cảm xúc và 1 câu cảm.',
  },
];
