import { Question } from '../../types/curriculum';
import {
  IMG_B16_HIGHLAND,
  IMG_B16_SEA,
  LSDL_B16_LESSON_ID,
  SVG_B16_TABLE_101,
  SVG_B16_TABLE_102,
  SVG_B16_TABLE_103,
  mkEssay,
  mkMatch,
  mkMc,
  mkTf,
} from './lichSuDiaLiKnttB15B17Helpers';

const L = LSDL_B16_LESSON_ID;

export const LICH_SU_KNTT_BAI16_QUESTIONS: Question[] = [
  // =========================================================================
  // BÀI 16 — MÃ ĐỀ 101 (40 phút, 12 câu, 10,0 điểm)
  // =========================================================================
  mkMatch({
    id: 'lsdl_b16_m101_q1',
    lessonId: L,
    examId: 'lsdl_b16_m101',
    prompt: 'Nối mỗi địa danh ở cột A với địa phương phù hợp ở cột B.',
    points: 2,
    pairs: [
      { id: 'p1', leftText: 'Bãi biển Sầm Sơn', rightText: 'Thanh Hoá' },
      { id: 'p2', leftText: 'Cảng Cửa Lò', rightText: 'Nghệ An' },
      { id: 'p3', leftText: 'Vùng làm muối Sa Huỳnh', rightText: 'Quảng Ngãi' },
      { id: 'p4', leftText: 'Vùng làm muối Cà Ná', rightText: 'Khánh Hoà' },
    ],
    rightOrder: ['p2', 'p4', 'p1', 'p3'], // 1-C, 2-A, 3-D, 4-B
  }),
  mkMc({
    id: 'lsdl_b16_m101_q2a',
    lessonId: L,
    examId: 'lsdl_b16_m101',
    prompt:
      'Theo số liệu năm 2024 được nêu trong bài học, vùng Bắc Trung Bộ và Nam Trung Bộ có số dân khoảng bao nhiêu?',
    options: [
      'Khoảng 17 triệu người.',
      'Khoảng 27 triệu người.',
      'Khoảng 37 triệu người.',
      'Khoảng 47 triệu người.',
    ],
    correct: 'b',
    explanation: 'SGK nêu số dân của vùng hơn 27 triệu người vào năm 2024.',
  }),
  mkMc({
    id: 'lsdl_b16_m101_q2b',
    lessonId: L,
    examId: 'lsdl_b16_m101',
    prompt:
      'Dân tộc nào được SGK giới thiệu có nhiều buôn làng lâu đời ở các cao nguyên Đắk Lắk và Gia Lai?',
    options: ['Mường.', 'Thái.', 'Chăm.', 'Ê Đê.'],
    correct: 'd',
    explanation: 'SGK giới thiệu người Ê Đê tập trung thành các buôn làng ở khu vực cao nguyên.',
  }),
  mkMc({
    id: 'lsdl_b16_m101_q3a',
    lessonId: L,
    examId: 'lsdl_b16_m101',
    prompt: 'Nhóm cây nào gồm những cây công nghiệp tiêu biểu, có giá trị xuất khẩu cao của vùng?',
    options: [
      'Cà phê, hồ tiêu, cao su.',
      'Lúa, ngô, khoai.',
      'Bắp cải, su hào, cà rốt.',
      'Cam, bưởi, xoài.',
    ],
    correct: 'a',
    explanation: 'Cà phê, hồ tiêu và cao su là các cây công nghiệp tiêu biểu được nêu trong Bài 16.',
    imageUrl: IMG_B16_HIGHLAND,
    imageCaption: 'Hoạt động sản xuất nông nghiệp và năng lượng ở vùng đồi núi, cao nguyên miền Trung',
  }),
  mkMc({
    id: 'lsdl_b16_m101_q3b',
    lessonId: L,
    examId: 'lsdl_b16_m101',
    prompt: 'Hai loại gia súc được nuôi nhiều ở vùng Bắc Trung Bộ và Nam Trung Bộ là:',
    options: ['Ngựa và dê.', 'Trâu và ngựa.', 'Lợn và bò.', 'Dê và cừu.'],
    correct: 'c',
    explanation: 'Vùng là một trong những nơi chăn nuôi nhiều lợn và bò ở nước ta.',
  }),
  mkMc({
    id: 'lsdl_b16_m101_q4a',
    lessonId: L,
    examId: 'lsdl_b16_m101',
    difficulty: 'van_dung',
    prompt:
      'Một làng ven biển có nước biển mặn, nhiều ngày nắng và những ô ruộng bằng phẳng. Nghề nào tận dụng tốt các điều kiện này?',
    options: ['Trồng rau.', 'Làm muối.', 'Nuôi bò.', 'Trồng chè.'],
    correct: 'b',
    explanation: 'Nắng làm nước biển bay hơi, muối kết tinh lại trong ruộng muối.',
    imageUrl: IMG_B16_SEA,
    imageCaption: 'Hoạt động kinh tế biển và năng lượng sạch ven biển vùng Bắc Trung Bộ và Nam Trung Bộ',
  }),
  mkMc({
    id: 'lsdl_b16_m101_q4b',
    lessonId: L,
    examId: 'lsdl_b16_m101',
    difficulty: 'van_dung',
    prompt:
      'Một địa điểm ven biển có gió mạnh, đều, không có sông lớn. Hoạt động sản xuất điện nào tận dụng trực tiếp điều kiện tự nhiên ấy?',
    options: ['Nhiệt điện.', 'Thuỷ điện.', 'Điện mặt trời.', 'Điện gió.'],
    correct: 'd',
    explanation: 'Điện gió tận dụng sức gió; dữ kiện nêu rõ thế mạnh về gió.',
  }),
  mkTf({
    id: 'lsdl_b16_m101_q5',
    lessonId: L,
    examId: 'lsdl_b16_m101',
    statements: [
      {
        label: 'a',
        text: 'Một địa phương có bãi tắm đẹp và đường đi thuận tiện. Nơi đó có thể phát triển dịch vụ đón khách tham quan, nghỉ dưỡng.',
        isTrue: true,
        explanation: 'Cảnh quan bãi biển và giao thông thuận lợi hỗ trợ du lịch.',
      },
      {
        label: 'b',
        text: 'Gia đình nuôi bò có sẵn đồng cỏ, nhưng cho rằng nguồn thức ăn tại chỗ không có ích đối với chăn nuôi.',
        isTrue: false,
        explanation: 'Đồng cỏ cung cấp thức ăn, là thuận lợi đối với nuôi bò.',
      },
      {
        label: 'c',
        text: 'Sông chảy qua nhiều bậc địa hình và thác ghềnh. Điều kiện này có thể tạo thế mạnh phát triển thuỷ điện.',
        isTrue: true,
        explanation: 'Độ dốc và dòng chảy tạo tiềm năng cho thuỷ điện.',
      },
      {
        label: 'd',
        text: 'Một khu vực có nhiều ngày nắng, nhóm bạn cho rằng nắng gây bất lợi cho việc phát điện bằng tấm pin mặt trời.',
        isTrue: false,
        explanation: 'Nắng là điều kiện thuận lợi để tạo điện từ năng lượng mặt trời.',
      },
    ],
  }),
  mkEssay({
    id: 'lsdl_b16_m101_q6',
    lessonId: L,
    examId: 'lsdl_b16_m101',
    difficulty: 'van_dung',
    prompt:
      'Quan sát bảng điều kiện của ba địa điểm giả định (A, B, C).\na) Chọn một địa điểm phù hợp xây dựng cảng biển. Vì sao?\nb) Chọn một địa điểm phù hợp nuôi tôm. Vì sao?',
    imageUrl: SVG_B16_TABLE_101,
    imageCaption: 'Bảng điều kiện của ba địa điểm giả định (Bài 16 – Mã đề 101)',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c6a',
        label: 'Chọn địa điểm A xây cảng biển và giải thích',
        keywords: ['vịnh sâu', 'kín gió', 'cập bến', 'tàu lớn', 'địa điểm a', 'chọn a'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Chọn A vì vịnh sâu, kín gió, thuận tiện cho tàu lớn cập bến.',
      },
      {
        id: 'c6b',
        label: 'Chọn địa điểm B nuôi tôm và giải thích',
        keywords: ['đầm nước lợ', 'mặt nước rộng', 'ao nuôi', 'nuôi tôm', 'địa điểm b', 'chọn b'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Chọn B vì đầm nước lợ có mặt nước rộng, có thể bố trí ao nuôi tôm.',
      },
    ],
    modelAnswer:
      'a) Chọn địa điểm A để xây dựng cảng biển vì nơi đây có vịnh sâu, kín gió, rất thuận tiện cho tàu lớn cập bến.\nb) Chọn địa điểm B để nuôi tôm vì có đầm nước lợ, mặt nước rộng, có thể bố trí ao nuôi tôm thuận lợi.',
    step2Hint:
      'Đối chiếu từng dòng trong bảng: cảng biển cần vịnh sâu, kín gió (A); nuôi tôm cần đầm nước lợ, mặt nước rộng (B).',
  }),
  mkEssay({
    id: 'lsdl_b16_m101_q7',
    lessonId: L,
    examId: 'lsdl_b16_m101',
    difficulty: 'van_dung',
    prompt:
      'Một làng ven biển có bãi tắm đẹp và cá tươi được đưa về bến mỗi ngày. Em đề xuất hai hoạt động kinh tế để tận dụng những thế mạnh này, kèm lí do cho từng hoạt động.',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c7a',
        label: 'Hoạt động 1 (du lịch / nghỉ dưỡng) và lí do',
        keywords: ['du lịch', 'tham quan', 'nghỉ dưỡng', 'tắm biển', 'bãi tắm đẹp'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Tổ chức dịch vụ tham quan, nghỉ dưỡng hoặc tắm biển an toàn vì có bãi tắm đẹp.',
      },
      {
        id: 'c7b',
        label: 'Hoạt động 2 (bán / chế biến hải sản) và lí do',
        keywords: ['chế biến', 'hải sản', 'bán cá', 'chợ hải sản', 'cá tươi'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Bán hoặc chế biến hải sản (chợ hải sản, làm nước mắm/khô) vì nguồn cá tươi sẵn có mỗi ngày.',
      },
    ],
    modelAnswer:
      'Thứ nhất, tổ chức dịch vụ du lịch, tham quan, nghỉ dưỡng và tắm biển an toàn vì địa phương có bãi tắm đẹp. Thứ hai, mở chợ hải sản hoặc cơ sở chế biến hải sản vì luôn có nguồn cá tươi đánh bắt đưa về bến mỗi ngày.',
    step2Hint:
      'Gắn mỗi thế mạnh với 1 hoạt động: bãi tắm đẹp → du lịch nghỉ dưỡng; cá tươi mỗi ngày → chợ hải sản / chế biến hải sản.',
  }),
  mkEssay({
    id: 'lsdl_b16_m101_q8',
    lessonId: L,
    examId: 'lsdl_b16_m101',
    difficulty: 'van_dung',
    prompt:
      'Khi tham quan một làng chài, em thấy túi ni-lông và lưới hỏng bị bỏ trên bãi biển. Em đề xuất hai việc phù hợp với lứa tuổi để góp phần giữ biển sạch. Nêu ích lợi của mỗi việc.',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c8a',
        label: 'Việc làm 1 (bỏ rác đúng nơi) và ích lợi',
        keywords: ['bỏ rác', 'đúng nơi', 'không vứt', 'túi ni-lông', 'rác nhựa', 'giảm rác'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Bỏ rác đúng nơi quy định, không vứt túi ni-lông xuống biển để giảm rác thải nhựa.',
      },
      {
        id: 'c8b',
        label: 'Việc làm 2 (thu gom lưới hỏng / dọn bãi biển cùng người lớn) và ích lợi',
        keywords: ['thu gom', 'lưới hỏng', 'dọn bãi biển', 'người lớn', 'ô nhiễm', 'sinh vật biển'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Nhắc người lớn thu gom lưới hỏng đúng nơi hoặc tham gia dọn bãi biển cùng người lớn để hạn chế ô nhiễm, bảo vệ sinh vật.',
      },
    ],
    modelAnswer:
      'Thứ nhất, bỏ rác đúng nơi quy định, không vứt túi ni-lông xuống bãi biển để giảm rác thải nhựa. Thứ hai, nhắc người lớn thu gom lưới hỏng đúng nơi hoặc cùng người lớn dọn vệ sinh bãi biển để hạn chế ô nhiễm và bảo vệ sinh vật biển.',
    step2Hint:
      'Nêu 2 việc làm an toàn của học sinh (bỏ rác đúng nơi, cùng người lớn dọn rác/thu gom lưới hỏng) và ích lợi với biển sạch, sinh vật biển.',
  }),
  mkEssay({
    id: 'lsdl_b16_m101_q9',
    lessonId: L,
    examId: 'lsdl_b16_m101',
    difficulty: 'van_dung',
    prompt:
      'Lớp em tổ chức gian hàng giới thiệu sản vật miền Trung. Em hãy chọn một sản phẩm từ cây công nghiệp của vùng và viết 2–3 câu giới thiệu tên sản phẩm, nguồn gốc từ cây nào và một công dụng.',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c9a',
        label: 'Nêu tên sản phẩm và cây công nghiệp tạo ra sản phẩm',
        keywords: ['hạt tiêu', 'hồ tiêu', 'cà phê', 'cao su', 'chè', 'trà', 'điều', 'đường mía', 'lạc'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Nêu đúng sản phẩm và cây tạo ra sản phẩm, ví dụ hạt tiêu khô từ cây hồ tiêu (hoặc hạt cà phê từ cây cà phê).',
      },
      {
        id: 'c9b',
        label: 'Nêu một công dụng hợp lí và trình bày rõ ràng',
        keywords: ['gia vị', 'thức uống', 'đồ uống', 'lốp xe', 'găng tay', 'chế biến', 'xuất khẩu', 'nấu ăn', 'pha'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Nêu công dụng hợp lí (ví dụ: hạt tiêu dùng làm gia vị; cà phê pha thức uống; mủ cao su làm lốp xe, găng tay).',
      },
    ],
    modelAnswer:
      'Gian hàng lớp em xin giới thiệu hạt tiêu đen — sản vật nổi tiếng thu hoạch và phơi khô từ cây hồ tiêu trồng nhiều ở vùng đồi núi, cao nguyên miền Trung. Hạt tiêu có mùi thơm nồng, dùng làm gia vị giúp món ăn thêm đậm đà và có giá trị xuất khẩu cao.',
    step2Hint:
      'Chọn 1 sản phẩm quen thuộc (hạt tiêu từ cây hồ tiêu, hạt cà phê từ cây cà phê, mủ cao su từ cây cao su...) và nêu tên, nguồn gốc cây, cùng 1 công dụng.',
  }),

  // =========================================================================
  // BÀI 16 — MÃ ĐỀ 102 (40 phút, 12 câu, 10,0 điểm)
  // =========================================================================
  mkMatch({
    id: 'lsdl_b16_m102_q1',
    lessonId: L,
    examId: 'lsdl_b16_m102',
    prompt: 'Nối mỗi địa danh ở cột A với địa phương phù hợp ở cột B.',
    points: 2,
    pairs: [
      { id: 'p1', leftText: 'Bãi biển Lăng Cô', rightText: 'Thành phố Huế' },
      { id: 'p2', leftText: 'Bãi biển Non Nước', rightText: 'Thành phố Đà Nẵng' },
      { id: 'p3', leftText: 'Cảng Dung Quất', rightText: 'Quảng Ngãi' },
      { id: 'p4', leftText: 'Bãi biển Nha Trang', rightText: 'Khánh Hoà' },
    ],
    rightOrder: ['p3', 'p1', 'p4', 'p2'], // 1-B, 2-D, 3-A, 4-C
    imageUrl: IMG_B16_SEA,
    imageCaption: 'Cảnh quan ven biển và hoạt động kinh tế biển miền Trung',
  }),
  mkMc({
    id: 'lsdl_b16_m102_q2a',
    lessonId: L,
    examId: 'lsdl_b16_m102',
    prompt: 'Nhóm nào gồm ba dân tộc được nêu trong phần dân cư của Bài 16?',
    options: ['Kinh, Chăm, Gia Rai.', 'Tày, Nùng, Dao.', 'Thái, Nùng, Tày.', 'Mường, Dao, Tày.'],
    correct: 'a',
    explanation: 'Kinh, Chăm, Gia Rai đều nằm trong danh sách các dân tộc tiêu biểu của vùng nêu trong SGK.',
  }),
  mkMc({
    id: 'lsdl_b16_m102_q2b',
    lessonId: L,
    examId: 'lsdl_b16_m102',
    prompt: 'Nghề thủ công truyền thống nào được bài học giới thiệu gắn với người Ê Đê?',
    options: [
      'Đúc đồng và làm giấy.',
      'Làm gốm và chế tác đá.',
      'Dệt vải và đan lát mây tre.',
      'Khảm trai và chạm bạc.',
    ],
    correct: 'c',
    explanation: 'SGK giới thiệu đan lát mây tre và dệt vải là những nghề thủ công truyền thống được lưu giữ.',
  }),
  mkMc({
    id: 'lsdl_b16_m102_q3a',
    lessonId: L,
    examId: 'lsdl_b16_m102',
    prompt: 'Hồ tiêu là loại cây trồng thuộc nhóm nào?',
    options: ['Cây lương thực.', 'Cây công nghiệp.', 'Cây rau.', 'Cây lấy gỗ.'],
    correct: 'b',
    explanation: 'Hồ tiêu là cây công nghiệp, cho sản phẩm có giá trị.',
  }),
  mkMc({
    id: 'lsdl_b16_m102_q3b',
    lessonId: L,
    examId: 'lsdl_b16_m102',
    prompt: 'Theo bài học, địa phương nào được nêu là nơi nuôi nhiều bò?',
    options: ['Đà Nẵng.', 'Khánh Hoà.', 'Quảng Ngãi.', 'Gia Lai.'],
    correct: 'd',
    explanation: 'SGK nêu Gia Lai và Nghệ An là những địa phương nuôi nhiều bò.',
  }),
  mkMc({
    id: 'lsdl_b16_m102_q4a',
    lessonId: L,
    examId: 'lsdl_b16_m102',
    difficulty: 'van_dung',
    prompt:
      'Một đầm phá có nước lợ phù hợp và nhiều diện tích mặt nước. Hoạt động sản xuất nào thích hợp nhất với điều kiện này?',
    options: ['Làm thuỷ điện.', 'Trồng cao su.', 'Nuôi tôm.', 'Trồng chè.'],
    correct: 'c',
    explanation: 'Mặt nước rộng và độ mặn (nước lợ) phù hợp thuận lợi cho nuôi tôm.',
  }),
  mkMc({
    id: 'lsdl_b16_m102_q4b',
    lessonId: L,
    examId: 'lsdl_b16_m102',
    difficulty: 'van_dung',
    prompt:
      'Một trang trại có nguồn cỏ dồi dào, nước sạch và khí hậu phù hợp. Hoạt động nào tận dụng trực tiếp nguồn cỏ?',
    options: ['Nuôi bò.', 'Trồng lạc.', 'Nuôi tôm.', 'Trồng hồ tiêu.'],
    correct: 'a',
    explanation: 'Bò sử dụng cỏ làm thức ăn nên nguồn cỏ là thuận lợi trực tiếp.',
    imageUrl: IMG_B16_HIGHLAND,
    imageCaption: 'Đồng cỏ chăn nuôi bò cùng vùng trồng cây công nghiệp và thuỷ điện ở cao nguyên',
  }),
  mkTf({
    id: 'lsdl_b16_m102_q5',
    lessonId: L,
    examId: 'lsdl_b16_m102',
    statements: [
      {
        label: 'a',
        text: 'Một cơ sở làm muối gặp nhiều ngày mưa. Người dân cho rằng mưa giúp nước biển bay hơi nhanh hơn để thu được nhiều muối.',
        isTrue: false,
        explanation: 'Mưa làm giảm hiệu quả bay hơi; nắng và gió thuận lợi hơn cho làm muối.',
      },
      {
        label: 'b',
        text: 'Vùng có vịnh kín gió và đủ độ sâu cho tàu thuyền có thể thuận lợi phát triển cảng biển.',
        isTrue: true,
        explanation: 'Vịnh kín gió giảm ảnh hưởng sóng gió và độ sâu phù hợp hỗ trợ tàu cập bến.',
      },
      {
        label: 'c',
        text: 'Một nơi ở cao nguyên có đất và khí hậu phù hợp với cao su; người dân lại cho rằng những điều kiện đó thuận lợi nhất để làm muối biển.',
        isTrue: false,
        explanation: 'Cao su phù hợp với điều kiện đất và khí hậu cao nguyên; làm muối biển cần nước biển mặn và nắng.',
      },
      {
        label: 'd',
        text: 'Nhà máy thuỷ điện ở một con sông được vận hành phù hợp có thể cung cấp điện cho sinh hoạt và sản xuất.',
        isTrue: true,
        explanation: 'Điện từ thuỷ điện phục vụ đời sống và các hoạt động sản xuất.',
      },
    ],
  }),
  mkEssay({
    id: 'lsdl_b16_m102_q6',
    lessonId: L,
    examId: 'lsdl_b16_m102',
    difficulty: 'van_dung',
    prompt:
      'Đọc bảng điều kiện phát triển nguồn điện ở ba điểm giả định (M, N, P).\na) Điểm nào có thế mạnh phát triển thuỷ điện? Vì sao?\nb) Điểm nào có thế mạnh phát triển điện gió? Vì sao?',
    imageUrl: SVG_B16_TABLE_102,
    imageCaption: 'Bảng điều kiện phát triển nguồn điện ở ba điểm giả định (Bài 16 – Mã đề 102)',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c6a',
        label: 'Chọn điểm M phát triển thuỷ điện và giải thích',
        keywords: ['điểm m', 'chọn m', 'lưu lượng nước', 'địa hình dốc', 'thuỷ điện', 'dòng sông'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Chọn M vì dòng sông có nước và địa hình dốc, tạo tiềm năng thuỷ điện.',
      },
      {
        id: 'c6b',
        label: 'Chọn điểm N phát triển điện gió và giải thích',
        keywords: ['điểm n', 'chọn n', 'gió mạnh', 'khá đều', 'điện gió', 'sức gió'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Chọn N vì bãi đất thoáng có gió mạnh, khá đều tạo điều kiện phát điện bằng sức gió.',
      },
    ],
    modelAnswer:
      'a) Điểm M có thế mạnh phát triển thuỷ điện vì có dòng sông lưu lượng nước phù hợp chảy qua địa hình dốc.\nb) Điểm N có thế mạnh phát triển điện gió vì bãi đất thoáng có gió mạnh và khá đều để quay tua-bin phát điện.',
    step2Hint:
      'Thuỷ điện cần dòng sông chảy qua địa hình dốc (M); điện gió cần bãi đất thoáng có gió mạnh, đều (N).',
  }),
  mkEssay({
    id: 'lsdl_b16_m102_q7',
    lessonId: L,
    examId: 'lsdl_b16_m102',
    difficulty: 'van_dung',
    prompt:
      'Một làng ven biển có bãi tắm đẹp, cảnh quan hấp dẫn. Người dân muốn đón du khách. Em đề xuất hai hoạt động dịch vụ phù hợp và nêu lí do của từng hoạt động.',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c7a',
        label: 'Dịch vụ phù hợp 1 và lí do',
        keywords: ['lưu trú', 'ăn uống', 'khách sạn', 'nhà nghỉ', 'sản vật', 'hải sản', 'nhu cầu khách'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Dịch vụ lưu trú, ăn uống hoặc giới thiệu sản vật để phục vụ nhu cầu du khách.',
      },
      {
        id: 'c7b',
        label: 'Dịch vụ phù hợp 2 và lí do',
        keywords: ['tham quan', 'hướng dẫn viên', 'tắm biển', 'an toàn', 'cảnh quan', 'du khách', 'chèo thuyền'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Tổ chức tham quan, hướng dẫn viên, dịch vụ tắm biển có quản lí an toàn để khai thác cảnh quan đẹp.',
      },
    ],
    modelAnswer:
      'Thứ nhất, mở dịch vụ lưu trú, ăn uống và giới thiệu sản vật địa phương để phục vụ nhu cầu ăn nghỉ, mua sắm của du khách. Thứ hai, tổ chức tham quan có hướng dẫn viên và dịch vụ tắm biển an toàn để du khách tận hưởng cảnh quan biển đẹp.',
    step2Hint:
      'Đề xuất 2 dịch vụ du lịch biển thân thiện (ăn uống/lưu trú; tham quan/hướng dẫn viên/tắm biển an toàn) và giải thích lí do.',
  }),
  mkEssay({
    id: 'lsdl_b16_m102_q8',
    lessonId: L,
    examId: 'lsdl_b16_m102',
    difficulty: 'van_dung',
    prompt:
      'Một gia đình chăn nuôi lợn gần khu dân cư. Em hãy đề xuất hai việc người lớn nên thực hiện để giảm mùi hôi và tránh ô nhiễm nguồn nước. Nêu ích lợi của mỗi việc.',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c8a',
        label: 'Việc làm 1 (dọn chuồng, giữ vệ sinh) và ích lợi',
        keywords: ['dọn chuồng', 'vệ sinh', 'mùi hôi', 'ruồi muỗi', 'sạch sẽ'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Dọn chuồng, giữ vệ sinh thường xuyên giúp giảm mùi hôi và ruồi muỗi.',
      },
      {
        id: 'c8b',
        label: 'Việc làm 2 (thu gom, xử lí chất thải đúng quy định) và ích lợi',
        keywords: ['chất thải', 'xử lí', 'không xả', 'nguồn nước', 'ô nhiễm', 'hầm bi-ô-ga', 'thu gom'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Thu gom và xử lí chất thải đúng quy định, không xả trực tiếp ra nguồn nước để hạn chế ô nhiễm.',
      },
    ],
    modelAnswer:
      'Thứ nhất, người lớn nên thường xuyên dọn chuồng, giữ vệ sinh sạch sẽ để giảm mùi hôi và hạn chế ruồi muỗi, dịch bệnh. Thứ hai, thu gom và xử lí chất thải chăn nuôi đúng quy định (không xả trực tiếp ra sông suối) để tránh làm ô nhiễm nguồn nước khu dân cư.',
    step2Hint:
      'Nêu 2 việc người lớn cần làm trong chăn nuôi sạch: dọn chuồng thường xuyên (giảm mùi hôi) và xử lí chất thải đúng quy định (tránh ô nhiễm nguồn nước).',
  }),
  mkEssay({
    id: 'lsdl_b16_m102_q9',
    lessonId: L,
    examId: 'lsdl_b16_m102',
    difficulty: 'van_dung',
    prompt:
      'Em làm một thẻ giới thiệu cho góc triển lãm sản xuất của miền Trung. Chọn một sản phẩm từ nghề làm muối hoặc nghề nuôi hải sản; nêu tên, nghề tạo ra sản phẩm và một công dụng.',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c9a',
        label: 'Nêu tên sản phẩm và nghề tạo ra sản phẩm',
        keywords: ['muối', 'làm muối', 'tôm', 'cá', 'hải sản', 'nuôi hải sản', 'nuôi tôm'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Ví dụ: Muối hạt – từ nghề làm muối (hoặc Tôm nuôi – từ nghề nuôi hải sản).',
      },
      {
        id: 'c9b',
        label: 'Nêu một công dụng hợp lí',
        keywords: ['gia vị', 'chế biến', 'thực phẩm', 'nấu ăn', 'dinh dưỡng', 'bảo quản'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Muối dùng làm gia vị, chế biến thực phẩm; tôm/cá là thực phẩm giàu dinh dưỡng.',
      },
    ],
    modelAnswer:
      'Tên sản phẩm: Muối hạt Cà Ná — sản phẩm của nghề làm muối truyền thống ven biển miền Trung. Công dụng: dùng làm gia vị không thể thiếu trong bữa ăn hằng ngày và chế biến, bảo quản thực phẩm.',
    step2Hint:
      'Chọn muối hạt (nghề làm muối) hoặc tôm/cá nuôi (nghề nuôi hải sản), ghi rõ tên sản phẩm, nghề làm ra và 1 công dụng.',
  }),

  // =========================================================================
  // BÀI 16 — MÃ ĐỀ 103 (40 phút, 12 câu, 10,0 điểm)
  // =========================================================================
  mkMatch({
    id: 'lsdl_b16_m103_q1',
    lessonId: L,
    examId: 'lsdl_b16_m103',
    prompt: 'Nối mỗi địa danh ở cột A với địa phương phù hợp ở cột B.',
    points: 2,
    pairs: [
      { id: 'p1', leftText: 'Cù lao Chàm', rightText: 'Thành phố Đà Nẵng' },
      { id: 'p2', leftText: 'Cảng Chân Mây', rightText: 'Thành phố Huế' },
      { id: 'p3', leftText: 'Đảo Lý Sơn', rightText: 'Quảng Ngãi' },
      { id: 'p4', leftText: 'Nhà máy thuỷ điện Ialy', rightText: 'Gia Lai' },
    ],
    rightOrder: ['p4', 'p2', 'p1', 'p3'], // 1-C, 2-B, 3-D, 4-A
  }),
  mkMc({
    id: 'lsdl_b16_m103_q2a',
    lessonId: L,
    examId: 'lsdl_b16_m103',
    prompt: 'Từ nội dung bài học, nhận xét nào đúng về thành phần dân tộc của vùng?',
    options: [
      'Chỉ có người Kinh sinh sống.',
      'Chỉ có các dân tộc ở cao nguyên.',
      'Có nhiều dân tộc cùng sinh sống.',
      'Chỉ có các dân tộc ở ven biển.',
    ],
    correct: 'c',
    explanation: 'Bài học kể tên nhiều dân tộc khác nhau cùng sinh sống tại vùng.',
  }),
  mkMc({
    id: 'lsdl_b16_m103_q2b',
    lessonId: L,
    examId: 'lsdl_b16_m103',
    prompt: 'Theo ví dụ về dân cư trong bài học, địa phương nào được giới thiệu gắn với người Chăm?',
    options: ['Khánh Hoà.', 'Nghệ An.', 'Thanh Hoá.', 'Gia Lai.'],
    correct: 'a',
    explanation: 'Hình 4 trong Bài 16 giới thiệu người Chăm ở tỉnh Khánh Hoà.',
  }),
  mkMc({
    id: 'lsdl_b16_m103_q3a',
    lessonId: L,
    examId: 'lsdl_b16_m103',
    prompt: 'Theo bài học, địa phương nào được nêu là nơi nuôi nhiều lợn?',
    options: ['Huế.', 'Đắk Lắk.', 'Đà Nẵng.', 'Quảng Trị.'],
    correct: 'b',
    explanation: 'SGK nêu Thanh Hoá và Đắk Lắk nuôi nhiều lợn.',
  }),
  mkMc({
    id: 'lsdl_b16_m103_q3b',
    lessonId: L,
    examId: 'lsdl_b16_m103',
    prompt: 'Ngoài thuỷ điện, hai dạng năng lượng nào được bài học nêu là phát triển mạnh ở vùng?',
    options: [
      'Điện than và điện dầu.',
      'Điện khí và điện than.',
      'Điện hạt nhân và điện dầu.',
      'Điện gió và điện mặt trời.',
    ],
    correct: 'd',
    explanation: 'Bài học nêu thêm điện gió và điện mặt trời phát triển mạnh ở vùng.',
  }),
  mkMc({
    id: 'lsdl_b16_m103_q4a',
    lessonId: L,
    examId: 'lsdl_b16_m103',
    difficulty: 'van_dung',
    prompt:
      'Một địa điểm ven biển có vịnh rộng, nước đủ sâu và ít chịu sóng lớn. Công trình nào tận dụng tốt nhất các điều kiện này?',
    options: ['Nhà máy thuỷ điện.', 'Trang trại bò.', 'Cảng biển.', 'Xưởng chế biến chè.'],
    correct: 'c',
    explanation: 'Vịnh kín gió và độ sâu phù hợp giúp tàu thuyền vào, ra và cập cảng.',
    imageUrl: IMG_B16_SEA,
    imageCaption: 'Vịnh biển kín gió và các hoạt động kinh tế biển miền Trung',
  }),
  mkMc({
    id: 'lsdl_b16_m103_q4b',
    lessonId: L,
    examId: 'lsdl_b16_m103',
    difficulty: 'van_dung',
    prompt:
      'Một khu vực cao nguyên có đất đỏ màu mỡ và khí hậu thích hợp với cây công nghiệp lâu năm. Hoạt động nào phù hợp nhất?',
    options: ['Trồng cà phê.', 'Làm muối.', 'Nuôi tôm nước mặn.', 'Đánh bắt cá biển.'],
    correct: 'a',
    explanation: 'Điều kiện đất đỏ và khí hậu cao nguyên phù hợp cho trồng cà phê.',
    imageUrl: IMG_B16_HIGHLAND,
    imageCaption: 'Vùng cao nguyên đất đỏ trồng cây công nghiệp lâu năm',
  }),
  mkTf({
    id: 'lsdl_b16_m103_q5',
    lessonId: L,
    examId: 'lsdl_b16_m103',
    statements: [
      {
        label: 'a',
        text: 'Một bãi biển có phong cảnh đẹp, người dân có thể phát triển du lịch kết hợp giới thiệu sản phẩm địa phương.',
        isTrue: true,
        explanation: 'Cảnh quan đẹp thu hút khách và tạo điều kiện giới thiệu sản phẩm.',
      },
      {
        label: 'b',
        text: 'Ngày nắng và gió phù hợp, nước biển trong ruộng muối bay hơi; nhờ đó người dân có thể thu hoạch muối.',
        isTrue: true,
        explanation: 'Nước bay hơi làm muối kết tinh lại.',
      },
      {
        label: 'c',
        text: 'Một trang trại ở nơi có nguồn thức ăn thuận lợi cho bò. Người chăn nuôi nhận định nguồn thức ăn dồi dào làm giảm khả năng phát triển đàn bò.',
        isTrue: false,
        explanation: 'Nguồn thức ăn dồi dào là thuận lợi cho chăn nuôi, không phải yếu tố làm giảm khả năng phát triển.',
      },
      {
        label: 'd',
        text: 'Ở nơi có nhiều nắng, ít gió, xây dựng hệ thống điện gió là cách tận dụng trực tiếp ánh sáng mặt trời.',
        isTrue: false,
        explanation: 'Điện mặt trời mới tận dụng ánh sáng; điện gió sử dụng sức gió.',
      },
    ],
  }),
  mkEssay({
    id: 'lsdl_b16_m103_q6',
    lessonId: L,
    examId: 'lsdl_b16_m103',
    difficulty: 'van_dung',
    prompt:
      'Quan sát bảng điều kiện của ba vùng sản xuất giả định (X, Y, Z).\na) Nơi nào có thế mạnh đánh bắt hải sản? Vì sao?\nb) Nơi nào có thế mạnh làm muối? Vì sao?',
    imageUrl: SVG_B16_TABLE_103,
    imageCaption: 'Bảng điều kiện của ba vùng sản xuất giả định (Bài 16 – Mã đề 103)',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c6a',
        label: 'Chọn vùng X đánh bắt hải sản và giải thích',
        keywords: ['chọn x', 'vùng x', 'biển rộng', 'nguồn cá', 'phong phú', 'đánh bắt'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Chọn X vì vùng biển rộng và nguồn cá phong phú.',
      },
      {
        id: 'c6b',
        label: 'Chọn vùng Y làm muối và giải thích',
        keywords: ['chọn y', 'vùng y', 'nước mặn', 'nhiều nắng', 'bằng phẳng', 'ruộng muối', 'làm muối'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Chọn Y vì có nước biển mặn, nhiều nắng, mặt bằng ven biển bằng phẳng phù hợp cho ruộng muối.',
      },
    ],
    modelAnswer:
      'a) Vùng X có thế mạnh đánh bắt hải sản vì có vùng biển rộng và nguồn cá phong phú.\nb) Vùng Y có thế mạnh làm muối vì có cánh đồng ven biển bằng phẳng, nước mặn và nhiều nắng giúp nước biển nhanh bay hơi kết tinh muối.',
    step2Hint:
      'Đối chiếu bảng: đánh bắt hải sản cần vùng biển rộng, nhiều cá (X); làm muối cần cánh đồng ven biển bằng phẳng, nước mặn, nhiều nắng (Y).',
  }),
  mkEssay({
    id: 'lsdl_b16_m103_q7',
    lessonId: L,
    examId: 'lsdl_b16_m103',
    difficulty: 'van_dung',
    prompt:
      'Một trường học ở nơi có nhiều giờ nắng, mái nhà phù hợp để lắp thiết bị phát điện. Em đề xuất một nguồn điện phù hợp và một việc làm tiết kiệm điện tại lớp. Nêu lí do của mỗi lựa chọn.',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c7a',
        label: 'Đề xuất điện mặt trời và lí do',
        keywords: ['điện mặt trời', 'năng lượng mặt trời', 'nhiều giờ nắng', 'mái nhà', 'nắng'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Đề xuất điện mặt trời vì nơi này có nhiều giờ nắng và mái nhà phù hợp để lắp tấm pin.',
      },
      {
        id: 'c7b',
        label: 'Việc làm tiết kiệm điện tại lớp và lí do',
        keywords: ['tắt đèn', 'tắt quạt', 'ra khỏi lớp', 'ánh sáng tự nhiên', 'lãng phí', 'tiết kiệm'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Tắt đèn/quạt khi ra khỏi lớp hoặc tận dụng ánh sáng tự nhiên để giảm lượng điện tiêu thụ, tránh lãng phí.',
      },
    ],
    modelAnswer:
      'Em đề xuất lắp đặt điện mặt trời vì địa phương có nhiều giờ nắng và mái nhà phù hợp. Tại lớp, em luôn tắt đèn, tắt quạt khi ra khỏi lớp và tận dụng ánh sáng tự nhiên để tiết kiệm điện, tránh lãng phí.',
    step2Hint:
      'Nguồn điện phù hợp với nhiều nắng trên mái nhà là điện mặt trời; việc tiết kiệm điện ở lớp là tắt đèn/quạt khi ra khỏi phòng.',
  }),
  mkEssay({
    id: 'lsdl_b16_m103_q8',
    lessonId: L,
    examId: 'lsdl_b16_m103',
    difficulty: 'van_dung',
    prompt:
      'Khi tham quan một vườn cà phê, em thấy một số bao bì và chai nhựa bị bỏ gần suối. Em đề xuất hai việc phù hợp để giữ vườn và nguồn nước sạch. Nêu ích lợi của mỗi việc.',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c8a',
        label: 'Việc làm 1 (nhắc người lớn thu gom bao bì/chai nhựa) và ích lợi',
        keywords: ['người lớn', 'thu gom', 'bao bì', 'chai nhựa', 'trôi xuống suối', 'đúng nơi'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Nhắc người lớn thu gom bao bì, chai nhựa đưa đến nơi thu gom phù hợp để tránh rác trôi xuống suối.',
      },
      {
        id: 'c8b',
        label: 'Việc làm 2 (không vứt rác / giữ sạch vườn và nguồn nước) và ích lợi',
        keywords: ['không vứt rác', 'giữ sạch', 'nguồn nước', 'ô nhiễm', 'nhắc mọi người'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Không vứt rác khi tham quan và nhắc mọi người giữ sạch vườn, nguồn nước để giảm ô nhiễm.',
      },
    ],
    modelAnswer:
      'Thứ nhất, em nhắc người lớn thu gom bao bì, chai nhựa chuyển đến nơi thu gom đúng quy định (không tự chạm vào bao bì hoá chất) để tránh rác trôi xuống suối. Thứ hai, em không vứt rác bừa bãi khi tham quan và nhắc mọi người giữ sạch vườn, nguồn nước để giảm ô nhiễm môi trường.',
    step2Hint:
      'Đề xuất 2 việc làm an toàn: báo/nhắc người lớn thu gom bao bì đúng nơi (không tự xử lí hoá chất) và không xả rác khi tham quan.',
  }),
  mkEssay({
    id: 'lsdl_b16_m103_q9',
    lessonId: L,
    examId: 'lsdl_b16_m103',
    difficulty: 'van_dung',
    prompt:
      'Một nhóm học sinh muốn làm bảng thông tin giới thiệu tiềm năng kinh tế biển của vùng. Em chọn một hoạt động kinh tế biển, nêu điều kiện thuận lợi và một địa danh tiêu biểu phù hợp.',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c9a',
        label: 'Nêu một hoạt động kinh tế biển và điều kiện thuận lợi',
        keywords: ['du lịch biển', 'làm muối', 'cảng biển', 'đánh bắt', 'nuôi trồng', 'bãi tắm đẹp', 'nước biển mặn', 'vịnh sâu', 'nhiều nắng'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Ví dụ: du lịch biển (nhiều bãi tắm đẹp) hoặc làm muối (nước biển mặn, nhiều nắng) hoặc cảng biển (vịnh sâu, kín gió).',
      },
      {
        id: 'c9b',
        label: 'Nêu một địa danh tiêu biểu phù hợp',
        keywords: ['nha trang', 'sầm sơn', 'lăng cô', 'non nước', 'mỹ khê', 'cà ná', 'sa huỳnh', 'cửa lò', 'chân mây', 'đà nẵng', 'dung quất', 'lý sơn', 'cù lao chàm'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Ví dụ: Nha Trang/Lăng Cô (du lịch biển), Cà Ná/Sa Huỳnh (làm muối), Cửa Lò/Dung Quất/Chân Mây (cảng biển).',
      },
    ],
    modelAnswer:
      'Hoạt động kinh tế biển tiêu biểu là du lịch biển, nhờ có bờ biển dài, nhiều bãi tắm đẹp và cảnh quan hấp dẫn; địa danh nổi tiếng là bãi biển Nha Trang (Khánh Hoà). (Hoặc nghề làm muối với nhiều nắng, nước biển mặn ở Cà Ná / Sa Huỳnh.)',
    step2Hint:
      'Chọn 1 trong 4 hoạt động kinh tế biển (du lịch biển, làm muối, cảng biển, đánh bắt/nuôi hải sản), nêu điều kiện thuận lợi và 1 địa danh đúng.',
  }),

  // =========================================================================
  // BÀI 16 — BỘ 3 ĐỀ ÔN TẬP: ĐỀ SỐ 01 (25–30 phút, 11 câu, 10,0 điểm)
  // =========================================================================
  mkMatch({
    id: 'lsdl_b16_de01_q1',
    lessonId: L,
    examId: 'lsdl_b16_de01',
    prompt: 'Nối mỗi địa danh ở cột A với hoạt động kinh tế biển nổi bật ở cột B.',
    points: 1,
    pairs: [
      { id: 'p1', leftText: 'Nha Trang, Mỹ Khê, Lăng Cô', rightText: 'Du lịch biển đảo.' },
      { id: 'p2', leftText: 'Cửa Lò, Chân Mây, Dung Quất', rightText: 'Giao thông vận tải đường biển (cảng biển).' },
      { id: 'p3', leftText: 'Cà Ná, Sa Huỳnh', rightText: 'Sản xuất muối biển.' },
      { id: 'p4', leftText: 'Vùng biển rộng, nhiều đảo', rightText: 'Đánh bắt và nuôi trồng hải sản.' },
    ],
    rightOrder: ['p3', 'p4', 'p1', 'p2'], // 1-(3), 2-(4), 3-(1), 4-(2)
  }),
  mkMc({
    id: 'lsdl_b16_de01_q2a',
    lessonId: L,
    examId: 'lsdl_b16_de01',
    prompt: 'Nhóm các dân tộc nào cùng sinh sống lâu đời ở vùng Bắc Trung Bộ và Nam Trung Bộ?',
    options: [
      'Kinh, Chăm, Thái, Mường, Gia Rai, Ê Đê, Ba Na.',
      'Chỉ có người Kinh sinh sống.',
      'Chỉ có người H’Mông và người Dao.',
      'Chỉ có người Khơ-me ở đồng bằng ven sông.',
    ],
    correct: 'a',
    explanation: 'Vùng có nhiều dân tộc anh em cùng sinh sống như Kinh, Chăm, Thái, Mường, Gia Rai, Ê Đê, Ba Na...',
  }),
  mkMc({
    id: 'lsdl_b16_de01_q2b',
    lessonId: L,
    examId: 'lsdl_b16_de01',
    prompt:
      'Hai câu thơ “Làng tôi ở vốn làm nghề chài lưới / Nước bao vây cách biển nửa ngày sông” (Tế Hanh) nói đến hoạt động kinh tế nào?',
    options: [
      'Khai thác khoáng sản.',
      'Đánh bắt hải sản.',
      'Chăn nuôi gia súc trên cao nguyên.',
      'Trồng cây công nghiệp lâu năm.',
    ],
    correct: 'b',
    explanation: 'Nghề chài lưới là hoạt động khai thác, đánh bắt hải sản đặc trưng của ngư dân ven biển miền Trung.',
  }),
  mkMc({
    id: 'lsdl_b16_de01_q3a',
    lessonId: L,
    examId: 'lsdl_b16_de01',
    prompt: 'Bộ vật dụng nào thường gắn liền với hoạt động đánh bắt hải sản của ngư dân ven biển?',
    options: [
      'Máy cày, bừa và liềm gặt lúa.',
      'Quang gánh, bồ cào, xẻng xúc muối.',
      'Tàu, thuyền thúng, lưới đánh cá.',
      'Cưa gỗ, búa đinh và thước đo.',
    ],
    correct: 'c',
    explanation: 'Tàu, thuyền thúng và lưới đánh cá là những vật dụng quen thuộc trong nghề đánh bắt hải sản.',
    imageUrl: IMG_B16_SEA,
    imageCaption: 'Thuyền thúng, tàu đánh cá và ruộng muối ven biển miền Trung',
  }),
  mkMc({
    id: 'lsdl_b16_de01_q3b',
    lessonId: L,
    examId: 'lsdl_b16_de01',
    prompt: 'Cảng biển nào sau đây thuộc vùng Bắc Trung Bộ và Nam Trung Bộ?',
    options: ['Cảng Hải Phòng.', 'Cảng Cát Lái.', 'Cảng Cần Thơ.', 'Cảng Dung Quất.'],
    correct: 'd',
    explanation: 'Dung Quất, Đà Nẵng, Chân Mây, Cửa Lò là các cảng biển tiêu biểu của vùng Bắc Trung Bộ và Nam Trung Bộ.',
  }),
  mkMc({
    id: 'lsdl_b16_de01_q4a',
    lessonId: L,
    examId: 'lsdl_b16_de01',
    prompt: 'Bãi biển nào nổi tiếng về du lịch biển ở vùng Bắc Trung Bộ và Nam Trung Bộ?',
    options: ['Bãi biển Đồ Sơn.', 'Bãi biển Sầm Sơn.', 'Bãi biển Hà Tiên.', 'Bãi biển Vũng Tàu.'],
    correct: 'b',
    explanation: 'Sầm Sơn (Thanh Hoá), Lăng Cô (Huế), Mỹ Khê, Non Nước (Đà Nẵng), Nha Trang (Khánh Hoà) là các bãi biển nổi tiếng của vùng.',
  }),
  mkMc({
    id: 'lsdl_b16_de01_q4b',
    lessonId: L,
    examId: 'lsdl_b16_de01',
    prompt: 'Vì sao người dân vùng Bắc Trung Bộ và Nam Trung Bộ rất thuận lợi phát triển nghề làm muối?',
    options: [
      'Vì mùa đông lạnh giá kéo dài quanh năm.',
      'Vì có nhiều đồng bằng đất đỏ ba dan.',
      'Vì nước sông có độ mặn rất cao.',
      'Vì có bờ biển dài, nước biển mặn và nhiều nắng.',
    ],
    correct: 'd',
    explanation: 'Bờ biển dài, nước biển mặn và số ngày nắng cao giúp nước biển bay hơi nhanh, thuận lợi kết tinh muối.',
  }),
  mkTf({
    id: 'lsdl_b16_de01_q5',
    lessonId: L,
    examId: 'lsdl_b16_de01',
    prompt: 'Đúng ghi Đ, sai ghi S vào ô trống.',
    statements: [
      {
        label: 'a',
        text: 'Quang gánh, bồ cào, xẻng là những vật dụng thường dùng trong nghề làm muối.',
        isTrue: true,
        explanation: 'Đúng kiến thức Bài 16 KNTT.',
      },
      {
        label: 'b',
        text: 'Thuyền thúng chỉ dùng để đi lại trên sông núi vùng cao, không dùng ở biển.',
        isTrue: false,
        explanation: 'Thuyền thúng là phương tiện quen thuộc của ngư dân ven biển miền Trung.',
      },
      {
        label: 'c',
        text: 'Bãi biển Non Nước, Mỹ Khê và Nha Trang đều thuộc vùng Bắc Trung Bộ và Nam Trung Bộ.',
        isTrue: true,
        explanation: 'Đúng các bãi biển du lịch nổi tiếng của vùng.',
      },
      {
        label: 'd',
        text: 'Vùng Bắc Trung Bộ và Nam Trung Bộ không có cảng biển nào để phát triển giao thông đường biển.',
        isTrue: false,
        explanation: 'Vùng có nhiều cảng biển lớn như Cửa Lò, Chân Mây, Đà Nẵng, Dung Quất...',
      },
    ],
  }),
  mkEssay({
    id: 'lsdl_b16_de01_q6',
    lessonId: L,
    examId: 'lsdl_b16_de01',
    difficulty: 'van_dung',
    prompt:
      'Kể tên 4 hoạt động kinh tế biển chủ yếu ở vùng Bắc Trung Bộ và Nam Trung Bộ. Với mỗi hoạt động, nêu 1 ví dụ về địa danh hoặc vật dụng gắn liền với hoạt động đó.',
    points: 1.5,
    minWords: 18,
    criteria: [
      {
        id: 'c6_1',
        label: 'Kể đúng 4 hoạt động kinh tế biển chủ yếu',
        keywords: ['làm muối', 'hải sản', 'du lịch', 'giao thông', 'đánh bắt', 'cảng biển'],
        minMatches: 3,
        points: 0.75,
        sampleDetail: 'Làm muối; đánh bắt và nuôi trồng hải sản; du lịch biển đảo; giao thông đường biển.',
      },
      {
        id: 'c6_2',
        label: 'Nêu đúng ví dụ địa danh hoặc vật dụng tương ứng',
        keywords: ['cà ná', 'sa huỳnh', 'bồ cào', 'thuyền thúng', 'lưới', 'nha trang', 'lăng cô', 'sầm sơn', 'đà nẵng', 'dung quất', 'cửa lò'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'Ví dụ: làm muối (Cà Ná/bồ cào), đánh bắt (thuyền thúng/lưới), du lịch (Nha Trang/Lăng Cô), cảng biển (Đà Nẵng/Dung Quất).',
      },
    ],
    modelAnswer:
      'Bốn hoạt động kinh tế biển chủ yếu của vùng là: (1) Làm muối — gắn với vùng muối Cà Ná, Sa Huỳnh và bồ cào, quang gánh; (2) Đánh bắt và nuôi trồng hải sản — gắn với tàu, thuyền thúng, lưới đánh cá; (3) Du lịch biển đảo — gắn với bãi biển Nha Trang, Lăng Cô, Mỹ Khê; (4) Giao thông đường biển — gắn với cảng Đà Nẵng, cảng Dung Quất, cảng Cửa Lò.',
    step2Hint:
      'Liệt kê đủ 4 hoạt động (làm muối, đánh bắt & nuôi hải sản, du lịch biển, giao thông đường biển) kèm 1 ví dụ địa danh hoặc vật dụng cho từng hoạt động.',
  }),
  mkEssay({
    id: 'lsdl_b16_de01_q7',
    lessonId: L,
    examId: 'lsdl_b16_de01',
    difficulty: 'van_dung',
    prompt:
      'Kể tên ít nhất 4 dân tộc cùng sinh sống ở vùng Bắc Trung Bộ và Nam Trung Bộ. Theo em, việc nhiều dân tộc cùng chung sống mang lại nét đẹp gì cho vùng đất này?',
    points: 1.5,
    minWords: 16,
    criteria: [
      {
        id: 'c7_1',
        label: 'Kể đúng ít nhất 4 dân tộc trong vùng',
        keywords: ['kinh', 'chăm', 'thái', 'mường', 'gia rai', 'ê đê', 'ba na', 'cơ tu', 'bru'],
        minMatches: 4,
        points: 0.75,
        sampleDetail: 'Kinh, Chăm, Thái, Mường, Gia Rai, Ê Đê, Ba Na...',
      },
      {
        id: 'c7_2',
        label: 'Nêu được nét đẹp đa dạng văn hoá và tinh thần đoàn kết',
        keywords: ['đa dạng', 'phong phú', 'văn hoá', 'đoàn kết', 'tương trợ', 'lễ hội', 'trang phục'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'Tạo nên sự đa dạng, phong phú về văn hoá (lễ hội, trang phục, nhà ở, nghề thủ công) và tinh thần đoàn kết, tương trợ.',
      },
    ],
    modelAnswer:
      'Các dân tộc cùng sinh sống ở vùng gồm: Kinh, Chăm, Thái, Mường, Gia Rai, Ê Đê, Ba Na... Việc nhiều dân tộc cùng chung sống mang lại sự đa dạng, phong phú về bản sắc văn hoá (lễ hội, trang phục, nhà ở, nghề thủ công) và tinh thần đoàn kết, tương trợ nhau trong lao động và đời sống.',
    step2Hint:
      'Kể ít nhất 4 dân tộc (như Kinh, Chăm, Ê Đê, Ba Na, Gia Rai, Thái, Mường) rồi nêu 2 nét đẹp: văn hoá đa dạng và tinh thần đoàn kết.',
  }),
  mkEssay({
    id: 'lsdl_b16_de01_q8',
    lessonId: L,
    examId: 'lsdl_b16_de01',
    difficulty: 'nang_cao',
    prompt:
      'Hiện nay, vùng biển miền Trung đang đối mặt với tình trạng rác thải nhựa làm ô nhiễm môi trường biển và ảnh hưởng đến nghề đánh bắt, du lịch. Em hãy đề xuất 3 việc làm cụ thể mà em và gia đình có thể thực hiện để góp phần bảo vệ môi trường biển khi đi du lịch hoặc sinh sống gần biển.',
    points: 2,
    minWords: 20,
    criteria: [
      {
        id: 'c8_1',
        label: 'Việc làm 1: Không xả rác, bỏ rác đúng nơi quy định',
        keywords: ['không xả rác', 'bỏ rác', 'đúng nơi', 'thùng rác'],
        minMatches: 1,
        points: 0.7,
        sampleDetail: 'Không xả rác xuống bãi biển, bỏ rác đúng nơi quy định.',
      },
      {
        id: 'c8_2',
        label: 'Việc làm 2: Hạn chế đồ nhựa dùng một lần',
        keywords: ['nhựa', 'tái sử dụng', 'túi vải', 'bình nước', 'một lần'],
        minMatches: 1,
        points: 0.65,
        sampleDetail: 'Hạn chế dùng đồ nhựa một lần, mang theo bình nước và túi tái sử dụng.',
      },
      {
        id: 'c8_3',
        label: 'Việc làm 3: Nhắc nhở mọi người / tham gia làm sạch bãi biển',
        keywords: ['nhắc nhở', 'nhặt rác', 'làm sạch', 'vệ sinh', 'tuyên truyền'],
        minMatches: 1,
        points: 0.65,
        sampleDetail: 'Nhắc nhở bạn bè, người thân giữ vệ sinh chung và tham gia nhặt rác làm sạch bãi biển.',
      },
    ],
    modelAnswer:
      'Ba việc làm cụ thể để bảo vệ môi trường biển: (1) Không xả rác xuống bãi biển, luôn bỏ rác đúng nơi quy định; (2) Hạn chế sử dụng đồ nhựa dùng một lần bằng cách mang theo bình nước cá nhân và túi vải tái sử dụng; (3) Nhắc nhở bạn bè, người thân giữ gìn vệ sinh chung và cùng gia đình tham gia nhặt rác làm sạch bãi biển.',
    step2Hint:
      'Nêu 3 hành động rõ ràng, phù hợp học sinh lớp 4: bỏ rác đúng nơi, hạn chế nhựa một lần, nhắc mọi người hoặc cùng nhặt rác bãi biển.',
  }),

  // =========================================================================
  // BÀI 16 — BỘ 3 ĐỀ ÔN TẬP: ĐỀ SỐ 02 (25–30 phút, 11 câu, 10,0 điểm)
  // =========================================================================
  mkMatch({
    id: 'lsdl_b16_de02_q1',
    lessonId: L,
    examId: 'lsdl_b16_de02',
    prompt: 'Nối mỗi khu vực / lợi thế ở cột A với hoạt động sản xuất phù hợp ở cột B.',
    points: 1,
    pairs: [
      { id: 'p1', leftText: 'Vùng đồng bằng ven biển', rightText: 'Trồng lúa, mía, lạc.' },
      { id: 'p2', leftText: 'Vùng đồi núi và cao nguyên', rightText: 'Trồng cà phê, cao su, chè, hồ tiêu, điều.' },
      { id: 'p3', leftText: 'Nguồn thức ăn tự nhiên dồi dào', rightText: 'Phát triển chăn nuôi lợn và bò quy mô lớn.' },
      { id: 'p4', leftText: 'Sông dốc và nhiều nắng gió', rightText: 'Xây dựng nhà máy thuỷ điện, điện gió, điện mặt trời.' },
    ],
    rightOrder: ['p2', 'p4', 'p3', 'p1'], // 1-(4), 2-(1), 3-(3), 4-(2)
  }),
  mkMc({
    id: 'lsdl_b16_de02_q2a',
    lessonId: L,
    examId: 'lsdl_b16_de02',
    prompt: 'Nhóm cây công nghiệp lâu năm nào được trồng nhiều ở khu vực đồi núi và cao nguyên của vùng?',
    options: [
      'Lúa, ngô, khoai lang.',
      'Cà phê, cao su, chè, hồ tiêu.',
      'Lạc, mía, vừng.',
      'Sen, súng, rau muống nước.',
    ],
    correct: 'b',
    explanation: 'Khu vực đồi núi và cao nguyên của vùng rất thuận lợi trồng cà phê, cao su, chè, hồ tiêu, điều.',
    imageUrl: IMG_B16_HIGHLAND,
    imageCaption: 'Cây công nghiệp lâu năm, chăn nuôi gia súc và thuỷ điện vùng cao nguyên',
  }),
  mkMc({
    id: 'lsdl_b16_de02_q2b',
    lessonId: L,
    examId: 'lsdl_b16_de02',
    prompt: 'Các loại cây trồng chính ở vùng đồng bằng ven biển Bắc Trung Bộ và Nam Trung Bộ là:',
    options: [
      'Cao su, cà phê, hồ tiêu.',
      'Táo, lê, mận xứ lạnh.',
      'Lúa, mía, lạc.',
      'Chè cổ thụ vùng núi cao.',
    ],
    correct: 'c',
    explanation: 'Vùng đồng bằng ven biển phù hợp trồng lúa và cây công nghiệp hằng năm như lạc, mía.',
  }),
  mkMc({
    id: 'lsdl_b16_de02_q3a',
    lessonId: L,
    examId: 'lsdl_b16_de02',
    prompt: 'Địa phương nào sau đây nổi tiếng với hoạt động chăn nuôi nhiều bò ở vùng Bắc Trung Bộ và Nam Trung Bộ?',
    options: ['Nghệ An, Gia Lai.', 'Hà Nội, Bắc Ninh.', 'Cần Thơ, Bến Tre.', 'Hải Phòng, Quảng Ninh.'],
    correct: 'a',
    explanation: 'Theo SGK KNTT, Nghệ An và Gia Lai là hai địa phương nuôi nhiều bò của vùng.',
  }),
  mkMc({
    id: 'lsdl_b16_de02_q3b',
    lessonId: L,
    examId: 'lsdl_b16_de02',
    prompt: 'Nhà máy thuỷ điện nào dưới đây nằm ở vùng Bắc Trung Bộ và Nam Trung Bộ?',
    options: ['Thuỷ điện Hoà Bình.', 'Thuỷ điện Sơn La.', 'Thuỷ điện Lai Châu.', 'Thuỷ điện I-a-ly.'],
    correct: 'd',
    explanation: 'I-a-ly, Đrây H\'ling, Sê San 3, Đồng Nai 2, 3, 4 là các nhà máy thuỷ điện thuộc vùng này.',
  }),
  mkMc({
    id: 'lsdl_b16_de02_q4a',
    lessonId: L,
    examId: 'lsdl_b16_de02',
    prompt: 'Vì sao sông ngòi ở vùng Bắc Trung Bộ và Nam Trung Bộ KHÔNG thuận lợi cho giao thông đường thuỷ nhưng lại thuận lợi cho thuỷ điện?',
    options: [
      'Vì sông có độ dốc lớn, dòng chảy xiết.',
      'Vì sông luôn bị đóng băng vào mùa đông.',
      'Vì sông chảy rất chậm và quá rộng.',
      'Vì sông hoàn toàn không có nước.',
    ],
    correct: 'a',
    explanation: 'Sông ngắn, độ dốc lớn nên tàu thuyền lớn khó đi lại, nhưng sức nước chảy xiết lại rất thuận lợi phát triển thuỷ điện.',
  }),
  mkMc({
    id: 'lsdl_b16_de02_q4b',
    lessonId: L,
    examId: 'lsdl_b16_de02',
    prompt: 'Ngoài thuỷ điện, hai nguồn năng lượng tái tạo đang phát triển mạnh ở vùng này là:',
    options: [
      'Nhiệt điện than và dầu mỏ.',
      'Điện gió và điện mặt trời.',
      'Điện từ băng tuyết.',
      'Điện từ sóng ngầm dưới đất.',
    ],
    correct: 'b',
    explanation: 'Nhờ lợi thế nhiều nắng và gió mạnh, vùng đang phát triển rất mạnh điện gió và điện mặt trời.',
  }),
  mkTf({
    id: 'lsdl_b16_de02_q5',
    lessonId: L,
    examId: 'lsdl_b16_de02',
    prompt: 'Đúng ghi Đ, sai ghi S vào ô trống.',
    statements: [
      {
        label: 'a',
        text: 'Bắc Trung Bộ và Nam Trung Bộ là vùng chăn nuôi lợn và bò lớn của cả nước.',
        isTrue: true,
        explanation: 'Đúng kiến thức Bài 16 KNTT.',
      },
      {
        label: 'b',
        text: 'Cà phê và cao su là hai loại cây công nghiệp hằng năm trồng chủ yếu ở bãi cát ven biển.',
        isTrue: false,
        explanation: 'Đây là cây công nghiệp lâu năm trồng ở vùng đồi núi và cao nguyên.',
      },
      {
        label: 'c',
        text: 'Nhà máy thuỷ điện Đrây H\'ling và Sê San 3 nằm ở vùng Bắc Trung Bộ và Nam Trung Bộ.',
        isTrue: true,
        explanation: 'Đúng tên các nhà máy thuỷ điện trong vùng.',
      },
      {
        label: 'd',
        text: 'Sông ngòi có độ dốc lớn ở miền Trung rất thuận lợi để phát triển giao thông đường thuỷ.',
        isTrue: false,
        explanation: 'Sông dốc khó cho giao thông đường thuỷ, nhưng thuận lợi cho phát triển thuỷ điện.',
      },
    ],
  }),
  mkEssay({
    id: 'lsdl_b16_de02_q6',
    lessonId: L,
    examId: 'lsdl_b16_de02',
    difficulty: 'van_dung',
    prompt:
      'Hãy kể tên 2 nhà máy thuỷ điện ở vùng Bắc Trung Bộ và Nam Trung Bộ và giải thích vì sao vùng này có thể xây dựng được nhiều nhà máy thuỷ điện.',
    imageUrl: IMG_B16_HIGHLAND,
    imageCaption: 'Nhà máy thuỷ điện trên dòng sông chảy qua địa hình đồi núi dốc',
    points: 1.5,
    minWords: 14,
    criteria: [
      {
        id: 'c6_1',
        label: 'Kể đúng tên 2 nhà máy thuỷ điện trong vùng',
        keywords: ['i-a-ly', 'ialy', 'đrây', 'sê san', 'đồng nai 2', 'đồng nai 3', 'đồng nai 4', 'yali'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'Ví dụ: I-a-ly, Đrây H\'ling, Sê San 3, Đồng Nai 2, Đồng Nai 3, Đồng Nai 4...',
      },
      {
        id: 'c6_2',
        label: 'Giải thích dựa trên địa hình và sông suối',
        keywords: ['đồi núi', 'cao nguyên', 'xếp tầng', 'chảy dốc', 'độ dốc', 'sức nước', 'thuỷ năng'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'Do địa hình có nhiều đồi núi, cao nguyên xếp tầng nên sông suối chảy dốc, sức nước lớn, giàu thuỷ năng.',
      },
    ],
    modelAnswer:
      'Hai nhà máy thuỷ điện tiêu biểu của vùng là nhà máy thuỷ điện I-a-ly và Sê San 3 (hoặc Đrây H\'ling, Đồng Nai 2, 3, 4). Vùng có thể xây dựng nhiều nhà máy thuỷ điện vì địa hình có nhiều đồi núi, cao nguyên xếp tầng khiến sông suối chảy dốc, sức nước mạnh và giàu thuỷ năng.',
    step2Hint:
      'Kể 2 tên nhà máy thuỷ điện trong SGK (I-a-ly, Sê San 3, Đrây H\'ling...) và giải thích nhờ địa hình đồi núi dốc, sông có sức nước lớn.',
  }),
  mkEssay({
    id: 'lsdl_b16_de02_q7',
    lessonId: L,
    examId: 'lsdl_b16_de02',
    difficulty: 'van_dung',
    prompt:
      'Phân biệt cây trồng chính ở vùng ven biển với cây trồng chính ở vùng đồi núi và cao nguyên của vùng Bắc Trung Bộ và Nam Trung Bộ.',
    points: 1.5,
    minWords: 14,
    criteria: [
      {
        id: 'c7_1',
        label: 'Cây trồng chính ở vùng đồng bằng ven biển',
        keywords: ['lúa', 'lạc', 'mía', 'hằng năm', 'ven biển'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'Vùng đồng bằng ven biển trồng lúa và các cây công nghiệp hằng năm như lạc, mía.',
      },
      {
        id: 'c7_2',
        label: 'Cây trồng chính ở vùng đồi núi và cao nguyên',
        keywords: ['cà phê', 'cao su', 'chè', 'hồ tiêu', 'điều', 'lâu năm'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'Vùng đồi núi và cao nguyên trồng các cây công nghiệp lâu năm như cà phê, cao su, chè, hồ tiêu, điều.',
      },
    ],
    modelAnswer:
      'Ở vùng đồng bằng ven biển, cây trồng chính là lúa và các cây công nghiệp hằng năm như lạc, mía. Còn ở vùng đồi núi và cao nguyên, cây trồng chính là các cây công nghiệp lâu năm có giá trị cao như cà phê, cao su, chè, hồ tiêu, điều.',
    step2Hint:
      'Nêu rõ 2 nhóm đối lập: ven biển (lúa, lạc, mía — cây hằng năm) và đồi núi, cao nguyên (cà phê, cao su, chè, hồ tiêu, điều — cây lâu năm).',
  }),
  mkEssay({
    id: 'lsdl_b16_de02_q8',
    lessonId: L,
    examId: 'lsdl_b16_de02',
    difficulty: 'nang_cao',
    prompt:
      'Hạt tiêu đen và hạt cà phê là những nông sản nổi tiếng của vùng Bắc Trung Bộ và Nam Trung Bộ được xuất khẩu đi nhiều nước. Em hãy giới thiệu ngắn gọn (2–3 câu) về 1 sản phẩm cây công nghiệp của vùng mà em biết và nêu 1 việc em làm hằng ngày để tiết kiệm điện năng (góp phần bảo vệ nguồn năng lượng nước ta).',
    points: 2,
    minWords: 20,
    criteria: [
      {
        id: 'c8_1',
        label: 'Giới thiệu 2–3 câu về 1 sản phẩm cây công nghiệp của vùng',
        keywords: ['hồ tiêu', 'tiêu đen', 'cà phê', 'cao su', 'chè', 'gia vị', 'thức uống', 'lốp xe', 'xuất khẩu'],
        minMatches: 2,
        points: 1.25,
        sampleDetail: 'Giới thiệu ngắn gọn, chính xác (vd: hạt tiêu đen làm gia vị; cà phê chế biến thức uống; cao su làm lốp xe, găng tay).',
      },
      {
        id: 'c8_2',
        label: 'Nêu 1 việc làm hằng ngày để tiết kiệm điện năng',
        keywords: ['tắt đèn', 'tắt quạt', 'ti vi', 'ra khỏi phòng', 'ánh sáng tự nhiên', 'rút phích cắm', 'tiết kiệm điện'],
        minMatches: 1,
        points: 0.75,
        sampleDetail: 'Tắt đèn, quạt, ti vi khi ra khỏi phòng; tận dụng ánh sáng tự nhiên; rút phích cắm khi không dùng.',
      },
    ],
    modelAnswer:
      'Cà phê là sản phẩm cây công nghiệp lâu năm nổi tiếng được trồng nhiều trên vùng cao nguyên đất đỏ miền Trung. Sau khi thu hoạch và rang xay, hạt cà phê được dùng để pha thức uống thơm ngon và xuất khẩu ra nhiều nước trên thế giới. Hằng ngày, em tiết kiệm điện năng bằng cách luôn tắt đèn, tắt quạt khi ra khỏi phòng và mở cửa sổ tận dụng ánh sáng tự nhiên.',
    step2Hint:
      'Viết đủ 2 phần: (1) 2–3 câu giới thiệu 1 sản phẩm cây công nghiệp (cà phê, hạt tiêu đen, cao su...); (2) 1 việc tiết kiệm điện hằng ngày.',
  }),

  // =========================================================================
  // BÀI 16 — BỘ 3 ĐỀ ÔN TẬP: ĐỀ SỐ 03 (25–30 phút, 11 câu, 10,0 điểm)
  // =========================================================================
  mkMatch({
    id: 'lsdl_b16_de03_q1',
    lessonId: L,
    examId: 'lsdl_b16_de03',
    prompt: 'Nối mỗi tên vật dụng / sản phẩm ở cột A với hoạt động sản xuất ở cột B.',
    points: 1,
    pairs: [
      { id: 'p1', leftText: 'Thuyền thúng, lưới đánh cá', rightText: 'Khai thác, đánh bắt hải sản.' },
      { id: 'p2', leftText: 'Quang gánh, bồ cào, xẻng', rightText: 'Thu hoạch và vận chuyển muối.' },
      { id: 'p3', leftText: 'Hạt tiêu đen, hạt cà phê rang', rightText: 'Chế biến sản phẩm từ cây công nghiệp lâu năm.' },
      { id: 'p4', leftText: 'Tua-bin gió, tấm pin mặt trời', rightText: 'Sản xuất năng lượng sạch (điện gió, điện mặt trời).' },
    ],
    rightOrder: ['p3', 'p4', 'p2', 'p1'], // 1-(4), 2-(3), 3-(1), 4-(2)
  }),
  mkMc({
    id: 'lsdl_b16_de03_q2a',
    lessonId: L,
    examId: 'lsdl_b16_de03',
    prompt: 'Cặp địa phương nào nổi tiếng với hoạt động chăn nuôi nhiều lợn ở vùng Bắc Trung Bộ và Nam Trung Bộ?',
    options: [
      'Thanh Hoá, Đắk Lắk.',
      'Cao Bằng, Lạng Sơn.',
      'Cà Mau, Bạc Liêu.',
      'Thái Bình, Nam Định.',
    ],
    correct: 'a',
    explanation: 'Thanh Hoá và Đắk Lắk là những địa phương tiêu biểu về chăn nuôi lợn trong vùng.',
  }),
  mkMc({
    id: 'lsdl_b16_de03_q2b',
    lessonId: L,
    examId: 'lsdl_b16_de03',
    prompt: 'Cảng biển nào sau đây gắn liền với hoạt động giao thông vận tải đường biển ở Nghệ An?',
    options: ['Cảng Chân Mây.', 'Cảng Đà Nẵng.', 'Cảng Cửa Lò.', 'Cảng Dung Quất.'],
    correct: 'c',
    explanation: 'Cửa Lò thuộc Nghệ An; Chân Mây thuộc Huế; Dung Quất thuộc Quảng Ngãi.',
  }),
  mkMc({
    id: 'lsdl_b16_de03_q3a',
    lessonId: L,
    examId: 'lsdl_b16_de03',
    prompt: 'Ngoài công dụng đánh bắt cá gần bờ, chiếc thuyền thúng ở miền Trung còn được người dân dùng để làm gì hiện nay?',
    options: [
      'Chở tàu hoả trên đường sắt.',
      'Vận chuyển hàng nhẹ, cứu sinh và phục vụ du lịch.',
      'Làm nhà ở trên núi cao.',
      'Chăn nuôi bò sữa.',
    ],
    correct: 'b',
    explanation: 'Thuyền thúng rất linh hoạt: ngoài đánh bắt còn dùng cứu sinh, chở hàng nhẹ và chở khách trải nghiệm du lịch.',
    imageUrl: IMG_B16_SEA,
    imageCaption: 'Thuyền thúng truyền thống cùng các hoạt động kinh tế biển ở miền Trung',
  }),
  mkMc({
    id: 'lsdl_b16_de03_q3b',
    lessonId: L,
    examId: 'lsdl_b16_de03',
    prompt: 'Vì sao người dân vùng Bắc Trung Bộ và Nam Trung Bộ có thể phát triển mạnh chăn nuôi gia súc (lợn, bò)?',
    options: [
      'Vì vùng có băng tuyết quanh năm.',
      'Vì vùng không có bất kì loại cây trồng nào.',
      'Vì toàn bộ là phố thị đông đúc.',
      'Vì có nguồn thức ăn dồi dào từ nông nghiệp và đồng cỏ.',
    ],
    correct: 'd',
    explanation: 'Nguồn thức ăn dồi dào là điều kiện thuận lợi giúp vùng phát triển chăn nuôi lợn và bò lớn của cả nước.',
  }),
  mkMc({
    id: 'lsdl_b16_de03_q4a',
    lessonId: L,
    examId: 'lsdl_b16_de03',
    prompt: 'Sản phẩm nào sau đây KHÔNG phải là sản phẩm của hoạt động kinh tế biển?',
    options: [
      'Cá, tôm, mực đánh bắt ngoài khơi.',
      'Muối biển Cà Ná.',
      'Hạt cà phê trồng trên cao nguyên.',
      'Dịch vụ nghỉ dưỡng bãi biển Nha Trang.',
    ],
    correct: 'c',
    explanation: 'Hạt cà phê là sản phẩm trồng cây công nghiệp lâu năm trên vùng đồi núi và cao nguyên.',
  }),
  mkMc({
    id: 'lsdl_b16_de03_q4b',
    lessonId: L,
    examId: 'lsdl_b16_de03',
    prompt:
      'Điền từ còn thiếu vào chỗ trống: “Sông ngòi ở vùng Bắc Trung Bộ và Nam Trung Bộ có độ dốc lớn nên rất thuận lợi để phát triển …”.',
    options: ['thuỷ điện.', 'giao thông đường thuỷ nội địa.', 'làm muối.', 'nuôi trồng san hô.'],
    correct: 'a',
    explanation: 'Sông ngắn, chảy dốc tạo thế năng lớn để xây dựng các nhà máy thuỷ điện.',
    imageUrl: IMG_B16_HIGHLAND,
    imageCaption: 'Dòng sông chảy dốc qua vùng đồi núi tạo thế năng cho thuỷ điện',
  }),
  mkTf({
    id: 'lsdl_b16_de03_q5',
    lessonId: L,
    examId: 'lsdl_b16_de03',
    prompt: 'Đúng ghi Đ, sai ghi S vào ô trống.',
    statements: [
      {
        label: 'a',
        text: 'Đường bờ biển dài, nhiều đảo và quần đảo tạo lợi thế lớn cho kinh tế biển của vùng.',
        isTrue: true,
        explanation: 'Đúng kiến thức Bài 16 KNTT.',
      },
      {
        label: 'b',
        text: 'Cảng Đà Nẵng và cảng Dung Quất là hai bãi tắm du lịch không đón tàu hàng.',
        isTrue: false,
        explanation: 'Đây là hai cảng biển quan trọng phục vụ giao thông đường biển.',
      },
      {
        label: 'c',
        text: 'Người dân sử dụng hạt tiêu đen phơi khô làm gia vị và xuất khẩu ra nước ngoài.',
        isTrue: true,
        explanation: 'Đúng giá trị sản phẩm cây hồ tiêu.',
      },
      {
        label: 'd',
        text: 'Tất cả cư dân trong vùng đều chỉ làm nghề đánh bắt cá ngoài biển.',
        isTrue: false,
        explanation: 'Người dân làm đa dạng ngành nghề: kinh tế biển, trồng trọt, chăn nuôi, công nghiệp năng lượng...',
      },
    ],
  }),
  mkEssay({
    id: 'lsdl_b16_de03_q6',
    lessonId: L,
    examId: 'lsdl_b16_de03',
    difficulty: 'van_dung',
    prompt:
      'Trình bày rõ sự khác nhau về nguồn lực tự nhiên tạo ra điện giữa hai loại năng lượng phát triển mạnh ở vùng: thuỷ điện và điện mặt trời / điện gió.',
    points: 1.5,
    minWords: 16,
    criteria: [
      {
        id: 'c6_1',
        label: 'Nguồn lực tự nhiên của thuỷ điện',
        keywords: ['thuỷ điện', 'sức nước', 'sông', 'độ dốc', 'tua-bin'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'Thuỷ điện sử dụng sức nước chảy từ các con sông có độ dốc lớn để quay tua-bin phát điện.',
      },
      {
        id: 'c6_2',
        label: 'Nguồn lực tự nhiên của điện gió / điện mặt trời',
        keywords: ['điện gió', 'điện mặt trời', 'sức gió', 'ánh nắng', 'mặt trời', 'tái tạo', 'năng lượng sạch'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'Điện gió và điện mặt trời sử dụng sức gió tự nhiên và ánh nắng mặt trời dồi dào quanh năm — là năng lượng sạch, tái tạo.',
      },
    ],
    modelAnswer:
      'Thuỷ điện sử dụng sức nước chảy xiết từ các con sông có độ dốc lớn để quay tua-bin phát điện. Trong khi đó, điện gió và điện mặt trời sử dụng nguồn sức gió tự nhiên và ánh nắng mặt trời dồi dào quanh năm — đây đều là các nguồn năng lượng sạch, tái tạo.',
    step2Hint:
      'Phân biệt nguồn tự nhiên của 2 nhóm: thuỷ điện (sức nước sông dốc) và điện gió/điện mặt trời (sức gió và ánh nắng mặt trời).',
  }),
  mkEssay({
    id: 'lsdl_b16_de03_q7',
    lessonId: L,
    examId: 'lsdl_b16_de03',
    difficulty: 'van_dung',
    prompt: 'Kể tên 3 bãi biển du lịch đẹp và 2 cảng biển quan trọng ở vùng Bắc Trung Bộ và Nam Trung Bộ.',
    points: 1.5,
    minWords: 12,
    criteria: [
      {
        id: 'c7_1',
        label: 'Kể đúng 3 bãi biển du lịch đẹp của vùng',
        keywords: ['sầm sơn', 'lăng cô', 'mỹ khê', 'non nước', 'nha trang', 'cửa lò', 'mũi né', 'nhật lệ'],
        minMatches: 3,
        points: 0.9,
        sampleDetail: 'Ví dụ: Sầm Sơn, Lăng Cô, Mỹ Khê, Non Nước, Nha Trang...',
      },
      {
        id: 'c7_2',
        label: 'Kể đúng 2 cảng biển quan trọng của vùng',
        keywords: ['cửa lò', 'chân mây', 'đà nẵng', 'dung quất', 'quy nhơn', 'cam ranh', 'vũng áng'],
        minMatches: 2,
        points: 0.6,
        sampleDetail: 'Ví dụ: Cảng Cửa Lò, cảng Chân Mây, cảng Đà Nẵng, cảng Dung Quất...',
      },
    ],
    modelAnswer:
      'Ba bãi biển du lịch đẹp của vùng là: Sầm Sơn (Thanh Hoá), Lăng Cô (Thành phố Huế) và Nha Trang (Khánh Hoà) [hoặc Mỹ Khê, Non Nước]. Hai cảng biển quan trọng là: cảng Đà Nẵng và cảng Dung Quất [hoặc cảng Cửa Lò, cảng Chân Mây].',
    step2Hint:
      'Kể đủ 3 tên bãi biển nổi tiếng (Sầm Sơn, Lăng Cô, Mỹ Khê, Non Nước, Nha Trang) và 2 tên cảng biển (Cửa Lò, Chân Mây, Đà Nẵng, Dung Quất).',
  }),
  mkEssay({
    id: 'lsdl_b16_de03_q8',
    lessonId: L,
    examId: 'lsdl_b16_de03',
    difficulty: 'nang_cao',
    prompt:
      'Nếu được đóng vai hướng dẫn viên du lịch giới thiệu với một bạn nhỏ nước ngoài về hoạt động sản xuất ở vùng Bắc Trung Bộ và Nam Trung Bộ, em sẽ chọn giới thiệu 1 nghề vùng biển (như làm muối hoặc đánh bắt hải sản bằng thuyền thúng) hay 1 nghề vùng đồi núi cao nguyên (như trồng cà phê/hồ tiêu)? Hãy viết 3–4 câu giới thiệu hấp dẫn.',
    imageUrl: IMG_B16_SEA,
    imageCaption: 'Gợi ý hình ảnh các nghề truyền thống ven biển miền Trung',
    points: 2,
    minWords: 22,
    criteria: [
      {
        id: 'c8_1',
        label: 'Chọn 1 nghề đúng vùng và nêu đặc điểm/vật dụng/sản phẩm đặc trưng',
        keywords: ['làm muối', 'đánh bắt', 'thuyền thúng', 'cà phê', 'hồ tiêu', 'cà ná', 'sa huỳnh', 'bồ cào', 'nắng', 'cao nguyên', 'hải sản'],
        minMatches: 2,
        points: 1.25,
        sampleDetail: 'Chọn rõ 1 nghề thuộc đúng vùng và nêu đúng tối thiểu 2 đặc điểm, vật dụng hoặc sản phẩm đặc trưng.',
      },
      {
        id: 'c8_2',
        label: 'Lời giới thiệu sinh động, lịch sự, thể hiện niềm tự hào',
        keywords: ['chào mừng', 'xin chào', 'tự hào', 'nổi tiếng', 'người dân', 'miền trung', 'truyền thống', 'đặc sản'],
        minMatches: 1,
        points: 0.75,
        sampleDetail: 'Lời giới thiệu 3–4 câu sinh động, lịch sự, thể hiện niềm tự hào về lao động của người dân miền Trung.',
      },
    ],
    modelAnswer:
      'Xin chào bạn đến với miền Trung Việt Nam! Hôm nay mình rất tự hào giới thiệu nghề làm muối truyền thống nổi tiếng ở Cà Ná và Sa Huỳnh. Nhờ có nước biển mặn và ánh nắng chan hoà, người dân dùng bồ cào, xẻng và quang gánh thu hoạch những hạt muối trắng tinh khiết. Nghề làm muối không chỉ mang lại gia vị quý cho bữa ăn mà còn thể hiện sự cần cù của người dân vùng biển quê mình.',
    step2Hint:
      'Mở đầu bằng lời chào thân thiện như hướng dẫn viên, giới thiệu rõ 1 nghề (vật dụng/điều kiện/sản phẩm) và kết lại bằng niềm tự hào.',
  }),
];
