import { Question } from '../../types/curriculum';
import {
  tntvClassify,
  tntvFill,
  tntvMatch,
  tntvMc,
  tntvMultiChoice,
  tntvOrder,
} from './tiengVietTntvHelpers';

export const TIENG_VIET_TNTV_DE0506_QUESTIONS: Question[] = [
  // =========================================================================
  // ĐỀ SỐ 5 (30 câu)
  // =========================================================================
  tntvMc({
    de: 5,
    cau: 1,
    prompt: 'Chọn từ thích hợp để điền vào chỗ trống trong câu sau:',
    contextPassage: 'Bắt đầu từ năm 2023, cơ quan chú Nam sẽ […] máy tính cho trường em.',
    options: [
      { id: 'a', text: 'tài nghệ' },
      { id: 'b', text: 'tài trợ' },
      { id: 'c', text: 'tài sản' },
      { id: 'd', text: 'tài chính' },
    ],
    correct: 'b',
    explanation: '"Tài trợ" có nghĩa là cấp kinh phí, hiện vật (như máy tính) để giúp đỡ, hỗ trợ hoạt động của nhà trường.',
  }),
  tntvMc({
    de: 5,
    cau: 2,
    prompt: 'Những từ nào sau đây thường dùng để miêu tả khuôn mặt?',
    options: [
      { id: 'a', text: 'nhân hậu, thanh bình' },
      { id: 'b', text: 'hùng hậu, thanh âm' },
      { id: 'c', text: 'nhân tài, thanh danh' },
      { id: 'd', text: 'thanh tú, phúc hậu' },
    ],
    correct: 'd',
    explanation: '"Thanh tú" (đẹp thanh thoát, nhẹ nhàng) và "phúc hậu" (hiền từ, đôn hậu) là các tính từ thường dùng để miêu tả khuôn mặt.',
  }),
  tntvMc({
    de: 5,
    cau: 3,
    prompt: 'Khổ thơ sau đây có các tính từ nào?',
    contextPassage:
      'Dưới bóng đa, con trâu\nThong thả nhai hương lúa\nĐủng đỉnh đàn bò về\nLông hồng như đốm lửa.\n(Trần Đăng Khoa)',
    options: [
      { id: 'a', text: 'thong thả, đủng đỉnh, hồng' },
      { id: 'b', text: 'thong thả, nhai, về' },
      { id: 'c', text: 'thong thả, đàn bò, lông' },
      { id: 'd', text: 'thong thả, đốm lửa, như' },
    ],
    correct: 'a',
    explanation: '"Thong thả", "đủng đỉnh" (trạng thái, nhịp độ chậm rãi) và "hồng" (màu sắc) đều là tính từ. Còn "nhai, về" là động từ; "đàn bò, lông, đốm lửa" là danh từ.',
  }),
  tntvMc({
    de: 5,
    cau: 4,
    difficulty: 'van_dung',
    prompt: 'Câu thơ nào sau đây sử dụng biện pháp nhân hoá và so sánh?',
    options: [
      { id: 'a', text: 'Lá lúa là lưỡi kiếm cong / Vây quanh bảo vệ một bông lúa vàng.' },
      { id: 'b', text: 'Vui cùng đất, múa cùng trời / Cây già vẫn tặng cho đời trái thơm.' },
      { id: 'c', text: 'Cây cho quả đẹp trái ngon / Lại cho bóng mát toả ôm bóng người.' },
      { id: 'd', text: 'Quả thị thơm ngát chào mời / Quả na mở mắt mỉm cười ngó nghiêng.' },
    ],
    correct: 'a',
    explanation: 'Câu A vừa có so sánh ("Lá lúa là lưỡi kiếm cong") vừa có nhân hoá ("vây quanh bảo vệ một bông lúa vàng"). Các câu B, C, D chỉ có nhân hoá.',
  }),
  tntvMc({
    de: 5,
    cau: 5,
    difficulty: 'van_dung',
    prompt: 'Từ "tự nhiên" trong câu nào dưới đây là danh từ?',
    options: [
      { id: 'a', text: 'Đến bữa cơm, bác Hoà nói với Lan: "Cháu cứ ăn uống tự nhiên nhé, không phải ngại đâu.".' },
      { id: 'b', text: 'Cách nói chuyện của Hùng rất tự nhiên khiến ai cũng có cảm tình.' },
      { id: 'c', text: 'Các loại sinh vật trong tự nhiên có hình dáng, tập tính sống rất phong phú, đa dạng.' },
      { id: 'd', text: 'Khi đứng trước đám đông, Hoa cảm thấy lo lắng, cử chỉ lúng túng, mất tự nhiên.' },
    ],
    correct: 'c',
    explanation: 'Trong câu C, "tự nhiên" là danh từ chỉ toàn bộ thế giới thiên nhiên, vạn vật. Ở các câu A, B, D, "tự nhiên" là tính từ chỉ thái độ thoải mái, không gượng gạo.',
  }),
  tntvMc({
    de: 5,
    cau: 6,
    prompt: 'Tìm từ trái nghĩa với từ "yếu" trong trường hợp dưới đây:',
    contextPassage: 'Đến ngày hôm nay, cơn bão yếu dần, mực nước sông giảm xuống.',
    options: [
      { id: 'a', text: 'vững' },
      { id: 'b', text: 'khoẻ' },
      { id: 'c', text: 'giỏi' },
      { id: 'd', text: 'mạnh' },
    ],
    correct: 'd',
    explanation: 'Chỉ cường độ của cơn bão, từ trái nghĩa với "yếu" (cơn bão yếu dần) là "mạnh" (cơn bão mạnh lên).',
  }),
  tntvMc({
    de: 5,
    cau: 7,
    prompt: 'Từ "bàn" trong câu nào dưới đây là động từ?',
    options: [
      { id: 'a', text: 'Con mèo cuộn tròn ngủ ngon lành trên bàn gỗ.' },
      { id: 'b', text: 'Cả nhóm em đang bàn về chuyến đi dã ngoại cuối tuần.' },
      { id: 'c', text: 'Hôm qua, đội của Nam đã để thua hai bàn.' },
      { id: 'd', text: 'Mẹ đã bày hết đồ ăn ngon lên bàn.' },
    ],
    correct: 'b',
    explanation: 'Trong câu B, "bàn" (bàn bạc, trao đổi) là động từ. Ở câu A và D, "bàn" là danh từ chỉ đồ vật; ở câu C, "bàn" là danh từ chỉ bàn thắng/thua trong thể thao.',
  }),
  tntvMc({
    de: 5,
    cau: 8,
    difficulty: 'van_dung',
    prompt: 'Em hãy sắp xếp các câu văn dưới đây thành một câu chuyện:',
    contextPassage:
      '1. Giây phút đó, tim tôi se lại vì nhìn thấy được tấm lòng cao đẹp của một cậu bé nghèo.\n' +
      '2. Cậu bé lại gần tôi và nói: “Thưa ông, đây là tiền thừa mà anh trai sai cháu phải đem đến trả ông ngay, anh ấy không thể mang trả ông được vì vừa bị xe tông, đang phải nằm ở nhà.”\n' +
      '3. Cậu bé nhìn tôi với ánh mặt cương trực, nói rằng nó sẽ chạy đến hiệu buôn đổi và tôi đã đồng ý.\n' +
      '4. Một hôm, tôi gặp một cậu bé chừng mười tuổi ăn mặc tồi tàn, chìa những bao diêm khẩn khoản nhờ tôi mua giúp nhưng khi rút ví ra thì tôi không có tiền lẻ.\n' +
      '5. Vài giờ sau, trở về nhà, tôi ngạc nhiên thấy có cậu bé đang đợi mình, diện mạo rất giống cậu bé nợ tiền tôi, nhưng nhỏ hơn vài tuổi, cũng gầy gò, xanh xao.',
    options: [
      { id: 'a', text: '(3) - (5) - (2) - (1) - (4)' },
      { id: 'b', text: '(2) - (1) - (5) - (3) - (4)' },
      { id: 'c', text: '(4) - (3) - (5) - (2) - (1)' },
      { id: 'd', text: '(1) - (4) - (2) - (5) - (3)' },
    ],
    correct: 'c',
    explanation: 'Trình tự diễn biến câu chuyện: Mở đầu gặp cậu bé bán diêm không có tiền lẻ (4) → Cậu bé xin đi đổi tiền (3) → Vài giờ sau thấy em trai cậu bé đứng đợi (5) → Em trai đem tiền thừa tới trả và kể lý do (2) → Cảm xúc xúc động của người kể (1).',
  }),
  tntvMc({
    de: 5,
    cau: 9,
    prompt: 'Giải câu đố sau:',
    contextPassage:
      'Tỉnh nào miền Bắc nước ta\nCó thác Bản Giốc bao la núi rừng\nĐến thăm Pác Bó lẫy lừng\nSuối Lê Nin đó hào hùng sử xanh?',
    options: [
      { id: 'a', text: 'Thái Nguyên' },
      { id: 'b', text: 'Hà Giang' },
      { id: 'c', text: 'Cao Bằng' },
      { id: 'd', text: 'Sơn La' },
    ],
    correct: 'c',
    explanation: 'Thác Bản Giốc, khu di tích Pác Bó và suối Lê Nin đều là những danh thắng, di tích lịch sử nổi tiếng của tỉnh Cao Bằng.',
  }),
  tntvMc({
    de: 5,
    cau: 10,
    difficulty: 'van_dung',
    prompt: 'Nhận xét nào dưới đây đúng về đoạn văn sau?',
    contextPassage:
      '(1) Trưa mùa hè, nắng vàng như mật ong trải nhẹ trên khắp các cánh đồng cỏ. (2) Những con sơn ca đang nhảy nhót trên sườn đồi. (3) Chúng bay lên cao và cất tiếng hót. (4) Tiếng hót lúc trầm, lúc bổng, lảnh lót vang mãi đi xa. (5) Bỗng dưng lũ sơn ca không hót nữa mà bay vút lên nền trời xanh thẳm.\n(Theo Phượng Vũ)',
    options: [
      { id: 'a', text: 'Đoạn văn có 2 câu văn sử dụng biện pháp nghệ thuật so sánh.' },
      { id: 'b', text: 'Câu (2) và (3) là câu nêu hoạt động.' },
      { id: 'c', text: 'Câu (1), (2) và (5) là câu nêu đặc điểm.' },
      { id: 'd', text: 'Câu (1) là câu giới thiệu, câu (5) là câu nêu đặc điểm.' },
    ],
    correct: 'b',
    explanation: 'Câu (2) nêu hoạt động "đang nhảy nhót trên sườn đồi", câu (3) nêu hoạt động "bay lên cao và cất tiếng hót" của đàn sơn ca. Đoạn văn chỉ có 1 câu so sánh là câu (1).',
  }),
  tntvFill({
    de: 5,
    cau: 11,
    prompt: 'Điền "l" hoặc "n" thích hợp vào chỗ trống:',
    contextPassage: '(1).....o lắng        nô (2).....ức',
    expression: 'Điền l hoặc n vào 2 chỗ trống',
    steps: [
      { label: 'Chỗ trống (1) — "...o lắng"', placeholder: 'l hoặc n', accepted: ['l', 'L'], display: 'l' },
      { label: 'Chỗ trống (2) — "nô ...ức"', placeholder: 'l hoặc n', accepted: ['n', 'N'], display: 'n' },
    ],
    explanation: 'Viết đúng chính tả là "lo lắng" và "nô nức".',
  }),
  tntvFill({
    de: 5,
    cau: 12,
    prompt: 'Điền "r", "d" hoặc "gi" thích hợp vào chỗ trống:',
    contextPassage: '(1).....ành rọt        (2).....ành tặng        tranh (3).....ành',
    expression: 'Điền r, d hoặc gi vào 3 chỗ trống',
    steps: [
      { label: 'Chỗ trống (1) — "...ành rọt"', placeholder: 'r, d hoặc gi', accepted: ['r', 'R'], display: 'r' },
      { label: 'Chỗ trống (2) — "...ành tặng"', placeholder: 'r, d hoặc gi', accepted: ['d', 'D'], display: 'd' },
      { label: 'Chỗ trống (3) — "tranh ...ành"', placeholder: 'r, d hoặc gi', accepted: ['gi', 'Gi'], display: 'gi' },
    ],
    explanation: 'Viết đúng chính tả là "rành rọt" (rõ ràng, mạch lạc), "dành tặng" (để riêng ra để tặng) và "tranh giành" (giành giật nhau).',
  }),
  tntvFill({
    de: 5,
    cau: 13,
    prompt: 'Chọn tiếng thích hợp trong ngoặc đơn để điền vào chỗ trống:',
    contextPassage:
      '(ái, tài, đạo)\nNgay từ bây giờ, tôi sẽ cố gắng học tập thật chăm chỉ để sau này trở thành những nhân (1)....., góp phần xây dựng đất nước giàu đẹp.',
    expression: 'Chọn trong (ái, tài, đạo)',
    steps: [
      { label: 'Tiếng thích hợp ở chỗ trống (1)', placeholder: 'ái / tài / đạo', accepted: ['tài'], display: 'tài' },
    ],
    explanation: '"Nhân tài" là người có tài năng xuất sắc, góp phần xây dựng đất nước giàu đẹp.',
  }),
  tntvFill({
    de: 5,
    cau: 14,
    prompt: 'Điền từ thích hợp vào chỗ trống để hoàn thành câu tục ngữ:',
    contextPassage: 'Thắng không (1)....., bại không nản.',
    expression: 'Hoàn thành câu tục ngữ',
    steps: [
      { label: 'Từ còn thiếu ở chỗ trống (1)', placeholder: 'Nhập 1 tiếng...', accepted: ['kiêu'], display: 'kiêu' },
    ],
    explanation: 'Câu tục ngữ đầy đủ là "Thắng không kiêu, bại không nản" — khuyên con người khi thành công không kiêu ngạo, khi thất bại không nản lòng.',
  }),
  tntvFill({
    de: 5,
    cau: 15,
    prompt: 'Điền số thích hợp vào chỗ trống:',
    contextPassage:
      '1. Lá lành đùm lá rách\n2. Cầu được ước thấy\n3. Đứng núi này trông núi nọ\nThành ngữ, tục ngữ ở vị trí số (1)..... đúng với nghĩa "đùm bọc, giúp đỡ nhau trong khó khăn, hoạn nạn".',
    expression: 'Điền số 1, 2 hoặc 3',
    steps: [
      { label: 'Vị trí số', placeholder: '1, 2 hoặc 3', accepted: ['1'], display: '1' },
    ],
    explanation: 'Câu tục ngữ ở vị trí số 1 — "Lá lành đùm lá rách" — khuyên mọi người yêu thương, đùm bọc, giúp đỡ nhau trong lúc khó khăn, hoạn nạn.',
  }),
  tntvFill({
    de: 5,
    cau: 16,
    prompt:
      'Điền tiếng bắt đầu bằng "tr" hoặc "ch" là tên một loại bánh làm bằng bột gạo nếp, viên tròn, có nhân đường, bỏ vào nước sôi, chín thì nổi lên, thường có trong dịp Tết Hàn Thực.',
    contextPassage: 'Đáp án: bánh (1).....',
    expression: 'Điền 1 tiếng bắt đầu bằng tr hoặc ch',
    steps: [
      { label: 'Tiếng cần điền sau từ "bánh"', placeholder: 'Nhập 1 tiếng...', accepted: ['trôi', 'bánh trôi'], display: 'trôi' },
    ],
    explanation: 'Loại bánh làm từ bột nếp, nhân đường, luộc chín nổi lên mặt nước trong dịp Tết Hàn Thực (mùng 3 tháng 3 âm lịch) là bánh trôi.',
  }),
  tntvFill({
    de: 5,
    cau: 17,
    difficulty: 'van_dung',
    prompt: 'Giải câu đố sau:',
    contextPassage:
      'Để nguyên loại quả thơm ngon,\nHỏi vào co lại chỉ còn bé thôi,\nNặng vào mới thật lạ đời,\nBỗng nhiên thành vết xoong nồi lọ lem.\nTừ thêm hỏi là từ gì?\nĐáp án: (1).....',
    expression: 'Tìm từ có dấu hỏi trong câu đố',
    steps: [
      { label: 'Từ thêm dấu hỏi', placeholder: 'Nhập 1 tiếng...', accepted: ['nhỏ'], display: 'nhỏ' },
    ],
    explanation:
      'Để nguyên là "nho" (loại quả thơm ngon); thêm dấu hỏi thành "nhỏ" (co lại chỉ còn bé thôi); thêm dấu nặng thành "nhọ" (vết xoong nồi lọ lem). Đề hỏi "Từ thêm hỏi là từ gì?" nên đáp án chính xác là "nhỏ" (đã hiệu đính lỗi in nhầm thành "nhọ" ở bản đáp án gốc).',
  }),
  tntvFill({
    de: 5,
    cau: 18,
    prompt: 'Điền số thích hợp vào chỗ trống:',
    contextPassage:
      '1. Núi giăng thành luỹ sắt dày / Rừng che bộ đội, rừng vây quân thù.\n' +
      '2. Tôi lại về quê mẹ nuôi xưa / Một buổi trưa nắng dài, bãi cát.\n' +
      '3. Quê hương nếu ai không nhớ / Sẽ không lớn nổi thành người.\n' +
      'Câu thơ ở vị trí số (1)..... là câu có sự vật được nhân hoá.',
    expression: 'Điền số 1, 2 hoặc 3',
    steps: [
      { label: 'Vị trí câu thơ có nhân hoá', placeholder: '1, 2 hoặc 3', accepted: ['1'], display: '1' },
    ],
    explanation: 'Câu thơ ở vị trí số 1 sử dụng biện pháp nhân hoá: "rừng che bộ đội, rừng vây quân thù" (dùng các hoạt động che chở, bao vây của con người để miêu tả rừng núi).',
  }),
  tntvOrder({
    de: 5,
    cau: 19,
    difficulty: 'van_dung',
    prompt: 'Sắp xếp các câu văn sau theo đúng thứ tự thành đoạn văn hoàn chỉnh với câu chủ đề ở đầu đoạn:',
    words: [
      'Đầu tiên, chúng em sẽ băng qua con đường hai bên là đồng lúa xanh mướt.',
      'Con đường đến trường của chúng em rất đẹp.',
      'Cuối cùng, khi gần đến trường, con đường lại càng xinh đẹp hơn nữa với những bụi hoa mười giờ đủ màu sắc được các anh chị lớp lớn trồng hai bên đường.',
      'Tiếp theo, chúng em lại đi dưới hàng cây cổ thụ, mùa hè, cây xanh tươi che bóng mát còn mùa thu, cây đổ lá vàng.',
    ],
    correctSentence:
      'Con đường đến trường của chúng em rất đẹp. Đầu tiên, chúng em sẽ băng qua con đường hai bên là đồng lúa xanh mướt. Tiếp theo, chúng em lại đi dưới hàng cây cổ thụ, mùa hè, cây xanh tươi che bóng mát còn mùa thu, cây đổ lá vàng. Cuối cùng, khi gần đến trường, con đường lại càng xinh đẹp hơn nữa với những bụi hoa mười giờ đủ màu sắc được các anh chị lớp lớn trồng hai bên đường.',
    explanation:
      'Thứ tự đúng là (2) - (1) - (4) - (3): mở đầu bằng câu chủ đề "Con đường đến trường của chúng em rất đẹp.", tiếp nối theo trình tự từ nối "Đầu tiên..." → "Tiếp theo..." → "Cuối cùng...".',
  }),
  tntvFill({
    de: 5,
    cau: 20,
    prompt: 'Chọn tính từ thích hợp trong ngoặc đơn điền vào chỗ trống để hoàn thành câu văn sau:',
    contextPassage:
      '(nóng nực, cằn cỗi, oi bức)\nVì trời nắng nóng liên tiếp, nhiều ngày rồi chưa có cơn mưa nào nên đất đai trở nên (1)....., không cây hoa màu nào sống được.',
    expression: 'Chọn 1 từ trong (nóng nực, cằn cỗi, oi bức)',
    steps: [
      { label: 'Tính từ thích hợp ở chỗ trống (1)', placeholder: 'Nhập tính từ...', accepted: ['cằn cỗi'], display: 'cằn cỗi' },
    ],
    explanation: '"Cằn cỗi" dùng để tả đất đai khô cứng, thiếu chất dinh dưỡng khiến cây cối khó sinh trưởng; còn "nóng nực, oi bức" tả thời tiết, không khí.',
  }),
  tntvFill({
    de: 5,
    cau: 21,
    prompt: 'Chọn động từ thích hợp trong ngoặc đơn điền vào chỗ trống để hoàn thành câu văn sau:',
    contextPassage:
      '(khen ngợi, phê bình, lo lắng)\nCô giáo (1)..... bạn Tùng vì đã có sự cố gắng, đạt thành tích tốt trong học tập.',
    expression: 'Chọn 1 từ trong (khen ngợi, phê bình, lo lắng)',
    steps: [
      { label: 'Động từ thích hợp ở chỗ trống (1)', placeholder: 'Nhập động từ...', accepted: ['khen ngợi'], display: 'khen ngợi' },
    ],
    explanation: 'Bạn Tùng có sự cố gắng, đạt thành tích tốt nên cô giáo "khen ngợi" bạn.',
  }),
  tntvFill({
    de: 5,
    cau: 22,
    prompt: 'Điền vần "ai" hoặc "ay" thích hợp vào chỗ trống sau:',
    contextPassage: 'bờ v(1).....        máy b(2).....        vị c(3).....',
    expression: 'Điền vần ai hoặc ay vào 3 chỗ trống',
    steps: [
      { label: 'Chỗ trống (1) — "bờ v..."', placeholder: 'ai hoặc ay', accepted: ['ai'], display: 'ai' },
      { label: 'Chỗ trống (2) — "máy b..."', placeholder: 'ai hoặc ay', accepted: ['ay'], display: 'ay' },
      { label: 'Chỗ trống (3) — "vị c..."', placeholder: 'ai hoặc ay', accepted: ['ay'], display: 'ay' },
    ],
    explanation: 'Viết đúng chính tả là "bờ vai", "máy bay" và "vị cay".',
  }),
  tntvFill({
    de: 5,
    cau: 23,
    prompt:
      'Đây là từ bắt đầu bằng "s" hoặc "x", tên gọi chung các thiên thể nhìn thấy như những điểm sáng lấp lánh trên bầu trời vào ban đêm.',
    contextPassage: 'Trả lời: (1).....',
    expression: 'Điền từ bắt đầu bằng s hoặc x',
    steps: [
      { label: 'Từ cần tìm', placeholder: 'Nhập 1 tiếng...', accepted: ['sao', 'ngôi sao'], display: 'sao' },
    ],
    explanation: '"Sao" là tên gọi chung các thiên thể toả sáng lấp lánh trên bầu trời đêm.',
  }),
  tntvFill({
    de: 5,
    cau: 24,
    prompt:
      'Đây là tên một loại cây ăn quả bắt đầu bằng "s" hoặc "x", lá to hình thuôn mũi mác, quả hình bầu dục chứa một hạt to bên trong, thịt quả thường có màu vàng, vị ngọt và thơm.',
    contextPassage: 'Trả lời: cây (1).....',
    expression: 'Điền tên cây bắt đầu bằng s hoặc x',
    steps: [
      { label: 'Tên cây ăn quả', placeholder: 'Nhập 1 tiếng...', accepted: ['xoài', 'cây xoài'], display: 'xoài' },
    ],
    explanation: 'Cây ăn quả lá hình mũi mác, quả bầu dục, có một hạt to và thịt màu vàng ngọt thơm là cây xoài.',
  }),
  tntvFill({
    de: 5,
    cau: 25,
    prompt: 'Điền tiếng chứa vần "oai" hoặc "oay" thích hợp vào chỗ trống:',
    contextPassage:
      'Cơn lốc (1)..... đến, cuốn phăng mọi thứ.\nÔng lão cảm thấy (2)..... nguyện vì mong ước cả đời của ông nay đã thành hiện thực.',
    expression: 'Điền tiếng chứa vần oai hoặc oay',
    steps: [
      { label: 'Chỗ trống (1) — "Cơn lốc ... đến"', placeholder: 'Nhập 1 tiếng...', accepted: ['xoáy'], display: 'xoáy' },
      { label: 'Chỗ trống (2) — "... nguyện"', placeholder: 'Nhập 1 tiếng...', accepted: ['toại'], display: 'toại' },
    ],
    explanation: 'Điền "xoáy" (cơn lốc xoáy) và "toại" (toại nguyện — hài lòng vì đạt được điều mong muốn).',
  }),
  tntvFill({
    de: 5,
    cau: 26,
    prompt: 'Điền vần "oai" hoặc "oay" thích hợp vào chỗ trống:',
    contextPassage:
      'Ngôi nhà nằm trên một ngọn đồi th(1)..... thoải.\nKhi có gió, chiếc chong chóng x(2)..... tròn trông rất thích mắt.',
    expression: 'Điền vần oai hoặc oay vào 2 chỗ trống',
    steps: [
      { label: 'Chỗ trống (1) — "th... thoải"', placeholder: 'oai hoặc oay', accepted: ['oai'], display: 'oai' },
      { label: 'Chỗ trống (2) — "x... tròn"', placeholder: 'oai hoặc oay', accepted: ['oay'], display: 'oay' },
    ],
    explanation: 'Viết đúng chính tả là "thoai thoải" (vần oai) và "xoay tròn" (vần oay).',
  }),
  tntvMc({
    de: 5,
    cau: 27,
    prompt: 'Câu nào dưới đây nói về hoạt động của học sinh ở thư viện?',
    options: [
      { id: 'a', text: 'Hoa cùng các bạn tập văn nghệ để biểu diễn trong buổi chào cờ đầu tuần.' },
      { id: 'b', text: 'Hoa và các bạn cùng nhau chăm sóc cây xanh trong vườn trường.' },
      { id: 'c', text: 'Hoa và các bạn muốn tìm đọc cuốn "Thế giới kì bí của động vật" ở thư viện trường.' },
      { id: 'd', text: 'Hoa luôn sẵn sàng giúp đỡ các bạn trong lớp.' },
    ],
    correct: 'c',
    explanation: 'Câu C nói trực tiếp về hoạt động tìm đọc sách tại thư viện trường của Hoa và các bạn.',
  }),
  tntvFill({
    de: 5,
    cau: 28,
    prompt: 'Chọn từ thích hợp trong ngoặc đơn điền vào chỗ trống để hoàn thành câu văn sau:',
    contextPassage: '(mọc, nhô, lặn, nở)\nHoàng hôn, mặt trời đang (1)..... ở cuối chân trời.',
    expression: 'Chọn 1 từ trong (mọc, nhô, lặn, nở)',
    steps: [
      { label: 'Từ thích hợp ở chỗ trống (1)', placeholder: 'mọc / nhô / lặn / nở', accepted: ['lặn'], display: 'lặn' },
    ],
    explanation: 'Vào lúc hoàng hôn (chiều tối), mặt trời đang "lặn" dần xuống cuối chân trời.',
  }),
  tntvMc({
    de: 5,
    cau: 29,
    prompt: 'Từ nào thích hợp điền vào chỗ trống trong câu văn sau?',
    contextPassage: 'Những chú chim nhỏ hót […] trên cành cây cao.',
    options: [
      { id: 'a', text: 'róc rách' },
      { id: 'b', text: 'véo von' },
      { id: 'c', text: 'khúc khích' },
      { id: 'd', text: 'ì ầm' },
    ],
    correct: 'b',
    explanation: '"Véo von" là từ gợi tả tiếng chim hót trong trẻo, cao vút. Còn "róc rách" tả tiếng nước chảy, "khúc khích" tả tiếng cười, "ì ầm" tả tiếng sấm/sóng.',
  }),
  tntvMc({
    de: 5,
    cau: 30,
    prompt: 'Đáp án nào dưới đây có thể thay thế cho phần in đậm trong câu văn sau?',
    contextPassage: 'Dòng sông quê hương em nước **rất trong**, mát rượi.',
    options: [
      { id: 'a', text: 'trong sáng' },
      { id: 'b', text: 'trong vắt' },
      { id: 'c', text: 'trong trắng' },
      { id: 'd', text: 'trong trẻo' },
    ],
    correct: 'b',
    explanation: '"Trong vắt" có nghĩa là rất trong, trong đến mức có thể nhìn thấu xuống tận đáy, thích hợp nhất để thay thế cho "rất trong" khi tả nước sông.',
  }),

  // =========================================================================
  // ĐỀ SỐ 6 (30 câu)
  // =========================================================================
  tntvMc({
    de: 6,
    cau: 1,
    prompt: 'Từ nào dưới đây viết sai chính tả?',
    options: [
      { id: 'a', text: 'gieo hò' },
      { id: 'b', text: 'rong ruổi' },
      { id: 'c', text: 'giang sơn' },
      { id: 'd', text: 'đại dương' },
    ],
    correct: 'a',
    explanation: '"gieo hò" viết sai chính tả, viết đúng phải là "reo hò" (reo mừng, hò reo). Các từ "rong ruổi, giang sơn, đại dương" đều viết đúng.',
  }),
  tntvMc({
    de: 6,
    cau: 2,
    prompt: 'Từ nào dưới đây có nghĩa giống với từ "mải mê"?',
    options: [
      { id: 'a', text: 'lan man' },
      { id: 'b', text: 'miên man' },
      { id: 'c', text: 'nắn nót' },
      { id: 'd', text: 'miệt mài' },
    ],
    correct: 'd',
    explanation: '"Miệt mài" và "mải mê" đều chỉ trạng thái chăm chú, say mê, tập trung hết sức vào một việc gì đó.',
  }),
  tntvMc({
    de: 6,
    cau: 3,
    prompt: '"Chú gà trống" thích hợp ghép với đáp án nào dưới đây để tạo thành câu nêu đặc điểm?',
    options: [
      { id: 'a', text: 'rất đẹp với bộ lông óng mượt' },
      { id: 'b', text: 'gáy vang nhắc mọi người thức dậy' },
      { id: 'c', text: 'đứng trên cây rơm trước nhà cất tiếng gáy' },
      { id: 'd', text: 'là đồng hồ báo thức của người nông dân' },
    ],
    correct: 'a',
    explanation: 'Ghép phương án A: "Chú gà trống rất đẹp với bộ lông óng mượt." là câu nêu đặc điểm (chứa tính từ "đẹp, óng mượt"). Phương án B, C là câu nêu hoạt động; phương án D là câu giới thiệu.',
  }),
  tntvMc({
    de: 6,
    cau: 4,
    prompt: 'Câu nào dưới đây là câu nêu đặc điểm?',
    options: [
      { id: 'a', text: 'Ông em đang tỉa lá cho cây mai trước sân nhà.' },
      { id: 'b', text: 'Những bông hoa móng rồng bụ bẫm, vàng tươi, thơm ngào ngạt.' },
      { id: 'c', text: 'Khu vườn của ông em là ngôi nhà của rất nhiều loài chim.' },
      { id: 'd', text: 'Em cùng ông tưới nước cho cây cối trong vườn vào mỗi buổi chiều.' },
    ],
    correct: 'b',
    explanation: 'Câu B nêu các đặc điểm về hình dáng, màu sắc, hương thơm của hoa móng rồng ("bụ bẫm, vàng tươi, thơm ngào ngạt"). Câu A, D là câu nêu hoạt động; câu C là câu giới thiệu.',
  }),
  tntvMc({
    de: 6,
    cau: 5,
    prompt: 'Nam nhìn thấy các em nhỏ giẫm lên luống hoa trong công viên nên muốn nhắc nhở. Trong tình huống này, Nam nên nói như thế nào?',
    imageUrl: '/assets/tntv-xa-4/d6_c5_cong_vien_hoa.jpg',
    imageCaption: 'Hình minh hoạ: Nam nhắc nhở các em nhỏ không giẫm lên luống hoa trong công viên',
    options: [
      { id: 'a', text: 'Các em đừng giẫm lên luống hoa trong công viên!' },
      { id: 'b', text: 'Các em đang chơi gì thế?' },
      { id: 'c', text: 'Các em có thấy hoa đẹp không?' },
      { id: 'd', text: 'Các em nên hái hoa, bẻ cành trong công viên.' },
    ],
    correct: 'a',
    explanation: 'Để nhắc nhở lịch sự, rõ ràng nhằm bảo vệ hoa nơi công cộng, Nam nên nói: "Các em đừng giẫm lên luống hoa trong công viên!".',
  }),
  tntvMc({
    de: 6,
    cau: 6,
    prompt: 'Đoạn văn dưới đây miêu tả vẻ đẹp của loài hoa nào?',
    contextPassage:
      'Hoa nở về mùa hạ, sắc hoa không sặc sỡ, chỉ một màu thanh bạch mà đủ làm tôn cái vẻ đẹp của hoa lên khác thường. Lúc hoa còn búp thì hình tròn mà nhọn, trông như ngòi bút lông viết đại tự của nhà nho ta. Kịp đến lúc nở thì hoa mới đẹp làm sao! Cánh hoa trăng trắng nằm trên tấm lá xanh xanh, trên một cái cọng mảnh mai trong làn nước biêng biếc, ánh phản chiếu tận đáy hồ, he hé nở vừa thấy một cái nhuỵ vàng lấm tấm.\n(Sưu tầm)',
    options: [
      { id: 'a', text: 'hoa nhài' },
      { id: 'b', text: 'hoa bưởi' },
      { id: 'c', text: 'hoa sen' },
      { id: 'd', text: 'hoa cau' },
    ],
    correct: 'c',
    explanation: 'Các chi tiết "nở về mùa hạ", "nằm trên tấm lá xanh xanh", "trong làn nước biêng biếc", "ánh phản chiếu tận đáy hồ", "nhuỵ vàng lấm tấm" miêu tả rõ nét vẻ đẹp của hoa sen.',
  }),
  tntvMc({
    de: 6,
    cau: 7,
    difficulty: 'van_dung',
    prompt: 'Đoạn thơ nào dưới đây có sử dụng biện pháp nhân hoá?',
    options: [
      {
        id: 'a',
        text: 'Ngoại ru cho cháu ngủ / Ngoại chăm cho cháu ăn / Ngoại kể chuyện cổ tích / Cuội già lên cung trăng. (Nguyễn Lãm Thắng)',
      },
      {
        id: 'b',
        text: 'Một bác chài lặng lẽ / Buông câu trong ráng chiều / Bỗng nhiên con cá nhỏ / Nhảy bên thuyền như trêu. (Theo Trần Đăng Khoa)',
      },
      {
        id: 'c',
        text: 'Tiếng gà trưa / Mang bao nhiêu hạnh phúc / Đêm cháu về nằm mơ / Giấc ngủ hồng sắc trứng. (Theo Xuân Quỳnh)',
      },
      {
        id: 'd',
        text: 'Ngàn sao vui làm việc / Mãi đến lúc hừng đông / Phe phẩy chiếc quạt hồng / Báo ngày lên, về nghỉ. (Theo Võ Quảng)',
      },
    ],
    correct: 'd',
    explanation: 'Đoạn thơ D nhân hoá "ngàn sao" với các hoạt động, cảm xúc như con người: "vui làm việc", "phe phẩy chiếc quạt hồng", "báo ngày lên, về nghỉ".',
  }),
  tntvMultiChoice({
    de: 6,
    cau: 8,
    difficulty: 'van_dung',
    prompt: 'Xác định câu tục ngữ nào dưới đây khuyên chúng ta phải biết ơn thầy, cô giáo (chọn Đúng với câu khuyên biết ơn thầy cô, Sai với câu còn lại):',
    trueLabel: 'Chọn (Đúng)',
    falseLabel: 'Không chọn',
    statements: [
      {
        id: 'a',
        label: 'A',
        text: 'Đi một ngày đàng, học một sàng khôn.',
        isTrue: false,
        explanation: 'Câu này nói về việc đi nhiều, trải nghiệm nhiều sẽ mở rộng hiểu biết.',
      },
      {
        id: 'b',
        label: 'B',
        text: 'Trọng thầy mới được làm thầy.',
        isTrue: true,
        explanation: 'Khuyên phải kính trọng, biết ơn thầy cô giáo.',
      },
      {
        id: 'c',
        label: 'C',
        text: 'Một chữ cũng là thầy, nửa chữ cũng là thầy.',
        isTrue: true,
        explanation: 'Khuyên trân trọng, biết ơn người đã dạy dỗ mình dù chỉ một chữ.',
      },
      {
        id: 'd',
        label: 'D',
        text: 'Người không học như ngọc không mài.',
        isTrue: false,
        explanation: 'Câu này khuyên con người cần chăm chỉ học tập, rèn luyện.',
      },
      {
        id: 'e',
        label: 'E',
        text: 'Tiên học lễ, hậu học văn.',
        isTrue: false,
        explanation: 'Câu này khuyên trước hết phải học lễ nghĩa, đạo đức rồi mới học kiến thức văn hoá.',
      },
    ],
  }),
  tntvMc({
    de: 6,
    cau: 9,
    prompt: 'Đáp án nào dưới đây gồm các từ chỉ tính cách?',
    options: [
      { id: 'a', text: 'mũm mĩm, gầy gò' },
      { id: 'b', text: 'xinh đẹp, đầy đặn' },
      { id: 'c', text: 'thân thiện, dịu dàng' },
      { id: 'd', text: 'trắng trẻo, mập mạp' },
    ],
    correct: 'c',
    explanation: '"Thân thiện, dịu dàng" là các từ chỉ tính cách. Các phương án A, B, D đều là từ miêu tả ngoại hình, vóc dáng.',
  }),
  tntvMultiChoice({
    de: 6,
    cau: 10,
    difficulty: 'nang_cao',
    prompt: 'Tiếng "thu" ghép với những tiếng nào dưới đây để tạo thành động từ? (Chọn Đúng với các tiếng tạo thành động từ, Sai với tiếng còn lại)',
    trueLabel: 'Tạo động từ',
    falseLabel: 'Không phải động từ',
    statements: [
      {
        id: 'a',
        label: 'A',
        text: 'thập (thu thập)',
        isTrue: true,
        explanation: '"Thu thập" là động từ (gom góp, tập hợp lại).',
      },
      {
        id: 'b',
        label: 'B',
        text: 'nghiệm (thu nghiệm)',
        isTrue: true,
        explanation: 'Theo đáp án bộ đề gốc, "thu nghiệm" (nghiệm thu, tiếp nhận kiểm tra) được xếp vào nhóm động từ.',
      },
      {
        id: 'c',
        label: 'C',
        text: 'tiếp (tiếp thu)',
        isTrue: true,
        explanation: '"Tiếp thu" là động từ (nhận lấy, lĩnh hội kiến thức, ý kiến).',
      },
      {
        id: 'd',
        label: 'D',
        text: 'lu (thu lu)',
        isTrue: false,
        explanation: '"Thu lu" là tính từ gợi tả dáng co tròn, thu mình lại gọn lỏn.',
      },
    ],
  }),
  tntvMc({
    de: 6,
    cau: 11,
    difficulty: 'van_dung',
    prompt: 'Tiếng “hữu” trong từ nào dưới đây khác nghĩa với tiếng "hữu" trong các từ còn lại?',
    options: [
      { id: 'a', text: 'hữu ích' },
      { id: 'b', text: 'bằng hữu' },
      { id: 'c', text: 'chiến hữu' },
      { id: 'd', text: 'giao hữu' },
    ],
    correct: 'a',
    explanation: 'Trong "hữu ích", tiếng "hữu" có nghĩa là "có" (có ích). Còn trong "bằng hữu, chiến hữu, giao hữu", tiếng "hữu" đều có nghĩa là "bạn bè".',
  }),
  tntvMc({
    de: 6,
    cau: 12,
    prompt: 'Đáp án nào dưới đây là thành ngữ?',
    options: [
      { id: 'a', text: 'Quang minh chính đại' },
      { id: 'b', text: 'Quang minh chính trực' },
      { id: 'c', text: 'Quang vinh chính đại' },
      { id: 'd', text: 'Quang minh chính kiến' },
    ],
    correct: 'a',
    explanation: '"Quang minh chính đại" là thành ngữ chuẩn, chỉ thái độ, việc làm rõ ràng, ngay thẳng, đàng hoàng, không mờ ám.',
  }),
  tntvMc({
    de: 6,
    cau: 13,
    prompt: 'Thành ngữ, tục ngữ nào dưới đây có thể thay thế cho phần in đậm trong câu văn sau?',
    contextPassage:
      'Bạn Nam là một học sinh **thông minh, sáng dạ, chỉ cần học qua đã hiểu được vấn đề một cách sâu sắc**.',
    options: [
      { id: 'a', text: 'Sức dài vai rộng' },
      { id: 'b', text: 'Văn ôn võ luyện' },
      { id: 'c', text: 'Tài cao đức trọng' },
      { id: 'd', text: 'Học một biết mười' },
    ],
    correct: 'd',
    explanation: '"Học một biết mười" dùng để khen người rất thông minh, sáng dạ, học một điều đã suy ra và hiểu sâu rộng nhiều điều.',
  }),
  tntvMc({
    de: 6,
    cau: 14,
    difficulty: 'van_dung',
    prompt: 'Câu văn nào sử dụng biện pháp so sánh và nhân hoá miêu tả đúng hình ảnh sau?',
    imageUrl: '/assets/tntv-xa-4/d6_c14_hoa_anh_dao.jpg',
    imageCaption: 'Hình minh hoạ: Hoa anh đào nở hồng rực hai bên con kênh nhỏ vào mùa xuân',
    options: [
      {
        id: 'a',
        text: 'Những cánh anh đào mỏng manh như cánh bướm, theo gió rụng xuống thành một tấm thảm hồng dưới mặt đất.',
      },
      {
        id: 'b',
        text: 'Những cây anh đào như một mái vòm xanh tươi che mát cả con kênh nhỏ.',
      },
      {
        id: 'c',
        text: 'Mùa xuân sang, những cây anh đào mặc áo mới, trông xa như những cụm mây bông hồng thắm.',
      },
      {
        id: 'd',
        text: 'Con kênh trong vắt, mang theo những cánh hoa anh đào rụng chảy đi khắp chốn.',
      },
    ],
    correct: 'c',
    explanation: 'Câu C vừa có nhân hoá ("những cây anh đào mặc áo mới") vừa có so sánh ("trông xa như những cụm mây bông hồng thắm") và miêu tả sát bức tranh.',
  }),
  tntvMultiChoice({
    de: 6,
    cau: 15,
    difficulty: 'nang_cao',
    prompt: 'Đọc đoạn văn dưới đây và xác định các nhận định Đúng hoặc Sai:',
    contextPassage:
      '(1) Thủy chợt nhận ra mùa xuân khi cô mở hai cánh cửa sổ nhìn ra bên ngoài. (2) Trước mắt Thủy, cảnh sắc hiện ra thật **huy hoàng**. (3) Lớp cỏ non đã **lác đác** phủ lên từng mảng trên những quả đồi chạy tít tắp đến cuối tầm mắt. (4) Những con đường mòn cũng trở nên **mềm mại** lượn khúc, lúc ẩn lúc hiện trông nhẹ như những chiếc khăn voan bay lơ lửng trong gió. (5) Xa hơn một ít, dãy núi đá vôi bỗng nhiên trầm ngâm, **sừng sững** uy nghi hơn mọi ngày.\n(Theo Văn Thảo)',
    statements: [
      {
        id: 'a',
        label: 'A',
        text: 'Câu số (5) có sử dụng biện pháp nhân hoá.',
        isTrue: true,
        explanation: 'Câu (5) nhân hoá dãy núi đá vôi: "bỗng nhiên trầm ngâm, sừng sững uy nghi".',
      },
      {
        id: 'b',
        label: 'B',
        text: 'Tất cả các từ in đậm là động từ.',
        isTrue: false,
        explanation: 'Các từ in đậm (huy hoàng, lác đác, mềm mại, sừng sững) đều là tính từ, không phải động từ.',
      },
      {
        id: 'c',
        label: 'C',
        text: 'Câu số (2) và (5) là câu nêu hoạt động.',
        isTrue: false,
        explanation: 'Câu (2) và câu (5) là câu nêu đặc điểm (cảnh sắc thật huy hoàng; dãy núi đá vôi trầm ngâm, sừng sững uy nghi).',
      },
      {
        id: 'd',
        label: 'D',
        text: 'Đoạn văn trên có 1 câu sử dụng biện pháp so sánh.',
        isTrue: true,
        explanation: 'Chỉ có câu (4) sử dụng so sánh ("nhẹ như những chiếc khăn voan bay lơ lửng trong gió").',
      },
      {
        id: 'e',
        label: 'E',
        text: 'Tất cả các từ in đậm là tính từ.',
        isTrue: true,
        explanation: 'Cả 4 từ in đậm ("huy hoàng, lác đác, mềm mại, sừng sững") đều là tính từ.',
      },
    ],
  }),
  tntvFill({
    de: 6,
    cau: 16,
    prompt: 'Chọn từ thích hợp trong ngoặc để điền vào chỗ trống sau:',
    contextPassage:
      '(đã, sẽ, đang)\nEm (1)..... hoàn thành xong bài tập về nhà từ tối hôm qua.\nChúng em (2)..... đi tham quan Văn Miếu - Quốc Tử Giám vào cuối tuần sau.\nChúng em (3)..... tập văn nghệ thì cô giáo đến.',
    expression: 'Điền đã, sẽ, đang vào 3 chỗ trống',
    steps: [
      { label: 'Chỗ trống (1) — "... hoàn thành ... từ tối hôm qua"', placeholder: 'đã / sẽ / đang', accepted: ['đã'], display: 'đã' },
      { label: 'Chỗ trống (2) — "... đi tham quan ... cuối tuần sau"', placeholder: 'đã / sẽ / đang', accepted: ['sẽ'], display: 'sẽ' },
      { label: 'Chỗ trống (3) — "... tập văn nghệ thì cô giáo đến"', placeholder: 'đã / sẽ / đang', accepted: ['đang'], display: 'đang' },
    ],
    explanation: '"Tối hôm qua" (quá khứ) dùng "đã"; "cuối tuần sau" (tương lai) dùng "sẽ"; hoạt động diễn ra đúng lúc cô giáo đến (hiện tại tiếp diễn) dùng "đang".',
  }),
  tntvFill({
    de: 6,
    cau: 17,
    difficulty: 'van_dung',
    prompt: 'Điền dấu câu thích hợp (, / - / ?) vào đoạn hội thoại sau:',
    contextPassage:
      'Hôm nay(1)..... khi đi học về, Lan nhìn thấy lời nhắn của mẹ rằng sẽ phải về muộn. Thấy thế, Lan liền bàn với em Hoa:\n' +
      '(2)..... Hôm nay chúng ta nấu cơm giúp bố mẹ đi!\n' +
      'Em Hoa đáp:\n' +
      '- Vâng ạ! Chúng mình sẽ nấu những món gì thế chị(3).....\n' +
      'Lan trả lời:\n' +
      '- Rau muống luộc, trứng chiên và đậu xốt cà chua.\n' +
      'Em Hoa nhanh nhảu nói:\n' +
      '- Thế em sẽ giúp chị nhặt rau ạ.\n' +
      'Khi bố mẹ đi làm về thấy mâm cơm tươm tất của hai chị em thì vui lắm, khen hai em rất ngoan, đã biết giúp đỡ bố mẹ.',
    expression: 'Điền dấu phẩy (,), gạch đầu dòng (-) và dấu hỏi (?)',
    steps: [
      { label: 'Dấu câu (1) — sau "Hôm nay"', placeholder: ', hoặc - hoặc ?', accepted: [','], display: ',' },
      { label: 'Dấu câu (2) — đầu lời nói của Lan', placeholder: ', hoặc - hoặc ?', accepted: ['-', '–'], display: '-' },
      { label: 'Dấu câu (3) — cuối câu hỏi của Hoa', placeholder: ', hoặc - hoặc ?', accepted: ['?'], display: '?' },
    ],
    explanation: 'Dấu phẩy (,) ngăn cách trạng ngữ "Hôm nay"; dấu gạch ngang (-) đánh dấu lời nói trực tiếp của nhân vật Lan; dấu chấm hỏi (?) kết thúc câu hỏi của em Hoa.',
  }),
  tntvFill({
    de: 6,
    cau: 18,
    prompt: 'Chọn các từ thích hợp trong ngoặc điền vào chỗ trống sau:',
    contextPassage:
      '(công lao, công bằng)\nTừ (1)..... có nghĩa là "theo đúng lẽ phải, không thiên vị".\nTừ (2)..... có nghĩa là "công đóng góp cho việc chung, sự nghiệp chung".',
    expression: 'Điền công bằng, công lao',
    steps: [
      { label: 'Chỗ trống (1) — "theo đúng lẽ phải, không thiên vị"', placeholder: 'Nhập từ...', accepted: ['công bằng'], display: 'công bằng' },
      { label: 'Chỗ trống (2) — "công đóng góp cho việc chung..."', placeholder: 'Nhập từ...', accepted: ['công lao'], display: 'công lao' },
    ],
    explanation: '"Công bằng" là theo đúng lẽ phải, không thiên vị; "công lao" là công sức đóng góp cho việc chung, sự nghiệp chung.',
  }),
  tntvMc({
    de: 6,
    cau: 19,
    prompt: 'Những câu tục ngữ nào sau đây nói về tình yêu thương?',
    contextPassage:
      '(1) Lá lành đùm lá rách.\n(2) Một con ngựa đau cả tàu bỏ cỏ.\n(3) Giấy rách phải giữ lấy lề.\n(4) Một kho vàng không bằng một nang chữ.',
    options: [
      { id: 'a', text: '(2), (3)' },
      { id: 'b', text: '(2), (4)' },
      { id: 'c', text: '(1), (2)' },
      { id: 'd', text: '(3), (4)' },
    ],
    correct: 'c',
    explanation: 'Câu (1) "Lá lành đùm lá rách" và câu (2) "Một con ngựa đau cả tàu bỏ cỏ" đều nói về tình yêu thương, đùm bọc, chia sẻ với nhau. Câu (3) nói về phẩm giá, câu (4) đề cao tri thức.',
  }),
  tntvFill({
    de: 6,
    cau: 20,
    difficulty: 'van_dung',
    prompt: 'Sắp xếp các chữ cái trong hình sau thành từ có nghĩa:',
    imageUrl: '/assets/tntv-xa-4/o_chu_ton_trong.jpg',
    imageCaption: 'Các ô chữ cần ghép: r, ọ, n, t, ô, t, g, n',
    contextPassage: 'Đáp án: từ (1).....',
    expression: 'Ghép 8 chữ cái: r, ọ, n, t, ô, t, g, n',
    steps: [
      { label: 'Từ ghép được', placeholder: 'Nhập từ gồm 2 tiếng...', accepted: ['tôn trọng'], display: 'tôn trọng' },
    ],
    explanation: 'Sắp xếp các chữ cái "r, ọ, n, t, ô, t, g, n" ta được từ "tôn trọng".',
  }),
  tntvFill({
    de: 6,
    cau: 21,
    difficulty: 'van_dung',
    prompt: 'Điền số thích hợp vào chỗ trống:',
    contextPassage: 'Từ các tiếng "bộ, hoàng, đường, phận" có thể ghép được tất cả (1)..... từ.',
    expression: 'Đếm số từ có nghĩa ghép được',
    steps: [
      { label: 'Số từ ghép được', placeholder: 'Nhập số...', accepted: ['3'], display: '3' },
    ],
    explanation: 'Từ 4 tiếng "bộ, hoàng, đường, phận" có thể ghép được 3 từ có nghĩa: "bộ phận", "đường bộ" và "đường hoàng".',
  }),
  tntvFill({
    de: 6,
    cau: 22,
    prompt: 'Tìm từ viết sai chính tả trong đoạn thơ sau và sửa lại cho đúng:',
    contextPassage:
      'Hà Nội có nhiều hoa\nBó từng trùm cẩn thận\nMấy chú vào mua hoa\nTươi cười ra mặt trận.\n(Theo Trần Đăng Khoa)\nTừ viết sai chính tả trong đoạn thơ trên là từ (1)....., sửa lại là (2).....',
    expression: 'Tìm và sửa lỗi chính tả ch/tr',
    steps: [
      { label: 'Từ viết sai chính tả', placeholder: 'Nhập từ sai...', accepted: ['trùm'], display: 'trùm' },
      { label: 'Sửa lại cho đúng', placeholder: 'Nhập từ đúng...', accepted: ['chùm'], display: 'chùm' },
    ],
    explanation: 'Bó hoa từng bó, từng chùm phải viết là "chùm" (bó từng chùm cẩn thận), không viết "trùm".',
  }),
  tntvFill({
    de: 6,
    cau: 23,
    prompt: 'Điền cặp từ có nghĩa trái ngược để hoàn thành câu ca dao sau:',
    contextPassage: 'Dù ai đi (1)..... về (2).....\nNhớ ngày Giỗ Tổ mùng Mười tháng Ba.',
    expression: 'Điền cặp từ trái nghĩa',
    steps: [
      { label: 'Chỗ trống (1) — "đi ..."', placeholder: 'Nhập 1 tiếng...', accepted: ['ngược'], display: 'ngược' },
      { label: 'Chỗ trống (2) — "về ..."', placeholder: 'Nhập 1 tiếng...', accepted: ['xuôi'], display: 'xuôi' },
    ],
    explanation: 'Câu ca dao quen thuộc: "Dù ai đi ngược về xuôi / Nhớ ngày Giỗ Tổ mùng Mười tháng Ba." với cặp từ trái nghĩa "ngược – xuôi".',
  }),
  tntvFill({
    de: 6,
    cau: 24,
    difficulty: 'van_dung',
    prompt: 'Giải câu đố sau:',
    contextPassage:
      'Để nguyên nước chấm thơm ngon\nThêm sắc ra trận oai phong đứng đầu.\nTừ thêm sắc là từ gì?\nĐáp án: từ (1).....',
    expression: 'Tìm từ thêm dấu sắc',
    steps: [
      { label: 'Từ thêm dấu sắc', placeholder: 'Nhập 1 tiếng...', accepted: ['tướng'], display: 'tướng' },
    ],
    explanation: 'Để nguyên là "tương" (một loại nước chấm thơm ngon); thêm dấu sắc thành "tướng" (vị chỉ huy oai phong ra trận đứng đầu).',
  }),
  tntvMatch({
    de: 6,
    cau: 25,
    prompt: 'Đọc đoạn văn sau và nối hai vế với nhau để tạo thành câu văn thích hợp:',
    contextPassage:
      'Những búp sen bắt đầu nở theo tiếng gọi của mùa hạ. Những lá sen xanh thẫm, xoè ra như những chiếc nón che rợp cả mặt nước. Những đường gân nối nhau, đẩy nhau lan toả ra mặt lá. Thân sen vươn cao làm bệ đỡ cho phần tinh hoa nhất của nó. Bông sen kiêu hãnh, vươn mình lên đón ánh mặt trời. Buổi sớm mùa hạ, những cánh sen trong hình hài những giọt nước khổng lồ từ từ hé mở để hứng lấy ánh nắng bình minh. Dần dần, nhuỵ hoa e lệ lộ ra, hoà mình với nắng mới bằng màu vàng tươi của mình.\n(Theo Hương Đoàn)',
    leftColumnTitle: 'Bộ phận của cây sen',
    rightColumnTitle: 'Đặc điểm miêu tả',
    pairs: [
      { id: 'p1', left: 'Nhuỵ sen', right: 'vàng tươi, hoà mình với nắng mới.' },
      { id: 'p2', left: 'Lá sen', right: 'xanh thẫm, xoè ra như những chiếc nón che rợp mặt nước.' },
      { id: 'p3', left: 'Cánh sen', right: 'như những giọt nước khổng lồ.' },
    ],
    rightOrder: ['p2', 'p3', 'p1'],
    explanation:
      'Đối chiếu đoạn văn: Nhuỵ sen – vàng tươi, hoà mình với nắng mới; Lá sen – xanh thẫm, xoè ra như những chiếc nón che rợp mặt nước; Cánh sen – như những giọt nước khổng lồ.',
  }),
  tntvClassify({
    de: 6,
    cau: 26,
    difficulty: 'van_dung',
    prompt: 'Hãy xếp các từ sau vào nhóm thích hợp:',
    instruction:
      'Xếp từng từ vào đúng nhóm Danh từ, Động từ, Tính từ; những từ nối không thuộc 3 từ loại trên xếp vào nhóm "Không thuộc 3 nhóm trên".',
    items: [
      { id: 'i1', label: 'mới mẻ' },
      { id: 'i2', label: 'đồng hồ' },
      { id: 'i3', label: 'cẩn thận' },
      { id: 'i4', label: 'tuy nhiên' },
      { id: 'i5', label: 'ngoài ra' },
      { id: 'i6', label: 'giữ gìn' },
      { id: 'i7', label: 'từ điển' },
      { id: 'i8', label: 'vì vậy' },
      { id: 'i9', label: 'sử dụng' },
      { id: 'i10', label: 'sách vở' },
      { id: 'i11', label: 'cũ kĩ' },
      { id: 'i12', label: 'bảo quản' },
    ],
    zones: [
      { id: 'z_dt', label: 'Danh từ', acceptedItemIds: ['i2', 'i7', 'i10'] },
      { id: 'z_dongt', label: 'Động từ', acceptedItemIds: ['i6', 'i9', 'i12'] },
      { id: 'z_tt', label: 'Tính từ', acceptedItemIds: ['i1', 'i3', 'i11'] },
      { id: 'z_khac', label: 'Không thuộc 3 nhóm trên', acceptedItemIds: ['i4', 'i5', 'i8'] },
    ],
    explanation:
      'Danh từ: sách vở, đồng hồ, từ điển. Động từ: giữ gìn, sử dụng, bảo quản. Tính từ: mới mẻ, cẩn thận, cũ kĩ. Các từ "tuy nhiên, ngoài ra, vì vậy" là quan hệ từ/từ nối nên không thuộc 3 nhóm trên.',
  }),
  tntvClassify({
    de: 6,
    cau: 27,
    difficulty: 'van_dung',
    prompt: 'Hãy xếp các cặp từ sau vào nhóm thích hợp:',
    items: [
      { id: 'p1', label: 'nhẫn nại - bao dung' },
      { id: 'p2', label: 'thanh cao - trong lành' },
      { id: 'p3', label: 'mảnh mai - mạnh mẽ' },
      { id: 'p4', label: 'chính trực - thẳng thắn' },
      { id: 'p5', label: 'nhanh nhẹn - hoạt bát' },
      { id: 'p6', label: 'kiêu căng - khiêm tốn' },
      { id: 'p7', label: 'can đảm - hèn nhát' },
      { id: 'p8', label: 'tiết kiệm - hoang phí' },
      { id: 'p9', label: 'lạc quan - yêu đời' },
    ],
    zones: [
      {
        id: 'z_trai',
        label: 'Cặp từ có nghĩa trái ngược nhau',
        acceptedItemIds: ['p3', 'p6', 'p7', 'p8'],
      },
      {
        id: 'z_giong',
        label: 'Cặp từ có nghĩa giống nhau (gần nghĩa)',
        acceptedItemIds: ['p1', 'p2', 'p4', 'p5', 'p9'],
      },
    ],
    explanation:
      'Trái ngược nhau: mảnh mai – mạnh mẽ, kiêu căng – khiêm tốn, can đảm – hèn nhát, tiết kiệm – hoang phí. Giống/gần nghĩa nhau (theo đáp án gốc): nhẫn nại – bao dung, thanh cao – trong lành, chính trực – thẳng thắn, nhanh nhẹn – hoạt bát, lạc quan – yêu đời.',
  }),
  tntvOrder({
    de: 6,
    cau: 28,
    prompt: 'Sắp xếp các tiếng sau thành một câu văn hoàn chỉnh:',
    words: ['em', 'hoạt', 'gia', 'trồng', 'động', 'tham', 'cây.', 'Chúng'],
    correctSentence: 'Chúng em tham gia hoạt động trồng cây.',
    explanation: 'Ghép đúng trật tự tiếng tạo thành câu hoàn chỉnh: "Chúng em tham gia hoạt động trồng cây."',
  }),
  tntvOrder({
    de: 6,
    cau: 29,
    difficulty: 'van_dung',
    prompt: 'Sắp xếp các câu sau thành một đoạn văn hoàn chỉnh:',
    words: [
      'Rồi gấc thi nhau ra quả, treo lủng lẳng xuống giàn như những quả chanh non phủ đầy gai.',
      'Hoa gấc toả ra mùi thơm nhẹ nhàng thu hút hàng đàn ong vo ve.',
      'Ong bướm thi nhau bay lượn rộn ràng, ngôi nhà xanh cũng có thêm những thanh âm vui nhộn.',
      'Khi dây gấc leo khắp giàn thì cũng là lúc gấc bắt đầu ra hoa.',
    ],
    correctSentence:
      'Khi dây gấc leo khắp giàn thì cũng là lúc gấc bắt đầu ra hoa. Hoa gấc toả ra mùi thơm nhẹ nhàng thu hút hàng đàn ong vo ve. Rồi gấc thi nhau ra quả, treo lủng lẳng xuống giàn như những quả chanh non phủ đầy gai. Ong bướm thi nhau bay lượn rộn ràng, ngôi nhà xanh cũng có thêm những thanh âm vui nhộn.',
    explanation:
      'Trình tự phát triển tự nhiên của giàn gấc: dây gấc leo khắp giàn bắt đầu ra hoa → hoa toả hương thơm thu hút ong → gấc thi nhau ra quả → ong bướm bay lượn rộn ràng tạo thanh âm vui nhộn.',
  }),
  tntvFill({
    de: 6,
    cau: 30,
    prompt: 'Chọn từ thích hợp trong ngoặc điền vào chỗ trống để hoàn thành đoạn văn miêu tả hình ảnh sau:',
    imageUrl: '/assets/tntv-xa-4/d6_c30_ho_ba_be.jpg',
    imageCaption: 'Hình minh hoạ: Cảnh hồ Ba Bể rộng mênh mông, nước trong lành, núi đá vôi bao quanh',
    contextPassage:
      '(trong lành, mênh mông)\nHồ Ba Bể rộng (1)....., nước bốn mùa (2)...... Bao quanh hồ là những dãy núi đá vôi như bức tường thành.',
    expression: 'Chọn từ trong (trong lành, mênh mông)',
    steps: [
      { label: 'Chỗ trống (1) — "Hồ Ba Bể rộng ..."', placeholder: 'Nhập từ...', accepted: ['mênh mông'], display: 'mênh mông' },
      { label: 'Chỗ trống (2) — "nước bốn mùa ..."', placeholder: 'Nhập từ...', accepted: ['trong lành'], display: 'trong lành' },
    ],
    explanation: 'Đoạn văn hoàn chỉnh: "Hồ Ba Bể rộng mênh mông, nước bốn mùa trong lành. Bao quanh hồ là những dãy núi đá vôi như bức tường thành."',
  }),
];
