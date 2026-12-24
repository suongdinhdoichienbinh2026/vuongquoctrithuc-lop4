import { Question } from '../../types/curriculum';

// =========================================================================
// NGỮ LIỆU ĐỌC HIỂU — BỘ PHIẾU LUYỆN TẬP MỞ RỘNG – NÂNG CAO TUẦN 31
// Chủ điểm: Quê hương trong tôi (5 phiếu: Thứ Hai – Thứ Sáu)
// =========================================================================

const PASSAGE_T31_T3_SAPA = `ĐOẠN TRÍCH “ĐƯỜNG ĐI SA PA” (Nguyễn Phan Hách)
“Hôm sau chúng tôi đi Sa Pa. Phong cảnh ở đây thật đẹp. Thoắt cái, lá vàng rơi trong khoảnh khắc mùa thu. Thoắt cái, trắng long lanh một cơn mưa tuyết trên những cành đào, lê, mận. Thoắt cái, gió xuân hây hẩy nồng nàn với những bông hoa lay ơn màu đen nhung hiếm quý. Sa Pa quả là món quà tặng diệu kì mà thiên nhiên dành cho đất nước ta.”`;

const PASSAGE_T31_T3_TRAINGHIA_BLANK = `CÁC CÂU VĂN CẦN ĐIỀN TỪ TRÁI NGHĨA
Kho từ ngữ cho sẵn: ngoằn ngoèo, đông đúc, cổ kính, gồ ghề

• Quê ngoại em là một miền quê yên bình, người dân sống thưa thớt chứ không (1) ............... như thành phố.
• Những con đường đất quê tôi chỗ thì thẳng tắp, chỗ lại (2) ..............., quanh co.
• Con đường mới đắp có chỗ bằng phẳng, có chỗ vẫn còn (3) ...............; bên cạnh công trình hiện đại, Hà Nội vẫn giữ nét đẹp (4) ............... của Hồ Gươm, tháp Rùa.`;

const PASSAGE_T31_T4_CAYDA = `BÀI VĂN “CÂY ĐA CỔ THỤ” (Miên Nguyễn – Chinh phục Tiếng Việt 4, tr. 166)
“Cây đa cao lớn đứng uy nghi trầm mặc ngay đầu con đường dẫn vào làng. Tôi không biết bác đa già đã đứng đó tự bao giờ? Có lẽ bác chính là nhân chứng lịch sử của làng tôi. Rễ cây cuồn cuộn nửa chìm nửa nổi trên mặt đất cắm sâu vào lòng đất. Rễ phụ từ cành cao rủ xuống mặt đất nom như một bộ râu dài của ông bụt trong những câu chuyện cổ tích bà thường hay kể. Thân cây xù xì, thô ráp, phải mấy người ôm mới xuể. Tán lá đa xoè rộng xanh rì, rợp bóng mát như một chiếc ô khổng lồ che nắng cho những bác nông dân vào những buổi trưa hè. Không những thế, đó còn là ngôi nhà chung của rất nhiều loài chim. Lá đa dày dặn to như chiếc quạt. Quả đa mọc thành từng chùm hình tròn, khi chín có màu đỏ thẫm lấp ló trong tán cây như những bóng đèn tí hon đang toả sáng.”`;

const PASSAGE_T31_T5_QUEHUONG_THO = `KHỔ THƠ “QUÊ HƯƠNG” (Đỗ Trung Quân)
“Quê hương là cầu tre nhỏ
Mẹ về nón lá nghiêng che
Quê hương là đêm trăng tỏ
Hoa cau rụng trắng ngoài thềm.”`;

const PASSAGE_T31_T5_CAYTRAM_BLANK = `BÀI VĂN “CÂY TRÁM ĐEN” (Theo Vi Hồng, Hồ Thuỷ Giang – Vở TLV 4, tr. 41)
Các câu văn cho sẵn:
(A) Trám đen có hai loại: trám đen tẻ và trám đen nếp.
(B) Xa quê đã ngót chục năm trời, tôi vẫn nhớ da diết những cây trám đen ở đầu bản.
(C) Cùi trám đen có chất béo, bùi và thơm.
(D) Quả trám đen tẻ chỉ bằng nửa quả nhót to, nhưng hai đầu nhọn hơn.

(1) ...............
Thân cây cao vút, thẳng như một cột nước từ trên trời rơi xuống. Cành cây mập mạp, nằm ngang, vươn toả như những gọng ô. Trên cái gọng ô ấy xoè tròn một chiếc ô xanh ngút ngát.
(2) ............... (3) ............... Cùi trám đen tẻ mỏng, cứng, hơi khô, xác, không ngon bằng trám đen nếp. (4) ............... Trám đen rất ưa xào với tóp mỡ, làm ô mai hay trộn xôi, cốm.`;

const PASSAGE_T31_T6_DEBAI = `ĐỀ BÀI & TIÊU CHÍ TỰ ĐỌC SOÁT BÀI VĂN TẢ CÂY CỐI (SGK tr. 104 – Phiếu Thứ Sáu)
Chọn 1 trong 3 đề bài:
• Đề 1: Tả một cây ăn quả em yêu thích.
• Đề 2: Tả một cây ở sân trường gắn bó với em và bạn bè.
• Đề 3: Tả một cây em biết qua phim ảnh, sách báo.

Tiêu chí tự đọc soát & chỉnh sửa bài viết (Bài 3):
[ ] Bố cục đủ 3 phần (Mở bài – Thân bài – Kết bài), trình bày rõ ràng theo trình tự miêu tả hợp lí.
[ ] Tả nổi bật đặc điểm riêng của cây bằng nhiều giác quan, kết hợp sự vật liên quan và bộc lộ tình cảm.
[ ] Có hình ảnh so sánh, nhân hoá sinh động; câu đủ CN–VN, không lặp từ, đúng chính tả và dấu câu.`;

export const TIENG_VIET_TUAN31_PHIEU_QUESTIONS: Question[] = [
  // =========================================================================
  // TUẦN 31 · THỨ HAI (tv_hk2_t31_t2) — Viết hoa tên cơ quan, tổ chức
  // =========================================================================
  {
    id: 'tv_t31_t2_b1a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan31',
    lessonId: 'tv_hk2_t31_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    prompt:
      'Quan sát hai nhóm: Tên người (Lý Thường Kiệt, Trần Hưng Đạo, Chu Văn An) và Tên cơ quan, tổ chức (Tổ chức Y tế Thế giới, Bộ Giáo dục và Đào tạo). Nêu điểm khác nhau về quy tắc viết hoa giữa hai nhóm:',
    points: 2,
    minWords: 18,
    placeholder: 'Trình bày điểm khác nhau về cách viết hoa tên người và tên cơ quan, tổ chức...',
    criteria: [
      {
        id: 'c1',
        label: 'Nêu đúng quy tắc viết hoa tên người: viết hoa chữ cái đầu của tất cả các tiếng',
        keywords: ['tên người', 'tất cả', 'các tiếng', 'viết hoa'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Tên người: viết hoa chữ cái đầu của tất cả các tiếng tạo thành tên.',
      },
      {
        id: 'c2',
        label: 'Nêu đúng quy tắc viết hoa tên cơ quan, tổ chức: viết hoa chữ cái đầu của các từ ngữ chỉ loại hình, chức năng/lĩnh vực và phạm vi hoạt động',
        keywords: ['cơ quan', 'tổ chức', 'loại hình', 'chức năng', 'lĩnh vực', 'phạm vi', 'chữ cái đầu'],
        minMatches: 3,
        points: 1,
        sampleDetail:
          'Tên cơ quan, tổ chức: viết hoa chữ cái đầu của các từ ngữ chỉ loại hình cơ quan, tổ chức; chức năng, lĩnh vực hoạt động và phạm vi hoạt động.',
      },
    ],
    modelAnswer: `Điểm khác nhau:
- Tên người: viết hoa chữ cái đầu của tất cả các tiếng tạo thành tên.
- Tên cơ quan, tổ chức: chỉ viết hoa chữ cái đầu của các từ ngữ chỉ loại hình cơ quan, tổ chức (Bộ, Tổ chức...); chức năng, lĩnh vực hoạt động (Giáo dục, Đào tạo, Y tế...) và phạm vi hoạt động (Thế giới, Việt Nam...).`,
    hints: {
      step1: 'So sánh số tiếng được viết hoa trong “Chu Văn An” với “Tổ chức Y tế Thế giới”.',
      step2: 'Trong tên cơ quan, tổ chức, không phải tiếng nào cũng viết hoa (ví dụ: chức, tế, giới, và, dục, tạo viết thường).',
      step3: 'Nhớ 3 bộ phận viết hoa chữ cái đầu ở tên cơ quan/tổ chức: loại hình – chức năng/lĩnh vực – phạm vi.',
    },
    rubricGuide: 'Nêu chính xác quy tắc viết hoa của cả hai nhóm (mỗi nhóm 1 điểm).',
  },
  {
    id: 'tv_t31_t2_b1b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan31',
    lessonId: 'tv_hk2_t31_t2',
    examIds: [],
    type: 'multi_part_choice',
    difficulty: 'co_ban',
    prompt: 'Xác định những trường hợp nào sau đây viết hoa ĐÚNG quy tắc tên cơ quan, tổ chức:',
    trueLabel: 'Viết hoa đúng',
    falseLabel: 'Viết hoa sai',
    points: 2,
    statements: [
      {
        id: 'cq_a',
        label: 'A',
        text: 'Ban Công tác Thiếu nhi Trung ương Đoàn',
        isTrue: true,
        points: 0.5,
        explanation: 'Viết hoa đúng các bộ phận: Ban (loại hình), Công tác, Thiếu nhi (lĩnh vực), Trung ương Đoàn (phạm vi).',
      },
      {
        id: 'cq_b',
        label: 'B',
        text: 'Câu lạc bộ tiếng Anh Tiểu học',
        isTrue: true,
        points: 0.5,
        explanation: 'Viết hoa đúng: Câu lạc bộ (loại hình), Anh (tên riêng), Tiểu học (phạm vi/cấp học).',
      },
      {
        id: 'cq_c',
        label: 'C',
        text: 'Đội thiếu niên Tiền phong Hồ Chí Minh',
        isTrue: false,
        points: 0.5,
        explanation: 'Sai vì viết thường “thiếu niên” — phải viết là “Đội Thiếu niên Tiền phong Hồ Chí Minh”.',
      },
      {
        id: 'cq_d',
        label: 'D',
        text: 'trường Đại học sư phạm Thái Nguyên',
        isTrue: false,
        points: 0.5,
        explanation: 'Sai vì viết thường “trường” và “sư phạm” — phải viết là “Trường Đại học Sư phạm Thái Nguyên”.',
      },
    ],
    hints: {
      step1: 'Kiểm tra chữ cái đầu của từ chỉ loại hình (Ban, Câu lạc bộ, Đội, Trường) và lĩnh vực hoạt động.',
      step2: 'Phương án C thiếu viết hoa “Thiếu”; phương án D thiếu viết hoa “Trường” và “Sư”.',
      step3: 'Đáp án đúng là A và B; sai là C và D.',
    },
    rubricGuide: 'Phân biệt đúng/sai chính xác cả 4 trường hợp (mỗi ý 0,5 điểm).',
  },
  {
    id: 'tv_t31_t2_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan31',
    lessonId: 'tv_hk2_t31_t2',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'van_dung',
    prompt: 'Viết lại các tên cơ quan, tổ chức sau cho đúng quy tắc viết hoa:',
    expression: '',
    points: 3,
    steps: [
      {
        id: 's1',
        label: 'a) tổ chức y tế thế giới → ...............',
        placeholder: 'Nhập tên viết hoa đúng...',
        acceptedAnswers: ['Tổ chức Y tế Thế giới'],
        displayAnswer: 'Tổ chức Y tế Thế giới',
        points: 1,
      },
      {
        id: 's2',
        label: 'b) ngân hàng nhà nước việt nam → ...............',
        placeholder: 'Nhập tên viết hoa đúng...',
        acceptedAnswers: ['Ngân hàng Nhà nước Việt Nam'],
        displayAnswer: 'Ngân hàng Nhà nước Việt Nam',
        points: 1,
      },
      {
        id: 's3',
        label: 'c) Uỷ ban bảo vệ và chăm sóc trẻ em Việt nam → ...............',
        placeholder: 'Nhập tên viết hoa đúng...',
        acceptedAnswers: ['Uỷ ban Bảo vệ và Chăm sóc trẻ em Việt Nam', 'Ủy ban Bảo vệ và Chăm sóc trẻ em Việt Nam'],
        displayAnswer: 'Uỷ ban Bảo vệ và Chăm sóc trẻ em Việt Nam',
        points: 1,
      },
    ],
    hints: {
      step1: 'Tách từng bộ phận: loại hình (Tổ chức, Ngân hàng, Uỷ ban) – lĩnh vực (Y tế, Nhà nước, Bảo vệ, Chăm sóc) – phạm vi (Thế giới, Việt Nam).',
      step2: 'Từ “và” và “trẻ em” không viết hoa; tên quốc gia “Việt Nam” viết hoa cả hai tiếng.',
      step3: 'a) Tổ chức Y tế Thế giới; b) Ngân hàng Nhà nước Việt Nam; c) Uỷ ban Bảo vệ và Chăm sóc trẻ em Việt Nam.',
    },
    rubricGuide: 'Viết hoa đúng quy tắc cả 3 tên cơ quan, tổ chức (mỗi tên 1 điểm).',
  },
  {
    id: 'tv_t31_t2_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan31',
    lessonId: 'tv_hk2_t31_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Tìm, sửa lỗi viết hoa tên cơ quan, tổ chức và vận dụng:
a) Tìm tên cơ quan, tổ chức bị viết sai quy tắc trong câu sau rồi viết lại cho đúng: “Vừa qua, bộ thông tin và truyền thông đã phối hợp với học viện báo chí và tuyên truyền tổ chức lớp Bồi dưỡng nghiệp vụ báo chí khu vực phía Bắc tại Hà Nội.”
b) Viết đúng tên tổ chức Đội của trường em và tên 1 cơ quan, tổ chức mà em biết.`,
    points: 2,
    minWords: 20,
    placeholder: 'Viết câu trả lời ý a) và ý b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Sửa đúng cả 2 tên: “Bộ Thông tin và Truyền thông” và “Học viện Báo chí và Tuyên truyền”',
        keywords: ['Bộ Thông tin và Truyền thông', 'Học viện Báo chí và Tuyên truyền'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Bộ Thông tin và Truyền thông; Học viện Báo chí và Tuyên truyền.',
      },
      {
        id: 'c2',
        label: 'Ý b) Viết đúng tên Liên đội Trường Tiểu học và tên 1 cơ quan, tổ chức hợp lệ',
        keywords: ['Liên đội', 'Trường Tiểu học'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Liên đội Trường Tiểu học...; Hội Chữ thập đỏ Việt Nam (hoặc Báo Thiếu niên Tiền phong và Nhi đồng).',
      },
    ],
    modelAnswer: `a) Sửa đúng: “Vừa qua, Bộ Thông tin và Truyền thông đã phối hợp với Học viện Báo chí và Tuyên truyền tổ chức lớp Bồi dưỡng nghiệp vụ báo chí khu vực phía Bắc tại Hà Nội.”
b) Gợi ý: Liên đội Trường Tiểu học Kim Đồng; Hội Chữ thập đỏ Việt Nam (hoặc Báo Thiếu niên Tiền phong và Nhi đồng).`,
    hints: {
      step1: 'Trong câu a có 2 tên cơ quan/trường học đang viết thường toàn bộ: “bộ thông tin và truyền thông” và “học viện báo chí và tuyên truyền”.',
      step2: 'Viết hoa chữ cái đầu: Bộ Thông tin và Truyền thông; Học viện Báo chí và Tuyên truyền.',
      step3: 'Ý b: Nhớ viết hoa “Liên đội Trường Tiểu học + [Tên trường]” và 1 tổ chức quen thuộc như Hội Chữ thập đỏ Việt Nam.',
    },
    rubricGuide: 'Ý a sửa đúng cả 2 tên cơ quan, tổ chức (1đ); ý b viết đúng quy tắc tên Đội trường em và 1 tổ chức khác (1đ).',
  },

  // =========================================================================
  // TUẦN 31 · THỨ BA (tv_hk2_t31_t3) — Đọc hiểu “Đường đi Sa Pa” & Từ trái nghĩa
  // =========================================================================
  {
    id: 'tv_t31_t3_b1a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan31',
    lessonId: 'tv_hk2_t31_t3',
    examIds: [],
    type: 'multiple_choice',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T31_T3_SAPA,
    prompt: 'Trong đoạn trích “Đường đi Sa Pa”, cụm từ “thoắt cái” lặp lại nhiều lần muốn nhấn mạnh điều gì?',
    options: [
      { id: 'A', text: 'A. Bốn mùa xuân, hạ, thu, đông nối tiếp nhau trôi đi rất nhanh.' },
      { id: 'B', text: 'B. Một ngày ở Sa Pa như trải qua nhiều mùa, tạo cảm giác bất ngờ, thú vị.' },
    ],
    correctOptionId: 'B',
    explanation:
      'Điệp ngữ “thoắt cái” nhấn mạnh sự thay đổi thời tiết nhanh chóng, kì diệu ở Sa Pa — chỉ trong một ngày mà như trải qua nhiều mùa, mang lại cảm giác bất ngờ, thú vị.',
    points: 1,
    hints: {
      step1: 'Đọc câu đầu đoạn trích: “Hôm sau chúng tôi đi Sa Pa” — đây là cảm nhận trong một ngày du khách ở Sa Pa.',
      step2: '“Thoắt cái” diễn tả sự chuyển biến bất ngờ của thời tiết từ thu sang đông rồi sang xuân ngay trong ngày.',
      step3: 'Chọn phương án B.',
    },
    rubricGuide: 'Chọn đúng phương án B (1 điểm).',
  },
  {
    id: 'tv_t31_t3_b1b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan31',
    lessonId: 'tv_hk2_t31_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T31_T3_SAPA,
    prompt:
      'Dựa vào đoạn trích “Đường đi Sa Pa” ở khung trên, vì sao tác giả khẳng định: “Sa Pa quả là món quà tặng diệu kì mà thiên nhiên dành cho đất nước ta.”?',
    points: 2,
    minWords: 16,
    placeholder: 'Giải thích vì sao tác giả gọi Sa Pa là món quà tặng diệu kì của thiên nhiên...',
    criteria: [
      {
        id: 'c1',
        label: 'Nêu được vẻ đẹp cảnh sắc thiên nhiên hùng vĩ, thơ mộng, hoa quý hiếm của Sa Pa',
        keywords: ['cảnh sắc', 'phong cảnh', 'thiên nhiên', 'đẹp', 'thơ mộng', 'hùng vĩ', 'hiếm quý'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Sa Pa có cảnh sắc thiên nhiên hùng vĩ, thơ mộng cùng nhiều loài hoa hiếm quý.',
      },
      {
        id: 'c2',
        label: 'Nêu được sự thay đổi thời tiết độc đáo, hiếm có trong một ngày (trải qua nhiều mùa)',
        keywords: ['thời tiết', 'khí hậu', 'nhiều mùa', 'thay đổi', 'độc đáo', 'hiếm có', 'một ngày'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Khí hậu trong lành và sự thay đổi thời tiết độc đáo, hiếm có chỉ trong một ngày.',
      },
    ],
    modelAnswer: `Tác giả khẳng định như vậy vì Sa Pa sở hữu cảnh sắc thiên nhiên hùng vĩ, thơ mộng, khí hậu trong lành cùng những loài hoa quý hiếm và đặc biệt là sự thay đổi thời tiết độc đáo như trải qua nhiều mùa chỉ trong một ngày.`,
    hints: {
      step1: 'Chú ý hai đặc điểm nổi bật nhất của Sa Pa trong đoạn trích: phong cảnh và thời tiết.',
      step2: 'Dùng các từ ngữ khái quát như: hùng vĩ, thơ mộng, khí hậu trong lành, thay đổi thời tiết độc đáo.',
      step3: 'Viết 1–2 câu tròn ý, rõ ràng.',
    },
    rubricGuide: 'Nêu đủ vẻ đẹp cảnh sắc (1đ) và nét độc đáo về thời tiết của Sa Pa (1đ).',
  },
  {
    id: 'tv_t31_t3_b2a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan31',
    lessonId: 'tv_hk2_t31_t3',
    examIds: [],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    prompt: 'Nối mỗi từ ở cột trái với từ có nghĩa trái ngược (từ trái nghĩa) tương ứng ở cột phải:',
    instruction: 'Chọn từng từ ở cột trái rồi nối với từ trái nghĩa ở cột phải.',
    leftColumnTitle: 'Từ đã cho',
    rightColumnTitle: 'Từ trái nghĩa',
    points: 1.5,
    pairs: [
      { id: 'tn1', leftText: 'a) xa xôi', rightText: 'gần gặn' },
      { id: 'tn2', leftText: 'b) rộng lớn', rightText: 'chật chội' },
      { id: 'tn3', leftText: 'c) bình yên', rightText: 'náo loạn' },
    ],
    rightOrder: ['tn3', 'tn1', 'tn2'],
    hints: {
      step1: '“xa xôi” chỉ khoảng cách xa ↔ trái nghĩa là “gần gặn”.',
      step2: '“rộng lớn” chỉ không gian rộng ↔ trái nghĩa là “chật chội”.',
      step3: '“bình yên” ↔ “náo loạn”.',
    },
    rubricGuide: 'Nối chính xác cả 3 cặp từ trái nghĩa (mỗi cặp 0,5 điểm).',
  },
  {
    id: 'tv_t31_t3_b2b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan31',
    lessonId: 'tv_hk2_t31_t3',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T31_T3_TRAINGHIA_BLANK,
    prompt:
      'Chọn từ trái nghĩa thích hợp từ kho từ cho sẵn điền vào 4 chỗ trống (1)–(4) (trái nghĩa với các từ: thưa thớt, thẳng tắp, bằng phẳng, hiện đại):',
    expression: '',
    points: 2,
    steps: [
      {
        id: 'b1',
        label: 'Ô trống (1) — trái nghĩa với “thưa thớt”',
        placeholder: 'Chọn từ (1)',
        acceptedAnswers: ['đông đúc'],
        displayAnswer: 'đông đúc',
        points: 0.5,
      },
      {
        id: 'b2',
        label: 'Ô trống (2) — trái nghĩa với “thẳng tắp”',
        placeholder: 'Chọn từ (2)',
        acceptedAnswers: ['ngoằn ngoèo'],
        displayAnswer: 'ngoằn ngoèo',
        points: 0.5,
      },
      {
        id: 'b3',
        label: 'Ô trống (3) — trái nghĩa với “bằng phẳng”',
        placeholder: 'Chọn từ (3)',
        acceptedAnswers: ['gồ ghề'],
        displayAnswer: 'gồ ghề',
        points: 0.5,
      },
      {
        id: 'b4',
        label: 'Ô trống (4) — trái nghĩa với “hiện đại”',
        placeholder: 'Chọn từ (4)',
        acceptedAnswers: ['cổ kính'],
        displayAnswer: 'cổ kính',
        points: 0.5,
      },
    ],
    hints: {
      step1: 'Trái nghĩa với “thưa thớt” là “đông đúc”; trái nghĩa với “thẳng tắp” là “ngoằn ngoèo”.',
      step2: 'Trái nghĩa với “bằng phẳng” là “gồ ghề”; trái nghĩa với “hiện đại” là “cổ kính”.',
      step3: 'Thứ tự: (1) đông đúc; (2) ngoằn ngoèo; (3) gồ ghề; (4) cổ kính.',
    },
    rubricGuide: 'Điền đúng cả 4 từ trái nghĩa (mỗi chỗ 0,5 điểm).',
  },
  {
    id: 'tv_t31_t3_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan31',
    lessonId: 'tv_hk2_t31_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Đặt 1–2 câu miêu tả cảnh đẹp quê hương em hoặc vùng núi Sa Pa, trong đó có sử dụng 1 cặp từ trái nghĩa (ghi chú rõ cặp từ trái nghĩa em đã dùng):',
    points: 2,
    minWords: 16,
    placeholder: 'Viết 1–2 câu miêu tả có cặp từ trái nghĩa và ghi chú cặp từ đó...',
    criteria: [
      {
        id: 'c1',
        label: 'Miêu tả sinh động cảnh đẹp quê hương hoặc vùng núi Sa Pa, câu đủ CN–VN',
        keywords: ['quê', 'sa pa', 'làng', 'thành phố', 'sông', 'núi', 'đẹp', 'yên bình', 'cảnh'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Nếu thành phố quê em ồn ào, đông đúc thì làng quê ngoại bên sông lại vô cùng yên bình, thoáng đãng.',
      },
      {
        id: 'c2',
        label: 'Sử dụng rõ ràng 1 cặp từ trái nghĩa phù hợp ngữ cảnh',
        keywords: ['ồn ào', 'yên bình', 'đông đúc', 'thưa thớt', 'cao', 'thấp', 'nóng', 'lạnh', 'hiện đại', 'cổ kính', 'trái nghĩa'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Cặp từ trái nghĩa: ồn ào – yên bình (hoặc đông đúc – thưa thớt).',
      },
    ],
    modelAnswer: `Nếu thành phố quê em ồn ào, đông đúc thì làng quê ngoại bên sông lại vô cùng yên bình, thoáng đãng. (Cặp từ trái nghĩa: ồn ào – yên bình).`,
    hints: {
      step1: 'Chọn 1 cặp từ trái nghĩa dễ đặt câu như: ồn ào – yên bình, hiện đại – cổ kính, rộng lớn – chật hẹp, cao – thấp.',
      step2: 'Dùng cặp từ đó để đối chiếu cảnh vật giúp câu văn nổi bật hơn.',
      step3: 'Ghi chú lại cặp từ trái nghĩa ở cuối câu.',
    },
    rubricGuide: 'Câu văn gợi tả sinh động (1đ) và sử dụng chính xác 1 cặp từ trái nghĩa (1đ).',
  },

  // =========================================================================
  // TUẦN 31 · THỨ TƯ (tv_hk2_t31_t4) — Đọc hiểu “Cây đa cổ thụ” & Ngữ pháp
  // =========================================================================
  {
    id: 'tv_t31_t4_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan31',
    lessonId: 'tv_hk2_t31_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T31_T4_CAYDA,
    prompt: `Đọc đoạn trích bài văn “Cây đa cổ thụ” ở khung trên và trả lời các câu hỏi:
a) Người viết đã miêu tả những bộ phận nào của cây đa cổ thụ theo thứ tự xuất hiện?
b) Tìm 1 hình ảnh so sánh và 1 hình ảnh nhân hoá trong đoạn văn trên.
c) Cây đa gắn bó với cuộc sống của người dân và thiên nhiên làng quê như thế nào?`,
    points: 3,
    minWords: 32,
    placeholder: 'Trả lời lần lượt các ý a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Liệt kê đúng thứ tự: dáng cây bao quát → rễ cây (rễ phụ) → thân cây → tán lá → lá đa → quả đa',
        keywords: ['dáng', 'rễ', 'thân', 'tán lá', 'lá', 'quả'],
        minMatches: 4,
        points: 1,
        sampleDetail: 'Thứ tự xuất hiện: dáng cây bao quát, rễ cây (và rễ phụ), thân cây, tán lá, lá đa và quả đa.',
      },
      {
        id: 'c2',
        label: 'Ý b) Tìm đúng 1 hình ảnh so sánh và 1 hình ảnh nhân hoá trong đoạn văn',
        keywords: ['như', 'chiếc ô', 'bộ râu', 'chiếc quạt', 'bóng đèn', 'bác đa già', 'nhân chứng'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'So sánh: “Tán lá đa xoè rộng xanh rì, rợp bóng mát như một chiếc ô khổng lồ”. Nhân hoá: “bác đa già... nhân chứng lịch sử của làng tôi”.',
      },
      {
        id: 'c3',
        label: 'Ý c) Nêu đúng sự gắn bó: che nắng cho các bác nông dân trưa hè và là ngôi nhà chung của nhiều loài chim',
        keywords: ['che nắng', 'nông dân', 'trưa hè', 'ngôi nhà chung', 'loài chim'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Cây đa che nắng cho các bác nông dân vào những buổi trưa hè và là ngôi nhà chung của rất nhiều loài chim.',
      },
    ],
    modelAnswer: `a) Thứ tự các bộ phận được miêu tả: dáng cây bao quát → rễ cây (rễ chính và rễ phụ) → thân cây → tán lá → lá đa → quả đa.
b) Hình ảnh so sánh: “Tán lá đa xoè rộng xanh rì, rợp bóng mát như một chiếc ô khổng lồ” (hoặc “Quả đa... như những bóng đèn tí hon đang toả sáng”). Hình ảnh nhân hoá: gọi cây là “bác đa già”, “nhân chứng lịch sử của làng tôi”.
c) Cây đa toả bóng mát che nắng cho các bác nông dân vào những buổi trưa hè và là ngôi nhà chung của rất nhiều loài chim.`,
    hints: {
      step1: 'Đọc lần lượt từng câu trong đoạn văn để ghi lại đúng thứ tự bộ phận của cây đa.',
      step2: 'Tìm hình ảnh có từ “như” cho so sánh và cách gọi “bác đa già” cho nhân hoá.',
      step3: 'Đọc câu thứ 6 và thứ 7 trong đoạn văn để trả lời ý c.',
    },
    rubricGuide: 'Trả lời chính xác cả 3 câu hỏi đọc hiểu (mỗi ý 1 điểm).',
  },
  {
    id: 'tv_t31_t4_b2a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan31',
    lessonId: 'tv_hk2_t31_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Xác định Trạng ngữ (TN) và dùng dấu gạch chéo (/) tách Chủ ngữ – Vị ngữ của câu sau: “Vào những buổi trưa hè, tán lá đa xoè rộng che nắng cho những bác nông dân.”',
    points: 2,
    minWords: 10,
    placeholder: 'Chạm chọn từ làm Trạng ngữ và chạm khoảng trống giữa CN / VN...',
    criteria: [
      {
        id: 'c1',
        label: 'Xác định đúng Trạng ngữ chỉ thời gian: “Vào những buổi trưa hè”',
        keywords: ['vào những buổi trưa hè', 'tn'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Vào những buổi trưa hè (TN)',
      },
      {
        id: 'c2',
        label: 'Tách đúng Chủ ngữ “tán lá đa” / Vị ngữ “xoè rộng che nắng cho những bác nông dân.”',
        keywords: ['tán lá đa / xoè rộng', 'tán lá đa'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'tán lá đa / xoè rộng che nắng cho những bác nông dân.',
      },
    ],
    modelAnswer: 'Vào những buổi trưa hè (TN), tán lá đa / xoè rộng che nắng cho những bác nông dân.',
    hints: {
      step1: 'Bộ phận đứng trước dấu phẩy chỉ thời gian (“Vào những buổi trưa hè”) là Trạng ngữ.',
      step2: 'Đặt câu hỏi: Cái gì xoè rộng che nắng cho những bác nông dân? → Chủ ngữ là “tán lá đa”.',
      step3: 'Đặt dấu gạch chéo (/) ngay sau “tán lá đa”.',
    },
    rubricGuide: 'Chọn đúng Trạng ngữ (1đ) và tách đúng Chủ ngữ / Vị ngữ (1đ).',
  },
  {
    id: 'tv_t31_t4_b2b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan31',
    lessonId: 'tv_hk2_t31_t4',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T31_T4_CAYDA,
    prompt: 'Xếp 6 từ trích từ bài đọc “Cây đa cổ thụ” ở khung trên vào đúng 3 nhóm Từ loại (Danh từ, Động từ, Tính từ):',
    instruction: 'Kéo hoặc chạm chọn từng từ vào đúng nhóm từ loại.',
    points: 3,
    items: [
      { id: 'd1', label: 'uy nghi' },
      { id: 'd2', label: 'cuồn cuộn' },
      { id: 'd3', label: 'che nắng' },
      { id: 'd4', label: 'cổ tích' },
      { id: 'd5', label: 'toả sáng' },
      { id: 'd6', label: 'chiếc quạt' },
    ],
    zones: [
      {
        id: 'danh_tu',
        label: 'Danh từ',
        description: 'Từ chỉ sự vật, khái niệm',
        acceptedItemIds: ['d4', 'd6'],
        pointsPerItem: 0.5,
      },
      {
        id: 'dong_tu',
        label: 'Động từ',
        description: 'Từ chỉ hoạt động, trạng thái',
        acceptedItemIds: ['d3', 'd5'],
        pointsPerItem: 0.5,
      },
      {
        id: 'tinh_tu',
        label: 'Tính từ',
        description: 'Từ chỉ đặc điểm, dáng vẻ',
        acceptedItemIds: ['d1', 'd2'],
        pointsPerItem: 0.5,
      },
    ],
    hints: {
      step1: '“cổ tích”, “chiếc quạt” là Danh từ.',
      step2: '“che nắng”, “toả sáng” là Động từ.',
      step3: '“uy nghi”, “cuồn cuộn” miêu tả dáng vẻ, trạng thái đặc điểm → Tính từ.',
    },
    rubricGuide: 'Phân loại chính xác cả 6 từ vào 3 nhóm từ loại (mỗi từ 0,5 điểm).',
  },

  // =========================================================================
  // TUẦN 31 · THỨ NĂM (tv_hk2_t31_t5) — Đọc mở rộng, Cây trám đen & Trả bài
  // =========================================================================
  {
    id: 'tv_t31_t5_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan31',
    lessonId: 'tv_hk2_t31_t5',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T31_T5_QUEHUONG_THO,
    prompt: `Đọc mở rộng Tuần 31: Đọc khổ thơ về quê hương ở khung trên và hoàn thành Phiếu đọc sách:
a) Tên bài thơ và Tác giả.
b) Hình ảnh quê hương em thích nhất trong khổ thơ.
c) Cảm nghĩ của em sau khi đọc khổ thơ.`,
    points: 3,
    minWords: 20,
    placeholder: 'Ghi nhanh các thông tin Phiếu đọc sách cho từng mục a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Ghi đúng tên bài thơ “Quê hương” và tác giả Đỗ Trung Quân',
        keywords: ['quê hương', 'đỗ trung quân'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Tên bài thơ: Quê hương – Tác giả: Đỗ Trung Quân.',
      },
      {
        id: 'c2',
        label: 'Ý b) Nêu được ít nhất 1 hình ảnh quê hương tiêu biểu trong khổ thơ (cầu tre nhỏ, mẹ về nón lá, đêm trăng tỏ, hoa cau rụng trắng)',
        keywords: ['cầu tre', 'nón lá', 'mẹ', 'trăng tỏ', 'hoa cau'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Hình ảnh đẹp: cầu tre nhỏ, mẹ về nón lá nghiêng che, đêm trăng tỏ, hoa cau rụng trắng ngoài thềm.',
      },
      {
        id: 'c3',
        label: 'Ý c) Bày tỏ cảm nghĩ yêu mến vẻ đẹp bình dị, thân thương của quê hương',
        keywords: ['yêu', 'bình dị', 'thân thương', 'gần gũi', 'ấm áp', 'nhớ', 'đẹp'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Em rất yêu mến vẻ đẹp bình dị, thân thương và ấm áp tình mẹ của quê hương.',
      },
    ],
    modelAnswer: `a) Tên bài thơ: Quê hương – Tác giả: Đỗ Trung Quân.
b) Hình ảnh em thích nhất: chiếc cầu tre nhỏ, bóng mẹ về dưới nón lá nghiêng che và đêm trăng tỏ có hoa cau rụng trắng ngoài thềm.
c) Cảm nghĩ của em: Khổ thơ gợi lên vẻ đẹp mộc mạc, bình dị và thân thương, giúp em thêm yêu quý quê hương và gia đình mình.`,
    hints: {
      step1: 'Xem dòng tiêu đề khung đọc để điền đúng tên bài thơ và tác giả.',
      step2: 'Chọn 1–2 hình ảnh gần gũi nhất trong 4 dòng thơ.',
      step3: 'Viết 1–2 câu nêu cảm xúc chân thành về vẻ đẹp quê hương.',
    },
    rubricGuide: 'Hoàn thành đầy đủ cả 3 mục của Phiếu đọc sách (mỗi mục 1 điểm).',
  },
  {
    id: 'tv_t31_t5_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan31',
    lessonId: 'tv_hk2_t31_t5',
    examIds: [],
    type: 'matching_pairs',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T31_T5_CAYTRAM_BLANK,
    prompt:
      'Chọn câu văn thích hợp (A, B, C, D) điền vào đúng các vị trí (1)–(4) để hoàn thiện bài văn “Cây trám đen”:',
    instruction: 'Kéo thả hoặc chạm chọn từng câu văn vào đúng vị trí (1)–(4) trong bài văn.',
    leftColumnTitle: 'Vị trí trong bài văn',
    rightColumnTitle: 'Câu văn cần điền',
    points: 2,
    pairs: [
      {
        id: 'ct1',
        leftText: 'Vị trí (1) — Mở bài giới thiệu cây trám đen đầu bản',
        rightText: '(B) Xa quê đã ngót chục năm trời, tôi vẫn nhớ da diết những cây trám đen ở đầu bản.',
      },
      {
        id: 'ct2',
        leftText: 'Vị trí (2) — Câu mở đoạn giới thiệu 2 loại trám đen',
        rightText: '(A) Trám đen có hai loại: trám đen tẻ và trám đen nếp.',
      },
      {
        id: 'ct3',
        leftText: 'Vị trí (3) — Tả hình dáng quả trám đen tẻ trước khi tả cùi',
        rightText: '(D) Quả trám đen tẻ chỉ bằng nửa quả nhót to, nhưng hai đầu nhọn hơn.',
      },
      {
        id: 'ct4',
        leftText: 'Vị trí (4) — Nêu hương vị cùi trám đen trước khi kể các món ăn',
        rightText: '(C) Cùi trám đen có chất béo, bùi và thơm.',
      },
    ],
    rightOrder: ['ct2', 'ct4', 'ct1', 'ct3'],
    hints: {
      step1: 'Vị trí (1) là Mở bài gián tiếp → câu B (“Xa quê đã ngót chục năm trời...”).',
      step2: 'Đoạn cuối nói về các loại trám và cùi trám đen tẻ → câu (2) là A (giới thiệu 2 loại), câu (3) là D (tả quả trám đen tẻ).',
      step3: 'Trước câu kể các món xào tóp mỡ, ô mai, trộn xôi là câu tả vị ngon của cùi trám → (4) là C. Đáp án: (1)–B; (2)–A; (3)–D; (4)–C.',
    },
    rubricGuide: 'Hoàn thiện chính xác cả 4 vị trí trong bài “Cây trám đen” (mỗi vị trí 0,5 điểm).',
  },
  {
    id: 'tv_t31_t5_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan31',
    lessonId: 'tv_hk2_t31_t5',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Sửa lỗi lặp từ và viết lại câu cho sinh động hơn (Trả bài văn miêu tả cây cối):
a) Sửa lỗi lặp từ quá nhiều ở đoạn sau: “Cây phượng có lá xanh. Lá phượng nhỏ li ti. Cành phượng dài. Hoa phượng đỏ rực.”
b) Viết lại câu sau có sử dụng biện pháp so sánh hoặc nhân hoá: “Cây bàng sân trường toả bóng mát cho chúng em vui chơi.”`,
    points: 2,
    minWords: 22,
    placeholder: 'Viết lại đoạn văn đã sửa lỗi lặp từ ở ý a) và câu nâng cấp ở ý b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Gộp câu, bỏ từ “phượng” lặp quá nhiều và diễn đạt mượt mà, giàu hình ảnh hơn',
        keywords: ['cây phượng', 'lá', 'nhỏ li ti', 'cành', 'hoa', 'đỏ rực'],
        minMatches: 4,
        points: 1,
        sampleDetail:
          'Cây phượng có tán lá xanh rờn, từng chiếc lá nhỏ li ti mọc trên những cành cây vươn dài, điểm xuyết chùm hoa đỏ rực.',
      },
      {
        id: 'c2',
        label: 'Ý b) Nâng cấp câu tả cây bàng bằng biện pháp so sánh (như chiếc ô...) hoặc nhân hoá (ân cần, dang tay...)',
        keywords: ['cây bàng', 'như', 'chiếc ô', 'ân cần', 'dang tay', 'bác bàng', 'bóng mát'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Cây bàng sân trường như một chiếc ô xanh khổng lồ, ân cần toả bóng mát cho chúng em vui chơi.',
      },
    ],
    modelAnswer: `a) Cây phượng có tán lá xanh rờn, từng chiếc lá nhỏ li ti mọc trên những cành cây vươn dài, điểm xuyết những chùm hoa đỏ rực.
b) Cây bàng sân trường như một chiếc ô xanh khổng lồ, ân cần toả bóng mát cho chúng em vui chơi.`,
    hints: {
      step1: 'Ý a: Chỉ giữ từ “Cây phượng” một lần ở đầu câu rồi nối các bộ phận lá, cành, hoa bằng từ gợi tả cho mạch lạc.',
      step2: 'Ý b: Có thể so sánh tán bàng “như một chiếc ô xanh khổng lồ” hoặc nhân hoá “ân cần dang tay che chở”.',
      step3: 'Đọc lại để bảo đảm câu văn mượt mà, không mắc lỗi lặp từ.',
    },
    rubricGuide: 'Ý a sửa gọn lỗi lặp từ và diễn đạt tự nhiên (1đ); ý b nâng cấp sinh động với so sánh hoặc nhân hoá (1đ).',
  },

  // =========================================================================
  // TUẦN 31 · THỨ SÁU (tv_hk2_t31_t6) — Thực hành viết bài văn tả cây cối hoàn chỉnh
  // =========================================================================
  {
    id: 'tv_t31_t6_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan31',
    lessonId: 'tv_hk2_t31_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Lập dàn ý nhanh cho bài văn miêu tả cây cối (Chọn 1 trong 3 đề SGK tr. 104: Đề 1: Tả một cây ăn quả em yêu thích | Đề 2: Tả một cây ở sân trường gắn bó với em và bạn bè | Đề 3: Tả một cây em biết qua phim ảnh, sách báo):
a) Đề bài & Tên cây em chọn.
b) Mở bài (trực tiếp hoặc gián tiếp).
c) Thân bài (tả bao quát, các bộ phận/thời kì phát triển & sự vật liên quan).
d) Kết bài (mở rộng hoặc không mở rộng).`,
    points: 2,
    minWords: 32,
    placeholder: 'Ghi nhanh các ý chuẩn bị cho 4 mục a), b), c), d)...',
    criteria: [
      {
        id: 'c1',
        label: 'Nêu rõ đề bài, tên cây và định hướng Mở bài – Kết bài',
        keywords: ['cây', 'mở bài', 'kết bài', 'trực tiếp', 'gián tiếp', 'mở rộng'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Đề 1: Tả cây xoài trong vườn nhà ông. Mở bài gián tiếp; Kết bài mở rộng.',
      },
      {
        id: 'c2',
        label: 'Nêu được các ý chính phần Thân bài (bao quát, bộ phận/thời kì, sự vật liên quan)',
        keywords: ['thân', 'cành', 'lá', 'hoa', 'quả', 'nắng', 'gió', 'chim'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Tả bao quát tán xoài xanh mát; rễ, thân nâu xù xì, lá dài xanh bóng, chùm hoa li ti, quả xoài chín vàng thơm ngọt; ong bướm, kỉ niệm cùng ông.',
      },
    ],
    modelAnswer: `a) Đề 1: Tả cây xoài cát trong vườn nhà ông ngoại em.
b) Mở bài gián tiếp: Dẫn từ khu vườn xanh mát đầy hoa trái của ông ngoại để giới thiệu cây xoài già.
c) Thân bài: Tả bao quát dáng cây cao lớn; tả chi tiết rễ ăn sâu, thân nâu sẫm chắc khoẻ, tán lá xum xuê xanh thẫm, mùa xuân hoa xoài nở thành chùm vàng nhạt, mùa hè quả xoài chín vàng ươm thơm ngọt; kết hợp tả nắng hè, tiếng chim ríu rít và kỉ niệm hai ông cháu hái xoài.
d) Kết bài mở rộng: Bày tỏ tình yêu thương với cây xoài cùng khu vườn ông ngoại và lời hứa chăm sóc cây thật tốt.`,
    hints: {
      step1: 'Ghi ngắn gọn bằng cụm từ chính để làm khung sườn cho bài viết hoàn chỉnh.',
      step2: 'Bảo đảm đủ 3 phần Mở bài – Thân bài – Kết bài.',
      step3: 'Ghi thêm ít nhất 1 sự vật liên quan (nắng, gió, chim chóc, kỉ niệm) ở Thân bài.',
    },
    rubricGuide: 'Chuẩn bị dàn ý đủ 4 mục rõ ràng, đúng trọng tâm đề chọn (2 điểm).',
  },
  {
    id: 'tv_t31_t6_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan31',
    lessonId: 'tv_hk2_t31_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    contextPassage: PASSAGE_T31_T6_DEBAI,
    prompt:
      'Thực hành viết bài văn miêu tả cây cối hoàn chỉnh (12–15 câu, chia rõ 3 phần Mở bài – Thân bài – Kết bài) cho 1 trong 3 đề bài ở khung trên (dựa vào dàn ý em đã chuẩn bị). Yêu cầu nâng cao: Kết hợp tả sự vật, hoạt động liên quan (nắng, gió, chim chóc, kỉ niệm...); sử dụng ít nhất 1 hình ảnh so sánh, 1 hình ảnh nhân hoá và 1 Trạng ngữ hoặc dấu ngoặc đơn/ngoặc kép; tự đọc soát chính tả và lỗi lặp từ.',
    points: 5,
    minWords: 100,
    placeholder: 'Viết bài văn miêu tả cây cối hoàn chỉnh (đủ Mở bài – Thân bài – Kết bài)...',
    criteria: [
      {
        id: 'c1',
        label: 'Bố cục đủ 3 phần Mở bài – Thân bài – Kết bài, trình bày theo trình tự miêu tả hợp lí',
        keywords: ['cây', 'thân', 'cành', 'lá', 'tán', 'hoa', 'quả', 'gốc'],
        minMatches: 4,
        points: 1.5,
        sampleDetail: 'Mở bài giới thiệu cây; Thân bài tả bao quát rồi tả chi tiết các bộ phận; Kết bài nêu cảm nghĩ.',
      },
      {
        id: 'c2',
        label: 'Miêu tả bằng nhiều giác quan kết hợp sự vật/hoạt động liên quan (nắng, gió, chim, kỉ niệm)',
        keywords: ['nắng', 'gió', 'chim', 'hương', 'thơm', 'mát', 'kỉ niệm', 'vui chơi', 'ngọt'],
        minMatches: 3,
        points: 1.5,
        sampleDetail: 'Kết hợp màu sắc, hương thơm, ánh nắng, tiếng chim hót và kỉ niệm gắn bó với cây.',
      },
      {
        id: 'c3',
        label: 'Sử dụng sinh động hình ảnh so sánh, nhân hoá và có Trạng ngữ hoặc dấu ngoặc đơn/ngoặc kép',
        keywords: ['như', 'tựa', 'giống', 'chiếc ô', 'vào mùa', 'mỗi khi', '(', '“'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Tán cây xoè rộng như một chiếc ô xanh khổng lồ; bác cây già dang tay che nắng.',
      },
      {
        id: 'c4',
        label: 'Bộc lộ tình cảm chân thành, diễn đạt mạch lạc, không lặp từ, đúng chính tả',
        keywords: ['yêu', 'gắn bó', 'chăm sóc', 'bảo vệ', 'quý', 'nhớ', 'kỉ niệm'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Cây không chỉ cho bóng mát/trái ngọt mà còn là người bạn thân thiết của tuổi thơ em.',
      },
    ],
    modelAnswer: `Trong khu vườn nhỏ sau nhà ông ngoại (nơi lưu giữ biết bao kỉ niệm tuổi thơ của em), em yêu thích nhất là cây xoài cát đã được ông trồng từ rất lâu.
Nhìn từ xa, cây xoài cao lớn, tán lá xanh rì xoè rộng như một chiếc ô khổng lồ che mát cả một góc vườn. Bộ rễ cây khoẻ khoắn, cắm sâu xuống lòng đất ẩm để hút nhựa sống nuôi cây. Thân cây to bằng vòng tay người lớn, vỏ màu nâu sẫm và hơi xù xì theo năm tháng. Từ thân chính, nhiều cành lớn vươn dài ra bốn phía như những cánh tay rắn chắc. Lá xoài thon dài, mặt trên xanh thẫm bóng mượt, khi có gió thổi qua lại khẽ rì rào trò chuyện.
Vào mỗi dịp cuối xuân, những chùm hoa xoài nhỏ li ti màu vàng nhạt nở rộ, toả hương thơm dịu nhẹ thu hút biết bao ong bướm tìm về. Rồi khi hè sang, từng chùm quả xoài lúc lỉu đung đưa trong nắng sớm. Quả xoài khi còn xanh có vị chua giòn, đến lúc chín lại chuyển sang màu vàng ươm, thơm lừng và ngọt lịm. Mỗi buổi trưa hè, đàn chim sâu lại nhảy nhót hót líu lo trên cành, còn hai ông cháu em thường ngồi dưới gốc xoài hóng gió và thưởng thức những trái chín đầu mùa.
Cây xoài không chỉ mang lại trái ngọt và bóng mát mà còn gắn liền với tình thương của ông ngoại dành cho em. Em luôn nhắc mình chăm tưới nước, giữ gìn cho cây mãi xanh tươi để mỗi mùa hè về khu vườn lại tràn ngập sắc vàng ngọt ngào ấy.`,
    hints: {
      step1: 'Mở bài có thể dẫn từ khu vườn, sân trường hoặc mùa trong năm và lồng một cặp dấu ngoặc đơn (...).',
      step2: 'Thân bài tách rõ đoạn tả các bộ phận và đoạn tả vẻ đẹp theo mùa/sự vật liên quan (nắng, gió, chim chóc, kỉ niệm).',
      step3: 'Đọc soát lại toàn bài: kiểm tra đủ 3 phần, ít nhất 1 so sánh + 1 nhân hoá + 1 Trạng ngữ, tránh lặp từ.',
    },
    rubricGuide: 'Đủ 3 phần rõ ràng (1,5đ); tả sinh động nhiều giác quan + sự vật liên quan (1,5đ); có so sánh, nhân hoá, TN/dấu câu (1đ); cảm xúc chân thành, không lỗi chính tả (1đ).',
  },
];
