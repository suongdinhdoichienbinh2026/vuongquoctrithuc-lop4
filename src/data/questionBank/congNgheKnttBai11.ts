import { Question } from '../../types/curriculum';
import {
  CN_B11_LESSON_ID,
  IMG_CN_B11,
  SVG_CN_B11_C1_101,
  SVG_CN_B11_C1_102,
  SVG_CN_B11_C1_103,
  SVG_CN_B11_C7_101,
  SVG_CN_B11_C7_102,
  SVG_CN_B11_C7_103,
  SVG_CN_B11_C8_101,
  SVG_CN_B11_C8_102,
  SVG_CN_B11_C8_103,
  mkCnEssay,
  mkCnFill,
  mkCnMatch,
  mkCnMc,
  mkCnTf,
} from './congNgheKnttHelpers';

const L = CN_B11_LESSON_ID;

/**
 * Ngân hàng câu hỏi Bài 11: Làm đèn lồng (SGK Công nghệ 4 KNTT, tr. 51–55)
 * Gồm đầy đủ 6 bộ đề (60 câu hỏi, mỗi đề đúng 10,0 điểm):
 * - cn_b11_m101 (Đề số 1 - Mã đề 101, 40 phút, 12 câu)
 * - cn_b11_m102 (Đề số 2 - Mã đề 102, 40 phút, 12 câu)
 * - cn_b11_m103 (Đề số 3 - Mã đề 103, 40 phút, 12 câu)
 * - cn_b11_de01 (Đề số 4 - Đề ôn tập số 1, 30 phút, 8 câu)
 * - cn_b11_de02 (Đề số 5 - Đề ôn tập số 2, 30 phút, 8 câu)
 * - cn_b11_de03 (Đề số 6 - Đề ôn tập số 3, 30 phút, 8 câu)
 */
export const CONG_NGHE_KNTT_BAI11_QUESTIONS: Question[] = [
  // =========================================================================
  // ĐỀ SỐ 1 — MÃ ĐỀ 101 (cn_b11_m101 — 12 câu — 10,0 điểm)
  // =========================================================================
  mkCnMatch({
    id: 'cn_b11_m101_c1',
    lessonId: L,
    examId: 'cn_b11_m101',
    prompt: 'Quan sát các hình (1–4), nối mỗi số với chữ cái chỉ tên thao tác tương ứng.',
    points: 2,
    leftColumnTitle: 'Số hình',
    rightColumnTitle: 'Tên thao tác',
    imageUrl: SVG_CN_B11_C1_101,
    imageCaption: 'Hình 1–4: Các thao tác làm đèn lồng bằng giấy bìa màu (Mã đề 101).',
    pairs: [
      { id: '1', leftText: 'Hình 1', rightText: 'Gấp đôi giấy bìa' },
      { id: '2', leftText: 'Hình 2', rightText: 'Cắt và mở giấy' },
      { id: '3', leftText: 'Hình 3', rightText: 'Dán hai mép tạo thân' },
      { id: '4', leftText: 'Hình 4', rightText: 'Gắn quai xách' },
    ],
    rightOrder: ['3', '1', '4', '2'],
  }),
  mkCnMc({
    id: 'cn_b11_m101_c2a',
    lessonId: L,
    examId: 'cn_b11_m101',
    prompt: 'Vật liệu chính để làm thân đèn lồng theo mẫu là gì?',
    options: ['Giấy bìa màu', 'Dây điện', 'Tấm kính', 'Vải dày'],
    correct: 'a',
    explanation: 'Thân đèn lồng theo mẫu SGK được làm từ giấy bìa màu.',
  }),
  mkCnMc({
    id: 'cn_b11_m101_c2b',
    lessonId: L,
    examId: 'cn_b11_m101',
    prompt: 'Tờ giấy bìa làm thân đèn theo mẫu có kích thước nào?',
    options: ['16 cm × 2 cm', '22 cm × 15 cm', '15 cm × 2 cm', '22 cm × 16 cm'],
    correct: 'b',
    explanation: 'Tờ giấy bìa ban đầu làm lồng đèn dài 22 cm, rộng 15 cm.',
  }),
  mkCnMc({
    id: 'cn_b11_m101_c3a',
    lessonId: L,
    examId: 'cn_b11_m101',
    prompt: 'Sau khi làm xong phần thân đèn, bước chính tiếp theo là gì?',
    options: ['Tính chi phí', 'Trưng bày sản phẩm', 'Làm quai xách', 'Thu dọn ngay'],
    correct: 'c',
    explanation: 'Bước 2 trong quy trình 3 bước là Làm quai xách; tiếp đó mới Hoàn thiện sản phẩm.',
  }),
  mkCnMc({
    id: 'cn_b11_m101_c3b',
    lessonId: L,
    examId: 'cn_b11_m101',
    prompt: 'Yêu cầu nào về hình dáng của chiếc đèn lồng theo mẫu?',
    options: [
      'Thân phải dài nhất',
      'Phải có nhiều màu nhất',
      'Quai dán ở đáy',
      'Thân tròn đều, cân đối',
    ],
    correct: 'd',
    explanation: 'Sản phẩm đèn lồng đạt chuẩn cần có hình dáng thân tròn đều, cân đối.',
  }),
  mkCnMc({
    id: 'cn_b11_m101_c4a',
    lessonId: L,
    examId: 'cn_b11_m101',
    difficulty: 'van_dung',
    prompt: 'Tờ bìa đã gấp nhưng các đường kẻ dự định cắt không cách đều. Em nên làm gì trước khi cắt?',
    options: [
      'Kẻ lại bằng thước cho đều',
      'Cắt theo nét bất kì',
      'Dán quai lên giấy đã gấp',
      'Bỏ qua và trang trí ngay',
    ],
    correct: 'a',
    explanation: 'Kẻ lại các đường đều nhau bằng thước giúp tạo các nan giấy bề rộng đều, cho thân đèn cân đối.',
  }),
  mkCnMc({
    id: 'cn_b11_m101_c4b',
    lessonId: L,
    examId: 'cn_b11_m101',
    difficulty: 'van_dung',
    prompt: 'Hai bạn cần mua cùng loại giấy. Mỗi tờ giá 900 đồng, cần 3 tờ. Số tiền giấy là bao nhiêu?',
    options: ['1 800 đồng', '2 700 đồng', '3 600 đồng', '3 900 đồng'],
    correct: 'b',
    explanation: 'Số tiền mua 3 tờ giấy là: 900 × 3 = 2 700 (đồng).',
  }),
  mkCnTf({
    id: 'cn_b11_m101_c5',
    lessonId: L,
    examId: 'cn_b11_m101',
    prompt: 'Các bạn nhận xét quá trình làm đèn lồng và chi phí vật liệu. Ghi Đ (đúng) hoặc S (sai) vào mỗi ô trống.',
    statements: [
      {
        label: 'a',
        text: 'Có thể dùng bút chì và thước để kẻ các đường làm thân đèn.',
        isTrue: true,
        explanation: 'Đúng. Bút chì và thước kẻ giúp đo và vẽ các đường cắt thẳng, cách đều 1 cm.',
      },
      {
        label: 'b',
        text: 'Khi gấp đôi bìa theo chiều dọc, nên đặt hai mép dài trùng nhau.',
        isTrue: true,
        explanation: 'Đúng. Căn hai mép dài trùng nhau giúp tạo nếp gấp đều và thẳng.',
      },
      {
        label: 'c',
        text: 'Đèn có màu đẹp nhưng mối dán bị bong vẫn đạt yêu cầu chắc chắn.',
        isTrue: false,
        explanation: 'Sai. Mối dán bị bong là chưa đạt tiêu chí độ chắc chắn của sản phẩm.',
      },
      {
        label: 'd',
        text: 'Hai tờ giấy cùng giá 1 100 đồng/tờ chỉ tốn 1 100 đồng.',
        isTrue: false,
        explanation: 'Sai. Hai tờ giấy có tổng giá tiền là 2 × 1 100 = 2 200 đồng.',
      },
    ],
  }),
  mkCnEssay({
    id: 'cn_b11_m101_c6',
    lessonId: L,
    examId: 'cn_b11_m101',
    prompt:
      'Mai đã làm xong đèn lồng nhưng các dải giấy ở thân chỗ to, chỗ nhỏ nên đèn bị lệch. Sau khi làm, Mai còn một số mảnh giấy màu sạch.\n' +
      'a) Đèn chưa đáp ứng yêu cầu nào? Vì sao?\n' +
      'b) Mai nên làm gì với các mảnh giấy còn dùng được? Nêu lí do.',
    points: 1,
    criteria: [
      {
        id: 'c6a',
        label: 'Yêu cầu chưa đạt và lí do',
        points: 0.5,
        keywords: ['tròn đều', 'cân đối', 'dải giấy', 'không đều', 'lệch'],
        sampleDetail: 'Chưa đạt yêu cầu tròn đều, cân đối (0,25 đ) vì các dải giấy ở thân không đều nhau làm đèn bị lệch (0,25 đ).',
      },
      {
        id: 'c6b',
        label: 'Xử lí giấy thừa sạch và lí do',
        points: 0.5,
        keywords: ['giữ lại', 'tận dụng', 'trang trí', 'tiết kiệm', 'giảm rác'],
        sampleDetail: 'Giữ lại, phân loại cất gọn hoặc tận dụng để cắt họa tiết trang trí (0,25 đ) nhằm tiết kiệm vật liệu và giảm rác thải (0,25 đ).',
      },
    ],
    modelAnswer:
      'a) Chiếc đèn chưa đáp ứng yêu cầu tròn đều, cân đối vì các dải giấy ở thân chỗ to chỗ nhỏ không đều nhau làm đèn bị lệch.\n' +
      'b) Mai nên giữ lại, phân loại cất gọn hoặc tận dụng các mảnh giấy màu sạch để cắt hình trang trí nhằm tiết kiệm vật liệu và giảm rác.',
    step2Hint: 'Đối chiếu với tiêu chí hình dáng đèn lồng và thói quen tiết kiệm vật liệu khi thực hành.',
  }),
  mkCnEssay({
    id: 'cn_b11_m101_c7',
    lessonId: L,
    examId: 'cn_b11_m101',
    prompt:
      'Hình A và B là hai tờ bìa đã gấp, sau khi cắt dọc theo đường kẻ. Hãy chỉ ra hình cắt chưa đúng hướng dẫn, giải thích hậu quả, nêu cách cắt đúng và tác dụng của cách đó.',
    imageUrl: SVG_CN_B11_C7_101,
    imageCaption: 'Hình A và Hình B: Đường cắt dọc trên tờ bìa đã gấp đôi (Mã đề 101).',
    points: 1,
    criteria: [
      {
        id: 'c7a',
        label: 'Chỉ ra Hình A sai và hậu quả',
        points: 0.5,
        keywords: ['hình a', 'mép trên', 'cắt rời', 'rời', 'không chắc'],
        sampleDetail: 'Hình A cắt sai vì cắt tới sát mép mở/cắt đứt rời dải liên kết (0,25 đ), khiến các nan bị rời, khó tạo vòng thân và đèn không chắc (0,25 đ).',
      },
      {
        id: 'c7b',
        label: 'Cách cắt đúng và tác dụng',
        points: 0.5,
        keywords: ['nếp gấp', 'dừng trước', 'mép mở', 'giữ lại', 'liền', 'cân đối', 'chắc'],
        sampleDetail: 'Cắt từ nếp gấp theo đường kẻ nhưng dừng trước mép mở phía trên (0,25 đ) để giữ lại dải giấy liền nối các nan với nhau, tạo thân đèn chắc chắn và cân đối (0,25 đ).',
      },
    ],
    modelAnswer:
      'Hình A cắt chưa đúng hướng dẫn vì các đường cắt đi tới sát mép mở trên làm cắt rời dải liên kết, khiến các nan giấy rời nhau, khó tạo vòng thân và đèn không chắc chắn.\n' +
      'Cách cắt đúng (như Hình B): Cắt từ nếp gấp theo đường đã kẻ nhưng dừng trước mép mở phía trên (chừa khoảng mép liền) để các nan giấy liên kết chắc với nhau, tạo thân đèn tròn đều và cân đối.',
    step2Hint: 'Quan sát khoảng chừa ở mép mở trên của Hình A và Hình B.',
  }),
  mkCnEssay({
    id: 'cn_b11_m101_c8',
    lessonId: L,
    examId: 'cn_b11_m101',
    prompt:
      'Một chiếc đèn cần lượng vật liệu như bảng dưới đây (giá giả định, phần băng dính đã tính theo lượng dùng). Bạn có 5 000 đồng. Tính số tiền giấy bìa, giấy màu, tổng chi phí làm đèn và số tiền còn lại.',
    imageUrl: SVG_CN_B11_C8_101,
    imageCaption: 'Bảng định mức và đơn giá vật liệu làm đèn lồng (Mã đề 101).',
    points: 1,
    criteria: [
      {
        id: 'c8a',
        label: 'Tính tiền giấy bìa và giấy màu',
        points: 0.5,
        keywords: ['2 400', '2400', '1 200', '1200'],
        sampleDetail: 'Tiền giấy bìa: 2 × 1 200 = 2 400 đồng (0,25 đ); Tiền giấy màu: 2 × 600 = 1 200 đồng (0,25 đ).',
      },
      {
        id: 'c8b',
        label: 'Tính tổng chi phí và số tiền còn lại',
        points: 0.5,
        keywords: ['4 000', '4000', '1 000', '1000'],
        sampleDetail: 'Tổng chi phí: 2 400 + 1 200 + 400 = 4 000 đồng (0,25 đ); Số tiền còn lại: 5 000 − 4 000 = 1 000 đồng (0,25 đ).',
      },
    ],
    modelAnswer:
      '- Tiền giấy bìa màu: 2 × 1 200 = 2 400 (đồng).\n' +
      '- Tiền giấy màu trang trí: 2 × 600 = 1 200 (đồng).\n' +
      '- Tổng chi phí làm đèn: 2 400 + 1 200 + 400 = 4 000 (đồng).\n' +
      '- Số tiền còn lại: 5 000 − 4 000 = 1 000 (đồng).',
    step2Hint: 'Tính lần lượt: tiền giấy bìa → tiền giấy màu → cộng thêm 400 đ băng dính → lấy 5 000 đ trừ tổng chi phí.',
  }),
  mkCnEssay({
    id: 'cn_b11_m101_c9',
    lessonId: L,
    examId: 'cn_b11_m101',
    prompt:
      'Trong giờ làm đèn, An đang cầm kéo chạy sang bàn khác. Bạn Mai định lấy một tờ giấy mới để cắt hình trang trí nhỏ dù còn giấy thừa sạch đủ dùng. Em hãy nêu cách xử lí từng việc và lí do.',
    points: 1,
    criteria: [
      {
        id: 'c9a',
        label: 'Xử lí việc An cầm kéo chạy và lí do',
        points: 0.5,
        keywords: ['dừng chạy', 'khép kéo', 'đặt kéo xuống', 'va chạm', 'bị thương'],
        sampleDetail: 'Nhắc An dừng chạy, khép kéo và đi chậm an toàn hoặc đặt kéo xuống bàn rồi mới đi (0,25 đ) để tránh va chạm gây đâm, bị thương (0,25 đ).',
      },
      {
        id: 'c9b',
        label: 'Xử lí việc Mai định lấy giấy mới và lí do',
        points: 0.5,
        keywords: ['giấy thừa', 'tận dụng', 'tránh lãng phí', 'tiết kiệm', 'giảm rác'],
        sampleDetail: 'Khuyên Mai tận dụng mảnh giấy thừa sạch đủ kích thước (0,25 đ) để tránh lãng phí, giảm rác và tiết kiệm chi phí (0,25 đ).',
      },
    ],
    modelAnswer:
      '1. Với An: Nhắc An dừng chạy ngay, khép lưỡi kéo và đi chậm cẩn thận (hoặc đặt kéo xuống bàn rồi mới đi sang bàn khác) để tránh trượt ngã, va chạm gây thương tích.\n' +
      '2. Với Mai: Khuyên Mai dùng mảnh giấy thừa sạch đủ kích thước thay vì xé tờ mới để tránh lãng phí, tiết kiệm vật liệu và giảm rác thải.',
    step2Hint: 'Nêu rõ hành động góp ý phù hợp cùng lí do an toàn/tiết kiệm cho từng bạn.',
  }),

  // =========================================================================
  // ĐỀ SỐ 2 — MÃ ĐỀ 102 (cn_b11_m102 — 12 câu — 10,0 điểm)
  // =========================================================================
  mkCnMatch({
    id: 'cn_b11_m102_c1',
    lessonId: L,
    examId: 'cn_b11_m102',
    prompt: 'Quan sát các hình (1–4), nối mỗi số với chữ cái chỉ tên thao tác tương ứng.',
    points: 2,
    leftColumnTitle: 'Số hình',
    rightColumnTitle: 'Tên thao tác',
    imageUrl: SVG_CN_B11_C1_102,
    imageCaption: 'Hình 1–4: Các thao tác làm đèn lồng bằng giấy bìa màu (Mã đề 102).',
    pairs: [
      { id: '1', leftText: 'Hình 1', rightText: 'Kẻ đường song song' },
      { id: '2', leftText: 'Hình 2', rightText: 'Cắt theo đường kẻ' },
      { id: '3', leftText: 'Hình 3', rightText: 'Trang trí đèn' },
      { id: '4', leftText: 'Hình 4', rightText: 'Cắt giấy làm quai' },
    ],
    rightOrder: ['4', '3', '2', '1'],
  }),
  mkCnMc({
    id: 'cn_b11_m102_c2a',
    lessonId: L,
    examId: 'cn_b11_m102',
    prompt: 'Dụng cụ nào phù hợp để đo và kẻ đường thẳng trên giấy?',
    options: ['Băng dính hai mặt', 'Bút màu', 'Thước kẻ', 'Kéo'],
    correct: 'c',
    explanation: 'Thước kẻ có vạch chia centimet để đo kích thước và kẻ các đường thẳng song song đều nhau.',
  }),
  mkCnMc({
    id: 'cn_b11_m102_c2b',
    lessonId: L,
    examId: 'cn_b11_m102',
    prompt: 'Miếng bìa hình chữ nhật làm quai xách theo mẫu có kích thước nào?',
    options: ['22 cm × 15 cm', '15 cm × 1 cm', '22 cm × 2 cm', '16 cm × 2 cm'],
    correct: 'd',
    explanation: 'Quai xách của đèn lồng theo mẫu SGK có kích thước dài 16 cm, rộng 2 cm.',
  }),
  mkCnMc({
    id: 'cn_b11_m102_c3a',
    lessonId: L,
    examId: 'cn_b11_m102',
    prompt: 'Bước 3 của quy trình làm đèn lồng theo mẫu là gì?',
    options: [
      'Hoàn thiện sản phẩm',
      'Gấp bìa làm thân',
      'Cắt bìa làm quai',
      'Chuẩn bị giấy làm thân',
    ],
    correct: 'a',
    explanation: 'Bước 3 là Hoàn thiện sản phẩm (trang trí, kiểm tra độ chắc chắn và điều chỉnh nếu cần).',
  }),
  mkCnMc({
    id: 'cn_b11_m102_c3b',
    lessonId: L,
    examId: 'cn_b11_m102',
    prompt: 'Khi đánh giá sản phẩm, điều nào thể hiện yêu cầu về độ chắc chắn?',
    options: [
      'Màu sắc có nhiều nhất',
      'Mối gắn quai và thân không bong',
      'Trang trí phủ kín đèn',
      'Thân có kích thước lớn nhất',
    ],
    correct: 'b',
    explanation: 'Các mối dán ở thân đèn và quai xách dính chắc, không bị bong thể hiện yêu cầu chắc chắn.',
  }),
  mkCnMc({
    id: 'cn_b11_m102_c4a',
    lessonId: L,
    examId: 'cn_b11_m102',
    difficulty: 'van_dung',
    prompt: 'Khi ghép phần thân, hai mép bìa chưa dính vào nhau. Cách nào đúng với mẫu?',
    options: [
      'Gập cả thân thành hình vuông',
      'Dùng bút màu nối hai mép',
      'Cắt bỏ toàn bộ hai mép',
      'Dán hai mép bằng băng dính hai mặt',
    ],
    correct: 'd',
    explanation: 'Theo mẫu SGK, dùng băng dính hai mặt dán hai mép bìa lại với nhau để tạo dáng lồng đèn.',
  }),
  mkCnMc({
    id: 'cn_b11_m102_c4b',
    lessonId: L,
    examId: 'cn_b11_m102',
    difficulty: 'van_dung',
    prompt: 'Một nhóm có 4 000 đồng để mua 2 tờ bìa giá 1 300 đồng/tờ. Sau khi mua bìa, còn bao nhiêu?',
    options: ['2 700 đồng', '2 600 đồng', '1 400 đồng', '700 đồng'],
    correct: 'c',
    explanation: 'Số tiền còn lại là: 4 000 − 2 × 1 300 = 4 000 − 2 600 = 1 400 (đồng).',
  }),
  mkCnTf({
    id: 'cn_b11_m102_c5',
    lessonId: L,
    examId: 'cn_b11_m102',
    prompt: 'Nhóm Lan kiểm tra vật liệu, sản phẩm và dự kiến khoản chi. Ghi Đ (đúng) hoặc S (sai) vào mỗi ô trống.',
    statements: [
      {
        label: 'a',
        text: 'Có thể dùng giấy màu và bút màu để trang trí đèn lồng.',
        isTrue: true,
        explanation: 'Đúng. Giấy màu thủ công và bút màu là vật liệu, dụng cụ trang trí phù hợp.',
      },
      {
        label: 'b',
        text: 'Gắn quai xách vào đèn trước khi tạo thân đèn là trình tự của mẫu.',
        isTrue: false,
        explanation: 'Sai. Quy trình chuẩn làm thân lồng đèn trước (Bước 1), sau đó mới làm và gắn quai xách (Bước 2).',
      },
      {
        label: 'c',
        text: 'Đèn trang trí đẹp nhưng thân bị méo thì vẫn cần điều chỉnh.',
        isTrue: true,
        explanation: 'Đúng. Thân đèn phải tròn đều, cân đối; trang trí đẹp không bù cho lỗi hình dáng.',
      },
      {
        label: 'd',
        text: 'Một tờ giấy màu giá 800 đồng và phần băng dính giá 300 đồng có tổng chi phí 1 000 đồng.',
        isTrue: false,
        explanation: 'Sai. Tổng chi phí đúng là 800 + 300 = 1 100 đồng.',
      },
    ],
  }),
  mkCnEssay({
    id: 'cn_b11_m102_c6',
    lessonId: L,
    examId: 'cn_b11_m102',
    prompt:
      'Lan nhấc chiếc đèn lên nhẹ nhàng và thấy một đầu quai bị bong khỏi miệng đèn. Dưới sàn có vài mẩu giấy vụn không còn dùng được.\n' +
      'a) Sản phẩm chưa đạt yêu cầu nào? Vì sao?\n' +
      'b) Lan nên xử lí mẩu giấy vụn thế nào? Nêu lí do.',
    points: 1,
    criteria: [
      {
        id: 'c6a',
        label: 'Yêu cầu chưa đạt và lí do',
        points: 0.5,
        keywords: ['chắc chắn', 'đầu quai', 'bong', 'mối gắn'],
        sampleDetail: 'Chưa đạt yêu cầu chắc chắn (0,25 đ) vì một đầu quai bị bong, mối gắn chưa chắc (0,25 đ).',
      },
      {
        id: 'c6b',
        label: 'Xử lí giấy vụn và lí do',
        points: 0.5,
        keywords: ['thu gom', 'thùng rác', 'bỏ đúng nơi', 'sạch', 'gọn', 'trượt'],
        sampleDetail: 'Thu gom giấy vụn bỏ vào thùng rác/nơi thu gom giấy phù hợp (0,25 đ) để giữ khu vực học tập sạch gọn, tránh trơn trượt (0,25 đ).',
      },
    ],
    modelAnswer:
      'a) Sản phẩm chưa đạt yêu cầu chắc chắn vì một đầu quai xách bị bong khỏi miệng đèn.\n' +
      'b) Lan nên thu gom các mẩu giấy vụn bỏ vào thùng rác/nơi thu gom giấy phù hợp để giữ lớp học sạch đẹp, gọn gàng và tránh trơn trượt.',
    step2Hint: 'Nêu tiêu chí độ chắc chắn và việc thu dọn vệ sinh cuối giờ học.',
  }),
  mkCnEssay({
    id: 'cn_b11_m102_c7',
    lessonId: L,
    examId: 'cn_b11_m102',
    prompt:
      'Quan sát hình A và B nhìn từ trên xuống; hai ô đậm là hai đầu quai xách. Hãy chọn hình gắn quai chưa đúng hướng dẫn, giải thích hậu quả, nêu cách gắn lại và tác dụng của cách đó.',
    imageUrl: SVG_CN_B11_C7_102,
    imageCaption: 'Hình A và Hình B: Vị trí gắn hai đầu quai xách nhìn từ trên xuống (Mã đề 102).',
    points: 1,
    criteria: [
      {
        id: 'c7a',
        label: 'Chỉ ra Hình B sai và hậu quả',
        points: 0.5,
        keywords: ['hình b', 'cùng một phía', 'không cân đối', 'nghiêng', 'cân bằng'],
        sampleDetail: 'Hình B gắn sai vì hai đầu quai gắn gần nhau về cùng một phía, không cân đối (0,25 đ), khiến đèn dễ bị nghiêng lệch khi xách (0,25 đ).',
      },
      {
        id: 'c7b',
        label: 'Cách gắn lại và tác dụng',
        points: 0.5,
        keywords: ['đối diện', 'miệng lồng', 'cố định chắc', 'cân đối', 'chắc'],
        sampleDetail: 'Gắn hai đầu quai ở hai vị trí đối diện nhau trên miệng lồng đèn và miết dán chắc (0,25 đ) để xách đèn cân đối, chắc chắn hơn (0,25 đ).',
      },
    ],
    modelAnswer:
      'Hình B gắn quai chưa đúng hướng dẫn vì hai đầu quai bị gắn lệch về cùng một phía, không cân đối nên khi xách chiếc đèn sẽ bị nghiêng lệch, khó giữ thăng bằng.\n' +
      'Cách gắn lại (như Hình A): Gắn hai đầu quai ở hai vị trí đối diện nhau trên miệng lồng đèn và dán cố định chắc chắn để khi xách đèn thẳng đứng, cân đối và bền hơn.',
    step2Hint: 'Quan sát hai vị trí gắn quai ở Hình A (đối diện) và Hình B (lệch về một bên).',
  }),
  mkCnEssay({
    id: 'cn_b11_m102_c8',
    lessonId: L,
    examId: 'cn_b11_m102',
    prompt:
      'Một chiếc đèn cần lượng vật liệu như bảng dưới đây (giá giả định, phần băng dính đã tính theo lượng dùng). Bạn có 7 000 đồng. Tính số tiền giấy bìa, giấy màu, tổng chi phí làm đèn và số tiền còn lại.',
    imageUrl: SVG_CN_B11_C8_102,
    imageCaption: 'Bảng định mức và đơn giá vật liệu làm đèn lồng (Mã đề 102).',
    points: 1,
    criteria: [
      {
        id: 'c8a',
        label: 'Tính tiền giấy bìa và giấy màu',
        points: 0.5,
        keywords: ['3 000', '3000', '1 400', '1400'],
        sampleDetail: 'Tiền giấy bìa: 2 × 1 500 = 3 000 đồng (0,25 đ); Tiền giấy màu: 2 × 700 = 1 400 đồng (0,25 đ).',
      },
      {
        id: 'c8b',
        label: 'Tính tổng chi phí và số tiền còn lại',
        points: 0.5,
        keywords: ['5 000', '5000', '2 000', '2000'],
        sampleDetail: 'Tổng chi phí: 3 000 + 1 400 + 600 = 5 000 đồng (0,25 đ); Còn lại: 7 000 − 5 000 = 2 000 đồng (0,25 đ).',
      },
    ],
    modelAnswer:
      '- Tiền giấy bìa màu: 2 × 1 500 = 3 000 (đồng).\n' +
      '- Tiền giấy màu trang trí: 2 × 700 = 1 400 (đồng).\n' +
      '- Tổng chi phí làm đèn: 3 000 + 1 400 + 600 = 5 000 (đồng).\n' +
      '- Số tiền còn lại: 7 000 − 5 000 = 2 000 (đồng).',
    step2Hint: 'Nhân số lượng với đơn giá từng loại giấy, cộng 600 đ băng dính rồi lấy 7 000 đ trừ đi.',
  }),
  mkCnEssay({
    id: 'cn_b11_m102_c9',
    lessonId: L,
    examId: 'cn_b11_m102',
    prompt:
      'Một bạn định đưa kéo đang mở cho bạn khác. Một bạn khác định bỏ hai miếng bìa còn nguyên, đủ làm quai. Em hãy nêu cách xử lí từng việc và lí do.',
    points: 1,
    criteria: [
      {
        id: 'c9a',
        label: 'Xử lí việc đưa kéo đang mở và lí do',
        points: 0.5,
        keywords: ['khép kéo', 'tay cầm', 'không chĩa mũi', 'đâm', 'cắt'],
        sampleDetail: 'Nhắc bạn khép kéo lại trước khi đưa, hướng phần tay cầm về phía người nhận và không chĩa mũi kéo (0,25 đ) để tránh đâm, cắt vào tay/người (0,25 đ).',
      },
      {
        id: 'c9b',
        label: 'Xử lí việc định bỏ miếng bìa còn nguyên và lí do',
        points: 0.5,
        keywords: ['giữ lại', 'tận dụng', 'làm quai', 'tiết kiệm', 'giảm rác'],
        sampleDetail: 'Khuyên bạn giữ lại và tận dụng bìa để làm quai hoặc cất cho lần sau (0,25 đ) nhằm tiết kiệm vật liệu và giảm rác (0,25 đ).',
      },
    ],
    modelAnswer:
      '1. Với việc đưa kéo đang mở: Nhắc bạn khép kín lưỡi kéo trước khi đưa, quay phần tay cầm về phía bạn nhận và không chĩa mũi kéo vào người để tránh bị đâm hoặc cắt vào tay.\n' +
      '2. Với việc bỏ hai miếng bìa còn nguyên: Khuyên bạn giữ lại để tận dụng làm quai xách hoặc cất dùng cho buổi sau nhằm tiết kiệm vật liệu và giảm rác thải.',
    step2Hint: 'Nhớ quy tắc đưa kéo an toàn (khép lưỡi, quay tay cầm) và thói quen tiết kiệm giấy bìa.',
  }),

  // =========================================================================
  // ĐỀ SỐ 3 — MÃ ĐỀ 103 (cn_b11_m103 — 12 câu — 10,0 điểm)
  // =========================================================================
  mkCnMatch({
    id: 'cn_b11_m103_c1',
    lessonId: L,
    examId: 'cn_b11_m103',
    prompt: 'Quan sát các hình (1–4), nối mỗi số với chữ cái chỉ tên thao tác tương ứng.',
    points: 2,
    leftColumnTitle: 'Số hình',
    rightColumnTitle: 'Tên thao tác',
    imageUrl: SVG_CN_B11_C1_103,
    imageCaption: 'Hình 1–4: Các thao tác làm đèn lồng bằng giấy bìa màu (Mã đề 103).',
    pairs: [
      { id: '1', leftText: 'Hình 1', rightText: 'Cắt và mở giấy' },
      { id: '2', leftText: 'Hình 2', rightText: 'Dán hai mép tạo thân' },
      { id: '3', leftText: 'Hình 3', rightText: 'Cắt giấy làm quai' },
      { id: '4', leftText: 'Hình 4', rightText: 'Trang trí đèn' },
    ],
    rightOrder: ['4', '1', '3', '2'],
  }),
  mkCnMc({
    id: 'cn_b11_m103_c2a',
    lessonId: L,
    examId: 'cn_b11_m103',
    prompt: 'Vật liệu nào dùng để gắn hai mép bìa tạo thân đèn theo mẫu?',
    options: ['Băng dính hai mặt', 'Bút chì', 'Thước kẻ', 'Kéo'],
    correct: 'a',
    explanation: 'Băng dính hai mặt dùng để dán kết nối hai mép tờ giấy bìa màu thành thân lồng đèn.',
  }),
  mkCnMc({
    id: 'cn_b11_m103_c2b',
    lessonId: L,
    examId: 'cn_b11_m103',
    prompt: 'Theo hướng dẫn trong SGK, các nét song song trên bìa gấp cách nhau bao nhiêu?',
    options: ['2 cm', '1 cm', '5 cm', '10 cm'],
    correct: 'b',
    explanation: 'Các đường thẳng song song kẻ trên tờ bìa gấp đôi cách nhau 1 cm.',
  }),
  mkCnMc({
    id: 'cn_b11_m103_c3a',
    lessonId: L,
    examId: 'cn_b11_m103',
    prompt: 'Thao tác nào thuộc bước hoàn thiện sản phẩm?',
    options: [
      'Gấp đôi giấy bìa',
      'Kẻ đường trên giấy',
      'Trang trí và kiểm tra đèn',
      'Cắt giấy làm thân',
    ],
    correct: 'c',
    explanation: 'Trang trí và kiểm tra, điều chỉnh đèn là nội dung của Bước 3 (Hoàn thiện sản phẩm).',
  }),
  mkCnMc({
    id: 'cn_b11_m103_c3b',
    lessonId: L,
    examId: 'cn_b11_m103',
    prompt: 'Khi đánh giá đèn lồng, yêu cầu nào phù hợp?',
    options: [
      'Trang trí càng dày càng tốt',
      'Phải dùng cùng một màu',
      'Chỉ cần thân to',
      'Màu sắc hài hòa, trang trí đẹp',
    ],
    correct: 'd',
    explanation: 'Tiêu chí thẩm mĩ của sản phẩm là màu sắc hài hòa và trang trí đẹp mắt.',
  }),
  mkCnMc({
    id: 'cn_b11_m103_c4a',
    lessonId: L,
    examId: 'cn_b11_m103',
    difficulty: 'van_dung',
    prompt: 'Sau khi mở tờ bìa đã cắt, Nam thấy một nan giấy bị đứt hoàn toàn. Nam nên làm gì?',
    options: [
      'Chuẩn bị lại tờ bìa và cắt cẩn thận',
      'Kéo mạnh các nan giấy còn lại',
      'Cắt đứt hết các nan giấy khác',
      'Bỏ qua lỗi và gắn quai ngay',
    ],
    correct: 'a',
    explanation: 'Nên làm lại tờ bìa mới và cắt cẩn thận để các nan giấy liền mạch, tạo thân đèn chắc chắn.',
  }),
  mkCnMc({
    id: 'cn_b11_m103_c4b',
    lessonId: L,
    examId: 'cn_b11_m103',
    difficulty: 'van_dung',
    prompt: 'Bạn dùng bìa giá 2 800 đồng và giấy màu giá 900 đồng, phần băng dính giá 500 đồng. Tổng chi phí là bao nhiêu?',
    options: ['3 700 đồng', '4 000 đồng', '4 200 đồng', '5 100 đồng'],
    correct: 'c',
    explanation: 'Tổng chi phí là: 2 800 + 900 + 500 = 4 200 (đồng).',
  }),
  mkCnTf({
    id: 'cn_b11_m103_c5',
    lessonId: L,
    examId: 'cn_b11_m103',
    prompt: 'Nam và các bạn đối chiếu vật liệu, cách làm và chi phí dự kiến. Ghi Đ (đúng) hoặc S (sai) vào mỗi ô trống.',
    statements: [
      {
        label: 'a',
        text: 'Quai xách của mẫu có thể được làm từ giấy bìa màu.',
        isTrue: true,
        explanation: 'Đúng. Quai xách được cắt từ miếng giấy bìa màu hình chữ nhật kích thước 16 cm × 2 cm.',
      },
      {
        label: 'b',
        text: 'Sau khi làm xong đèn có thể bỏ qua việc kiểm tra vì đã dán băng dính.',
        isTrue: false,
        explanation: 'Sai. Luôn cần kiểm tra độ chắc chắn và hình dáng đèn để điều chỉnh kịp thời.',
      },
      {
        label: 'c',
        text: 'Nếu quai xách bị lệch, màu sắc đẹp vẫn đủ để kết luận đèn đạt mọi yêu cầu.',
        isTrue: false,
        explanation: 'Sai. Vị trí quai xách hợp lí, cân đối là một tiêu chí quan trọng riêng biệt.',
      },
      {
        label: 'd',
        text: 'Ba tờ giấy cùng giá 700 đồng/tờ có chi phí 2 100 đồng.',
        isTrue: true,
        explanation: 'Đúng. 3 × 700 = 2 100 đồng.',
      },
    ],
  }),
  mkCnEssay({
    id: 'cn_b11_m103_c6',
    lessonId: L,
    examId: 'cn_b11_m103',
    prompt:
      'Nam có chiếc đèn với phần thân tròn, quai chắc nhưng màu giấy và họa tiết phối quá rối, che mất thân. Trên bàn còn bút chì, thước và bút màu để lộn xộn.\n' +
      'a) Đèn cần cải thiện tiêu chí thẩm mĩ nào? Vì sao?\n' +
      'b) Nam nên làm gì với dụng cụ trên bàn sau khi làm xong? Nêu lí do.',
    points: 1,
    criteria: [
      {
        id: 'c6a',
        label: 'Tiêu chí thẩm mĩ cần cải thiện và lí do',
        points: 0.5,
        keywords: ['hài hòa', 'màu sắc', 'trang trí đẹp', 'rối', 'che mất'],
        sampleDetail: 'Cần cải thiện tiêu chí màu sắc hài hòa, trang trí đẹp (0,25 đ) vì màu giấy và họa tiết đang phối rối, che mất thân đèn (0,25 đ).',
      },
      {
        id: 'c6b',
        label: 'Xử lí dụng cụ trên bàn và lí do',
        points: 0.5,
        keywords: ['thu gọn', 'cất', 'đúng nơi', 'sạch gọn', 'tránh mất', 'hỏng'],
        sampleDetail: 'Thu gọn, cất bút chì, thước và bút màu vào đúng hộp/nơi quy định (0,25 đ) để giữ bàn sạch gọn, tránh thất lạc hoặc hỏng dụng cụ (0,25 đ).',
      },
    ],
    modelAnswer:
      'a) Đèn cần cải thiện tiêu chí màu sắc hài hòa, trang trí đẹp vì màu giấy và họa tiết đang phối quá rối, che mất dáng thân đèn.\n' +
      'b) Nam nên thu gọn và cất bút chì, thước, bút màu vào đúng nơi quy định để bàn học sạch gọn, tránh mất hoặc hỏng dụng cụ.',
    step2Hint: 'Chú ý tiêu chí thẩm mĩ và thói quen thu dọn đồ dùng học tập gọn gàng.',
  }),
  mkCnEssay({
    id: 'cn_b11_m103_c7',
    lessonId: L,
    examId: 'cn_b11_m103',
    prompt:
      'Quan sát hình A và B minh họa hai mép bên của bìa đã cắt khi chuẩn bị ghép thân đèn. Hãy chọn hình chuẩn bị ghép chưa đúng hướng dẫn, giải thích hậu quả, nêu cách chỉnh và tác dụng của cách đó.',
    imageUrl: SVG_CN_B11_C7_103,
    imageCaption: 'Hình A và Hình B: Căn chỉnh hai mép bên khi dán tạo thân đèn (Mã đề 103).',
    points: 1,
    criteria: [
      {
        id: 'c7a',
        label: 'Chỉ ra Hình A sai và hậu quả',
        points: 0.5,
        keywords: ['hình a', 'không ngang bằng', 'lệch', 'không tròn đều', 'dễ bong'],
        sampleDetail: 'Hình A sai vì hai mép ghép đặt lệch, không ngang bằng nhau ở đầu trên và đầu dưới (0,25 đ), khiến thân đèn bị xéo lệch, không tròn đều và dễ bong mối dán (0,25 đ).',
      },
      {
        id: 'c7b',
        label: 'Cách chỉnh và tác dụng',
        points: 0.5,
        keywords: ['căn', 'ngang nhau', 'băng dính hai mặt', 'cân đối', 'ổn định', 'chắc'],
        sampleDetail: 'Căn hai mép ghép cho đầu trên và đầu dưới ngang bằng nhau rồi dán chắc bằng băng dính hai mặt (0,25 đ) để thân đèn cân đối, tròn đều và mối ghép bền chắc hơn (0,25 đ).',
      },
    ],
    modelAnswer:
      'Hình A chuẩn bị ghép chưa đúng hướng dẫn vì hai mép bìa đặt lệch nhau, đầu trên và đầu dưới không ngang bằng, làm thân đèn bị méo lệch, không tròn đều và mối dán dễ bị bong.\n' +
      'Cách chỉnh (như Hình B): Căn chỉnh hai mép ghép sao cho đầu trên và đầu dưới thẳng hàng, ngang bằng nhau rồi dán chắc bằng băng dính hai mặt để tạo thân đèn tròn đều, cân đối và chắc chắn.',
    step2Hint: 'So sánh độ ngang bằng ở đầu trên và đầu dưới của hai mép ghép trong Hình A và Hình B.',
  }),
  mkCnEssay({
    id: 'cn_b11_m103_c8',
    lessonId: L,
    examId: 'cn_b11_m103',
    prompt:
      'Một chiếc đèn cần lượng vật liệu như bảng dưới đây (giá giả định, phần băng dính đã tính theo lượng dùng). Bạn có 6 000 đồng. Tính số tiền giấy bìa, giấy màu, tổng chi phí làm đèn và số tiền còn lại.',
    imageUrl: SVG_CN_B11_C8_103,
    imageCaption: 'Bảng định mức và đơn giá vật liệu làm đèn lồng (Mã đề 103).',
    points: 1,
    criteria: [
      {
        id: 'c8a',
        label: 'Tính tiền giấy bìa và giấy màu',
        points: 0.5,
        keywords: ['2 600', '2600', '1 600', '1600'],
        sampleDetail: 'Tiền giấy bìa: 2 × 1 300 = 2 600 đồng (0,25 đ); Tiền giấy màu: 2 × 800 = 1 600 đồng (0,25 đ).',
      },
      {
        id: 'c8b',
        label: 'Tính tổng chi phí và số tiền còn lại',
        points: 0.5,
        keywords: ['4 700', '4700', '1 300', '1300'],
        sampleDetail: 'Tổng chi phí: 2 600 + 1 600 + 500 = 4 700 đồng (0,25 đ); Còn lại: 6 000 − 4 700 = 1 300 đồng (0,25 đ).',
      },
    ],
    modelAnswer:
      '- Tiền giấy bìa màu: 2 × 1 300 = 2 600 (đồng).\n' +
      '- Tiền giấy màu trang trí: 2 × 800 = 1 600 (đồng).\n' +
      '- Tổng chi phí làm đèn: 2 600 + 1 600 + 500 = 4 700 (đồng).\n' +
      '- Số tiền còn lại: 6 000 − 4 700 = 1 300 (đồng).',
    step2Hint: 'Tính tiền từng loại giấy rồi cộng thêm 500 đ băng dính, sau đó lấy 6 000 đ trừ tổng chi phí.',
  }),
  mkCnEssay({
    id: 'cn_b11_m103_c9',
    lessonId: L,
    examId: 'cn_b11_m103',
    prompt:
      'Trong khi làm đèn, một bạn định dùng mũi kéo chọc vào giấy khi đang cầm đèn trên tay. Một bạn khác kéo băng dính ra quá dài so với phần cần dán. Em hãy nêu cách xử lí từng việc và lí do.',
    points: 1,
    criteria: [
      {
        id: 'c9a',
        label: 'Xử lí việc dùng mũi kéo chọc trên tay và lí do',
        points: 0.5,
        keywords: ['không dùng mũi kéo', 'đặt kéo xuống', 'giáo viên', 'đâm', 'cắt vào tay'],
        sampleDetail: 'Nhắc bạn không dùng mũi kéo chọc khi cầm đèn trên tay, đặt xuống bàn làm theo hướng dẫn hoặc nhờ giáo viên (0,25 đ) để tránh trượt mũi kéo đâm/cắt vào tay (0,25 đ).',
      },
      {
        id: 'c9b',
        label: 'Xử lí việc kéo băng dính quá dài và lí do',
        points: 0.5,
        keywords: ['vừa đủ', 'mép cần dán', 'tiết kiệm', 'giảm chi phí', 'dính bẩn'],
        sampleDetail: 'Nhắc bạn chỉ kéo và cắt đoạn băng dính vừa đủ mép cần dán, giữ sạch phần thừa để tận dụng (0,25 đ) giúp tiết kiệm vật liệu, giảm chi phí và tránh dính bẩn (0,25 đ).',
      },
    ],
    modelAnswer:
      '1. Với việc dùng mũi kéo chọc giấy trên tay: Nhắc bạn dừng lại, không dùng mũi kéo chọc khi đang cầm đèn trên tay mà đặt lên bàn, gắn theo đúng hướng dẫn (hoặc nhờ giáo viên hỗ trợ) để tránh mũi kéo đâm, cắt vào tay.\n' +
      '2. Với việc kéo băng dính quá dài: Nhắc bạn đo và cắt lượng băng dính vừa đủ với phần mép cần dán, giữ phần chưa dùng sạch sẽ để tiết kiệm vật liệu, giảm chi phí và tránh làm dính bẩn bàn.',
    step2Hint: 'Mỗi tình huống nêu hành động xử lí cụ thể (0,25 đ) và giải thích lí do an toàn/tiết kiệm (0,25 đ).',
  }),

  // =========================================================================
  // ĐỀ SỐ 4 — ĐỀ ÔN TẬP SỐ 1 (cn_b11_de01 — 8 câu — 10,0 điểm)
  // =========================================================================
  mkCnMc({
    id: 'cn_b11_de01_c1',
    lessonId: L,
    examId: 'cn_b11_de01',
    points: 1,
    imageUrl: IMG_CN_B11,
    imageCaption: 'Minh hoạ thực hành làm đèn lồng bằng giấy bìa màu (Bài 11 – Công nghệ 4 KNTT).',
    prompt: 'Chiếc đèn lồng mẫu trong Bài 11 (SGK Công nghệ 4 – Kết nối tri thức) gồm những bộ phận chính nào?',
    options: [
      'Lồng đèn và quai xách',
      'Chân đế, thanh đòn và ghế ngồi',
      'Cánh quạt và trục quay',
      'Bánh xe, trục thẳng và vòng hãm',
    ],
    correct: 'a',
    explanation: 'Chiếc đèn lồng giấy mẫu gồm hai bộ phận chính là lồng đèn (thân đèn) và quai xách.',
  }),
  mkCnMc({
    id: 'cn_b11_de01_c2',
    lessonId: L,
    examId: 'cn_b11_de01',
    points: 1,
    prompt: 'Quy trình làm đèn lồng bằng giấy bìa màu theo hướng dẫn trong SGK gồm mấy bước?',
    options: ['2 bước', '4 bước', '3 bước', '5 bước'],
    correct: 'c',
    explanation: 'Quy trình làm đèn lồng gồm 3 bước: Bước 1 làm lồng đèn → Bước 2 làm quai xách → Bước 3 hoàn thiện sản phẩm.',
  }),
  mkCnMc({
    id: 'cn_b11_de01_c3',
    lessonId: L,
    examId: 'cn_b11_de01',
    points: 1,
    prompt: 'Ở Bước 1 (Làm lồng đèn), tờ giấy bìa màu hình chữ nhật có kích thước là bao nhiêu?',
    options: [
      'Dài 16 cm, rộng 2 cm',
      'Dài 22 cm, rộng 15 cm',
      'Dài 30 cm, rộng 10 cm',
      'Dài 20 cm, rộng 20 cm',
    ],
    correct: 'b',
    explanation: 'Tờ giấy bìa màu làm lồng đèn có kích thước dài 22 cm, rộng 15 cm.',
  }),
  mkCnMc({
    id: 'cn_b11_de01_c4',
    lessonId: L,
    examId: 'cn_b11_de01',
    difficulty: 'van_dung',
    points: 1,
    prompt: 'Tiêu chí nào sau đây mô tả đúng yêu cầu của chiếc đèn lồng hoàn thiện?',
    options: [
      'Lồng đèn méo lệch, quai xách dễ tuột khỏi thân đèn',
      'Chỉ cần có giấy bìa, không cần gắn quai xách',
      'Các đường cắt không đều và không cần dán hai mép giấy',
      'Lồng đèn tròn đều, cân đối, quai xách hợp lí, màu sắc hài hòa và chắc chắn',
    ],
    correct: 'd',
    explanation: 'Sản phẩm đạt chuẩn cần tròn đều, cân đối, quai xách gắn hợp lí, chắc chắn và màu sắc hài hòa.',
  }),
  mkCnTf({
    id: 'cn_b11_de01_c5',
    lessonId: L,
    examId: 'cn_b11_de01',
    points: 2,
    prompt: 'Chọn Đúng hoặc Sai cho mỗi nhận định sau về cách làm đèn lồng:',
    statements: [
      {
        label: 'a',
        text: 'Ở Bước 1, ta gấp đôi tờ giấy bìa màu theo chiều dọc và kẻ các đường song song cách nhau 1 cm.',
        isTrue: true,
        explanation: 'Đúng. Đây là thao tác chuẩn của Bước 1 khi làm lồng đèn.',
      },
      {
        label: 'b',
        text: 'Khi làm đèn lồng theo SGK, ta không cần dùng thước kẻ và kéo.',
        isTrue: false,
        explanation: 'Sai. Cần thước kẻ để đo, kẻ đường song song cách nhau 1 cm và kéo để cắt giấy.',
      },
      {
        label: 'c',
        text: 'Dùng băng dính hai mặt để dán hai mép tờ giấy bìa màu giúp tạo thành dáng lồng đèn.',
        isTrue: true,
        explanation: 'Đúng. Sau khi cắt và mở tờ bìa, ta dán hai mép lại bằng băng dính hai mặt để tạo thân đèn.',
      },
      {
        label: 'd',
        text: 'Sau khi làm xong đèn lồng, em cứ để giấy vụn và kéo trên bàn học cho tiện.',
        isTrue: false,
        explanation: 'Sai. Cần thu dọn giấy vụn bỏ vào thùng rác và cất kéo gọn gàng, an toàn sau khi thực hành.',
      },
    ],
  }),
  mkCnEssay({
    id: 'cn_b11_de01_c6',
    lessonId: L,
    examId: 'cn_b11_de01',
    prompt: 'Em hãy kể tên các dụng cụ cần thiết để làm chiếc đèn lồng bằng giấy bìa màu theo hướng dẫn trong bài học.',
    points: 1,
    criteria: [
      {
        id: 'c6a',
        label: 'Kể đúng dụng cụ đo, kẻ, cắt (bút chì, thước kẻ, kéo)',
        points: 0.6,
        keywords: ['bút chì', 'thước kẻ', 'kéo'],
        sampleDetail: 'Bút chì, thước kẻ, kéo (mỗi dụng cụ 0,2 đ).',
      },
      {
        id: 'c6b',
        label: 'Kể đúng dụng cụ dán, trang trí (băng dính hai mặt, bút màu)',
        points: 0.4,
        keywords: ['băng dính hai mặt', 'bút màu', 'bút chì màu'],
        sampleDetail: 'Cuộn băng dính hai mặt, bút màu/hộp bút chì màu (mỗi dụng cụ 0,2 đ).',
      },
    ],
    modelAnswer:
      'Các dụng cụ cần thiết gồm 5 món: 1 bút chì, 1 thước kẻ, 1 kéo, 1 cuộn băng dính hai mặt và 1 hộp bút màu (hoặc bút chì màu).',
    step2Hint: 'Liệt kê đủ 5 dụng cụ chuẩn SGK: bút chì, thước kẻ, kéo, băng dính hai mặt và bút màu.',
  }),
  mkCnEssay({
    id: 'cn_b11_de01_c7',
    lessonId: L,
    examId: 'cn_b11_de01',
    difficulty: 'nang_cao',
    prompt:
      'Khi An làm đèn lồng xong, chiếc đèn cứ bị xẹp lệch sang một bên và quai xách dễ bung ra. Theo em, nguyên nhân có thể là gì? Em sẽ giúp bạn sửa lại như thế nào?',
    points: 1.5,
    criteria: [
      {
        id: 'c7a',
        label: 'Chỉ đúng nguyên nhân',
        points: 0.75,
        keywords: ['lệch', 'không đều', 'ít băng dính', 'miết chưa chặt', 'quai'],
        sampleDetail: 'Do kẻ cắt các nan không đều hoặc dán hai mép lồng đèn bị lệch; quai xách gắn lệch hoặc dán ít băng dính/miết chưa chặt.',
      },
      {
        id: 'c7b',
        label: 'Nêu đúng cách khắc phục',
        points: 0.75,
        keywords: ['mở nhẹ', 'căn lại', 'tròn đều', 'đối diện', 'miết chặt', 'băng dính hai mặt'],
        sampleDetail: 'Mở nhẹ chỗ dán lệch, căn chỉnh hai mép ngang bằng cho lồng đèn tròn đều rồi dán chắc; gắn lại quai xách ở hai điểm đối diện trên miệng đèn và miết chặt băng dính hai mặt.',
      },
    ],
    modelAnswer:
      'Nguyên nhân: Dán hai mép lồng đèn chưa đều nhau (hoặc kẻ cắt lệch) và quai xách gắn lệch, dán ít băng dính hoặc miết chưa chặt.\n' +
      'Cách sửa: Mở nhẹ chỗ dán lệch, căn lại hai mép giấy ngang bằng cho lồng đèn tròn đều rồi dán chắc; sau đó gắn lại hai đầu quai xách ở đúng hai điểm đối diện trên miệng đèn và miết chặt băng dính hai mặt.',
    step2Hint: 'Giải quyết đủ cả hai lỗi: thân đèn xẹp lệch và quai xách dễ bung.',
  }),
  mkCnEssay({
    id: 'cn_b11_de01_c8',
    lessonId: L,
    examId: 'cn_b11_de01',
    difficulty: 'nang_cao',
    prompt:
      'Để làm 1 chiếc đèn lồng, Lan mua 2 tờ giấy bìa màu giá 1 500 đồng/tờ và 1 cuộn băng dính hai mặt giá 2 000 đồng. Hãy tính tổng chi phí Lan cần trả. Nếu muốn đèn phát sáng, Lan cần làm thêm bộ phận nào?',
    points: 1.5,
    criteria: [
      {
        id: 'c8a',
        label: 'Tính đúng tiền giấy bìa màu',
        points: 0.5,
        keywords: ['3 000', '3000', '1 500'],
        sampleDetail: 'Tiền giấy bìa màu: 2 × 1 500 = 3 000 đồng.',
      },
      {
        id: 'c8b',
        label: 'Tính đúng tổng chi phí',
        points: 0.5,
        keywords: ['5 000', '5000', '2 000'],
        sampleDetail: 'Tổng chi phí: 3 000 + 2 000 = 5 000 đồng.',
      },
      {
        id: 'c8c',
        label: 'Bộ phận cần làm thêm để phát sáng',
        points: 0.5,
        keywords: ['đáy đèn', 'nến', 'đèn led'],
        sampleDetail: 'Lắp thêm đáy đèn lồng để đựng nến (hoặc đèn LED mini để bảo đảm an toàn).',
      },
    ],
    modelAnswer:
      '- Tiền mua 2 tờ giấy bìa màu: 2 × 1 500 = 3 000 (đồng).\n' +
      '- Tổng chi phí Lan cần trả: 3 000 + 2 000 = 5 000 (đồng).\n' +
      '- Nếu muốn đèn phát sáng, Lan cần làm thêm phần đáy đèn lồng để đặt đèn LED mini (hoặc nguồn sáng nhỏ an toàn).',
    step2Hint: 'Trình bày rõ 2 phép tính chi phí rồi nêu tên bộ phận cần lắp thêm ở dưới đèn.',
  }),

  // =========================================================================
  // ĐỀ SỐ 5 — ĐỀ ÔN TẬP SỐ 2 (cn_b11_de02 — 8 câu — 10,0 điểm)
  // =========================================================================
  mkCnMc({
    id: 'cn_b11_de02_c1',
    lessonId: L,
    examId: 'cn_b11_de02',
    points: 1,
    imageUrl: IMG_CN_B11,
    imageCaption: 'Minh hoạ thực hành làm đèn lồng giấy bìa màu (Bài 11 – Công nghệ 4 KNTT).',
    prompt: 'Trong quy trình 3 bước làm đèn lồng, Bước 2 là bước nào?',
    options: [
      'Hoàn thiện sản phẩm',
      'Làm lồng đèn',
      'Làm quai xách',
      'Tính toán chi phí',
    ],
    correct: 'c',
    explanation: 'Quy trình 3 bước: Bước 1 Làm lồng đèn → Bước 2 Làm quai xách → Bước 3 Hoàn thiện sản phẩm.',
  }),
  mkCnMc({
    id: 'cn_b11_de02_c2',
    lessonId: L,
    examId: 'cn_b11_de02',
    points: 1,
    prompt: 'Để làm quai xách (Bước 2), em cần cắt miếng giấy bìa màu hình chữ nhật có kích thước nào?',
    options: [
      'Dài 16 cm, rộng 2 cm',
      'Dài 22 cm, rộng 15 cm',
      'Dài 10 cm, rộng 10 cm',
      'Dài 5 cm, rộng 1 cm',
    ],
    correct: 'a',
    explanation: 'Miếng giấy bìa làm quai xách có kích thước dài 16 cm, rộng 2 cm.',
  }),
  mkCnMc({
    id: 'cn_b11_de02_c3',
    lessonId: L,
    examId: 'cn_b11_de02',
    points: 1,
    prompt: 'Khi gấp đôi tờ giấy bìa màu ở Bước 1, ta kẻ các đường song song cách nhau bao nhiêu cm?',
    options: ['0,5 cm', '3 cm', '5 cm', '1 cm'],
    correct: 'd',
    explanation: 'Các đường thẳng song song cách đều nhau 1 cm.',
  }),
  mkCnMc({
    id: 'cn_b11_de02_c4',
    lessonId: L,
    examId: 'cn_b11_de02',
    difficulty: 'van_dung',
    points: 1,
    prompt: 'Vì sao ở Bước 3 (Hoàn thiện sản phẩm), ta cần kiểm tra độ chắc chắn của đèn lồng?',
    options: [
      'Để đèn lồng nặng hơn bình thường',
      'Để phát hiện chỗ dán chưa chắc hoặc lệch và kịp thời điều chỉnh',
      'Để không cần trang trí thêm bằng bút màu',
      'Để tháo bỏ hoàn toàn quai xách của đèn',
    ],
    correct: 'b',
    explanation: 'Kiểm tra giúp phát hiện kịp thời chỗ dán bong, méo lệch để điều chỉnh trước khi sử dụng.',
  }),
  mkCnTf({
    id: 'cn_b11_de02_c5',
    lessonId: L,
    examId: 'cn_b11_de02',
    points: 2,
    prompt: 'Chọn Đúng hoặc Sai cho mỗi nhận định sau về vật liệu và an toàn:',
    statements: [
      {
        label: 'a',
        text: 'Quai xách được gắn vào phần đáy dưới cùng của chiếc đèn lồng.',
        isTrue: false,
        explanation: 'Sai. Quai xách được gắn cân đối vào hai điểm đối diện ở miệng trên của lồng đèn.',
      },
      {
        label: 'b',
        text: 'Khi cắt giấy theo các đường kẻ song song, em cần sử dụng kéo cẩn thận, an toàn.',
        isTrue: true,
        explanation: 'Đúng. Luôn dùng kéo tập trung, cẩn thận để không cắt vào tay và giữ đường cắt đều đẹp.',
      },
      {
        label: 'c',
        text: 'Ta có thể dùng thừa toàn bộ giấy bìa mới mà không cần tận dụng lại giấy vụn để trang trí.',
        isTrue: false,
        explanation: 'Sai. Nên tiết kiệm vật liệu bằng cách tận dụng mảnh giấy màu sạch còn dư để trang trí.',
      },
      {
        label: 'd',
        text: 'Nếu muốn đèn lồng phát sáng, em cần lắp thêm đáy đèn để đặt nến hoặc nguồn sáng nhỏ.',
        isTrue: true,
        explanation: 'Đúng. Cần lắp thêm đáy đèn để đặt đèn LED mini (hoặc nguồn sáng nhỏ an toàn).',
      },
    ],
  }),
  mkCnMatch({
    id: 'cn_b11_de02_c6',
    lessonId: L,
    examId: 'cn_b11_de02',
    difficulty: 'van_dung',
    prompt: 'Hãy nối mỗi mục ở cột A với nội dung tương ứng ở cột B:',
    points: 1,
    leftColumnTitle: 'Cột A – Bước / Nội dung',
    rightColumnTitle: 'Cột B – Mô tả tương ứng',
    pairs: [
      {
        id: '1',
        leftText: 'Bước 1: Làm lồng đèn',
        rightText: 'Gấp đôi bìa 22 cm × 15 cm, kẻ cách 1 cm, cắt và dán hai mép',
      },
      {
        id: '2',
        leftText: 'Bước 2: Làm quai xách',
        rightText: 'Cắt bìa 16 cm × 2 cm, gắn cân đối vào phần trên lồng đèn',
      },
      {
        id: '3',
        leftText: 'Bước 3: Hoàn thiện sản phẩm',
        rightText: 'Trang trí theo ý thích, kiểm tra độ chắc chắn và điều chỉnh',
      },
      {
        id: '4',
        leftText: 'Vật liệu chính',
        rightText: 'Giấy bìa màu và giấy màu thủ công',
      },
    ],
    rightOrder: ['2', '4', '1', '3'],
  }),
  mkCnEssay({
    id: 'cn_b11_de02_c7',
    lessonId: L,
    examId: 'cn_b11_de02',
    difficulty: 'nang_cao',
    prompt: 'Em hãy viết 3 tiêu chí để cả lớp đánh giá sản phẩm đèn lồng của các nhóm trong cuộc thi “Thiết kế đèn lồng”.',
    points: 1.5,
    criteria: [
      {
        id: 'c7a',
        label: 'Tiêu chí 1: Hình dáng',
        points: 0.5,
        keywords: ['tròn đều', 'cân đối', 'đủ bộ phận', 'kích thước'],
        sampleDetail: 'Lồng đèn tròn đều, cân đối và đủ bộ phận.',
      },
      {
        id: 'c7b',
        label: 'Tiêu chí 2: Quai xách và độ chắc chắn',
        points: 0.5,
        keywords: ['quai xách', 'vị trí', 'mối dán', 'chắc chắn'],
        sampleDetail: 'Quai xách gắn đúng vị trí, các mối dán chắc chắn.',
      },
      {
        id: 'c7c',
        label: 'Tiêu chí 3: Thẩm mĩ và sáng tạo',
        points: 0.5,
        keywords: ['màu sắc', 'hài hòa', 'trang trí', 'đẹp', 'sáng tạo'],
        sampleDetail: 'Màu sắc hài hòa, trang trí đẹp mắt và sáng tạo.',
      },
    ],
    modelAnswer:
      '1. Lồng đèn tròn đều, cân đối và đủ các bộ phận.\n' +
      '2. Quai xách gắn ở vị trí phù hợp, các mối dán chắc chắn.\n' +
      '3. Màu sắc hài hòa, trang trí đẹp mắt và sáng tạo.',
    step2Hint: 'Nhớ 3 nhóm tiêu chí: hình dáng – độ chắc chắn/quai xách – màu sắc thẩm mĩ.',
  }),
  mkCnEssay({
    id: 'cn_b11_de02_c8',
    lessonId: L,
    examId: 'cn_b11_de02',
    difficulty: 'nang_cao',
    prompt:
      'Ngoài giấy bìa màu, em có thể tận dụng vật liệu tái chế nào ở gia đình để làm đèn lồng? Nêu 1 ý tưởng sáng tạo và 1 lưu ý an toàn khi làm.',
    points: 1.5,
    criteria: [
      {
        id: 'c8a',
        label: 'Nêu vật liệu tái chế hợp lí',
        points: 0.5,
        keywords: ['chai nhựa', 'lõi giấy', 'hộp sữa', 'ống hút', 'giấy báo'],
        sampleDetail: 'VD: vỏ chai nhựa sạch, lõi giấy vệ sinh, hộp giấy sữa, ống hút, giấy báo cũ.',
      },
      {
        id: 'c8b',
        label: 'Ý tưởng hình dáng / trang trí sáng tạo',
        points: 0.5,
        keywords: ['con cá', 'bông hoa', 'ngôi sao', 'dán giấy', 'vây', 'trang trí'],
        sampleDetail: 'Trình bày rõ 1 ý tưởng tạo hình/trang trí sáng tạo (VD: đèn lồng hình con cá từ chai nhựa).',
      },
      {
        id: 'c8c',
        label: '1 lưu ý an toàn cụ thể',
        points: 0.5,
        keywords: ['người lớn', 'đứt tay', 'đèn led', 'không để nến', 'cháy', 'an toàn'],
        sampleDetail: 'Nhờ người lớn hỗ trợ khi cắt nhựa cứng để tránh đứt tay; dùng đèn LED mini thay nến tránh cháy.',
      },
    ],
    modelAnswer:
      'Em có thể tận dụng vỏ chai nhựa sạch ở gia đình để làm đèn lồng hình con cá, dùng giấy màu dán thêm vây, mắt và đuôi cho sinh động.\n' +
      'Lưu ý an toàn: Khi cắt vỏ chai nhựa cứng nên nhờ người lớn hỗ trợ để tránh đứt tay, và nếu muốn thắp sáng nên dùng đèn LED mini thay cho nến để tránh gây cháy.',
    step2Hint: 'Trả lời đủ 3 ý: tên vật liệu tái chế, ý tưởng tạo hình sáng tạo và 1 lưu ý an toàn.',
  }),

  // =========================================================================
  // ĐỀ SỐ 6 — ĐỀ ÔN TẬP SỐ 3 (cn_b11_de03 — 8 câu — 10,0 điểm)
  // =========================================================================
  mkCnMc({
    id: 'cn_b11_de03_c1',
    lessonId: L,
    examId: 'cn_b11_de03',
    points: 1,
    imageUrl: IMG_CN_B11,
    imageCaption: 'Minh hoạ làm đèn lồng bằng giấy bìa màu (Bài 11 – Công nghệ 4 KNTT).',
    prompt: 'Nhóm vật liệu nào sau đây phù hợp để làm đèn lồng theo hướng dẫn trong SGK?',
    options: [
      'Gạch ống và xi măng',
      '1 tờ giấy bìa màu và giấy màu thủ công',
      'Sắt thép và dây đồng cứng',
      'Kính vỡ và băng keo điện',
    ],
    correct: 'b',
    explanation: 'Vật liệu chuẩn trong SGK là giấy bìa màu và giấy màu thủ công.',
  }),
  mkCnMc({
    id: 'cn_b11_de03_c2',
    lessonId: L,
    examId: 'cn_b11_de03',
    points: 1,
    prompt: 'Sau khi cắt tờ giấy bìa màu theo các đường kẻ song song (Bước 1), em làm gì tiếp theo để tạo hình lồng đèn?',
    options: [
      'Vo tròn tờ giấy lại rồi vứt vào sọt rác',
      'Cắt rời từng nan giấy ra thành mảnh vụn',
      'Ngâm tờ giấy vào nước ấm khoảng 5 phút',
      'Mở tờ giấy ra và dùng băng dính hai mặt dán hai mép giấy lại',
    ],
    correct: 'd',
    explanation: 'Sau khi cắt theo các đường kẻ song song, ta mở tờ bìa ra và dán hai mép lại bằng băng dính hai mặt.',
  }),
  mkCnMc({
    id: 'cn_b11_de03_c3',
    lessonId: L,
    examId: 'cn_b11_de03',
    points: 1,
    prompt: 'Ở Bước 3 (Hoàn thiện sản phẩm), dụng cụ nào thường dùng để vẽ, tô trang trí đèn lồng theo ý thích?',
    options: [
      'Bút chì màu (hoặc bút màu)',
      'Cờ-lê và tua-vít',
      'Kìm cắt sắt',
      'Búa và đinh',
    ],
    correct: 'a',
    explanation: 'Bút chì màu (hoặc bút màu) dùng để vẽ, tô họa tiết trang trí lồng đèn.',
  }),
  mkCnMc({
    id: 'cn_b11_de03_c4',
    lessonId: L,
    examId: 'cn_b11_de03',
    difficulty: 'van_dung',
    points: 1,
    prompt:
      'Theo bảng chi phí mẫu trong SGK (2 tờ giấy bìa × 1 000 đồng và 1 cuộn băng dính hai mặt × 2 000 đồng), tổng chi phí làm chiếc đèn lồng là bao nhiêu?',
    options: ['2 000 đồng', '3 000 đồng', '4 000 đồng', '5 000 đồng'],
    correct: 'c',
    explanation: 'Tổng chi phí là: 2 × 1 000 + 1 × 2 000 = 2 000 + 2 000 = 4 000 (đồng).',
  }),
  mkCnTf({
    id: 'cn_b11_de03_c5',
    lessonId: L,
    examId: 'cn_b11_de03',
    points: 2,
    prompt: 'Chọn Đúng hoặc Sai cho mỗi nhận định sau về quy trình làm đèn lồng:',
    statements: [
      {
        label: 'a',
        text: 'Ở Bước 1, ta cần cắt đứt rời hai mép trên và dưới của tờ giấy bìa màu.',
        isTrue: false,
        explanation: 'Sai. Phải chừa phần mép liền, không cắt đứt rời để các nan giấy liên kết thành thân đèn.',
      },
      {
        label: 'b',
        text: 'Quai xách được gắn cân đối vào phần trên của lồng đèn.',
        isTrue: true,
        explanation: 'Đúng. Hai đầu quai xách được gắn đối diện, cân đối ở miệng trên của lồng đèn.',
      },
      {
        label: 'c',
        text: 'Sử dụng tiết kiệm vật liệu và giữ vệ sinh bàn học là yêu cầu cần có khi thực hành.',
        isTrue: true,
        explanation: 'Đúng. Tiết kiệm vật liệu, an toàn và giữ vệ sinh luôn là yêu cầu quan trọng khi thực hành.',
      },
      {
        label: 'd',
        text: 'Dùng nến đang cháy đặt sát giấy bìa màu mà không có đế đỡ là cách làm rất an toàn.',
        isTrue: false,
        explanation: 'Sai. Nến đang cháy đặt sát giấy bìa rất dễ bén lửa gây cháy, cực kì nguy hiểm.',
      },
    ],
  }),
  mkCnFill({
    id: 'cn_b11_de03_c6',
    lessonId: L,
    examId: 'cn_b11_de03',
    points: 1,
    prompt:
      'Điền số thích hợp (1 / 2 / 15 / 16 / 22) vào chỗ trống trong hai câu sau:\n' +
      'a) Bước 1: Dùng tờ giấy bìa màu dài …… cm, rộng …… cm; kẻ các đường song song cách nhau …… cm.\n' +
      'b) Bước 2: Cắt miếng giấy bìa làm quai xách dài …… cm, rộng …… cm.',
    expression: 'Các số gợi ý: 1 | 2 | 15 | 16 | 22',
    steps: [
      { id: 's1', label: 'a) Chiều dài bìa thân đèn (cm)', placeholder: 'Nhập số...', acceptedAnswers: ['22'] },
      { id: 's2', label: 'a) Chiều rộng bìa thân đèn (cm)', placeholder: 'Nhập số...', acceptedAnswers: ['15'] },
      { id: 's3', label: 'a) Khoảng cách đường kẻ song song (cm)', placeholder: 'Nhập số...', acceptedAnswers: ['1'] },
      { id: 's4', label: 'b) Chiều dài quai xách (cm)', placeholder: 'Nhập số...', acceptedAnswers: ['16'] },
      { id: 's5', label: 'b) Chiều rộng quai xách (cm)', placeholder: 'Nhập số...', acceptedAnswers: ['2'] },
    ],
    step2Hint: 'Nhớ kích thước chuẩn SGK: thân đèn 22 cm × 15 cm (kẻ cách 1 cm), quai xách 16 cm × 2 cm.',
    answerSummary: 'a) 22; 15; 1. b) 16; 2.',
  }),
  mkCnEssay({
    id: 'cn_b11_de03_c7',
    lessonId: L,
    examId: 'cn_b11_de03',
    difficulty: 'nang_cao',
    prompt:
      'Nhóm em có 2 bạn cùng làm 1 chiếc đèn lồng giấy bìa màu. Hãy phân công nhiệm vụ cụ thể cho từng bạn để hoàn thành đủ 3 bước nhanh chóng, an toàn và gọn gàng.',
    points: 1.5,
    criteria: [
      {
        id: 'c7a',
        label: 'Phân công rõ cho Bạn 1',
        points: 0.5,
        keywords: ['bạn 1', 'bước 1', 'đo', 'kẻ', 'cắt', 'lồng đèn'],
        sampleDetail: 'Bạn 1: Chuẩn bị dụng cụ, đo – kẻ đường song song cách nhau 1 cm và cắt lồng đèn (Bước 1).',
      },
      {
        id: 'c7b',
        label: 'Phân công rõ cho Bạn 2',
        points: 0.5,
        keywords: ['bạn 2', 'bước 2', 'quai xách', '16', 'trang trí'],
        sampleDetail: 'Bạn 2: Đo, cắt quai xách 16 cm × 2 cm và chuẩn bị họa tiết giấy màu trang trí (Bước 2).',
      },
      {
        id: 'c7c',
        label: 'Phối hợp Bước 3 và thu dọn',
        points: 0.5,
        keywords: ['bước 3', 'dán', 'trang trí', 'kiểm tra', 'thu dọn', 'vệ sinh'],
        sampleDetail: 'Cả hai cùng dán hai mép, gắn quai, trang trí, kiểm tra độ chắc chắn và thu dọn giấy vụn sạch sẽ.',
      },
    ],
    modelAnswer:
      'Bạn 1: Chuẩn bị dụng cụ, gấp bìa, đo – kẻ các đường song song cách nhau 1 cm và cắt thân lồng đèn (Bước 1).\n' +
      'Bạn 2: Đo và cắt miếng bìa làm quai xách 16 cm × 2 cm, chuẩn bị giấy màu cắt hình trang trí (Bước 2).\n' +
      'Phối hợp Bước 3 & thu dọn: Cả hai cùng dán hai mép tạo thân đèn, gắn quai xách cân đối, trang trí, kiểm tra độ chắc chắn và thu dọn sạch giấy vụn, dụng cụ.',
    step2Hint: 'Chia đều Bước 1 và Bước 2 cho hai bạn rồi nêu phần phối hợp hoàn thiện và dọn vệ sinh.',
  }),
  mkCnEssay({
    id: 'cn_b11_de03_c8',
    lessonId: L,
    examId: 'cn_b11_de03',
    difficulty: 'nang_cao',
    prompt: 'So với mua sẵn ngoài cửa hàng, việc tự tay làm một chiếc đèn lồng giấy mang lại cho em những lợi ích nào? (Nêu ít nhất 3 ý.)',
    points: 1.5,
    criteria: [
      {
        id: 'c8a',
        label: 'Lợi ích 1: Tiết kiệm chi phí',
        points: 0.5,
        keywords: ['tiết kiệm', 'chi phí', 'giá rẻ'],
        sampleDetail: 'Tiết kiệm chi phí, giá thành rẻ hơn so với mua sẵn.',
      },
      {
        id: 'c8b',
        label: 'Lợi ích 2: Rèn luyện kĩ năng',
        points: 0.5,
        keywords: ['khéo léo', 'cẩn thận', 'sáng tạo', 'rèn luyện'],
        sampleDetail: 'Rèn luyện sự khéo léo, tính cẩn thận và khả năng sáng tạo.',
      },
      {
        id: 'c8c',
        label: 'Lợi ích 3: Tự thiết kế / tái chế / ý nghĩa tinh thần',
        points: 0.5,
        keywords: ['tự chọn', 'ý thích', 'niềm vui', 'tái chế', 'bảo vệ môi trường', 'tặng'],
        sampleDetail: 'Tự thiết kế màu sắc, hình trang trí theo ý thích, tạo niềm vui ý nghĩa và có thể tận dụng vật liệu tái chế bảo vệ môi trường.',
      },
    ],
    modelAnswer:
      '1. Tiết kiệm chi phí so với mua ngoài cửa hàng.\n' +
      '2. Rèn luyện sự khéo léo, tính cẩn thận và khả năng sáng tạo.\n' +
      '3. Tự do chọn màu sắc, hình trang trí theo ý thích, mang lại niềm vui ý nghĩa khi tặng người thân và có thể tận dụng vật liệu tái chế bảo vệ môi trường.',
    step2Hint: 'Nêu đủ 3 ý rõ ràng: tiết kiệm tiền, rèn kĩ năng khéo léo và sáng tạo/bảo vệ môi trường.',
  }),
];
