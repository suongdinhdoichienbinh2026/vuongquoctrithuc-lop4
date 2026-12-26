import { Question } from '../../types/curriculum';
import { iqFill, iqIntAccepted, iqMc } from './toanIqHelpers';

const L = 'toan_iq_cd13_p2_1';

export const TOAN_IQ_CD13_PART4_QUESTIONS: Question[] = [
  iqFill({
    id: 'toan_iq_cd13_p2_b1',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 1, tr. 17)',
    difficulty: 'co_ban',
    prompt: 'Điền số thích hợp vào chỗ chấm cho 9 phép đổi đơn vị đo khối lượng sau:',
    expression:
      '7 yến = ... kg ;  20 kg = ... yến ;  35 kg = ... yến ... kg\n5 tạ = ... yến ;  400 kg = ... tạ ;  305 kg = ... tạ ... yến ... kg\n3 tấn = ... kg ;  6000 kg = ... yến ;  4500 kg = ... tấn ... tạ ... yến ... kg',
    steps: [
      { label: '7 yến = ... kg', placeholder: 'kg', displayAnswer: '70', acceptedAnswers: iqIntAccepted(70, 'kg'), points: 0.5 },
      { label: '20 kg = ... yến', placeholder: 'yến', displayAnswer: '2', acceptedAnswers: iqIntAccepted(2, 'yến'), points: 0.5 },
      { label: '35 kg = ... yến ... kg', placeholder: 'VD: 3 yến 5 kg', displayAnswer: '3 yến 5 kg', acceptedAnswers: ['3 yến 5 kg', '3; 5', '3, 5'], points: 0.5 },
      { label: '5 tạ = ... yến', placeholder: 'yến', displayAnswer: '50', acceptedAnswers: iqIntAccepted(50, 'yến'), points: 0.5 },
      { label: '400 kg = ... tạ', placeholder: 'tạ', displayAnswer: '4', acceptedAnswers: iqIntAccepted(4, 'tạ'), points: 0.5 },
      { label: '305 kg = ... tạ ... yến ... kg', placeholder: 'VD: 3 tạ 0 yến 5 kg', displayAnswer: '3 tạ 0 yến 5 kg', acceptedAnswers: ['3 tạ 0 yến 5 kg', '3 tạ 5 kg', '3; 0; 5'], points: 0.5 },
      { label: '3 tấn = ... kg', placeholder: 'kg', displayAnswer: '3000', acceptedAnswers: iqIntAccepted(3000, 'kg'), points: 0.5 },
      { label: '6000 kg = ... yến', placeholder: 'yến', displayAnswer: '600', acceptedAnswers: iqIntAccepted(600, 'yến'), points: 0.5 },
      { label: '4500 kg = ... tấn ... tạ ... yến ... kg', placeholder: 'VD: 4 tấn 5 tạ 0 yến 0 kg', displayAnswer: '4 tấn 5 tạ 0 yến 0 kg', acceptedAnswers: ['4 tấn 5 tạ 0 yến 0 kg', '4 tấn 5 tạ', '4; 5; 0; 0'], points: 0.5 },
    ],
    hints: {
      step1: 'Ghi nhớ: 1 tấn = 10 tạ = 100 yến = 1000 kg; 1 tạ = 10 yến = 100 kg; 1 yến = 10 kg.',
      step2: 'Mỗi chữ số trong số đo kg tương ứng một hàng đơn vị (nghìn = tấn, trăm = tạ, chục = yến, đơn vị = kg).',
      step3: 'Kết quả: 70 kg; 2 yến; 3 yến 5 kg; 50 yến; 4 tạ; 3 tạ 0 yến 5 kg; 3000 kg; 600 yến; 4 tấn 5 tạ 0 yến 0 kg.',
    },
    rubricGuide:
      '• 7 yến = 70 kg; 20 kg = 2 yến; 35 kg = 3 yến 5 kg.\n' +
      '• 5 tạ = 50 yến; 400 kg = 4 tạ; 305 kg = 3 tạ 0 yến 5 kg.\n' +
      '• 3 tấn = 3000 kg; 6000 kg = 600 yến; 4500 kg = 4 tấn 5 tạ 0 yến 0 kg.',
  }),

  iqFill({
    id: 'toan_iq_cd13_p2_b2',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 2, tr. 17)',
    difficulty: 'van_dung',
    prompt: 'Một xe ô tô lần đầu chở 8 tấn 6 tạ cà phê, lần thứ hai chở ít hơn lần đầu 1 tấn 2 tạ. Hỏi cả hai lần ô tô đó chở được bao nhiêu tấn cà phê?',
    expression: 'Cả hai lần chở = ... tấn',
    steps: [
      { label: 'Tổng số tấn cà phê', placeholder: 'Nhập số tấn', displayAnswer: '16', acceptedAnswers: iqIntAccepted(16, 'tấn') },
    ],
    hints: {
      step1: 'Đổi 8 tấn 6 tạ = 86 tạ và 1 tấn 2 tạ = 12 tạ.',
      step2: 'Lần hai chở: 86 − 12 = 74 tạ.',
      step3: 'Cả hai lần chở: 86 + 74 = 160 tạ = 16 tấn.',
    },
    rubricGuide:
      '• Đổi: 8 tấn 6 tạ = 86 tạ; 1 tấn 2 tạ = 12 tạ.\n' +
      '• Lần hai chở: 86 − 12 = 74 (tạ).\n' +
      '• Cả hai lần chở: 86 + 74 = 160 (tạ) = 16 tấn.\n' +
      '• Lưu ý đính chính tài liệu gốc: đáp án in nhầm phép tính 8,6 + 1,2 = 9,8 tấn; kết quả chính xác phải là 16 tấn.',
  }),

  iqFill({
    id: 'toan_iq_cd13_p2_b3',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 3, tr. 17)',
    difficulty: 'van_dung',
    prompt: 'Có 3345 kg gạo đựng vào các túi, mỗi túi đựng được nhiều nhất 9 kg. Cần ít nhất bao nhiêu túi để đựng hết số gạo đó?',
    expression: '3345 : 9 = 371 (dư 6) ⇒ cần ít nhất ... túi',
    steps: [
      { label: 'Số túi ít nhất', placeholder: 'Nhập số túi', displayAnswer: '372', acceptedAnswers: iqIntAccepted(372, 'túi') },
    ],
    hints: {
      step1: 'Thực hiện phép chia có dư: 3345 : 9.',
      step2: '3345 : 9 = 371 (túi) dư 6 kg.',
      step3: '6 kg gạo dư cũng cần thêm 1 túi ⇒ 371 + 1 = 372 túi.',
    },
    rubricGuide: '• 3345 : 9 = 371 (dư 6 kg).\n• Cần thêm 1 túi cho 6 kg dư nên số túi ít nhất là: 371 + 1 = 372 (túi).',
  }),

  iqFill({
    id: 'toan_iq_cd13_p2_b4',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 4, tr. 17)',
    difficulty: 'van_dung',
    prompt: 'Thực hiện các phép đổi sau:',
    expression: 'a) 5 tạ + 23 yến = ... kg    |    b) 2 tấn + 15 kg = ... yến',
    steps: [
      { label: 'a) 5 tạ + 23 yến (kg)', placeholder: 'Nhập số kg', displayAnswer: '730', acceptedAnswers: iqIntAccepted(730, 'kg') },
      {
        label: 'b) 2 tấn + 15 kg (yến)',
        placeholder: 'VD: 201,5',
        displayAnswer: '201,5',
        acceptedAnswers: ['201,5', '201.5', '201,5 yến', '201.5 yến'],
      },
    ],
    hints: {
      step1: 'a) 5 tạ = 500 kg, 23 yến = 230 kg.',
      step2: 'b) 2 tấn = 200 yến, 15 kg = 1,5 yến.',
      step3: 'a) 730 kg; b) 201,5 yến.',
    },
    rubricGuide: '• a) 5 tạ + 23 yến = 500 kg + 230 kg = 730 kg.\n• b) 2 tấn + 15 kg = 200 yến + 1,5 yến = 201,5 yến.',
  }),

  iqMc({
    id: 'toan_iq_cd13_p2_b5',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 5, tr. 17)',
    difficulty: 'co_ban',
    prompt: 'Trong các số đo dưới đây, số đo nào lớn nhất?',
    options: ['1 kg 45 g', '12 hg 50 g', '1050 g', '1 kg 350 g'],
    correctIndex: 3,
    explanation: 'Đổi sang gam: 1 kg 45 g = 1045 g; 12 hg 50 g = 1250 g; 1050 g; 1 kg 350 g = 1350 g. Lớn nhất là 1 kg 350 g (D).',
    hints: {
      step1: 'Đổi tất cả về gam.',
      step2: 'So sánh 1045 g, 1250 g, 1050 g và 1350 g.',
      step3: 'Chọn D (1 kg 350 g).',
    },
  }),

  iqMc({
    id: 'toan_iq_cd13_p2_b6',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 6, tr. 17)',
    difficulty: 'van_dung',
    prompt: 'Có 4 kg gạo và một cân hai đĩa (không có quả cân). Cách nào sau đây lấy ra đúng 1 kg gạo?',
    options: [
      'Cân lần 1 chia đều 4 kg thành hai đĩa mỗi bên 2 kg; cân lần 2 chia đều 2 kg đó thành hai đĩa mỗi bên 1 kg',
      'Đổ toàn bộ 4 kg lên một đĩa rồi bớt dần bằng mắt đến khi còn 1 phần tư',
      'Chỉ cần 1 lần cân đặt 4 kg lên một đĩa và đoán 1 kg ở đĩa kia',
      'Không thể cân được vì không có quả cân',
    ],
    correctIndex: 0,
    explanation: 'Lần 1: Chia đều 4 kg lên hai đĩa đến khi thăng bằng được mỗi bên 2 kg. Lần 2: Chia đều 2 kg lên hai đĩa đến khi thăng bằng được mỗi bên đúng 1 kg.',
    hints: {
      step1: 'Cân hai đĩa không có quả cân cho phép chia đôi chính xác một lượng gạo.',
      step2: 'Chia đôi 4 kg được 2 kg, chia đôi tiếp 2 kg được 1 kg.',
      step3: 'Chọn phương án A (2 lần cân).',
    },
  }),

  iqMc({
    id: 'toan_iq_cd13_p2_b7',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 7, tr. 17)',
    difficulty: 'co_ban',
    prompt: 'Có 5 kg gạo, một quả cân 1 kg và một cân hai đĩa. Làm thế nào để lấy ra đúng 1 kg gạo chỉ bằng một lần cân?',
    options: [
      'Chia đôi 5 kg lên hai đĩa để lấy 1 kg',
      'Đặt quả cân 1 kg lên một đĩa, đổ gạo vào đĩa còn lại cho đến khi cân thăng bằng thì được 1 kg gạo',
      'Đặt cả 5 kg gạo và quả cân 1 kg lên cùng một đĩa',
      'Cần ít nhất 2 lần cân mới lấy được 1 kg gạo',
    ],
    correctIndex: 1,
    explanation: 'Đặt quả cân 1 kg lên đĩa thứ nhất, đổ gạo vào đĩa thứ hai đến khi cân thăng bằng ta thu được đúng 1 kg gạo.',
    hints: {
      step1: 'Ta đã có sẵn quả cân đúng 1 kg.',
      step2: 'Đặt quả cân 1 kg ở một đĩa và cân đối trực tiếp bằng gạo ở đĩa kia.',
      step3: 'Chọn phương án B.',
    },
  }),

  iqFill({
    id: 'toan_iq_cd13_p2_b8',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 8, tr. 17)',
    difficulty: 'nang_cao',
    prompt: 'Có một cân hai đĩa cùng một quả cân 1 kg và một quả cân 2 kg. Hỏi qua hai lần cân có thể cân được nhiều nhất bao nhiêu ki-lô-gam gạo?',
    expression: 'Lần 1 (3 kg) + Lần 2 (6 kg) = ... kg',
    steps: [
      { label: 'Số kg gạo nhiều nhất cân được', placeholder: 'Nhập số kg', displayAnswer: '9', acceptedAnswers: iqIntAccepted(9, 'kg') },
    ],
    hints: {
      step1: 'Lần 1: Đặt cả hai quả cân 1 kg và 2 kg lên một đĩa để cân được 3 kg gạo.',
      step2: 'Lần 2: Đặt cả 3 kg gạo vừa cân cùng hai quả cân (tổng 6 kg) lên một đĩa để cân thêm 6 kg gạo.',
      step3: 'Tổng nhiều nhất: 3 + 6 = 9 kg gạo.',
    },
    rubricGuide:
      '• Lần 1: Đặt quả cân 1 kg và 2 kg lên một đĩa ⇒ cân được 1 + 2 = 3 (kg) gạo.\n' +
      '• Lần 2: Đặt hai quả cân cùng 3 kg gạo đó lên một đĩa ⇒ cân thêm được 1 + 2 + 3 = 6 (kg) gạo.\n' +
      '• Tổng số gạo nhiều nhất cân được sau 2 lần là: 3 + 6 = 9 (kg).',
  }),

  iqMc({
    id: 'toan_iq_cd13_p2_b9',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 9, tr. 17)',
    difficulty: 'nang_cao',
    prompt: 'Có một cân hai đĩa và hai quả cân loại 2 kg và 5 kg. Cách cân nào sau đây lấy ra đúng 1 kg đường sau hai lần cân?',
    options: [
      'Lần 1: đặt quả 5 kg và quả 2 kg ở hai đĩa để lấy 5 − 2 = 3 kg đường; Lần 2: đặt quả 2 kg ở một đĩa, đổ 3 kg đường vừa lấy vào đĩa kia đến khi thăng bằng thì phần dư ngoài đĩa còn đúng 3 − 2 = 1 kg đường',
      'Lần 1: cân 5 kg đường; Lần 2: chia đôi thành 2,5 kg đường',
      'Lần 1: đặt cả hai quả cân ở một đĩa để lấy 7 kg đường; Lần 2: chia đôi 7 kg đường',
      'Lần 1: cân 2 kg đường; Lần 2: cân thêm 5 kg đường để lấy hiệu',
    ],
    correctIndex: 0,
    explanation:
      '• Lần 1: Đặt quả 5 kg và quả 2 kg lên hai đĩa khác nhau, đổ đường vào bên quả 2 kg đến khi cân thăng bằng ⇒ được 5 − 2 = 3 kg đường.\n' +
      '• Lần 2: Đặt quả 2 kg lên một đĩa, trút từ 3 kg đường đó sang đĩa kia đến khi cân thăng bằng (2 kg) ⇒ số đường còn lại đúng 3 − 2 = 1 kg.',
    hints: {
      step1: 'Hiệu của 5 kg và 2 kg là 3 kg.',
      step2: 'Tiếp tục lấy hiệu của 3 kg đường và quả cân 2 kg sẽ còn đúng 1 kg.',
      step3: 'Chọn phương án A.',
    },
  }),

  iqFill({
    id: 'toan_iq_cd13_p2_b10',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 10, tr. 17)',
    difficulty: 'van_dung',
    prompt: 'Có một cân hai đĩa và ba quả cân loại 1 kg, 2 kg và 3 kg. Hỏi có bao nhiêu cách cân để chỉ cần một lần cân lấy ra đúng 4 kg gạo?',
    expression: 'Số cách cân 4 kg trong 1 lần = ... cách',
    steps: [
      { label: 'Số cách cân', placeholder: 'Nhập số cách', displayAnswer: '2', acceptedAnswers: iqIntAccepted(2, 'cách') },
    ],
    hints: {
      step1: 'Cách 1 (tổng): 1 + 3 = 4.',
      step2: 'Cách 2 (hiệu): (2 + 3) − 1 = 4.',
      step3: 'Có tất cả 2 cách cân.',
    },
    rubricGuide:
      'Có 2 cách cân:\n' +
      '• Cách 1: Đặt quả 1 kg và 3 kg ở một đĩa, đổ gạo đĩa kia đến khi thăng bằng (1 + 3 = 4 kg).\n' +
      '• Cách 2: Đặt quả 2 kg và 3 kg ở một đĩa, đặt quả 1 kg ở đĩa kia rồi đổ gạo thêm vào bên quả 1 kg đến khi thăng bằng (2 + 3 − 1 = 4 kg).',
  }),

  iqMc({
    id: 'toan_iq_cd13_p2_b11',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 11, tr. 17)',
    difficulty: 'nang_cao',
    prompt: 'Có 10 kg đường, một cân hai đĩa và hai quả cân loại 1 kg và 5 kg. Làm thế nào chỉ bằng một lần cân lấy ra được đúng 3 kg đường?',
    options: [
      'Đặt quả 5 kg và 1 kg lên cùng một đĩa rồi đổ đường sang đĩa kia',
      'Đặt quả 5 kg lên đĩa A, quả 1 kg lên đĩa B, rồi chia hết 10 kg đường lên hai đĩa cho đến khi cân thăng bằng; khi đó đĩa A có đúng 3 kg đường',
      'Đặt 10 kg đường lên đĩa A và hai quả cân lên đĩa B',
      'Chia đôi 10 kg thành 5 kg rồi bớt 1 kg',
    ],
    correctIndex: 1,
    explanation:
      'Đặt mỗi bên một quả cân (5 kg và 1 kg), đổ hết 10 kg đường lên hai đĩa cho đến khi cân thăng bằng. Tổng khối lượng hai đĩa là 10 + 5 + 1 = 16 kg ⇒ mỗi đĩa nặng 8 kg. Vậy bên đặt quả cân 5 kg chứa đúng 8 − 5 = 3 kg đường.',
    hints: {
      step1: 'Nếu đổ hết 10 kg đường và hai quả cân lên hai đĩa đến khi thăng bằng thì tổng nặng là 10 + 1 + 5 = 16 kg.',
      step2: 'Mỗi đĩa nặng 16 : 2 = 8 kg.',
      step3: 'Đĩa có quả cân 5 kg chứa 8 − 5 = 3 kg đường (chọn B).',
    },
  }),

  iqMc({
    id: 'toan_iq_cd13_p2_b12',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 12, tr. 17)',
    difficulty: 'co_ban',
    prompt: 'Có 3 hộp bánh giống hệt nhau về hình dáng, trong đó có 1 hộp nhẹ hơn 2 hộp còn lại. Làm thế nào qua đúng một lần cân với cân hai đĩa để tìm ra hộp bánh nhẹ?',
    options: [
      'Đặt 2 hộp bất kì lên hai đĩa: nếu cân nghiêng thì bên cao hơn (nhẹ hơn) là hộp cần tìm; nếu cân thăng bằng thì hộp còn lại ở ngoài là hộp nhẹ',
      'Đặt 2 hộp lên một đĩa và 1 hộp lên đĩa kia',
      'Cân từng hộp một với quả cân 1 kg',
      'Cần ít nhất 2 lần cân mới tìm ra được',
    ],
    correctIndex: 0,
    explanation: 'Đặt 2 hộp bất kì lên hai đĩa cân: bên nào nhẹ hơn là hộp cần tìm; nếu cân thăng bằng thì hộp để ở ngoài chính là hộp nhẹ hơn.',
    hints: {
      step1: 'Một lần cân hai đĩa có 3 kết quả có thể: trái nhẹ hơn, phải nhẹ hơn, hoặc thăng bằng.',
      step2: 'Đặt mỗi bên 1 hộp và để 1 hộp ở ngoài.',
      step3: 'Chọn phương án A.',
    },
  }),

  iqMc({
    id: 'toan_iq_cd13_p2_b13',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 13, tr. 17)',
    difficulty: 'nang_cao',
    prompt: 'Có 8 đồng tiền trông giống nhau nhưng có 1 đồng nhẹ hơn. Cách chia nào sau đây giúp chắc chắn tìm ra đồng tiền nhẹ sau đúng 2 lần cân với cân hai đĩa?',
    options: [
      'Chia thành 2 nhóm (4 và 4); lần 1 cân 4 với 4, lần 2 cân 2 với 2',
      'Chia thành 3 nhóm (3, 3 và 2): lần 1 cân hai nhóm 3 đồng; nếu thăng bằng thì lần 2 cân hai đồng còn lại, nếu lệch thì lần 2 cân 2 đồng bất kì trong nhóm 3 đồng nhẹ hơn',
      'Chia thành 3 nhóm (4, 2 và 2): lần 1 cân 2 với 2',
      'Cân từng cặp 1 với 1 liên tiếp',
    ],
    correctIndex: 1,
    explanation:
      '• Chia 8 đồng thành 3 nhóm: 3 – 3 – 2.\n' +
      '• Lần 1: Cân hai nhóm 3 đồng. Nếu cân thăng bằng ⇒ đồng nhẹ nằm trong nhóm 2 đồng, cân 2 đồng đó ở lần 2 là tìm ra. Nếu một bên nhẹ hơn ⇒ lấy 2 đồng bất kì trong 3 đồng nhẹ đó cân ở lần 2: bên nào nhẹ hơn là đồng cần tìm, nếu thăng bằng thì đồng thứ 3 còn lại là đồng nhẹ.',
    hints: {
      step1: 'Mỗi lần cân chia 3 khả năng nên sau 1 lần cân chỉ cần giữ lại tối đa 3 đồng nghi ngờ.',
      step2: 'Chia 8 = 3 + 3 + 2 thỏa mãn mọi nhánh còn lại không quá 3 đồng.',
      step3: 'Chọn phương án B.',
    },
  }),

  iqFill({
    id: 'toan_iq_cd13_p2_b14',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 14, tr. 17–18)',
    difficulty: 'co_ban',
    prompt: 'Điền số thích hợp vào chỗ chấm cho các phép đổi đơn vị đo thời gian sau:',
    expression:
      '1 ngày 2 giờ = ... giờ ;  2 ngày 3 giờ = ... giờ ;  5 phút = ... giây ;  2 phút 15 giây = ... giây\n120 giây = ... phút ;  6 giờ = ... phút ;  5 phút 5 giây = ... giây ;  150 giây = ... phút ... giây\n1/5 giờ = ... phút ;  1 giờ 35 phút = ... phút ;  1/6 phút = ... giây ;  320 giây = ... phút ... giây\n3 phút 15 giây = ... giây ;  225 giây = ... phút ... giây',
    steps: [
      { label: '1 ngày 2 giờ = ... giờ', placeholder: 'giờ', displayAnswer: '26', acceptedAnswers: iqIntAccepted(26, 'giờ'), points: 0.5 },
      { label: '2 ngày 3 giờ = ... giờ', placeholder: 'giờ', displayAnswer: '51', acceptedAnswers: iqIntAccepted(51, 'giờ'), points: 0.5 },
      { label: '5 phút = ... giây', placeholder: 'giây', displayAnswer: '300', acceptedAnswers: iqIntAccepted(300, 'giây'), points: 0.5 },
      { label: '2 phút 15 giây = ... giây', placeholder: 'giây', displayAnswer: '135', acceptedAnswers: iqIntAccepted(135, 'giây'), points: 0.5 },
      { label: '120 giây = ... phút', placeholder: 'phút', displayAnswer: '2', acceptedAnswers: iqIntAccepted(2, 'phút'), points: 0.5 },
      { label: '6 giờ = ... phút', placeholder: 'phút', displayAnswer: '360', acceptedAnswers: iqIntAccepted(360, 'phút'), points: 0.5 },
      { label: '5 phút 5 giây = ... giây', placeholder: 'giây', displayAnswer: '305', acceptedAnswers: iqIntAccepted(305, 'giây'), points: 0.5 },
      { label: '150 giây = ... phút ... giây', placeholder: 'VD: 2 phút 30 giây', displayAnswer: '2 phút 30 giây', acceptedAnswers: ['2 phút 30 giây', '2; 30'], points: 0.5 },
      { label: '1/5 giờ = ... phút', placeholder: 'phút', displayAnswer: '12', acceptedAnswers: iqIntAccepted(12, 'phút'), points: 0.5 },
      { label: '1 giờ 35 phút = ... phút', placeholder: 'phút', displayAnswer: '95', acceptedAnswers: iqIntAccepted(95, 'phút'), points: 0.5 },
      { label: '1/6 phút = ... giây', placeholder: 'giây', displayAnswer: '10', acceptedAnswers: iqIntAccepted(10, 'giây'), points: 0.5 },
      { label: '320 giây = ... phút ... giây', placeholder: 'VD: 5 phút 20 giây', displayAnswer: '5 phút 20 giây', acceptedAnswers: ['5 phút 20 giây', '5; 20'], points: 0.5 },
      { label: '3 phút 15 giây = ... giây', placeholder: 'giây', displayAnswer: '195', acceptedAnswers: iqIntAccepted(195, 'giây'), points: 0.5 },
      { label: '225 giây = ... phút ... giây', placeholder: 'VD: 3 phút 45 giây', displayAnswer: '3 phút 45 giây', acceptedAnswers: ['3 phút 45 giây', '3; 45'], points: 0.5 },
    ],
    hints: {
      step1: 'Dùng quy đổi chuẩn: 1 ngày = 24 giờ; 1 giờ = 60 phút; 1 phút = 60 giây.',
      step2: 'Kiểm tra kỹ 1 ngày 2 giờ = 24 + 2 = 26 giờ và 3 phút 15 giây = 180 + 15 = 195 giây.',
      step3: 'Đáp án: 26; 51; 300; 135; 2; 360; 305; 2 phút 30 giây; 12; 95; 10; 5 phút 20 giây; 195; 3 phút 45 giây.',
    },
    rubricGuide:
      '• 1 ngày 2 giờ = 26 giờ (lưu ý đính chính tài liệu gốc in nhầm 2 giờ); 2 ngày 3 giờ = 51 giờ; 5 phút = 300 giây; 2 phút 15 giây = 135 giây.\n' +
      '• 120 giây = 2 phút; 6 giờ = 360 phút; 5 phút 5 giây = 305 giây; 150 giây = 2 phút 30 giây.\n' +
      '• 1/5 giờ = 12 phút; 1 giờ 35 phút = 95 phút; 1/6 phút = 10 giây; 320 giây = 5 phút 20 giây.\n' +
      '• 3 phút 15 giây = 195 giây (lưu ý đính chính tài liệu gốc viết nhầm 3 × 60 = 300 thành 315 giây); 225 giây = 3 phút 45 giây.',
  }),

  iqFill({
    id: 'toan_iq_cd13_p2_b15',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 15, tr. 18)',
    difficulty: 'co_ban',
    prompt: 'Một cơ sở sản xuất quý I làm được 3459 đôi giày, quý II sản xuất gấp đôi quý I. Hỏi cả hai quý sản xuất được bao nhiêu đôi giày?',
    expression: '3459 + 3459 × 2 = ... đôi giày',
    steps: [
      { label: 'Tổng số đôi giày', placeholder: 'Nhập số đôi', displayAnswer: '10 377', acceptedAnswers: iqIntAccepted(10377, 'đôi') },
    ],
    hints: {
      step1: 'Quý II sản xuất: 3459 × 2 = 6918 đôi.',
      step2: 'Cả hai quý: 3459 + 6918.',
      step3: 'Kết quả: 10 377 đôi giày.',
    },
    rubricGuide: '• Quý II: 3459 × 2 = 6918 (đôi).\n• Cả hai quý: 3459 + 6918 = 10 377 (đôi giày).',
  }),

  iqFill({
    id: 'toan_iq_cd13_p2_b16',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 16, tr. 18)',
    difficulty: 'van_dung',
    prompt: 'Hải làm 5 phép tính hết 12 phút 30 giây. Hỏi Hải thực hiện 3 phép tính như thế hết bao nhiêu giây?',
    expression: '(12 phút 30 giây : 5) × 3 = ... giây',
    steps: [
      { label: 'Thời gian làm 3 phép tính (giây)', placeholder: 'Nhập số giây', displayAnswer: '450', acceptedAnswers: iqIntAccepted(450, 'giây') },
    ],
    hints: {
      step1: 'Đổi 12 phút 30 giây = 750 giây.',
      step2: '1 phép tính hết: 750 : 5 = 150 giây.',
      step3: '3 phép tính hết: 150 × 3 = 450 giây.',
    },
    rubricGuide: '• Đổi: 12 phút 30 giây = 750 giây.\n• 1 phép tính hết: 750 : 5 = 150 (giây).\n• 3 phép tính hết: 150 × 3 = 450 (giây).',
  }),

  iqFill({
    id: 'toan_iq_cd13_p2_b17',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 17, tr. 18)',
    difficulty: 'co_ban',
    prompt: 'Trong cuộc thi chạy, Hải chạy mất 3 phút 12 giây, Nam chạy mất 2 phút 45 giây và Tú chạy hết 3 phút 5 giây. Tính tổng thời gian chạy của cả ba bạn.',
    expression: '3 phút 12 giây + 2 phút 45 giây + 3 phút 5 giây = ... phút ... giây',
    steps: [
      { label: 'Số phút', placeholder: 'Nhập số phút', displayAnswer: '9', acceptedAnswers: iqIntAccepted(9, 'phút') },
      { label: 'Số giây', placeholder: 'Nhập số giây', displayAnswer: '2', acceptedAnswers: iqIntAccepted(2, 'giây') },
    ],
    hints: {
      step1: 'Cộng riêng phút và giây hoặc đổi sang giây: 192 + 165 + 185 = 542 giây.',
      step2: '542 : 60 = 9 (dư 2).',
      step3: 'Tổng thời gian là 9 phút 2 giây.',
    },
    rubricGuide: '192 giây + 165 giây + 185 giây = 542 giây = 9 phút 2 giây.',
  }),

  iqFill({
    id: 'toan_iq_cd13_p2_b18',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 18, tr. 18)',
    difficulty: 'co_ban',
    prompt: 'Thực hiện 4 phép đổi đơn vị thời gian sau:',
    expression: 'a) 1 nửa thế kỉ và 6 năm = ... năm   |   b) 7 thế kỉ 3 năm = ... năm\nc) 9 giờ 5 phút = ... phút   |   d) 9600 giây = ... giờ ... phút',
    steps: [
      { label: 'a) 1 nửa thế kỉ và 6 năm (năm)', placeholder: 'năm', displayAnswer: '56', acceptedAnswers: iqIntAccepted(56, 'năm'), points: 0.5 },
      { label: 'b) 7 thế kỉ 3 năm (năm)', placeholder: 'năm', displayAnswer: '703', acceptedAnswers: iqIntAccepted(703, 'năm'), points: 0.5 },
      { label: 'c) 9 giờ 5 phút (phút)', placeholder: 'phút', displayAnswer: '545', acceptedAnswers: iqIntAccepted(545, 'phút'), points: 0.5 },
      { label: 'd) 9600 giây = ... giờ ... phút', placeholder: 'VD: 2 giờ 40 phút', displayAnswer: '2 giờ 40 phút', acceptedAnswers: ['2 giờ 40 phút', '2; 40'], points: 0.5 },
    ],
    hints: {
      step1: 'a) 50 + 6 = 56; b) 700 + 3 = 703.',
      step2: 'c) 9 × 60 + 5 = 545; d) 9600 : 60 = 160 phút = 2 giờ 40 phút.',
      step3: 'Đáp án: 56 năm; 703 năm; 545 phút; 2 giờ 40 phút.',
    },
    rubricGuide: '• a) 56 năm.\n• b) 703 năm.\n• c) 545 phút.\n• d) 9600 giây = 160 phút = 2 giờ 40 phút.',
  }),

  iqFill({
    id: 'toan_iq_cd13_p2_b19',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 19, tr. 18)',
    difficulty: 'van_dung',
    prompt: 'Điền số thích hợp vào chỗ chấm cho 10 phép đổi đơn vị độ dài và diện tích sau:',
    expression:
      '12 345 m = ... km ... m ;  27 m² = ... dm² ;  5 m 3 cm = ... cm ;  782 dm² = ... m² ... dm²\n5 km 6 m = ... m ;  4000 cm² = ... dm² ;  7 hm 89 m = ... m ;  123 456 cm² = ... m² ... dm² ... cm²\n79 m² 3 dm² = ... dm² ;  52 m² 94 dm² = ... dm²',
    steps: [
      { label: '12 345 m = ... km ... m', placeholder: 'VD: 12 km 345 m', displayAnswer: '12 km 345 m', acceptedAnswers: ['12 km 345 m', '12; 345'], points: 0.5 },
      { label: '27 m² = ... dm²', placeholder: 'dm²', displayAnswer: '2700', acceptedAnswers: iqIntAccepted(2700, 'dm²'), points: 0.5 },
      { label: '5 m 3 cm = ... cm', placeholder: 'cm', displayAnswer: '503', acceptedAnswers: iqIntAccepted(503, 'cm'), points: 0.5 },
      { label: '782 dm² = ... m² ... dm²', placeholder: 'VD: 7 m² 82 dm²', displayAnswer: '7 m² 82 dm²', acceptedAnswers: ['7 m² 82 dm²', '7; 82'], points: 0.5 },
      { label: '5 km 6 m = ... m', placeholder: 'm', displayAnswer: '5006', acceptedAnswers: iqIntAccepted(5006, 'm'), points: 0.5 },
      { label: '4000 cm² = ... dm²', placeholder: 'dm²', displayAnswer: '40', acceptedAnswers: iqIntAccepted(40, 'dm²'), points: 0.5 },
      { label: '7 hm 89 m = ... m', placeholder: 'm', displayAnswer: '789', acceptedAnswers: iqIntAccepted(789, 'm'), points: 0.5 },
      { label: '123 456 cm² = ... m² ... dm² ... cm²', placeholder: 'VD: 12 m² 34 dm² 56 cm²', displayAnswer: '12 m² 34 dm² 56 cm²', acceptedAnswers: ['12 m² 34 dm² 56 cm²', '12; 34; 56'], points: 0.5 },
      { label: '79 m² 3 dm² = ... dm²', placeholder: 'dm²', displayAnswer: '7903', acceptedAnswers: iqIntAccepted(7903, 'dm²'), points: 0.5 },
      { label: '52 m² 94 dm² = ... dm²', placeholder: 'dm²', displayAnswer: '5294', acceptedAnswers: iqIntAccepted(5294, 'dm²'), points: 0.5 },
    ],
    hints: {
      step1: 'Đơn vị độ dài liền kề gấp kém nhau 10 lần; đơn vị diện tích liền kề gấp kém nhau 100 lần.',
      step2: 'Với 123 456 cm², tách từng cặp hai chữ số từ phải sang trái: 56 cm², 34 dm², 12 m².',
      step3: 'Đáp án: 12 km 345 m; 2700; 503; 7 m² 82 dm²; 5006; 40; 789; 12 m² 34 dm² 56 cm²; 7903; 5294.',
    },
    rubricGuide:
      '• 12 345 m = 12 km 345 m; 27 m² = 2700 dm²; 5 m 3 cm = 503 cm; 782 dm² = 7 m² 82 dm².\n' +
      '• 5 km 6 m = 5006 m; 4000 cm² = 40 dm²; 7 hm 89 m = 789 m; 123 456 cm² = 12 m² 34 dm² 56 cm².\n' +
      '• 79 m² 3 dm² = 7903 dm²; 52 m² 94 dm² = 5294 dm².',
  }),

  iqMc({
    id: 'toan_iq_cd13_p2_b20',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 20, tr. 18)',
    difficulty: 'van_dung',
    prompt: 'Một tấm vải dài 2 m 4 dm. Muốn cắt lấy đúng 6 dm vải mà không có thước đo thì ta gấp và cắt như thế nào?',
    options: [
      'Gấp đôi tấm vải 1 lần để được 2 phần bằng nhau rồi cắt lấy 1 phần',
      'Gấp đôi tấm vải liên tiếp 2 lần để chia thành 4 phần bằng nhau (mỗi phần 6 dm) rồi cắt lấy 1 phần',
      'Gấp đôi tấm vải liên tiếp 3 lần để chia thành 8 phần rồi cắt lấy 1 phần',
      'Gấp đôi tấm vải liên tiếp 4 lần rồi cắt lấy 1 phần',
    ],
    correctIndex: 1,
    explanation: 'Đổi 2 m 4 dm = 24 dm. Vì 24 : 6 = 4 nên 6 dm bằng 1/4 tấm vải. Ta gấp đôi tấm vải 2 lần liên tiếp để chia thành 4 phần bằng nhau rồi cắt lấy 1 phần.',
    hints: {
      step1: 'Đổi 2 m 4 dm = 24 dm và tính tỉ số 24 : 6 = 4.',
      step2: 'Gấp đôi 1 lần được 2 phần, gấp đôi 2 lần được 4 phần bằng nhau.',
      step3: 'Chọn phương án B.',
    },
  }),

  iqMc({
    id: 'toan_iq_cd13_p2_b21',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 21, tr. 18)',
    difficulty: 'nang_cao',
    prompt: 'Có một sợi dây dài 3 m 2 dm. Quan sát sơ đồ gấp dây và chọn cách gấp cắt đúng để lấy ra đoạn dây dài 6 dm mà không cần thước đo:',
    image: 'cd13_b21_gap_day.svg',
    imageCaption: 'Sơ đồ chia sợi dây 3 m 2 dm (32 dm) để cắt đoạn 6 dm = 4 dm + 2 dm',
    options: [
      'Gấp đôi sợi dây 2 lần (được 4 phần, mỗi phần 8 dm) rồi cắt lấy 1 phần',
      'Gấp đôi sợi dây 3 lần (được 8 phần, mỗi phần 4 dm), gấp đôi tiếp 1 phần ngoài cùng thành 2 đoạn 2 dm, rồi cắt lấy 1 đoạn 4 dm liền kề với 1 đoạn 2 dm',
      'Gấp đôi sợi dây 3 lần rồi cắt lấy 2 phần liền nhau',
      'Gấp đôi sợi dây 4 lần rồi cắt lấy 2 phần liền nhau',
    ],
    correctIndex: 1,
    explanation:
      'Đổi 3 m 2 dm = 32 dm. Gấp đôi sợi dây 3 lần liên tiếp được 8 phần bằng nhau, mỗi phần dài 32 : 8 = 4 dm. Gấp đôi phần ngoài cùng được hai đoạn 2 dm. Lấy 1 phần 4 dm ghép liền với 1 phần 2 dm sát bên cạnh sẽ cắt được đúng 4 + 2 = 6 dm.',
    hints: {
      step1: 'Đổi 3 m 2 dm = 32 dm; nhận xét 32 : 8 = 4 dm và 6 dm = 4 dm + 2 dm.',
      step2: 'Gấp đôi 3 lần tạo 8 đoạn 4 dm; gấp đôi 1 đoạn 4 dm tạo đoạn 2 dm.',
      step3: 'Chọn phương án B.',
    },
  }),
];
