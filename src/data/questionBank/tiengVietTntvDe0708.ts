import { Question } from '../../types/curriculum';
import {
  tntvClassify,
  tntvFill,
  tntvMatch,
  tntvMc,
  tntvMultiChoice,
  tntvOrder,
} from './tiengVietTntvHelpers';

export const TIENG_VIET_TNTV_DE0708_QUESTIONS: Question[] = [
  // =========================================================================
  // ĐỀ SỐ 7 (30 câu — đánh số liên tục 1..30, có chú thích câu lệch số trong bản gốc)
  // =========================================================================
  tntvMc({
    de: 7,
    cau: 1,
    prompt: 'Từ nào dưới đây viết sai chính tả?',
    options: [
      { id: 'a', text: 'nghiên cứu' },
      { id: 'b', text: 'ngay ngắn' },
      { id: 'c', text: 'nghộ nghĩnh' },
      { id: 'd', text: 'tự nguyện' },
    ],
    correct: 'c',
    explanation: 'Trước nguyên âm "ô" phải viết "ng", không viết "ngh". Viết đúng là "ngộ nghĩnh".',
  }),
  tntvMc({
    de: 7,
    cau: 2,
    prompt: 'Từ nào dưới đây có nghĩa giống với từ "chăm nom"?',
    options: [
      { id: 'a', text: 'san sẻ' },
      { id: 'b', text: 'thân thiết' },
      { id: 'c', text: 'gần gũi' },
      { id: 'd', text: 'săn sóc' },
    ],
    correct: 'd',
    explanation: '"Săn sóc" và "chăm nom" đều có nghĩa là trông nom, chăm sóc chu đáo.',
  }),
  tntvMc({
    de: 7,
    cau: 3,
    difficulty: 'van_dung',
    prompt: 'Đoạn thơ nào dưới đây sử dụng biện pháp nhân hoá?',
    options: [
      {
        id: 'a',
        text: 'Làng em có cây đa / Bên mương nước giữa đồng / Lá xanh dòng nước bạc / Biển lúa vàng mênh mông. (Trần Đăng Khoa)',
      },
      {
        id: 'b',
        text: 'Bay cao, cao vút / Chim biến mất rồi / Chỉ còn tiếng hót / Làm xanh da trời... (Huy Cận)',
      },
      {
        id: 'c',
        text: 'Nắng sớm sợ làm mất / Giấc ngủ của cỏ cây / Theo làn gió hây hây / Lướt êm ru trên cỏ. (Võ Quảng)',
      },
      {
        id: 'd',
        text: 'Bức tranh em vẽ / Bằng màu ước mơ / Em ngắm hàng giờ / Mẹ về... tặng mẹ. (Nguyễn Lãm Thắng)',
      },
    ],
    correct: 'c',
    explanation: 'Đoạn thơ C nhân hoá "nắng sớm" biết "sợ làm mất giấc ngủ" và "cỏ cây" có "giấc ngủ" như con người.',
  }),
  tntvMc({
    de: 7,
    cau: 4,
    prompt: 'Bố đi công tác về, mua cho Hoa một chiếc túi rất xinh. Trong tình huống này, Hoa nên nói như thế nào?',
    imageUrl: '/assets/tntv-xa-4/d7_c4_bo_tang_tui.jpg',
    imageCaption: 'Hình minh hoạ: Bố tặng Hoa một chiếc túi rất xinh',
    options: [
      { id: 'a', text: 'Con cảm ơn bố ạ!' },
      { id: 'b', text: 'Con xin lỗi bố ạ!' },
      { id: 'c', text: 'Con chào bố ạ!' },
      { id: 'd', text: 'Con chúc mừng bố ạ!' },
    ],
    correct: 'a',
    explanation: 'Khi nhận được quà từ bố, Hoa cần lễ phép nói lời cảm ơn: "Con cảm ơn bố ạ!".',
  }),
  tntvMc({
    de: 7,
    cau: 5,
    prompt: '"Cô giáo lớp em" có thể ghép với đáp án nào để tạo thành câu nêu đặc điểm?',
    options: [
      { id: 'a', text: 'mỉm cười chào học sinh' },
      { id: 'b', text: 'dạy chúng em múa hát' },
      { id: 'c', text: 'rất hiền lành, nhân hậu' },
    ],
    correct: 'c',
    explanation: 'Ghép phương án C được câu "Cô giáo lớp em rất hiền lành, nhân hậu." nêu đặc điểm tính cách của cô giáo. Phương án A, B là câu nêu hoạt động.',
  }),
  tntvMc({
    de: 7,
    cau: 6,
    prompt: 'Câu nào dưới đây là câu nêu hoạt động?',
    options: [
      { id: 'a', text: 'Mái tóc của bà em bạc trắng như tơ.' },
      { id: 'b', text: 'Ông bà em là nhà giáo đã về hưu.' },
      { id: 'c', text: 'Ông em rất hiền lành và tốt bụng.' },
      { id: 'd', text: 'Em gọi điện hỏi thăm sức khoẻ ông bà.' },
    ],
    correct: 'd',
    explanation: 'Câu D nêu hoạt động "gọi điện hỏi thăm sức khoẻ ông bà". Câu A và C là câu nêu đặc điểm; câu B là câu giới thiệu.',
  }),
  tntvMc({
    de: 7,
    cau: 7,
    difficulty: 'van_dung',
    prompt: 'Bức tranh nào dưới đây thích hợp để minh hoạ cho khổ thơ sau?',
    contextPassage:
      'Màn đêm huyền diệu, nên thơ\nĐom đóm thắp sáng đôi bờ dịu êm\nThêm ngàn sao nữa đã lên\nRì rào ngọn gió, êm đềm sương rơi.\n(Theo Trà My)',
    options: [
      { id: 'a', text: 'Tranh A', imageUrl: '/assets/tntv-xa-4/d7_c7_a_luy_tre.jpg' },
      { id: 'b', text: 'Tranh B', imageUrl: '/assets/tntv-xa-4/d7_c7_b_khoi_chieu.jpg' },
      { id: 'c', text: 'Tranh C', imageUrl: '/assets/tntv-xa-4/d7_c7_c_lang_dem.jpg' },
      { id: 'd', text: 'Tranh D', imageUrl: '/assets/tntv-xa-4/d7_c7_d_dom_dom_sao.jpg' },
    ],
    correct: 'd',
    explanation: 'Bức tranh D thể hiện rõ màn đêm huyền diệu với hàng ngàn vì sao trên trời và những đốm sáng đom đóm lấp lánh đôi bờ.',
  }),
  tntvMc({
    de: 7,
    cau: 8,
    prompt: 'Câu tục ngữ nào dưới đây khuyên chúng ta nên coi trọng giá trị, phẩm chất bên trong hơn vẻ bề ngoài?',
    options: [
      { id: 'a', text: 'Cây ngay không sợ chết đứng.' },
      { id: 'b', text: 'Tay làm hàm nhai, tay quai miệng trễ.' },
      { id: 'c', text: 'Tốt gỗ hơn tốt nước sơn.' },
      { id: 'd', text: 'Cái răng, cái tóc là góc con người.' },
    ],
    correct: 'c',
    explanation: 'Câu tục ngữ "Tốt gỗ hơn tốt nước sơn." khuyên con người coi trọng giá trị, phẩm chất tốt đẹp bên trong hơn hình thức hào nhoáng bên ngoài.',
  }),
  tntvMc({
    de: 7,
    cau: 9,
    prompt: 'Tiếng "chủ" ghép với tiếng nào dưới đây để tạo thành danh từ?',
    options: [
      { id: 'a', text: 'trì' },
      { id: 'b', text: 'động' },
      { id: 'c', text: 'yếu' },
      { id: 'd', text: 'tịch' },
    ],
    correct: 'd',
    explanation: '"Chủ tịch" là danh từ chỉ người đứng đầu một cơ quan, tổ chức hoặc nhà nước. Còn "chủ trì" là động từ; "chủ động, chủ yếu" là tính từ.',
  }),
  tntvMc({
    de: 7,
    cau: 10,
    difficulty: 'van_dung',
    prompt: 'Câu văn nào sử dụng biện pháp so sánh và nhân hoá miêu tả đúng hình ảnh sau?',
    imageUrl: '/assets/tntv-xa-4/d7_c13_bien_cay_dua.jpg',
    imageCaption: 'Hình minh hoạ: Hàng dừa nghiêng bóng bên bờ biển xanh, nắng sáng rực rỡ',
    options: [
      { id: 'a', text: 'Những con sóng ngày đêm vỗ rì rào vào bờ cát trắng mịn.' },
      { id: 'b', text: 'Dưới ánh nắng vàng tươi của mùa hè, nước biển càng trở nên trong xanh và mát rượi hơn.' },
      { id: 'c', text: 'Trong ánh nắng ban mai, bãi cát trải dài như một tấm thảm vàng lấp lánh.' },
      { id: 'd', text: 'Cây dừa xoè những tàu lá xanh ra đón gió như chiếc lược lớn chải vào mái tóc mây trắng bồng bềnh.' },
    ],
    correct: 'd',
    explanation:
      'Câu D vừa sử dụng biện pháp nhân hoá (cây dừa "xoè tàu lá ra đón gió", "chải vào mái tóc mây") vừa sử dụng biện pháp so sánh ("như chiếc lược lớn"). (Trong tài liệu PDF gốc câu này được in lệch số là Câu 13 ngay sau Câu 9).',
  }),
  tntvMc({
    de: 7,
    cau: 11,
    prompt: 'Thành ngữ, tục ngữ nào dưới đây có thể thay thế cho phần in đậm trong câu văn sau?',
    contextPassage: 'Cô Hương là một người chăm chỉ, **ăn ở ngay thẳng, thật thà, không bao giờ gian dối**.',
    options: [
      { id: 'a', text: 'Hiền như bụt' },
      { id: 'b', text: 'Ăn ngay nói thẳng' },
      { id: 'c', text: 'Trên kính dưới nhường' },
      { id: 'd', text: 'Nhường cơm sẻ áo' },
    ],
    correct: 'b',
    explanation: '"Ăn ngay nói thẳng" có nghĩa là sống trung thực, ngay thẳng, thật thà, không gian dối. (Câu 10 trong bản PDF gốc).',
  }),
  tntvMultiChoice({
    de: 7,
    cau: 12,
    difficulty: 'nang_cao',
    prompt: 'Đọc đoạn văn dưới đây và xác định các nhận định Đúng hoặc Sai:',
    contextPassage:
      '(1) Hoa sầu riêng trổ vào cuối năm. (2) Gió đưa hương **thơm ngát** như hương cau, hương bưởi toả khắp khu vườn. (3) Hoa đậu từng chùm, màu trắng ngà. (4) Cánh hoa nhỏ như vảy cá, hao hao giống cánh sen con, **lác đác** vài nhụy, **li ti** giữa những cánh hoa. (5) Mỗi cuống hoa ra một trái. (6) Nhìn trái sầu riêng **lủng lẳng** dưới cành trông giống những tổ kiến. (7) Mùa trái rộ vào dạo tháng Tư, tháng Năm ta.\n(Mai Văn Tạo)',
    statements: [
      {
        id: 'a',
        label: 'A',
        text: 'Đoạn văn trên có 3 câu sử dụng biện pháp so sánh.',
        isTrue: true,
        explanation: 'Có 3 câu so sánh là câu (2) "như hương cau, hương bưởi", câu (4) "nhỏ như vảy cá, hao hao giống cánh sen con" và câu (6) "trông giống những tổ kiến".',
      },
      {
        id: 'b',
        label: 'B',
        text: 'Tất cả các từ in đậm là tính từ.',
        isTrue: true,
        explanation: 'Cả 4 từ in đậm ("thơm ngát, lác đác, li ti, lủng lẳng") đều là tính từ miêu tả đặc điểm mùi hương, mật độ, kích thước, trạng thái.',
      },
      {
        id: 'c',
        label: 'C',
        text: 'Câu số (6) có sử dụng biện pháp nhân hoá.',
        isTrue: false,
        explanation: 'Câu (6) chỉ sử dụng biện pháp so sánh ("trông giống những tổ kiến"), không có nhân hoá.',
      },
      {
        id: 'd',
        label: 'D',
        text: 'Câu số (2) và (4) là câu nêu hoạt động.',
        isTrue: false,
        explanation: 'Câu (4) miêu tả hình dáng cánh hoa, nhuỵ hoa — là câu nêu đặc điểm, không phải câu nêu hoạt động.',
      },
      {
        id: 'e',
        label: 'E',
        text: 'Tất cả các từ in đậm là động từ.',
        isTrue: false,
        explanation: 'Các từ in đậm là tính từ, không phải động từ. (Câu 11 trong bản PDF gốc).',
      },
    ],
  }),
  tntvFill({
    de: 7,
    cau: 13,
    prompt: 'Chọn từ thích hợp trong ngoặc để điền vào chỗ trống sau:',
    contextPassage:
      '(đã, sẽ, đang)\nEm (1)..... đi dã ngoại vào cuối tuần nếu trời nắng đẹp.\nChị em tôi (2)..... nấu cơm cho cả nhà thì mẹ về.\nChị Hoa (3)..... tặng một bình hoa vào sinh nhật năm ngoái của mẹ.',
    expression: 'Điền đã, sẽ, đang vào 3 chỗ trống',
    steps: [
      { label: 'Chỗ trống (1) — "... đi dã ngoại vào cuối tuần"', placeholder: 'đã / sẽ / đang', accepted: ['sẽ'], display: 'sẽ' },
      { label: 'Chỗ trống (2) — "... nấu cơm ... thì mẹ về"', placeholder: 'đã / sẽ / đang', accepted: ['đang'], display: 'đang' },
      { label: 'Chỗ trống (3) — "... tặng ... năm ngoái"', placeholder: 'đã / sẽ / đang', accepted: ['đã'], display: 'đã' },
    ],
    explanation: 'Cuối tuần (tương lai) dùng "sẽ"; hoạt động diễn ra lúc mẹ về dùng "đang"; năm ngoái (quá khứ) dùng "đã". (Câu 12 trong bản PDF gốc).',
  }),
  tntvFill({
    de: 7,
    cau: 14,
    prompt: 'Chọn các từ thích hợp trong ngoặc điền vào chỗ trống sau:',
    contextPassage:
      '(chú giải, chú ý)\nTừ (1)..... có nghĩa là "lưu ý, để tâm đến một cách thường xuyên".\nTừ (2)..... có nghĩa là "ghi phụ thêm để giải thích cho rõ".',
    expression: 'Điền chú ý, chú giải',
    steps: [
      { label: 'Chỗ trống (1) — "lưu ý, để tâm..."', placeholder: 'Nhập từ...', accepted: ['chú ý'], display: 'chú ý' },
      { label: 'Chỗ trống (2) — "ghi phụ thêm để giải thích..."', placeholder: 'Nhập từ...', accepted: ['chú giải'], display: 'chú giải' },
    ],
    explanation: '"Chú ý" là lưu ý, để tâm đến; "chú giải" là ghi phụ thêm để giải thích rõ nghĩa. (Câu 13 trong bản PDF gốc).',
  }),
  tntvFill({
    de: 7,
    cau: 15,
    difficulty: 'van_dung',
    prompt: 'Điền dấu câu thích hợp (. / ?) vào đoạn hội thoại sau:',
    contextPassage:
      'Nghỉ hè, Hoa được bố cho về quê thăm ông bà(1)..... Đến sân nhà, Hoa chạy ào đến:\n' +
      '- Cháu chào ông bà! Ông bà có khoẻ không ạ(2).....\n' +
      'Ông đáp:\n' +
      '- Ông bà vẫn khoẻ. Cháu độ này học hành thế nào(3).....\n' +
      'Hoa đáp:\n' +
      '- Năm nay cháu được học sinh Giỏi ạ. Cháu được nhiều điểm mười lắm.',
    expression: 'Điền dấu chấm (.) hoặc dấu chấm hỏi (?)',
    steps: [
      { label: 'Dấu câu (1) — cuối câu kể đầu tiên', placeholder: '. hoặc ?', accepted: ['.'], display: '.' },
      { label: 'Dấu câu (2) — cuối lời hỏi của Hoa', placeholder: '. hoặc ?', accepted: ['?'], display: '?' },
      { label: 'Dấu câu (3) — cuối lời hỏi của Ông', placeholder: '. hoặc ?', accepted: ['?'], display: '?' },
    ],
    explanation: 'Chỗ trống (1) kết thúc câu kể nên dùng dấu chấm (.); chỗ trống (2) và (3) kết thúc câu hỏi nên dùng dấu chấm hỏi (?). (Câu 14 trong bản PDF gốc).',
  }),
  tntvFill({
    de: 7,
    cau: 16,
    difficulty: 'nang_cao',
    prompt: 'Điền số thích hợp vào chỗ trống:',
    contextPassage:
      'Bàn tay con nắm tay cha\nBàn tay Bác ấm vào da vào lòng.\nBác ngồi đó, lớn mênh mông\nTrời xanh biển rộng ruộng đồng nước non…\n(Tố Hữu)\nĐoạn thơ trên có (1)..... tính từ.',
    expression: 'Đếm số tính từ trong đoạn thơ',
    steps: [
      { label: 'Số tính từ trong đoạn thơ', placeholder: 'Nhập số...', accepted: ['4', '5'], display: '4' },
    ],
    explanation:
      'Theo đáp án bộ đề gốc, đoạn thơ có 4 tính từ in đậm là: "lớn, mênh mông, xanh, rộng" (nếu tính thêm từ "ấm" trong "ấm vào da vào lòng" thì hệ thống cũng chấp nhận đáp án 5). (Câu 15 trong bản PDF gốc).',
  }),
  tntvFill({
    de: 7,
    cau: 17,
    prompt: 'Tìm từ viết sai chính tả trong đoạn thơ sau và sửa lại cho đúng:',
    contextPassage:
      'Rồi cơn mưa sẽ tạnh\nHoa xinh khoe sắc hồng\nChú bướm trao cánh mỏng\nGiữa nắng vàng mênh mông.\n(Theo Nguyễn Lãm Thắng)\nTừ viết sai chính tả là từ (1)....., sửa lại là (2).....',
    expression: 'Tìm và sửa lỗi chính tả ch/tr',
    steps: [
      { label: 'Từ viết sai chính tả', placeholder: 'Nhập từ sai...', accepted: ['trao'], display: 'trao' },
      { label: 'Sửa lại cho đúng', placeholder: 'Nhập từ đúng...', accepted: ['chao'], display: 'chao' },
    ],
    explanation: 'Động tác nghiêng cánh lượn qua lại của chú bướm là "chao" (chao cánh mỏng), không viết "trao" (trao tặng). (Câu 16 trong bản PDF gốc).',
  }),
  tntvFill({
    de: 7,
    cau: 18,
    prompt: 'Điền cặp từ có nghĩa trái ngược nhau để hoàn thành thành ngữ sau:',
    contextPassage: 'Chân (1)..... đá (2)......',
    expression: 'Điền cặp từ trái nghĩa',
    steps: [
      { label: 'Chỗ trống (1) — "Chân ..."', placeholder: 'Nhập 1 tiếng...', accepted: ['cứng'], display: 'cứng' },
      { label: 'Chỗ trống (2) — "đá ..."', placeholder: 'Nhập 1 tiếng...', accepted: ['mềm'], display: 'mềm' },
    ],
    explanation: 'Thành ngữ "Chân cứng đá mềm" với cặp từ trái nghĩa "cứng – mềm", dùng để chúc ai đó đi đường bình an, vượt qua mọi khó khăn. (Câu 17 trong bản PDF gốc).',
  }),
  tntvFill({
    de: 7,
    cau: 19,
    difficulty: 'van_dung',
    prompt: 'Điền số thích hợp vào chỗ trống:',
    contextPassage: 'Từ các tiếng "hoạ, minh, chứng, cứ" có thể ghép được tất cả (1)..... từ.',
    expression: 'Đếm số từ ghép được',
    steps: [
      { label: 'Số từ ghép được', placeholder: 'Nhập số...', accepted: ['4'], display: '4' },
    ],
    explanation: 'Từ 4 tiếng "hoạ, minh, chứng, cứ" có thể ghép được 4 từ có nghĩa: "minh hoạ", "chứng minh", "chứng cứ", "minh chứng". (Câu 18 trong bản PDF gốc).',
  }),
  tntvFill({
    de: 7,
    cau: 20,
    difficulty: 'van_dung',
    prompt: 'Sắp xếp các chữ cái trong hình sau thành từ có nghĩa:',
    imageUrl: '/assets/tntv-xa-4/o_chu_moi_truong.jpg',
    imageCaption: 'Các ô chữ cần ghép: m, ư, ờ, n, g, t, r, ô, i',
    contextPassage: 'Đáp án: từ (1).....',
    expression: 'Ghép 9 chữ cái thành từ có nghĩa',
    steps: [
      { label: 'Từ ghép được', placeholder: 'Nhập từ gồm 2 tiếng...', accepted: ['môi trường'], display: 'môi trường' },
    ],
    explanation: 'Sắp xếp các chữ cái "m, ư, ờ, n, g, t, r, ô, i" ta được từ "môi trường". (Câu 19 trong bản PDF gốc).',
  }),
  tntvFill({
    de: 7,
    cau: 21,
    difficulty: 'van_dung',
    prompt: 'Giải câu đố sau:',
    contextPassage:
      'Giữ nguyên ngược nghĩa với "già"\nThêm sắc vật dụng mà ta đội đầu.\nTừ thêm sắc là từ gì?\nĐáp án: từ (1).....',
    expression: 'Tìm từ thêm dấu sắc',
    steps: [
      { label: 'Từ thêm dấu sắc', placeholder: 'Nhập 1 tiếng...', accepted: ['nón'], display: 'nón' },
    ],
    explanation: 'Giữ nguyên là "non" (trái nghĩa với "già"); thêm dấu sắc thành "nón" (vật dụng đội đầu). (Câu 20 trong bản PDF gốc).',
  }),
  tntvMatch({
    de: 7,
    cau: 22,
    prompt: 'Đọc đoạn văn sau và nối hai vế với nhau để tạo thành câu văn thích hợp:',
    contextPassage:
      'Bầu trời bỗng nhiên tối sầm lại. Những đám mây xám xịt, mọng nước trĩu thấp nặng nề như sắp sà xuống mặt đất. Gió thổi mạnh, thốc đám bụi cuộn tròn bay lên cao, rồi lại tung chúng ra, rắc xuống mặt đường. Chớp thi nhau loé lên nhoang nhoáng. Sấm ì ầm rung chuyển cả đất trời. Cây cối lao xao, xào xạc, những chiếc lá già úa không trụ được, rời cành rồi lượn bay theo gió.\n(Sưu tầm)',
    leftColumnTitle: 'Sự vật / Hiện tượng',
    rightColumnTitle: 'Đặc điểm, hoạt động miêu tả',
    pairs: [
      { id: 'p1', left: 'Những đám mây', right: 'xám xịt, trĩu thấp, nặng nề như sắp sà xuống mặt đất.' },
      { id: 'p2', left: 'Sấm', right: 'ì ầm, rung chuyển cả đất trời.' },
      { id: 'p3', left: 'Gió', right: 'thốc đám bụi cuộn tròn bay lên cao.' },
      { id: 'p4', left: 'Bầu trời', right: 'trở nên tối sầm lại.' },
    ],
    rightOrder: ['p1', 'p3', 'p4', 'p2'],
    explanation:
      'Đối chiếu đoạn văn: Những đám mây – xám xịt, trĩu thấp, nặng nề...; Sấm – ì ầm, rung chuyển cả đất trời; Gió – thốc đám bụi cuộn tròn bay lên cao; Bầu trời – trở nên tối sầm lại. (Câu 21 trong bản PDF gốc).',
  }),
  tntvClassify({
    de: 7,
    cau: 23,
    difficulty: 'van_dung',
    prompt: 'Hãy xếp các từ sau vào nhóm thích hợp:',
    items: [
      { id: 'i1', label: 'tận tuỵ' },
      { id: 'i2', label: 'cửa hàng' },
      { id: 'i3', label: 'buôn bán' },
      { id: 'i4', label: 'đông đúc' },
      { id: 'i5', label: 'đa dạng' },
      { id: 'i6', label: 'chữa bệnh' },
      { id: 'i7', label: 'bưu điện' },
      { id: 'i8', label: 'bệnh viện' },
      { id: 'i9', label: 'kinh doanh' },
    ],
    zones: [
      { id: 'z_dt', label: 'Danh từ', acceptedItemIds: ['i2', 'i7', 'i8'] },
      { id: 'z_dongt', label: 'Động từ', acceptedItemIds: ['i3', 'i6', 'i9'] },
      { id: 'z_tt', label: 'Tính từ', acceptedItemIds: ['i1', 'i4', 'i5'] },
    ],
    explanation:
      'Danh từ: cửa hàng, bưu điện, bệnh viện. Động từ: buôn bán, chữa bệnh, kinh doanh. Tính từ: đông đúc, đa dạng, tận tuỵ. (Câu 22 trong bản PDF gốc).',
  }),
  tntvClassify({
    de: 7,
    cau: 24,
    difficulty: 'van_dung',
    prompt: 'Hãy xếp các cặp từ sau vào nhóm thích hợp:',
    items: [
      { id: 'p1', label: 'trăn trở - trằn trọc' },
      { id: 'p2', label: 'điềm đạm - nóng vội' },
      { id: 'p3', label: 'bắt đầu - kết thúc' },
      { id: 'p4', label: 'khó khăn - gian lao' },
      { id: 'p5', label: 'thuận lợi - khó khăn' },
      { id: 'p6', label: 'khước từ - từ chối' },
    ],
    zones: [
      { id: 'z_trai', label: 'Cặp từ có nghĩa trái ngược nhau', acceptedItemIds: ['p2', 'p3', 'p5'] },
      { id: 'z_giong', label: 'Cặp từ có nghĩa giống nhau', acceptedItemIds: ['p1', 'p4', 'p6'] },
    ],
    explanation:
      'Trái ngược nhau: điềm đạm – nóng vội, bắt đầu – kết thúc, thuận lợi – khó khăn. Giống nhau: trăn trở – trằn trọc, khó khăn – gian lao, khước từ – từ chối. (Câu 23 trong bản PDF gốc).',
  }),
  tntvOrder({
    de: 7,
    cau: 25,
    prompt: 'Sắp xếp các tiếng sau thành một câu văn hoàn chỉnh:',
    words: ['Em', 'tham', 'gia', 'bộ', 'học.', 'câu', 'văn', 'lạc'],
    correctSentence: 'Em tham gia câu lạc bộ văn học.',
    explanation: 'Ghép đúng thứ tự các tiếng tạo thành câu: "Em tham gia câu lạc bộ văn học." (Câu 24 trong bản PDF gốc).',
  }),
  tntvOrder({
    de: 7,
    cau: 26,
    difficulty: 'van_dung',
    prompt: 'Sắp xếp các câu/ý sau thành một đoạn văn miêu tả cây cam hoàn chỉnh:',
    words: [
      'Lá cam non màu xanh cốm, khi già chuyển sang màu xanh đậm trông như',
      'những giọt nước xanh khổng lồ óng ánh dưới nắng.',
      'Cây cam quê tôi không lớn nhưng thân cây vững chãi, chắc khoẻ.',
      'Cành cam khẳng khiu gầy guộc mà dẻo dai lạ thường.',
      'Từ thân cây, toả ra các nhánh lớn như những cánh tay hướng về các phía.',
      'Trên cành phủ đầy lá dày rậm rạp, loà xoà.',
    ],
    correctSentence:
      'Cây cam quê tôi không lớn nhưng thân cây vững chãi, chắc khoẻ. Từ thân cây, toả ra các nhánh lớn như những cánh tay hướng về các phía. Cành cam khẳng khiu gầy guộc mà dẻo dai lạ thường. Trên cành phủ đầy lá dày rậm rạp, loà xoà. Lá cam non màu xanh cốm, khi già chuyển sang màu xanh đậm trông như những giọt nước xanh khổng lồ óng ánh dưới nắng.',
    explanation:
      'Trình tự miêu tả từ bao quát đến từng bộ phận: thân cây (1) → nhánh lớn (2) → cành cam (3) → tán lá trên cành (4) → màu sắc lá non – lá già (5–6). (Câu 25 trong bản PDF gốc).',
  }),
  tntvFill({
    de: 7,
    cau: 27,
    prompt: 'Chọn từ thích hợp trong ngoặc điền vào chỗ trống để hoàn thành đoạn văn miêu tả hình ảnh sau:',
    imageUrl: '/assets/tntv-xa-4/d7_c26_ruong_ngo_thac.jpg',
    imageCaption: 'Hình minh hoạ: Ruộng ngô xanh mướt trên triền núi và dòng thác tung bọt trắng xoá',
    contextPassage:
      '(xanh mướt, trắng xoá)\nNhững ruộng ngô (1)..... trải rộng khắp triền núi. Xa xa, con thác tung bọt (2)..... như một dải tóc của núi rừng Tây Bắc.',
    expression: 'Chọn từ trong (xanh mướt, trắng xoá)',
    steps: [
      { label: 'Chỗ trống (1) — "Những ruộng ngô ..."', placeholder: 'Nhập từ...', accepted: ['xanh mướt'], display: 'xanh mướt' },
      { label: 'Chỗ trống (2) — "con thác tung bọt ..."', placeholder: 'Nhập từ...', accepted: ['trắng xoá', 'trắng xóa'], display: 'trắng xoá' },
    ],
    explanation: 'Đoạn văn hoàn chỉnh: "Những ruộng ngô xanh mướt trải rộng khắp triền núi. Xa xa, con thác tung bọt trắng xoá như một dải tóc của núi rừng Tây Bắc." (Câu 26 trong bản PDF gốc).',
  }),
  tntvMc({
    de: 7,
    cau: 28,
    prompt: 'Nhóm từ nào dưới đây chỉ gồm danh từ?',
    options: [
      { id: 'a', text: 'quan sát, tìm hiểu' },
      { id: 'b', text: 'nhân viên, văn phòng' },
      { id: 'c', text: 'thống kê, tra cứu' },
      { id: 'd', text: 'gom góp, chia sẻ' },
    ],
    correct: 'b',
    explanation: '"Nhân viên" (chỉ người) và "văn phòng" (chỉ địa điểm/nơi làm việc) đều là danh từ. Các nhóm A, C, D đều là động từ.',
  }),
  tntvMc({
    de: 7,
    cau: 29,
    prompt: 'Từ nào dưới đây chứa tiếng "tài" có nghĩa là "tiền của"?',
    options: [
      { id: 'a', text: 'tài ba' },
      { id: 'b', text: 'tài hoa' },
      { id: 'c', text: 'tài nguyên' },
      { id: 'd', text: 'tài năng' },
    ],
    correct: 'c',
    explanation: 'Trong "tài nguyên", tiếng "tài" có nghĩa là của cải, nguồn lợi (tiền của). Còn trong "tài ba, tài hoa, tài năng", tiếng "tài" chỉ khả năng giỏi giang.',
  }),
  tntvMc({
    de: 7,
    cau: 30,
    prompt: 'Câu tục ngữ nào dưới đây khuyên người ta không nản lòng khi gặp khó khăn?',
    options: [
      { id: 'a', text: 'Trăm nghe không bằng một thấy.' },
      { id: 'b', text: 'Đứng núi này trông núi nọ.' },
      { id: 'c', text: 'Chớ thấy sóng cả mà rã tay chèo.' },
      { id: 'd', text: 'Học ăn, học nói, học gói, học mở.' },
    ],
    correct: 'c',
    explanation: '"Chớ thấy sóng cả mà rã tay chèo." khuyên con người giữ vững ý chí, kiên trì, không nản lòng bỏ cuộc khi gặp thử thách, gian nan.',
  }),

  // =========================================================================
  // ĐỀ SỐ 8 (30 câu)
  // =========================================================================
  tntvMc({
    de: 8,
    cau: 1,
    prompt: 'Từ nào dưới đây có nghĩa giống với từ "yêu cầu"?',
    options: [
      { id: 'a', text: 'đề nghị' },
      { id: 'b', text: 'đề tài' },
      { id: 'c', text: 'đề cao' },
      { id: 'd', text: 'đề bài' },
    ],
    correct: 'a',
    explanation: '"Đề nghị" và "yêu cầu" đều có nghĩa nêu ra mong muốn, ý kiến để người khác xem xét, thực hiện.',
  }),
  tntvMc({
    de: 8,
    cau: 2,
    prompt: 'Từ nào dưới đây viết sai chính tả?',
    options: [
      { id: 'a', text: 'chân thành' },
      { id: 'b', text: 'tổ chức' },
      { id: 'c', text: 'trấp hành' },
      { id: 'd', text: 'trao tặng' },
    ],
    correct: 'c',
    explanation: '"trấp hành" viết sai chính tả, viết đúng phải là "chấp hành".',
  }),
  tntvMc({
    de: 8,
    cau: 3,
    prompt: 'Bạn Nam nhìn thấy các em nhỏ đang đá bóng trên đường nên muốn nhắc nhở. Trong tình huống này, Nam nên nói như thế nào?',
    options: [
      { id: 'a', text: 'Các em đừng đá bóng dưới lòng đường!' },
      { id: 'b', text: 'Các em chơi đá bóng có vui không?' },
      { id: 'c', text: 'Các em nên đá bóng ở đây!' },
      { id: 'd', text: 'Các em cho anh chơi cùng với!' },
    ],
    correct: 'a',
    explanation: 'Đá bóng dưới lòng đường rất nguy hiểm cho an toàn giao thông nên Nam cần nhắc nhở: "Các em đừng đá bóng dưới lòng đường!".',
  }),
  tntvMc({
    de: 8,
    cau: 4,
    difficulty: 'van_dung',
    prompt: 'Đoạn thơ nào dưới đây sử dụng biện pháp nhân hoá?',
    options: [
      {
        id: 'a',
        text: 'Chim hót rung rinh cành khế / Hoa rơi tím cả cầu ao / Mấy chú rô ron ngơ ngác / Tưởng trời đang đổ mưa sao. (Trần Đăng Khoa)',
      },
      {
        id: 'b',
        text: 'Yêu từng dặm dài đất nước / Em mơ về con đường xa / Bốn mùa còn bao mơ ước / Ở phía chân trời bao la. (Nguyễn Lãm Thắng)',
      },
      {
        id: 'c',
        text: 'Sân nhà em sáng quá / Nhờ ánh trăng sáng ngời / Trăng tròn như cái đĩa / Lơ lửng mà không rơi. (Nhược Thuỷ)',
      },
      {
        id: 'd',
        text: 'Cây từng ngày vươn lên / Con đường thêm bóng mát / Hoa toả hương thơm ngát / Bướm lượn vòng quanh quanh. (Nguyễn Lãm Thắng)',
      },
    ],
    correct: 'a',
    explanation: 'Đoạn thơ A nhân hoá cá rô ron bằng cách gọi là "mấy chú" và tả trạng thái, suy nghĩ như người ("ngơ ngác", "tưởng trời đang đổ mưa sao").',
  }),
  tntvMc({
    de: 8,
    cau: 5,
    prompt: 'Câu nào dưới đây là câu nêu đặc điểm?',
    options: [
      { id: 'a', text: 'Vào ngày sinh nhật, bố tặng em một chú gấu bông.' },
      { id: 'b', text: 'Món quà bố tặng em rất đẹp và ý nghĩa.' },
      { id: 'c', text: 'Chú gấu bông đó là món quà bố tặng em.' },
      { id: 'd', text: 'Em ôm chú gấu bông vào lòng và âu yếm.' },
    ],
    correct: 'b',
    explanation: 'Câu B nêu đặc điểm của món quà ("rất đẹp và ý nghĩa"). Câu A và D là câu nêu hoạt động; câu C là câu giới thiệu.',
  }),
  tntvMc({
    de: 8,
    cau: 6,
    difficulty: 'van_dung',
    prompt: 'Bức tranh nào dưới đây thích hợp để minh hoạ cho khổ thơ sau?',
    contextPassage:
      'Bóng đa mát rượi đường quê\nBầy trâu thong thả no nê về làng\nLuỹ tre hát ru mơ màng\nReo vui đồng lúa hè sang gió về.\n(Theo Trà My)',
    options: [
      { id: 'a', text: 'Tranh A', imageUrl: '/assets/tntv-xa-4/d8_c6_a_bay_trau_bong_da.jpg' },
      { id: 'b', text: 'Tranh B', imageUrl: '/assets/tntv-xa-4/d8_c6_b_cay_da_ganh_hang.jpg' },
      { id: 'c', text: 'Tranh C', imageUrl: '/assets/tntv-xa-4/d8_c6_c_hoang_hon_ruong.jpg' },
      { id: 'd', text: 'Tranh D', imageUrl: '/assets/tntv-xa-4/d8_c6_d_trau_luy_tre.jpg' },
    ],
    correct: 'a',
    explanation: 'Bức tranh A khắc hoạ đầy đủ bóng đa toả mát, bầy trâu thong thả về làng, luỹ tre xanh và cánh đồng lúa quê hương.',
  }),
  tntvMc({
    de: 8,
    cau: 7,
    prompt: '"Bạn thân em" có thể ghép với đáp án nào dưới đây để tạo thành câu nêu đặc điểm?',
    options: [
      { id: 'a', text: 'rất hoạt bát, đáng yêu' },
      { id: 'b', text: 'là Hà Thu' },
      { id: 'c', text: 'rủ em đi vẽ tranh' },
      { id: 'd', text: 'là học sinh giỏi nhất lớp' },
    ],
    correct: 'a',
    explanation: '"Bạn thân em rất hoạt bát, đáng yêu." là câu nêu đặc điểm tính cách. Phương án B, D là câu giới thiệu; phương án C là câu nêu hoạt động.',
  }),
  tntvMc({
    de: 8,
    cau: 8,
    prompt: 'Câu văn nào dưới đây sử dụng biện pháp so sánh miêu tả đúng hình ảnh sau?',
    imageUrl: '/assets/tntv-xa-4/d8_c8_chu_buom.jpg',
    imageCaption: 'Hình minh hoạ: Chú bướm nhiều màu sắc rực rỡ trong khu vườn',
    options: [
      { id: 'a', text: 'Chú bướm khoác lên mình tấm áo sặc sỡ, đón chào mùa xuân sang.' },
      { id: 'b', text: 'Chú bướm như một chiếc nơ nhỏ nhiều màu trong khu vườn.' },
      { id: 'c', text: 'Chú bướm bay dập dờn trong khu vườn nhỏ để hút mật.' },
      { id: 'd', text: 'Đôi cánh của chú bướm mỏng tang, sặc sỡ nhiều màu sắc.' },
    ],
    correct: 'b',
    explanation: 'Câu B sử dụng biện pháp so sánh với từ so sánh "như": "Chú bướm như một chiếc nơ nhỏ nhiều màu trong khu vườn."',
  }),
  tntvMc({
    de: 8,
    cau: 9,
    prompt: 'Tiếng "hợp" ghép với tiếng nào dưới đây để tạo thành tính từ?',
    options: [
      { id: 'a', text: 'lí' },
      { id: 'b', text: 'tác' },
      { id: 'c', text: 'lực' },
      { id: 'd', text: 'nhất' },
    ],
    correct: 'a',
    explanation: '"Hợp lí" (đúng với lẽ phải, có lí) là tính từ. Còn "hợp tác, hợp lực, hợp nhất" đều là động từ.',
  }),
  tntvMc({
    de: 8,
    cau: 10,
    prompt: 'Từ nào dưới đây viết đúng chính tả?',
    options: [
      { id: 'a', text: 'liềm lở' },
      { id: 'b', text: 'tính lết' },
      { id: 'c', text: 'lức lở' },
      { id: 'd', text: 'lan can' },
    ],
    correct: 'd',
    explanation: '"Lan can" viết đúng chính tả. Các từ còn lại viết sai (đúng là: niềm nở, tính nết, nức nở).',
  }),
  tntvMc({
    de: 8,
    cau: 11,
    prompt: 'Câu ca dao, tục ngữ nào dưới đây khuyên chúng ta nên có tinh thần đoàn kết, tương trợ lẫn nhau?',
    options: [
      { id: 'a', text: 'Một cây làm chẳng nên non / Ba cây chụm lại nên hòn núi cao.' },
      { id: 'b', text: 'Con người có tổ, có tông / Như cây có cội, như sông có nguồn.' },
      { id: 'c', text: 'Nói lời phải giữ lấy lời / Đừng như con bướm đậu rồi lại bay.' },
      { id: 'd', text: 'Dù ai nói ngả, nói nghiêng / Lòng ta vẫn vững như kiềng ba chân.' },
    ],
    correct: 'a',
    explanation: '"Một cây làm chẳng nên non / Ba cây chụm lại nên hòn núi cao." đề cao sức mạnh của tinh thần đoàn kết, gắn bó, tương trợ lẫn nhau.',
  }),
  tntvMc({
    de: 8,
    cau: 12,
    prompt: 'Câu văn nào miêu tả đúng hình ảnh sau?',
    imageUrl: '/assets/tntv-xa-4/d8_c12_vinh_ha_long.jpg',
    imageCaption: 'Hình minh hoạ: Cảnh vịnh Hạ Long với núi đá vôi và tàu thuyền qua lại trên mặt nước xanh',
    options: [
      { id: 'a', text: 'Con sông chảy uốn lượn qua những xóm làng, đồng ruộng quê hương.' },
      { id: 'b', text: 'Trên mặt nước trong xanh của vịnh Hạ Long, tàu thuyền qua lại tấp nập như con thoi.' },
      { id: 'c', text: 'Con sông quê hương trong vắt, xanh biếc mỗi khi hè sang.' },
    ],
    correct: 'b',
    explanation: 'Bức ảnh chụp cảnh vịnh Hạ Long với những đảo đá nhấp nhô và nhiều tàu thuyền qua lại trên mặt nước xanh.',
  }),
  tntvMc({
    de: 8,
    cau: 13,
    prompt: 'Thành ngữ, tục ngữ nào dưới đây có thể thay thế cho phần in đậm trong câu văn sau?',
    contextPassage:
      'Mẹ dặn em phải biết trân trọng hạt gạo vì người nông dân phải **trải qua nhiều vất vả, khổ cực** mới có thể làm ra nó.',
    options: [
      { id: 'a', text: 'Non sông gấm vóc' },
      { id: 'b', text: 'Rừng vàng biển bạc' },
      { id: 'c', text: 'Dầm mưa dãi nắng' },
      { id: 'd', text: 'Mưa thuận gió hoà' },
    ],
    correct: 'c',
    explanation: '"Dầm mưa dãi nắng" diễn tả nỗi vất vả, cực nhọc ngoài trời của người nông dân để làm ra hạt gạo.',
  }),
  tntvMc({
    de: 8,
    cau: 14,
    difficulty: 'van_dung',
    prompt: 'Câu văn nào sử dụng biện pháp so sánh và nhân hoá miêu tả đúng hình ảnh sau?',
    imageUrl: '/assets/tntv-xa-4/d8_c14_canh_dong_dan_co.jpg',
    imageCaption: 'Hình minh hoạ: Cánh đồng lúa xanh rộng mênh mông và đàn cò trắng đang kiếm ăn',
    options: [
      { id: 'a', text: 'Trên cánh đồng rộng bao la như tấm thảm xanh, đàn cò chăm chỉ bắt tép.' },
      { id: 'b', text: 'Cánh đồng quê hương xanh mướt màu xanh của lúa non.' },
      { id: 'c', text: 'Cánh cò trắng phau, sải rộng trên cánh đồng bao la.' },
      { id: 'd', text: 'Mấy chú cò lội bì bõm dưới nước, mò tôm bắt tép đem về cho bầy con nhỏ.' },
    ],
    correct: 'a',
    explanation: 'Câu A vừa có so sánh ("cánh đồng rộng bao la như tấm thảm xanh") vừa có nhân hoá ("đàn cò chăm chỉ bắt tép") và miêu tả đúng bức tranh.',
  }),
  tntvMultiChoice({
    de: 8,
    cau: 15,
    difficulty: 'nang_cao',
    prompt: 'Đọc đoạn văn dưới đây và xác định các nhận định Đúng hoặc Sai:',
    contextPassage:
      '(1) Giữa những ngày hè **oi ả** thế này, còn gì tuyệt hơn là một buổi tối gió lộng. (2) Không cần phải chờ lâu, chỉ cần nhìn thấy ánh mặt trời **đỏ ối** buổi hoàng hôn sắp tắt, những cơn gió đã lộng hành khắp phố phường, tràn vào những căn nhà mở cửa. (3) Mặt trời đã thiếp đi ở nơi đâu xa lắm, vậy mà một mảng trời phía tây vẫn còn vương vất những sợi tơ đỏ của ánh chiều tà. (4) Những ánh đèn điện **sáng rực** dần thay thế cho mặt trời. (5) Những đại lộ **rộng thênh thang** như dát vàng ánh sáng đèn điện, **đông nghịt** người xe.',
    statements: [
      {
        id: 'a',
        label: 'A',
        text: 'Câu số (5) là câu nêu hoạt động.',
        isTrue: false,
        explanation: 'Câu (5) miêu tả đặc điểm của những đại lộ ("rộng thênh thang...", "đông nghịt người xe"), là câu nêu đặc điểm.',
      },
      {
        id: 'b',
        label: 'B',
        text: 'Tất cả các từ in đậm là tính từ.',
        isTrue: true,
        explanation: 'Các từ in đậm ("oi ả, đỏ ối, sáng rực, rộng thênh thang, đông nghịt") đều là tính từ.',
      },
      {
        id: 'c',
        label: 'C',
        text: 'Câu số (3) có sử dụng biện pháp nhân hoá.',
        isTrue: true,
        explanation: 'Câu (3) nhân hoá mặt trời qua từ ngữ chỉ hoạt động của con người: "Mặt trời đã thiếp đi ở nơi đâu xa lắm".',
      },
      {
        id: 'd',
        label: 'D',
        text: 'Đoạn văn trên có 2 câu sử dụng biện pháp so sánh.',
        isTrue: false,
        explanation: 'Đoạn văn chỉ có 1 câu sử dụng so sánh là câu (5) ("như dát vàng ánh sáng đèn điện").',
      },
      {
        id: 'e',
        label: 'E',
        text: 'Tất cả các từ in đậm là động từ.',
        isTrue: false,
        explanation: 'Các từ in đậm là tính từ, không phải động từ.',
      },
    ],
  }),
  tntvFill({
    de: 8,
    cau: 16,
    prompt: 'Chọn từ thích hợp trong ngoặc để điền vào chỗ trống sau:',
    contextPassage:
      '(đã, sẽ, đang)\nLớp tôi (1)..... đạt giải Nhất trong Hội khoẻ Phù Đổng năm ngoái.\nMẹ hứa (2)..... mua cho em cuốn sách "Đồi thỏ".\nChúng em (3)..... trên đường đi học về thì trời đổ mưa.',
    expression: 'Điền đã, sẽ, đang vào 3 chỗ trống',
    steps: [
      { label: 'Chỗ trống (1) — "... đạt giải Nhất ... năm ngoái"', placeholder: 'đã / sẽ / đang', accepted: ['đã'], display: 'đã' },
      { label: 'Chỗ trống (2) — "Mẹ hứa ... mua"', placeholder: 'đã / sẽ / đang', accepted: ['sẽ'], display: 'sẽ' },
      { label: 'Chỗ trống (3) — "... trên đường đi học về thì trời đổ mưa"', placeholder: 'đã / sẽ / đang', accepted: ['đang'], display: 'đang' },
    ],
    explanation: 'Năm ngoái (quá khứ) dùng "đã"; lời hứa sắp tới (tương lai) dùng "sẽ"; sự việc diễn ra đúng lúc trời đổ mưa dùng "đang".',
  }),
  tntvFill({
    de: 8,
    cau: 17,
    difficulty: 'van_dung',
    prompt: 'Điền dấu câu thích hợp (- / ! / ?) vào đoạn hội thoại sau:',
    contextPassage:
      'Hôm nay, khi đi học về Nam chạy ào vào khoe với mẹ:\n' +
      '(1)..... Mẹ ơi, học kì này con được Học sinh Giỏi đấy ạ.\n' +
      'Mẹ nghe thế liền khen:\n' +
      '- Ôi, con của mẹ giỏi lắm(2)..... Con muốn được thưởng gì nào(3).....\n' +
      'Nam đáp:\n' +
      '- Con muốn có một hộp bút màu để cuối tuần đi vẽ tranh với bạn Tùng mẹ ạ.\n' +
      'Mẹ nói:\n' +
      '- Mẹ đồng ý. Ngày mai, mẹ con mình đi mua nhé!\n' +
      'Nam vui vẻ nói:\n' +
      '- Vâng, con cảm ơn mẹ ạ!',
    expression: 'Điền dấu gạch ngang (-), dấu chấm than (!) và dấu chấm hỏi (?)',
    steps: [
      { label: 'Dấu câu (1) — đầu lời nói của Nam', placeholder: '- hoặc ! hoặc ?', accepted: ['-', '–'], display: '-' },
      { label: 'Dấu câu (2) — cuối câu khen của mẹ', placeholder: '- hoặc ! hoặc ?', accepted: ['!'], display: '!' },
      { label: 'Dấu câu (3) — cuối câu hỏi của mẹ', placeholder: '- hoặc ! hoặc ?', accepted: ['?'], display: '?' },
    ],
    explanation: 'Dấu gạch ngang (-) mở đầu lời nói trực tiếp của Nam; dấu chấm than (!) kết thúc câu cảm thán khen ngợi; dấu chấm hỏi (?) kết thúc câu hỏi của mẹ.',
  }),
  tntvFill({
    de: 8,
    cau: 18,
    prompt: 'Chọn các từ thích hợp trong ngoặc điền vào chỗ trống sau:',
    contextPassage:
      '(hướng dẫn, chí hướng)\nTừ (1)..... có nghĩa là "chỉ bảo, dẫn dắt cho biết phương hướng và cách thức tiến hành một hoạt động nào đó".\nTừ (2)..... có nghĩa là "ý muốn và quyết tâm đạt tới một mục tiêu tốt đẹp trong tương lai".',
    expression: 'Điền hướng dẫn, chí hướng',
    steps: [
      { label: 'Chỗ trống (1) — "chỉ bảo, dẫn dắt..."', placeholder: 'Nhập từ...', accepted: ['hướng dẫn'], display: 'hướng dẫn' },
      { label: 'Chỗ trống (2) — "ý muốn và quyết tâm..."', placeholder: 'Nhập từ...', accepted: ['chí hướng'], display: 'chí hướng' },
    ],
    explanation: '"Hướng dẫn" là chỉ bảo, dẫn dắt cách thực hiện; "chí hướng" là ý muốn và quyết tâm vươn tới mục tiêu tốt đẹp.',
  }),
  tntvFill({
    de: 8,
    cau: 19,
    prompt: 'Điền từ thích hợp vào chỗ trống:',
    contextPassage:
      'Hoa nhẹ nhàng hé nụ\nTừng cánh hồng lung linh\nMột đàn bướm xinh xinh\nBồng bềnh đôi cánh mỏng.\n(Nguyễn Lãm Thắng)\nĐộng từ trong đoạn thơ trên là từ (1)......',
    expression: 'Tìm động từ trong đoạn thơ',
    steps: [
      { label: 'Động từ trong đoạn thơ', placeholder: 'Nhập 1 tiếng...', accepted: ['hé'], display: 'hé' },
    ],
    explanation: 'Trong đoạn thơ, "hé" (hé nụ — hơi mở ra) là động từ chỉ hoạt động của hoa; còn "nhẹ nhàng, lung linh, xinh xinh, bồng bềnh, mỏng" là tính từ.',
  }),
  tntvFill({
    de: 8,
    cau: 20,
    prompt: 'Điền cặp từ có nghĩa trái ngược để hoàn thành câu tục ngữ sau:',
    contextPassage: 'Bán anh em (1)..... mua láng giềng (2)......',
    expression: 'Điền cặp từ trái nghĩa',
    steps: [
      { label: 'Chỗ trống (1) — "Bán anh em ..."', placeholder: 'Nhập 1 tiếng...', accepted: ['xa'], display: 'xa' },
      { label: 'Chỗ trống (2) — "mua láng giềng ..."', placeholder: 'Nhập 1 tiếng...', accepted: ['gần'], display: 'gần' },
    ],
    explanation: 'Câu tục ngữ "Bán anh em xa, mua láng giềng gần." với cặp từ trái nghĩa "xa – gần", đề cao tình làng nghĩa xóm gắn bó, giúp đỡ nhau lúc tối lửa tắt đèn.',
  }),
  tntvFill({
    de: 8,
    cau: 21,
    difficulty: 'van_dung',
    prompt: 'Điền số thích hợp vào chỗ trống:',
    contextPassage: 'Từ các tiếng "diện, phương, thức, đối" có thể ghép được tất cả (1)..... từ.',
    expression: 'Đếm số từ ghép được',
    steps: [
      { label: 'Số từ ghép được', placeholder: 'Nhập số...', accepted: ['4'], display: '4' },
    ],
    explanation: 'Từ 4 tiếng "diện, phương, thức, đối" có thể ghép được 4 từ có nghĩa: "đối diện", "phương diện", "phương thức", "đối phương".',
  }),
  tntvFill({
    de: 8,
    cau: 22,
    prompt: 'Tìm từ viết sai chính tả trong đoạn thơ sau và sửa lại cho đúng:',
    contextPassage:
      'Sân trường dợp mát bóng cây\nBạn đừng vứt rác, chẳng hay đâu nào!\nGiờ chơi náo nức làm sao!\nTiếng chim ríu rít thấm vào trời xanh.\n(Theo Nguyễn Lãm Thắng)\nTừ viết sai chính tả trong đoạn thơ trên là từ (1)....., sửa lại là (2)......',
    expression: 'Tìm và sửa lỗi chính tả r/d',
    steps: [
      { label: 'Từ viết sai chính tả', placeholder: 'Nhập từ sai...', accepted: ['dợp'], display: 'dợp' },
      { label: 'Sửa lại cho đúng', placeholder: 'Nhập từ đúng...', accepted: ['rợp'], display: 'rợp' },
    ],
    explanation: 'Bóng cây che phủ rộng mát phải viết là "rợp" (rợp mát bóng cây), không viết "dợp".',
  }),
  tntvFill({
    de: 8,
    cau: 23,
    difficulty: 'van_dung',
    prompt: 'Sắp xếp các chữ cái trong hình sau thành từ có nghĩa:',
    imageUrl: '/assets/tntv-xa-4/o_chu_diu_dang.jpg',
    imageCaption: 'Các ô chữ cần ghép: d, à, u, d, ị, g, n',
    contextPassage: 'Đáp án: từ (1).....',
    expression: 'Ghép 7 chữ cái thành từ có nghĩa',
    steps: [
      { label: 'Từ ghép được', placeholder: 'Nhập từ gồm 2 tiếng...', accepted: ['dịu dàng'], display: 'dịu dàng' },
    ],
    explanation: 'Sắp xếp các chữ cái "d, à, u, d, ị, g, n" ta được từ "dịu dàng".',
  }),
  tntvFill({
    de: 8,
    cau: 24,
    difficulty: 'van_dung',
    prompt: 'Giải câu đố sau:',
    contextPassage:
      'Giữ nguyên nhịp đập thiết tha\nThêm sắc màu của hoa cà, hoa sim.\nTừ giữ nguyên là từ gì?\nĐáp án: từ (1).....',
    expression: 'Tìm từ giữ nguyên trong câu đố',
    steps: [
      { label: 'Từ giữ nguyên', placeholder: 'Nhập 1 tiếng...', accepted: ['tim'], display: 'tim' },
    ],
    explanation: 'Giữ nguyên là "tim" (cơ quan có nhịp đập trong cơ thể); thêm dấu sắc thành "tím" (màu hoa cà, hoa sim).',
  }),
  tntvMatch({
    de: 8,
    cau: 25,
    prompt: 'Đọc đoạn văn sau và nối hai vế với nhau để tạo thành câu văn thích hợp:',
    contextPassage:
      'Những con nhạn bay thành đàn trên trời cao, như một đám mây mỏng lướt qua thôn làng. Gieo xuống những tiếng kêu mát lành, trong veo sương sớm, khiến tim tôi vang lên dịu dàng những câu thơ không nhớ đã thuộc từ bao giờ. Trẻ con lùa bò ra bãi đê. Con đê rực lên màu vàng của đàn bò đủng đỉnh bước. Ngỡ đấy là một con đê vàng đang uốn lượn. Những cánh đồng lúa xanh mướt, dập dờn trong gió nhẹ, chúng đuổi nhau mãi, đuổi nhau mãi từ ven làng đến tít tắp chân đê. Trong làng, mùi ổi chín quyến rũ. Những buồng chuối trứng cuốc vàng lốm đốm. Đâu đó thoảng hương cốm mới.\n(Nguyễn Trọng Tạo)',
    leftColumnTitle: 'Sự vật',
    rightColumnTitle: 'Đặc điểm / Hoạt động',
    pairs: [
      { id: 'p1', left: 'Cánh đồng lúa', right: 'xanh mướt, dập dờn trong gió nhẹ.' },
      { id: 'p2', left: 'Buồng chuối trứng cuốc', right: 'vàng lốm đốm.' },
      { id: 'p3', left: 'Những con nhạn', right: 'bay thành đàn trên trời cao, như đám mây lướt qua xóm làng.' },
      { id: 'p4', left: 'Đàn bò', right: 'đủng đỉnh bước trên con đê làng.' },
    ],
    rightOrder: ['p4', 'p1', 'p3', 'p2'],
    explanation:
      'Đối chiếu đoạn văn: Cánh đồng lúa – xanh mướt, dập dờn trong gió nhẹ; Buồng chuối trứng cuốc – vàng lốm đốm; Những con nhạn – bay thành đàn trên trời cao, như đám mây lướt qua xóm làng; Đàn bò – đủng đỉnh bước trên con đê làng.',
  }),
  tntvClassify({
    de: 8,
    cau: 26,
    difficulty: 'van_dung',
    prompt: 'Hãy xếp các từ sau vào nhóm thích hợp:',
    items: [
      { id: 'i1', label: 'kiên trì' },
      { id: 'i2', label: 'chế tạo' },
      { id: 'i3', label: 'đề xuất' },
      { id: 'i4', label: 'ngày mai' },
      { id: 'i5', label: 'thử nghiệm' },
      { id: 'i6', label: 'mùa màng' },
      { id: 'i7', label: 'hôm nay' },
      { id: 'i8', label: 'thông minh' },
      { id: 'i9', label: 'phù hợp' },
    ],
    zones: [
      { id: 'z_dt', label: 'Danh từ', acceptedItemIds: ['i4', 'i6', 'i7'] },
      { id: 'z_dongt', label: 'Động từ', acceptedItemIds: ['i2', 'i3', 'i5'] },
      { id: 'z_tt', label: 'Tính từ', acceptedItemIds: ['i1', 'i8', 'i9'] },
    ],
    explanation:
      'Danh từ: ngày mai, mùa màng, hôm nay. Động từ: chế tạo, đề xuất, thử nghiệm. Tính từ: kiên trì, thông minh, phù hợp.',
  }),
  tntvClassify({
    de: 8,
    cau: 27,
    difficulty: 'van_dung',
    prompt: 'Hãy xếp các cặp từ sau vào nhóm thích hợp:',
    items: [
      { id: 'p1', label: 'khô héo - tươi tốt' },
      { id: 'p2', label: 'quán quân - vô địch' },
      { id: 'p3', label: 'lưỡng lự - phân vân' },
      { id: 'p4', label: 'ấp úng - lưu loát' },
      { id: 'p5', label: 'dũng cảm - nhút nhát' },
      { id: 'p6', label: 'kiên cố - vững chắc' },
    ],
    zones: [
      { id: 'z_trai', label: 'Cặp từ có nghĩa trái ngược nhau', acceptedItemIds: ['p1', 'p4', 'p5'] },
      { id: 'z_giong', label: 'Cặp từ có nghĩa giống nhau', acceptedItemIds: ['p2', 'p3', 'p6'] },
    ],
    explanation:
      'Trái ngược nhau: khô héo – tươi tốt, ấp úng – lưu loát, dũng cảm – nhút nhát. Giống nhau: quán quân – vô địch, lưỡng lự – phân vân, kiên cố – vững chắc.',
  }),
  tntvOrder({
    de: 8,
    cau: 28,
    prompt: 'Sắp xếp các tiếng sau thành một câu văn hoàn chỉnh:',
    words: ['điều', 'trường', 'Chúng', 'bao', 'em', 'hay.', 'học', 'đến'],
    correctSentence: 'Chúng em đến trường học bao điều hay.',
    explanation: 'Ghép đúng thứ tự các tiếng tạo thành câu: "Chúng em đến trường học bao điều hay."',
  }),
  tntvOrder({
    de: 8,
    cau: 29,
    difficulty: 'van_dung',
    prompt: 'Sắp xếp các câu sau thành một đoạn văn hoàn chỉnh:',
    words: [
      'Hoa màu xanh nhạt, nhỏ li ti kết lại từng chùm.',
      'Theo thời gian, những bông hoa bé xinh cũng kết trái với sức mạnh diệu kì.',
      'Rồi bàng bắt đầu ra hoa.',
      'Mùa xuân lá bàng mang màu xanh nhạt non tơ.',
      'Sang hè, lá bàng mướt xanh, sắc xanh đậm đà.',
    ],
    correctSentence:
      'Mùa xuân lá bàng mang màu xanh nhạt non tơ. Sang hè, lá bàng mướt xanh, sắc xanh đậm đà. Rồi bàng bắt đầu ra hoa. Hoa màu xanh nhạt, nhỏ li ti kết lại từng chùm. Theo thời gian, những bông hoa bé xinh cũng kết trái với sức mạnh diệu kì.',
    explanation:
      'Trình tự thời gian của cây bàng: Mùa xuân lá non tơ (1) → Sang hè lá xanh đậm đà (2) → Rồi bàng ra hoa (3) → Tả hoa bàng (4) → Hoa kết trái theo thời gian (5).',
  }),
  tntvFill({
    de: 8,
    cau: 30,
    prompt: 'Chọn các từ thích hợp trong ngoặc điền vào chỗ trống để hoàn thành câu văn miêu tả hình ảnh sau:',
    imageUrl: '/assets/tntv-xa-4/d8_c30_gat_lua_vang.jpg',
    imageCaption: 'Hình minh hoạ: Cánh đồng lúa chín vàng xuộm và các cô bác nông dân đang gặt lúa',
    contextPassage:
      'Trên cánh đồng lúa (1)..... (vàng vọt, xanh mướt, vàng xuộm), mấy cô bác nông dân đi (2)..... (ươm, gặt, cấy) lúa đem về nhà.',
    expression: 'Chọn từ trong mỗi ngoặc đơn',
    steps: [
      { label: 'Chỗ trống (1) — (vàng vọt, xanh mướt, vàng xuộm)', placeholder: 'Nhập từ...', accepted: ['vàng xuộm'], display: 'vàng xuộm' },
      { label: 'Chỗ trống (2) — (ươm, gặt, cấy)', placeholder: 'Nhập từ...', accepted: ['gặt'], display: 'gặt' },
    ],
    explanation: 'Lúa chín rộ có màu "vàng xuộm" và hoạt động thu hoạch lúa mang về nhà là "gặt" lúa.',
  }),
];
