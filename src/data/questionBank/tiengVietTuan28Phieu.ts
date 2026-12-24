import { Question } from '../../types/curriculum';

// =========================================================================
// NGỮ LIỆU ĐỌC HIỂU — BỘ PHIẾU LUYỆN TẬP MỞ RỘNG – NÂNG CAO TUẦN 28
// Chủ điểm: Quê hương trong tôi (5 phiếu: Thứ Hai – Thứ Sáu)
// =========================================================================

const PASSAGE_T28_T2_B1 = `BỐN ĐOẠN/CÂU VĂN CÓ THÀNH PHẦN TRẠNG NGỮ:
a) Với bàn tay tài hoa, người nghệ nhân dân gian đã thổi hồn dân tộc vào mỗi bức tranh Đông Hồ.
b) Bằng nỗ lực phi thường, anh ấy đã vượt qua đối thủ trong những giây cuối cùng của cuộc đua.
c) Ngày xưa, ở vùng sông nước miền Tây, những chiếc cầu tre trở thành hình ảnh thân thuộc. Bằng vài cây tre già, người ta đã làm những cây cầu bắc qua kênh rạch nhỏ.
d) Từ lâu, chiếc nón lá gắn liền với hình ảnh những người mẹ tảo tần. Với chiếc nón lá, vẻ đẹp duyên dáng của người phụ nữ Việt Nam càng được tôn lên.`;

const PASSAGE_T28_T3_QUEHUONG = `HAI KHỔ THƠ TRÍCH TỪ BÀI “QUÊ HƯƠNG” (Đỗ Trung Quân)
Quê hương là chùm khế ngọt
Cho con trèo hái mỗi ngày
Quê hương là đường đi học
Con về rợp bướm vàng bay.

Quê hương là con diều biếc
Tuổi thơ con thả trên đồng
Quê hương là con đò nhỏ
Êm đềm khua nước ven sông.`;

const PASSAGE_T28_T4_CAYBANG = `BÀI VĂN “CÂY BÀNG THAY LÁ” (Nguyễn Hoàng Minh Quân – Tập làm văn 4, tr. 147)
“Trong kí ức tôi vẫn lấp lánh hình ảnh của cây bàng nơi góc phố. Với tôi, mùa xuân là mùa bàng đẹp nhất. Trên những cành cây khẳng khiu, xơ xác ngày nào giờ đây đã lấm tấm những chồi non mới nhú. Những mầm non li ti căng tràn nhựa sống khiến cây bàng như hồi sinh sau chuỗi ngày mùa đông giá lạnh. Những chiếc lá non mơn mởn được nắng xuân ấm áp chiếu vào sáng lên màu ngọc bích, nổi bật trên nền trời xanh biếc.
Rồi mùa hè gõ cửa. Những chồi non buổi xuân về giờ đã cứng cáp hơn. Chẳng còn đó màu tươi xanh non mỡ, những chiếc lá giờ đã xanh thẫm, phủ kín cành cây. Tán lá xum xuê, toả bóng mát cả một góc phố, nơi trẻ con thường tụ tập chơi đùa.
Nhưng rồi mùa hạ cũng chóng qua. Thu đến, những chiếc lá khoác lên mình những bộ áo mới sặc sỡ. Có lá xanh, có lá ngả vàng, còn có lá đã nhuộm màu thẫm đỏ. Cây bàng mùa thu hiện lên như một bức tranh ấm áp, ngời sáng được tô vẽ bởi bàn tay đầy tài hoa của mẹ thiên nhiên. Lấp ló sau những chiếc lá là những chùm quả bàng vàng thẫm.
Thu tàn, những ngày chớm đông đã khoác cho cây bàng một tấm áo màu đỏ rực rỡ. Cây bàng như thể ngọn đuốc lửa ấm áp, chói ngời được thắp lên để xua tan đi cái giá lạnh của mùa đông. Ngày ngày, từng chiếc lá cứ lặng lẽ lìa cành để về với đất mẹ. Vậy đấy, cây bàng cứ đứng đó như thế, từng ngày, kiên cường hiên ngang mà lặng lẽ, phô ra vẻ đẹp rất riêng trong từng mùa trôi qua.”`;

const PASSAGE_T28_T5_HOAMAI_BLANK = `ĐOẠN VĂN “TẢ HOA MAI” (Theo Mùa xuân và phong tục Việt Nam – Vở TLV 4, tr. 37)
Kho từ gợi tả cho sẵn: mịn màng, rung rinh, nụ mai, phảng phất, năm cánh

“Hoa mai cũng có (1) ............... như hoa đào, nhưng cánh hoa mai to hơn cánh hoa đào một chút. Những (2) ............... không phô hồng mà ngời xanh màu ngọc bích. Sắp nở, nụ mai mới phô vàng. Khi nở, cánh hoa mai xoè ra (3) ............... như lụa. Những cánh hoa ánh lên một sắc vàng muốt, mượt mà. Một mùi thơm lựng như nếp hương (4) ............... bay ra. Hoa mai trổ từng chùm thưa thớt, không đơm đặc như hoa đào. Nhưng cành mai uyển chuyển hơn cành đào. Vì thế, khi cành mai (5) ............... với gió xuân, ta liên tưởng đến hình ảnh một đàn bướm vàng rập rờn bay lượn.”`;

export const TIENG_VIET_TUAN28_PHIEU_QUESTIONS: Question[] = [
  // =========================================================================
  // TUẦN 28 · THỨ HAI (tv_hk2_t28_t2)
  // =========================================================================
  {
    id: 'tv_t28_t2_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan28',
    lessonId: 'tv_hk2_t28_t2',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T28_T2_B1,
    prompt: 'Đọc các câu văn ở khung trên và xếp 7 Trạng ngữ vào đúng 3 nhóm (Nơi chốn, Thời gian, Phương tiện):',
    instruction: 'Kéo hoặc chạm chọn từng Trạng ngữ vào đúng nhóm ý nghĩa.',
    points: 3.5,
    items: [
      { id: 'tn1', label: 'Với bàn tay tài hoa' },
      { id: 'tn2', label: 'Bằng nỗ lực phi thường' },
      { id: 'tn3', label: 'Ngày xưa' },
      { id: 'tn4', label: 'ở vùng sông nước miền Tây' },
      { id: 'tn5', label: 'Bằng vài cây tre già' },
      { id: 'tn6', label: 'Từ lâu' },
      { id: 'tn7', label: 'Với chiếc nón lá' },
    ],
    zones: [
      {
        id: 'noi_chon',
        label: 'Trạng ngữ chỉ nơi chốn',
        description: 'Trả lời cho câu hỏi Ở đâu?',
        acceptedItemIds: ['tn4'],
        pointsPerItem: 0.5,
      },
      {
        id: 'thoi_gian',
        label: 'Trạng ngữ chỉ thời gian',
        description: 'Trả lời cho câu hỏi Khi nào? / Từ bao giờ?',
        acceptedItemIds: ['tn3', 'tn6'],
        pointsPerItem: 0.5,
      },
      {
        id: 'phuong_tien',
        label: 'Trạng ngữ chỉ phương tiện',
        description: 'Trả lời cho câu hỏi Bằng cái gì? / Với cái gì?',
        acceptedItemIds: ['tn1', 'tn2', 'tn5', 'tn7'],
        pointsPerItem: 0.5,
      },
    ],
    hints: {
      step1: 'Trạng ngữ chỉ phương tiện thường bắt đầu bằng từ “Bằng...” hoặc “Với...”.',
      step2: '“Ngày xưa”, “Từ lâu” chỉ thời gian; “ở vùng sông nước miền Tây” chỉ nơi chốn.',
      step3: 'TN nơi chốn: 1 mục; TN thời gian: 2 mục; TN phương tiện: 4 mục.',
    },
    rubricGuide: 'Phân loại chính xác cả 7 Trạng ngữ vào 3 nhóm (mỗi mục đúng 0,5 điểm).',
  },
  {
    id: 'tv_t28_t2_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan28',
    lessonId: 'tv_hk2_t28_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Đặt câu hỏi cho bộ phận Trạng ngữ chỉ phương tiện trong mỗi câu dưới đây:
a) Bằng lá cọ non phơi khô, người thợ thủ công đã khâu thành những chiếc nón che nắng, che mưa.
b) Với những chiếc khăn piêu kết hợp độc đáo giữa màu sắc và hoa văn, các cô gái Thái đã chứng tỏ sự khéo léo, đảm đang của mình.
c) Bằng một số ống tre, nứa thô sơ, người dân Tây Nguyên đã làm ra cây đàn t’rưng có âm thanh thánh thót như tiếng chim hót, tiếng suối reo.`,
    points: 3,
    minWords: 30,
    placeholder: 'Đặt câu hỏi cho bộ phận Trạng ngữ chỉ phương tiện của từng câu a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Dùng từ hỏi “Bằng cái gì” / “Bằng gì” thay cho “Bằng lá cọ non phơi khô” và có dấu hỏi (?)',
        keywords: ['bằng cái gì', 'bằng gì', 'người thợ thủ công', 'chiếc nón', '?'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Bằng cái gì, người thợ thủ công đã khâu thành những chiếc nón che nắng, che mưa?',
      },
      {
        id: 'c2',
        label: 'Ý b) Dùng từ hỏi “Với cái gì” / “Bằng cái gì” thay cho Trạng ngữ phương tiện và có dấu hỏi (?)',
        keywords: ['với cái gì', 'bằng cái gì', 'các cô gái thái', 'khéo léo', '?'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Với cái gì, các cô gái Thái đã chứng tỏ sự khéo léo, đảm đang của mình?',
      },
      {
        id: 'c3',
        label: 'Ý c) Dùng từ hỏi “Bằng cái gì” / “Bằng gì” thay cho “Bằng một số ống tre, nứa thô sơ” và có dấu hỏi (?)',
        keywords: ['bằng cái gì', 'bằng gì', 'người dân tây nguyên', 'đàn t’rưng', '?'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Bằng cái gì, người dân Tây Nguyên đã làm ra cây đàn t’rưng có âm thanh thánh thót như tiếng chim hót, tiếng suối reo?',
      },
    ],
    modelAnswer: `a) Bằng cái gì, người thợ thủ công đã khâu thành những chiếc nón che nắng, che mưa?
b) Với cái gì, các cô gái Thái đã chứng tỏ sự khéo léo, đảm đang của mình?
c) Bằng cái gì, người dân Tây Nguyên đã làm ra cây đàn t’rưng có âm thanh thánh thót như tiếng chim hót, tiếng suối reo?`,
    hints: {
      step1: 'Trạng ngữ phương tiện mở đầu bằng “Bằng...” → thay bằng “Bằng cái gì”; mở đầu bằng “Với...” → thay bằng “Với cái gì”.',
      step2: 'Giữ nguyên toàn bộ phần Chủ ngữ – Vị ngữ phía sau.',
      step3: 'Đừng quên kết thúc mỗi câu hỏi bằng dấu chấm hỏi (?).',
    },
    rubricGuide: 'Đặt đúng câu hỏi cho bộ phận TN phương tiện ở cả 3 câu (mỗi câu 1 điểm).',
  },
  {
    id: 'tv_t28_t2_b3a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan28',
    lessonId: 'tv_hk2_t28_t2',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    prompt:
      'Chọn cụm từ thích hợp trong ngoặc đơn (cái vòi dài và khoẻ; chiếc mỏ khá cứng, dài và nhọn; đôi cánh bé nhỏ) điền vào chỗ trống để hoàn thiện 3 câu có Trạng ngữ chỉ phương tiện:',
    expression: '',
    points: 1.5,
    steps: [
      {
        id: 'pt1',
        label: '(1) Bằng ..............., chuồn chuồn vẫn có thể bay lượn khắp đó đây.',
        placeholder: 'Điền cụm từ (1)',
        acceptedAnswers: ['đôi cánh bé nhỏ'],
        displayAnswer: 'đôi cánh bé nhỏ',
        points: 0.5,
      },
      {
        id: 'pt2',
        label: '(2) Với ..............., chim gõ kiến có thể đục thủng bất kì thân cây nào.',
        placeholder: 'Điền cụm từ (2)',
        acceptedAnswers: ['chiếc mỏ khá cứng, dài và nhọn'],
        displayAnswer: 'chiếc mỏ khá cứng, dài và nhọn',
        points: 0.5,
      },
      {
        id: 'pt3',
        label: '(3) Bằng ..............., voi có thể dễ dàng kéo lá cây, cành cây từ trên cao xuống.',
        placeholder: 'Điền cụm từ (3)',
        acceptedAnswers: ['cái vòi dài và khoẻ', 'cái vòi dài và khỏe'],
        displayAnswer: 'cái vòi dài và khoẻ',
        points: 0.5,
      },
    ],
    hints: {
      step1: 'Chuồn chuồn bay lượn nhờ “đôi cánh bé nhỏ”.',
      step2: 'Chim gõ kiến đục thân cây nhờ “chiếc mỏ khá cứng, dài và nhọn”.',
      step3: 'Voi kéo lá cây, cành cây từ trên cao nhờ “cái vòi dài và khoẻ”.',
    },
    rubricGuide: 'Điền đúng cả 3 cụm từ phương tiện phù hợp đặc điểm từng con vật (mỗi câu 0,5 điểm).',
  },
  {
    id: 'tv_t28_t2_b3b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan28',
    lessonId: 'tv_hk2_t28_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Viết tiếp vế câu hoàn chỉnh (đủ Chủ ngữ – Vị ngữ) từ hai Trạng ngữ chỉ phương tiện đã cho sau đây:
a) Bằng cây bút vẽ kẹp giữa hai ngón chân, ...
b) Với tình thương trẻ tha thiết và sự tận tâm, ...`,
    points: 2,
    minWords: 16,
    placeholder: 'Viết tiếp vế câu hoàn chỉnh cho từng ý a) và b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Nối tiếp bằng Chủ ngữ – Vị ngữ hợp lí về việc vẽ tranh/tạo nên tác phẩm đẹp bằng nghị lực phi thường',
        keywords: ['bằng cây bút vẽ kẹp giữa hai ngón chân', 'vẽ', 'bức tranh', 'tác phẩm'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Bằng cây bút vẽ kẹp giữa hai ngón chân, bạn ấy đã vẽ nên những bức tranh tuyệt đẹp.',
      },
      {
        id: 'c2',
        label: 'Ý b) Nối tiếp bằng Chủ ngữ – Vị ngữ hợp lí nói về thầy cô giáo/bác sĩ giúp đỡ, chăm sóc trẻ em',
        keywords: ['với tình thương trẻ tha thiết và sự tận tâm', 'cô giáo', 'thầy giáo', 'học sinh', 'giúp', 'dạy'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Với tình thương trẻ tha thiết và sự tận tâm, cô giáo đã giúp nhiều học sinh tiến bộ vượt bậc.',
      },
    ],
    modelAnswer: `a) Bằng cây bút vẽ kẹp giữa hai ngón chân, bạn ấy đã vẽ nên những bức tranh tuyệt đẹp.
b) Với tình thương trẻ tha thiết và sự tận tâm, cô giáo đã giúp nhiều học sinh tiến bộ vượt bậc.`,
    hints: {
      step1: 'Chép lại phần Trạng ngữ kèm dấu phẩy rồi viết tiếp một vế câu đủ Chủ ngữ và Vị ngữ.',
      step2: 'Ý a gợi nhớ các tấm gương vượt khó dùng chân vẽ tranh; ý b gợi nhớ hình ảnh thầy cô tận tụy vì học trò.',
      step3: 'Đọc lại câu hoàn chỉnh để bảo đảm mượt mà, đúng chính tả và có dấu chấm cuối câu.',
    },
    rubricGuide: 'Viết tiếp đúng ngữ pháp, hợp ngữ cảnh cho cả 2 câu (mỗi câu 1 điểm).',
  },

  // =========================================================================
  // TUẦN 28 · THỨ BA (tv_hk2_t28_t3)
  // =========================================================================
  {
    id: 'tv_t28_t3_b1a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan28',
    lessonId: 'tv_hk2_t28_t3',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'co_ban',
    prompt: 'Mở rộng vốn từ Quê hương: Phân loại 9 từ ngữ sau vào 2 nhóm (Từ chỉ cảnh vật quen thuộc ở làng quê và Từ không thuộc nhóm cảnh vật làng quê):',
    instruction: 'Kéo hoặc chạm chọn từng từ vào đúng nhóm thích hợp.',
    points: 4.5,
    items: [
      { id: 'q1', label: 'con sông' },
      { id: 'q2', label: 'hàng tre' },
      { id: 'q3', label: 'sân đình' },
      { id: 'q4', label: 'sân bay' },
      { id: 'q5', label: 'mái đình' },
      { id: 'q6', label: 'giếng làng' },
      { id: 'q7', label: 'siêu thị' },
      { id: 'q8', label: 'cây đa' },
      { id: 'q9', label: 'bờ đê' },
    ],
    zones: [
      {
        id: 'lang_que',
        label: 'Cảnh vật quen thuộc ở làng quê',
        description: 'Những hình ảnh mộc mạc, gần gũi với nông thôn Việt Nam',
        acceptedItemIds: ['q1', 'q2', 'q3', 'q5', 'q6', 'q8', 'q9'],
        pointsPerItem: 0.5,
      },
      {
        id: 'khong_thuoc',
        label: 'Không thuộc cảnh vật làng quê',
        description: 'Các công trình hiện đại đặc trưng ở thành thị/giao thông lớn',
        acceptedItemIds: ['q4', 'q7'],
        pointsPerItem: 0.5,
      },
    ],
    hints: {
      step1: '“sân bay” và “siêu thị” là các công trình hiện đại, không thuộc nhóm cảnh vật truyền thống ở làng quê.',
      step2: '7 từ còn lại (con sông, hàng tre, sân đình, mái đình, giếng làng, cây đa, bờ đê) đều là hình ảnh quen thuộc của làng quê.',
      step3: 'Nhóm 1 có 7 từ; Nhóm 2 có 2 từ.',
    },
    rubricGuide: 'Phân loại chính xác cả 9 từ vào 2 nhóm (mỗi từ đúng 0,5 điểm).',
  },
  {
    id: 'tv_t28_t3_b1b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan28',
    lessonId: 'tv_hk2_t28_t3',
    examIds: [],
    type: 'multi_part_choice',
    difficulty: 'co_ban',
    prompt: 'Xác định những từ ngữ, thành ngữ nào sau đây có nghĩa giống (đồng nghĩa) với từ “quê hương”:',
    trueLabel: 'Đồng nghĩa với “quê hương”',
    falseLabel: 'Không đồng nghĩa',
    points: 2,
    statements: [
      {
        id: 'qh_a',
        label: 'A',
        text: 'quê quán',
        isTrue: true,
        points: 0.5,
        explanation: '“Quê quán” chỉ nơi quê hương gốc gác của gia đình, dòng họ → đồng nghĩa với “quê hương”.',
      },
      {
        id: 'qh_b',
        label: 'B',
        text: 'quê cha đất tổ',
        isTrue: true,
        points: 0.5,
        explanation: 'Thành ngữ “quê cha đất tổ” chỉ mảnh đất quê hương nơi tổ tiên, cha ông sinh sống → đồng nghĩa với “quê hương”.',
      },
      {
        id: 'qh_c',
        label: 'C',
        text: 'đất nước',
        isTrue: false,
        points: 0.5,
        explanation: '“Đất nước” chỉ toàn bộ lãnh thổ quốc gia rộng lớn, phạm vi rộng hơn “quê hương”.',
      },
      {
        id: 'qh_d',
        label: 'D',
        text: 'nơi chôn rau cắt rốn',
        isTrue: true,
        points: 0.5,
        explanation: 'Thành ngữ “nơi chôn rau cắt rốn” chỉ nơi mình sinh ra và lớn lên → đồng nghĩa với “quê hương”.',
      },
    ],
    hints: {
      step1: '“Quê hương” chỉ mảnh đất gắn bó nơi mình hoặc gia đình sinh ra, lớn lên.',
      step2: 'Phân biệt “quê hương” (một vùng quê cụ thể) với “đất nước” (cả quốc gia).',
      step3: 'Đáp án đúng: A, B, D đồng nghĩa; C không đồng nghĩa.',
    },
    rubricGuide: 'Xác định đúng cả 4 phương án (mỗi phương án đúng 0,5 điểm).',
  },
  {
    id: 'tv_t28_t3_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan28',
    lessonId: 'tv_hk2_t28_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T28_T3_QUEHUONG,
    prompt: `Đọc hai khổ thơ trích từ bài “Quê hương” (Đỗ Trung Quân) và thực hiện 2 yêu cầu:
a) Tìm 5 từ ngữ gợi nhắc cảnh vật quen thuộc ở làng quê trong 2 khổ thơ trên.
b) Qua hình ảnh so sánh “con diều biếc” và “con đò nhỏ”, quê hương hiện lên với vẻ đẹp thế nào?`,
    points: 3,
    minWords: 22,
    placeholder: 'Trả lời đầy đủ từng ý a) và b) vào các ô viết tương ứng...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Tìm đúng 5 từ ngữ cảnh vật làng quê trong thơ (chùm khế ngọt, đường đi học, bướm vàng, con diều biếc, cánh đồng/đồng, con đò nhỏ, ven sông/dòng sông)',
        keywords: ['chùm khế ngọt', 'đường đi học', 'bướm vàng', 'con diều biếc', 'đồng', 'con đò nhỏ', 'sông'],
        minMatches: 4,
        points: 1.5,
        sampleDetail: '5 từ ngữ: chùm khế ngọt, đường đi học, con diều biếc, cánh đồng (trên đồng), con đò nhỏ (ven sông).',
      },
      {
        id: 'c2',
        label: 'Ý b) Cảm nhận được vẻ đẹp bình dị, êm ả, trong trẻo và gắn liền với kỉ niệm tuổi thơ tươi đẹp',
        keywords: ['bình dị', 'êm ả', 'êm đềm', 'trong trẻo', 'tuổi thơ', 'tươi đẹp', 'gắn liền', 'yên bình'],
        minMatches: 2,
        points: 1.5,
        sampleDetail:
          'Quê hương hiện lên thật bình dị, êm ả, trong trẻo và gắn liền với những kỉ niệm tuổi thơ tươi đẹp.',
      },
    ],
    modelAnswer: `a) 5 từ ngữ gợi nhắc cảnh vật quen thuộc ở làng quê trong 2 khổ thơ: chùm khế ngọt, đường đi học (rợp bướm vàng), con diều biếc, đồng (cánh đồng), con đò nhỏ (ven sông).
b) Qua hình ảnh so sánh “con diều biếc” và “con đò nhỏ”, quê hương hiện lên thật bình dị, êm ả, trong trẻo, thơ mộng và gắn liền với những kỉ niệm tuổi thơ tươi đẹp, khó quên.`,
    hints: {
      step1: 'Ý a: Đọc kĩ từng dòng thơ để liệt kê đủ 5 hình ảnh cảnh vật làng quê.',
      step2: 'Ý b: “Con diều biếc thả trên đồng” gợi tuổi thơ hồn nhiên, bay bổng; “con đò nhỏ êm đềm khua nước” gợi sự bình dị, yên ả.',
      step3: 'Viết câu cảm nhận ngắn gọn, giàu tình cảm.',
    },
    rubricGuide: 'Ý a tìm đủ 5 từ ngữ chính xác (1,5đ); ý b nêu được vẻ đẹp bình dị, êm ả gắn với tuổi thơ (1,5đ).',
  },
  {
    id: 'tv_t28_t3_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan28',
    lessonId: 'tv_hk2_t28_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Vận dụng viết câu nâng cao theo chủ đề “Quê hương trong tôi”:
a) Đặt 1 câu có dùng thành ngữ “quê cha đất tổ” hoặc “nơi chôn rau cắt rốn”, rồi dùng dấu gạch chéo (/) tách Chủ ngữ và Vị ngữ của câu đó.
b) Đặt 1 câu miêu tả cảnh đẹp làng quê có sử dụng Trạng ngữ chỉ phương tiện (ví dụ: Với sắc vàng rực rỡ..., Bằng làn gió mát lành...).`,
    points: 3,
    minWords: 22,
    placeholder: 'Viết 2 câu hoàn chỉnh tương ứng với từng ý a) và b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Dùng đúng thành ngữ “quê cha đất tổ” hoặc “nơi chôn rau cắt rốn” và dùng dấu (/) tách chính xác CN / VN',
        keywords: ['quê cha đất tổ', 'nơi chôn rau cắt rốn', '/'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Dù đi xa, mỗi người con Việt Nam / vẫn luôn hướng về quê cha đất tổ.',
      },
      {
        id: 'c2',
        label: 'Ý b) Tả cảnh đẹp làng quê và có Trạng ngữ chỉ phương tiện mở đầu bằng “Với...” hoặc “Bằng...”, ngăn cách bằng dấu phẩy',
        keywords: ['với', 'bằng', ','],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Với sắc vàng rực rỡ trải dài bất tận, cánh đồng lúa quê em đẹp như một tấm thảm lụa khổng lồ.',
      },
    ],
    modelAnswer: `a) Dù đi xa, mỗi người con Việt Nam / vẫn luôn hướng về quê cha đất tổ.
b) Với sắc vàng rực rỡ trải dài bất tận, cánh đồng lúa quê em đẹp như một tấm thảm lụa khổng lồ.`,
    hints: {
      step1: 'Ý a: Đặt câu trọn ý có chứa 1 trong 2 thành ngữ, sau đó đặt dấu (/) ngăn cách giữa CN và VN.',
      step2: 'Ý b: Mở đầu bằng “Với...” hoặc “Bằng...” tả màu sắc, hương thơm, làn gió..., có dấu phẩy tách Trạng ngữ.',
      step3: 'Kiểm tra viết hoa đầu câu và dấu chấm kết thúc câu.',
    },
    rubricGuide: 'Ý a dùng đúng thành ngữ & tách CN/VN chuẩn (1,5đ); ý b đúng TN phương tiện tả cảnh làng quê (1,5đ).',
  },

  // =========================================================================
  // TUẦN 28 · THỨ TƯ (tv_hk2_t28_t4)
  // =========================================================================
  {
    id: 'tv_t28_t4_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan28',
    lessonId: 'tv_hk2_t28_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T28_T4_CAYBANG,
    prompt: `Đọc bài văn “Cây bàng thay lá” ở khung trên và trả lời các câu hỏi đọc hiểu:
a) Cây bàng trong bài văn trên được miêu tả theo trình tự nào? Qua từng mùa, màu sắc lá bàng thay đổi ra sao?
b) Tác giả đã tả cây bàng kết hợp với những sự vật, hiện tượng thiên nhiên và hoạt động nào có liên quan?
c) Đoạn kết bài cho thấy tình cảm gì của người viết đối với cây bàng nơi góc phố?`,
    points: 4,
    minWords: 42,
    placeholder: 'Trả lời đầy đủ, rõ ràng từng câu hỏi a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Nêu đúng trình tự thời gian (4 mùa: xuân – hạ – thu – đông) và sự chuyển màu lá bàng (non mơn mởn ngọc bích → xanh thẫm → xanh, ngả vàng, thẫm đỏ → đỏ rực rỡ rồi lìa cành)',
        keywords: ['thời gian', 'bốn mùa', '4 mùa', 'ngọc bích', 'xanh thẫm', 'vàng', 'đỏ rực rỡ'],
        minMatches: 3,
        points: 1.5,
        sampleDetail:
          'Cây bàng được tả theo trình tự thời gian (4 mùa: xuân – hạ – thu – đông). Lá bàng: mùa xuân non mơn mởn màu ngọc bích → mùa hạ xanh thẫm → mùa thu có lá xanh, ngả vàng, thẫm đỏ → chớm đông đỏ rực rỡ rồi lìa cành.',
      },
      {
        id: 'c2',
        label: 'Ý b) Nêu được sự vật, hiện tượng thiên nhiên (nắng xuân, nền trời xanh biếc, gió/cái giá lạnh mùa đông) và hoạt động trẻ con tụ tập chơi đùa dưới bóng mát',
        keywords: ['nắng xuân', 'trời xanh', 'giá lạnh', 'mùa đông', 'trẻ con', 'chơi đùa'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Kết hợp tả nắng xuân ấm áp, nền trời xanh biếc, cái giá lạnh mùa đông và hoạt động trẻ con tụ tập chơi đùa dưới bóng mát.',
      },
      {
        id: 'c3',
        label: 'Ý c) Nêu đúng tình cảm yêu mến, trân trọng, khâm phục sức sống kiên cường và kí ức tuổi thơ gắn bó sâu sắc với cây bàng',
        keywords: ['yêu mến', 'trân trọng', 'gắn bó', 'kí ức', 'kiên cường', 'yêu quý', 'nhớ'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Thể hiện tình yêu mến, sự trân trọng và kí ức tuổi thơ gắn bó sâu sắc với cây bàng.',
      },
    ],
    modelAnswer: `a) Cây bàng trong bài văn được miêu tả theo trình tự thời gian (4 mùa: xuân – hạ – thu – đông). Qua từng mùa, màu sắc lá bàng thay đổi rất sinh động: mùa xuân lá non mơn mởn sáng màu ngọc bích → mùa hạ lá xanh thẫm, phủ kín cành → mùa thu lá có chiếc xanh, chiếc ngả vàng, chiếc nhuộm thẫm đỏ → chớm đông cả cây khoác tấm áo đỏ rực rỡ rồi từng chiếc lá lặng lẽ lìa cành.
b) Tác giả tả cây bàng kết hợp với các sự vật, hiện tượng thiên nhiên như nắng xuân ấm áp, nền trời xanh biếc, cái giá lạnh mùa đông và hoạt động trẻ con tụ tập chơi đùa dưới bóng mát tán bàng.
c) Đoạn kết bài thể hiện tình yêu mến, sự trân trọng, cảm phục vẻ đẹp kiên cường và kí ức tuổi thơ gắn bó sâu sắc của người viết đối với cây bàng nơi góc phố.`,
    hints: {
      step1: 'Ý a: Quan sát 4 đoạn văn tương ứng với 4 mùa xuân – hạ – thu – đông và ghi lại màu sắc lá bàng ở từng mùa.',
      step2: 'Ý b: Tìm chi tiết về nắng xuân, trời xanh, cái lạnh mùa đông và trẻ con chơi đùa ở các đoạn 1, 2, 4.',
      step3: 'Ý c: Đọc câu cuối cùng để cảm nhận tình cảm gắn bó, trân trọng của tác giả.',
    },
    rubricGuide: 'Ý a đúng trình tự & màu sắc lá 4 mùa (1,5đ); ý b đúng sự vật/hoạt động liên quan (1,5đ); ý c đúng tình cảm (1đ).',
  },
  {
    id: 'tv_t28_t4_b2a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan28',
    lessonId: 'tv_hk2_t28_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    contextPassage: PASSAGE_T28_T4_CAYBANG,
    prompt: `Luyện tập biện pháp tu từ và cấu trúc câu đảo ngữ từ bài “Cây bàng thay lá”:
a) Chép lại 1 câu văn có sử dụng biện pháp so sánh và 1 cụm từ có biện pháp nhân hoá trong bài đọc.
b) Tách Trạng ngữ (TN), Vị ngữ (VN) và Chủ ngữ (CN) của câu đảo ngữ sau: “Trong kí ức tôi, vẫn lấp lánh hình ảnh của cây bàng nơi góc phố.”`,
    points: 3,
    minWords: 22,
    placeholder: 'Trả lời rõ từng ý a) và b) vào các ô bên dưới...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Tìm đúng 1 câu so sánh (“Cây bàng mùa thu hiện lên như một bức tranh ấm áp...” hoặc “Cây bàng như thể ngọn đuốc lửa ấm áp...”) và 1 cụm nhân hoá (“mùa hè gõ cửa”, “chiếc lá khoác lên mình bộ áo mới...”, “bàn tay mẹ thiên nhiên”)',
        keywords: ['như một bức tranh', 'ngọn đuốc lửa', 'gõ cửa', 'khoác lên mình', 'mẹ thiên nhiên', 'đất mẹ'],
        minMatches: 2,
        points: 1.5,
        sampleDetail:
          'So sánh: “Cây bàng mùa thu hiện lên như một bức tranh ấm áp...”. Nhân hoá: “mùa hè gõ cửa” (hoặc “những chiếc lá khoác lên mình những bộ áo mới sặc sỡ”).',
      },
      {
        id: 'c2',
        label: 'Ý b) Tách đúng câu đảo ngữ: Trong kí ức tôi (TN), vẫn lấp lánh (VN) / hình ảnh của cây bàng nơi góc phố (CN).',
        keywords: ['trong kí ức tôi', 'vẫn lấp lánh', 'hình ảnh của cây bàng nơi góc phố'],
        minMatches: 3,
        points: 1.5,
        sampleDetail: 'Trong kí ức tôi (TN), vẫn lấp lánh (VN) / hình ảnh của cây bàng nơi góc phố (CN).',
      },
    ],
    modelAnswer: `a) Câu có biện pháp so sánh: “Cây bàng mùa thu hiện lên như một bức tranh ấm áp, ngời sáng được tô vẽ bởi bàn tay đầy tài hoa của mẹ thiên nhiên.” (hoặc: “Cây bàng như thể ngọn đuốc lửa ấm áp, chói ngời được thắp lên để xua tan đi cái giá lạnh của mùa đông.”)
Cụm từ có biện pháp nhân hoá: “mùa hè gõ cửa” (hoặc: “những chiếc lá khoác lên mình những bộ áo mới sặc sỡ”).
b) Câu đảo ngữ (Vị ngữ đứng trước Chủ ngữ): Trong kí ức tôi (TN), vẫn lấp lánh (VN) / hình ảnh của cây bàng nơi góc phố (CN).`,
    hints: {
      step1: 'Ý a: Câu so sánh có từ “như”/“như thể”; nhân hoá gán hoạt động con người như “gõ cửa”, “khoác áo mới”.',
      step2: 'Ý b: Đặt câu hỏi “Cái gì vẫn lấp lánh trong kí ức tôi?” → “hình ảnh của cây bàng nơi góc phố” là Chủ ngữ đứng sau Vị ngữ “vẫn lấp lánh”.',
      step3: 'Ghi rõ ký hiệu (TN), (VN), (CN) để không bị nhầm vị trí đảo ngữ.',
    },
    rubricGuide: 'Ý a chép đúng 1 so sánh + 1 nhân hoá (1,5đ); ý b tách chính xác câu đảo ngữ TN – VN – CN (1,5đ).',
  },
  {
    id: 'tv_t28_t4_b2b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan28',
    lessonId: 'tv_hk2_t28_t4',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'co_ban',
    prompt: 'Xếp 6 từ trích trong bài “Cây bàng thay lá” vào 3 nhóm từ loại thích hợp (Danh từ, Động từ, Tính từ):',
    instruction: 'Kéo hoặc chạm chọn từng từ vào đúng nhóm từ loại.',
    points: 3,
    items: [
      { id: 'w1', label: 'khẳng khiu' },
      { id: 'w2', label: 'lấp lánh' },
      { id: 'w3', label: 'mùa xuân' },
      { id: 'w4', label: 'xua tan' },
      { id: 'w5', label: 'bộ áo' },
      { id: 'w6', label: 'ấm áp' },
    ],
    zones: [
      {
        id: 'dt',
        label: 'Danh từ',
        description: 'Từ chỉ thời gian, sự vật',
        acceptedItemIds: ['w3', 'w5'],
        pointsPerItem: 0.5,
      },
      {
        id: 'dongt',
        label: 'Động từ',
        description: 'Từ chỉ hoạt động, trạng thái toả sáng',
        acceptedItemIds: ['w2', 'w4'],
        pointsPerItem: 0.5,
      },
      {
        id: 'tt',
        label: 'Tính từ',
        description: 'Từ chỉ hình dáng, cảm giác, tính chất',
        acceptedItemIds: ['w1', 'w6'],
        pointsPerItem: 0.5,
      },
    ],
    hints: {
      step1: '“mùa xuân” và “bộ áo” là Danh từ.',
      step2: '“lấp lánh” (trong câu “vẫn lấp lánh hình ảnh...”) và “xua tan” là Động từ.',
      step3: '“khẳng khiu” và “ấm áp” miêu tả đặc điểm → Tính từ.',
    },
    rubricGuide: 'Phân loại chính xác cả 6 từ vào 3 nhóm từ loại (mỗi từ đúng 0,5 điểm).',
  },

  // =========================================================================
  // TUẦN 28 · THỨ NĂM (tv_hk2_t28_t5)
  // =========================================================================
  {
    id: 'tv_t28_t5_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan28',
    lessonId: 'tv_hk2_t28_t5',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T28_T5_HOAMAI_BLANK,
    prompt: 'Chọn từ ngữ gợi tả thích hợp trong kho cho sẵn (mịn màng, rung rinh, nụ mai, phảng phất, năm cánh) điền vào 5 chỗ trống để hoàn thiện đoạn văn “Tả hoa mai”:',
    expression: '',
    points: 2.5,
    steps: [
      {
        id: 'hm1',
        label: '(1) Hoa mai cũng có (1) ............... như hoa đào...',
        placeholder: 'Điền từ (1)',
        acceptedAnswers: ['năm cánh'],
        displayAnswer: 'năm cánh',
        points: 0.5,
      },
      {
        id: 'hm2',
        label: '(2) Những (2) ............... không phô hồng mà ngời xanh màu ngọc bích.',
        placeholder: 'Điền từ (2)',
        acceptedAnswers: ['nụ mai'],
        displayAnswer: 'nụ mai',
        points: 0.5,
      },
      {
        id: 'hm3',
        label: '(3) Khi nở, cánh hoa mai xoè ra (3) ............... như lụa.',
        placeholder: 'Điền từ (3)',
        acceptedAnswers: ['mịn màng'],
        displayAnswer: 'mịn màng',
        points: 0.5,
      },
      {
        id: 'hm4',
        label: '(4) Một mùi thơm lựng như nếp hương (4) ............... bay ra.',
        placeholder: 'Điền từ (4)',
        acceptedAnswers: ['phảng phất'],
        displayAnswer: 'phảng phất',
        points: 0.5,
      },
      {
        id: 'hm5',
        label: '(5) Vì thế, khi cành mai (5) ............... với gió xuân, ta liên tưởng đến hình ảnh một đàn bướm vàng...',
        placeholder: 'Điền từ (5)',
        acceptedAnswers: ['rung rinh'],
        displayAnswer: 'rung rinh',
        points: 0.5,
      },
    ],
    hints: {
      step1: 'Hoa mai giống hoa đào ở đặc điểm có “năm cánh”; câu sau “Sắp nở, nụ mai mới phô vàng” gợi ý chỗ trống (2) là “nụ mai”.',
      step2: 'Xoè ra như lụa → “mịn màng”; mùi thơm thoang thoảng bay ra → “phảng phất”.',
      step3: 'Cành mai đung đưa trong gió xuân → “rung rinh”.',
    },
    rubricGuide: 'Điền đúng cả 5 từ gợi tả theo đúng mạch đoạn văn (mỗi chỗ đúng 0,5 điểm).',
  },
  {
    id: 'tv_t28_t5_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan28',
    lessonId: 'tv_hk2_t28_t5',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'co_ban',
    prompt: 'Tìm hiểu 2 trình tự miêu tả phần Thân bài của bài văn tả cây cối: Xếp 4 đề mục sau vào đúng 2 cách miêu tả (Tả lần lượt từng bộ phận của cây hay Tả theo trình tự thời gian / các thời kì phát triển):',
    instruction: 'Kéo hoặc chạm chọn từng đề mục vào Cách 1 hoặc Cách 2.',
    points: 2,
    items: [
      { id: 'm1', label: 'Gốc, rễ → Thân → Cành, lá → Hoa, quả' },
      { id: 'm2', label: 'Vươn ngọn → Toả tán → Nở hoa → Ra quả → Quả chín' },
      { id: 'm3', label: 'Mùa xuân → Mùa hạ → Mùa thu → Mùa đông' },
      { id: 'm4', label: 'Tả bao quát → Tả vỏ cây, tán lá, chùm hoa' },
    ],
    zones: [
      {
        id: 'cach1',
        label: 'Cách 1: Tả từng bộ phận của cây',
        description: 'Tả lần lượt từ bao quát đến gốc, rễ, thân, cành, lá, hoa, quả',
        acceptedItemIds: ['m1', 'm4'],
        pointsPerItem: 0.5,
      },
      {
        id: 'cach2',
        label: 'Cách 2: Tả theo trình tự thời gian',
        description: 'Tả cây qua các giai đoạn phát triển hoặc qua các mùa trong năm',
        acceptedItemIds: ['m2', 'm3'],
        pointsPerItem: 0.5,
      },
    ],
    hints: {
      step1: 'Gốc, rễ, thân, vỏ cây, tán lá, chùm hoa... là các bộ phận của cây → Cách 1.',
      step2: 'Các thời kì phát triển (vươn ngọn → quả chín) và 4 mùa xuân – hạ – thu – đông → Cách 2.',
      step3: 'Cách 1: (1), (4) | Cách 2: (2), (3).',
    },
    rubricGuide: 'Phân loại chính xác cả 4 đề mục vào 2 cách miêu tả (mỗi mục đúng 0,5 điểm).',
  },
  {
    id: 'tv_t28_t5_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan28',
    lessonId: 'tv_hk2_t28_t5',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Rèn kĩ năng quan sát cây cối bằng nhiều giác quan: Chọn một loài cây quen thuộc em yêu thích (cây phượng, cây bàng, cây xoài, cây hoa hồng...) và ghi nhanh các chi tiết quan sát được theo 4 mục sau:
a) Tên cây và nơi trồng.
b) Thị giác (hình dáng, màu sắc thân/lá/hoa/quả).
c) Xúc giác, Thính giác và Khứu giác (độ sần sùi/nhẵn mịn, tiếng lá reo, mùi hương...).
d) Sự vật liên quan (nắng, gió, chim chóc, con người...).`,
    points: 4,
    minWords: 38,
    placeholder: 'Ghi nhanh kết quả quan sát bằng nhiều giác quan vào từng mục a), b), c), d)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Nêu rõ tên một loài cây cụ thể và địa điểm trồng (sân trường, góc vườn, đầu làng...)',
        keywords: ['cây', 'sân', 'vườn', 'làng', 'trường', 'nhà', 'trồng'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Cây phượng vĩ trồng ở giữa sân trường em.',
      },
      {
        id: 'c2',
        label: 'Ý b) Ghi rõ chi tiết quan sát bằng thị giác về hình dáng, màu sắc thân, lá, hoa hoặc quả',
        keywords: ['thân', 'tán', 'lá', 'hoa', 'quả', 'màu', 'xanh', 'đỏ', 'nâu', 'vàng'],
        minMatches: 3,
        points: 1.5,
        sampleDetail: 'Thân nâu sẫm to lớn, tán xoè rộng xanh rờn, hoa nở đỏ thắm từng chùm.',
      },
      {
        id: 'c3',
        label: 'Ý c) Có chi tiết cảm nhận bằng ít nhất 2 giác quan khác (xúc giác: nhám/sần sùi/mịn; thính giác: xào xạc/ve kêu; khứu giác: thơm ngát)',
        keywords: ['sần sùi', 'nhám', 'mịn', 'xào xạc', 'râm ran', 'tiếng', 'thơm', 'hương', 'mát'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Sờ vỏ cây thấy nhám, sần sùi; nghe tiếng lá xào xạc trong gió và tiếng ve râm ran.',
      },
      {
        id: 'c4',
        label: 'Ý d) Nêu được sự vật, hoạt động liên quan xung quanh cây (nắng, gió, ong bướm, chim chóc, học sinh vui đùa...)',
        keywords: ['nắng', 'gió', 'chim', 'ong', 'bướm', 'học sinh', 'học trò', 'vui đùa'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Nắng hè chói chang chiếu qua kẽ lá, đám học trò vui đùa dưới gốc cây.',
      },
    ],
    modelAnswer: `a) Tên cây & nơi trồng: Cây phượng vĩ cổ thụ trồng ở góc sân trường Tiểu học của em.
b) Thị giác: Thân cây cao lớn màu nâu sẫm, rễ nổi ngoằn ngoèo; tán lá xoè rộng xanh rờn như chiếc ô khổng lồ; mùa hè hoa phượng nở đỏ thắm rực rỡ cả một góc trời.
c) Xúc giác, Thính giác & Khứu giác: Chạm tay vào vỏ cây thấy nhám và sần sùi; tai nghe tiếng lá phượng xào xạc trong gió cùng tiếng ve kêu râm ran; thoang thoảng mùi hương dịu nhẹ của nắng hè và hoa lá.
d) Sự vật liên quan: Những tia nắng hè chói chang nhảy nhót trên tán lá, đàn chim sâu chuyền cành líu lo và đám học trò tụ tập trò chuyện, vui đùa dưới bóng mát gốc phượng.`,
    hints: {
      step1: 'Chọn loài cây em quan sát hằng ngày (cây phượng, cây bàng, cây bưởi, cây xoài...) để tả chân thực nhất.',
      step2: 'Huy động đủ các giác quan: mắt nhìn (màu sắc, hình dáng), tay sờ (nhám, mượt), tai nghe (lá reo, chim hót), mũi ngửi (mùi hương).',
      step3: 'Bổ sung nắng, gió, chim chóc hoặc con người để bức tranh cây cối thêm sống động.',
    },
    rubricGuide: 'Tên cây & nơi trồng (0,5đ); chi tiết thị giác sinh động (1,5đ); các giác quan khác (1đ); sự vật liên quan (1đ).',
  },

  // =========================================================================
  // TUẦN 28 · THỨ SÁU (tv_hk2_t28_t6)
  // =========================================================================
  {
    id: 'tv_t28_t6_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan28',
    lessonId: 'tv_hk2_t28_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Nói và nghe (Những miền quê yêu dấu): Viết 3–4 câu giới thiệu về một miền quê mà em yêu mến (quê nội, quê ngoại hoặc nơi em đang sống), trong đó có dùng ít nhất 1 Trạng ngữ chỉ nơi chốn hoặc phương tiện (ghi chú (TN) sau Trạng ngữ đó):',
    points: 2.5,
    minWords: 30,
    placeholder: 'Viết 3–4 câu giới thiệu miền quê yêu mến, có dùng và ghi chú (TN) nơi chốn hoặc phương tiện...',
    criteria: [
      {
        id: 'c1',
        label: 'Giới thiệu được tên/đặc trưng của một miền quê cụ thể và nêu vẻ đẹp thanh bình, gắn bó',
        keywords: ['quê', 'làng', 'sông', 'đồng', 'cây đa', 'thanh bình', 'yêu mến', 'yêu thương'],
        minMatches: 3,
        points: 1.5,
        sampleDetail: 'Quê ngoại của em là một vùng quê thanh bình bên dòng sông Đáy hiền hoà.',
      },
      {
        id: 'c2',
        label: 'Sử dụng đúng ít nhất 1 Trạng ngữ chỉ nơi chốn (Ở..., Bên..., Trên...) hoặc phương tiện (Bằng..., Với...), có dấu phẩy và ghi chú (TN)',
        keywords: ['ở', 'bên', 'trên', 'bằng', 'với', 'tn', ','],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Ở đầu làng (TN nơi chốn), ... Bằng những câu hò ngọt ngào (TN phương tiện), ...',
      },
    ],
    modelAnswer:
      'Quê ngoại của em là một vùng quê thanh bình bên dòng sông Đáy hiền hoà. Ở đầu làng (TN nơi chốn), cây đa cổ thụ vẫn sừng sững toả bóng mát quanh năm. Bằng những câu hò ngọt ngào trên bến nước (TN phương tiện), người dân quê em gửi gắm bao tình yêu thương sâu nặng với mảnh đất quê hương. Dù đi đâu, em cũng luôn nhớ về miền quê yêu dấu ấy.',
    hints: {
      step1: 'Câu 1 giới thiệu quê nội/quê ngoại hoặc nơi em sống; câu 2–3 tả 1–2 nét đẹp tiêu biểu (dòng sông, cây đa, cánh đồng, câu hò...).',
      step2: 'Đưa 1 Trạng ngữ nơi chốn (“Ở đầu làng,” / “Bên bờ sông,”) hoặc phương tiện (“Bằng...,” / “Với...,”) vào đầu câu và ghi chú (TN).',
      step3: 'Câu cuối bày tỏ tình cảm yêu mến, tự hào với miền quê.',
    },
    rubricGuide: 'Đủ 3–4 câu giàu tình cảm về miền quê (1,5đ); dùng đúng & ghi chú TN nơi chốn/phương tiện (1đ).',
  },
  {
    id: 'tv_t28_t6_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan28',
    lessonId: 'tv_hk2_t28_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Lập ý nhanh cho đoạn văn tả một bộ phận của cây (hoặc tả cây trong một mùa) gắn với quê hương theo 3 mục sau:
a) Bộ phận của cây (hoặc mùa) em chọn tả.
b) 3 từ ngữ gợi tả đặc điểm nổi bật (màu sắc, hình dáng, hương vị...).
c) 1 hình ảnh so sánh hoặc nhân hoá sẽ sử dụng trong đoạn văn.`,
    points: 2.5,
    minWords: 22,
    placeholder: 'Điền ngắn gọn các ý chuẩn bị cho đoạn văn tả cây vào từng mục a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Xác định rõ 1 bộ phận cụ thể của cây (tán lá, chùm hoa, quả, thân cây...) hoặc cây trong một mùa cụ thể',
        keywords: ['lá', 'hoa', 'quả', 'thân', 'tán', 'cành', 'mùa', 'cây'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Tả chùm hoa phượng vĩ vào mùa hè (hoặc: Tả tán lá cây bàng mùa xuân).',
      },
      {
        id: 'c2',
        label: 'Ý b) Liệt kê được ít nhất 3 từ ngữ gợi tả màu sắc, hình dáng, hương vị sinh động',
        keywords: ['xanh', 'đỏ', 'vàng', 'trắng', 'thơm', 'mịn', 'xum xuê', 'rực rỡ', 'mơn mởn', 'sần sùi', 'ngọt'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'đỏ thắm, rực rỡ, mỏng manh, xum xuê...',
      },
      {
        id: 'c3',
        label: 'Ý c) Xây dựng được 1 hình ảnh so sánh (như, tựa như...) hoặc nhân hoá sinh động',
        keywords: ['như', 'tựa', 'giống', 'mỉm cười', 'vẫy gọi', 'khoác', 'nhảy múa', 'trò chuyện'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'Những chùm hoa phượng đỏ rực như những ngọn lửa thắp sáng cả góc sân trường.',
      },
    ],
    modelAnswer: `a) Bộ phận em chọn tả: Chùm hoa phượng vĩ ở sân trường quê em vào mùa hè.
b) 3 từ ngữ gợi tả đặc điểm nổi bật: đỏ thắm, mỏng manh, rực rỡ (và xếp xòe từng chùm).
c) 1 hình ảnh so sánh/nhân hoá: Những chùm hoa phượng nở rộ như những đốm lửa hồng thắp sáng cả vòm lá xanh; từng cánh hoa khẽ rung rinh vẫy chào mùa hè về.`,
    hints: {
      step1: 'Chọn 1 bộ phận nổi bật nhất của loài cây em đã quan sát ở phiếu Thứ Năm.',
      step2: 'Chọn các từ láy, từ gợi tả màu sắc/hình dáng giàu sức gợi (mơn mởn, rực rỡ, mũm mĩm, lấp lánh...).',
      step3: 'Đặt trước 1 hình ảnh so sánh hoặc nhân hoá hay để đưa vào đoạn văn viết ở bài sau.',
    },
    rubricGuide: 'Chọn đúng trọng tâm (0,5đ); có 3 từ gợi tả hay (1đ); hình ảnh so sánh/nhân hoá giàu sức gợi (1đ).',
  },
  {
    id: 'tv_t28_t6_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan28',
    lessonId: 'tv_hk2_t28_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt:
      'Thực hành viết đoạn văn (7–9 câu) miêu tả bộ phận của cây (hoặc cây trong một mùa) gắn với quê hương mà em đã lập ý. Yêu cầu nâng cao: Kết hợp tả sự vật liên quan (nắng, gió, chim chóc...), sử dụng ít nhất 1 biện pháp so sánh hoặc nhân hoá và 1 Trạng ngữ chỉ phương tiện hoặc thời gian/nơi chốn (ghi chú (TN)), sau đó tự đọc soát lỗi.',
    points: 5,
    minWords: 75,
    placeholder: 'Viết đoạn văn miêu tả (7–9 câu) giàu hình ảnh, nhớ có so sánh/nhân hoá và Trạng ngữ (TN)...',
    criteria: [
      {
        id: 'c1',
        label: 'Tập trung tả đúng 1 bộ phận nổi bật của cây (hoặc cây trong 1 mùa) bằng nhiều từ ngữ gợi tả sinh động',
        keywords: ['lá', 'hoa', 'quả', 'thân', 'tán', 'màu', 'cây', 'hương'],
        minMatches: 3,
        points: 1.5,
        sampleDetail: 'Tả chi tiết hình dáng, màu sắc, mùi hương của bộ phận cây đã chọn.',
      },
      {
        id: 'c2',
        label: 'Kết hợp tả sự vật liên quan (nắng, gió, chim chóc, ong bướm, học sinh...) một cách tự nhiên',
        keywords: ['nắng', 'gió', 'chim', 'ong', 'bướm', 've', 'học sinh', 'bầu trời'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Hoà quyện hình ảnh cây với nắng, gió, tiếng ve hoặc ong bướm rập rờn.',
      },
      {
        id: 'c3',
        label: 'Có ít nhất 1 biện pháp so sánh hoặc nhân hoá và 1 Trạng ngữ đúng cấu trúc (có dấu phẩy, ghi chú TN)',
        keywords: ['như', 'tựa', 'tn', ','],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Vào đầu tháng Năm (TN thời gian), ... Bằng sắc đỏ rực rỡ (TN phương tiện), ... như những ngọn đuốc nhỏ...',
      },
      {
        id: 'c4',
        label: 'Đủ độ dài 7–9 câu, bộc lộ tình cảm gắn bó với cây/quê hương, câu đủ CN–VN, đúng chính tả',
        keywords: ['yêu', 'gắn bó', 'tuổi thơ', 'quê hương', 'kỉ niệm', 'nhớ'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'Đoạn văn viết liền mạch, giàu cảm xúc, chuẩn chính tả.',
      },
    ],
    modelAnswer: `Vào đầu tháng Năm (TN thời gian), hoa phượng trên sân trường quê em bắt đầu bung nở rực rỡ báo hiệu mùa hè đã tới. Từ xa nhìn lại, cả vòm cây xanh rờn bỗng bừng sáng lên bởi hàng trăm chùm hoa đỏ thắm. Mỗi bông phượng có năm cánh mỏng manh, mềm mại như nhung, xếp xòe quanh những sợi nhị dài cong vút. Đặc biệt, trên một cánh hoa lại điểm những vệt trắng chấm đỏ thật duyên dáng. Bằng sắc đỏ chói chang ấy (TN phương tiện), từng chùm hoa phượng trông tựa như những ngọn đuốc nhỏ thắp lửa cho bầu trời mùa hạ. Mỗi khi có cơn gió nhẹ thoảng qua, những chùm hoa lại khẽ rung rinh, vẫy chào đàn chim sâu và những chú ve đang ngân vang bản đồng ca râm ran. Ánh nắng vàng óng chiếu xuyên qua kẽ lá càng làm sắc hoa thêm lung linh, rạng rỡ. Giờ ra chơi, chúng em thường nhặt những cánh phượng rơi ép vào trang vở trắng để lưu giữ kỉ niệm. Em yêu biết bao sắc hoa phượng đỏ thắm của mái trường quê hương thân yêu!`,
    hints: {
      step1: 'Câu mở đoạn giới thiệu bộ phận cây/mùa sẽ tả; các câu thân đoạn tả chi tiết từ xa đến gần kết hợp nắng, gió, chim chóc.',
      step2: 'Đưa hình ảnh so sánh/nhân hoá đã chuẩn bị cùng ít nhất 1 Trạng ngữ (thời gian, nơi chốn hoặc phương tiện) có ghi chú (TN).',
      step3: 'Câu kết đoạn bộc lộ tình cảm yêu mến, gắn bó và kiểm tra lại độ dài 7–9 câu, viết liền mạch 1 đoạn văn.',
    },
    rubricGuide: 'Tả đúng bộ phận nổi bật & giàu từ gợi tả (1,5đ); kết hợp sự vật liên quan (1đ); đúng so sánh/nhân hoá & TN (1,5đ); cảm xúc & chính tả (1đ).',
  },
];
