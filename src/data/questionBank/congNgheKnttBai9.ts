import { Question } from '../../types/curriculum';
import {
  CN_B9_LESSON_ID,
  IMG_CN_B9,
  SVG_CN_B9_C1_101,
  SVG_CN_B9_C1_102,
  SVG_CN_B9_C1_103,
  SVG_CN_B9_C7_101,
  SVG_CN_B9_C7_102,
  SVG_CN_B9_C7_103,
  mkCnEssay,
  mkCnFill,
  mkCnMatch,
  mkCnMc,
  mkCnTf,
} from './congNgheKnttHelpers';

const L = CN_B9_LESSON_ID;

/**
 * Ngân hàng câu hỏi Bài 9: Lắp ghép mô hình rô-bốt (SGK Công nghệ 4 KNTT, tr. 42–46)
 * Gồm đầy đủ 6 bộ đề (60 câu hỏi, mỗi đề đúng 10,0 điểm):
 * - cn_b9_m101 (Đề số 1 - Mã đề 101, 40 phút, 12 câu)
 * - cn_b9_m102 (Đề số 2 - Mã đề 102, 40 phút, 12 câu)
 * - cn_b9_m103 (Đề số 3 - Mã đề 103, 40 phút, 12 câu)
 * - cn_b9_de01 (Đề số 4 - Đề ôn tập số 1, 30 phút, 8 câu)
 * - cn_b9_de02 (Đề số 5 - Đề ôn tập số 2, 30 phút, 8 câu)
 * - cn_b9_de03 (Đề số 6 - Đề ôn tập số 3, 30 phút, 8 câu)
 */
export const CONG_NGHE_KNTT_BAI9_QUESTIONS: Question[] = [
  // =========================================================================
  // ĐỀ SỐ 1 — MÃ ĐỀ 101 (cn_b9_m101 — 12 câu — 10,0 điểm)
  // =========================================================================
  mkCnMatch({
    id: 'cn_b9_m101_c1',
    lessonId: L,
    examId: 'cn_b9_m101',
    prompt: 'Quan sát các hình (1–4), nối mỗi số với chữ cái chỉ tên chi tiết tương ứng.',
    points: 2,
    leftColumnTitle: 'Số hình',
    rightColumnTitle: 'Tên chi tiết',
    imageUrl: SVG_CN_B9_C1_101,
    imageCaption: 'Hình 1–4: Các chi tiết dùng khi lắp ghép mô hình rô-bốt (Mã đề 101).',
    pairs: [
      { id: '1', leftText: 'Hình 1', rightText: 'Tấm 3 lỗ' },
      { id: '2', leftText: 'Hình 2', rightText: 'Đai ốc' },
      { id: '3', leftText: 'Hình 3', rightText: 'Vòng hãm' },
      { id: '4', leftText: 'Hình 4', rightText: 'Bánh xe' },
    ],
    rightOrder: ['3', '4', '1', '2'],
  }),
  mkCnMc({
    id: 'cn_b9_m101_c2a',
    lessonId: L,
    examId: 'cn_b9_m101',
    prompt: 'Mô hình robot theo mẫu gồm những bộ phận chính nào?',
    options: [
      'Đầu, thân và chân',
      'Đầu, cánh và đuôi',
      'Thân, đế và thanh đòn',
      'Đầu, cánh và chân',
    ],
    correct: 'a',
    explanation: 'Mô hình rô-bốt theo mẫu gồm ba bộ phận chính: đầu rô-bốt, thân rô-bốt và chân rô-bốt.',
  }),
  mkCnMc({
    id: 'cn_b9_m101_c2b',
    lessonId: L,
    examId: 'cn_b9_m101',
    prompt: 'Tấm 3 lỗ được dùng để lắp bộ phận nào theo mẫu?',
    options: ['Thân', 'Chân', 'Đầu', 'Bánh xe'],
    correct: 'c',
    explanation: 'Ở Bước 1 (lắp đầu rô-bốt), ta sử dụng 1 tấm 3 lỗ cùng thanh chữ U dài, 2 bánh đai và 3 thanh thẳng 5 lỗ.',
  }),
  mkCnMc({
    id: 'cn_b9_m101_c3a',
    lessonId: L,
    examId: 'cn_b9_m101',
    prompt: 'Bước lắp bộ phận đầu tiên trong hướng dẫn thực hành là gì?',
    options: ['Lắp thân', 'Lắp đầu', 'Lắp chân', 'Hoàn thiện mô hình'],
    correct: 'b',
    explanation: 'Quy trình 4 bước lắp ghép mô hình rô-bốt bắt đầu bằng Bước 1: Lắp đầu rô-bốt.',
  }),
  mkCnMc({
    id: 'cn_b9_m101_c3b',
    lessonId: L,
    examId: 'cn_b9_m101',
    prompt: 'Yêu cầu về chuyển động của mô hình hoàn thiện là gì?',
    options: [
      'Chỉ đầu chuyển động',
      'Mọi mối ghép đều quay',
      'Thân tự xoay tròn',
      'Chân và tay chuyển động được',
    ],
    correct: 'd',
    explanation: 'Mô hình rô-bốt đạt yêu cầu khi đủ bộ phận, mối ghép cố định chắc chắn và chân, tay chuyển động được.',
  }),
  mkCnMc({
    id: 'cn_b9_m101_c4a',
    lessonId: L,
    examId: 'cn_b9_m101',
    difficulty: 'van_dung',
    prompt: 'Nhóm đang ghép hai chi tiết cố định ở đầu robot; đai ốc quay theo vít khi vặn. Nên làm gì?',
    options: [
      'Giữ đai ốc bằng cờ-lê, vặn vít bằng tua-vít',
      'Giữ vít và đai ốc cùng quay',
      'Vặn thật mạnh mà không giữ đai ốc',
      'Thay cả vít và đai ốc bằng bánh đai',
    ],
    correct: 'a',
    explanation: 'Khi siết mối ghép vít – đai ốc, cần dùng cờ-lê giữ chặt đai ốc và dùng tua-vít vặn vít theo chiều kim đồng hồ.',
  }),
  mkCnMc({
    id: 'cn_b9_m101_c4b',
    lessonId: L,
    examId: 'cn_b9_m101',
    difficulty: 'van_dung',
    prompt: 'Tay robot cử động được nhưng mối ghép cố định của đầu bị lỏng. Nhận xét nào đúng?',
    options: [
      'Đạt vì tay cử động được',
      'Chưa đạt về độ chắc của mối ghép',
      'Đạt vì đủ bộ phận',
      'Chỉ cần đổi màu đầu robot',
    ],
    correct: 'b',
    explanation: 'Sản phẩm đạt chuẩn phải bảo đảm cả độ chắc chắn của mối ghép cố định lẫn khả năng chuyển động.',
  }),
  mkCnTf({
    id: 'cn_b9_m101_c5',
    lessonId: L,
    examId: 'cn_b9_m101',
    prompt: 'Nhóm em chuẩn bị lắp ghép mô hình robot. Ghi Đ (đúng) hoặc S (sai) vào mỗi ô trống.',
    statements: [
      {
        label: 'a',
        text: 'Tấm lớn là chi tiết phù hợp để tạo phần thân robot theo mẫu.',
        isTrue: true,
        explanation: 'Đúng. Bước 2 lắp thân rô-bốt sử dụng 1 tấm lớn làm khung thân chính.',
      },
      {
        label: 'b',
        text: 'Khi các lỗ ghép chưa trùng nhau, nên cố vặn vít vào cho nhanh.',
        isTrue: false,
        explanation: 'Sai. Phải căn cho hai lỗ thẳng hàng, trùng nhau rồi mới luồn vít để không hỏng chi tiết.',
      },
      {
        label: 'c',
        text: 'Một robot thiếu phần chân vẫn đạt yêu cầu đủ bộ phận nếu phần đầu đẹp.',
        isTrue: false,
        explanation: 'Sai. Mô hình phải có đủ cả ba bộ phận chính: đầu, thân và chân rô-bốt.',
      },
      {
        label: 'd',
        text: 'Nên để chi tiết nhỏ chưa dùng trong khay để tránh thất lạc.',
        isTrue: true,
        explanation: 'Đúng. Để chi tiết nhỏ gọn trong khay giúp tránh rơi mất và giữ bàn thực hành an toàn.',
      },
    ],
  }),
  mkCnEssay({
    id: 'cn_b9_m101_c6',
    lessonId: L,
    examId: 'cn_b9_m101',
    prompt:
      'Lan lắp xong robot, có đủ bộ phận nhưng hai tay không cử động được. Trên bàn thực hành có một tua-vít bị nứt cán.\n' +
      'a) Robot của Lan chưa đạt yêu cầu nào? Vì sao?\n' +
      'b) Nhóm cần làm gì với chiếc tua-vít bị nứt cán?',
    points: 1,
    criteria: [
      {
        id: 'c6a',
        label: 'Yêu cầu chưa đạt và lí do',
        points: 0.5,
        keywords: ['chưa đạt', 'chuyển động', 'tay', 'không cử động'],
        sampleDetail: 'Chưa đạt yêu cầu chân và tay chuyển động được (0,25 đ) vì hai tay robot không cử động được (0,25 đ).',
      },
      {
        id: 'c6b',
        label: 'Xử lí tua-vít nứt cán an toàn',
        points: 0.5,
        keywords: ['ngừng', 'không dùng', 'an toàn', 'báo', 'giáo viên', 'đổi'],
        sampleDetail: 'Ngừng sử dụng tua-vít nứt cán, đặt ở vị trí an toàn (0,25 đ) và báo giáo viên kiểm tra hoặc đổi dụng cụ (0,25 đ).',
      },
    ],
    modelAnswer:
      'a) Robot của Lan chưa đạt yêu cầu chân và tay chuyển động được vì hai tay không cử động được.\n' +
      'b) Nhóm cần ngừng sử dụng tua-vít bị nứt cán, đặt vào nơi an toàn và báo giáo viên kiểm tra hoặc đổi dụng cụ khác.',
    step2Hint: 'Đối chiếu với tiêu chí chuyển động của sản phẩm và quy tắc an toàn khi phát hiện dụng cụ hư hỏng.',
  }),
  mkCnEssay({
    id: 'cn_b9_m101_c7',
    lessonId: L,
    examId: 'cn_b9_m101',
    prompt:
      'Mai chuẩn bị lắp đầu robot theo mẫu. Các chi tiết khác đã đủ; trên bàn chỉ có hai nhóm chi tiết như hình (Khay trái: thanh thẳng 5 lỗ; Khay phải: bánh đai). So với số lượng cần cho đầu robot theo mẫu (3 thanh thẳng 5 lỗ và 2 bánh đai), Mai cần bổ sung thêm mấy thanh thẳng 5 lỗ và mấy bánh đai? Giải thích ngắn gọn.',
    imageUrl: SVG_CN_B9_C7_101,
    imageCaption: 'Hình kiểm đếm khay chi tiết lắp đầu rô-bốt (Mã đề 101).',
    points: 1,
    criteria: [
      {
        id: 'c7a',
        label: 'Số thanh thẳng 5 lỗ cần bổ sung',
        points: 0.5,
        keywords: ['2', 'thanh thẳng 5 lỗ', '3', '1'],
        sampleDetail: 'Bổ sung thêm 2 thanh thẳng 5 lỗ (mẫu cần 3, khay trái mới có 1).',
      },
      {
        id: 'c7b',
        label: 'Số bánh đai cần bổ sung',
        points: 0.5,
        keywords: ['1', 'bánh đai', '2'],
        sampleDetail: 'Bổ sung thêm 1 bánh đai (mẫu cần 2, khay phải mới có 1).',
      },
    ],
    modelAnswer:
      'Mai cần bổ sung thêm 2 thanh thẳng 5 lỗ (vì mẫu đầu rô-bốt cần 3 thanh thẳng 5 lỗ nhưng khay trái mới có 1 thanh: 3 − 1 = 2) và thêm 1 bánh đai (vì mẫu cần 2 bánh đai nhưng khay phải mới có 1 chiếc: 2 − 1 = 1).',
    step2Hint: 'Đếm số chi tiết đang có trong mỗi khay rồi lấy số lượng chuẩn SGK trừ đi.',
  }),
  mkCnEssay({
    id: 'cn_b9_m101_c8',
    lessonId: L,
    examId: 'cn_b9_m101',
    prompt:
      'Khi thử robot, Bình thấy một bánh xe dễ tuột khỏi trục do thiếu vòng hãm. Em hãy nêu cách điều chỉnh và cách kiểm tra lại sau khi điều chỉnh.',
    points: 1,
    criteria: [
      {
        id: 'c8a',
        label: 'Cách điều chỉnh',
        points: 0.5,
        keywords: ['vòng hãm', 'lắp đủ', 'giữ', 'bánh xe'],
        sampleDetail: 'Lắp bổ sung đủ vòng hãm ở vị trí thiếu trên trục để giữ cố định bánh xe.',
      },
      {
        id: 'c8b',
        label: 'Cách kiểm tra lại',
        points: 0.5,
        keywords: ['đẩy nhẹ', 'quay', 'không tuột', 'ổn định', 'kiểm tra'],
        sampleDetail: 'Thử đẩy nhẹ mô hình cho bánh xe quay và kiểm tra xem bánh không bị tuột, chân rô-bốt di chuyển ổn định.',
      },
    ],
    modelAnswer:
      'Cách điều chỉnh: Lắp bổ sung đủ vòng hãm vào vị trí còn thiếu trên trục thẳng dài để giữ cố định bánh xe (không ép quá chặt gây kẹt).\n' +
      'Cách kiểm tra lại: Đặt mô hình lên mặt bàn phẳng, đẩy nhẹ cho các bánh xe quay để kiểm tra bánh không bị tuột và bộ phận chân hoạt động ổn định.',
    step2Hint: 'Nêu rõ hành động gắn thêm vòng hãm và thao tác thử đẩy nhẹ để kiểm tra kết quả.',
  }),
  mkCnEssay({
    id: 'cn_b9_m101_c9',
    lessonId: L,
    examId: 'cn_b9_m101',
    prompt:
      'Trong giờ thực hành, Nam thấy một đai ốc nằm sát mép bàn và một bạn định dùng tua-vít để cạy chi tiết đang kẹt. Em hãy đề xuất cách xử lí từng việc để bảo đảm an toàn và nêu lí do.',
    points: 1,
    criteria: [
      {
        id: 'c9a',
        label: 'Xử lí đai ốc sát mép bàn và lí do',
        points: 0.5,
        keywords: ['khay', 'xa mép bàn', 'rơi', 'thất lạc', 'vướng chân'],
        sampleDetail: 'Đặt đai ốc vào khay hoặc xa mép bàn (0,25 đ) để tránh rơi mất hoặc rơi xuống sàn gây vướng chân (0,25 đ).',
      },
      {
        id: 'c9b',
        label: 'Xử lí việc cạy chi tiết bằng tua-vít và lí do',
        points: 0.5,
        keywords: ['không', 'cạy', 'dừng lại', 'đúng dụng cụ', 'giáo viên', 'trượt', 'thương tích', 'hỏng'],
        sampleDetail: 'Nhắc bạn không dùng tua-vít để cạy mà dừng lại dùng đúng dụng cụ hoặc nhờ giáo viên hỗ trợ (0,25 đ) để tránh trượt tua-vít, hỏng chi tiết hoặc gây thương tích (0,25 đ).',
      },
    ],
    modelAnswer:
      '1. Với đai ốc sát mép bàn: Lấy đặt ngay vào khay đựng chi tiết, xa mép bàn để tránh đai ốc rơi mất hoặc rơi xuống sàn gây vướng, trượt chân.\n' +
      '2. Với việc dùng tua-vít cạy chi tiết kẹt: Nhắc bạn dừng lại, không dùng tua-vít để cạy mà dùng đúng dụng cụ tháo lắp hoặc nhờ giáo viên hỗ trợ để tránh trượt tay gây thương tích và làm hỏng chi tiết.',
    step2Hint: 'Mỗi tình huống nêu rõ việc cần làm (0,25 đ) và lí do an toàn đi kèm (0,25 đ).',
  }),

  // =========================================================================
  // ĐỀ SỐ 2 — MÃ ĐỀ 102 (cn_b9_m102 — 12 câu — 10,0 điểm)
  // =========================================================================
  mkCnMatch({
    id: 'cn_b9_m102_c1',
    lessonId: L,
    examId: 'cn_b9_m102',
    prompt: 'Quan sát các hình (1–4), nối mỗi số với chữ cái chỉ tên chi tiết tương ứng.',
    points: 2,
    leftColumnTitle: 'Số hình',
    rightColumnTitle: 'Tên chi tiết',
    imageUrl: SVG_CN_B9_C1_102,
    imageCaption: 'Hình 1–4: Các chi tiết dùng khi lắp ghép mô hình rô-bốt (Mã đề 102).',
    pairs: [
      { id: '1', leftText: 'Hình 1', rightText: 'Tấm 2 lỗ' },
      { id: '2', leftText: 'Hình 2', rightText: 'Thanh thẳng 5 lỗ' },
      { id: '3', leftText: 'Hình 3', rightText: 'Đai ốc' },
      { id: '4', leftText: 'Hình 4', rightText: 'Vòng hãm' },
    ],
    rightOrder: ['3', '4', '2', '1'],
  }),
  mkCnMc({
    id: 'cn_b9_m102_c2a',
    lessonId: L,
    examId: 'cn_b9_m102',
    prompt: 'Chi tiết nào tạo phần đế của chân robot theo mẫu?',
    options: ['Tấm 2 lỗ', 'Tấm nhỏ', 'Thanh thẳng 5 lỗ', 'Bánh đai'],
    correct: 'b',
    explanation: 'Ở Bước 3 (lắp chân rô-bốt), ta sử dụng 1 tấm nhỏ để làm phần đế gắn 2 trục thẳng dài và 4 bánh xe.',
  }),
  mkCnMc({
    id: 'cn_b9_m102_c2b',
    lessonId: L,
    examId: 'cn_b9_m102',
    prompt: 'Bánh đai được dùng ở bộ phận nào trong mẫu robot?',
    options: ['Chân', 'Tay', 'Đầu', 'Đế chân'],
    correct: 'c',
    explanation: 'Hai chiếc bánh đai được dùng ở Bước 1 để lắp phần đầu rô-bốt.',
  }),
  mkCnMc({
    id: 'cn_b9_m102_c3a',
    lessonId: L,
    examId: 'cn_b9_m102',
    prompt: 'Sau khi lắp đầu robot, bước kế tiếp theo hướng dẫn là gì?',
    options: ['Lắp thân', 'Lắp chân', 'Tháo đầu', 'Giới thiệu sản phẩm'],
    correct: 'a',
    explanation: 'Trình tự 4 bước gồm: Bước 1 lắp đầu → Bước 2 lắp thân → Bước 3 lắp chân → Bước 4 hoàn thiện.',
  }),
  mkCnMc({
    id: 'cn_b9_m102_c3b',
    lessonId: L,
    examId: 'cn_b9_m102',
    prompt: 'Các mối ghép cố định của robot cần đạt yêu cầu nào?',
    options: [
      'Có nhiều vít nhất',
      'Dùng chi tiết cùng màu',
      'Quay được tự do',
      'Đúng vị trí và chắc chắn',
    ],
    correct: 'd',
    explanation: 'Các mối ghép cố định phải được lắp đúng vị trí và vặn chắc chắn để mô hình đứng vững.',
  }),
  mkCnMc({
    id: 'cn_b9_m102_c4a',
    lessonId: L,
    examId: 'cn_b9_m102',
    difficulty: 'van_dung',
    prompt: 'Đầu, thân và chân đã lắp xong. Nhóm cần dùng loại chi tiết nào để ghép ba bộ phận theo mẫu?',
    options: [
      'Bánh xe và bánh đai',
      'Vít ngắn và đai ốc',
      'Thanh thẳng và trục dài',
      'Vòng hãm và bánh đai',
    ],
    correct: 'b',
    explanation: 'Ở Bước 4 (hoàn thiện mô hình), ta dùng 4 bộ vít ngắn và đai ốc để ghép đầu, thân và chân rô-bốt.',
  }),
  mkCnMc({
    id: 'cn_b9_m102_c4b',
    lessonId: L,
    examId: 'cn_b9_m102',
    difficulty: 'van_dung',
    prompt: 'Robot có đủ đầu, thân, chân; bánh xe không quay được vì bị kẹt. Nhận xét nào đúng?',
    options: [
      'Đạt vì có đủ bộ phận',
      'Đạt nếu các mối ghép chắc',
      'Chưa đạt yêu cầu về chuyển động',
      'Chỉ cần trang trí thêm',
    ],
    correct: 'c',
    explanation: 'Bánh xe bị kẹt khiến chân rô-bốt không chuyển động được, nên sản phẩm chưa đạt yêu cầu về chuyển động.',
  }),
  mkCnTf({
    id: 'cn_b9_m102_c5',
    lessonId: L,
    examId: 'cn_b9_m102',
    prompt: 'Nhóm em kiểm tra các bước lắp ghép mô hình robot. Ghi Đ (đúng) hoặc S (sai) vào mỗi ô trống.',
    statements: [
      {
        label: 'a',
        text: 'Dùng bánh đai thay cho bốn bánh xe ở chân vẫn là lắp đúng mẫu SGK.',
        isTrue: false,
        explanation: 'Sai. Theo mẫu SGK, phần chân phải dùng 4 bánh xe gắn trên 2 trục thẳng dài.',
      },
      {
        label: 'b',
        text: 'Sau khi ghép các bộ phận, cần thử và điều chỉnh nếu thấy lỗi.',
        isTrue: true,
        explanation: 'Đúng. Kiểm tra, chạy thử và điều chỉnh giúp mô hình hoạt động trơn tru và chắc chắn.',
      },
      {
        label: 'c',
        text: 'Mối ghép cố định bị lỏng cần được sửa trước khi giới thiệu sản phẩm.',
        isTrue: true,
        explanation: 'Đúng. Cần siết chặt lại mối ghép lỏng để đảm bảo yêu cầu kĩ thuật và độ bền.',
      },
      {
        label: 'd',
        text: 'Có thể để vít nhỏ rải trên sàn trong lúc thu dọn.',
        isTrue: false,
        explanation: 'Sai. Vít nhỏ trên sàn dễ thất lạc và gây nguy hiểm khi giẫm phải, cần nhặt gọn vào hộp.',
      },
    ],
  }),
  mkCnEssay({
    id: 'cn_b9_m102_c6',
    lessonId: L,
    examId: 'cn_b9_m102',
    prompt:
      'Huy kiểm tra robot của nhóm, thấy thân đã lắp nhưng chưa gắn đầu. Một bạn định dùng cờ-lê có miệng bị biến dạng để vặn đai ốc.\n' +
      'a) Sản phẩm của nhóm Huy chưa đạt yêu cầu nào? Vì sao?\n' +
      'b) Nhóm nên xử lí chiếc cờ-lê bị biến dạng như thế nào?',
    points: 1,
    criteria: [
      {
        id: 'c6a',
        label: 'Yêu cầu chưa đạt và lí do',
        points: 0.5,
        keywords: ['đủ', 'bộ phận', 'thiếu', 'đầu'],
        sampleDetail: 'Chưa đạt yêu cầu đủ các bộ phận (0,25 đ) vì sản phẩm còn thiếu phần đầu robot (0,25 đ).',
      },
      {
        id: 'c6b',
        label: 'Xử lí cờ-lê biến dạng an toàn',
        points: 0.5,
        keywords: ['ngừng', 'không dùng', 'an toàn', 'báo', 'giáo viên', 'đổi'],
        sampleDetail: 'Ngừng dùng cờ-lê bị biến dạng, đặt ở nơi an toàn (0,25 đ) và báo giáo viên kiểm tra/đổi dụng cụ (0,25 đ).',
      },
    ],
    modelAnswer:
      'a) Sản phẩm của nhóm Huy chưa đạt yêu cầu có đủ các bộ phận vì chưa gắn đầu robot.\n' +
      'b) Nhóm cần ngừng dùng chiếc cờ-lê bị biến dạng, đặt vào chỗ an toàn và báo giáo viên kiểm tra hoặc đổi chiếc khác.',
    step2Hint: 'Xác định tiêu chí bị thiếu (đủ bộ phận) và bước xử lí an toàn khi dụng cụ hỏng.',
  }),
  mkCnEssay({
    id: 'cn_b9_m102_c7',
    lessonId: L,
    examId: 'cn_b9_m102',
    prompt:
      'Phúc chuẩn bị lắp thân robot theo mẫu. Các chi tiết khác đã đủ; trên bàn chỉ có hai nhóm chi tiết như hình (Khay trái: thanh chữ U dài; Khay phải: thanh chữ L dài). So với số lượng cần cho thân robot theo mẫu (4 thanh chữ U dài và 2 thanh chữ L dài), Phúc cần bổ sung thêm mấy thanh chữ U dài và mấy thanh chữ L dài? Giải thích ngắn gọn.',
    imageUrl: SVG_CN_B9_C7_102,
    imageCaption: 'Hình kiểm đếm khay chi tiết lắp thân rô-bốt (Mã đề 102).',
    points: 1,
    criteria: [
      {
        id: 'c7a',
        label: 'Số thanh chữ U dài cần bổ sung',
        points: 0.5,
        keywords: ['2', 'chữ U dài', '4'],
        sampleDetail: 'Bổ sung thêm 2 thanh chữ U dài (mẫu cần 4, khay trái mới có 2).',
      },
      {
        id: 'c7b',
        label: 'Số thanh chữ L dài cần bổ sung',
        points: 0.5,
        keywords: ['1', 'chữ L dài', '2'],
        sampleDetail: 'Bổ sung thêm 1 thanh chữ L dài (mẫu cần 2, khay phải mới có 1).',
      },
    ],
    modelAnswer:
      'Phúc cần bổ sung thêm 2 thanh chữ U dài (vì thân rô-bốt theo mẫu cần 4 thanh chữ U dài nhưng khay trái mới có 2 thanh: 4 − 2 = 2) và thêm 1 thanh chữ L dài (vì mẫu cần 2 thanh chữ L dài nhưng khay phải mới có 1 thanh: 2 − 1 = 1).',
    step2Hint: 'So sánh số thanh trong từng khay với định mức thân rô-bốt (4 chữ U dài, 2 chữ L dài).',
  }),
  mkCnEssay({
    id: 'cn_b9_m102_c8',
    lessonId: L,
    examId: 'cn_b9_m102',
    prompt:
      'Nhóm Hà lắp xong robot nhưng một mối ghép cố định giữa đầu và thân bị đặt lệch vị trí. Em hãy nêu cách sửa và cách kiểm tra lại mô hình.',
    points: 1,
    criteria: [
      {
        id: 'c8a',
        label: 'Cách sửa mối ghép lệch',
        points: 0.5,
        keywords: ['tháo', 'nới', 'cờ-lê', 'tua-vít', 'đúng vị trí', 'siết chặt'],
        sampleDetail: 'Tháo hoặc nới lỏng mối ghép lệch bằng cờ-lê và tua-vít, đặt lại đúng vị trí lỗ ghép rồi siết chắc chắn.',
      },
      {
        id: 'c8b',
        label: 'Cách kiểm tra lại',
        points: 0.5,
        keywords: ['kiểm tra', 'không lỏng', 'chân', 'tay', 'chuyển động'],
        sampleDetail: 'Kiểm tra lại mối ghép đầu – thân đúng vị trí, không lỏng và thử nhẹ xem chân, tay vẫn chuyển động tốt.',
      },
    ],
    modelAnswer:
      'Cách sửa: Dùng cờ-lê và tua-vít nới/tháo mối ghép bị lệch, căn chỉnh đầu và thân robot khớp đúng vị trí lỗ ghép rồi vặn chặt lại.\n' +
      'Cách kiểm tra lại: Kiểm tra đầu – thân cân đối, chắc chắn không bị lỏng, đồng thời thử nhẹ để bảo đảm chân và tay vẫn chuyển động tốt.',
    step2Hint: 'Trình bày thao tác tháo – đặt lại – siết chặt và bước kiểm tra tổng thể sau sửa.',
  }),
  mkCnEssay({
    id: 'cn_b9_m102_c9',
    lessonId: L,
    examId: 'cn_b9_m102',
    prompt:
      'Trong lúc thu dọn, một chiếc vít rơi dưới chân ghế mà bạn đang di chuyển; tua-vít và cờ-lê bị để sát mép bàn. Em hãy nêu cách xử lí từng tình huống và giải thích lí do.',
    points: 1,
    criteria: [
      {
        id: 'c9a',
        label: 'Xử lí vít rơi dưới chân ghế đang di chuyển',
        points: 0.5,
        keywords: ['dừng', 'ghế', 'nhặt', 'an toàn', 'kẹp tay', 'va'],
        sampleDetail: 'Nhắc bạn dừng di chuyển ghế rồi mới cúi nhặt vít khi an toàn (0,25 đ) để tránh ghế va vào đầu hoặc kẹp tay (0,25 đ).',
      },
      {
        id: 'c9b',
        label: 'Xử lí tua-vít, cờ-lê sát mép bàn',
        points: 0.5,
        keywords: ['khay', 'xa mép bàn', 'gọn', 'rơi', 'va chạm', 'thương tích'],
        sampleDetail: 'Đặt gọn tua-vít và cờ-lê vào khay/hộp xa mép bàn (0,25 đ) để tránh dụng cụ rơi xuống gây va chạm hoặc thương tích (0,25 đ).',
      },
    ],
    modelAnswer:
      '1. Với vít rơi dưới chân ghế: Nhắc bạn dừng di chuyển ghế lại trước, sau đó mới cúi xuống nhặt vít vào hộp để tránh bị ghế va hoặc kẹp tay.\n' +
      '2. Với tua-vít và cờ-lê sát mép bàn: Thu gọn và đặt ngay ngắn vào khay/hộp ở vị trí xa mép bàn để tránh rơi xuống chân gây thương tích và hư hỏng dụng cụ.',
    step2Hint: 'Nêu rõ hành động phòng ngừa an toàn và giải thích nguy cơ tránh được cho từng tình huống.',
  }),

  // =========================================================================
  // ĐỀ SỐ 3 — MÃ ĐỀ 103 (cn_b9_m103 — 12 câu — 10,0 điểm)
  // =========================================================================
  mkCnMatch({
    id: 'cn_b9_m103_c1',
    lessonId: L,
    examId: 'cn_b9_m103',
    prompt: 'Quan sát các hình (1–4), nối mỗi số với chữ cái chỉ tên chi tiết tương ứng.',
    points: 2,
    leftColumnTitle: 'Số hình',
    rightColumnTitle: 'Tên chi tiết',
    imageUrl: SVG_CN_B9_C1_103,
    imageCaption: 'Hình 1–4: Các chi tiết dùng khi lắp ghép mô hình rô-bốt (Mã đề 103).',
    pairs: [
      { id: '1', leftText: 'Hình 1', rightText: 'Tấm 3 lỗ' },
      { id: '2', leftText: 'Hình 2', rightText: 'Bánh đai' },
      { id: '3', leftText: 'Hình 3', rightText: 'Trục thẳng dài' },
      { id: '4', leftText: 'Hình 4', rightText: 'Đai ốc' },
    ],
    rightOrder: ['3', '1', '4', '2'],
  }),
  mkCnMc({
    id: 'cn_b9_m103_c2a',
    lessonId: L,
    examId: 'cn_b9_m103',
    prompt: 'Chi tiết nào dùng để giữ bánh xe ở vị trí trên trục?',
    options: ['Vòng hãm', 'Tấm 2 lỗ', 'Thanh chữ L dài', 'Bánh đai'],
    correct: 'a',
    explanation: 'Vòng hãm lắp ở hai bên bánh xe trên trục thẳng dài để giữ bánh xe không bị tuột.',
  }),
  mkCnMc({
    id: 'cn_b9_m103_c2b',
    lessonId: L,
    examId: 'cn_b9_m103',
    prompt: 'Cần mấy trục thẳng dài để lắp chân robot theo mẫu?',
    options: ['Một', 'Ba', 'Bốn', 'Hai'],
    correct: 'd',
    explanation: 'Bước 3 lắp chân rô-bốt cần 2 trục thẳng dài để lắp 4 bánh xe (mỗi trục 2 bánh xe).',
  }),
  mkCnMc({
    id: 'cn_b9_m103_c3a',
    lessonId: L,
    examId: 'cn_b9_m103',
    prompt: 'Sau khi lắp đầu và thân robot, bước tiếp theo theo hướng dẫn là gì?',
    options: ['Giới thiệu sản phẩm', 'Lắp chân', 'Tháo bộ phận đầu', 'Thu dọn ngay'],
    correct: 'b',
    explanation: 'Sau Bước 1 (lắp đầu) và Bước 2 (lắp thân), Bước 3 là lắp chân rô-bốt.',
  }),
  mkCnMc({
    id: 'cn_b9_m103_c3b',
    lessonId: L,
    examId: 'cn_b9_m103',
    prompt: 'Khi đánh giá sự đầy đủ của robot, cần kiểm tra điều gì?',
    options: [
      'Các chi tiết có cùng màu',
      'Robot có nhiều bánh đai',
      'Có đủ đầu, thân và chân',
      'Robot lớn hơn mẫu',
    ],
    correct: 'c',
    explanation: 'Tiêu chí đầu tiên khi đánh giá sản phẩm là có đủ ba bộ phận chính: đầu, thân và chân rô-bốt.',
  }),
  mkCnMc({
    id: 'cn_b9_m103_c4a',
    lessonId: L,
    examId: 'cn_b9_m103',
    difficulty: 'van_dung',
    prompt: 'Nhóm đã lắp ba bộ phận và ghép chúng với nhau. Trước khi giới thiệu, cần làm gì?',
    options: [
      'Thử, kiểm tra và điều chỉnh nếu cần',
      'Tháo toàn bộ mô hình ngay',
      'Trang trí che các mối ghép',
      'Cất mô hình mà không kiểm tra',
    ],
    correct: 'a',
    explanation: 'Trước khi giới thiệu sản phẩm, luôn cần kiểm tra độ chắc chắn, chạy thử và điều chỉnh kịp thời nếu có lỗi.',
  }),
  mkCnMc({
    id: 'cn_b9_m103_c4b',
    lessonId: L,
    examId: 'cn_b9_m103',
    difficulty: 'van_dung',
    prompt: 'Robot di chuyển được nhưng tay không cử động. Nhận xét nào phù hợp?',
    options: [
      'Đạt vì bánh xe quay',
      'Đạt nếu có đủ vít',
      'Đạt nếu thân không nghiêng',
      'Chưa đạt yêu cầu về chuyển động',
    ],
    correct: 'd',
    explanation: 'Yêu cầu chuyển động của mẫu rô-bốt gồm cả chân di chuyển và tay cử động được.',
  }),
  mkCnTf({
    id: 'cn_b9_m103_c5',
    lessonId: L,
    examId: 'cn_b9_m103',
    prompt: 'Nhóm em nhận xét về cách lắp ghép và sáng tạo mô hình. Ghi Đ (đúng) hoặc S (sai) vào mỗi ô trống.',
    statements: [
      {
        label: 'a',
        text: 'Có thể chọn thanh thẳng 5 lỗ để lắp đầu theo mẫu.',
        isTrue: true,
        explanation: 'Đúng. Bước 1 lắp đầu rô-bốt sử dụng 3 thanh thẳng 5 lỗ.',
      },
      {
        label: 'b',
        text: 'Khi làm mô hình sáng tạo, nên lập danh sách chi tiết và dụng cụ sau khi đề xuất ý tưởng.',
        isTrue: true,
        explanation: 'Đúng. Lập danh sách chi tiết và dụng cụ giúp chuẩn bị đầy đủ, lắp ghép chủ động và chính xác.',
      },
      {
        label: 'c',
        text: 'Mối ghép cố định lắp sai vị trí chỉ cần siết chặt là đạt.',
        isTrue: false,
        explanation: 'Sai. Mối ghép cố định phải vừa đúng vị trí vừa chắc chắn; nếu sai vị trí cần tháo ra lắp lại.',
      },
      {
        label: 'd',
        text: 'Có thể dùng dụng cụ bị hỏng nếu thao tác thật chậm.',
        isTrue: false,
        explanation: 'Sai. Không sử dụng dụng cụ bị hỏng; cần ngừng dùng và báo giáo viên kiểm tra/đổi.',
      },
    ],
  }),
  mkCnEssay({
    id: 'cn_b9_m103_c6',
    lessonId: L,
    examId: 'cn_b9_m103',
    prompt:
      'Vy thử mô hình thấy một mối ghép cố định của thân bị lỏng. Một bạn định dùng tua-vít bị cong đầu để sửa.\n' +
      'a) Sản phẩm của Vy chưa đạt yêu cầu nào? Vì sao?\n' +
      'b) Nhóm nên làm gì với chiếc tua-vít bị cong đầu?',
    points: 1,
    criteria: [
      {
        id: 'c6a',
        label: 'Yêu cầu chưa đạt và lí do',
        points: 0.5,
        keywords: ['chắc chắn', 'mối ghép', 'lỏng', 'thân'],
        sampleDetail: 'Chưa đạt yêu cầu các mối ghép chắc chắn (0,25 đ) vì một mối ghép cố định ở phần thân bị lỏng (0,25 đ).',
      },
      {
        id: 'c6b',
        label: 'Xử lí tua-vít cong đầu an toàn',
        points: 0.5,
        keywords: ['ngừng', 'không dùng', 'an toàn', 'báo', 'giáo viên', 'đổi'],
        sampleDetail: 'Ngừng sử dụng tua-vít bị cong đầu, đặt an toàn (0,25 đ) và báo giáo viên kiểm tra/đổi dụng cụ (0,25 đ).',
      },
    ],
    modelAnswer:
      'a) Sản phẩm của Vy chưa đạt yêu cầu mối ghép chắc chắn vì một mối ghép cố định ở thân robot bị lỏng.\n' +
      'b) Nhóm cần ngừng dùng chiếc tua-vít bị cong đầu, đặt vào chỗ an toàn và báo giáo viên kiểm tra hoặc đổi dụng cụ khác.',
    step2Hint: 'Chỉ rõ tiêu chí độ chắc chắn của mối ghép và nguyên tắc xử lí dụng cụ bị hỏng.',
  }),
  mkCnEssay({
    id: 'cn_b9_m103_c7',
    lessonId: L,
    examId: 'cn_b9_m103',
    prompt:
      'Minh chuẩn bị lắp chân robot theo mẫu. Các chi tiết khác đã đủ; trên bàn chỉ có hai nhóm chi tiết như hình (Khay trái: bánh xe; Khay phải: vòng hãm). So với số lượng cần cho chân robot theo mẫu (4 bánh xe và 8 vòng hãm), Minh cần bổ sung thêm mấy bánh xe và mấy vòng hãm? Giải thích ngắn gọn.',
    imageUrl: SVG_CN_B9_C7_103,
    imageCaption: 'Hình kiểm đếm khay chi tiết lắp chân rô-bốt (Mã đề 103).',
    points: 1,
    criteria: [
      {
        id: 'c7a',
        label: 'Số bánh xe cần bổ sung',
        points: 0.5,
        keywords: ['2', 'bánh xe', '4'],
        sampleDetail: 'Bổ sung thêm 2 bánh xe (mẫu cần 4, khay trái mới có 2).',
      },
      {
        id: 'c7b',
        label: 'Số vòng hãm cần bổ sung',
        points: 0.5,
        keywords: ['1', 'vòng hãm', '8', '7'],
        sampleDetail: 'Bổ sung thêm 1 vòng hãm (mẫu cần 8, khay phải mới có 7).',
      },
    ],
    modelAnswer:
      'Minh cần bổ sung thêm 2 bánh xe (vì mẫu chân rô-bốt cần 4 bánh xe nhưng khay trái mới có 2 bánh: 4 − 2 = 2) và thêm 1 vòng hãm (vì mẫu cần 8 vòng hãm nhưng khay phải mới có 7 chiếc: 8 − 7 = 1).',
    step2Hint: 'Đếm kĩ số bánh xe ở khay trái và số vòng hãm ở khay phải rồi trừ vào số lượng chuẩn (4 bánh xe, 8 vòng hãm).',
  }),
  mkCnEssay({
    id: 'cn_b9_m103_c8',
    lessonId: L,
    examId: 'cn_b9_m103',
    difficulty: 'nang_cao',
    prompt:
      'Nhóm Khoa muốn tạo một robot theo ý tưởng riêng, dùng ít nhất 10 chi tiết nhưng vẫn di chuyển được. Em hãy đề xuất một thay đổi nhỏ có thể thực hiện được và nêu cách kiểm tra sau khi lắp.',
    points: 1,
    criteria: [
      {
        id: 'c8a',
        label: 'Đề xuất thay đổi khả thi và cách ghép',
        points: 0.5,
        keywords: ['đầu', 'thân', 'ăng-ten', 'thanh', 'tấm', 'trang trí', 'không cản', 'bánh xe'],
        sampleDetail: 'Đề xuất 1 thay đổi khả thi ở đầu/thân (VD thêm thanh thẳng làm ăng-ten hoặc gắn tấm trang trí) và ghép chắc chắn không cản bánh xe.',
      },
      {
        id: 'c8b',
        label: 'Cách kiểm tra sau khi lắp',
        points: 0.5,
        keywords: ['đẩy nhẹ', 'di chuyển', 'chắc chắn', 'mối ghép', 'kiểm tra'],
        sampleDetail: 'Thử đẩy nhẹ mô hình trên mặt phẳng để kiểm tra khả năng di chuyển và độ chắc chắn của các mối ghép.',
      },
    ],
    modelAnswer:
      'Đề xuất thay đổi: Gắn thêm 1 thanh thẳng nhỏ ở phía trên đầu rô-bốt làm ăng-ten (hoặc gắn thêm tấm nhỏ trang trí ở thân) bằng vít ngắn – đai ốc thật chắc chắn, không làm vướng hay cản trở bánh xe.\n' +
      'Cách kiểm tra: Đặt mô hình lên mặt bàn phẳng, đẩy nhẹ để kiểm tra bốn bánh xe lăn đều, di chuyển tốt và kiểm tra lại độ chắc chắn của mọi mối ghép.',
    step2Hint: 'Đề xuất một cải tiến gọn nhẹ không gây vướng bánh xe, kèm bước chạy thử và kiểm tra mối ghép.',
  }),
  mkCnEssay({
    id: 'cn_b9_m103_c9',
    lessonId: L,
    examId: 'cn_b9_m103',
    prompt:
      'Một bạn định gõ tua-vít vào vòng hãm để lắp nhanh và để nhiều vòng hãm nhỏ lăn tự do trên mặt bàn. Em hãy nêu cách xử lí phù hợp cho từng việc và nêu lí do.',
    points: 1,
    criteria: [
      {
        id: 'c9a',
        label: 'Xử lí việc gõ tua-vít vào vòng hãm và lí do',
        points: 0.5,
        keywords: ['không', 'gõ', 'đúng hướng dẫn', 'giáo viên', 'trượt', 'hỏng', 'thương tích'],
        sampleDetail: 'Không dùng tua-vít gõ vào vòng hãm mà lắp bằng tay đúng hướng dẫn hoặc nhờ giáo viên (0,25 đ) để tránh trượt dụng cụ, hỏng chi tiết và gây thương tích (0,25 đ).',
      },
      {
        id: 'c9b',
        label: 'Xử lí vòng hãm lăn tự do trên bàn và lí do',
        points: 0.5,
        keywords: ['khay', 'hộp', 'ổn định', 'lăn rơi', 'thất lạc', 'vướng chân'],
        sampleDetail: 'Thu gọn vòng hãm đặt vào khay hoặc ngăn hộp ổn định (0,25 đ) để tránh lăn rơi mất hoặc rơi xuống sàn gây vướng chân (0,25 đ).',
      },
    ],
    modelAnswer:
      '1. Với việc gõ tua-vít vào vòng hãm: Nhắc bạn không dùng tua-vít để gõ mà lắp vòng hãm đúng hướng dẫn (hoặc nhờ giáo viên hỗ trợ nếu quá chặt) để tránh trượt tay gây thương tích và làm hỏng chi tiết.\n' +
      '2. Với các vòng hãm lăn tự do trên bàn: Đặt ngay vào khay hoặc ngăn hộp đựng ổn định để tránh vòng hãm lăn rơi thất lạc và gây vướng chân dưới sàn.',
    step2Hint: 'Mỗi việc nêu giải pháp an toàn cụ thể và giải thích tác hại tránh được.',
  }),

  // =========================================================================
  // ĐỀ SỐ 4 — ĐỀ ÔN TẬP SỐ 1 (cn_b9_de01 — 8 câu — 10,0 điểm)
  // =========================================================================
  mkCnMc({
    id: 'cn_b9_de01_c1',
    lessonId: L,
    examId: 'cn_b9_de01',
    points: 1,
    imageUrl: IMG_CN_B9,
    imageCaption: 'Minh hoạ lắp ghép mô hình rô-bốt từ bộ lắp ghép kĩ thuật (Bài 9 – Công nghệ 4 KNTT).',
    prompt: 'Mô hình rô-bốt trong Bài 9 (SGK Công nghệ 4 – Kết nối tri thức) gồm những bộ phận chính nào?',
    options: [
      'Đầu rô-bốt, thân rô-bốt và chân rô-bốt',
      'Chân đế, thanh đòn và ghế ngồi',
      'Mái nhà, tường gạch và cửa sổ',
      'Cánh quạt, trụ đứng và dây kéo',
    ],
    correct: 'a',
    explanation: 'Mô hình rô-bốt trong Bài 9 gồm 3 bộ phận chính: đầu rô-bốt, thân rô-bốt và chân rô-bốt.',
  }),
  mkCnMc({
    id: 'cn_b9_de01_c2',
    lessonId: L,
    examId: 'cn_b9_de01',
    points: 1,
    prompt: 'Quy trình lắp ghép mô hình rô-bốt theo hướng dẫn trong SGK gồm mấy bước?',
    options: ['2 bước', '3 bước', '4 bước', '5 bước'],
    correct: 'c',
    explanation: 'Quy trình gồm 4 bước: Bước 1 lắp đầu → Bước 2 lắp thân → Bước 3 lắp chân → Bước 4 hoàn thiện mô hình.',
  }),
  mkCnMc({
    id: 'cn_b9_de01_c3',
    lessonId: L,
    examId: 'cn_b9_de01',
    points: 1,
    prompt: 'Để lắp chân rô-bốt (Bước 3), em cần chọn bao nhiêu bánh xe và bao nhiêu vòng hãm?',
    options: [
      '2 bánh xe và 4 vòng hãm',
      '4 bánh xe và 8 vòng hãm',
      '4 bánh xe và 2 vòng hãm',
      '2 bánh xe và 8 vòng hãm',
    ],
    correct: 'b',
    explanation: 'Bước 3 lắp chân rô-bốt sử dụng 4 bánh xe, 2 trục thẳng dài, 1 tấm nhỏ và 8 vòng hãm.',
  }),
  mkCnMc({
    id: 'cn_b9_de01_c4',
    lessonId: L,
    examId: 'cn_b9_de01',
    difficulty: 'van_dung',
    points: 1,
    prompt: 'Yêu cầu nào sau đây cần có để mô hình rô-bốt hoàn thiện đạt yêu cầu của bài học?',
    options: [
      'Các bộ phận được dán keo kín nên bánh xe đứng im',
      'Không cần gắn đầu rô-bốt vào thân rô-bốt',
      'Bỏ bớt toàn bộ vòng hãm ở chân rô-bốt',
      'Đủ các bộ phận, mối ghép chắc chắn và chân rô-bốt chuyển động được',
    ],
    correct: 'd',
    explanation: 'Mô hình rô-bốt đạt chuẩn phải đủ 3 bộ phận chính, mối ghép chắc chắn và chân rô-bốt chuyển động được.',
  }),
  mkCnTf({
    id: 'cn_b9_de01_c5',
    lessonId: L,
    examId: 'cn_b9_de01',
    points: 2,
    prompt: 'Chọn Đúng hoặc Sai cho mỗi nhận định sau về mô hình rô-bốt:',
    statements: [
      {
        label: 'a',
        text: 'Ở Bước 1, hai bánh đai được dùng để lắp lên phần đầu của mô hình rô-bốt.',
        isTrue: true,
        explanation: 'Đúng. Bước 1 lắp đầu rô-bốt sử dụng 2 bánh đai.',
      },
      {
        label: 'b',
        text: 'Khi lắp thân rô-bốt (Bước 2), ta chỉ cần dùng 1 bộ vít ngắn là đủ chắc chắn.',
        isTrue: false,
        explanation: 'Sai. Bước 2 lắp thân rô-bốt cần dùng tới 10 bộ vít ngắn và đai ốc.',
      },
      {
        label: 'c',
        text: 'Ở Bước 3 (chân rô-bốt), hai trục thẳng dài giúp gắn bốn bánh xe để rô-bốt lăn được.',
        isTrue: true,
        explanation: 'Đúng. Hai trục thẳng dài xuyên qua tấm nhỏ để gắn 4 bánh xe (mỗi trục 2 bánh).',
      },
      {
        label: 'd',
        text: 'Sau khi hoàn thiện rô-bốt (Bước 4), không cần kiểm tra lại các mối ghép và bánh xe.',
        isTrue: false,
        explanation: 'Sai. Sau khi hoàn thiện luôn cần kiểm tra độ chắc chắn mối ghép và chạy thử bánh xe.',
      },
    ],
  }),
  mkCnEssay({
    id: 'cn_b9_de01_c6',
    lessonId: L,
    examId: 'cn_b9_de01',
    prompt:
      'Khi lắp mô hình rô-bốt: Bước 1 cần 3 bộ vít ngắn, Bước 2 cần 10 bộ vít ngắn, Bước 4 cần 4 bộ vít ngắn. Hỏi để lắp hoàn chỉnh mô hình rô-bốt em cần chuẩn bị tất cả bao nhiêu bộ vít ngắn? Ngoài ra ở Bước 1 còn cần thêm mấy bộ vít dài?',
    points: 1,
    criteria: [
      {
        id: 'c6a',
        label: 'Tính đúng tổng số bộ vít ngắn',
        points: 0.5,
        keywords: ['17', '3', '10', '4', 'vít ngắn'],
        sampleDetail: 'Tổng số bộ vít ngắn cần chuẩn bị: 3 + 10 + 4 = 17 bộ vít ngắn.',
      },
      {
        id: 'c6b',
        label: 'Nêu đúng số bộ vít dài ở Bước 1',
        points: 0.5,
        keywords: ['2', 'vít dài'],
        sampleDetail: 'Ở Bước 1 cần thêm 2 bộ vít dài.',
      },
    ],
    modelAnswer:
      'Để lắp hoàn chỉnh mô hình rô-bốt cần chuẩn bị tất cả 17 bộ vít ngắn (3 + 10 + 4 = 17 bộ). Ngoài ra, ở Bước 1 còn cần thêm 2 bộ vít dài.',
    step2Hint: 'Cộng số bộ vít ngắn của Bước 1, Bước 2 và Bước 4; nhớ số bộ vít dài dùng khi lắp đầu rô-bốt ở Bước 1.',
  }),
  mkCnEssay({
    id: 'cn_b9_de01_c7',
    lessonId: L,
    examId: 'cn_b9_de01',
    difficulty: 'nang_cao',
    prompt:
      'Khi em đẩy thử mô hình rô-bốt trên mặt bàn, một bánh xe bị trượt ra khỏi trục và không lăn đều cùng các bánh còn lại. Theo em, nguyên nhân do đâu? Em sẽ khắc phục lỗi này như thế nào?',
    points: 1.5,
    criteria: [
      {
        id: 'c7a',
        label: 'Chỉ đúng nguyên nhân',
        points: 0.75,
        keywords: ['vòng hãm', 'lỏng', 'thiếu', 'chưa sát', 'trục'],
        sampleDetail: 'Do vòng hãm ở đầu trục bị lỏng, thiếu vòng hãm hoặc chưa đẩy sát để giữ bánh xe trên trục thẳng dài.',
      },
      {
        id: 'c7b',
        label: 'Nêu đúng cách khắc phục',
        points: 0.75,
        keywords: ['8 vòng hãm', 'gắn lại', 'bánh xe', 'vừa phải', 'quay'],
        sampleDetail: 'Kiểm tra đủ 8 vòng hãm, gắn lại bánh xe thẳng hàng, lắp vòng hãm sát vừa phải để bánh xe vừa không tuột vừa quay trơn đều.',
      },
    ],
    modelAnswer:
      'Nguyên nhân: Do vòng hãm ở đầu trục bị lỏng, thiếu vòng hãm hoặc lắp chưa sát để giữ bánh xe.\n' +
      'Cách khắc phục: Em kiểm tra đủ 8 vòng hãm ở phần chân, gắn lại bánh xe vào trục thẳng dài rồi đẩy vòng hãm cố định sát vừa phải sao cho bánh xe không tuột nhưng vẫn quay đều.',
    step2Hint: 'Liên hệ vai trò của 8 vòng hãm ở Bước 3 khi giữ 4 bánh xe trên 2 trục thẳng dài.',
  }),
  mkCnEssay({
    id: 'cn_b9_de01_c8',
    lessonId: L,
    examId: 'cn_b9_de01',
    difficulty: 'nang_cao',
    prompt:
      'Ngoài mô hình rô-bốt trong bài học, hãy nêu 2 ứng dụng có ích của rô-bốt thông minh trong cuộc sống hiện đại mà em biết.',
    points: 1.5,
    criteria: [
      {
        id: 'c8a',
        label: 'Ứng dụng thứ nhất',
        points: 0.75,
        keywords: ['hút bụi', 'lau nhà', 'giao hàng', 'y tế', 'dọn dẹp'],
        sampleDetail: 'VD: Rô-bốt hút bụi/lau nhà giúp dọn dẹp nhà cửa sạch sẽ và tiết kiệm thời gian cho gia đình.',
      },
      {
        id: 'c8b',
        label: 'Ứng dụng thứ hai khác ứng dụng 1',
        points: 0.75,
        keywords: ['nhà máy', 'lắp ráp', 'học tập', 'chăm sóc', 'y tế', 'giao hàng', 'thuốc'],
        sampleDetail: 'VD: Rô-bốt hỗ trợ y tế/giao hàng tự động hoặc rô-bốt lắp ráp trong nhà máy giúp giảm vất vả cho con người.',
      },
    ],
    modelAnswer:
      '1. Rô-bốt hút bụi giúp dọn dẹp nhà cửa sạch sẽ và tiết kiệm thời gian cho gia đình.\n' +
      '2. Rô-bốt hỗ trợ y tế và giao hàng tự động giúp mang thuốc, hàng hoá nhanh chóng và giảm vất vả cho con người.',
    step2Hint: 'Kể 2 loại rô-bốt quen thuộc trong gia đình, bệnh viện, nhà máy hoặc giáo dục kèm lợi ích cụ thể.',
  }),

  // =========================================================================
  // ĐỀ SỐ 5 — ĐỀ ÔN TẬP SỐ 2 (cn_b9_de02 — 8 câu — 10,0 điểm)
  // =========================================================================
  mkCnMc({
    id: 'cn_b9_de02_c1',
    lessonId: L,
    examId: 'cn_b9_de02',
    points: 1,
    imageUrl: IMG_CN_B9,
    imageCaption: 'Minh hoạ mô hình rô-bốt lắp ghép kĩ thuật (Bài 9 – Công nghệ 4 KNTT).',
    prompt: 'Trong quy trình 4 bước lắp ghép mô hình rô-bốt, Bước 2 là gì?',
    options: [
      'Lắp đầu rô-bốt',
      'Lắp chân rô-bốt',
      'Lắp thân rô-bốt',
      'Hoàn thiện mô hình',
    ],
    correct: 'c',
    explanation: 'Bước 2 trong quy trình 4 bước là Lắp thân rô-bốt.',
  }),
  mkCnMc({
    id: 'cn_b9_de02_c2',
    lessonId: L,
    examId: 'cn_b9_de02',
    points: 1,
    prompt: 'Bộ phận thân rô-bốt (Bước 2) sử dụng tấm nào lớn nhất trong bộ lắp ghép mô hình kĩ thuật?',
    options: ['Tấm lớn', 'Tấm 2 lỗ', 'Tấm 3 lỗ', 'Tấm nhỏ'],
    correct: 'a',
    explanation: 'Thân rô-bốt sử dụng 1 tấm lớn cùng 4 thanh chữ U dài, 2 thanh chữ L dài và 1 tấm 2 lỗ.',
  }),
  mkCnMc({
    id: 'cn_b9_de02_c3',
    lessonId: L,
    examId: 'cn_b9_de02',
    points: 1,
    prompt: 'Ở Bước 4 (Hoàn thiện mô hình), em dùng bao nhiêu bộ vít ngắn và đai ốc để ghép các bộ phận lại với nhau?',
    options: [
      '2 bộ vít ngắn và đai ốc',
      '10 bộ vít ngắn và đai ốc',
      '17 bộ vít ngắn và đai ốc',
      '4 bộ vít ngắn và đai ốc',
    ],
    correct: 'd',
    explanation: 'Bước 4 cần 4 bộ vít ngắn và đai ốc để ghép đầu, thân và chân rô-bốt.',
  }),
  mkCnMc({
    id: 'cn_b9_de02_c4',
    lessonId: L,
    examId: 'cn_b9_de02',
    difficulty: 'van_dung',
    points: 1,
    prompt:
      'Hãy sắp xếp các việc sau theo đúng trình tự lắp ghép mô hình rô-bốt: (1) Lắp chân rô-bốt; (2) Hoàn thiện mô hình; (3) Lắp đầu rô-bốt; (4) Lắp thân rô-bốt.',
    options: [
      '(3) → (1) → (4) → (2)',
      '(3) → (4) → (1) → (2)',
      '(4) → (3) → (1) → (2)',
      '(1) → (4) → (3) → (2)',
    ],
    correct: 'b',
    explanation: 'Trình tự chuẩn: (3) Lắp đầu → (4) Lắp thân → (1) Lắp chân → (2) Hoàn thiện mô hình.',
  }),
  mkCnTf({
    id: 'cn_b9_de02_c5',
    lessonId: L,
    examId: 'cn_b9_de02',
    points: 2,
    prompt: 'Chọn Đúng hoặc Sai cho mỗi nhận định sau:',
    statements: [
      {
        label: 'a',
        text: 'Ở Bước 3 (lắp chân rô-bốt), em dùng 2 trục thẳng dài và 1 tấm nhỏ.',
        isTrue: true,
        explanation: 'Đúng. Bước 3 dùng 4 bánh xe, 2 trục thẳng dài, 1 tấm nhỏ và 8 vòng hãm.',
      },
      {
        label: 'b',
        text: 'Ta có thể dùng hai dụng cụ là cờ-lê và tua-vít để lắp các bộ vít của mô hình rô-bốt.',
        isTrue: true,
        explanation: 'Đúng. Cờ-lê dùng giữ đai ốc, tua-vít dùng vặn vít khi lắp ghép.',
      },
      {
        label: 'c',
        text: 'Khi vặn vòng hãm chặt cứng vào hai bên bánh xe thì bánh xe sẽ càng quay nhanh hơn.',
        isTrue: false,
        explanation: 'Sai. Ép vòng hãm quá sát chặt vào bánh xe sẽ tạo ma sát làm kẹt bánh xe.',
      },
      {
        label: 'd',
        text: 'Nếu quên lắp các thanh chữ U dài thì thân rô-bốt vẫn có đủ chi tiết theo đúng mẫu SGK.',
        isTrue: false,
        explanation: 'Sai. Thân rô-bốt theo mẫu SGK cần 4 thanh chữ U dài.',
      },
    ],
  }),
  mkCnMatch({
    id: 'cn_b9_de02_c6',
    lessonId: L,
    examId: 'cn_b9_de02',
    difficulty: 'van_dung',
    prompt: 'Hãy nối mỗi bước lắp ghép ở cột A với nhóm chi tiết chính ở cột B:',
    points: 1,
    leftColumnTitle: 'Cột A – Bước lắp ghép',
    rightColumnTitle: 'Cột B – Chi tiết sử dụng',
    pairs: [
      {
        id: '1',
        leftText: 'Bước 1: Lắp đầu rô-bốt',
        rightText: '1 thanh chữ U dài, 1 tấm 3 lỗ, 2 bánh đai, 3 thanh 5 lỗ',
      },
      {
        id: '2',
        leftText: 'Bước 2: Lắp thân rô-bốt',
        rightText: '1 tấm lớn, 4 thanh chữ U dài, 2 thanh chữ L dài, 1 tấm 2 lỗ',
      },
      {
        id: '3',
        leftText: 'Bước 3: Lắp chân rô-bốt',
        rightText: '4 bánh xe, 2 trục thẳng dài, 1 tấm nhỏ, 8 vòng hãm',
      },
      {
        id: '4',
        leftText: 'Bước 4: Hoàn thiện mô hình',
        rightText: '4 bộ vít ngắn và đai ốc để ghép các bộ phận',
      },
    ],
    rightOrder: ['4', '3', '1', '2'],
  }),
  mkCnEssay({
    id: 'cn_b9_de02_c7',
    lessonId: L,
    examId: 'cn_b9_de02',
    difficulty: 'nang_cao',
    prompt:
      'Em hãy viết 3 tiêu chí đánh giá mô hình rô-bốt sau khi lắp ghép xong để cả lớp cùng nhận xét sản phẩm của nhóm em.',
    points: 1.5,
    criteria: [
      {
        id: 'c7a',
        label: 'Tiêu chí 1: Đủ các bộ phận',
        points: 0.5,
        keywords: ['đủ', 'bộ phận', 'đầu', 'thân', 'chân'],
        sampleDetail: 'Đủ các bộ phận chính: đầu, thân và chân rô-bốt.',
      },
      {
        id: 'c7b',
        label: 'Tiêu chí 2: Mối ghép chắc chắn',
        points: 0.5,
        keywords: ['mối ghép', 'đúng vị trí', 'chắc chắn'],
        sampleDetail: 'Các mối ghép đúng vị trí và chắc chắn.',
      },
      {
        id: 'c7c',
        label: 'Tiêu chí 3: Chuyển động tốt',
        points: 0.5,
        keywords: ['chuyển động', 'bánh xe', 'lăn đều', 'không tuột'],
        sampleDetail: 'Chân rô-bốt chuyển động được, 4 bánh xe lăn đều trên mặt phẳng, không tuột.',
      },
    ],
    modelAnswer:
      '1. Đủ các bộ phận chính: đầu, thân và chân rô-bốt.\n' +
      '2. Các mối ghép đúng vị trí và chắc chắn.\n' +
      '3. Chân rô-bốt chuyển động được, 4 bánh xe lăn đều trên mặt phẳng và không bị tuột.',
    step2Hint: 'Nhớ 3 tiêu chí chuẩn SGK Bài 9: đầy đủ bộ phận, mối ghép chắc chắn, khả năng chuyển động.',
  }),
  mkCnEssay({
    id: 'cn_b9_de02_c8',
    lessonId: L,
    examId: 'cn_b9_de02',
    difficulty: 'nang_cao',
    prompt:
      'SGK gợi ý em dùng ít nhất 10 chi tiết trong bộ lắp ghép kĩ thuật để sáng tạo một mô hình riêng. Em sẽ chọn làm mô hình gì? Hãy nêu tên 3 nhóm chi tiết em dùng và 1 điểm thú vị của mô hình đó.',
    points: 1.5,
    criteria: [
      {
        id: 'c8a',
        label: 'Tên mô hình sáng tạo cụ thể',
        points: 0.5,
        keywords: ['xe', 'ghế', 'cổng', 'rô-bốt', 'mô hình'],
        sampleDetail: 'Nêu tên mô hình sáng tạo cụ thể (VD: xe chở hàng nhỏ, chiếc ghế, cổng trường, rô-bốt có tay cầm…).',
      },
      {
        id: 'c8b',
        label: 'Kể đúng các nhóm chi tiết sử dụng',
        points: 0.5,
        keywords: ['hình tấm', 'hình thanh', 'chuyển động', 'kết nối'],
        sampleDetail: 'Kể đúng 3 nhóm chi tiết (trong 4 nhóm: hình tấm, hình thanh, chuyển động, kết nối).',
      },
      {
        id: 'c8c',
        label: 'Mô tả 1 điểm thú vị / lợi ích',
        points: 0.5,
        keywords: ['lăn', 'đứng vững', 'chở', 'thú vị', 'đẹp'],
        sampleDetail: 'Mô tả rõ 1 điểm thú vị (VD: xe có thể lăn nhanh và chở vật nhẹ trên bàn).',
      },
    ],
    modelAnswer:
      'Em chọn lắp mô hình xe chở hàng nhỏ. Em dùng 3 nhóm chi tiết: nhóm chi tiết hình tấm (làm thùng xe), nhóm chi tiết chuyển động (4 bánh xe) và nhóm chi tiết kết nối (2 trục thẳng dài, vòng hãm, vít ngắn và đai ốc). Điểm thú vị là xe có thể lăn nhanh và chở được vật nhẹ trên bàn.',
    step2Hint: 'Trả lời đủ 3 phần: tên mô hình, 3 nhóm chi tiết sử dụng và 1 điểm thú vị.',
  }),

  // =========================================================================
  // ĐỀ SỐ 6 — ĐỀ ÔN TẬP SỐ 3 (cn_b9_de03 — 8 câu — 10,0 điểm)
  // =========================================================================
  mkCnMc({
    id: 'cn_b9_de03_c1',
    lessonId: L,
    examId: 'cn_b9_de03',
    points: 1,
    imageUrl: IMG_CN_B9,
    imageCaption: 'Minh hoạ lắp ghép mô hình rô-bốt (Bài 9 – Công nghệ 4 KNTT).',
    prompt: 'Ở Bước 3 (Lắp chân rô-bốt), em cần dùng mấy trục thẳng dài để gắn 4 bánh xe?',
    options: [
      '1 trục thẳng dài',
      '2 trục thẳng dài',
      '3 trục thẳng dài',
      '4 trục thẳng dài',
    ],
    correct: 'b',
    explanation: 'Cần 2 trục thẳng dài để gắn 4 bánh xe (mỗi trục gắn 2 bánh ở hai đầu).',
  }),
  mkCnMc({
    id: 'cn_b9_de03_c2',
    lessonId: L,
    examId: 'cn_b9_de03',
    points: 1,
    prompt: 'Bộ phận đầu rô-bốt (Bước 1) sử dụng những chi tiết nào sau đây?',
    options: [
      '4 bánh xe và 8 vòng hãm',
      '1 tấm lớn và 1 tấm 2 lỗ',
      '2 trục thẳng dài và 1 tấm nhỏ',
      '1 thanh chữ U dài, 1 tấm 3 lỗ, 2 bánh đai và 3 thanh thẳng 5 lỗ',
    ],
    correct: 'd',
    explanation: 'Đầu rô-bốt (Bước 1) dùng 1 thanh chữ U dài, 1 tấm 3 lỗ, 2 bánh đai và 3 thanh thẳng 5 lỗ (cùng 3 bộ vít ngắn, 2 bộ vít dài).',
  }),
  mkCnMc({
    id: 'cn_b9_de03_c3',
    lessonId: L,
    examId: 'cn_b9_de03',
    points: 1,
    prompt: 'Ở Bước 2 (Lắp thân rô-bốt), cần dùng bao nhiêu bộ vít ngắn và đai ốc?',
    options: ['3 bộ', '4 bộ', '10 bộ', '17 bộ'],
    correct: 'c',
    explanation: 'Bước 2 lắp thân rô-bốt cần 10 bộ vít ngắn và đai ốc.',
  }),
  mkCnMc({
    id: 'cn_b9_de03_c4',
    lessonId: L,
    examId: 'cn_b9_de03',
    difficulty: 'van_dung',
    points: 1,
    prompt: 'Tại sao trước khi bắt tay vào lắp ghép mô hình rô-bốt, em nên chọn sẵn đầy đủ chi tiết và dụng cụ theo đúng số lượng hướng dẫn?',
    options: [
      'Để lắp nhanh, đúng mẫu, không bị nhầm lẫn hay thiếu chi tiết giữa chừng',
      'Để không cần dùng tới cờ-lê và tua-vít',
      'Để trộn lẫn tất cả ốc vít của các nhóm khác vào nhau',
      'Để giảm bớt bước kiểm tra cuối giờ',
    ],
    correct: 'a',
    explanation: 'Chuẩn bị đủ chi tiết và dụng cụ ngay từ đầu giúp lắp đúng mẫu, tiết kiệm thời gian và tránh thiếu sót.',
  }),
  mkCnTf({
    id: 'cn_b9_de03_c5',
    lessonId: L,
    examId: 'cn_b9_de03',
    points: 2,
    prompt: 'Chọn Đúng hoặc Sai cho mỗi nhận định sau:',
    statements: [
      {
        label: 'a',
        text: 'Ở Bước 1 (đầu rô-bốt), em cần dùng cả 3 bộ vít ngắn và 2 bộ vít dài cùng đai ốc.',
        isTrue: true,
        explanation: 'Đúng. Bước 1 cần 3 bộ vít ngắn và 2 bộ vít dài kèm đai ốc.',
      },
      {
        label: 'b',
        text: 'Mô hình rô-bốt có 4 bánh xe nhưng được lắp vào phần đầu rô-bốt.',
        isTrue: false,
        explanation: 'Sai. 4 bánh xe được lắp vào phần chân rô-bốt (Bước 3).',
      },
      {
        label: 'c',
        text: 'Khi tháo mô hình sau giờ học, em nên kiểm đếm lại chi tiết và cất vào đúng ngăn hộp.',
        isTrue: true,
        explanation: 'Đúng. Kiểm đếm và cất đúng ngăn giúp bảo quản đầy đủ chi tiết cho buổi thực hành sau.',
      },
      {
        label: 'd',
        text: 'Hai chiếc bánh đai (ròng rọc) ở đầu rô-bốt bắt buộc phải thay bằng hộp đựng ốc vít.',
        isTrue: false,
        explanation: 'Sai. Hộp đựng ốc vít dùng để chứa chi tiết, không phải chi tiết lắp lên đầu rô-bốt.',
      },
    ],
  }),
  mkCnFill({
    id: 'cn_b9_de03_c6',
    lessonId: L,
    examId: 'cn_b9_de03',
    points: 1,
    prompt:
      'Điền số thích hợp (1 / 2 / 4 / 8) vào chỗ trống trong hai câu sau:\n' +
      'a) Để lắp chân rô-bốt (Bước 3), em cần …… bánh xe, …… trục thẳng dài và …… vòng hãm.\n' +
      'b) Để lắp thân rô-bốt (Bước 2), em cần …… tấm lớn và …… tấm 2 lỗ.',
    expression: 'Các số gợi ý: 1 | 2 | 4 | 8',
    steps: [
      { id: 's1', label: 'a) Số bánh xe', placeholder: 'Nhập số...', acceptedAnswers: ['4'] },
      { id: 's2', label: 'a) Số trục thẳng dài', placeholder: 'Nhập số...', acceptedAnswers: ['2'] },
      { id: 's3', label: 'a) Số vòng hãm', placeholder: 'Nhập số...', acceptedAnswers: ['8'] },
      { id: 's4', label: 'b) Số tấm lớn', placeholder: 'Nhập số...', acceptedAnswers: ['1'] },
      { id: 's5', label: 'b) Số tấm 2 lỗ', placeholder: 'Nhập số...', acceptedAnswers: ['1'] },
    ],
    step2Hint: 'Nhớ định mức Bước 3 (4 bánh xe, 2 trục thẳng dài, 8 vòng hãm) và Bước 2 (1 tấm lớn, 1 tấm 2 lỗ).',
    answerSummary: 'a) 4; 2; 8. b) 1; 1.',
  }),
  mkCnEssay({
    id: 'cn_b9_de03_c7',
    lessonId: L,
    examId: 'cn_b9_de03',
    difficulty: 'nang_cao',
    prompt:
      'Nhóm em gồm 2 bạn thực hành lắp ghép mô hình rô-bốt. Em hãy phân công nhiệm vụ cụ thể cho từng bạn để hoàn thành đủ 4 bước nhanh chóng và gọn gàng.',
    points: 1.5,
    criteria: [
      {
        id: 'c7a',
        label: 'Phân công rõ cho Bạn 1',
        points: 0.5,
        keywords: ['bạn 1', 'bước 1', 'đầu', 'chân', 'chuẩn bị'],
        sampleDetail: 'Bạn 1: Chuẩn bị chi tiết, lắp đầu rô-bốt (Bước 1) và chân rô-bốt (Bước 3).',
      },
      {
        id: 'c7b',
        label: 'Phân công rõ cho Bạn 2',
        points: 0.5,
        keywords: ['bạn 2', 'bước 2', 'thân'],
        sampleDetail: 'Bạn 2: Lắp thân rô-bốt (Bước 2).',
      },
      {
        id: 'c7c',
        label: 'Phối hợp Bước 4 và thu dọn',
        points: 0.5,
        keywords: ['bước 4', 'ghép', 'kiểm tra', 'bánh xe', 'thu dọn', 'cất gọn'],
        sampleDetail: 'Cả hai cùng ghép các bộ phận (4 bộ vít ngắn), kiểm tra bánh xe lăn đều và cất gọn chi tiết cuối giờ.',
      },
    ],
    modelAnswer:
      'Bạn 1: Chuẩn bị chi tiết, lắp đầu rô-bốt (Bước 1) và chân rô-bốt (Bước 3).\n' +
      'Bạn 2: Lắp thân rô-bốt (Bước 2).\n' +
      'Phối hợp chung: Cả hai bạn cùng ghép nối các bộ phận bằng 4 bộ vít ngắn (Bước 4), kiểm tra rô-bốt đứng vững – bánh xe lăn đều và tháo cất gọn gàng cuối giờ.',
    step2Hint: 'Chia đều các bước song song cho Bạn 1 và Bạn 2, rồi nêu việc phối hợp Bước 4 và thu dọn.',
  }),
  mkCnEssay({
    id: 'cn_b9_de03_c8',
    lessonId: L,
    examId: 'cn_b9_de03',
    difficulty: 'nang_cao',
    prompt:
      'Em đã học lắp cả mô hình bập bênh (Bài 8) và mô hình rô-bốt (Bài 9). Hãy nêu 1 điểm giống nhau và 1 điểm khác nhau giữa hai mô hình này về cách hoạt động hoặc bộ phận chính.',
    points: 1.5,
    criteria: [
      {
        id: 'c8a',
        label: 'Nêu đúng 1 điểm giống nhau',
        points: 0.75,
        keywords: ['giống', 'bộ lắp ghép', 'cờ-lê', 'tua-vít', 'trục', 'vòng hãm', 'vít'],
        sampleDetail: 'Đều lắp từ bộ lắp ghép mô hình kĩ thuật bằng cờ-lê và tua-vít, có dùng trục và vòng hãm để giữ bộ phận chuyển động.',
      },
      {
        id: 'c8b',
        label: 'Nêu đúng 1 điểm khác nhau',
        points: 0.75,
        keywords: ['khác', 'bập bênh', 'rô-bốt', 'lên xuống', 'bánh xe', '3 bước', '4 bước'],
        sampleDetail: 'Bập bênh gồm 3 bước với thanh đòn quay lên xuống quanh 1 trục cố định; còn rô-bốt gồm 4 bước với 4 bánh xe lăn di chuyển trên mặt phẳng.',
      },
    ],
    modelAnswer:
      'Điểm giống nhau: Đều lắp từ bộ lắp ghép mô hình kĩ thuật bằng cờ-lê và tua-vít, sử dụng vít ngắn – đai ốc và có bộ phận chuyển động bằng trục và vòng hãm.\n' +
      'Điểm khác nhau: Mô hình bập bênh gồm 3 bước với thanh đòn quay lên xuống quanh 1 trục cố định; còn mô hình rô-bốt gồm 4 bước, có 4 bánh xe lăn di chuyển trên mặt phẳng.',
    step2Hint: 'So sánh điểm chung (dụng cụ, trục – vòng hãm) và điểm khác biệt (kiểu chuyển động, số bước, bánh xe).',
  }),
];
