import { Question } from '../../types/curriculum';

// =========================================================================
// NGỮ LIỆU ĐỌC HIỂU — BỘ PHIẾU LUYỆN TẬP MỞ RỘNG – NÂNG CAO TUẦN 22
// Chủ điểm: Sống để yêu thương (5 phiếu: Thứ Hai – Thứ Sáu)
// =========================================================================

const PASSAGE_T22_T2_TIENGMUA = `ĐOẠN VĂN “TIẾNG MƯA” (Nguyễn Thị Như Trang)
“Mưa mùa xuân xôn xao, phơi phới. Những hạt mưa bé nhỏ, mềm mại, rơi mà như nhảy nhót... Đất trời lại dịu mềm, lại cần mẫn tiếp nhựa cho cây cỏ. Mưa mùa xuân đã mang lại cho chúng cái sức sống ứ đầy, tràn lên các nhánh lá, mầm non...”`;

const PASSAGE_T22_T2_CO = `ĐOẠN VĂN VỀ GIA ĐÌNH CÒ (Các vị ngữ cần phân loại đặt trong ngoặc kép)
Một buổi, trời “nổi” bão lớn. Mưa “tạt” rát mặt. Cả gia đình cò “run rẩy”, “ướt sũng” nên trông càng “gầy nhom”, “xơ xác”. Cơn gió mạnh bỗng “ào” đến. Mấy chú cò con bị “hất lên” và “ngã nhào”. Vợ chồng cò muốn “lao xuống” cứu con, nhưng cánh đã bị “ướt” nên đành “bám” lấy cành tre và “kêu” quác quác buồn thảm.`;

const PASSAGE_T22_T3_CONMUA_BLANK = `ĐOẠN VĂN MIÊU TẢ CƠN MƯA CẦN ĐIỀN VỊ NGỮ
Kho vị ngữ cho sẵn: đổ xuống sầm sập, bay mù mịt, bắt đầu thổi mạnh, hối hả chạy, ồ ạt kéo đến, như được tắm gội sạch sẽ, rụng ào ào

Trên bầu trời, mây đen (1) ............... Gió (2) ............... Lá cây hai bên đường (3) ............... Bụi (4) ............... Trên đường, xe cộ (5) ............... Mưa (6) ............... Nước mưa cuốn trôi mọi rác rưởi, bụi bẩn xuống cống. Vạn vật (7) ...............`;

const PASSAGE_T22_T4_MAIRUA = `CÂU CHUYỆN “MAI RÙA NỞ HOA”
“Có một hạt giống bị chim tha đi rồi rơi trúng mai của Rùa. “Số mình đen đủi quá. Giá mà được rơi vào đất thì đời mình đã tươi sáng hơn.” Hạt than thân trách phận suốt ngày.
“Cậu đừng buồn quá, trong chuyện ngỡ là không may, có khi lại có điều hay.” Rùa bảo.
Hạt chẳng mấy quan tâm lời Rùa nói vì đang bận khóc than cho kiếp đời bạc bẽo của mình.
Rùa liền nhờ Chuột Chũi xúc ít đất để ủ ấm hạt. Rùa chăm chỉ hứng sương, tìm nước nuôi hạt. Đến khi hạt nảy mầm, ngày ngày, Rùa chăm chỉ đi dạo để mầm cây được tắm nắng ấm, hóng gió mát. Rùa chẳng dám đi quá nhanh vì luôn nhớ rằng trên lưng mình là một sự sống kì diệu.
Theo tháng ngày, Rùa cảm thấy chiếc mai của mình nặng dần. Điều đó tức là cây đang lớn lên khoẻ mạnh. Ngày nọ, nó nghe mùi thơm thoang thoảng đâu đây. Cây thỏ thẻ nói: “Cảm ơn cậu, Rùa tốt bụng! Nhờ cậu mà tớ đã nở hoa rực rỡ trên lưng cậu đấy!”.”
(Trích Chinh phục Tiếng Việt 4, tr. 43)`;

const PASSAGE_T22_T5_THO = `ĐOẠN THƠ ĐỌC MỞ RỘNG (Nguyễn Viết Bình)
“Mẹ em gánh nước
Giếng khơi mát lành
Nấu cơm, cơm dẻo
Luộc rau, rau xanh.

Gội đầu tóc mượt
Rửa tay trắng hồng
Một gàu nước mát
Nghé ơi, thích không?

Cúi nhìn giếng nước
Em thấy mây bay
Thấy trời rộng rộng
Vườn xanh bóng cây.”`;

const PASSAGE_T22_T5_MU_BLANK = `VĂN BẢN “HƯỚNG DẪN ĐỘI MŨ BẢO HIỂM”
Kho từ ngữ cho sẵn: đầu, dây quai mũ, sử dụng mũ bảo hiểm, khô ráo sạch sẽ, đội mũ lên đầu, kiểm tra lại, cài khoá

HƯỚNG DẪN ĐỘI MŨ BẢO HIỂM
Mũ bảo hiểm là vật dụng không thể thiếu khi tham gia giao thông bằng xe máy. Dưới đây là hướng dẫn (1) ............... đúng cách:
1. Chọn mũ bảo hiểm: Chọn loại mũ vừa kích cỡ của (2) ..............., không quá chật hay quá rộng.
2. Cách đội mũ bảo hiểm: – Mở (3) ............... sang hai bên cho thẳng; – (4) ............... cho vừa vặn; – (5) ............... dưới cằm và (6) ............... độ chắc chắn (vừa khít 2 ngón tay).
3. Bảo quản sau khi dùng: Đặt mũ ở nơi (7) ..............., tránh làm rơi mũ.`;

const PASSAGE_T22_T5_MU_FULL = `VĂN BẢN HOÀN CHỈNH “HƯỚNG DẪN ĐỘI MŨ BẢO HIỂM”
Mũ bảo hiểm là vật dụng không thể thiếu khi tham gia giao thông bằng xe máy. Dưới đây là hướng dẫn sử dụng mũ bảo hiểm đúng cách:
1. Chọn mũ bảo hiểm: Chọn loại mũ vừa kích cỡ của đầu, không quá chật hay quá rộng.
2. Cách đội mũ bảo hiểm: – Mở dây quai mũ sang hai bên cho thẳng; – Đội mũ lên đầu cho vừa vặn; – Cài khoá dưới cằm và kiểm tra lại độ chắc chắn (vừa khít 2 ngón tay).
3. Bảo quản sau khi dùng: Đặt mũ ở nơi khô ráo sạch sẽ, tránh làm rơi mũ.`;

const PASSAGE_T22_T6_NOICOM_BLANK = `ĐOẠN VĂN HƯỚNG DẪN SỬ DỤNG NỒI CƠM ĐIỆN
Các vị ngữ cho sẵn:
(1) đậy nắp lại
(2) cần kiểm tra thật kĩ các bộ phận của nồi
(3) phải dàn đều và cho lượng nước phù hợp
(4) cần vệ sinh
(5) nên mở nồi và xới đều tay để cơm chín đều và không bị nhão hay quá khô

“Sau những cải tiến để có được chiếc nồi hiện đại như bây giờ thì cách sử dụng của nồi cơm điện khá đơn giản. Khi mua về, trước tiên, bạn [Ô A] ............... Trong quá trình sử dụng, [Ô B] ..............., lau chùi cẩn thận để nồi luôn sạch sẽ và không nhanh hỏng. Khi cho gạo vào nồi, bạn [Ô C] ..............., thường thì ruột nồi cơm điện đều có vạch chia. Sau đó, bạn chỉ cần lau khô, đặt ruột vào nồi, [Ô D] ..............., cắm phích điện rồi nhấn nút là cơm đã bắt đầu được nấu. Khi cơm chín, [Ô E] ...............”`;

export const TIENG_VIET_TUAN22_PHIEU_QUESTIONS: Question[] = [
  // =========================================================================
  // TUẦN 22 · THỨ HAI (tv_hk2_t22_t2)
  // =========================================================================
  {
    id: 'tv_t22_t2_b1a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan22',
    lessonId: 'tv_hk2_t22_t2',
    examIds: [],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    contextPassage: `XÉT 4 CÂU SAU ĐÂY:
a) Đàn cò sải cánh bay về phía cánh rừng xa thẳm.
b) Bua Kham là một cô bé đáng yêu và nhân hậu.
c) Vầng trăng tròn vành vạnh, vàng óng như một chiếc đĩa vàng.
d) Hoa băn khoăn mãi về lời cô giáo nói chiều nay.`,
    prompt: 'Nối mỗi câu với đúng nhóm ý nghĩa của bộ phận Vị ngữ:',
    instruction: 'Chọn câu ở cột trái và nối với nhóm ý nghĩa Vị ngữ tương ứng ở cột phải.',
    leftColumnTitle: 'Câu văn',
    rightColumnTitle: 'Nhóm ý nghĩa của Vị ngữ',
    points: 2,
    pairs: [
      { id: 'a', leftText: 'a) Đàn cò sải cánh bay về phía cánh rừng xa thẳm.', rightText: 'Vị ngữ nêu hoạt động' },
      { id: 'b', leftText: 'b) Bua Kham là một cô bé đáng yêu và nhân hậu.', rightText: 'Vị ngữ giới thiệu, nhận xét' },
      { id: 'c', leftText: 'c) Vầng trăng tròn vành vạnh, vàng óng như một chiếc đĩa vàng.', rightText: 'Vị ngữ nêu đặc điểm' },
      { id: 'd', leftText: 'd) Hoa băn khoăn mãi về lời cô giáo nói chiều nay.', rightText: 'Vị ngữ nêu trạng thái' },
    ],
    rightOrder: ['c', 'd', 'b', 'a'],
    hints: {
      step1: 'Tách Vị ngữ của từng câu: a) sải cánh bay...; b) là một cô bé...; c) tròn vành vạnh, vàng óng...; d) băn khoăn mãi...',
      step2: '“sải cánh bay” là hoạt động; “là một cô bé...” giới thiệu/nhận xét; “tròn vành vạnh, vàng óng” là đặc điểm; “băn khoăn” là trạng thái tâm lí.',
      step3: 'Đáp án: a – nêu hoạt động; b – giới thiệu, nhận xét; c – nêu đặc điểm; d – nêu trạng thái.',
    },
    rubricGuide: 'Nối đúng cả 4 câu với 4 nhóm ý nghĩa Vị ngữ (mỗi cặp đúng 0,5 điểm).',
  },
  {
    id: 'tv_t22_t2_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan22',
    lessonId: 'tv_hk2_t22_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T22_T2_TIENGMUA,
    prompt: `Xác định bộ phận Vị ngữ (hoặc dùng dấu / tách Chủ ngữ / Vị ngữ) của từng câu trong đoạn văn “Tiếng mưa”:
a) Mưa mùa xuân xôn xao, phơi phới.
b) Những hạt mưa bé nhỏ, mềm mại, rơi mà như nhảy nhót...
c) Đất trời lại dịu mềm, lại cần mẫn tiếp nhựa cho cây cỏ.
d) Mưa mùa xuân đã mang lại cho chúng cái sức sống ứ đầy, tràn lên các nhánh lá, mầm non...`,
    points: 2,
    minWords: 20,
    placeholder: 'Chép lại bộ phận Vị ngữ (hoặc tách CN / VN) cho từng câu a), b), c), d)...',
    criteria: [
      {
        id: 'c1',
        label: 'Câu a) Vị ngữ: xôn xao, phơi phới',
        keywords: ['xôn xao', 'phơi phới'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Mưa mùa xuân / xôn xao, phơi phới.',
      },
      {
        id: 'c2',
        label: 'Câu b) Vị ngữ: rơi mà như nhảy nhót...',
        keywords: ['rơi mà như nhảy nhót'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Những hạt mưa bé nhỏ, mềm mại, / rơi mà như nhảy nhót...',
      },
      {
        id: 'c3',
        label: 'Câu c) Vị ngữ: lại dịu mềm, lại cần mẫn tiếp nhựa cho cây cỏ',
        keywords: ['dịu mềm', 'cần mẫn tiếp nhựa'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Đất trời / lại dịu mềm, lại cần mẫn tiếp nhựa cho cây cỏ.',
      },
      {
        id: 'c4',
        label: 'Câu d) Vị ngữ: đã mang lại cho chúng cái sức sống ứ đầy, tràn lên các nhánh lá, mầm non...',
        keywords: ['đã mang lại', 'sức sống ứ đầy'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Mưa mùa xuân / đã mang lại cho chúng cái sức sống ứ đầy, tràn lên các nhánh lá, mầm non...',
      },
    ],
    modelAnswer: `a) Mưa mùa xuân (CN) / xôn xao, phơi phới (VN).
b) Những hạt mưa bé nhỏ, mềm mại, (CN) / rơi mà như nhảy nhót... (VN).
c) Đất trời (CN) / lại dịu mềm, lại cần mẫn tiếp nhựa cho cây cỏ (VN).
d) Mưa mùa xuân (CN) / đã mang lại cho chúng cái sức sống ứ đầy, tràn lên các nhánh lá, mầm non... (VN).`,
    hints: {
      step1: 'Ở câu b, cụm “bé nhỏ, mềm mại” bổ sung cho “Những hạt mưa” nên nằm trong Chủ ngữ; phần Vị ngữ bắt đầu từ “rơi mà như nhảy nhót...”.',
      step2: 'Ở câu c và d, các từ “lại”, “đã” thuộc bộ phận Vị ngữ.',
      step3: '4 Vị ngữ lần lượt là: xôn xao, phơi phới; rơi mà như nhảy nhót...; lại dịu mềm, lại cần mẫn tiếp nhựa cho cây cỏ; đã mang lại cho chúng cái sức sống ứ đầy, tràn lên các nhánh lá, mầm non...',
    },
    rubricGuide: 'Xác định chính xác bộ phận Vị ngữ của cả 4 câu (mỗi câu 0,5 điểm).',
  },
  {
    id: 'tv_t22_t2_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan22',
    lessonId: 'tv_hk2_t22_t2',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'nang_cao',
    contextPassage: PASSAGE_T22_T2_CO,
    prompt: 'Đọc đoạn văn về gia đình cò ở khung trên và xếp 13 vị ngữ đặt trong ngoặc kép vào 3 nhóm thích hợp:',
    instruction: 'Kéo hoặc chạm chọn từng vị ngữ vào đúng nhóm Đặc điểm, Hoạt động hoặc Trạng thái.',
    points: 3.25,
    items: [
      { id: 'v1', label: 'nổi' },
      { id: 'v2', label: 'tạt' },
      { id: 'v3', label: 'run rẩy' },
      { id: 'v4', label: 'ướt sũng' },
      { id: 'v5', label: 'gầy nhom' },
      { id: 'v6', label: 'xơ xác' },
      { id: 'v7', label: 'ào' },
      { id: 'v8', label: 'hất lên' },
      { id: 'v9', label: 'ngã nhào' },
      { id: 'v10', label: 'lao xuống' },
      { id: 'v11', label: 'ướt' },
      { id: 'v12', label: 'bám' },
      { id: 'v13', label: 'kêu' },
    ],
    zones: [
      {
        id: 'dac_diem',
        label: 'Vị ngữ nêu đặc điểm',
        description: 'Miêu tả dáng vẻ, tình trạng bề ngoài của sự vật',
        acceptedItemIds: ['v4', 'v5', 'v6', 'v11'],
        pointsPerItem: 0.25,
      },
      {
        id: 'hoat_dong',
        label: 'Vị ngữ nêu hoạt động',
        description: 'Chỉ hành động, sự di chuyển, tác động',
        acceptedItemIds: ['v2', 'v7', 'v8', 'v9', 'v10', 'v12', 'v13'],
        pointsPerItem: 0.25,
      },
      {
        id: 'trang_thai',
        label: 'Vị ngữ nêu trạng thái',
        description: 'Chỉ trạng thái diễn ra tự nhiên hoặc cơ thể',
        acceptedItemIds: ['v1', 'v3'],
        pointsPerItem: 0.25,
      },
    ],
    hints: {
      step1: 'Nhóm đặc điểm gồm các tính từ chỉ dáng vẻ ướt át, tiều tuỵ: ướt sũng, gầy nhom, xơ xác, ướt.',
      step2: 'Nhóm trạng thái gồm 2 từ: nổi (trời nổi bão lớn), run rẩy (gia đình cò run rẩy).',
      step3: '7 từ còn lại thuộc nhóm hoạt động: tạt, ào, hất lên, ngã nhào, lao xuống, bám, kêu.',
    },
    rubricGuide: 'Phân loại chính xác cả 13 vị ngữ vào 3 nhóm (mỗi từ đúng 0,25 điểm).',
  },

  // =========================================================================
  // TUẦN 22 · THỨ BA (tv_hk2_t22_t3)
  // =========================================================================
  {
    id: 'tv_t22_t3_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan22',
    lessonId: 'tv_hk2_t22_t3',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T22_T3_CONMUA_BLANK,
    prompt: 'Chọn vị ngữ thích hợp trong kho cho sẵn điền vào chỗ trống (1)–(7) để hoàn thành đoạn văn miêu tả cơn mưa:',
    expression: '',
    points: 3.5,
    steps: [
      {
        id: 'm1',
        label: 'Chỗ trống (1): Trên bầu trời, mây đen (1)',
        placeholder: 'Nhập vị ngữ (1)',
        acceptedAnswers: ['ồ ạt kéo đến'],
        displayAnswer: 'ồ ạt kéo đến',
        points: 0.5,
      },
      {
        id: 'm2',
        label: 'Chỗ trống (2): Gió (2)',
        placeholder: 'Nhập vị ngữ (2)',
        acceptedAnswers: ['bắt đầu thổi mạnh'],
        displayAnswer: 'bắt đầu thổi mạnh',
        points: 0.5,
      },
      {
        id: 'm3',
        label: 'Chỗ trống (3): Lá cây hai bên đường (3)',
        placeholder: 'Nhập vị ngữ (3)',
        acceptedAnswers: ['rụng ào ào'],
        displayAnswer: 'rụng ào ào',
        points: 0.5,
      },
      {
        id: 'm4',
        label: 'Chỗ trống (4): Bụi (4)',
        placeholder: 'Nhập vị ngữ (4)',
        acceptedAnswers: ['bay mù mịt'],
        displayAnswer: 'bay mù mịt',
        points: 0.5,
      },
      {
        id: 'm5',
        label: 'Chỗ trống (5): Trên đường, xe cộ (5)',
        placeholder: 'Nhập vị ngữ (5)',
        acceptedAnswers: ['hối hả chạy'],
        displayAnswer: 'hối hả chạy',
        points: 0.5,
      },
      {
        id: 'm6',
        label: 'Chỗ trống (6): Mưa (6)',
        placeholder: 'Nhập vị ngữ (6)',
        acceptedAnswers: ['đổ xuống sầm sập'],
        displayAnswer: 'đổ xuống sầm sập',
        points: 0.5,
      },
      {
        id: 'm7',
        label: 'Chỗ trống (7): Vạn vật (7)',
        placeholder: 'Nhập vị ngữ (7)',
        acceptedAnswers: ['như được tắm gội sạch sẽ'],
        displayAnswer: 'như được tắm gội sạch sẽ',
        points: 0.5,
      },
    ],
    hints: {
      step1: 'Gắn mỗi sự vật (mây đen, gió, lá cây, bụi, xe cộ, mưa, vạn vật) với hoạt động/đặc điểm đặc trưng của nó khi trời chuyển mưa.',
      step2: 'Mây đen → ồ ạt kéo đến; Gió → bắt đầu thổi mạnh; Lá cây → rụng ào ào; Bụi → bay mù mịt.',
      step3: 'Thứ tự: (1) ồ ạt kéo đến; (2) bắt đầu thổi mạnh; (3) rụng ào ào; (4) bay mù mịt; (5) hối hả chạy; (6) đổ xuống sầm sập; (7) như được tắm gội sạch sẽ.',
    },
    rubricGuide: 'Điền đúng cả 7 vị ngữ theo trình tự diễn biến cơn mưa (mỗi chỗ đúng 0,5 điểm).',
  },
  {
    id: 'tv_t22_t3_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan22',
    lessonId: 'tv_hk2_t22_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Đặt câu hỏi cho bộ phận vị ngữ đặt trong ngoặc kép của mỗi câu sau:
a) Con mèo vàng “béo múp míp”.
b) Những trò chơi ấy “khiến chúng tôi sung sướng, có khi còn quý hơn cả những món quà ăn được”.
c) Có những hôm, do viết quá nhiều, Phú bị chuột rút “khiến các ngón chân co quắp, cứng đờ”.
d) Bà ngoại là người “mang đến cho em tuổi thơ lấp lánh ánh cổ tích”.`,
    points: 2,
    minWords: 20,
    placeholder: 'Viết 4 câu hỏi đầy đủ có dấu chấm hỏi (?) cho từng ý a), b), c), d)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Con mèo vàng thế nào?',
        keywords: ['con mèo vàng', 'thế nào'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Con mèo vàng thế nào?',
      },
      {
        id: 'c2',
        label: 'Ý b) Những trò chơi ấy thế nào?',
        keywords: ['những trò chơi ấy', 'thế nào'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Những trò chơi ấy thế nào?',
      },
      {
        id: 'c3',
        label: 'Ý c) Có những hôm, do viết quá nhiều, Phú bị làm sao / Phú bị chuột rút như thế nào?',
        keywords: ['phú', 'làm sao', 'thế nào'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Có những hôm, do viết quá nhiều, Phú bị làm sao? (hoặc: Phú bị chuột rút thế nào?)',
      },
      {
        id: 'c4',
        label: 'Ý d) Bà ngoại là người như thế nào đối với em?',
        keywords: ['bà ngoại', 'thế nào'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Bà ngoại là người như thế nào đối với em?',
      },
    ],
    modelAnswer: `a) Con mèo vàng thế nào?
b) Những trò chơi ấy thế nào?
c) Có những hôm, do viết quá nhiều, Phú bị làm sao? (hoặc: Có những hôm, do viết quá nhiều, Phú bị chuột rút thế nào?)
d) Bà ngoại là người như thế nào đối với em?`,
    hints: {
      step1: 'Thay phần vị ngữ đặt trong ngoặc kép bằng từ để hỏi thích hợp (“thế nào?”, “như thế nào?”, “bị làm sao?”).',
      step2: 'Giữ nguyên Chủ ngữ (và Trạng ngữ nếu có), kết thúc câu hỏi bằng dấu chấm hỏi (?).',
      step3: 'Đáp án mẫu: a) Con mèo vàng thế nào? b) Những trò chơi ấy thế nào? c) Có những hôm, do viết quá nhiều, Phú bị làm sao? d) Bà ngoại là người như thế nào đối với em?',
    },
    rubricGuide: 'Đặt đúng câu hỏi cho bộ phận vị ngữ ở cả 4 câu (mỗi câu 0,5 điểm).',
  },
  {
    id: 'tv_t22_t3_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan22',
    lessonId: 'tv_hk2_t22_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt: `Từ thành phần cho trước dưới đây, hãy viết 2 câu văn mới hoàn chỉnh cho mỗi ý và dùng dấu gạch chéo (/) tách Chủ ngữ và Vị ngữ:
a) “Các bạn học sinh chăm chỉ ấy” (viết 1 câu có vị ngữ nêu đặc điểm và 1 câu có vị ngữ nêu hoạt động).
b) “Trên cánh đồng lúa rộng mênh mông” (lưu ý phân biệt Trạng ngữ nơi chốn với Chủ ngữ – Vị ngữ khi đặt 2 câu).`,
    points: 3,
    minWords: 28,
    placeholder: 'Viết 2 câu cho ý a) và 2 câu cho ý b), dùng dấu (/) tách rõ CN / VN...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Đặt đủ 2 câu (1 câu VN đặc điểm, 1 câu VN hoạt động) với CN “Các bạn học sinh chăm chỉ ấy” và có dấu /',
        keywords: ['các bạn học sinh chăm chỉ ấy', '/'],
        minMatches: 2,
        points: 1.5,
        sampleDetail:
          'Các bạn học sinh chăm chỉ ấy / rất lễ phép. | Các bạn học sinh chăm chỉ ấy / đang hăng hái thảo luận nhóm.',
      },
      {
        id: 'c2',
        label: 'Ý b) Biết đặt câu dùng “Trên cánh đồng lúa rộng mênh mông” làm Trạng ngữ nơi chốn và tách đúng CN / VN phía sau',
        keywords: ['cánh đồng lúa rộng mênh mông', '/'],
        minMatches: 2,
        points: 1.5,
        sampleDetail:
          'Trên cánh đồng lúa rộng mênh mông (TN), các bác nông dân / đang gặt lúa. | Cánh đồng lúa rộng mênh mông / trải dài tít tắp.',
      },
    ],
    modelAnswer: `a)
- Câu có VN nêu đặc điểm: Các bạn học sinh chăm chỉ ấy / rất lễ phép và hoà đồng.
- Câu có VN nêu hoạt động: Các bạn học sinh chăm chỉ ấy / đang hăng hái thảo luận nhóm.
b)
- Dùng làm Trạng ngữ nơi chốn: Trên cánh đồng lúa rộng mênh mông (TN), các bác nông dân / đang gặt lúa.
- Bỏ từ “Trên” để làm Chủ ngữ: Cánh đồng lúa rộng mênh mông / trải dài tít tắp.`,
    hints: {
      step1: 'Ý a: giữ nguyên “Các bạn học sinh chăm chỉ ấy” làm Chủ ngữ, sau dấu (/) thêm 1 vị ngữ chỉ đặc điểm (rất lễ phép, thông minh...) và 1 vị ngữ chỉ hoạt động (đang đọc sách, thảo luận nhóm...).',
      step2: 'Ý b: “Trên cánh đồng lúa rộng mênh mông” có từ “Trên” ở đầu nên là Trạng ngữ chỉ nơi chốn (nhớ đặt dấu phẩy sau Trạng ngữ rồi viết đủ CN / VN phía sau).',
      step3: 'Có thể viết câu thứ 2 của ý b với Trạng ngữ đó hoặc bỏ từ “Trên” để tạo Chủ ngữ “Cánh đồng lúa rộng mênh mông / ...”.',
    },
    rubricGuide: 'Ý a đủ 2 câu đúng loại vị ngữ và tách CN / VN (1,5đ); ý b phân biệt rõ Trạng ngữ với CN – VN (1,5đ).',
  },

  // =========================================================================
  // TUẦN 22 · THỨ TƯ (tv_hk2_t22_t4)
  // =========================================================================
  {
    id: 'tv_t22_t4_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan22',
    lessonId: 'tv_hk2_t22_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T22_T4_MAIRUA,
    prompt: `Đọc câu chuyện “Mai rùa nở hoa” và trả lời các câu hỏi đọc hiểu sau:
a) Rùa đã làm những việc gì để giúp hạt giống nảy mầm và lớn lên trên chiếc mai của mình?
b) Vì sao Rùa lại chẳng dám đi quá nhanh mỗi khi đi dạo?
c) Câu chuyện “Mai rùa nở hoa” muốn gửi gắm thông điệp gì về tình yêu thương và niềm tin trong cuộc sống?`,
    points: 3,
    minWords: 36,
    placeholder: 'Trả lời đầy đủ, rõ ràng từng câu hỏi a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Nêu đủ các việc Rùa làm: nhờ Chuột Chũi xúc đất ủ ấm, hứng sương, tìm nước nuôi hạt, đi dạo cho cây tắm nắng hóng gió',
        keywords: ['chuột chũi', 'đất', 'hứng sương', 'tìm nước', 'đi dạo', 'tắm nắng', 'hóng gió'],
        minMatches: 3,
        points: 1,
        sampleDetail:
          'Rùa nhờ Chuột Chũi xúc đất ủ ấm hạt, chăm chỉ hứng sương, tìm nước nuôi hạt và đi dạo để mầm cây tắm nắng ấm, hóng gió mát.',
      },
      {
        id: 'c2',
        label: 'Ý b) Giải thích đúng: Vì Rùa luôn nhớ trên lưng mình là một sự sống kì diệu cần nâng niu, bảo vệ',
        keywords: ['trên lưng', 'sự sống kì diệu', 'nâng niu', 'bảo vệ', 'nhớ'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Vì Rùa luôn nhớ rằng trên lưng mình là một sự sống kì diệu cần được nâng niu, bảo vệ.',
      },
      {
        id: 'c3',
        label: 'Ý c) Rút ra thông điệp về tình yêu thương, sự kiên trì và niềm tin vào những điều tốt đẹp',
        keywords: ['yêu thương', 'kiên trì', 'niềm tin', 'không may', 'nở hoa', 'kì diệu', 'lạc quan', 'tốt đẹp'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Khi biết yêu thương, kiên trì vun đắp và giữ niềm tin, những điều ngỡ như không may vẫn có thể nở hoa kì diệu.',
      },
    ],
    modelAnswer: `a) Rùa đã nhờ Chuột Chũi xúc ít đất để ủ ấm hạt, chăm chỉ hứng sương, tìm nước nuôi hạt; khi hạt nảy mầm, ngày ngày Rùa chăm chỉ đi dạo để mầm cây được tắm nắng ấm, hóng gió mát.
b) Rùa chẳng dám đi quá nhanh vì luôn nhớ rằng trên lưng mình là một sự sống kì diệu cần được nâng niu, chở che.
c) Thông điệp của câu chuyện: Khi biết yêu thương chân thành, kiên trì vun đắp và luôn giữ niềm tin lạc quan, những điều ngỡ như không may vẫn có thể nở hoa kì diệu.`,
    hints: {
      step1: 'Đọc kĩ đoạn văn thứ tư trong câu chuyện “Mai rùa nở hoa” để tìm đầy đủ chi tiết trả lời ý a và ý b.',
      step2: 'Liên hệ lời khuyên ban đầu của Rùa (“trong chuyện ngỡ là không may, có khi lại có điều hay”) với cái kết nở hoa rực rỡ.',
      step3: 'Diễn đạt thành câu trả lời rõ ràng, trọn vẹn ý cho từng mục.',
    },
    rubricGuide: 'Trả lời chính xác, đủ chi tiết cả 3 câu hỏi đọc hiểu (mỗi ý 1 điểm).',
  },
  {
    id: 'tv_t22_t4_b2a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan22',
    lessonId: 'tv_hk2_t22_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T22_T4_MAIRUA,
    prompt: `Tìm trong câu chuyện “Mai rùa nở hoa” rồi dùng dấu gạch chéo (/) tách Chủ ngữ và Vị ngữ của mỗi câu:
a) Một câu có vị ngữ nêu hoạt động.
b) Một câu có vị ngữ nêu đặc điểm.`,
    points: 2,
    minWords: 12,
    placeholder: 'Chép lại câu tìm được và dùng dấu (/) tách CN / VN cho từng ý a) và b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Tìm đúng câu có vị ngữ nêu hoạt động trong truyện và tách đúng CN / VN',
        keywords: ['/', 'rùa', 'hạt', 'cây'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Rùa / chăm chỉ hứng sương, tìm nước nuôi hạt.',
      },
      {
        id: 'c2',
        label: 'Ý b) Tìm đúng câu có vị ngữ nêu đặc điểm trong truyện (ví dụ “Số mình / đen đủi quá.”) và tách đúng CN / VN',
        keywords: ['/', 'đen đủi', 'tươi sáng', 'khoẻ mạnh', 'nặng dần'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Số mình / đen đủi quá.',
      },
    ],
    modelAnswer: `a) Câu có vị ngữ nêu hoạt động: Rùa / chăm chỉ hứng sương, tìm nước nuôi hạt. (Hoặc: Rùa / liền nhờ Chuột Chũi xúc ít đất để ủ ấm hạt.)
b) Câu có vị ngữ nêu đặc điểm: Số mình / đen đủi quá. (Hoặc: Đời mình / đã tươi sáng hơn.)`,
    hints: {
      step1: 'Câu có vị ngữ nêu hoạt động có động từ chính (hứng sương, tìm nước, nhờ, đi dạo, bảo...).',
      step2: 'Câu có vị ngữ nêu đặc điểm có tính từ làm vị ngữ (đen đủi quá, tươi sáng hơn...).',
      step3: 'Đừng quên dùng dấu gạch chéo (/) đặt đúng giữa Chủ ngữ và Vị ngữ.',
    },
    rubricGuide: 'Chọn đúng câu theo từng loại vị ngữ và tách chính xác CN / VN (mỗi ý 1 điểm).',
  },
  {
    id: 'tv_t22_t4_b2b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan22',
    lessonId: 'tv_hk2_t22_t4',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'nang_cao',
    prompt: 'Xác định từ loại (Danh từ, Động từ hay Tính từ) của các từ đặt trong ngoặc kép trong những câu trích sau:',
    expression: '',
    points: 1.5,
    steps: [
      {
        id: 'tl1',
        label: '1. “Hạt chẳng mấy quan tâm ‘lời’ Rùa nói.” → Từ “lời” là:',
        placeholder: 'Nhập từ loại...',
        acceptedAnswers: ['Danh từ', 'DT'],
        displayAnswer: 'Danh từ (DT)',
        points: 0.5,
      },
      {
        id: 'tl2',
        label: '2. “Rùa ‘chăm chỉ’ hứng sương.” → Từ “chăm chỉ” là:',
        placeholder: 'Nhập từ loại...',
        acceptedAnswers: ['Tính từ', 'TT'],
        displayAnswer: 'Tính từ (TT)',
        points: 0.5,
      },
      {
        id: 'tl3',
        label: '3. “...một sự sống ‘kì diệu’.” → Từ “kì diệu” là:',
        placeholder: 'Nhập từ loại...',
        acceptedAnswers: ['Tính từ', 'TT'],
        displayAnswer: 'Tính từ (TT)',
        points: 0.5,
      },
    ],
    hints: {
      step1: 'Xét ý nghĩa và vai trò của từng từ trong câu: “lời” gọi tên sự vật (đứng sau động từ “quan tâm”).',
      step2: '“chăm chỉ” chỉ tính chất của Rùa (bổ sung cho động từ “hứng”); “kì diệu” chỉ đặc điểm của danh từ “sự sống”.',
      step3: 'Đáp án: 1. Danh từ; 2. Tính từ; 3. Tính từ.',
    },
    rubricGuide: 'Xác định chính xác từ loại của cả 3 từ (mỗi câu đúng 0,5 điểm).',
  },

  // =========================================================================
  // TUẦN 22 · THỨ NĂM (tv_hk2_t22_t5)
  // =========================================================================
  {
    id: 'tv_t22_t5_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan22',
    lessonId: 'tv_hk2_t22_t5',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T22_T5_THO,
    prompt: `Đọc đoạn thơ của tác giả Nguyễn Viết Bình ở khung trên và hoàn thành Phiếu đọc sách:
a) Tên bài thơ/đoạn thơ và tên tác giả.
b) Hình ảnh thể hiện tình cảm yêu thương, gắn bó với mẹ và chú nghé.
c) Cảm nghĩ của em sau khi đọc đoạn thơ.`,
    points: 3,
    minWords: 24,
    placeholder: 'Hoàn thành đủ 3 mục a), b), c) của Phiếu đọc sách...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Ghi đúng tên đoạn thơ (Giếng đẹp xóm em / Đoạn thơ về giếng nước quê hương) và tác giả Nguyễn Viết Bình',
        keywords: ['nguyễn viết bình', 'giếng'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Tên đoạn thơ: Đoạn trích thơ về giếng nước quê hương (Giếng đẹp xóm em) | Tác giả: Nguyễn Viết Bình.',
      },
      {
        id: 'c2',
        label: 'Ý b) Nêu được các hình ảnh: mẹ gánh nước, nấu cơm, luộc rau, em gội đầu, hỏi chuyện chú nghé',
        keywords: ['mẹ', 'gánh nước', 'nấu cơm', 'luộc rau', 'nghé', 'gàu nước', 'gội đầu'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Hình ảnh mẹ gánh nước nấu cơm, luộc rau; em gội đầu, rửa tay và trò chuyện thân thiết với chú nghé (“Nghé ơi, thích không?”).',
      },
      {
        id: 'c3',
        label: 'Ý c) Nêu cảm nghĩ chân thành: yêu quý giếng nước quê hương, tình cảm gia đình đầm ấm',
        keywords: ['yêu quý', 'quê hương', 'gia đình', 'đầm ấm', 'yêu thương', 'bình yên', 'thân thương'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Em cảm thấy rất yêu quý giếng nước quê hương bình yên và tình cảm gia đình đầm ấm, gần gũi.',
      },
    ],
    modelAnswer: `a) Tên đoạn thơ: Đoạn trích thơ về giếng nước quê hương (Giếng đẹp xóm em) | Tác giả: Nguyễn Viết Bình.
b) Hình ảnh thể hiện tình cảm yêu thương, gắn bó: mẹ gánh nước giếng khơi nấu cơm dẻo, luộc rau xanh; em gội đầu tóc mượt, rửa tay và trò chuyện vui vẻ cùng chú nghé (“Một gàu nước mát / Nghé ơi, thích không?”).
c) Cảm nghĩ của em: Đoạn thơ trong trẻo, giàu hình ảnh khiến em thêm yêu quý giếng nước quê hương và tình cảm gia đình đầm ấm, bình dị.`,
    hints: {
      step1: 'Xem tên tác giả ghi ở tiêu đề đoạn thơ (“Nguyễn Viết Bình”) và nội dung xuyên suốt (giếng nước quê hương).',
      step2: 'Tìm các chi tiết tả công việc của mẹ ở khổ 1 và lời trò chuyện dễ thương với chú nghé ở khổ 2.',
      step3: 'Viết 1–2 câu nêu cảm xúc của em về bức tranh làng quê và tình cảm gia đình.',
    },
    rubricGuide: 'Hoàn thành chính xác cả 3 mục của Phiếu đọc sách (mỗi mục 1 điểm).',
  },
  {
    id: 'tv_t22_t5_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan22',
    lessonId: 'tv_hk2_t22_t5',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T22_T5_MU_BLANK,
    prompt: 'Chọn từ ngữ thích hợp trong kho cho sẵn điền vào chỗ trống (1)–(7) để hoàn thiện văn bản “Hướng dẫn đội mũ bảo hiểm”:',
    expression: '',
    points: 3.5,
    steps: [
      {
        id: 'u1',
        label: 'Chỗ trống (1): Dưới đây là hướng dẫn (1) đúng cách:',
        placeholder: 'Nhập từ ngữ (1)',
        acceptedAnswers: ['sử dụng mũ bảo hiểm'],
        displayAnswer: 'sử dụng mũ bảo hiểm',
        points: 0.5,
      },
      {
        id: 'u2',
        label: 'Chỗ trống (2): Chọn loại mũ vừa kích cỡ của (2), không quá chật hay quá rộng.',
        placeholder: 'Nhập từ ngữ (2)',
        acceptedAnswers: ['đầu'],
        displayAnswer: 'đầu',
        points: 0.5,
      },
      {
        id: 'u3',
        label: 'Chỗ trống (3): Mở (3) sang hai bên cho thẳng;',
        placeholder: 'Nhập từ ngữ (3)',
        acceptedAnswers: ['dây quai mũ'],
        displayAnswer: 'dây quai mũ',
        points: 0.5,
      },
      {
        id: 'u4',
        label: 'Chỗ trống (4): (4) cho vừa vặn;',
        placeholder: 'Nhập từ ngữ (4)',
        acceptedAnswers: ['đội mũ lên đầu', 'Đội mũ lên đầu'],
        displayAnswer: 'đội mũ lên đầu',
        points: 0.5,
      },
      {
        id: 'u5',
        label: 'Chỗ trống (5): (5) dưới cằm...',
        placeholder: 'Nhập từ ngữ (5)',
        acceptedAnswers: ['cài khoá', 'Cài khoá', 'cài khóa', 'Cài khóa'],
        displayAnswer: 'cài khoá',
        points: 0.5,
      },
      {
        id: 'u6',
        label: 'Chỗ trống (6): ...và (6) độ chắc chắn (vừa khít 2 ngón tay).',
        placeholder: 'Nhập từ ngữ (6)',
        acceptedAnswers: ['kiểm tra lại'],
        displayAnswer: 'kiểm tra lại',
        points: 0.5,
      },
      {
        id: 'u7',
        label: 'Chỗ trống (7): Đặt mũ ở nơi (7), tránh làm rơi mũ.',
        placeholder: 'Nhập từ ngữ (7)',
        acceptedAnswers: ['khô ráo sạch sẽ', 'khô ráo, sạch sẽ'],
        displayAnswer: 'khô ráo sạch sẽ',
        points: 0.5,
      },
    ],
    hints: {
      step1: 'Hình dung đúng thứ tự thao tác khi em đội mũ bảo hiểm ngoài thực tế.',
      step2: 'Bước 2 gồm 4 thao tác liên tiếp: mở dây quai mũ → đội mũ lên đầu → cài khoá → kiểm tra lại.',
      step3: 'Thứ tự: (1) sử dụng mũ bảo hiểm; (2) đầu; (3) dây quai mũ; (4) đội mũ lên đầu; (5) cài khoá; (6) kiểm tra lại; (7) khô ráo sạch sẽ.',
    },
    rubricGuide: 'Điền đúng cả 7 từ ngữ vào bản hướng dẫn (mỗi chỗ đúng 0,5 điểm).',
  },
  {
    id: 'tv_t22_t5_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan22',
    lessonId: 'tv_hk2_t22_t5',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T22_T5_MU_FULL,
    prompt: `Từ văn bản “Hướng dẫn đội mũ bảo hiểm” ở khung trên, hãy rút ra những lưu ý cốt lõi khi viết hướng dẫn sử dụng một sản phẩm:
a) Văn bản hướng dẫn thường trình bày theo 3 giai đoạn nào?
b) Vì sao mỗi bước cần đánh số thứ tự (1, 2, 3...) và câu hướng dẫn thường bắt đầu bằng động từ?`,
    points: 2,
    minWords: 22,
    placeholder: 'Trả lời ngắn gọn, khoa học từng ý a) và b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Nêu đúng 3 giai đoạn: Trước khi sử dụng – Khi sử dụng – Sau khi sử dụng',
        keywords: ['trước khi sử dụng', 'khi sử dụng', 'sau khi sử dụng'],
        minMatches: 3,
        points: 1,
        sampleDetail: '3 giai đoạn: Trước khi sử dụng – Khi sử dụng – Sau khi sử dụng.',
      },
      {
        id: 'c2',
        label: 'Ý b) Giải thích được tác dụng của đánh số thứ tự (dễ theo dõi trình tự) và bắt đầu bằng động từ (ngắn gọn, rõ thao tác)',
        keywords: ['trình tự', 'dễ theo dõi', 'ngắn gọn', 'thao tác', 'dễ hiểu', 'rõ ràng'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Đánh số thứ tự giúp người đọc dễ theo dõi đúng trình tự các bước; bắt đầu bằng động từ giúp câu văn ngắn gọn, rõ thao tác cần làm.',
      },
    ],
    modelAnswer: `a) Văn bản hướng dẫn sử dụng sản phẩm thường trình bày theo 3 giai đoạn: Trước khi sử dụng – Khi sử dụng – Sau khi sử dụng.
b) Đánh số thứ tự (1, 2, 3...) giúp người đọc dễ theo dõi và thực hiện đúng trình tự các bước; câu hướng dẫn bắt đầu bằng động từ giúp lời văn ngắn gọn, trực tiếp và chỉ rõ thao tác cần làm.`,
    hints: {
      step1: 'Quan sát 3 mục 1 – 2 – 3 trong bản “Hướng dẫn đội mũ bảo hiểm”: Chọn mũ (Trước khi dùng) → Cách đội (Khi dùng) → Bảo quản (Sau khi dùng).',
      step2: 'Nghĩ xem người đọc sẽ thuận tiện thế nào khi các bước được đánh số rõ ràng và mở đầu bằng động từ (Chọn, Mở, Đội, Cài, Đặt...).',
      step3: 'Viết câu trả lời rõ ràng cho từng ý a) và b).',
    },
    rubricGuide: 'Nêu đúng 3 giai đoạn (1đ) và giải thích rõ tác dụng của đánh số thứ tự cùng động từ đầu câu (1đ).',
  },

  // =========================================================================
  // TUẦN 22 · THỨ SÁU (tv_hk2_t22_t6)
  // =========================================================================
  {
    id: 'tv_t22_t6_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan22',
    lessonId: 'tv_hk2_t22_t6',
    examIds: [],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T22_T6_NOICOM_BLANK,
    prompt: 'Nối mỗi vị trí [Ô A]–[Ô E] với vị ngữ thích hợp (1)–(5) để hoàn thành đoạn văn hướng dẫn sử dụng nồi cơm điện:',
    instruction: 'Chọn từng vị trí trong đoạn văn ở cột trái rồi nối với vị ngữ phù hợp ở cột phải.',
    leftColumnTitle: 'Vị trí trong đoạn văn',
    rightColumnTitle: 'Vị ngữ cần điền',
    points: 2.5,
    pairs: [
      { id: 'o1', leftText: '[Ô A] Khi mua về, trước tiên, bạn ...', rightText: '(2) cần kiểm tra thật kĩ các bộ phận của nồi' },
      { id: 'o2', leftText: '[Ô B] Trong quá trình sử dụng, ..., lau chùi cẩn thận...', rightText: '(4) cần vệ sinh' },
      { id: 'o3', leftText: '[Ô C] Khi cho gạo vào nồi, bạn ..., thường thì ruột nồi có vạch chia.', rightText: '(3) phải dàn đều và cho lượng nước phù hợp' },
      { id: 'o4', leftText: '[Ô D] ...đặt ruột vào nồi, ..., cắm phích điện rồi nhấn nút...', rightText: '(1) đậy nắp lại' },
      { id: 'o5', leftText: '[Ô E] Khi cơm chín, ...', rightText: '(5) nên mở nồi và xới đều tay để cơm chín đều và không bị nhão hay quá khô' },
    ],
    rightOrder: ['o4', 'o1', 'o3', 'o2', 'o5'],
    hints: {
      step1: 'Lần theo đúng trình tự sử dụng nồi cơm điện: mua về kiểm tra → giữ vệ sinh → vo gạo cho nước → đặt ruột đậy nắp → cơm chín xới đều.',
      step2: 'Kiểm tra từng cặp nối xem câu văn có trôi chảy, đúng thao tác thực tế không.',
      step3: 'Thứ tự đúng: [Ô A]–(2); [Ô B]–(4); [Ô C]–(3); [Ô D]–(1); [Ô E]–(5).',
    },
    rubricGuide: 'Nối chính xác cả 5 vị trí với 5 vị ngữ (mỗi cặp đúng 0,5 điểm).',
  },
  {
    id: 'tv_t22_t6_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan22',
    lessonId: 'tv_hk2_t22_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Lập dàn ý nhanh cho bản hướng dẫn sử dụng một đồ dùng quen thuộc với em (ví dụ: xe đạp, quạt điện, ti vi, bình giữ nhiệt...):
a) Tên sản phẩm lựa chọn.
b) Trước khi sử dụng (kiểm tra an toàn).
c) Khi sử dụng (các bước theo trình tự).
d) Sau khi sử dụng (cất giữ, bảo quản).`,
    points: 2,
    minWords: 28,
    placeholder: 'Điền ngắn gọn, rõ ý các mục dàn ý a), b), c), d)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Nêu rõ tên đồ dùng/sản phẩm quen thuộc em lựa chọn',
        keywords: ['xe đạp', 'quạt', 'ti vi', 'bình', 'máy', 'đèn', 'nồi', 'bút', 'đồng hồ', 'sản phẩm'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Tên sản phẩm: Xe đạp trẻ em (hoặc Quạt điện / Bình giữ nhiệt).',
      },
      {
        id: 'c2',
        label: 'Ý b) Nêu việc kiểm tra an toàn trước khi sử dụng',
        keywords: ['kiểm tra', 'an toàn', 'phanh', 'lốp', 'dây điện', 'rửa', 'lau', 'đặt'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Trước khi đi: kiểm tra phanh, lốp xe, độ cao yên xe và chuông.',
      },
      {
        id: 'c3',
        label: 'Ý c) Nêu các bước thao tác khi sử dụng theo trình tự hợp lí',
        keywords: ['bước', 'khi', 'ngồi', 'bật', 'nhấn', 'đạp', 'mở', 'đóng', 'chọn'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Khi sử dụng: ngồi ngay ngắn, đi đúng phần đường, không buông hai tay.',
      },
      {
        id: 'c4',
        label: 'Ý d) Nêu cách vệ sinh, cất giữ, bảo quản sau khi sử dụng',
        keywords: ['lau', 'rửa', 'cất', 'dựng', 'tắt', 'rút', 'khô ráo', 'bảo quản'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Sau khi sử dụng: lau sạch bụi bẩn, dựng xe nơi khô ráo, thoáng mát.',
      },
    ],
    modelAnswer: `a) Tên sản phẩm lựa chọn: Xe đạp học sinh.
b) Trước khi sử dụng: Kiểm tra lốp xe có căng hơi không, thử phanh trước – phanh sau, kiểm tra yên xe vừa tầm ngồi.
c) Khi sử dụng: Đội mũ bảo hiểm, ngồi ngay ngắn trên yên, hai tay nắm chắc ghi-đông, đi đúng phần đường bên phải, không buông hai tay hay chở quá số người quy định.
d) Sau khi sử dụng: Lau sạch bùn đất bám trên xe, dựng chân chống cẩn thận ở nơi khô ráo, có mái che.`,
    hints: {
      step1: 'Chọn một đồ dùng em sử dụng hằng ngày để dễ nêu chính xác các bước thao tác.',
      step2: 'Sắp xếp đủ 3 giai đoạn: Trước khi sử dụng → Khi sử dụng → Sau khi sử dụng.',
      step3: 'Dùng từ ngữ ngắn gọn, mở đầu thao tác bằng động từ (Kiểm tra, Bật, Ngồi, Tắt, Lau...).',
    },
    rubricGuide: 'Lập dàn ý đủ 4 mục logic, rõ trình tự thao tác (mỗi mục 0,5 điểm).',
  },
  {
    id: 'tv_t22_t6_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan22',
    lessonId: 'tv_hk2_t22_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt:
      'Thực hành viết bản Hướng dẫn sử dụng đồ dùng em đã chọn (có tiêu đề, lời mở đầu ngắn, các bước đánh số 1–2–3 theo trình tự Trước khi dùng – Khi dùng – Sau khi dùng và ít nhất 1 lưu ý việc nên làm / không nên làm).',
    points: 4,
    minWords: 65,
    placeholder: 'Viết hoàn chỉnh bản Hướng dẫn sử dụng sản phẩm có tiêu đề, các bước 1–2–3 và lưu ý an toàn...',
    criteria: [
      {
        id: 'c1',
        label: 'Có tiêu đề rõ ràng và lời mở đầu ngắn giới thiệu công dụng sản phẩm',
        keywords: ['hướng dẫn', 'sử dụng', 'đúng cách', 'an toàn'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'HƯỚNG DẪN SỬ DỤNG XE ĐẠP AN TOÀN. Xe đạp là phương tiện quen thuộc giúp em đến trường mỗi ngày...',
      },
      {
        id: 'c2',
        label: 'Trình bày đủ 3 giai đoạn đánh số 1, 2, 3 (Trước khi dùng – Khi dùng – Sau khi dùng) rõ thao tác',
        keywords: ['1.', '2.', '3.', 'kiểm tra', 'bảo quản'],
        minMatches: 3,
        points: 1.5,
        sampleDetail: '1. Trước khi sử dụng: ... 2. Khi sử dụng: ... 3. Sau khi sử dụng: ...',
      },
      {
        id: 'c3',
        label: 'Nêu được ít nhất 1 lưu ý việc nên làm / không nên làm để đảm bảo an toàn, bền lâu',
        keywords: ['không nên', 'không được', 'tránh', 'lưu ý', 'nên', 'chú ý'],
        minMatches: 1,
        points: 1.5,
        sampleDetail: 'Lưu ý: Không buông hai tay hoặc lạng lách khi đi xe; không để xe ngoài trời mưa nắng để tránh gỉ sét.',
      },
    ],
    modelAnswer: `HƯỚNG DẪN SỬ DỤNG XE ĐẠP AN TOÀN

Xe đạp là người bạn đồng hành quen thuộc giúp chúng ta đến trường và rèn luyện sức khoẻ mỗi ngày. Dưới đây là hướng dẫn sử dụng xe đạp đúng cách và an toàn:

1. Trước khi sử dụng:
- Kiểm tra lốp xe xem có đủ hơi không, thử bóp phanh trước và phanh sau để bảo đảm phanh ăn tốt.
- Điều chỉnh yên xe vừa tầm chân để ngồi thoải mái và giữ thăng bằng dễ dàng.

2. Khi sử dụng:
- Đội mũ bảo hiểm cài quai chắc chắn trước khi lên xe.
- Ngồi ngay ngắn, hai tay nắm chắc ghi-đông, đi đúng phần đường bên phải và quan sát kĩ khi qua ngã rẽ.

3. Sau khi sử dụng:
- Gạt chân chống dựng xe gọn gàng ở nơi khô ráo, thoáng mát, có mái che.
- Thường xuyên lau sạch bụi bẩn và tra dầu xích xe để xe luôn vận hành êm ái.

* Lưu ý an toàn: Không nên buông hai tay, dàn hàng ngang hay đi quá tốc độ; tránh để xe ngoài trời mưa nắng dễ làm gỉ sét các bộ phận của xe.`,
    hints: {
      step1: 'Bắt đầu bằng tiêu đề viết hoa nổi bật và 1–2 câu mở đầu giới thiệu sản phẩm.',
      step2: 'Đánh số 1, 2, 3 tương ứng 3 giai đoạn; mỗi ý nên bắt đầu bằng động từ chỉ thao tác cụ thể.',
      step3: 'Thêm mục Lưu ý nêu rõ việc nên làm / không nên làm để giữ an toàn và giúp đồ dùng bền đẹp.',
    },
    rubricGuide:
      'Đủ tiêu đề và mở đầu (1đ); trình bày đủ 3 bước 1–2–3 rõ ràng, đúng trình tự (1,5đ); có lưu ý an toàn, câu đủ CN–VN, đúng chính tả (1,5đ).',
  },
];
