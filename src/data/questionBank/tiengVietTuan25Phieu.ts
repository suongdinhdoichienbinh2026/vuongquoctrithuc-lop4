import { Question } from '../../types/curriculum';

// =========================================================================
// NGỮ LIỆU ĐỌC HIỂU — BỘ PHIẾU LUYỆN TẬP MỞ RỘNG – NÂNG CAO TUẦN 25
// Chủ điểm: Uống nước nhớ nguồn (5 phiếu: Thứ Hai – Thứ Sáu)
// =========================================================================

const PASSAGE_T25_T2_PHONGTHU = `ĐOẠN VĂN CỦA TÁC GIẢ PHONG THU
“Cây đu đủ kia, ai trồng? Trang chẳng biết. Khi đến đây, Trang thấy nó đã có quả rồi. Bây giờ, cây mướp này cũng thế thôi. Khi chú cháu Trang đi, cây mướp sẽ cho quả người đến đây ở như cây đu đủ kia cho Thắng và Trang quả vậy. Sớm hôm sau, hai chú cháu Trang rời gian nhà tập thể để đi nơi khác. Ra đến đường cái rồi, khi ngoảnh lại, hai chú cháu vẫn thấy cả giàn hoa mướp vàng như đàn bướm đẹp vẫy theo...”
(Phong Thu)`;

const PASSAGE_T25_T3_ME_BLANK = `ĐOẠN VĂN VIẾT VỀ MẸ CẦN ĐIỀN TRẠNG NGỮ
Kho trạng ngữ cho sẵn: Mỗi sáng, Ở nhà, Hằng ngày

(1) ..............., em được mẹ chăm sóc rất chu đáo. (2) ..............., mẹ nấu cơm, giặt áo quần cho em, đưa em đến trường, hướng dẫn em làm bài tập. (3) ..............., mỗi chiều, em đều có mẹ kề bên yêu thương, chăm chút.`;

const PASSAGE_T25_T4_NGUOIBAN = `ĐOẠN TRÍCH CÂU CHUYỆN “NGƯỜI BẠN THÂN THIẾT” (Nguyễn Hoa)
“Mảnh vườn nhỏ xinh của ông nội chính là xứ sở diệu kì của riêng tôi. Nơi ấy tràn ngập màu xanh của những cây ăn quả và hương thơm của các loài hoa. Mỗi khi dạo chơi trong khu vườn, cây bưởi chính là người bạn thân thiết nhất để tôi ngả lưng đọc sách, tận hưởng làn gió mát.
Chẳng biết cây bưởi đã ở đó tự bao giờ mà to lớn đến vậy. Thân cây cao ngất sừng sững, oai vệ như một người khổng lồ canh gác cho khu vườn. Bưởi ta khoác lên mình bộ áo giáp màu nâu sẫm, xù xì có vài mảng mốc trắng. Ngồi dưới gốc cây, tôi đưa mắt ngắm nhìn những cành bưởi vươn dài như những cánh tay đang âu yếm muốn chạm tới khoảng trời xanh biếc. Trên những “cánh tay” ấy chính là lá bưởi non như những trái tim xanh nhỏ xinh đang rung rinh trong gió...
Mỗi độ thu về, những quả bưởi chuyển dần sang màu vàng ươm như đèn lồng thắp sáng cả khu vườn nhà ông tôi. Ngắm nhìn cây bưởi già nơi góc vườn, tôi khẽ thì thầm: “Bưởi ơi, cảm ơn vì đã cho trái ngọt bao mùa qua”.”
(Nguyễn Hoa – Tập làm văn 4)`;

const PASSAGE_T25_T5_LEDANGHUONG_BLANK = `BÀI VĂN THUẬT LẠI SỰ VIỆC “LỄ DÂNG HƯƠNG NGÀY 27 THÁNG 7”
Các câu văn cho sẵn:
(A) Tiếp theo là lễ dâng hoa, dâng hương.
(B) Nhân ngày Thương binh – Liệt sĩ 27 tháng 7, trường em tổ chức các hoạt động tri ân, tưởng niệm các anh hùng, liệt sĩ.
(C) Từ ngày hôm trước, cô Tổng phụ trách Đội đã phân công các lớp khối 4 và khối 5 dọn dẹp, nhổ cỏ ở nghĩa trang liệt sĩ của xã.
(D) Chúng em xin hứa sẽ cố gắng chăm chỉ học tập, rèn luyện để xứng đáng với sự hi sinh to lớn của các anh hùng, liệt sĩ.

(1) ............... Đây là hoạt động diễn ra hằng năm ở trường em. Tất cả các lớp trong trường đều tham gia sự kiện này.
(2) ............... Mỗi lớp một việc, lớp nhổ cỏ bên trong, lớp quét dọn sạch sẽ khuôn viên. Sau một buổi chiều, chúng em đã hoàn thành công việc.
Hôm sau, đúng 8 giờ sáng, thầy cô và học sinh toàn trường có mặt tại nghĩa trang liệt sĩ. Trong không khí trang nghiêm, toàn trường dành một phút mặc niệm. (3) ............... Sau đó, thầy cô và các bạn đến từng phần mộ, thành kính thắp hương tri ân.
Buổi lễ thể hiện lòng biết ơn sâu sắc của học sinh trường em đối với các anh hùng, liệt sĩ. (4) ...............`;

const PASSAGE_T25_T5_LEDANGHUONG_FULL = `BÀI VĂN HOÀN CHỈNH “LỄ DÂNG HƯƠNG NGÀY 27 THÁNG 7”
(Đoạn 1) Nhân ngày Thương binh – Liệt sĩ 27 tháng 7, trường em tổ chức các hoạt động tri ân, tưởng niệm các anh hùng, liệt sĩ. Đây là hoạt động diễn ra hằng năm ở trường em. Tất cả các lớp trong trường đều tham gia sự kiện này.
(Đoạn 2) Từ ngày hôm trước, cô Tổng phụ trách Đội đã phân công các lớp khối 4 và khối 5 dọn dẹp, nhổ cỏ ở nghĩa trang liệt sĩ của xã. Mỗi lớp một việc, lớp nhổ cỏ bên trong, lớp quét dọn sạch sẽ khuôn viên. Sau một buổi chiều, chúng em đã hoàn thành công việc.
(Đoạn 3) Hôm sau, đúng 8 giờ sáng, thầy cô và học sinh toàn trường có mặt tại nghĩa trang liệt sĩ. Trong không khí trang nghiêm, toàn trường dành một phút mặc niệm. Tiếp theo là lễ dâng hoa, dâng hương. Sau đó, thầy cô và các bạn đến từng phần mộ, thành kính thắp hương tri ân.
(Đoạn 4) Buổi lễ thể hiện lòng biết ơn sâu sắc của học sinh trường em đối với các anh hùng, liệt sĩ. Chúng em xin hứa sẽ cố gắng chăm chỉ học tập, rèn luyện để xứng đáng với sự hi sinh to lớn của các anh hùng, liệt sĩ.`;

export const TIENG_VIET_TUAN25_PHIEU_QUESTIONS: Question[] = [
  // =========================================================================
  // TUẦN 25 · THỨ HAI (tv_hk2_t25_t2)
  // =========================================================================
  {
    id: 'tv_t25_t2_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan25',
    lessonId: 'tv_hk2_t25_t2',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T25_T2_PHONGTHU,
    prompt: 'Đọc đoạn văn của Phong Thu ở khung trên và xếp 6 Trạng ngữ có trong đoạn văn vào 2 nhóm thích hợp:',
    instruction: 'Kéo hoặc chạm chọn từng Trạng ngữ vào nhóm Trạng ngữ chỉ thời gian hoặc Trạng ngữ chỉ nơi chốn.',
    points: 3,
    items: [
      { id: 'tn1', label: 'Khi đến đây' },
      { id: 'tn2', label: 'Bây giờ' },
      { id: 'tn3', label: 'Khi chú cháu Trang đi' },
      { id: 'tn4', label: 'Sớm hôm sau' },
      { id: 'tn5', label: 'Ra đến đường cái rồi' },
      { id: 'tn6', label: 'khi ngoảnh lại' },
    ],
    zones: [
      {
        id: 'thoi_gian',
        label: 'Trạng ngữ chỉ thời gian',
        description: 'Trả lời cho câu hỏi Khi nào? / Bao giờ?',
        acceptedItemIds: ['tn1', 'tn2', 'tn3', 'tn4', 'tn6'],
        pointsPerItem: 0.5,
      },
      {
        id: 'noi_chon',
        label: 'Trạng ngữ chỉ nơi chốn',
        description: 'Trả lời cho câu hỏi Ở đâu? / Đến đâu?',
        acceptedItemIds: ['tn5'],
        pointsPerItem: 0.5,
      },
    ],
    hints: {
      step1: 'Các cụm bắt đầu bằng “Khi...”, “Bây giờ”, “Sớm hôm sau” đều xác định thời điểm diễn ra sự việc → Trạng ngữ chỉ thời gian.',
      step2: '“Ra đến đường cái rồi” chỉ địa điểm (nơi chốn kết thúc chặng đi từ nhà ra đường lớn).',
      step3: 'TN thời gian: Khi đến đây, Bây giờ, Khi chú cháu Trang đi, Sớm hôm sau, khi ngoảnh lại. TN nơi chốn: Ra đến đường cái rồi.',
    },
    rubricGuide: 'Phân loại chính xác cả 6 Trạng ngữ vào 2 nhóm (mỗi mục đúng 0,5 điểm).',
  },
  {
    id: 'tv_t25_t2_b2a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan25',
    lessonId: 'tv_hk2_t25_t2',
    examIds: [],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    prompt: 'Nối Trạng ngữ ở cột trái với vế câu thích hợp ở cột phải để tạo thành câu văn trọn vẹn:',
    instruction: 'Chọn từng Trạng ngữ bên trái rồi nối với vế câu phù hợp bên phải.',
    leftColumnTitle: 'Trạng ngữ',
    rightColumnTitle: 'Vế câu (Chủ ngữ – Vị ngữ)',
    points: 2,
    pairs: [
      { id: 'a', leftText: 'a. Trên đường phố,', rightText: 'người và xe đi lại tấp nập.' },
      { id: 'b', leftText: 'b. Trước cổng trường,', rightText: 'các bạn học sinh đã tập trung đông đủ.' },
      { id: 'c', leftText: 'c. Trong khoảng đêm sâu thẳm,', rightText: 'mặt trời nhô lên đỏ ửng cả một vùng.' },
      { id: 'd', leftText: 'd. Cứ vào khoảng năm giờ sáng,', rightText: 'tiếng gà lại rộn rã vang lên khắp xóm.' },
    ],
    rightOrder: ['c', 'd', 'a', 'b'],
    hints: {
      step1: 'Gắn mỗi không gian/thời gian với hình ảnh phù hợp: đường phố → người và xe; cổng trường → các bạn học sinh.',
      step2: 'Năm giờ sáng → tiếng gà gáy vang khắp xóm; khoảng đêm sâu thẳm → mặt trời bắt đầu nhô lên đỏ ửng.',
      step3: 'Kết quả nối: a – người và xe...; b – các bạn học sinh...; c – mặt trời nhô lên...; d – tiếng gà lại rộn rã...',
    },
    rubricGuide: 'Nối chính xác cả 4 cặp Trạng ngữ – vế câu (mỗi cặp đúng 0,5 điểm).',
  },
  {
    id: 'tv_t25_t2_b2b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan25',
    lessonId: 'tv_hk2_t25_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    contextPassage: `HAI CÂU CẦN ĐẶT CÂU HỎI CHO BỘ PHẬN TRẠNG NGỮ:
a) Trước cổng trường, các bạn học sinh đã tập trung đông đủ.
b) Cứ vào khoảng năm giờ sáng, tiếng gà lại rộn rã vang lên khắp xóm.`,
    prompt: `Đặt câu hỏi cho bộ phận Trạng ngữ ở đầu mỗi câu trong khung trên:
a) Đặt câu hỏi cho Trạng ngữ “Trước cổng trường”.
b) Đặt câu hỏi cho Trạng ngữ “Cứ vào khoảng năm giờ sáng”.`,
    points: 2,
    minWords: 16,
    placeholder: 'Viết 2 câu hỏi có dấu chấm hỏi (?) cho từng ý a) và b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Dùng từ hỏi “Ở đâu” thay cho “Trước cổng trường” và kết thúc bằng dấu chấm hỏi (?)',
        keywords: ['ở đâu', 'các bạn học sinh', 'đông đủ'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Ở đâu các bạn học sinh đã tập trung đông đủ?',
      },
      {
        id: 'c2',
        label: 'Ý b) Dùng từ hỏi “Khi nào” hoặc “Bao giờ” thay cho “Cứ vào khoảng năm giờ sáng” và có dấu chấm hỏi (?)',
        keywords: ['khi nào', 'bao giờ', 'tiếng gà', 'khắp xóm'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Khi nào (hoặc Bao giờ) tiếng gà lại rộn rã vang lên khắp xóm?',
      },
    ],
    modelAnswer: `a) Ở đâu các bạn học sinh đã tập trung đông đủ? (Hoặc: Các bạn học sinh đã tập trung đông đủ ở đâu?)
b) Khi nào (hoặc Bao giờ) tiếng gà lại rộn rã vang lên khắp xóm?`,
    hints: {
      step1: 'Trạng ngữ chỉ nơi chốn (“Trước cổng trường”) → thay bằng từ để hỏi “Ở đâu?”.',
      step2: 'Trạng ngữ chỉ thời gian (“Cứ vào khoảng năm giờ sáng”) → thay bằng từ để hỏi “Khi nào?” hoặc “Bao giờ?”.',
      step3: 'Giữ nguyên vế Chủ ngữ – Vị ngữ phía sau và kết thúc bằng dấu chấm hỏi (?).',
    },
    rubricGuide: 'Đặt đúng từ để hỏi và giữ nguyên nội dung vế câu cho cả 2 ý (mỗi ý 1 điểm).',
  },
  {
    id: 'tv_t25_t2_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan25',
    lessonId: 'tv_hk2_t25_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Đặt câu và biến đổi Trạng ngữ nâng cao theo yêu cầu sau:
a) Đặt 1 câu có Trạng ngữ chỉ thời gian bắt đầu bằng từ “Khi”.
b) Đặt 1 câu có Trạng ngữ chỉ nơi chốn bắt đầu bằng từ “Nơi”.
c) Thay Trạng ngữ “Chiều tà” bằng cụm Trạng ngữ bắt đầu bằng “Khi” để câu văn gợi tả hơn: “Chiều tà, trên các sườn đồi, từng đàn trâu no cỏ lững thững về chuồng.”`,
    points: 3,
    minWords: 24,
    placeholder: 'Viết 3 câu hoàn chỉnh tương ứng với từng yêu cầu a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Đặt câu có Trạng ngữ chỉ thời gian bắt đầu bằng “Khi” và ngăn cách bằng dấu phẩy',
        keywords: ['khi', ','],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Khi tiếng trống trường vang lên, chúng em nhanh chóng xếp hàng vào lớp.',
      },
      {
        id: 'c2',
        label: 'Ý b) Đặt câu có Trạng ngữ chỉ nơi chốn bắt đầu bằng “Nơi” và ngăn cách bằng dấu phẩy',
        keywords: ['nơi', ','],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Nơi đầu làng, cây đa cổ thụ vẫn sừng sững toả bóng mát.',
      },
      {
        id: 'c3',
        label: 'Ý c) Thay “Chiều tà” bằng cụm “Khi...” gợi tả hoàng hôn/nắng chiều và giữ nguyên phần còn lại của câu',
        keywords: ['khi', 'trên các sườn đồi', 'đàn trâu no cỏ lững thững về chuồng'],
        minMatches: 3,
        points: 1,
        sampleDetail:
          'Khi ánh hoàng hôn buông xuống, trên các sườn đồi, từng đàn trâu no cỏ lững thững về chuồng.',
      },
    ],
    modelAnswer: `a) Khi tiếng trống trường vang lên, chúng em nhanh chóng xếp hàng vào lớp.
b) Nơi đầu làng, cây đa cổ thụ vẫn sừng sững toả bóng mát.
c) Khi ánh hoàng hôn buông xuống (hoặc: Khi nắng chiều nhạt dần), trên các sườn đồi, từng đàn trâu no cỏ lững thững về chuồng.`,
    hints: {
      step1: 'Ý a: “Khi + một sự việc diễn ra làm mốc thời gian, + CN – VN.”',
      step2: 'Ý b: “Nơi + một địa điểm quen thuộc (đầu làng, sân trường, góc vườn...), + CN – VN.”',
      step3: 'Ý c: Diễn đạt hình ảnh “Chiều tà” sinh động hơn bằng “Khi ánh hoàng hôn buông xuống” hoặc “Khi mặt trời khuất dần sau rặng núi”.',
    },
    rubricGuide: 'Đặt đúng cấu trúc Trạng ngữ và dấu phẩy cho cả 3 ý (mỗi ý 1 điểm).',
  },

  // =========================================================================
  // TUẦN 25 · THỨ BA (tv_hk2_t25_t3)
  // =========================================================================
  {
    id: 'tv_t25_t3_b1a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan25',
    lessonId: 'tv_hk2_t25_t3',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T25_T3_ME_BLANK,
    prompt: 'Chọn các trạng ngữ thích hợp trong kho cho sẵn (“Mỗi sáng”, “Ở nhà”, “Hằng ngày”) điền vào chỗ trống (1)–(3) để hoàn thiện đoạn văn viết về mẹ:',
    expression: '',
    points: 1.5,
    steps: [
      {
        id: 'm1',
        label: 'Chỗ trống (1): (1), em được mẹ chăm sóc rất chu đáo.',
        placeholder: 'Nhập trạng ngữ (1)',
        acceptedAnswers: ['Hằng ngày'],
        displayAnswer: 'Hằng ngày',
        points: 0.5,
      },
      {
        id: 'm2',
        label: 'Chỗ trống (2): (2), mẹ nấu cơm, giặt áo quần cho em, đưa em đến trường...',
        placeholder: 'Nhập trạng ngữ (2)',
        acceptedAnswers: ['Mỗi sáng'],
        displayAnswer: 'Mỗi sáng',
        points: 0.5,
      },
      {
        id: 'm3',
        label: 'Chỗ trống (3): (3), mỗi chiều, em đều có mẹ kề bên yêu thương, chăm chút.',
        placeholder: 'Nhập trạng ngữ (3)',
        acceptedAnswers: ['Ở nhà'],
        displayAnswer: 'Ở nhà',
        points: 0.5,
      },
    ],
    hints: {
      step1: 'Quan sát câu 3 đã có sẵn “mỗi chiều” nên chỗ trống (3) phải điền Trạng ngữ chỉ nơi chốn (“Ở nhà”) để không mâu thuẫn thời gian.',
      step2: 'Câu 1 khái quát việc mẹ chăm sóc đều đặn → “Hằng ngày”; câu 2 nêu việc “đưa em đến trường” → “Mỗi sáng”.',
      step3: 'Đáp án: (1) Hằng ngày; (2) Mỗi sáng; (3) Ở nhà.',
    },
    rubricGuide: 'Điền đúng cả 3 Trạng ngữ hợp logic ngữ cảnh (mỗi chỗ đúng 0,5 điểm).',
  },
  {
    id: 'tv_t25_t3_b1b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan25',
    lessonId: 'tv_hk2_t25_t3',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'co_ban',
    prompt: 'Phân loại 3 Trạng ngữ vừa điền (“Mỗi sáng”, “Ở nhà”, “Hằng ngày”) vào đúng nhóm thông tin mà chúng bổ sung:',
    instruction: 'Xếp từng Trạng ngữ vào nhóm Trạng ngữ chỉ thời gian hoặc Trạng ngữ chỉ nơi chốn.',
    points: 1.5,
    items: [
      { id: 't1', label: 'Mỗi sáng' },
      { id: 't2', label: 'Ở nhà' },
      { id: 't3', label: 'Hằng ngày' },
    ],
    zones: [
      {
        id: 'thoi_gian',
        label: 'Trạng ngữ chỉ thời gian',
        description: 'Cho biết thời điểm diễn ra sự việc',
        acceptedItemIds: ['t1', 't3'],
        pointsPerItem: 0.5,
      },
      {
        id: 'noi_chon',
        label: 'Trạng ngữ chỉ nơi chốn',
        description: 'Cho biết địa điểm diễn ra sự việc',
        acceptedItemIds: ['t2'],
        pointsPerItem: 0.5,
      },
    ],
    hints: {
      step1: '“Mỗi sáng” và “Hằng ngày” trả lời cho câu hỏi “Khi nào?” → Trạng ngữ chỉ thời gian.',
      step2: '“Ở nhà” trả lời cho câu hỏi “Ở đâu?” → Trạng ngữ chỉ nơi chốn.',
      step3: 'TN thời gian: Mỗi sáng, Hằng ngày; TN nơi chốn: Ở nhà.',
    },
    rubricGuide: 'Xếp chính xác cả 3 Trạng ngữ (mỗi từ đúng 0,5 điểm).',
  },
  {
    id: 'tv_t25_t3_b2a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan25',
    lessonId: 'tv_hk2_t25_t3',
    examIds: [],
    type: 'multi_part_choice',
    difficulty: 'van_dung',
    prompt: 'Ôn tập biện pháp nghệ thuật Nhân hoá: Xác định câu nào sau đây có sử dụng hình ảnh nhân hoá và câu nào không:',
    trueLabel: 'Có nhân hoá',
    falseLabel: 'Không nhân hoá',
    points: 2.5,
    statements: [
      {
        id: 'nh1',
        label: 'A',
        text: 'Tuổi thơ chở đầy cổ tích.',
        isTrue: true,
        points: 0.5,
        explanation: '“Tuổi thơ” được gán hoạt động “chở” như con người/phương tiện nên có nhân hoá.',
      },
      {
        id: 'nh2',
        label: 'B',
        text: 'Lời mẹ hát đưa con đi cùng đất nước.',
        isTrue: true,
        points: 0.5,
        explanation: '“Lời mẹ hát” được nhân hoá bằng hoạt động “đưa” (dẫn dắt con đi).',
      },
      {
        id: 'nh3',
        label: 'C',
        text: 'Nhịp võng ca dao chòng chành.',
        isTrue: false,
        points: 0.5,
        explanation: '“Chòng chành” là từ gợi tả trạng thái nghiêng ngả tự nhiên của chiếc võng, chưa có hoạt động/tính cách của con người nên không phải nhân hoá.',
      },
      {
        id: 'nh4',
        label: 'D',
        text: 'Thời gian chạy qua tóc mẹ.',
        isTrue: true,
        points: 0.5,
        explanation: '“Thời gian” được nhân hoá qua động từ “chạy qua” như một sinh thể đang di chuyển.',
      },
      {
        id: 'nh5',
        label: 'E',
        text: 'Lời ru chắp cho con đôi cánh.',
        isTrue: true,
        points: 0.5,
        explanation: '“Lời ru” được nhân hoá qua hành động “chắp” (nâng đỡ, trao cho con đôi cánh ước mơ).',
      },
    ],
    hints: {
      step1: 'Biện pháp nhân hoá gán cho sự vật/hiện tượng những hành động, cử chỉ, lời nói vốn của con người.',
      step2: 'Kiểm tra từng câu: A (chở), B (đưa), D (chạy qua), E (chắp) đều là hoạt động gán cho sự vật trừu tượng; riêng C chỉ tả trạng thái “chòng chành”.',
      step3: 'Đáp án: A, B, D, E có nhân hoá; C không có nhân hoá.',
    },
    rubricGuide: 'Xác định đúng cả 5 câu (mỗi câu đúng 0,5 điểm).',
  },
  {
    id: 'tv_t25_t3_b2b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan25',
    lessonId: 'tv_hk2_t25_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: `4 CÂU CÓ SỬ DỤNG HÌNH ẢNH NHÂN HOÁ:
• A. Tuổi thơ chở đầy cổ tích.
• B. Lời mẹ hát đưa con đi cùng đất nước.
• D. Thời gian chạy qua tóc mẹ.
• E. Lời ru chắp cho con đôi cánh.`,
    prompt: 'Chép lại các từ ngữ dùng để nhân hoá trong 4 câu ở khung trên:',
    points: 2,
    minWords: 6,
    placeholder: 'Liệt kê 4 từ ngữ nhân hoá trong các câu A, B, D, E...',
    criteria: [
      {
        id: 'c1',
        label: 'Tìm đúng từ nhân hoá ở câu A (“chở”)',
        keywords: ['chở'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'chở (tuổi thơ chở đầy cổ tích)',
      },
      {
        id: 'c2',
        label: 'Tìm đúng từ nhân hoá ở câu B (“đưa”)',
        keywords: ['đưa'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'đưa (lời mẹ hát đưa con)',
      },
      {
        id: 'c3',
        label: 'Tìm đúng từ nhân hoá ở câu D (“chạy qua” hoặc “chạy”)',
        keywords: ['chạy'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'chạy qua (thời gian chạy qua)',
      },
      {
        id: 'c4',
        label: 'Tìm đúng từ nhân hoá ở câu E (“chắp”)',
        keywords: ['chắp'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'chắp (lời ru chắp cho con đôi cánh)',
      },
    ],
    modelAnswer: 'Các từ ngữ dùng để nhân hoá: chở (tuổi thơ chở đầy cổ tích); đưa (lời mẹ hát đưa con); chạy qua (thời gian chạy qua); chắp (lời ru chắp cánh).',
    hints: {
      step1: 'Tìm động từ chỉ hành động gán cho “tuổi thơ”, “lời mẹ hát”, “thời gian” và “lời ru”.',
      step2: 'Mỗi câu có 1 từ/cụm động từ nhân hoá nổi bật.',
      step3: '4 từ ngữ cần chép: chở, đưa, chạy qua, chắp.',
    },
    rubricGuide: 'Chép đúng cả 4 từ ngữ nhân hoá (mỗi từ đúng 0,5 điểm).',
  },
  {
    id: 'tv_t25_t3_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan25',
    lessonId: 'tv_hk2_t25_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt:
      'Viết đoạn văn ngắn (3–4 câu) kể về những việc mẹ đã làm cho em hoặc tả cảnh đẹp quê hương em, trong đó có sử dụng ít nhất 1 Trạng ngữ chỉ thời gian, 1 Trạng ngữ chỉ nơi chốn và 1 hình ảnh nhân hoá (ghi chú rõ (TN) sau các Trạng ngữ).',
    points: 3,
    minWords: 32,
    placeholder: 'Viết đoạn văn 3–4 câu có đủ TN thời gian, TN nơi chốn (ghi chú TN) và 1 hình ảnh nhân hoá...',
    criteria: [
      {
        id: 'c1',
        label: 'Có ít nhất 1 Trạng ngữ chỉ thời gian và 1 Trạng ngữ chỉ nơi chốn được ngăn cách bằng dấu phẩy và ghi chú (TN)',
        keywords: ['tn', 'trạng ngữ', ','],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Hằng ngày (TN thời gian), ở góc sân quen thuộc (TN nơi chốn), ...',
      },
      {
        id: 'c2',
        label: 'Có sử dụng ít nhất 1 hình ảnh nhân hoá sinh động',
        keywords: ['trò chuyện', 'chào đón', 'mỉm cười', 'thì thầm', 'vẫy gọi', 'ôm ấp', 'dang rộng', 'hát', 'nhảy múa', 'chăm chút', 'che chở'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'Cây bàng già vẫn lặng lẽ dang rộng tán lá che nắng; từng chú chim nhỏ ríu rít chuyện trò chào đón ngày mới.',
      },
      {
        id: 'c3',
        label: 'Đủ 3–4 câu đúng chủ đề (việc mẹ làm hoặc cảnh đẹp quê hương), câu văn mạch lạc, giàu cảm xúc',
        keywords: ['mẹ', 'quê hương', 'sân', 'vườn', 'sáng', 'chiều', 'cây', 'nắng', 'gió'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Đoạn văn giàu hình ảnh, thể hiện tình cảm ấm áp.',
      },
    ],
    modelAnswer: `Hằng ngày (TN thời gian), ở góc sân quen thuộc (TN nơi chốn), cây bàng già vẫn lặng lẽ dang rộng tán lá che nắng cho chúng em vui chơi. Sáng sớm (TN thời gian), từng chú chim nhỏ ríu rít chuyện trò trên cành như chào đón ngày mới. Làn gió mát khẽ mỉm cười lướt qua mái tóc em trên đường đến lớp. Em yêu biết bao khung cảnh bình yên của quê hương mình!`,
    hints: {
      step1: 'Chọn 1 trong 2 đề tài: những việc mẹ làm cho em hoặc cảnh đẹp quê hương.',
      step2: 'Đưa Trạng ngữ thời gian (Hằng ngày, Sáng sớm, Mỗi chiều...) và Trạng ngữ nơi chốn (Ở nhà, Ở góc sân, Bên bờ sông...) vào đầu câu và ghi chú (TN).',
      step3: 'Dùng từ ngữ nhân hoá (mỉm cười, chuyện trò, chào đón, thì thầm, dang tay...) để đoạn văn thêm sinh động.',
    },
    rubricGuide: 'Đủ 1 TN thời gian + 1 TN nơi chốn (1đ); có hình ảnh nhân hoá hay (1đ); đủ 3–4 câu mạch lạc, đúng chính tả (1đ).',
  },

  // =========================================================================
  // TUẦN 25 · THỨ TƯ (tv_hk2_t25_t4)
  // =========================================================================
  {
    id: 'tv_t25_t4_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan25',
    lessonId: 'tv_hk2_t25_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T25_T4_NGUOIBAN,
    prompt: `Đọc đoạn trích câu chuyện “Người bạn thân thiết” và trả lời các câu hỏi đọc hiểu sau:
a) Vì sao bạn nhỏ gọi mảnh vườn của ông nội là “xứ sở diệu kì” và coi cây bưởi là “người bạn thân thiết”?
b) Tìm 1 hình ảnh so sánh và 1 hình ảnh nhân hoá dùng để tả cây bưởi trong đoạn văn thứ hai.
c) Lời thì thầm cuối bài “Bưởi ơi, cảm ơn vì đã cho trái ngọt bao mùa qua” thể hiện tình cảm gì của bạn nhỏ?`,
    points: 3,
    minWords: 36,
    placeholder: 'Trả lời đầy đủ, rõ ràng từng câu hỏi a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Nêu đúng lí do: mảnh vườn ngập màu xanh cây ăn quả và hương thơm loài hoa; cây bưởi là nơi bạn nhỏ ngả lưng đọc sách, tận hưởng gió mát',
        keywords: ['màu xanh', 'cây ăn quả', 'hương thơm', 'ngả lưng', 'đọc sách', 'gió mát'],
        minMatches: 3,
        points: 1,
        sampleDetail:
          'Vì mảnh vườn tràn ngập màu xanh của cây ăn quả và hương thơm của các loài hoa; cây bưởi là nơi bạn nhỏ ngả lưng đọc sách và tận hưởng làn gió mát.',
      },
      {
        id: 'c2',
        label: 'Ý b) Tìm đúng 1 hình ảnh so sánh (như người khổng lồ / như những cánh tay / như những trái tim xanh) và 1 hình ảnh nhân hoá (Bưởi ta khoác áo giáp / cánh tay đang âu yếm)',
        keywords: ['người khổng lồ', 'cánh tay', 'trái tim xanh', 'khoác', 'áo giáp', 'âu yếm', 'bưởi ta'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'So sánh: “Thân cây cao ngất sừng sững, oai vệ như một người khổng lồ”. Nhân hoá: “Bưởi ta khoác lên mình bộ áo giáp màu nâu sẫm...”',
      },
      {
        id: 'c3',
        label: 'Ý c) Nêu đúng tình cảm: lòng biết ơn, sự trân trọng và gắn bó thân thiết đối với cây bưởi và mảnh vườn của ông nội',
        keywords: ['biết ơn', 'trân trọng', 'gắn bó', 'yêu quý', 'thân thiết', 'cây bưởi', 'ông nội'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Thể hiện lòng biết ơn, sự trân trọng và tình cảm gắn bó thân thiết đối với cây bưởi cũng như mảnh vườn của ông nội.',
      },
    ],
    modelAnswer: `a) Bạn nhỏ gọi mảnh vườn của ông nội là “xứ sở diệu kì” vì nơi ấy tràn ngập màu xanh của những cây ăn quả và hương thơm của các loài hoa; bạn coi cây bưởi là “người bạn thân thiết” vì mỗi khi dạo chơi trong vườn, cây bưởi là nơi bạn ngả lưng đọc sách và tận hưởng làn gió mát.
b) Trong đoạn văn thứ hai:
- Hình ảnh so sánh: “Thân cây cao ngất sừng sững, oai vệ như một người khổng lồ canh gác cho khu vườn.” (hoặc “lá bưởi non như những trái tim xanh nhỏ xinh”).
- Hình ảnh nhân hoá: “Bưởi ta khoác lên mình bộ áo giáp màu nâu sẫm...” (hoặc “những cánh tay đang âu yếm muốn chạm tới khoảng trời xanh biếc”).
c) Lời thì thầm cuối bài thể hiện lòng biết ơn chân thành, sự trân trọng và tình cảm gắn bó thân thiết của bạn nhỏ đối với cây bưởi cũng như mảnh vườn của ông nội.`,
    hints: {
      step1: 'Đọc đoạn 1 để trả lời ý a; đọc đoạn 2 để tìm câu có từ “như” (so sánh) và hành động/cách gọi như người (nhân hoá).',
      step2: 'Ở ý b, nhớ chép rõ cả 2 loại hình ảnh: 1 so sánh và 1 nhân hoá.',
      step3: 'Ở ý c, chú ý từ “cảm ơn” và cách gọi thân mật “Bưởi ơi” để nêu chính xác tình cảm của bạn nhỏ.',
    },
    rubricGuide: 'Trả lời đầy đủ, chính xác cả 3 câu hỏi đọc hiểu (mỗi ý 1 điểm).',
  },
  {
    id: 'tv_t25_t4_b2a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan25',
    lessonId: 'tv_hk2_t25_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T25_T4_NGUOIBAN,
    prompt:
      'Chép lại 1 câu có Trạng ngữ chỉ thời gian trong bài đọc “Người bạn thân thiết”, ghi rõ Trạng ngữ (TN) và dùng dấu gạch chéo (/) tách Chủ ngữ – Vị ngữ:',
    points: 2,
    minWords: 12,
    placeholder: 'Chép lại 1 câu có TN thời gian, ghi chú (TN) và đặt dấu (/) tách CN / VN...',
    criteria: [
      {
        id: 'c1',
        label: 'Chép đúng 1 câu có Trạng ngữ thời gian trong bài (“Mỗi độ thu về,...” hoặc “Mỗi khi dạo chơi trong khu vườn,...”) và chỉ rõ TN',
        keywords: ['mỗi độ thu về', 'mỗi khi dạo chơi trong khu vườn', 'tn', 'trạng ngữ'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Mỗi độ thu về (TN thời gian), những quả bưởi / chuyển dần sang màu vàng ươm như đèn lồng thắp sáng cả khu vườn nhà ông tôi.',
      },
      {
        id: 'c2',
        label: 'Dùng dấu gạch chéo (/) tách chính xác Chủ ngữ – Vị ngữ của câu vừa chép',
        keywords: ['/', 'những quả bưởi', 'cây bưởi'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'những quả bưởi / chuyển dần sang màu vàng ươm... (hoặc: cây bưởi / chính là người bạn thân thiết nhất...).',
      },
    ],
    modelAnswer: `Mỗi độ thu về (TN thời gian), những quả bưởi (CN) / chuyển dần sang màu vàng ươm như đèn lồng thắp sáng cả khu vườn nhà ông tôi (VN).
(Hoặc: Mỗi khi dạo chơi trong khu vườn (TN thời gian), cây bưởi (CN) / chính là người bạn thân thiết nhất để tôi ngả lưng đọc sách, tận hưởng làn gió mát (VN).)`,
    hints: {
      step1: 'Tìm câu mở đầu bằng “Mỗi khi...” (đoạn 1) hoặc “Mỗi độ thu về” (đoạn 3).',
      step2: 'Ghi chú (TN) sau Trạng ngữ và đặt dấu (/) tách phần Chủ ngữ với Vị ngữ phía sau.',
      step3: 'Kiểm tra lại câu chép đúng nguyên văn trong bài đọc.',
    },
    rubricGuide: 'Tìm đúng câu có TN thời gian (1đ) và tách chính xác TN – CN / VN (1đ).',
  },
  {
    id: 'tv_t25_t4_b2b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan25',
    lessonId: 'tv_hk2_t25_t4',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'co_ban',
    prompt: 'Xác định từ loại (Danh từ, Động từ hay Tính từ) của 4 từ trích trong bài đọc “Người bạn thân thiết”:',
    instruction: 'Kéo hoặc chạm chọn từng từ vào đúng nhóm Danh từ, Động từ hoặc Tính từ.',
    points: 2,
    items: [
      { id: 'w1', label: 'sừng sững' },
      { id: 'w2', label: 'bộ áo giáp' },
      { id: 'w3', label: 'thì thầm' },
      { id: 'w4', label: 'vàng ươm' },
    ],
    zones: [
      {
        id: 'dt',
        label: 'Danh từ',
        description: 'Từ chỉ sự vật, đồ vật',
        acceptedItemIds: ['w2'],
        pointsPerItem: 0.5,
      },
      {
        id: 'dongt',
        label: 'Động từ',
        description: 'Từ chỉ hoạt động nói năng, cử chỉ',
        acceptedItemIds: ['w3'],
        pointsPerItem: 0.5,
      },
      {
        id: 'tt',
        label: 'Tính từ',
        description: 'Từ chỉ hình dáng, màu sắc, đặc điểm',
        acceptedItemIds: ['w1', 'w4'],
        pointsPerItem: 0.5,
      },
    ],
    hints: {
      step1: '“bộ áo giáp” chỉ sự vật → Danh từ; “thì thầm” chỉ hoạt động nói nhỏ → Động từ.',
      step2: '“sừng sững” (dáng cao lớn uy nghi) và “vàng ươm” (màu sắc đẹp mắt) đều là Tính từ.',
      step3: 'Danh từ: bộ áo giáp | Động từ: thì thầm | Tính từ: sừng sững, vàng ươm.',
    },
    rubricGuide: 'Phân loại chính xác cả 4 từ vào 3 nhóm từ loại (mỗi từ đúng 0,5 điểm).',
  },

  // =========================================================================
  // TUẦN 25 · THỨ NĂM (tv_hk2_t25_t5)
  // =========================================================================
  {
    id: 'tv_t25_t5_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan25',
    lessonId: 'tv_hk2_t25_t5',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: `CÂU VĂN CẦN NÂNG CẤP:
“Em rất thích câu chuyện Vườn của ông tôi vì nó kể về nhiều cây ăn quả trong vườn.”`,
    prompt:
      'Rèn kĩ năng Trả bài viết đoạn văn nêu ý kiến: Câu văn trên còn kể chung chung, chưa nêu rõ dẫn chứng và cảm xúc. Em hãy viết lại câu văn hay hơn (nêu rõ những loài cây gợi nhớ ông và bài học về lòng biết ơn):',
    points: 2,
    minWords: 16,
    placeholder: 'Viết lại câu văn nêu rõ loài cây gợi nhớ ông, tình cảm yêu thương và bài học lòng biết ơn...',
    criteria: [
      {
        id: 'c1',
        label: 'Nêu được dẫn chứng cụ thể về các loài cây trong vườn gắn với bàn tay chăm sóc và tình thương của ông',
        keywords: ['vườn của ông tôi', 'cây', 'chăm sóc', 'ông', 'yêu thương', 'gợi nhớ', 'bàn tay'],
        minMatches: 3,
        points: 1,
        sampleDetail:
          'Em rất yêu thích câu chuyện “Vườn của ông tôi” vì mỗi loài cây trong vườn như cây mít, cây nhãn, cây sung đều gắn liền với bàn tay chăm sóc và tình yêu thương của ông.',
      },
      {
        id: 'c2',
        label: 'Nêu được cảm xúc chân thành hoặc bài học về lòng biết ơn, trân trọng công sức người đi trước',
        keywords: ['biết ơn', 'trân trọng', 'gìn giữ', 'công sức', 'xúc động', 'yêu quý', 'nhắc nhở'],
        minMatches: 1,
        points: 1,
        sampleDetail: '...nhắc nhở chúng ta phải biết trân trọng và gìn giữ công sức của người đi trước.',
      },
    ],
    modelAnswer:
      'Em rất yêu thích câu chuyện “Vườn của ông tôi” vì mỗi loài cây trong vườn như cây mít, cây nhãn, cây sung đều gắn liền với bàn tay chăm sóc và tình yêu thương của ông dành cho con cháu, nhắc nhở chúng ta phải biết trân trọng và gìn giữ công sức của người đi trước.',
    hints: {
      step1: 'Thay cách nói chung chung “nhiều cây ăn quả” bằng tên cụ thể (cây mít, cây nhãn, cây sung, cây bưởi...) gắn với bàn tay chăm sóc của ông.',
      step2: 'Bổ sung ý nghĩa gợi lên bài học về lòng biết ơn, trân trọng công sức người đi trước.',
      step3: 'Viết thành 1–2 câu văn giàu cảm xúc, trôi chảy và đúng chính tả.',
    },
    rubricGuide: 'Có dẫn chứng cụ thể về cây gắn với ông (1đ) và nêu rõ cảm xúc/bài học lòng biết ơn (1đ).',
  },
  {
    id: 'tv_t25_t5_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan25',
    lessonId: 'tv_hk2_t25_t5',
    examIds: [],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T25_T5_LEDANGHUONG_BLANK,
    prompt: 'Nối mỗi vị trí (1)–(4) với câu văn thích hợp (A, B, C, D) để hoàn thiện bài văn thuật lại sự việc “Lễ dâng hương ngày 27 tháng 7”:',
    instruction: 'Chọn vị trí chỗ trống ở cột trái rồi nối với câu văn phù hợp ở cột phải.',
    leftColumnTitle: 'Vị trí trong bài văn',
    rightColumnTitle: 'Câu văn cần điền',
    points: 2,
    pairs: [
      { id: 'p1', leftText: 'Vị trí (1) — Mở bài giới thiệu thời gian và sự việc', rightText: '(B) Nhân ngày Thương binh – Liệt sĩ 27 tháng 7, trường em tổ chức các hoạt động tri ân, tưởng niệm các anh hùng, liệt sĩ.' },
      { id: 'p2', leftText: 'Vị trí (2) — Mở đầu đoạn chuẩn bị dọn dẹp ở nghĩa trang', rightText: '(C) Từ ngày hôm trước, cô Tổng phụ trách Đội đã phân công các lớp khối 4 và khối 5 dọn dẹp, nhổ cỏ ở nghĩa trang liệt sĩ của xã.' },
      { id: 'p3', leftText: 'Vị trí (3) — Diễn biến sau một phút mặc niệm', rightText: '(A) Tiếp theo là lễ dâng hoa, dâng hương.' },
      { id: 'p4', leftText: 'Vị trí (4) — Lời hứa ở phần Kết bài', rightText: '(D) Chúng em xin hứa sẽ cố gắng chăm chỉ học tập, rèn luyện để xứng đáng với sự hi sinh to lớn của các anh hùng, liệt sĩ.' },
    ],
    rightOrder: ['p3', 'p1', 'p2', 'p4'],
    hints: {
      step1: 'Vị trí (1) là câu mở đầu giới thiệu ngày 27 tháng 7 → (B); vị trí (4) là câu kết nêu lời hứa của học sinh → (D).',
      step2: 'Vị trí (2) nói về công tác chuẩn bị dọn dẹp → (C); vị trí (3) nối tiếp sau phút mặc niệm → (A).',
      step3: 'Đáp án: (1)–B; (2)–C; (3)–A; (4)–D.',
    },
    rubricGuide: 'Nối đúng cả 4 vị trí theo trình tự bài văn thuật lại sự việc (mỗi cặp đúng 0,5 điểm).',
  },
  {
    id: 'tv_t25_t5_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan25',
    lessonId: 'tv_hk2_t25_t5',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T25_T5_LEDANGHUONG_FULL,
    prompt: `Phân tích cấu tạo và từ ngữ liên kết của bài văn thuật lại sự việc “Lễ dâng hương ngày 27 tháng 7” ở khung trên:
a) Mở bài là đoạn mấy? Nêu thời gian, địa điểm hay sự việc gì?
b) Chép lại 3 từ ngữ chỉ trình tự thời gian dùng để nối các sự việc ở Thân bài.
c) Kết bài nêu suy nghĩ và lời hứa gì để thể hiện truyền thống “Uống nước nhớ nguồn”?`,
    points: 3,
    minWords: 26,
    placeholder: 'Trả lời ngắn gọn, khoa học cho từng ý a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Mở bài là Đoạn 1: nêu thời gian (ngày 27 tháng 7) và sự việc (lễ tri ân, tưởng niệm các anh hùng, liệt sĩ)',
        keywords: ['đoạn 1', '27', 'tri ân', 'tưởng niệm'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Mở bài là đoạn 1 (nêu thời gian: ngày 27/7 và sự việc: lễ tri ân, tưởng niệm các anh hùng, liệt sĩ ở trường).',
      },
      {
        id: 'c2',
        label: 'Ý b) Chép đúng 3 từ ngữ chỉ trình tự thời gian (Từ ngày hôm trước, Sau một buổi chiều, Hôm sau, Tiếp theo, Sau đó)',
        keywords: ['từ ngày hôm trước', 'sau một buổi chiều', 'hôm sau', 'tiếp theo', 'sau đó'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Từ ngày hôm trước; Sau một buổi chiều; Hôm sau (hoặc Tiếp theo; Sau đó).',
      },
      {
        id: 'c3',
        label: 'Ý c) Kết bài nêu lòng biết ơn sâu sắc và lời hứa chăm chỉ học tập, rèn luyện để xứng đáng với sự hi sinh của cha anh',
        keywords: ['biết ơn', 'lời hứa', 'học tập', 'rèn luyện', 'xứng đáng', 'hi sinh'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Kết bài nêu lòng biết ơn sâu sắc và lời hứa chăm chỉ học tập, rèn luyện để xứng đáng với sự hi sinh của các thế hệ cha anh.',
      },
    ],
    modelAnswer: `a) Mở bài là Đoạn 1: giới thiệu thời gian (ngày Thương binh – Liệt sĩ 27 tháng 7), địa điểm/đơn vị tổ chức (trường em) và sự việc (các hoạt động tri ân, tưởng niệm các anh hùng, liệt sĩ).
b) 3 từ ngữ chỉ trình tự thời gian dùng để nối các sự việc ở Thân bài: Từ ngày hôm trước; Sau một buổi chiều; Hôm sau (có thể nêu thêm: Tiếp theo; Sau đó).
c) Kết bài nêu lòng biết ơn sâu sắc của học sinh đối với các anh hùng, liệt sĩ và lời hứa cố gắng chăm chỉ học tập, rèn luyện để xứng đáng với sự hi sinh to lớn của các thế hệ cha anh.`,
    hints: {
      step1: 'Bài văn đã được đánh dấu rõ (Đoạn 1) đến (Đoạn 4) để em dễ quan sát.',
      step2: 'Tìm các cụm từ mở đầu câu ở Đoạn 2 và Đoạn 3 báo hiệu thời gian diễn biến nối tiếp nhau.',
      step3: 'Đọc kĩ Đoạn 4 để trả lời đầy đủ ý c.',
    },
    rubricGuide: 'Phân tích chính xác Mở bài (1đ), 3 từ ngữ nối trình tự thời gian (1đ) và nội dung Kết bài (1đ).',
  },

  // =========================================================================
  // TUẦN 25 · THỨ SÁU (tv_hk2_t25_t6)
  // =========================================================================
  {
    id: 'tv_t25_t6_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan25',
    lessonId: 'tv_hk2_t25_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Nói và nghe (Truyền thống Uống nước nhớ nguồn): Viết 3–4 câu chia sẻ suy nghĩ, cảm xúc của em về một việc làm thiết thực để giữ gìn truyền thống “Uống nước nhớ nguồn” (gợi ý: thăm viện bảo tàng lịch sử, thăm hỏi gia đình thương binh – liệt sĩ, chăm sóc nghĩa trang liệt sĩ, tri ân thầy cô ngày 20/11...), trong đó có dùng ít nhất 1 Trạng ngữ chỉ thời gian hoặc nơi chốn.',
    points: 2,
    minWords: 30,
    placeholder: 'Viết 3–4 câu chia sẻ cảm xúc và nhớ dùng ít nhất 1 Trạng ngữ thời gian hoặc nơi chốn...',
    criteria: [
      {
        id: 'c1',
        label: 'Nêu được một việc làm thiết thực thể hiện truyền thống “Uống nước nhớ nguồn” và bày tỏ suy nghĩ, cảm xúc chân thành',
        keywords: ['tri ân', 'biết ơn', 'thầy cô', 'bảo tàng', 'nghĩa trang', 'thương binh', 'liệt sĩ', 'xúc động', 'tự hào'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Nhân ngày 20 tháng 11, tại sân trường thân yêu, chúng em đã tổ chức biểu diễn văn nghệ để tri ân các thầy cô giáo.',
      },
      {
        id: 'c2',
        label: 'Sử dụng đúng ít nhất 1 Trạng ngữ chỉ thời gian hoặc nơi chốn ngăn cách bằng dấu phẩy',
        keywords: [','],
        minMatches: 1,
        points: 1,
        sampleDetail: 'Có dùng Trạng ngữ chỉ thời gian/nơi chốn rõ ràng (Nhân ngày 20 tháng 11, tại sân trường thân yêu,...).',
      },
    ],
    modelAnswer: `Nhân ngày 20 tháng 11, tại sân trường thân yêu, chúng em đã tổ chức biểu diễn văn nghệ để tri ân các thầy cô giáo. Nhìn nụ cười hạnh phúc của thầy cô, em thấy vô cùng xúc động và biết ơn. Em tự nhủ sẽ luôn chăm ngoan, học giỏi để đền đáp công ơn dạy dỗ của thầy cô và giữ gìn truyền thống “Uống nước nhớ nguồn” tốt đẹp của dân tộc.`,
    hints: {
      step1: 'Chọn 1 hoạt động tri ân mà em từng tham gia hoặc ấn tượng nhất (20/11, 27/7, thăm bảo tàng...).',
      step2: 'Mở đầu câu bằng Trạng ngữ chỉ thời gian hoặc nơi chốn có dấu phẩy ngăn cách.',
      step3: 'Viết thêm 2–3 câu bày tỏ cảm xúc xúc động, tự hào và lời hứa của bản thân.',
    },
    rubricGuide: 'Viết đủ 3–4 câu chân thành về việc làm tri ân (1đ) và dùng đúng Trạng ngữ thời gian/nơi chốn (1đ).',
  },
  {
    id: 'tv_t25_t6_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan25',
    lessonId: 'tv_hk2_t25_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Lập dàn ý cho bài văn thuật lại một sự việc thể hiện truyền thống “Uống nước nhớ nguồn” mà em đã tham gia hoặc chứng kiến:
a) Sự việc em lựa chọn.
b) Mở bài (thời gian, địa điểm, những người tham gia).
c) Thân bài (diễn biến theo trình tự thời gian: Bắt đầu – Tiếp theo – Kết thúc).
d) Kết bài (cảm xúc, suy nghĩ và việc làm tiếp theo để giữ gìn truyền thống).`,
    points: 3,
    minWords: 36,
    placeholder: 'Lập dàn ý chi tiết cho cả 4 mục a), b), c), d)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) & b) Chọn đúng sự việc thể hiện truyền thống Uống nước nhớ nguồn; Mở bài rõ thời gian, địa điểm, người tham gia',
        keywords: ['thời gian', 'địa điểm', 'ngày', 'trường', 'thăm', 'tri ân', 'dâng hương', 'bảo tàng', '20/11', '27/7'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Sự việc: Lễ tri ân thầy cô ngày 20/11 (hoặc Chuyến thăm bảo tàng lịch sử / Dâng hương ngày 27/7). Mở bài nêu rõ thời gian, địa điểm, người tham gia.',
      },
      {
        id: 'c2',
        label: 'Ý c) Thân bài sắp xếp đúng trình tự thời gian (Bắt đầu – Tiếp theo – Kết thúc)',
        keywords: ['bắt đầu', 'tiếp theo', 'sau đó', 'kết thúc', 'cuối cùng'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Thân bài thuật lại lần lượt hoạt động mở đầu, diễn biến chính và phần kết thúc buổi lễ/chuyến đi.',
      },
      {
        id: 'c3',
        label: 'Ý d) Kết bài nêu cảm xúc chân thành và việc làm tiếp theo để giữ gìn truyền thống',
        keywords: ['cảm xúc', 'biết ơn', 'tự hào', 'học tập', 'rèn luyện', 'giữ gìn', 'truyền thống'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Kết bài bày tỏ lòng biết ơn sâu sắc và quyết tâm học tập, rèn luyện thật tốt.',
      },
    ],
    modelAnswer: `a) Sự việc lựa chọn: Chuyến tham quan Bảo tàng Lịch sử cùng các bạn lớp 4A.
b) Mở bài: Sáng Chủ nhật tuần trước, tại Bảo tàng Lịch sử Quân sự Việt Nam, cô giáo chủ nhiệm và cả lớp 4A đã có chuyến tham quan vô cùng ý nghĩa.
c) Thân bài:
- Bắt đầu: Cả lớp xếp hàng ngay ngắn nghe cô hướng dẫn viên giới thiệu tổng quan về bảo tàng.
- Tiếp theo: Chúng em đi qua các gian trưng bày, chăm chú quan sát những hiện vật chiến tranh, bức thư và kỉ vật của các chiến sĩ năm xưa.
- Kết thúc: Cả lớp cùng ghi cảm tưởng vào sổ lưu niệm và chụp ảnh kỉ niệm trước sân bảo tàng.
d) Kết bài: Chuyến đi giúp em hiểu sâu sắc hơn giá trị của hoà bình, thêm biết ơn thế hệ cha anh và tự nhủ sẽ chăm ngoan, học giỏi mỗi ngày.`,
    hints: {
      step1: 'Chọn một sự việc thực tế em từng tham gia ở trường hoặc ở địa phương.',
      step2: 'Phần Thân bài chia rõ 3 mốc thời gian: Bắt đầu → Tiếp theo → Kết thúc.',
      step3: 'Phần Kết bài nêu rõ ý nghĩa tri ân và việc làm cụ thể của bản thân.',
    },
    rubricGuide: 'Dàn ý rõ sự việc và Mở bài (1đ); Thân bài đúng trình tự thời gian (1đ); Kết bài rõ cảm xúc và hành động (1đ).',
  },
  {
    id: 'tv_t25_t6_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan25',
    lessonId: 'tv_hk2_t25_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt: `Từ dàn ý vừa lập, hãy viết đoạn Mở bài và đoạn Kết bài hoàn chỉnh (mỗi đoạn 2–3 câu, có sử dụng đúng Trạng ngữ chỉ thời gian hoặc nơi chốn):
a) Viết đoạn Mở bài (2–3 câu).
b) Viết đoạn Kết bài (2–3 câu).`,
    points: 3,
    minWords: 40,
    placeholder: 'Viết hoàn chỉnh đoạn Mở bài ở ý a) và đoạn Kết bài ở ý b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Đoạn Mở bài đủ 2–3 câu, giới thiệu rõ thời gian, địa điểm, người tham gia và có dùng Trạng ngữ đúng dấu phẩy',
        keywords: [',', 'trường', 'lớp', 'ngày', 'sáng', 'buổi', 'chuyến'],
        minMatches: 3,
        points: 1.5,
        sampleDetail:
          'Sáng Chủ nhật tuần trước, tại Bảo tàng Lịch sử Quân sự Việt Nam, lớp 4A chúng em đã có một chuyến tham quan thật đáng nhớ. Cùng đi với chúng em có cô giáo chủ nhiệm và các bậc phụ huynh.',
      },
      {
        id: 'c2',
        label: 'Ý b) Đoạn Kết bài đủ 2–3 câu, nêu cảm xúc tri ân sâu sắc và lời hứa giữ gìn truyền thống “Uống nước nhớ nguồn”',
        keywords: ['biết ơn', 'tự hào', 'xúc động', 'học tập', 'rèn luyện', 'truyền thống', 'uống nước nhớ nguồn'],
        minMatches: 2,
        points: 1.5,
        sampleDetail:
          'Sau chuyến tham quan ý nghĩa ấy, em càng thêm biết ơn sự hi sinh to lớn của các thế hệ cha anh. Em tự nhủ sẽ luôn chăm chỉ học tập để xứng đáng với truyền thống Uống nước nhớ nguồn của dân tộc.',
      },
    ],
    modelAnswer: `a) Mở bài: Sáng Chủ nhật tuần trước, tại Bảo tàng Lịch sử Quân sự Việt Nam, lớp 4A chúng em đã có một chuyến tham quan vô cùng ý nghĩa. Tham gia buổi ngoại khoá có cô giáo chủ nhiệm, ban đại diện phụ huynh và đầy đủ các bạn học sinh trong lớp. Ai nấy đều háo hức mong chờ được tìm hiểu về những trang sử hào hùng của dân tộc.
b) Kết bài: Sau chuyến đi đáng nhớ ấy, lòng em ngập tràn niềm tự hào và biết ơn sâu sắc đối với các anh hùng, liệt sĩ đã hi sinh vì độc lập của Tổ quốc. Em tự nhủ sẽ luôn chăm chỉ học tập, rèn luyện đạo đức thật tốt để góp phần giữ gìn truyền thống “Uống nước nhớ nguồn” quý báu của ông cha.`,
    hints: {
      step1: 'Mở bài: dùng Trạng ngữ chỉ thời gian và nơi chốn ở câu đầu tiên (Sáng..., Nhân ngày..., Tại...), giới thiệu rõ sự việc và người tham gia.',
      step2: 'Kết bài: có thể mở đầu bằng Trạng ngữ thời gian (“Sau buổi lễ ấy,”, “Sau chuyến đi ấy,”) rồi nêu cảm xúc biết ơn và lời hứa học tập.',
      step3: 'Đọc soát chính tả, dấu phẩy sau Trạng ngữ và độ dài 2–3 câu mỗi đoạn.',
    },
    rubricGuide: 'Mở bài đủ 2–3 câu rõ thông tin + đúng Trạng ngữ (1,5đ); Kết bài giàu cảm xúc tri ân + đúng chính tả (1,5đ).',
  },
];
