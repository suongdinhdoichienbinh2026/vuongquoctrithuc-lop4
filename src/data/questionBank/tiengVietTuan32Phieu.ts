import { Question } from '../../types/curriculum';

// =========================================================================
// NGỮ LIỆU ĐỌC HIỂU — BỘ PHIẾU LUYỆN TẬP MỞ RỘNG – NÂNG CAO TUẦN 32
// Chủ điểm: Vì một thế giới bình yên (5 phiếu: Thứ Hai – Thứ Sáu)
// =========================================================================

const PASSAGE_T32_T2_BINH_BLANK = `CÁC CÂU VĂN CẦN ĐIỀN TỪ CÓ TIẾNG “BÌNH”
Kho từ ngữ cho sẵn: hoà bình, bình an, bình yên, thanh bình

• Chim bồ câu trắng là biểu tượng cho khát vọng (1) ............... của nhân loại.
• Các chiến sĩ ngày đêm canh giữ bầu trời để bảo vệ cuộc sống (2) ............... cho mỗi mái nhà.
• Làng quê Việt Nam êm ả và (3) ............... bên dòng sông thơ mộng.`;

const PASSAGE_T32_T2_HOA_BLANK = `CÁC CÂU VĂN CẦN ĐIỀN TỪ CÓ TIẾNG “HOÀ”
Kho từ ngữ cho sẵn: hoà âm, hoà đồng, hoà hảo, hoà nhã, hoà quyện

• Chúng ta cần giữ tình (1) ............... với các nước láng giềng và sống (2) ............... với bạn bè.
• Sự (3) ............... giữa lời ca và điệu múa tạo nên màn trình diễn tuyệt vời; chị ấy nói năng rất (4) ..............., dễ nghe.`;

const PASSAGE_T32_T3_NGOINHA = `TRÍCH ĐOẠN BỨC THƯ “NGÔI NHÀ CỦA YÊU THƯƠNG” (Lương Thanh Bình – SGK tr. 117)
“Bạn ơi, thế bạn ăn cơm ở đâu? Trời mưa, bạn làm thế nào để khỏi ướt? Những đêm rét như đêm qua, bạn nằm ở đâu mà ngủ?... Nếu tôi và bạn mà là người lớn, chúng mình sẽ vứt tất cả đạn, bom, súng,... ra ngoài Trái Đất cơ. Biển để nuôi cá, nước phải sạch. Chúng mình sẽ cùng xây dựng những ngôi nhà rất to, triệu triệu gian, để cho tất cả các bạn trên thế giới sống chung... Những chú chim xinh đẹp, hót hay, bầy hươu nai hiền lành, ngoan ngoãn cần thiên nhiên bao la và bầu trời tự do, khoáng đãng thì lại bị nhốt trong lồng, trong chuồng.”`;

const PASSAGE_T32_T3_QUANGBINH_BLANK = `ĐOẠN VĂN “CẢNH ĐẸP QUẢNG BÌNH” (Theo Văn Nhĩ – Từ và câu NC 4, tr. 119–120)
Kho từ ngữ gợi tả cho sẵn: dải lụa, thảm lúa vàng, thấp thoáng, trắng xoá, kì vĩ, trùng điệp

“Từ Đèo Ngang nhìn về hướng nam, ta bắt gặp một khung cảnh thiên nhiên (1) ...............: phía tây là dãy Trường Sơn (2) ..............., phía đông nhìn ra biển cả, ở giữa là một vùng đồng bằng biếc xanh màu diệp lục. Sông Ròn, sông Gianh, sông Nhật Lệ, những con sông như những (3) ............... vắt ngang giữa (4) ............... rồi đổ ra biển cả. Còn biển thì suốt ngày tung bọt (5) ..............., kì cọ hàng trăm mỏm đá nhấp nhô (6) ............... dưới rừng thuỳ dương...”`;

const PASSAGE_T32_T4_SUTU = `CÂU CHUYỆN “SƯ TỬ VÀ CHUỘT NHẮT” (La Fontaine – Tập làm văn 4, tr. 11)
“Vài ngày sau, sư tử rơi vào bẫy của những người thợ săn. Dù cố gắng vùng vẫy thế nào nó cũng không thể làm rách chiếc lưới. Chú chuột nhỏ được tha mạng lần trước vô tình đi ngang qua đó. Nghe thấy tiếng gào thét tuyệt vọng của sư tử, nó vội chạy tới xem chuyện gì xảy ra.
Ngay khi nhìn thấy sư tử đang gặp nguy hiểm, chuột nhỏ không ngần ngại nhảy lên chiếc lưới và bắt đầu dùng những chiếc răng sắc nhọn của mình để cắn mắt lưới. Một lúc sau, cuối cùng nó cũng mở được một lỗ hổng đủ to cho sư tử thoát ra ngoài. Qua cơn hiểm nguy, chúa tể rừng xanh quay sang cảm ơn vị cứu tinh nhỏ bé:
– Ngươi đã tới giải cứu khi ta cần giúp đỡ. Hãy tha thứ cho sự kiêu căng của ta lúc trước.
Chuột nhỏ đáp lại:
– Vì ngài đã tha mạng cho tôi nên bất cứ khi nào ngài gặp hiểm nguy, hãy gầm lên thật to và tôi sẽ lập tức tới ngay!
Sau đó, sư tử và chuột cùng hứa sẽ luôn giúp đỡ nhau và kể từ đó, chúng trở thành đôi bạn thân.”`;

const PASSAGE_T32_T5_SONTINH_BLANK = `ĐOẠN VĂN TƯỞNG TƯỢNG “ĐÓNG VAI SƠN TINH” (Vở TLV 4, tr. 47)
Kho từ ngữ cho sẵn: mây đen ùn ùn kéo tới, vua vùng nước thẳm, chúa miền non cao, hoá phép, cuộc chiến, đuối sức

“Ta là Sơn Tinh, (1) ............... Nghe tin Hùng Vương thứ mười tám mở hội kén rể cho công chúa Mị Nương, ta đến cầu hôn. Do đem lễ vật đầy đủ đến trước, ta được vua chấp thuận cho đón Mị Nương về. Trên đường về, bỗng nhiên ta thấy (2) ..............., trời nổi dông gió, mưa lớn mù mịt. Thì ra là Thuỷ Tinh, (3) ............... đang cho quân đuổi theo ta. Không chịu khuất phục, ta liền (4) ............... dời từng quả đồi, dựng từng dãy núi ngăn dòng nước lũ. (5) ............... kéo dài suốt mấy tháng trời khiến muôn loài lao đao. Cuối cùng, Thuỷ Tinh (6) ............... đành rút quân về biển.”`;

const PASSAGE_T32_T6_DEBAI = `ĐỀ BÀI & TIÊU CHÍ TỰ ĐỌC SOÁT ĐOẠN VĂN TƯỞNG TƯỢNG (SGK tr. 116, 118 – Phiếu Thứ Sáu)
Chọn 1 trong 4 đề bài:
• Đề 1: Đóng vai Sơn Tinh (hoặc Thuỷ Tinh) trong “Sơn Tinh, Thuỷ Tinh”.
• Đề 2: Đóng vai Mi-lô thuyết phục cha trong “Nghệ sĩ trống”.
• Đề 3: Đóng vai ông nhạc sĩ trong “Ông Bụt đã đến”.
• Đề 4: Thay lời chú sư tử ở khu bảo tồn Ngô-rông-gô-rô kể về cuộc sống bình yên của mình.

Tiêu chí tự đọc soát & chỉnh sửa bài viết (Bài 3 – theo 3 tiêu chí SGK tr. 118):
[ ] Cách xưng hô và lời kể có phù hợp với vai nhân vật đã lựa chọn không?
[ ] Nội dung tưởng tượng có kết nối hợp lí với câu chuyện gốc và mang yếu tố mới mẻ, thú vị không?
[ ] Đã lựa chọn từ ngữ gợi tả phù hợp hoàn cảnh và soát kĩ lỗi dùng từ, đặt câu, chính tả chưa?`;

export const TIENG_VIET_TUAN32_PHIEU_QUESTIONS: Question[] = [
  // =========================================================================
  // TUẦN 32 · THỨ HAI (tv_hk2_t32_t2) — Nghĩa tiếng “bình” & Lựa chọn từ ngữ
  // =========================================================================
  {
    id: 'tv_t32_t2_b1a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan32',
    lessonId: 'tv_hk2_t32_t2',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'co_ban',
    prompt: 'Phân biệt nghĩa của tiếng “bình”: Xếp 10 từ ngữ sau vào đúng 2 nhóm nghĩa thích hợp:',
    instruction: 'Kéo hoặc chạm chọn từng từ vào đúng nhóm nghĩa của tiếng “bình”.',
    points: 5,
    items: [
      { id: 'b1', label: 'bình an' },
      { id: 'b2', label: 'bình chọn' },
      { id: 'b3', label: 'bình luận' },
      { id: 'b4', label: 'bình yên' },
      { id: 'b5', label: 'thanh bình' },
      { id: 'b6', label: 'bình phẩm' },
      { id: 'b7', label: 'bình xét' },
      { id: 'b8', label: 'hoà bình' },
      { id: 'b9', label: 'bình bầu' },
      { id: 'b10', label: 'bình tâm' },
    ],
    zones: [
      {
        id: 'yen_on',
        label: '“Bình” có nghĩa là yên ổn',
        description: 'Gợi trạng thái yên lành, không chiến tranh hay xáo trộn',
        acceptedItemIds: ['b1', 'b4', 'b5', 'b8', 'b10'],
        pointsPerItem: 0.5,
      },
      {
        id: 'xem_xet',
        label: '“Bình” có nghĩa là xem xét, xác định',
        description: 'Chỉ hoạt động nhận xét, đánh giá, lựa chọn',
        acceptedItemIds: ['b2', 'b3', 'b6', 'b7', 'b9'],
        pointsPerItem: 0.5,
      },
    ],
    hints: {
      step1: 'Các từ ghép với an, yên, thanh, hoà, tâm đều gợi sự yên ổn.',
      step2: 'Các từ ghép với chọn, luận, phẩm, xét, bầu đều chỉ việc xem xét, đánh giá.',
      step3: 'Mỗi nhóm có đúng 5 từ.',
    },
    rubricGuide: 'Phân loại chính xác cả 10 từ có tiếng “bình” vào 2 nhóm (mỗi từ 0,5 điểm).',
  },
  {
    id: 'tv_t32_t2_b1b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan32',
    lessonId: 'tv_hk2_t32_t2',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T32_T2_BINH_BLANK,
    prompt: 'Chọn từ có tiếng “bình” thích hợp từ kho từ cho sẵn điền vào 3 chỗ trống (1)–(3):',
    expression: '',
    points: 1.5,
    steps: [
      {
        id: 's1',
        label: 'Ô trống (1)',
        placeholder: 'Chọn từ (1)',
        acceptedAnswers: ['hoà bình', 'hòa bình'],
        displayAnswer: 'hoà bình',
        points: 0.5,
      },
      {
        id: 's2',
        label: 'Ô trống (2)',
        placeholder: 'Chọn từ (2)',
        acceptedAnswers: ['bình an', 'bình yên'],
        displayAnswer: 'bình an',
        points: 0.5,
      },
      {
        id: 's3',
        label: 'Ô trống (3)',
        placeholder: 'Chọn từ (3)',
        acceptedAnswers: ['thanh bình', 'bình yên'],
        displayAnswer: 'thanh bình',
        points: 0.5,
      },
    ],
    hints: {
      step1: 'Chim bồ câu trắng là biểu tượng cho khát vọng “hoà bình” của nhân loại.',
      step2: 'Các chiến sĩ bảo vệ cuộc sống “bình an” (hoặc “bình yên”) cho mỗi mái nhà.',
      step3: 'Làng quê Việt Nam êm ả và “thanh bình” (hoặc “bình yên”).',
    },
    rubricGuide: 'Điền đúng từ ngữ phù hợp ngữ cảnh cho cả 3 chỗ trống (mỗi chỗ 0,5 điểm).',
  },
  {
    id: 'tv_t32_t2_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan32',
    lessonId: 'tv_hk2_t32_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Chọn từ ngữ gợi tả độc đáo nhất trong ngoặc đơn và giải thích ngắn gọn lí do lựa chọn:
a) Đàn chim én (bay / lượn / chao liệng) giữa trời xanh như đùa giỡn với từng làn mây.
b) Những chú ve sầu (kêu / ca hát / kêu ran) trên những cành phượng vĩ để chào đón mùa hè.
c) Chú nghé con đang (nhấm nháp / ăn / gặm) mấy nhánh cỏ non bên bờ đê.`,
    points: 3,
    minWords: 28,
    placeholder: 'Ghi từ em chọn và giải thích ngắn gọn lí do cho từng ý a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Chọn “chao liệng” và nêu được tác dụng gợi dáng chim nghiêng cánh bay lượn sinh động, uyển chuyển',
        keywords: ['chao liệng', 'uyển chuyển', 'sinh động', 'nghiêng cánh', 'bay lượn'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Chọn “chao liệng” vì gợi tả dáng chim nghiêng cánh bay lượn sinh động, uyển chuyển trên bầu trời.',
      },
      {
        id: 'c2',
        label: 'Ý b) Chọn “ca hát” và giải thích được biện pháp nhân hoá, ví tiếng ve như bản nhạc chào đón mùa hè',
        keywords: ['ca hát', 'nhân hoá', 'nhân hóa', 'vui tươi', 'bản nhạc', 'sinh động'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Chọn “ca hát” vì dùng biện pháp nhân hoá, ví tiếng ve rộn rã như bản nhạc chào đón mùa hè.',
      },
      {
        id: 'c3',
        label: 'Ý c) Chọn “nhấm nháp” và giải thích được động tác gặm cỏ chậm rãi, thong thả, thưởng thức thú vị',
        keywords: ['nhấm nháp', 'chậm rãi', 'thong thả', 'thưởng thức', 'thú vị'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Chọn “nhấm nháp” vì gợi tả động tác gặm cỏ chậm rãi, thong thả, thú vị của chú nghé con.',
      },
    ],
    modelAnswer: `a) Chọn từ: “chao liệng”. Vì từ này gợi tả dáng chim nghiêng cánh bay lượn sinh động, uyển chuyển trên bầu trời.
b) Chọn từ: “ca hát”. Vì sử dụng biện pháp nhân hoá, ví tiếng ve như bản nhạc vui tươi chào đón mùa hè.
c) Chọn từ: “nhấm nháp”. Vì gợi tả động tác gặm cỏ chậm rãi, thong thả, đầy thú vị của chú nghé con.`,
    hints: {
      step1: 'So sánh sắc thái biểu cảm của 3 từ trong ngoặc: từ nào vừa đúng nghĩa vừa gợi hình ảnh, cảm xúc sống động nhất?',
      step2: 'Các từ độc đáo nhất lần lượt là: chao liệng, ca hát, nhấm nháp.',
      step3: 'Viết thêm 1 ý ngắn giải thích vì sao từ đó hay hơn hai từ còn lại.',
    },
    rubricGuide: 'Chọn đúng từ gợi tả độc đáo và giải thích thuyết phục cho cả 3 câu (mỗi câu 1 điểm).',
  },
  {
    id: 'tv_t32_t2_b3a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan32',
    lessonId: 'tv_hk2_t32_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Tự tìm từ ngữ gợi tả ấn tượng điền vào chỗ trống để viết hoàn chỉnh 3 câu văn sinh động:
a) Giọt sương .................... trên phiến lá.
b) Trăng .................... với những vì sao đêm.
c) Nắng ban mai .................... lụa tơ vàng óng trên cánh đồng.`,
    points: 1.5,
    minWords: 15,
    placeholder: 'Viết hoàn chỉnh 3 câu a), b), c) với từ ngữ gợi tả giàu hình ảnh...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Dùng từ gợi tả hình ảnh giọt sương sinh động (đọng, long lanh, nằm nghiêng, lăn tròn...)',
        keywords: ['giọt sương', 'đọng', 'long lanh', 'nằm nghiêng', 'lấp lánh', 'lăn tròn'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Giọt sương long lanh (hoặc đọng / nằm nghiêng) trên phiến lá.',
      },
      {
        id: 'c2',
        label: 'Ý b) Dùng từ gợi tả hoặc nhân hoá ánh trăng với sao đêm (trò chuyện, thủ thỉ, tâm sự, dạo chơi...)',
        keywords: ['trăng', 'trò chuyện', 'thủ thỉ', 'tâm sự', 'đùa vui', 'dạo chơi'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Trăng trò chuyện (hoặc thủ thỉ / tâm sự) với những vì sao đêm.',
      },
      {
        id: 'c3',
        label: 'Ý c) Dùng động từ gợi tả ánh nắng ấn tượng (dệt, trải, tung, rải...)',
        keywords: ['nắng ban mai', 'dệt', 'trải', 'tung', 'rải'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Nắng ban mai dệt (hoặc trải / tung) lụa tơ vàng óng trên cánh đồng.',
      },
    ],
    modelAnswer: `a) Giọt sương long lanh (hoặc đọng / nằm nghiêng) trên phiến lá.
b) Trăng thủ thỉ trò chuyện (hoặc tâm sự) với những vì sao đêm.
c) Nắng ban mai dệt (hoặc trải / tung) lụa tơ vàng óng trên cánh đồng.`,
    hints: {
      step1: 'Ý a: Gợi hình ảnh giọt sương tròn trong suốt sáng sớm (long lanh, nằm nghiêng, đọng...).',
      step2: 'Ý b: Dùng từ nhân hoá để trăng và sao thêm gần gũi (trò chuyện, thủ thỉ, tâm sự...).',
      step3: 'Ý c: Gắn với “lụa tơ vàng óng” nên dùng động từ “dệt”, “trải” hoặc “tung”.',
    },
    rubricGuide: 'Tìm được từ ngữ gợi tả ấn tượng, hợp ngữ cảnh cho cả 3 câu (mỗi câu 0,5 điểm).',
  },
  {
    id: 'tv_t32_t2_b3b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan32',
    lessonId: 'tv_hk2_t32_t2',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T32_T2_HOA_BLANK,
    prompt: 'Chọn từ có tiếng “hoà” thích hợp từ kho từ cho sẵn điền vào 4 chỗ trống (1)–(4):',
    expression: '',
    points: 2,
    steps: [
      {
        id: 'h1',
        label: 'Ô trống (1)',
        placeholder: 'Chọn từ (1)',
        acceptedAnswers: ['hoà hảo', 'hòa hảo'],
        displayAnswer: 'hoà hảo',
        points: 0.5,
      },
      {
        id: 'h2',
        label: 'Ô trống (2)',
        placeholder: 'Chọn từ (2)',
        acceptedAnswers: ['hoà đồng', 'hòa đồng'],
        displayAnswer: 'hoà đồng',
        points: 0.5,
      },
      {
        id: 'h3',
        label: 'Ô trống (3)',
        placeholder: 'Chọn từ (3)',
        acceptedAnswers: ['hoà quyện', 'hòa quyện'],
        displayAnswer: 'hoà quyện',
        points: 0.5,
      },
      {
        id: 'h4',
        label: 'Ô trống (4)',
        placeholder: 'Chọn từ (4)',
        acceptedAnswers: ['hoà nhã', 'hòa nhã'],
        displayAnswer: 'hoà nhã',
        points: 0.5,
      },
    ],
    hints: {
      step1: '“Tình hoà hảo” dùng cho mối quan hệ tốt đẹp giữa các nước; “sống hoà đồng” dùng với bạn bè.',
      step2: 'Lời ca và điệu múa kết hợp ăn ý gọi là “hoà quyện”.',
      step3: 'Cách nói năng dịu dàng, lịch sự là “hoà nhã”. (Từ “hoà âm” không dùng).',
    },
    rubricGuide: 'Điền chính xác cả 4 từ có tiếng “hoà” (mỗi chỗ 0,5 điểm).',
  },

  // =========================================================================
  // TUẦN 32 · THỨ BA (tv_hk2_t32_t3) — Đọc hiểu “Ngôi nhà của yêu thương” & Tính từ
  // =========================================================================
  {
    id: 'tv_t32_t3_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan32',
    lessonId: 'tv_hk2_t32_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T32_T3_NGOINHA,
    prompt: `Đọc trích đoạn bức thư “Ngôi nhà của yêu thương” ở khung trên và trả lời:
a) Những câu hỏi liên tiếp ở đầu đoạn cho thấy tình cảm gì của bạn nhỏ đối với bạn không có nhà?
b) Bạn nhỏ mơ ước khi lớn lên sẽ làm những điều gì cho thế giới, cho trẻ em và các loài vật?`,
    points: 2,
    minWords: 28,
    placeholder: 'Trả lời đầy đủ hai ý a) và b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Nêu được sự đồng cảm, thương xót, lo lắng và quan tâm sâu sắc của bạn nhỏ',
        keywords: ['đồng cảm', 'thương xót', 'thương', 'quan tâm', 'lo lắng', 'thiếu thốn'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Thể hiện sự đồng cảm, thương xót và quan tâm sâu sắc của bạn nhỏ đối với cảnh ngộ thiếu thốn, không có nhà cửa của bạn nhỏ khác.',
      },
      {
        id: 'c2',
        label: 'Ý b) Nêu đủ các ước mơ: vứt bỏ vũ khí bom đạn, làm sạch biển nuôi cá, xây nhà to cho mọi trẻ em sống chung, trả tự do cho chim muông/hươu nai',
        keywords: ['bom', 'đạn', 'sạch', 'xây dựng', 'ngôi nhà', 'tự do', 'thiên nhiên'],
        minMatches: 3,
        points: 1,
        sampleDetail:
          'Vứt bỏ hết vũ khí, bom đạn ra ngoài Trái Đất; làm sạch biển để nuôi cá; xây dựng triệu triệu gian nhà cho mọi bạn nhỏ sống chung và trả tự do cho chim muông, hươu nai về với thiên nhiên.',
      },
    ],
    modelAnswer: `a) Những câu hỏi liên tiếp ở đầu đoạn thể hiện sự đồng cảm, thương xót và quan tâm sâu sắc của bạn nhỏ đối với cảnh ngộ thiếu thốn, không có nhà cửa của các bạn nhỏ khác.
b) Bạn nhỏ mơ ước khi lớn lên sẽ vứt bỏ hết đạn, bom, súng ra ngoài Trái Đất; giữ biển sạch để nuôi cá; xây dựng những ngôi nhà triệu triệu gian cho tất cả trẻ em trên thế giới sống chung và trả tự do cho chim muông, hươu nai trở về với thiên nhiên bao la.`,
    hints: {
      step1: 'Ý a: Hỏi liên tiếp về chỗ ăn, chỗ trú mưa, chỗ ngủ đêm rét cho thấy tấm lòng yêu thương, xót xa sâu sắc.',
      step2: 'Ý b: Nhặt đủ 4 việc làm mơ ước bạn nhỏ nhắc tới trong đoạn trích.',
      step3: 'Viết tròn câu, rõ ý cho cả a) và b).',
    },
    rubricGuide: 'Ý a nêu đúng tình cảm đồng cảm, thương xót (1đ); ý b nêu đủ các ước mơ cao đẹp của bạn nhỏ (1đ).',
  },
  {
    id: 'tv_t32_t3_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan32',
    lessonId: 'tv_hk2_t32_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T32_T3_NGOINHA,
    prompt: `Luyện tập về Tính từ theo văn bản đọc ở khung trên:
a) Tìm các tính từ trong câu: “Bạn ơi, những chú chim xinh đẹp, hót hay, bầy hươu nai hiền lành, ngoan ngoãn cần thiên nhiên bao la và bầu trời tự do, khoáng đãng thì lại bị nhốt trong lồng, trong chuồng.”
b) Tìm 3 tính từ có nghĩa giống với từ “bao la” (chỉ độ rộng lớn) để thay thế vào câu văn trên.`,
    points: 2,
    minWords: 16,
    placeholder: 'Liệt kê các tính từ ở ý a) và 3 tính từ đồng nghĩa với “bao la” ở ý b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Tìm được các tính từ: xinh đẹp, hay, hiền lành, ngoan ngoãn, bao la, tự do, khoáng đãng',
        keywords: ['xinh đẹp', 'hay', 'hiền lành', 'ngoan ngoãn', 'bao la', 'tự do', 'khoáng đãng'],
        minMatches: 5,
        points: 1,
        sampleDetail: 'Các tính từ: xinh đẹp, hay, hiền lành, ngoan ngoãn, bao la, tự do, khoáng đãng.',
      },
      {
        id: 'c2',
        label: 'Ý b) Tìm được 3 tính từ đồng nghĩa với “bao la” (mênh mông, bát ngát, thênh thang, rộng lớn...)',
        keywords: ['mênh mông', 'bát ngát', 'thênh thang', 'rộng lớn', 'rộng rãi', 'vô tận'],
        minMatches: 3,
        points: 1,
        sampleDetail: '3 tính từ thay thế cho “bao la”: mênh mông, bát ngát, thênh thang (hoặc rộng lớn).',
      },
    ],
    modelAnswer: `a) Các tính từ trong câu: xinh đẹp, hay, hiền lành, ngoan ngoãn, bao la, tự do, khoáng đãng.
b) 3 tính từ đồng nghĩa có thể thay thế cho “bao la”: mênh mông, bát ngát, thênh thang (hoặc rộng lớn).`,
    hints: {
      step1: 'Tính từ chỉ đặc điểm ngoại hình, tính nết, âm thanh, không gian: xinh đẹp, hay, hiền lành, ngoan ngoãn, bao la, tự do, khoáng đãng.',
      step2: 'Nhớ lại các từ gợi không gian rộng lớn vô cùng: mênh mông, bát ngát, thênh thang, rộng lớn.',
      step3: 'Ghi đầy đủ hai ý a) và b).',
    },
    rubricGuide: 'Ý a tìm đúng các tính từ trong câu (1đ); ý b nêu đúng 3 tính từ thay thế (1đ).',
  },
  {
    id: 'tv_t32_t3_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan32',
    lessonId: 'tv_hk2_t32_t3',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T32_T3_QUANGBINH_BLANK,
    prompt:
      'Chọn từ ngữ gợi tả thích hợp từ kho từ cho sẵn điền vào 6 chỗ trống (1)–(6) để hoàn thiện đoạn văn “Cảnh đẹp Quảng Bình”:',
    expression: '',
    points: 3,
    steps: [
      { id: 'q1', label: 'Ô trống (1)', placeholder: 'Chọn từ (1)', acceptedAnswers: ['kì vĩ'], displayAnswer: 'kì vĩ', points: 0.5 },
      { id: 'q2', label: 'Ô trống (2)', placeholder: 'Chọn từ (2)', acceptedAnswers: ['trùng điệp'], displayAnswer: 'trùng điệp', points: 0.5 },
      { id: 'q3', label: 'Ô trống (3)', placeholder: 'Chọn từ (3)', acceptedAnswers: ['dải lụa'], displayAnswer: 'dải lụa', points: 0.5 },
      { id: 'q4', label: 'Ô trống (4)', placeholder: 'Chọn từ (4)', acceptedAnswers: ['thảm lúa vàng'], displayAnswer: 'thảm lúa vàng', points: 0.5 },
      { id: 'q5', label: 'Ô trống (5)', placeholder: 'Chọn từ (5)', acceptedAnswers: ['trắng xoá', 'trắng xóa'], displayAnswer: 'trắng xoá', points: 0.5 },
      { id: 'q6', label: 'Ô trống (6)', placeholder: 'Chọn từ (6)', acceptedAnswers: ['thấp thoáng'], displayAnswer: 'thấp thoáng', points: 0.5 },
    ],
    hints: {
      step1: 'Khung cảnh thiên nhiên “kì vĩ”; dãy núi Trường Sơn nối tiếp nhau “trùng điệp”.',
      step2: 'Những con sông mềm mại như “dải lụa” vắt ngang giữa “thảm lúa vàng”.',
      step3: 'Biển tung bọt “trắng xoá”; mỏm đá nhấp nhô “thấp thoáng” dưới rừng thuỳ dương.',
    },
    rubricGuide: 'Điền chính xác cả 6 từ gợi tả vào đoạn văn (mỗi chỗ 0,5 điểm).',
  },

  // =========================================================================
  // TUẦN 32 · THỨ TƯ (tv_hk2_t32_t4) — Đọc hiểu “Sư tử và chuột nhắt” & Ngữ pháp
  // =========================================================================
  {
    id: 'tv_t32_t4_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan32',
    lessonId: 'tv_hk2_t32_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T32_T4_SUTU,
    prompt: `Đọc câu chuyện “Sư tử và chuột nhắt” ở khung trên và trả lời các câu hỏi:
a) Khi thấy sư tử mắc bẫy thợ săn, chú chuột nhỏ đã hành động như thế nào?
b) Sư tử đã nói gì với chuột nhỏ sau khi được giải cứu? Điều đó cho thấy sự thay đổi nào ở sư tử?
c) Câu chuyện gợi cho em bài học gì về tình bạn và cách đối xử với muôn loài?`,
    points: 3,
    minWords: 34,
    placeholder: 'Trả lời lần lượt các ý a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Kể đúng hành động của chuột nhỏ: không ngần ngại nhảy lên lưới, dùng răng sắc nhọn cắn mắt lưới mở lỗ hổng cứu sư tử',
        keywords: ['nhảy lên', 'răng sắc nhọn', 'cắn mắt lưới', 'lỗ hổng', 'thoát ra'],
        minMatches: 3,
        points: 1,
        sampleDetail:
          'Chuột nhỏ không ngần ngại nhảy lên chiếc lưới, dùng những chiếc răng sắc nhọn cắn mắt lưới, mở một lỗ hổng đủ to cho sư tử thoát ra ngoài.',
      },
      {
        id: 'c2',
        label: 'Ý b) Nêu lời cảm ơn và xin lỗi sự kiêu căng của sư tử; chỉ ra sự thay đổi (biết nhận lỗi, khiêm tốn, trân trọng bạn nhỏ bé)',
        keywords: ['cảm ơn', 'tha thứ', 'kiêu căng', 'nhận lỗi', 'khiêm tốn', 'trân trọng'],
        minMatches: 3,
        points: 1,
        sampleDetail:
          'Sư tử cảm ơn chuột nhỏ và xin tha thứ cho sự kiêu căng lúc trước; điều đó cho thấy sư tử đã biết nhận lỗi, khiêm tốn và trân trọng giá trị của bạn nhỏ bé.',
      },
      {
        id: 'c3',
        label: 'Ý c) Rút ra bài học: không kiêu ngạo, coi thường người nhỏ bé hơn mình; biết sống nhân ái, giúp đỡ lẫn nhau',
        keywords: ['kiêu ngạo', 'coi thường', 'nhỏ bé', 'giúp đỡ', 'nhân ái', 'tình bạn', 'yêu thương'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Không nên kiêu ngạo, coi thường người nhỏ bé hơn mình; biết sống nhân ái, giúp đỡ lẫn nhau lúc khó khăn.',
      },
    ],
    modelAnswer: `a) Chuột nhỏ không ngần ngại nhảy lên chiếc lưới, dùng những chiếc răng sắc nhọn cắn đứt mắt lưới để mở một lỗ hổng đủ to cho sư tử thoát ra ngoài.
b) Sư tử cảm ơn chuột nhỏ và xin tha thứ cho sự kiêu căng lúc trước. Điều đó cho thấy sư tử đã biết nhận lỗi, trở nên khiêm tốn và biết trân trọng giá trị của người bạn nhỏ bé.
c) Bài học: Không nên kiêu ngạo hay coi thường người nhỏ bé hơn mình; hãy biết sống nhân ái, ghi nhớ ơn nghĩa và sẵn sàng giúp đỡ lẫn nhau lúc khó khăn.`,
    hints: {
      step1: 'Đọc đoạn 2 để tìm chi tiết hành động của chuột nhỏ và lời nói của sư tử.',
      step2: 'Từ lời xin tha thứ, suy ra đức tính mới đáng quý của sư tử.',
      step3: 'Liên hệ thực tế để rút ra bài học sâu sắc về tình bạn.',
    },
    rubricGuide: 'Trả lời đầy đủ, rõ ràng cả 3 câu hỏi đọc hiểu (mỗi ý 1 điểm).',
  },
  {
    id: 'tv_t32_t4_b2a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan32',
    lessonId: 'tv_hk2_t32_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Xác định Trạng ngữ (TN) và dùng dấu gạch chéo (/) tách Chủ ngữ – Vị ngữ của câu sau: “Qua cơn hiểm nguy, chúa tể rừng xanh quay sang cảm ơn vị cứu tinh nhỏ bé.”',
    points: 2,
    minWords: 10,
    placeholder: 'Chạm chọn từ làm Trạng ngữ và chạm khoảng trống giữa CN / VN...',
    criteria: [
      {
        id: 'c1',
        label: 'Xác định đúng Trạng ngữ: “Qua cơn hiểm nguy”',
        keywords: ['qua cơn hiểm nguy', 'tn'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Qua cơn hiểm nguy (TN)',
      },
      {
        id: 'c2',
        label: 'Tách đúng Chủ ngữ “chúa tể rừng xanh” / Vị ngữ “quay sang cảm ơn vị cứu tinh nhỏ bé.”',
        keywords: ['chúa tể rừng xanh / quay sang', 'chúa tể rừng xanh'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'chúa tể rừng xanh / quay sang cảm ơn vị cứu tinh nhỏ bé.',
      },
    ],
    modelAnswer: 'Qua cơn hiểm nguy (TN), chúa tể rừng xanh / quay sang cảm ơn vị cứu tinh nhỏ bé.',
    hints: {
      step1: 'Cụm từ “Qua cơn hiểm nguy” đứng trước dấu phẩy là Trạng ngữ.',
      step2: 'Đặt câu hỏi: Ai / Con gì quay sang cảm ơn vị cứu tinh nhỏ bé? → Chủ ngữ là “chúa tể rừng xanh”.',
      step3: 'Đặt dấu gạch chéo (/) ngay sau “chúa tể rừng xanh”.',
    },
    rubricGuide: 'Chọn đúng Trạng ngữ (1đ) và tách đúng Chủ ngữ / Vị ngữ (1đ).',
  },
  {
    id: 'tv_t32_t4_b2b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan32',
    lessonId: 'tv_hk2_t32_t4',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T32_T4_SUTU,
    prompt: 'Xếp 6 từ ngữ trích từ truyện “Sư tử và chuột nhắt” ở khung trên vào đúng 3 nhóm Từ loại (Danh từ, Động từ, Tính từ):',
    instruction: 'Kéo hoặc chạm chọn từng từ vào đúng nhóm từ loại.',
    points: 3,
    items: [
      { id: 'st1', label: 'chiếc lưới' },
      { id: 'st2', label: 'sắc nhọn' },
      { id: 'st3', label: 'gầm lên' },
      { id: 'st4', label: 'cứu tinh' },
      { id: 'st5', label: 'vùng vẫy' },
      { id: 'st6', label: 'kiêu căng' },
    ],
    zones: [
      {
        id: 'danh_tu',
        label: 'Danh từ',
        description: 'Từ chỉ sự vật, người/nhân vật',
        acceptedItemIds: ['st1', 'st4'],
        pointsPerItem: 0.5,
      },
      {
        id: 'dong_tu',
        label: 'Động từ',
        description: 'Từ chỉ hoạt động',
        acceptedItemIds: ['st3', 'st5'],
        pointsPerItem: 0.5,
      },
      {
        id: 'tinh_tu',
        label: 'Tính từ',
        description: 'Từ chỉ đặc điểm, tính cách',
        acceptedItemIds: ['st2', 'st6'],
        pointsPerItem: 0.5,
      },
    ],
    hints: {
      step1: '“chiếc lưới”, “cứu tinh” là Danh từ.',
      step2: '“gầm lên”, “vùng vẫy” là Động từ.',
      step3: '“sắc nhọn”, “kiêu căng” là Tính từ.',
    },
    rubricGuide: 'Phân loại chính xác cả 6 từ ngữ vào 3 nhóm từ loại (mỗi từ 0,5 điểm).',
  },

  // =========================================================================
  // TUẦN 32 · THỨ NĂM (tv_hk2_t32_t5) — Nói & Nghe + Trả bài đoạn văn tưởng tượng
  // =========================================================================
  {
    id: 'tv_t32_t5_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan32',
    lessonId: 'tv_hk2_t32_t5',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Nói và nghe (Chung tay bảo vệ động vật – SGK tr. 119): Viết 3–4 câu trình bày ý kiến của em về lí do cần bảo vệ động vật hoang dã và nêu 2 việc làm thiết thực học sinh có thể thực hiện (gợi ý: trồng nhiều cây xanh tạo môi trường sống; không xả rác ra sông, rừng; không chụp ảnh cùng động vật hoang dã bị nuôi nhốt; tuyên truyền bảo vệ loài thú quý hiếm...).',
    points: 2,
    minWords: 32,
    placeholder: 'Viết 3–4 câu trình bày lí do cần bảo vệ động vật hoang dã và 2 việc làm thiết thực...',
    criteria: [
      {
        id: 'c1',
        label: 'Nêu rõ lí do cần bảo vệ động vật hoang dã (cân bằng sinh thái, thiên nhiên phong phú, bình yên)',
        keywords: ['động vật', 'hoang dã', 'sinh thái', 'thiên nhiên', 'trái đất', 'cân bằng', 'quý hiếm'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Động vật hoang dã giúp cân bằng hệ sinh thái và làm cho Trái Đất thêm phong phú, bình yên.',
      },
      {
        id: 'c2',
        label: 'Nêu được ít nhất 2 việc làm thiết thực học sinh có thể thực hiện',
        keywords: ['trồng cây', 'xả rác', 'tuyên truyền', 'săn bắt', 'nuôi nhốt', 'bảo vệ'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Học sinh có thể trồng nhiều cây xanh, không xả rác bừa bãi và tuyên truyền mọi người không săn bắt thú quý hiếm.',
      },
    ],
    modelAnswer: `Động vật hoang dã đóng vai trò quan trọng giúp cân bằng hệ sinh thái và làm cho Trái Đất thêm phong phú, bình yên. Để chung tay bảo vệ các loài vật, học sinh chúng em có thể trồng thêm nhiều cây xanh tạo môi trường sống và giữ vệ sinh, không xả rác ra sông suối, rừng cây. Bên cạnh đó, em sẽ tích cực tuyên truyền tới bạn bè và người thân không săn bắt hay mua bán các loài thú quý hiếm.`,
    hints: {
      step1: 'Câu 1 nêu vai trò của động vật hoang dã đối với thiên nhiên và Trái Đất.',
      step2: 'Câu 2–3 liệt kê 2 việc làm cụ thể, vừa sức với học sinh lớp 4.',
      step3: 'Viết rõ ràng, thuyết phục, đúng chính tả.',
    },
    rubricGuide: 'Nêu được lí do hợp lí (1đ) và 2 việc làm thiết thực (1đ).',
  },
  {
    id: 'tv_t32_t5_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan32',
    lessonId: 'tv_hk2_t32_t5',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T32_T5_SONTINH_BLANK,
    prompt:
      'Chọn từ ngữ thích hợp từ kho từ cho sẵn điền vào 6 chỗ trống (1)–(6) để hoàn thiện đoạn văn tưởng tượng (Đóng vai Sơn Tinh):',
    expression: '',
    points: 3,
    steps: [
      { id: 'st1', label: 'Ô trống (1)', placeholder: 'Chọn cụm từ (1)', acceptedAnswers: ['chúa miền non cao'], displayAnswer: 'chúa miền non cao', points: 0.5 },
      { id: 'st2', label: 'Ô trống (2)', placeholder: 'Chọn cụm từ (2)', acceptedAnswers: ['mây đen ùn ùn kéo tới'], displayAnswer: 'mây đen ùn ùn kéo tới', points: 0.5 },
      { id: 'st3', label: 'Ô trống (3)', placeholder: 'Chọn cụm từ (3)', acceptedAnswers: ['vua vùng nước thẳm'], displayAnswer: 'vua vùng nước thẳm', points: 0.5 },
      { id: 'st4', label: 'Ô trống (4)', placeholder: 'Chọn cụm từ (4)', acceptedAnswers: ['hoá phép', 'hóa phép'], displayAnswer: 'hoá phép', points: 0.5 },
      { id: 'st5', label: 'Ô trống (5)', placeholder: 'Chọn cụm từ (5)', acceptedAnswers: ['cuộc chiến', 'Cuộc chiến'], displayAnswer: 'cuộc chiến', points: 0.5 },
      { id: 'st6', label: 'Ô trống (6)', placeholder: 'Chọn cụm từ (6)', acceptedAnswers: ['đuối sức'], displayAnswer: 'đuối sức', points: 0.5 },
    ],
    hints: {
      step1: 'Sơn Tinh là “chúa miền non cao”; Thuỷ Tinh là “vua vùng nước thẳm”.',
      step2: 'Trước khi trời nổi dông gió, mưa lớn mù mịt là cảnh “mây đen ùn ùn kéo tới”.',
      step3: 'Sơn Tinh “hoá phép” dời đồi dựng núi → “cuộc chiến” kéo dài mấy tháng → Thuỷ Tinh “đuối sức” rút quân.',
    },
    rubricGuide: 'Điền đúng cả 6 cụm từ vào đoạn văn đóng vai Sơn Tinh (mỗi chỗ 0,5 điểm).',
  },
  {
    id: 'tv_t32_t5_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan32',
    lessonId: 'tv_hk2_t32_t5',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Rèn kĩ năng Trả bài đoạn văn tưởng tượng (Sửa lỗi xưng hô & Phát triển chi tiết mới):
a) Phát hiện và sửa lỗi xưng hô chưa phù hợp vai nhân vật trong câu sau (đóng vai Mi-lô nói với cha trong truyện “Nghệ sĩ trống”): “Bố ơi, hôm nay anh hãy cho phép bạn đi học lớp chơi trống nhé!”
b) Nếu đóng vai chú sư tử ở khu bảo tồn Ngô-rông-gô-rô, em sẽ viết tiếp 1–2 câu kể chi tiết mới thú vị khi thấy chiếc xe chở khách du lịch đi ngang qua tán cây:`,
    points: 2,
    minWords: 20,
    placeholder: 'Sửa câu nói của Mi-lô ở ý a) và viết 1–2 câu đóng vai chú sư tử ở ý b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Sửa đúng cách xưng hô con nói với bố: “Bố ơi, hôm nay bố hãy cho phép con đi học lớp chơi trống nhé!”',
        keywords: ['bố ơi', 'bố hãy', 'cho phép con', 'chơi trống'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Bố ơi, hôm nay bố hãy cho phép con đi học lớp chơi trống nhé!',
      },
      {
        id: 'c2',
        label: 'Ý b) Giữ đúng ngôi kể xưng “tôi” hoặc “ta”, kể được chi tiết tưởng tượng thú vị, thân thiện với du khách',
        keywords: ['tôi', 'ta', 'du lịch', 'xe', 'bình yên', 'thân thiện', 'yêu thương', 'vẫy đuôi'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Nhìn những chiếc xe du lịch chậm rãi lướt qua, ta chẳng hề sợ hãi mà chỉ khẽ vẫy đuôi chào, bởi ta biết con người đến đây bằng tình yêu thương chứ không mang theo súng đạn.',
      },
    ],
    modelAnswer: `a) Sửa lỗi xưng hô: “Bố ơi, hôm nay bố hãy cho phép con đi học lớp chơi trống nhé!”
b) Gợi ý: Nhìn những chiếc xe du lịch chậm rãi lướt qua, ta chẳng hề sợ hãi mà chỉ khẽ vẫy đuôi chào, bởi ta biết con người đến đây bằng tình yêu thương chứ không mang theo súng đạn.`,
    hints: {
      step1: 'Ý a: Mi-lô là con nói chuyện với bố → đổi “anh” thành “bố” và “bạn” thành “con”.',
      step2: 'Ý b: Đóng vai sư tử xưng “ta” hoặc “tôi”, tưởng tượng cảm xúc bình yên khi gặp đoàn khách du lịch.',
      step3: 'Kiểm tra dấu câu và xưng hô nhất quán.',
    },
    rubricGuide: 'Ý a sửa đúng xưng hô (1đ); ý b viết tiếp hợp vai nhân vật và sáng tạo (1đ).',
  },

  // =========================================================================
  // TUẦN 32 · THỨ SÁU (tv_hk2_t32_t6) — Thực hành viết Đoạn văn tưởng tượng
  // =========================================================================
  {
    id: 'tv_t32_t6_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan32',
    lessonId: 'tv_hk2_t32_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Lập dàn ý nhanh cho đoạn văn tưởng tượng (Chọn 1 trong 4 đề: Đề 1: Đóng vai Sơn Tinh hoặc Thuỷ Tinh trong “Sơn Tinh, Thuỷ Tinh” | Đề 2: Đóng vai Mi-lô thuyết phục cha trong “Nghệ sĩ trống” | Đề 3: Đóng vai ông nhạc sĩ trong “Ông Bụt đã đến” | Đề 4: Thay lời chú sư tử ở khu bảo tồn Ngô-rông-gô-rô kể về cuộc sống bình yên của mình):
a) Đề bài, nhân vật đóng vai & cách xưng hô phù hợp.
b) Các chi tiết quan trọng giữ lại từ truyện gốc.
c) Chi tiết tưởng tượng mới / suy nghĩ, cảm xúc riêng của nhân vật.`,
    points: 2,
    minWords: 28,
    placeholder: 'Ghi nhanh các ý chuẩn bị cho 3 mục a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Xác định rõ nhân vật đóng vai và cách xưng hô phù hợp (ta / con / tôi)',
        keywords: ['đóng vai', 'xưng', 'ta', 'con', 'tôi', 'sơn tinh', 'mi-lô', 'nhạc sĩ', 'sư tử'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Chọn Đề 4: Đóng vai chú sư tử ở Ngô-rông-gô-rô, xưng “tôi” (hoặc “ta”).',
      },
      {
        id: 'c2',
        label: 'Ý b) Giữ lại được chi tiết cốt lõi từ câu chuyện gốc',
        keywords: ['truyện', 'chi tiết', 'bình yên', 'rừng', 'bảo tồn', 'trống', 'hoa lan', 'núi', 'lũ'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'Khu bảo tồn rộng lớn, đồng cỏ xanh tươi, nhiều loài vật sống hoà bình, du khách đến tham quan.',
      },
      {
        id: 'c3',
        label: 'Ý c) Đề xuất được chi tiết tưởng tượng mới mẻ, bộc lộ cảm xúc riêng của nhân vật',
        keywords: ['tưởng tượng', 'cảm xúc', 'suy nghĩ', 'vui', 'hạnh phúc', 'tự hào', 'mơ ước'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'Cảm xúc khoan khoái dưới nắng sớm, vẫy đuôi chào đoàn xe du lịch và ước mong thiên nhiên mãi bình yên.',
      },
    ],
    modelAnswer: `a) Chọn Đề 4: Đóng vai chú sư tử sống ở khu bảo tồn Ngô-rông-gô-rô; cách xưng hô: xưng “tôi”.
b) Chi tiết giữ lại từ bài đọc: Sống giữa thảo nguyên xanh bao la, không bị đe doạ bởi súng săn, chung sống hoà bình cùng linh dương, hươu cao cổ và đón những chiếc xe chở du khách.
c) Chi tiết tưởng tượng mới & cảm xúc: Cảm giác khoan khoái khi nằm phơi nắng trên bãi cỏ mịn, khẽ vẫy đuôi chào một em bé đang chụp ảnh qua khung cửa kính xe và thầm cảm ơn con người đã gìn giữ mái nhà bình yên này.`,
    hints: {
      step1: 'Chọn 1 nhân vật em nhớ rõ câu chuyện nhất và xác định ngay từ xưng hô (“ta”, “con” hoặc “tôi”).',
      step2: 'Ghi lại 2–3 tình tiết chính của truyện gốc để đoạn văn không bị lạc đề.',
      step3: 'Thêm 1–2 suy nghĩ, hành động tưởng tượng thú vị mang dấu ấn riêng của em.',
    },
    rubricGuide: 'Chuẩn bị đầy đủ 3 mục dàn ý rõ ràng, hợp lí (2 điểm).',
  },
  {
    id: 'tv_t32_t6_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan32',
    lessonId: 'tv_hk2_t32_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    contextPassage: PASSAGE_T32_T6_DEBAI,
    prompt:
      'Thực hành viết đoạn văn tưởng tượng hoàn chỉnh (8–10 câu) cho 1 trong 4 đề bài ở khung trên (dựa vào dàn ý đã chuẩn bị). Yêu cầu nâng cao: Giữ đúng ngôi kể và cách xưng hô xuyên suốt; lựa chọn ít nhất 2 từ ngữ gợi tả độc đáo, giàu sức gợi; sử dụng 1 câu có Trạng ngữ hoặc dấu ngoặc kép; tự đọc soát dùng từ, đặt câu và chính tả.',
    points: 5,
    minWords: 80,
    placeholder: 'Viết đoạn văn tưởng tượng hoàn chỉnh (8–10 câu, giữ đúng ngôi kể và cách xưng hô)...',
    criteria: [
      {
        id: 'c1',
        label: 'Giữ nhất quán ngôi kể thứ nhất và cách xưng hô phù hợp với nhân vật đã chọn',
        keywords: ['tôi', 'ta', 'con', 'mình'],
        minMatches: 1,
        points: 1.5,
        sampleDetail: 'Xưng “tôi” xuyên suốt từ đầu đến cuối đoạn văn khi đóng vai chú sư tử.',
      },
      {
        id: 'c2',
        label: 'Kết nối hợp lí với câu chuyện gốc và có ít nhất 1 chi tiết tưởng tượng mới mẻ, thú vị, bộc lộ rõ tâm trạng nhân vật',
        keywords: ['bình yên', 'thảo nguyên', 'nắng', 'du khách', 'trống', 'hoa', 'mưa lũ', 'vui', 'hạnh phúc', 'tự hào'],
        minMatches: 3,
        points: 1.5,
        sampleDetail: 'Kể sinh động cảnh sống bình yên và chi tiết gặp gỡ đầy thân thiện với du khách.',
      },
      {
        id: 'c3',
        label: 'Lựa chọn từ ngữ gợi tả giàu sức gợi và có sử dụng Trạng ngữ hoặc dấu ngoặc kép',
        keywords: ['mỗi buổi', 'trên', 'khi', 'dưới', '“', '”', 'long lanh', 'thênh thang', 'mênh mông', 'êm đềm'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Mỗi buổi sớm mai, khi nắng vàng trải lụa tơ trên thảo nguyên mênh mông...',
      },
      {
        id: 'c4',
        label: 'Diễn đạt liền mạch thành đoạn văn 8–10 câu, đủ CN–VN, đúng chính tả',
        keywords: ['.', ','],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Đoạn văn viết liền mạch, câu văn trong sáng, giàu cảm xúc.',
      },
    ],
    modelAnswer: `Tôi là một chú sư tử lớn lên giữa khu bảo tồn thiên nhiên Ngô-rông-gô-rô rộng lớn và thanh bình. Mỗi buổi sớm mai, khi ánh nắng ban mai dệt những sợi lụa vàng óng trên thảo nguyên mênh mông, cả đàn tôi lại thong thả vươn vai đón gió mát. Xa xa, những đàn linh dương, ngựa vằn vẫn ung dung nhấm nháp cỏ non bên bờ hồ trong vắt. Ở nơi này, chúng tôi chẳng bao giờ phải lo sợ tiếng súng săn hay những chiếc bẫy hiểm ác. Đang nằm lim dim dưới tán cây keo rợp mát, tôi bỗng thấy một chiếc xe chở khách du lịch chậm rãi lướt qua. Qua khung cửa kính, một cô bé có đôi mắt tròn xoe mỉm cười thật tươi và khẽ nói: “Chú sư tử trông thật hiền lành và oai vệ!”. Nghe vậy, tôi chẳng hề gầm gừ mà chỉ khẽ vẫy đuôi thay cho lời chào thân thiện. Tôi hiểu rằng con người đến đây bằng tình yêu thương và lòng trân trọng thiên nhiên. Trong lòng tôi trào dâng niềm hạnh phúc ấm áp, chỉ mong mái nhà chung Ngô-rông-gô-rô sẽ mãi mãi bình yên như thế.`,
    hints: {
      step1: 'Viết liền mạch thành một đoạn văn 8–10 câu, không tách nhiều dòng rời rạc.',
      step2: 'Kiểm tra suốt đoạn chỉ dùng một cách xưng hô thống nhất với nhân vật đóng vai.',
      step3: 'Lồng 1 lời nói trực tiếp trong dấu ngoặc kép (“...”) và 1 câu có Trạng ngữ mở đầu cho đoạn văn thật nổi bật.',
    },
    rubricGuide: 'Đúng ngôi kể & xưng hô (1,5đ); kết nối truyện gốc + chi tiết tưởng tượng giàu cảm xúc (1,5đ); có từ gợi tả hay & TN/ngoặc kép (1đ); diễn đạt mạch lạc, chuẩn chính tả (1đ).',
  },
];
