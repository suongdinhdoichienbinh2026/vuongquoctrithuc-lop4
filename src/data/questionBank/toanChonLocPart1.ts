import { Question } from '../../types/curriculum';
import { clFill, clIntAccepted, clMatch, clMc, clTf } from './toanChonLocHelpers';

/**
 * 216 Bài toán chọn lọc – nâng cao Lớp 4 (Thầy Trần Hữu Hiếu – MATHX)
 * Phần 1: Chủ đề 1 (Bài 1 → Bài 14) & Chủ đề 2 (Bài 15 → Bài 28) — 28 bài.
 */
export const TOAN_CHON_LOC_PART1_QUESTIONS: Question[] = [
  // =========================================================================
  // CHỦ ĐỀ 1: NGƯỜI NÓI THẬT – KẺ NÓI DỐI (Bài 1 → Bài 14)
  // =========================================================================
  clMatch({
    id: 'toan_cl_b001',
    lessonId: 'toan_cl_cd01',
    difficulty: 'van_dung',
    prompt:
      'Bài 1 (Người nói thật – Kẻ nói dối): Trên một hòn đảo chỉ có hai loại người: hiệp sĩ luôn nói thật, kẻ lừa luôn nói dối. Ba người A, B, C nói như sau:\n• A nói: “B là kẻ lừa.”\n• B nói: “C là kẻ lừa.”\n• C nói: “A và B đều là kẻ lừa.”\nHãy xác định xem mỗi người A, B, C là hiệp sĩ hay kẻ lừa.',
    leftColumnTitle: 'Người',
    rightColumnTitle: 'Loại người',
    pairs: [
      { left: 'Người A', right: 'Kẻ lừa' },
      { left: 'Người B', right: 'Hiệp sĩ' },
      { left: 'Người C', right: 'Kẻ lừa' },
    ],
    hints: {
      step1: 'Áp dụng phương pháp giả sử – tìm mâu thuẫn: thử giả sử A là hiệp sĩ rồi kiểm tra lời nói của B và C.',
      step2: 'Nếu A là hiệp sĩ thì B là kẻ lừa ⇒ C là hiệp sĩ ⇒ A và B đều là kẻ lừa (mâu thuẫn với giả sử A là hiệp sĩ!).',
      step3:
        'Giả sử A là hiệp sĩ: lời A đúng nên B là kẻ lừa; lời B sai nên C là hiệp sĩ; lời C đúng nên A và B đều là kẻ lừa (mâu thuẫn với giả sử A là hiệp sĩ).\nVậy A là kẻ lừa. Vì lời A sai nên B là hiệp sĩ. Vì lời B đúng nên C là kẻ lừa. Kiểm tra lời C (“A và B đều là kẻ lừa”): sai vì B là hiệp sĩ — hoàn toàn khớp!\nĐáp số: A là kẻ lừa, B là hiệp sĩ, C là kẻ lừa.',
    },
    rubricGuide: 'Đáp số: A là kẻ lừa, B là hiệp sĩ, C là kẻ lừa. Đúc kết: Với bài toán người nói thật – kẻ nói dối, luôn bắt đầu bằng cách giả sử một người là hiệp sĩ rồi suy luận theo dây chuyền; gặp mâu thuẫn thì đổi giả sử.',
  }),

  clMc({
    id: 'toan_cl_b002',
    lessonId: 'toan_cl_cd01',
    difficulty: 'van_dung',
    prompt:
      'Bài 2: Trên hòn đảo chỉ có hiệp sĩ (luôn nói thật) và kẻ lừa (luôn nói dối). Bốn người A, B, C, D nói:\n• A: “Trong bốn chúng tôi có đúng 1 kẻ lừa.”\n• B: “Trong bốn chúng tôi có đúng 2 kẻ lừa.”\n• C: “Trong bốn chúng tôi có đúng 3 kẻ lừa.”\n• D: “Trong bốn chúng tôi có đúng 4 kẻ lừa.”\nHỏi ai là hiệp sĩ?',
    options: ['Người A', 'Người B', 'Người C', 'Người D'],
    correctIndex: 2,
    explanation:
      'Bốn câu nói mâu thuẫn nhau từng đôi một nên có nhiều nhất 1 hiệp sĩ. Nếu cả 4 người đều là kẻ lừa (0 hiệp sĩ) thì câu của D (“có đúng 4 kẻ lừa”) lại đúng — vô lí! Vậy có đúng 1 hiệp sĩ và 3 kẻ lừa ⇒ người nói đúng chính là C. Đáp số: C là hiệp sĩ (A, B, D là kẻ lừa).',
    hints: {
      step1: 'Bốn phát biểu khẳng định 4 số lượng kẻ lừa khác nhau (1, 2, 3, 4) nên không thể có hai người cùng nói đúng.',
      step2: 'Xét hai trường hợp: có 0 hiệp sĩ (cả 4 đều lừa) hoặc có đúng 1 hiệp sĩ (và 3 kẻ lừa).',
      step3:
        'Nếu có 0 hiệp sĩ (tức 4 kẻ lừa) thì lời D đúng, mâu thuẫn vì D là kẻ lừa. Do đó phải có đúng 1 hiệp sĩ và 3 kẻ lừa. Người nói “có đúng 3 kẻ lừa” là C nên C là hiệp sĩ; A, B, D là kẻ lừa.\nĐáp số: C là hiệp sĩ.',
    },
  }),

  clFill({
    id: 'toan_cl_b003',
    lessonId: 'toan_cl_cd01',
    difficulty: 'nang_cao',
    prompt:
      'Bài 3: 20 người đứng thành một hàng dọc (mỗi người là hiệp sĩ luôn nói thật hoặc kẻ lừa luôn nói dối). Ai cũng nói: “Trong những người đứng trước tôi có ít nhất một kẻ lừa.” Hỏi trong hàng đó có bao nhiêu hiệp sĩ?',
    expression: 'Số hiệp sĩ trong hàng gồm 20 người = ?',
    steps: [
      {
        label: 'Số hiệp sĩ',
        placeholder: 'Nhập số',
        displayAnswer: '19',
        acceptedAnswers: clIntAccepted(19, 'hiệp sĩ'),
      },
    ],
    hints: {
      step1: 'Hãy xét người đặc biệt nhất trong hàng: người đứng đầu hàng (vị trí thứ 1)!',
      step2: 'Trước người đứng đầu hàng không có ai cả, nên câu “có ít nhất một kẻ lừa đứng trước tôi” chắc chắn sai.',
      step3:
        'Người đứng đầu hàng (vị trí 1) không có ai đứng trước nên câu nói của người này sai ⇒ người đứng đầu hàng là kẻ lừa.\nTừ người thứ 2 đến người thứ 20 (19 người còn lại), trước mỗi người đều có người thứ 1 là kẻ lừa nên câu nói của họ đều đúng ⇒ cả 19 người đó đều là hiệp sĩ.\nĐáp số: 19 hiệp sĩ.',
    },
    rubricGuide: 'Đáp số: 19 hiệp sĩ. Đúc kết: Với bài toán xếp hàng, hãy luôn xét “điểm biên” (người đầu hàng hoặc cuối hàng) trước.',
  }),

  clMatch({
    id: 'toan_cl_b004',
    lessonId: 'toan_cl_cd01',
    difficulty: 'van_dung',
    prompt:
      'Bài 4: Trên hòn đảo hiệp sĩ (nói thật) và kẻ lừa (nói dối), ba người A, B, C nói:\n• A: “Tôi và B cùng loại.”\n• B: “C là hiệp sĩ.”\n• C: “A và B khác loại.”\nHãy xác định mỗi người A, B, C là hiệp sĩ hay kẻ lừa.',
    leftColumnTitle: 'Người',
    rightColumnTitle: 'Loại người',
    pairs: [
      { left: 'Người A', right: 'Kẻ lừa' },
      { left: 'Người B', right: 'Hiệp sĩ' },
      { left: 'Người C', right: 'Hiệp sĩ' },
    ],
    hints: {
      step1: 'Xét phát biểu của A (“Tôi và B cùng loại”) theo hai trường hợp A là hiệp sĩ hoặc A là kẻ lừa.',
      step2: 'Dù A là hiệp sĩ hay kẻ lừa, B cũng đều là hiệp sĩ! Từ đó suy ngay ra C và kiểm tra lại lời C.',
      step3:
        '• Nếu A là hiệp sĩ ⇒ A và B cùng loại ⇒ B là hiệp sĩ ⇒ lời B đúng nên C là hiệp sĩ ⇒ lời C đúng nên A và B khác loại (mâu thuẫn!).\n• Vậy A là kẻ lừa ⇒ lời A sai nên A và B khác loại ⇒ B là hiệp sĩ ⇒ lời B đúng nên C là hiệp sĩ ⇒ lời C (“A và B khác loại”) đúng — khớp hoàn toàn!\nĐáp số: A là kẻ lừa; B và C là hiệp sĩ.',
    },
    rubricGuide: 'Đáp số: A là kẻ lừa; B và C là hiệp sĩ. Đúc kết: Phát biểu “Tôi và X cùng loại” luôn khẳng định X là hiệp sĩ bất kể người nói là ai.',
  }),

  clMatch({
    id: 'toan_cl_b005',
    lessonId: 'toan_cl_cd01',
    difficulty: 'van_dung',
    prompt:
      'Bài 5: Trên hòn đảo hiệp sĩ (nói thật) và kẻ lừa (nói dối), ba người A, B, C nói:\n• A: “Trong ba chúng ta có đúng một hiệp sĩ.”\n• B: “A là kẻ lừa.”\n• C: “A và B cùng loại.”\nHãy xác định mỗi người A, B, C là hiệp sĩ hay kẻ lừa.',
    leftColumnTitle: 'Người',
    rightColumnTitle: 'Loại người',
    pairs: [
      { left: 'Người A', right: 'Hiệp sĩ' },
      { left: 'Người B', right: 'Kẻ lừa' },
      { left: 'Người C', right: 'Kẻ lừa' },
    ],
    hints: {
      step1: 'So sánh lời nói của B (“A là kẻ lừa”) để thấy A và B chắc chắn khác loại.',
      step2: 'Vì A và B khác loại nên trong hai người A, B có đúng 1 hiệp sĩ và 1 kẻ lừa; hơn nữa câu của C (“A và B cùng loại”) chắc chắn sai.',
      step3:
        'Nếu A là hiệp sĩ ⇒ B nói sai nên B là kẻ lừa ⇒ C nói sai (“A và B cùng loại”) nên C là kẻ lừa ⇒ trong 3 người có đúng 1 hiệp sĩ (là A), khớp với lời A!\nNếu A là kẻ lừa ⇒ B nói đúng nên B là hiệp sĩ ⇒ A và B khác loại nên C nói sai ⇒ C là kẻ lừa ⇒ có đúng 1 hiệp sĩ (là B), khi đó lời A lại đúng (mâu thuẫn vì A là kẻ lừa!).\nĐáp số: A là hiệp sĩ; B và C là kẻ lừa.',
    },
    rubricGuide: 'Đáp số: A là hiệp sĩ; B và C là kẻ lừa.',
  }),

  clMc({
    id: 'toan_cl_b006',
    lessonId: 'toan_cl_cd01',
    difficulty: 'nang_cao',
    prompt:
      'Bài 6: Trên hòn đảo hiệp sĩ (nói thật) và kẻ lừa (nói dối), hai người A và B nói về nhau và về người thứ ba là C:\n• A nói: “B là kẻ lừa.”\n• B nói: “A và C cùng loại.”\nHỏi C là hiệp sĩ hay kẻ lừa?',
    options: [
      'C là kẻ lừa',
      'C là hiệp sĩ',
      'Không đủ dữ kiện để xác định C',
      'C có thể là hiệp sĩ hoặc kẻ lừa tùy vào A',
    ],
    correctIndex: 0,
    explanation:
      'Xét đủ cả hai trường hợp của A:\n• Nếu A là hiệp sĩ ⇒ lời A đúng nên B là kẻ lừa ⇒ lời B sai nên A và C khác loại ⇒ C là kẻ lừa.\n• Nếu A là kẻ lừa ⇒ lời A sai nên B là hiệp sĩ ⇒ lời B đúng nên A và C cùng loại ⇒ C cũng là kẻ lừa.\nTrong mọi trường hợp, C luôn là kẻ lừa! Đáp số: C là kẻ lừa.',
    hints: {
      step1: 'Ta không cần xác định riêng A hay B — hãy thử cả hai khả năng: A là hiệp sĩ và A là kẻ lừa.',
      step2: 'Kiểm tra xem ở cả hai khả năng đó, loại của C có giống nhau không.',
      step3:
        '• Trường hợp 1: A là hiệp sĩ ⇒ B là kẻ lừa ⇒ A và C khác loại ⇒ C là kẻ lừa.\n• Trường hợp 2: A là kẻ lừa ⇒ B là hiệp sĩ ⇒ A và C cùng loại ⇒ C là kẻ lừa.\nCả hai trường hợp đều cho kết quả duy nhất: C là kẻ lừa.\nĐáp số: C là kẻ lừa.',
    },
  }),

  clMatch({
    id: 'toan_cl_b007',
    lessonId: 'toan_cl_cd01',
    difficulty: 'van_dung',
    prompt:
      'Bài 7: Trên hòn đảo hiệp sĩ (nói thật) và kẻ lừa (nói dối), ba người A, B, C nói:\n• A: “Trong ba chúng ta có đúng 1 kẻ lừa.”\n• B: “Trong ba chúng ta có đúng 2 kẻ lừa.”\n• C: “Cả ba chúng ta đều là kẻ lừa.”\nHãy xác định mỗi người A, B, C là hiệp sĩ hay kẻ lừa.',
    leftColumnTitle: 'Người',
    rightColumnTitle: 'Loại người',
    pairs: [
      { left: 'Người A', right: 'Kẻ lừa' },
      { left: 'Người B', right: 'Hiệp sĩ' },
      { left: 'Người C', right: 'Kẻ lừa' },
    ],
    hints: {
      step1: 'Nhận xét ngay về câu của C: “Cả ba chúng ta đều là kẻ lừa.”',
      step2: 'Nếu C nói thật thì cả 3 là kẻ lừa (vô lí với C là hiệp sĩ). Vậy C là kẻ lừa; hơn nữa câu của A và B mâu thuẫn nên có tối đa 1 hiệp sĩ.',
      step3:
        '• Không thể có 3 kẻ lừa vì khi đó lời C sẽ đúng (vô lí).\n• Ba câu nói đôi một mâu thuẫn nên có nhiều nhất 1 hiệp sĩ. Vì không thể có 0 hiệp sĩ nên có đúng 1 hiệp sĩ và 2 kẻ lừa.\n• Người nói “có đúng 2 kẻ lừa” là B ⇒ B là hiệp sĩ; A và C là kẻ lừa.\nĐáp số: B là hiệp sĩ; A và C là kẻ lừa.',
    },
    rubricGuide: 'Đáp số: B là hiệp sĩ; A và C là kẻ lừa.',
  }),

  clFill({
    id: 'toan_cl_b008',
    lessonId: 'toan_cl_cd01',
    difficulty: 'nang_cao',
    prompt:
      'Bài 8: 5 người ngồi quanh một bàn tròn (mỗi người là hiệp sĩ luôn nói thật hoặc kẻ lừa luôn nói dối). Ai cũng nói: “Hai người ngồi cạnh tôi đều là kẻ lừa.” Hỏi có bao nhiêu hiệp sĩ ngồi quanh bàn tròn đó?',
    expression: 'Số hiệp sĩ quanh bàn tròn 5 người = ?',
    steps: [
      {
        label: 'Số hiệp sĩ',
        placeholder: 'Nhập số',
        displayAnswer: '2',
        acceptedAnswers: clIntAccepted(2, 'hiệp sĩ'),
      },
    ],
    hints: {
      step1: 'Gọi số hiệp sĩ là k (số kẻ lừa là 5 − k). Xét hai điều kiện về cách ngồi của hiệp sĩ và kẻ lừa.',
      step2: 'Hai hiệp sĩ không thể ngồi cạnh nhau (nên k ≤ 5 − k). Ba kẻ lừa liên tiếp cũng không thể xảy ra vì kẻ lừa ở giữa sẽ nói thật! Do đó giữa hai hiệp sĩ chỉ có 1 hoặc 2 kẻ lừa (nên 5 − k ≤ 2 × k).',
      step3:
        '• Hai hiệp sĩ không thể ngồi cạnh nhau ⇒ số kẻ lừa ≥ số hiệp sĩ ⇒ 5 − k ≥ k ⇒ 2 × k ≤ 5 ⇒ k ≤ 2.\n• Không thể có 3 kẻ lừa ngồi liên tiếp (vì kẻ lừa ở giữa có hai bên đều là kẻ lừa nên lại nói thật — vô lí) ⇒ giữa hai hiệp sĩ liên tiếp có nhiều nhất 2 kẻ lừa ⇒ 5 − k ≤ 2 × k ⇒ 3 × k ≥ 5 ⇒ k ≥ 2.\nSuy ra k = 2 (thứ tự ngồi: Hiệp sĩ – Lừa – Hiệp sĩ – Lừa – Lừa).\nĐáp số: 2 hiệp sĩ.',
    },
    rubricGuide: 'Đáp số: 2 hiệp sĩ (cách xếp: H, L, H, L, L). Đúc kết: Trên vòng tròn, chặn hai đầu k ≤ n − k ≤ 2 × k.',
  }),

  clMc({
    id: 'toan_cl_b009',
    lessonId: 'toan_cl_cd01',
    difficulty: 'nang_cao',
    prompt:
      'Bài 9: 6 người ngồi quanh một bàn tròn (mỗi người là hiệp sĩ hoặc kẻ lừa). Ai cũng nói: “Hai người ngồi cạnh tôi đều là kẻ lừa.” Hỏi có thể có bao nhiêu hiệp sĩ? Tìm tất cả các khả năng.',
    options: ['2 hoặc 3 hiệp sĩ', 'Chỉ có thể là 3 hiệp sĩ', 'Chỉ có thể là 2 hiệp sĩ', '1, 2 hoặc 3 hiệp sĩ'],
    correctIndex: 0,
    explanation:
      'Gọi số hiệp sĩ là k (số kẻ lừa là 6 − k). Hai hiệp sĩ không ngồi cạnh nhau ⇒ k ≤ 6 − k ⇒ k ≤ 3. Không có 3 kẻ lừa liên tiếp ⇒ 6 − k ≤ 2 × k ⇒ 3 × k ≥ 6 ⇒ k ≥ 2. Thử cả hai giá trị:\n• k = 2: xếp H – L – L – H – L – L (thỏa mãn).\n• k = 3: xếp H – L – H – L – H – L (thỏa mãn).\nĐáp số: 2 hoặc 3 hiệp sĩ.',
    hints: {
      step1: 'Tương tự Bài 8, gọi số hiệp sĩ là k và lập hai điều kiện chặn trên – chặn dưới cho k.',
      step2: 'Hai hiệp sĩ không ngồi cạnh nhau ⇒ 2 × k ≤ 6 (k ≤ 3). Không có 3 kẻ lừa liên tiếp ⇒ 6 − k ≤ 2 × k (k ≥ 2).',
      step3:
        'Ta có 2 ≤ k ≤ 3 nên k ∈ {2; 3}. Kiểm tra cách xếp quanh bàn tròn:\n• Với k = 2: H, L, L, H, L, L — mỗi hiệp sĩ cạnh 2 kẻ lừa, mỗi kẻ lừa cạnh ít nhất 1 hiệp sĩ (đúng).\n• Với k = 3: H, L, H, L, H, L — xen kẽ hoàn hảo (đúng).\nĐáp số: 2 hoặc 3 hiệp sĩ.',
    },
  }),

  clFill({
    id: 'toan_cl_b010',
    lessonId: 'toan_cl_cd01',
    difficulty: 'nang_cao',
    prompt:
      'Bài 10: Trong lớp có 100 bạn (mỗi bạn chỉ luôn nói thật hoặc luôn nói dối), đánh số từ 1 đến 100. Bạn thứ k nói: “Trong 100 bạn chúng tôi có đúng k bạn nói dối” (với k = 1, 2, …, 100). Hỏi bạn thứ mấy là người nói thật?',
    expression: 'Bạn nói thật là bạn thứ mấy?',
    steps: [
      {
        label: 'Số thứ tự của bạn nói thật',
        placeholder: 'Nhập số',
        displayAnswer: '99',
        acceptedAnswers: clIntAccepted(99, 'bạn thứ 99'),
      },
    ],
    hints: {
      step1: '100 câu nói khẳng định 100 số lượng người nói dối khác nhau (1, 2, …, 100) nên nhiều nhất chỉ có 1 bạn nói thật.',
      step2: 'Nếu cả 100 bạn đều nói dối thì lời bạn thứ 100 (“có đúng 100 bạn nói dối”) lại đúng — mâu thuẫn!',
      step3:
        '• 100 phát biểu mâu thuẫn nhau từng đôi một nên có tối đa 1 bạn nói thật.\n• Không thể có 0 bạn nói thật (tức 100 bạn nói dối), vì khi đó bạn thứ 100 lại nói đúng.\n• Vậy có đúng 1 bạn nói thật và 99 bạn nói dối ⇒ người nói đúng là bạn thứ 99.\nĐáp số: Bạn thứ 99.',
    },
    rubricGuide: 'Đáp số: Bạn thứ 99. Đúc kết: Tổng quát với n bạn, bạn nói thật luôn là bạn thứ n − 1.',
  }),

  clFill({
    id: 'toan_cl_b011',
    lessonId: 'toan_cl_cd01',
    difficulty: 'nang_cao',
    prompt:
      'Bài 11: 10 người đứng thành hàng ngang, đánh số từ trái sang phải là 1, 2, 3, …, 10 (mỗi người là hiệp sĩ luôn nói thật hoặc kẻ lừa luôn nói dối). Mỗi người đều nói: “Trong những người đứng bên trái tôi, số kẻ lừa nhiều hơn số hiệp sĩ.” Hỏi người đứng thứ 10 là hiệp sĩ hay kẻ lừa và trong 10 người có bao nhiêu kẻ lừa?',
    expression: 'Xác định người thứ 10 và tổng số kẻ lừa trong 10 người',
    steps: [
      {
        label: 'Người thứ 10 là (Hiệp sĩ / Kẻ lừa)',
        placeholder: 'Ví dụ: Hiệp sĩ',
        displayAnswer: 'Hiệp sĩ',
        acceptedAnswers: ['Hiệp sĩ', 'hiệp sĩ', 'hiep si', 'Hiep si'],
      },
      {
        label: 'Tổng số kẻ lừa',
        placeholder: 'Nhập số',
        displayAnswer: '5',
        acceptedAnswers: clIntAccepted(5, 'kẻ lừa'),
      },
    ],
    hints: {
      step1: 'Xét lần lượt từ trái sang phải: người thứ 1, người thứ 2, người thứ 3, …',
      step2: 'Bên trái người 1 có 0 kẻ lừa và 0 hiệp sĩ (không nhiều hơn) ⇒ người 1 là kẻ lừa. Bên trái người 2 có 1 kẻ lừa, 0 hiệp sĩ ⇒ người 2 là hiệp sĩ. Tiếp tục quy nạp!',
      step3:
        '• Người 1: bên trái có 0 L, 0 H (0 không lớn hơn 0) ⇒ sai ⇒ người 1 là kẻ lừa (L).\n• Người 2: bên trái có 1 L, 0 H (1 > 0) ⇒ đúng ⇒ người 2 là hiệp sĩ (H).\n• Người 3: bên trái có 1 L, 1 H (1 = 1) ⇒ sai ⇒ người 3 là kẻ lừa (L).\n• Người 4: bên trái có 2 L, 1 H (2 > 1) ⇒ đúng ⇒ người 4 là hiệp sĩ (H).\nCứ như vậy xen kẽ: các vị trí lẻ (1, 3, 5, 7, 9) là kẻ lừa; các vị trí chẵn (2, 4, 6, 8, 10) là hiệp sĩ.\nVậy người thứ 10 là hiệp sĩ và có đúng 5 kẻ lừa.\nĐáp số: Người thứ 10 là hiệp sĩ; có 5 kẻ lừa.',
    },
    rubricGuide: 'Đáp số: Người thứ 10 là hiệp sĩ; có 5 kẻ lừa (vị trí lẻ là kẻ lừa, vị trí chẵn là hiệp sĩ).',
  }),

  clFill({
    id: 'toan_cl_b012',
    lessonId: 'toan_cl_cd01',
    difficulty: 'nang_cao',
    prompt:
      'Bài 12: Trong căn phòng có 10 người, biết rằng có ít nhất 1 hiệp sĩ (hiệp sĩ luôn nói thật, kẻ lừa luôn nói dối). Ai cũng nói: “Trong 9 người còn lại, số hiệp sĩ gấp đôi số kẻ lừa.” Hỏi trong phòng có bao nhiêu hiệp sĩ?',
    expression: 'Số hiệp sĩ trong phòng (10 người) = ?',
    steps: [
      {
        label: 'Số hiệp sĩ',
        placeholder: 'Nhập số',
        displayAnswer: '7',
        acceptedAnswers: clIntAccepted(7, 'hiệp sĩ'),
      },
    ],
    hints: {
      step1: 'Vì có ít nhất 1 hiệp sĩ nên chọn một hiệp sĩ X nào đó; lời nói của X chắc chắn đúng!',
      step2: 'Gọi tổng số hiệp sĩ là k (thì số kẻ lừa là 10 − k). Trong 9 người còn lại ngoài X có (k − 1) hiệp sĩ và (10 − k) kẻ lừa.',
      step3:
        'Xét một hiệp sĩ X (tồn tại theo đề bài). Vì X nói thật nên trong 9 người còn lại, số hiệp sĩ là k − 1 và số kẻ lừa là 10 − k thỏa mãn:\nk − 1 = 2 × (10 − k) = 20 − 2 × k ⇒ 3 × k = 21 ⇒ k = 7.\nKiểm tra kẻ lừa: trong 9 người còn lại ngoài 1 kẻ lừa có 7 hiệp sĩ và 2 kẻ lừa (7 ≠ 2 × 2 = 4) nên kẻ lừa nói sai — hoàn toàn khớp!\nĐáp số: 7 hiệp sĩ.',
    },
    rubricGuide: 'Đáp số: 7 hiệp sĩ (và 3 kẻ lừa).',
  }),

  clFill({
    id: 'toan_cl_b013',
    lessonId: 'toan_cl_cd01',
    difficulty: 'nang_cao',
    prompt:
      'Bài 13: 8 người ngồi quanh một bàn tròn (mỗi người là hiệp sĩ luôn nói thật hoặc kẻ lừa luôn nói dối). Ai cũng nói: “Người ngồi bên trái tôi là hiệp sĩ, còn người ngồi bên phải tôi là kẻ lừa.” Hỏi có bao nhiêu hiệp sĩ?',
    expression: 'Số hiệp sĩ quanh bàn tròn 8 người = ?',
    steps: [
      {
        label: 'Số hiệp sĩ',
        placeholder: 'Nhập số',
        displayAnswer: '0',
        acceptedAnswers: clIntAccepted(0, 'hiệp sĩ'),
      },
    ],
    hints: {
      step1: 'Giả sử có ít nhất 1 hiệp sĩ A ngồi quanh bàn tròn. Hãy nhìn sang người ngồi bên trái A!',
      step2: 'Nếu A là hiệp sĩ thì người bên trái A là hiệp sĩ (gọi là B). Khi đó người bên phải B chính là A (hiệp sĩ), mâu thuẫn với lời của B!',
      step3:
        'Giả sử có ít nhất 1 hiệp sĩ A. Vì A nói thật nên người ngồi bên trái A (gọi là B) là hiệp sĩ.\nKhi đó B cũng nói thật, nên người ngồi bên phải B phải là kẻ lừa. Nhưng người ngồi bên phải B chính là A (đang là hiệp sĩ) — mâu thuẫn!\nVậy không có hiệp sĩ nào cả (cả 8 người đều là kẻ lừa; mỗi kẻ lừa có hai bên đều là kẻ lừa nên câu nói đều sai — hợp lí).\nĐáp số: 0 hiệp sĩ.',
    },
    rubricGuide: 'Đáp số: 0 hiệp sĩ (cả 8 người đều là kẻ lừa).',
  }),

  clFill({
    id: 'toan_cl_b014',
    lessonId: 'toan_cl_cd01',
    difficulty: 'nang_cao',
    prompt:
      'Bài 14: 6 người xếp theo thứ tự 1, 2, 3, 4, 5, 6 (mỗi người là hiệp sĩ luôn nói thật hoặc kẻ lừa luôn nói dối). Người thứ i nói: “Trong sáu chúng ta có ít nhất i kẻ lừa” (với i = 1, 2, 3, 4, 5, 6). Hỏi trong 6 người có bao nhiêu kẻ lừa?',
    expression: 'Số kẻ lừa trong 6 người = ?',
    steps: [
      {
        label: 'Số kẻ lừa',
        placeholder: 'Nhập số',
        displayAnswer: '3',
        acceptedAnswers: clIntAccepted(3, 'kẻ lừa'),
      },
    ],
    hints: {
      step1: 'Gọi k là số kẻ lừa thực sự trong 6 người (0 ≤ k ≤ 6). Với k cố định, những người nào sẽ nói đúng?',
      step2: 'Người thứ i nói “có ít nhất i kẻ lừa” sẽ nói ĐÚNG khi và chỉ khi i ≤ k, và nói SAI khi i > k.',
      step3:
        'Gọi k là số kẻ lừa thực sự trong 6 người. Câu nói “có ít nhất i kẻ lừa” đúng với các người có i ≤ k (tức có đúng k người nói thật, là các hiệp sĩ) và sai với các người có i > k (tức có 6 − k người nói dối, là các kẻ lừa).\nVì số kẻ lừa bằng k nên ta có: 6 − k = k ⇒ 2 × k = 6 ⇒ k = 3.\nKiểm tra: k = 3 ⇒ người 1, 2, 3 nói đúng (3 hiệp sĩ); người 4, 5, 6 nói sai (3 kẻ lừa) — chính xác!\nĐáp số: 3 kẻ lừa.',
    },
    rubricGuide: 'Đáp số: 3 kẻ lừa (người 1, 2, 3 là hiệp sĩ; người 4, 5, 6 là kẻ lừa).',
  }),

  // =========================================================================
  // CHỦ ĐỀ 2: BẢNG SUY LUẬN – SẮP XẾP – LOẠI TRỪ (Bài 15 → Bài 28)
  // =========================================================================
  clMatch({
    id: 'toan_cl_b015',
    lessonId: 'toan_cl_cd02',
    difficulty: 'van_dung',
    prompt:
      'Bài 15: Bốn bạn An, Bình, Cường, Dũng xếp thành một hàng dọc (từ vị trí 1 đứng đầu hàng đến vị trí 4 đứng cuối hàng). Biết rằng:\n• An không đứng cuối hàng.\n• Bình đứng ngay sau Cường.\n• Dũng không đứng cạnh Bình.\n• Bình không đứng cuối hàng.\nHãy xác định thứ tự đứng của bốn bạn từ đầu hàng đến cuối hàng.',
    leftColumnTitle: 'Vị trí trong hàng',
    rightColumnTitle: 'Tên bạn',
    pairs: [
      { left: 'Vị trí 1 (đầu hàng)', right: 'Cường' },
      { left: 'Vị trí 2', right: 'Bình' },
      { left: 'Vị trí 3', right: 'An' },
      { left: 'Vị trí 4 (cuối hàng)', right: 'Dũng' },
    ],
    hints: {
      step1: 'Gộp cặp liền nhau “(Cường – Bình)” lại thành một khối và xem khối này có thể đặt ở đâu.',
      step2: 'An và Bình đều không đứng cuối hàng; Cường đứng trước Bình nên Cường cũng không đứng cuối hàng ⇒ Dũng chắc chắn đứng vị trí 4!',
      step3:
        '• An không đứng cuối, Bình không đứng cuối, Cường đứng trước Bình nên Cường cũng không đứng cuối ⇒ Dũng đứng vị trí 4 (cuối hàng).\n• Vì Dũng không đứng cạnh Bình nên Bình không thể ở vị trí 3 ⇒ cặp (Cường, Bình) chỉ có thể đứng ở vị trí (1, 2).\n• Vị trí 3 còn lại là An.\nThứ tự từ đầu đến cuối hàng: Cường, Bình, An, Dũng.\nĐáp số: Cường, Bình, An, Dũng.',
    },
    rubricGuide: 'Đáp số: Cường, Bình, An, Dũng.',
  }),

  clFill({
    id: 'toan_cl_b016',
    lessonId: 'toan_cl_cd02',
    difficulty: 'van_dung',
    prompt:
      'Bài 16: Điền các chữ cái A, B, C vào bảng 3 × 3 (như hình vẽ) sao cho mỗi hàng và mỗi cột đều có đủ ba chữ cái A, B, C. Biết ô (hàng 1, cột 1) là A và ô (hàng 2, cột 2) là B. Hãy ghi kết quả điền của từng hàng (viết liền 3 chữ cái, ví dụ: ACB).',
    image: 'cl_b016_bang_3x3.svg',
    imageCaption: 'Hình vẽ Bài 16: Bảng 3 × 3 điền A, B, C với A ở (1, 1) và B ở (2, 2).',
    expression: 'Bảng 3 × 3: mỗi hàng và mỗi cột đều có đủ A, B, C',
    steps: [
      {
        label: 'Hàng 1 (3 chữ cái liền nhau)',
        placeholder: 'Ví dụ: ACB',
        displayAnswer: 'ACB',
        acceptedAnswers: ['ACB', 'acb', 'A C B', 'A, C, B'],
      },
      {
        label: 'Hàng 2 (3 chữ cái liền nhau)',
        placeholder: 'Ví dụ: CBA',
        displayAnswer: 'CBA',
        acceptedAnswers: ['CBA', 'cba', 'C B A', 'C, B, A'],
      },
      {
        label: 'Hàng 3 (3 chữ cái liền nhau)',
        placeholder: 'Ví dụ: BAC',
        displayAnswer: 'BAC',
        acceptedAnswers: ['BAC', 'bac', 'B A C', 'B, A, C'],
      },
    ],
    hints: {
      step1: 'Xét ô (hàng 1, cột 2): cùng hàng 1 đã có A, cùng cột 2 đã có B!',
      step2: 'Suy ra ô (1, 2) bắt buộc là C ⇒ ô (1, 3) là B. Sau đó điền tiếp cột 2 và các ô còn lại.',
      step3:
        '• Ô (1, 2) khác A (hàng 1) và khác B (cột 2) ⇒ ô (1, 2) = C ⇒ ô (1, 3) = B.\n• Cột 2 đã có C, B ⇒ ô (3, 2) = A.\n• Ô (2, 1) khác A (cột 1) và khác B (hàng 2) ⇒ ô (2, 1) = C ⇒ ô (2, 3) = A.\n• Hàng 3 còn lại: ô (3, 1) = B, ô (3, 3) = C.\nKết quả: Hàng 1: ACB; Hàng 2: CBA; Hàng 3: BAC.\nĐáp số: Hàng 1: ACB; Hàng 2: CBA; Hàng 3: BAC.',
    },
    rubricGuide: 'Đáp số: Hàng 1: ACB; Hàng 2: CBA; Hàng 3: BAC.',
  }),

  clMatch({
    id: 'toan_cl_b017',
    lessonId: 'toan_cl_cd02',
    difficulty: 'co_ban',
    prompt:
      'Bài 17: Năm bạn An, Bình, Cường, Dũng, Hoa thi chạy (không có hai bạn nào về đích cùng lúc). Biết:\n• Cường về sau Hoa nhưng về trước Dũng.\n• An về sau Dũng.\n• Bình về sau An.\nHãy sắp xếp thứ tự về đích của năm bạn từ thứ 1 đến thứ 5.',
    leftColumnTitle: 'Thứ tự về đích',
    rightColumnTitle: 'Tên bạn',
    pairs: [
      { left: 'Về đích thứ 1', right: 'Hoa' },
      { left: 'Về đích thứ 2', right: 'Cường' },
      { left: 'Về đích thứ 3', right: 'Dũng' },
      { left: 'Về đích thứ 4', right: 'An' },
      { left: 'Về đích thứ 5', right: 'Bình' },
    ],
    hints: {
      step1: 'Biểu diễn quan hệ “về trước” bằng mũi tên “→” để nối chuỗi các bạn lại.',
      step2: 'Ta có: Hoa → Cường → Dũng; Dũng → An; An → Bình.',
      step3:
        'Nối các quan hệ về trước: Hoa → Cường → Dũng → An → Bình.\nThứ tự về đích từ nhất đến năm là: Hoa, Cường, Dũng, An, Bình.\nĐáp số: Hoa, Cường, Dũng, An, Bình.',
    },
    rubricGuide: 'Đáp số: Hoa, Cường, Dũng, An, Bình.',
  }),

  clMatch({
    id: 'toan_cl_b018',
    lessonId: 'toan_cl_cd02',
    difficulty: 'van_dung',
    prompt:
      'Bài 18: Năm bạn An, Bình, Cường, Dũng, Em xếp thành một hàng dọc. Biết:\n• An đứng trước Bình.\n• Em đứng sau Bình.\n• Cường đứng sau Em.\n• Cường và Dũng đứng cạnh nhau.\n• Dũng không đứng cuối hàng.\nHãy xác định thứ tự đứng của năm bạn từ vị trí 1 (đầu hàng) đến vị trí 5 (cuối hàng).',
    leftColumnTitle: 'Vị trí đứng',
    rightColumnTitle: 'Tên bạn',
    pairs: [
      { left: 'Vị trí 1 (đầu hàng)', right: 'An' },
      { left: 'Vị trí 2', right: 'Bình' },
      { left: 'Vị trí 3', right: 'Em' },
      { left: 'Vị trí 4', right: 'Dũng' },
      { left: 'Vị trí 5 (cuối hàng)', right: 'Cường' },
    ],
    hints: {
      step1: 'Từ 3 dữ kiện đầu, nối thứ tự tương đối của 4 bạn An, Bình, Em, Cường: An → Bình → Em → Cường.',
      step2: 'Cường và Dũng đứng cạnh nhau, mà Dũng không đứng cuối hàng ⇒ Dũng phải đứng ngay trước Cường!',
      step3:
        '• Thứ tự 4 bạn: An → Bình → Em → Cường.\n• Dũng đứng cạnh Cường nên Dũng đứng ngay trước Cường hoặc ngay sau Cường.\n• Nếu Dũng đứng sau Cường thì Dũng đứng cuối hàng (vị trí 5), trái với đề bài.\n• Vậy Dũng đứng ngay trước Cường, tức xen giữa Em và Cường.\nThứ tự đúng: An, Bình, Em, Dũng, Cường.\nĐáp số: An, Bình, Em, Dũng, Cường.',
    },
    rubricGuide: 'Đáp số: An, Bình, Em, Dũng, Cường.',
  }),

  clMatch({
    id: 'toan_cl_b019',
    lessonId: 'toan_cl_cd02',
    difficulty: 'van_dung',
    prompt:
      'Bài 19: Ba bạn An, Bình, Cường chơi ba môn thể thao khác nhau: bóng đá, bơi, cờ vua và mặc ba màu áo khác nhau: đỏ, xanh, vàng. Biết:\n(1) Bạn chơi cờ vua mặc áo xanh.\n(2) An không mặc áo vàng và không chơi bơi.\n(3) Bình không chơi cờ vua.\n(4) An không chơi cờ vua.\nHãy ghép đúng mỗi bạn với môn thể thao và màu áo tương ứng.',
    leftColumnTitle: 'Tên bạn',
    rightColumnTitle: 'Môn thể thao – Màu áo',
    pairs: [
      { left: 'An', right: 'Bóng đá – Áo đỏ' },
      { left: 'Bình', right: 'Bơi – Áo vàng' },
      { left: 'Cường', right: 'Cờ vua – Áo xanh' },
    ],
    hints: {
      step1: 'Dùng dữ kiện (3) và (4) để tìm ngay bạn chơi cờ vua!',
      step2: 'An và Bình đều không chơi cờ vua ⇒ Cường chơi cờ vua, và theo (1) Cường mặc áo xanh.',
      step3:
        '• Từ (3) và (4): Cường chơi cờ vua. Theo (1), Cường mặc áo xanh.\n• Theo (2): An không chơi bơi và không chơi cờ vua ⇒ An chơi bóng đá ⇒ Bình chơi bơi.\n• Còn hai màu áo đỏ và vàng cho An và Bình. Theo (2), An không mặc áo vàng ⇒ An mặc áo đỏ, Bình mặc áo vàng.\nĐáp số: An: bóng đá, áo đỏ; Bình: bơi, áo vàng; Cường: cờ vua, áo xanh.',
    },
    rubricGuide: 'Đáp số: An: bóng đá – đỏ; Bình: bơi – vàng; Cường: cờ vua – xanh.',
  }),

  clFill({
    id: 'toan_cl_b020',
    lessonId: 'toan_cl_cd02',
    difficulty: 'nang_cao',
    prompt:
      'Bài 20: Hoàn thành bảng Sudoku 4 × 4 (như hình vẽ) với các số 1, 2, 3, 4 sao cho mỗi hàng, mỗi cột và mỗi ô vuông con 2 × 2 đều chứa đủ 4 số 1, 2, 3, 4. Hãy điền dãy 4 chữ số (viết liền) của từng hàng từ hàng 1 đến hàng 4.',
    image: 'cl_b020_sudoku_4x4.svg',
    imageCaption: 'Hình vẽ Bài 20: Sudoku 4 × 4 (ô cho trước: 2, 1 ở hàng 1; 3, 2 ở hàng 2; 1, 4 ở hàng 3; 4, 3 ở hàng 4).',
    expression: 'Sudoku 4 × 4: mỗi hàng, cột và khối 2 × 2 có đủ 1, 2, 3, 4',
    steps: [
      {
        label: 'Hàng 1 (4 chữ số liền nhau)',
        placeholder: 'Ví dụ: 4231',
        displayAnswer: '4231',
        acceptedAnswers: ['4231', '4 2 3 1'],
      },
      {
        label: 'Hàng 2 (4 chữ số liền nhau)',
        placeholder: 'Ví dụ: 3142',
        displayAnswer: '3142',
        acceptedAnswers: ['3142', '3 1 4 2'],
      },
      {
        label: 'Hàng 3 (4 chữ số liền nhau)',
        placeholder: 'Ví dụ: 1324',
        displayAnswer: '1324',
        acceptedAnswers: ['1324', '1 3 2 4'],
      },
      {
        label: 'Hàng 4 (4 chữ số liền nhau)',
        placeholder: 'Ví dụ: 2413',
        displayAnswer: '2413',
        acceptedAnswers: ['2413', '2 4 1 3'],
      },
    ],
    hints: {
      step1: 'Bắt đầu từ khối 2 × 2 góc trên trái và góc trên phải, kết hợp cột 1 và cột 4.',
      step2: 'Cột 4 đã có 1, 2, 4 ⇒ ô (4, 4) = 3 (đã cho) — kiểm tra cột 1 có 3, 1 nên 2 và 4 điền vào (1, 1) và (4, 1); vì hàng 4 đã có 4 nên (4, 1) = 2, (1, 1) = 4!',
      step3:
        '• Cột 1 thiếu 2 và 4; hàng 4 đã có 4 ⇒ ô (4, 1) = 2, ô (1, 1) = 4.\n• Khối trên trái đã có 4, 2, 3 ⇒ ô (2, 2) = 1.\n• Cột 2 đã có 2, 1, 4 ⇒ ô (3, 2) = 3.\n• Hàng 3 đã có 1, 3, 4 ⇒ ô (3, 3) = 2.\n• Hàng 4 đã có 2, 4, 3 ⇒ ô (4, 3) = 1.\n• Hàng 1 còn (1, 3) = 3; Hàng 2 còn (2, 3) = 4.\nKết quả: 4231 / 3142 / 1324 / 2413.\nĐáp số: Hàng 1: 4231; Hàng 2: 3142; Hàng 3: 1324; Hàng 4: 2413.',
    },
    rubricGuide: 'Đáp số: 4231 / 3142 / 1324 / 2413.',
  }),

  clFill({
    id: 'toan_cl_b021',
    lessonId: 'toan_cl_cd02',
    difficulty: 'nang_cao',
    prompt:
      'Bài 21: Điền các số 1, 2, 3, 4 vào bảng Sudoku 4 × 4 (như hình vẽ) sao cho mỗi hàng, mỗi cột và mỗi khối 2 × 2 đều chứa đủ 1, 2, 3, 4. Ghi dãy 4 chữ số viết liền của từng hàng.',
    image: 'cl_b021_sudoku_4x4.svg',
    imageCaption: 'Hình vẽ Bài 21: Sudoku 4 × 4 với 5 số cho trước: (1,2)=3; (2,3)=3; (2,4)=1; (3,1)=3; (3,2)=4.',
    expression: 'Sudoku 4 × 4: mỗi hàng, cột và khối 2 × 2 có đủ 1, 2, 3, 4',
    steps: [
      {
        label: 'Hàng 1 (4 chữ số liền nhau)',
        placeholder: 'Ví dụ: 1324',
        displayAnswer: '1324',
        acceptedAnswers: ['1324', '1 3 2 4'],
      },
      {
        label: 'Hàng 2 (4 chữ số liền nhau)',
        placeholder: 'Ví dụ: 4231',
        displayAnswer: '4231',
        acceptedAnswers: ['4231', '4 2 3 1'],
      },
      {
        label: 'Hàng 3 (4 chữ số liền nhau)',
        placeholder: 'Ví dụ: 3412',
        displayAnswer: '3412',
        acceptedAnswers: ['3412', '3 4 1 2'],
      },
      {
        label: 'Hàng 4 (4 chữ số liền nhau)',
        placeholder: 'Ví dụ: 2143',
        displayAnswer: '2143',
        acceptedAnswers: ['2143', '2 1 4 3'],
      },
    ],
    hints: {
      step1: 'Tìm vị trí của số 3 trước! Đã có ba số 3 ở các cột 1, 2, 3 và hàng 1, 2, 3.',
      step2: 'Suy ra số 3 cuối cùng bắt buộc ở ô (4, 4)! Sau đó tìm số 4 ở khối trên phải và cột 2.',
      step3:
        '• Ba số 3 đã nằm ở hàng 1, 2, 3 và cột 1, 2, 3 ⇒ ô (4, 4) = 3.\n• Hàng 3 đã có 3, 4 nên (3, 3) và (3, 4) chứa 1 và 2; vì cột 4 đã có 1 ở (2, 4) ⇒ (3, 3) = 1 và (3, 4) = 2.\n• Khối dưới phải còn (4, 3) = 4.\n• Cột 3 có 3, 1, 4 ⇒ (1, 3) = 2; khối trên phải còn (1, 4) = 4.\n• Hàng 1 còn 1 và 2 cho (1, 1) và (1, 2) — đã có (1, 2) = 3 nên (1, 1) = 1.\n• Hàng 2 thiếu 2 và 4 cho (2, 1), (2, 2); cột 2 đã có 4 ở (3, 2) ⇒ (2, 2) = 2, (2, 1) = 4.\n• Hàng 4 còn (4, 1) = 2, (4, 2) = 1.\nĐáp số: Hàng 1: 1324; Hàng 2: 4231; Hàng 3: 3412; Hàng 4: 2143.',
    },
    rubricGuide: 'Đáp số: 1324 / 4231 / 3412 / 2143.',
  }),

  clMc({
    id: 'toan_cl_b022',
    lessonId: 'toan_cl_cd02',
    difficulty: 'nang_cao',
    prompt:
      'Bài 22: Có 5 chiếc mũ gồm 3 mũ trắng và 2 mũ đen. Ba bạn A, B, C xếp thành một hàng dọc, cùng nhìn về phía trước: C đứng cuối hàng (nhìn thấy mũ của B và A), B đứng giữa (chỉ nhìn thấy mũ của A), A đứng đầu hàng (không nhìn thấy mũ của ai). Mỗi bạn được đội ngẫu nhiên 1 chiếc mũ và không thấy mũ mình. Lần lượt hỏi C, B, A xem có biết màu mũ mình không:\n• C trả lời: “Không biết.”\n• B nghe C nói rồi trả lời: “Không biết.”\n• A nghe cả hai nói rồi trả lời: “Tôi biết rồi!”\nHỏi mũ của A màu gì?',
    options: ['Màu trắng', 'Màu đen', 'Không thể xác định chắc chắn', 'Chỉ biết khi biết màu mũ của C'],
    correctIndex: 0,
    explanation:
      '• C nhìn thấy mũ của A và B mà nói “Không biết” ⇒ A và B KHÔNG THỂ cùng đội mũ đen (vì chỉ có 2 mũ đen; nếu cả A và B đội mũ đen thì C sẽ biết ngay mình đội mũ trắng). Vậy trong hai bạn A, B có ít nhất 1 mũ trắng.\n• B hiểu điều đó và nhìn thấy mũ A. Nếu A đội mũ đen thì B sẽ biết ngay mình đội mũ trắng. Nhưng B lại nói “Không biết” ⇒ A chắc chắn đội mũ trắng!\nĐáp số: Mũ của A màu trắng.',
    hints: {
      step1: 'Chỉ có 2 chiếc mũ đen. Khi nào người đứng cuối (C) sẽ biết ngay màu mũ của mình?',
      step2: 'C không biết ⇒ A và B không cùng đội mũ đen. Vậy nếu B thấy A đội mũ đen, B sẽ suy ra ngay điều gì?',
      step3:
        '• Vì chỉ có 2 mũ đen, nếu cả A và B đều đội mũ đen thì C nhìn thấy 2 mũ đen và biết chắc mình đội mũ trắng. Do C nói “Không biết” nên A và B không cùng đội mũ đen.\n• B suy luận được điều này; nếu A đội mũ đen thì B lập tức biết mình đội mũ trắng. Nhưng B nói “Không biết”, suy ra A không đội mũ đen ⇒ A đội mũ trắng.\nĐáp số: Màu trắng.',
    },
  }),

  clMatch({
    id: 'toan_cl_b023',
    lessonId: 'toan_cl_cd02',
    difficulty: 'nang_cao',
    prompt:
      'Bài 23: Có 4 ngôi nhà đánh số 1, 2, 3, 4 từ trái sang phải. Chủ nhân là An, Bình, Cường, Dũng; màu nhà là đỏ, xanh, vàng, trắng; thú cưng là chó, mèo, chim, cá. Biết:\n(1) Nhà màu vàng là nhà số 1.\n(2) Nhà nuôi mèo ở ngay bên phải nhà màu vàng.\n(3) Nhà màu trắng ở ngay bên phải nhà của An.\n(4) Nhà màu xanh nuôi chim.\n(5) Nhà của Bình ở ngay bên phải nhà nuôi chó.\n(6) Nhà của Cường ở cạnh nhà nuôi chó.\nHãy ghép đúng mỗi ngôi nhà (1 → 4) với chủ nhân, màu nhà và thú cưng để biết ai là người nuôi cá.',
    leftColumnTitle: 'Ngôi nhà',
    rightColumnTitle: 'Chủ nhân – Màu nhà – Thú cưng',
    pairs: [
      { left: 'Nhà số 1', right: 'An – Vàng – Cá' },
      { left: 'Nhà số 2', right: 'Cường – Trắng – Mèo' },
      { left: 'Nhà số 3', right: 'Dũng – Đỏ – Chó' },
      { left: 'Nhà số 4', right: 'Bình – Xanh – Chim' },
    ],
    hints: {
      step1: 'Điền ngay các dữ kiện cố định: Nhà 1 màu vàng, Nhà 2 nuôi mèo.',
      step2: 'Nhà xanh nuôi chim không thể là Nhà 1 (vàng) hay Nhà 2 (mèo) ⇒ Nhà xanh là Nhà 3 hoặc Nhà 4. Kết hợp dữ kiện (5) và (6) về vị trí nhà nuôi chó!',
      step3:
        '• (1) Nhà 1 = vàng; (2) Nhà 2 = mèo.\n• Nhà nuôi chó phải có nhà ngay bên phải (chủ là Bình) nên chó không ở Nhà 4 và không ở Nhà 2 (mèo) ⇒ chó ở Nhà 1 hoặc Nhà 3.\n• Nếu chó ở Nhà 1 ⇒ Bình ở Nhà 2, Cường (cạnh chó) cũng phải ở Nhà 2 — vô lí!\n• Vậy chó ở Nhà 3 ⇒ Bình ở Nhà 4 và Cường ở Nhà 2 (vì cạnh Nhà 3 và Nhà 4 đã là Bình).\n• Nhà xanh nuôi chim phải là Nhà 4 (vì Nhà 1 vàng, Nhà 2 mèo, Nhà 3 chó) ⇒ Nhà 4: Bình – xanh – chim.\n• Còn An và Dũng cho Nhà 1 và Nhà 3; theo (3) nhà trắng ngay bên phải nhà An nên An không thể ở Nhà 3 (vì Nhà 4 xanh) ⇒ An ở Nhà 1, Nhà 2 màu trắng, Dũng ở Nhà 3 màu đỏ.\n• Thú cưng còn lại là cá ở Nhà 1 (An).\nĐáp số: An nuôi cá (Nhà 1: An–vàng–cá; Nhà 2: Cường–trắng–mèo; Nhà 3: Dũng–đỏ–chó; Nhà 4: Bình–xanh–chim).',
    },
    rubricGuide: 'Đáp số: An nuôi cá. Nhà 1: An–vàng–cá; Nhà 2: Cường–trắng–mèo; Nhà 3: Dũng–đỏ–chó; Nhà 4: Bình–xanh–chim.',
  }),

  clFill({
    id: 'toan_cl_b024',
    lessonId: 'toan_cl_cd02',
    difficulty: 'nang_cao',
    prompt:
      'Bài 24: Tìm mật mã gồm 3 chữ số khác nhau dựa vào các gợi ý sau:\n• 4 2 6: Có 1 chữ số đúng và đúng vị trí.\n• 5 9 8: Không có chữ số nào đúng.\n• 7 1 9: Có 2 chữ số đúng nhưng đều sai vị trí.\n• 5 4 3: Có 1 chữ số đúng nhưng sai vị trí.',
    expression: 'Mật mã 3 chữ số khác nhau = ?',
    steps: [
      {
        label: 'Mật mã 3 chữ số',
        placeholder: 'Ví dụ: 471',
        displayAnswer: '471',
        acceptedAnswers: clIntAccepted(471),
      },
    ],
    hints: {
      step1: 'Từ “5 9 8: không có chữ số nào đúng”, loại ngay các chữ số 5, 9, 8 ở tất cả các dòng khác!',
      step2: 'Ở dòng “7 1 9”, bỏ 9 đi thì hai chữ số đúng chắc chắn là 7 và 1 (cả hai đều sai vị trí).',
      step3:
        '• Từ 5 9 8 ⇒ loại 5, 9, 8.\n• Từ 7 1 9 (bỏ 9) ⇒ 7 và 1 đều là chữ số của mật mã, nhưng 7 không ở vị trí 1 và 1 không ở vị trí 2.\n• Từ 5 4 3 (bỏ 5) ⇒ đúng một trong hai chữ số 4 hoặc 3 là chữ số thứ ba của mật mã (và nằm sai vị trí).\n• Xét dòng 4 2 6 (có 1 chữ số đúng và đúng vị trí): vì hai chữ số kia đã là 7 và 1 nên chữ số thứ ba phải thuộc {4, 2, 6} ∩ {4, 3} = {4}!\n• Vậy chữ số 4 ở đúng vị trí 1 (khớp luôn dòng 5 4 3 vì ở đó 4 sai vị trí!).\n• Hai vị trí 2 và 3 dành cho 7 và 1; vì 1 không ở vị trí 2 nên 1 ở vị trí 3, 7 ở vị trí 2.\nMật mã là 471.\nĐáp số: 471.',
    },
    rubricGuide: 'Đáp số: 471.',
  }),

  clMc({
    id: 'toan_cl_b025',
    lessonId: 'toan_cl_cd02',
    difficulty: 'van_dung',
    prompt:
      'Bài 25: Có 3 hộp kín dán nhãn lần lượt là “Táo”, “Cam”, “Táo + Cam”. Biết rằng CẢ BA NHÃN ĐỀU DÁN SAI. Chỉ được lấy ra 1 quả từ 1 hộp duy nhất (không nhìn vào trong hộp) để xác định chắc chắn nội dung cả 3 hộp. Ta phải lấy quả từ hộp dán nhãn nào?',
    options: [
      'Hộp dán nhãn “Táo + Cam”',
      'Hộp dán nhãn “Táo”',
      'Hộp dán nhãn “Cam”',
      'Lấy từ hộp nào cũng xác định được cả 3 hộp',
    ],
    correctIndex: 0,
    explanation:
      'Vì tất cả các nhãn đều sai nên hộp dán nhãn “Táo + Cam” chắc chắn chỉ chứa toàn Táo hoặc toàn Cam. Lấy 1 quả từ hộp “Táo + Cam”:\n• Nếu ra Táo ⇒ hộp “Táo + Cam” là Táo; hộp “Cam” (không thể là Cam, không còn Táo) phải là Táo + Cam; hộp “Táo” là Cam.\n• Nếu ra Cam ⇒ hộp “Táo + Cam” là Cam; hộp “Táo” là Táo + Cam; hộp “Cam” là Táo.\nĐáp số: Lấy từ hộp dán nhãn “Táo + Cam”.',
    hints: {
      step1: 'Hộp nào chắc chắn chỉ chứa MỘT loại quả dù nhãn ghi hai loại?',
      step2: 'Vì cả 3 nhãn đều sai nên hộp nhãn “Táo + Cam” không thể chứa lẫn hai loại quả — nó chỉ chứa toàn Táo hoặc toàn Cam!',
      step3:
        'Lấy 1 quả từ hộp dán nhãn “Táo + Cam”:\n• Nếu lấy được Táo ⇒ hộp này chứa toàn Táo. Hộp nhãn “Cam” không thể chứa Cam nên phải chứa Táo + Cam; hộp nhãn “Táo” chứa toàn Cam.\n• Nếu lấy được Cam ⇒ tương tự xác định được ngay cả 3 hộp.\nĐáp số: Hộp dán nhãn “Táo + Cam”.',
    },
  }),

  clFill({
    id: 'toan_cl_b026',
    lessonId: 'toan_cl_cd02',
    difficulty: 'nang_cao',
    prompt:
      'Bài 26: Điền các số 1, 2, 3, 4 vào bảng Sudoku 4 × 4 (như hình vẽ) sao cho mỗi hàng, mỗi cột và mỗi khối 2 × 2 đều chứa đủ 1, 2, 3, 4. Ghi dãy 4 chữ số viết liền của từng hàng.',
    image: 'cl_b026_sudoku_4x4.svg',
    imageCaption: 'Hình vẽ Bài 26: Sudoku 4 × 4 với 4 số cho trước: (1,2)=2; (2,4)=3; (3,1)=4; (4,3)=1.',
    expression: 'Sudoku 4 × 4: mỗi hàng, cột và khối 2 × 2 có đủ 1, 2, 3, 4',
    steps: [
      {
        label: 'Hàng 1 (4 chữ số liền nhau)',
        placeholder: 'Ví dụ: 3241',
        displayAnswer: '3241',
        acceptedAnswers: ['3241', '3 2 4 1'],
      },
      {
        label: 'Hàng 2 (4 chữ số liền nhau)',
        placeholder: 'Ví dụ: 1423',
        displayAnswer: '1423',
        acceptedAnswers: ['1423', '1 4 2 3'],
      },
      {
        label: 'Hàng 3 (4 chữ số liền nhau)',
        placeholder: 'Ví dụ: 4132',
        displayAnswer: '4132',
        acceptedAnswers: ['4132', '4 1 3 2'],
      },
      {
        label: 'Hàng 4 (4 chữ số liền nhau)',
        placeholder: 'Ví dụ: 2314',
        displayAnswer: '2314',
        acceptedAnswers: ['2314', '2 3 1 4'],
      },
    ],
    hints: {
      step1: 'Xét vị trí của các số 1, 2, 3, 4 trong từng khối 2 × 2; chú ý ô (2, 1) và (2, 2) không thể chứa 3 và 2 (cột 2 đã có 2).',
      step2: 'Trong khối dưới trái, 1 đã ở hàng 4 (4, 3) nên 1 phải ở (3, 2); tương tự 4 ở cột 1 (3, 1) giúp định vị 4 ở khối trên trái tại (2, 2)!',
      step3:
        '• Khối dưới trái: hàng 4 đã có 1 nên (3, 2) = 1. Hàng 3 thiếu 2 và 3; cột 4 đã có 3 ở (2, 4) ⇒ (3, 3) = 3, (3, 4) = 2.\n• Khối dưới phải còn (4, 4) = 4 ⇒ khối trên phải có 1 ở (1, 4), 4 ở (1, 3), 2 ở (2, 3) (vì cột 3 đã có 3 và 1, hàng 1 đã có 2).\n• Hàng 1 còn (1, 1) = 3.\n• Khối trên trái còn 1 và 4 ở hàng 2; cột 1 đã có 4 ở (3, 1) ⇒ (2, 1) = 1, (2, 2) = 4.\n• Hàng 4 còn (4, 1) = 2, (4, 2) = 3.\nĐáp số: Hàng 1: 3241; Hàng 2: 1423; Hàng 3: 4132; Hàng 4: 2314.',
    },
    rubricGuide: 'Đáp số: 3241 / 1423 / 4132 / 2314.',
  }),

  clMatch({
    id: 'toan_cl_b027',
    lessonId: 'toan_cl_cd02',
    difficulty: 'nang_cao',
    prompt:
      'Bài 27: Bốn đội bóng A, B, C, D thi đấu vòng tròn 1 lượt (mỗi đội gặp đúng 3 đội còn lại). Thắng được 3 điểm, hòa 1 điểm, thua 0 điểm. Kết thúc giải:\n• Đội A được 7 điểm.\n• Đội B được 4 điểm.\n• Đội C được 3 điểm.\n• Đội D được 1 điểm.\nHãy xác định kết quả của các trận đấu.',
    leftColumnTitle: 'Trận đấu',
    rightColumnTitle: 'Kết quả',
    pairs: [
      { left: 'Đội A gặp Đội B', right: 'A thắng B' },
      { left: 'Đội A gặp Đội C', right: 'A hòa C' },
      { left: 'Đội B gặp Đội C', right: 'B hòa C' },
      { left: 'Đội C gặp Đội D', right: 'C hòa D' },
      { left: 'Đội B gặp Đội D', right: 'B thắng D' },
    ],
    hints: {
      step1: 'Tính tổng số điểm của 4 đội (7 + 4 + 3 + 1 = 15) và số trận đấu (6 trận) để tìm ngay số trận hòa!',
      step2: 'Mỗi trận có thắng – thua cho tổng 3 điểm, mỗi trận hòa cho tổng 2 điểm. Có 6 trận ⇒ số trận hòa = 6 × 3 − 15 = 3 trận!',
      step3:
        '• Tổng số trận: 4 × 3 : 2 = 6 trận. Tổng điểm: 7 + 4 + 3 + 1 = 15 điểm.\n• Số trận hòa = 6 × 3 − 15 = 3 trận (3 trận thắng – thua).\n• Đội A (7 điểm = 3 + 3 + 1): 2 thắng, 1 hòa, 0 thua.\n• Đội B (4 điểm = 3 + 1 + 0): 1 thắng, 1 hòa, 1 thua.\n• Đội D (1 điểm = 1 + 0 + 0): 0 thắng, 1 hòa, 2 thua.\n• Tổng số trận hòa của A, B, D là 3, nên cả 3 trận hòa đều có 2 lượt ⇒ tổng lượt hòa là 3 × 2 = 6 ⇒ Đội C phải có 6 − 3 = 3 trận hòa (3 điểm = 1 + 1 + 1)!\n• Vậy C hòa cả A, B, D. Ba trận còn lại đều phân thắng bại: A thắng B và D; B thắng D.\nĐáp số: C hòa A, B, D; A thắng B và D; B thắng D.',
    },
    rubricGuide: 'Đáp số: C hòa A, B, D; A thắng B và D; B thắng D.',
  }),

  clFill({
    id: 'toan_cl_b028',
    lessonId: 'toan_cl_cd02',
    difficulty: 'nang_cao',
    prompt:
      'Bài 28: Tìm mật mã gồm 3 chữ số khác nhau dựa vào 5 gợi ý sau:\n• 1 2 3: Có 1 chữ số đúng nhưng sai vị trí.\n• 5 7 2: Có 1 chữ số đúng vị trí và 1 chữ số đúng nhưng sai vị trí.\n• 8 4 0: Không có chữ số nào đúng.\n• 3 5 6: Có 2 chữ số đúng nhưng đều sai vị trí.\n• 9 5 7: Có 1 chữ số đúng vị trí và 1 chữ số đúng nhưng sai vị trí.',
    expression: 'Mật mã 3 chữ số khác nhau = ?',
    steps: [
      {
        label: 'Mật mã 3 chữ số',
        placeholder: 'Ví dụ: 537',
        displayAnswer: '537',
        acceptedAnswers: clIntAccepted(537),
      },
    ],
    hints: {
      step1: 'So sánh hai dòng “5 7 2” và “9 5 7”: cả hai đều có 1 chữ số đúng vị trí và 1 chữ số đúng sai vị trí, và cùng chứa cặp {5; 7}!',
      step2: 'Nếu chữ số 5 đúng ở vị trí 1 (trong “5 7 2”) thì 7 sai vị trí ở hàng chục (trong “5 7 2”) ⇒ 7 đúng vị trí ở hàng đơn vị (trong “9 5 7”)! Kiểm tra xem cả hai dòng có khớp không.',
      step3:
        '• So sánh “5 7 2” và “9 5 7”: nếu 5 ở vị trí 1 và 7 ở vị trí 3 thì trong “5 7 2” có 5 đúng vị trí, 7 sai vị trí (2 loại); trong “9 5 7” có 7 đúng vị trí, 5 sai vị trí (9 loại) — khớp hoàn toàn!\n• Thay vào dòng “3 5 6” (2 chữ số đúng, đều sai vị trí): 5 đã đúng và sai vị trí (ở hàng chục), nên chữ số thứ ba là 3 hoặc 6.\n• Kiểm tra dòng “1 2 3” (1 chữ số đúng, sai vị trí; 2 đã loại): chữ số thứ ba phải thuộc {1, 3} ∩ {3, 6} = {3}!\n• Đặt 3 vào vị trí 2 (sai vị trí ở cả “1 2 3” và “3 5 6”).\nMật mã duy nhất thỏa mãn cả 5 gợi ý là 537.\nĐáp số: 537.',
    },
    rubricGuide: 'Đáp số: 537.',
  }),
];
