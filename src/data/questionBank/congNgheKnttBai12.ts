import { Question } from '../../types/curriculum';
import {
  CN_B12_LESSON_ID,
  IMG_CN_B12,
  SVG_CN_B12_C1_101,
  SVG_CN_B12_C1_102,
  SVG_CN_B12_C1_103,
  SVG_CN_B12_C7_101,
  SVG_CN_B12_C7_102,
  SVG_CN_B12_C7_103,
  SVG_CN_B12_C8_101,
  SVG_CN_B12_C8_102,
  SVG_CN_B12_C8_103,
  mkCnEssay,
  mkCnFill,
  mkCnMatch,
  mkCnMc,
  mkCnTf,
} from './congNgheKnttHelpers';

const L = CN_B12_LESSON_ID;

/**
 * Ngân hàng câu hỏi Bài 12: Làm chuồn chuồn thăng bằng (SGK Công nghệ 4 KNTT, tr. 56–60)
 * Gồm đầy đủ 6 bộ đề (60 câu hỏi, mỗi đề đúng 10,0 điểm):
 * - cn_b12_m101 (Đề số 1 - Mã đề 101, 40 phút, 12 câu)
 * - cn_b12_m102 (Đề số 2 - Mã đề 102, 40 phút, 12 câu)
 * - cn_b12_m103 (Đề số 3 - Mã đề 103, 40 phút, 12 câu)
 * - cn_b12_de01 (Đề số 4 - Đề ôn tập số 1, 30 phút, 8 câu)
 * - cn_b12_de02 (Đề số 5 - Đề ôn tập số 2, 30 phút, 8 câu)
 * - cn_b12_de03 (Đề số 6 - Đề ôn tập số 3, 30 phút, 8 câu)
 */
export const CONG_NGHE_KNTT_BAI12_QUESTIONS: Question[] = [
  // =========================================================================
  // ĐỀ SỐ 1 — MÃ ĐỀ 101 (cn_b12_m101 — 12 câu — 10,0 điểm)
  // =========================================================================
  mkCnMatch({
    id: 'cn_b12_m101_c1',
    lessonId: L,
    examId: 'cn_b12_m101',
    prompt: 'Quan sát các hình (1–4), nối mỗi số với chữ cái chỉ tên bước hoặc thao tác tương ứng.',
    points: 2,
    leftColumnTitle: 'Số hình',
    rightColumnTitle: 'Tên bước / thao tác',
    imageUrl: SVG_CN_B12_C1_101,
    imageCaption: 'Hình 1–4: Các bước và thao tác làm chuồn chuồn thăng bằng (Mã đề 101).',
    pairs: [
      { id: '1', leftText: 'Hình 1', rightText: 'Trang trí cánh và thân' },
      { id: '2', leftText: 'Hình 2', rightText: 'Gắn thân với cánh' },
      { id: '3', leftText: 'Hình 3', rightText: 'Làm cánh' },
      { id: '4', leftText: 'Hình 4', rightText: 'Làm thân' },
    ],
    rightOrder: ['1', '3', '2', '4'],
  }),
  mkCnMc({
    id: 'cn_b12_m101_c2a',
    lessonId: L,
    examId: 'cn_b12_m101',
    prompt: 'Hai bộ phận chính của chuồn chuồn thăng bằng là gì?',
    options: ['Cánh và thân', 'Chân và bánh xe', 'Quai và thân đèn', 'Cánh và tay quay'],
    correct: 'a',
    explanation: 'Chuồn chuồn thăng bằng gồm hai bộ phận chính là cánh và thân (kèm đất nặn ở hai đầu cánh để cân bằng).',
  }),
  mkCnMc({
    id: 'cn_b12_m101_c2b',
    lessonId: L,
    examId: 'cn_b12_m101',
    prompt: 'Vật liệu nào được dùng để làm cánh và thân theo mẫu?',
    options: ['Đất nặn', 'Giấy bìa', 'Dây điện', 'Vải dày'],
    correct: 'b',
    explanation: 'Theo mẫu SGK, cánh và thân chuồn chuồn được làm từ giấy bìa cứng vừa phải.',
  }),
  mkCnMc({
    id: 'cn_b12_m101_c3a',
    lessonId: L,
    examId: 'cn_b12_m101',
    prompt: 'Bước nào được thực hiện sau khi làm thân, trước khi hoàn thiện?',
    options: [
      'Kiểm tra giá đỡ',
      'Chọn vật liệu mới',
      'Trang trí sản phẩm',
      'Thu gom dụng cụ',
    ],
    correct: 'c',
    explanation: 'Quy trình 4 bước: Làm cánh → Làm thân → Trang trí sản phẩm → Hoàn thiện sản phẩm.',
  }),
  mkCnMc({
    id: 'cn_b12_m101_c3b',
    lessonId: L,
    examId: 'cn_b12_m101',
    prompt: 'Sản phẩm nào đạt yêu cầu về độ chắc chắn?',
    options: [
      'Hai cánh có màu khác nhau',
      'Thân dài hơn mẫu',
      'Cánh có nhiều họa tiết',
      'Thân và cánh không bị rời',
    ],
    correct: 'd',
    explanation: 'Độ chắc chắn thể hiện ở việc thân và cánh gắn kết chặt, không bị bong rời khi cầm hoặc đặt thử.',
  }),
  mkCnMc({
    id: 'cn_b12_m101_c4a',
    lessonId: L,
    examId: 'cn_b12_m101',
    difficulty: 'van_dung',
    prompt: 'Khi vẽ cánh, Mai thấy một bên không theo kích thước mẫu. Mai nên làm gì trước khi cắt?',
    options: [
      'Đo và sửa nét vẽ',
      'Cắt ngay theo nét cũ',
      'Xé bìa bằng tay',
      'Gắn thân vào bìa',
    ],
    correct: 'a',
    explanation: 'Cần đo kiểm tra bằng thước và sửa lại nét vẽ trước khi cắt để hai cánh cân đối đúng kích thước mẫu.',
  }),
  mkCnMc({
    id: 'cn_b12_m101_c4b',
    lessonId: L,
    examId: 'cn_b12_m101',
    difficulty: 'van_dung',
    prompt: 'Mai mới làm xong phần cánh, chưa có thân chuồn chuồn. Nhận xét nào phù hợp?',
    options: [
      'Đã đạt mọi yêu cầu',
      'Chưa đủ các bộ phận',
      'Chỉ cần đổi màu cánh',
      'Không cần bổ sung gì',
    ],
    correct: 'b',
    explanation: 'Sản phẩm mới có cánh, thiếu phần thân nên chưa đạt yêu cầu đủ các bộ phận.',
  }),
  mkCnTf({
    id: 'cn_b12_m101_c5',
    lessonId: L,
    examId: 'cn_b12_m101',
    points: 1,
    statements: [
      {
        label: 'a',
        text: 'Thước kẻ giúp đo độ dài khi vẽ các bộ phận.',
        isTrue: true,
        explanation: 'Đúng. Thước kẻ dùng để đo kích thước và kẻ các đường thẳng chính xác trên tấm bìa.',
      },
      {
        label: 'b',
        text: 'Có thể gắn thân vào giữa phần cánh bằng dập ghim hoặc keo dán.',
        isTrue: true,
        explanation: 'Đúng. Ở Bước 4, ta gắn thân vào giữa hai cánh bằng dập ghim hoặc keo dán.',
      },
      {
        label: 'c',
        text: 'Chỉ cần có đủ các bộ phận, sản phẩm chắc chắn đạt mọi yêu cầu.',
        isTrue: false,
        explanation: 'Sai. Ngoài đủ bộ phận, sản phẩm còn cần gắn kết chắc chắn, trang trí đẹp và thăng bằng được.',
      },
      {
        label: 'd',
        text: 'Khi thử thăng bằng, có thể giữ đuôi bằng tay suốt thời gian quan sát rồi kết luận sản phẩm tự thăng bằng.',
        isTrue: false,
        explanation: 'Sai. Phải thả tay để chuồn chuồn tự đứng vững trên điểm tựa mới kết luận là thăng bằng được.',
      },
    ],
  }),
  mkCnEssay({
    id: 'cn_b12_m101_c6',
    lessonId: L,
    examId: 'cn_b12_m101',
    difficulty: 'van_dung',
    prompt:
      'Linh thấy cánh chuồn chuồn đã tô đẹp nhưng mối gắn thân với cánh bị bong. Trên bàn vẫn còn vài mảnh bìa sạch đủ để làm đồ thủ công khác.\n' +
      'a) Sản phẩm của Linh chưa đạt yêu cầu nào? Vì sao?\n' +
      'b) Linh nên xử lí các mảnh bìa sạch còn dư như thế nào? Vì sao?',
    points: 1,
    criteria: [
      {
        id: 'c6a',
        label: 'Chỉ ra yêu cầu chưa đạt và lí do',
        points: 0.5,
        keywords: ['chắc chắn', 'gắn kết', 'bong', 'thân', 'cánh'],
        sampleDetail: 'Chưa đạt yêu cầu gắn kết chắc chắn (0,25 đ) vì mối gắn thân với cánh bị bong (0,25 đ).',
      },
      {
        id: 'c6b',
        label: 'Cách xử lí mảnh bìa sạch còn dư và lí do',
        points: 0.5,
        keywords: ['giữ lại', 'cất', 'dùng lại', 'tiết kiệm', 'lãng phí'],
        sampleDetail: 'Giữ, cất gọn mảnh bìa sạch để làm sản phẩm khác (0,25 đ) nhằm tiết kiệm vật liệu, hạn chế lãng phí (0,25 đ).',
      },
    ],
    modelAnswer:
      'a) Sản phẩm của Linh chưa đạt yêu cầu gắn kết chắc chắn vì mối gắn giữa thân và cánh bị bong ra.\n' +
      'b) Linh nên giữ lại, cất gọn các mảnh bìa sạch để tận dụng làm sản phẩm thủ công khác nhằm tiết kiệm vật liệu và hạn chế lãng phí.',
    step2Hint: 'Trả lời đủ 2 ý: tiêu chí chưa đạt + lí do ở ý a; cách giữ tái sử dụng mảnh bìa sạch + lí do ở ý b.',
  }),
  mkCnEssay({
    id: 'cn_b12_m101_c7',
    lessonId: L,
    examId: 'cn_b12_m101',
    difficulty: 'nang_cao',
    imageUrl: SVG_CN_B12_C7_101,
    imageCaption: 'Hình A và Hình B nhìn từ trên xuống: so sánh vị trí đặt đất nặn trên hai cánh chuồn chuồn.',
    prompt:
      'Quan sát Hình A và Hình B nhìn từ trên xuống (các chấm tròn biểu thị phần đất nặn có khối lượng bằng nhau). Hãy chọn hình bố trí đất nặn chưa đúng, nêu lỗi sai, cách sửa và tác dụng của việc sửa đó.',
    points: 1,
    criteria: [
      {
        id: 'c7a',
        label: 'Chọn đúng hình sai và nêu rõ lỗi bố trí',
        points: 0.5,
        keywords: ['hình a', 'một bên', 'đầu cánh', 'không đúng vị trí'],
        sampleDetail: 'Hình A bố trí chưa đúng (0,25 đ): hai phần đất nặn cùng nằm về một bên cánh, không đặt cân đối ở hai đầu cánh (0,25 đ).',
      },
      {
        id: 'c7b',
        label: 'Nêu cách sửa và tác dụng',
        points: 0.5,
        keywords: ['chuyển', 'đầu cánh', 'cân chỉnh', 'thăng bằng', 'cân bằng'],
        sampleDetail: 'Chuyển phần đất nặn nằm phía trong sang đầu cánh còn thiếu, cân chỉnh rồi thử lại (0,25 đ) giúp chuồn chuồn dễ cân bằng, tự đứng vững hơn (0,25 đ).',
      },
    ],
    modelAnswer:
      '- Hình A bố trí đất nặn chưa đúng vì cả hai phần đất nặn đều đặt về cùng một bên cánh, không nằm đối xứng ở hai đầu cánh.\n' +
      '- Cách sửa: Chuyển phần đất nặn ở phía trong cánh sang gắn ở đầu cánh còn thiếu, cân chỉnh lại hai bên bằng nhau rồi đặt thử lên điểm tựa. Tác dụng: giúp chuồn chuồn phân bố khối lượng cân đối và dễ giữ thăng bằng hơn.',
    step2Hint: 'Quan sát vị trí 2 chấm tròn ở Hình A và Hình B, nêu rõ lỗi ở Hình A, cách di chuyển viên đất nặn và tác dụng.',
  }),
  mkCnEssay({
    id: 'cn_b12_m101_c8',
    lessonId: L,
    examId: 'cn_b12_m101',
    difficulty: 'nang_cao',
    imageUrl: SVG_CN_B12_C8_101,
    imageCaption: 'Bảng kết quả thử nghiệm thăng bằng của Nhóm An (Mã đề 101).',
    prompt:
      'Quan sát bảng kết quả thử nghiệm của Nhóm An (giữ nguyên sản phẩm và điểm tựa). Hãy trả lời:\n' +
      'a) Lần thử nào chuồn chuồn tự đứng thăng bằng? Nhóm An đã thay đổi yếu tố nào giữa hai lần thử?\n' +
      'b) Rút ra nhận xét từ bảng kết quả và đề xuất một cách kiểm tra lại cho chắc chắn.',
    points: 1,
    criteria: [
      {
        id: 'c8a',
        label: 'Đọc đúng lần thăng bằng và yếu tố thay đổi',
        points: 0.5,
        keywords: ['lần 1', 'bỏ', 'đất nặn'],
        sampleDetail: 'Lần 1 tự đứng thăng bằng (0,25 đ); nhóm đã bỏ cả hai phần đất nặn ở Lần 2 trong khi giữ nguyên sản phẩm và điểm tựa (0,25 đ).',
      },
      {
        id: 'c8b',
        label: 'Rút nhận xét và đề xuất kiểm tra lại',
        points: 0.5,
        keywords: ['đất nặn', 'đầu cánh', 'thăng bằng', 'lắp lại', 'thử lại'],
        sampleDetail: 'Đất nặn ở hai đầu cánh giúp chuồn chuồn thăng bằng (0,25 đ); lắp lại hai phần đất nặn vào đúng vị trí cũ hoặc lặp lại hai lần thử trong điều kiện giống nhau để kiểm chứng (0,25 đ).',
      },
    ],
    modelAnswer:
      'a) Lần 1 chuồn chuồn tự đứng thăng bằng. Giữa hai lần thử, nhóm An đã thay đổi yếu tố đất nặn: ở Lần 2 bỏ cả hai phần đất nặn ra khỏi hai đầu cánh.\n' +
      'b) Nhận xét: Trong thử nghiệm này, đất nặn gắn ở hai đầu cánh có vai trò giúp chuồn chuồn giữ thăng bằng. Cách kiểm tra lại: Lắp lại đúng hai phần đất nặn đó vào hai đầu cánh và đặt thử lại trên cùng điểm tựa (hoặc lặp lại cả hai lần thử trong điều kiện giống nhau).',
    step2Hint: 'Đọc kĩ hai dòng Lần 1 và Lần 2 trong bảng, so sánh điều kiện thay đổi rồi đề xuất cách thử lặp lại.',
  }),
  mkCnEssay({
    id: 'cn_b12_m101_c9',
    lessonId: L,
    examId: 'cn_b12_m101',
    difficulty: 'van_dung',
    prompt:
      'Trong giờ thực hành, Hải cầm chiếc kéo đang mở chạy tới bàn bạn; còn Hương định bỏ đi cả một tấm bìa còn nguyên và lấy tấm mới để làm cánh. Em sẽ góp ý với từng bạn như thế nào và nêu lí do.',
    points: 1,
    criteria: [
      {
        id: 'c9a',
        label: 'Góp ý với Hải về an toàn khi cầm kéo và lí do',
        points: 0.5,
        keywords: ['dừng chạy', 'khép kéo', 'đi chậm', 'thương', 'an toàn'],
        sampleDetail: 'Nhắc Hải dừng chạy, khép lưỡi kéo và đi chậm cẩn thận (0,25 đ) để tránh làm mình hoặc bạn bị thương (0,25 đ).',
      },
      {
        id: 'c9b',
        label: 'Góp ý với Hương về tiết kiệm giấy bìa và lí do',
        points: 0.5,
        keywords: ['dùng lại', 'tấm bìa', 'cất', 'tiết kiệm', 'giảm rác'],
        sampleDetail: 'Khuyên Hương dùng tấm bìa còn nguyên nếu phù hợp hoặc cất đi dùng lần sau (0,25 đ) để tiết kiệm vật liệu, giảm rác thải (0,25 đ).',
      },
    ],
    modelAnswer:
      '- Với Hải: Nhắc Hải dừng chạy ngay, khép lưỡi kéo lại và đi chậm an toàn để tránh trượt ngã làm thương mình hoặc các bạn xung quanh.\n' +
      '- Với Hương: Khuyên Hương dùng luôn tấm bìa còn nguyên đó nếu đủ kích thước, hoặc cất gọn cho lần thực hành sau để tiết kiệm vật liệu và giảm rác thải.',
    step2Hint: 'Góp ý rõ cả 2 bạn: an toàn dùng kéo với Hải và tiết kiệm giấy bìa với Hương, mỗi ý kèm lí do.',
  }),

  // =========================================================================
  // ĐỀ SỐ 2 — MÃ ĐỀ 102 (cn_b12_m102 — 12 câu — 10,0 điểm)
  // =========================================================================
  mkCnMatch({
    id: 'cn_b12_m102_c1',
    lessonId: L,
    examId: 'cn_b12_m102',
    prompt: 'Quan sát các hình (1–4), nối mỗi số với chữ cái chỉ tên bước hoặc thao tác tương ứng.',
    points: 2,
    leftColumnTitle: 'Số hình',
    rightColumnTitle: 'Tên bước / thao tác',
    imageUrl: SVG_CN_B12_C1_102,
    imageCaption: 'Hình 1–4: Các bước và thao tác làm chuồn chuồn thăng bằng (Mã đề 102).',
    pairs: [
      { id: '1', leftText: 'Hình 1', rightText: 'Gắn đất nặn ở đầu cánh' },
      { id: '2', leftText: 'Hình 2', rightText: 'Trang trí cánh và thân' },
      { id: '3', leftText: 'Hình 3', rightText: 'Làm thân' },
      { id: '4', leftText: 'Hình 4', rightText: 'Làm cánh' },
    ],
    rightOrder: ['4', '3', '2', '1'],
  }),
  mkCnMc({
    id: 'cn_b12_m102_c2a',
    lessonId: L,
    examId: 'cn_b12_m102',
    prompt: 'Dụng cụ nào dùng để cắt cánh chuồn chuồn theo nét vẽ?',
    options: ['Compa', 'Bút màu', 'Kéo', 'Thước kẻ'],
    correct: 'c',
    explanation: 'Kéo là dụng cụ dùng để cắt cánh và thân chuồn chuồn theo các nét vẽ trên bìa.',
  }),
  mkCnMc({
    id: 'cn_b12_m102_c2b',
    lessonId: L,
    examId: 'cn_b12_m102',
    prompt: 'Dụng cụ nào phù hợp để tô màu trang trí cánh?',
    options: ['Dập ghim', 'Thước kẻ', 'Compa', 'Bút màu'],
    correct: 'd',
    explanation: 'Bút màu (hoặc bút chì màu) dùng để tô màu, vẽ họa tiết trang trí cánh và thân chuồn chuồn.',
  }),
  mkCnMc({
    id: 'cn_b12_m102_c3a',
    lessonId: L,
    examId: 'cn_b12_m102',
    prompt: 'Bước đầu tiên theo quy trình mẫu là gì?',
    options: [
      'Làm cánh chuồn chuồn',
      'Gắn đất nặn',
      'Giới thiệu sản phẩm',
      'Trang trí sản phẩm',
    ],
    correct: 'a',
    explanation: 'Bước 1 trong quy trình 4 bước là Làm cánh chuồn chuồn.',
  }),
  mkCnMc({
    id: 'cn_b12_m102_c3b',
    lessonId: L,
    examId: 'cn_b12_m102',
    prompt: 'Tiêu chí nào trực tiếp cho biết chuồn chuồn tự đứng vững trên điểm tựa?',
    options: [
      'Màu cánh đậm',
      'Thăng bằng được',
      'Có đủ hai màu',
      'Thân dài nhất',
    ],
    correct: 'b',
    explanation: 'Tiêu chí "Thăng bằng được" phản ánh trực tiếp khả năng tự đứng vững trên đầu ngón tay hoặc điểm tựa.',
  }),
  mkCnMc({
    id: 'cn_b12_m102_c4a',
    lessonId: L,
    examId: 'cn_b12_m102',
    difficulty: 'van_dung',
    prompt: 'Khi cắt thân, Nam cắt lệch hẳn khỏi nét vẽ nên thân sai kích thước. Nam nên làm gì?',
    options: [
      'Giữ nguyên vì đã cắt',
      'Tô nhiều màu lên thân',
      'Gắn thân ngay vào cánh',
      'Đo, vẽ và làm lại thân cho đúng',
    ],
    correct: 'd',
    explanation: 'Thân sai kích thước sẽ ảnh hưởng đến độ cân bằng và thẩm mĩ nên cần đo, vẽ và làm lại thân đúng mẫu.',
  }),
  mkCnMc({
    id: 'cn_b12_m102_c4b',
    lessonId: L,
    examId: 'cn_b12_m102',
    difficulty: 'van_dung',
    prompt: 'Sản phẩm đủ bộ phận và giữ thăng bằng, nhưng cánh còn nhăn, tô lem nhem. Tiêu chí nào cần cải thiện?',
    options: ['Đủ bộ phận', 'Độ dài giá đỡ', 'Trang trí đẹp', 'Số lượng đất nặn'],
    correct: 'c',
    explanation: 'Cánh bị nhăn và tô màu lem nhem liên quan trực tiếp đến tiêu chí thẩm mĩ "Trang trí đẹp".',
  }),
  mkCnTf({
    id: 'cn_b12_m102_c5',
    lessonId: L,
    examId: 'cn_b12_m102',
    points: 1,
    statements: [
      {
        label: 'a',
        text: 'Giấy bìa là vật liệu để tạo hình thân và cánh.',
        isTrue: true,
        explanation: 'Đúng. Hai tấm giấy bìa hình chữ nhật được dùng để tạo hình cánh và thân chuồn chuồn.',
      },
      {
        label: 'b',
        text: 'Sau khi chỉ làm xong cánh, đã có thể bỏ qua bước làm thân.',
        isTrue: false,
        explanation: 'Sai. Không thể bỏ qua bước làm thân vì thân là một trong hai bộ phận chính của sản phẩm.',
      },
      {
        label: 'c',
        text: 'Có thể nhận xét độ chắc chắn bằng cách quan sát chỗ gắn thân với cánh.',
        isTrue: true,
        explanation: 'Đúng. Quan sát mối ghép keo dán hoặc dập ghim giữa thân và cánh giúp đánh giá độ chắc chắn.',
      },
      {
        label: 'd',
        text: 'Khi chuồn chuồn bị đổ trong lúc thử, cứ bỏ qua và kết luận đã thăng bằng.',
        isTrue: false,
        explanation: 'Sai. Nếu sản phẩm bị đổ thì chưa đạt thăng bằng; cần tìm nguyên nhân và điều chỉnh lại.',
      },
    ],
  }),
  mkCnEssay({
    id: 'cn_b12_m102_c6',
    lessonId: L,
    examId: 'cn_b12_m102',
    difficulty: 'van_dung',
    prompt:
      'Bình đã gắn thân và cánh chắc chắn, nhưng khi thử đặt lên điểm tựa thì sản phẩm liên tục bị rơi. Trên bàn còn nhiều vụn giấy không còn dùng được.\n' +
      'a) Sản phẩm của Bình chưa đạt yêu cầu nào? Vì sao?\n' +
      'b) Bình nên xử lí chỗ vụn giấy trên bàn như thế nào? Vì sao?',
    points: 1,
    criteria: [
      {
        id: 'c6a',
        label: 'Chỉ ra yêu cầu chưa đạt và lí do',
        points: 0.5,
        keywords: ['thăng bằng', 'rơi', 'điểm tựa'],
        sampleDetail: 'Chưa đạt yêu cầu thăng bằng được (0,25 đ) vì sản phẩm liên tục rơi khi đặt trên điểm tựa (0,25 đ).',
      },
      {
        id: 'c6b',
        label: 'Cách xử lí vụn giấy và lí do',
        points: 0.5,
        keywords: ['thu gom', 'thùng rác', 'sạch', 'gọn', 'an toàn'],
        sampleDetail: 'Thu gom vụn giấy bỏ vào thùng rác/nơi thu gom giấy (0,25 đ) để giữ nơi học tập sạch gọn và an toàn (0,25 đ).',
      },
    ],
    modelAnswer:
      'a) Sản phẩm của Bình chưa đạt yêu cầu thăng bằng được vì khi đặt lên điểm tựa sản phẩm liên tục bị rơi, không tự đứng vững.\n' +
      'b) Bình nên thu gom toàn bộ vụn giấy không còn dùng được bỏ vào thùng rác hoặc nơi thu gom giấy vụn để giữ bàn học sạch gọn, ngăn nắp và an toàn.',
    step2Hint: 'Nêu rõ yêu cầu chưa đạt ở ý a và cách dọn vệ sinh vụn giấy + lí do ở ý b.',
  }),
  mkCnEssay({
    id: 'cn_b12_m102_c7',
    lessonId: L,
    examId: 'cn_b12_m102',
    difficulty: 'nang_cao',
    imageUrl: SVG_CN_B12_C7_102,
    imageCaption: 'Hình A và Hình B nhìn từ trên xuống: so sánh vị trí gắn thân với phần cánh.',
    prompt:
      'Quan sát Hình A và Hình B nhìn từ trên xuống (phần cánh của hai hình giống nhau). Hãy chọn hình gắn thân chưa đúng, nêu lỗi sai, cách sửa và tác dụng của việc sửa đó.',
    points: 1,
    criteria: [
      {
        id: 'c7a',
        label: 'Chọn đúng hình gắn thân sai và nêu lỗi',
        points: 0.5,
        keywords: ['hình b', 'không nằm ở giữa', 'lệch'],
        sampleDetail: 'Hình B gắn thân chưa đúng (0,25 đ): thân bị gắn lệch, không nằm ở chính giữa phần cánh (0,25 đ).',
      },
      {
        id: 'c7b',
        label: 'Nêu cách sửa và tác dụng',
        points: 0.5,
        keywords: ['tháo', 'căn lại', 'giữa', 'keo', 'dập ghim', 'cân đối', 'cân bằng'],
        sampleDetail: 'Tháo và căn lại thân vào chính giữa phần cánh rồi gắn chắc bằng keo hoặc dập ghim (0,25 đ) giúp thân – cánh cân đối, dễ giữ thăng bằng hơn (0,25 đ).',
      },
    ],
    modelAnswer:
      '- Hình B gắn thân chưa đúng vì phần thân bị gắn lệch sang một bên, không nằm ở chính giữa phần cánh.\n' +
      '- Cách sửa: Nhẹ nhàng tháo ra, căn chỉnh thân vào đúng vị trí chính giữa hai cánh rồi gắn chắc bằng keo dán hoặc dập ghim. Tác dụng: giúp chuồn chuồn cân đối và dễ giữ thăng bằng hơn khi đặt lên điểm tựa.',
    step2Hint: 'So sánh đường trục giữa của cánh ở Hình A và Hình B, chỉ ra hình gắn lệch, cách căn chỉnh lại và tác dụng.',
  }),
  mkCnEssay({
    id: 'cn_b12_m102_c8',
    lessonId: L,
    examId: 'cn_b12_m102',
    difficulty: 'nang_cao',
    imageUrl: SVG_CN_B12_C8_102,
    imageCaption: 'Bảng kết quả thử nghiệm vật liệu làm cánh của Nhóm Bình (Mã đề 102).',
    prompt:
      'Quan sát bảng kết quả thử nghiệm của Nhóm Bình. Hãy trả lời:\n' +
      'a) Lần thử nào chuồn chuồn đứng thăng bằng? Nhóm Bình đã thay đổi yếu tố nào giữa hai lần thử?\n' +
      'b) Rút ra nhận xét từ bảng kết quả và đề xuất một cách kiểm tra lại.',
    points: 1,
    criteria: [
      {
        id: 'c8a',
        label: 'Đọc đúng lần thăng bằng và yếu tố thay đổi',
        points: 0.5,
        keywords: ['lần 2', 'vật liệu', 'giấy bìa', 'giấy mỏng'],
        sampleDetail: 'Lần 2 đứng thăng bằng (0,25 đ); nhóm đã thay đổi vật liệu làm cánh từ giấy mỏng sang giấy bìa cứng vừa phải (0,25 đ).',
      },
      {
        id: 'c8b',
        label: 'Rút nhận xét và đề xuất kiểm tra lại',
        points: 0.5,
        keywords: ['giữ hình', 'cong', 'thăng bằng', 'lặp lại', 'thử'],
        sampleDetail: 'Giấy bìa cứng vừa phải giữ được dáng cánh giúp chuồn chuồn thăng bằng, còn giấy mỏng dễ cong làm đổ (0,25 đ); lặp lại hai lần thử với cùng điều kiện hoặc thử thêm một loại bìa phù hợp khác rồi ghi kết quả (0,25 đ).',
      },
    ],
    modelAnswer:
      'a) Lần 2 chuồn chuồn đứng thăng bằng. Giữa hai lần thử, nhóm Bình đã thay đổi vật liệu làm cánh (từ giấy mỏng dễ cong sang giấy bìa cứng vừa phải).\n' +
      'b) Nhận xét: Giấy bìa có độ cứng vừa phải giúp cánh giữ hình nên chuồn chuồn thăng bằng được, còn giấy mỏng dễ bị cong làm sản phẩm đổ. Cách kiểm tra lại: Lặp lại hai lần thử trong cùng điều kiện (giữ nguyên kích thước, đất nặn và điểm tựa) hoặc thay duy nhất vật liệu cánh sang một loại bìa phù hợp khác để đối chiếu kết quả.',
    step2Hint: 'Đọc bảng kết quả Lần 1 và Lần 2, chỉ ra yếu tố vật liệu cánh thay đổi rồi nêu nhận xét và cách kiểm chứng.',
  }),
  mkCnEssay({
    id: 'cn_b12_m102_c9',
    lessonId: L,
    examId: 'cn_b12_m102',
    difficulty: 'van_dung',
    prompt:
      'Trong giờ thực hành, một bạn định đưa kéo đang mở, mũi kéo hướng về phía bạn nhận; một bạn khác định lấy lượng đất nặn rất lớn dù chỉ cần ít. Em sẽ góp ý với từng bạn như thế nào và nêu lí do.',
    points: 1,
    criteria: [
      {
        id: 'c9a',
        label: 'Góp ý cách đưa kéo an toàn và lí do',
        points: 0.5,
        keywords: ['khép kéo', 'tay cầm', 'đặt xuống bàn', 'đâm', 'cắt vào tay'],
        sampleDetail: 'Nhắc bạn khép kéo lại, hướng phần tay cầm về phía người nhận hoặc đặt kéo xuống bàn (0,25 đ) để tránh đâm, cắt vào tay (0,25 đ).',
      },
      {
        id: 'c9b',
        label: 'Góp ý lấy đất nặn vừa đủ và lí do',
        points: 0.5,
        keywords: ['vừa đủ', 'cất', 'sạch', 'tiết kiệm', 'dùng tiếp'],
        sampleDetail: 'Khuyên bạn chỉ lấy lượng đất nặn vừa đủ và cất phần còn lại sạch sẽ (0,25 đ) để tiết kiệm vật liệu, dùng tiếp lần sau (0,25 đ).',
      },
    ],
    modelAnswer:
      '- Với bạn đưa kéo: Nhắc bạn khép hai lưỡi kéo lại, cầm phần lưỡi đã khép và đưa phần tay cầm về phía bạn nhận (hoặc đặt nhẹ xuống bàn) để tránh mũi kéo đâm hoặc cắt vào tay.\n' +
      '- Với bạn lấy đất nặn: Khuyên bạn chỉ lấy lượng đất nặn vừa đủ gắn hai đầu cánh, cất phần còn lại sạch sẽ vào hộp để tiết kiệm và dùng tiếp cho lần sau.',
    step2Hint: 'Nêu đủ cách trao kéo an toàn + lí do và cách lấy đất nặn vừa đủ + lí do.',
  }),

  // =========================================================================
  // ĐỀ SỐ 3 — MÃ ĐỀ 103 (cn_b12_m103 — 12 câu — 10,0 điểm)
  // =========================================================================
  mkCnMatch({
    id: 'cn_b12_m103_c1',
    lessonId: L,
    examId: 'cn_b12_m103',
    prompt: 'Quan sát các hình (1–4), nối mỗi số với chữ cái chỉ tên bước hoặc thao tác tương ứng.',
    points: 2,
    leftColumnTitle: 'Số hình',
    rightColumnTitle: 'Tên bước / thao tác',
    imageUrl: SVG_CN_B12_C1_103,
    imageCaption: 'Hình 1–4: Các bước và thao tác làm chuồn chuồn thăng bằng (Mã đề 103).',
    pairs: [
      { id: '1', leftText: 'Hình 1', rightText: 'Gắn thân với cánh' },
      { id: '2', leftText: 'Hình 2', rightText: 'Làm cánh' },
      { id: '3', leftText: 'Hình 3', rightText: 'Gắn đất nặn ở đầu cánh' },
      { id: '4', leftText: 'Hình 4', rightText: 'Làm thân' },
    ],
    rightOrder: ['4', '1', '3', '2'],
  }),
  mkCnMc({
    id: 'cn_b12_m103_c2a',
    lessonId: L,
    examId: 'cn_b12_m103',
    prompt: 'Vật liệu nào được dùng để tạo thân chuồn chuồn theo mẫu?',
    options: ['Giấy bìa', 'Dây thép', 'Vải dày', 'Tấm kính'],
    correct: 'a',
    explanation: 'Theo hướng dẫn SGK, thân chuồn chuồn được đo, vẽ và cắt trên tấm giấy bìa.',
  }),
  mkCnMc({
    id: 'cn_b12_m103_c2b',
    lessonId: L,
    examId: 'cn_b12_m103',
    prompt: 'Dụng cụ nào dùng để vẽ đường thẳng và đo độ dài trên bìa?',
    options: ['Dập ghim', 'Thước kẻ', 'Kéo', 'Keo dán'],
    correct: 'b',
    explanation: 'Thước kẻ dùng để đo kích thước và kẻ các đường thẳng chính xác trên tấm bìa.',
  }),
  mkCnMc({
    id: 'cn_b12_m103_c3a',
    lessonId: L,
    examId: 'cn_b12_m103',
    prompt: 'Thao tác nào thuộc bước trang trí sản phẩm?',
    options: [
      'Đo bìa làm thân',
      'Cắt bìa làm cánh',
      'Tô màu phần cánh và thân',
      'Gắn các phần đất nặn',
    ],
    correct: 'c',
    explanation: 'Ở Bước 3 (Trang trí sản phẩm), ta vẽ họa tiết và tô màu cho phần cánh và thân chuồn chuồn.',
  }),
  mkCnMc({
    id: 'cn_b12_m103_c3b',
    lessonId: L,
    examId: 'cn_b12_m103',
    prompt: 'Khi đánh giá sản phẩm, yêu cầu nào phù hợp với hình thức?',
    options: [
      'Màu càng nhiều càng tốt',
      'Chỉ cần thân dài',
      'Cần giống màu của bạn',
      'Trang trí đẹp, phù hợp',
    ],
    correct: 'd',
    explanation: 'Về mặt hình thức, sản phẩm cần được trang trí đẹp, gọn gàng, hài hòa và phù hợp.',
  }),
  mkCnMc({
    id: 'cn_b12_m103_c4a',
    lessonId: L,
    examId: 'cn_b12_m103',
    difficulty: 'van_dung',
    prompt: 'Trước khi gắn, Hoa thấy phần màu vừa tô còn ướt. Hoa nên làm gì?',
    options: [
      'Chờ màu khô rồi tiếp tục',
      'Gắn ngay khi màu còn ướt',
      'Dùng tay chà lên màu',
      'Gấp cánh để che phần màu',
    ],
    correct: 'a',
    explanation: 'Chờ màu khô trước khi gắn giúp tránh bị lem màu, bẩn tay và giữ sản phẩm sạch đẹp.',
  }),
  mkCnMc({
    id: 'cn_b12_m103_c4b',
    lessonId: L,
    examId: 'cn_b12_m103',
    difficulty: 'van_dung',
    prompt: 'Một sản phẩm có hình thức đẹp nhưng ghim bị tuột, thân gần rời. Nhận xét nào phù hợp?',
    options: [
      'Không cần chỉnh sửa',
      'Cần thay cả hai cánh',
      'Chưa đạt yêu cầu gắn kết chắc chắn',
      'Chỉ cần trang trí thêm',
    ],
    correct: 'c',
    explanation: 'Ghim bị tuột làm thân gần rời chứng tỏ sản phẩm chưa đạt yêu cầu gắn kết chắc chắn.',
  }),
  mkCnTf({
    id: 'cn_b12_m103_c5',
    lessonId: L,
    examId: 'cn_b12_m103',
    points: 1,
    statements: [
      {
        label: 'a',
        text: 'Có thể dùng bút chì và compa để hỗ trợ vẽ hình theo mẫu.',
        isTrue: true,
        explanation: 'Đúng. Bút chì, thước kẻ và compa là những dụng cụ giúp vẽ các đường cong và đường thẳng chính xác.',
      },
      {
        label: 'b',
        text: 'Chỉ cần xé giấy thành hình bất kì mà không cần đo, vẽ theo mẫu.',
        isTrue: false,
        explanation: 'Sai. Cần đo, vẽ và cắt theo mẫu để hai cánh cân đối, giúp chuồn chuồn giữ thăng bằng tốt.',
      },
      {
        label: 'c',
        text: 'Một sản phẩm chưa đủ các bộ phận nhưng đứng thăng bằng thì vẫn đạt mọi tiêu chí.',
        isTrue: false,
        explanation: 'Sai. Sản phẩm đạt mọi tiêu chí phải vừa đủ bộ phận, gắn chắc chắn, trang trí đẹp và thăng bằng được.',
      },
      {
        label: 'd',
        text: 'Có thể thử thay đổi kích thước bộ phận rồi quan sát khả năng thăng bằng của sản phẩm.',
        isTrue: true,
        explanation: 'Đúng. Thử thay đổi kích thước một bộ phận và quan sát giúp hiểu rõ yếu tố ảnh hưởng đến sự thăng bằng.',
      },
    ],
  }),
  mkCnEssay({
    id: 'cn_b12_m103_c6',
    lessonId: L,
    examId: 'cn_b12_m103',
    difficulty: 'van_dung',
    prompt:
      'Phúc làm được sản phẩm đứng thăng bằng, các bộ phận gắn chắc chắn, nhưng phần cánh còn vết màu lem; bút chì, thước và kéo để lộn xộn trên bàn.\n' +
      'a) Sản phẩm của Phúc cần cải thiện tiêu chí nào? Vì sao?\n' +
      'b) Phúc nên làm gì với các dụng cụ trên bàn? Vì sao?',
    points: 1,
    criteria: [
      {
        id: 'c6a',
        label: 'Chỉ ra tiêu chí cần cải thiện và lí do',
        points: 0.5,
        keywords: ['trang trí đẹp', 'lem', 'cánh'],
        sampleDetail: 'Cần cải thiện tiêu chí trang trí đẹp (0,25 đ) vì trên cánh còn vết màu bị lem (0,25 đ).',
      },
      {
        id: 'c6b',
        label: 'Cách thu dọn dụng cụ và lí do',
        points: 0.5,
        keywords: ['thu dọn', 'cất', 'khép kéo', 'mất', 'thương tích', 'gọn'],
        sampleDetail: 'Thu dọn, khép kéo và cất dụng cụ đúng nơi (0,25 đ) để tránh mất/hỏng dụng cụ, tránh thương tích và giữ bàn gọn gàng (0,25 đ).',
      },
    ],
    modelAnswer:
      'a) Sản phẩm của Phúc cần cải thiện tiêu chí trang trí đẹp vì phần cánh vẫn còn vết màu lem nhem.\n' +
      'b) Phúc nên khép lưỡi kéo lại, thu dọn và cất bút chì, thước, kéo vào hộp đúng nơi quy định để tránh làm mất hoặc hỏng dụng cụ, tránh gây thương tích và giữ bàn học gọn gàng.',
    step2Hint: 'Trả lời rõ 2 ý: tiêu chí trang trí đẹp ở ý a và cách khép kéo, thu dọn dụng cụ + lí do ở ý b.',
  }),
  mkCnEssay({
    id: 'cn_b12_m103_c7',
    lessonId: L,
    examId: 'cn_b12_m103',
    difficulty: 'nang_cao',
    imageUrl: SVG_CN_B12_C7_103,
    imageCaption: 'Hình A và Hình B nhìn từ trên xuống: so sánh khối lượng hai phần đất nặn ở hai đầu cánh.',
    prompt:
      'Quan sát Hình A và Hình B nhìn từ trên xuống (phần đất nặn vẽ to hơn biểu thị khối lượng lớn hơn). Hãy chọn hình cần cân chỉnh đất nặn, nêu lỗi sai, cách sửa và tác dụng của việc sửa đó.',
    points: 1,
    criteria: [
      {
        id: 'c7a',
        label: 'Chọn đúng hình cần cân chỉnh và nêu lỗi',
        points: 0.5,
        keywords: ['hình a', 'chênh lệch', 'khối lượng', 'không bằng nhau'],
        sampleDetail: 'Hình A cần cân chỉnh (0,25 đ): hai phần đất nặn ở hai đầu cánh có khối lượng chênh lệch rõ rệt (0,25 đ).',
      },
      {
        id: 'c7b',
        label: 'Nêu cách sửa và tác dụng',
        points: 0.5,
        keywords: ['điều chỉnh', 'cân đối', 'bằng nhau', 'nghiêng', 'thăng bằng'],
        sampleDetail: 'Điều chỉnh lượng đất nặn hai bên cân đối bằng nhau, đặt thử và chỉnh dần (0,25 đ) giúp sản phẩm không nghiêng về một bên và dễ giữ thăng bằng (0,25 đ).',
      },
    ],
    modelAnswer:
      '- Hình A cần cân chỉnh đất nặn vì hai phần đất nặn ở hai đầu cánh có khối lượng chênh lệch nhau rõ rệt (một bên to hơn nhiều so với bên kia).\n' +
      '- Cách sửa: Bớt đất nặn ở bên nặng hoặc thêm ở bên nhẹ để hai phần đất nặn cân đối bằng nhau, sau đó đặt thử lên điểm tựa và chỉnh dần. Tác dụng: giúp chuồn chuồn không bị nghiêng lệch về một bên và dễ đứng thăng bằng.',
    step2Hint: 'So sánh kích thước hai chấm đất nặn ở Hình A và Hình B, nêu lỗi chênh lệch khối lượng, cách chỉnh và tác dụng.',
  }),
  mkCnEssay({
    id: 'cn_b12_m103_c8',
    lessonId: L,
    examId: 'cn_b12_m103',
    difficulty: 'nang_cao',
    imageUrl: SVG_CN_B12_C8_103,
    imageCaption: 'Bảng kết quả thử nghiệm kích thước thân chuồn chuồn của Nhóm Phúc (Mã đề 103).',
    prompt:
      'Quan sát bảng kết quả thử nghiệm của Nhóm Phúc. Hãy trả lời:\n' +
      'a) Lần thử nào chuồn chuồn tự đứng thăng bằng? Nhóm Phúc đã thay đổi yếu tố nào giữa hai lần thử?\n' +
      'b) Rút ra nhận xét từ bảng kết quả và đề xuất một cách kiểm tra lại.',
    points: 1,
    criteria: [
      {
        id: 'c8a',
        label: 'Đọc đúng lần thăng bằng và yếu tố thay đổi',
        points: 0.5,
        keywords: ['lần 1', 'kích thước', 'độ dài', 'thân'],
        sampleDetail: 'Lần 1 tự đứng thăng bằng (0,25 đ); nhóm đã thay đổi kích thước (độ dài) của thân chuồn chuồn (0,25 đ).',
      },
      {
        id: 'c8b',
        label: 'Rút nhận xét và đề xuất kiểm tra lại',
        points: 0.5,
        keywords: ['dài hơn mẫu', 'mất thăng bằng', 'đổi lại', 'lặp lại', 'thử'],
        sampleDetail: 'Thân dài hơn mẫu làm chuồn chuồn bị đổ ra sau, mất thăng bằng khi các yếu tố khác giữ nguyên (0,25 đ); đổi lại thân theo mẫu rồi thử lần nữa hoặc lặp lại phép thử với hai thân (0,25 đ).',
      },
    ],
    modelAnswer:
      'a) Lần 1 chuồn chuồn tự đứng thăng bằng. Giữa hai lần thử, nhóm Phúc đã thay đổi kích thước (độ dài) phần thân chuồn chuồn.\n' +
      'b) Nhận xét: Khi các yếu tố khác giữ nguyên, làm thân dài hơn mẫu khiến chuồn chuồn nặng đuôi, bị đổ ra sau và mất thăng bằng. Cách kiểm tra lại: Đổi lại phần thân đúng kích thước mẫu để thử lại trên cùng điểm tựa (hoặc lặp lại phép thử với cả hai thân trong điều kiện giống nhau).',
    step2Hint: 'Đọc bảng kết quả của Nhóm Phúc, so sánh Lần 1 và Lần 2 để chỉ ra yếu tố độ dài thân và cách kiểm tra lại.',
  }),
  mkCnEssay({
    id: 'cn_b12_m103_c9',
    lessonId: L,
    examId: 'cn_b12_m103',
    difficulty: 'van_dung',
    prompt:
      'Trong giờ thực hành, một bạn định dùng dập ghim khi ngón tay còn nằm ngay dưới chỗ ghim; một bạn khác định vứt bỏ các mảnh đất nặn sạch chưa sử dụng. Em sẽ góp ý với từng bạn như thế nào và nêu lí do.',
    points: 1,
    criteria: [
      {
        id: 'c9a',
        label: 'Góp ý an toàn dùng dập ghim và lí do',
        points: 0.5,
        keywords: ['dừng', 'đưa tay ra', 'trên bàn', 'giáo viên', 'ghim vào ngón tay'],
        sampleDetail: 'Nhắc bạn dừng dập ghim, đưa ngón tay ra khỏi vị trí ghim, đặt dụng cụ trên bàn và nhờ giáo viên hỗ trợ nếu cần (0,25 đ) để tránh ghim kẹp vào ngón tay gây đau, chảy máu (0,25 đ).',
      },
      {
        id: 'c9b',
        label: 'Góp ý giữ đất nặn sạch và lí do',
        points: 0.5,
        keywords: ['giữ lại', 'hộp', 'túi kín', 'tiết kiệm', 'rác'],
        sampleDetail: 'Khuyên bạn giữ phần đất nặn sạch cất vào hộp hoặc túi kín để dùng lại (0,25 đ) nhằm tiết kiệm vật liệu, hạn chế rác thải (0,25 đ).',
      },
    ],
    modelAnswer:
      '- Với bạn dùng dập ghim: Nhắc bạn dừng tay ngay, rút ngón tay ra khỏi vị trí ghim, đặt dập ghim ngay ngắn trên mặt bàn (hoặc nhờ thầy cô hỗ trợ nếu cần) để tránh bị ghim đâm vào ngón tay gây thương tích.\n' +
      '- Với bạn định bỏ đất nặn: Khuyên bạn giữ lại các mảnh đất nặn sạch, cất gọn vào hộp hoặc túi kín để dùng lại lần sau, giúp tiết kiệm vật liệu và hạn chế rác thải.',
    step2Hint: 'Trả lời rõ lời nhắc an toàn khi dập ghim và lời khuyên cất giữ đất nặn sạch, mỗi ý kèm lí do.',
  }),

  // =========================================================================
  // ĐỀ SỐ 4 — ĐỀ ÔN TẬP SỐ 1 (cn_b12_de01 — 8 câu — 10,0 điểm)
  // =========================================================================
  mkCnMc({
    id: 'cn_b12_de01_c1',
    lessonId: L,
    examId: 'cn_b12_de01',
    points: 1,
    imageUrl: IMG_CN_B12,
    imageCaption: 'Minh hoạ chuồn chuồn thăng bằng bằng giấy bìa màu (Bài 12 – Công nghệ 4 KNTT).',
    prompt: 'Hai bộ phận chính của chuồn chuồn thăng bằng trong Bài 12 là gì?',
    options: [
      'Cánh và thân',
      'Lồng đèn và quai xách',
      'Bánh xe và vòng hãm',
      'Chân đế và thanh đòn',
    ],
    correct: 'a',
    explanation: 'Chuồn chuồn thăng bằng gồm hai bộ phận chính là cánh và thân (gắn thêm đất nặn ở hai đầu cánh).',
  }),
  mkCnMc({
    id: 'cn_b12_de01_c2',
    lessonId: L,
    examId: 'cn_b12_de01',
    points: 1,
    prompt: 'Quy trình làm chuồn chuồn thăng bằng theo hướng dẫn trong SGK gồm mấy bước?',
    options: ['2 bước', '3 bước', '4 bước', '5 bước'],
    correct: 'c',
    explanation: 'Quy trình gồm 4 bước: Bước 1 Làm cánh → Bước 2 Làm thân → Bước 3 Trang trí → Bước 4 Hoàn thiện.',
  }),
  mkCnMc({
    id: 'cn_b12_de01_c3',
    lessonId: L,
    examId: 'cn_b12_de01',
    points: 1,
    prompt: 'Nhóm vật liệu nào cần chuẩn bị để làm chuồn chuồn thăng bằng theo SGK?',
    options: [
      '2 cuộn dây điện và 1 viên pin',
      '2 tấm bìa hình chữ nhật và đất nặn',
      '1 tờ giấy gió và 1 cuộn chỉ khâu',
      '2 miếng gỗ dày và 4 bánh xe',
    ],
    correct: 'b',
    explanation: 'Vật liệu chuẩn theo SGK là 2 tấm bìa hình chữ nhật (lớn làm cánh, nhỏ làm thân) và đất nặn.',
  }),
  mkCnMc({
    id: 'cn_b12_de01_c4',
    lessonId: L,
    examId: 'cn_b12_de01',
    difficulty: 'van_dung',
    points: 1,
    prompt: 'Yêu cầu nào sau đây đúng đối với sản phẩm chuồn chuồn thăng bằng hoàn thiện?',
    options: [
      'Hai cánh dài ngắn tùy ý, không cần cân đối',
      'Các bộ phận rời nhau, không cần gắn chặt',
      'Chỉ cần trang trí đẹp, không cần thăng bằng được',
      'Đủ bộ phận, gắn kết chắc chắn, trang trí đẹp và thăng bằng được',
    ],
    correct: 'd',
    explanation: 'Sản phẩm đạt chuẩn phải đủ các bộ phận, gắn kết chắc chắn, trang trí đẹp và thăng bằng được trên điểm tựa.',
  }),
  mkCnTf({
    id: 'cn_b12_de01_c5',
    lessonId: L,
    examId: 'cn_b12_de01',
    points: 2,
    prompt: 'Chọn Đúng hoặc Sai cho mỗi nhận định sau về cách làm chuồn chuồn thăng bằng:',
    statements: [
      {
        label: 'a',
        text: 'Ở Bước 1, ta dùng tấm bìa hình chữ nhật lớn để đo, vẽ và cắt cánh chuồn chuồn.',
        isTrue: true,
        explanation: 'Đúng. Tấm bìa hình chữ nhật lớn được dùng để làm cánh chuồn chuồn ở Bước 1.',
      },
      {
        label: 'b',
        text: 'Chỉ cần gắn thật nhiều đất nặn ở một bên cánh thì chuồn chuồn sẽ thăng bằng ngay.',
        isTrue: false,
        explanation: 'Sai. Gắn đất nặn lệch một bên sẽ làm chuồn chuồn nghiêng đổ; cần gắn hai lượng đất nặn bằng nhau ở hai đầu cánh.',
      },
      {
        label: 'c',
        text: 'Có thể dùng dập ghim hoặc keo dán để gắn thân vào giữa hai cánh.',
        isTrue: true,
        explanation: 'Đúng. Dập ghim hoặc keo dán dùng để ghép chắc thân vào chính giữa phần cánh.',
      },
      {
        label: 'd',
        text: 'Nếu bỏ hẳn hai phần đất nặn thì chuồn chuồn giấy vẫn thăng bằng dễ dàng trên đầu ngón tay.',
        isTrue: false,
        explanation: 'Sai. Không có hai phần đất nặn ở đầu cánh, chuồn chuồn bị nhẹ đầu, mất đối trọng nên không tự giữ thăng bằng được.',
      },
    ],
  }),
  mkCnEssay({
    id: 'cn_b12_de01_c6',
    lessonId: L,
    examId: 'cn_b12_de01',
    difficulty: 'van_dung',
    prompt: 'Em hãy kể tên các dụng cụ cần thiết để làm chuồn chuồn thăng bằng theo hướng dẫn trong SGK.',
    points: 1,
    criteria: [
      {
        id: 'c6a',
        label: 'Nhóm dụng cụ đo vẽ (thước kẻ, bút chì, compa)',
        points: 0.5,
        keywords: ['thước kẻ', 'bút chì', 'compa'],
        sampleDetail: 'Thước kẻ, bút chì, compa (để đo và vẽ hình cánh, thân).',
      },
      {
        id: 'c6b',
        label: 'Nhóm dụng cụ cắt, trang trí và gắn kết (kéo, bút màu, dập ghim hoặc keo dán)',
        points: 0.5,
        keywords: ['kéo', 'bút màu', 'dập ghim', 'keo dán'],
        sampleDetail: 'Kéo, bút màu, dập ghim (hoặc keo dán).',
      },
    ],
    modelAnswer:
      'Các dụng cụ cần thiết theo SGK gồm 6 dụng cụ: thước kẻ, bút chì, compa, kéo, bút màu và dập ghim (hoặc keo dán).',
    step2Hint: 'Kể đủ 6 dụng cụ dùng cho đo vẽ, cắt, tô màu và gắn kết trong Bài 12.',
  }),
  mkCnEssay({
    id: 'cn_b12_de01_c7',
    lessonId: L,
    examId: 'cn_b12_de01',
    difficulty: 'nang_cao',
    prompt:
      'Khi Minh đặt chuồn chuồn lên đầu ngón tay, cánh bên trái luôn nghiêng chúc xuống dưới. Theo em, nguyên nhân có thể do đâu? Em hãy giúp Minh cách sửa lỗi để chuồn chuồn giữ thăng bằng tốt.',
    points: 1.5,
    criteria: [
      {
        id: 'c7a',
        label: 'Chỉ đúng nguyên nhân gây nghiêng cánh trái',
        points: 0.75,
        keywords: ['đất nặn', 'nặng hơn', 'cánh trái', 'to hơn', 'lệch'],
        sampleDetail: 'Lượng đất nặn ở đầu cánh trái nặng hơn bên phải (hoặc cánh trái cắt to hơn, hoặc gắn thân lệch về bên trái).',
      },
      {
        id: 'c7b',
        label: 'Nêu đúng cách sửa và thử lại',
        points: 0.75,
        keywords: ['bớt đất', 'thêm', 'bằng nhau', 'chính giữa', 'thử lại'],
        sampleDetail: 'Bớt một ít đất nặn ở đầu cánh trái hoặc thêm vào đầu cánh phải cho hai bên bằng nhau; kiểm tra lại thân gắn chính giữa hai cánh rồi đặt thử lại.',
      },
    ],
    modelAnswer:
      '- Nguyên nhân: Lượng đất nặn gắn ở đầu cánh trái nặng hơn bên phải (hoặc cánh bên trái bị cắt lớn hơn, hay thân chuồn chuồn gắn bị lệch sang bên trái).\n' +
      '- Cách sửa: Bớt dần một ít đất nặn ở đầu cánh trái hoặc thêm vào đầu cánh phải sao cho hai bên nặng bằng nhau; đồng thời kiểm tra lại xem thân đã gắn đúng chính giữa hai cánh chưa rồi đặt thử lên đầu ngón tay để cân chỉnh.',
    step2Hint: 'Giải thích vì sao bên trái chúc xuống (khối lượng đất nặn/kích thước/vị trí gắn thân) rồi nêu cách cân chỉnh lại.',
  }),
  mkCnEssay({
    id: 'cn_b12_de01_c8',
    lessonId: L,
    examId: 'cn_b12_de01',
    difficulty: 'nang_cao',
    prompt:
      'Ngoài giấy bìa, em có thể dùng những vật liệu sẵn có nào ở địa phương để làm chuồn chuồn thăng bằng? Hãy viết 1 câu ca dao hoặc câu đố dân gian về con chuồn chuồn mà em biết.',
    points: 1.5,
    criteria: [
      {
        id: 'c8a',
        label: 'Nêu được vật liệu địa phương thay thế hợp lí',
        points: 0.75,
        keywords: ['tre', 'bìa', 'các-tông', 'gỗ nhẹ', 'lá cây', 'tái chế'],
        sampleDetail: 'VD: nan tre vót mỏng, bìa các-tông tái chế, cành gỗ nhẹ, lá cây cứng (lá dừa/lá dứa).',
      },
      {
        id: 'c8b',
        label: 'Viết đúng 1 câu ca dao hoặc câu đố về chuồn chuồn',
        points: 0.75,
        keywords: ['chuồn chuồn', 'bay thấp', 'mưa', 'nắng', 'râm'],
        sampleDetail: 'VD: “Chuồn chuồn bay thấp thì mưa / Bay cao thì nắng, bay vừa thì râm.”',
      },
    ],
    modelAnswer:
      '- Vật liệu địa phương có thể dùng thay thế: nan tre vót mỏng, bìa các-tông tái chế, gỗ nhẹ hoặc lá cây cứng (như lá dừa, lá cọ).\n' +
      '- Câu ca dao về chuồn chuồn:\n“Chuồn chuồn bay thấp thì mưa\nBay cao thì nắng, bay vừa thì râm.”',
    step2Hint: 'Gợi ý 2–3 vật liệu tự nhiên/tái chế nhẹ và viết 1 câu ca dao quen thuộc dự báo thời tiết bằng chuồn chuồn.',
  }),

  // =========================================================================
  // ĐỀ SỐ 5 — ĐỀ ÔN TẬP SỐ 2 (cn_b12_de02 — 8 câu — 10,0 điểm)
  // =========================================================================
  mkCnMc({
    id: 'cn_b12_de02_c1',
    lessonId: L,
    examId: 'cn_b12_de02',
    points: 1,
    imageUrl: IMG_CN_B12,
    imageCaption: 'Minh hoạ thực hành làm chuồn chuồn thăng bằng (Bài 12 – Công nghệ 4 KNTT).',
    prompt: 'Dụng cụ nào sau đây KHÔNG thuộc nhóm dụng cụ dùng trong bài học Làm chuồn chuồn thăng bằng?',
    options: [
      'Thước kẻ và bút chì',
      'Compa và kéo',
      'Bút màu và dập ghim hoặc keo dán',
      'Cờ-lê và tua-vít',
    ],
    correct: 'd',
    explanation: 'Cờ-lê và tua-vít thuộc bộ lắp ghép mô hình kĩ thuật (Bài 7–9), không dùng để làm chuồn chuồn bằng giấy bìa.',
  }),
  mkCnMc({
    id: 'cn_b12_de02_c2',
    lessonId: L,
    examId: 'cn_b12_de02',
    points: 1,
    prompt: 'Trong quy trình 4 bước làm chuồn chuồn thăng bằng, Bước 2 là gì?',
    options: [
      'Làm cánh chuồn chuồn',
      'Làm thân chuồn chuồn',
      'Trang trí sản phẩm',
      'Gắn đất nặn vào đầu cánh',
    ],
    correct: 'b',
    explanation: 'Quy trình 4 bước: Bước 1 Làm cánh → Bước 2 Làm thân chuồn chuồn → Bước 3 Trang trí → Bước 4 Hoàn thiện.',
  }),
  mkCnMc({
    id: 'cn_b12_de02_c3',
    lessonId: L,
    examId: 'cn_b12_de02',
    points: 1,
    prompt: 'Để chuồn chuồn giữ thăng bằng tốt, khi gắn đất nặn vào hai đầu cánh em cần lưu ý điều gì?',
    options: [
      'Lấy lượng đất nặn ở hai đầu cánh bằng nhau',
      'Chỉ gắn đất nặn ở phần đuôi chuồn chuồn',
      'Gắn thật nhiều đất nặn vào một bên cánh',
      'Gắn một viên thật to và một viên thật nhỏ',
    ],
    correct: 'a',
    explanation: 'Lượng đất nặn gắn ở hai đầu cánh phải bằng nhau và đối xứng để hai bên cân bằng.',
  }),
  mkCnMc({
    id: 'cn_b12_de02_c4',
    lessonId: L,
    examId: 'cn_b12_de02',
    difficulty: 'van_dung',
    points: 1,
    prompt: 'Vì sao bước tô màu, trang trí (Bước 3) nên thực hiện trước khi gắn đất nặn và ghép thân vào cánh (Bước 4)?',
    options: [
      'Để chuồn chuồn có thể bay xa như máy bay',
      'Để không cần dùng đến dập ghim hay keo dán',
      'Để dễ tô màu đều đẹp trên mặt phẳng và không làm rơi đất nặn',
      'Để thay đổi kích thước của hai tấm bìa',
    ],
    correct: 'c',
    explanation: 'Khi thân và cánh còn trải phẳng và chưa gắn đất nặn, việc vẽ và tô màu sẽ phẳng đẹp, dễ thao tác và không làm rơi bẩn đất nặn.',
  }),
  mkCnTf({
    id: 'cn_b12_de02_c5',
    lessonId: L,
    examId: 'cn_b12_de02',
    points: 2,
    prompt: 'Chọn Đúng hoặc Sai cho mỗi nhận định sau về vật liệu, quy trình và an toàn:',
    statements: [
      {
        label: 'a',
        text: 'Tấm bìa hình chữ nhật nhỏ được dùng để đo, vẽ và cắt cánh chuồn chuồn.',
        isTrue: false,
        explanation: 'Sai. Tấm bìa nhỏ dùng để làm thân chuồn chuồn; tấm bìa lớn mới dùng để làm cánh.',
      },
      {
        label: 'b',
        text: 'Khi sử dụng kéo, compa và dập ghim, em cần thao tác cẩn thận để bảo đảm an toàn.',
        isTrue: true,
        explanation: 'Đúng. Kéo, compa (có đầu nhọn) và dập ghim đều có thể gây thương tích nếu không cẩn thận.',
      },
      {
        label: 'c',
        text: 'Nếu hai cánh bị cắt lệch nhau quá nhiều thì chuồn chuồn vẫn rất dễ giữ thăng bằng.',
        isTrue: false,
        explanation: 'Sai. Hai cánh cắt lệch quá nhiều làm mất cân đối khối lượng và hình dạng nên rất khó giữ thăng bằng.',
      },
      {
        label: 'd',
        text: 'Sau khi hoàn thành sản phẩm, em cần thu dọn giấy vụn, vệ sinh bàn học và tiết kiệm vật liệu.',
        isTrue: true,
        explanation: 'Đúng. Giữ vệ sinh nơi thực hành và tiết kiệm vật liệu luôn là thói quen cần rèn luyện.',
      },
    ],
  }),
  mkCnMatch({
    id: 'cn_b12_de02_c6',
    lessonId: L,
    examId: 'cn_b12_de02',
    difficulty: 'van_dung',
    prompt: 'Hãy nối mỗi bước ở cột A với thao tác tương ứng ở cột B:',
    points: 1,
    leftColumnTitle: 'Cột A – Các bước thực hiện',
    rightColumnTitle: 'Cột B – Thao tác tương ứng',
    pairs: [
      {
        id: '1',
        leftText: 'Bước 1: Làm cánh',
        rightText: 'Đo, vẽ và cắt cánh trên tấm bìa hình chữ nhật lớn',
      },
      {
        id: '2',
        leftText: 'Bước 2: Làm thân',
        rightText: 'Đo, vẽ và cắt thân trên tấm bìa hình chữ nhật nhỏ',
      },
      {
        id: '3',
        leftText: 'Bước 3: Trang trí',
        rightText: 'Tô màu, trang trí cánh và thân chuồn chuồn',
      },
      {
        id: '4',
        leftText: 'Bước 4: Hoàn thiện',
        rightText: 'Gắn thân vào giữa hai cánh và gắn đất nặn ở hai đầu cánh',
      },
    ],
    rightOrder: ['3', '4', '2', '1'],
  }),
  mkCnEssay({
    id: 'cn_b12_de02_c7',
    lessonId: L,
    examId: 'cn_b12_de02',
    difficulty: 'nang_cao',
    prompt:
      'Em hãy thiết kế một Phiếu đánh giá sản phẩm chuồn chuồn thăng bằng gồm 3 tiêu chí cụ thể để các bạn trong tổ cùng nhận xét.',
    points: 1.5,
    criteria: [
      {
        id: 'c7a',
        label: 'Tiêu chí 1: Bộ phận và kích thước',
        points: 0.5,
        keywords: ['đủ bộ phận', 'cánh', 'thân', 'cân đối', 'kích thước'],
        sampleDetail: 'Đủ các bộ phận (cánh, thân, đất nặn) và kích thước cân đối đúng mẫu.',
      },
      {
        id: 'c7b',
        label: 'Tiêu chí 2: Gắn kết chắc chắn và vật liệu',
        points: 0.5,
        keywords: ['chắc chắn', 'gắn kết', 'không rời', 'vật liệu'],
        sampleDetail: 'Thân và cánh gắn kết chắc chắn, không bị bong rời, dùng vật liệu phù hợp.',
      },
      {
        id: 'c7c',
        label: 'Tiêu chí 3: Thẩm mĩ và khả năng thăng bằng',
        points: 0.5,
        keywords: ['trang trí đẹp', 'thăng bằng', 'điểm tựa'],
        sampleDetail: 'Trang trí đẹp, hài hòa và tự đứng thăng bằng được trên đầu ngón tay/điểm tựa.',
      },
    ],
    modelAnswer:
      'Phiếu đánh giá sản phẩm chuồn chuồn thăng bằng:\n' +
      '1. Đủ các bộ phận (cánh, thân, đất nặn) và kích thước hai cánh cân đối.\n' +
      '2. Gắn kết chắc chắn (thân gắn chính giữa hai cánh, không bị bong rời) và chọn vật liệu phù hợp.\n' +
      '3. Trang trí đẹp, màu sắc hài hòa và chuồn chuồn tự đứng thăng bằng được trên điểm tựa.',
    step2Hint: 'Viết đủ 3 tiêu chí đánh giá theo chuẩn SGK: bộ phận/kích thước – gắn kết chắc chắn – trang trí đẹp & thăng bằng được.',
  }),
  mkCnEssay({
    id: 'cn_b12_de02_c8',
    lessonId: L,
    examId: 'cn_b12_de02',
    difficulty: 'nang_cao',
    prompt:
      'Nếu không có đất nặn, em thay bằng 2 chiếc kẹp giấy (hoặc 2 chiếc cúc áo) giống hệt nhau gắn vào hai đầu cánh thì chuồn chuồn có thể giữ thăng bằng được không? Vì sao? Nêu 1 lưu ý khi thử nghiệm.',
    points: 1.5,
    criteria: [
      {
        id: 'c8a',
        label: 'Khẳng định có thể giữ thăng bằng',
        points: 0.5,
        keywords: ['có thể', 'thăng bằng được', 'được'],
        sampleDetail: 'Có thể giữ thăng bằng được.',
      },
      {
        id: 'c8b',
        label: 'Giải thích đúng nguyên lí cân đối khối lượng',
        points: 0.5,
        keywords: ['giống hệt nhau', 'khối lượng bằng nhau', 'cân đối', 'hai đầu cánh'],
        sampleDetail: 'Vì 2 kẹp giấy hoặc 2 cúc áo giống hệt nhau có khối lượng bằng nhau, tạo đối trọng cân đối ở hai đầu cánh.',
      },
      {
        id: 'c8c',
        label: 'Nêu 1 lưu ý khi thử nghiệm',
        points: 0.5,
        keywords: ['đối xứng', 'chắc chắn', 'không rơi', 'điều chỉnh', 'thử dần'],
        sampleDetail: 'Gắn hai vật thật đối xứng và chắc chắn để không bị rơi khi thử, đồng thời điều chỉnh dần vị trí nếu hơi nghiêng.',
      },
    ],
    modelAnswer:
      '- Chuồn chuồn vẫn có thể giữ thăng bằng được.\n' +
      '- Vì 2 chiếc kẹp giấy (hoặc 2 chiếc cúc áo) giống hệt nhau sẽ có khối lượng bằng nhau, giúp tạo đối trọng cân đối ở hai đầu cánh giống như đất nặn.\n' +
      '- Lưu ý khi thử nghiệm: Gắn hai vật thật đối xứng, chắc chắn vào hai đầu cánh để không bị rơi tuột và điều chỉnh dần vị trí cho đến khi chuồn chuồn đứng vững trên điểm tựa.',
    step2Hint: 'Trả lời đủ 3 ý: có thể không, giải thích nhờ khối lượng bằng nhau và 1 lưu ý khi gắn/thử nghiệm.',
  }),

  // =========================================================================
  // ĐỀ SỐ 6 — ĐỀ ÔN TẬP SỐ 3 (cn_b12_de03 — 8 câu — 10,0 điểm)
  // =========================================================================
  mkCnMc({
    id: 'cn_b12_de03_c1',
    lessonId: L,
    examId: 'cn_b12_de03',
    points: 1,
    imageUrl: IMG_CN_B12,
    imageCaption: 'Minh hoạ chuồn chuồn thăng bằng đậu trên điểm tựa nhỏ (Bài 12 – Công nghệ 4 KNTT).',
    prompt: 'Điểm thú vị nhất của đồ chơi chuồn chuồn thăng bằng là gì?',
    options: [
      'Có thể tự phát sáng trong bóng tối',
      'Có thể đậu giữ thăng bằng trên đầu ngón tay hoặc một điểm tựa nhỏ',
      'Có thể chạy nhanh nhờ 4 bánh xe',
      'Có thể tự xoay tròn nhờ sức gió',
    ],
    correct: 'b',
    explanation: 'Chuồn chuồn thăng bằng có thể đậu và giữ thăng bằng ngay trên đầu ngón tay, đầu bút hoặc một điểm tựa nhỏ.',
  }),
  mkCnMc({
    id: 'cn_b12_de03_c2',
    lessonId: L,
    examId: 'cn_b12_de03',
    points: 1,
    prompt: 'Ở Bước 4 (Hoàn thiện sản phẩm), bộ phận nào được gắn vào giữa hai cánh bằng dập ghim hoặc keo dán?',
    options: ['Quai xách', 'Bánh xe', 'Vòng hãm', 'Thân chuồn chuồn'],
    correct: 'd',
    explanation: 'Ở Bước 4, ta gắn thân chuồn chuồn vào chính giữa hai cánh bằng dập ghim hoặc keo dán.',
  }),
  mkCnMc({
    id: 'cn_b12_de03_c3',
    lessonId: L,
    examId: 'cn_b12_de03',
    points: 1,
    prompt: 'Vật liệu nào được gắn vào hai đầu cánh để giúp chuồn chuồn giữ thăng bằng?',
    options: ['Giấy màu vụn', 'Băng dính hai mặt', 'Đất nặn', 'Que tre dài'],
    correct: 'c',
    explanation: 'Hai phần đất nặn có khối lượng bằng nhau gắn ở hai đầu cánh giúp chuồn chuồn giữ thăng bằng.',
  }),
  mkCnMc({
    id: 'cn_b12_de03_c4',
    lessonId: L,
    examId: 'cn_b12_de03',
    difficulty: 'van_dung',
    points: 1,
    prompt: 'Điều gì xảy ra nếu em bỏ đi hai phần đất nặn ở hai đầu cánh của chuồn chuồn giấy?',
    options: [
      'Chuồn chuồn không thể giữ thăng bằng được trên điểm tựa',
      'Chuồn chuồn giữ thăng bằng lâu gấp đôi',
      'Hai cánh chuồn chuồn tự gập lại',
      'Chuồn chuồn nặng hơn nên đứng yên',
    ],
    correct: 'a',
    explanation: 'Bỏ hai phần đất nặn ở hai đầu cánh sẽ làm mất đối trọng ở phía trước, khiến chuồn chuồn bị đổ và không giữ thăng bằng được.',
  }),
  mkCnTf({
    id: 'cn_b12_de03_c5',
    lessonId: L,
    examId: 'cn_b12_de03',
    points: 2,
    prompt: 'Chọn Đúng hoặc Sai cho mỗi nhận định sau về làm chuồn chuồn thăng bằng:',
    statements: [
      {
        label: 'a',
        text: 'Hai tấm bìa hình chữ nhật được dùng để tạo cánh và thân chuồn chuồn.',
        isTrue: true,
        explanation: 'Đúng. Tấm bìa lớn làm cánh và tấm bìa nhỏ làm thân chuồn chuồn.',
      },
      {
        label: 'b',
        text: 'Chuồn chuồn thăng bằng chỉ có thể làm bằng giấy bìa, không thể làm bằng tre hay gỗ nhẹ.',
        isTrue: false,
        explanation: 'Sai. Chuồn chuồn thăng bằng còn được làm phổ biến từ tre, gỗ nhẹ (như chuồn chuồn tre truyền thống).',
      },
      {
        label: 'c',
        text: 'Nên gắn thân chuồn chuồn lệch hẳn sang một bên cánh để dễ trang trí hơn.',
        isTrue: false,
        explanation: 'Sai. Phải gắn thân vào chính giữa hai cánh để sản phẩm cân đối và thăng bằng được.',
      },
      {
        label: 'd',
        text: 'Em có thể vận dụng kiến thức về sự cân bằng để giải thích vì sao chuồn chuồn không rơi khi đặt trên đầu bút.',
        isTrue: true,
        explanation: 'Đúng. Nhờ hai cánh đối xứng và hai phần đất nặn cân bằng ở hai đầu cánh nên chuồn chuồn đứng vững trên đầu bút.',
      },
    ],
  }),
  mkCnFill({
    id: 'cn_b12_de03_c6',
    lessonId: L,
    examId: 'cn_b12_de03',
    points: 1,
    prompt:
      'Điền số thứ tự đúng (1, 2, 3, 4) vào ô trống tương ứng với quy trình làm chuồn chuồn thăng bằng:',
    expression: 'Điền các số: 1 | 2 | 3 | 4',
    steps: [
      {
        id: 's1',
        label: 'Tô màu, trang trí cánh và thân chuồn chuồn',
        placeholder: 'Số thứ tự...',
        acceptedAnswers: ['3'],
      },
      {
        id: 's2',
        label: 'Đo, vẽ và cắt thân chuồn chuồn trên tấm bìa nhỏ',
        placeholder: 'Số thứ tự...',
        acceptedAnswers: ['2'],
      },
      {
        id: 's3',
        label: 'Gắn thân vào giữa hai cánh và gắn đất nặn vào hai đầu cánh',
        placeholder: 'Số thứ tự...',
        acceptedAnswers: ['4'],
      },
      {
        id: 's4',
        label: 'Đo, vẽ và cắt cánh chuồn chuồn trên tấm bìa lớn',
        placeholder: 'Số thứ tự...',
        acceptedAnswers: ['1'],
      },
    ],
    step2Hint: 'Nhớ trình tự 4 bước SGK: 1. Làm cánh → 2. Làm thân → 3. Trang trí → 4. Gắn thân và đất nặn.',
    answerSummary: 'Tô màu trang trí: 3; Làm thân: 2; Gắn thân và đất nặn: 4; Làm cánh: 1.',
  }),
  mkCnEssay({
    id: 'cn_b12_de03_c7',
    lessonId: L,
    examId: 'cn_b12_de03',
    difficulty: 'nang_cao',
    prompt:
      'Nhóm em có 2 bạn cùng làm 1 chiếc chuồn chuồn thăng bằng. Em hãy phân công nhiệm vụ cụ thể cho từng bạn để hoàn thành đủ 4 bước nhanh chóng, an toàn và gọn gàng.',
    points: 1.5,
    criteria: [
      {
        id: 'c7a',
        label: 'Phân công rõ cho Bạn 1 (làm và trang trí cánh)',
        points: 0.5,
        keywords: ['bạn 1', 'cánh', 'đo', 'vẽ', 'cắt', 'tô màu'],
        sampleDetail: 'Bạn 1: Đo, vẽ, cắt và tô màu trang trí phần cánh chuồn chuồn trên tấm bìa lớn.',
      },
      {
        id: 'c7b',
        label: 'Phân công rõ cho Bạn 2 (làm và trang trí thân)',
        points: 0.5,
        keywords: ['bạn 2', 'thân', 'đo', 'vẽ', 'cắt', 'tô màu'],
        sampleDetail: 'Bạn 2: Đo, vẽ, cắt và tô màu trang trí phần thân chuồn chuồn trên tấm bìa nhỏ, chuẩn bị đất nặn.',
      },
      {
        id: 'c7c',
        label: 'Phối hợp Bước 4 và dọn vệ sinh',
        points: 0.5,
        keywords: ['ghép', 'đất nặn', 'cân chỉnh', 'thăng bằng', 'dọn dẹp', 'thu dọn'],
        sampleDetail: 'Cả hai cùng gắn thân vào giữa hai cánh, cân chỉnh đất nặn thử thăng bằng và thu dọn rác, cất dụng cụ gọn gàng.',
      },
    ],
    modelAnswer:
      'Bạn 1: Đo, vẽ, cắt phần cánh chuồn chuồn trên tấm bìa lớn (Bước 1) rồi tô màu trang trí cánh.\n' +
      'Bạn 2: Đo, vẽ, cắt phần thân chuồn chuồn trên tấm bìa nhỏ (Bước 2), tô màu trang trí thân và chia sẵn hai phần đất nặn bằng nhau.\n' +
      'Phối hợp hoàn thiện & thu dọn: Cả hai cùng ghép thân vào chính giữa hai cánh, gắn đất nặn vào hai đầu cánh, thử cân chỉnh độ thăng bằng và thu dọn sạch giấy vụn, dụng cụ.',
    step2Hint: 'Chia đều phần làm cánh và làm thân cho hai bạn, rồi nêu việc cùng ghép hoàn thiện và dọn dẹp.',
  }),
  mkCnEssay({
    id: 'cn_b12_de03_c8',
    lessonId: L,
    examId: 'cn_b12_de03',
    difficulty: 'nang_cao',
    prompt:
      'Em hãy nêu 1 điểm giống nhau và 1 điểm khác nhau giữa sản phẩm đèn lồng (Bài 11) và chuồn chuồn thăng bằng (Bài 12).',
    points: 1.5,
    criteria: [
      {
        id: 'c8a',
        label: 'Nêu đúng 1 điểm giống nhau',
        points: 0.75,
        keywords: ['giấy bìa', 'kéo', 'thước', 'bút màu', 'thủ công', 'an toàn', 'tiết kiệm'],
        sampleDetail: 'Đều là đồ chơi tự làm từ giấy bìa màu, sử dụng các dụng cụ thủ công (thước kẻ, bút chì, kéo, bút màu) và cần thực hành an toàn, tiết kiệm.',
      },
      {
        id: 'c8b',
        label: 'Nêu đúng 1 điểm khác nhau',
        points: 0.75,
        keywords: ['lồng đèn', 'quai xách', 'cánh', 'thân', 'đất nặn', 'thăng bằng', 'rước đèn'],
        sampleDetail: 'Đèn lồng gồm lồng đèn và quai xách dùng để rước đèn/trang trí (3 bước); chuồn chuồn gồm cánh, thân và đất nặn dùng để đậu giữ thăng bằng trên điểm tựa (4 bước).',
      },
    ],
    modelAnswer:
      '- Điểm giống nhau: Cả hai đều là sản phẩm thủ công tự làm từ giấy bìa bằng các dụng cụ quen thuộc (thước kẻ, bút chì, kéo, bút màu), đòi hỏi cắt dán cẩn thận, an toàn và tiết kiệm vật liệu.\n' +
      '- Điểm khác nhau: Đèn lồng (Bài 11) gồm lồng đèn và quai xách, làm theo 3 bước để trang trí hoặc rước đèn; còn chuồn chuồn thăng bằng (Bài 12) gồm cánh, thân và đất nặn ở hai đầu cánh, làm theo 4 bước để có thể đậu giữ thăng bằng trên điểm tựa nhỏ.',
    step2Hint: 'So sánh về vật liệu/dụng cụ giống nhau và bộ phận chính/công dụng/số bước khác nhau giữa Bài 11 và Bài 12.',
  }),
];
