import { Question } from '../../types/curriculum';

// =========================================================================
// NGỮ LIỆU ĐỌC HIỂU — BỘ PHIẾU LUYỆN TẬP MỞ RỘNG – NÂNG CAO TUẦN 21
// Chủ điểm: Sống để yêu thương (5 phiếu: Thứ Hai – Thứ Sáu)
// =========================================================================

const PASSAGE_T21_T4_LAURA = `TRÍCH ĐOẠN CÂU CHUYỆN “BÔNG HƯỚNG DƯƠNG LAURA”
“Họ ra sức đánh thức, khuyên nhủ Laura nhưng nó chẳng để tâm mà quay ngoắt đi. Nó cảm thấy mình thật thông minh, sáng suốt, còn các bạn bè xung quanh thật dại khờ. Ngày qua ngày, Laura ngày càng thu bé lại, trở nên nhợt nhạt, không mấy tươi tắn. Những người bạn của cô thì ngày càng xinh đẹp rực rỡ, ngày càng vươn cao. Ngày xưa, những bông hướng dương ấy còn xấu xí, thấp bé hơn Laura, ấy vậy mà... Đôi mắt nó đã ngân ngấn nước. Các bạn nghe thấy tiếng khóc cứ ngày một lớn dần phía gần mặt đất, liền cúi xuống và nói:
– Laura đấy à, ngày nào cậu cũng lười biếng chỉ thích ngủ nên giờ mới thấp bé, xấu xí như vậy. Còn chúng tớ xinh đẹp, rực rỡ như bây giờ là nhờ mặt trời đấy! Hễ thấy bác mặt trời lên cao là chúng tớ vươn mình tỉnh giấc, bung xoè hết cỡ để đón nắng.
Laura nghe vậy buồn lắm! Tiếng khóc của cô đã thu hút chị Gió đang làm việc gần đó. Chị sà xuống gần Laura và vỗ về:
– Laura à, em đừng buồn nữa nhé! Em cũng sẽ được xinh đẹp như các bạn thôi. Từ ngày hôm nay, khi bác mặt trời chiếu những tia nắng đầu tiên xuống mặt đất, hãy tỉnh giấc đón chào nắng mới. Có như vậy, em mới cao lớn, rực rỡ và khoẻ mạnh như các bạn được.
Và từ đó, Laura dần thay đổi. Ngày nào nó cũng thức dậy thật sớm để đợi bác mặt trời lên cao. Trên cánh đồng lại xôn xao tiếng gọi nhau thức giấc, rầm rì tiếng nói chuyện của những bông hướng dương. Ai cũng rạng rỡ nụ cười, vươn vai hết cỡ chào bác mặt trời mỗi sớm mai tỉnh dậy.”
(Nguyễn Hoa – Tập làm văn 4)`;

const PASSAGE_T21_T5_COC_BLANK = `ĐOẠN VĂN CẦN ĐIỀN TỪ (Cảm xúc về nhân vật Cóc trong “Cóc kiện trời”)
Kho từ cho sẵn: tập hợp, nghiến răng, phát huy, mưa, khổ sở, mưu trí, thay đổi, xấu xí, cuộc chiến đấu

Nhân vật cóc trong câu chuyện Cóc kiện trời để lại trong em ấn tượng sâu sắc về sự dũng cảm và (1) ............... Cóc vốn là một con vật nhỏ bé và (2) ............... Nhưng con vật nhỏ bé và xấu xí ấy đã làm được một việc mà mọi người đều khâm phục. Việc đó là đi kiện Trời. Lí do kiện Trời là vì Trời lâu ngày không mưa, khiến hạ giới bị hạn lớn, muôn loài đều (3) ............... Để đối phó và chiến thắng được đội quân nhà Trời, cóc đã biết (4) ............... một lực lượng mạnh gồm các con vật là bạn của cóc. Câu chuyện kể về cuộc chiến đấu hấp dẫn giữa cóc cùng các bạn: cua, gấu, ong, cáo,... với đội quân nhà Trời. Qua (5) ............... này, cóc thể hiện rõ sự thông minh, cứng cỏi, quyết tâm của một thủ lĩnh. Cóc đã bố trí lực lượng của mình ở những chỗ bất ngờ, (6) ............... được sức mạnh của mỗi con vật. Chính nhờ sự dũng cảm của cóc và các bạn, Trời đã phải (7) ............... thái độ, mời cóc vào thương lượng. Trời không chỉ làm mưa cho hạ giới mà còn hẹn với cóc lần sau nếu muốn mưa chỉ cần (8) ............... báo hiệu. Ngày nay, chúng ta đều biết cóc như một công cụ báo mưa rất hiệu nghiệm. Mỗi khi cóc nghiến răng kèn kẹt thì sau đó thường có (9) ...............`;

const PASSAGE_T21_T5_COC_FULL = `ĐOẠN VĂN HOÀN CHỈNH (Cảm xúc về nhân vật Cóc trong “Cóc kiện trời”)
(Câu 1) Nhân vật cóc trong câu chuyện Cóc kiện trời để lại trong em ấn tượng sâu sắc về sự dũng cảm và mưu trí.
(Câu 2) Cóc vốn là một con vật nhỏ bé và xấu xí.
(Câu 3) Nhưng con vật nhỏ bé và xấu xí ấy đã làm được một việc mà mọi người đều khâm phục.
(Câu 4) Việc đó là đi kiện Trời.
(Câu 5) Lí do kiện Trời là vì Trời lâu ngày không mưa, khiến hạ giới bị hạn lớn, muôn loài đều khổ sở.
(Câu 6) Để đối phó và chiến thắng được đội quân nhà Trời, cóc đã biết tập hợp một lực lượng mạnh gồm các con vật là bạn của cóc.
(Câu 7) Câu chuyện kể về cuộc chiến đấu hấp dẫn giữa cóc cùng các bạn: cua, gấu, ong, cáo,... với đội quân nhà Trời.
(Câu 8) Qua cuộc chiến đấu này, cóc thể hiện rõ sự thông minh, cứng cỏi, quyết tâm của một thủ lĩnh.
(Câu 9) Cóc đã bố trí lực lượng của mình ở những chỗ bất ngờ, phát huy được sức mạnh của mỗi con vật.
(Câu 10) Chính nhờ sự dũng cảm của cóc và các bạn, Trời đã phải thay đổi thái độ, mời cóc vào thương lượng.
(Câu 11) Trời không chỉ làm mưa cho hạ giới mà còn hẹn với cóc lần sau nếu muốn mưa chỉ cần nghiến răng báo hiệu.
(Câu 12) Ngày nay, chúng ta đều biết cóc như một công cụ báo mưa rất hiệu nghiệm.
(Câu 13) Mỗi khi cóc nghiến răng kèn kẹt thì sau đó thường có mưa.`;

const PASSAGE_T21_T6_GIOTSUONG = `ĐOẠN VĂN CẢM THỤ CÂU CHUYỆN “GIỌT SƯƠNG”
“Câu chuyện “Giọt sương” của nhà văn Trần Đức Tiến đã khiến tôi mỉm cười trước sự dễ mến, trong trẻo của các nhân vật. Trong buổi sớm mai hôm ấy có giọt sương nhỏ khiêm tốn và chị Vành Khuyên khéo léo, ân cần. Suy nghĩ của giọt sương thật khiến người ta phải yêu mến: nó biết mình sắp biến mất nên chỉ khao khát làm được gì có ích trong những giây phút còn lại. Nó cũng chẳng kiêu căng khi được so với hạt ngọc lấp lánh mà chỉ lặng yên phản chiếu vẻ đẹp xung quanh. Chị Vành Khuyên xuất hiện sau nhưng cũng để lại ấn tượng bởi sự dịu dàng, tinh tế, thấu hiểu mong muốn của giọt sương và trân trọng món quà tinh khiết. Khép lại câu chuyện là hình ảnh dòng sông, bầu trời trong vắt lại chảy trôi cùng giọng hát của Vành Khuyên – đó cũng là dáng hình thấp thoáng của giọt sương tốt bụng. Những đóng góp nhỏ bé thật đáng trân trọng và ngợi ca. Quả thực, các nhân vật đáng mến đã hoàn thành xuất sắc nhiệm vụ, truyền tải trọn vẹn thông điệp ý nghĩa mà tác giả muốn gửi gắm.”
(Ái Duyên – Tập làm văn 4)`;

export const TIENG_VIET_TUAN21_PHIEU_QUESTIONS: Question[] = [
  // =========================================================================
  // TUẦN 21 · THỨ HAI (tv_hk2_t21_t2)
  // =========================================================================
  {
    id: 'tv_t21_t2_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan21',
    lessonId: 'tv_hk2_t21_t2',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: `KHO CHỦ NGỮ CHO SẴN:
Mây đen  •  Ngày mùng 10 tháng Ba âm lịch  •  chim chóc  •  “Trăng Rằm yêu thương”`,
    prompt: 'Chọn chủ ngữ thích hợp trong kho gợi ý điền trực tiếp vào chỗ trống để hoàn thành mỗi câu sau:',
    expression: '',
    points: 2,
    steps: [
      {
        id: 'cn1',
        label: 'a) ............... là nhan đề của tờ báo tường lớp tôi.',
        placeholder: 'Nhập chủ ngữ phù hợp...',
        acceptedAnswers: ['“Trăng Rằm yêu thương”', '"Trăng Rằm yêu thương"', 'Trăng Rằm yêu thương'],
        displayAnswer: '“Trăng Rằm yêu thương”',
        points: 0.5,
      },
      {
        id: 'cn2',
        label: 'b) Trên cành cây cao, ............... chuyền cành nhanh thoăn thoắt.',
        placeholder: 'Nhập chủ ngữ phù hợp...',
        acceptedAnswers: ['chim chóc'],
        displayAnswer: 'chim chóc',
        points: 0.5,
      },
      {
        id: 'cn3',
        label: 'c) ............... ùn ùn kéo đến, báo hiệu một cơn mưa to đang đến gần.',
        placeholder: 'Nhập chủ ngữ phù hợp...',
        acceptedAnswers: ['Mây đen'],
        displayAnswer: 'Mây đen',
        points: 0.5,
      },
      {
        id: 'cn4',
        label: 'd) ............... là ngày giỗ Tổ Hùng Vương.',
        placeholder: 'Nhập chủ ngữ phù hợp...',
        acceptedAnswers: ['Ngày mùng 10 tháng Ba âm lịch', 'Ngày mùng 10 tháng ba âm lịch'],
        displayAnswer: 'Ngày mùng 10 tháng Ba âm lịch',
        points: 0.5,
      },
    ],
    hints: {
      step1: 'Đọc vị ngữ của mỗi câu để đoán đối tượng phù hợp làm Chủ ngữ.',
      step2: '“nhan đề tờ báo tường” → tên đặt trong ngoặc kép; “chuyền cành” → loài chim; “ùn ùn kéo đến” → mây đen; “ngày giỗ Tổ” → ngày mùng 10 tháng Ba âm lịch.',
      step3: 'Đáp án: a) “Trăng Rằm yêu thương”; b) chim chóc; c) Mây đen; d) Ngày mùng 10 tháng Ba âm lịch.',
    },
    rubricGuide: 'Điền chính xác cả 4 Chủ ngữ (mỗi câu đúng 0,5 điểm).',
  },
  {
    id: 'tv_t21_t2_b2a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan21',
    lessonId: 'tv_hk2_t21_t2',
    examIds: [],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    prompt: 'Nối câu hỏi ở cột A với câu trả lời phù hợp ở cột B:',
    instruction: 'Chọn câu hỏi bên trái rồi nối với câu trả lời tương ứng bên phải.',
    leftColumnTitle: 'Cột A (Câu hỏi)',
    rightColumnTitle: 'Cột B (Câu trả lời)',
    points: 1.5,
    pairs: [
      {
        id: 'q1',
        leftText: '1) Ai đứng ngây ra, tim đập thình thịch?',
        rightText: 'Tôi đứng ngây ra, tim đập thình thịch.',
      },
      {
        id: 'q2',
        leftText: '2) Cái gì thổi vù vù bên tai?',
        rightText: 'Gió thổi vù vù bên tai.',
      },
      {
        id: 'q3',
        leftText: '3) Cái gì lan đi khắp nơi?',
        rightText: 'Câu chuyện tôi giúp các chú bộ đội biên phòng cứu được người bị nạn lan đi khắp nơi.',
      },
    ],
    rightOrder: ['q2', 'q3', 'q1'],
    hints: {
      step1: 'Đối chiếu phần vị ngữ trong câu hỏi ở cột A với câu trả lời tương ứng ở cột B.',
      step2: '“Ai đứng ngây ra...” ↔ “Tôi...”; “Cái gì thổi vù vù...” ↔ “Gió...”; “Cái gì lan đi khắp nơi?” ↔ “Câu chuyện...”',
      step3: 'Kết quả nối: 1 – Tôi đứng ngây ra...; 2 – Gió thổi vù vù...; 3 – Câu chuyện tôi giúp các chú bộ đội biên phòng cứu được người bị nạn lan đi khắp nơi.',
    },
    rubricGuide: 'Nối chính xác cả 3 cặp câu hỏi – câu trả lời (mỗi cặp đúng 0,5 điểm).',
  },
  {
    id: 'tv_t21_t2_b2b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan21',
    lessonId: 'tv_hk2_t21_t2',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: `3 CÂU TRẢ LỜI CẦN XÁC ĐỊNH CHỦ NGỮ:
a) Tôi đứng ngây ra, tim đập thình thịch.
b) Gió thổi vù vù bên tai.
c) Câu chuyện tôi giúp các chú bộ đội biên phòng cứu được người bị nạn lan đi khắp nơi.`,
    prompt: 'Xác định bộ phận Chủ ngữ trong mỗi câu trả lời ở khung trên:',
    expression: '',
    points: 1.5,
    steps: [
      {
        id: 's1',
        label: 'a) Chủ ngữ của câu “Tôi đứng ngây ra, tim đập thình thịch.”:',
        placeholder: 'Nhập chủ ngữ câu a...',
        acceptedAnswers: ['Tôi'],
        displayAnswer: 'Tôi',
        points: 0.5,
      },
      {
        id: 's2',
        label: 'b) Chủ ngữ của câu “Gió thổi vù vù bên tai.”:',
        placeholder: 'Nhập chủ ngữ câu b...',
        acceptedAnswers: ['Gió'],
        displayAnswer: 'Gió',
        points: 0.5,
      },
      {
        id: 's3',
        label: 'c) Chủ ngữ của câu “Câu chuyện tôi giúp các chú bộ đội biên phòng cứu được người bị nạn lan đi khắp nơi.”:',
        placeholder: 'Nhập chủ ngữ câu c...',
        acceptedAnswers: ['Câu chuyện tôi giúp các chú bộ đội biên phòng cứu được người bị nạn'],
        displayAnswer: 'Câu chuyện tôi giúp các chú bộ đội biên phòng cứu được người bị nạn',
        points: 0.5,
      },
    ],
    hints: {
      step1: 'Chủ ngữ chính là bộ phận trả lời cho câu hỏi “Ai?” hoặc “Cái gì?”.',
      step2: 'Ở câu c, cả cụm danh từ dài đứng trước động từ “lan đi khắp nơi” cùng làm Chủ ngữ.',
      step3: 'Đáp án: a) Tôi; b) Gió; c) Câu chuyện tôi giúp các chú bộ đội biên phòng cứu được người bị nạn.',
    },
    rubricGuide: 'Xác định đúng Chủ ngữ của cả 3 câu (mỗi câu đúng 0,5 điểm).',
  },
  {
    id: 'tv_t21_t2_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan21',
    lessonId: 'tv_hk2_t21_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Đặt câu hỏi cho bộ phận chủ ngữ đặt trong ngoặc kép của mỗi câu văn gợi tả sau:
a) “Ánh nắng ban mai” trải xuống cánh đồng vàng óng, xua tan dần hơi lạnh mùa đông.
b) “Những bông lúa nặng trĩu hạt” ngả đầu vào nhau, thoang thoảng hương thơm.
c) “Đàn chim gáy” bay về gù vang cánh đồng, như hoà nhịp với tiếng hát trên các thửa ruộng.`,
    points: 3,
    minWords: 20,
    placeholder: 'Viết đầy đủ 3 câu hỏi có dấu chấm hỏi (?) cuối câu cho từng ý a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Dùng từ để hỏi “Cái gì” thay cho “Ánh nắng ban mai” và có dấu chấm hỏi (?)',
        keywords: ['cái gì', 'trải xuống cánh đồng', 'mùa đông'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Cái gì trải xuống cánh đồng vàng óng, xua tan dần hơi lạnh mùa đông?',
      },
      {
        id: 'c2',
        label: 'Ý b) Dùng từ để hỏi “Cái gì” thay cho “Những bông lúa nặng trĩu hạt” và có dấu chấm hỏi (?)',
        keywords: ['cái gì', 'ngả đầu vào nhau', 'hương thơm'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Cái gì ngả đầu vào nhau, thoang thoảng hương thơm?',
      },
      {
        id: 'c3',
        label: 'Ý c) Dùng từ để hỏi “Con gì” thay cho “Đàn chim gáy” và có dấu chấm hỏi (?)',
        keywords: ['con gì', 'bay về gù vang', 'thửa ruộng'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Con gì bay về gù vang cánh đồng, như hoà nhịp với tiếng hát trên các thửa ruộng?',
      },
    ],
    modelAnswer: `a) Cái gì trải xuống cánh đồng vàng óng, xua tan dần hơi lạnh mùa đông?
b) Cái gì ngả đầu vào nhau, thoang thoảng hương thơm?
c) Con gì bay về gù vang cánh đồng, như hoà nhịp với tiếng hát trên các thửa ruộng?`,
    hints: {
      step1: 'Thay bộ phận chủ ngữ bằng từ để hỏi thích hợp: sự vật/hiện tượng → “Cái gì”, con vật → “Con gì”.',
      step2: 'Giữ nguyên toàn bộ phần vị ngữ phía sau và thay dấu chấm (.) bằng dấu chấm hỏi (?).',
      step3: 'Đáp án: a) Cái gì trải xuống...?; b) Cái gì ngả đầu vào nhau...?; c) Con gì bay về gù vang...?',
    },
    rubricGuide: 'Đặt đúng từ hỏi, giữ nguyên vị ngữ và dùng dấu chấm hỏi (?) cho cả 3 câu (mỗi câu 1 điểm).',
  },

  // =========================================================================
  // TUẦN 21 · THỨ BA (tv_hk2_t21_t3)
  // =========================================================================
  {
    id: 'tv_t21_t3_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan21',
    lessonId: 'tv_hk2_t21_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    prompt: `Thêm chủ ngữ hoặc vị ngữ thích hợp để biến mỗi cụm từ sau thành câu hoàn chỉnh, rồi ghi rõ bộ phận vừa thêm là CN hay VN:
a) ... nhẹ lan khắp đó đây.
b) Con chuồn chuồn đỏ chót ...
c) Tiếng mưa rơi ...
d) ... bỗng vang lên.`,
    points: 2,
    minWords: 20,
    placeholder: 'Viết câu hoàn chỉnh và ghi rõ (Thêm CN) hoặc (Thêm VN) cho từng ý a), b), c), d)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Thêm Chủ ngữ phù hợp cho “nhẹ lan khắp đó đây” và ghi rõ Thêm CN',
        keywords: ['nhẹ lan khắp đó đây', 'cn', 'chủ ngữ'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Hương hoa bưởi nhẹ lan khắp đó đây. (Thêm CN)',
      },
      {
        id: 'c2',
        label: 'Ý b) Thêm Vị ngữ phù hợp cho “Con chuồn chuồn đỏ chót” và ghi rõ Thêm VN',
        keywords: ['chuồn chuồn đỏ chót', 'vn', 'vị ngữ'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Con chuồn chuồn đỏ chót đậu trên cành sen. (Thêm VN)',
      },
      {
        id: 'c3',
        label: 'Ý c) Thêm Vị ngữ phù hợp cho “Tiếng mưa rơi” và ghi rõ Thêm VN',
        keywords: ['tiếng mưa rơi', 'vn', 'vị ngữ'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Tiếng mưa rơi tí tách trên mái hiên. (Thêm VN)',
      },
      {
        id: 'c4',
        label: 'Ý d) Thêm Chủ ngữ phù hợp cho “bỗng vang lên” và ghi rõ Thêm CN',
        keywords: ['bỗng vang lên', 'cn', 'chủ ngữ'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Tiếng trống trường bỗng vang lên. (Thêm CN)',
      },
    ],
    modelAnswer: `a) Hương hoa bưởi nhẹ lan khắp đó đây. (Thêm CN)
b) Con chuồn chuồn đỏ chót đậu trên cành sen. (Thêm VN)
c) Tiếng mưa rơi tí tách trên mái hiên. (Thêm VN)
d) Tiếng trống trường bỗng vang lên. (Thêm CN)`,
    hints: {
      step1: 'Xác định cụm từ cho sẵn đã là Chủ ngữ (chỉ con vật, sự vật) hay Vị ngữ (chỉ hoạt động, trạng thái).',
      step2: 'Ý a và d thiếu Chủ ngữ → cần thêm CN; ý b và c thiếu Vị ngữ → cần thêm VN.',
      step3: 'Gợi ý: a) Hương hoa bưởi... (Thêm CN); b) ...đậu trên cành sen (Thêm VN); c) ...tí tách trên mái hiên (Thêm VN); d) Tiếng trống trường... (Thêm CN).',
    },
    rubricGuide: 'Hoàn thành câu hợp nghĩa, đủ dấu câu và ghi đúng (Thêm CN / Thêm VN) cho cả 4 ý (mỗi ý 0,5 điểm).',
  },
  {
    id: 'tv_t21_t3_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan21',
    lessonId: 'tv_hk2_t21_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Đặt 3 câu theo yêu cầu về loại danh từ làm Chủ ngữ và ghi rõ bộ phận Chủ ngữ (CN) ở mỗi câu:
a) Câu có chủ ngữ là danh từ chỉ người.
b) Câu có chủ ngữ là danh từ chỉ vật (đồ vật, con vật hoặc cây cối).
c) Câu có chủ ngữ là danh từ chỉ hiện tượng tự nhiên.`,
    points: 3,
    minWords: 20,
    placeholder: 'Viết 3 câu hoàn chỉnh và ghi rõ (CN) ở mỗi câu cho các ý a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Đặt câu có Chủ ngữ là danh từ chỉ người và chỉ rõ CN',
        keywords: ['cn', 'chủ ngữ'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'Cô giáo (CN) đang giảng bài rất say sưa.',
      },
      {
        id: 'c2',
        label: 'Ý b) Đặt câu có Chủ ngữ là danh từ chỉ vật và chỉ rõ CN',
        keywords: ['cn', 'chủ ngữ'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'Đàn gà con (CN) đang nhặt thóc ngoài sân.',
      },
      {
        id: 'c3',
        label: 'Ý c) Đặt câu có Chủ ngữ là danh từ chỉ hiện tượng tự nhiên (nắng, mưa, gió, bão, sấm, mây...) và chỉ rõ CN',
        keywords: ['nắng', 'mưa', 'gió', 'mây', 'bão', 'sương', 'chớp', 'sấm', 'trăng', 'tuyết'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'Ánh nắng ban mai (CN) chiếu rực rỡ xuống khu vườn.',
      },
    ],
    modelAnswer: `a) Cô giáo (CN) đang giảng bài rất say sưa.
b) Đàn gà con (CN) đang nhặt thóc ngoài sân.
c) Ánh nắng ban mai (CN) chiếu rực rỡ xuống khu vườn.`,
    hints: {
      step1: 'Danh từ chỉ người: cô giáo, bố, mẹ, bạn Lan, chú bộ đội...; chỉ vật: đàn gà, chiếc bàn, cây phượng...; chỉ hiện tượng tự nhiên: ánh nắng, cơn mưa, làn gió, đám mây...',
      step2: 'Dùng danh từ đó làm Chủ ngữ ở đầu câu, thêm Vị ngữ giàu hình ảnh và dấu chấm cuối câu.',
      step3: 'Đừng quên ghi chú rõ (CN) ngay sau bộ phận Chủ ngữ của từng câu.',
    },
    rubricGuide: 'Mỗi ý đặt đúng loại danh từ làm Chủ ngữ, câu trọn ý và chỉ rõ CN (mỗi ý 1 điểm).',
  },
  {
    id: 'tv_t21_t3_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan21',
    lessonId: 'tv_hk2_t21_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    contextPassage: `BỘ PHẬN CÂU CHO SẴN:
“Những chiếc lá non mới chui ra từ lòng mẹ ấy”`,
    prompt: `Từ bộ phận câu ở khung trên, hãy thực hiện 4 yêu cầu sau để tạo thành câu hoàn chỉnh theo các cách khác nhau:
a) Bỏ đi một từ (hoặc cụm từ) để tạo thành câu hoàn chỉnh.
b) Đổi vị trí một từ để tạo thành câu mới hợp lí.
c) Thêm bộ phận vị ngữ chỉ đặc điểm.
d) Thêm bộ phận vị ngữ chỉ hoạt động, trạng thái.`,
    points: 2,
    minWords: 28,
    placeholder: 'Viết 4 câu hoàn chỉnh tương ứng với 4 yêu cầu a), b), c), d)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Bỏ đi một từ/cụm từ (như bỏ “mới” và “ấy” hoặc bỏ “ấy”) tạo câu hoàn chỉnh',
        keywords: ['những chiếc lá non', 'chui ra', 'lòng mẹ'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Những chiếc lá non chui ra từ lòng mẹ.',
      },
      {
        id: 'c2',
        label: 'Ý b) Đổi vị trí một từ (như chuyển “mới” hoặc “ấy”) tạo câu hợp lí',
        keywords: ['lá non', 'lòng mẹ', 'chui ra'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Những chiếc lá non từ lòng mẹ ấy mới chui ra.',
      },
      {
        id: 'c3',
        label: 'Ý c) Giữ nguyên làm Chủ ngữ và thêm vị ngữ chỉ đặc điểm (xanh mướt, mỏng manh, non tơ...)',
        keywords: ['xanh', 'mỏng manh', 'non tơ', 'mềm', 'đẹp', 'tươi', 'mơn mởn'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Những chiếc lá non mới chui ra từ lòng mẹ ấy xanh mướt, mỏng manh.',
      },
      {
        id: 'c4',
        label: 'Ý d) Giữ nguyên làm Chủ ngữ và thêm vị ngữ chỉ hoạt động, trạng thái (đang vươn mình, đón nắng, rung rinh...)',
        keywords: ['đang', 'vươn', 'đón', 'rung rinh', 'đung đưa', 'ngơ ngác', 'nhìn', 'khẽ'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Những chiếc lá non mới chui ra từ lòng mẹ ấy đang vươn mình đón nắng sớm.',
      },
    ],
    modelAnswer: `a) Những chiếc lá non chui ra từ lòng mẹ.
b) Những chiếc lá non từ lòng mẹ ấy mới chui ra.
c) Những chiếc lá non mới chui ra từ lòng mẹ ấy xanh mướt, mỏng manh.
d) Những chiếc lá non mới chui ra từ lòng mẹ ấy đang vươn mình đón nắng sớm.`,
    hints: {
      step1: 'Từ “ấy” ở cuối biến cả chuỗi thành một cụm danh từ; bỏ “ấy” (và “mới”) hoặc chuyển vị trí từ “mới”/“ấy” sẽ tách rõ được Chủ ngữ và Vị ngữ.',
      step2: 'Ở ý c thêm tính từ chỉ màu sắc, hình dáng; ở ý d thêm động từ chỉ hoạt động, trạng thái của lá non.',
      step3: 'Gợi ý: a) Những chiếc lá non chui ra từ lòng mẹ. b) Những chiếc lá non từ lòng mẹ ấy mới chui ra. c) ...xanh mướt, mỏng manh. d) ...đang vươn mình đón nắng sớm.',
    },
    rubricGuide: 'Thực hiện đúng đủ 4 cách biến đổi thành câu hoàn chỉnh, viết hoa đầu câu và có dấu chấm (mỗi ý 0,5 điểm).',
  },

  // =========================================================================
  // TUẦN 21 · THỨ TƯ (tv_hk2_t21_t4)
  // =========================================================================
  {
    id: 'tv_t21_t4_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan21',
    lessonId: 'tv_hk2_t21_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T21_T4_LAURA,
    prompt: `Đọc trích đoạn “Bông hướng dương Laura” và trả lời các câu hỏi đọc hiểu sau:
a) Vì sao ban đầu Laura ngày càng thu bé lại, trở nên nhợt nhạt còn các bạn hướng dương lại xinh đẹp, vươn cao?
b) Chị Gió và các bạn hướng dương đã khuyên nhủ, giúp đỡ Laura thay đổi như thế nào?
c) Câu chuyện gửi gắm bài học quý gì về tình bạn và thái độ sống?`,
    points: 3,
    minWords: 36,
    placeholder: 'Trả lời đầy đủ, rõ ý cho từng câu hỏi a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Nêu đúng nguyên nhân: Laura lười biếng, chỉ thích ngủ, không đón nắng; các bạn dậy sớm đón ánh nắng mặt trời',
        keywords: ['lười biếng', 'ngủ', 'nắng', 'mặt trời', 'thức dậy', 'đón nắng'],
        minMatches: 3,
        points: 1,
        sampleDetail:
          'Vì Laura lười biếng, chỉ thích ngủ và không chịu đón ánh nắng mặt trời; còn các bạn luôn thức dậy sớm đón nắng nên ngày càng vươn cao, rực rỡ.',
      },
      {
        id: 'c2',
        label: 'Ý b) Nêu được lời khuyên của các bạn hướng dương và sự an ủi, vỗ về của chị Gió',
        keywords: ['hướng dương', 'chị gió', 'an ủi', 'vỗ về', 'khuyên', 'dậy sớm', 'tia nắng'],
        minMatches: 3,
        points: 1,
        sampleDetail:
          'Các bạn hướng dương đã chỉ ra nguyên nhân và bí quyết đón nắng; chị Gió dịu dàng an ủi, vỗ về và khuyên Laura hãy thức dậy sớm đón những tia nắng đầu tiên.',
      },
      {
        id: 'c3',
        label: 'Ý c) Rút ra bài học về việc lắng nghe bạn bè, chăm chỉ rèn luyện và trân trọng sự giúp đỡ',
        keywords: ['lắng nghe', 'chăm chỉ', 'rèn luyện', 'bạn bè', 'giúp đỡ', 'lời khuyên', 'thay đổi', 'không lười biếng'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Cần lắng nghe lời khuyên chân thành của bạn bè, chăm chỉ rèn luyện mỗi ngày và biết trân trọng sự giúp đỡ xung quanh.',
      },
    ],
    modelAnswer: `a) Vì Laura lười biếng, chỉ thích ngủ và không chịu đón ánh nắng mặt trời; còn các bạn luôn thức dậy sớm đón nắng nên ngày càng vươn cao, rực rỡ.
b) Các bạn hướng dương đã chỉ ra nguyên nhân và bí quyết đón nắng; chị Gió dịu dàng an ủi, vỗ về và khuyên Laura hãy thức dậy sớm đón những tia nắng đầu tiên.
c) Bài học quý: Cần biết lắng nghe lời khuyên chân thành của bạn bè, chăm chỉ rèn luyện mỗi ngày, không nên chủ quan lười biếng và biết trân trọng sự giúp đỡ của mọi người xung quanh.`,
    hints: {
      step1: 'Đọc lời giải thích của các bạn hướng dương ở đoạn đối thoại đầu tiên để trả lời ý a.',
      step2: 'Tìm lời nói và cử chỉ của các bạn hướng dương cùng chị Gió khi nghe tiếng khóc của Laura.',
      step3: 'Từ sự thay đổi của Laura, rút ra bài học cho bản thân về thái độ lắng nghe và tinh thần chăm chỉ.',
    },
    rubricGuide: 'Trả lời đầy đủ, bám sát ngữ liệu cho cả 3 câu hỏi đọc hiểu (mỗi ý 1 điểm).',
  },
  {
    id: 'tv_t21_t4_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan21',
    lessonId: 'tv_hk2_t21_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T21_T4_LAURA,
    prompt: `Luyện tập về Tính từ và Chủ ngữ – Vị ngữ theo văn bản “Bông hướng dương Laura”:
a) Tìm 4 tính từ miêu tả đặc điểm, trạng thái của Laura hoặc các bạn hướng dương trong đoạn văn trên.
b) Chọn 2 tính từ vừa tìm được, đặt 2 câu hoàn chỉnh rồi dùng dấu gạch chéo (/) tách Chủ ngữ và Vị ngữ của mỗi câu.`,
    points: 2,
    minWords: 20,
    placeholder: 'Liệt kê 4 tính từ ở ý a) và viết 2 câu có dấu (/) tách CN / VN ở ý b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Tìm được ít nhất 4 tính từ đúng trong đoạn văn (nhợt nhạt, tươi tắn, xinh đẹp, rực rỡ, xấu xí, thấp bé, khoẻ mạnh, rạng rỡ, thông minh, sáng suốt, buồn...)',
        keywords: [
          'nhợt nhạt',
          'tươi tắn',
          'xinh đẹp',
          'rực rỡ',
          'xấu xí',
          'thấp bé',
          'khoẻ mạnh',
          'khỏe mạnh',
          'rạng rỡ',
          'thông minh',
          'sáng suốt',
          'lười biếng',
          'buồn',
          'cao lớn',
        ],
        minMatches: 4,
        points: 1,
        sampleDetail: 'nhợt nhạt, tươi tắn, xinh đẹp, rực rỡ (hoặc xấu xí, thấp bé, khoẻ mạnh, rạng rỡ).',
      },
      {
        id: 'c2',
        label: 'Ý b) Đặt 2 câu hoàn chỉnh với 2 tính từ đã chọn và dùng dấu (/) tách rõ CN / VN',
        keywords: ['/'],
        minMatches: 1,
        points: 1,
        sampleDetail:
          'Những bông hướng dương / vươn mình rực rỡ dưới nắng mai. | Khuôn mặt của Laura / không còn nhợt nhạt nữa.',
      },
    ],
    modelAnswer: `a) 4 tính từ miêu tả đặc điểm, trạng thái trong đoạn văn: nhợt nhạt, tươi tắn, xinh đẹp, rực rỡ (có thể chọn: xấu xí, thấp bé, khoẻ mạnh, rạng rỡ).
b) Đặt 2 câu và tách CN / VN:
- Những bông hướng dương / vươn mình rực rỡ dưới nắng mai.
- Khuôn mặt của Laura / không còn nhợt nhạt nữa.`,
    hints: {
      step1: 'Tìm các từ chỉ đặc điểm ngoại hình, vẻ đẹp, sức sống của bông hoa trong bài đọc.',
      step2: 'Chọn 2 tính từ yêu thích (ví dụ: rực rỡ, nhợt nhạt, xinh đẹp, khoẻ mạnh) để đặt 2 câu có đủ CN – VN.',
      step3: 'Đặt dấu gạch chéo (/) giữa Chủ ngữ và Vị ngữ trong cả 2 câu.',
    },
    rubricGuide: 'Tìm đúng 4 tính từ trong bài (1đ); đặt 2 câu giàu hình ảnh và tách đúng CN / VN (1đ).',
  },

  // =========================================================================
  // TUẦN 21 · THỨ NĂM (tv_hk2_t21_t5)
  // =========================================================================
  {
    id: 'tv_t21_t5_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan21',
    lessonId: 'tv_hk2_t21_t5',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T21_T5_COC_BLANK,
    prompt: 'Chọn 9 từ ngữ trong kho từ cho sẵn điền vào chỗ trống (1)–(9) để hoàn thiện đoạn văn nêu tình cảm, cảm xúc về nhân vật Cóc trong “Cóc kiện trời”:',
    expression: '',
    points: 4.5,
    steps: [
      {
        id: 's1',
        label: 'Chỗ trống (1): ...về sự dũng cảm và (1)',
        placeholder: 'Nhập từ (1)',
        acceptedAnswers: ['mưu trí'],
        displayAnswer: 'mưu trí',
        points: 0.5,
      },
      {
        id: 's2',
        label: 'Chỗ trống (2): Cóc vốn là một con vật nhỏ bé và (2)',
        placeholder: 'Nhập từ (2)',
        acceptedAnswers: ['xấu xí'],
        displayAnswer: 'xấu xí',
        points: 0.5,
      },
      {
        id: 's3',
        label: 'Chỗ trống (3): ...muôn loài đều (3)',
        placeholder: 'Nhập từ (3)',
        acceptedAnswers: ['khổ sở'],
        displayAnswer: 'khổ sở',
        points: 0.5,
      },
      {
        id: 's4',
        label: 'Chỗ trống (4): ...cóc đã biết (4) một lực lượng mạnh...',
        placeholder: 'Nhập từ (4)',
        acceptedAnswers: ['tập hợp'],
        displayAnswer: 'tập hợp',
        points: 0.5,
      },
      {
        id: 's5',
        label: 'Chỗ trống (5): Qua (5) này, cóc thể hiện rõ sự thông minh...',
        placeholder: 'Nhập từ (5)',
        acceptedAnswers: ['cuộc chiến đấu'],
        displayAnswer: 'cuộc chiến đấu',
        points: 0.5,
      },
      {
        id: 's6',
        label: 'Chỗ trống (6): ...(6) được sức mạnh của mỗi con vật.',
        placeholder: 'Nhập từ (6)',
        acceptedAnswers: ['phát huy'],
        displayAnswer: 'phát huy',
        points: 0.5,
      },
      {
        id: 's7',
        label: 'Chỗ trống (7): ...Trời đã phải (7) thái độ, mời cóc vào thương lượng.',
        placeholder: 'Nhập từ (7)',
        acceptedAnswers: ['thay đổi'],
        displayAnswer: 'thay đổi',
        points: 0.5,
      },
      {
        id: 's8',
        label: 'Chỗ trống (8): ...lần sau nếu muốn mưa chỉ cần (8) báo hiệu.',
        placeholder: 'Nhập từ (8)',
        acceptedAnswers: ['nghiến răng'],
        displayAnswer: 'nghiến răng',
        points: 0.5,
      },
      {
        id: 's9',
        label: 'Chỗ trống (9): Mỗi khi cóc nghiến răng kèn kẹt thì sau đó thường có (9)',
        placeholder: 'Nhập từ (9)',
        acceptedAnswers: ['mưa'],
        displayAnswer: 'mưa',
        points: 0.5,
      },
    ],
    hints: {
      step1: 'Đọc câu liền trước và liền sau từng chỗ trống để chọn đúng từ ngữ theo mạch truyện “Cóc kiện trời”.',
      step2: 'Chú ý cụm từ quen thuộc: “dũng cảm và mưu trí”, “phát huy sức mạnh”, “thay đổi thái độ”, “nghiến răng báo hiệu”.',
      step3: 'Thứ tự: (1) mưu trí; (2) xấu xí; (3) khổ sở; (4) tập hợp; (5) cuộc chiến đấu; (6) phát huy; (7) thay đổi; (8) nghiến răng; (9) mưa.',
    },
    rubricGuide: 'Điền chính xác cả 9 từ ngữ vào đoạn văn (mỗi chỗ đúng 0,5 điểm).',
  },
  {
    id: 'tv_t21_t5_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan21',
    lessonId: 'tv_hk2_t21_t5',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T21_T5_COC_FULL,
    prompt: `Phân tích bố cục và cách thể hiện cảm xúc của đoạn văn về nhân vật Cóc ở khung trên:
a) Chép lại câu Mở đầu (giới thiệu nhân vật và ý kiến khái quát).
b) Cho biết phần Triển khai gồm những câu nào (từ câu nào đến câu nào)?
c) Tìm 3 từ ngữ trong đoạn văn nêu đặc điểm, phẩm chất đáng khâm phục của nhân vật Cóc.`,
    points: 3,
    minWords: 24,
    placeholder: 'Trả lời đầy đủ từng ý a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Xác định đúng Câu 1 làm câu Mở đầu',
        keywords: ['câu 1', 'cóc kiện trời', 'dũng cảm', 'mưu trí'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Câu 1: “Nhân vật cóc trong câu chuyện Cóc kiện trời để lại trong em ấn tượng sâu sắc về sự dũng cảm và mưu trí.”',
      },
      {
        id: 'c2',
        label: 'Ý b) Xác định phần Triển khai từ câu 2 đến câu 13',
        keywords: ['2', '13'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Phần Triển khai: Từ câu 2 đến câu 13.',
      },
      {
        id: 'c3',
        label: 'Ý c) Tìm đúng 3 từ ngữ nêu phẩm chất đáng khâm phục của Cóc (dũng cảm, mưu trí, thông minh, cứng cỏi, quyết tâm)',
        keywords: ['dũng cảm', 'mưu trí', 'thông minh', 'cứng cỏi', 'quyết tâm'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'dũng cảm, mưu trí, thông minh (hoặc cứng cỏi, quyết tâm).',
      },
    ],
    modelAnswer: `a) Câu Mở đầu là Câu 1: “Nhân vật cóc trong câu chuyện Cóc kiện trời để lại trong em ấn tượng sâu sắc về sự dũng cảm và mưu trí.”
b) Phần Triển khai gồm các câu từ câu 2 đến câu 13.
c) 3 từ ngữ nêu phẩm chất đáng khâm phục của nhân vật Cóc: dũng cảm, mưu trí, thông minh (có thể nêu thêm: cứng cỏi, quyết tâm).`,
    hints: {
      step1: 'Đoạn văn đã đánh số sẵn từ Câu 1 đến Câu 13 để em dễ đối chiếu.',
      step2: 'Câu 1 giới thiệu nhân vật Cóc và nêu ấn tượng khái quát; từ câu 2 đến câu 13 triển khai các chi tiết làm rõ phẩm chất của Cóc.',
      step3: 'Tìm các từ chỉ đức tính, phẩm chất tốt đẹp của Cóc ở Câu 1 và Câu 8.',
    },
    rubricGuide: 'Phân tích đúng câu Mở đầu (1đ), phạm vi phần Triển khai (1đ) và 3 từ ngữ chỉ phẩm chất (1đ).',
  },
  {
    id: 'tv_t21_t5_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan21',
    lessonId: 'tv_hk2_t21_t5',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt: `Rèn kĩ năng đọc soát và chỉnh sửa lỗi khi viết đoạn văn nêu cảm xúc về nhân vật:
a) Sửa lỗi thiếu thành phần chính (thiếu Chủ ngữ): “Đã dũng cảm dẫn các bạn lên thiên đình đòi mưa cho muôn loài.”
b) Sửa lỗi lạc sang kể lể, thiếu từ ngữ bộc lộ tình cảm: “Em đọc truyện Cóc kiện trời thấy cóc đi kiện Trời.”
c) Viết lại câu văn sau cho sinh động, giàu hình ảnh và cảm xúc hơn: “Trời làm mưa xuống cho muôn loài vui mừng.”`,
    points: 3,
    minWords: 28,
    placeholder: 'Viết lại từng câu đã chỉnh sửa cho các ý a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Bổ sung Chủ ngữ (Cóc / Chú cóc nhỏ bé...) để câu đủ CN – VN',
        keywords: ['cóc', 'dũng cảm', 'thiên đình', 'đòi mưa'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Cóc đã dũng cảm dẫn các bạn lên thiên đình đòi mưa cho muôn loài.',
      },
      {
        id: 'c2',
        label: 'Ý b) Bổ sung từ ngữ bộc lộ trực tiếp tình cảm, cảm xúc (khâm phục, yêu quý, ấn tượng, vô cùng...)',
        keywords: ['khâm phục', 'yêu quý', 'ấn tượng', 'cảm phục', 'xúc động', 'vô cùng', 'ngưỡng mộ', 'thích'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'Đọc truyện Cóc kiện trời, em vô cùng khâm phục sự mưu trí và lòng dũng cảm của chú cóc nhỏ bé.',
      },
      {
        id: 'c3',
        label: 'Ý c) Viết lại câu giàu hình ảnh và cảm xúc (mưa mát lành, tưới tắm, bừng tỉnh, vỡ oà...)',
        keywords: ['mưa', 'muôn loài'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Sau cuộc thương lượng, Trời đã trút xuống những cơn mưa mát lành, tưới tắm cho muôn loài đang khô héo bừng tỉnh trong niềm vui vỡ oà.',
      },
    ],
    modelAnswer: `a) Cóc đã dũng cảm dẫn các bạn lên thiên đình đòi mưa cho muôn loài.
b) Đọc truyện Cóc kiện trời, em vô cùng khâm phục sự mưu trí và lòng dũng cảm của chú cóc nhỏ bé.
c) Sau cuộc thương lượng, Trời đã trút xuống những cơn mưa mát lành, tưới tắm cho muôn loài đang khô héo bừng tỉnh trong niềm vui vỡ oà.`,
    hints: {
      step1: 'Câu a đang thiếu Chủ ngữ (“Ai đã dũng cảm dẫn các bạn...?”) → thêm Chủ ngữ “Cóc” hoặc “Chú cóc nhỏ bé”.',
      step2: 'Câu b cần thêm từ ngữ bộc lộ cảm xúc như “vô cùng khâm phục”, “rất ngưỡng mộ”, “thật ấn tượng”.',
      step3: 'Câu c thêm hình ảnh sinh động (những cơn mưa mát lành, tưới tắm muôn loài, niềm vui vỡ oà...).',
    },
    rubricGuide: 'Sửa đúng lỗi thiếu CN ở ý a (1đ); thể hiện rõ cảm xúc ở ý b (1đ); viết lại câu giàu hình ảnh ở ý c (1đ).',
  },

  // =========================================================================
  // TUẦN 21 · THỨ SÁU (tv_hk2_t21_t6)
  // =========================================================================
  {
    id: 'tv_t21_t6_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan21',
    lessonId: 'tv_hk2_t21_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T21_T6_GIOTSUONG,
    prompt: `Đọc đoạn văn cảm thụ câu chuyện “Giọt sương” và trả lời câu hỏi:
a) Giọt sương nhỏ và chị Vành Khuyên gây ấn tượng với người viết ở những phẩm chất nào?
b) Chép lại 1 câu đánh giá, khẳng định tình cảm của người viết ở phần Kết thúc.`,
    points: 2,
    minWords: 22,
    placeholder: 'Trả lời đầy đủ từng ý a) và b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Nêu đúng phẩm chất của Giọt sương nhỏ (khiêm tốn, tốt bụng, khao khát sống có ích) và chị Vành Khuyên (dịu dàng, tinh tế, khéo léo, ân cần, trân trọng cái đẹp)',
        keywords: ['khiêm tốn', 'tốt bụng', 'có ích', 'dịu dàng', 'tinh tế', 'khéo léo', 'ân cần', 'trân trọng'],
        minMatches: 3,
        points: 1,
        sampleDetail:
          'Giọt sương nhỏ: khiêm tốn, tốt bụng, biết nghĩ cho người khác và khao khát sống có ích. Chị Vành Khuyên: dịu dàng, tinh tế, khéo léo, ân cần và biết trân trọng cái đẹp.',
      },
      {
        id: 'c2',
        label: 'Ý b) Chép chính xác câu đánh giá, khẳng định ở cuối đoạn văn',
        keywords: ['nhân vật đáng mến', 'xuất sắc', 'thông điệp', 'trân trọng', 'ngợi ca'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          '“Quả thực, các nhân vật đáng mến đã hoàn thành xuất sắc nhiệm vụ, truyền tải trọn vẹn thông điệp ý nghĩa mà tác giả muốn gửi gắm.”',
      },
    ],
    modelAnswer: `a) Giọt sương nhỏ gây ấn tượng bởi sự khiêm tốn, tốt bụng, không kiêu căng và khao khát sống có ích trong những giây phút còn lại. Chị Vành Khuyên gây ấn tượng bởi sự dịu dàng, tinh tế, khéo léo, ân cần, biết thấu hiểu và trân trọng cái đẹp.
b) Câu đánh giá, khẳng định ở phần Kết thúc: “Quả thực, các nhân vật đáng mến đã hoàn thành xuất sắc nhiệm vụ, truyền tải trọn vẹn thông điệp ý nghĩa mà tác giả muốn gửi gắm.”`,
    hints: {
      step1: 'Đọc các câu giữa đoạn văn để tìm từ ngữ miêu tả tính cách của giọt sương nhỏ và chị Vành Khuyên.',
      step2: 'Đọc hai câu cuối đoạn văn để chọn câu đánh giá, khẳng định tình cảm của người viết.',
      step3: 'Chép chính xác nguyên văn câu cuối (đặt trong ngoặc kép) ở ý b.',
    },
    rubricGuide: 'Nêu đủ phẩm chất cả hai nhân vật (1đ); chép chính xác câu đánh giá ở phần Kết thúc (1đ).',
  },
  {
    id: 'tv_t21_t6_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan21',
    lessonId: 'tv_hk2_t21_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Nói và nghe (Kể chuyện: Bài học quý): Viết 3–4 câu kể lại ngắn gọn một bài học quý về tình bạn hoặc sự sẻ chia mà em từng đọc hoặc trải qua, rồi ghi rõ Chủ ngữ (CN) của câu đầu tiên.',
    points: 2,
    minWords: 28,
    placeholder: 'Viết 3–4 câu kể ngắn gọn bài học quý và ghi chú (CN) ở câu đầu tiên...',
    criteria: [
      {
        id: 'c1',
        label: 'Kể được câu chuyện/tình huống ngắn gọn về tình bạn hoặc sự sẻ chia (3–4 câu)',
        keywords: ['bạn', 'sẻ chia', 'chia sẻ', 'giúp đỡ', 'bài học', 'tình bạn', 'quan tâm', 'câu chuyện'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Câu chuyện Bài học quý đã dạy em biết sống sẻ chia với bạn bè. Lúc đầu chim sẻ hơi ích kỉ, chỉ ăn một mình, nhưng khi thấy chim chích sẵn lòng chia đôi mười hạt kê, sẻ đã nhận ra lỗi của mình.',
      },
      {
        id: 'c2',
        label: 'Nêu được bài học rút ra và xác định đúng Chủ ngữ (CN) của câu đầu tiên',
        keywords: ['cn', 'chủ ngữ', 'hiểu', 'bài học', 'chân thành'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Em hiểu rằng tình bạn chân thành luôn gắn liền với sự quan tâm và sẻ chia. (CN câu 1: Câu chuyện Bài học quý)',
      },
    ],
    modelAnswer: `Câu chuyện Bài học quý (CN) đã dạy em biết sống sẻ chia với bạn bè. Lúc đầu chim sẻ hơi ích kỉ, chỉ ăn một mình, nhưng khi thấy chim chích sẵn lòng chia đôi mười hạt kê, sẻ đã nhận ra lỗi của mình. Em hiểu rằng tình bạn chân thành luôn gắn liền với sự quan tâm và sẻ chia.`,
    hints: {
      step1: 'Em có thể nhớ lại câu chuyện “Bài học quý” (chim sẻ và chim chích chia hạt kê) hoặc một kỉ niệm sẻ chia với bạn cùng lớp.',
      step2: 'Viết gọn trong 3–4 câu: giới thiệu câu chuyện → sự việc chính → bài học rút ra.',
      step3: 'Ghi chú rõ (CN) ngay sau bộ phận Chủ ngữ của câu đầu tiên.',
    },
    rubricGuide: 'Đủ 3–4 câu mạch lạc về tình bạn/sẻ chia (1đ); rút ra bài học và xác định đúng CN câu 1 (1đ).',
  },
  {
    id: 'tv_t21_t6_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan21',
    lessonId: 'tv_hk2_t21_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt:
      'Thực hành viết đoạn văn (8–10 câu) nêu tình cảm, cảm xúc của em về một nhân vật trong câu chuyện hoặc bài thơ đã đọc, đã nghe (ví dụ: Laura, Cóc, giọt sương, người bà hoặc ông nhạc sĩ). Đảm bảo đủ 3 phần Mở đầu – Triển khai – Kết thúc, câu văn đủ CN – VN và đúng chính tả.',
    points: 4,
    minWords: 75,
    placeholder: 'Viết đoạn văn hoàn chỉnh 8–10 câu nêu tình cảm, cảm xúc về nhân vật văn học em yêu thích...',
    criteria: [
      {
        id: 'c1',
        label: 'Mở đầu: Giới thiệu tên nhân vật, tên câu chuyện/bài thơ và ấn tượng, tình cảm khái quát',
        keywords: ['nhân vật', 'câu chuyện', 'truyện', 'bài thơ', 'ấn tượng', 'yêu mến', 'khâm phục', 'yêu thích'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Câu chuyện “Bông hướng dương Laura” đã để lại trong em ấn tượng sâu sắc về nhân vật Laura đáng yêu.',
      },
      {
        id: 'c2',
        label: 'Triển khai: Nêu đặc điểm, chi tiết/hành động ấn tượng gắn với nhân vật',
        keywords: ['hành động', 'chi tiết', 'dũng cảm', 'khiêm tốn', 'chăm chỉ', 'thay đổi', 'tốt bụng', 'mưu trí', 'hi sinh', 'vươn'],
        minMatches: 2,
        points: 1.5,
        sampleDetail:
          'Từ một bông hoa lười biếng, nhờ lắng nghe lời khuyên của chị Gió và các bạn, Laura đã chăm chỉ thức dậy sớm đón nắng để trở nên khoẻ mạnh, rực rỡ.',
      },
      {
        id: 'c3',
        label: 'Triển khai & Kết thúc: Bộc lộ cảm xúc trực tiếp và khẳng định tình cảm, bài học rút ra',
        keywords: ['xúc động', 'khâm phục', 'trân trọng', 'biết bao', 'vô cùng', 'yêu quý', 'bài học', 'học tập'],
        minMatches: 2,
        points: 1.5,
        sampleDetail:
          'Em vô cùng yêu quý sự biết sửa sai của Laura và tự nhủ sẽ luôn chăm chỉ, biết lắng nghe như bạn ấy.',
      },
    ],
    modelAnswer: `Câu chuyện “Cóc kiện trời” là truyện cổ tích em vô cùng yêu thích, trong đó nhân vật chú cóc nhỏ bé để lại cho em niềm khâm phục sâu sắc. Cóc vốn có dáng vẻ nhỏ bé, xấu xí nhưng lại mang trong mình trái tim quả cảm và trí tuệ mưu trí hơn người. Khi hạ giới gặp hạn hán nặng nề, muôn loài khốn khổ, cóc không hề sợ hãi mà quyết tâm lên tận thiên đình đòi Trời làm mưa. Em thật sự ấn tượng với cách cóc đoàn kết bạn bè như cua, gấu, ong, cáo và sắp xếp đội hình tài tình để chiến thắng quân nhà Trời. Nhờ sự cứng cỏi, kiên quyết của một thủ lĩnh tí hon, Trời đã phải thay đổi thái độ và hứa mỗi khi cóc nghiến răng báo hiệu sẽ làm mưa xuống. Qua hành động dũng cảm ấy, em cảm nhận rõ sức mạnh của trí thông minh và tinh thần đoàn kết. Hình ảnh chú cóc tuy nhỏ bé mà phi thường khiến em vừa yêu mến vừa ngưỡng mộ biết bao! Nhân vật cóc đã dạy cho em bài học quý giá về lòng dũng cảm và niềm tin vào lẽ phải trong cuộc sống.`,
    hints: {
      step1: 'Mở đầu (1–2 câu): Giới thiệu tên nhân vật, tên tác phẩm và cảm xúc chung của em.',
      step2: 'Triển khai (5–6 câu): Nêu đặc điểm, việc làm đáng nhớ của nhân vật xen kẽ từ ngữ bộc lộ cảm xúc (vô cùng, khâm phục, xúc động, yêu mến...).',
      step3: 'Kết thúc (1–2 câu): Đánh giá, khẳng định tình cảm bền chặt và bài học em học được từ nhân vật.',
    },
    rubricGuide:
      'Đủ 8–10 câu, bố cục 3 phần rõ ràng (Mở đầu 1đ; Triển khai chi tiết + cảm xúc 1,5đ; Kết thúc + diễn đạt đủ CN–VN, đúng chính tả 1,5đ).',
  },
];
