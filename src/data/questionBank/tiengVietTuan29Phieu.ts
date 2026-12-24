import { Question } from '../../types/curriculum';

// =========================================================================
// NGỮ LIỆU ĐỌC HIỂU — BỘ PHIẾU LUYỆN TẬP MỞ RỘNG – NÂNG CAO TUẦN 29
// Chủ điểm: Quê hương trong tôi (5 phiếu: Thứ Hai – Thứ Sáu)
// =========================================================================

const PASSAGE_T29_T2_B3 = `ĐOẠN VĂN CẦN ĐIỀN DẤU CÂU (Dấu hai chấm :, dấu ngoặc kép “ ”, dấu chấm hỏi ?):
Ai đó đã từng chia sẻ [1] [2] Hãy vươn lên bầu trời để thắp sáng ước mơ. [3] Bạn tin một cô gà mái bé nhỏ có thể làm được điều đó không [4] Cuốn sách [5] Cô gà mái xổng chuồng [6] sẽ cho bạn câu trả lời.`;

const PASSAGE_T29_T3_CHIEUNGOAIO = `ĐOẠN TRÍCH “CHIỀU NGOẠI Ô” (Nguyễn Thuỵ Kha)
“Những buổi chiều hè êm dịu, tôi thường cùng lũ bạn đi dạo dọc con kênh nước trong vắt. Hai bên bờ kênh, dải cỏ xanh êm như tấm thảm trải ra đón bước chân người. Qua căn nhà cuối phố, những ruộng rau muống hiện ra xanh rì. Mùa hè, rau muống lên xanh mơn mởn, hoa rau muống tím lấp lánh.”`;

const PASSAGE_T29_T3_HANHHOA = `ĐOẠN VĂN CỦA HẠNH HOA
“Đọc “Chiều ngoại ô” của Nguyễn Thuỵ Kha, tôi nhớ đến “Buổi sáng mùa hè trong thung lũng” của Hoàng Hữu Bội, “Nắng trưa” của Băng Sơn... Các nhà văn đã cảm nhận cảnh vật trong mỗi mùa bằng nhiều giác quan, tạo nên những bức tranh phong cảnh mang sắc màu, âm thanh, hương vị... của cuộc sống.” (Theo Hạnh Hoa)`;

const PASSAGE_T29_T4_CAYPHUONG = `ĐOẠN TRÍCH “CÂY PHƯỢNG NƠI SÂN TRƯỜNG” (Ngọc Mai – Tập làm văn 4, tr. 150–151)
“Từ xa nhìn lại, cây phượng như một chiếc ô xanh khổng lồ, đứng sừng sững giữa sân trường. Rễ cây cắm sâu, bám chặt xuống đất để hút chất dinh dưỡng nuôi cây. Vỏ cây màu nâu sẫm, sần sùi, in dấu thời gian. Các cành lớn, cành nhỏ mọc đan xen vào nhau tạo thành khung của chiếc ô khổng lồ. Lá phượng mọc san sát nhau, xanh rờn, mát rượi. Hễ có cơn gió hiếm hoi nào của mùa hè thổi qua, lá cây xanh biếc sẽ rung rinh trong gió như đám học sinh hớn hở vẫy chào. Đến giữa mùa hè, cây phượng bung nở chùm hoa đỏ thắm, bừng lên như ông mặt trời làm giòn tan ánh nắng vốn đã gay gắt. Hoà cùng sắc đỏ của hoa phượng là âm thanh của tiếng ve râm ran như dàn đồng ca mùa hạ, khuấy động cả không gian yên tĩnh của sân trường vắng bóng học trò.”`;

const PASSAGE_T29_T5_CADAO = `BÀI CA DAO VỀ QUÊ HƯƠNG ĐẤT NƯỚC
“Đứng bên ni đồng, ngó bên tê đồng mênh mông bát ngát
Đứng bên tê đồng, ngó bên ni đồng cũng bát ngát mênh mông
Thân em như chẽn lúa đòng đòng
Phất phơ dưới ngọn nắng hồng ban mai.” (Ca dao)`;

const PASSAGE_T29_T5_QUAVAI_BLANK = `ĐOẠN VĂN “TẢ QUẢ VẢI” (Theo Vũ Bằng – Vở TLV 4, tr. 37)
Kho từ ngữ gợi tả cho sẵn: ngọt sắt, ong óng, giòn, nhẵn lì, dày như cùi dừa

“Trái vải tiến vua chỉ nhỉnh hơn cái chén hạt mít dùng để pha trà tàu một chút. Vỏ của nó không đỏ mà (1) ............... một màu nâu, (2) ............... chứ không có gai gồ ghề. Khi bóc vỏ ra rồi thì không có nước tèm lem, mà hột thì chỉ nhỏ bằng đầu ngón tay út. Cùi vải (3) ............... nhưng không trắng bạch mà trắng ngà. Đặt lên lưỡi, cắn một miếng thì nước chan hoà, (4) ..............., nhai thì mềm mà lại (5) ..............., nhai khe khẽ thì chính tai mình thấy như sậm sựt.”`;

const PASSAGE_T29_T6_HOASAURIENG = `ĐOẠN VĂN “HOA SẦU RIÊNG” (Mai Văn Tạo – SGK tr. 95)
“Hoa sầu riêng trổ vào cuối năm. Gió đưa hương thơm ngát như hương cau, hương bưởi toả khắp khu vườn. Hoa đậu từng chùm, màu trắng ngà. Cánh hoa nhỏ như vảy cá, hao hao giống cánh sen con, lác đác vài nhuỵ li ti giữa những cánh hoa.”`;

export const TIENG_VIET_TUAN29_PHIEU_QUESTIONS: Question[] = [
  // =========================================================================
  // TUẦN 29 · THỨ HAI (tv_hk2_t29_t2)
  // =========================================================================
  {
    id: 'tv_t29_t2_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan29',
    lessonId: 'tv_hk2_t29_t2',
    examIds: [],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    prompt: 'Nối mỗi câu ở cột trái với đúng công dụng của dấu ngoặc kép ở cột phải:',
    instruction: 'Chọn từng câu bên trái rồi nối với công dụng tương ứng bên phải.',
    leftColumnTitle: 'Câu văn có dấu ngoặc kép',
    rightColumnTitle: 'Công dụng của dấu ngoặc kép',
    points: 1.5,
    pairs: [
      {
        id: 'nk1',
        leftText: '1) Bài văn “Chiều ngoại ô” đã miêu tả những cảnh đẹp yên bình vào buổi trời chiều.',
        rightText: 'b. Đánh dấu tên tác phẩm, tài liệu.',
      },
      {
        id: 'nk2',
        leftText: '2) Người bị nạn kêu yếu ớt: “Cháu đi gọi người cứu bác với!”',
        rightText: 'a. Đánh dấu lời đối thoại.',
      },
      {
        id: 'nk3',
        leftText: '3) Các nhà khoa học quả quyết: “Nước là tài nguyên quý hơn tất cả các loại tài nguyên khác.”',
        rightText: 'c. Đánh dấu phần trích dẫn trực tiếp.',
      },
    ],
    rightOrder: ['nk2', 'nk1', 'nk3'],
    hints: {
      step1: '“Chiều ngoại ô” là tên một bài văn → Đánh dấu tên tác phẩm, tài liệu (1 – b).',
      step2: '“Cháu đi gọi người cứu bác với!” là lời nhân vật nói trong giao tiếp → Đánh dấu lời đối thoại (2 – a).',
      step3: 'Câu phát biểu nguyên văn của các nhà khoa học → Đánh dấu phần trích dẫn trực tiếp (3 – c).',
    },
    rubricGuide: 'Nối chính xác cả 3 cặp câu – công dụng dấu ngoặc kép (mỗi cặp đúng 0,5 điểm).',
  },
  {
    id: 'tv_t29_t2_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan29',
    lessonId: 'tv_hk2_t29_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    prompt: `Dùng dấu ngoặc kép (“...”) đặt vào vị trí thích hợp để đánh dấu tên tác phẩm, tài liệu xuất hiện trong 3 câu sau (chép lại đầy đủ từng câu đã điền dấu ngoặc kép):
a) Non nước Việt Nam là cuốn sách cung cấp thông tin cơ bản về thiên nhiên, lịch sử – văn hoá các tỉnh thành.
b) Em thích bài đọc Đi hội chùa Hương vì bài thơ gợi lên vẻ đẹp thơ mộng và không khí lễ hội mùa xuân.
c) Các tập truyện, tập thơ thiếu nhi nổi tiếng của nhà văn Phạm Hổ là: Bê và sáo, Viết thư cho cha, Chuyện hoa chuyện quả.`,
    points: 3,
    minWords: 36,
    placeholder: 'Chép lại từng câu a), b), c) và đặt cặp dấu ngoặc kép (“...”) đúng vào tên tác phẩm, tài liệu...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Đặt dấu ngoặc kép đúng vào tên cuốn sách “Non nước Việt Nam”',
        keywords: ['“non nước việt nam”', '"non nước việt nam"'],
        minMatches: 1,
        points: 1,
        sampleDetail: '“Non nước Việt Nam” là cuốn sách cung cấp thông tin cơ bản về thiên nhiên, lịch sử – văn hoá các tỉnh thành.',
      },
      {
        id: 'c2',
        label: 'Ý b) Đặt dấu ngoặc kép đúng vào tên bài đọc “Đi hội chùa Hương”',
        keywords: ['“đi hội chùa hương”', '"đi hội chùa hương"'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'Em thích bài đọc “Đi hội chùa Hương” vì bài thơ gợi lên vẻ đẹp thơ mộng và không khí lễ hội mùa xuân.',
      },
      {
        id: 'c3',
        label: 'Ý c) Đặt dấu ngoặc kép đúng vào cả 3 tác phẩm “Bê và sáo”, “Viết thư cho cha”, “Chuyện hoa chuyện quả”',
        keywords: ['bê và sáo', 'viết thư cho cha', 'chuyện hoa chuyện quả'],
        minMatches: 3,
        points: 1,
        sampleDetail:
          'Các tập truyện, tập thơ thiếu nhi nổi tiếng của nhà văn Phạm Hổ là: “Bê và sáo”, “Viết thư cho cha”, “Chuyện hoa chuyện quả”.',
      },
    ],
    modelAnswer: `a) “Non nước Việt Nam” là cuốn sách cung cấp thông tin cơ bản về thiên nhiên, lịch sử – văn hoá các tỉnh thành.
b) Em thích bài đọc “Đi hội chùa Hương” vì bài thơ gợi lên vẻ đẹp thơ mộng và không khí lễ hội mùa xuân.
c) Các tập truyện, tập thơ thiếu nhi nổi tiếng của nhà văn Phạm Hổ là: “Bê và sáo”, “Viết thư cho cha”, “Chuyện hoa chuyện quả”.`,
    hints: {
      step1: 'Câu a có 1 tên sách: Non nước Việt Nam; câu b có 1 tên bài đọc: Đi hội chùa Hương.',
      step2: 'Câu c có 3 tên tác phẩm liệt kê sau dấu hai chấm: Bê và sáo; Viết thư cho cha; Chuyện hoa chuyện quả.',
      step3: 'Đặt cặp dấu ngoặc kép ôm gọn từng tên tác phẩm (dấu phẩy ngăn cách để ngoài dấu ngoặc kép).',
    },
    rubricGuide: 'Đặt đúng dấu ngoặc kép cho tên tác phẩm ở cả 3 câu (mỗi câu 1 điểm).',
  },
  {
    id: 'tv_t29_t2_b3a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan29',
    lessonId: 'tv_hk2_t29_t2',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T29_T2_B3,
    prompt: 'Điền dấu ngoặc kép (“ hoặc ”), dấu hai chấm (:) hoặc dấu chấm hỏi (?) trực tiếp vào 6 ô trống [1]–[6] trong đoạn văn dưới đây:',
    expression: '',
    points: 3,
    steps: [
      {
        id: 'dc1',
        label: 'Ô trống [1]: Ai đó đã từng chia sẻ [1] ... (báo hiệu sắp dẫn lời nói trực tiếp)',
        placeholder: 'Nhập dấu câu [1]',
        acceptedAnswers: [':'],
        displayAnswer: ':',
        points: 0.5,
      },
      {
        id: 'dc2',
        label: 'Ô trống [2]: ... [2] Hãy vươn lên bầu trời để thắp sáng ước mơ. (mở đầu lời trích dẫn)',
        placeholder: 'Nhập dấu câu [2]',
        acceptedAnswers: ['“', '"'],
        displayAnswer: '“',
        points: 0.5,
      },
      {
        id: 'dc3',
        label: 'Ô trống [3]: ...để thắp sáng ước mơ. [3] (khép lại lời trích dẫn)',
        placeholder: 'Nhập dấu câu [3]',
        acceptedAnswers: ['”', '"'],
        displayAnswer: '”',
        points: 0.5,
      },
      {
        id: 'dc4',
        label: 'Ô trống [4]: Bạn tin một cô gà mái bé nhỏ có thể làm được điều đó không [4]',
        placeholder: 'Nhập dấu câu [4]',
        acceptedAnswers: ['?'],
        displayAnswer: '?',
        points: 0.5,
      },
      {
        id: 'dc5',
        label: 'Ô trống [5]: Cuốn sách [5] Cô gà mái xổng chuồng ... (mở tên tác phẩm)',
        placeholder: 'Nhập dấu câu [5]',
        acceptedAnswers: ['“', '"'],
        displayAnswer: '“',
        points: 0.5,
      },
      {
        id: 'dc6',
        label: 'Ô trống [6]: ...Cô gà mái xổng chuồng [6] sẽ cho bạn câu trả lời. (đóng tên tác phẩm)',
        placeholder: 'Nhập dấu câu [6]',
        acceptedAnswers: ['”', '"'],
        displayAnswer: '”',
        points: 0.5,
      },
    ],
    hints: {
      step1: 'Trước lời trích dẫn trực tiếp “Hãy vươn lên bầu trời để thắp sáng ước mơ.” cần dấu hai chấm (:) và dấu mở ngoặc kép (“).',
      step2: 'Câu “Bạn tin một cô gà mái bé nhỏ có thể làm được điều đó không” là câu hỏi → dấu chấm hỏi (?).',
      step3: '“Cô gà mái xổng chuồng” là tên cuốn sách → đặt trong cặp dấu ngoặc kép (“ ... ”).',
    },
    rubricGuide: 'Điền chính xác cả 6 dấu câu vào đúng vị trí (mỗi vị trí đúng 0,5 điểm).',
  },
  {
    id: 'tv_t29_t2_b3b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan29',
    lessonId: 'tv_hk2_t29_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    prompt: 'Đặt 1 câu có dùng dấu ngoặc kép để đánh dấu tên một bài thơ hoặc cuốn truyện em yêu thích:',
    points: 2,
    minWords: 8,
    placeholder: 'Viết 1 câu hoàn chỉnh có cặp dấu ngoặc kép đánh dấu tên tác phẩm...',
    criteria: [
      {
        id: 'c1',
        label: 'Có sử dụng đúng cặp dấu ngoặc kép (“...” hoặc "...") đánh dấu tên một bài thơ, bài văn hoặc cuốn truyện cụ thể',
        keywords: ['“', '”', '"'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'Em rất thích đọc bài thơ “Đi hội chùa Hương” của nhà thơ Chu Mạnh Trinh.',
      },
      {
        id: 'c2',
        label: 'Câu văn đủ Chủ ngữ – Vị ngữ, có nghĩa trọn vẹn và nêu rõ là bài thơ/bài văn/cuốn truyện',
        keywords: ['bài thơ', 'cuốn truyện', 'câu chuyện', 'cuốn sách', 'bài đọc', 'thích', 'yêu'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Câu rõ ràng, diễn đạt tự nhiên và đúng dấu kết thúc câu.',
      },
    ],
    modelAnswer: 'Em rất thích đọc bài thơ “Đi hội chùa Hương” của nhà thơ Chu Mạnh Trinh.',
    hints: {
      step1: 'Chọn 1 bài thơ hoặc cuốn truyện em yêu thích (ví dụ: “Đi hội chùa Hương”, “Dế Mèn phiêu lưu kí”, “Chiều ngoại ô”...).',
      step2: 'Đặt tên tác phẩm ấy vào trong cặp dấu ngoặc kép.',
      step3: 'Kiểm tra câu đủ Chủ ngữ – Vị ngữ và kết thúc bằng dấu chấm.',
    },
    rubricGuide: 'Dùng đúng cặp dấu ngoặc kép cho tên tác phẩm (1đ) và câu đúng ngữ pháp, chính tả (1đ).',
  },

  // =========================================================================
  // TUẦN 29 · THỨ BA (tv_hk2_t29_t3)
  // =========================================================================
  {
    id: 'tv_t29_t3_b1a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan29',
    lessonId: 'tv_hk2_t29_t3',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T29_T3_CHIEUNGOAIO,
    prompt: 'Đọc đoạn văn trích từ “Chiều ngoại ô” (Nguyễn Thuỵ Kha) và xếp 4 Trạng ngữ trong đoạn vào đúng 2 nhóm (Trạng ngữ chỉ thời gian hay Trạng ngữ chỉ nơi chốn):',
    instruction: 'Kéo hoặc chạm chọn từng Trạng ngữ vào đúng nhóm thích hợp.',
    points: 2,
    items: [
      { id: 'cno1', label: 'Những buổi chiều hè êm dịu' },
      { id: 'cno2', label: 'Hai bên bờ kênh' },
      { id: 'cno3', label: 'Qua căn nhà cuối phố' },
      { id: 'cno4', label: 'Mùa hè' },
    ],
    zones: [
      {
        id: 'thoi_gian',
        label: 'Trạng ngữ chỉ thời gian',
        description: 'Xác định thời điểm diễn ra sự việc (Khi nào?)',
        acceptedItemIds: ['cno1', 'cno4'],
        pointsPerItem: 0.5,
      },
      {
        id: 'noi_chon',
        label: 'Trạng ngữ chỉ nơi chốn',
        description: 'Xác định địa điểm, không gian (Ở đâu?)',
        acceptedItemIds: ['cno2', 'cno3'],
        pointsPerItem: 0.5,
      },
    ],
    hints: {
      step1: '“Những buổi chiều hè êm dịu” và “Mùa hè” chỉ thời điểm → Trạng ngữ chỉ thời gian.',
      step2: '“Hai bên bờ kênh” và “Qua căn nhà cuối phố” chỉ không gian, vị trí → Trạng ngữ chỉ nơi chốn.',
      step3: 'TN thời gian: 2 mục; TN nơi chốn: 2 mục.',
    },
    rubricGuide: 'Phân loại chính xác cả 4 Trạng ngữ trong đoạn “Chiều ngoại ô” (mỗi mục đúng 0,5 điểm).',
  },
  {
    id: 'tv_t29_t3_b1b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan29',
    lessonId: 'tv_hk2_t29_t3',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    prompt: 'Chọn Trạng ngữ thích hợp trong ngoặc đơn (“Trên trời”, “Chiều chiều”) điền vào 2 chỗ trống để hoàn thành hai câu sau:',
    expression: '',
    points: 1,
    steps: [
      {
        id: 'tn1',
        label: '(1) ..............., diều cốc, diều tu, diều sáo đua nhau bay lên cao mãi.',
        placeholder: 'Nhập Trạng ngữ (1)',
        acceptedAnswers: ['Chiều chiều'],
        displayAnswer: 'Chiều chiều',
        points: 0.5,
      },
      {
        id: 'tn2',
        label: '(2) ..............., tiếng sáo diều vi vu trầm bổng.',
        placeholder: 'Nhập Trạng ngữ (2)',
        acceptedAnswers: ['Trên trời'],
        displayAnswer: 'Trên trời',
        points: 0.5,
      },
    ],
    hints: {
      step1: 'Câu (1) nói về thời điểm trẻ em thả diều bay lên cao → “Chiều chiều”.',
      step2: 'Câu (2) nói về không gian vang lên tiếng sáo diều vi vu → “Trên trời”.',
      step3: 'Đáp án: (1) Chiều chiều; (2) Trên trời.',
    },
    rubricGuide: 'Điền đúng cả 2 Trạng ngữ (mỗi câu đúng 0,5 điểm).',
  },
  {
    id: 'tv_t29_t3_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan29',
    lessonId: 'tv_hk2_t29_t3',
    examIds: [],
    type: 'multiple_choice',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T29_T3_HANHHOA,
    prompt: 'Đọc đoạn văn của Hạnh Hoa ở khung trên và cho biết dấu ngoặc kép trong đoạn văn được dùng với tác dụng gì?',
    points: 1.5,
    options: [
      { id: 'A', text: 'Đánh dấu tên tác phẩm, tài liệu.' },
      { id: 'B', text: 'Đánh dấu lời đối thoại.' },
      { id: 'C', text: 'Đánh dấu phần trích dẫn trực tiếp.' },
    ],
    correctOptionId: 'A',
    explanation:
      '“Chiều ngoại ô”, “Buổi sáng mùa hè trong thung lũng” và “Nắng trưa” đều là tên các tác phẩm văn học, nên dấu ngoặc kép được dùng để đánh dấu tên tác phẩm, tài liệu.',
    hints: {
      step1: 'Quan sát các cụm từ đặt trong dấu ngoặc kép: “Chiều ngoại ô”, “Buổi sáng mùa hè trong thung lũng”, “Nắng trưa”.',
      step2: 'Ngay sau mỗi cụm đều đi kèm tên tác giả (Nguyễn Thuỵ Kha, Hoàng Hữu Bội, Băng Sơn).',
      step3: 'Đáp án đúng là A (Đánh dấu tên tác phẩm, tài liệu).',
    },
    rubricGuide: 'Chọn đúng đáp án A (1,5 điểm).',
  },
  {
    id: 'tv_t29_t3_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan29',
    lessonId: 'tv_hk2_t29_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Viết đoạn văn ngắn (3–4 câu) kể về một buổi chiều ở quê em hoặc nơi em sinh sống, trong đó có sử dụng ít nhất 1 Trạng ngữ (ghi chú (TN) sau Trạng ngữ) và 1 cặp dấu ngoặc kép để dẫn tên một bài thơ/bài văn hoặc lời nói hay:',
    points: 3,
    minWords: 32,
    placeholder: 'Viết 3–4 câu về buổi chiều quê em, có Trạng ngữ (TN) và 1 cặp dấu ngoặc kép (“...”)...',
    criteria: [
      {
        id: 'c1',
        label: 'Viết đủ 3–4 câu miêu tả sinh động khung cảnh buổi chiều ở quê hương hoặc nơi em sống',
        keywords: ['chiều', 'quê', 'gió', 'nắng', 'diều', 'sông', 'đê', 'đồng', 'bình yên'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Chiều chiều, trên triền đê lộng gió quê em, tiếng sáo diều lại vi vu ngân vang khắp không gian.',
      },
      {
        id: 'c2',
        label: 'Sử dụng đúng ít nhất 1 Trạng ngữ (có dấu phẩy và ghi chú TN)',
        keywords: ['tn', ','],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Chiều chiều (TN thời gian), trên triền đê lộng gió quê em (TN nơi chốn), ...',
      },
      {
        id: 'c3',
        label: 'Sử dụng đúng 1 cặp dấu ngoặc kép (“...” hoặc "...") dẫn tên bài thơ/bài văn hoặc lời nói hay',
        keywords: ['“', '”', '"'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'Đọc bài văn “Chiều ngoại ô”, em càng thêm yêu vẻ đẹp bình dị của làng quê Việt Nam.',
      },
    ],
    modelAnswer:
      'Chiều chiều (TN thời gian), trên triền đê lộng gió quê em (TN nơi chốn), tiếng sáo diều lại vi vu ngân vang khắp không gian. Ánh nắng hoàng hôn nhuộm vàng những cánh đồng lúa thơm mát, khiến lòng người thêm êm dịu. Đọc bài văn “Chiều ngoại ô”, em càng thêm yêu vẻ đẹp bình dị và thanh bình của làng quê Việt Nam.',
    hints: {
      step1: 'Bắt đầu đoạn bằng 1 Trạng ngữ thời gian hoặc nơi chốn (“Chiều chiều,” / “Trên con đê làng,”) và ghi chú (TN).',
      step2: 'Gợi tả âm thanh, sắc màu buổi chiều (nắng vàng dịu, tiếng sáo diều, làn gió mát...).',
      step3: 'Lồng ghép 1 cặp dấu ngoặc kép dẫn tên bài đọc (“Chiều ngoại ô”, “Quê hương”...) hoặc một lời nói cảm xúc.',
    },
    rubricGuide: 'Đúng nội dung buổi chiều quê (1đ); có TN chuẩn (1đ); dùng đúng dấu ngoặc kép (1đ).',
  },

  // =========================================================================
  // TUẦN 29 · THỨ TƯ (tv_hk2_t29_t4)
  // =========================================================================
  {
    id: 'tv_t29_t4_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan29',
    lessonId: 'tv_hk2_t29_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T29_T4_CAYPHUONG,
    prompt: `Đọc đoạn trích “Cây phượng nơi sân trường” ở khung trên và trả lời các câu hỏi đọc hiểu kết hợp phân tích kĩ năng quan sát:
a) Tác giả đã miêu tả cây phượng theo trình tự nào (từ xa đến gần / từ bao quát đến từng bộ phận)? Kể tên các bộ phận của cây được tả.
b) Người viết đã sử dụng những giác quan nào (thị giác, xúc giác, thính giác...) để cảm nhận vẻ đẹp của cây phượng và sự vật xung quanh?
c) Tìm 1 hình ảnh so sánh và 1 hình ảnh nhân hoá trong đoạn văn trên.`,
    points: 4,
    minWords: 40,
    placeholder: 'Trả lời đầy đủ từng ý a), b), c) vào các ô viết tương ứng...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Nêu đúng trình tự miêu tả (từ xa đến gần, từ bao quát đến chi tiết từng bộ phận) và kể đủ các bộ phận: rễ, vỏ/thân, cành, lá, hoa',
        keywords: ['từ xa đến gần', 'bao quát', 'từng bộ phận', 'rễ', 'vỏ', 'cành', 'lá', 'hoa'],
        minMatches: 4,
        points: 1.5,
        sampleDetail: 'Miêu tả từ xa đến gần, từ bao quát đến chi tiết từng bộ phận: rễ, vỏ (thân), cành, lá, hoa.',
      },
      {
        id: 'c2',
        label: 'Ý b) Nêu đúng 3 giác quan: Thị giác (màu nâu sẫm, xanh rờn, đỏ thắm), Xúc giác (sần sùi, mát rượi), Thính giác (tiếng ve râm ran)',
        keywords: ['thị giác', 'xúc giác', 'thính giác'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Thị giác (màu nâu sẫm, xanh rờn, đỏ thắm), Xúc giác (sần sùi, mát rượi), Thính giác (tiếng ve râm ran).',
      },
      {
        id: 'c3',
        label: 'Ý c) Tìm đúng 1 hình ảnh so sánh (“như một chiếc ô xanh khổng lồ” / “như ông mặt trời” / “như dàn đồng ca mùa hạ”) và 1 hình ảnh nhân hoá (“lá cây xanh biếc sẽ rung rinh trong gió như đám học sinh hớn hở vẫy chào” / “vỏ cây... in dấu thời gian”)',
        keywords: ['chiếc ô xanh khổng lồ', 'ông mặt trời', 'dàn đồng ca mùa hạ', 'hớn hở vẫy chào', 'vẫy chào'],
        minMatches: 2,
        points: 1.5,
        sampleDetail:
          'So sánh: “cây phượng như một chiếc ô xanh khổng lồ”. Nhân hoá: “lá cây xanh biếc sẽ rung rinh trong gió như đám học sinh hớn hở vẫy chào”.',
      },
    ],
    modelAnswer: `a) Tác giả miêu tả cây phượng theo trình tự từ xa đến gần, từ bao quát đến chi tiết từng bộ phận của cây: rễ cây, vỏ (thân) cây, cành, lá và hoa phượng.
b) Người viết đã sử dụng các giác quan: Thị giác (nhìn thấy màu nâu sẫm, xanh rờn, đỏ thắm, dáng như chiếc ô khổng lồ), Xúc giác (cảm nhận vỏ cây sần sùi, tán lá mát rượi) và Thính giác (nghe tiếng ve râm ran như dàn đồng ca mùa hạ).
c) Trong đoạn văn:
- Hình ảnh so sánh: “cây phượng như một chiếc ô xanh khổng lồ” (hoặc: “bừng lên như ông mặt trời”, “tiếng ve râm ran như dàn đồng ca mùa hạ”).
- Hình ảnh nhân hoá: “lá cây xanh biếc sẽ rung rinh trong gió như đám học sinh hớn hở vẫy chào”.`,
    hints: {
      step1: 'Ý a: Câu đầu mở ra “Từ xa nhìn lại...” (bao quát), các câu sau lần lượt đi vào rễ → vỏ → cành → lá → hoa.',
      step2: 'Ý b: Chỉ rõ 3 giác quan: Thị giác (màu sắc, hình dáng), Xúc giác (sần sùi, mát rượi), Thính giác (tiếng ve râm ran).',
      step3: 'Ý c: Nhớ chép rõ cả 1 hình ảnh so sánh và 1 hình ảnh nhân hoá.',
    },
    rubricGuide: 'Ý a đúng trình tự & 5 bộ phận (1,5đ); ý b đúng các giác quan (1đ); ý c đúng so sánh + nhân hoá (1,5đ).',
  },
  {
    id: 'tv_t29_t4_b2a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan29',
    lessonId: 'tv_hk2_t29_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    prompt:
      'Xác định Trạng ngữ (TN) và dùng dấu gạch chéo (/) tách Chủ ngữ – Vị ngữ của câu sau: “Đến giữa mùa hè, cây phượng bung nở chùm hoa đỏ thắm.”',
    points: 2,
    minWords: 10,
    placeholder: 'Chép lại câu văn có ghi rõ (TN) và đặt dấu (/) tách CN / VN...',
    criteria: [
      {
        id: 'c1',
        label: 'Xác định đúng Trạng ngữ chỉ thời gian: “Đến giữa mùa hè”',
        keywords: ['đến giữa mùa hè', 'tn', 'trạng ngữ'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Đến giữa mùa hè (TN thời gian)',
      },
      {
        id: 'c2',
        label: 'Tách đúng Chủ ngữ “cây phượng” và Vị ngữ “bung nở chùm hoa đỏ thắm” bằng dấu gạch chéo (/)',
        keywords: ['cây phượng /', 'bung nở chùm hoa đỏ thắm'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Đến giữa mùa hè (TN thời gian), cây phượng (CN) / bung nở chùm hoa đỏ thắm (VN).',
      },
    ],
    modelAnswer: 'Đến giữa mùa hè (TN thời gian), cây phượng (CN) / bung nở chùm hoa đỏ thắm (VN).',
    hints: {
      step1: '“Đến giữa mùa hè” đứng trước dấu phẩy, trả lời cho câu hỏi “Khi nào?” → Trạng ngữ chỉ thời gian.',
      step2: '“cây phượng” là Chủ ngữ; “bung nở chùm hoa đỏ thắm” là Vị ngữ.',
      step3: 'Ghi chú (TN) và đặt dấu (/) tách rõ CN / VN.',
    },
    rubricGuide: 'Xác định đúng Trạng ngữ (1đ) và tách chính xác CN / VN (1đ).',
  },
  {
    id: 'tv_t29_t4_b2b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan29',
    lessonId: 'tv_hk2_t29_t4',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'co_ban',
    prompt: 'Xếp 6 từ trích từ bài “Cây phượng nơi sân trường” vào 3 nhóm Từ loại thích hợp:',
    instruction: 'Kéo hoặc chạm chọn từng từ vào đúng nhóm Danh từ, Động từ hoặc Tính từ.',
    points: 3,
    items: [
      { id: 'w1', label: 'sân trường' },
      { id: 'w2', label: 'bung nở' },
      { id: 'w3', label: 'sần sùi' },
      { id: 'w4', label: 'râm ran' },
      { id: 'w5', label: 'chiếc ô' },
      { id: 'w6', label: 'khuấy động' },
    ],
    zones: [
      {
        id: 'dt',
        label: 'Danh từ',
        description: 'Từ chỉ địa điểm, đồ vật',
        acceptedItemIds: ['w1', 'w5'],
        pointsPerItem: 0.5,
      },
      {
        id: 'dongt',
        label: 'Động từ',
        description: 'Từ chỉ hoạt động, quá trình',
        acceptedItemIds: ['w2', 'w6'],
        pointsPerItem: 0.5,
      },
      {
        id: 'tt',
        label: 'Tính từ',
        description: 'Từ chỉ đặc điểm bề mặt, âm thanh',
        acceptedItemIds: ['w3', 'w4'],
        pointsPerItem: 0.5,
      },
    ],
    hints: {
      step1: '“sân trường” và “chiếc ô” chỉ sự vật, nơi chốn → Danh từ.',
      step2: '“bung nở” và “khuấy động” chỉ hoạt động → Động từ.',
      step3: '“sần sùi” (vỏ cây) và “râm ran” (âm thanh tiếng ve) → Tính từ.',
    },
    rubricGuide: 'Phân loại chính xác cả 6 từ vào 3 nhóm từ loại (mỗi từ đúng 0,5 điểm).',
  },

  // =========================================================================
  // TUẦN 29 · THỨ NĂM (tv_hk2_t29_t5)
  // =========================================================================
  {
    id: 'tv_t29_t5_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan29',
    lessonId: 'tv_hk2_t29_t5',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T29_T5_CADAO,
    prompt: `Đọc bài ca dao về quê hương đất nước ở khung trên và hoàn thành Phiếu đọc sách theo 3 mục:
a) Tên bài ca dao / chủ đề.
b) Hình ảnh đẹp về quê hương mà em thích nhất trong bài ca dao.
c) Cảm nghĩ của em về bài ca dao.`,
    points: 3,
    minWords: 24,
    placeholder: 'Hoàn thành 3 mục Phiếu đọc sách a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Nêu đúng chủ đề: Vẻ đẹp cánh đồng lúa và quê hương đất nước Việt Nam',
        keywords: ['quê hương', 'đất nước', 'cánh đồng', 'lúa', 'vẻ đẹp'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Chủ đề: Vẻ đẹp cánh đồng lúa trù phú và quê hương đất nước.',
      },
      {
        id: 'c2',
        label: 'Ý b) Nêu được hình ảnh đẹp trong bài ca dao (cánh đồng mênh mông bát ngát, chẽn lúa đòng đòng phất phơ dưới ngọn nắng hồng ban mai)',
        keywords: ['mênh mông', 'bát ngát', 'chẽn lúa đòng đòng', 'nắng hồng ban mai', 'phất phơ'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Hình ảnh cánh đồng lúa mênh mông bát ngát và chẽn lúa đòng đòng phất phơ dưới nắng hồng ban mai.',
      },
      {
        id: 'c3',
        label: 'Ý c) Bày tỏ được cảm nghĩ yêu mến, tự hào về vẻ đẹp trù phú, bình yên của quê hương',
        keywords: ['yêu mến', 'tự hào', 'trù phú', 'bình yên', 'yêu quý', 'tươi đẹp'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Em thấy vô cùng yêu mến và tự hào về vẻ đẹp trù phú, bình yên của quê hương đất nước.',
      },
    ],
    modelAnswer: `a) Chủ đề bài ca dao: Ca ngợi vẻ đẹp rộng lớn, trù phú của cánh đồng lúa và quê hương đất nước.
b) Hình ảnh đẹp em thích nhất: Cánh đồng lúa mênh mông bát ngát và hình ảnh so sánh duyên dáng “chẽn lúa đòng đòng phất phơ dưới ngọn nắng hồng ban mai”.
c) Cảm nghĩ của em: Bài ca dao khiến em thêm yêu mến, tự hào về vẻ đẹp thanh bình, trù phú của làng quê và con người lao động Việt Nam.`,
    hints: {
      step1: 'Ý a: Dựa vào hình ảnh cánh đồng và bông lúa để gọi tên chủ đề bài ca dao.',
      step2: 'Ý b: Chép lại hình ảnh gợi không gian rộng lớn (“mênh mông bát ngát”) hoặc “chẽn lúa đòng đòng” dưới nắng hồng.',
      step3: 'Ý c: Nêu cảm xúc yêu mến, tự hào chân thành của bản thân.',
    },
    rubricGuide: 'Hoàn thành đầy đủ, rõ ràng cả 3 mục của Phiếu đọc sách (mỗi mục 1 điểm).',
  },
  {
    id: 'tv_t29_t5_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan29',
    lessonId: 'tv_hk2_t29_t5',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Thực hành Quan sát cây cối bằng nhiều giác quan (chuẩn bị cho đoạn văn miêu tả): Chọn 1 cây ăn quả hoặc cây bóng mát em yêu thích và ghi chép nhanh kết quả quan sát theo 4 mục sau:
a) Tên cây và đặc điểm bao quát (hình dáng, tán lá).
b) Mắt nhìn (màu sắc thân, cành, lá, hoa, quả).
c) Tai nghe, Mũi ngửi và Chạm tay/Nếm vị (tiếng lá reo, hương thơm, độ nhám/mượt, vị quả...).
d) Sự vật, hoạt động có liên quan (nắng, gió, chim chóc, con người...).`,
    points: 4,
    minWords: 40,
    placeholder: 'Ghi chép kết quả quan sát chi tiết bằng nhiều giác quan vào từng mục a), b), c), d)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Nêu tên 1 cây ăn quả/bóng mát cụ thể và đặc điểm bao quát về chiều cao, hình dáng, tán lá',
        keywords: ['cây', 'cao', 'tán', 'xanh', 'rộng', 'tròn'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Cây bưởi nhà ông nội: cao vừa phải, tán tròn xanh mát.',
      },
      {
        id: 'c2',
        label: 'Ý b) Tả rõ chi tiết màu sắc của thân, cành, lá, hoa hoặc quả qua thị giác',
        keywords: ['thân', 'lá', 'hoa', 'quả', 'xanh', 'nâu', 'trắng', 'vàng', 'đỏ'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Thân nâu xám, lá xanh bóng, hoa trắng muốt, quả tròn xanh sẫm rồi ngả vàng ươm.',
      },
      {
        id: 'c3',
        label: 'Ý c) Có chi tiết cảm nhận bằng ít nhất 2 giác quan (tai nghe, mũi ngửi, chạm tay hoặc nếm vị)',
        keywords: ['thơm', 'hương', 'nhám', 'mượt', 'ngọt', 'giòn', 'mát', 'xào xạc', 'tiếng'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Hương hoa bưởi thơm ngát, vỏ thân hơi nhám, múi bưởi ngọt thanh.',
      },
      {
        id: 'c4',
        label: 'Ý d) Nêu được sự vật, hoạt động liên quan (nắng sớm, gió, ong bướm, chim chóc, con người chăm sóc/hái quả)',
        keywords: ['nắng', 'gió', 'ong', 'bướm', 'chim', 'hái', 'chăm sóc', 'vui đùa'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Nắng sớm lung linh, ong bướm rập rờn bay quanh chùm hoa, cả nhà sum vầy thu hoạch quả chín.',
      },
    ],
    modelAnswer: `a) Tên cây & đặc điểm bao quát: Cây bưởi ở góc vườn nhà ông em, dáng cao vừa phải, tán lá xum xuê tròn đều, xanh mát quanh năm.
b) Mắt nhìn: Thân cây màu nâu xám vững chắc; lá xanh bóng dày dặn; mùa xuân hoa bưởi nở thành chùm trắng muốt nhị vàng; mùa thu quả tròn căng bóng, từ xanh sẫm chuyển dần sang vàng ươm.
c) Tai nghe, Mũi ngửi & Chạm tay/Nếm vị: Hương hoa bưởi thơm ngát dịu nhẹ lan khắp vườn; chạm tay vào vỏ thân thấy hơi nhám còn lá bưởi lại trơn bóng; khi ăn múi bưởi mọng nước, ngọt thanh mát lành.
d) Sự vật, hoạt động liên quan: Nắng sớm rải vàng trên tán lá, đàn ong bướm rập rờn tìm mật, ông nội em thường tưới gốc và tỉa cành chăm sóc cho cây.`,
    hints: {
      step1: 'Nên chọn một cây ăn quả (cây bưởi, cây xoài, cây nhãn, cây vải...) hoặc cây bóng mát (cây phượng, cây bàng...) để dễ cảm nhận đủ vị giác, khứu giác và xúc giác.',
      step2: 'Ghi chép ngắn gọn nhưng giàu tính từ gợi tả màu sắc, hương vị, âm thanh.',
      step3: 'Các chi tiết quan sát này sẽ giúp em viết đoạn văn miêu tả ở Thứ Sáu rất dễ dàng.',
    },
    rubricGuide: 'Ghi chép đầy đủ, chi tiết cho cả 4 mục quan sát bằng nhiều giác quan (mỗi mục 1 điểm).',
  },
  {
    id: 'tv_t29_t5_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan29',
    lessonId: 'tv_hk2_t29_t5',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T29_T5_QUAVAI_BLANK,
    prompt:
      'Chọn từ ngữ gợi tả thích hợp trong kho cho sẵn (ngọt sắt, ong óng, giòn, nhẵn lì, dày như cùi dừa) điền vào 5 chỗ trống để hoàn thiện đoạn văn “Tả quả vải” (Vũ Bằng):',
    expression: '',
    points: 2.5,
    steps: [
      {
        id: 'qv1',
        label: '(1) Vỏ của nó không đỏ mà (1) ............... một màu nâu...',
        placeholder: 'Điền từ (1)',
        acceptedAnswers: ['ong óng'],
        displayAnswer: 'ong óng',
        points: 0.5,
      },
      {
        id: 'qv2',
        label: '(2) ..., (2) ............... chứ không có gai gồ ghề.',
        placeholder: 'Điền từ (2)',
        acceptedAnswers: ['nhẵn lì'],
        displayAnswer: 'nhẵn lì',
        points: 0.5,
      },
      {
        id: 'qv3',
        label: '(3) Cùi vải (3) ............... nhưng không trắng bạch mà trắng ngà.',
        placeholder: 'Điền từ (3)',
        acceptedAnswers: ['dày như cùi dừa'],
        displayAnswer: 'dày như cùi dừa',
        points: 0.5,
      },
      {
        id: 'qv4',
        label: '(4) Đặt lên lưỡi, cắn một miếng thì nước chan hoà, (4) ...............,',
        placeholder: 'Điền từ (4)',
        acceptedAnswers: ['ngọt sắt'],
        displayAnswer: 'ngọt sắt',
        points: 0.5,
      },
      {
        id: 'qv5',
        label: '(5) ...nhai thì mềm mà lại (5) ..............., nhai khe khẽ thì chính tai mình thấy như sậm sựt.',
        placeholder: 'Điền từ (5)',
        acceptedAnswers: ['giòn'],
        displayAnswer: 'giòn',
        points: 0.5,
      },
    ],
    hints: {
      step1: 'Tả màu nâu sáng bóng → “ong óng”; trái nghĩa với “có gai gồ ghề” → “nhẵn lì”.',
      step2: 'Tả độ dày của cùi vải → “dày như cùi dừa”.',
      step3: 'Tả vị ngọt đậm đà → “ngọt sắt”; nhai mềm mà có tiếng sậm sựt → “giòn”.',
    },
    rubricGuide: 'Điền đúng cả 5 từ gợi tả của nhà văn Vũ Bằng (mỗi chỗ đúng 0,5 điểm).',
  },

  // =========================================================================
  // TUẦN 29 · THỨ SÁU (tv_hk2_t29_t6)
  // =========================================================================
  {
    id: 'tv_t29_t6_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan29',
    lessonId: 'tv_hk2_t29_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T29_T6_HOASAURIENG,
    prompt: `Đọc đoạn văn tả “Hoa sầu riêng” (Mai Văn Tạo) ở khung trên và trả lời 2 ý để rút ra cách viết đoạn văn tả một bộ phận của cây:
a) Đoạn văn tả những đặc điểm nào của hoa sầu riêng?
b) Biện pháp so sánh trong đoạn văn giúp làm nổi bật đặc điểm gì của hoa sầu riêng?`,
    points: 3,
    minWords: 26,
    placeholder: 'Trả lời rõ ràng từng ý a) và b) vào các ô bên dưới...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Nêu đủ các đặc điểm được tả: thời điểm trổ hoa (cuối năm), hương thơm, cách mọc thành chùm và màu sắc (trắng ngà), hình dáng cánh hoa và nhuỵ hoa',
        keywords: ['thời điểm', 'cuối năm', 'hương thơm', 'màu sắc', 'trắng ngà', 'cánh hoa', 'nhuỵ'],
        minMatches: 3,
        points: 1.5,
        sampleDetail: 'Đoạn văn tả thời điểm trổ hoa, hương thơm, màu sắc (trắng ngà), hình dáng cánh hoa và nhuỵ hoa sầu riêng.',
      },
      {
        id: 'c2',
        label: 'Ý b) Nêu đúng tác dụng của so sánh: giúp cảm nhận rõ mùi hương thơm ngát đặc trưng (như hương cau, hương bưởi) và hình dáng nhỏ nhắn, thanh tao của cánh hoa (như vảy cá, giống cánh sen con)',
        keywords: ['hương cau', 'hương bưởi', 'vảy cá', 'cánh sen con', 'thơm ngát', 'nhỏ nhắn', 'thanh tao'],
        minMatches: 3,
        points: 1.5,
        sampleDetail:
          'Biện pháp so sánh giúp người đọc cảm nhận rõ mùi hương thơm ngát đặc trưng (như hương cau, hương bưởi) và hình dáng nhỏ nhắn, thanh tao của cánh hoa (nhỏ như vảy cá, hao hao giống cánh sen con).',
      },
    ],
    modelAnswer: `a) Đoạn văn tả các đặc điểm nổi bật của hoa sầu riêng: thời điểm trổ hoa (vào cuối năm), hương thơm ngát toả khắp khu vườn, cách hoa đậu thành từng chùm có màu trắng ngà, cùng hình dáng cánh hoa nhỏ và vài nhuỵ li ti ở giữa.
b) Biện pháp so sánh giúp người đọc hình dung thật cụ thể, sống động về mùi hương thơm ngát đặc trưng (như hương cau, hương bưởi) và vẻ đẹp nhỏ nhắn, thanh tao của cánh hoa sầu riêng (nhỏ như vảy cá, hao hao giống cánh sen con).`,
    hints: {
      step1: 'Ý a: Đọc lần lượt từng câu trong đoạn để không bỏ sót đặc điểm nào (thời điểm, hương thơm, màu sắc, cánh hoa, nhuỵ hoa).',
      step2: 'Ý b: Chỉ rõ 2 hình ảnh so sánh (so sánh hương thơm và so sánh cánh hoa) và tác dụng gợi hình, gợi cảm của chúng.',
      step3: 'Trình bày mạch lạc từng ý a) và b).',
    },
    rubricGuide: 'Ý a nêu đầy đủ đặc điểm hoa sầu riêng (1,5đ); ý b phân tích rõ tác dụng biện pháp so sánh (1,5đ).',
  },
  {
    id: 'tv_t29_t6_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan29',
    lessonId: 'tv_hk2_t29_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt:
      'Thực hành viết đoạn văn (7–9 câu) miêu tả một bộ phận của cây (lá, hoa, quả hoặc thân cây) mà em đã quan sát ở Thứ Năm. Yêu cầu nâng cao: Sử dụng nhiều giác quan và từ ngữ gợi tả kết hợp ít nhất 1 biện pháp so sánh hoặc nhân hoá; có ít nhất 1 Trạng ngữ chỉ thời gian/nơi chốn (ghi chú TN) hoặc 1 cặp dấu ngoặc kép đúng quy tắc, sau đó tự đọc soát lỗi bố cục, diễn đạt và chính tả.',
    points: 5,
    minWords: 75,
    placeholder: 'Viết đoạn văn miêu tả một bộ phận của cây (7–9 câu), nhớ kết hợp nhiều giác quan, so sánh/nhân hoá và TN hoặc dấu ngoặc kép...',
    criteria: [
      {
        id: 'c1',
        label: 'Tập trung tả chi tiết đúng một bộ phận nổi bật của cây (lá, hoa, quả hoặc thân cây) rõ đặc điểm riêng',
        keywords: ['lá', 'hoa', 'quả', 'thân', 'cây', 'màu', 'hình dáng'],
        minMatches: 3,
        points: 1.5,
        sampleDetail: 'Bám sát 1 bộ phận đã chọn (ví dụ: chùm hoa bưởi hoặc trái bưởi mùa thu).',
      },
      {
        id: 'c2',
        label: 'Biết huy động nhiều giác quan (nhìn, ngửi, chạm, nếm hoặc nghe) cùng từ ngữ gợi tả và ít nhất 1 hình ảnh so sánh/nhân hoá',
        keywords: ['như', 'tựa', 'giống', 'thơm', 'ngọt', 'mịn', 'bóng', 'mát', 'rực rỡ', 'nhám'],
        minMatches: 3,
        points: 1.5,
        sampleDetail: 'Kết hợp mắt nhìn, mũi ngửi, vị giác/xúc giác với hình ảnh so sánh giàu sức gợi.',
      },
      {
        id: 'c3',
        label: 'Sử dụng đúng ít nhất 1 Trạng ngữ chỉ thời gian/nơi chốn (ghi chú TN) hoặc 1 cặp dấu ngoặc kép đúng quy tắc',
        keywords: ['tn', '“', '”', '"', ','],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Mỗi độ thu về (TN thời gian), ... hoặc dẫn tên bài văn/lời nói bằng cặp dấu ngoặc kép.',
      },
      {
        id: 'c4',
        label: 'Đủ độ dài 7–9 câu, bộc lộ tình cảm gắn bó với cây, câu đủ CN–VN, không sai chính tả',
        keywords: ['yêu', 'gắn bó', 'vườn', 'quê', 'ông', 'ngọt ngào', 'trân trọng'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'Đoạn văn giàu cảm xúc, mạch lạc và sạch lỗi chính tả.',
      },
    ],
    modelAnswer: `Mỗi độ thu về (TN thời gian), những trái bưởi trong vườn nhà ông em lại bước vào mùa chín rộ thật hấp dẫn. Từ xa nhìn lại, hàng chục quả bưởi tròn căng treo lủng lẳng dưới tán lá xanh như những chiếc đèn lồng vàng ươm thắp sáng cả góc vườn. Khi còn non, quả chỉ nhỏ bằng nắm tay, vỏ xanh sẫm và hơi nhám, nhưng đến lúc chín lại căng mọng, da mịn màng bóng loáng. Chạm nhẹ tay vào lớp vỏ chín vàng, em cảm nhận được mùi tinh dầu bưởi thơm hăng hắc mà vô cùng dễ chịu. Ông em cẩn thận hái xuống một quả chín mọng, khéo léo tách lớp vỏ dày để lộ ra những múi bưởi trắng ngà, căng tròn xếp khít vào nhau. Đưa một múi bưởi lên miệng, từng tép bưởi mọng nước vỡ tan, toả ra vị ngọt thanh mát lành nơi đầu lưỡi. Ông vừa cười hiền vừa nói: “Bưởi vườn nhà mình năm nay vừa thơm vừa ngọt, cháu ăn cho thật khoẻ nhé!”. Ngắm nhìn những trái bưởi vàng óng lung linh dưới nắng thu, em càng thêm yêu mảnh vườn quê hương và trân trọng công sức chăm bón của ông nội.`,
    hints: {
      step1: 'Chỉ chọn 1 bộ phận nổi bật nhất (lá, hoa, quả hoặc thân cây) để miêu tả thật sâu và chi tiết, tránh tả lan man cả cây.',
      step2: 'Huy động các giác quan (nhìn màu sắc, ngửi mùi hương, chạm bề mặt, nếm hương vị) và dùng ít nhất 1 so sánh/nhân hoá.',
      step3: 'Đưa 1 Trạng ngữ (ghi chú TN) hoặc 1 cặp dấu ngoặc kép đúng quy tắc, rồi tự đọc soát lại chính tả và đủ 7–9 câu.',
    },
    rubricGuide: 'Tả tập trung & chi tiết 1 bộ phận (1,5đ); đa giác quan + từ gợi tả + so sánh/nhân hoá (1,5đ); đúng TN/dấu ngoặc kép (1đ); cảm xúc & chính tả (1đ).',
  },
];
