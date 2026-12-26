import { Question } from '../../types/curriculum';
import { iqFill, iqIntAccepted } from './toanIqHelpers';

const L_LT = 'toan_iq_cd11_lt';

/**
 * Chuyên đề 11: Dạng tăng, giảm, ít hơn, nhiều hơn — Phần A: Lý thuyết (tr. 1–12)
 * Gồm đầy đủ 16 Bài tập minh họa / Ví dụ (Phép cộng, Phép trừ, Phép nhân) và 15 Dạng thường gặp.
 * Nguồn: Tuyển tập 24 chuyên đề bồi dưỡng Toán lớp 4 – Cô Trang (ToánIQ.com).
 */
export const TOAN_IQ_CD11_PART1_QUESTIONS: Question[] = [
  // ── 1. PHÉP CỘNG (tr. 1–2) ───────────────────────────────────────────────
  iqFill({
    id: 'toan_iq_cd11_lt_c_btmh1a',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 11 – A. Lý thuyết, 1. Phép cộng, Bài tập minh họa 1a (tr. 1)',
    difficulty: 'co_ban',
    prompt:
      'Bài tập minh họa 1a: Ba xe tải chở được 46 bao gạo. Nếu xe thứ nhất chở được thêm 2 bao nữa thì mỗi xe chở được số bao gạo bằng nhau. Hỏi mỗi xe chở được mấy bao gạo?',
    expression: 'Thêm 2 bao vào xe thứ nhất ⇒ tổng mới = 46 + 2 = 48 (bao)',
    steps: [
      {
        label: 'Số bao gạo xe thứ nhất chở được (bao)',
        placeholder: 'Nhập số',
        displayAnswer: '14',
        acceptedAnswers: iqIntAccepted(14, 'bao'),
      },
      {
        label: 'Số bao gạo xe thứ hai và xe thứ ba mỗi xe chở được (bao)',
        placeholder: 'Nhập số',
        displayAnswer: '16',
        acceptedAnswers: iqIntAccepted(16, 'bao'),
      },
    ],
    hints: {
      step1: 'Nếu thêm 2 bao vào một số hạng thì tổng cũng tăng thêm 2 đơn vị: 46 + 2 = 48 (bao).',
      step2: 'Khi đó cả 3 xe chở bằng nhau nên mỗi xe chở 48 : 3 = 16 (bao).',
      step3: 'Xe thứ hai và xe thứ ba mỗi xe chở 16 bao; xe thứ nhất chở 16 − 2 = 14 (bao).',
    },
    rubricGuide:
      'Nếu xe thứ nhất chở được thêm 2 bao nữa thì tổng số bao gạo chở được là: 46 + 2 = 48 (bao).\nSố bao gạo xe thứ hai và xe thứ ba mỗi xe chở được là: 48 : 3 = 16 (bao).\nSố bao gạo xe thứ nhất chở được là: 16 − 2 = 14 (bao).\nĐáp số: Xe thứ nhất: 14 bao; xe thứ hai: 16 bao; xe thứ ba: 16 bao.',
  }),

  iqFill({
    id: 'toan_iq_cd11_lt_c_btmh1b',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 11 – A. Lý thuyết, 1. Phép cộng, Bài tập minh họa 1b (tr. 1)',
    difficulty: 'co_ban',
    prompt:
      'Bài tập minh họa 1b: Cho hai số có tổng là 4579. Nếu tăng số hạng thứ nhất thêm 37 đơn vị và giảm số hạng thứ hai đi 98 đơn vị thì tổng mới là bao nhiêu?',
    expression: 'Tổng mới = 4579 + 37 − 98',
    steps: [
      {
        label: 'Tổng mới là',
        placeholder: 'Nhập số',
        displayAnswer: '4518',
        acceptedAnswers: iqIntAccepted(4518),
      },
    ],
    hints: {
      step1: 'Tăng một số hạng thêm 37 thì tổng tăng 37; giảm một số hạng đi 98 thì tổng giảm 98.',
      step2: 'Tính 4579 + 37 − 98.',
      step3: 'Tổng mới là 4579 + 37 − 98 = 4518.',
    },
    rubricGuide:
      'Tổng mới là: 4579 + 37 − 98 = 4518.\n(Lưu ý: tài liệu gốc in nhầm "thừa số" thay cho "số hạng"; phép tính đúng theo tổng là 4579 + 37 − 98 = 4518.)\nĐáp số: 4518.',
  }),

  iqFill({
    id: 'toan_iq_cd11_lt_c_btmh2',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 11 – A. Lý thuyết, 1. Phép cộng, Bài tập minh họa 2 (tr. 1–2)',
    difficulty: 'van_dung',
    prompt:
      'Bài tập minh họa 2: Một khu vườn hình chữ nhật có chu vi là 92 m. Nếu bớt chiều dài 6 m và thêm vào chiều rộng 6 m thì khu vườn trở thành khu vườn hình vuông. Tính chiều dài và chiều rộng hình chữ nhật đó.',
    expression: 'Nửa chu vi = 92 : 2 = 46 (m); bớt dài 6 m, thêm rộng 6 m ⇒ tổng không đổi',
    steps: [
      {
        label: 'Chiều dài khu vườn (m)',
        placeholder: 'Nhập số',
        displayAnswer: '29',
        acceptedAnswers: iqIntAccepted(29, 'm'),
      },
      {
        label: 'Chiều rộng khu vườn (m)',
        placeholder: 'Nhập số',
        displayAnswer: '17',
        acceptedAnswers: iqIntAccepted(17, 'm'),
      },
    ],
    hints: {
      step1: 'Khi bớt chiều dài 6 m và thêm chiều rộng 6 m thì chu vi không đổi, vẫn là 92 m.',
      step2: 'Cạnh hình vuông là 92 : 4 = 23 (m).',
      step3: 'Chiều rộng là 23 − 6 = 17 (m), chiều dài là 23 + 6 = 29 (m).',
    },
    rubricGuide:
      'Cách 1: Nửa chu vi hình chữ nhật là: 92 : 2 = 46 (m). Khi thêm vào chiều rộng 6 m và bớt chiều dài 6 m thì chu vi không đổi, vẫn là 92 m.\nCạnh khu vườn hình vuông là: 92 : 4 = 23 (m).\nChiều rộng là: 23 − 6 = 17 (m); chiều dài là: 23 + 6 = 29 (m).\nCách 2: Chiều dài hơn chiều rộng: 6 + 6 = 12 (m) ⇒ Rộng = (46 − 12) : 2 = 17 (m), Dài = 17 + 12 = 29 (m).\nĐáp số: Chiều dài 29 m; chiều rộng 17 m.',
  }),

  iqFill({
    id: 'toan_iq_cd11_lt_c_btmh3',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 11 – A. Lý thuyết, 1. Phép cộng, Bài tập minh họa 3 (tr. 2)',
    difficulty: 'co_ban',
    prompt: 'Bài tập minh họa 3: Tính nhanh: 0 + 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9.',
    expression: '0 + 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9',
    steps: [
      {
        label: 'Giá trị của tổng là',
        placeholder: 'Nhập số',
        displayAnswer: '45',
        acceptedAnswers: iqIntAccepted(45),
      },
    ],
    hints: {
      step1: 'Đổi chỗ và nhóm các cặp số có tổng bằng 10: (1 + 9), (2 + 8), (3 + 7), (4 + 6).',
      step2: 'Ta có 0 + 10 + 10 + 10 + 10 + 5.',
      step3: 'Kết quả bằng 45.',
    },
    rubricGuide:
      '0 + 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 = 0 + (1 + 9) + (2 + 8) + (3 + 7) + (4 + 6) + 5 = 0 + 10 + 10 + 10 + 10 + 5 = 45.\nĐáp số: 45.',
  }),

  iqFill({
    id: 'toan_iq_cd11_lt_c_vd',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 11 – A. Lý thuyết, 1. Phép cộng, Ví dụ a và b (tr. 2)',
    difficulty: 'co_ban',
    prompt:
      'Ví dụ (Phép cộng):\na) Cho hai số có tổng bằng 4567. Tìm số thứ nhất biết tổng hơn số thứ nhất 3456 đơn vị.\nb) Tìm số hạng thứ nhất, biết tổng hơn số hạng thứ hai 345 đơn vị.',
    expression: 'Tổng − Số hạng thứ nhất = Số hạng thứ hai;  Tổng − Số hạng thứ hai = Số hạng thứ nhất',
    steps: [
      {
        label: 'a) Số thứ nhất là',
        placeholder: 'Nhập số',
        displayAnswer: '1111',
        acceptedAnswers: iqIntAccepted(1111),
      },
      {
        label: 'b) Số hạng thứ nhất là',
        placeholder: 'Nhập số',
        displayAnswer: '345',
        acceptedAnswers: iqIntAccepted(345),
      },
    ],
    hints: {
      step1: 'Trong một tổng hai số, tổng hơn số hạng này đúng bằng số hạng kia.',
      step2: 'Câu a: Số thứ hai là 3456 ⇒ số thứ nhất là 4567 − 3456. Câu b: Tổng hơn số hạng thứ hai chính là số hạng thứ nhất.',
      step3: 'a) 1111; b) 345.',
    },
    rubricGuide:
      'a) Tổng hơn số thứ nhất 3456 đơn vị ⇒ số hạng thứ hai là 3456.\nSố hạng thứ nhất là: 4567 − 3456 = 1111.\nb) Tổng hơn số hạng thứ hai 345 đơn vị ⇒ số hạng thứ nhất chính là 345.\nĐáp số: a) 1111; b) 345.',
  }),

  // ── 2. PHÉP TRỪ (tr. 3–4) ────────────────────────────────────────────────
  iqFill({
    id: 'toan_iq_cd11_lt_t_btmh1',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 11 – A. Lý thuyết, 2. Phép trừ, Bài tập minh họa 1 (tr. 3)',
    difficulty: 'co_ban',
    prompt: 'Bài tập minh họa 1: Tính nhẩm (bằng cách làm tròn chục) các phép tính sau:',
    expression: 'a) 75 + 29   |   b) 27 + 84   |   c) 43 − 28   |   d) 86 − 43',
    steps: [
      {
        label: 'a) 75 + 29 =',
        placeholder: 'Nhập số',
        displayAnswer: '104',
        acceptedAnswers: iqIntAccepted(104),
      },
      {
        label: 'b) 27 + 84 =',
        placeholder: 'Nhập số',
        displayAnswer: '111',
        acceptedAnswers: iqIntAccepted(111),
      },
      {
        label: 'c) 43 − 28 =',
        placeholder: 'Nhập số',
        displayAnswer: '15',
        acceptedAnswers: iqIntAccepted(15),
      },
      {
        label: 'd) 86 − 43 =',
        placeholder: 'Nhập số',
        displayAnswer: '43',
        acceptedAnswers: iqIntAccepted(43),
      },
    ],
    hints: {
      step1: 'Khi cộng nhẩm: thêm vào số hạng này và bớt ở số hạng kia cùng một số để tròn chục. Khi trừ nhẩm: cùng thêm hoặc cùng bớt ở cả số bị trừ và số trừ.',
      step2: '75 + 29 = 74 + 30; 27 + 84 = 21 + 90; 43 − 28 = 45 − 30; 86 − 43 = 83 − 40.',
      step3: 'a) 104; b) 111; c) 15; d) 43.',
    },
    rubricGuide:
      'a) 75 + 29 = (75 − 1) + (29 + 1) = 74 + 30 = 104.\nb) 27 + 84 = (27 − 6) + (84 + 6) = 21 + 90 = 111.\nc) 43 − 28 = (43 + 2) − (28 + 2) = 45 − 30 = 15.\nd) 86 − 43 = (86 − 3) − (43 − 3) = 83 − 40 = 43.',
  }),

  iqFill({
    id: 'toan_iq_cd11_lt_t_btmh2',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 11 – A. Lý thuyết, 2. Phép trừ, Bài tập minh họa 2 (tr. 3)',
    difficulty: 'co_ban',
    prompt: 'Bài tập minh họa 2: Biết số bị trừ là 789 và số bị trừ lớn hơn hiệu 459 đơn vị. Tìm hiệu.',
    expression: 'Số bị trừ − Hiệu = Số trừ = 459',
    steps: [
      {
        label: 'Hiệu là',
        placeholder: 'Nhập số',
        displayAnswer: '330',
        acceptedAnswers: iqIntAccepted(330),
      },
    ],
    hints: {
      step1: 'Số bị trừ lớn hơn hiệu bao nhiêu đơn vị thì số trừ chính bằng bấy nhiêu.',
      step2: 'Số trừ là 459 ⇒ Hiệu = 789 − 459.',
      step3: 'Hiệu bằng 330.',
    },
    rubricGuide:
      'Số bị trừ lớn hơn hiệu 459 đơn vị tức là số trừ bằng 459.\nHiệu là: 789 − 459 = 330.\nĐáp số: 330.',
  }),

  iqFill({
    id: 'toan_iq_cd11_lt_t_btmh3',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 11 – A. Lý thuyết, 2. Phép trừ, Bài tập minh họa 3 (tr. 3)',
    difficulty: 'co_ban',
    prompt: 'Bài tập minh họa 3: Trong một phép trừ, số bị trừ lớn hơn số trừ 346 đơn vị. Tìm hiệu.',
    expression: 'Số bị trừ − Số trừ = Hiệu',
    steps: [
      {
        label: 'Hiệu của phép trừ là',
        placeholder: 'Nhập số',
        displayAnswer: '346',
        acceptedAnswers: iqIntAccepted(346),
      },
    ],
    hints: {
      step1: 'Hiệu chính là phần số bị trừ lớn hơn số trừ.',
      step2: 'Số bị trừ lớn hơn số trừ 346 đơn vị nên hiệu bằng 346.',
      step3: 'Đáp số: 346.',
    },
    rubricGuide:
      'Số bị trừ lớn hơn số trừ 346 đơn vị tức là hiệu của phép trừ bằng 346.\nĐáp số: 346.',
  }),

  iqFill({
    id: 'toan_iq_cd11_lt_t_btmh4',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 11 – A. Lý thuyết, 2. Phép trừ, Bài tập minh họa 4 (tr. 4)',
    difficulty: 'co_ban',
    prompt:
      'Bài tập minh họa 4: Cho hai số có hiệu bằng 234.\na) Nếu tăng số lớn lên 35 đơn vị thì hiệu hai số bằng bao nhiêu?\nb) Nếu giảm số lớn đi 54 đơn vị thì hiệu mới bằng bao nhiêu?',
    expression: 'Tăng/giảm số bị trừ ⇒ hiệu tăng/giảm bấy nhiêu đơn vị',
    steps: [
      {
        label: 'a) Hiệu mới khi tăng số lớn lên 35 đơn vị là',
        placeholder: 'Nhập số',
        displayAnswer: '269',
        acceptedAnswers: iqIntAccepted(269),
      },
      {
        label: 'b) Hiệu mới khi giảm số lớn đi 54 đơn vị là',
        placeholder: 'Nhập số',
        displayAnswer: '180',
        acceptedAnswers: iqIntAccepted(180),
      },
    ],
    hints: {
      step1: 'Số lớn là số bị trừ. Tăng số bị trừ thì hiệu tăng; giảm số bị trừ thì hiệu giảm.',
      step2: 'a) 234 + 35; b) 234 − 54.',
      step3: 'a) 269; b) 180.',
    },
    rubricGuide:
      'a) Hiệu mới là: 234 + 35 = 269.\nb) Hiệu mới là: 234 − 54 = 180.\n(Lưu ý: tài liệu gốc in nhầm phép tính dòng b là "234 − 50 = 180"; phép tính đúng theo đề bài là 234 − 54 = 180.)\nĐáp số: a) 269; b) 180.',
  }),

  iqFill({
    id: 'toan_iq_cd11_lt_t_btmh5',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 11 – A. Lý thuyết, 2. Phép trừ, Bài tập minh họa 5 (tr. 4)',
    difficulty: 'co_ban',
    prompt:
      'Bài tập minh họa 5: Trong một phép trừ có hiệu bằng 980, nếu tăng số trừ lên 10 đơn vị thì hiệu mới là bao nhiêu?',
    expression: 'Tăng số trừ 10 đơn vị ⇒ hiệu giảm 10 đơn vị',
    steps: [
      {
        label: 'Hiệu mới là',
        placeholder: 'Nhập số',
        displayAnswer: '970',
        acceptedAnswers: iqIntAccepted(970),
      },
    ],
    hints: {
      step1: 'Trong phép trừ, tăng số trừ bao nhiêu đơn vị thì hiệu giảm đi bấy nhiêu đơn vị.',
      step2: 'Tính 980 − 10.',
      step3: 'Hiệu mới là 970.',
    },
    rubricGuide: 'Hiệu mới là: 980 − 10 = 970.\nĐáp số: 970.',
  }),

  // ── 3. PHÉP NHÂN (tr. 4–6) ───────────────────────────────────────────────
  iqFill({
    id: 'toan_iq_cd11_lt_n_btmh1',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 11 – A. Lý thuyết, 3. Phép nhân, Bài tập minh họa 1 (tr. 4)',
    difficulty: 'van_dung',
    prompt:
      'Bài tập minh họa 1: Trâm thực hiện một phép nhân có thừa số thứ hai là 7. Anh thực hiện một phép nhân có thừa số thứ hai là 9, còn thừa số thứ nhất ở hai phép tính thì như nhau. Hai bạn đều tính đúng, trong đó tích của Anh tìm được lớn hơn tích của Trâm tìm được là 436. Tìm thừa số thứ nhất ở phép tính mà hai bạn Trâm và Anh đã thực hiện.',
    expression: 'Tích Anh − Tích Trâm = (9 − 7) × Thừa số thứ nhất = 436',
    steps: [
      {
        label: 'Thừa số thứ nhất là',
        placeholder: 'Nhập số',
        displayAnswer: '218',
        acceptedAnswers: iqIntAccepted(218),
      },
    ],
    hints: {
      step1: 'Tích của Trâm gấp 7 lần thừa số thứ nhất; tích của Anh gấp 9 lần thừa số thứ nhất.',
      step2: 'Tích của Anh hơn tích của Trâm số lần thừa số thứ nhất là: 9 − 7 = 2 (lần).',
      step3: 'Thừa số thứ nhất là: 436 : 2 = 218.',
    },
    rubricGuide:
      'Tích của Trâm gấp 7 lần thừa số thứ nhất; tích của Anh gấp 9 lần thừa số thứ nhất.\nTích của Anh hơn tích của Trâm bằng số lần thừa số thứ nhất là: 9 − 7 = 2 (lần).\nThừa số thứ nhất là: 436 : 2 = 218.\nĐáp số: 218.',
  }),

  iqFill({
    id: 'toan_iq_cd11_lt_n_btmh2',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 11 – A. Lý thuyết, 3. Phép nhân, Bài tập minh họa 2 (tr. 4–5)',
    difficulty: 'nang_cao',
    prompt:
      'Bài tập minh họa 2: Lan thực hiện một phép nhân có thừa số thứ hai là một chữ số nhưng Lan viết lộn ngược lại chữ số thứ hai này. Vì thế tích tăng thêm 432 đơn vị. Tìm phép tính Lan thực hiện (tìm thừa số thứ nhất, thừa số thứ hai và tích đúng).',
    expression: 'Chữ số viết lộn ngược làm tích tăng: 6 → 9 (tăng 9 − 6 = 3 lần thừa số thứ nhất)',
    steps: [
      {
        label: 'Thừa số thứ nhất là',
        placeholder: 'Nhập số',
        displayAnswer: '144',
        acceptedAnswers: iqIntAccepted(144),
      },
      {
        label: 'Thừa số thứ hai là',
        placeholder: 'Nhập chữ số',
        displayAnswer: '6',
        acceptedAnswers: iqIntAccepted(6),
      },
      {
        label: 'Tích đúng của phép tính Lan thực hiện là',
        placeholder: 'Nhập số',
        displayAnswer: '864',
        acceptedAnswers: iqIntAccepted(864),
      },
    ],
    hints: {
      step1: 'Các chữ số viết lộn ngược vẫn có nghĩa là 0; 6; 8; 9. Số 0 và 8 không đổi; số 9 lộn thành 6 làm tích giảm.',
      step2: 'Vậy thừa số thứ hai là 6 (viết lộn thành 9), nên tích tăng thêm 9 − 6 = 3 lần thừa số thứ nhất.',
      step3: 'Thừa số thứ nhất: 432 : 3 = 144. Phép tính: 144 × 6 = 864.',
    },
    rubricGuide:
      'Các chữ số viết lộn ngược vẫn có nghĩa là 0; 6; 8; 9. Số 0 và 8 không thay đổi; số 9 viết ngược thành 6 làm tích giảm (loại).\nVậy thừa số thứ hai là 6 (viết ngược thành 9), tích tăng thêm: 9 − 6 = 3 (lần thừa số thứ nhất).\nThừa số thứ nhất là: 432 : 3 = 144.\nPhép tính Lan thực hiện là: 144 × 6 = 864.',
  }),

  iqFill({
    id: 'toan_iq_cd11_lt_n_btmh3',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 11 – A. Lý thuyết, 3. Phép nhân, Bài tập minh họa 3 (tr. 5)',
    difficulty: 'co_ban',
    prompt: 'Bài tập minh họa 3: Tính nhanh biểu thức sau: 1 × 2 × 3 × 4 × 5 × 6 × 7 × 8 × (4 × 9 − 36).',
    expression: '1 × 2 × 3 × 4 × 5 × 6 × 7 × 8 × (4 × 9 − 36)',
    steps: [
      {
        label: 'Giá trị của biểu thức là',
        placeholder: 'Nhập số',
        displayAnswer: '0',
        acceptedAnswers: iqIntAccepted(0),
      },
    ],
    hints: {
      step1: 'Tính giá trị trong ngoặc trước: 4 × 9 − 36.',
      step2: '4 × 9 − 36 = 36 − 36 = 0. Bất cứ số nào nhân với 0 cũng bằng 0.',
      step3: 'Giá trị biểu thức bằng 0.',
    },
    rubricGuide:
      '1 × 2 × 3 × 4 × 5 × 6 × 7 × 8 × (4 × 9 − 36) = 1 × 2 × 3 × 4 × 5 × 6 × 7 × 8 × (36 − 36) = 1 × 2 × 3 × 4 × 5 × 6 × 7 × 8 × 0 = 0.\nĐáp số: 0.',
  }),

  iqFill({
    id: 'toan_iq_cd11_lt_n_btmh4',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 11 – A. Lý thuyết, 3. Phép nhân, Bài tập minh họa 4 (tr. 5–6)',
    difficulty: 'van_dung',
    image: 'cd11_btmh4_nhan_an.svg',
    imageCaption: 'Phép nhân đặt tính ẩn chữ số: 6* × * = *9',
    prompt:
      'Bài tập minh họa 4: Quan sát hình phép nhân đặt tính 6* × * = *9 và tìm các số thích hợp thay cho dấu *.',
    expression: '6* × * = *9',
    steps: [
      {
        label: 'Thừa số thứ nhất (6*) là',
        placeholder: 'Nhập số có 2 chữ số',
        displayAnswer: '69',
        acceptedAnswers: iqIntAccepted(69),
      },
      {
        label: 'Thừa số thứ hai (*) là',
        placeholder: 'Nhập chữ số',
        displayAnswer: '1',
        acceptedAnswers: iqIntAccepted(1),
      },
      {
        label: 'Tích (*9) là',
        placeholder: 'Nhập số có 2 chữ số',
        displayAnswer: '69',
        acceptedAnswers: iqIntAccepted(69),
      },
    ],
    hints: {
      step1: 'Thừa số thứ hai khác 0 (nếu bằng 0 thì tích bằng 0, trái đề) và nhỏ hơn 2 (vì 6* × 2 ≥ 120 có 3 chữ số).',
      step2: 'Suy ra thừa số thứ hai là 1. Bất kì số nào nhân với 1 cũng bằng chính nó.',
      step3: 'Phép tính là 69 × 1 = 69.',
    },
    rubricGuide:
      'Thừa số thứ hai > 0 (vì nếu bằng 0 thì tích bằng 0) và < 2 (vì từ 2 trở lên thì 6* × 2 ≥ 120 > *9).\nVậy thừa số thứ hai là 1 ⇒ 6* × 1 = *9 ⇒ chữ số hàng đơn vị của thừa số thứ nhất là 9 và chữ số hàng chục của tích là 6.\nPhép tính đúng: 69 × 1 = 69.',
  }),

  iqFill({
    id: 'toan_iq_cd11_lt_n_btmh5',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 11 – A. Lý thuyết, 3. Phép nhân, Bài tập minh họa 5 (tr. 6)',
    difficulty: 'co_ban',
    prompt:
      'Bài tập minh họa 5: Cho hai số có tích là 90.\na) Tăng thừa số thứ nhất lên 3 lần và giữ nguyên thừa số thứ hai thì tích mới là bao nhiêu?\nb) Giảm thừa số thứ hai đi 3 lần và giữ nguyên thừa số thứ nhất thì tích mới là bao nhiêu?\nc) Tăng thừa số thứ hai lên 6 lần và giảm thừa số thứ nhất đi 3 lần thì tích mới là bao nhiêu?',
    expression: 'Tích ban đầu = 90',
    steps: [
      {
        label: 'a) Tích mới là',
        placeholder: 'Nhập số',
        displayAnswer: '270',
        acceptedAnswers: iqIntAccepted(270),
      },
      {
        label: 'b) Tích mới là',
        placeholder: 'Nhập số',
        displayAnswer: '30',
        acceptedAnswers: iqIntAccepted(30),
      },
      {
        label: 'c) Tích mới là',
        placeholder: 'Nhập số',
        displayAnswer: '180',
        acceptedAnswers: iqIntAccepted(180),
      },
    ],
    hints: {
      step1: 'Trong một tích, thừa số tăng (giảm) bao nhiêu lần thì tích cũng tăng (giảm) bấy nhiêu lần.',
      step2: 'a) 90 × 3; b) 90 : 3; c) 90 × 6 : 3.',
      step3: 'a) 270; b) 30; c) 180.',
    },
    rubricGuide:
      'a) Tích mới là: 90 × 3 = 270.\nb) Tích mới là: 90 : 3 = 30.\nc) Tích mới là: 90 × 6 : 3 = 180.',
  }),

  iqFill({
    id: 'toan_iq_cd11_lt_n_btmh6',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 11 – A. Lý thuyết, 3. Phép nhân, Bài tập minh họa 6 (tr. 6)',
    difficulty: 'van_dung',
    prompt:
      'Bài tập minh họa 6:\na) Cho hai số 56 và 67. Nếu tăng số bé thêm 5 đơn vị thì tích mới tăng bao nhiêu đơn vị?\nb) Cho hai số có tích là 525, nếu tăng thừa số thứ nhất thêm 5 đơn vị thì được tích mới là 650. Tìm thừa số thứ nhất.',
    expression: 'Tăng thừa số thứ nhất thêm n đơn vị ⇒ tích tăng n × Thừa số thứ hai',
    steps: [
      {
        label: 'a) Tích mới tăng số đơn vị là',
        placeholder: 'Nhập số',
        displayAnswer: '335',
        acceptedAnswers: iqIntAccepted(335, 'đơn vị'),
      },
      {
        label: 'b) Thừa số thứ nhất là',
        placeholder: 'Nhập số',
        displayAnswer: '21',
        acceptedAnswers: iqIntAccepted(21),
      },
    ],
    hints: {
      step1: 'a) Tăng 56 thêm 5 đơn vị thì tích tăng 5 × 67. b) Tích tăng thêm 650 − 525 = 125 bằng 5 lần thừa số thứ hai.',
      step2: 'b) Thừa số thứ hai = 125 : 5 = 25 ⇒ Thừa số thứ nhất = 525 : 25.',
      step3: 'a) 335; b) 21.',
    },
    rubricGuide:
      'a) Tích mới tăng số đơn vị là: 5 × 67 = 335.\nb) Thừa số thứ hai là: (650 − 525) : 5 = 25.\nThừa số thứ nhất là: 525 : 25 = 21.\nĐáp số: a) 335; b) 21.',
  }),

  // ── MỘT SỐ DẠNG THƯỜNG GẶP: DẠNG 1 → DẠNG 15 (tr. 6–12) ─────────────────
  iqFill({
    id: 'toan_iq_cd11_lt_d1',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 11 – Một số dạng thường gặp, Dạng 1 (tr. 6–7)',
    difficulty: 'co_ban',
    prompt:
      'Dạng 1: Tổng hai số là 678. Nếu tăng số hạng thứ nhất 56 đơn vị và giảm số hạng thứ hai 39 đơn vị thì tổng mới là bao nhiêu?',
    expression: 'Tổng mới = 678 + 56 − 39',
    steps: [
      {
        label: 'Tổng mới là',
        placeholder: 'Nhập số',
        displayAnswer: '695',
        acceptedAnswers: iqIntAccepted(695),
      },
    ],
    hints: {
      step1: 'Số hạng tăng thì tổng tăng, số hạng giảm thì tổng giảm.',
      step2: '678 + 56 = 734; 734 − 39 = 695.',
      step3: 'Đáp số: 695.',
    },
    rubricGuide:
      'Khi tăng số hạng thứ nhất, tổng là: 678 + 56 = 734.\nKhi giảm số hạng thứ hai, tổng mới là: 734 − 39 = 695.\nĐáp số: 695.',
  }),

  iqFill({
    id: 'toan_iq_cd11_lt_d2',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 11 – Một số dạng thường gặp, Dạng 2 (tr. 7)',
    difficulty: 'co_ban',
    prompt:
      'Dạng 2: Hiệu hai số là 145. Nếu giữ nguyên số trừ và tăng số bị trừ 45 đơn vị thì hiệu mới là bao nhiêu?',
    expression: 'Hiệu mới = 145 + 45',
    steps: [
      {
        label: 'Hiệu mới là',
        placeholder: 'Nhập số',
        displayAnswer: '190',
        acceptedAnswers: iqIntAccepted(190),
      },
    ],
    hints: {
      step1: 'Giữ nguyên số trừ và tăng số bị trừ thì hiệu tăng thêm bấy nhiêu đơn vị.',
      step2: 'Tính 145 + 45.',
      step3: 'Đáp số: 190.',
    },
    rubricGuide: 'Nếu giữ nguyên số trừ và tăng số bị trừ 45 đơn vị thì hiệu mới là: 145 + 45 = 190.\nĐáp số: 190.',
  }),

  iqFill({
    id: 'toan_iq_cd11_lt_d3',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 11 – Một số dạng thường gặp, Dạng 3 (tr. 7)',
    difficulty: 'co_ban',
    prompt:
      'Dạng 3: Hai số có tích bằng 36. Nếu giữ nguyên thừa số thứ nhất và thêm vào thừa số thứ hai 5 đơn vị thì được tích mới bằng 56. Tìm thừa số thứ nhất.',
    expression: 'Thừa số thứ nhất = (56 − 36) : 5',
    steps: [
      {
        label: 'Thừa số thứ nhất là',
        placeholder: 'Nhập số',
        displayAnswer: '4',
        acceptedAnswers: iqIntAccepted(4),
      },
    ],
    hints: {
      step1: 'Tìm phần tích tăng thêm: 56 − 36 = 20.',
      step2: 'Tích tăng thêm chính bằng 5 lần thừa số thứ nhất.',
      step3: 'Thừa số thứ nhất là: 20 : 5 = 4.',
    },
    rubricGuide:
      'Tích hai số lúc đầu tăng thêm là: 56 − 36 = 20.\nThừa số thứ nhất là: 20 : 5 = 4.\nĐáp số: 4.',
  }),

  iqFill({
    id: 'toan_iq_cd11_lt_d4',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 11 – Một số dạng thường gặp, Dạng 4 (tr. 8)',
    difficulty: 'co_ban',
    prompt: 'Dạng 4: Cho tích 32 × Y. Nếu tăng Y lên 3 đơn vị thì tích tăng bao nhiêu?',
    expression: 'Tích tăng thêm = 32 × 3',
    steps: [
      {
        label: 'Tích tăng thêm số đơn vị là',
        placeholder: 'Nhập số',
        displayAnswer: '96',
        acceptedAnswers: iqIntAccepted(96, 'đơn vị'),
      },
    ],
    hints: {
      step1: 'Tăng thừa số thứ hai thêm 3 đơn vị thì tích tăng thêm 3 lần thừa số thứ nhất.',
      step2: 'Tính 32 × 3.',
      step3: 'Đáp số: 96.',
    },
    rubricGuide: 'Nếu tăng Y lên 3 đơn vị thì tích tăng là: 32 × 3 = 96.\nĐáp số: 96.',
  }),

  iqFill({
    id: 'toan_iq_cd11_lt_d5',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 11 – Một số dạng thường gặp, Dạng 5 (tr. 8)',
    difficulty: 'co_ban',
    prompt: 'Dạng 5: Cho tích 68 × 6, nếu giảm thừa số thứ hai đi 4 đơn vị thì tích giảm đi bao nhiêu đơn vị?',
    expression: 'Tích giảm đi = 68 × 4',
    steps: [
      {
        label: 'Tích giảm đi số đơn vị là',
        placeholder: 'Nhập số',
        displayAnswer: '272',
        acceptedAnswers: iqIntAccepted(272, 'đơn vị'),
      },
    ],
    hints: {
      step1: 'Giảm thừa số thứ hai đi 4 đơn vị thì tích giảm đi 4 lần thừa số thứ nhất.',
      step2: 'Tính 68 × 4.',
      step3: 'Đáp số: 272.',
    },
    rubricGuide: 'Nếu giảm thừa số thứ hai đi 4 đơn vị thì tích giảm đi là: 68 × 4 = 272.\nĐáp số: 272.',
  }),

  iqFill({
    id: 'toan_iq_cd11_lt_d6',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 11 – Một số dạng thường gặp, Dạng 6 (tr. 8)',
    difficulty: 'van_dung',
    prompt:
      'Dạng 6: Một phép nhân có thừa số thứ nhất bằng 6, nếu tăng thừa số thứ nhất 4 đơn vị thì tích tăng 36 đơn vị. Hỏi khi chưa tăng, tích của phép nhân bằng bao nhiêu?',
    expression: 'Thừa số thứ hai = 36 : 4;  Tích ban đầu = 6 × Thừa số thứ hai',
    steps: [
      {
        label: 'Tích ban đầu của phép nhân là',
        placeholder: 'Nhập số',
        displayAnswer: '54',
        acceptedAnswers: iqIntAccepted(54),
      },
    ],
    hints: {
      step1: 'Tăng thừa số thứ nhất 4 đơn vị làm tích tăng 36 ⇒ thừa số thứ hai là 36 : 4 = 9.',
      step2: 'Tích ban đầu là 6 × 9.',
      step3: 'Đáp số: 54.',
    },
    rubricGuide:
      'Thừa số thứ hai là: 36 : 4 = 9.\nKhi chưa tăng, tích của phép nhân là: 9 × 6 = 54.\nĐáp số: 54.',
  }),

  iqFill({
    id: 'toan_iq_cd11_lt_d7',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 11 – Một số dạng thường gặp, Dạng 7 (tr. 8–9)',
    difficulty: 'co_ban',
    prompt:
      'Dạng 7: Tích hai số là 84, nếu gấp thừa số thứ nhất lên 2 lần và gấp thừa số thứ hai lên 6 lần thì tích mới bằng bao nhiêu?',
    expression: 'Tích mới = 84 × 2 × 6',
    steps: [
      {
        label: 'Tích mới là',
        placeholder: 'Nhập số',
        displayAnswer: '1008',
        acceptedAnswers: iqIntAccepted(1008),
      },
    ],
    hints: {
      step1: 'Gấp mỗi thừa số lên bao nhiêu lần thì tích cũng gấp lên bấy nhiêu lần.',
      step2: 'Tính 84 × 2 × 6 = 84 × 12.',
      step3: 'Đáp số: 1008.',
    },
    rubricGuide:
      'Nếu gấp thừa số thứ nhất lên 2 lần và gấp thừa số thứ hai lên 6 lần thì tích mới là: 84 × 2 × 6 = 1008.\nĐáp số: 1008.',
  }),

  iqFill({
    id: 'toan_iq_cd11_lt_d8',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 11 – Một số dạng thường gặp, Dạng 8 (tr. 9)',
    difficulty: 'van_dung',
    prompt:
      'Dạng 8: Thương hai số là 108, nếu giảm số bị chia 9 lần và giảm số chia 6 lần thì thương mới là bao nhiêu?',
    expression: 'Thương mới = 108 : 9 × 6',
    steps: [
      {
        label: 'Thương mới là',
        placeholder: 'Nhập số',
        displayAnswer: '72',
        acceptedAnswers: iqIntAccepted(72),
      },
    ],
    hints: {
      step1: 'Giảm số bị chia 9 lần thì thương giảm 9 lần; giảm số chia 6 lần thì thương tăng 6 lần.',
      step2: 'Tính 108 : 9 × 6 = 12 × 6.',
      step3: 'Đáp số: 72.',
    },
    rubricGuide:
      'Nếu giảm số bị chia 9 lần và giảm số chia 6 lần thì thương mới là: 108 : 9 × 6 = 72.\nĐáp số: 72.',
  }),

  iqFill({
    id: 'toan_iq_cd11_lt_d9',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 11 – Một số dạng thường gặp, Dạng 9 (tr. 9–10)',
    difficulty: 'co_ban',
    prompt:
      'Dạng 9: Một phép chia hết có số chia là 7, nếu ta thêm 4221 đơn vị vào số bị chia thì thương sẽ tăng bao nhiêu đơn vị?',
    expression: 'Thương tăng thêm = 4221 : 7',
    steps: [
      {
        label: 'Thương tăng thêm (đơn vị)',
        placeholder: 'Nhập số',
        displayAnswer: '603',
        acceptedAnswers: iqIntAccepted(603, 'đơn vị'),
      },
    ],
    hints: {
      step1: 'Thương tăng thêm = Số đơn vị thêm vào số bị chia : Số chia.',
      step2: 'Tính 4221 : 7.',
      step3: 'Đáp số: 603.',
    },
    rubricGuide: 'Nếu ta thêm 4221 đơn vị vào số bị chia thì thương sẽ tăng: 4221 : 7 = 603 (đơn vị).\nĐáp số: 603.',
  }),

  iqFill({
    id: 'toan_iq_cd11_lt_d10',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 11 – Một số dạng thường gặp, Dạng 10 (tr. 10)',
    difficulty: 'van_dung',
    prompt:
      'Dạng 10: Một phép chia có số chia là 7, số dư là 4. Để phép chia đó là phép chia hết và thương tăng thêm 3 đơn vị cần thêm vào số bị chia bao nhiêu đơn vị?',
    expression: 'Số đơn vị cần thêm = 7 × 3 − 4',
    steps: [
      {
        label: 'Cần thêm vào số bị chia (đơn vị)',
        placeholder: 'Nhập số',
        displayAnswer: '17',
        acceptedAnswers: iqIntAccepted(17, 'đơn vị'),
      },
    ],
    hints: {
      step1: 'Áp dụng công thức: Số chia × số đơn vị thương tăng thêm − số dư.',
      step2: 'Tính 7 × 3 − 4.',
      step3: 'Đáp số: 17.',
    },
    rubricGuide:
      'Để phép chia đó là phép chia hết và thương tăng thêm 3 đơn vị cần thêm vào số bị chia là: 7 × 3 − 4 = 17 (đơn vị).\nĐáp số: 17.',
  }),

  iqFill({
    id: 'toan_iq_cd11_lt_d11',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 11 – Một số dạng thường gặp, Dạng 11 (tr. 10)',
    difficulty: 'van_dung',
    prompt:
      'Dạng 11: Một phép chia hết có thương là 9, nếu giữ nguyên số chia và tăng số bị chia lên 8 đơn vị thì thương mới là 10 và số dư là 3. Tìm số chia và số bị chia ban đầu.',
    expression: 'Thêm 8 vào số bị chia ⇒ thương tăng 1 và dư 3 ⇒ 1 lần số chia + 3 = 8',
    steps: [
      {
        label: 'Số chia là',
        placeholder: 'Nhập số',
        displayAnswer: '5',
        acceptedAnswers: iqIntAccepted(5),
      },
      {
        label: 'Số bị chia ban đầu là',
        placeholder: 'Nhập số',
        displayAnswer: '45',
        acceptedAnswers: iqIntAccepted(45),
      },
    ],
    hints: {
      step1: 'Tăng số bị chia 8 đơn vị làm thương tăng 10 − 9 = 1 đơn vị và dư 3 nên số chia là (8 − 3) : 1 = 5.',
      step2: 'Số bị chia ban đầu là 9 × 5.',
      step3: 'Số chia: 5; số bị chia: 45.',
    },
    rubricGuide:
      'Nếu tăng số bị chia lên 8 đơn vị thì thương tăng thêm 10 − 9 = 1 đơn vị và số dư là 3 nên số chia là: (8 − 3) : 1 = 5.\nSố bị chia là: 9 × 5 = 45.\nĐáp số: Số chia 5; số bị chia 45.',
  }),

  iqFill({
    id: 'toan_iq_cd11_lt_d12',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 11 – Một số dạng thường gặp, Dạng 12 (tr. 10–11)',
    difficulty: 'van_dung',
    prompt:
      'Dạng 12: Một phép chia có số chia bằng 5, số dư bằng 1. Hỏi cần thêm vào số bị chia bao nhiêu đơn vị để phép chia là phép chia hết và thương tăng 2 đơn vị?',
    expression: 'Số đơn vị cần thêm = 5 × 2 − 1',
    steps: [
      {
        label: 'Số đơn vị cần thêm vào số bị chia là',
        placeholder: 'Nhập số',
        displayAnswer: '9',
        acceptedAnswers: iqIntAccepted(9, 'đơn vị'),
      },
    ],
    hints: {
      step1: 'Lấy số chia nhân với số đơn vị thương tăng thêm rồi trừ đi số dư.',
      step2: 'Tính 5 × 2 − 1.',
      step3: 'Đáp số: 9 đơn vị.',
    },
    rubricGuide:
      'Để phép chia là phép chia hết và thương tăng thêm 2 đơn vị thì phải thêm vào số bị chia là: 5 × 2 − 1 = 9 (đơn vị).\nĐáp số: 9 đơn vị.',
  }),

  iqFill({
    id: 'toan_iq_cd11_lt_d13',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 11 – Một số dạng thường gặp, Dạng 13 (tr. 11)',
    difficulty: 'co_ban',
    prompt:
      'Dạng 13: Khi thực hiện một phép nhân, lẽ ra phải nhân số 2090 với 8 bạn An đã sơ ý viết nhầm số 2090 thành số 2009. Hỏi tích giảm đi bao nhiêu đơn vị?',
    expression: 'Tích giảm đi = (2090 − 2009) × 8',
    steps: [
      {
        label: 'Tích giảm đi (đơn vị)',
        placeholder: 'Nhập số',
        displayAnswer: '648',
        acceptedAnswers: iqIntAccepted(648, 'đơn vị'),
      },
    ],
    hints: {
      step1: 'Tìm hiệu giữa thừa số đúng và thừa số viết nhầm: 2090 − 2009 = 81.',
      step2: 'Nhân hiệu đó với 8: 81 × 8.',
      step3: 'Đáp số: 648.',
    },
    rubricGuide:
      'Cách 1: Tích đúng: 2090 × 8 = 16 720; Tích sai: 2009 × 8 = 16 072 ⇒ Tích giảm: 16 720 − 16 072 = 648.\nCách 2: Thừa số giảm: 2090 − 2009 = 81 ⇒ Tích giảm: 81 × 8 = 648.\nĐáp số: 648.',
  }),

  iqFill({
    id: 'toan_iq_cd11_lt_d14',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 11 – Một số dạng thường gặp, Dạng 14 (tr. 11)',
    difficulty: 'co_ban',
    prompt:
      'Dạng 14: Khi thực hiện một phép nhân, lẽ ra phải nhân số 1989 với 8 bạn An đã sơ ý viết nhầm số 1989 thành số 1998. Hỏi tích tăng thêm bao nhiêu đơn vị?',
    expression: 'Tích tăng thêm = (1998 − 1989) × 8',
    steps: [
      {
        label: 'Tích tăng thêm (đơn vị)',
        placeholder: 'Nhập số',
        displayAnswer: '72',
        acceptedAnswers: iqIntAccepted(72, 'đơn vị'),
      },
    ],
    hints: {
      step1: 'Thừa số viết sai lớn hơn thừa số đúng: 1998 − 1989 = 9.',
      step2: 'Tích tăng thêm là 9 × 8.',
      step3: 'Đáp số: 72.',
    },
    rubricGuide:
      'Thừa số viết sai lớn hơn thừa số đúng: 1998 − 1989 = 9.\nTích tăng thêm là: 9 × 8 = 72 (hoặc 1998 × 8 − 1989 × 8 = 15 984 − 15 912 = 72).\nĐáp số: 72.',
  }),

  iqFill({
    id: 'toan_iq_cd11_lt_d15',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 11 – Một số dạng thường gặp, Dạng 15 (tr. 12)',
    difficulty: 'van_dung',
    prompt:
      'Dạng 15 (Đặt tích riêng thẳng cột): Khi nhân một số với 235 bạn Bắc đã sơ ý đặt các tích riêng thẳng cột như trong phép cộng nên tìm ra kết quả là 2350. Hãy tìm tích đúng của phép nhân đó giúp Bắc.',
    expression: 'Đặt thẳng cột ⇒ nhân với (2 + 3 + 5) = 10',
    steps: [
      {
        label: 'Tích đúng của phép nhân là',
        placeholder: 'Nhập số',
        displayAnswer: '55225',
        acceptedAnswers: iqIntAccepted(55225),
      },
    ],
    hints: {
      step1: 'Đặt các tích riêng thẳng cột tức là đã nhân số đó với tổng các chữ số: 2 + 3 + 5 = 10.',
      step2: 'Thừa số còn lại là: 2350 : 10 = 235.',
      step3: 'Tích đúng là: 235 × 235 = 55 225.',
    },
    rubricGuide:
      'Khi đặt tích riêng thẳng cột thì phép nhân với 235 thành nhân với: 2 + 3 + 5 = 10.\nThừa số còn lại là: 2350 : 10 = 235.\nTích đúng là: 235 × 235 = 55 225.\nĐáp số: 55 225.',
  }),
];
