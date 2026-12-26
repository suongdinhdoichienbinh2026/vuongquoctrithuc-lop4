import { Question } from '../../types/curriculum';
import { clFill, clIntAccepted, clMc, clTf } from './toanChonLocHelpers';

/**
 * 216 Bài toán chọn lọc – nâng cao Lớp 4 (Thầy Trần Hữu Hiếu – MATHX)
 * Phần 2: Chủ đề 3 (Bài 29 → Bài 42) & Chủ đề 4 (Bài 43 → Bài 56) — 28 bài.
 */
export const TOAN_CHON_LOC_PART2_QUESTIONS: Question[] = [
  // =========================================================================
  // CHỦ ĐỀ 3: CHẴN LẺ (Bài 29 → Bài 42)
  // =========================================================================
  clMc({
    id: 'toan_cl_b029',
    lessonId: 'toan_cl_cd03',
    difficulty: 'van_dung',
    prompt:
      'Bài 29: Trên bảng viết các số 1, 2, 3, …, 2026. Mỗi lần ta xóa đi 2 số bất kì rồi viết thay bằng hiệu của chúng (số lớn trừ số bé). Sau 2025 lần thực hiện, trên bảng còn lại đúng 1 số. Hỏi số đó là số chẵn hay số lẻ?',
    options: ['Số lẻ', 'Số chẵn', 'Có thể chẵn hoặc lẻ tùy cách chọn xóa', 'Bằng 0'],
    correctIndex: 0,
    explanation:
      'Khi xóa hai số a, b (a ≥ b) và thay bằng a − b, tổng các số trên bảng giảm đi (a + b) − (a − b) = 2 × b (là số chẵn). Do đó tính chẵn – lẻ của tổng KHÔNG ĐỔI.\nTổng ban đầu: 1 + 2 + … + 2026 = 2026 × 2027 : 2 = 1013 × 2027 (tích hai số lẻ nên là số lẻ).\nVậy số cuối cùng còn lại trên bảng chắc chắn là số lẻ.\nĐáp số: Số lẻ.',
    hints: {
      step1: 'Theo dõi tổng tất cả các số trên bảng thay đổi như thế nào sau mỗi lần xóa a, b và viết a − b.',
      step2: 'Tổng mới giảm đi (a + b) − (a − b) = 2 × b (luôn chẵn), nên tính chẵn lẻ của tổng là một đại lượng bất biến!',
      step3:
        '• Mỗi thao tác thay a, b (a ≥ b) bằng a − b làm tổng giảm 2 × b (số chẵn) ⇒ tính chẵn lẻ của tổng không đổi.\n• Tổng ban đầu: 1 + 2 + … + 2026 = (1 + 2026) × 2026 : 2 = 2027 × 1013 là số lẻ (vì tích hai số lẻ là số lẻ).\n• Vậy số cuối cùng còn lại phải là số lẻ.\nĐáp số: Số lẻ.',
    },
  }),

  clMc({
    id: 'toan_cl_b030',
    lessonId: 'toan_cl_cd03',
    difficulty: 'co_ban',
    prompt:
      'Bài 30: Có 9 chiếc đèn ban đầu đều đang tắt. Mỗi lần bấm công tắc ta phải đổi trạng thái (tắt ↔ sáng) của đúng 2 chiếc đèn bất kì. Hỏi có thể làm cho cả 9 chiếc đèn đều sáng được không?',
    options: [
      'Không thể, vì số đèn sáng luôn là số chẵn nên không thể bằng 9',
      'Có thể, cần ít nhất 5 lần bấm công tắc',
      'Có thể, cần ít nhất 9 lần bấm công tắc',
      'Không thể, vì số lần bấm phải chia hết cho 9',
    ],
    correctIndex: 0,
    explanation:
      'Ban đầu số đèn sáng là 0 (chẵn). Mỗi lần đổi trạng thái đúng 2 đèn, số đèn sáng có thể tăng 2, giảm 2 hoặc không đổi — tức là luôn giữ nguyên tính chẵn!\nVì 9 là số lẻ nên không bao giờ làm cả 9 đèn đều sáng được.\nĐáp số: Không thể.',
    hints: {
      step1: 'Xét tính chẵn lẻ của “số đèn đang sáng” trước và sau mỗi lần đổi trạng thái 2 đèn.',
      step2: 'Nếu đổi 2 đèn tắt → +2; đổi 2 đèn sáng → −2; đổi 1 tắt 1 sáng → +0. Cả 3 trường hợp đều giữ nguyên tính chẵn!',
      step3:
        'Ban đầu có 0 đèn sáng (số chẵn). Mỗi lần đổi đúng 2 đèn thì số đèn sáng thay đổi +2, −2 hoặc 0 nên luôn là số chẵn.\nĐể cả 9 đèn sáng cần 9 đèn sáng (số lẻ) — vô lí.\nĐáp số: Không thể.',
    },
  }),

  clMc({
    id: 'toan_cl_b031',
    lessonId: 'toan_cl_cd03',
    difficulty: 'van_dung',
    prompt:
      'Bài 31: Bàn cờ vua cỡ 6 × 6 (như hình vẽ) bị cắt bỏ 2 ô vuông ở hai góc đối diện (góc trên trái và góc dưới phải). Hỏi có thể lát kín 34 ô còn lại bằng 17 quân đô-mi-nô cỡ 1 × 2 (không chồng lên nhau) được không?',
    image: 'cl_b031_ban_co_6x6.svg',
    imageCaption: 'Hình vẽ Bài 31: Bàn cờ 6 × 6 cắt bỏ 2 góc đối diện cùng màu đen.',
    options: [
      'Không thể, vì còn lại 16 ô đen và 18 ô trắng (lệch nhau)',
      'Có thể, vì 34 chia hết cho 2',
      'Không thể, vì 17 là số lẻ',
      'Có thể, bằng cách lát theo từng hàng ngang',
    ],
    correctIndex: 0,
    explanation:
      'Tô màu xen kẽ bàn cờ 6 × 6 như bàn cờ vua gồm 18 ô đen và 18 ô trắng. Hai góc đối diện luôn cùng màu (cùng đen), nên sau khi cắt bỏ còn lại 16 ô đen và 18 ô trắng.\nMỗi quân đô-mi-nô 1 × 2 luôn che đúng 1 ô đen và 1 ô trắng ⇒ 17 quân đô-mi-nô phải che đúng 17 ô đen và 17 ô trắng — không thể phủ 16 ô đen và 18 ô trắng!\nĐáp số: Không thể.',
    hints: {
      step1: 'Quan sát màu của hai ô góc đối diện trên bàn cờ tô xen kẽ đen – trắng.',
      step2: 'Mỗi quân đô-mi-nô 1 × 2 luôn phủ đúng 1 ô đen và 1 ô trắng.',
      step3:
        'Bàn cờ 6 × 6 ban đầu có 18 ô đen và 18 ô trắng. Hai ô góc đối diện bị cắt có cùng màu (cùng đen), nên phần còn lại có 16 ô đen và 18 ô trắng.\nNếu lát được bằng 17 quân đô-mi-nô thì số ô đen phải bằng số ô trắng (đều bằng 17) — mâu thuẫn!\nĐáp số: Không thể.',
    },
  }),

  clTf({
    id: 'toan_cl_b032',
    lessonId: 'toan_cl_cd03',
    difficulty: 'co_ban',
    prompt:
      'Bài 32: Cho hai số tự nhiên a và b (a ≥ b) có tổng a + b là một số lẻ. Xét các nhận định sau để chứng tỏ hiệu a − b cũng là số lẻ:',
    statements: [
      {
        label: 'a)',
        text: 'Vì tổng a + b là số lẻ nên trong hai số a và b chắc chắn có một số chẵn và một số lẻ.',
        isTrue: true,
        explanation: 'Tổng hai số cùng chẵn hoặc cùng lẻ đều là số chẵn; tổng lẻ chỉ xảy ra khi một số chẵn, một số lẻ.',
      },
      {
        label: 'b)',
        text: 'Tổng (a + b) + (a − b) = 2 × a luôn là số chẵn nên a + b và a − b luôn cùng tính chẵn – lẻ.',
        isTrue: true,
        explanation: 'Hai số có tổng chẵn thì phải cùng chẵn hoặc cùng lẻ; vì a + b lẻ nên a − b cũng lẻ.',
      },
      {
        label: 'c)',
        text: 'Có trường hợp a + b là số lẻ nhưng a − b là số chẵn.',
        isTrue: false,
        explanation: 'Sai! Hiệu giữa một số chẵn và một số lẻ luôn là số lẻ.',
      },
      {
        label: 'd)',
        text: 'Tích a × b của hai số này chắc chắn là số chẵn.',
        isTrue: true,
        explanation: 'Vì trong hai số a, b có một số chẵn nên tích a × b chia hết cho 2 (là số chẵn).',
      },
    ],
    hints: {
      step1: 'Khi nào tổng của hai số tự nhiên là số lẻ?',
      step2: 'Tổng của một số chẵn và một số lẻ là số lẻ; hiệu của chúng cũng là số lẻ. Ngoài ra (a + b) + (a − b) = 2 × a luôn chẵn.',
      step3:
        'Cách 1: Vì a + b lẻ nên một số chẵn và một số lẻ ⇒ hiệu a − b cũng là số lẻ.\nCách 2: Ta có (a + b) + (a − b) = 2 × a (chẵn). Do a + b lẻ nên a − b bắt buộc phải là số lẻ.\nKết luận: Nếu tổng hai số tự nhiên là số lẻ thì hiệu của chúng cũng là số lẻ.',
    },
    rubricGuide: 'Tổng và hiệu của hai số tự nhiên bất kì luôn có cùng tính chẵn – lẻ.',
  }),

  clMc({
    id: 'toan_cl_b033',
    lessonId: 'toan_cl_cd03',
    difficulty: 'van_dung',
    prompt:
      'Bài 33: Cho bảng ô vuông 4 × 4 ban đầu toàn màu trắng. Mỗi lần ta chọn một hình vuông con 2 × 2 bất kì và đổi màu cả 4 ô trong hình vuông đó (trắng ↔ đen). Hỏi sau một số lần thực hiện, có thể làm trên bảng có đúng 1 ô đen hay không?',
    options: [
      'Không thể, vì số ô đen trên bảng luôn là số chẵn',
      'Có thể, sau đúng 4 lần đổi màu',
      'Có thể, sau đúng 5 lần đổi màu',
      'Không thể, vì số ô đen luôn chia hết cho 4',
    ],
    correctIndex: 0,
    explanation:
      'Giả sử trong hình vuông 2 × 2 được chọn đang có x ô đen và (4 − x) ô trắng. Sau khi đổi màu cả 4 ô, số ô đen trong khối đó là (4 − x), tức số ô đen toàn bảng thay đổi: (4 − x) − x = 4 − 2 × x (luôn là số chẵn!).\nBan đầu có 0 ô đen (chẵn) nên sau bao nhiêu lần, số ô đen luôn chẵn, không thể bằng 1 (lẻ).\nĐáp số: Không thể.',
    hints: {
      step1: 'Gọi x là số ô đen hiện có trong khối 2 × 2 sắp đổi màu (x ∈ {0; 1; 2; 3; 4}).',
      step2: 'Sau khi đổi màu, số ô đen trong khối đó từ x đổi thành 4 − x, nên độ thay đổi là 4 − 2 × x — luôn là số chẵn!',
      step3:
        '• Ban đầu số ô đen = 0 (số chẵn).\n• Mỗi lần đổi màu một khối 2 × 2 có x ô đen, số ô đen toàn bảng thay đổi thêm (4 − 2 × x), là một số chẵn.\n• Vậy số ô đen luôn là số chẵn, không bao giờ bằng 1.\nĐáp số: Không thể.',
    },
  }),

  clMc({
    id: 'toan_cl_b034',
    lessonId: 'toan_cl_cd03',
    difficulty: 'van_dung',
    prompt:
      'Bài 34: Có thể chia 11 số tự nhiên 1, 2, 3, …, 11 thành 2 nhóm sao cho tổng các số ở hai nhóm bằng nhau không? Nếu có, mỗi nhóm có tổng bằng bao nhiêu?',
    options: [
      'Có thể; mỗi nhóm có tổng bằng 33 (ví dụ: {11; 10; 9; 3} và {1; 2; 4; 5; 6; 7; 8})',
      'Không thể, vì 11 là số lẻ',
      'Không thể, vì tổng từ 1 đến 11 là số lẻ',
      'Có thể; mỗi nhóm có tổng bằng 36',
    ],
    correctIndex: 0,
    explanation:
      'Tổng các số từ 1 đến 11 là: (1 + 11) × 11 : 2 = 66 (là số chẵn!), nên có thể chia đều thành 2 nhóm, mỗi nhóm có tổng 66 : 2 = 33.\nVí dụ cách chia: Nhóm 1 = {11; 10; 9; 3} (tổng 11 + 10 + 9 + 3 = 33) và Nhóm 2 = {1; 2; 4; 5; 6; 7; 8} (tổng 33).\nĐáp số: Có thể (mỗi nhóm tổng 33).',
    hints: {
      step1: 'Tính tổng S = 1 + 2 + 3 + … + 11 xem S là số chẵn hay số lẻ.',
      step2: 'S = 12 × 11 : 2 = 66 (chẵn), nên mỗi nhóm cần có tổng 66 : 2 = 33. Hãy chỉ ra một cách chia cụ thể!',
      step3:
        '• Tổng S = 1 + 2 + … + 11 = 11 × 12 : 2 = 66 (số chẵn).\n• Tổng mỗi nhóm là 66 : 2 = 33.\n• Cách chia: Nhóm 1 gồm {11; 10; 9; 3} có tổng 33; Nhóm 2 gồm {1; 2; 4; 5; 6; 7; 8} có tổng 33.\nĐáp số: Có thể (mỗi nhóm có tổng bằng 33).',
    },
  }),

  clMc({
    id: 'toan_cl_b035',
    lessonId: 'toan_cl_cd03',
    difficulty: 'van_dung',
    prompt:
      'Bài 35: Có 7 bạn nam và 6 bạn nữ ngồi quanh một bàn tròn. Hỏi có thể xếp chỗ ngồi sao cho không có 2 bạn nam nào ngồi cạnh nhau được không?',
    options: [
      'Không thể, vì 7 bạn nam quanh bàn tròn tạo ra 7 khoảng trống mà chỉ có 6 bạn nữ',
      'Có thể, xếp xen kẽ nam – nữ bắt đầu từ bạn nam',
      'Có thể, vì 7 − 6 = 1',
      'Không thể, vì tổng số bạn là 13 (số lẻ)',
    ],
    correctIndex: 0,
    explanation:
      '7 bạn nam ngồi quanh bàn tròn sẽ chia vòng tròn thành đúng 7 khoảng trống giữa các bạn nam. Để không có 2 bạn nam nào ngồi cạnh nhau, mỗi khoảng phải có ít nhất 1 bạn nữ ⇒ cần ít nhất 7 bạn nữ. Vì chỉ có 6 bạn nữ (6 < 7) nên chắc chắn có ít nhất 2 bạn nam ngồi cạnh nhau.\nĐáp số: Không thể.',
    hints: {
      step1: 'Khác với hàng thẳng, 7 điểm trên một vòng tròn chia vòng tròn thành mấy khoảng?',
      step2: '7 bạn nam trên vòng tròn tạo ra 7 khoảng trống. Mỗi khoảng cần ít nhất 1 bạn nữ để ngăn cách.',
      step3:
        'Nếu 7 bạn nam ngồi quanh bàn tròn mà không có hai bạn nam nào ngồi cạnh nhau thì giữa 7 bạn nam có 7 khoảng trống, mỗi khoảng cần ít nhất 1 bạn nữ ⇒ cần ít nhất 7 bạn nữ.\nNhưng chỉ có 6 bạn nữ (< 7) nên không thể xếp được.\nĐáp số: Không thể.',
    },
  }),

  clMc({
    id: 'toan_cl_b036',
    lessonId: 'toan_cl_cd03',
    difficulty: 'van_dung',
    prompt:
      'Bài 36: Bảng ô vuông 4 × 4 tô màu xen kẽ xám – trắng bị cắt bỏ 2 ô ở hai góc đối diện (cùng màu xám, như hình vẽ). Hỏi có thể phủ kín 14 ô còn lại bằng 7 quân đô-mi-nô 1 × 2 không?',
    image: 'cl_b036_ban_co_4x4.svg',
    imageCaption: 'Hình vẽ Bài 36: Bảng 4 × 4 cắt bỏ 2 ô góc đối diện cùng màu xám.',
    options: [
      'Không thể, vì phần còn lại có 6 ô xám và 8 ô trắng',
      'Có thể, vì 14 = 7 × 2',
      'Không thể, vì 7 là số lẻ',
      'Có thể, đặt 4 quân nằm ngang và 3 quân nằm dọc',
    ],
    correctIndex: 0,
    explanation:
      'Bảng 4 × 4 có 8 ô xám và 8 ô trắng. Cắt bỏ 2 ô góc đối diện cùng màu xám thì còn lại 6 ô xám và 8 ô trắng.\nMỗi quân đô-mi-nô 1 × 2 phủ đúng 1 ô xám và 1 ô trắng ⇒ 7 quân đô-mi-nô phải phủ 7 ô xám và 7 ô trắng (mâu thuẫn vì chỉ có 6 ô xám).\nĐáp số: Không thể.',
    hints: {
      step1: 'Đếm số ô màu xám và số ô màu trắng còn lại sau khi cắt 2 góc đối diện.',
      step2: 'Còn lại 6 ô xám và 8 ô trắng, trong khi mỗi quân đô-mi-nô luôn che đúng 1 ô xám và 1 ô trắng.',
      step3:
        '• Trước khi cắt: 8 ô xám, 8 ô trắng.\n• Sau khi cắt 2 góc đối diện (cùng xám): còn 6 ô xám và 8 ô trắng.\n• 7 quân đô-mi-nô cần phủ đúng 7 ô xám và 7 ô trắng ≠ (6 ô xám, 8 ô trắng).\nĐáp số: Không thể.',
    },
  }),

  clFill({
    id: 'toan_cl_b037',
    lessonId: 'toan_cl_cd03',
    difficulty: 'nang_cao',
    prompt:
      'Bài 37: Có 8 chiếc cốc đang đặt úp trên bàn. Mỗi lần ta được lật ngược đúng 3 chiếc cốc bất kì. Hỏi cần ít nhất bao nhiêu lần lật để cả 8 chiếc cốc đều ngửa?',
    expression: 'Số lần lật ít nhất (8 cốc, mỗi lần lật 3 cốc) = ?',
    steps: [
      {
        label: 'Số lần lật ít nhất',
        placeholder: 'Nhập số',
        displayAnswer: '4',
        acceptedAnswers: clIntAccepted(4, 'lần'),
      },
    ],
    hints: {
      step1: 'Gọi m là số lần lật. Tổng số lượt cốc bị lật là 3 × m. Mỗi chiếc cốc muốn từ úp thành ngửa phải bị lật số lẻ lần!',
      step2: '8 chiếc cốc đều lật số lẻ lần ⇒ tổng số lượt lật (3 × m) phải là số chẵn và ≥ 8 ⇒ m phải là số chẵn và m ≥ 3 ⇒ m ≥ 4!',
      step3:
        '• Để mỗi cốc từ úp thành ngửa, mỗi cốc phải được lật số lẻ lần. Tổng của 8 số lẻ là một số chẵn ≥ 8.\n• Sau m lần lật, tổng số lượt lật là 3 × m ⇒ 3 × m chẵn và 3 × m ≥ 8 ⇒ m chẵn và m ≥ 3 ⇒ m ≥ 4.\n• Chỉ ra cách lật đúng 4 lần (đánh số cốc 1..8): Lần 1 lật (7, 8, 1); Lần 2 lật (7, 8, 2); Lần 3 lật (7, 8, 3); Lần 4 lật (4, 5, 6). Khi đó cốc 7, 8 lật 3 lần (ngửa); cốc 1..6 lật 1 lần (ngửa)!\nĐáp số: 4 lần.',
    },
    rubricGuide: 'Đáp số: 4 lần (VD: (7,8,1), (7,8,2), (7,8,3), (4,5,6)).',
  }),

  clFill({
    id: 'toan_cl_b038',
    lessonId: 'toan_cl_cd03',
    difficulty: 'nang_cao',
    prompt:
      'Bài 38: Có 10 chiếc cốc đang úp trên bàn. Mỗi lần ta được lật ngược đúng 4 chiếc cốc bất kì. Hỏi cần ít nhất bao nhiêu lần lật để cả 10 chiếc cốc đều ngửa?',
    expression: 'Số lần lật ít nhất (10 cốc, mỗi lần lật 4 cốc) = ?',
    steps: [
      {
        label: 'Số lần lật ít nhất',
        placeholder: 'Nhập số',
        displayAnswer: '3',
        acceptedAnswers: clIntAccepted(3, 'lần'),
      },
    ],
    hints: {
      step1: 'Nếu chỉ lật 2 lần thì tổng số lượt lật nhiều nhất là 2 × 4 = 8 < 10, chưa đủ chạm tới cả 10 cốc!',
      step2: 'Thử với 3 lần lật (tổng 12 lượt lật = 10 + 2): chỉ cần 1 cốc lật 3 lần và 9 cốc còn lại lật 1 lần!',
      step3:
        '• Với 2 lần lật: tối đa lật được 2 × 4 = 8 cốc < 10 cốc ⇒ cần ít nhất 3 lần.\n• Cách lật trong đúng 3 lần (đánh số cốc 1..10):\n  – Lần 1: lật (1, 2, 3, 4)\n  – Lần 2: lật (1, 5, 6, 7)\n  – Lần 3: lật (1, 8, 9, 10)\nCốc số 1 được lật 3 lần (ngửa); 9 cốc còn lại mỗi cốc lật 1 lần (ngửa).\nĐáp số: 3 lần.',
    },
    rubricGuide: 'Đáp số: 3 lần (VD: (1,2,3,4), (1,5,6,7), (1,8,9,10)).',
  }),

  clMc({
    id: 'toan_cl_b039',
    lessonId: 'toan_cl_cd03',
    difficulty: 'nang_cao',
    prompt:
      'Bài 39: Trên bảng có viết 7 dấu “+” và 8 dấu “−”. Mỗi lần ta xóa đi 2 dấu bất kì rồi viết thay vào: nếu 2 dấu giống nhau thì viết dấu “+”, nếu 2 dấu khác nhau thì viết dấu “−”. Sau 14 lần thực hiện, trên bảng còn lại đúng 1 dấu. Hỏi dấu đó là dấu gì?',
    options: ['Dấu “+”', 'Dấu “−”', 'Tùy thuộc vào thứ tự xóa', 'Không xác định được'],
    correctIndex: 0,
    explanation:
      'Theo dõi số lượng dấu “−” trên bảng:\n• Xóa 2 dấu “+” → viết “+”: số dấu “−” không đổi.\n• Xóa 2 dấu “−” → viết “+”: số dấu “−” giảm 2.\n• Xóa 1 dấu “+” và 1 dấu “−” → viết “−”: số dấu “−” không đổi.\nVậy tính chẵn – lẻ của số dấu “−” là bất biến! Ban đầu có 8 dấu “−” (chẵn), nên cuối cùng số dấu “−” phải là số chẵn (bằng 0) ⇒ dấu còn lại là dấu “+”.\nĐáp số: Dấu “+”.',
    hints: {
      step1: 'Hãy đếm số lượng dấu “−” trên bảng thay đổi ra sao trong cả 3 trường hợp xóa 2 dấu.',
      step2: 'Số dấu “−” chỉ có thể giữ nguyên (0) hoặc giảm đi 2 ⇒ tính chẵn lẻ của số dấu “−” không đổi!',
      step3:
        '• Xóa (+, +) viết (+): số dấu “−” đổi 0.\n• Xóa (−, −) viết (+): số dấu “−” giảm 2.\n• Xóa (+, −) viết (−): số dấu “−” đổi 0.\nBan đầu có 8 dấu “−” (chẵn), nên khi còn đúng 1 dấu thì số dấu “−” phải chẵn, tức bằng 0 ⇒ dấu còn lại là dấu “+”.\nĐáp số: Dấu “+”.',
    },
  }),

  clTf({
    id: 'toan_cl_b040',
    lessonId: 'toan_cl_cd03',
    difficulty: 'van_dung',
    prompt:
      'Bài 40: Xét tổng S của 4 số lẻ liên tiếp bất kì: a, a + 2, a + 4, a + 6 (với a là số lẻ). Hãy xác định tính đúng/sai của các bước chứng tỏ S luôn chia hết cho 8:',
    statements: [
      {
        label: 'a)',
        text: 'Tổng S = a + (a + 2) + (a + 4) + (a + 6) = 4 × a + 12 = 4 × (a + 3).',
        isTrue: true,
        explanation: 'Nhóm 4 số hạng a và cộng 2 + 4 + 6 = 12 được 4 × (a + 3).',
      },
      {
        label: 'b)',
        text: 'Vì a là số lẻ và 3 là số lẻ nên (a + 3) luôn là số chẵn (chia hết cho 2).',
        isTrue: true,
        explanation: 'Tổng hai số lẻ luôn là số chẵn.',
      },
      {
        label: 'c)',
        text: 'Vì (a + 3) chia hết cho 2 nên S = 4 × (a + 3) chia hết cho 4 × 2 = 8.',
        isTrue: true,
        explanation: 'Viết a + 3 = 2 × k ⇒ S = 4 × 2 × k = 8 × k chia hết cho 8.',
      },
      {
        label: 'd)',
        text: 'Ví dụ 1 + 3 + 5 + 7 = 16 chia hết cho 8, nhưng 3 + 5 + 7 + 9 = 24 không chia hết cho 8.',
        isTrue: false,
        explanation: 'Sai! 24 : 8 = 3, hoàn toàn chia hết cho 8.',
      },
    ],
    hints: {
      step1: 'Gọi 4 số lẻ liên tiếp là a, a + 2, a + 4, a + 6 rồi tính tổng S theo a.',
      step2: 'Đưa S về dạng 4 × (a + 3) và xét tính chẵn lẻ của (a + 3).',
      step3:
        'Gọi 4 số lẻ liên tiếp là a, a + 2, a + 4, a + 6 (a lẻ).\nTổng S = 4 × a + 12 = 4 × (a + 3). Vì a lẻ nên a + 3 là số chẵn, tức a + 3 = 2 × k.\nSuy ra S = 4 × 2 × k = 8 × k, luôn chia hết cho 8.',
    },
    rubricGuide: 'Tổng 4 số lẻ liên tiếp bằng 4 × (a + 3), với a + 3 chẵn nên luôn chia hết cho 8.',
  }),

  clMc({
    id: 'toan_cl_b041',
    lessonId: 'toan_cl_cd03',
    difficulty: 'nang_cao',
    prompt:
      'Bài 41: Năm bạn An, Bình, Cường, Dũng, Em đứng thành một hàng ngang. Mỗi lần, hai bạn đứng cạnh nhau đổi chỗ cho nhau. Hỏi sau đúng 2027 lần đổi chỗ như vậy, năm bạn có thể trở lại đúng thứ tự ban đầu được không?',
    options: [
      'Không thể, vì mỗi lần đổi chỗ làm đổi tính chẵn – lẻ của số cặp ngược thứ tự',
      'Có thể, nếu chỉ đổi qua lại hai bạn đầu hàng',
      'Có thể, vì 2027 > 5',
      'Không thể, vì số lần đổi chỗ phải chia hết cho 5',
    ],
    correctIndex: 0,
    explanation:
      'Gán vị trí ban đầu của 5 bạn là 1, 2, 3, 4, 5. Đếm “số cặp ngược thứ tự” (số đứng trước lớn hơn số đứng sau): ban đầu bằng 0 (chẵn).\nMỗi lần đổi chỗ 2 bạn cạnh nhau, chỉ đúng cặp gồm 2 bạn đó đảo thứ tự, nên số cặp ngược tăng 1 hoặc giảm 1 — tức luôn ĐỔI tính chẵn lẻ!\nSau 2027 lần (số lẻ), số cặp ngược phải là số lẻ, không thể quay về 0 (chẵn).\nĐáp số: Không thể.',
    hints: {
      step1: 'Đánh số ban đầu 1, 2, 3, 4, 5 và đếm số cặp đứng “ngược thứ tự” (số lớn đứng trước số nhỏ).',
      step2: 'Ban đầu số cặp ngược bằng 0 (chẵn). Mỗi lần đổi chỗ 2 bạn liền kề, số cặp ngược tăng 1 hoặc giảm 1.',
      step3:
        '• Ban đầu số cặp ngược thứ tự = 0 (số chẵn).\n• Mỗi lần đổi chỗ 2 bạn đứng cạnh nhau làm số cặp ngược tăng 1 hoặc giảm 1 ⇒ sau số lần lẻ, số cặp ngược luôn là số lẻ.\n• Vì 2027 là số lẻ nên sau 2027 lần, số cặp ngược là số lẻ ≠ 0, không thể trở lại thứ tự ban đầu.\nĐáp số: Không thể.',
    },
  }),

  clTf({
    id: 'toan_cl_b042',
    lessonId: 'toan_cl_cd03',
    difficulty: 'co_ban',
    prompt:
      'Bài 42: Xét tích của 3 số tự nhiên liên tiếp: n × (n + 1) × (n + 2). Đánh giá tính đúng/sai của các bước chứng tỏ tích này luôn chia hết cho 6:',
    statements: [
      {
        label: 'a)',
        text: 'Trong 3 số tự nhiên liên tiếp luôn có ít nhất một số chẵn, nên tích chia hết cho 2.',
        isTrue: true,
        explanation: 'Hai số tự nhiên liên tiếp bất kì đã có 1 số chẵn, nên tích chắc chắn chia hết cho 2.',
      },
      {
        label: 'b)',
        text: 'Trong 3 số tự nhiên liên tiếp luôn có đúng một số chia hết cho 3, nên tích chia hết cho 3.',
        isTrue: true,
        explanation: 'Ba số tự nhiên liên tiếp khi chia cho 3 nhận đủ 3 số dư 0, 1, 2 ⇒ có đúng 1 số chia hết cho 3.',
      },
      {
        label: 'c)',
        text: 'Vì 2 và 3 không có ước chung nào lớn hơn 1 nên số vừa chia hết cho 2 vừa chia hết cho 3 thì chia hết cho 2 × 3 = 6.',
        isTrue: true,
        explanation: 'Đây là dấu hiệu chia hết cho 6.',
      },
      {
        label: 'd)',
        text: 'Tích của 3 số tự nhiên liên tiếp bất kì luôn chia hết cho 12.',
        isTrue: false,
        explanation: 'Sai! Ví dụ 1 × 2 × 3 = 6 không chia hết cho 12.',
      },
    ],
    hints: {
      step1: 'Để chứng tỏ một số chia hết cho 6, ta chứng tỏ nó chia hết cho 2 và chia hết cho 3.',
      step2: 'Kiểm tra số lượng số chẵn và số chia hết cho 3 trong 3 số tự nhiên liên tiếp.',
      step3:
        'Trong 3 số tự nhiên liên tiếp:\n• Luôn có ít nhất 1 số chẵn ⇒ tích chia hết cho 2.\n• Luôn có đúng 1 số chia hết cho 3 ⇒ tích chia hết cho 3.\nVì một số vừa chia hết cho 2 vừa chia hết cho 3 thì chia hết cho 6 nên tích 3 số tự nhiên liên tiếp luôn chia hết cho 6.',
    },
    rubricGuide: 'Tích 3 số tự nhiên liên tiếp vừa chia hết cho 2 vừa chia hết cho 3 nên luôn chia hết cho 6.',
  }),

  // =========================================================================
  // CHỦ ĐỀ 4: NGUYÊN LÍ CHUỒNG BỒ CÂU (Bài 43 → Bài 56)
  // =========================================================================
  clTf({
    id: 'toan_cl_b043',
    lessonId: 'toan_cl_cd04',
    difficulty: 'co_ban',
    prompt:
      'Bài 43: Chứng tỏ rằng trong 8 số tự nhiên bất kì luôn chọn được 2 số có hiệu chia hết cho 7. Xét tính đúng/sai của các bước lập luận theo nguyên lí chuồng bồ câu:',
    statements: [
      {
        label: 'a)',
        text: 'Khi chia một số tự nhiên cho 7, có đúng 7 số dư có thể xảy ra là 0, 1, 2, 3, 4, 5, 6 (7 “chuồng”).',
        isTrue: true,
        explanation: 'Phép chia cho 7 có đúng 7 số dư từ 0 đến 6.',
      },
      {
        label: 'b)',
        text: 'Có 8 số tự nhiên (“thỏ”) xếp vào 7 số dư (“chuồng”), nên theo nguyên lí chuồng bồ câu chắc chắn có ít nhất 2 số có cùng số dư khi chia cho 7.',
        isTrue: true,
        explanation: 'Vì 8 > 7 nên có ít nhất 1 chuồng chứa từ 2 số trở lên.',
      },
      {
        label: 'c)',
        text: 'Hai số có cùng số dư khi chia cho 7 thì hiệu của chúng chia hết cho 7.',
        isTrue: true,
        explanation: 'Nếu a = 7 × q₁ + r và b = 7 × q₂ + r thì a − b = 7 × (q₁ − q₂) chia hết cho 7.',
      },
      {
        label: 'd)',
        text: 'Chỉ cần chọn 7 số tự nhiên bất kì cũng chắc chắn có 2 số có hiệu chia hết cho 7.',
        isTrue: false,
        explanation: 'Sai! Với 7 số như 0, 1, 2, 3, 4, 5, 6 thì không có 2 số nào có hiệu chia hết cho 7.',
      },
    ],
    hints: {
      step1: 'Hai số có hiệu chia hết cho 7 khi và chỉ khi chúng có cùng số dư khi chia cho 7.',
      step2: 'Có 7 số dư có thể xảy ra (0, 1, 2, 3, 4, 5, 6) đóng vai trò 7 chuồng; 8 số tự nhiên là 8 chú thỏ.',
      step3:
        'Khi chia cho 7 có 7 số dư: 0, 1, 2, 3, 4, 5, 6.\nCó 8 số tự nhiên mà chỉ có 7 số dư, nên theo nguyên lí chuồng bồ câu chắc chắn có ít nhất 2 số có cùng số dư khi chia cho 7. Hiệu của hai số đó chia hết cho 7.',
    },
    rubricGuide: '8 số tự nhiên chia vào 7 số dư (0..6) ⇒ có ít nhất 2 số cùng số dư ⇒ hiệu chia hết cho 7.',
  }),

  clTf({
    id: 'toan_cl_b044',
    lessonId: 'toan_cl_cd04',
    difficulty: 'co_ban',
    prompt:
      'Bài 44: Chia 100 viên kẹo cho 12 bạn. Chứng tỏ rằng có ít nhất 1 bạn nhận được từ 9 viên kẹo trở lên. Đánh giá tính đúng/sai của các bước chứng minh:',
    statements: [
      {
        label: 'a)',
        text: 'Giả sử ngược lại: mọi bạn đều nhận được nhiều nhất 8 viên kẹo.',
        isTrue: true,
        explanation: 'Đây là bước giả sử phản chứng (xét trường hợp xấu nhất).',
      },
      {
        label: 'b)',
        text: 'Khi đó tổng số kẹo của cả 12 bạn nhiều nhất chỉ là 12 × 8 = 96 viên kẹo.',
        isTrue: true,
        explanation: '12 bạn, mỗi bạn tối đa 8 viên ⇒ tối đa 96 viên.',
      },
      {
        label: 'c)',
        text: 'Vì 96 < 100 (trái với đề bài có 100 viên kẹo) nên điều giả sử sai ⇒ phải có ít nhất 1 bạn nhận từ 9 viên kẹo trở lên.',
        isTrue: true,
        explanation: '100 = 12 × 8 + 4, dư 4 viên nên có ít nhất 1 bạn (thậm chí ít nhất 4 bạn nếu chia đều) nhận ≥ 9 viên.',
      },
      {
        label: 'd)',
        text: 'Có thể chứng tỏ luôn có ít nhất 1 bạn nhận từ 10 viên kẹo trở lên.',
        isTrue: false,
        explanation: 'Sai! Nếu chia 4 bạn nhận 9 viên và 8 bạn nhận 8 viên (4 × 9 + 8 × 8 = 100) thì không ai có 10 viên.',
      },
    ],
    hints: {
      step1: 'Dùng phép chia có dư 100 : 12 hoặc giả sử phản chứng “mỗi bạn có tối đa 8 viên”.',
      step2: 'Tính 12 × 8 = 96 rồi so sánh với 100.',
      step3:
        'Giả sử không có bạn nào nhận được từ 9 viên trở lên, tức là mỗi bạn nhận nhiều nhất 8 viên.\nKhi đó tổng số kẹo của 12 bạn nhiều nhất là 12 × 8 = 96 viên < 100 viên (vô lí).\nVậy có ít nhất 1 bạn nhận được từ 9 viên kẹo trở lên.',
    },
    rubricGuide: '12 × 8 = 96 < 100 ⇒ chắc chắn có ít nhất 1 bạn nhận từ 9 viên kẹo trở lên.',
  }),

  clFill({
    id: 'toan_cl_b045',
    lessonId: 'toan_cl_cd04',
    difficulty: 'co_ban',
    prompt:
      'Bài 45: Trong hộp có rất nhiều viên bi gồm 5 màu khác nhau: đỏ, xanh, vàng, tím, nâu. Nhắm mắt lấy ít nhất bao nhiêu viên bi để chắc chắn có ít nhất 3 viên bi cùng màu?',
    expression: 'Số viên bi ít nhất phải lấy (5 màu, cần 3 viên cùng màu) = ?',
    steps: [
      {
        label: 'Số viên bi ít nhất',
        placeholder: 'Nhập số',
        displayAnswer: '11',
        acceptedAnswers: clIntAccepted(11, 'viên'),
      },
    ],
    hints: {
      step1: 'Xét trường hợp “xấu nhất” (lấy nhiều bi nhất mà VẪN CHƯA có 3 viên nào cùng màu).',
      step2: 'Xấu nhất là mỗi trong 5 màu đều lấy đúng 2 viên: 5 × 2 = 10 viên. Chỉ cần lấy thêm 1 viên nữa!',
      step3:
        '• Trường hợp xấu nhất: mỗi màu lấy được tối đa 2 viên (chưa có 3 viên cùng màu) ⇒ lấy được tối đa 5 × 2 = 10 viên.\n• Lấy thêm 1 viên nữa (tổng 10 + 1 = 11 viên) thì chắc chắn có ít nhất 1 màu đạt 3 viên.\nĐáp số: 11 viên bi.',
    },
    rubricGuide: 'Đáp số: 11 viên bi (5 × 2 + 1 = 11).',
  }),

  clTf({
    id: 'toan_cl_b046',
    lessonId: 'toan_cl_cd04',
    difficulty: 'co_ban',
    prompt:
      'Bài 46: Chứng tỏ rằng trong 10 số tự nhiên bất kì luôn chọn được 2 số có hiệu chia hết cho 9. Xét các bước lập luận sau:',
    statements: [
      {
        label: 'a)',
        text: 'Khi chia một số tự nhiên cho 9, có đúng 9 số dư có thể xảy ra: 0, 1, 2, 3, 4, 5, 6, 7, 8.',
        isTrue: true,
        explanation: 'Có đúng 9 số dư khi chia cho 9.',
      },
      {
        label: 'b)',
        text: 'Vì có 10 số tự nhiên mà chỉ có 9 số dư nên chắc chắn có ít nhất 2 số có cùng số dư khi chia cho 9.',
        isTrue: true,
        explanation: 'Theo nguyên lí chuồng bồ câu (10 > 9).',
      },
      {
        label: 'c)',
        text: 'Hiệu của hai số có cùng số dư khi chia cho 9 luôn chia hết cho 9.',
        isTrue: true,
        explanation: 'Phần dư giống nhau bị triệt tiêu khi trừ.',
      },
      {
        label: 'd)',
        text: 'Trong 10 số tự nhiên bất kì cũng luôn chọn được 2 số có tổng chia hết cho 9.',
        isTrue: false,
        explanation: 'Sai! Ví dụ 10 số cùng chia 9 dư 1 (1, 10, 19, …) thì tổng 2 số bất kì chia 9 dư 2, không chia hết cho 9.',
      },
    ],
    hints: {
      step1: 'Tương tự Bài 43, thay 7 bằng 9: có 9 số dư từ 0 đến 8.',
      step2: '10 số tự nhiên chia vào 9 số dư ⇒ có ít nhất 2 số cùng số dư.',
      step3:
        'Khi chia cho 9 có 9 số dư: 0, 1, 2, 3, 4, 5, 6, 7, 8.\nTrong 10 số tự nhiên bất kì, theo nguyên lí chuồng bồ câu có ít nhất 2 số có cùng số dư khi chia cho 9 ⇒ hiệu của chúng chia hết cho 9.',
    },
    rubricGuide: '10 số chia vào 9 số dư (0..8) ⇒ có ít nhất 2 số cùng số dư ⇒ hiệu chia hết cho 9.',
  }),

  clFill({
    id: 'toan_cl_b047',
    lessonId: 'toan_cl_cd04',
    difficulty: 'nang_cao',
    prompt:
      'Bài 47: Trong ngăn kéo có rất nhiều tất lẫn lộn gồm 4 màu: đen, trắng, xám, nâu (chiếc trái và chiếc phải giống nhau). Nhắm mắt lấy ít nhất bao nhiêu chiếc tất để chắc chắn ghép được 2 đôi tất (tức 4 chiếc khác nhau tạo thành 2 đôi, mỗi đôi gồm 2 chiếc cùng màu; hai đôi có thể cùng màu hoặc khác màu)?',
    expression: 'Số chiếc tất ít nhất cần lấy để chắc chắn có 2 đôi = ?',
    steps: [
      {
        label: 'Số chiếc tất ít nhất',
        placeholder: 'Nhập số',
        displayAnswer: '7',
        acceptedAnswers: clIntAccepted(7, 'chiếc'),
      },
    ],
    hints: {
      step1: 'Cẩn thận! Hai đôi tất CÓ THỂ CÙNG MÀU (ví dụ 4 chiếc đen = 2 đôi đen) hoặc KHÁC MÀU (2 đen + 2 trắng).',
      step2: 'Xét trường hợp xấu nhất mới có đúng 1 đôi (và chưa đủ đôi thứ 2): có 1 màu lấy 3 chiếc (chỉ ghép được 1 đôi, lẻ 1 chiếc), 3 màu còn lại mỗi màu lấy 1 chiếc!',
      step3:
        '• Trường hợp xấu nhất chưa đủ 2 đôi: 1 màu lấy 3 chiếc (được 1 đôi, dư 1 chiếc lẻ) và 3 màu còn lại mỗi màu lấy 1 chiếc ⇒ tổng 3 + 1 + 1 + 1 = 6 chiếc mà mới chỉ có 1 đôi.\n• Khi lấy thêm 1 chiếc nữa (chiếc thứ 7), dù rơi vào màu nào (màu đang có 3 chiếc thành 4 chiếc = 2 đôi, hay màu đang có 1 chiếc thành 2 chiếc = thêm 1 đôi mới) thì đều chắc chắn có đủ 2 đôi!\nĐáp số: 7 chiếc tất.',
    },
    rubricGuide: 'Đáp số: 7 chiếc tất (trường hợp xấu nhất 3 + 1 + 1 + 1 = 6 chiếc, thêm 1 = 7 chiếc).',
  }),

  clTf({
    id: 'toan_cl_b048',
    lessonId: 'toan_cl_cd04',
    difficulty: 'van_dung',
    prompt:
      'Bài 48: Chọn 6 số khác nhau trong các số từ 1 đến 10. Chứng tỏ rằng luôn có 2 số có tổng bằng 11. Xét các bước lập luận:',
    statements: [
      {
        label: 'a)',
        text: 'Chia 10 số từ 1 đến 10 thành 5 cặp có tổng bằng 11: (1; 10), (2; 9), (3; 8), (4; 7), (5; 6).',
        isTrue: true,
        explanation: '5 cặp này chứa đủ cả 10 số và không trùng lặp, mỗi cặp có tổng 11.',
      },
      {
        label: 'b)',
        text: 'Chọn 6 số từ 5 cặp trên thì theo nguyên lí chuồng bồ câu chắc chắn có ít nhất 2 số thuộc cùng một cặp.',
        isTrue: true,
        explanation: '6 số (“thỏ”) xếp vào 5 cặp (“chuồng”) ⇒ có ít nhất 1 cặp chứa đủ cả 2 số.',
      },
      {
        label: 'c)',
        text: 'Hai số thuộc cùng một cặp đó chính là 2 số có tổng bằng 11.',
        isTrue: true,
        explanation: 'Đúng theo cách chia cặp ở ý a.',
      },
      {
        label: 'd)',
        text: 'Nếu chỉ chọn 5 số khác nhau từ 1 đến 10 thì vẫn luôn có 2 số có tổng bằng 11.',
        isTrue: false,
        explanation: 'Sai! Chọn {1; 2; 3; 4; 5} thì tổng 2 số lớn nhất chỉ là 4 + 5 = 9 < 11.',
      },
    ],
    hints: {
      step1: 'Ghép các số từ 1 đến 10 thành từng cặp có tổng bằng 11 để tạo các “chuồng”.',
      step2: 'Có 5 cặp: (1; 10), (2; 9), (3; 8), (4; 7), (5; 6). Chọn 6 số ⇒ có 2 số chung cặp.',
      step3:
        'Chia tập {1; 2; …; 10} thành 5 cặp: (1; 10), (2; 9), (3; 8), (4; 7), (5; 6). Mỗi cặp có tổng bằng 11.\nKhi chọn 6 số khác nhau từ 5 cặp này, theo nguyên lí chuồng bồ câu luôn có 2 số cùng thuộc 1 cặp ⇒ tổng của chúng bằng 11.',
    },
    rubricGuide: 'Chia thành 5 cặp tổng 11 ⇒ chọn 6 số chắc chắn có 2 số cùng cặp (tổng 11).',
  }),

  clTf({
    id: 'toan_cl_b049',
    lessonId: 'toan_cl_cd04',
    difficulty: 'van_dung',
    prompt:
      'Bài 49: Chọn 7 số khác nhau trong các số từ 1 đến 12. Chứng tỏ rằng luôn có 2 số có hiệu bằng 6. Xét các bước chứng minh:',
    statements: [
      {
        label: 'a)',
        text: 'Chia 12 số thành 6 cặp có hiệu bằng 6: (1; 7), (2; 8), (3; 9), (4; 10), (5; 11), (6; 12).',
        isTrue: true,
        explanation: '6 cặp đôi rời nhau, phủ đủ 12 số và mỗi cặp cách nhau đúng 6 đơn vị.',
      },
      {
        label: 'b)',
        text: 'Chọn 7 số từ 6 cặp trên thì chắc chắn có ít nhất 2 số rơi vào cùng một cặp.',
        isTrue: true,
        explanation: 'Nguyên lí chuồng bồ câu: 7 > 6.',
      },
      {
        label: 'c)',
        text: 'Hai số rơi vào cùng một cặp có hiệu đúng bằng 6.',
        isTrue: true,
        explanation: 'Đúng theo cách lập cặp.',
      },
      {
        label: 'd)',
        text: 'Nếu chọn 6 số từ 1 đến 12 thì luôn có 2 số hiệu bằng 6.',
        isTrue: false,
        explanation: 'Sai! Chọn {1; 2; 3; 4; 5; 6} thì hiệu lớn nhất chỉ là 6 − 1 = 5.',
      },
    ],
    hints: {
      step1: 'Tạo 6 “chuồng” là 6 cặp số hơn kém nhau đúng 6 đơn vị.',
      step2: '(1; 7), (2; 8), (3; 9), (4; 10), (5; 11), (6; 12). Chọn 7 số ⇒ có 2 số cùng cặp.',
      step3:
        'Chia 12 số thành 6 cặp: (1; 7), (2; 8), (3; 9), (4; 10), (5; 11), (6; 12).\nChọn 7 số khác nhau từ 6 cặp đó, theo nguyên lí chuồng bồ câu phải có ít nhất 2 số cùng một cặp ⇒ hiệu của chúng bằng 6.',
    },
    rubricGuide: 'Chia thành 6 cặp hiệu 6 ⇒ chọn 7 số chắc chắn có 2 số cùng cặp (hiệu 6).',
  }),

  clTf({
    id: 'toan_cl_b050',
    lessonId: 'toan_cl_cd04',
    difficulty: 'nang_cao',
    prompt:
      'Bài 50: Cho 10 số tự nhiên bất kì a₁, a₂, …, a₁₀. Chứng tỏ rằng luôn có một số hoặc tổng một vài số liên tiếp trong dãy chia hết cho 10. Đánh giá các bước chứng minh sau:',
    statements: [
      {
        label: 'a)',
        text: 'Xét 10 tổng dồn: S₁ = a₁; S₂ = a₁ + a₂; …; S₁₀ = a₁ + a₂ + … + a₁₀.',
        isTrue: true,
        explanation: 'Đây là kỹ thuật xét 10 tổng tiền tố kinh điển.',
      },
      {
        label: 'b)',
        text: 'Nếu trong 10 tổng đó có một tổng chia hết cho 10 thì bài toán được chứng minh ngay.',
        isTrue: true,
        explanation: 'Vì mỗi Sₖ là một số hoặc tổng các số liên tiếp đầu tiên.',
      },
      {
        label: 'c)',
        text: 'Nếu không có tổng nào chia hết cho 10 thì 10 tổng chỉ nhận tối đa 9 số dư (từ 1 đến 9) khi chia cho 10, nên có 2 tổng Sᵢ và Sⱼ (i < j) cùng số dư.',
        isTrue: true,
        explanation: '10 tổng chia vào 9 số dư khác 0 ⇒ có ít nhất 2 tổng cùng số dư.',
      },
      {
        label: 'd)',
        text: 'Khi Sᵢ và Sⱼ (i < j) cùng số dư khi chia cho 10 thì hiệu Sⱼ − Sᵢ = aᵢ₊₁ + … + aⱼ chia hết cho 10.',
        isTrue: true,
        explanation: 'Hiệu hai tổng dồn chính là tổng các số liên tiếp từ aᵢ₊₁ đến aⱼ và chia hết cho 10.',
      },
    ],
    hints: {
      step1: 'Lập 10 tổng dồn S₁ = a₁, S₂ = a₁ + a₂, …, S₁₀ = a₁ + … + a₁₀.',
      step2: 'Xét 2 trường hợp: có tổng chia hết cho 10, hoặc cả 10 tổng chỉ có số dư từ 1 đến 9.',
      step3:
        'Xét 10 tổng dồn S₁ = a₁, S₂ = a₁ + a₂, …, S₁₀ = a₁ + … + a₁₀.\n• Nếu có Sₖ chia hết cho 10 ⇒ xong.\n• Nếu không có Sₖ nào chia hết cho 10 thì khi chia cho 10, cả 10 tổng chỉ nhận 9 số dư (1, 2, …, 9) ⇒ có 2 tổng Sᵢ, Sⱼ (i < j) cùng số dư ⇒ Sⱼ − Sᵢ = aᵢ₊₁ + … + aⱼ chia hết cho 10.',
    },
    rubricGuide: 'Dùng 10 tổng dồn S₁..S₁₀ và 9 số dư khác 0 khi chia cho 10 ⇒ luôn tìm được tổng liên tiếp chia hết cho 10.',
  }),

  clTf({
    id: 'toan_cl_b051',
    lessonId: 'toan_cl_cd04',
    difficulty: 'van_dung',
    prompt:
      'Bài 51: Trong một nhóm có 6 bạn, một số cặp bạn bắt tay nhau (hai bạn bất kì bắt tay nhau tối đa 1 lần, không ai tự bắt tay mình). Chứng tỏ rằng luôn có ít nhất 2 bạn có số cái bắt tay bằng nhau. Xét các nhận định sau:',
    statements: [
      {
        label: 'a)',
        text: 'Số cái bắt tay của mỗi bạn chỉ có thể nhận giá trị trong tập {0; 1; 2; 3; 4; 5}.',
        isTrue: true,
        explanation: 'Có 5 bạn khác nên mỗi bạn bắt tay từ 0 đến 5 lần.',
      },
      {
        label: 'b)',
        text: 'Không thể đồng thời có một bạn bắt tay 0 lần và một bạn bắt tay 5 lần.',
        isTrue: true,
        explanation: 'Nếu có bạn bắt tay cả 5 bạn kia thì không thể có bạn nào bắt tay 0 lần!',
      },
      {
        label: 'c)',
        text: 'Do đó số cái bắt tay thực sự xuất hiện chỉ rơi vào nhiều nhất 5 giá trị ({0; 1; 2; 3; 4} hoặc {1; 2; 3; 4; 5}).',
        isTrue: true,
        explanation: 'Loại trừ ít nhất một trong hai giá trị 0 hoặc 5 nên chỉ còn tối đa 5 “chuồng”.',
      },
      {
        label: 'd)',
        text: 'Có 6 bạn mà chỉ có tối đa 5 giá trị số cái bắt tay nên chắc chắn có ít nhất 2 bạn có số cái bắt tay bằng nhau.',
        isTrue: true,
        explanation: 'Nguyên lí chuồng bồ câu: 6 > 5.',
      },
    ],
    hints: {
      step1: 'Liệt kê các số cái bắt tay có thể có của mỗi bạn trong nhóm 6 người: 0, 1, 2, 3, 4, 5 (có 6 giá trị).',
      step2: 'Hai giá trị 0 và 5 có thể CÙNG XUẤT HIỆN trong nhóm không?',
      step3:
        'Số cái bắt tay của mỗi người nằm trong {0; 1; 2; 3; 4; 5}. Nhưng không thể vừa có người bắt tay 0 lần, vừa có người bắt tay cả 5 người còn lại.\nVậy số cái bắt tay của 6 bạn chỉ nhận tối đa 5 giá trị ({0; 1; 2; 3; 4} hoặc {1; 2; 3; 4; 5}).\nTheo nguyên lí chuồng bồ câu (6 > 5), luôn có ít nhất 2 bạn có số cái bắt tay bằng nhau.',
    },
    rubricGuide: 'Giá trị 0 và 5 không thể đồng thời tồn tại ⇒ 6 bạn chỉ có tối đa 5 mức bắt tay ⇒ có ít nhất 2 bạn bằng nhau.',
  }),

  clTf({
    id: 'toan_cl_b052',
    lessonId: 'toan_cl_cd04',
    difficulty: 'nang_cao',
    prompt:
      'Bài 52: Chọn 11 số khác nhau trong các số từ 1 đến 20. Chứng tỏ rằng luôn có 2 số mà số này chia hết cho số kia. Đánh giá các bước chứng minh:',
    statements: [
      {
        label: 'a)',
        text: 'Mỗi số tự nhiên đều viết được duy nhất dưới dạng tích của một số lẻ (phần lẻ) với một lũy thừa của 2 (như 1, 2, 4, 8, 16).',
        isTrue: true,
        explanation: 'Chia liên tiếp cho 2 đến khi ra số lẻ duy nhất (ví dụ 12 = 3 × 4, 20 = 5 × 4).',
      },
      {
        label: 'b)',
        text: 'Từ 1 đến 20 có đúng 10 số lẻ (1, 3, 5, 7, 9, 11, 13, 15, 17, 19), chia 20 số thành 10 nhóm theo phần lẻ.',
        isTrue: true,
        explanation: 'Ví dụ nhóm phần lẻ 1: {1; 2; 4; 8; 16}; nhóm phần lẻ 3: {3; 6; 12}; … tổng cộng đúng 10 nhóm.',
      },
      {
        label: 'c)',
        text: 'Chọn 11 số từ 10 nhóm này thì luôn có 2 số cùng một nhóm, và trong cùng một nhóm số lớn luôn chia hết cho số bé.',
        isTrue: true,
        explanation: 'Hai số cùng phần lẻ m có dạng m × 2ᵃ và m × 2ᵇ nên số lớn chia hết cho số bé.',
      },
      {
        label: 'd)',
        text: 'Chỉ cần chọn 10 số khác nhau từ 1 đến 20 cũng chắc chắn có 2 số chia hết cho nhau.',
        isTrue: false,
        explanation: 'Sai! Chọn 10 số {11; 12; 13; 14; 15; 16; 17; 18; 19; 20} thì không có 2 số nào chia hết cho nhau (vì 11 × 2 = 22 > 20).',
      },
    ],
    hints: {
      step1: 'Nhóm các số từ 1 đến 20 theo “phần lẻ” sau khi chia hết cho 2 nhiều lần nhất có thể.',
      step2: 'Từ 1 đến 20 có đúng 10 số lẻ (10 nhóm). Chọn 11 số ⇒ có 2 số cùng nhóm!',
      step3:
        'Chia 20 số thành 10 nhóm theo phần lẻ:\n{1; 2; 4; 8; 16}, {3; 6; 12}, {5; 10; 20}, {7; 14}, {9; 18}, {11}, {13}, {15}, {17}, {19}.\nChọn 11 số khác nhau từ 10 nhóm trên ⇒ theo nguyên lí chuồng bồ câu có ít nhất 2 số thuộc cùng một nhóm, khi đó số lớn chia hết cho số bé.',
    },
    rubricGuide: '10 nhóm theo phần lẻ (1..19) ⇒ chọn 11 số chắc chắn có 2 số cùng nhóm (chia hết cho nhau).',
  }),

  clTf({
    id: 'toan_cl_b053',
    lessonId: 'toan_cl_cd04',
    difficulty: 'van_dung',
    prompt:
      'Bài 53: Điền các số 1, 2, 3 vào các ô của bảng 3 × 3 (mỗi ô một số). Xét 8 tổng gồm: tổng 3 hàng, tổng 3 cột và tổng 2 đường chéo. Chứng tỏ rằng luôn có ít nhất 2 tổng bằng nhau. Xét các lập luận sau:',
    statements: [
      {
        label: 'a)',
        text: 'Mỗi hàng, cột hoặc đường chéo gồm 3 ô, nên tổng nhỏ nhất có thể là 1 + 1 + 1 = 3 và lớn nhất là 3 + 3 + 3 = 9.',
        isTrue: true,
        explanation: 'Mỗi ô nhận giá trị 1, 2 hoặc 3 nên tổng 3 ô nằm từ 3 đến 9.',
      },
      {
        label: 'b)',
        text: 'Chỉ có đúng 7 giá trị nguyên từ 3 đến 9 (gồm: 3, 4, 5, 6, 7, 8, 9).',
        isTrue: true,
        explanation: 'Số giá trị là 9 − 3 + 1 = 7 giá trị (“7 chuồng”).',
      },
      {
        label: 'c)',
        text: 'Có 8 tổng (“8 thỏ”) nhận tối đa 7 giá trị (“7 chuồng”), nên theo nguyên lí chuồng bồ câu chắc chắn có ít nhất 2 tổng bằng nhau.',
        isTrue: true,
        explanation: 'Vì 8 > 7 nên luôn có ít nhất 2 trong 8 tổng nhận cùng một giá trị.',
      },
      {
        label: 'd)',
        text: 'Nếu bảng chỉ cho phép điền số 1 hoặc 2 thì có thể làm cả 8 tổng khác nhau đôi một.',
        isTrue: false,
        explanation: 'Sai! Khi chỉ dùng 1 và 2 thì tổng chỉ nhận 4 giá trị (3, 4, 5, 6), càng chắc chắn có nhiều tổng bằng nhau.',
      },
    ],
    hints: {
      step1: 'Tìm giá trị nhỏ nhất và lớn nhất của tổng 3 ô bất kì trong bảng.',
      step2: 'Đếm số giá trị có thể có từ 3 đến 9 (7 giá trị) và so sánh với số lượng tổng (8 tổng).',
      step3:
        'Mỗi tổng gồm 3 số thuộc {1; 2; 3} nên nhận giá trị từ 3 đến 9 — tức chỉ có 7 giá trị có thể: 3, 4, 5, 6, 7, 8, 9.\nCó tất cả 8 tổng (3 hàng + 3 cột + 2 đường chéo) mà chỉ có 7 giá trị nên chắc chắn có ít nhất 2 tổng bằng nhau.',
    },
    rubricGuide: '8 tổng chỉ nhận 7 giá trị (3..9) ⇒ luôn có ít nhất 2 tổng bằng nhau.',
  }),

  clTf({
    id: 'toan_cl_b054',
    lessonId: 'toan_cl_cd04',
    difficulty: 'van_dung',
    prompt:
      'Bài 54: Trong một nhóm gồm 6 bạn, quan hệ “quen nhau” có tính đối xứng (A quen B thì B quen A; không tính tự quen mình). Chứng tỏ rằng luôn có ít nhất 2 bạn có số người quen trong nhóm bằng nhau. Đánh giá các bước chứng minh:',
    statements: [
      {
        label: 'a)',
        text: 'Mỗi bạn trong nhóm 6 người có thể quen từ 0 đến 5 người còn lại.',
        isTrue: true,
        explanation: 'Tập giá trị có thể là {0; 1; 2; 3; 4; 5}.',
      },
      {
        label: 'b)',
        text: 'Trong cùng một nhóm, không thể vừa có bạn quen 0 người vừa có bạn quen cả 5 người.',
        isTrue: true,
        explanation: 'Nếu bạn A quen cả 5 người còn lại thì ai cũng quen ít nhất 1 người (là A), nên không có ai quen 0 người.',
      },
      {
        label: 'c)',
        text: 'Do đó số người quen của 6 bạn chỉ có thể thuộc một trong hai tập 5 phần tử: {0; 1; 2; 3; 4} hoặc {1; 2; 3; 4; 5}.',
        isTrue: true,
        explanation: 'Chỉ có tối đa 5 giá trị khác nhau cho 6 bạn.',
      },
      {
        label: 'd)',
        text: 'Theo nguyên lí chuồng bồ câu (6 > 5), chắc chắn có ít nhất 2 bạn có số người quen bằng nhau.',
        isTrue: true,
        explanation: 'Đây chính là định lí quen thuộc về đồ thị hữu hạn (tương tự Bài 51).',
      },
    ],
    hints: {
      step1: 'Tương tự bài toán bắt tay (Bài 51), xét tập giá trị số người quen của mỗi bạn.',
      step2: 'Giá trị 0 và 5 loại trừ lẫn nhau ⇒ 6 bạn chỉ nhận tối đa 5 giá trị.',
      step3:
        'Số người quen của mỗi bạn nằm trong {0; 1; 2; 3; 4; 5}. Vì không thể đồng thời có bạn quen 0 người và bạn quen cả 5 người nên chỉ có tối đa 5 giá trị xuất hiện.\nCó 6 bạn mà chỉ có tối đa 5 giá trị ⇒ theo nguyên lí chuồng bồ câu luôn có ít nhất 2 bạn có số người quen bằng nhau.',
    },
    rubricGuide: '6 bạn chỉ nhận tối đa 5 giá trị số người quen (0 và 5 không đồng thời có) ⇒ luôn có ít nhất 2 bạn số người quen bằng nhau.',
  }),

  clTf({
    id: 'toan_cl_b055',
    lessonId: 'toan_cl_cd04',
    difficulty: 'nang_cao',
    prompt:
      'Bài 55: Viết 20 số 1, 2, 3, …, 20 xung quanh một vòng tròn theo thứ tự bất kì. Chứng tỏ rằng luôn có 3 số đứng liên tiếp nhau có tổng lớn hơn hoặc bằng 32. Xét các bước chứng minh:',
    statements: [
      {
        label: 'a)',
        text: 'Tổng của tất cả 20 số từ 1 đến 20 là: (1 + 20) × 20 : 2 = 210.',
        isTrue: true,
        explanation: 'Công thức tổng dãy cách đều: 21 × 10 = 210.',
      },
      {
        label: 'b)',
        text: 'Quanh vòng tròn có đúng 20 bộ ba số đứng liên tiếp; mỗi số xuất hiện đúng 3 lần trong 20 bộ ba đó.',
        isTrue: true,
        explanation: 'Mỗi số đứng ở vị trí đầu, giữa và cuối của 3 bộ ba khác nhau.',
      },
      {
        label: 'c)',
        text: 'Tổng của cả 20 bộ ba số liên tiếp là 3 × 210 = 630.',
        isTrue: true,
        explanation: 'Mỗi số cộng 3 lần nên tổng 20 bộ ba = 3 × 210 = 630.',
      },
      {
        label: 'd)',
        text: 'Nếu cả 20 bộ ba đều có tổng ≤ 31 thì tổng của chúng ≤ 20 × 31 = 620 < 630 (vô lí) ⇒ phải có ít nhất 1 bộ ba có tổng ≥ 32.',
        isTrue: true,
        explanation: 'Nguyên lí chuồng bồ câu dạng trung bình: 630 : 20 = 31,5 > 31 ⇒ có ít nhất 1 bộ ba ≥ 32.',
      },
    ],
    hints: {
      step1: 'Tính tổng S của 20 số từ 1 đến 20, rồi xét tất cả 20 bộ ba số đứng liên tiếp quanh vòng tròn.',
      step2: 'Mỗi số xuất hiện trong đúng 3 bộ ba ⇒ tổng của cả 20 bộ ba bằng 3 × 210 = 630. So sánh 630 với 20 × 31 = 620!',
      step3:
        '• Tổng 20 số là 1 + 2 + … + 20 = 210.\n• Quanh vòng tròn có 20 bộ ba liên tiếp, mỗi số xuất hiện đúng 3 lần nên tổng của cả 20 bộ ba là 3 × 210 = 630.\n• Giả sử mọi bộ ba đều có tổng ≤ 31 ⇒ tổng cả 20 bộ ba ≤ 20 × 31 = 620 < 630 (vô lí!).\nVậy luôn có ít nhất 3 số liên tiếp có tổng ≥ 32.',
    },
    rubricGuide: 'Tổng 20 bộ ba = 3 × 210 = 630 > 20 × 31 = 620 ⇒ luôn có 3 số liên tiếp có tổng ≥ 32.',
  }),

  clTf({
    id: 'toan_cl_b056',
    lessonId: 'toan_cl_cd04',
    difficulty: 'nang_cao',
    prompt:
      'Bài 56: Chứng tỏ rằng trong 7 số tự nhiên bất kì luôn chọn được 2 số có tổng hoặc hiệu chia hết cho 10. Đánh giá các bước chứng minh:',
    statements: [
      {
        label: 'a)',
        text: 'Chia 10 số dư khi chia cho 10 thành 6 nhóm: {0}, {1; 9}, {2; 8}, {3; 7}, {4; 6}, {5}.',
        isTrue: true,
        explanation: '6 nhóm này chứa đủ 10 số dư từ 0 đến 9.',
      },
      {
        label: 'b)',
        text: 'Có 7 số tự nhiên xếp vào 6 nhóm số dư, nên theo nguyên lí chuồng bồ câu luôn có ít nhất 2 số thuộc cùng một nhóm.',
        isTrue: true,
        explanation: 'Vì 7 > 6 nên chắc chắn có 2 số rơi vào cùng một nhóm.',
      },
      {
        label: 'c)',
        text: 'Nếu 2 số cùng nhóm có cùng số dư thì hiệu chia hết cho 10; nếu có hai số dư bổ sung (như 1 và 9, 2 và 8, …) thì tổng chia hết cho 10.',
        isTrue: true,
        explanation: 'Cả hai khả năng đều cho tổng hoặc hiệu chia hết cho 10.',
      },
      {
        label: 'd)',
        text: 'Chỉ cần 6 số tự nhiên bất kì cũng luôn chọn được 2 số có tổng hoặc hiệu chia hết cho 10.',
        isTrue: false,
        explanation: 'Sai! Với 6 số {0; 1; 2; 3; 4; 5}, không có hai số nào có tổng hay hiệu chia hết cho 10.',
      },
    ],
    hints: {
      step1: 'Ghép các số dư khi chia cho 10 có tổng bằng 10 vào cùng một “chuồng”.',
      step2: 'Ta có 6 chuồng: {0}, {1; 9}, {2; 8}, {3; 7}, {4; 6}, {5}. 7 số vào 6 chuồng ⇒ có 2 số chung chuồng.',
      step3:
        'Chia 10 số dư khi chia cho 10 thành 6 nhóm: {0}, {1; 9}, {2; 8}, {3; 7}, {4; 6}, {5}.\nCó 7 số tự nhiên nên luôn có ít nhất 2 số thuộc cùng 1 nhóm:\n• Nếu cùng số dư ⇒ hiệu chia hết cho 10.\n• Nếu khác số dư trong cùng nhóm ⇒ tổng hai số dư bằng 10 ⇒ tổng hai số chia hết cho 10.',
    },
    rubricGuide: '6 nhóm số dư {0}, {1;9}, {2;8}, {3;7}, {4;6}, {5} ⇒ 7 số chắc chắn có 2 số chung nhóm (tổng hoặc hiệu chia hết cho 10).',
  }),
];
