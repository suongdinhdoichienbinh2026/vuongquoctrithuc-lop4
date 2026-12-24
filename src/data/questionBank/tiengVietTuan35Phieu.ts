import { Question } from '../../types/curriculum';

// =========================================================================
// NGỮ LIỆU ĐỌC HIỂU — BỘ PHIẾU LUYỆN TẬP MỞ RỘNG – NÂNG CAO TUẦN 35
// Chủ điểm: Ôn tập và Đánh giá cuối năm (5 phiếu: Thứ Hai – Thứ Sáu)
// =========================================================================

const PASSAGE_T35_T2_B2_SENTENCES = `CÁC CÂU VĂN CÓ TRẠNG NGỮ (Bài 2 – Thứ Hai)
a) Khi phương đông vừa vẩn bụi hồng, con hoạ mi ấy lại hót vang lừng.
b) Để làm ra buồng ra nải, cây chuối mẹ phải đưa hoa chúc xuôi sang một phía.
c) Bằng một giọng ca đầy nội lực, nữ ca sĩ đã chinh phục được trái tim khán giả.
d) Dưới tán phượng vĩ, các cô cậu học trò ríu rít chuyện trò.
e) Nhờ mưa phùn mùa xuân, bụi hoa hồng chưa bao giờ lại long lanh đến vậy.`;

const PASSAGE_T35_T3_B1B_PUNCT = `ĐOẠN VĂN CẦN ĐIỀN DẤU NGOẶC KÉP (“ ”), DẤU HAI CHẤM (:) HOẶC DẤU GẠCH NGANG (–)
Trong cuốn sách [1] Những bức thư giải Nhất Việt Nam [2], có nhiều bức thư xúc động về những chủ đề khác nhau như [3]
[4] Thư gửi cho một người bạn để bạn hiểu về đất nước mình.
[5] Thư gửi người mà tôi ngưỡng mộ nhất.
[6] Thư gửi cho một bạn nhỏ không có nhà.`;

const PASSAGE_T35_T3_B2_SENTENCES = `CÁC CÂU VĂN PHÂN BIỆT TỪ LOẠI THEO NGỮ CẢNH (Bài 2 – Thứ Ba)
a) Chúng ta ngồi vào “BÀN” để “BÀN” công việc.
b) Ánh nắng “CHIẾU” qua cửa sổ, lên cả mặt “CHIẾU”.
c) Nam “ƯỚC MƠ” trở thành phi công vũ trụ. “ƯỚC MƠ” đó của Nam thật đẹp.
d) Cô giáo “YÊU CẦU” học sinh đọc kĩ bài toán. Bài toán đó có hai “YÊU CẦU” cần thực hiện.`;

const PASSAGE_T35_T4_MAGIENLANG = `ĐOẠN VĂN “CHUYẾN THÁM HIỂM MA-GIEN-LĂNG” (SGK tr. 140–141)
“Ngày 20 tháng 9 năm 1519, từ cảng Xê-vi-la (Tây Ban Nha), Ma-gien-lăng dẫn đầu đoàn thám hiểm gồm 5 chiếc thuyền vượt Đại Tây Dương. Khi tới gần mỏm cực nam châu Mỹ, đoàn thám hiểm phát hiện một eo biển dẫn tới một đại dương mênh mông. Suốt hơn ba tháng lênh đênh, trời yên biển lặng nên Ma-gien-lăng đặt tên cho đại dương mới là Thái Bình Dương. Đi qua vùng biển châu Á (đảo Ma-tan), dù Ma-gien-lăng đã hi sinh, những thuỷ thủ còn lại vẫn tiếp tục vượt Ấn Độ Dương trở về châu Âu vào năm 1522, hoàn thành chuyến đi vòng quanh thế giới đầu tiên bằng đường biển.”`;

const PASSAGE_T35_T4_SODO_BLANK = `ĐOẠN VĂN “CHUYẾN THÁM HIỂM MA-GIEN-LĂNG” & SƠ ĐỒ HÀNH TRÌNH (SGK tr. 140–141)
Kho từ ngữ cho sẵn: Châu Mỹ, Châu Á, Châu Âu

“Ngày 20 tháng 9 năm 1519, từ cảng Xê-vi-la (Tây Ban Nha), Ma-gien-lăng dẫn đầu đoàn thám hiểm gồm 5 chiếc thuyền vượt Đại Tây Dương. Khi tới gần mỏm cực nam châu Mỹ, đoàn thám hiểm phát hiện một eo biển dẫn tới một đại dương mênh mông. Suốt hơn ba tháng lênh đênh, trời yên biển lặng nên Ma-gien-lăng đặt tên cho đại dương mới là Thái Bình Dương. Đi qua vùng biển châu Á (đảo Ma-tan), dù Ma-gien-lăng đã hi sinh, những thuỷ thủ còn lại vẫn tiếp tục vượt Ấn Độ Dương trở về châu Âu vào năm 1522, hoàn thành chuyến đi vòng quanh thế giới đầu tiên bằng đường biển.”

Sơ đồ hành trình: Châu Âu → Đại Tây Dương → (1) ............... → Thái Bình Dương → (2) ............... → Ấn Độ Dương → (3) ...............`;

const PASSAGE_T35_T4_NHANHOA_BLANK = `ĐOẠN VĂN SỬ DỤNG BIỆN PHÁP NHÂN HOÁ (Từ và câu NC 4, tr. 129–130)
Kho từ ngữ cho sẵn: tinh nghịch, lẩn trốn, lắng nghe, thì thào, náo nức

“Những giọt sương nằm nghiêng nghiêng trên phiến lá, (1) ............... tiếng đêm thì thầm. Sương nghe tiếng (2) ............... của chị gió. Sương nghe tiếng của mầm xanh (3) ............... trò chuyện trong lòng đất. Rồi bình minh đến chơi, hạt nắng (4) ............... khẽ chạm vào, giọt sương (5) ............... vào lòng đất mát lành.”`;

const PASSAGE_T35_T5_HATMAM = `CÂU CHUYỆN “CÂU CHUYỆN CỦA HAI HẠT MẦM” (Chinh phục Tiếng Việt 4, tr. 19)
“Có hai hạt mầm nằm cạnh nhau trên một mảnh đất màu mỡ. Hạt mầm thứ nhất nói: Tôi muốn lớn lên thật nhanh. Tôi muốn bén rễ sâu xuống lòng đất và đâm chồi nảy lộc xuyên qua lớp đất cứng phía trên... Tôi muốn nở ra những cánh hoa dịu dàng như dấu hiệu chào đón mùa xuân... Và rồi hạt mầm mọc lên. Hạt mầm thứ hai bảo: – Tôi sợ lắm. Nếu bén những nhánh rễ vào lòng đất sâu bên dưới, tôi không biết sẽ gặp phải điều gì ở nơi tối tăm đó. Và giả như những chồi non của tôi có mọc ra, đám côn trùng sẽ kéo đến và nuốt ngay lấy chúng. Không, tốt hơn hết là tôi nên nằm ở đây cho đến khi cảm thấy thật an toàn đã. Thế rồi hạt mầm thứ hai nằm im chờ đợi. Một ngày nọ, chú gà đi bới đất tìm giun ăn, đã nhặt được hạt mầm nằm im và nuốt chửng.”`;

const PASSAGE_T35_T6_DEBAI = `ĐỀ BÀI & TIÊU CHÍ TỰ ĐỌC SOÁT BÀI VIẾT ĐÁNH GIÁ CUỐI NĂM (SGK tr. 141 – Phiếu Thứ Sáu)
Chọn 1 trong 2 đề bài:
• Đề 1: Viết bài văn miêu tả một cây hoa mà em thấy ở trường, trong vườn nhà hoặc trên đường đi học.
• Đề 2: Hãy tưởng tượng em tham gia đoàn thám hiểm của Ma-gien-lăng và vừa trở về đất liền, có nhiều người ra đón em. Kể lại cuộc gặp gỡ đó.

Tiêu chí tự đọc soát & đánh giá bài viết cuối năm (Bài 3):
[ ] Đủ bố cục 3 phần (Mở bài – Thân bài – Kết bài), nội dung bám sát đúng đề đã chọn.
[ ] Nếu chọn Đề 1: Tả nổi bật cây hoa bằng nhiều giác quan, có sự vật liên quan và hình ảnh so sánh/nhân hoá.
[ ] Nếu chọn Đề 2: Giữ đúng ngôi kể thứ nhất, kể chân thực niềm vui gặp gỡ và niềm tự hào sau chuyến thám hiểm.
[ ] Ngữ pháp & Chính tả: Câu đủ CN–VN, có Trạng ngữ và dấu câu phù hợp, viết hoa đúng danh từ riêng, sạch đẹp.`;

export const TIENG_VIET_TUAN35_PHIEU_QUESTIONS: Question[] = [
  // =========================================================================
  // TUẦN 35 · THỨ HAI (tv_hk2_t35_t2) — Ôn tập CN–VN & Các loại Trạng ngữ
  // =========================================================================
  {
    id: 'tv_t35_t2_b1a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan35',
    lessonId: 'tv_hk2_t35_t2',
    examIds: [],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    prompt: 'Nối Chủ ngữ ở cột trái với Vị ngữ thích hợp ở cột phải để tạo thành câu hoàn chỉnh:',
    instruction: 'Chọn từng Chủ ngữ ở cột trái rồi nối với Vị ngữ phù hợp ở cột phải.',
    leftColumnTitle: 'Chủ ngữ',
    rightColumnTitle: 'Vị ngữ',
    points: 2,
    pairs: [
      { id: 'cn1', leftText: '1) Những đám mây trắng', rightText: 'nhởn nhơ bay trên bầu trời.' },
      { id: 'cn2', leftText: '2) Đàn bướm vàng', rightText: 'lượn bên những bông hoa.' },
      { id: 'cn3', leftText: '3) Cây bàng trước ngõ', rightText: 'đang nảy những chồi non.' },
      { id: 'cn4', leftText: '4) Những ô cửa kính', rightText: 'lấp loáng những mảng màu sặc sỡ.' },
    ],
    rightOrder: ['cn3', 'cn4', 'cn1', 'cn2'],
    hints: {
      step1: '“Những đám mây trắng” → nhởn nhơ bay trên bầu trời; “Đàn bướm vàng” → lượn bên những bông hoa.',
      step2: '“Cây bàng trước ngõ” → đang nảy những chồi non; “Những ô cửa kính” → lấp loáng những mảng màu sặc sỡ.',
      step3: 'Kiểm tra lại từng câu sau khi nối để thấy tròn nghĩa, tự nhiên.',
    },
    rubricGuide: 'Nối chính xác cả 4 cặp Chủ ngữ – Vị ngữ (mỗi cặp 0,5 điểm).',
  },
  {
    id: 'tv_t35_t2_b1b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan35',
    lessonId: 'tv_hk2_t35_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    prompt: `Thêm Chủ ngữ hoặc Vị ngữ thích hợp vào chỗ trống để hoàn thành mỗi câu sau:
a) Nhà văn Tô Hoài ......................................................................................
b) ........................................................ thường nở hoa đỏ rực vào mùa hè.
c) ........................................................ hay nhặt những cánh hoa phượng ép vào trang sổ.`,
    points: 1.5,
    minWords: 18,
    placeholder: 'Viết hoàn chỉnh từng câu a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Thêm Vị ngữ phù hợp cho Chủ ngữ “Nhà văn Tô Hoài” (ví dụ: là tác giả của tác phẩm “Dế Mèn phiêu lưu kí”)',
        keywords: ['tô hoài', 'tác giả', 'nhà văn', 'dế mèn', 'viết', 'truyện'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Nhà văn Tô Hoài là tác giả của tác phẩm “Dế Mèn phiêu lưu kí”.',
      },
      {
        id: 'c2',
        label: 'Ý b) Thêm Chủ ngữ phù hợp (Cây phượng vĩ / Hàng phượng... thường nở hoa đỏ rực vào mùa hè)',
        keywords: ['phượng', 'hoa đỏ rực', 'mùa hè'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Cây phượng vĩ thường nở hoa đỏ rực vào mùa hè.',
      },
      {
        id: 'c3',
        label: 'Ý c) Thêm Chủ ngữ chỉ học sinh/bạn nhỏ phù hợp ngữ cảnh ép cánh hoa phượng',
        keywords: ['học trò', 'học sinh', 'chúng em', 'cô bé', 'em', 'nhặt', 'hoa phượng'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Cô học trò nhỏ hay nhặt những cánh hoa phượng ép vào trang sổ.',
      },
    ],
    modelAnswer: `a) Nhà văn Tô Hoài là tác giả của tác phẩm “Dế Mèn phiêu lưu kí”.
b) Cây phượng vĩ thường nở hoa đỏ rực vào mùa hè.
c) Cô học trò nhỏ hay nhặt những cánh hoa phượng ép vào trang sổ.`,
    hints: {
      step1: 'Câu a thiếu Vị ngữ giới thiệu về nhà văn Tô Hoài.',
      step2: 'Câu b thiếu Chủ ngữ là loài cây nở hoa đỏ rực vào mùa hè (cây phượng vĩ).',
      step3: 'Câu c thiếu Chủ ngữ chỉ người hay nhặt cánh hoa phượng ép vào vở/sổ (cô học trò nhỏ, chúng em...).',
    },
    rubricGuide: 'Hoàn thành đúng ngữ pháp, hợp ngữ nghĩa cho cả 3 câu (mỗi câu 0,5 điểm).',
  },
  {
    id: 'tv_t35_t2_b2a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan35',
    lessonId: 'tv_hk2_t35_t2',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    prompt: 'Tìm và bấm chọn bộ phận Trạng ngữ có trong mỗi câu văn sau:',
    expression: '',
    points: 2.5,
    steps: [
      {
        id: 'tn1',
        label: 'a) Khi phương đông vừa vẩn bụi hồng, con hoạ mi ấy lại hót vang lừng.',
        placeholder: 'Bấm chọn Trạng ngữ câu a...',
        acceptedAnswers: ['Khi phương đông vừa vẩn bụi hồng'],
        displayAnswer: 'Khi phương đông vừa vẩn bụi hồng',
        points: 0.5,
      },
      {
        id: 'tn2',
        label: 'b) Để làm ra buồng ra nải, cây chuối mẹ phải đưa hoa chúc xuôi sang một phía.',
        placeholder: 'Bấm chọn Trạng ngữ câu b...',
        acceptedAnswers: ['Để làm ra buồng ra nải'],
        displayAnswer: 'Để làm ra buồng ra nải',
        points: 0.5,
      },
      {
        id: 'tn3',
        label: 'c) Bằng một giọng ca đầy nội lực, nữ ca sĩ đã chinh phục được trái tim khán giả.',
        placeholder: 'Bấm chọn Trạng ngữ câu c...',
        acceptedAnswers: ['Bằng một giọng ca đầy nội lực'],
        displayAnswer: 'Bằng một giọng ca đầy nội lực',
        points: 0.5,
      },
      {
        id: 'tn4',
        label: 'd) Dưới tán phượng vĩ, các cô cậu học trò ríu rít chuyện trò.',
        placeholder: 'Bấm chọn Trạng ngữ câu d...',
        acceptedAnswers: ['Dưới tán phượng vĩ'],
        displayAnswer: 'Dưới tán phượng vĩ',
        points: 0.5,
      },
      {
        id: 'tn5',
        label: 'e) Nhờ mưa phùn mùa xuân, bụi hoa hồng chưa bao giờ lại long lanh đến vậy.',
        placeholder: 'Bấm chọn Trạng ngữ câu e...',
        acceptedAnswers: ['Nhờ mưa phùn mùa xuân'],
        displayAnswer: 'Nhờ mưa phùn mùa xuân',
        points: 0.5,
      },
    ],
    hints: {
      step1: 'Trong cả 5 câu, Trạng ngữ đứng ở đầu câu và ngăn cách với Chủ ngữ – Vị ngữ bằng dấu phẩy (,).',
      step2: 'Bấm lần lượt vào các từ đứng trước dấu phẩy để gạch chân trọn vẹn bộ phận Trạng ngữ.',
      step3: '5 Trạng ngữ: Khi phương đông vừa vẩn bụi hồng; Để làm ra buồng ra nải; Bằng một giọng ca đầy nội lực; Dưới tán phượng vĩ; Nhờ mưa phùn mùa xuân.',
    },
    rubricGuide: 'Bấm gạch chân chính xác bộ phận Trạng ngữ của cả 5 câu (mỗi câu 0,5 điểm).',
  },
  {
    id: 'tv_t35_t2_b2b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan35',
    lessonId: 'tv_hk2_t35_t2',
    examIds: [],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T35_T2_B2_SENTENCES,
    prompt: 'Đọc 5 câu văn ở khung trên rồi nối mỗi Trạng ngữ ở cột trái với đúng ý nghĩa bổ sung của nó ở cột phải:',
    instruction: 'Chọn từng Trạng ngữ ở cột trái rồi nối với ý nghĩa bổ sung tương ứng ở cột phải.',
    leftColumnTitle: 'Bộ phận Trạng ngữ',
    rightColumnTitle: 'Ý nghĩa bổ sung',
    points: 2.5,
    pairs: [
      { id: 'yn1', leftText: 'a) Khi phương đông vừa vẩn bụi hồng', rightText: 'Chỉ thời gian' },
      { id: 'yn2', leftText: 'b) Để làm ra buồng ra nải', rightText: 'Chỉ mục đích' },
      { id: 'yn3', leftText: 'c) Bằng một giọng ca đầy nội lực', rightText: 'Chỉ phương tiện' },
      { id: 'yn4', leftText: 'd) Dưới tán phượng vĩ', rightText: 'Chỉ nơi chốn' },
      { id: 'yn5', leftText: 'e) Nhờ mưa phùn mùa xuân', rightText: 'Chỉ nguyên nhân' },
    ],
    rightOrder: ['yn4', 'yn1', 'yn5', 'yn2', 'yn3'],
    hints: {
      step1: '“Khi...” → thời gian; “Để...” → mục đích; “Bằng...” → phương tiện.',
      step2: '“Dưới...” → nơi chốn; “Nhờ...” → nguyên nhân.',
      step3: 'Nối đủ 5 loại Trạng ngữ đã học trong chương trình lớp 4.',
    },
    rubricGuide: 'Nối đúng cả 5 Trạng ngữ với 5 ý nghĩa bổ sung (mỗi cặp 0,5 điểm).',
  },
  {
    id: 'tv_t35_t2_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan35',
    lessonId: 'tv_hk2_t35_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Thêm Trạng ngữ phù hợp (theo gợi ý trong ngoặc) để câu văn thêm sinh động, đầy đủ thông tin:
a) (Thời gian) ..........................................................., chúng tôi đi xem phim “Vua sư tử”.
b) (Nơi chốn) ..........................................................., mèo con đang nằm sưởi nắng.
c) (Mục đích) ..........................................................., con người cần chung tay bảo vệ môi trường.
d) (Nguyên nhân) ..........................................................., Nam đạt danh hiệu học sinh xuất sắc.`,
    points: 2,
    minWords: 24,
    placeholder: 'Viết hoàn chỉnh 4 câu a), b), c), d) có thêm đúng loại Trạng ngữ ở đầu câu...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Thêm Trạng ngữ chỉ thời gian phù hợp (Cuối tuần này / Sáng Chủ nhật / Tối hôm qua...)',
        keywords: ['cuối tuần', 'chủ nhật', 'hôm qua', 'tối', 'sáng', 'vua sư tử'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Cuối tuần này, chúng tôi đi xem phim “Vua sư tử”.',
      },
      {
        id: 'c2',
        label: 'Ý b) Thêm Trạng ngữ chỉ nơi chốn phù hợp (Ngoài hiên nhà / Trước sân / Bên cửa sổ...)',
        keywords: ['ngoài', 'trên', 'trước', 'dưới', 'bên', 'trong', 'mèo con'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Ngoài hiên nhà, mèo con đang nằm sưởi nắng.',
      },
      {
        id: 'c3',
        label: 'Ý c) Thêm Trạng ngữ chỉ mục đích bắt đầu bằng “Để...” hoặc “Nhằm...”',
        keywords: ['để', 'nhằm', 'bảo vệ môi trường'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Để Trái Đất mãi xanh tươi, con người cần chung tay bảo vệ môi trường.',
      },
      {
        id: 'c4',
        label: 'Ý d) Thêm Trạng ngữ chỉ nguyên nhân tích cực bắt đầu bằng “Nhờ...” hoặc “Vì...”',
        keywords: ['nhờ', 'vì', 'chăm chỉ', 'nỗ lực', 'xuất sắc'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Nhờ chăm chỉ rèn luyện, Nam đạt danh hiệu học sinh xuất sắc.',
      },
    ],
    modelAnswer: `a) Cuối tuần này, chúng tôi đi xem phim “Vua sư tử”.
b) Ngoài hiên nhà, mèo con đang nằm sưởi nắng.
c) Để Trái Đất mãi xanh tươi, con người cần chung tay bảo vệ môi trường.
d) Nhờ chăm chỉ rèn luyện, Nam đạt danh hiệu học sinh xuất sắc.`,
    hints: {
      step1: 'Thời gian trả lời “Khi nào?”; Nơi chốn trả lời “Ở đâu?”.',
      step2: 'Mục đích bắt đầu bằng “Để...” / “Nhằm...”; Nguyên nhân kết quả tốt bắt đầu bằng “Nhờ...”.',
      step3: 'Đặt dấu phẩy ngăn cách Trạng ngữ với vế câu phía sau.',
    },
    rubricGuide: 'Thêm đúng và tự nhiên cả 4 loại Trạng ngữ (mỗi câu 0,5 điểm).',
  },

  // =========================================================================
  // TUẦN 35 · THỨ BA (tv_hk2_t35_t3) — Tổng hợp Dấu câu, Từ loại & Viết hoa
  // =========================================================================
  {
    id: 'tv_t35_t3_b1a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan35',
    lessonId: 'tv_hk2_t35_t3',
    examIds: [],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    prompt: 'Nối mỗi dấu câu ở cột trái với đúng công dụng của nó ở cột phải:',
    instruction: 'Chọn tên dấu câu ở cột trái rồi nối với đúng công dụng ở cột phải.',
    leftColumnTitle: 'Dấu câu',
    rightColumnTitle: 'Công dụng',
    points: 2,
    pairs: [
      { id: 'd1', leftText: '1) Dấu gạch ngang', rightText: 'Đặt ở đầu dòng để đánh dấu các ý liệt kê.' },
      { id: 'd2', leftText: '2) Dấu hai chấm', rightText: 'Báo hiệu phần giải thích, liệt kê.' },
      { id: 'd3', leftText: '3) Dấu ngoặc đơn', rightText: 'Đánh dấu phần chú thích.' },
      { id: 'd4', leftText: '4) Dấu ngoặc kép', rightText: 'Đánh dấu tên một tác phẩm, tài liệu.' },
    ],
    rightOrder: ['d4', 'd1', 'd3', 'd2'],
    hints: {
      step1: 'Dấu gạch ngang đặt ở đầu dòng đánh dấu ý liệt kê; dấu hai chấm báo hiệu phần giải thích, liệt kê.',
      step2: 'Dấu ngoặc đơn đánh dấu phần chú thích; dấu ngoặc kép đánh dấu tên tác phẩm, tài liệu.',
      step3: 'Đáp án: 1–b; 2–d; 3–c; 4–a.',
    },
    rubricGuide: 'Nối đúng cả 4 dấu câu với công dụng tương ứng (mỗi cặp 0,5 điểm).',
  },
  {
    id: 'tv_t35_t3_b1b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan35',
    lessonId: 'tv_hk2_t35_t3',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T35_T3_B1B_PUNCT,
    prompt:
      'Điền dấu ngoặc kép (“ hoặc ”), dấu hai chấm (:) hoặc dấu gạch ngang (–) trực tiếp vào 6 ô trống [1]–[6] trong đoạn văn dưới đây:',
    expression: '',
    points: 3,
    steps: [
      { id: 'p1', label: 'Ô trống [1]', placeholder: '[1]', acceptedAnswers: ['“', '"'], displayAnswer: '“', points: 0.5 },
      { id: 'p2', label: 'Ô trống [2]', placeholder: '[2]', acceptedAnswers: ['”', '"'], displayAnswer: '”', points: 0.5 },
      { id: 'p3', label: 'Ô trống [3]', placeholder: '[3]', acceptedAnswers: [':'], displayAnswer: ':', points: 0.5 },
      { id: 'p4', label: 'Ô trống [4]', placeholder: '[4]', acceptedAnswers: ['–', '-'], displayAnswer: '–', points: 0.5 },
      { id: 'p5', label: 'Ô trống [5]', placeholder: '[5]', acceptedAnswers: ['–', '-'], displayAnswer: '–', points: 0.5 },
      { id: 'p6', label: 'Ô trống [6]', placeholder: '[6]', acceptedAnswers: ['–', '-'], displayAnswer: '–', points: 0.5 },
    ],
    hints: {
      step1: '“Những bức thư giải Nhất Việt Nam” là tên cuốn sách → [1] mở ngoặc kép “, [2] đóng ngoặc kép ”.',
      step2: 'Sau “như” sắp liệt kê 3 chủ đề bức thư → [3] là dấu hai chấm (:).',
      step3: 'Đầu 3 dòng liệt kê [4], [5], [6] đều dùng dấu gạch ngang (–).',
    },
    rubricGuide: 'Điền chính xác cả 6 dấu câu vào đoạn văn (mỗi ô 0,5 điểm).',
  },
  {
    id: 'tv_t35_t3_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan35',
    lessonId: 'tv_hk2_t35_t3',
    examIds: [],
    type: 'multi_part_choice',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T35_T3_B2_SENTENCES,
    prompt: 'Đọc 4 câu văn ở khung trên rồi xác định mỗi từ in hoa trong ngoặc kép sau là DT (Danh từ) hay ĐT (Động từ):',
    trueLabel: 'DT (Danh từ)',
    falseLabel: 'ĐT (Động từ)',
    points: 4,
    statements: [
      {
        id: 'tl1',
        label: 'a1',
        text: 'Chúng ta ngồi vào “BÀN” ...',
        isTrue: true,
        points: 0.5,
        explanation: '“bàn” trong “ngồi vào bàn” chỉ đồ vật → Danh từ (DT).',
      },
      {
        id: 'tl2',
        label: 'a2',
        text: '... để “BÀN” công việc.',
        isTrue: false,
        points: 0.5,
        explanation: '“bàn” trong “để bàn công việc” chỉ hoạt động thảo luận → Động từ (ĐT).',
      },
      {
        id: 'tl3',
        label: 'b1',
        text: 'Ánh nắng “CHIẾU” qua cửa sổ...',
        isTrue: false,
        points: 0.5,
        explanation: '“chiếu” trong “ánh nắng chiếu” chỉ hoạt động toả sáng → Động từ (ĐT).',
      },
      {
        id: 'tl4',
        label: 'b2',
        text: '... lên cả mặt “CHIẾU”.',
        isTrue: true,
        points: 0.5,
        explanation: '“chiếu” trong “mặt chiếu” chỉ đồ vật để trải nằm/ngồi → Danh từ (DT).',
      },
      {
        id: 'tl5',
        label: 'c1',
        text: 'Nam “ƯỚC MƠ” trở thành phi công vũ trụ.',
        isTrue: false,
        points: 0.5,
        explanation: '“ước mơ” sau Chủ ngữ Nam chỉ hoạt động mong muốn → Động từ (ĐT).',
      },
      {
        id: 'tl6',
        label: 'c2',
        text: '“ƯỚC MƠ” đó của Nam thật đẹp.',
        isTrue: true,
        points: 0.5,
        explanation: '“Ước mơ” kết hợp với “đó”, làm Chủ ngữ → Danh từ (DT).',
      },
      {
        id: 'tl7',
        label: 'd1',
        text: 'Cô giáo “YÊU CẦU” học sinh đọc kĩ bài toán.',
        isTrue: false,
        points: 0.5,
        explanation: '“yêu cầu” sau Chủ ngữ cô giáo chỉ hoạt động đề nghị → Động từ (ĐT).',
      },
      {
        id: 'tl8',
        label: 'd2',
        text: 'Bài toán đó có hai “YÊU CẦU” cần thực hiện.',
        isTrue: true,
        points: 0.5,
        explanation: '“yêu cầu” đứng sau số từ “hai” chỉ sự việc/điều đòi hỏi → Danh từ (DT).',
      },
    ],
    hints: {
      step1: 'Danh từ thường đứng sau số từ (“hai yêu cầu”), chỉ đồ vật (“ngồi vào bàn”, “mặt chiếu”) hoặc kết hợp với “đó” (“Ước mơ đó”).',
      step2: 'Động từ chỉ hoạt động của chủ thể (“để bàn”, “ánh nắng chiếu”, “Nam ước mơ”, “Cô giáo yêu cầu”).',
      step3: 'Kiểm tra kĩ từng cặp a, b, c, d — mỗi cặp có đúng 1 DT và 1 ĐT.',
    },
    rubricGuide: 'Phân biệt chính xác từ loại theo ngữ cảnh cho cả 8 trường hợp (mỗi ý 0,5 điểm).',
  },
  {
    id: 'tv_t35_t3_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan35',
    lessonId: 'tv_hk2_t35_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Sửa lỗi viết hoa các danh từ riêng (tên người, địa danh, tên cơ quan/tổ chức) và viết lại cho đúng hai đoạn văn sau:
a) Ở trung quốc có chuyện thần nữ oa dùng đất thó nặn thành người. Còn đối với người ấn độ, vị thần tạo ra con người là thần Bra-hma.
b) Trường tiểu học cổ loa (đông anh, hà nội) đã có hơn 15 năm xây dựng và liên tục nhận bằng khen của trung ương đoàn.`,
    points: 2,
    minWords: 28,
    placeholder: 'Viết lại từng đoạn a) và b) đã sửa đúng quy tắc viết hoa danh từ riêng...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Sửa đúng cả 3 danh từ riêng: “Trung Quốc”, “Nữ Oa”, “Ấn Độ”',
        keywords: ['Trung Quốc', 'Nữ Oa', 'Ấn Độ'],
        minMatches: 3,
        points: 1,
        sampleDetail:
          'Ở Trung Quốc có chuyện thần Nữ Oa dùng đất thó nặn thành người. Còn đối với người Ấn Độ, vị thần tạo ra con người là thần Bra-hma.',
      },
      {
        id: 'c2',
        label: 'Ý b) Sửa đúng tất cả: “Trường Tiểu học Cổ Loa”, “Đông Anh”, “Hà Nội”, “Trung ương Đoàn”',
        keywords: ['Trường Tiểu học Cổ Loa', 'Đông Anh', 'Hà Nội', 'Trung ương Đoàn'],
        minMatches: 4,
        points: 1,
        sampleDetail:
          'Trường Tiểu học Cổ Loa (Đông Anh, Hà Nội) đã có hơn 15 năm xây dựng và liên tục nhận bằng khen của Trung ương Đoàn.',
      },
    ],
    modelAnswer: `a) Ở Trung Quốc có chuyện thần Nữ Oa dùng đất thó nặn thành người. Còn đối với người Ấn Độ, vị thần tạo ra con người là thần Bra-hma.
b) Trường Tiểu học Cổ Loa (Đông Anh, Hà Nội) đã có hơn 15 năm xây dựng và liên tục nhận bằng khen của Trung ương Đoàn.`,
    hints: {
      step1: 'Đoạn a có 3 danh từ riêng phiên âm Hán – Việt cần viết hoa cả hai tiếng: Trung Quốc, Nữ Oa, Ấn Độ.',
      step2: 'Đoạn b có tên trường (Trường Tiểu học Cổ Loa), địa danh (Đông Anh, Hà Nội) và tên tổ chức (Trung ương Đoàn).',
      step3: 'Dùng nút chép câu mẫu rồi sửa thật kĩ từng chữ cái viết hoa.',
    },
    rubricGuide: 'Sửa chính xác toàn bộ lỗi viết hoa ở cả hai đoạn văn (mỗi đoạn 1 điểm).',
  },

  // =========================================================================
  // TUẦN 35 · THỨ TƯ (tv_hk2_t35_t4) — Đánh giá cuối năm (Ma-gien-lăng) & Ôn tập
  // =========================================================================
  {
    id: 'tv_t35_t4_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan35',
    lessonId: 'tv_hk2_t35_t4',
    examIds: [],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    prompt: 'Ôn tập hệ thống bài đọc cả năm: Nối tên bài đọc ở cột trái với nội dung tương ứng ở cột phải:',
    instruction: 'Chọn tên bài đọc ở cột trái rồi nối với nội dung tương ứng ở cột phải.',
    leftColumnTitle: 'Tên bài đọc',
    rightColumnTitle: 'Nội dung tương ứng',
    points: 2,
    pairs: [
      { id: 'bd1', leftText: '1) Sự tích con Rồng cháu Tiên', rightText: 'Nguồn gốc, tổ tiên dân tộc Việt.' },
      { id: 'bd2', leftText: '2) Cây đa quê hương', rightText: 'Loài cây thân thương của làng quê Việt Nam.' },
      { id: 'bd3', leftText: '3) Ngôi nhà của yêu thương', rightText: 'Bức thư gửi một người bạn không nhà.' },
      { id: 'bd4', leftText: '4) Chuyến du lịch thú vị', rightText: 'Chuyến thăm Pa-ri của Dương.' },
    ],
    rightOrder: ['bd3', 'bd1', 'bd4', 'bd2'],
    hints: {
      step1: '“Sự tích con Rồng cháu Tiên” nói về nguồn gốc dân tộc Việt; “Cây đa quê hương” tả loài cây thân thương làng quê.',
      step2: '“Ngôi nhà của yêu thương” là bức thư gửi bạn không nhà; “Chuyến du lịch thú vị” kể chuyến thăm Pa-ri của Dương.',
      step3: 'Đáp án: 1–b; 2–d; 3–a; 4–c.',
    },
    rubricGuide: 'Nối đúng cả 4 bài đọc với nội dung tương ứng (mỗi cặp 0,5 điểm).',
  },
  {
    id: 'tv_t35_t4_b2a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan35',
    lessonId: 'tv_hk2_t35_t4',
    examIds: [],
    type: 'multiple_choice',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T35_T4_MAGIENLANG,
    prompt: 'Dựa vào đoạn văn tóm tắt “Chuyến thám hiểm Ma-gien-lăng”, vì sao Ma-gien-lăng đặt tên cho đại dương mới tìm được là Thái Bình Dương?',
    options: [
      { id: 'A', text: 'A. Vì ông thấy nơi này rộng mênh mông.' },
      { id: 'B', text: 'B. Vì ông thấy nơi này rất yên bình.' },
      { id: 'C', text: 'C. Vì ông thấy nơi này rất thơ mộng.' },
      { id: 'D', text: 'D. Vì ông thấy nơi này đi mãi chẳng thấy bờ.' },
    ],
    correctOptionId: 'B',
    explanation:
      'Đoạn văn nêu rõ: “Suốt hơn ba tháng lênh đênh, trời yên biển lặng nên Ma-gien-lăng đặt tên cho đại dương mới là Thái Bình Dương.”',
    points: 1,
    hints: {
      step1: 'Tìm câu thứ 3 trong đoạn văn tóm tắt.',
      step2: '“Trời yên biển lặng” tương ứng với ý nghĩa rất yên bình.',
      step3: 'Chọn phương án B.',
    },
    rubricGuide: 'Chọn đúng phương án B (1 điểm).',
  },
  {
    id: 'tv_t35_t4_b2b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan35',
    lessonId: 'tv_hk2_t35_t4',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T35_T4_SODO_BLANK,
    prompt:
      'Đọc đoạn văn “Chuyến thám hiểm Ma-gien-lăng” và điền tiếp tên các châu lục vào 3 chỗ trống (1)–(3) trong sơ đồ hành trình dưới đây:',
    expression: '',
    points: 1.5,
    steps: [
      {
        id: 'm1',
        label: 'Ô trống (1)',
        placeholder: 'Chọn châu lục (1)',
        acceptedAnswers: ['Châu Mỹ', 'châu Mỹ', 'Châu Mĩ', 'châu Mĩ'],
        displayAnswer: 'Châu Mỹ',
        points: 0.5,
      },
      {
        id: 'm2',
        label: 'Ô trống (2)',
        placeholder: 'Chọn châu lục (2)',
        acceptedAnswers: ['Châu Á', 'châu Á'],
        displayAnswer: 'Châu Á',
        points: 0.5,
      },
      {
        id: 'm3',
        label: 'Ô trống (3)',
        placeholder: 'Chọn châu lục (3)',
        acceptedAnswers: ['Châu Âu', 'châu Âu'],
        displayAnswer: 'Châu Âu',
        points: 0.5,
      },
    ],
    hints: {
      step1: 'Sau Đại Tây Dương, đoàn tới gần mỏm cực nam “Châu Mỹ”.',
      step2: 'Sau Thái Bình Dương, đoàn đi qua vùng biển “Châu Á” (đảo Ma-tan).',
      step3: 'Sau Ấn Độ Dương, các thuỷ thủ trở về “Châu Âu” năm 1522.',
    },
    rubricGuide: 'Điền đúng thứ tự 3 châu lục trong sơ đồ hành trình (mỗi chỗ 0,5 điểm).',
  },
  {
    id: 'tv_t35_t4_b2c',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan35',
    lessonId: 'tv_hk2_t35_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Xác định Trạng ngữ (TN) và dùng dấu gạch chéo (/) tách Chủ ngữ – Vị ngữ của câu sau: “Khi tới gần mỏm cực nam châu Mỹ, đoàn thám hiểm phát hiện một eo biển dẫn tới một đại dương mênh mông.”',
    points: 2,
    minWords: 12,
    placeholder: 'Chạm chọn từ làm Trạng ngữ và chạm khoảng trống giữa CN / VN...',
    criteria: [
      {
        id: 'c1',
        label: 'Xác định đúng Trạng ngữ chỉ thời gian: “Khi tới gần mỏm cực nam châu Mỹ”',
        keywords: ['khi tới gần mỏm cực nam châu mỹ', 'tn'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Khi tới gần mỏm cực nam châu Mỹ (TN)',
      },
      {
        id: 'c2',
        label: 'Tách đúng Chủ ngữ “đoàn thám hiểm” / Vị ngữ “phát hiện một eo biển dẫn tới một đại dương mênh mông.”',
        keywords: ['đoàn thám hiểm / phát hiện', 'đoàn thám hiểm'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'đoàn thám hiểm / phát hiện một eo biển dẫn tới một đại dương mênh mông.',
      },
    ],
    modelAnswer: 'Khi tới gần mỏm cực nam châu Mỹ (TN), đoàn thám hiểm / phát hiện một eo biển dẫn tới một đại dương mênh mông.',
    hints: {
      step1: 'Cụm từ trước dấu phẩy mở đầu bằng “Khi...” là Trạng ngữ chỉ thời gian.',
      step2: 'Đặt câu hỏi: Ai phát hiện một eo biển dẫn tới một đại dương mênh mông? → Chủ ngữ là “đoàn thám hiểm”.',
      step3: 'Đặt dấu gạch chéo (/) ngay sau “đoàn thám hiểm”.',
    },
    rubricGuide: 'Chọn đúng Trạng ngữ (1đ) và tách đúng Chủ ngữ / Vị ngữ (1đ).',
  },
  {
    id: 'tv_t35_t4_b3a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan35',
    lessonId: 'tv_hk2_t35_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T35_T4_MAGIENLANG,
    prompt:
      'Dựa vào đoạn văn ở khung trên, đặt 1 câu nói về nhà thám hiểm Ma-gien-lăng, trong câu có thành phần Trạng ngữ (ghi chú rõ Trạng ngữ em đã dùng):',
    points: 1.5,
    minWords: 12,
    placeholder: 'Viết 1 câu về nhà thám hiểm Ma-gien-lăng có Trạng ngữ và ghi chú (TN)...',
    criteria: [
      {
        id: 'c1',
        label: 'Viết câu đúng thông tin về Ma-gien-lăng, đủ CN–VN, viết hoa đúng tên riêng',
        keywords: ['ma-gien-lăng', 'thám hiểm', 'thế giới', 'đại dương', 'thuyền', 'thái bình dương'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'Ma-gien-lăng dẫn đầu đoàn thám hiểm bắt đầu chuyến đi vòng quanh thế giới.',
      },
      {
        id: 'c2',
        label: 'Sử dụng đúng thành phần Trạng ngữ (thời gian, nơi chốn, mục đích hoặc phương tiện) và ngăn cách bằng dấu phẩy',
        keywords: [',', 'ngày', 'năm', 'với', 'để', 'bằng', 'trên', 'tn'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'Ngày 20 tháng 9 năm 1519 (TN), Ma-gien-lăng dẫn đầu đoàn thám hiểm bắt đầu chuyến đi vòng quanh thế giới.',
      },
    ],
    modelAnswer: `Ngày 20 tháng 9 năm 1519 (TN), Ma-gien-lăng dẫn đầu đoàn thám hiểm bắt đầu chuyến đi vòng quanh thế giới bằng đường biển.`,
    hints: {
      step1: 'Có thể dùng Trạng ngữ thời gian (“Ngày 20 tháng 9 năm 1519,”) hoặc mục đích (“Để khám phá những vùng biển mới,”).',
      step2: 'Viết đúng tên riêng nước ngoài có gạch nối: Ma-gien-lăng.',
      step3: 'Đặt dấu phẩy sau Trạng ngữ và dấu chấm ở cuối câu.',
    },
    rubricGuide: 'Câu đúng ngữ pháp, đúng thông tin về Ma-gien-lăng (0,75đ) và có Trạng ngữ hợp lí (0,75đ).',
  },
  {
    id: 'tv_t35_t4_b3b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan35',
    lessonId: 'tv_hk2_t35_t4',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T35_T4_NHANHOA_BLANK,
    prompt:
      'Chọn từ ngữ thích hợp từ kho từ cho sẵn điền vào 5 chỗ trống (1)–(5) để hoàn thiện đoạn văn sử dụng biện pháp nhân hoá:',
    expression: '',
    points: 2.5,
    steps: [
      { id: 'n1', label: 'Ô trống (1)', placeholder: 'Chọn từ (1)', acceptedAnswers: ['lắng nghe'], displayAnswer: 'lắng nghe', points: 0.5 },
      { id: 'n2', label: 'Ô trống (2)', placeholder: 'Chọn từ (2)', acceptedAnswers: ['thì thào'], displayAnswer: 'thì thào', points: 0.5 },
      { id: 'n3', label: 'Ô trống (3)', placeholder: 'Chọn từ (3)', acceptedAnswers: ['náo nức'], displayAnswer: 'náo nức', points: 0.5 },
      { id: 'n4', label: 'Ô trống (4)', placeholder: 'Chọn từ (4)', acceptedAnswers: ['tinh nghịch'], displayAnswer: 'tinh nghịch', points: 0.5 },
      { id: 'n5', label: 'Ô trống (5)', placeholder: 'Chọn từ (5)', acceptedAnswers: ['lẩn trốn'], displayAnswer: 'lẩn trốn', points: 0.5 },
    ],
    hints: {
      step1: '(1) lắng nghe tiếng đêm thì thầm; (2) tiếng thì thào của chị gió; (3) mầm xanh náo nức trò chuyện.',
      step2: 'Bình minh đến chơi, hạt nắng “tinh nghịch” khẽ chạm vào, giọt sương “lẩn trốn” vào lòng đất mát lành.',
      step3: 'Thứ tự: lắng nghe – thì thào – náo nức – tinh nghịch – lẩn trốn.',
    },
    rubricGuide: 'Điền đúng cả 5 từ nhân hoá vào đoạn văn (mỗi chỗ 0,5 điểm).',
  },

  // =========================================================================
  // TUẦN 35 · THỨ NĂM (tv_hk2_t35_t5) — Đọc hiểu “Hai hạt mầm” & Lập dàn ý cuối năm
  // =========================================================================
  {
    id: 'tv_t35_t5_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan35',
    lessonId: 'tv_hk2_t35_t5',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T35_T5_HATMAM,
    prompt: `Đọc câu chuyện “Câu chuyện của hai hạt mầm” ở khung trên và trả lời các câu hỏi:
a) So sánh thái độ và kết cục của hai hạt mầm trong câu chuyện trên.
b) Câu chuyện gửi gắm bài học ý nghĩa gì tới em trước ngưỡng cửa năm học mới (lớp 5)?`,
    points: 2,
    minWords: 32,
    placeholder: 'Trả lời đầy đủ hai ý a) và b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) So sánh rõ hạt mầm 1 (dũng cảm, khao khát vươn lên → mọc thành cây, nở hoa) và hạt mầm 2 (nhút nhát, sợ hãi, nằm im → bị gà nuốt chửng)',
        keywords: ['hạt mầm thứ nhất', 'hạt mầm thứ hai', 'dũng cảm', 'vươn lên', 'mọc lên', 'nhút nhát', 'sợ', 'nằm im', 'gà nuốt'],
        minMatches: 4,
        points: 1,
        sampleDetail:
          'Hạt mầm thứ nhất dũng cảm, khao khát vươn lên xuyên qua lớp đất cứng để đón nắng xuân và nở hoa; hạt mầm thứ hai nhút nhát, sợ khó khăn nên nằm im chờ đợi và cuối cùng bị chú gà nuốt mất.',
      },
      {
        id: 'c2',
        label: 'Ý b) Rút ra bài học trước ngưỡng cửa lớp 5: cần mạnh dạn, tự tin vượt qua thử thách để trưởng thành, không rụt rè sợ hãi',
        keywords: ['mạnh dạn', 'tự tin', 'thử thách', 'khó khăn', 'trưởng thành', 'không sợ', 'dũng cảm'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Trong cuộc sống và học tập, cần mạnh dạn, tự tin vượt qua thử thách để trưởng thành chứ không nên rụt rè, sợ hãi.',
      },
    ],
    modelAnswer: `a) Hạt mầm thứ nhất có thái độ dũng cảm, khao khát vươn lên, sẵn sàng bén rễ xuyên qua lớp đất cứng nên đã mọc lên đón nắng xuân và nở hoa dịu dàng. Ngược lại, hạt mầm thứ hai nhút nhát, sợ hãi khó khăn nên cứ nằm im chờ an toàn và cuối cùng bị chú gà bới đất nhặt nuốt chửng.
b) Bài học trước ngưỡng cửa lớp 5: Trong học tập cũng như cuộc sống, em cần mạnh dạn, tự tin, dám đương đầu và vượt qua thử thách để ngày càng trưởng thành chứ không nên rụt rè, sợ hãi.`,
    hints: {
      step1: 'Đối chiếu rõ hai thái độ trái ngược: dám bứt phá vươn lên ↔ sợ hãi nằm im chờ đợi.',
      step2: 'Nêu kết cục tương ứng của mỗi hạt mầm ở cuối câu chuyện.',
      step3: 'Liên hệ tinh thần tự tin, sẵn sàng chinh phục kiến thức mới khi chuẩn bị lên lớp 5.',
    },
    rubricGuide: 'Ý a so sánh rõ thái độ và kết cục của cả hai hạt mầm (1đ); ý b rút ra bài học sâu sắc (1đ).',
  },
  {
    id: 'tv_t35_t5_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan35',
    lessonId: 'tv_hk2_t35_t5',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T35_T5_HATMAM,
    prompt:
      'Xếp 6 từ trích từ câu “Tôi muốn bén rễ sâu xuống lòng đất và đâm chồi nảy lộc xuyên qua lớp đất cứng phía trên.” trong bài đọc ở khung trên vào đúng 2 nhóm Động từ và Tính từ:',
    instruction: 'Kéo hoặc chạm chọn từng từ vào đúng nhóm Động từ hoặc Tính từ.',
    points: 3,
    items: [
      { id: 'hm1', label: 'muốn' },
      { id: 'hm2', label: 'bén' },
      { id: 'hm3', label: 'sâu' },
      { id: 'hm4', label: 'đâm chồi' },
      { id: 'hm5', label: 'nảy lộc' },
      { id: 'hm6', label: 'cứng' },
    ],
    zones: [
      {
        id: 'dong_tu',
        label: 'Động từ',
        description: 'Từ chỉ hoạt động, trạng thái mong muốn, phát triển',
        acceptedItemIds: ['hm1', 'hm2', 'hm4', 'hm5'],
        pointsPerItem: 0.5,
      },
      {
        id: 'tinh_tu',
        label: 'Tính từ',
        description: 'Từ chỉ đặc điểm, tính chất của đất/độ sâu',
        acceptedItemIds: ['hm3', 'hm6'],
        pointsPerItem: 0.5,
      },
    ],
    hints: {
      step1: '“sâu” (độ sâu) và “cứng” (tính chất lớp đất) là 2 Tính từ.',
      step2: '“muốn”, “bén”, “đâm chồi”, “nảy lộc” đều chỉ trạng thái/hoạt động → Động từ.',
      step3: 'Động từ: 4 từ; Tính từ: 2 từ.',
    },
    rubricGuide: 'Phân loại chính xác cả 6 từ vào 2 nhóm Động từ và Tính từ (mỗi từ 0,5 điểm).',
  },
  {
    id: 'tv_t35_t5_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan35',
    lessonId: 'tv_hk2_t35_t5',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt: `Lập dàn ý cho bài viết Đánh giá cuối năm (Chọn 1 trong 2 đề SGK tr. 141 — Đề 1: Viết bài văn miêu tả một cây hoa mà em thấy ở trường, trong vườn nhà hoặc trên đường đi học | Đề 2: Hãy tưởng tượng em tham gia đoàn thám hiểm của Ma-gien-lăng và vừa trở về đất liền, có nhiều người ra đón em. Kể lại cuộc gặp gỡ đó):
a) Đề bài em chọn & Đối tượng/Nhân vật chính.
b) Mở bài (giới thiệu cây hoa / hoàn cảnh trở về đất liền).
c) Thân bài (tả từng bộ phận cây hoa bằng nhiều giác quan / hoặc kể diễn biến cuộc gặp gỡ, lời nói, cảm xúc).
d) Kết bài (cảm nghĩ, sự gắn bó với cây hoa / niềm tự hào sau chuyến thám hiểm).`,
    points: 3,
    minWords: 45,
    placeholder: 'Lập dàn ý đủ 4 mục a), b), c), d)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a–b) Nêu rõ đề chọn, đối tượng/nhân vật và Mở bài hợp lí',
        keywords: ['đề', 'hoa', 'ma-gien-lăng', 'mở bài', 'giới thiệu', 'trở về'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Chọn Đề 1: Tả cây hoa hồng trong vườn nhà (hoặc Đề 2: Tưởng tượng trở về đất liền sau chuyến đi của Ma-gien-lăng).',
      },
      {
        id: 'c2',
        label: 'Ý c) Thân bài triển khai được hệ thống ý rõ ràng, giàu chi tiết gợi tả hoặc diễn biến cuộc gặp gỡ',
        keywords: ['thân', 'lá', 'cánh hoa', 'hương thơm', 'ong bướm', 'gặp gỡ', 'vẫy chào', 'cảm xúc', 'hành trình'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Tả bao quát bụi hoa hồng, tả thân có gai, lá xanh viền răng cưa, nụ chúm chím, bông hoa đỏ nhung thơm ngát cùng sương sớm và ong bướm.',
      },
      {
        id: 'c3',
        label: 'Ý d) Kết bài nêu cảm nghĩ chân thành, sự gắn bó hoặc niềm tự hào',
        keywords: ['kết bài', 'yêu', 'chăm sóc', 'tự hào', 'gắn bó', 'kỉ niệm'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Kết bài nêu tình yêu với cây hoa hồng và lời hứa chăm bón mỗi ngày (hoặc niềm tự hào sau chuyến thám hiểm lịch sử).',
      },
    ],
    modelAnswer: `a) Chọn Đề 1: Miêu tả cây hoa hồng nhung trong vườn nhà em.
b) Mở bài gián tiếp: Dẫn từ hương thơm dịu nhẹ mỗi sáng bước ra ban công để giới thiệu khóm hoa hồng nhung ông nội trồng.
c) Thân bài:
- Tả bao quát: Khóm hoa cao ngang thắt lưng, cành lá sum suê xanh mướt.
- Tả chi tiết: Thân mảnh mai có gai nhỏ như những chàng vệ sĩ bảo vệ hoa; lá xanh thẫm viền răng cưa; nụ hoa e ấp; bông hoa khi nở xòe nhiều lớp cánh mịn như nhung đỏ thắm, toả hương thơm ngọt ngào.
- Sự vật liên quan: Giọt sương long lanh buổi sớm, tia nắng ban mai, chú ong vàng chăm chỉ hút mật.
d) Kết bài mở rộng: Bày tỏ niềm yêu quý cây hoa hồng nhung đã làm đẹp cho ngôi nhà và lời hứa chăm tưới mỗi ngày.`,
    hints: {
      step1: 'Chọn 1 đề em thấy tự tin và có nhiều vốn từ nhất.',
      step2: 'Nếu chọn Đề 1, chú ý kết hợp thị giác, khứu giác, xúc giác; nếu chọn Đề 2, giữ ngôi kể thứ nhất (“tôi”/“em”).',
      step3: 'Dàn ý rõ 3 phần giúp bài viết Đánh giá cuối năm ở Thứ Sáu mạch lạc, đủ ý.',
    },
    rubricGuide: 'Dàn ý đủ 3 phần rõ ràng, đúng trọng tâm đề SGK tr. 141 (3 điểm).',
  },

  // =========================================================================
  // TUẦN 35 · THỨ SÁU (tv_hk2_t35_t6) — Thực hành viết bài Đánh giá cuối năm
  // =========================================================================
  {
    id: 'tv_t35_t6_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan35',
    lessonId: 'tv_hk2_t35_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T35_T6_DEBAI,
    prompt: `Chọn 1 trong 2 đề bài Đánh giá cuối năm ở khung trên rồi chuẩn bị từ ngữ gợi tả và biện pháp tu từ cho bài viết:
a) 3 tính từ gợi tả màu sắc, hình dáng, hương thơm (hoặc cảm xúc).
b) 1 câu văn có sử dụng biện pháp so sánh hoặc nhân hoá.
c) 1 câu có Trạng ngữ hoặc dấu câu (gạch ngang / ngoặc kép / ngoặc đơn).`,
    points: 2,
    minWords: 22,
    placeholder: 'Chuẩn bị trước chất liệu hay cho 3 mục a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Liệt kê được ít nhất 3 tính từ gợi tả giàu sức gợi',
        keywords: ['đỏ thắm', 'mịn màng', 'ngào ngạt', 'long lanh', 'rực rỡ', 'xúc động', 'tự hào', 'mênh mông', 'tươi thắm'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'đỏ thắm, mịn màng, ngào ngạt (hoặc rực rỡ, long lanh, xúc động).',
      },
      {
        id: 'c2',
        label: 'Ý b) Viết được 1 câu có hình ảnh so sánh hoặc nhân hoá sinh động',
        keywords: ['như', 'tựa', 'giống', 'mỉm cười', 'chào đón', 'vệ sĩ', 'nhảy múa'],
        minMatches: 1,
        points: 0.75,
        sampleDetail: 'Những cánh hoa hồng đỏ thắm xếp vòng quanh nhau mềm mại như dải nhung quý.',
      },
      {
        id: 'c3',
        label: 'Ý c) Viết được 1 câu có Trạng ngữ hoặc dấu câu (gạch ngang / ngoặc kép / ngoặc đơn)',
        keywords: [',', '“', '”', '(', ')', '–'],
        minMatches: 1,
        points: 0.75,
        sampleDetail: 'Mỗi buổi sớm mai, khi sương còn đọng trên lá, những bông hoa hồng lại bừng nở rực rỡ.',
      },
    ],
    modelAnswer: `a) 3 tính từ gợi tả: đỏ thắm, mịn màng, ngào ngạt.
b) Câu có so sánh/nhân hoá: Từng cánh hoa hồng xếp lớp mềm mại như dải nhung quý, khẽ rung rinh mỉm cười chào nắng sớm.
c) Câu có Trạng ngữ & dấu ngoặc đơn: Vào mỗi sáng mùa xuân, khóm hoa hồng nhung (món quà ông nội tặng em đầu năm lớp 4) lại bung nở rực rỡ khắp ban công.`,
    hints: {
      step1: 'Chọn các tính từ sắc nét gắn trực tiếp với đề em chọn ở khung trên.',
      step2: 'Viết sẵn 1 câu so sánh/nhân hoá thật ấn tượng để đưa vào Thân bài.',
      step3: 'Viết sẵn 1 câu có Trạng ngữ hoặc dấu câu đã ôn để dùng tự nhiên trong bài viết.',
    },
    rubricGuide: 'Chuẩn bị đầy đủ, chất lượng cả 3 mục chất liệu viết văn (2 điểm).',
  },
  {
    id: 'tv_t35_t6_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan35',
    lessonId: 'tv_hk2_t35_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    contextPassage: PASSAGE_T35_T6_DEBAI,
    prompt:
      'Thực hành viết bài Đánh giá cuối năm hoàn chỉnh (12–15 câu) cho 1 trong 2 đề bài ở khung trên (dựa vào dàn ý đã chuẩn bị). Yêu cầu nâng cao: Trình bày đủ 3 phần Mở bài – Thân bài – Kết bài; đưa tự nhiên các hình ảnh so sánh/nhân hoá, Trạng ngữ và dấu câu đã ôn vào bài viết; tự đọc soát chính tả và quy tắc viết hoa danh từ riêng.',
    points: 5,
    minWords: 100,
    placeholder: 'Viết bài văn Đánh giá cuối năm hoàn chỉnh (12–15 câu, đủ 3 phần Mở bài – Thân bài – Kết bài)...',
    criteria: [
      {
        id: 'c1',
        label: 'Bố cục đủ 3 phần Mở bài – Thân bài – Kết bài rõ ràng, nội dung bám sát đúng đề đã chọn',
        keywords: ['hoa', 'cánh', 'lá', 'nụ', 'ma-gien-lăng', 'đất liền', 'đoàn thám hiểm', 'chuyến đi'],
        minMatches: 3,
        points: 1.5,
        sampleDetail: 'Bài viết đủ 3 phần Mở bài – Thân bài – Kết bài, mạch lạc và trọn vẹn.',
      },
      {
        id: 'c2',
        label: 'Đề 1: vận dụng nhiều giác quan tả hoa & sự vật liên quan | Đề 2: giữ đúng ngôi kể thứ nhất, kể chân thực niềm vui gặp gỡ',
        keywords: ['hương thơm', 'nắng', 'gió', 'ong', 'sương', 'tôi', 'em', 'vỡ oà', 'vẫy chào', 'xúc động'],
        minMatches: 3,
        points: 1.5,
        sampleDetail: 'Miêu tả giàu hình ảnh, giác quan hoặc kể chân thực cảm xúc ngày trở về.',
      },
      {
        id: 'c3',
        label: 'Vận dụng tự nhiên biện pháp so sánh/nhân hoá, Trạng ngữ và dấu câu đã ôn',
        keywords: ['như', 'tựa', 'mỗi buổi', 'khi', 'sau', '“', '”', '(', ')'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Có hình ảnh so sánh/nhân hoá, Trạng ngữ rõ ràng và dùng đúng dấu ngoặc đơn/ngoặc kép.',
      },
      {
        id: 'c4',
        label: 'Diễn đạt lưu loát, câu đủ CN–VN, viết hoa đúng danh từ riêng và đúng chính tả',
        keywords: ['yêu', 'tự hào', 'kỉ niệm', 'chăm sóc', 'hạnh phúc'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Câu văn giàu cảm xúc, không mắc lỗi chính tả hay viết hoa.',
      },
    ],
    modelAnswer: `Trên ban công nhỏ đầy nắng của nhà em, nơi lưu giữ bao góc xanh bình yên, em yêu thích nhất là chậu hoa hồng nhung (món quà ông nội tặng em nhân dịp đầu năm lớp 4).
Nhìn từ xa, khóm hoa hồng cao ngang thắt lưng, dáng vẻ mềm mại nhưng tràn đầy sức sống. Thân cây màu xanh thẫm, mảnh mai và mang nhiều chiếc gai nhỏ nhọn hoắt như những chàng vệ sĩ trung thành bảo vệ hoa. Từ thân chính, nhiều nhánh nhỏ vươn ra đón ánh nắng. Lá hồng có hình bầu dục, mặt trên xanh bóng, xung quanh có đường viền răng cưa đều tăm tắp.
Vào mỗi buổi sớm mùa xuân, những nụ hồng chúm chím e ấp trong lớp đài xanh bắt đầu hé mở. Khi nở rộ, bông hoa to bằng nắm tay em, hàng chục lớp cánh xếp xoắn vào nhau mịn màng như dải nhung đỏ thắm. Ghé sát lại gần, hương hoa thơm ngào ngạt, dịu ngọt khiến lòng người khoan khoái vô cùng. Dưới ánh nắng ban mai, những giọt sương trong suốt còn đọng trên cánh hoa lấp lánh tựa hạt ngọc. Đàn ong vàng chăm chỉ bay tới rì rầm trò chuyện cùng hoa, còn chị gió khẽ lướt qua làm cả khóm hồng rung rinh mỉm cười chào ngày mới.
Khóm hoa hồng nhung không chỉ tô điểm cho ngôi nhà thêm rực rỡ mà còn gắn liền với tình thương yêu của ông nội dành cho em. Trước thềm năm học lớp 5 sắp tới, em luôn tự nhủ sẽ chăm tưới nước và cắt tỉa cẩn thận để khóm hồng mãi xanh tươi, nở thật nhiều đoá hoa đẹp.`,
    hints: {
      step1: 'Trình bày rõ 3 đoạn (Mở bài – Thân bài – Kết bài) để bài viết thoáng, dễ đọc.',
      step2: 'Lồng tự nhiên các tính từ gợi tả, 1 câu so sánh/nhân hoá và 1 câu có Trạng ngữ hoặc dấu câu đã ôn.',
      step3: 'Đọc soát lại toàn bài một lượt về chính tả, viết hoa danh từ riêng và đủ thành phần CN–VN.',
    },
    rubricGuide: 'Đủ 3 phần bám sát đề (1,5đ); miêu tả/tưởng tượng sinh động, giàu cảm xúc (1,5đ); vận dụng tốt so sánh/nhân hoá, TN, dấu câu (1đ); chuẩn chính tả, viết hoa (1đ).',
  },
];
