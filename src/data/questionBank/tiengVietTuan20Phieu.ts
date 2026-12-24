import { Question } from '../../types/curriculum';

// =========================================================================
// NGỮ LIỆU ĐỌC HIỂU — BỘ PHIẾU LUYỆN TẬP MỞ RỘNG – NÂNG CAO TUẦN 20
// Chủ điểm: Sống để yêu thương (5 phiếu: Thứ Hai – Thứ Sáu)
// =========================================================================

const PASSAGE_T20_T2_RUNGHOI = `ĐOẠN VĂN “RỪNG HỒI” (Theo Tô Hoài)
“Rừng hồi ngào ngạt, xanh thẫm trên các quả đồi quanh làng. Một mảnh lá gãy cũng dậy mùi thơm. Gió càng thơm ngát. Cây hồi thẳng, cao, tròn xoe. Cành hồi giòn, dễ gãy hơn cả cành khế. Quả hồi phơi mình xoè trên mặt lá đầu cành.”`;

const PASSAGE_T20_T4_TAMXUAN = `TRÍCH ĐOẠN “SỰ TÍCH HOA TẦM XUÂN” (Tuần 20 · Thứ Tư)
“Khó khăn cứ chồng chất khó khăn. Cô bé chợt nhận ra không tìm đâu ra lửa để đốt cháy bức thành củi khô kia. Cô biết rằng duy nhất chỉ có một nơi ấm nóng, đó là trái tim trong lồng ngực nhỏ bé của cô. Cô đã khẩn cầu tha thiết cho trái tim của mình cháy lên. Cuối cùng, sau tất cả những nỗ lực phi thường, một ngọn lửa chói ngời bùng lên thiêu cháy hết cả bức thành củi khô mà cô bé đã gom nhặt suốt bao ngày qua. Nhà ngục tuyết tan ra thành nước và cô Mùa Xuân trở về, nhưng thay vào đó, trái tim cô gái bé nhỏ đã vĩnh viễn ngừng đập. Trên ụ tro thẫm đen, nơi cô bé ngã xuống, một mầm cây chợt mọc lên, giống hệt như loài hoa hồng mà cô bé yêu thích, chỉ có điều là lá và hoa đều nhỏ hơn và thân cây leo mềm mại hơn. Cô Mùa Xuân nâng bông hoa lên hôn và rơi nước mắt nhiều đến nỗi sắc hoa cứ phai dần, phai dần cho đến lúc bông hoa trở nên trắng muốt. Giọng cô Mùa Xuân nghẹn ngào: “Từ nay, em sẽ mang tên hoa Tầm Xuân, để mọi người không bao giờ quên chuyến đi tìm Mùa Xuân đầy gian nan của em...”
Khép lại trang sách, tôi cảm phục và xúc động trước tình yêu mà cô bé dành cho cô Mùa Xuân. Cũng giống như ai đó đã từng nói: “Có điều kì diệu xảy đến với những người thực sự biết yêu thương: họ càng cho nhiều, họ càng có nhiều.””
(Hà Kim Chi – Tập làm văn 4, trang 98)`;

const PASSAGE_T20_T5_COC_BLANK = `ĐOẠN VĂN CẦN ĐIỀN TỪ (Tuần 20 · Thứ Năm · Bài 2)
Kho từ cho sẵn: tập hợp, mưu trí, khổ sở, xấu xí, mưa, cuộc chiến đấu

Nhân vật cóc trong câu chuyện Cóc kiện trời để lại trong em ấn tượng sâu sắc về sự dũng cảm và (1) ............... Cóc vốn là một con vật nhỏ bé và (2) ............... Nhưng con vật nhỏ bé ấy đã làm được một việc mà mọi người đều khâm phục: đi kiện Trời. Lí do kiện Trời là vì Trời lâu ngày không (3) ..............., khiến hạ giới bị hạn lớn, muôn loài đều (4) ............... Để đối phó và chiến thắng được đội quân nhà Trời, cóc đã biết (5) ............... một lực lượng đoàn kết cùng mình. Em rất khâm phục trí thông minh và tinh thần dũng cảm của cóc sau (6) ............... ấy!`;

const PASSAGE_T20_T5_COC_FULL = `ĐOẠN VĂN HOÀN CHỈNH (Tuần 20 · Thứ Năm · Bài 2)
(Câu 1) Nhân vật cóc trong câu chuyện Cóc kiện trời để lại trong em ấn tượng sâu sắc về sự dũng cảm và mưu trí.
(Câu 2) Cóc vốn là một con vật nhỏ bé và xấu xí.
(Câu 3) Nhưng con vật nhỏ bé ấy đã làm được một việc mà mọi người đều khâm phục: đi kiện Trời.
(Câu 4) Lí do kiện Trời là vì Trời lâu ngày không mưa, khiến hạ giới bị hạn lớn, muôn loài đều khổ sở.
(Câu 5) Để đối phó và chiến thắng được đội quân nhà Trời, cóc đã biết tập hợp một lực lượng đoàn kết cùng mình.
(Câu 6) Em rất khâm phục trí thông minh và tinh thần dũng cảm của cóc sau cuộc chiến đấu ấy!`;

export const TIENG_VIET_TUAN20_PHIEU_QUESTIONS: Question[] = [
  // =========================================================================
  // TUẦN 20 · THỨ HAI (tv_hk2_t20_t2)
  // =========================================================================
  {
    id: 'tv_t20_t2_b1a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan20',
    lessonId: 'tv_hk2_t20_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    prompt: `Dùng dấu gạch chéo (/) tách mỗi câu dưới đây thành hai thành phần chính (Chủ ngữ / Vị ngữ):
a) Hoạ sĩ là người sáng tác tranh.
b) Đàn trâu gặm cỏ trên cánh đồng.
c) Lá cây rụng đầy sân.
d) Nắng thu vàng óng.`,
    points: 2,
    minWords: 16,
    placeholder: 'Viết lại từng câu có đặt dấu gạch chéo (/) giữa Chủ ngữ và Vị ngữ...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Hoạ sĩ (CN) / là người sáng tác tranh (VN)',
        keywords: ['hoạ sĩ', 'họa sĩ', 'sáng tác tranh'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Hoạ sĩ / là người sáng tác tranh.',
      },
      {
        id: 'c2',
        label: 'Ý b) Đàn trâu (CN) / gặm cỏ trên cánh đồng (VN)',
        keywords: ['đàn trâu', 'gặm cỏ'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Đàn trâu / gặm cỏ trên cánh đồng.',
      },
      {
        id: 'c3',
        label: 'Ý c) Lá cây (CN) / rụng đầy sân (VN)',
        keywords: ['lá cây', 'rụng đầy sân'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Lá cây / rụng đầy sân.',
      },
      {
        id: 'c4',
        label: 'Ý d) Nắng thu (CN) / vàng óng (VN)',
        keywords: ['nắng thu', 'vàng óng'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Nắng thu / vàng óng.',
      },
    ],
    modelAnswer: `a) Hoạ sĩ / là người sáng tác tranh.
b) Đàn trâu / gặm cỏ trên cánh đồng.
c) Lá cây / rụng đầy sân.
d) Nắng thu / vàng óng.`,
    hints: {
      step1: 'Đặt câu hỏi “Ai / Con gì / Cái gì?” để tìm Chủ ngữ đứng trước.',
      step2: 'Phần còn lại trả lời cho câu hỏi “Làm gì? / Thế nào? / Là gì?” chính là Vị ngữ.',
      step3: 'Đáp án: a) Hoạ sĩ / là người sáng tác tranh. b) Đàn trâu / gặm cỏ trên cánh đồng. c) Lá cây / rụng đầy sân. d) Nắng thu / vàng óng.',
    },
    rubricGuide: 'Tách chính xác ranh giới Chủ ngữ / Vị ngữ cho cả 4 câu (mỗi câu 0,5 điểm).',
  },
  {
    id: 'tv_t20_t2_b1b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan20',
    lessonId: 'tv_hk2_t20_t2',
    examIds: [],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    contextPassage: `XÉT 4 CÂU SAU ĐÂY:
1. Hoạ sĩ là người sáng tác tranh.
2. Đàn trâu gặm cỏ trên cánh đồng.
3. Lá cây rụng đầy sân.
4. Nắng thu vàng óng.`,
    prompt: 'Dựa vào 4 câu ở khung trên, nối mỗi nhóm ý nghĩa với Chủ ngữ tương ứng:',
    instruction: 'Nối từng nhóm Chủ ngữ bên trái với Chủ ngữ tương ứng bên phải.',
    leftColumnTitle: 'Nhóm Chủ ngữ',
    rightColumnTitle: 'Chủ ngữ trong 4 câu trên',
    points: 2,
    pairs: [
      { id: 'cn1', leftText: 'Chủ ngữ chỉ người', rightText: 'Hoạ sĩ' },
      { id: 'cn2', leftText: 'Chủ ngữ chỉ hiện tượng tự nhiên', rightText: 'Nắng thu' },
      { id: 'cn3', leftText: 'Chủ ngữ chỉ con vật', rightText: 'Đàn trâu' },
      { id: 'cn4', leftText: 'Chủ ngữ chỉ vật', rightText: 'Lá cây' },
    ],
    rightOrder: ['cn3', 'cn4', 'cn1', 'cn2'],
    hints: {
      step1: 'Xác định đối tượng mà từng Chủ ngữ nêu tên: Hoạ sĩ (người), Đàn trâu (con vật), Lá cây (vật), Nắng thu (hiện tượng tự nhiên).',
      step2: 'Nối lần lượt từng nhóm với đúng Chủ ngữ tương ứng.',
      step3: 'Chỉ người – Hoạ sĩ; Hiện tượng tự nhiên – Nắng thu; Con vật – Đàn trâu; Vật – Lá cây.',
    },
    rubricGuide: 'Nối chính xác cả 4 nhóm Chủ ngữ (mỗi cặp đúng 0,5 điểm).',
  },
  {
    id: 'tv_t20_t2_b1c',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan20',
    lessonId: 'tv_hk2_t20_t2',
    examIds: [],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    contextPassage: `XÉT 4 CÂU SAU ĐÂY:
1. Hoạ sĩ là người sáng tác tranh.
2. Đàn trâu gặm cỏ trên cánh đồng.
3. Lá cây rụng đầy sân.
4. Nắng thu vàng óng.`,
    prompt: 'Dựa vào 4 câu ở khung trên, nối mỗi nhóm ý nghĩa với Vị ngữ tương ứng:',
    instruction: 'Nối từng nhóm Vị ngữ bên trái với Vị ngữ tương ứng bên phải.',
    leftColumnTitle: 'Nhóm Vị ngữ',
    rightColumnTitle: 'Vị ngữ trong 4 câu trên',
    points: 2,
    pairs: [
      { id: 'vn1', leftText: 'Vị ngữ nêu hoạt động', rightText: 'gặm cỏ trên cánh đồng' },
      { id: 'vn2', leftText: 'Vị ngữ nêu đặc điểm', rightText: 'vàng óng' },
      { id: 'vn3', leftText: 'Vị ngữ nêu trạng thái', rightText: 'rụng đầy sân' },
      { id: 'vn4', leftText: 'Vị ngữ giới thiệu, nhận xét', rightText: 'là người sáng tác tranh' },
    ],
    rightOrder: ['vn4', 'vn3', 'vn1', 'vn2'],
    hints: {
      step1: 'Vị ngữ bắt đầu bằng từ “là” thường dùng để giới thiệu, nhận xét.',
      step2: '“gặm cỏ” là hoạt động; “vàng óng” là tính từ chỉ đặc điểm; “rụng đầy sân” là trạng thái của lá cây.',
      step3: 'Hoạt động – gặm cỏ trên cánh đồng; Đặc điểm – vàng óng; Trạng thái – rụng đầy sân; Giới thiệu/nhận xét – là người sáng tác tranh.',
    },
    rubricGuide: 'Nối chính xác cả 4 nhóm Vị ngữ (mỗi cặp đúng 0,5 điểm).',
  },
  {
    id: 'tv_t20_t2_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan20',
    lessonId: 'tv_hk2_t20_t2',
    examIds: [],
    type: 'matching_pairs',
    difficulty: 'van_dung',
    prompt: 'Nối Chủ ngữ ở cột A với Vị ngữ thích hợp ở cột B để tạo thành câu văn gợi tả:',
    instruction: 'Chọn Chủ ngữ ở cột A rồi nối với Vị ngữ phù hợp ở cột B.',
    leftColumnTitle: 'Cột A (Chủ ngữ)',
    rightColumnTitle: 'Cột B (Vị ngữ)',
    points: 2,
    pairs: [
      {
        id: 'a',
        leftText: 'a. Ánh nắng dịu dàng từ bầu trời ngoài cửa sổ',
        rightText: 'rọi vào nhà, in hình hoa lá trên mặt bàn, nền gạch.',
      },
      {
        id: 'b',
        leftText: 'b. Một đàn cò',
        rightText: 'xoải cánh bay miết về những cánh rừng xa tít.',
      },
      {
        id: 'c',
        leftText: 'c. Những con tàu',
        rightText: 'như những toà nhà trắng lấp loá đang neo đậu sát nhau.',
      },
      {
        id: 'd',
        leftText: 'd. Trăng',
        rightText: 'như chiếc thuyền vàng trôi trong mây trên bầu trời ngoài cửa sổ.',
      },
    ],
    rightOrder: ['d', 'c', 'b', 'a'],
    hints: {
      step1: 'Tìm từ ngữ tương ứng giữa đối tượng và đặc điểm/hoạt động: ánh nắng → rọi vào nhà; đàn cò → xoải cánh bay.',
      step2: 'Quan sát hai hình ảnh so sánh: những con tàu → như những toà nhà trắng đang neo đậu; trăng → như chiếc thuyền vàng trôi trong mây.',
      step3: 'Kết quả nối: a – rọi vào nhà...; b – xoải cánh bay miết...; c – như những toà nhà trắng...; d – như chiếc thuyền vàng...',
    },
    rubricGuide: 'Nối chính xác cả 4 cặp Chủ ngữ – Vị ngữ (mỗi cặp đúng 0,5 điểm).',
  },
  {
    id: 'tv_t20_t2_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan20',
    lessonId: 'tv_hk2_t20_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T20_T2_RUNGHOI,
    prompt: `Xác định Chủ ngữ (CN) và Vị ngữ (VN) của từng câu trong đoạn văn “Rừng hồi” (dùng dấu / ngăn cách hoặc ghi rõ CN, VN):
a) Rừng hồi ngào ngạt, xanh thẫm trên các quả đồi quanh làng.
b) Một mảnh lá gãy cũng dậy mùi thơm.
c) Gió càng thơm ngát.
d) Cây hồi thẳng, cao, tròn xoe.
e) Cành hồi giòn, dễ gãy hơn cả cành khế.
f) Quả hồi phơi mình xoè trên mặt lá đầu cành.`,
    points: 3,
    minWords: 28,
    placeholder: 'Ghi rõ Chủ ngữ (CN) và Vị ngữ (VN) cho từng câu từ a) đến f)...',
    criteria: [
      {
        id: 'c1',
        label: 'Câu a) Rừng hồi (CN) / ngào ngạt, xanh thẫm trên các quả đồi quanh làng (VN)',
        keywords: ['rừng hồi', 'ngào ngạt'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Rừng hồi (CN) / ngào ngạt, xanh thẫm trên các quả đồi quanh làng (VN).',
      },
      {
        id: 'c2',
        label: 'Câu b) Một mảnh lá gãy (CN) / cũng dậy mùi thơm (VN)',
        keywords: ['một mảnh lá gãy', 'dậy mùi thơm'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Một mảnh lá gãy (CN) / cũng dậy mùi thơm (VN).',
      },
      {
        id: 'c3',
        label: 'Câu c) Gió (CN) / càng thơm ngát (VN)',
        keywords: ['gió', 'càng thơm ngát'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Gió (CN) / càng thơm ngát (VN).',
      },
      {
        id: 'c4',
        label: 'Câu d) Cây hồi (CN) / thẳng, cao, tròn xoe (VN)',
        keywords: ['cây hồi', 'thẳng'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Cây hồi (CN) / thẳng, cao, tròn xoe (VN).',
      },
      {
        id: 'c5',
        label: 'Câu e) Cành hồi (CN) / giòn, dễ gãy hơn cả cành khế (VN)',
        keywords: ['cành hồi', 'giòn'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Cành hồi (CN) / giòn, dễ gãy hơn cả cành khế (VN).',
      },
      {
        id: 'c6',
        label: 'Câu f) Quả hồi (CN) / phơi mình xoè trên mặt lá đầu cành (VN)',
        keywords: ['quả hồi', 'phơi mình'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Quả hồi (CN) / phơi mình xoè trên mặt lá đầu cành (VN).',
      },
    ],
    modelAnswer: `a) Rừng hồi (CN) / ngào ngạt, xanh thẫm trên các quả đồi quanh làng (VN).
b) Một mảnh lá gãy (CN) / cũng dậy mùi thơm (VN).
c) Gió (CN) / càng thơm ngát (VN).
d) Cây hồi (CN) / thẳng, cao, tròn xoe (VN).
e) Cành hồi (CN) / giòn, dễ gãy hơn cả cành khế (VN).
f) Quả hồi (CN) / phơi mình xoè trên mặt lá đầu cành (VN).`,
    hints: {
      step1: 'Đặt câu hỏi “Cái gì?” cho mỗi câu để tách chính xác cụm danh từ làm Chủ ngữ.',
      step2: 'Chú ý các từ “cũng”, “càng” thuộc bộ phận Vị ngữ (cũng dậy mùi thơm; càng thơm ngát).',
      step3: '6 Chủ ngữ lần lượt là: Rừng hồi; Một mảnh lá gãy; Gió; Cây hồi; Cành hồi; Quả hồi.',
    },
    rubricGuide: 'Xác định đúng Chủ ngữ và Vị ngữ của cả 6 câu trong đoạn văn “Rừng hồi” (mỗi câu 0,5 điểm).',
  },

  // =========================================================================
  // TUẦN 20 · THỨ BA (tv_hk2_t20_t3)
  // =========================================================================
  {
    id: 'tv_t20_t3_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan20',
    lessonId: 'tv_hk2_t20_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt: `Dùng dấu gạch chéo (/) tách Chủ ngữ (CN) và Vị ngữ (VN) trong các câu văn có cấu trúc nâng cao sau (chú ý câu đảo ngữ ở ý e):
a) Những người chủ vườn tốt bụng và hào phóng chỉ khẽ mỉm cười.
b) Vài chú trâu thong thả gặm cỏ bên sườn đồi.
c) Mỗi quả cà chua chín là một mặt trời nhỏ, hiền dịu.
d) Đàn cá hồi bỗng ngừng kiếm ăn, ngẩn ngơ nhớ tới quê hương.
e) Trong vườn, lắc lư trên cành chùm quả chín. (Nêu rõ câu đảo ngữ: thành phần nào đứng trước thành phần nào?)`,
    points: 2.5,
    minWords: 28,
    placeholder: 'Tách rõ CN / VN cho từng câu từ a) đến e) và ghi chú câu đảo ngữ ở ý e)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Những người chủ vườn tốt bụng và hào phóng (CN) / chỉ khẽ mỉm cười (VN)',
        keywords: ['tốt bụng và hào phóng', 'chỉ khẽ mỉm cười'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Những người chủ vườn tốt bụng và hào phóng / chỉ khẽ mỉm cười.',
      },
      {
        id: 'c2',
        label: 'Ý b) Vài chú trâu (CN) / thong thả gặm cỏ bên sườn đồi (VN)',
        keywords: ['vài chú trâu', 'thong thả gặm cỏ'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Vài chú trâu / thong thả gặm cỏ bên sườn đồi.',
      },
      {
        id: 'c3',
        label: 'Ý c) Mỗi quả cà chua chín (CN) / là một mặt trời nhỏ, hiền dịu (VN)',
        keywords: ['mỗi quả cà chua chín', 'mặt trời nhỏ'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Mỗi quả cà chua chín / là một mặt trời nhỏ, hiền dịu.',
      },
      {
        id: 'c4',
        label: 'Ý d) Đàn cá hồi (CN) / bỗng ngừng kiếm ăn, ngẩn ngơ nhớ tới quê hương (VN)',
        keywords: ['đàn cá hồi', 'ngừng kiếm ăn'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Đàn cá hồi / bỗng ngừng kiếm ăn, ngẩn ngơ nhớ tới quê hương.',
      },
      {
        id: 'c5',
        label: 'Ý e) Câu đảo ngữ: lắc lư trên cành (VN) đứng trước chùm quả chín (CN)',
        keywords: ['lắc lư trên cành', 'chùm quả chín', 'vị ngữ', 'chủ ngữ'],
        minMatches: 3,
        points: 0.5,
        sampleDetail:
          'Trong vườn, lắc lư trên cành (VN) / chùm quả chín (CN). (Câu đảo ngữ: Vị ngữ đứng trước Chủ ngữ).',
      },
    ],
    modelAnswer: `a) Những người chủ vườn tốt bụng và hào phóng (CN) / chỉ khẽ mỉm cười (VN).
b) Vài chú trâu (CN) / thong thả gặm cỏ bên sườn đồi (VN).
c) Mỗi quả cà chua chín (CN) / là một mặt trời nhỏ, hiền dịu (VN).
d) Đàn cá hồi (CN) / bỗng ngừng kiếm ăn, ngẩn ngơ nhớ tới quê hương (VN).
e) Trong vườn (TN), lắc lư trên cành (VN) / chùm quả chín (CN). (Câu đảo ngữ: Vị ngữ đứng trước Chủ ngữ).`,
    hints: {
      step1: 'Trong câu có cụm danh từ dài (như câu a), cả cụm “Những người chủ vườn tốt bụng và hào phóng” cùng làm Chủ ngữ.',
      step2: 'Ở câu e, “Trong vườn” là Trạng ngữ; hãy tự hỏi “Cái gì lắc lư trên cành?” → “chùm quả chín” là Chủ ngữ đứng sau Vị ngữ “lắc lư trên cành”.',
      step3: 'Câu e là câu đảo ngữ có Vị ngữ (“lắc lư trên cành”) đứng trước Chủ ngữ (“chùm quả chín”).',
    },
    rubricGuide: 'Tách đúng CN – VN cả 5 câu và chỉ ra đúng trật tự đảo ngữ (VN đứng trước CN) ở câu e (mỗi ý 0,5 điểm).',
  },
  {
    id: 'tv_t20_t3_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan20',
    lessonId: 'tv_hk2_t20_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    contextPassage: `BỘ PHẬN CÂU CHO SẴN:
“Những chiếc lá non mới chui ra từ lòng mẹ ấy”`,
    prompt: `Từ bộ phận câu ở khung trên, em hãy biến đổi theo 4 yêu cầu sau để tạo thành câu hoàn chỉnh:
a) Bỏ đi một từ (rồi hoàn chỉnh câu).
b) Đổi vị trí một từ (rồi hoàn chỉnh câu).
c) Thêm bộ phận vị ngữ chỉ đặc điểm.
d) Thêm bộ phận vị ngữ chỉ hoạt động, trạng thái.`,
    points: 2,
    minWords: 28,
    placeholder: 'Viết 4 câu hoàn chỉnh tương ứng với 4 yêu cầu a), b), c), d)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Bỏ đi một từ (như “ấy” hoặc “mới”) để tạo thành câu hoàn chỉnh',
        keywords: ['những chiếc lá non', 'lòng mẹ'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Những chiếc lá non mới chui ra từ lòng mẹ trông rất đẹp. (hoặc: Những chiếc lá non mới chui ra từ lòng mẹ.)',
      },
      {
        id: 'c2',
        label: 'Ý b) Đổi vị trí một từ (ví dụ chuyển “ấy” lên sau “non” hoặc hoàn chỉnh thành câu)',
        keywords: ['lá non', 'chui ra', 'lòng mẹ'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Những chiếc lá non ấy mới chui ra từ lòng mẹ.',
      },
      {
        id: 'c3',
        label: 'Ý c) Thêm vị ngữ chỉ đặc điểm (xanh mướt, non tơ, mềm mại, mơn mởn...)',
        keywords: ['xanh', 'non tơ', 'mềm', 'đẹp', 'mơn mởn', 'tươi', 'nhỏ nhắn', 'đáng yêu', 'óng ánh'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Những chiếc lá non mới chui ra từ lòng mẹ ấy xanh mướt, non tơ.',
      },
      {
        id: 'c4',
        label: 'Ý d) Thêm vị ngữ chỉ hoạt động, trạng thái (đang rung rinh, ngơ ngác nhìn ngắm, đung đưa, đón nắng...)',
        keywords: ['đang', 'nhìn', 'đung đưa', 'rung rinh', 'đón', 'vươn', 'khe khẽ', 'ngơ ngác', 'nhảy múa', 'trò chuyện'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Những chiếc lá non mới chui ra từ lòng mẹ ấy đang ngơ ngác nhìn ngắm cảnh vật.',
      },
    ],
    modelAnswer: `a) Những chiếc lá non mới chui ra từ lòng mẹ. (bỏ từ “ấy” – hoặc: Những chiếc lá non mới chui ra từ lòng mẹ trông rất đẹp.)
b) Những chiếc lá non ấy mới chui ra từ lòng mẹ. (đổi vị trí từ “ấy” lên sau “lá non” để tách rõ CN và VN)
c) Những chiếc lá non mới chui ra từ lòng mẹ ấy xanh mướt, non tơ.
d) Những chiếc lá non mới chui ra từ lòng mẹ ấy đang ngơ ngác nhìn ngắm cảnh vật.`,
    hints: {
      step1: 'Ban đầu “Những chiếc lá non mới chui ra từ lòng mẹ ấy” mới là một cụm danh từ (vì từ “ấy” đóng khung cả cụm ở cuối).',
      step2: 'Nếu bỏ từ “ấy” hoặc chuyển “ấy” lên sau “lá non”, phần “mới chui ra từ lòng mẹ” trở thành Vị ngữ; còn ở c, d ta giữ nguyên cụm làm Chủ ngữ rồi thêm Vị ngữ phía sau.',
      step3: 'Gợi ý: c) ...xanh mướt, non tơ. d) ...đang ngơ ngác nhìn ngắm cảnh vật / đang rung rinh đón nắng sớm.',
    },
    rubricGuide: 'Thực hiện đúng đủ 4 cách biến đổi thành câu hoàn chỉnh, viết hoa đầu câu và có dấu chấm (mỗi ý 0,5 điểm).',
  },
  {
    id: 'tv_t20_t3_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan20',
    lessonId: 'tv_hk2_t20_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt: `Đặt 2 câu văn nâng cao theo yêu cầu sau và xác định rõ Chủ ngữ (CN) – Vị ngữ (VN):
a) Một câu đảo ngữ (Vị ngữ đứng trước Chủ ngữ) tả cảnh thiên nhiên hoặc khu vườn.
b) Một câu có Vị ngữ làm nhiệm vụ giới thiệu, nhận xét về một người thân trong gia đình.`,
    points: 2,
    minWords: 18,
    placeholder: 'Đặt câu và ghi chú rõ (CN), (VN) cho cả hai ý a) và b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Đặt được câu đảo ngữ tả thiên nhiên/khu vườn và xác định đúng VN – CN',
        keywords: ['vn', 'cn', 'vị ngữ', 'chủ ngữ'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Trên đồng, bỗng hiện ra (VN) / những chùm hoa vàng xinh xắn (CN).',
      },
      {
        id: 'c2',
        label: 'Ý b) Đặt được câu có Vị ngữ giới thiệu/nhận xét (có từ “là”) về người thân và xác định CN – VN',
        keywords: ['là', 'bố', 'mẹ', 'ông', 'bà', 'anh', 'chị', 'em'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Bố em (CN) / là chỗ dựa vững chắc nhất của cả gia đình (VN).',
      },
    ],
    modelAnswer: `a) Trên đồng, bỗng hiện ra (VN) / những chùm hoa vàng xinh xắn (CN).
b) Bố em (CN) / là chỗ dựa vững chắc nhất của cả gia đình (VN).`,
    hints: {
      step1: 'Câu đảo ngữ tả cảnh thường đưa động từ/tính từ (lắc lư, hiện ra, nở rộ, ríu rít...) lên trước danh từ chỉ sự vật.',
      step2: 'Câu có Vị ngữ giới thiệu, nhận xét thường sử dụng từ “là” (Bố em là..., Mẹ em là..., Ông nội em là...).',
      step3: 'Gợi ý: a) “Trên đồng, bỗng hiện ra (VN) / những chùm hoa vàng xinh xắn (CN).” b) “Bố em (CN) / là chỗ dựa vững chắc nhất của cả gia đình (VN).”',
    },
    rubricGuide: 'Mỗi ý đặt đúng yêu cầu ngữ pháp, giàu hình ảnh và chỉ rõ CN – VN (mỗi ý 1 điểm).',
  },

  // =========================================================================
  // TUẦN 20 · THỨ TƯ (tv_hk2_t20_t4)
  // =========================================================================
  {
    id: 'tv_t20_t4_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan20',
    lessonId: 'tv_hk2_t20_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T20_T4_TAMXUAN,
    prompt: `Đọc trích đoạn “Sự tích hoa Tầm Xuân” và trả lời các câu hỏi đọc hiểu & viết Phiếu đọc sách:
a) Chi tiết nào cho thấy sự dũng cảm và đức hi sinh cao đẹp của cô bé để cứu cô Mùa Xuân?
b) Em hiểu thế nào về câu nói: “Có điều kì diệu xảy đến với những người thực sự biết yêu thương: họ càng cho nhiều, họ càng có nhiều.”?
c) Phiếu đọc sách: Ghi rõ Tên câu chuyện, Tác giả và Điều làm em xúc động nhất.`,
    points: 3,
    minWords: 38,
    placeholder: 'Trả lời đầy đủ từng ý a), b) và hoàn thành Phiếu đọc sách ở ý c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Nêu được chi tiết cô bé khẩn cầu đốt cháy trái tim mình làm tan nhà ngục tuyết cứu cô Mùa Xuân',
        keywords: ['trái tim', 'cháy lên', 'ngọn lửa', 'củi khô', 'nhà ngục tuyết', 'mùa xuân', 'ngừng đập', 'khẩn cầu'],
        minMatches: 3,
        points: 1,
        sampleDetail:
          'Cô bé khẩn cầu tha thiết cho trái tim mình cháy lên thành ngọn lửa chói ngời, thiêu cháy bức thành củi khô làm tan nhà ngục tuyết để cô Mùa Xuân trở về, dù trái tim cô vĩnh viễn ngừng đập.',
      },
      {
        id: 'c2',
        label: 'Ý b) Hiểu được ý nghĩa câu nói: cho đi yêu thương chân thành sẽ nhận lại điều kì diệu, sự trân quý và giá trị bất tử',
        keywords: ['cho đi', 'yêu thương', 'nhận lại', 'kì diệu', 'trân quý', 'biết ơn', 'bất tử', 'hi sinh', 'tầm xuân'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Khi ta biết cho đi yêu thương chân thành, ta sẽ nhận lại những điều kì diệu đẹp đẽ: tình cảm trân quý, sự biết ơn và giá trị sống bất tử.',
      },
      {
        id: 'c3',
        label: 'Ý c) Điền đúng Phiếu đọc sách: Tên câu chuyện (Sự tích hoa Tầm Xuân), Tác giả (Hà Kim Chi) và điều xúc động nhất',
        keywords: ['tầm xuân', 'hà kim chi', 'dũng cảm', 'hi sinh', 'yêu thương', 'xúc động'],
        minMatches: 3,
        points: 1,
        sampleDetail:
          'Tên câu chuyện: Sự tích hoa Tầm Xuân (trích) | Tác giả: Hà Kim Chi | Điều xúc động nhất: Lòng dũng cảm và tình yêu thương hi sinh vì mọi người của cô bé.',
      },
    ],
    modelAnswer: `a) Chi tiết cho thấy sự dũng cảm và đức hi sinh cao đẹp của cô bé: Khi không tìm đâu ra lửa, cô bé nhận ra chỉ có trái tim mình mới có hơi ấm, liền khẩn cầu tha thiết cho trái tim cháy lên thành ngọn lửa chói ngời, thiêu cháy bức thành củi khô để nhà ngục tuyết tan ra và cô Mùa Xuân trở về, dù trái tim cô bé vĩnh viễn ngừng đập.
b) Câu nói có ý nghĩa: Khi ta biết cho đi yêu thương chân thành (dù phải hi sinh bản thân), ta sẽ nhận lại được những điều kì diệu đẹp đẽ là tình cảm trân quý, lòng biết ơn của mọi người và giá trị sống bất tử (như cô bé đã hoá thân thành loài hoa Tầm Xuân).
c) Phiếu đọc sách:
- Tên câu chuyện: Sự tích hoa Tầm Xuân (trích).
- Tác giả: Hà Kim Chi.
- Điều làm em xúc động nhất: Lòng dũng cảm phi thường và tình yêu thương, sự hi sinh cao đẹp của cô bé để mang Mùa Xuân trở về cho mọi người.`,
    hints: {
      step1: 'Đọc kĩ phần đầu đoạn trích để tìm hành động dũng cảm nhất của cô bé khi cần lửa đốt bức thành củi khô.',
      step2: 'Suy ngẫm mối liên hệ giữa “cho nhiều” (cô bé hi sinh trái tim) và “có nhiều” (được cô Mùa Xuân yêu quý, hoá thành loài hoa Tầm Xuân sống mãi trong lòng mọi người).',
      step3: 'Ở ý c, kiểm tra lại tên tác giả ghi ở cuối bài đọc (“Hà Kim Chi”) và viết trọn vẹn 3 mục của Phiếu đọc sách.',
    },
    rubricGuide: 'Ý a tìm đúng chi tiết hi sinh (1đ); ý b giải thích sâu sắc câu nói (1đ); ý c hoàn thành đủ 3 mục Phiếu đọc sách (1đ).',
  },
  {
    id: 'tv_t20_t4_b3a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan20',
    lessonId: 'tv_hk2_t20_t4',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'co_ban',
    prompt:
      'Xếp 9 từ dưới đây vào 3 nhóm từ loại thích hợp (Danh từ, Động từ, Tính từ):',
    instruction: 'Kéo hoặc chạm chọn từng từ vào đúng nhóm Danh từ, Động từ hoặc Tính từ.',
    points: 2.25,
    items: [
      { id: 'd1', label: 'ngọn lửa' },
      { id: 'd2', label: 'khẩn cầu' },
      { id: 'd3', label: 'ấm nóng' },
      { id: 'd4', label: 'trái tim' },
      { id: 'd5', label: 'bừng lên' },
      { id: 'd6', label: 'trắng muốt' },
      { id: 'd7', label: 'cô bé' },
      { id: 'd8', label: 'mọc lên' },
      { id: 'd9', label: 'kiên cường' },
    ],
    zones: [
      {
        id: 'dt',
        label: 'Danh từ',
        description: 'Từ chỉ sự vật, con người',
        acceptedItemIds: ['d1', 'd4', 'd7'],
        pointsPerItem: 0.25,
      },
      {
        id: 'dongt',
        label: 'Động từ',
        description: 'Từ chỉ hoạt động, trạng thái',
        acceptedItemIds: ['d2', 'd5', 'd8'],
        pointsPerItem: 0.25,
      },
      {
        id: 'tt',
        label: 'Tính từ',
        description: 'Từ chỉ đặc điểm, tính chất, màu sắc',
        acceptedItemIds: ['d3', 'd6', 'd9'],
        pointsPerItem: 0.25,
      },
    ],
    hints: {
      step1: 'Danh từ gọi tên sự vật/con người: ngọn lửa, trái tim, cô bé.',
      step2: 'Động từ chỉ hoạt động, quá trình diễn ra: khẩn cầu, bừng lên, mọc lên.',
      step3: 'Tính từ chỉ đặc điểm, phẩm chất, màu sắc: ấm nóng, trắng muốt, kiên cường.',
    },
    rubricGuide: 'Xếp đúng cả 9 từ vào 3 nhóm Danh từ, Động từ, Tính từ (mỗi từ đúng 0,25 điểm).',
  },
  {
    id: 'tv_t20_t4_b3b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan20',
    lessonId: 'tv_hk2_t20_t4',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'nang_cao',
    prompt:
      'Xác định từ loại (Danh từ, Động từ hay Tính từ) của từ đặt trong ngoặc kép ở mỗi câu sau:',
    expression: '',
    points: 1.5,
    steps: [
      {
        id: 'tl1',
        label: '1. Cô bé cảm nhận được nơi “ấm nóng” nhất là trái tim mình. → Từ “ấm nóng” là:',
        placeholder: 'Ví dụ: Tính từ',
        acceptedAnswers: ['Tính từ', 'TT'],
        displayAnswer: 'Tính từ (TT)',
        points: 0.5,
      },
      {
        id: 'tl2',
        label: '2. Ngọn lửa của lòng dũng cảm đã “yêu thương” và sưởi ấm cả mùa xuân. → Từ “yêu thương” là:',
        placeholder: 'Ví dụ: Động từ',
        acceptedAnswers: ['Động từ', 'ĐT'],
        displayAnswer: 'Động từ (ĐT)',
        points: 0.5,
      },
      {
        id: 'tl3',
        label: '3. Chúng ta luôn trân trọng tình “yêu thương” cao đẹp ấy. → Từ “yêu thương” (trong cụm “tình yêu thương”) là:',
        placeholder: 'Ví dụ: Danh từ',
        acceptedAnswers: ['Danh từ', 'DT'],
        displayAnswer: 'Danh từ (DT – đứng sau từ “tình”)',
        points: 0.5,
      },
    ],
    hints: {
      step1: 'Xét vị trí và từ đi kèm với từ trong ngoặc kép để xác định từ loại.',
      step2: '“ấm nóng” bổ nghĩa cho “nơi” và đứng trước “nhất” → Tính từ; sau “đã” là Động từ; sau “tình” là Danh từ.',
      step3: 'Đáp án: 1. Tính từ (TT); 2. Động từ (ĐT); 3. Danh từ (DT).',
    },
    rubricGuide: 'Xác định đúng từ loại của cả 3 câu (mỗi câu đúng 0,5 điểm).',
  },

  // =========================================================================
  // TUẦN 20 · THỨ NĂM (tv_hk2_t20_t5)
  // =========================================================================
  {
    id: 'tv_t20_t5_b1a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan20',
    lessonId: 'tv_hk2_t20_t5',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'van_dung',
    prompt:
      'Mở rộng vốn từ – Phân biệt nghĩa của tiếng “trông”: Xếp 8 từ sau vào đúng 2 nhóm nghĩa:',
    instruction: 'Đặt các từ có tiếng “trông” nghĩa là chăm sóc, giữ gìn vào nhóm 1 và các từ còn lại vào nhóm 2.',
    points: 2,
    items: [
      { id: 'tr1', label: 'trông nhà' },
      { id: 'tr2', label: 'trông mong' },
      { id: 'tr3', label: 'trông nom' },
      { id: 'tr4', label: 'trông cậy' },
      { id: 'tr5', label: 'trông em' },
      { id: 'tr6', label: 'trông coi' },
      { id: 'tr7', label: 'trông đợi' },
      { id: 'tr8', label: 'trông thấy' },
    ],
    zones: [
      {
        id: 'cham_soc',
        label: '“trông” nghĩa là chăm sóc, giữ gìn',
        description: 'Gồm các từ chỉ việc coi sóc, giữ gìn người hoặc nhà cửa, đồ đạc',
        acceptedItemIds: ['tr1', 'tr3', 'tr5', 'tr6'],
        pointsPerItem: 0.25,
      },
      {
        id: 'nghia_khac',
        label: '“trông” mang nghĩa khác (nhìn / mong đợi / nhờ cậy)',
        description: 'Gồm các từ chỉ hoạt động nhìn thấy, mong chờ hoặc tin cậy',
        acceptedItemIds: ['tr2', 'tr4', 'tr7', 'tr8'],
        pointsPerItem: 0.25,
      },
    ],
    hints: {
      step1: 'Tiếng “trông” có nhiều nghĩa: (1) chăm sóc, giữ gìn; (2) nhìn; (3) mong đợi; (4) nhờ cậy.',
      step2: 'Kiểm tra từng từ: trông nhà, trông nom, trông em, trông coi đều có nghĩa là chăm sóc, giữ gìn.',
      step3: 'Nhóm chăm sóc, giữ gìn: trông nhà, trông nom, trông em, trông coi. Nhóm nghĩa khác: trông mong, trông cậy, trông đợi, trông thấy.',
    },
    rubricGuide: 'Phân loại chính xác cả 8 từ có tiếng “trông” (mỗi từ đúng 0,25 điểm).',
  },
  {
    id: 'tv_t20_t5_b1b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan20',
    lessonId: 'tv_hk2_t20_t5',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: `NHÓM TỪ CÓ TIẾNG “TRÔNG” NGHĨA LÀ CHĂM SÓC, GIỮ GÌN:
trông nhà  •  trông nom  •  trông em  •  trông coi`,
    prompt:
      'Chọn một từ ở khung trên để đặt 1 câu hoàn chỉnh, sau đó xác định rõ Chủ ngữ (CN) và Vị ngữ (VN) của câu vừa đặt:',
    points: 1,
    minWords: 8,
    placeholder: 'Ví dụ: Em (CN) / ở nhà trông em giúp mẹ (VN).',
    criteria: [
      {
        id: 'c1',
        label: 'Dùng đúng một từ mang nghĩa chăm sóc, giữ gìn (trông nhà / trông nom / trông em / trông coi)',
        keywords: ['trông nhà', 'trông nom', 'trông em', 'trông coi'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Câu có dùng một trong các từ: trông nhà, trông nom, trông em, trông coi.',
      },
      {
        id: 'c2',
        label: 'Xác định rõ Chủ ngữ (CN) và Vị ngữ (VN) của câu vừa đặt',
        keywords: ['cn', 'vn', 'chủ ngữ', 'vị ngữ'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Em (CN) / ở nhà trông em giúp mẹ (VN).',
      },
    ],
    modelAnswer: 'Em (CN) / ở nhà trông em giúp mẹ (VN).',
    hints: {
      step1: 'Chọn một trong 4 từ ở nhóm chăm sóc, giữ gìn: trông nhà, trông nom, trông em, trông coi.',
      step2: 'Đặt một câu ngắn gọn, đúng ngữ pháp, viết hoa đầu câu và có dấu chấm cuối câu.',
      step3: 'Ghi rõ (CN) và (VN), ví dụ: “Em (CN) / ở nhà trông em giúp mẹ (VN).”',
    },
    rubricGuide: 'Đặt câu đúng từ yêu cầu (0,5đ) và phân tích đúng CN – VN (0,5đ).',
  },
  {
    id: 'tv_t20_t5_b2a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan20',
    lessonId: 'tv_hk2_t20_t5',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T20_T5_COC_BLANK,
    prompt:
      'Chọn 6 từ ngữ trong kho từ cho sẵn điền vào chỗ trống để hoàn thiện đoạn văn nêu cảm xúc về nhân vật Cóc (truyện Cóc kiện trời):',
    expression: '',
    points: 3,
    steps: [
      {
        id: 'c1',
        label: 'Chỗ trống (1): ...về sự dũng cảm và (1)',
        placeholder: 'Nhập từ điền vào (1)',
        acceptedAnswers: ['mưu trí'],
        displayAnswer: 'mưu trí',
        points: 0.5,
      },
      {
        id: 'c2',
        label: 'Chỗ trống (2): Cóc vốn là một con vật nhỏ bé và (2)',
        placeholder: 'Nhập từ điền vào (2)',
        acceptedAnswers: ['xấu xí'],
        displayAnswer: 'xấu xí',
        points: 0.5,
      },
      {
        id: 'c3',
        label: 'Chỗ trống (3): ...vì Trời lâu ngày không (3), khiến hạ giới bị hạn lớn...',
        placeholder: 'Nhập từ điền vào (3)',
        acceptedAnswers: ['mưa'],
        displayAnswer: 'mưa',
        points: 0.5,
      },
      {
        id: 'c4',
        label: 'Chỗ trống (4): ...muôn loài đều (4)',
        placeholder: 'Nhập từ điền vào (4)',
        acceptedAnswers: ['khổ sở'],
        displayAnswer: 'khổ sở',
        points: 0.5,
      },
      {
        id: 'c5',
        label: 'Chỗ trống (5): ...cóc đã biết (5) một lực lượng đoàn kết cùng mình.',
        placeholder: 'Nhập từ điền vào (5)',
        acceptedAnswers: ['tập hợp'],
        displayAnswer: 'tập hợp',
        points: 0.5,
      },
      {
        id: 'c6',
        label: 'Chỗ trống (6): ...của cóc sau (6) ấy!',
        placeholder: 'Nhập từ điền vào (6)',
        acceptedAnswers: ['cuộc chiến đấu'],
        displayAnswer: 'cuộc chiến đấu',
        points: 0.5,
      },
    ],
    hints: {
      step1: 'Dựa vào nội dung truyện cổ tích “Cóc kiện trời” và ngữ cảnh xung quanh mỗi chỗ trống.',
      step2: 'Ngoại hình Cóc: nhỏ bé và “xấu xí”; Trời lâu ngày không “mưa” khiến muôn loài “khổ sở”.',
      step3: 'Thứ tự điền đúng: (1) mưu trí; (2) xấu xí; (3) mưa; (4) khổ sở; (5) tập hợp; (6) cuộc chiến đấu.',
    },
    rubricGuide: 'Điền đúng cả 6 chỗ trống trong đoạn văn về nhân vật Cóc (mỗi chỗ đúng 0,5 điểm).',
  },
  {
    id: 'tv_t20_t5_b2b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan20',
    lessonId: 'tv_hk2_t20_t5',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T20_T5_COC_FULL,
    prompt:
      'Chỉ ra bố cục 3 phần của đoạn văn cảm xúc về nhân vật Cóc trong khung (nhập số thứ tự câu):',
    expression: '',
    points: 1.5,
    steps: [
      {
        id: 'bc1',
        label: 'Câu Mở đầu là câu số:',
        placeholder: 'Ví dụ: 1',
        acceptedAnswers: ['1', 'câu 1', 'câu số 1'],
        displayAnswer: 'Câu 1',
        points: 0.5,
      },
      {
        id: 'bc2',
        label: 'Phần Triển khai gồm các câu:',
        placeholder: 'Ví dụ: 2, 3, 4, 5',
        acceptedAnswers: ['2, 3, 4, 5', '2 3 4 5', '2-5', '2 đến 5', 'từ câu 2 đến câu 5', 'câu 2, 3, 4, 5'],
        displayAnswer: 'Các câu 2, 3, 4, 5',
        points: 0.5,
      },
      {
        id: 'bc3',
        label: 'Câu Kết thúc là câu số:',
        placeholder: 'Ví dụ: 6',
        acceptedAnswers: ['6', 'câu 6', 'câu số 6'],
        displayAnswer: 'Câu 6',
        points: 0.5,
      },
    ],
    hints: {
      step1: 'Đoạn văn có 6 câu được đánh số sẵn ở khung ngữ liệu.',
      step2: 'Câu 1 giới thiệu nhân vật và ấn tượng khái quát; câu 6 khẳng định lại sự khâm phục.',
      step3: 'Mở đầu: câu 1; Triển khai: các câu 2, 3, 4, 5; Kết thúc: câu 6.',
    },
    rubricGuide: 'Xác định đúng số thứ tự câu của cả 3 phần Mở đầu, Triển khai, Kết thúc (mỗi phần 0,5 điểm).',
  },
  {
    id: 'tv_t20_t5_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan20',
    lessonId: 'tv_hk2_t20_t5',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: `GỢI Ý NHÂN VẬT VĂN HỌC:
Cô bé trong truyện “Sự tích hoa Tầm Xuân” (đã khẩn cầu đốt cháy trái tim ấm nóng của mình để làm tan nhà ngục tuyết, cứu cô Mùa Xuân trở về) hoặc một nhân vật văn học khác mà em yêu thích.`,
    prompt: `Tìm ý nhanh (3 phần) cho đoạn văn nêu tình cảm, cảm xúc về nhân vật cô bé trong truyện “Sự tích hoa Tầm Xuân” hoặc một nhân vật văn học em yêu thích:
a) Mở đầu (Giới thiệu nhân vật & câu chuyện, ý kiến khái quát)
b) Triển khai (Điều ấn tượng về hành động/tính cách & cảm xúc của em)
c) Kết thúc (Đánh giá về nhân vật & khẳng định lại tình cảm của em)`,
    points: 3,
    minWords: 30,
    placeholder: 'Lập dàn ý chi tiết cho từng phần a) Mở đầu, b) Triển khai, c) Kết thúc...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Mở đầu: Giới thiệu tên nhân vật, tên câu chuyện và tình cảm/ấn tượng khái quát',
        keywords: ['cô bé', 'tầm xuân', 'nhân vật', 'truyện', 'cảm phục', 'yêu thích', 'ấn tượng'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Giới thiệu cô bé trong truyện “Sự tích hoa Tầm Xuân” và niềm cảm phục khái quát.',
      },
      {
        id: 'c2',
        label: 'Ý b) Triển khai: Nêu chi tiết hành động/tính cách ấn tượng và cảm xúc cụ thể',
        keywords: ['dũng cảm', 'hi sinh', 'trái tim', 'mùa xuân', 'xúc động', 'trân trọng', 'nhân hậu', 'thông minh', 'hành động'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Ấn tượng về sự dũng cảm đốt cháy trái tim cứu cô Mùa Xuân; cảm xúc xúc động, khâm phục, trân trọng tấm lòng nhân hậu.',
      },
      {
        id: 'c3',
        label: 'Ý c) Kết thúc: Đánh giá ý nghĩa nhân vật và khẳng định lại tình cảm của em',
        keywords: ['bài học', 'yêu thương', 'khâm phục', 'biết ơn', 'trân trọng', 'mãi mãi', 'nhớ', 'yêu quý'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Khẳng định bài học về sức mạnh của tình yêu thương và niềm trân quý dành cho nhân vật.',
      },
    ],
    modelAnswer: `a) Mở đầu: Giới thiệu nhân vật cô bé trong câu chuyện “Sự tích hoa Tầm Xuân” và niềm cảm phục, xúc động sâu sắc của em.
b) Triển khai: Nêu chi tiết ấn tượng về hành động dũng cảm của cô bé khi khẩn cầu đốt cháy trái tim nhỏ bé của mình để làm tan nhà ngục tuyết, cứu cô Mùa Xuân trở về; bày tỏ cảm xúc xúc động, khâm phục trước đức hi sinh cao đẹp và lòng nhân hậu của cô bé.
c) Kết thúc: Khẳng định bài học sâu sắc về sức mạnh kì diệu của tình yêu thương (“cho đi nhiều sẽ nhận lại nhiều”) và tình cảm trân trọng, biết ơn mãi dành cho nhân vật.`,
    hints: {
      step1: 'Gợi ý chọn ngay nhân vật cô bé trong truyện “Sự tích hoa Tầm Xuân” em vừa đọc ở Phiếu Thứ Tư.',
      step2: 'Ghi ngắn gọn các ý chính theo 3 phần: Mở đầu (ai, truyện nào), Triển khai (làm gì, phẩm chất gì, em cảm thấy thế nào), Kết thúc (bài học & tình cảm).',
      step3: 'Dùng các từ ngữ nêu cảm xúc như: cảm phục, xúc động, trân trọng, ngưỡng mộ, biết ơn.',
    },
    rubricGuide: 'Hoàn thành đầy đủ 3 phần tìm ý rõ ràng, bám sát nhân vật văn học (mỗi phần 1 điểm).',
  },

  // =========================================================================
  // TUẦN 20 · THỨ SÁU (tv_hk2_t20_t6)
  // =========================================================================
  {
    id: 'tv_t20_t6_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan20',
    lessonId: 'tv_hk2_t20_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Tìm Chủ ngữ hoặc Vị ngữ thích hợp để hoàn thành 4 câu văn giàu hình ảnh sau:
a) ... nhẹ lan khắp đó đây. (Thêm Chủ ngữ)
b) Con chuồn chuồn đỏ chót ... (Thêm Vị ngữ)
c) ... bỗng vang lên. (Thêm Chủ ngữ)
d) Trong câu chuyện Hoa Tầm Xuân, cô bé ... (Thêm Vị ngữ nêu đặc điểm)`,
    points: 2,
    minWords: 22,
    placeholder: 'Viết trọn vẹn từng câu văn hoàn chỉnh cho 4 ý a), b), c), d)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Bổ sung Chủ ngữ phù hợp cho “... nhẹ lan khắp đó đây.”',
        keywords: ['nhẹ lan khắp đó đây'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Hương thơm dịu nhẹ của hoa bưởi nhẹ lan khắp đó đây.',
      },
      {
        id: 'c2',
        label: 'Ý b) Bổ sung Vị ngữ gợi tả cho “Con chuồn chuồn đỏ chót ...”',
        keywords: ['con chuồn chuồn đỏ chót'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Con chuồn chuồn đỏ chót đậu nhẹ trên ngọn cỏ ven ao.',
      },
      {
        id: 'c3',
        label: 'Ý c) Bổ sung Chủ ngữ chỉ âm thanh cho “... bỗng vang lên.”',
        keywords: ['bỗng vang lên'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Tiếng trống trường rộn rã bỗng vang lên.',
      },
      {
        id: 'c4',
        label: 'Ý d) Bổ sung Vị ngữ nêu đặc điểm cho cô bé trong truyện Hoa Tầm Xuân',
        keywords: ['cô bé', 'dũng cảm', 'nhân hậu', 'cao đẹp', 'kiên cường', 'tốt bụng', 'đáng quý', 'giàu lòng'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Trong câu chuyện Hoa Tầm Xuân, cô bé vô cùng dũng cảm và giàu lòng nhân hậu.',
      },
    ],
    modelAnswer: `a) Hương thơm dịu nhẹ của hoa bưởi nhẹ lan khắp đó đây.
b) Con chuồn chuồn đỏ chót đậu nhẹ trên ngọn cỏ ven ao.
c) Tiếng trống trường rộn rã bỗng vang lên.
d) Trong câu chuyện Hoa Tầm Xuân, cô bé vô cùng dũng cảm và giàu lòng nhân hậu.`,
    hints: {
      step1: 'Đọc kĩ phần cho sẵn để xác định cần thêm Chủ ngữ (a, c) hay Vị ngữ (b, d).',
      step2: 'Chọn hình ảnh sinh động: hương hoa (nhẹ lan), đậu/bay lượn (chuồn chuồn), tiếng trống/tiếng chim (vang lên).',
      step3: 'Ở câu d, chú ý yêu cầu Vị ngữ nêu đặc điểm (dùng tính từ như: vô cùng dũng cảm, giàu lòng nhân hậu, kiên cường...).',
    },
    rubricGuide: 'Hoàn chỉnh đủ 4 câu đúng thành phần CN/VN, giàu hình ảnh và đúng chính tả (mỗi câu 0,5 điểm).',
  },
  {
    id: 'tv_t20_t6_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan20',
    lessonId: 'tv_hk2_t20_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: `HAI CÂU CHỦ ĐỀ GỢI Ý (Chọn 1 trong 2):
(1) Nhân vật cô bé trong truyện Hoa Tầm Xuân để lại trong em niềm cảm phục sâu sắc.
(2) Trong gia đình, bố (hoặc mẹ/ông/bà) là người luôn sưởi ấm trái tim em bằng tình yêu thương.`,
    prompt:
      'Chọn 1 trong 2 câu chủ đề trong khung gợi ý và viết thêm 1 câu kết thúc khẳng định tình cảm, cảm xúc của em:',
    points: 1,
    minWords: 10,
    placeholder: 'Ghi câu chủ đề em chọn (hoặc nêu rõ chọn câu 1/2) rồi viết 1 câu kết thúc giàu cảm xúc...',
    criteria: [
      {
        id: 'c1',
        label: 'Thể hiện rõ đối tượng (cô bé Hoa Tầm Xuân hoặc bố/mẹ/ông/bà)',
        keywords: ['cô bé', 'tầm xuân', 'bố', 'mẹ', 'ông', 'bà'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Nêu rõ đối tượng cô bé (Hoa Tầm Xuân) hoặc người thân (bố/mẹ/ông/bà).',
      },
      {
        id: 'c2',
        label: 'Dùng từ ngữ khẳng định tình cảm, cảm xúc mạnh mẽ (vô cùng, khâm phục, biết ơn, yêu thương, biết bao, biết nhường nào...)',
        keywords: ['vô cùng', 'khâm phục', 'cảm phục', 'biết ơn', 'yêu thương', 'kính trọng', 'biết bao', 'biết nhường nào', 'trân trọng'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Em vô cùng khâm phục và biết ơn tấm lòng cao đẹp của cô bé biết nhường nào!',
      },
    ],
    modelAnswer:
      'Chọn câu chủ đề (1): Em vô cùng khâm phục và biết ơn tấm lòng cao đẹp của cô bé trong truyện Hoa Tầm Xuân biết nhường nào!',
    hints: {
      step1: 'Chọn một câu chủ đề phù hợp với đoạn văn em định viết ở Bài 3.',
      step2: 'Dùng kiểu câu cảm có từ ngữ bộc lộ cảm xúc mạnh (“vô cùng”, “biết nhường nào!”, “biết bao!”).',
      step3: 'Gợi ý: “Em vô cùng khâm phục và biết ơn tấm lòng cao đẹp của cô bé biết nhường nào!” hoặc “Em yêu thương và kính trọng bố biết bao!”',
    },
    rubricGuide: 'Viết được 1 câu kết thúc tương ứng đúng câu chủ đề đã chọn, giàu cảm xúc và đúng dấu câu (1 điểm).',
  },
  {
    id: 'tv_t20_t6_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan20',
    lessonId: 'tv_hk2_t20_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt:
      'Thực hành viết đoạn văn (8–10 câu) nêu tình cảm, cảm xúc của em về một người gần gũi, thân thiết HOẶC về nhân vật cô bé trong truyện Hoa Tầm Xuân (đảm bảo đủ 3 phần, có ít nhất 1 câu có vị ngữ nêu đặc điểm và 1 từ ngữ trực tiếp bộc lộ cảm xúc):',
    points: 4,
    minWords: 70,
    placeholder:
      'Viết đoạn văn hoàn chỉnh 8–10 câu (đủ Mở đầu – Triển khai – Kết thúc), có ít nhất 1 câu có vị ngữ nêu đặc điểm và từ ngữ trực tiếp bộc lộ cảm xúc...',
    criteria: [
      {
        id: 'c1',
        label: 'Mở đầu giới thiệu rõ người thân gần gũi hoặc nhân vật cô bé Hoa Tầm Xuân và tình cảm khái quát',
        keywords: ['cô bé', 'tầm xuân', 'bố', 'mẹ', 'ông', 'bà', 'yêu quý', 'cảm phục', 'yêu thương', 'gần gũi'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Mở đầu giới thiệu người thân hoặc nhân vật cô bé trong truyện Hoa Tầm Xuân và ấn tượng khái quát.',
      },
      {
        id: 'c2',
        label: 'Triển khai nêu được đặc điểm nổi bật (có câu có vị ngữ nêu đặc điểm) và việc làm/kỉ niệm ấn tượng',
        keywords: ['dũng cảm', 'nhân hậu', 'hiền hậu', 'ấm áp', 'chăm sóc', 'trái tim', 'mùa xuân', 'hi sinh', 'kỉ niệm', 'ân cần', 'nụ cười'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Nêu đặc điểm nổi bật (dũng cảm, giàu lòng nhân hậu / hiền hậu, ấm áp) cùng hành động, kỉ niệm cụ thể.',
      },
      {
        id: 'c3',
        label: 'Có sử dụng từ ngữ trực tiếp bộc lộ cảm xúc (cảm phục, xúc động, yêu quý, trân trọng, vô cùng, biết nhường nào...)',
        keywords: ['cảm phục', 'khâm phục', 'xúc động', 'yêu quý', 'trân trọng', 'vô cùng', 'biết nhường nào', 'biết bao', 'biết ơn', 'tự hào'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Dùng tự nhiên các từ ngữ bộc lộ cảm xúc trực tiếp (cảm phục, xúc động, trân trọng, vô cùng, biết nhường nào...).',
      },
      {
        id: 'c4',
        label: 'Kết thúc khẳng định lại tình cảm, bài học hoặc lời chúc ý nghĩa',
        keywords: ['bài học', 'mãi mãi', 'nhớ mãi', 'chúc', 'mong', 'biết ơn', 'trân quý', 'yêu thương', 'sức khoẻ', 'sức khỏe'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'Kết đoạn khẳng định tình cảm bền chặt, bài học rút ra hoặc lời chúc tốt đẹp.',
      },
    ],
    modelAnswer: `Nhân vật cô bé trong câu chuyện “Sự tích hoa Tầm Xuân” để lại trong em niềm cảm phục sâu sắc. Dù còn nhỏ tuổi, cô bé vô cùng dũng cảm và giàu lòng nhân hậu. Trên hành trình gian nan đi tìm cô Mùa Xuân, cô đã kiên trì gom nhặt từng cành củi khô suốt bao ngày mà không hề nản chí. Chi tiết khiến em xúc động nhất là khi không tìm thấy lửa, cô bé đã khẩn cầu tha thiết cho chính trái tim ấm nóng của mình cháy lên thành ngọn lửa chói ngời. Ngọn lửa ấy đã làm tan chảy nhà ngục tuyết lạnh giá, mang cô Mùa Xuân trở về với muôn loài dù trái tim cô vĩnh viễn ngừng đập. Giọt nước mắt của cô Mùa Xuân biến bông hoa bên ụ tro thành loài hoa Tầm Xuân trắng muốt, mềm mại và tinh khôi. Hình ảnh cô bé hi sinh vì hạnh phúc của mọi người thật cao đẹp và đáng trân trọng. Câu chuyện giúp em thấm thía bài học kì diệu rằng ai biết cho đi yêu thương chân thành sẽ nhận lại sự trân quý bất tử. Em vô cùng khâm phục, biết ơn và sẽ nhớ mãi tấm lòng cao đẹp của cô bé hoa Tầm Xuân biết nhường nào!`,
    hints: {
      step1: 'Chọn một trong hai đề tài em chuẩn bị tốt nhất: người thân gần gũi hoặc nhân vật cô bé trong truyện “Sự tích hoa Tầm Xuân”.',
      step2: 'Viết đủ 8–10 câu theo bố cục 3 phần (Mở đầu – Triển khai – Kết thúc), trong đó cài ít nhất 1 câu có vị ngữ nêu đặc điểm (ví dụ: “Cô bé vô cùng dũng cảm và giàu lòng nhân hậu.”).',
      step3: 'Kiểm tra lại các từ ngữ bộc lộ cảm xúc trực tiếp (cảm phục, xúc động, trân trọng, yêu quý, vô cùng, biết nhường nào...) và chính tả trước khi nộp bài.',
    },
    rubricGuide: 'Đủ 8–10 câu, đủ 3 phần rõ ràng, có ít nhất 1 câu dùng vị ngữ nêu đặc điểm và từ ngữ trực tiếp bộc lộ cảm xúc.',
  },
];
