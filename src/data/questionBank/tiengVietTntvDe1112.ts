import { Question } from '../../types/curriculum';
import {
  tntvClassify,
  tntvFill,
  tntvMatch,
  tntvMc,
  tntvOrder,
} from './tiengVietTntvHelpers';

export const TIENG_VIET_TNTV_DE1112_QUESTIONS: Question[] = [
  // =========================================================================
  // ĐỀ SỐ 11 (30 câu)
  // =========================================================================
  tntvMc({
    de: 11,
    cau: 1,
    prompt: 'Từ nào dưới đây có nghĩa giống với từ "nguy nga"?',
    options: [
      { id: 'a', text: 'rạng rỡ' },
      { id: 'b', text: 'phong phú' },
      { id: 'c', text: 'đa dạng' },
      { id: 'd', text: 'tráng lệ' },
    ],
    correct: 'd',
    explanation: '"Nguy nga" và "tráng lệ" đều miêu tả công trình kiến trúc to lớn, lộng lẫy và bề thế.',
  }),
  tntvMc({
    de: 11,
    cau: 2,
    prompt: 'Từ ngữ nào dưới đây viết đúng chính tả?',
    options: [
      { id: 'a', text: 'gọn ghẽ' },
      { id: 'b', text: 'ghế ghỗ' },
      { id: 'c', text: 'gần ghũi' },
      { id: 'd', text: 'gượng ghạo' },
    ],
    correct: 'a',
    explanation: '"Gọn ghẽ" viết đúng quy tắc g/gh (gh đứng trước e, ê, i; g đứng trước a, o, ô, u...). Các từ sai đúng phải là: ghế gỗ, gần gũi, gượng gạo.',
  }),
  tntvMc({
    de: 11,
    cau: 3,
    difficulty: 'van_dung',
    prompt: 'Bức tranh nào dưới đây có thể dùng để minh hoạ cho khổ thơ sau?',
    contextPassage:
      'Thăm thẳm bầu trời\nBồng bềnh mây trắng\nCánh chim chở nắng\nBay vào mùa xuân.\n(Nguyễn Trọng Hoàn)',
    options: [
      { id: 'a', text: 'Tranh A', imageUrl: '/assets/tntv-xa-4/d11_c3_a_tha_dieu.jpg' },
      { id: 'b', text: 'Tranh B', imageUrl: '/assets/tntv-xa-4/d11_c3_b_chim_cho_nang.jpg' },
      { id: 'c', text: 'Tranh C', imageUrl: '/assets/tntv-xa-4/d11_c3_c_hoang_hon_chim.jpg' },
    ],
    correct: 'b',
    explanation: 'Bức tranh B vẽ bầu trời xanh thăm thẳm, mây trắng bồng bềnh, nắng rạng rỡ và đàn chim sải cánh bay cao đón mùa xuân.',
  }),
  tntvMc({
    de: 11,
    cau: 4,
    prompt: 'Nam đang dạo chơi thì thấy có các bạn học sinh cùng nhau nhặt rác trên bãi biển nên cũng muốn tham gia. Trong trường hợp này, Nam nên nói như thế nào?',
    options: [
      { id: 'a', text: 'Các bạn có biết cách phân loại rác không?' },
      { id: 'b', text: 'Các bạn đang làm gì thế?' },
      { id: 'c', text: 'Chúng mình cùng nhặt rác nhé!' },
      { id: 'd', text: 'Các bạn đi nhặt rác để làm gì?' },
    ],
    correct: 'c',
    explanation: 'Để bày tỏ mong muốn tham gia cùng các bạn một cách thân thiện, nhiệt tình, Nam nên nói: "Chúng mình cùng nhặt rác nhé!".',
  }),
  tntvMc({
    de: 11,
    cau: 5,
    difficulty: 'van_dung',
    prompt: 'Sự vật trong khổ thơ dưới đây được nhân hoá bằng cách nào?',
    contextPassage:
      'Nắng chạy nhanh lắm nhé\nChẳng ai đuổi kịp đâu\nThoắt đã về vườn rau\nSoi cho ông nhặt cỏ\nRồi xuyên qua cửa sổ\nNắng giúp bà xâu kim.\n(Mai Văn Hai)',
    options: [
      { id: 'a', text: 'Trò chuyện với vật như với người' },
      { id: 'b', text: 'Dùng từ ngữ chỉ hoạt động, đặc điểm của người để tả vật' },
      { id: 'c', text: 'Gọi vật bằng những từ ngữ chỉ người' },
    ],
    correct: 'b',
    explanation: 'Tác giả dùng các từ ngữ chỉ hoạt động của người ("chạy nhanh", "về vườn rau", "giúp bà xâu kim") để miêu tả nắng.',
  }),
  tntvMc({
    de: 11,
    cau: 6,
    prompt: 'Câu nào dưới đây là câu nêu hoạt động?',
    options: [
      { id: 'a', text: 'Nét chữ của bạn Hoa rất đẹp, ngay ngắn.' },
      { id: 'b', text: 'Chúng em phấn đấu học tập để đạt thành tích tốt.' },
      { id: 'c', text: 'Cô Hà là giáo viên chủ nhiệm lớp em.' },
      { id: 'd', text: 'Sân trường em rất đông vui, nhộn nhịp vào giờ ra chơi.' },
    ],
    correct: 'b',
    explanation: 'Câu B nêu hoạt động "phấn đấu học tập". Câu A và D là câu nêu đặc điểm; câu C là câu giới thiệu.',
  }),
  tntvMc({
    de: 11,
    cau: 7,
    difficulty: 'van_dung',
    prompt: 'Câu thơ nào dưới đây có sử dụng biện pháp so sánh?',
    options: [
      {
        id: 'a',
        text: 'Cánh đồng thơm ngát hương bay / Những chùm hoa nắng nở đầy quê thương. (Nguyễn Lãm Thắng)',
      },
      {
        id: 'b',
        text: 'Ngày xuân mơ nở trắng rừng / Nhớ người đan nón chuốt từng sợi giang. (Tố Hữu)',
      },
      {
        id: 'c',
        text: 'Làng quê lúa gặt xong rồi / Mây hong trên gốc rạ phơi trắng đồng. (Trần Đăng Khoa)',
      },
      {
        id: 'd',
        text: 'Ngọn đèn sáng giữa trời khuya / Như ngôi sao nhỏ gọi về niềm vui. (Phan Thị Thanh Nhàn)',
      },
    ],
    correct: 'd',
    explanation: 'Câu thơ D sử dụng biện pháp so sánh với từ "như": ngọn đèn sáng giữa trời khuya được so sánh "như ngôi sao nhỏ".',
  }),
  tntvMc({
    de: 11,
    cau: 8,
    prompt: 'Tiếng "ngoại" ghép với tiếng nào dưới đây để tạo thành động từ?',
    options: [
      { id: 'a', text: 'quốc' },
      { id: 'b', text: 'xuất' },
      { id: 'c', text: 'hình' },
      { id: 'd', text: 'bà' },
    ],
    correct: 'b',
    explanation: '"Xuất ngoại" (đi ra nước ngoài) là động từ. Còn "ngoại quốc, ngoại hình, bà ngoại" đều là danh từ.',
  }),
  tntvMc({
    de: 11,
    cau: 9,
    difficulty: 'van_dung',
    prompt: 'Câu văn nào dưới đây sử dụng biện pháp nhân hoá miêu tả đúng bức tranh sau?',
    imageUrl: '/assets/tntv-xa-4/d11_c9_dong_song_uon_luon.jpg',
    imageCaption: 'Hình minh hoạ: Dòng sông uốn lượn chảy quanh xóm làng yên bình',
    options: [
      { id: 'a', text: 'Dòng sông hiền hoà uốn lượn chảy quanh xóm làng.' },
      { id: 'b', text: 'Dòng sông tựa như một chiếc khăn màu ngọc thạch.' },
      { id: 'c', text: 'Dòng sông như một tấm lụa xanh biếc chảy quanh xóm làng.' },
      { id: 'd', text: 'Dòng sông xanh biếc chảy quanh ngôi làng.' },
    ],
    correct: 'a',
    explanation: 'Câu A nhân hoá dòng sông bằng tính từ chỉ tính nết của con người ("hiền hoà"). Câu B và C dùng so sánh; câu D tả thực.',
  }),
  tntvMc({
    de: 11,
    cau: 10,
    prompt: 'Từ nào dưới đây có nghĩa giống với từ "rạng đông"?',
    options: [
      { id: 'a', text: 'bình minh' },
      { id: 'b', text: 'phương hướng' },
      { id: 'c', text: 'hoàng hôn' },
      { id: 'd', text: 'rực rỡ' },
    ],
    correct: 'a',
    explanation: '"Bình minh" và "rạng đông" đều chỉ buổi sáng sớm khi mặt trời vừa ló rạng.',
  }),
  tntvMc({
    de: 11,
    cau: 11,
    prompt: 'Thành ngữ, tục ngữ nào dưới đây nói về sự vất vả của người nông dân?',
    options: [
      { id: 'a', text: 'Buôn may bán đắt' },
      { id: 'b', text: 'Một nắng hai sương' },
      { id: 'c', text: 'Uống nước nhớ nguồn' },
      { id: 'd', text: 'Rừng vàng biển bạc' },
    ],
    correct: 'b',
    explanation: '"Một nắng hai sương" diễn tả nỗi vất vả, cần cù dãi dầu sớm khuya ngoài đồng ruộng của người nông dân.',
  }),
  tntvMc({
    de: 11,
    cau: 12,
    difficulty: 'van_dung',
    prompt: 'Câu văn nào dưới đây sử dụng biện pháp so sánh và nhân hoá miêu tả đúng hình ảnh sau?',
    imageUrl: '/assets/tntv-xa-4/d11_c12_chu_nai_thac.jpg',
    imageCaption: 'Hình minh hoạ: Chú nai nhỏ đứng uống nước bên dòng thác trắng xoá',
    options: [
      { id: 'a', text: 'Bên dòng thác trắng xoá như dải lụa, chú nai nhỏ thảnh thơi uống nước.' },
      { id: 'b', text: 'Tiếng suối chảy róc rách như một bản nhạc muôn điệu.' },
      { id: 'c', text: 'Dòng thác hung dữ trút nước từ trên cao xuống.' },
      { id: 'd', text: 'Cặp sừng của con nai như một nhánh cây khô.' },
    ],
    correct: 'a',
    explanation: 'Câu A vừa có so sánh ("dòng thác trắng xoá như dải lụa") vừa có nhân hoá ("chú nai nhỏ thảnh thơi uống nước") và miêu tả sát hình ảnh.',
  }),
  tntvMc({
    de: 11,
    cau: 13,
    prompt: 'Thành ngữ, tục ngữ nào dưới đây có thể thay thế cho đoạn in đậm trong câu văn sau?',
    contextPassage:
      'Trước khi anh đi, cụ già đến thăm và chúc anh lên đường **mạnh khoẻ, bình an, vượt qua được mọi gian lao, trở ngại**.',
    options: [
      { id: 'a', text: 'Tài cao học rộng' },
      { id: 'b', text: 'Học một biết mười' },
      { id: 'c', text: 'Buôn may bán đắt' },
      { id: 'd', text: 'Chân cứng đá mềm' },
    ],
    correct: 'd',
    explanation: 'Thành ngữ "Chân cứng đá mềm" dùng để chúc người đi xa luôn khoẻ mạnh, vững bước vượt qua mọi khó khăn, thử thách.',
  }),
  tntvMc({
    de: 11,
    cau: 14,
    prompt: 'Đáp án nào dưới đây thích hợp điền vào chỗ trống để tạo thành câu có biện pháp so sánh?',
    imageUrl: '/assets/tntv-xa-4/d11_c14_dam_may_trang.jpg',
    imageCaption: 'Hình minh hoạ: Những đám mây trắng xốp bồng bềnh trên nền trời xanh',
    contextPassage: 'Những đám mây trắng xốp như […]',
    options: [
      { id: 'a', text: 'dải lụa mềm mại' },
      { id: 'b', text: 'những tia nắng vàng ươm' },
      { id: 'c', text: 'đàn cừu dạo chơi trên bầu trời' },
      { id: 'd', text: 'bông hoa rực rỡ sắc màu' },
    ],
    correct: 'c',
    explanation: 'Những đám mây trắng xốp bồng bềnh trên nền trời xanh gợi liên tưởng sinh động đến "đàn cừu dạo chơi trên bầu trời".',
  }),
  tntvMc({
    de: 11,
    cau: 15,
    difficulty: 'van_dung',
    prompt: 'Đọc đoạn văn dưới đây và chọn đáp án đúng.',
    contextPassage:
      '(1) Năm lên bảy tuổi, bố tặng tôi một chiếc chuông gió. (2) Những quả chuông sứ ngời lên lớp men bóng với hoa văn **ngộ nghĩnh**, vui tươi. (3) Bố lắc nhẹ cho tôi nghe. (4) Tiếng chuông gió lanh canh, **trong trẻo** như giọng cười. (5) Tôi ngẩn ngơ trước vẻ yểu điệu của những quả chuông nhỏ xinh **đung đưa** trên những sợi dây cước mảnh mai. (6) Nó có gì thật trong sáng và cũng rất mộng mơ.\n(Theo Đan Thi)',
    options: [
      { id: 'a', text: 'Câu (1) và (4) là câu nêu hoạt động.' },
      { id: 'b', text: 'Tất cả các từ in đậm là động từ.' },
      { id: 'c', text: 'Đoạn văn có một câu sử dụng biện pháp so sánh.' },
      { id: 'd', text: 'Tất cả các từ in đậm là tính từ.' },
    ],
    correct: 'c',
    explanation:
      'Đoạn văn chỉ có 1 câu sử dụng biện pháp so sánh là câu (4) ("Tiếng chuông gió lanh canh, trong trẻo như giọng cười."). Trong các từ in đậm có tính từ ("ngộ nghĩnh, trong trẻo") và động từ ("đung đưa").',
  }),
  tntvFill({
    de: 11,
    cau: 16,
    prompt: 'Chọn từ thích hợp trong ngoặc để điền vào chỗ trống sau:',
    contextPassage:
      '(đã, sẽ, đang)\nDự báo thời tiết nói ngày mai trời (1)..... mưa.\nMặc dù bố (2)..... nhắc nhưng tôi vẫn quên mang ô về.\nChúng tôi (3)..... say sưa tập hát thì cô giáo bước vào.',
    expression: 'Điền đã, sẽ, đang vào 3 chỗ trống',
    steps: [
      { label: 'Chỗ trống (1) — "ngày mai trời ... mưa"', placeholder: 'đã / sẽ / đang', accepted: ['sẽ'], display: 'sẽ' },
      { label: 'Chỗ trống (2) — "Mặc dù bố ... nhắc"', placeholder: 'đã / sẽ / đang', accepted: ['đã'], display: 'đã' },
      { label: 'Chỗ trống (3) — "... say sưa tập hát thì cô giáo bước vào"', placeholder: 'đã / sẽ / đang', accepted: ['đang'], display: 'đang' },
    ],
    explanation: 'Ngày mai (tương lai) dùng "sẽ"; bố nhắc từ trước (quá khứ) dùng "đã"; hoạt động diễn ra lúc cô giáo bước vào dùng "đang".',
  }),
  tntvFill({
    de: 11,
    cau: 17,
    prompt: 'Chọn các từ thích hợp trong ngoặc điền vào chỗ trống sau:',
    contextPassage:
      '(phát biểu, phát minh)\nTừ (1)..... có nghĩa là "nói ra ý kiến của mình về vấn đề nào đó cho người khác biết".\nTừ (2)..... có nghĩa là "tìm ra cái có ý nghĩa, có giá trị lớn cho khoa học và loài người".',
    expression: 'Điền phát biểu, phát minh',
    steps: [
      { label: 'Chỗ trống (1) — "nói ra ý kiến của mình..."', placeholder: 'Nhập từ...', accepted: ['phát biểu'], display: 'phát biểu' },
      { label: 'Chỗ trống (2) — "tìm ra cái có ý nghĩa, giá trị lớn..."', placeholder: 'Nhập từ...', accepted: ['phát minh'], display: 'phát minh' },
    ],
    explanation: '"Phát biểu" là nói ra ý kiến của mình; "phát minh" là tìm ra điều mới có giá trị lớn cho khoa học và nhân loại.',
  }),
  tntvFill({
    de: 11,
    cau: 18,
    difficulty: 'van_dung',
    prompt: 'Điền dấu câu thích hợp (: / ? / -) vào đoạn hội thoại sau:',
    contextPassage:
      'Trong công viên khi thấy các em nhỏ hái hoa, bẻ cành, bạn Liên liền khuyên bảo(1).....\n' +
      '- Đừng hái hoa nữa các em!\n' +
      'Một em nhỏ thắc mắc:\n' +
      '- Vì sao thế ạ(2)..... Chúng em thấy hoa đẹp nên định hái đem về.\n' +
      'Liên nói:\n' +
      '(3)..... Hoa này là của chung, chúng ta nên giữ gìn để ai cũng được ngắm chúng.',
    expression: 'Điền dấu hai chấm (:), dấu chấm hỏi (?) và dấu gạch ngang (-)',
    steps: [
      { label: 'Dấu câu (1) — sau "khuyên bảo"', placeholder: ': / ? / -', accepted: [':'], display: ':' },
      { label: 'Dấu câu (2) — cuối "Vì sao thế ạ"', placeholder: ': / ? / -', accepted: ['?'], display: '?' },
      { label: 'Dấu câu (3) — đầu lời nói của Liên', placeholder: ': / ? / -', accepted: ['-', '–'], display: '-' },
    ],
    explanation: 'Dấu hai chấm (:) dẫn lời khuyên của Liên; dấu chấm hỏi (?) kết thúc câu hỏi "Vì sao thế ạ?"; dấu gạch ngang (-) mở đầu lời nói trực tiếp của Liên.',
  }),
  tntvFill({
    de: 11,
    cau: 19,
    prompt: 'Điền từ thích hợp vào chỗ trống:',
    contextPassage:
      'Mặt trời rúc bụi tre\nBuổi chiều về nghe mát\nBò ra sông uống nước\nThấy bóng mình, ngỡ ai!\n(Theo Phạm Hổ)\nTừ (1)..... là tính từ trong đoạn thơ trên.',
    expression: 'Tìm tính từ trong đoạn thơ',
    steps: [
      { label: 'Tính từ trong đoạn thơ', placeholder: 'Nhập 1 tiếng...', accepted: ['mát'], display: 'mát' },
    ],
    explanation: 'Từ "mát" chỉ cảm giác dễ chịu, mát mẻ của buổi chiều là tính từ trong khổ thơ.',
  }),
  tntvFill({
    de: 11,
    cau: 20,
    prompt: 'Điền cặp từ có nghĩa trái ngược còn thiếu để hoàn thành thành ngữ sau:',
    contextPassage: '(1)..... thác (2)..... ghềnh',
    expression: 'Điền cặp từ trái nghĩa',
    steps: [
      { label: 'Chỗ trống (1) — "... thác"', placeholder: 'Nhập 1 tiếng...', accepted: ['lên', 'Lên'], display: 'lên' },
      { label: 'Chỗ trống (2) — "... ghềnh"', placeholder: 'Nhập 1 tiếng...', accepted: ['xuống'], display: 'xuống' },
    ],
    explanation: 'Thành ngữ "Lên thác xuống ghềnh" với cặp từ trái nghĩa "lên – xuống", chỉ những nỗi vất vả, gian truân, trắc trở trên đường đời.',
  }),
  tntvFill({
    de: 11,
    cau: 21,
    prompt: 'Chọn các từ thích hợp trong ngoặc điền vào chỗ trống sau:',
    contextPassage:
      '(thu, đông, xuân, hè)\nCuối (1)..... ve vừa dứt\nHương cốm đã đến rồi\nHeo may khắp đất trời\nBáo rằng mùa (2)..... đến.\n(Theo Trà My)',
    expression: 'Chọn 2 từ trong (thu, đông, xuân, hè)',
    steps: [
      { label: 'Chỗ trống (1) — "Cuối ... ve vừa dứt"', placeholder: 'thu / đông / xuân / hè', accepted: ['hè'], display: 'hè' },
      { label: 'Chỗ trống (2) — "Báo rằng mùa ... đến"', placeholder: 'thu / đông / xuân / hè', accepted: ['thu'], display: 'thu' },
    ],
    explanation: 'Tiếng ve kêu vào mùa hè ("Cuối hè ve vừa dứt"), tiếp sau đó là hương cốm, gió heo may báo hiệu mùa thu ("Báo rằng mùa thu đến").',
  }),
  tntvFill({
    de: 11,
    cau: 22,
    prompt: 'Tìm từ viết sai chính tả trong đoạn thơ sau và sửa lại cho đúng:',
    contextPassage:
      'Một nhà sàn đơn sơ vách nứa\nBốn bên suối chảy, cá bơi vui\nĐêm đêm tráy hồng bên bếp lửa\nÁnh đèn khuya còn sáng lưng đồi.\n(Theo Nguyễn Đình Thi)\nTừ viết sai chính tả trong đoạn thơ trên là từ (1)....., sửa lại là (2)......',
    expression: 'Tìm và sửa lỗi chính tả ch/tr',
    steps: [
      { label: 'Từ viết sai chính tả', placeholder: 'Nhập từ sai...', accepted: ['tráy'], display: 'tráy' },
      { label: 'Sửa lại cho đúng', placeholder: 'Nhập từ đúng...', accepted: ['cháy'], display: 'cháy' },
    ],
    explanation: 'Ngọn lửa bùng lên phải viết là "cháy" ("Đêm đêm cháy hồng bên bếp lửa"), không viết "tráy".',
  }),
  tntvFill({
    de: 11,
    cau: 23,
    difficulty: 'van_dung',
    prompt: 'Sắp xếp các chữ cái trong hình sau thành từ có nghĩa:',
    imageUrl: '/assets/tntv-xa-4/o_chu_trung_thuc.jpg',
    imageCaption: 'Các ô chữ cần ghép: c, u, n, g, h, ự, t, t, r',
    contextPassage: 'Đáp án: từ (1).....',
    expression: 'Ghép 9 chữ cái thành từ có nghĩa',
    steps: [
      { label: 'Từ ghép được', placeholder: 'Nhập từ gồm 2 tiếng...', accepted: ['trung thực'], display: 'trung thực' },
    ],
    explanation: 'Sắp xếp các chữ cái "c, u, n, g, h, ự, t, t, r" ta được từ "trung thực".',
  }),
  tntvFill({
    de: 11,
    cau: 24,
    difficulty: 'van_dung',
    prompt: 'Giải câu đố sau:',
    contextPassage:
      'Để nguyên ngược nghĩa với "chìm"\nBỏ đầu thành quả ngon lành bé ăn.\nTừ để nguyên là từ nào?\nĐáp án: từ (1).....',
    expression: 'Tìm từ để nguyên',
    steps: [
      { label: 'Từ để nguyên', placeholder: 'Nhập 1 tiếng...', accepted: ['nổi'], display: 'nổi' },
    ],
    explanation: 'Để nguyên là "nổi" (ngược nghĩa với "chìm"); bỏ chữ đầu "n" thành "ổi" (quả ổi ngon lành bé ăn).',
  }),
  tntvMatch({
    de: 11,
    cau: 25,
    prompt: 'Đọc đoạn văn sau và nối hai vế với nhau để được câu văn thích hợp:',
    contextPassage:
      'Mùa hoa mận, hoa lê trắng muốt vào mùa xuân. Mùa hoa bạc hà tím sẫm trên những triền đá vào mùa thu. Mùa hoa cúc dại đỏ nhung len khắp các triền núi vào đầu đông... Thời tiết khắc nghiệt cũng không ngăn được những mùa hoa nở. Giống như con người nơi đây: hiền lành, chịu thương chịu khó nhưng vô cùng kiên cường, bất khuất.\n(Lục Mạnh Cường)',
    leftColumnTitle: 'Loài hoa',
    rightColumnTitle: 'Đặc điểm nở hoa',
    pairs: [
      { id: 'p1', left: 'Hoa bạc hà', right: 'nở tím sẫm trên những triền đá vào mùa thu.' },
      { id: 'p2', left: 'Hoa mận, hoa lê', right: 'nở trắng muốt vào mùa xuân.' },
      { id: 'p3', left: 'Hoa cúc dại', right: 'đỏ nhung, len khắp các triền núi vào đầu đông.' },
    ],
    rightOrder: ['p3', 'p1', 'p2'],
    explanation:
      'Đối chiếu đoạn văn: Hoa bạc hà – nở tím sẫm trên những triền đá vào mùa thu; Hoa mận, hoa lê – nở trắng muốt vào mùa xuân; Hoa cúc dại – đỏ nhung, len khắp các triền núi vào đầu đông.',
  }),
  tntvClassify({
    de: 11,
    cau: 26,
    difficulty: 'van_dung',
    prompt: 'Hãy xếp các từ sau vào nhóm thích hợp:',
    items: [
      { id: 'i1', label: 'tham gia' },
      { id: 'i2', label: 'sáng sủa' },
      { id: 'i3', label: 'học hành' },
      { id: 'i4', label: 'tập luyện' },
      { id: 'i5', label: 'bình minh' },
      { id: 'i6', label: 'thuỷ triều' },
      { id: 'i7', label: 'thông minh' },
      { id: 'i8', label: 'hoàng hôn' },
      { id: 'i9', label: 'giỏi giang' },
    ],
    zones: [
      { id: 'z_dt', label: 'Danh từ', acceptedItemIds: ['i5', 'i6', 'i8'] },
      { id: 'z_dongt', label: 'Động từ', acceptedItemIds: ['i1', 'i3', 'i4'] },
      { id: 'z_tt', label: 'Tính từ', acceptedItemIds: ['i2', 'i7', 'i9'] },
    ],
    explanation:
      'Danh từ: bình minh, thuỷ triều, hoàng hôn. Động từ: tham gia, học hành, tập luyện. Tính từ: sáng sủa, thông minh, giỏi giang.',
  }),
  tntvClassify({
    de: 11,
    cau: 27,
    difficulty: 'van_dung',
    prompt: 'Hãy xếp các cặp từ sau vào nhóm thích hợp (với cặp từ không thuộc nhóm nào, xếp vào nhóm "Không thuộc 2 nhóm trên"):',
    items: [
      { id: 'p1', label: 'chia rẽ - đoàn kết' },
      { id: 'p2', label: 'lực lưỡng - vạm vỡ' },
      { id: 'p3', label: 'cố định - thay đổi' },
      { id: 'p4', label: 'thuận lợi - khó khăn' },
      { id: 'p5', label: 'yên ả - yên bình' },
      { id: 'p6', label: 'nguy nga - tráng lệ' },
      { id: 'p7', label: 'khoan dung - cần cù' },
      { id: 'p8', label: 'đông đúc - ồn ào' },
    ],
    zones: [
      { id: 'z_trai', label: 'Cặp từ có nghĩa trái ngược nhau', acceptedItemIds: ['p1', 'p3', 'p4'] },
      { id: 'z_giong', label: 'Cặp từ có nghĩa giống nhau', acceptedItemIds: ['p2', 'p5', 'p6', 'p8'] },
      { id: 'z_khac', label: 'Không thuộc 2 nhóm trên', acceptedItemIds: ['p7'] },
    ],
    explanation:
      'Trái ngược nhau: chia rẽ – đoàn kết, cố định – thay đổi, thuận lợi – khó khăn. Giống/gần nghĩa nhau (theo đáp án gốc): lực lưỡng – vạm vỡ, yên ả – yên bình, nguy nga – tráng lệ, đông đúc – ồn ào. Cặp "khoan dung – cần cù" nói về hai đức tính khác nhau nên không thuộc 2 nhóm trên.',
  }),
  tntvOrder({
    de: 11,
    cau: 28,
    prompt: 'Sắp xếp các tiếng sau thành một câu văn hoàn chỉnh:',
    words: ['hương', 'đoá', 'thơm', 'sen', 'ngát.', 'đầm,', 'toả', 'Trong'],
    correctSentence: 'Trong đầm, đoá sen toả hương thơm ngát.',
    explanation: 'Ghép đúng thứ tự tiếng tạo thành câu hoàn chỉnh: "Trong đầm, đoá sen toả hương thơm ngát."',
  }),
  tntvOrder({
    de: 11,
    cau: 29,
    difficulty: 'van_dung',
    prompt: 'Sắp xếp các câu sau thành một đoạn văn hoàn chỉnh:',
    words: [
      'Lá lộc vừng xanh màu xanh đậm gần bằng bàn tay người lớn.',
      'Nhưng đến mùa đông thì cây đồng loạt ửng lên trong sắc đỏ.',
      'Mỗi chiếc lá cứ ánh sắc lên bầu trời mùa đông xám khiến những chú chim chưa kịp đi tránh rét tưởng đâu là nắng, sà xuống hót lên một hồi rồi vụt bay đi.',
      'Sắc đỏ từ phơn phớt sang đỏ ối tưởng như cây chứa lửa trong thân.',
    ],
    correctSentence:
      'Lá lộc vừng xanh màu xanh đậm gần bằng bàn tay người lớn. Nhưng đến mùa đông thì cây đồng loạt ửng lên trong sắc đỏ. Sắc đỏ từ phơn phớt sang đỏ ối tưởng như cây chứa lửa trong thân. Mỗi chiếc lá cứ ánh sắc lên bầu trời mùa đông xám khiến những chú chim chưa kịp đi tránh rét tưởng đâu là nắng, sà xuống hót lên một hồi rồi vụt bay đi.',
    explanation:
      'Trình tự chuyển màu của lá lộc vừng: lá vốn xanh đậm (1) → sang đông đồng loạt ửng đỏ (2) → sắc đỏ đậm dần từ phơn phớt sang đỏ ối (3) → ánh sắc rực rỡ khiến chim tưởng là nắng (4).',
  }),
  tntvFill({
    de: 11,
    cau: 30,
    prompt: 'Chọn từ thích hợp trong ngoặc điền vào chỗ trống để hoàn thành đoạn văn miêu tả hình ảnh sau:',
    imageUrl: '/assets/tntv-xa-4/cay_dua_bo_bien.jpg',
    imageCaption: 'Hình minh hoạ: Cây dừa cao lớn đứng sừng sững bên bờ biển',
    contextPassage:
      'Từ xa nhìn lại, cây dừa (1)..... (bé xíu, cao lớn, hun hút) sừng sững như một dũng sĩ bảo vệ bờ biển. Thân dừa sần sùi màu (2)..... (nâu sẫm, xanh biếc, vàng ươm). Các tàu lá dừa xoè ra như chiếc lược khổng lồ chải vào mây trắng.\n(Theo Kim Xuyến)',
    expression: 'Chọn từ trong mỗi ngoặc đơn',
    steps: [
      { label: 'Chỗ trống (1) — (bé xíu, cao lớn, hun hút)', placeholder: 'Nhập từ...', accepted: ['cao lớn'], display: 'cao lớn' },
      { label: 'Chỗ trống (2) — (nâu sẫm, xanh biếc, vàng ươm)', placeholder: 'Nhập từ...', accepted: ['nâu sẫm'], display: 'nâu sẫm' },
    ],
    explanation: 'Cây dừa "cao lớn" sừng sững như dũng sĩ bảo vệ bờ biển, thân dừa sần sùi màu "nâu sẫm".',
  }),

  // =========================================================================
  // ĐỀ SỐ 12 (30 câu)
  // =========================================================================
  tntvMc({
    de: 12,
    cau: 1,
    prompt: 'Từ nào dưới đây viết đúng chính tả?',
    options: [
      { id: 'a', text: 'liềm lở' },
      { id: 'b', text: 'tính lết' },
      { id: 'c', text: 'lức lở' },
      { id: 'd', text: 'lan can' },
    ],
    correct: 'd',
    explanation: '"Lan can" viết đúng chính tả. Các từ còn lại viết đúng phải là: "niềm nở", "tính nết", "nức nở".',
  }),
  tntvMc({
    de: 12,
    cau: 2,
    difficulty: 'van_dung',
    prompt: 'Câu thơ nào dưới đây có sử dụng biện pháp so sánh?',
    options: [
      {
        id: 'a',
        text: 'Tiếng chim ánh ỏi cành cao / Lung linh nắng mật ngọt vào không gian. (Nguyễn Trọng Hoàn)',
      },
      {
        id: 'b',
        text: 'Vườn hoa nhỏ trước cổng trường / Tháng năm xanh mướt, sắc hương nồng nàn. (Nguyễn Lãm Thắng)',
      },
      {
        id: 'c',
        text: 'Sau làn mưa bụi tháng Ba / Lá tre bỗng đỏ như là lửa thiêu. (Trần Đăng Khoa)',
      },
      {
        id: 'd',
        text: 'Trường em ngói mới đỏ hồng / Mọc lên tươi thắm giữa đồng lúa xanh. (Nguyễn Bùi Vợi)',
      },
    ],
    correct: 'c',
    explanation: 'Câu thơ C sử dụng biện pháp so sánh với từ "như là": "Lá tre bỗng đỏ như là lửa thiêu."',
  }),
  tntvMc({
    de: 12,
    cau: 3,
    prompt: 'Những loài vật nào xuất hiện trong đoạn thơ sau?',
    contextPassage:
      'Chẳng đâu bằng chính nhà em\nCó đàn chim sẻ bên thềm líu lo\nCó nàng gà mái hoa mơ\nCục ta cục tác khi vừa đẻ xong.\n(Đoàn Thị Lam Luyến)',
    options: [
      { id: 'a', text: 'chim sâu, chim ri' },
      { id: 'b', text: 'chim sẻ, gà mái' },
      { id: 'c', text: 'chim hoạ mi, gà mái' },
      { id: 'd', text: 'chim sáo, gà trống' },
    ],
    correct: 'b',
    explanation: 'Hai loài vật được nhắc tới trực tiếp trong đoạn thơ là "chim sẻ" và "gà mái".',
  }),
  tntvMc({
    de: 12,
    cau: 4,
    prompt: 'Đáp án nào dưới đây chỉ gồm động từ?',
    options: [
      { id: 'a', text: 'ủng hộ, căn hộ' },
      { id: 'b', text: 'đề phòng, đề cập' },
      { id: 'c', text: 'tụ hội, lễ hội' },
      { id: 'd', text: 'kế thừa, nhiệt kế' },
    ],
    correct: 'b',
    explanation: '"Đề phòng" và "đề cập" đều là động từ. Các nhóm khác đều chứa danh từ: căn hộ (A), lễ hội (C), nhiệt kế (D).',
  }),
  tntvMc({
    de: 12,
    cau: 5,
    prompt: 'Trong đoạn thơ dưới đây, mẹ của bạn nhỏ làm nghề gì?',
    contextPassage:
      'Và con đường của mẹ\nLà ở trên cánh đồng\nCỏ ruộng dâu xanh tốt\nThảm lúa vàng ngát hương.\n(Thanh Thảo)',
    options: [
      { id: 'a', text: 'y tá' },
      { id: 'b', text: 'bác sĩ' },
      { id: 'c', text: 'giáo viên' },
      { id: 'd', text: 'nông dân' },
    ],
    correct: 'd',
    explanation: 'Hình ảnh "trên cánh đồng", "ruộng dâu xanh tốt", "thảm lúa vàng ngát hương" cho thấy mẹ của bạn nhỏ làm nghề nông dân.',
  }),
  tntvMc({
    de: 12,
    cau: 6,
    prompt: 'Câu nào dưới đây là tục ngữ?',
    options: [
      { id: 'a', text: 'Ăn kĩ no lâu, cày sâu tốt lúa.' },
      { id: 'b', text: 'Ăn kĩ no nhanh, cày sâu tốt lúa.' },
      { id: 'c', text: 'Ăn kĩ no nê, cày sâu tốt lúa.' },
      { id: 'd', text: 'Ăn kĩ no nhanh, cày sâu cuốc bẫm.' },
    ],
    correct: 'a',
    explanation: 'Câu tục ngữ chuẩn là "Ăn kĩ no lâu, cày sâu tốt lúa." — đúc kết kinh nghiệm ăn uống và sản xuất nông nghiệp.',
  }),
  tntvMc({
    de: 12,
    cau: 7,
    difficulty: 'van_dung',
    prompt: 'Những sự vật trong khổ thơ dưới đây được nhân hoá bằng cách nào?',
    contextPassage:
      'Gió sớm từ đâu tới\nLá thức giấc lao xao\nXoan vươn mình hít thở\nBưởi soi gương bờ ao.\n(Nguyễn Trọng Hoàn)',
    options: [
      { id: 'a', text: 'Dùng từ ngữ chỉ hoạt động, đặc điểm của người để tả vật' },
      { id: 'b', text: 'Gọi vật bằng những từ ngữ chỉ người' },
      { id: 'c', text: 'Trò chuyện với vật như với người' },
    ],
    correct: 'a',
    explanation: 'Tác giả dùng các hoạt động của con người ("thức giấc", "vươn mình hít thở", "soi gương") để miêu tả lá, cây xoan, cây bưởi.',
  }),
  tntvMc({
    de: 12,
    cau: 8,
    prompt: 'Những hoạt động nào có trong bức tranh sau?',
    imageUrl: '/assets/tntv-xa-4/d12_c8_tha_dieu_chay_nhay.jpg',
    imageCaption: 'Hình minh hoạ: Các bạn nhỏ vui chơi thả diều, chạy nhảy bên bờ sông quê',
    options: [
      { id: 'a', text: 'thả diều, chạy nhảy' },
      { id: 'b', text: 'đạp xe, đọc sách' },
      { id: 'c', text: 'ăn uống, vẽ tranh' },
      { id: 'd', text: 'múa hát, bơi lội' },
    ],
    correct: 'a',
    explanation: 'Trong tranh, các bạn nhỏ đang thả những cánh diều nhiều màu sắc và chạy nhảy vui đùa trên cánh đồng quê.',
  }),
  tntvMc({
    de: 12,
    cau: 9,
    prompt: 'Đoạn thơ dưới đây có những tính từ nào?',
    contextPassage:
      'Đôi bàn tay be bé\nNhanh nhẹn ai biết không?\nChiều tưới cây cho ông\nTối chép thơ tặng bố.\n(Nguyễn Lãm Thắng)',
    options: [
      { id: 'a', text: 'tưới, chép' },
      { id: 'b', text: 'be bé, nhanh nhẹn' },
      { id: 'c', text: 'bàn tay, cây' },
      { id: 'd', text: 'ông, bố' },
    ],
    correct: 'b',
    explanation: '"Be bé" (kích thước) và "nhanh nhẹn" (đặc điểm tác phong) là các tính từ. Còn "tưới, chép" là động từ; "bàn tay, cây, ông, bố" là danh từ.',
  }),
  tntvMc({
    de: 12,
    cau: 10,
    difficulty: 'van_dung',
    prompt: 'Bức tranh nào dưới đây có thể dùng để minh hoạ cho khổ thơ sau?',
    contextPassage:
      'Tiếng dừa làm dịu nắng trưa\nGọi đàn gió đến cùng dừa múa reo\nTrời trong đầy tiếng rì rào\nĐàn cò đánh nhịp bay vào bay ra...\n(Trần Đăng Khoa)',
    options: [
      { id: 'a', text: 'Tranh A', imageUrl: '/assets/tntv-xa-4/d12_c10_a_thuyen_song.jpg' },
      { id: 'b', text: 'Tranh B', imageUrl: '/assets/tntv-xa-4/tranh_dam_sen_hong.jpg' },
      { id: 'c', text: 'Tranh C', imageUrl: '/assets/tntv-xa-4/d12_c10_c_cay_dua_dan_co.jpg' },
      { id: 'd', text: 'Tranh D', imageUrl: '/assets/tntv-xa-4/d12_c10_d_cay_xanh_bo_ho.jpg' },
    ],
    correct: 'c',
    explanation: 'Bức tranh C vẽ cây dừa vươn cao trong nắng gió cùng đàn cò trắng bay lượn trên bầu trời trong xanh, khớp trọn vẹn với khổ thơ.',
  }),
  tntvMc({
    de: 12,
    cau: 11,
    prompt: 'Từ nào dưới đây không cùng nhóm với các từ còn lại?',
    options: [
      { id: 'a', text: 'kính mắt' },
      { id: 'b', text: 'kính yêu' },
      { id: 'c', text: 'kính trọng' },
      { id: 'd', text: 'kính mến' },
    ],
    correct: 'a',
    explanation: '"Kính mắt" là danh từ chỉ đồ vật (tiếng "kính" chỉ chất liệu thuỷ tinh/mắt kính). Còn "kính yêu, kính trọng, kính mến" là động từ/tính từ chỉ tình cảm tôn kính.',
  }),
  tntvMc({
    de: 12,
    cau: 12,
    prompt: 'Thành ngữ, tục ngữ nào dưới đây nói về vẻ đẹp thiên nhiên?',
    options: [
      { id: 'a', text: 'Lên thác xuống ghềnh' },
      { id: 'b', text: 'Non xanh nước biếc' },
      { id: 'c', text: 'Uống nước nhớ nguồn' },
      { id: 'd', text: 'Sáng nắng chiều mưa' },
    ],
    correct: 'b',
    explanation: '"Non xanh nước biếc" ca ngợi cảnh sắc núi non, sông nước tươi đẹp của thiên nhiên đất nước.',
  }),
  tntvMc({
    de: 12,
    cau: 13,
    prompt: 'Sắp xếp các tiếng sau để tạo thành một câu văn hoàn chỉnh:',
    contextPassage: 'tia / nắng / ong. / Những / mùa / ươm / thu / như / vàng / mật',
    options: [
      { id: 'a', text: 'Những tia nắng mùa thu vàng tươi như mật ong.' },
      { id: 'b', text: 'Những tia nắng mùa thu vàng như mật ong.' },
      { id: 'c', text: 'Những tia nắng mùa thu vàng ươm như mật ong.' },
      { id: 'd', text: 'Những tia nắng mùa thu vàng hoe như mật ong.' },
    ],
    correct: 'c',
    explanation: 'Trong các tiếng đã cho có tiếng "ươm" (không có "tươi", "hoe") nên câu ghép đúng và đầy đủ 10 tiếng là: "Những tia nắng mùa thu vàng ươm như mật ong."',
  }),
  tntvMc({
    de: 12,
    cau: 14,
    prompt: 'Đáp án nào dưới đây thích hợp điền vào chỗ trống để tạo thành câu có biện pháp so sánh?',
    imageUrl: '/assets/tntv-xa-4/d12_c14_giot_suong_som.jpg',
    imageCaption: 'Hình minh hoạ: Những giọt sương sớm trong veo đọng trên lá cỏ xanh',
    contextPassage: 'Những giọt sương sớm như […]',
    options: [
      { id: 'a', text: 'tấm gương khổng lồ' },
      { id: 'b', text: 'những hạt pha lê lấp lánh' },
      { id: 'c', text: 'chiếc khăn voan mỏng manh' },
      { id: 'd', text: 'những hạt na đen nhánh' },
    ],
    correct: 'b',
    explanation: 'Những giọt sương tròn, trong suốt, phản chiếu ánh sáng ban mai rất giống "những hạt pha lê lấp lánh".',
  }),
  tntvMc({
    de: 12,
    cau: 15,
    difficulty: 'van_dung',
    prompt: 'Câu văn nào dưới đây sử dụng biện pháp nhân hoá để miêu tả bức tranh sau?',
    imageUrl: '/assets/tntv-xa-4/d12_c15_may_om_nui.jpg',
    imageCaption: 'Hình minh hoạ: Biển mây trắng ôm quanh những đỉnh núi xanh',
    options: [
      { id: 'a', text: 'Mây trắng xoá trôi về phía cuối chân trời.' },
      { id: 'b', text: 'Những đám mây trắng xốp như chiếc khăn bông ấm áp.' },
      { id: 'c', text: 'Những đám mây trắng xốp như những chiếc kẹo bông.' },
      { id: 'd', text: 'Mây dịu dàng ôm quanh những ngọn núi.' },
    ],
    correct: 'd',
    explanation: 'Câu D nhân hoá mây bằng từ ngữ chỉ tính nết và cử chỉ của con người ("dịu dàng ôm quanh"). Câu B, C dùng so sánh; câu A tả thực.',
  }),
  tntvMc({
    de: 12,
    cau: 16,
    difficulty: 'van_dung',
    prompt: 'Giải câu đố sau:',
    contextPassage: 'Không sắc thì chỉ là ba\nĐến khi có sắc hoá ra rất nhiều.\nTừ có sắc là từ nào?',
    options: [
      { id: 'a', text: 'bốn' },
      { id: 'b', text: 'chín' },
      { id: 'c', text: 'tám' },
      { id: 'd', text: 'tá' },
    ],
    correct: 'c',
    explanation: 'Không dấu sắc là "tam" (tiếng Hán Việt nghĩa là số ba); thêm dấu sắc thành "tám" (số 8, nhiều hơn ba).',
  }),
  tntvFill({
    de: 12,
    cau: 17,
    prompt: 'Điền dấu câu thích hợp (. / ! / ?) vào chỗ trống sau:',
    contextPassage:
      'Tớ mới mượn được quyển sách này(1).....\nQuyển sách này hay lắm(2).....\nCậu chưa trả quyển sách này cho thư viện à(3).....',
    expression: 'Điền dấu chấm (.), dấu chấm than (!), dấu chấm hỏi (?)',
    steps: [
      { label: 'Dấu câu (1) — cuối câu kể', placeholder: '. / ! / ?', accepted: ['.'], display: '.' },
      { label: 'Dấu câu (2) — cuối câu cảm thán', placeholder: '. / ! / ?', accepted: ['!'], display: '!' },
      { label: 'Dấu câu (3) — cuối câu hỏi', placeholder: '. / ! / ?', accepted: ['?'], display: '?' },
    ],
    explanation: 'Câu 1 là câu kể dùng dấu chấm (.); câu 2 bộc lộ cảm xúc khen ngợi ("hay lắm") dùng dấu chấm than (!); câu 3 là câu hỏi ("à") dùng dấu chấm hỏi (?).',
  }),
  tntvFill({
    de: 12,
    cau: 18,
    prompt: 'Điền "r", "d" hoặc "gi" vào chỗ trống sau:',
    contextPassage: 'để (1).....ành        tranh (2).....ành',
    expression: 'Điền r, d hoặc gi vào 2 chỗ trống',
    steps: [
      { label: '(1) để ...ành', placeholder: 'r, d hoặc gi', accepted: ['d', 'D'], display: 'd' },
      { label: '(2) tranh ...ành', placeholder: 'r, d hoặc gi', accepted: ['gi', 'Gi'], display: 'gi' },
    ],
    explanation: 'Viết đúng chính tả là "để dành" (cất giữ lại) và "tranh giành" (giành giật).',
  }),
  tntvFill({
    de: 12,
    cau: 19,
    prompt: 'Chọn từ thích hợp trong ngoặc để điền vào chỗ trống sau:',
    contextPassage:
      '(đã, sẽ, đang)\nChúng em (1)..... được đi tham quan lăng Bác vào tuần sau.\nHà My (2)..... nhận được danh hiệu Học sinh Giỏi vào năm ngoái.\nChúng em (3)..... chơi đá bóng thì trời đổ mưa.',
    expression: 'Điền đã, sẽ, đang vào 3 chỗ trống',
    steps: [
      { label: 'Chỗ trống (1) — "... vào tuần sau"', placeholder: 'đã / sẽ / đang', accepted: ['sẽ'], display: 'sẽ' },
      { label: 'Chỗ trống (2) — "... vào năm ngoái"', placeholder: 'đã / sẽ / đang', accepted: ['đã'], display: 'đã' },
      { label: 'Chỗ trống (3) — "... chơi đá bóng thì trời đổ mưa"', placeholder: 'đã / sẽ / đang', accepted: ['đang'], display: 'đang' },
    ],
    explanation: 'Tuần sau (tương lai) dùng "sẽ"; năm ngoái (quá khứ) dùng "đã"; hoạt động diễn ra lúc trời mưa dùng "đang".',
  }),
  tntvFill({
    de: 12,
    cau: 20,
    prompt: 'Chọn các từ thích hợp trong ngoặc điền vào chỗ trống sau:',
    contextPassage:
      '(đường, sông, mơ, me)\nCon đò lá trúc qua (1).....\nTrái (2)..... tròn trĩnh, quả bòng đung đưa\nBút nghiêng lất phất hạt mưa\nBút chao gợn nước Tây Hồ lăn tăn.',
    expression: 'Chọn 2 từ trong (đường, sông, mơ, me)',
    steps: [
      { label: 'Chỗ trống (1) — "Con đò lá trúc qua ..."', placeholder: 'đường / sông / mơ / me', accepted: ['sông'], display: 'sông' },
      { label: 'Chỗ trống (2) — "Trái ... tròn trĩnh"', placeholder: 'đường / sông / mơ / me', accepted: ['mơ'], display: 'mơ' },
    ],
    explanation: 'Bài thơ quen thuộc: "Con đò lá trúc qua sông / Trái mơ tròn trĩnh, quả bòng đung đưa".',
  }),
  tntvFill({
    de: 12,
    cau: 21,
    difficulty: 'van_dung',
    prompt: 'Điền dấu câu thích hợp (, / : / ? / -) vào đoạn hội thoại sau:',
    contextPassage:
      'Thấy Nam lúi húi mãi bên giá sách(1)..... mẹ liền hỏi(2).....\n' +
      '- Có chuyện gì thế con(3).....\n' +
      'Nam nói vọng ra:\n' +
      '- Con đang tìm mấy quyển sách cũ để quyên góp cho các bạn vùng cao ạ.\n' +
      '(4)..... Thế trường con có nhận quyên góp quần áo cũ không?\n' +
      '- Dạ có mẹ ạ! Mẹ lấy cho con với nhé!',
    expression: 'Điền dấu phẩy (,), hai chấm (:), chấm hỏi (?), gạch ngang (-)',
    steps: [
      { label: 'Dấu câu (1) — sau "giá sách"', placeholder: ', / : / ? / -', accepted: [','], display: ',' },
      { label: 'Dấu câu (2) — sau "mẹ liền hỏi"', placeholder: ', / : / ? / -', accepted: [':'], display: ':' },
      { label: 'Dấu câu (3) — cuối "Có chuyện gì thế con"', placeholder: ', / : / ? / -', accepted: ['?'], display: '?' },
      { label: 'Dấu câu (4) — đầu lời hỏi tiếp theo của mẹ', placeholder: ', / : / ? / -', accepted: ['-', '–'], display: '-' },
    ],
    explanation: 'Dấu phẩy (,) ngăn cách trạng ngữ; dấu hai chấm (:) dẫn lời nói nhân vật; dấu chấm hỏi (?) kết thúc câu hỏi; dấu gạch ngang (-) mở đầu lượt lời của mẹ.',
  }),
  tntvFill({
    de: 12,
    cau: 22,
    prompt: 'Điền "ch" hoặc "tr" vào chỗ trống trong khổ thơ sau:',
    contextPassage:
      'Không gian như lắng sâu\nNhững dòng sông lấp lánh\nTrái (1).....ín như chùm nắng\nẨn hiện (2).....ong vòm cây.\n(Theo Nguyễn Trọng Hoàn)',
    expression: 'Điền ch hoặc tr vào 2 chỗ trống',
    steps: [
      { label: '(1) Trái ...ín', placeholder: 'ch hoặc tr', accepted: ['ch', 'Ch'], display: 'ch' },
      { label: '(2) Ẩn hiện ...ong vòm cây', placeholder: 'ch hoặc tr', accepted: ['tr', 'Tr'], display: 'tr' },
    ],
    explanation: 'Viết đúng chính tả: "Trái chín như chùm nắng / Ẩn hiện trong vòm cây."',
  }),
  tntvFill({
    de: 12,
    cau: 23,
    prompt: 'Chọn từ thích hợp trong ngoặc đơn điền vào chỗ trống để hoàn thiện đoạn văn miêu tả con chuồn chuồn:',
    imageUrl: '/assets/tntv-xa-4/d12_c23_chuon_chuon.jpg',
    imageCaption: 'Hình minh hoạ: Chú chuồn chuồn nước đậu trên cành với bốn cánh mỏng và đôi mắt tròn',
    contextPassage:
      '(dày, mỏng, sáng sủa, dẹt, tròn)\nChú chuồn chuồn nước mới đẹp làm sao! Màu vàng trên lưng chú lấp lánh. Bốn cái cánh (1)..... như giấy bóng. Cái đầu (2)..... và hai con mắt long lanh như thuỷ tinh.\n(Theo Nguyễn Thế Hội)',
    expression: 'Chọn 2 từ trong (dày, mỏng, sáng sủa, dẹt, tròn)',
    steps: [
      { label: 'Chỗ trống (1) — "Bốn cái cánh ... như giấy bóng"', placeholder: 'Nhập từ...', accepted: ['mỏng'], display: 'mỏng' },
      { label: 'Chỗ trống (2) — "Cái đầu ... và hai con mắt"', placeholder: 'Nhập từ...', accepted: ['tròn'], display: 'tròn' },
    ],
    explanation: 'Theo nguyên tác bài "Con chuồn chuồn nước" (Nguyễn Thế Hội): "Bốn cái cánh mỏng như giấy bóng. Cái đầu tròn và hai con mắt long lanh như thuỷ tinh."',
  }),
  tntvFill({
    de: 12,
    cau: 24,
    prompt: 'Điền cặp từ có nghĩa trái ngược nhau để hoàn thành câu tục ngữ sau:',
    contextPassage: 'Đi hỏi (1)....., về nhà hỏi (2)......',
    expression: 'Điền cặp từ trái nghĩa',
    steps: [
      { label: 'Chỗ trống (1) — "Đi hỏi ..."', placeholder: 'Nhập 1 tiếng...', accepted: ['già'], display: 'già' },
      { label: 'Chỗ trống (2) — "về nhà hỏi ..."', placeholder: 'Nhập 1 tiếng...', accepted: ['trẻ'], display: 'trẻ' },
    ],
    explanation: 'Câu tục ngữ quen thuộc "Đi hỏi già, về nhà hỏi trẻ." với cặp từ trái nghĩa "già – trẻ".',
  }),
  tntvOrder({
    de: 12,
    cau: 25,
    difficulty: 'van_dung',
    prompt: 'Đoạn văn miêu tả cây trám đen đang bị đảo lộn trật tự các ý. Em hãy sắp xếp lại thành đoạn văn hoàn chỉnh:',
    words: [
      'Thân cây cao vút, thẳng như một cột nước từ trên trời rơi xuống.',
      'Ở đầu bản tôi có mấy cây trám đen.',
      'Trên cái gọng ô ấy xoè tròn một chiếc ô xanh ngút ngát.',
      'Cành cây mập mạp, nằm ngang, vươn toả như những gọng ô.',
    ],
    correctSentence:
      'Ở đầu bản tôi có mấy cây trám đen. Thân cây cao vút, thẳng như một cột nước từ trên trời rơi xuống. Cành cây mập mạp, nằm ngang, vươn toả như những gọng ô. Trên cái gọng ô ấy xoè tròn một chiếc ô xanh ngút ngát.',
    explanation:
      'Trình tự miêu tả cây trám đen: giới thiệu cây (1) → thân cây cao thẳng (2) → cành cây như gọng ô (3) → tán lá xanh trên gọng ô ấy (4).',
  }),
  tntvMatch({
    de: 12,
    cau: 26,
    prompt: 'Hãy ghép 2 vế với nhau để tạo thành cặp từ có nghĩa giống nhau:',
    leftColumnTitle: 'Từ cột trái',
    rightColumnTitle: 'Từ đồng nghĩa',
    pairs: [
      { id: 'p1', left: 'sung túc', right: 'đầy đủ' },
      { id: 'p2', left: 'tức giận', right: 'phẫn nộ' },
      { id: 'p3', left: 'hi vọng', right: 'mong chờ' },
      { id: 'p4', left: 'quán quân', right: 'vô địch' },
      { id: 'p5', left: 'ngây thơ', right: 'ngây ngô' },
    ],
    rightOrder: ['p4', 'p3', 'p5', 'p2', 'p1'],
    explanation:
      'Các cặp từ đồng nghĩa: sung túc – đầy đủ; tức giận – phẫn nộ; hi vọng – mong chờ; quán quân – vô địch; ngây thơ – ngây ngô.',
  }),
  tntvMatch({
    de: 12,
    cau: 27,
    prompt: 'Hãy ghép 2 vế với nhau để tạo thành cặp từ có nghĩa trái ngược:',
    leftColumnTitle: 'Từ cột trái',
    rightColumnTitle: 'Từ trái nghĩa',
    pairs: [
      { id: 'p1', left: 'ưu điểm', right: 'nhược điểm' },
      { id: 'p2', left: 'giữ gìn', right: 'phá hoại' },
      { id: 'p3', left: 'khoẻ mạnh', right: 'ốm yếu' },
      { id: 'p4', left: 'kiêu căng', right: 'khiêm tốn' },
      { id: 'p5', left: 'bằng phẳng', right: 'mấp mô' },
    ],
    rightOrder: ['p3', 'p2', 'p1', 'p4', 'p5'],
    explanation:
      'Các cặp từ trái nghĩa: ưu điểm – nhược điểm; giữ gìn – phá hoại; khoẻ mạnh – ốm yếu; kiêu căng – khiêm tốn; bằng phẳng – mấp mô.',
  }),
  tntvMatch({
    de: 12,
    cau: 28,
    prompt: 'Hãy ghép 2 vế với nhau để tạo thành từ có nghĩa:',
    leftColumnTitle: 'Tiếng thứ nhất',
    rightColumnTitle: 'Tiếng thứ hai',
    pairs: [
      { id: 'p1', left: 'trí', right: 'tuệ' },
      { id: 'p2', left: 'chí', right: 'lí' },
      { id: 'p3', left: 'chăm', right: 'chú' },
      { id: 'p4', left: 'cư', right: 'trú' },
      { id: 'p5', left: 'trăm', right: 'nghìn' },
    ],
    rightOrder: ['p5', 'p1', 'p3', 'p4', 'p2'],
    explanation: 'Các từ ghép đúng chính tả là: trí tuệ, chí lí, chăm chú, cư trú, trăm nghìn.',
  }),
  tntvMatch({
    de: 12,
    cau: 29,
    prompt: 'Hãy ghép các nhóm từ ở cột bên trái với từ loại thích hợp ở cột bên phải:',
    leftColumnTitle: 'Nhóm từ',
    rightColumnTitle: 'Từ loại',
    pairs: [
      { id: 'p1', left: 'tài liệu, hồ sơ, văn bản', right: 'Danh từ' },
      { id: 'p2', left: 'điềm tĩnh, kiên trì, nhẫn nại', right: 'Tính từ' },
      { id: 'p3', left: 'rèn luyện, biên soạn, chọn lọc', right: 'Động từ' },
    ],
    rightOrder: ['p2', 'p1', 'p3'],
    explanation:
      '"Tài liệu, hồ sơ, văn bản" là Danh từ; "điềm tĩnh, kiên trì, nhẫn nại" là Tính từ; "rèn luyện, biên soạn, chọn lọc" là Động từ.',
  }),
  tntvMatch({
    de: 12,
    cau: 30,
    prompt: 'Hãy ghép 2 vế với nhau để tạo thành câu hoàn chỉnh:',
    leftColumnTitle: 'Con vật',
    rightColumnTitle: 'Hoạt động miêu tả',
    pairs: [
      { id: 'p1', left: 'Ốc sên', right: 'chậm rãi bò trên tường.' },
      { id: 'p2', left: 'Con bò vàng', right: 'thung thăng ra đồng gặm cỏ non.' },
      { id: 'p3', left: 'Đàn vịt', right: 'lạch bạch đi trong sân.' },
      { id: 'p4', left: 'Chim hải âu', right: 'chao liệng trên mặt biển.' },
    ],
    rightOrder: ['p2', 'p4', 'p3', 'p1'],
    explanation:
      'Ghép đúng tạo thành 4 câu hoàn chỉnh: Ốc sên chậm rãi bò trên tường; Con bò vàng thung thăng ra đồng gặm cỏ non; Đàn vịt lạch bạch đi trong sân; Chim hải âu chao liệng trên mặt biển.',
  }),
];
