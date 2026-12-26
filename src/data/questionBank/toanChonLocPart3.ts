import { Question } from '../../types/curriculum';
import { clFill, clIntAccepted, clMc, clTf } from './toanChonLocHelpers';

/**
 * 216 Bài toán chọn lọc – nâng cao Lớp 4 (Thầy Trần Hữu Hiếu – MATHX)
 * Phần 3: Chủ đề 5 (Bài 57 → Bài 70) & Chủ đề 6 (Bài 71 → Bài 84) — 28 bài.
 */
export const TOAN_CHON_LOC_PART3_QUESTIONS: Question[] = [
  // =========================================================================
  // CHỦ ĐỀ 5: CÂN ĐĨA – ĐONG NƯỚC – ĐO THỜI GIAN (Bài 57 → Bài 70)
  // =========================================================================
  clFill({
    id: 'toan_cl_b057',
    lessonId: 'toan_cl_cd05',
    difficulty: 'van_dung',
    prompt:
      'Bài 57: Có 10 viên bi bề ngoài giống hệt nhau, trong đó có đúng 1 viên nhẹ hơn các viên còn lại. Dùng cân đĩa (cân thăng bằng hai đĩa, không có quả cân), hỏi cần cân ít nhất bao nhiêu lần để chắc chắn tìm ra viên bi nhẹ hơn đó?',
    expression: 'Số lần cân ít nhất cho 10 viên bi (1 viên nhẹ hơn) = ?',
    steps: [
      {
        label: 'Số lần cân ít nhất',
        placeholder: 'Nhập số',
        displayAnswer: '3',
        acceptedAnswers: clIntAccepted(3, 'lần'),
      },
    ],
    hints: {
      step1: 'Mỗi lần cân đĩa có tối đa 3 kết quả (trái nhẹ hơn, phải nhẹ hơn, thăng bằng), nên k lần cân phân biệt được tối đa 3ᵏ viên bi.',
      step2: 'Với 2 lần cân: tối đa 3 × 3 = 9 viên < 10 viên ⇒ không đủ! Với 3 lần cân: 3 × 3 × 3 = 27 ≥ 10 viên ⇒ đủ.',
      step3:
        '• 2 lần cân chỉ phân biệt tối đa 3 × 3 = 9 viên < 10 viên ⇒ cần ít nhất 3 lần cân.\n• Cách cân 3 lần: chia 10 viên thành 3 nhóm (3 – 3 – 4).\n  – Lần 1: cân 3 viên với 3 viên.\n  – Nếu lệch: lấy 3 viên ở đĩa nhẹ hơn, cân 1–1 (lần 2) tìm ngay viên nhẹ (thậm chí chỉ hết 2 lần).\n  – Nếu thăng bằng: viên nhẹ ở nhóm 4 viên ngoài. Lần 2 cân 2–2 chọn ra 2 viên nhẹ hơn; lần 3 cân 1–1 tìm ra viên nhẹ.\nĐáp số: 3 lần cân.',
    },
    rubricGuide: 'Đáp số: 3 lần cân (3 × 3 = 9 < 10 ≤ 27; lần 1 cân 3–3).',
  }),

  clMc({
    id: 'toan_cl_b058',
    lessonId: 'toan_cl_cd05',
    difficulty: 'van_dung',
    prompt:
      'Bài 58: Có hai đồng hồ cát loại 5 phút và 8 phút. Làm thế nào để đo đúng 11 phút?',
    options: [
      'Lật cả hai lúc 0 phút; phút thứ 5 lật lại đồng hồ 5 phút; phút thứ 8 đồng hồ 8 phút hết (lúc này đồng hồ 5 phút đã chảy 3 phút) → lật ngược đồng hồ 5 phút cho chảy nốt 3 phút (8 + 3 = 11 phút)',
      'Chạy hết đồng hồ 8 phút rồi chạy tiếp đồng hồ 5 phút (8 + 5 = 13 phút)',
      'Lật cả hai cùng lúc, đợi đồng hồ 5 phút hết rồi bấm giờ đến khi đồng hồ 8 phút hết là được 11 phút',
      'Không thể đo đúng 11 phút bằng hai đồng hồ 5 phút và 8 phút',
    ],
    correctIndex: 0,
    explanation:
      '• Thời điểm t = 0: lật cả hai đồng hồ 5 phút và 8 phút.\n• Tại t = 5 phút: đồng hồ 5 phút chảy hết → lập tức lật ngược đồng hồ 5 phút (đồng hồ 8 phút còn 3 phút).\n• Tại t = 8 phút: đồng hồ 8 phút chảy hết; lúc này đồng hồ 5 phút đã chảy xuống đúng 3 phút → lập tức lật ngược đồng hồ 5 phút lại để lượng cát 3 phút chảy hết.\n• Khi đồng hồ 5 phút hết là đúng 8 + 3 = 11 phút!\nĐáp số: 8 + 3 = 11 phút theo quy trình trên.',
    hints: {
      step1: 'Tách 11 = 8 + 3 (hoặc tạo đoạn thời gian 3 phút từ hiệu 8 − 5 = 3).',
      step2: 'Lật cả hai đồng hồ lúc 0 phút; khi 5 phút hết thì lật ngay đồng hồ 5 phút; khi 8 phút hết thì trong đồng hồ 5 phút đã chảy xuống đúng 3 phút!',
      step3:
        '• t = 0: lật đồng hồ 5 phút và 8 phút.\n• t = 5 phút: đồng hồ 5 phút hết → lật ngay đồng hồ 5 phút.\n• t = 8 phút: đồng hồ 8 phút hết, phần cát đã chảy ở đồng hồ 5 phút đúng bằng 8 − 5 = 3 phút → lật ngược đồng hồ 5 phút để 3 phút đó chảy hết.\n• Thời điểm kết thúc: 8 + 3 = 11 phút.\nĐáp số: Đo được đúng 11 phút.',
    },
  }),

  clFill({
    id: 'toan_cl_b059',
    lessonId: 'toan_cl_cd05',
    difficulty: 'van_dung',
    prompt:
      'Bài 59: Có cân đĩa và 4 quả cân có khối lượng 1 kg, 2 kg, 4 kg, 8 kg (chỉ đặt các quả cân lên cùng một đĩa, đĩa kia đặt vật cần cân). Hỏi có thể cân được tất cả bao nhiêu khối lượng nguyên khác nhau (từ 1 kg đến tối đa bao nhiêu kg)?',
    expression: 'Các quả cân 1 kg, 2 kg, 4 kg, 8 kg đặt 1 đĩa cân được từ 1 kg đến tối đa ? kg',
    steps: [
      {
        label: 'Khối lượng lớn nhất (kg)',
        placeholder: 'Nhập số',
        displayAnswer: '15',
        acceptedAnswers: clIntAccepted(15, 'kg'),
      },
      {
        label: 'Tổng số khối lượng nguyên cân được',
        placeholder: 'Nhập số',
        displayAnswer: '15',
        acceptedAnswers: clIntAccepted(15),
      },
    ],
    hints: {
      step1: 'Tính tổng khối lượng của cả 4 quả cân: 1 + 2 + 4 + 8.',
      step2: 'Các quả cân 1, 2, 4, 8 là các lũy thừa của 2, nên mọi số nguyên từ 1 đến 15 đều viết được thành tổng một số quả cân trong bộ này!',
      step3:
        'Tổng 4 quả cân là 1 + 2 + 4 + 8 = 15 kg.\nKiểm tra: 1, 2, 3 = 1 + 2, 4, 5 = 1 + 4, 6 = 2 + 4, 7 = 1 + 2 + 4, 8, 9 = 1 + 8, …, 15 = 1 + 2 + 4 + 8.\nCân được mọi vật có khối lượng nguyên từ 1 kg đến 15 kg (tổng cộng 15 khối lượng).\nĐáp số: Mọi khối lượng nguyên từ 1 kg đến 15 kg (15 khối lượng).',
    },
    rubricGuide: 'Đáp số: Từ 1 kg đến 15 kg (15 khối lượng nguyên).',
  }),

  clMc({
    id: 'toan_cl_b060',
    lessonId: 'toan_cl_cd05',
    difficulty: 'van_dung',
    prompt:
      'Bài 60: Chỉ dùng 2 chiếc can không vạch chia có dung tích 6 lít và 10 lít (nguồn nước không hạn chế), làm thế nào để đong được đúng 8 lít nước? Chọn chuỗi trạng thái (can 6 lít ; can 10 lít) đúng:',
    options: [
      '(0; 10) → (6; 4) → (0; 4) → (4; 0) → (4; 10) → (6; 8)',
      '(6; 0) → (0; 6) → (6; 6) → (2; 10) → (0; 8)',
      '(0; 10) → (6; 4) → (6; 0) → (0; 8)',
      'Không thể đong được 8 lít vì 6 và 10 đều là số chẵn',
    ],
    correctIndex: 0,
    explanation:
      'Ghi trạng thái (can 6 L ; can 10 L):\n1. Đổ đầy can 10 L: (0; 10).\n2. Rót từ 10 L sang đầy 6 L: (6; 4).\n3. Đổ hết can 6 L đi: (0; 4).\n4. Rót 4 L từ can 10 L sang can 6 L: (4; 0).\n5. Đổ đầy can 10 L: (4; 10).\n6. Rót từ 10 L sang đầy can 6 L (cần thêm 2 L): (6; 8) → trong can 10 L còn đúng 8 lít!\nĐáp số: (0; 10) → (6; 4) → (0; 4) → (4; 0) → (4; 10) → (6; 8).',
    hints: {
      step1: 'Muốn còn 8 lít trong can 10 lít, ta cần rót đi 2 lít từ can 10 lít đầy — tức can 6 lít trước đó đang chứa sẵn 4 lít!',
      step2: 'Để tạo 4 lít: đổ đầy 10 L, rót sang 6 L là còn 4 L!',
      step3:
        'Các bước đong 8 lít (can 6 L ; can 10 L):\n(0; 10) → (6; 4) → (0; 4) → (4; 0) → (4; 10) → (6; 8).\nLúc này trong can 10 lít có đúng 8 lít nước.\nĐáp số: Đong được 8 lít trong can 10 lít sau 6 bước.',
    },
  }),

  clFill({
    id: 'toan_cl_b061',
    lessonId: 'toan_cl_cd05',
    difficulty: 'nang_cao',
    prompt:
      'Bài 61: Có một can 8 lít đựng đầy nước và hai can rỗng có dung tích 5 lít và 3 lít (không có vạch chia). Không đổ nước ra ngoài, cần thực hiện ít nhất bao nhiêu lần rót để chia 8 lít nước thành hai phần bằng nhau (mỗi phần 4 lít)?',
    expression: 'Số lần rót ít nhất để chia 8 lít thành 4 lít và 4 lít = ?',
    steps: [
      {
        label: 'Số lần rót ít nhất',
        placeholder: 'Nhập số',
        displayAnswer: '7',
        acceptedAnswers: clIntAccepted(7, 'lần'),
      },
    ],
    hints: {
      step1: 'Ghi trạng thái theo bộ ba (can 8 L ; can 5 L ; can 3 L), bắt đầu từ (8; 0; 0) và đích là (4; 4; 0).',
      step2: 'Lần 1 rót đầy 5 L: (3; 5; 0) → rót sang 3 L: (3; 2; 3) → rót 3 L về 8 L: (6; 2; 0) → rót 2 L sang 3 L: (6; 0; 2) → …',
      step3:
        'Chuỗi 7 lần rót ngắn nhất (can 8 L ; can 5 L ; can 3 L):\n(8; 0; 0) →₁ (3; 5; 0) →₂ (3; 2; 3) →₃ (6; 2; 0) →₄ (6; 0; 2) →₅ (1; 5; 2) →₆ (1; 4; 3) →₇ (4; 4; 0).\nKhi đó can 8 L và can 5 L mỗi can chứa đúng 4 lít.\nĐáp số: 7 lần rót.',
    },
    rubricGuide: 'Đáp số: 7 lần rót: (8;0;0)→(3;5;0)→(3;2;3)→(6;2;0)→(6;0;2)→(1;5;2)→(1;4;3)→(4;4;0).',
  }),

  clMc({
    id: 'toan_cl_b062',
    lessonId: 'toan_cl_cd05',
    difficulty: 'nang_cao',
    prompt:
      'Bài 62: Có 4 viên bi bề ngoài giống hệt nhau, trong đó có đúng 1 viên khác khối lượng (nhưng chưa biết nặng hơn hay nhẹ hơn). Dùng cân đĩa (không có quả cân) chỉ cân đúng 2 lần, hỏi có đủ để chắc chắn tìm ra viên bi khác khối lượng đó không (chỉ cần chỉ ra viên nào, không cần biết nặng hay nhẹ)?',
    options: [
      'Có, 2 lần cân là đủ (Lần 1 cân A với B; Lần 2 cân A với C hoặc C với A)',
      'Không đủ, bắt buộc phải cân 3 lần',
      'Chỉ đủ nếu biết trước viên giả nhẹ hơn',
      'Chỉ tìm được nếu lần cân đầu tiên cân bằng',
    ],
    correctIndex: 0,
    explanation:
      'Đánh số 4 viên là A, B, C, D.\n• Lần 1: cân A với B.\n  – Nếu A = B: cả A và B đều là bi thật, viên giả là C hoặc D. Lần 2 cân C với A (bi thật): nếu C ≠ A thì C là viên giả; nếu C = A thì D là viên giả!\n  – Nếu A ≠ B: cả C và D đều là bi thật, viên giả là A hoặc B. Lần 2 cân A với C (bi thật): nếu A ≠ C thì A là viên giả; nếu A = C thì B là viên giả!\nĐáp số: Có, 2 lần cân là đủ.',
    hints: {
      step1: 'Gọi 4 viên bi là A, B, C, D. Lần 1 cân A với B sẽ tách được 2 viên bi CHẮC CHẮN THẬT!',
      step2: 'Dùng một viên bi chắc chắn thật để so với 1 trong 2 viên nghi ngờ ở lần cân thứ 2.',
      step3:
        'Lần 1: cân A với B.\n• Nếu A = B ⇒ A, B thật; viên giả là C hoặc D. Lần 2 cân C với A: nếu C ≠ A thì C giả, nếu C = A thì D giả.\n• Nếu A ≠ B ⇒ C, D thật; viên giả là A hoặc B. Lần 2 cân A với C: nếu A ≠ C thì A giả, nếu A = C thì B giả.\nĐáp số: Có, 2 lần cân là đủ.',
    },
  }),

  clFill({
    id: 'toan_cl_b063',
    lessonId: 'toan_cl_cd05',
    difficulty: 'nang_cao',
    prompt:
      'Bài 63: Với cân đĩa được phép đặt quả cân lên CẢ HAI ĐĨA, ta có bộ quả cân 1 kg, 3 kg, 9 kg, 27 kg.\n(a) Biết cân 2 kg bằng cách đặt (vật 2 kg + quả 1 kg) = quả 3 kg; cân 5 kg bằng cách đặt (vật 5 kg + quả 1 kg + quả 3 kg) = quả 9 kg. Hỏi dùng cả 4 quả cân đó cân được khối lượng lớn nhất là bao nhiêu kg?\n(b) Để cân được mọi vật có khối lượng nguyên từ 1 kg đến 40 kg (đặt quả cân lên cả 2 đĩa), cần ít nhất bao nhiêu quả cân?',
    expression: 'Bộ quả cân 1, 3, 9, 27 kg đặt 2 đĩa',
    steps: [
      {
        label: 'Khối lượng lớn nhất cân được (kg)',
        placeholder: 'Nhập số',
        displayAnswer: '40',
        acceptedAnswers: clIntAccepted(40, 'kg'),
      },
      {
        label: 'Số quả cân ít nhất để cân mọi khối lượng 1 đến 40 kg',
        placeholder: 'Nhập số',
        displayAnswer: '4',
        acceptedAnswers: clIntAccepted(4, 'quả cân'),
      },
    ],
    hints: {
      step1: 'Tổng 4 quả cân: 1 + 3 + 9 + 27 = 40 kg. Với mỗi quả cân, ta có 3 lựa chọn: đặt đĩa trái, đặt đĩa phải hoặc không dùng.',
      step2: 'Với 3 quả cân, nhiều nhất chỉ cân được (3 × 3 × 3 − 1) : 2 = 13 khối lượng < 40! Với 4 quả cân: (3⁴ − 1) : 2 = 40 khối lượng.',
      step3:
        '(a) Khối lượng lớn nhất khi đặt cả 4 quả cân lên cùng 1 đĩa: 1 + 3 + 9 + 27 = 40 kg.\n• Cân 2 kg: 2 + 1 = 3; cân 5 kg: 5 + 1 + 3 = 9; cân 40 kg: 1 + 3 + 9 + 27 = 40.\n(b) Với k quả cân (mỗi quả có 3 trạng thái: +1, −1, 0), số khối lượng nguyên dương nhiều nhất là (3ᵏ − 1) : 2.\n• k = 3 ⇒ tối đa (27 − 1) : 2 = 13 < 40.\n• k = 4 ⇒ tối đa (81 − 1) : 2 = 40 (chính là bộ 1, 3, 9, 27 kg).\nĐáp số: (a) 40 kg; (b) Ít nhất 4 quả cân.',
    },
    rubricGuide: 'Đáp số: (a) 40 kg (2+1=3; 5+1+3=9; 40=1+3+9+27); (b) Ít nhất 4 quả cân.',
  }),

  clMc({
    id: 'toan_cl_b064',
    lessonId: 'toan_cl_cd05',
    difficulty: 'van_dung',
    prompt:
      'Bài 64: Có 5 túi kẹo, mỗi túi có 10 viên. Trong đó có 4 túi mỗi viên nặng 10 g, và 1 túi mỗi viên nặng 11 g. Chỉ được dùng cân điện tử (hiển thị chính xác số gam) ĐÚNG 1 LẦN, làm thế nào để tìm ra túi có viên nặng 11 g?',
    options: [
      'Đánh số túi 1 đến 5; lấy lần lượt 1, 2, 3, 4, 5 viên từ các túi 1, 2, 3, 4, 5 rồi cân chung: số gam vượt quá 150 g chính là số thứ tự túi nặng',
      'Lấy mỗi túi 2 viên đem cân chung 1 lần',
      'Lấy mỗi túi 1 viên đem cân chung 1 lần',
      'Không thể tìm được chỉ với 1 lần cân',
    ],
    correctIndex: 0,
    explanation:
      'Đánh số 5 túi là 1, 2, 3, 4, 5. Lấy từ túi 1 là 1 viên, túi 2 là 2 viên, túi 3 là 3 viên, túi 4 là 4 viên, túi 5 là 5 viên (tổng 1 + 2 + 3 + 4 + 5 = 15 viên).\nNếu cả 15 viên đều 10 g thì tổng khối lượng là 15 × 10 = 150 g. Nếu túi thứ k nặng 11 g/viên thì tổng khối lượng tăng thêm đúng k gam (bằng 150 + k gam).\nVậy hiệu (số gam cân được − 150) chính là số thứ tự túi nặng 11 g.\nĐáp số: Lấy 1, 2, 3, 4, 5 viên từ túi 1..5; túi nặng là túi thứ (M − 150).',
    hints: {
      step1: 'Nếu lấy số viên giống nhau ở mỗi túi thì cân 1 lần không phân biệt được túi nào thừa cân!',
      step2: 'Lấy số viên khác nhau từ mỗi túi: 1, 2, 3, 4, 5 viên (tổng 15 viên; chuẩn = 150 g).',
      step3:
        'Đánh số 5 túi từ 1 đến 5. Lấy 1, 2, 3, 4, 5 viên tương ứng từ túi 1, 2, 3, 4, 5 rồi đặt cả 15 viên lên cân điện tử.\nNếu túi k là túi nặng 11 g/viên thì khối lượng đo được là 15 × 10 + k = 150 + k (g) ⇒ k = M − 150.\nĐáp số: Lấy 1, 2, 3, 4, 5 viên từ các túi 1, 2, 3, 4, 5.',
    },
  }),

  clMc({
    id: 'toan_cl_b065',
    lessonId: 'toan_cl_cd05',
    difficulty: 'van_dung',
    prompt:
      'Bài 65: Có 2 sợi dây, mỗi sợi đốt cháy hết mất đúng 60 phút nhưng tốc độ cháy KHÔNG ĐỀU (cắt đôi sợi dây không chắc cháy mất 30 phút). Làm thế nào để đo được đúng 45 phút?',
    options: [
      'Lúc đầu đốt cả 2 đầu dây 1 và 1 đầu dây 2; khi dây 1 cháy hết (được 30 phút) thì đốt ngay đầu còn lại của dây 2 → dây 2 cháy hết sau thêm 15 phút (30 + 15 = 45 phút)',
      'Gấp đôi dây 1 lấy nửa sợi rồi đốt cùng nửa sợi dây 2',
      'Đốt 1 đầu dây 1 đến khi còn một phần tư rồi tắt',
      'Đốt cả hai đầu của cả hai sợi dây cùng lúc',
    ],
    correctIndex: 0,
    explanation:
      'Dù dây cháy không đều, nếu đốt cùng lúc cả hai đầu của một sợi dây 60 phút thì nó luôn cháy hết trong đúng 60 : 2 = 30 phút!\n• Lúc t = 0: đốt cả 2 đầu dây 1 và 1 đầu dây 2.\n• Lúc t = 30 phút: dây 1 cháy hết; dây 2 còn lại phần cháy hết trong 30 phút (nếu đốt 1 đầu) → lập tức đốt nốt đầu còn lại của dây 2.\n• Dây 2 cháy hết sau 30 : 2 = 15 phút nữa ⇒ tổng cộng 30 + 15 = 45 phút.\nĐáp số: Đốt 2 đầu dây 1 + 1 đầu dây 2; sau 30 phút đốt đầu kia dây 2.',
    hints: {
      step1: 'Đốt đồng thời HAI ĐẦU của một sợi dây 60 phút sẽ cháy hết trong bao nhiêu phút (dù dây cháy không đều)?',
      step2: 'Đốt 2 đầu dây 1 + 1 đầu dây 2 sẽ đánh dấu mốc 30 phút; phần còn lại của dây 2 cũng ứng với 30 phút nếu đốt 1 đầu, nên đốt thêm đầu kia sẽ còn 15 phút!',
      step3:
        '• t = 0: đốt 2 đầu dây 1 và 1 đầu dây 2.\n• t = 30 phút: dây 1 cháy hết; lập tức đốt đầu còn lại của dây 2.\n• Phần còn lại của dây 2 cháy từ hai đầu mất đúng 30 : 2 = 15 phút ⇒ kết thúc lúc 30 + 15 = 45 phút.\nĐáp số: Đo được đúng 45 phút.',
    },
  }),

  clMc({
    id: 'toan_cl_b066',
    lessonId: 'toan_cl_cd05',
    difficulty: 'nang_cao',
    prompt:
      'Bài 66: Có hai đồng hồ cát loại 4 phút và 7 phút. Làm thế nào để đo được đúng 9 phút?',
    options: [
      't = 0 lật cả hai; t = 4 lật đồng hồ 4 phút; t = 7 lật đồng hồ 7 phút; t = 8 (đồng hồ 4 phút hết lần 2, đồng hồ 7 phút mới chảy 1 phút) lật ngược đồng hồ 7 phút → t = 9 phút',
      'Chạy đồng hồ 7 phút rồi chạy thêm nửa đồng hồ 4 phút',
      'Lật cả hai lúc 0 phút, khi đồng hồ 4 phút hết thì bắt đầu tính đến khi đồng hồ 7 phút hết là 9 phút',
      'Lật đồng hồ 4 phút hai lần liên tiếp rồi thêm 1 phút ước lượng',
    ],
    correctIndex: 0,
    explanation:
      '• t = 0: lật cả đồng hồ 4 phút và 7 phút.\n• t = 4 phút: đồng hồ 4 phút hết → lật ngay đồng hồ 4 phút.\n• t = 7 phút: đồng hồ 7 phút hết → lật ngay đồng hồ 7 phút (đồng hồ 4 phút còn 1 phút).\n• t = 8 phút: đồng hồ 4 phút hết lần 2; lúc này đồng hồ 7 phút mới chảy xuống đúng 1 phút → lập tức lật ngược đồng hồ 7 phút cho 1 phút cát đó chảy hết.\n• Khi hết là đúng 8 + 1 = 9 phút!\nĐáp số: t = 0 → t = 4 → t = 7 → t = 8 → t = 9 phút.',
    hints: {
      step1: 'Tách 9 = 8 + 1 = 4 × 2 + (8 − 7). Cần giữ lại đúng 1 phút cát trong đồng hồ 7 phút tại mốc t = 8!',
      step2: 'Lật đồng hồ 4 phút liên tục hai lần (t = 0, t = 4 → hết lúc t = 8), đồng thời lật lại đồng hồ 7 phút lúc t = 7!',
      step3:
        '• t = 0: lật cả hai.\n• t = 4: lật 4 phút.\n• t = 7: lật 7 phút.\n• t = 8: 4 phút hết lần 2, đồng hồ 7 phút vừa chảy đúng 1 phút → lật ngược đồng hồ 7 phút để chạy hết 1 phút đó.\n• Tổng thời gian: 8 + 1 = 9 phút.\nĐáp số: Đo được đúng 9 phút.',
    },
  }),

  clFill({
    id: 'toan_cl_b067',
    lessonId: 'toan_cl_cd05',
    difficulty: 'nang_cao',
    prompt:
      'Bài 67: Có 12 viên bi bề ngoài giống hệt nhau, trong đó có đúng 1 viên khác khối lượng (chưa biết nặng hơn hay nhẹ hơn). Dùng cân đĩa không có quả cân, hỏi cần ít nhất bao nhiêu lần cân để vừa tìm ra viên bi đó vừa biết nó nặng hơn hay nhẹ hơn?',
    expression: 'Số lần cân ít nhất cho 12 viên bi (chưa biết nặng/nhẹ) = ?',
    steps: [
      {
        label: 'Số lần cân ít nhất',
        placeholder: 'Nhập số',
        displayAnswer: '3',
        acceptedAnswers: clIntAccepted(3, 'lần'),
      },
    ],
    hints: {
      step1: 'Có 12 × 2 = 24 khả năng (12 viên × nặng/nhẹ). 2 lần cân chỉ cho tối đa 3 × 3 = 9 < 24 kết quả; 3 lần cân cho 27 ≥ 24 kết quả!',
      step2: 'Lần 1 cân 4 viên {1, 2, 3, 4} với 4 viên {5, 6, 7, 8} (để ngoài {9, 10, 11, 12}).',
      step3:
        '• 2 lần cân tối đa phân biệt 9 < 24 khả năng ⇒ cần ít nhất 3 lần cân.\n• Cách cân 3 lần: Lần 1 đặt {1, 2, 3, 4} vs {5, 6, 7, 8}.\n  – Nếu bằng: viên giả ở {9, 10, 11, 12}. Lần 2 cân {9, 10, 11} vs {1, 2, 3} (bi thật): nếu bằng thì 12 giả (lần 3 cân 12 vs 1 biết nặng/nhẹ); nếu lệch thì biết nặng/nhẹ và cân 9 vs 10 tìm ra.\n  – Nếu lệch (giả sử {1, 2, 3, 4} nặng hơn): Lần 2 cân {1, 2, 5} vs {3, 6, 9} (9 thật). Mỗi nhánh (bằng, trái nặng, phải nặng) đều còn tối đa 3 khả năng ⇒ lần 3 phân định dứt điểm!\nĐáp số: 3 lần cân.',
    },
    rubricGuide: 'Đáp số: 3 lần cân (Lần 1: 4–4; Lần 2: 3–3 đảo nhóm; Lần 3: 1–1).',
  }),

  clMc({
    id: 'toan_cl_b068',
    lessonId: 'toan_cl_cd05',
    difficulty: 'van_dung',
    prompt:
      'Bài 68: Chỉ dùng hai can không vạch chia có dung tích 9 lít và 4 lít (nguồn nước không hạn chế), làm thế nào để đong được đúng 6 lít nước? Chọn chuỗi trạng thái (can 9 lít ; can 4 lít) đúng:',
    options: [
      '(9; 0) → (5; 4) → (5; 0) → (1; 4) → (1; 0) → (0; 1) → (9; 1) → (6; 4)',
      '(0; 4) → (4; 0) → (4; 4) → (6; 2)',
      '(9; 0) → (5; 4) → (0; 4) → (6; 0)',
      'Không thể đong được 6 lít từ 9 lít và 4 lít',
    ],
    correctIndex: 0,
    explanation:
      'Ghi trạng thái (can 9 L ; can 4 L):\n(9; 0) → (5; 4) → (5; 0) → (1; 4) → (1; 0) → (0; 1) → (9; 1) → (6; 4).\nKhi đó trong can 9 lít còn đúng 6 lít nước! (vì 9 − 3 = 6; cần sẵn 1 L trong can 4 L để lấy đi đúng 3 L).\nĐáp số: (9; 0) → (5; 4) → (5; 0) → (1; 4) → (1; 0) → (0; 1) → (9; 1) → (6; 4).',
    hints: {
      step1: 'Để tạo 6 lít trong can 9 lít, ta cần rót đi 3 lít từ can 9 lít đầy — tức can 4 lít phải đang có sẵn 1 lít!',
      step2: 'Cách tạo 1 lít: đổ đầy 9 L rồi rót ra 2 lần can 4 L (9 − 4 − 4 = 1 L)!',
      step3:
        'Các bước (can 9 L ; can 4 L):\n• Tạo 1 L: (9; 0) → (5; 4) → (5; 0) → (1; 4) → (1; 0) → (0; 1).\n• Đổ đầy 9 L rồi rót sang đầy 4 L (lấy đi 3 L): (9; 1) → (6; 4).\nVậy trong can 9 lít có đúng 6 lít nước.\nĐáp số: Đong được 6 lít trong can 9 lít.',
    },
  }),

  clFill({
    id: 'toan_cl_b069',
    lessonId: 'toan_cl_cd05',
    difficulty: 'co_ban',
    prompt:
      'Bài 69: Có 3 túi gạo có khối lượng khác nhau đôi một. Dùng cân đĩa, mỗi lần cân đặt 1 túi vào mỗi đĩa để so sánh nặng – nhẹ. Hỏi cần cân ít nhất bao nhiêu lần để CHẮC CHẮN sắp xếp được 3 túi gạo từ nhẹ nhất đến nặng nhất?',
    expression: 'Số lần cân ít nhất để chắc chắn sắp xếp 3 túi gạo = ?',
    steps: [
      {
        label: 'Số lần cân ít nhất',
        placeholder: 'Nhập số',
        displayAnswer: '3',
        acceptedAnswers: clIntAccepted(3, 'lần'),
      },
    ],
    hints: {
      step1: 'Có 3 × 2 × 1 = 6 thứ tự sắp xếp có thể của 3 túi gạo. Mỗi lần cân so sánh 2 túi khác nhau chỉ cho 2 kết quả (nặng hơn hoặc nhẹ hơn).',
      step2: 'Với 2 lần cân, số khả năng phân biệt tối đa là 2 × 2 = 4 < 6 ⇒ chưa chắc chắn sắp xếp được trong mọi trường hợp!',
      step3:
        '• Có 6 thứ tự có thể cho 3 túi gạo A, B, C. Mỗi lần cân 1–1 chỉ cho 2 kết quả (vì 3 túi khác khối lượng).\n• 2 lần cân phân biệt tối đa 2 × 2 = 4 < 6 thứ tự ⇒ cần ít nhất 3 lần cân.\n• Cách cân tối đa 3 lần: Lần 1 cân A với B (giả sử A < B). Lần 2 cân B với C: nếu B < C thì xong (A < B < C); nếu C < B thì cần lần 3 cân A với C để biết C < A < B hay A < C < B.\nĐáp số: 3 lần cân.',
    },
    rubricGuide: 'Đáp số: 3 lần cân (có 6 thứ tự, 2 lần cân tối đa phân biệt 2 × 2 = 4 < 6).',
  }),

  clFill({
    id: 'toan_cl_b070',
    lessonId: 'toan_cl_cd05',
    difficulty: 'nang_cao',
    prompt:
      'Bài 70: Dùng hai đồng hồ cát 4 phút và 7 phút để đo đúng 9 phút (bắt đầu từ t = 0 lật cả hai đồng hồ). Hãy điền hai mốc thời điểm (tính bằng phút) ta phải lật lại đồng hồ 7 phút để kết thúc ở đúng phút thứ 9:',
    expression: 'Đo 9 phút bằng đồng hồ cát 4 phút và 7 phút',
    steps: [
      {
        label: 'Mốc lật lại đồng hồ 7 phút lần thứ nhất (phút)',
        placeholder: 'Nhập số',
        displayAnswer: '7',
        acceptedAnswers: clIntAccepted(7, 'phút'),
      },
      {
        label: 'Mốc lật ngược đồng hồ 7 phút để chạy nốt 1 phút cuối (phút)',
        placeholder: 'Nhập số',
        displayAnswer: '8',
        acceptedAnswers: clIntAccepted(8, 'phút'),
      },
    ],
    hints: {
      step1: 'Theo dõi đồng thời hai đồng hồ: đồng hồ 4 phút chạy hai lượt liên tiếp hết lúc 4 phút và 8 phút.',
      step2: 'Đồng hồ 7 phút hết lúc t = 7 phút (lật ngay), đến t = 8 phút thì đã chảy được đúng 1 phút → lật ngược lại để chạy thêm 1 phút thành 9 phút!',
      step3:
        '• t = 0: lật cả hai đồng hồ.\n• t = 4 phút: đồng hồ 4 phút hết → lật ngay đồng hồ 4 phút.\n• t = 7 phút: đồng hồ 7 phút hết → lật ngay đồng hồ 7 phút (lần 1).\n• t = 8 phút: đồng hồ 4 phút hết lần 2, đồng hồ 7 phút đã chảy đúng 1 phút → lật ngược đồng hồ 7 phút (lần 2) để 1 phút cát đó chảy hết.\n• Kết thúc lúc 8 + 1 = 9 phút.\nĐáp số: Mốc 7 phút và mốc 8 phút.',
    },
    rubricGuide: 'Đáp số: Lật lại đồng hồ 7 phút ở mốc 7 phút và lật ngược ở mốc 8 phút để đo đúng 9 phút.',
  }),

  // =========================================================================
  // CHỦ ĐỀ 6: TRÒ CHƠI CHIẾN THUẬT (Bài 71 → Bài 84)
  // =========================================================================
  clMc({
    id: 'toan_cl_b071',
    lessonId: 'toan_cl_cd06',
    difficulty: 'van_dung',
    prompt:
      'Bài 71: Hai bạn chơi trò cộng số bắt đầu từ 0. Mỗi lượt được cộng thêm một số tự nhiên từ 1 đến 6 vào tổng hiện tại. Ai đạt đúng tổng bằng 50 trước là người thắng cuộc. Hỏi người đi trước hay người đi sau có chiến thuật chắc chắn thắng, và bước đi đầu tiên như thế nào?',
    options: [
      'Người đi trước thắng; lượt đầu cộng 1 (đưa tổng về 1), sau đó luôn cộng (7 − k) khi đối thủ cộng k',
      'Người đi sau thắng; luôn cộng (7 − k) khi người đi trước cộng k',
      'Người đi trước thắng; lượt đầu cộng 6',
      'Người đi trước thắng; lượt đầu cộng 2 (đưa tổng về 2)',
    ],
    correctIndex: 0,
    explanation:
      'Chiến thuật cặp bù 7 = 1 + 6: vì 50 = 7 × 7 + 1 (chia 7 dư 1) nên người đi trước nói số 1 ở lượt đầu.\nMỗi khi đối thủ cộng k (1 ≤ k ≤ 6), người đi trước cộng (7 − k) để lần lượt chạm các mốc thắng: 1 → 8 → 15 → 22 → 29 → 36 → 43 → 50!\nĐáp số: Người đi trước thắng (lượt đầu cộng 1).',
    hints: {
      step1: 'Lùi từ đích 50: nếu đối thủ cộng tối đa 6, ta luôn ghép thành bước nhảy 1 + 6 = 7.',
      step2: 'Chia 50 cho 7: 50 = 7 × 7 + 1 (dư 1). Các mốc chắc chắn thắng là 1, 8, 15, 22, 29, 36, 43, 50.',
      step3:
        'Người đi trước chọn cộng 1 (tổng = 1). Sau đó mỗi khi đối thủ cộng k (từ 1 đến 6), người đi trước cộng (7 − k) để tổng luôn tăng thêm đúng 7.\nNgười đi trước sẽ lần lượt chiếm các số 1, 8, 15, 22, 29, 36, 43 và chạm đúng 50 để thắng.\nĐáp số: Người đi trước thắng (lượt đầu cộng 1).',
    },
  }),

  clMc({
    id: 'toan_cl_b072',
    lessonId: 'toan_cl_cd06',
    difficulty: 'nang_cao',
    prompt:
      'Bài 72: Trên bàn cờ 5 × 5 (như hình vẽ), quân cờ đặt ở góc dưới trái (ô (1; 1)). Hai người luân phiên di chuyển quân cờ: mỗi lượt đi sang phải 1 hoặc 2 ô, hoặc đi lên trên 1 hoặc 2 ô. Ai đưa quân cờ vào ô góc trên phải (ô (5; 5)) là người thắng cuộc. Ai có chiến thuật chắc chắn thắng?',
    image: 'cl_b072_ban_co_5x5.svg',
    imageCaption: 'Hình vẽ Bài 72: Bàn cờ 5 × 5, đi sang phải 1 hoặc 2 ô hoặc lên trên 1 hoặc 2 ô tới đích.',
    options: [
      'Người đi sau thắng (luôn đi đối xứng qua đường chéo chính để giữ khoảng cách ngang và dọc tới đích bằng nhau)',
      'Người đi trước thắng (lượt đầu đi sang phải 2 ô)',
      'Người đi trước thắng (lượt đầu đi lên trên 1 ô)',
      'Trò chơi có thể hòa nếu cả hai đi tối ưu',
    ],
    correctIndex: 0,
    explanation:
      'Gọi (x; y) là số bước ngang và dọc còn phải đi để tới đích (5; 5). Ban đầu ở (1; 1) có khoảng cách là (4; 4) — hai số bằng nhau!\nMỗi khi người đi trước đi sang phải k ô (k ∈ {1; 2}), người đi sau đi lên trên đúng k ô (và ngược lại). Nhờ vậy người đi sau luôn giữ được cặp khoảng cách bằng nhau (x = y) cho tới khi đưa về (0; 0) và giành chiến thắng!\nĐáp số: Người đi sau thắng.',
    hints: {
      step1: 'Ghi tọa độ hoặc khoảng cách còn lại (ngang; dọc) từ quân cờ đến ô đích (5; 5). Ban đầu khoảng cách là (4; 4).',
      step2: 'Chú ý đường chéo chính đi từ (1; 1) đến (5; 5): nếu đối thủ đi sang phải k ô, bạn đi theo hướng nào để đưa quân trở lại đường chéo chính?',
      step3:
        'Ban đầu quân cờ nằm trên đường chéo chính (1; 1), cách đích theo chiều ngang và chiều dọc đều là 4 ô.\nMỗi khi người đi trước đi sang phải k ô (1 hoặc 2 ô), người đi sau đi lên trên đúng k ô (và ngược lại). Quân cờ luôn quay về đường chéo chính cho tới khi đến đích (5; 5) ở lượt của người đi sau.\nĐáp số: Người đi sau thắng.',
    },
  }),

  clMc({
    id: 'toan_cl_b073',
    lessonId: 'toan_cl_cd06',
    difficulty: 'van_dung',
    prompt:
      'Bài 73: Có 3 ô trống tạo thành số có 3 chữ số □ □ □. Hai bạn An và Bình luân phiên điền chữ số (từ 0 đến 9): An điền chữ số hàng trăm (khác 0), Bình điền chữ số hàng chục, rồi An điền chữ số hàng đơn vị. Nếu số 3 chữ số tạo thành chia hết cho 9 thì An thắng, ngược lại Bình thắng. Hỏi ai có chiến thuật chắc chắn thắng?',
    options: [
      'An thắng, vì An điền chữ số cuối cùng nên luôn chọn được chữ số hàng đơn vị làm tổng 3 chữ số chia hết cho 9',
      'Bình thắng, vì Bình có thể chọn chữ số hàng chục sao cho tổng hai chữ số đầu chia hết cho 9',
      'Bình thắng, vì chỉ có 1 trong 10 chữ số chia hết cho 9',
      'Không ai có chiến thuật chắc chắn thắng',
    ],
    correctIndex: 0,
    explanation:
      'Gọi a (1 ≤ a ≤ 9) là chữ số hàng trăm của An và b (0 ≤ b ≤ 9) là chữ số hàng chục của Bình. Tổng hai chữ số đầu là s = a + b.\nVì An là người điền chữ số cuối cùng c (0 ≤ c ≤ 9): gọi r là số dư của s khi chia cho 9 (0 ≤ r ≤ 8), An chỉ cần chọn c = 9 − r (nếu r > 0) hoặc c = 0 (hay 9, nếu r = 0) thì a + b + c luôn chia hết cho 9!\nĐáp số: An thắng.',
    hints: {
      step1: 'Dấu hiệu chia hết cho 9 dựa vào điều gì? Ai là người điền chữ số cuối cùng?',
      step2: 'Bất kể hai chữ số đầu có tổng là bao nhiêu, người điền chữ số cuối (0 đến 9) có luôn tìm được 1 chữ số để tổng 3 chữ số chia hết cho 9 không?',
      step3:
        'An là người điền chữ số hàng đơn vị cuối cùng. Sau khi có chữ số hàng trăm a và hàng chục b, gọi r là số dư của (a + b) khi chia cho 9 (0 ≤ r ≤ 8).\nAn chỉ cần chọn chữ số hàng đơn vị là c = 9 − r (hoặc c = 0 khi r = 0) thì tổng a + b + c chia hết cho 9.\nĐáp số: An chắc chắn thắng.',
    },
  }),

  clMc({
    id: 'toan_cl_b074',
    lessonId: 'toan_cl_cd06',
    difficulty: 'van_dung',
    prompt:
      'Bài 74: Trên một dãy gồm 12 ô vuông liền nhau (đánh số từ 1 đến 12), hai người luân phiên tô màu 1 ô trống hoặc 2 ô trống liền nhau. Ai đến lượt không còn ô để tô là thua cuộc. Hỏi người đi trước hay người đi sau có chiến thuật chắc chắn thắng?',
    options: [
      'Người đi trước thắng (lượt đầu tô 2 ô chính giữa là ô 6 và ô 7, sau đó luôn tô đối xứng)',
      'Người đi sau thắng (luôn tô đối xứng qua tâm giữa ô 6 và ô 7)',
      'Người đi trước thắng (lượt đầu tô 1 ô ở ô số 1)',
      'Người đi sau thắng (luôn tô 2 ô ngay cạnh ô đối thủ vừa tô)',
    ],
    correctIndex: 0,
    explanation:
      'Chiến thuật đối xứng: ở lượt đầu tiên, người đi trước tô đúng 2 ô chính giữa là ô 6 và ô 7.\nKhi đó dãy còn lại chia thành 2 đoạn rời nhau bằng nhau hoàn toàn (ô 1..5 và ô 8..12). Mỗi khi đối thủ tô 1 hoặc 2 ô ở đoạn bên trái, người đi trước tô đúng các ô đối xứng ở đoạn bên phải (và ngược lại) nên luôn còn nước đi cho đến khi thắng!\nĐáp số: Người đi trước thắng.',
    hints: {
      step1: 'Vì 12 là số chẵn nên tâm đối xứng nằm giữa ô 6 và ô 7.',
      step2: 'Nếu người đi trước tô ngay hai ô 6 và 7 ở lượt đầu thì phần còn lại gồm hai nửa giống hệt nhau!',
      step3:
        'Lượt đầu, người đi trước tô 2 ô chính giữa là ô 6 và ô 7, chia dãy còn lại thành 2 nhánh đối xứng 5 ô (1..5 và 8..12).\nSau đó, mỗi khi đối thủ tô ô nào bên nhánh này, người đi trước tô đúng các ô đối xứng bên nhánh kia. Người đi trước luôn có nước đi và giành chiến thắng.\nĐáp số: Người đi trước thắng.',
    },
  }),

  clMc({
    id: 'toan_cl_b075',
    lessonId: 'toan_cl_cd06',
    difficulty: 'nang_cao',
    prompt:
      'Bài 75: Trên bàn cờ 8 × 8, quân cờ đặt ở góc dưới trái (ô (1; 1)). Hai người luân phiên di chuyển quân cờ sang phải 1 hoặc 2 ô, hoặc đi lên trên 1 hoặc 2 ô. Ai đưa quân cờ đến góc trên phải (ô (8; 8)) là người thắng cuộc. Ai có chiến thuật chắc chắn thắng?',
    options: [
      'Người đi sau thắng (luôn giữ quân cờ trở lại đường chéo chính có hai khoảng cách tới đích bằng nhau)',
      'Người đi trước thắng (lượt đầu đi sang phải 1 ô)',
      'Người đi trước thắng (lượt đầu đi lên trên 2 ô)',
      'Người đi trước thắng vì 8 là số chẵn',
    ],
    correctIndex: 0,
    explanation:
      'Hoàn toàn tương tự Bài 72! Ban đầu quân cờ ở ô (1; 1) trên đường chéo chính, khoảng cách ngang và dọc tới đích (8; 8) đều bằng 7 (cặp (7; 7)).\nMỗi khi người đi trước đi sang phải k ô (1 hoặc 2 ô), người đi sau đi lên trên đúng k ô (và ngược lại), luôn đưa quân cờ về đường chéo chính cho tới khi chạm ô (8; 8) để thắng!\nĐáp số: Người đi sau thắng.',
    hints: {
      step1: 'So sánh với Bài 72: từ (1; 1) đến (8; 8), khoảng cách theo hai chiều có bằng nhau không?',
      step2: 'Khoảng cách ban đầu là (7; 7) — hai số bằng nhau, nên người đi sau luôn bắt chước bước đi theo chiều kia!',
      step3:
        'Ban đầu khoảng cách ngang và dọc tới đích (8; 8) đều là 7 ô. Mỗi khi người đi trước đi theo một chiều k ô (k = 1 hoặc 2), người đi sau đi theo chiều kia đúng k ô để luôn giữ hai khoảng cách bằng nhau.\nQuân cờ sẽ chạm đích (8; 8) ở lượt của người đi sau.\nĐáp số: Người đi sau thắng.',
    },
  }),

  clMc({
    id: 'toan_cl_b076',
    lessonId: 'toan_cl_cd06',
    difficulty: 'co_ban',
    prompt:
      'Bài 76: Hai người luân phiên đặt các đồng xu giống hệt nhau lên một chiếc bàn tròn (các đồng xu không được chồng lên nhau và phải nằm gọn trên mặt bàn). Ai đến lượt không còn chỗ đặt là thua cuộc. Hỏi ai có chiến thuật chắc chắn thắng?',
    options: [
      'Người đi trước thắng (lượt đầu đặt đồng xu vào đúng tâm bàn tròn, sau đó luôn đặt đối xứng qua tâm)',
      'Người đi sau thắng (luôn đặt đối xứng qua tâm bàn)',
      'Người đi trước thắng (đặt sát mép bàn)',
      'Tùy thuộc vào kích thước của đồng xu',
    ],
    correctIndex: 0,
    explanation:
      'Chiến thuật đối xứng tâm kinh điển: người đi trước đặt đồng xu đầu tiên vào đúng TÂM hình tròn của mặt bàn.\nTừ đó trở đi, bất cứ khi nào người đi sau đặt được một đồng xu ở vị trí nào thì vị trí đối xứng qua tâm bàn chắc chắn còn trống — người đi trước đặt vào đó và luôn thắng!\nĐáp số: Người đi trước thắng.',
    hints: {
      step1: 'Hình tròn có một điểm rất đặc biệt là điểm nào?',
      step2: 'Nếu chiếm đúng tâm hình tròn ở lượt đầu, mọi vị trí còn lại đều đi theo từng cặp đối xứng qua tâm!',
      step3:
        'Người đi trước đặt đồng xu đầu tiên vào đúng tâm mặt bàn tròn.\nMỗi khi đối thủ đặt 1 đồng xu ở vị trí M, người đi trước đặt 1 đồng xu ở vị trí đối xứng với M qua tâm bàn (vị trí này luôn trống do tính đối xứng). Người đi trước chắc chắn thắng.\nĐáp số: Người đi trước thắng.',
    },
  }),

  clMc({
    id: 'toan_cl_b077',
    lessonId: 'toan_cl_cd06',
    difficulty: 'van_dung',
    prompt:
      'Bài 77: Hai người luân phiên đặt các quân đô-mi-nô cỡ 1 × 2 lên bàn cờ 8 × 8 (mỗi quân che đúng 2 ô liền kề, không chồng lên nhau). Ai đến lượt không đặt được quân nào nữa là thua cuộc. Hỏi ai có chiến thuật chắc chắn thắng?',
    options: [
      'Người đi sau thắng (luôn đặt quân đô-mi-nô đối xứng qua tâm bàn cờ 8 × 8)',
      'Người đi trước thắng (lượt đầu đặt quân ở trung tâm bàn cờ)',
      'Người đi trước thắng (đặt quân ở góc bàn cờ)',
      'Trò chơi luôn hòa vì 64 chia hết cho 2',
    ],
    correctIndex: 0,
    explanation:
      'Tâm của bàn cờ 8 × 8 là một giao điểm đường kẻ (nằm giữa 4 ô trung tâm), nên KHÔNG có quân đô-mi-nô 1 × 2 nào có thể tự đối xứng qua tâm (tức chiếm cả hai ô đối xứng nhau qua tâm).\nVì vậy mỗi khi người đi trước đặt 1 quân đô-mi-nô bất kì, 2 ô đối xứng của nó qua tâm bàn cờ chắc chắn còn trống và không trùng với quân vừa đặt ⇒ người đi sau luôn đặt đối xứng lại và giành chiến thắng!\nĐáp số: Người đi sau thắng.',
    hints: {
      step1: 'Tâm bàn cờ 8 × 8 nằm ở giữa 4 ô (hàng 4–5, cột 4–5). Một quân đô-mi-nô 1 × 2 có thể tự đối xứng qua tâm này không?',
      step2: 'Hai ô đối xứng qua tâm bàn cờ 8 × 8 không bao giờ kề cạnh nhau, nên ảnh đối xứng của bất kì quân 1 × 2 nào luôn rời hẳn với chính nó!',
      step3:
        'Xét phép đối xứng qua tâm bàn cờ 8 × 8. Vì không có 2 ô kề cạnh nào đối xứng nhau qua tâm, nên mỗi khi người đi trước đặt 1 quân đô-mi-nô 1 × 2, vị trí đối xứng của nó qua tâm luôn trống và rời hẳn.\nNgười đi sau chỉ việc đặt đối xứng theo mỗi nước đi của người đi trước là chắc chắn thắng.\nĐáp số: Người đi sau thắng.',
    },
  }),

  clMc({
    id: 'toan_cl_b078',
    lessonId: 'toan_cl_cd06',
    difficulty: 'nang_cao',
    prompt:
      'Bài 78: Có 25 que diêm. Hai người luân phiên bốc, mỗi lượt được bốc 1, 3 hoặc 4 que diêm. Ai bốc được que diêm cuối cùng là người thắng cuộc. Hỏi ai có chiến thuật chắc chắn thắng và ở lượt đầu tiên phải bốc bao nhiêu que?',
    options: [
      'Người đi trước thắng; lượt đầu bốc 4 que diêm (đưa về 21 que)',
      'Người đi trước thắng; lượt đầu bốc 1 que diêm (đưa về 24 que)',
      'Người đi sau thắng; luôn giữ số que chia hết cho 5',
      'Người đi trước thắng; lượt đầu bốc 3 que diêm (đưa về 22 que)',
    ],
    correctIndex: 0,
    explanation:
      'Phân tích vị trí Thắng (T) và Thua (L) từ 0 đi lên (bốc 1, 3 hoặc 4 que):\n• 0(L), 1(T), 2(L), 3(T), 4(T), 5(T), 6(T) — lặp lại theo chu kì 7!\n• Các vị trí Thua là số chia cho 7 dư 0 hoặc dư 2: 0, 2, 7, 9, 14, 16, 21, 23.\nVì 25 = 21 + 4 nên ở lượt đầu, người đi trước bốc 4 que để đưa về vị trí thua 21 cho đối thủ và chắc chắn thắng!\nĐáp số: Người đi trước thắng (lượt đầu bốc 4 que).',
    hints: {
      step1: 'Liệt kê trạng thái Thắng (T) / Thua (L) cho n = 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, … (n là L nếu mọi nước đi n−1, n−3, n−4 đều là T).',
      step2: 'Ta thấy quy luật chu kì 7: n chia 7 dư 0 hoặc 2 là vị trí THUA (0, 2, 7, 9, 14, 16, 21, 23). Từ 25 có thể bốc mấy que để về một trong các số đó?',
      step3:
        'Bảng trạng thái (Thua = L, Thắng = T):\n0(L), 1(T), 2(L), 3(T), 4(T), 5(T), 6(T), 7(L), 8(T), 9(L), …\nQuy luật: các vị trí thua là các số chia 7 dư 0 hoặc 2: 0, 2, 7, 9, 14, 16, 21, 23.\nTừ 25 que, người đi trước bốc 4 que để còn 21 que (vị trí thua). Từ đó, bất kể đối thủ bốc 1, 3 hay 4 que, người đi trước luôn đưa về được số chia 7 dư 0 hoặc 2 (16, 14, 9, 7, 2, 0) và thắng!\nĐáp số: Người đi trước thắng (lượt đầu bốc 4 que).',
    },
  }),

  clMc({
    id: 'toan_cl_b079',
    lessonId: 'toan_cl_cd06',
    difficulty: 'van_dung',
    prompt:
      'Bài 79: Có một thanh sô-cô-la hình chữ nhật cỡ 5 × 7 ô vuông (35 ô). Hai người luân phiên bẻ một mảnh bất kì theo một đường rãnh thẳng thành hai mảnh nhỏ hơn (không được chồng hai mảnh để bẻ cùng lúc). Ai đến lượt không bẻ được nữa (tất cả đều là mảnh 1 × 1) là thua cuộc. Ai là người thắng cuộc?',
    options: [
      'Người đi sau luôn thắng (dù chơi theo cách nào, trò chơi luôn kết thúc sau đúng 34 lần bẻ — số chẵn)',
      'Người đi trước thắng bằng cách bẻ đôi theo đường dài',
      'Người đi trước thắng vì 35 là số lẻ',
      'Phụ thuộc vào chiến thuật của hai người chơi',
    ],
    correctIndex: 0,
    explanation:
      'Ban đầu có 1 mảnh. Mỗi lần bẻ tăng tổng số mảnh lên đúng 1 mảnh. Để tách thành 5 × 7 = 35 mảnh rời cỡ 1 × 1, bắt buộc phải thực hiện đúng 35 − 1 = 34 lần bẻ (bất kể bẻ thế nào!).\nVì 34 là số chẵn nên lần bẻ cuối cùng (lần thứ 34) luôn thuộc về người đi sau ⇒ người đi sau chắc chắn thắng!\nĐáp số: Người đi sau thắng.',
    hints: {
      step1: 'Sau mỗi lần bẻ một mảnh thành 2 mảnh, tổng số mảnh sô-cô-la tăng thêm mấy mảnh?',
      step2: 'Từ 1 mảnh đến 35 mảnh rời luôn cần đúng 35 − 1 = 34 lần bẻ!',
      step3:
        'Thanh sô-cô-la có 5 × 7 = 35 ô vuông. Mỗi lần bẻ tăng số mảnh thêm 1, nên muốn tách hết thành 35 mảnh 1 × 1 luôn cần đúng 35 − 1 = 34 lần bẻ.\nVì 34 là số chẵn, người đi sau luôn thực hiện lần bẻ cuối cùng và giành chiến thắng.\nĐáp số: Người đi sau thắng.',
    },
  }),

  clMc({
    id: 'toan_cl_b080',
    lessonId: 'toan_cl_cd06',
    difficulty: 'nang_cao',
    prompt:
      'Bài 80: Trên bảng ghi số 2026. Hai người luân phiên chơi: đến lượt mình, người chơi chọn một ước số dương x của số hiện tại trên bảng (với 0 < x < số hiện tại) rồi trừ số trên bảng đi x. Ai làm cho số trên bảng về 1 (khiến đối thủ không còn ước x nào nhỏ hơn 1) là thắng cuộc. Ai có chiến thuật chắc chắn thắng?',
    options: [
      'Người đi trước thắng (luôn trừ 1 để đưa cho đối thủ một số lẻ)',
      'Người đi sau thắng (luôn trừ đi ước lớn nhất)',
      'Người đi sau thắng vì 2026 là số chẵn',
      'Không ai có chiến thuật chắc chắn thắng',
    ],
    correctIndex: 0,
    explanation:
      'Nhận xét tính chẵn – lẻ:\n• Mọi số LẺ chỉ có các ước là số LẺ ⇒ trừ đi một ước bất kì luôn ra số CHẴN (lẻ − lẻ = chẵn).\n• Với mọi số CHẴN lớn hơn 0, ta luôn chọn được ước x = 1 để trừ đi thành số LẺ!\nVì 2026 là số chẵn, người đi trước chỉ cần luôn chọn x = 1 để luôn trả cho đối thủ một số lẻ (lớn hơn hoặc bằng 1). Cuối cùng số 1 (lẻ) chắc chắn thuộc về lượt trả của người đi trước ⇒ người đi trước thắng!\nĐáp số: Người đi trước thắng (luôn trừ 1).',
    hints: {
      step1: 'Nếu trên bảng đang là một số LẺ (như 2025), mọi ước của nó đều chẵn hay lẻ? Khi trừ đi ước đó sẽ ra số gì?',
      step2: 'Mọi ước của số lẻ đều là số lẻ ⇒ đối thủ buộc phải trả lại số chẵn! Còn khi nhận số chẵn, ta luôn trừ 1 để trả lại số lẻ!',
      step3:
        '• Nếu trên bảng là số chẵn (ban đầu là 2026), người đi trước trừ 1 để đưa về số lẻ.\n• Đối thủ nhận số lẻ lớn hơn 1: mọi ước của số lẻ đều lẻ ⇒ sau khi trừ, đối thủ bắt buộc trả lại số chẵn dương.\n• Người đi trước lại trừ 1. Số trên bảng giảm dần và không bao giờ về 1 ở lượt đối thủ (vì 1 là số lẻ), nên chắc chắn về 1 ở lượt người đi trước!\nĐáp số: Người đi trước thắng.',
    },
  }),

  clMc({
    id: 'toan_cl_b081',
    lessonId: 'toan_cl_cd06',
    difficulty: 'van_dung',
    prompt:
      'Bài 81: Có 30 que diêm. Hai người luân phiên bốc, mỗi lượt được bốc 1, 2 hoặc 5 que diêm. Ai bốc được que diêm cuối cùng là thắng cuộc. Ai có chiến thuật chắc chắn thắng?',
    options: [
      'Người đi sau thắng (luôn đưa số que còn lại về bội của 3: đối thủ bốc 1→bốc 2, bốc 2→bốc 1, bốc 5→bốc 1)',
      'Người đi trước thắng (lượt đầu bốc 5 que)',
      'Người đi trước thắng (lượt đầu bốc 2 que)',
      'Người đi trước thắng (lượt đầu bốc 1 que)',
    ],
    correctIndex: 0,
    explanation:
      'Chú ý cả 3 bước bốc 1, 2, 5 đều KHÔNG chia hết cho 3 (1 và 2 bù nhau thành 3; 5 và 1 bù nhau thành 6 — đều chia hết cho 3!).\nVì 30 chia hết cho 3, người đi trước bốc bao nhiêu cũng để lại số không chia hết cho 3:\n• Đối thủ bốc 1 → người đi sau bốc 2 (tổng 3).\n• Đối thủ bốc 2 → người đi sau bốc 1 (tổng 3).\n• Đối thủ bốc 5 → người đi sau bốc 1 (tổng 6).\nNgười đi sau luôn đưa số que về bội của 3 cho tới khi về 0 và thắng!\nĐáp số: Người đi sau thắng.',
    hints: {
      step1: 'Xem số dư của 1, 2, 5 khi chia cho 3!',
      step2: '30 chia hết cho 3. Nếu đối thủ bốc 1, 2 hay 5 que, người đi sau có luôn bốc lại được để tổng hai lượt chia hết cho 3 không?',
      step3:
        '30 là bội của 3. Mỗi lượt:\n• Nếu người đi trước bốc 1 → người đi sau bốc 2 (giảm 3).\n• Nếu người đi trước bốc 2 → người đi sau bốc 1 (giảm 3).\n• Nếu người đi trước bốc 5 → người đi sau bốc 1 (giảm 6).\nSố que còn lại sau lượt của người đi sau luôn chia hết cho 3, nên người đi sau sẽ đưa về 0 và thắng.\nĐáp số: Người đi sau thắng.',
    },
  }),

  clMc({
    id: 'toan_cl_b082',
    lessonId: 'toan_cl_cd06',
    difficulty: 'nang_cao',
    prompt:
      'Bài 82: Có 3 đống sỏi lần lượt gồm 1 viên, 2 viên và 3 viên (trò chơi Nim). Hai người luân phiên chơi: mỗi lượt chọn 1 đống bất kì và bốc đi ít nhất 1 viên (có thể bốc hết đống đó). Ai bốc viên sỏi cuối cùng là người thắng cuộc. Ai có chiến thuật chắc chắn thắng?',
    options: [
      'Người đi sau thắng',
      'Người đi trước thắng (lượt đầu bốc hết đống 3 viên)',
      'Người đi trước thắng (lượt đầu bốc 1 viên ở đống 3 viên)',
      'Người đi trước thắng (lượt đầu bốc hết đống 1 viên)',
    ],
    correctIndex: 0,
    explanation:
      'Xét mọi nước đi đầu có thể của người đi trước từ (1; 2; 3):\n• Bốc 1 viên từ đống 1 → (0; 2; 3): người đi sau bốc 1 từ đống 3 thành (0; 2; 2) (hai đống bằng nhau → đối xứng thắng).\n• Bốc 1 viên từ đống 2 → (1; 1; 3): người đi sau bốc hết đống 3 thành (1; 1; 0) → thắng.\n• Bốc 2 viên từ đống 2 → (1; 0; 3): người đi sau bốc 2 từ đống 3 thành (1; 0; 1) → thắng.\n• Bốc 1 viên từ đống 3 → (1; 2; 2): người đi sau bốc hết đống 1 thành (0; 2; 2) → thắng.\n• Bốc 2 viên từ đống 3 → (1; 2; 1): người đi sau bốc hết đống 2 thành (1; 0; 1) → thắng.\n• Bốc 3 viên từ đống 3 → (1; 2; 0): người đi sau bốc 1 từ đống 2 thành (1; 1; 0) → thắng.\nVậy người đi sau luôn thắng!\nĐáp số: Người đi sau thắng.',
    hints: {
      step1: 'Với 2 đống sỏi bằng nhau (a; a), ai đến lượt đi sẽ thua (vì đối thủ luôn bốc giống hệt ở đống kia!).',
      step2: 'Kiểm tra tất cả 6 nước đi đầu của người đi trước từ (1; 2; 3): xem người đi sau có luôn đưa được về trạng thái 2 đống bằng nhau (1; 1) hoặc (2; 2) không!',
      step3:
        'Trạng thái 2 đống bằng nhau (1; 1) hoặc (2; 2) là vị trí thua (ai trả cho đối thủ trạng thái này sẽ thắng bằng đối xứng).\nTừ (1; 2; 3), dù người đi trước bốc thế nào ở 1 đống, người đi sau luôn đưa ngay về (0; 2; 2) hoặc (1; 1; 0) và giành chiến thắng!\nĐáp số: Người đi sau thắng.',
    },
  }),

  clMc({
    id: 'toan_cl_b083',
    lessonId: 'toan_cl_cd06',
    difficulty: 'nang_cao',
    prompt:
      'Bài 83: Hai người chơi trò nhân số bắt đầu từ số 1. Mỗi lượt, người chơi nhân số hiện tại với một số tự nhiên từ 2 đến 9. Ai tạo được số lớn hơn hoặc bằng 1000 trước là người thắng cuộc. Hỏi ai có chiến thuật chắc chắn thắng và ở lượt đầu nên nhân với số nào?',
    options: [
      'Người đi trước thắng; lượt đầu nhân với 4, 5 hoặc 6',
      'Người đi sau thắng; luôn ghép tích hai lượt bằng 18',
      'Người đi trước thắng; lượt đầu nhân với 9',
      'Người đi trước thắng; lượt đầu nhân với 2',
    ],
    correctIndex: 0,
    explanation:
      'Phân tích ngược từ đích ≥ 1000:\n• Vùng Thắng 1 (T₁): từ 112 đến 999 (vì nhân 9 là đạt ≥ 112 × 9 = 1008 ≥ 1000).\n• Vùng Thua 1 (L₁): từ 56 đến 111 (vì 56 × 2 = 112, mọi bước nhân từ 2 đến 9 đều rơi vào T₁!).\n• Vùng Thắng 2 (T₂): từ 7 đến 55 (vì nhân 2..9 đều đẩy được vào L₁ = [56; 111] — ví dụ 7 × 8 = 56, 55 × 2 = 110).\n• Vùng Thua 2 (L₂): từ 4 đến 6 (vì 4 × 2 = 8 và 6 × 9 = 54, mọi nước đi đều rơi vào T₂ = [7; 55]!).\n• Số 1 nằm trước L₂: người đi trước chỉ cần nhân với 4, 5 hoặc 6 để đẩy đối thủ vào vùng thua [4; 6] và chắc chắn thắng!\nĐáp số: Người đi trước thắng (lượt đầu nhân 4, 5 hoặc 6).',
    hints: {
      step1: 'Lùi ngược từ 1000: từ số nào trở lên thì nhân với 9 đạt ≥ 1000? (1000 : 9 = 111 dư 1 ⇒ từ 112 trở lên là Thắng!).',
      step2: 'Các số nào mà nhân với 2 đã ≥ 112? (112 : 2 = 56 ⇒ đoạn 56 đến 111 là Thua!). Tiếp tục chia 9 rồi chia 2 một vòng nữa!',
      step3:
        '• [112; 999]: Thắng (nhân 9 đạt ≥ 1008).\n• [56; 111]: Thua (nhân 2 đã ≥ 112).\n• [7; 55]: Thắng (vì 7 × 8 = 56 và 55 × 2 = 110, luôn đưa được vào [56; 111]).\n• [4; 6]: Thua (vì 4 × 2 = 8 ≥ 7 và 6 × 9 = 54 ≤ 55, mọi nước đi đều vào [7; 55]).\nVậy từ 1, người đi trước nhân 4, 5 hoặc 6 để đưa về vùng thua [4; 6] là chắc chắn thắng!\nĐáp số: Người đi trước thắng (lượt đầu nhân 4, 5 hoặc 6).',
    },
  }),

  clMc({
    id: 'toan_cl_b084',
    lessonId: 'toan_cl_cd06',
    difficulty: 'van_dung',
    prompt:
      'Bài 84: Hai người luân phiên đặt quân đô-mi-nô cỡ 1 × 2 lên bảng ô vuông cỡ 2 × 7 (không chồng lên nhau). Ai đến lượt không đặt được quân nào nữa là thua cuộc. Hỏi ai có chiến thuật chắc chắn thắng?',
    options: [
      'Người đi trước thắng (lượt đầu đặt 1 quân đứng chiếm trọn cột chính giữa là cột 4, sau đó đặt đối xứng)',
      'Người đi sau thắng (luôn đặt đối xứng qua cột 4)',
      'Người đi trước thắng (lượt đầu đặt 1 quân ngang ở góc trái)',
      'Trò chơi luôn hòa vì bảng có 14 ô (số chẵn)',
    ],
    correctIndex: 0,
    explanation:
      'Bảng 2 × 7 có 7 cột (số lẻ), cột chính giữa là cột 4 gồm đúng 2 ô vuông.\nỞ lượt đầu tiên, người đi trước đặt 1 quân đô-mi-nô đứng phủ kín cột 4. Phần còn lại chia thành 2 bảng rời nhau giống hệt nhau cỡ 2 × 3 (cột 1–3 và cột 5–7).\nSau đó người đi trước luôn đặt đối xứng với nước đi của đối thủ và chắc chắn giành chiến thắng!\nĐáp số: Người đi trước thắng (lượt đầu đặt quân đứng ở cột 4).',
    hints: {
      step1: 'Bảng 2 × 7 có số cột là 7 (số lẻ) nên có một cột nằm đúng chính giữa (cột 4)!',
      step2: 'Nếu người đi trước phủ kín cột 4 ở lượt đầu, phần còn lại sẽ tách thành hai bảng giống hệt nhau.',
      step3:
        'Lượt đầu, người đi trước đặt 1 quân đô-mi-nô thẳng đứng vào cột 4 (cột chính giữa), tách phần còn lại thành hai bảng 2 × 3 đối xứng nhau.\nMỗi khi đối thủ đặt 1 quân ở bảng bên trái, người đi trước đặt đối xứng ở bảng bên phải (và ngược lại) nên luôn thắng.\nĐáp số: Người đi trước thắng (lượt đầu đặt quân đứng ở cột 4).',
    },
  }),
];
