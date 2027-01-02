import { Question } from '../../types/curriculum';
import {
  CN_B10_LESSON_ID,
  IMG_CN_B10,
  SVG_CN_B10_C1_101,
  SVG_CN_B10_C1_102,
  SVG_CN_B10_C1_103,
  SVG_CN_B10_C7_101,
  SVG_CN_B10_C7_102,
  SVG_CN_B10_C7_103,
  mkCnEssay,
  mkCnFill,
  mkCnMatch,
  mkCnMc,
  mkCnTf,
} from './congNgheKnttHelpers';

const L = CN_B10_LESSON_ID;

/**
 * Ngân hàng câu hỏi Bài 10: Đồ chơi dân gian (SGK Công nghệ 4 KNTT, tr. 47–50)
 * Gồm đầy đủ 6 bộ đề (60 câu hỏi, mỗi đề đúng 10,0 điểm):
 * - cn_b10_m101 (Đề số 1 - Mã đề 101, 40 phút, 12 câu)
 * - cn_b10_m102 (Đề số 2 - Mã đề 102, 40 phút, 12 câu)
 * - cn_b10_m103 (Đề số 3 - Mã đề 103, 40 phút, 12 câu)
 * - cn_b10_de01 (Đề số 4 - Đề ôn tập số 1, 30 phút, 8 câu)
 * - cn_b10_de02 (Đề số 5 - Đề ôn tập số 2, 30 phút, 8 câu)
 * - cn_b10_de03 (Đề số 6 - Đề ôn tập số 3, 30 phút, 8 câu)
 */
export const CONG_NGHE_KNTT_BAI10_QUESTIONS: Question[] = [
  // =========================================================================
  // ĐỀ SỐ 1 — MÃ ĐỀ 101 (cn_b10_m101 — 12 câu — 10,0 điểm)
  // =========================================================================
  mkCnMatch({
    id: 'cn_b10_m101_c1',
    lessonId: L,
    examId: 'cn_b10_m101',
    prompt: 'Quan sát các hình (1–4), nối mỗi số với chữ cái chỉ tên đồ chơi tương ứng.',
    points: 2,
    leftColumnTitle: 'Số hình',
    rightColumnTitle: 'Tên đồ chơi dân gian',
    imageUrl: SVG_CN_B10_C1_101,
    imageCaption: 'Hình 1–4: Một số đồ chơi dân gian Việt Nam (Mã đề 101).',
    pairs: [
      { id: '1', leftText: 'Hình 1', rightText: 'Tò he' },
      { id: '2', leftText: 'Hình 2', rightText: 'Quả còn' },
      { id: '3', leftText: 'Hình 3', rightText: 'Đầu sư tử' },
      { id: '4', leftText: 'Hình 4', rightText: 'Con cù quay' },
    ],
    rightOrder: ['2', '4', '1', '3'],
  }),
  mkCnMc({
    id: 'cn_b10_m101_c2a',
    lessonId: L,
    examId: 'cn_b10_m101',
    prompt: 'Vật liệu nào thường dùng để nặn đồ chơi dân gian?',
    options: ['Bột gạo', 'Nan tre', 'Giấy bìa', 'Dây vải'],
    correct: 'a',
    explanation: 'Bột gạo được dùng để nặn các hình tò he truyền thống.',
  }),
  mkCnMc({
    id: 'cn_b10_m101_c2b',
    lessonId: L,
    examId: 'cn_b10_m101',
    prompt: 'Nhóm vật liệu nào thường dùng làm đồ chơi dân gian?',
    options: [
      'Dây điện, pin, mạch điện',
      'Kính, xi măng, gạch',
      'Tre, giấy, bột gạo',
      'Động cơ, dây cáp, thép',
    ],
    correct: 'c',
    explanation: 'Tre, giấy, bột gạo là các vật liệu gần gũi có thể dùng làm đồ chơi dân gian.',
  }),
  mkCnMc({
    id: 'cn_b10_m101_c3a',
    lessonId: L,
    examId: 'cn_b10_m101',
    prompt: 'Đồ chơi dân gian góp phần thể hiện điều gì?',
    options: [
      'Nét đẹp văn hóa Việt Nam',
      'Số lượng nhà máy',
      'Giá trị của đồ điện tử',
      'Tốc độ máy móc',
    ],
    correct: 'a',
    explanation: 'Đồ chơi dân gian phản ánh sự khéo léo, sáng tạo và nét đẹp văn hóa của người Việt.',
  }),
  mkCnMc({
    id: 'cn_b10_m101_c3b',
    lessonId: L,
    examId: 'cn_b10_m101',
    prompt: 'Khi chơi chong chóng, cách nào phù hợp?',
    options: [
      'Ném chong chóng vào bạn',
      'Cầm que và để gió làm quay',
      'Bẻ từng cánh để chơi',
      'Cho cánh quay sát mắt',
    ],
    correct: 'b',
    explanation: 'Chong chóng được cầm bằng que; gió thổi qua làm cánh quay nhẹ nhàng và an toàn.',
  }),
  mkCnMc({
    id: 'cn_b10_m101_c4a',
    lessonId: L,
    examId: 'cn_b10_m101',
    difficulty: 'van_dung',
    prompt: 'Bạn An thấy một nghệ nhân tạo những hình con vật đẹp bằng tay. Nhận xét nào phù hợp?',
    options: [
      'Phải dùng máy mới làm được',
      'Đồ chơi chỉ có giá trị vì đắt',
      'Đồ chơi không cần sáng tạo',
      'Thể hiện sự khéo léo của người làm',
    ],
    correct: 'd',
    explanation: 'Tạo hình bằng tay là hoạt động thể hiện sự khéo léo và óc sáng tạo của người làm.',
  }),
  mkCnMc({
    id: 'cn_b10_m101_c4b',
    lessonId: L,
    examId: 'cn_b10_m101',
    difficulty: 'van_dung',
    prompt: 'Nhóm có em nhỏ chưa biết luật trò chơi. Nên làm gì trước khi chơi?',
    options: [
      'Giải thích luật bằng cách dễ hiểu',
      'Đọc luật thật nhanh rồi chơi ngay',
      'Cho em đứng ngoài suốt buổi',
      'Đổi luật liên tục giữa các lượt',
    ],
    correct: 'a',
    explanation: 'Giải thích luật dễ hiểu, phù hợp khả năng giúp người mới biết cách tham gia an toàn và vui vẻ.',
  }),
  mkCnTf({
    id: 'cn_b10_m101_c5',
    lessonId: L,
    examId: 'cn_b10_m101',
    prompt: 'Nhóm bạn chuẩn bị đồ chơi cho ngày hội ở trường. Ghi Đ (đúng) hoặc S (sai) vào mỗi ô trống.',
    statements: [
      {
        label: 'a',
        text: 'Những món đồ chơi làm thủ công từ tre, giấy có thể là đồ chơi dân gian.',
        isTrue: true,
        explanation: 'Đúng. Tre và giấy là vật liệu quen thuộc của nhiều đồ chơi dân gian.',
      },
      {
        label: 'b',
        text: 'Đồ chơi dân gian chỉ có ý nghĩa khi được làm bằng vật liệu đắt tiền.',
        isTrue: false,
        explanation: 'Sai. Giá trị văn hóa và sự sáng tạo không phụ thuộc vào giá vật liệu.',
      },
      {
        label: 'c',
        text: 'Đồ chơi có nhiều quân nhỏ nên dành cho người đã đủ tuổi và biết cách sử dụng.',
        isTrue: true,
        explanation: 'Đúng. Cần lựa chọn đồ chơi phù hợp theo lứa tuổi và khả năng sử dụng để bảo đảm an toàn.',
      },
      {
        label: 'd',
        text: 'Có thể dùng tiếp đồ chơi bị vỡ có cạnh sắc nếu chơi thật chậm.',
        isTrue: false,
        explanation: 'Sai. Đồ chơi bị vỡ có cạnh sắc có thể gây thương tích; phải ngừng sử dụng và báo người lớn.',
      },
    ],
  }),
  mkCnEssay({
    id: 'cn_b10_m101_c6',
    lessonId: L,
    examId: 'cn_b10_m101',
    prompt:
      'Giờ ra chơi, Lan rủ Mai cầm chong chóng chạy trong hành lang đông người. Cuối giờ, nhóm thấy vài món đồ chơi còn để trên sàn.\n' +
      'a) Hành lang có phù hợp với trò chạy chơi không? Vì sao?\n' +
      'b) Nhóm nên làm gì với đồ chơi trên sàn? Nêu lí do.',
    points: 1,
    criteria: [
      {
        id: 'c6a',
        label: 'Nhận xét hành lang và lí do',
        points: 0.5,
        keywords: ['không phù hợp', 'hành lang', 'đông', 'va', 'đồ vật'],
        sampleDetail: 'Không phù hợp (0,25 đ) vì hành lang đông người, chạy dễ va vào bạn hoặc đồ vật gây ngã, thương tích (0,25 đ).',
      },
      {
        id: 'c6b',
        label: 'Xử lí đồ chơi trên sàn và lí do',
        points: 0.5,
        keywords: ['nhặt', 'thu gọn', 'đúng nơi', 'vấp ngã', 'thất lạc'],
        sampleDetail: 'Nhặt, thu gọn đồ chơi vào đúng nơi quy định (0,25 đ) để tránh vấp ngã, thất lạc và giữ nơi chơi gọn gàng (0,25 đ).',
      },
    ],
    modelAnswer:
      'a) Hành lang không phù hợp với trò chạy chơi vì hành lang đông người, chạy dễ va vào người khác hoặc đồ vật.\n' +
      'b) Nhóm nên nhặt, thu gọn đồ chơi vào đúng nơi quy định để tránh vấp ngã, thất lạc và giữ khu vực gọn gàng.',
    step2Hint: 'Mỗi ý trả lời trực tiếp câu hỏi (0,25 đ) và nêu rõ lí do an toàn/ngăn nắp (0,25 đ).',
  }),
  mkCnEssay({
    id: 'cn_b10_m101_c7',
    lessonId: L,
    examId: 'cn_b10_m101',
    prompt:
      'Trời mưa, lớp có một chiếc bàn trống để bốn bạn chơi chung, không chạy, không ném đồ chơi ra xa hoặc vào người. Quan sát Hình A và B. Chọn một hình, gọi tên đồ chơi, giải thích vì sao phù hợp, nêu cách chơi và một điều cần lưu ý để an toàn.',
    imageUrl: SVG_CN_B10_C7_101,
    imageCaption: 'Hình A (Diều giấy) và Hình B (Cờ cá ngựa) — Mã đề 101.',
    points: 1,
    criteria: [
      {
        id: 'c7a',
        label: 'Chọn đúng hình, tên và lí do phù hợp',
        points: 0.5,
        keywords: ['hình b', 'cờ cá ngựa', 'trên bàn', 'mưa', 'không chạy'],
        sampleDetail: 'Chọn Hình B – cờ cá ngựa (0,25 đ); phù hợp chơi nhóm 4 bạn trên bàn khi trời mưa, không phải chạy hay ném (0,25 đ).',
      },
      {
        id: 'c7b',
        label: 'Nêu cách chơi và lưu ý an toàn',
        points: 0.5,
        keywords: ['xúc xắc', 'di chuyển', 'quân', 'luật', 'trên bàn', 'miệng', 'không ném'],
        sampleDetail: 'Lần lượt gieo xúc xắc và di chuyển quân theo luật thống nhất (0,25 đ); giữ quân, xúc xắc trên bàn, không cho vào miệng và không ném vào bạn (0,25 đ).',
      },
    ],
    modelAnswer:
      'Em chọn Hình B là cờ cá ngựa vì phù hợp chơi nhóm 4 bạn ngay trên bàn khi trời mưa, không cần chạy hay ném.\n' +
      'Cách chơi: Các bạn lần lượt gieo xúc xắc và di chuyển quân cờ theo luật đã thống nhất.\n' +
      'Lưu ý an toàn: Giữ quân cờ và xúc xắc trên mặt bàn, không cho vào miệng và không ném vào bạn.',
    step2Hint: 'So sánh điều kiện trời mưa + chơi trên bàn giữa Hình A (diều) và Hình B (cờ cá ngựa).',
  }),
  mkCnEssay({
    id: 'cn_b10_m101_c8',
    lessonId: L,
    examId: 'cn_b10_m101',
    prompt:
      'Ở sân trường, một bạn định quay con cù sát chỗ các bạn ngồi. Một bạn khác dùng quả còn ném về phía mặt bạn mình. Em hãy đề xuất cách xử lí từng việc và nêu lí do.',
    points: 1,
    criteria: [
      {
        id: 'c8a',
        label: 'Xử lí việc quay con cù sát bạn ngồi',
        points: 0.5,
        keywords: ['khu vực thoáng', 'bằng phẳng', 'xa người', 'tránh', 'cù', 'dây', 'va'],
        sampleDetail: 'Chuyển việc quay cù tới khu vực thoáng, bằng phẳng, cách xa người (0,25 đ) để tránh cù hoặc dây va vào bạn (0,25 đ).',
      },
      {
        id: 'c8b',
        label: 'Xử lí việc ném quả còn vào mặt bạn',
        points: 0.5,
        keywords: ['dừng', 'không ném', 'mục tiêu', 'quy định', 'va đập', 'đau', 'chấn thương'],
        sampleDetail: 'Dừng việc ném quả còn về phía mặt người, chỉ ném vào mục tiêu nơi quy định khi không có người chắn (0,25 đ) để tránh va đập, gây đau hoặc chấn thương (0,25 đ).',
      },
    ],
    modelAnswer:
      '1. Với việc quay con cù: Nhắc bạn chuyển tới khu vực thoáng, bằng phẳng và cách xa chỗ các bạn ngồi để tránh cù hoặc dây văng va vào người.\n' +
      '2. Với việc ném quả còn: Nhắc bạn dừng ngay việc ném về phía mặt bạn, chỉ ném vào mục tiêu ở nơi quy định khi không có người chắn để tránh va đập gây đau hoặc chấn thương.',
    step2Hint: 'Mỗi tình huống đề xuất cách chỉnh lại không gian/hành vi an toàn và nêu rõ nguy hiểm tránh được.',
  }),
  mkCnEssay({
    id: 'cn_b10_m101_c9',
    lessonId: L,
    examId: 'cn_b10_m101',
    prompt:
      'Lớp em chuẩn bị góc trưng bày đồ chơi dân gian. Em hãy đề xuất hai việc cụ thể để giúp các bạn hiểu giá trị của đồ chơi dân gian và giải thích tác dụng của mỗi việc.',
    points: 1,
    criteria: [
      {
        id: 'c9a',
        label: 'Việc làm 1 và tác dụng',
        points: 0.5,
        keywords: ['thẻ tên', 'vật liệu', 'hiện vật', 'khéo léo', 'truyền thống'],
        sampleDetail: 'Đặt thẻ tên và vật liệu bên cạnh hiện vật (0,25 đ) giúp bạn nhận biết sự khéo léo và vật liệu truyền thống (0,25 đ).',
      },
      {
        id: 'c9b',
        label: 'Việc làm 2 và tác dụng',
        points: 0.5,
        keywords: ['giới thiệu', 'hướng dẫn chơi', 'nhóm', 'yêu thích', 'gìn giữ', 'văn hóa'],
        sampleDetail: 'Tổ chức giới thiệu hoặc hướng dẫn chơi theo nhóm (0,25 đ) giúp bạn hiểu cách chơi, yêu thích và gìn giữ nét văn hóa dân gian (0,25 đ).',
      },
    ],
    modelAnswer:
      '1. Đặt thẻ ghi tên và vật liệu của từng món đồ chơi bên cạnh hiện vật để giúp các bạn nhận biết sự khéo léo và vật liệu gần gũi, truyền thống.\n' +
      '2. Tổ chức giới thiệu và hướng dẫn chơi thử theo nhóm để các bạn hiểu cách chơi, thêm yêu thích và gìn giữ nét văn hóa dân gian.',
    step2Hint: 'Đề xuất 2 hoạt động thiết thực tại góc trưng bày (thẻ chú thích, hướng dẫn chơi, kể chuyện nguồn gốc) và giải thích ý nghĩa.',
  }),

  // =========================================================================
  // ĐỀ SỐ 2 — MÃ ĐỀ 102 (cn_b10_m102 — 12 câu — 10,0 điểm)
  // =========================================================================
  mkCnMatch({
    id: 'cn_b10_m102_c1',
    lessonId: L,
    examId: 'cn_b10_m102',
    prompt: 'Quan sát các hình (1–4), nối mỗi số với chữ cái chỉ tên đồ chơi tương ứng.',
    points: 2,
    leftColumnTitle: 'Số hình',
    rightColumnTitle: 'Tên đồ chơi dân gian',
    imageUrl: SVG_CN_B10_C1_102,
    imageCaption: 'Hình 1–4: Một số đồ chơi dân gian Việt Nam (Mã đề 102).',
    pairs: [
      { id: '1', leftText: 'Hình 1', rightText: 'Cờ cá ngựa' },
      { id: '2', leftText: 'Hình 2', rightText: 'Chong chóng' },
      { id: '3', leftText: 'Hình 3', rightText: 'Quả còn' },
      { id: '4', leftText: 'Hình 4', rightText: 'Đầu sư tử' },
    ],
    rightOrder: ['4', '3', '1', '2'],
  }),
  mkCnMc({
    id: 'cn_b10_m102_c2a',
    lessonId: L,
    examId: 'cn_b10_m102',
    prompt: 'Đồ chơi dân gian thường được tạo ra bằng cách nào?',
    options: [
      'Chỉ dùng thiết bị tự động',
      'Làm thủ công từ vật liệu gần gũi',
      'Chỉ lắp các mạch điện',
      'Chỉ dùng nguyên liệu nhập khẩu',
    ],
    correct: 'b',
    explanation: 'Nhiều đồ chơi dân gian được làm thủ công từ vật liệu gần gũi trong tự nhiên và đời sống.',
  }),
  mkCnMc({
    id: 'cn_b10_m102_c2b',
    lessonId: L,
    examId: 'cn_b10_m102',
    prompt: 'Đồ chơi dân gian nào thường bay lên nhờ gió?',
    options: ['Đầu sư tử', 'Tò he', 'Cờ cá ngựa', 'Diều'],
    correct: 'd',
    explanation: 'Diều có khung tre nhẹ, dán giấy và có thể bay lên nhờ gió, điều khiển bằng dây.',
  }),
  mkCnMc({
    id: 'cn_b10_m102_c3a',
    lessonId: L,
    examId: 'cn_b10_m102',
    prompt: 'Đồ chơi ông tiến sĩ giấy trong dịp Trung thu thể hiện mong muốn nào?',
    options: [
      'Con cháu học hành thành đạt',
      'Mua được nhiều đồ chơi',
      'Có nhiều vật dụng điện',
      'Đi xa bằng phương tiện mới',
    ],
    correct: 'a',
    explanation: 'Theo mục mở rộng SGK, ông tiến sĩ giấy thể hiện mong muốn con cháu chăm ngoan, học hành thành đạt.',
  }),
  mkCnMc({
    id: 'cn_b10_m102_c3b',
    lessonId: L,
    examId: 'cn_b10_m102',
    prompt: 'Khi chơi cờ cá ngựa, người chơi thường làm gì?',
    options: [
      'Ném quân vào vòng',
      'Xếp quân thành hình tháp',
      'Gieo xúc xắc, đi quân theo luật',
      'Quay quân trên mặt bàn',
    ],
    correct: 'c',
    explanation: 'Cờ cá ngựa sử dụng xúc xắc để xác định lượt di chuyển quân theo luật chơi.',
  }),
  mkCnMc({
    id: 'cn_b10_m102_c4a',
    lessonId: L,
    examId: 'cn_b10_m102',
    difficulty: 'van_dung',
    prompt: 'Bà hướng dẫn cháu làm một đồ chơi dân gian bằng tre và giấy. Việc này có ý nghĩa gì?',
    options: [
      'Chỉ giúp mua được đồ chơi mới',
      'Giúp lưu truyền cách làm và nét văn hóa',
      'Chứng tỏ đồ chơi phải dùng máy',
      'Làm mất giá trị đồ chơi truyền thống',
    ],
    correct: 'b',
    explanation: 'Việc truyền dạy cách làm đồ chơi thủ công giữa các thế hệ góp phần giữ gìn bản sắc văn hóa.',
  }),
  mkCnMc({
    id: 'cn_b10_m102_c4b',
    lessonId: L,
    examId: 'cn_b10_m102',
    difficulty: 'van_dung',
    prompt: 'Một bạn đội đầu sư tử nhưng không nhìn rõ đường đi. Bạn nên làm gì?',
    options: [
      'Chạy nhanh theo nhạc',
      'Vừa đi vừa nhắm mắt',
      'Để bạn nhỏ chạy phía trước',
      'Dừng lại, chỉnh cho nhìn rõ rồi chơi',
    ],
    correct: 'd',
    explanation: 'Cần dừng lại chỉnh đầu sư tử cho nhìn rõ đường đi để tránh va chạm, vấp ngã.',
  }),
  mkCnTf({
    id: 'cn_b10_m102_c5',
    lessonId: L,
    examId: 'cn_b10_m102',
    prompt: 'Mai cùng các bạn sắp xếp đồ chơi cho góc sinh hoạt. Ghi Đ (đúng) hoặc S (sai) vào mỗi ô trống.',
    statements: [
      {
        label: 'a',
        text: 'Có thể nhận biết một số đồ chơi dân gian qua hình dáng và vật liệu.',
        isTrue: true,
        explanation: 'Đúng. Hình dáng và vật liệu là hai dấu hiệu quen thuộc giúp nhận diện đồ chơi dân gian.',
      },
      {
        label: 'b',
        text: 'Chỉ đồ chơi mới sản xuất mới có giá trị văn hóa.',
        isTrue: false,
        explanation: 'Sai. Đồ chơi dân gian quen thuộc qua nhiều thế hệ và mang giá trị văn hóa truyền thống quý báu.',
      },
      {
        label: 'c',
        text: 'Mọi đồ chơi dân gian đều phù hợp với mọi lứa tuổi.',
        isTrue: false,
        explanation: 'Sai. Cần chọn đồ chơi phù hợp độ tuổi, khả năng và hoàn cảnh để bảo đảm an toàn.',
      },
      {
        label: 'd',
        text: 'Đồ chơi bằng giấy nên được cất ở nơi khô ráo sau khi chơi.',
        isTrue: true,
        explanation: 'Đúng. Cất nơi khô ráo giúp bảo quản đồ chơi giấy bền đẹp, hạn chế ẩm mốc và hư hỏng.',
      },
    ],
  }),
  mkCnEssay({
    id: 'cn_b10_m102_c6',
    lessonId: L,
    examId: 'cn_b10_m102',
    prompt:
      'Mai cho em nhỏ chơi bộ đồ chơi có nhiều quân nhỏ. Em nhỏ này thường đưa đồ vật vào miệng. Khi dọn dẹp, Mai thấy một quân bị rơi dưới bàn.\n' +
      'a) Bộ đồ chơi có phù hợp với em nhỏ không? Vì sao?\n' +
      'b) Mai nên xử lí quân đồ chơi bị rơi ra sao? Nêu lí do.',
    points: 1,
    criteria: [
      {
        id: 'c6a',
        label: 'Đánh giá sự phù hợp và lí do',
        points: 0.5,
        keywords: ['không phù hợp', 'quân nhỏ', 'miệng', 'hóc', 'nghẹn'],
        sampleDetail: 'Không phù hợp với em nhỏ (0,25 đ) vì quân nhỏ có thể bị em đưa vào miệng gây hóc hoặc nghẹn (0,25 đ).',
      },
      {
        id: 'c6b',
        label: 'Xử lí quân bị rơi và lí do',
        points: 0.5,
        keywords: ['nhặt', 'kiểm đủ', 'cất vào hộp', 'xa tầm tay', 'thất lạc', 'miệng'],
        sampleDetail: 'Nhặt quân, kiểm đủ và cất vào hộp để xa tầm tay em nhỏ (0,25 đ) để tránh thất lạc hoặc em nhặt đưa vào miệng (0,25 đ).',
      },
    ],
    modelAnswer:
      'a) Bộ đồ chơi không phù hợp với em nhỏ vì có nhiều quân nhỏ, em dễ đưa vào miệng gây hóc hoặc nghẹn rất nguy hiểm.\n' +
      'b) Mai nên nhặt ngay quân đồ chơi bị rơi, kiểm đếm đủ rồi cất vào hộp ở nơi xa tầm tay em nhỏ để tránh thất lạc và tránh em nhặt đưa vào miệng.',
    step2Hint: 'Chú ý nguy cơ hóc nghẹn ở trẻ nhỏ khi tiếp xúc chi tiết nhỏ.',
  }),
  mkCnEssay({
    id: 'cn_b10_m102_c7',
    lessonId: L,
    examId: 'cn_b10_m102',
    prompt:
      'Lớp tổ chức rước đèn Trung thu theo hàng, cần món đồ chơi cầm tay phù hợp, không quay hoặc ném trên đường đi. Quan sát Hình A và B. Chọn một hình, gọi tên đồ chơi, giải thích vì sao phù hợp, nêu cách sử dụng và một lưu ý an toàn.',
    imageUrl: SVG_CN_B10_C7_102,
    imageCaption: 'Hình A (Đèn ông sao) và Hình B (Con cù quay) — Mã đề 102.',
    points: 1,
    criteria: [
      {
        id: 'c7a',
        label: 'Chọn đúng hình, tên và lí do phù hợp',
        points: 0.5,
        keywords: ['hình a', 'đèn ông sao', 'rước đèn', 'trung thu', 'không quay'],
        sampleDetail: 'Chọn Hình A – đèn ông sao (0,25 đ); phù hợp rước đèn Trung thu, không cần quay hay ném khi di chuyển (0,25 đ).',
      },
      {
        id: 'c7b',
        label: 'Cách sử dụng và lưu ý an toàn',
        points: 0.5,
        keywords: ['cầm cán', 'theo hàng', 'không có lửa', 'đèn sáng an toàn', 'khoảng cách', 'không chen lấn'],
        sampleDetail: 'Cầm cán đèn và đi theo hàng ngay ngắn (0,25 đ); dùng đèn sáng an toàn/không dùng lửa trần, giữ khoảng cách, không chạy chen lấn (0,25 đ).',
      },
    ],
    modelAnswer:
      'Em chọn Hình A là đèn ông sao vì rất phù hợp cho hoạt động rước đèn Trung thu theo hàng, cầm tay gọn nhẹ và không cần quay hay ném.\n' +
      'Cách sử dụng: Cầm chắc cán đèn và đi ngay ngắn theo hàng.\n' +
      'Lưu ý an toàn: Dùng đèn không có lửa hoặc đèn LED an toàn, giữ khoảng cách với bạn và không chạy chen lấn.',
    step2Hint: 'So sánh Hình A (đèn ông sao) và Hình B (con cù quay) với hoạt động rước đèn theo hàng.',
  }),
  mkCnEssay({
    id: 'cn_b10_m102_c8',
    lessonId: L,
    examId: 'cn_b10_m102',
    prompt:
      'Bạn Hà định ném quân cờ nhỏ cho bạn bắt. Một bạn khác muốn thả diều gần đường có xe chạy. Em hãy đề xuất cách xử lí từng việc và nêu lí do.',
    points: 1,
    criteria: [
      {
        id: 'c8a',
        label: 'Xử lí việc ném quân cờ nhỏ',
        points: 0.5,
        keywords: ['không ném', 'trên bàn', 'chuyển bằng tay', 'va', 'rơi', 'thất lạc'],
        sampleDetail: 'Không ném quân cờ, đặt trên bàn hoặc chuyển cho bạn bằng tay (0,25 đ) để tránh quân va vào người, rơi hoặc thất lạc (0,25 đ).',
      },
      {
        id: 'c8b',
        label: 'Xử lí việc thả diều gần đường xe chạy',
        points: 0.5,
        keywords: ['không thả diều', 'bãi rộng', 'xa giao thông', 'đường điện', 'tai nạn'],
        sampleDetail: 'Không thả diều gần đường xe chạy, chọn bãi rộng xa giao thông và đường điện theo hướng dẫn người lớn (0,25 đ) để tránh tai nạn giao thông, va chạm hoặc nguy cơ điện giật (0,25 đ).',
      },
    ],
    modelAnswer:
      '1. Với việc ném quân cờ: Nhắc Hà không ném quân cờ mà đặt trên bàn và đưa tận tay bạn để tránh quân va vào mặt/người hoặc rơi mất.\n' +
      '2. Với việc thả diều gần đường xe chạy: Nhắc bạn không thả diều gần đường giao thông mà chọn bãi đất rộng, thoáng, xa đường xe chạy và đường dây điện (dưới sự hướng dẫn của người lớn) để tránh tai nạn giao thông và tai nạn điện.',
    step2Hint: 'Nêu rõ cách thay thế an toàn và nguy cơ phòng tránh cho từng tình huống.',
  }),
  mkCnEssay({
    id: 'cn_b10_m102_c9',
    lessonId: L,
    examId: 'cn_b10_m102',
    prompt:
      'Nhóm em được giao giới thiệu đồ chơi dân gian trong ngày hội Trung thu. Nêu hai hoạt động cụ thể giúp người xem hiểu ý nghĩa hoặc cách chơi của các món đồ chơi; giải thích tác dụng của mỗi hoạt động.',
    points: 1,
    criteria: [
      {
        id: 'c9a',
        label: 'Hoạt động 1 và tác dụng',
        points: 0.5,
        keywords: ['kể', 'ý nghĩa', 'đèn ông sao', 'tiến sĩ giấy', 'văn hóa', 'lời chúc'],
        sampleDetail: 'Kể ngắn gọn ý nghĩa đèn ông sao hoặc ông tiến sĩ giấy dịp Trung thu (0,25 đ) giúp người xem hiểu lời chúc tốt đẹp và nét đẹp văn hóa (0,25 đ).',
      },
      {
        id: 'c9b',
        label: 'Hoạt động 2 và tác dụng',
        points: 0.5,
        keywords: ['trình diễn', 'hướng dẫn', 'cách chơi', 'hứng thú', 'gìn giữ'],
        sampleDetail: 'Trình diễn hoặc hướng dẫn trực tiếp cách chơi một đồ chơi dân gian (0,25 đ) giúp người xem biết cách chơi và có hứng thú gìn giữ đồ chơi dân gian (0,25 đ).',
      },
    ],
    modelAnswer:
      '1. Thuyết minh, kể ngắn gọn ý nghĩa của đèn ông sao và ông tiến sĩ giấy trong dịp Trung thu giúp người xem hiểu được lời chúc học hành thành đạt và nét đẹp văn hóa truyền thống.\n' +
      '2. Trình diễn và hướng dẫn cách chơi một món đồ chơi dân gian giúp người xem trực tiếp trải nghiệm, biết cách chơi và thêm hứng thú gìn giữ đồ chơi dân gian.',
    step2Hint: 'Gắn hoạt động giới thiệu với không khí ngày hội Trung thu và giải thích tác dụng rõ ràng.',
  }),

  // =========================================================================
  // ĐỀ SỐ 3 — MÃ ĐỀ 103 (cn_b10_m103 — 12 câu — 10,0 điểm)
  // =========================================================================
  mkCnMatch({
    id: 'cn_b10_m103_c1',
    lessonId: L,
    examId: 'cn_b10_m103',
    prompt: 'Quan sát các hình (1–4), nối mỗi số với chữ cái chỉ tên đồ chơi tương ứng.',
    points: 2,
    leftColumnTitle: 'Số hình',
    rightColumnTitle: 'Tên đồ chơi dân gian',
    imageUrl: SVG_CN_B10_C1_103,
    imageCaption: 'Hình 1–4: Một số đồ chơi dân gian Việt Nam (Mã đề 103).',
    pairs: [
      { id: '1', leftText: 'Hình 1', rightText: 'Đèn ông sao' },
      { id: '2', leftText: 'Hình 2', rightText: 'Con cù quay' },
      { id: '3', leftText: 'Hình 3', rightText: 'Tò he' },
      { id: '4', leftText: 'Hình 4', rightText: 'Cờ cá ngựa' },
    ],
    rightOrder: ['3', '1', '4', '2'],
  }),
  mkCnMc({
    id: 'cn_b10_m103_c2a',
    lessonId: L,
    examId: 'cn_b10_m103',
    prompt: 'Đồ chơi làm thủ công thường có đặc điểm nào?',
    options: [
      'Chỉ dùng năng lượng điện',
      'Phải có động cơ',
      'Có thể dùng vật liệu tự nhiên',
      'Bắt buộc bằng kim loại',
    ],
    correct: 'c',
    explanation: 'Đồ chơi dân gian làm thủ công thường tận dụng vật liệu tự nhiên và gần gũi như tre, giấy, lá cây, bột gạo.',
  }),
  mkCnMc({
    id: 'cn_b10_m103_c2b',
    lessonId: L,
    examId: 'cn_b10_m103',
    prompt: 'Vật liệu nào phù hợp để làm khung đèn ông sao truyền thống?',
    options: ['Nan tre', 'Viên gạch', 'Tấm kính dày', 'Dây điện trần'],
    correct: 'a',
    explanation: 'Nan tre nhẹ, dẻo, dễ vót và uốn ghép thành khung ngôi sao 5 cánh.',
  }),
  mkCnMc({
    id: 'cn_b10_m103_c3a',
    lessonId: L,
    examId: 'cn_b10_m103',
    prompt: 'Nhiều đồ chơi dân gian được lưu truyền như thế nào?',
    options: [
      'Chỉ được biết ở nhà máy',
      'Chỉ xuất hiện trên mạng',
      'Chỉ có trong cửa hàng mới',
      'Qua nhiều thế hệ trong đời sống',
    ],
    correct: 'd',
    explanation: 'Đồ chơi dân gian quen thuộc và được lưu truyền qua nhiều thế hệ trong đời sống người Việt.',
  }),
  mkCnMc({
    id: 'cn_b10_m103_c3b',
    lessonId: L,
    examId: 'cn_b10_m103',
    prompt: 'Khi chơi con cù quay, mặt sân nào thích hợp nhất?',
    options: [
      'Nơi gồ ghề, nhiều đá',
      'Nơi bằng phẳng, đủ khoảng trống',
      'Nơi đông người đứng sát',
      'Nơi có nhiều vũng nước',
    ],
    correct: 'b',
    explanation: 'Mặt sân bằng phẳng và có đủ khoảng trống giúp con cù quay thuận lợi và an toàn cho mọi người.',
  }),
  mkCnMc({
    id: 'cn_b10_m103_c4a',
    lessonId: L,
    examId: 'cn_b10_m103',
    difficulty: 'van_dung',
    prompt: 'Một món đồ chơi bằng tre có hình dáng độc đáo do ông tự làm. Điều đáng trân trọng nhất là gì?',
    options: [
      'Đồ chơi có giá bán cao',
      'Đồ chơi có thể thay điện thoại',
      'Sự sáng tạo và khéo léo của ông',
      'Đồ chơi càng nặng càng tốt',
    ],
    correct: 'c',
    explanation: 'Đồ chơi thủ công dân gian đáng trân trọng ở sự sáng tạo, khéo léo và tình cảm, giá trị văn hóa.',
  }),
  mkCnMc({
    id: 'cn_b10_m103_c4b',
    lessonId: L,
    examId: 'cn_b10_m103',
    difficulty: 'van_dung',
    prompt: 'Trời không có gió, nhóm muốn chơi chong chóng. Cách nào phù hợp?',
    options: [
      'Cầm chong chóng đi ở nơi thoáng',
      'Đưa cánh quay sát mặt bạn',
      'Đặt chong chóng trong hộp kín',
      'Ném chong chóng lên mái nhà',
    ],
    correct: 'a',
    explanation: 'Cầm chong chóng đi ở nơi rộng thoáng giúp không khí chuyển động làm quay cánh mà vẫn bảo đảm an toàn.',
  }),
  mkCnTf({
    id: 'cn_b10_m103_c5',
    lessonId: L,
    examId: 'cn_b10_m103',
    prompt: 'Nam nhận xét việc chọn và sử dụng đồ chơi dân gian. Ghi Đ (đúng) hoặc S (sai) vào mỗi ô trống.',
    statements: [
      {
        label: 'a',
        text: 'Đồ chơi dân gian nhất thiết phải được làm bằng nhựa mới.',
        isTrue: false,
        explanation: 'Sai. Đồ chơi dân gian làm từ nhiều vật liệu tự nhiên gần gũi như tre, giấy, vải, bột gạo.',
      },
      {
        label: 'b',
        text: 'Giới thiệu cách chơi cho bạn giúp lưu giữ nét đẹp của đồ chơi dân gian.',
        isTrue: true,
        explanation: 'Đúng. Chia sẻ cách chơi góp phần lan tỏa và lưu truyền nét văn hóa truyền thống.',
      },
      {
        label: 'c',
        text: 'Khi nơi chơi chật hẹp, cần điều chỉnh trò chơi hoặc chuyển sang nơi phù hợp.',
        isTrue: true,
        explanation: 'Đúng. Chọn cách chơi và không gian phù hợp giúp hạn chế va chạm, giữ an toàn.',
      },
      {
        label: 'd',
        text: 'Cất ngay đồ chơi giấy đang ướt vào hộp kín sẽ giúp bảo quản lâu hơn.',
        isTrue: false,
        explanation: 'Sai. Cần hong khô đồ chơi giấy ở nơi thoáng trước khi cất; hộp kín giữ ẩm làm giấy dễ mốc hỏng.',
      },
    ],
  }),
  mkCnEssay({
    id: 'cn_b10_m103_c6',
    lessonId: L,
    examId: 'cn_b10_m103',
    prompt:
      'Nam rủ một em nhỏ cầm chong chóng chạy trên cầu thang. Sau khi chơi, Nam phát hiện que của chong chóng bị gãy, có đầu nhọn.\n' +
      'a) Chạy chơi trên cầu thang có phù hợp không? Vì sao?\n' +
      'b) Nam nên xử lí món đồ chơi bị gãy thế nào? Nêu lí do.',
    points: 1,
    criteria: [
      {
        id: 'c6a',
        label: 'Nhận xét chạy chơi trên cầu thang',
        points: 0.5,
        keywords: ['không phù hợp', 'cầu thang', 'trượt', 'ngã', 'va'],
        sampleDetail: 'Không phù hợp (0,25 đ) vì chạy trên cầu thang rất dễ trượt ngã hoặc va vào người khác (0,25 đ).',
      },
      {
        id: 'c6b',
        label: 'Xử lí đồ chơi bị gãy đầu nhọn',
        points: 0.5,
        keywords: ['ngừng dùng', 'xa em nhỏ', 'người lớn', 'đầu nhọn', 'bị thương'],
        sampleDetail: 'Ngừng dùng, để xa tầm tay em nhỏ và báo người lớn sửa hoặc bỏ đúng cách (0,25 đ) để tránh đầu nhọn làm bị thương (0,25 đ).',
      },
    ],
    modelAnswer:
      'a) Chạy chơi trên cầu thang không phù hợp vì rất dễ bị trượt chân, ngã hoặc va vào người khác.\n' +
      'b) Nam cần ngừng dùng chong chóng bị gãy, cất xa em nhỏ và báo người lớn sửa hoặc bỏ đúng cách để tránh đầu nhọn làm bị thương.',
    step2Hint: 'Mỗi ý nêu kết luận rõ ràng kèm lí do bảo đảm an toàn cho bản thân và em nhỏ.',
  }),
  mkCnEssay({
    id: 'cn_b10_m103_c7',
    lessonId: L,
    examId: 'cn_b10_m103',
    prompt:
      'Ngày hội có sân rộng, vạch đứng và vòng đích để các bạn thay phiên ném đồ chơi qua vòng, không ném vào người. Quan sát Hình A và B. Chọn một hình, gọi tên đồ chơi, giải thích vì sao phù hợp, nêu cách chơi và một lưu ý an toàn.',
    imageUrl: SVG_CN_B10_C7_103,
    imageCaption: 'Hình A (Chong chóng) và Hình B (Quả còn) — Mã đề 103.',
    points: 1,
    criteria: [
      {
        id: 'c7a',
        label: 'Chọn đúng hình, tên và lí do phù hợp',
        points: 0.5,
        keywords: ['hình b', 'quả còn', 'ném', 'vòng đích'],
        sampleDetail: 'Chọn Hình B – quả còn (0,25 đ); phù hợp trò chơi tung/ném quả còn qua vòng đích (0,25 đ).',
      },
      {
        id: 'c7b',
        label: 'Cách chơi và lưu ý an toàn',
        points: 0.5,
        keywords: ['vạch', 'lần lượt', 'vòng đích', 'chờ lượt', 'không đứng trước', 'không ném'],
        sampleDetail: 'Đứng sau vạch, lần lượt tung/ném quả còn qua vòng đích theo luật (0,25 đ); chờ đến lượt, không đứng trước người ném và không ném khi có người ở khu vực đích (0,25 đ).',
      },
    ],
    modelAnswer:
      'Em chọn Hình B là quả còn vì đây là đồ chơi dân gian phù hợp với trò chơi tung/ném qua vòng đích trên sân rộng.\n' +
      'Cách chơi: Các bạn đứng sau vạch quy định, lần lượt cầm dây tung quả còn về phía vòng đích theo luật.\n' +
      'Lưu ý an toàn: Xếp hàng chờ lượt, không đứng chắn phía trước người ném và không ném khi có người ở khu vực đích.',
    step2Hint: 'So sánh Hình A (chong chóng) và Hình B (quả còn) với trò chơi ném qua vòng đích.',
  }),
  mkCnEssay({
    id: 'cn_b10_m103_c8',
    lessonId: L,
    examId: 'cn_b10_m103',
    prompt:
      'Nhóm bạn đang bắn bi sát chỗ em nhỏ chơi; một bạn muốn kéo dây đồ chơi ngang lối đi đông người. Em hãy đề xuất cách xử lí từng việc và nêu lí do.',
    points: 1,
    criteria: [
      {
        id: 'c8a',
        label: 'Xử lí việc bắn bi sát em nhỏ',
        points: 0.5,
        keywords: ['dừng', 'chuyển chỗ', 'thu đủ bi', 'miệng', 'giẫm'],
        sampleDetail: 'Dừng bắn bi ở gần em nhỏ, chuyển sang chỗ chơi phù hợp và thu đủ bi (0,25 đ) để tránh em nhỏ nhặt đưa vào miệng hoặc giẫm phải bi ngã (0,25 đ).',
      },
      {
        id: 'c8b',
        label: 'Xử lí việc kéo dây ngang lối đi',
        points: 0.5,
        keywords: ['không kéo dây', 'thu dây', 'nơi rộng', 'vắng người', 'vấp ngã', 'vướng'],
        sampleDetail: 'Không kéo dây ngang lối đi, thu dây và chọn nơi rộng, vắng người (0,25 đ) để tránh mọi người bị vấp ngã hoặc dây vướng vào người (0,25 đ).',
      },
    ],
    modelAnswer:
      '1. Với việc bắn bi sát em nhỏ: Dừng chơi ngay chỗ đó, thu đủ bi và chuyển sang khu vực chơi phù hợp xa em nhỏ để tránh em nhặt bi cho vào miệng hoặc giẫm trượt ngã.\n' +
      '2. Với việc kéo dây ngang lối đi: Nhắc bạn không căng/kéo dây qua lối đi đông người, thu gọn dây và chuyển ra nơi rộng, vắng người để tránh làm người qua lại bị vấp ngã hoặc vướng dây.',
    step2Hint: 'Nêu rõ hành động điều chỉnh địa điểm chơi và lí do phòng tránh tai nạn.',
  }),
  mkCnEssay({
    id: 'cn_b10_m103_c9',
    lessonId: L,
    examId: 'cn_b10_m103',
    prompt:
      'Em muốn cùng gia đình gìn giữ đồ chơi dân gian. Hãy nêu hai việc cụ thể em có thể thực hiện ở nhà hoặc trong dịp lễ, tết và giải thích tác dụng của mỗi việc đối với việc gìn giữ nét văn hóa.',
    points: 1,
    criteria: [
      {
        id: 'c9a',
        label: 'Việc làm 1 và tác dụng',
        points: 0.5,
        keywords: ['ông bà', 'người thân', 'kể chuyện', 'hướng dẫn', 'cùng chơi', 'lưu truyền', 'gắn kết'],
        sampleDetail: 'Nhờ ông bà/người thân kể chuyện, hướng dẫn cách làm hoặc chơi đồ chơi dân gian rồi cùng chơi (0,25 đ) giúp học hỏi, lưu truyền cách chơi và gắn kết thế hệ (0,25 đ).',
      },
      {
        id: 'c9b',
        label: 'Việc làm 2 và tác dụng',
        points: 0.5,
        keywords: ['cất giữ', 'bảo quản', 'giới thiệu', 'ngày hội', 'dịp lễ', 'trân trọng', 'gìn giữ'],
        sampleDetail: 'Bảo quản cẩn thận, giới thiệu hoặc mang đồ chơi dân gian chơi trong dịp lễ, tết (0,25 đ) giúp đồ chơi tiếp tục được trân trọng và gìn giữ (0,25 đ).',
      },
    ],
    modelAnswer:
      '1. Nhờ ông bà, cha mẹ kể chuyện và hướng dẫn làm hoặc chơi một món đồ chơi dân gian rồi cả nhà cùng chơi để học hỏi, lưu truyền cách chơi và gắn kết các thế hệ.\n' +
      '2. Cất giữ, bảo quản cẩn thận và sử dụng, giới thiệu các đồ chơi dân gian (như đèn ông sao, tò he) trong dịp lễ, tết để đồ chơi luôn được trân trọng và gìn giữ.',
    step2Hint: 'Chọn 2 việc gần gũi trong gia đình/ngày lễ và nêu tác dụng giữ gìn truyền thống văn hóa.',
  }),

  // =========================================================================
  // ĐỀ SỐ 4 — ĐỀ ÔN TẬP SỐ 1 (cn_b10_de01 — 8 câu — 10,0 điểm)
  // =========================================================================
  mkCnMc({
    id: 'cn_b10_de01_c1',
    lessonId: L,
    examId: 'cn_b10_de01',
    points: 1,
    imageUrl: IMG_CN_B10,
    imageCaption: 'Minh hoạ các món đồ chơi dân gian truyền thống Việt Nam (Bài 10 – Công nghệ 4 KNTT).',
    prompt: 'Đặc điểm nào sau đây mô tả đúng về đồ chơi dân gian?',
    options: [
      'Làm từ vật liệu dễ kiếm, gần gũi và quen thuộc với nhiều thế hệ',
      'Luôn phải dùng pin và điều khiển từ xa để hoạt động',
      'Chỉ xuất hiện ở các thành phố lớn từ vài năm gần đây',
      'Chỉ được nhập khẩu từ nước ngoài, không thể tự làm',
    ],
    correct: 'a',
    explanation: 'Đồ chơi dân gian được làm từ vật liệu dễ kiếm, gần gũi và quen thuộc với nhiều thế hệ người Việt.',
  }),
  mkCnMc({
    id: 'cn_b10_de01_c2',
    lessonId: L,
    examId: 'cn_b10_de01',
    points: 1,
    prompt: 'Món đồ chơi dân gian nào dưới đây thường gắn liền với đêm rước đèn Tết Trung thu?',
    options: [
      'Ô tô điều khiển từ xa',
      'Bộ xếp hình điện tử',
      'Đèn ông sao',
      'Búp bê biết nói',
    ],
    correct: 'c',
    explanation: 'Đèn ông sao là món đồ chơi dân gian tiêu biểu trong đêm rước đèn Tết Trung thu.',
  }),
  mkCnMc({
    id: 'cn_b10_de01_c3',
    lessonId: L,
    examId: 'cn_b10_de01',
    points: 1,
    prompt: 'Nguyên liệu chính để nặn tò he truyền thống là gì?',
    options: [
      'Đất sét công nghiệp có mùi thơm',
      'Bột gạo tẻ trộn ít bột nếp, luộc chín và nhuộm màu',
      'Nhựa cứng đun chảy đổ vào khuôn',
      'Giấy báo cũ ngâm nước rồi ép khô',
    ],
    correct: 'b',
    explanation: 'Tò he truyền thống được nặn từ bột gạo tẻ trộn ít bột nếp, luộc chín và nhuộm màu tự nhiên.',
  }),
  mkCnMc({
    id: 'cn_b10_de01_c4',
    lessonId: L,
    examId: 'cn_b10_de01',
    difficulty: 'van_dung',
    points: 1,
    prompt: 'Cách chơi nào sau đây thể hiện việc sử dụng đồ chơi dân gian an toàn và đúng cách?',
    options: [
      'Cầm que đánh nhau giả vờ trong giờ ra chơi',
      'Chơi ném con quay (cù) ngay chỗ có đông em nhỏ',
      'Chơi xong để nguyên đồ chơi rải rác trên lối đi',
      'Rước đèn thẳng hàng, giữ khoảng cách và cất gọn sau khi chơi',
    ],
    correct: 'd',
    explanation: 'Rước đèn thẳng hàng, giữ khoảng cách và cất gọn sau khi chơi bảo đảm an toàn và ngăn nắp.',
  }),
  mkCnTf({
    id: 'cn_b10_de01_c5',
    lessonId: L,
    examId: 'cn_b10_de01',
    points: 2,
    prompt: 'Chọn Đúng hoặc Sai cho mỗi nhận định sau về đồ chơi dân gian:',
    statements: [
      {
        label: 'a',
        text: 'Đồ chơi dân gian thể hiện sự khéo léo, sáng tạo và nét đẹp văn hóa của người Việt.',
        isTrue: true,
        explanation: 'Đúng. Đồ chơi dân gian mang đậm bản sắc văn hóa và sự khéo léo của người Việt.',
      },
      {
        label: 'b',
        text: 'Chỉ có thợ thủ công lành nghề mới có thể tự làm được đồ chơi dân gian.',
        isTrue: false,
        explanation: 'Sai. Cả thợ thủ công lẫn mọi người (học sinh, gia đình) đều có thể tự làm đồ chơi dân gian đơn giản.',
      },
      {
        label: 'c',
        text: 'Chơi ném con quay (cù) ở nơi đông người có thể gây nguy hiểm cho người xung quanh.',
        isTrue: true,
        explanation: 'Đúng. Con quay có mũi nhọn và lực xoay mạnh, chỉ nên chơi ở sân phẳng, rộng, vắng người.',
      },
      {
        label: 'd',
        text: 'Sau khi chơi xong, em nên để đồ chơi bừa bộn trên sân để hôm sau khỏi mất công lấy lại.',
        isTrue: false,
        explanation: 'Sai. Cần thu dọn và cất giữ đồ chơi gọn gàng để tránh vấp ngã và giữ đồ chơi bền đẹp.',
      },
    ],
  }),
  mkCnEssay({
    id: 'cn_b10_de01_c6',
    lessonId: L,
    examId: 'cn_b10_de01',
    prompt: 'Em hãy kể tên 4 loại đồ chơi dân gian quen thuộc mà em biết và ghi 1 vật liệu chính thường dùng để làm mỗi loại.',
    points: 1,
    criteria: [
      {
        id: 'c6a',
        label: 'Kể 2 loại đầu kèm vật liệu chính',
        points: 0.5,
        keywords: ['đèn ông sao', 'tò he', 'tre', 'giấy', 'bột gạo'],
        sampleDetail: 'VD: Đèn ông sao (tre, giấy bóng màu); Tò he (bột gạo tẻ pha bột nếp).',
      },
      {
        id: 'c6b',
        label: 'Kể 2 loại tiếp theo kèm vật liệu chính',
        points: 0.5,
        keywords: ['diều', 'mặt nạ', 'trống', 'chong chóng', 'trâu lá mít', 'lá', 'giấy', 'gỗ'],
        sampleDetail: 'VD: Diều giấy (tre, giấy, dây); Mặt nạ giấy bồi (giấy, hồ dán).',
      },
    ],
    modelAnswer:
      '1. Đèn ông sao: nan tre, giấy bóng màu.\n' +
      '2. Tò he: bột gạo tẻ pha ít bột nếp.\n' +
      '3. Diều giấy: nan tre, giấy nhẹ, dây.\n' +
      '4. Mặt nạ giấy bồi: giấy bồi, hồ dán.',
    step2Hint: 'Mỗi món đồ chơi dân gian nêu kèm 1 vật liệu gần gũi, chính xác (4 × 0,25 đ).',
  }),
  mkCnEssay({
    id: 'cn_b10_de01_c7',
    lessonId: L,
    examId: 'cn_b10_de01',
    difficulty: 'nang_cao',
    prompt:
      'Trong giờ ra chơi, một bạn rủ em cầm que tre đánh nhau giả vờ và bắn súng cao su về phía các bạn khác. Em sẽ ứng xử như thế nào? Vì sao?',
    points: 1.5,
    criteria: [
      {
        id: 'c7a',
        label: 'Thái độ từ chối và khuyên bạn dừng',
        points: 0.5,
        keywords: ['từ chối', 'không chơi', 'nhắc bạn', 'dừng'],
        sampleDetail: 'Nêu rõ thái độ từ chối và khuyên bạn dừng hành động nguy hiểm.',
      },
      {
        id: 'c7b',
        label: 'Giải thích đúng lí do nguy hiểm',
        points: 0.5,
        keywords: ['mắt', 'đau', 'thương tích', 'nguy hiểm', 'bạn bè'],
        sampleDetail: 'Cầm que đánh nhau hoặc bắn súng cao su dễ chọc trúng mắt, gây thương tích cho bạn bè và người xung quanh.',
      },
      {
        id: 'c7c',
        label: 'Đề xuất trò chơi an toàn thay thế',
        points: 0.5,
        keywords: ['ô ăn quan', 'nhảy dây', 'tò he', 'chong chóng', 'an toàn', 'rủ bạn'],
        sampleDetail: 'Đề xuất trò chơi an toàn, lành mạnh thay thế phù hợp lứa tuổi (ô ăn quan, nhảy dây, nặn tò he...).',
      },
    ],
    modelAnswer:
      'Em sẽ từ chối và nhắc bạn không chơi như vậy vì cầm que đánh nhau hoặc bắn súng cao su rất dễ chọc trúng mắt, làm đau và gây thương tích cho bạn bè xung quanh. Sau đó, em rủ bạn chơi trò an toàn, vui vẻ hơn như ô ăn quan, nhảy dây hoặc nặn tò he.',
    step2Hint: 'Trình bày đủ 3 ý: từ chối – giải thích nguy hiểm – gợi ý trò chơi lành mạnh thay thế.',
  }),
  mkCnEssay({
    id: 'cn_b10_de01_c8',
    lessonId: L,
    examId: 'cn_b10_de01',
    difficulty: 'nang_cao',
    prompt:
      'Em hãy giới thiệu ngắn gọn một đồ chơi dân gian mà em yêu thích (tên đồ chơi, đặc điểm/vật liệu chính và lưu ý an toàn khi chơi).',
    points: 1.5,
    criteria: [
      {
        id: 'c8a',
        label: 'Tên một đồ chơi dân gian hợp lệ',
        points: 0.5,
        keywords: ['đèn ông sao', 'tò he', 'diều', 'chong chóng', 'cờ cá ngựa', 'mặt nạ'],
        sampleDetail: 'Nêu rõ tên một đồ chơi dân gian hợp lệ (VD: đèn ông sao).',
      },
      {
        id: 'c8b',
        label: 'Đặc điểm nổi bật / vật liệu chính',
        points: 0.5,
        keywords: ['nan tre', 'giấy', '5 cánh', 'trung thu', 'bột gạo', 'vật liệu'],
        sampleDetail: 'Mô tả đúng ít nhất 1 đặc điểm nổi bật hoặc vật liệu chính/cách chơi.',
      },
      {
        id: 'c8c',
        label: 'Lưu ý an toàn hoặc bảo quản',
        points: 0.5,
        keywords: ['thẳng hàng', 'cẩn thận', 'khô ráo', 'an toàn', 'cất gọn'],
        sampleDetail: 'Nêu ít nhất 1 lưu ý an toàn khi chơi hoặc cách bảo quản phù hợp.',
      },
    ],
    modelAnswer:
      'Em thích nhất là đèn ông sao. Đèn có khung hình ngôi sao 5 cánh làm bằng nan tre vót nhẵn và dán giấy bóng màu rực rỡ, thường dùng trong dịp Tết Trung thu. Khi rước đèn, em đi thẳng hàng, cẩn thận với đầu nan tre, không dùng lửa trần và cất đèn ở nơi khô ráo sau khi chơi.',
    step2Hint: 'Viết đủ 3 phần: tên đồ chơi, vật liệu/đặc điểm và 1 lưu ý an toàn khi chơi.',
  }),

  // =========================================================================
  // ĐỀ SỐ 5 — ĐỀ ÔN TẬP SỐ 2 (cn_b10_de02 — 8 câu — 10,0 điểm)
  // =========================================================================
  mkCnMc({
    id: 'cn_b10_de02_c1',
    lessonId: L,
    examId: 'cn_b10_de02',
    points: 1,
    imageUrl: IMG_CN_B10,
    imageCaption: 'Minh hoạ các món đồ chơi dân gian Việt Nam (Bài 10 – Công nghệ 4 KNTT).',
    prompt: 'Món đồ chơi nào dưới đây KHÔNG phải là đồ chơi dân gian?',
    options: [
      'Đèn kéo quân',
      'Mặt nạ giấy bồi',
      'Trống ếch',
      'Máy chơi game cầm tay',
    ],
    correct: 'd',
    explanation: 'Máy chơi game cầm tay là thiết bị điện tử hiện đại, không phải đồ chơi dân gian.',
  }),
  mkCnMc({
    id: 'cn_b10_de02_c2',
    lessonId: L,
    examId: 'cn_b10_de02',
    points: 1,
    prompt: 'Vì sao khi sử dụng đồ chơi dân gian, em cần chọn loại phù hợp với lứa tuổi của mình?',
    options: [
      'Để đồ chơi luôn có giá đắt tiền hơn',
      'Để bảo đảm an toàn và chơi đúng cách',
      'Để không cần phải cất dọn sau khi chơi',
      'Để chơi được ở mọi nơi đông người',
    ],
    correct: 'b',
    explanation: 'Chọn đồ chơi phù hợp lứa tuổi giúp chơi đúng cách và bảo đảm an toàn cho bản thân.',
  }),
  mkCnMc({
    id: 'cn_b10_de02_c3',
    lessonId: L,
    examId: 'cn_b10_de02',
    points: 1,
    prompt: 'Đồ chơi dân gian nào dưới đây thường được làm từ lá cây gần gũi ở làng quê?',
    options: [
      'Trâu lá mít, cào cào lá dứa',
      'Đèn cù bằng dây thép',
      'Con quay gỗ sơn màu',
      'Tò he bằng bột gạo',
    ],
    correct: 'a',
    explanation: 'Trâu lá mít và cào cào lá dứa là những đồ chơi dân gian khéo léo làm từ lá cây.',
  }),
  mkCnMc({
    id: 'cn_b10_de02_c4',
    lessonId: L,
    examId: 'cn_b10_de02',
    difficulty: 'van_dung',
    points: 1,
    prompt: 'Một nhóm bạn học sinh lớp 4 định trèo lên chơi cây đu cỡ lớn vốn thiết kế dành riêng cho người lớn. Nhận xét nào đúng?',
    options: [
      'Rất nên chơi vì cây đu càng cao càng vui',
      'Phù hợp vì chỉ cần có đông bạn đứng xem xung quanh',
      'Không phù hợp lứa tuổi vì có thể gây nguy hiểm cho trẻ em',
      'An toàn nếu các bạn nhắm mắt khi đu',
    ],
    correct: 'c',
    explanation: 'Cây đu cỡ lớn dành cho người lớn không phù hợp với học sinh lớp 4 vì rất dễ té ngã, gây nguy hiểm.',
  }),
  mkCnTf({
    id: 'cn_b10_de02_c5',
    lessonId: L,
    examId: 'cn_b10_de02',
    points: 2,
    prompt: 'Chọn Đúng hoặc Sai cho mỗi nhận định sau về đồ chơi dân gian:',
    statements: [
      {
        label: 'a',
        text: 'Tất cả đồ chơi dân gian đều được sản xuất hoàn toàn bằng nhựa trong nhà máy hiện đại.',
        isTrue: false,
        explanation: 'Sai. Đồ chơi dân gian chủ yếu làm thủ công từ vật liệu tự nhiên gần gũi như tre, giấy, gỗ, lá, bột gạo.',
      },
      {
        label: 'b',
        text: 'Đèn kéo quân, đèn lồng và mặt nạ giấy bồi đều là những đồ chơi dân gian quen thuộc.',
        isTrue: true,
        explanation: 'Đúng. Đây đều là các đồ chơi dân gian truyền thống quen thuộc của thiếu nhi Việt Nam.',
      },
      {
        label: 'c',
        text: 'Có thể chơi bắn súng cao su ở sân trường đông bạn vì đó là trò chơi dân gian.',
        isTrue: false,
        explanation: 'Sai. Bắn súng cao su ở nơi đông bạn rất nguy hiểm, dễ gây chấn thương mắt và cơ thể.',
      },
      {
        label: 'd',
        text: 'Thu dọn và cất đồ chơi đúng chỗ sau khi chơi giúp giữ đồ chơi bền đẹp và sân chơi gọn gàng.',
        isTrue: true,
        explanation: 'Đúng. Bảo quản đúng chỗ giúp đồ chơi lâu hỏng và giữ sân chơi an toàn, sạch đẹp.',
      },
    ],
  }),
  mkCnMatch({
    id: 'cn_b10_de02_c6',
    lessonId: L,
    examId: 'cn_b10_de02',
    difficulty: 'van_dung',
    prompt: 'Hãy nối mỗi đồ chơi dân gian ở cột A với vật liệu hoặc đặc điểm chính ở cột B:',
    points: 1,
    leftColumnTitle: 'Cột A – Đồ chơi dân gian',
    rightColumnTitle: 'Cột B – Vật liệu / đặc điểm chính',
    pairs: [
      { id: '1', leftText: 'Tò he', rightText: 'Bột gạo tẻ pha chút bột nếp nhuộm màu' },
      { id: '2', leftText: 'Đèn ông sao', rightText: 'Khung tre hình sao 5 cánh dán giấy bóng màu' },
      { id: '3', leftText: 'Mặt nạ giấy bồi', rightText: 'Giấy bồi đắp khuôn hình nhân vật dân gian' },
      { id: '4', leftText: 'Diều giấy', rightText: 'Nan tre, giấy nhẹ và dây thả lên cao' },
    ],
    rightOrder: ['4', '1', '3', '2'],
  }),
  mkCnEssay({
    id: 'cn_b10_de02_c7',
    lessonId: L,
    examId: 'cn_b10_de02',
    difficulty: 'nang_cao',
    prompt: 'Em hãy nêu 3 việc nên làm để giữ an toàn và bảo quản đồ chơi dân gian khi chơi cùng bạn bè hoặc người thân.',
    points: 1.5,
    criteria: [
      {
        id: 'c7a',
        label: 'Việc 1: Chọn đồ chơi phù hợp, an toàn',
        points: 0.5,
        keywords: ['chọn', 'an toàn', 'không sắc nhọn', 'lứa tuổi'],
        sampleDetail: 'Chọn đồ chơi an toàn, không sắc nhọn, không hư hỏng và phù hợp lứa tuổi.',
      },
      {
        id: 'c7b',
        label: 'Việc 2: Chơi đúng cách ở không gian phù hợp',
        points: 0.5,
        keywords: ['đúng cách', 'không ném', 'không đánh nhau', 'không gian', 'rộng'],
        sampleDetail: 'Chơi đúng cách ở không gian phù hợp, không ném hay đánh nhau ở nơi đông người.',
      },
      {
        id: 'c7c',
        label: 'Việc 3: Thu dọn và cất giữ bảo quản',
        points: 0.5,
        keywords: ['thu dọn', 'cất giữ', 'khô ráo', 'gọn gàng'],
        sampleDetail: 'Thu dọn, cất giữ đồ chơi ở nơi khô ráo, gọn gàng sau khi chơi.',
      },
    ],
    modelAnswer:
      '1. Chọn đồ chơi an toàn, không sắc nhọn và phù hợp lứa tuổi.\n' +
      '2. Chơi đúng cách ở không gian phù hợp, không ném hay đánh nhau ở nơi đông người.\n' +
      '3. Thu dọn và cất giữ đồ chơi ở nơi khô ráo, gọn gàng sau khi chơi.',
    step2Hint: 'Nêu đủ 3 bước: trước khi chơi (chọn đồ), trong khi chơi (chơi an toàn) và sau khi chơi (thu dọn bảo quản).',
  }),
  mkCnEssay({
    id: 'cn_b10_de02_c8',
    lessonId: L,
    examId: 'cn_b10_de02',
    difficulty: 'nang_cao',
    prompt: 'Em hãy nêu 1 điểm giống nhau và 1 điểm khác nhau giữa đồ chơi dân gian và đồ chơi hiện đại (điện tử, lắp ráp nhựa).',
    points: 1.5,
    criteria: [
      {
        id: 'c8a',
        label: '1 điểm giống nhau',
        points: 0.75,
        keywords: ['giống', 'niềm vui', 'giải trí', 'vui chơi', 'an toàn', 'khéo léo'],
        sampleDetail: 'Đều mang lại niềm vui, giúp giải trí, phát triển sự khéo léo/tư duy và cần chơi an toàn, đúng cách.',
      },
      {
        id: 'c8b',
        label: '1 điểm khác nhau',
        points: 0.75,
        keywords: ['khác', 'tự nhiên', 'dễ kiếm', 'thủ công', 'nhựa', 'điện tử', 'nhà máy'],
        sampleDetail: 'Đồ chơi dân gian làm thủ công từ vật liệu tự nhiên, dễ kiếm; đồ chơi hiện đại làm từ nhựa, kim loại hoặc linh kiện điện tử sản xuất công nghiệp.',
      },
    ],
    modelAnswer:
      'Điểm giống nhau: Đều mang lại niềm vui, giúp giải trí, rèn tư duy và cần sử dụng an toàn, đúng cách.\n' +
      'Điểm khác nhau: Đồ chơi dân gian thường làm thủ công từ vật liệu tự nhiên, dễ kiếm và có thể tự làm; còn đồ chơi hiện đại thường làm bằng nhựa, kim loại hoặc có mạch điện tử sản xuất trong nhà máy.',
    step2Hint: 'So sánh mục đích vui chơi (giống nhau) và vật liệu/cách làm ra sản phẩm (khác nhau).',
  }),

  // =========================================================================
  // ĐỀ SỐ 6 — ĐỀ ÔN TẬP SỐ 3 (cn_b10_de03 — 8 câu — 10,0 điểm)
  // =========================================================================
  mkCnMc({
    id: 'cn_b10_de03_c1',
    lessonId: L,
    examId: 'cn_b10_de03',
    points: 1,
    imageUrl: IMG_CN_B10,
    imageCaption: 'Minh hoạ các món đồ chơi dân gian Việt Nam (Bài 10 – Công nghệ 4 KNTT).',
    prompt: 'Phát biểu nào sau đây đúng về người làm ra đồ chơi dân gian?',
    options: [
      'Chỉ các nhà khoa học mới làm được',
      'Cả thợ thủ công và mọi người đều có thể tự làm',
      'Chỉ máy móc tự động mới tạo ra được',
      'Không ai có thể tự làm đồ chơi dân gian ở nhà',
    ],
    correct: 'b',
    explanation: 'Đồ chơi dân gian có thể do nghệ nhân/thợ thủ công làm ra hoặc mọi người tự làm từ vật liệu dễ kiếm.',
  }),
  mkCnMc({
    id: 'cn_b10_de03_c2',
    lessonId: L,
    examId: 'cn_b10_de03',
    points: 1,
    prompt: 'Tiếng trống ếch rộn ràng thường gắn liền với dịp nào trong năm?',
    options: [
      'Ngày khai giảng đầu năm học',
      'Ngày thi học kì',
      'Mùa thu hoạch lúa',
      'Tết Trung thu và ngày Tết Thiếu nhi',
    ],
    correct: 'd',
    explanation: 'Trống ếch cùng đèn ông sao, đầu sư tử thường rộn ràng trong dịp Tết Trung thu và Tết Thiếu nhi.',
  }),
  mkCnMc({
    id: 'cn_b10_de03_c3',
    lessonId: L,
    examId: 'cn_b10_de03',
    points: 1,
    prompt: 'Hành động nào sau đây là KHÔNG đúng khi sử dụng đồ chơi dân gian?',
    options: [
      'Cùng bạn chơi ô ăn quan vui vẻ, đúng luật',
      'Giữ gìn mặt nạ giấy bồi cẩn thận sau khi chơi',
      'Cầm que đánh nhau hoặc ném con quay vào chỗ đông người',
      'Rước đèn ông sao theo hàng ngay ngắn',
    ],
    correct: 'c',
    explanation: 'Cầm que đánh nhau hoặc ném con quay vào chỗ đông người rất nguy hiểm, không đúng quy tắc an toàn.',
  }),
  mkCnMc({
    id: 'cn_b10_de03_c4',
    lessonId: L,
    examId: 'cn_b10_de03',
    difficulty: 'van_dung',
    points: 1,
    prompt: 'Nếu muốn tự làm một món đồ chơi dân gian đơn giản ở nhà, em nên ưu tiên chọn nhóm vật liệu nào?',
    options: [
      'Giấy màu, nan tre nhẵn hoặc lá cây sạch, dễ kiếm và an toàn',
      'Mảnh kính vỡ và dây kẽm sắc nhọn',
      'Pin cũ bị rò rỉ và bóng đèn vỡ',
      'Hóa chất tẩy rửa và chai nhựa chưa súc rửa',
    ],
    correct: 'a',
    explanation: 'Giấy màu, nan tre vót nhẵn và lá cây sạch là những vật liệu gần gũi, dễ kiếm và an toàn cho học sinh.',
  }),
  mkCnTf({
    id: 'cn_b10_de03_c5',
    lessonId: L,
    examId: 'cn_b10_de03',
    points: 2,
    prompt: 'Chọn Đúng hoặc Sai cho mỗi nhận định sau về cách chơi và giá trị đồ chơi dân gian:',
    statements: [
      {
        label: 'a',
        text: 'Rước đèn thẳng hàng, giữ khoảng cách an toàn khi chơi đèn Trung thu là cách chơi đúng.',
        isTrue: true,
        explanation: 'Đúng. Đi thẳng hàng, giữ khoảng cách giúp tránh xô đẩy, va chạm.',
      },
      {
        label: 'b',
        text: 'Học sinh lớp 4 có thể tự do chơi tất cả các trò chơi cỡ lớn dành cho người lớn.',
        isTrue: false,
        explanation: 'Sai. Học sinh cần chọn đồ chơi và trò chơi phù hợp lứa tuổi để bảo đảm an toàn.',
      },
      {
        label: 'c',
        text: 'Đồ chơi dân gian không mang lại ý nghĩa gì đối với văn hóa truyền thống Việt Nam.',
        isTrue: false,
        explanation: 'Sai. Đồ chơi dân gian lưu giữ nét đẹp văn hóa truyền thống, sự sáng tạo và gắn kết các thế hệ.',
      },
      {
        label: 'd',
        text: 'Tự nặn tò he giúp rèn luyện sự khéo léo của đôi tay và phát huy trí tưởng tượng.',
        isTrue: true,
        explanation: 'Đúng. Nặn tạo hình bằng tay giúp rèn luyện sự khéo léo và sáng tạo.',
      },
    ],
  }),
  mkCnFill({
    id: 'cn_b10_de03_c6',
    lessonId: L,
    examId: 'cn_b10_de03',
    points: 1,
    prompt:
      'Điền từ thích hợp (dễ kiếm / quen thuộc / tự làm / an toàn) vào chỗ trống trong hai câu sau:\n' +
      'a) Đồ chơi dân gian thường được làm từ vật liệu …………, gần gũi và là món chơi ………… của nhiều thế hệ người Việt.\n' +
      'b) Mọi người đều có thể ………… đồ chơi dân gian đơn giản và cần chọn đồ chơi …………, phù hợp lứa tuổi.',
    expression: 'Từ gợi ý: dễ kiếm | quen thuộc | tự làm | an toàn',
    steps: [
      { id: 's1', label: 'a) Chỗ trống 1', placeholder: 'Nhập từ...', acceptedAnswers: ['dễ kiếm'] },
      { id: 's2', label: 'a) Chỗ trống 2', placeholder: 'Nhập từ...', acceptedAnswers: ['quen thuộc'] },
      { id: 's3', label: 'b) Chỗ trống 3', placeholder: 'Nhập từ...', acceptedAnswers: ['tự làm'] },
      { id: 's4', label: 'b) Chỗ trống 4', placeholder: 'Nhập từ...', acceptedAnswers: ['an toàn'] },
    ],
    step2Hint: 'Đọc trọn câu để chọn từ có nghĩa phù hợp nhất với từng vị trí trống.',
    answerSummary: 'a) dễ kiếm; quen thuộc. b) tự làm; an toàn.',
  }),
  mkCnEssay({
    id: 'cn_b10_de03_c7',
    lessonId: L,
    examId: 'cn_b10_de03',
    difficulty: 'nang_cao',
    prompt:
      'Nhóm em được giao nhiệm vụ cùng nhau chơi và giới thiệu một đồ chơi dân gian của địa phương. Em hãy nêu 3 bước chuẩn bị và thực hiện để buổi chơi diễn ra vui vẻ, an toàn.',
    points: 1.5,
    criteria: [
      {
        id: 'c7a',
        label: 'Bước 1 (Chuẩn bị)',
        points: 0.5,
        keywords: ['chuẩn bị', 'chọn đồ chơi', 'an toàn', 'lứa tuổi', 'không gian', 'sân rộng'],
        sampleDetail: 'Chọn đồ chơi an toàn, hợp lứa tuổi và kiểm tra không gian chơi rộng rãi.',
      },
      {
        id: 'c7b',
        label: 'Bước 2 (Thực hiện chơi)',
        points: 0.5,
        keywords: ['hướng dẫn', 'đúng luật', 'đúng cách', 'không xô đẩy', 'an toàn'],
        sampleDetail: 'Phân công người hướng dẫn, cùng chơi đúng luật/đúng cách, không xô đẩy gây nguy hiểm.',
      },
      {
        id: 'c7c',
        label: 'Bước 3 (Kết thúc & thu dọn)',
        points: 0.5,
        keywords: ['chia sẻ', 'thu dọn', 'bảo quản', 'gọn gàng'],
        sampleDetail: 'Chia sẻ cảm nhận với lớp và cùng nhau thu dọn, bảo quản đồ chơi gọn gàng.',
      },
    ],
    modelAnswer:
      'Bước 1 (Chuẩn bị): Chọn đồ chơi dân gian phù hợp lứa tuổi, kiểm tra độ an toàn và chọn sân chơi rộng rãi.\n' +
      'Bước 2 (Thực hiện): Phân công bạn giới thiệu, hướng dẫn luật chơi rồi cùng chơi đúng luật, không xô đẩy hay gây nguy hiểm.\n' +
      'Bước 3 (Kết thúc): Chia sẻ cảm nhận với lớp và cùng nhau thu dọn, bảo quản đồ chơi ngăn nắp.',
    step2Hint: 'Trình bày rõ 3 giai đoạn: Chuẩn bị → Thực hiện chơi → Kết thúc và thu dọn.',
  }),
  mkCnEssay({
    id: 'cn_b10_de03_c8',
    lessonId: L,
    examId: 'cn_b10_de03',
    difficulty: 'nang_cao',
    prompt:
      'Vì sao ngày nay dù có rất nhiều đồ chơi điện tử hiện đại, chúng ta vẫn nên biết trân trọng và giữ gìn các món đồ chơi dân gian?',
    points: 1.5,
    criteria: [
      {
        id: 'c8a',
        label: 'Ý nghĩa văn hóa truyền thống',
        points: 0.5,
        keywords: ['văn hóa', 'truyền thống', 'khéo léo', 'sáng tạo', 'việt nam'],
        sampleDetail: 'Gìn giữ nét đẹp văn hóa truyền thống, sự khéo léo và sáng tạo của dân tộc Việt Nam.',
      },
      {
        id: 'c8b',
        label: 'Lợi ích cho sức khỏe và kĩ năng',
        points: 0.5,
        keywords: ['vận động', 'bạn bè', 'khéo léo', 'màn hình', 'điện tử'],
        sampleDetail: 'Giúp vận động, giao lưu bạn bè, rèn đôi tay khéo léo và hạn chế phụ thuộc màn hình điện tử.',
      },
      {
        id: 'c8c',
        label: 'Ý nghĩa vật liệu / môi trường / gắn kết gia đình',
        points: 0.5,
        keywords: ['vật liệu', 'gần gũi', 'môi trường', 'thế hệ', 'gia đình', 'ông bà'],
        sampleDetail: 'Vật liệu gần gũi, dễ kiếm, thân thiện môi trường và gắn kết nhiều thế hệ trong gia đình.',
      },
    ],
    modelAnswer:
      'Vì đồ chơi dân gian giúp lưu giữ nét đẹp văn hóa truyền thống, sự khéo léo của người Việt và gắn kết nhiều thế hệ trong gia đình. Ngoài ra, chơi đồ chơi dân gian còn giúp em vận động, giao lưu cùng bạn bè, rèn sự khéo léo, hạn chế phụ thuộc màn hình điện tử và sử dụng vật liệu gần gũi, thân thiện môi trường.',
    step2Hint: 'Nêu đủ 3 nhóm ý nghĩa: văn hóa truyền thống, sức khỏe/kĩ năng, môi trường & sự gắn kết gia đình.',
  }),
];
