import { Question } from '../../types/curriculum';
import {
  intAccepted,
  tdhFill,
  tdhMatch,
  tdhMc,
  tdhTf,
  tdhWordProblem,
} from './toanBoiDuongHelpers';

/**
 * Ngân hàng câu hỏi Bồi dưỡng Toán 4 (Trần Diên Hiển) — Phần 2: Tuần 10 đến Tuần 18.
 * Phân bổ 100% vào các chuyên đề / bài học Toán lớp 4 hiện có, đồng bộ định dạng Toán học và hình vẽ SVG.
 */
export const TOAN_BOI_DUONG_PART2_QUESTIONS: Question[] = [
  // ===========================================================================
  // TUẦN 10
  // ===========================================================================
  tdhFill({
    id: 'toan_tdh_w10_p1_b1_2_3_4_5_6',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b38',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 10) Tính tổng, hiệu và tích với số có một chữ số từ các số tự nhiên nhiều chữ số:',
    points: 3,
    steps: [
      {
        label: 'a) Tổng của số lớn nhất và số bé nhất trong {434 105; 434 205; 435 105; 435 250}:',
        accepted: intAccepted(869355),
        display: '869 355',
      },
      {
        label: 'b) Hiệu của số tròn chục lớn nhất có 6 chữ số khác nhau có hàng nghìn là 5 và số nhỏ nhất có 6 chữ số khác nhau:',
        accepted: intAccepted(883415),
        display: '883 415',
      },
      {
        label: 'c) Hiệu của số có 6 chữ số giống nhau có hàng chục là 3 và số lớn nhất có 6 chữ số có hàng trăm nghìn là 2:',
        accepted: intAccepted(33334),
        display: '33 334',
      },
      {
        label: 'd) Tích của số liền sau số nhỏ nhất có 6 chữ số khác nhau với 7:',
        accepted: intAccepted(716422),
        display: '716 422',
      },
      {
        label: 'e) Tích của số nhỏ nhất có 6 chữ số khác nhau có hàng trăm nghìn là 2 với 4:',
        accepted: intAccepted(805380),
        display: '805 380',
      },
      {
        label: 'f) Tích của số lớn nhất có 6 chữ số khác nhau có hàng trăm nghìn là 1 với 8:',
        accepted: intAccepted(1590120),
        display: '1 590 120',
      },
    ],
    hints: [
      'a) 435 250 + 434 105 = 869 355. b) 985 760 − 102 345 = 883 415.',
      'c) 333 333 − 299 999 = 33 334. d) 102 346 × 7 = 716 422.',
      'e) 201 345 × 4 = 805 380. f) 198 765 × 8 = 1 590 120.',
    ],
    rubricGuide: 'a) 869 355; b) 883 415; c) 33 334; d) 716 422; e) 805 380; f) 1 590 120.',
  }),

  tdhFill({
    id: 'toan_tdh_w10_p1_b1bc',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b38',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 10 · Bài 1b, 1c) Đặt tính rồi tính hiệu và tích sau:',
    points: 1,
    steps: [
      {
        label: 'a) 475 010 − 375 001 =',
        accepted: intAccepted(100009),
        display: '100 009',
      },
      {
        label: 'b) 103 581 × 6 =',
        accepted: intAccepted(621486),
        display: '621 486',
      },
    ],
    hints: [
      'Đặt tính thẳng cột theo từng hàng từ hàng đơn vị đến hàng trăm nghìn.',
      '475 010 − 375 001 = 100 009.',
      '103 581 × 6 = 621 486.',
    ],
    rubricGuide: 'a) 100 009; b) 621 486.',
  }),

  tdhFill({
    id: 'toan_tdh_w10_p1_b7',
    topicId: 'toan_sgk_cd7',
    lessonId: 'toan_sgk_b37',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 10) Quan sát quy luật của ba bảng số 2 × 2 ở hàng trên và điền số thích hợp vào ô trống góc dưới bên trái ở bảng dưới:',
    image: 'tdh_w10_bang_so_2x2.svg',
    imageCaption: 'Ba bảng số 2 × 2 mẫu và bảng cần điền (Tuần 10)',
    points: 1,
    steps: [
      { label: 'Số thích hợp điền vào ô trống là:', accepted: intAccepted(10), display: '10' },
    ],
    hints: [
      'So sánh tích hai đường chéo trong từng bảng: 12 × 3 = 2 × 18 (= 36); 18 × 4 = 3 × 24 (= 72); 8 × 5 = 2 × 20 (= 40).',
      'Ô góc dưới bên trái = (ô trên trái × ô dưới phải) : ô trên phải.',
      '(14 × 5) : 7 = 70 : 7 = 10.',
    ],
    rubricGuide: 'Đáp số: 10.',
  }),

  tdhFill({
    id: 'toan_tdh_w10_p2_b1_2_3_4_5',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b46',
    difficulty: 'van_dung',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 10) Giải các bài toán tự luận về trung bình cộng và nhiều bước tính:',
    points: 2.5,
    steps: [
      {
        label: 'a) Đội vận tải dùng 4 xe mỗi xe chở 5 tấn và 2 xe mỗi xe chở 8 tấn. Trung bình mỗi xe chở mấy tấn?',
        accepted: intAccepted(6),
        display: '6 tấn',
      },
      {
        label: 'b) Tháng đầu trồng 12 540 cây, tháng hai trồng 34 570 cây, giao đội bạn chăm sóc 9550 cây. Đội còn phải chăm sóc bao nhiêu cây?',
        accepted: intAccepted(37560),
        display: '37 560 cây',
      },
      {
        label: 'c) Vận chuyển trong 5 ngày, trung bình mỗi ngày 3280 tấn, chia đều vào 4 kho. Mỗi kho chứa bao nhiêu tấn?',
        accepted: intAccepted(4100),
        display: '4100 tấn',
      },
      {
        label: 'd) TBC ba số là 125; TBC hai số đầu là 134, số thứ nhất hơn số thứ hai 32. Tìm ba số đó (cách nhau bởi dấu phẩy):',
        placeholder: 'Ví dụ: 150, 118, 107',
        accepted: ['150, 118, 107', '150,118,107', '150; 118; 107'],
        display: '150; 118; 107',
      },
      {
        label: 'e) Nhập 472 lít nước mắm, bán 312 lít, còn lại chia đều vào 8 can. Mỗi can đựng bao nhiêu lít?',
        accepted: intAccepted(20),
        display: '20 lít',
      },
    ],
    hints: [
      'a) (4 × 5 + 2 × 8) : (4 + 2) = 36 : 6 = 6 tấn. b) 12 540 + 34 570 − 9550 = 37 560 cây.',
      'c) 3280 × 5 : 4 = 4100 tấn. e) (472 − 312) : 8 = 20 lít.',
      'd) Tổng 3 số = 375; tổng 2 số đầu = 268 → số thứ ba = 107; số thứ nhất = (268 + 32) : 2 = 150; số thứ hai = 118.',
    ],
    rubricGuide: 'a) 6; b) 37 560; c) 4100; d) 150, 118, 107; e) 20.',
  }),

  tdhFill({
    id: 'toan_tdh_w10_p2_b6_7_8_9',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b68',
    difficulty: 'nang_cao',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 10) Tìm kết quả ĐÚNG trong các bài toán học sinh chép nhầm dấu phép tính:',
    points: 2,
    steps: [
      {
        label: 'a) Cộng số nhỏ nhất có 6 chữ số khác nhau có hàng trăm nghìn là 8 (801 234) với x nhưng nhầm + thành − nên được 333 333. Tổng đúng là:',
        accepted: intAccepted(1269135),
        display: '1 269 135',
      },
      {
        label: 'b) Trừ x cho 102 345 nhưng nhầm − thành + nên được 701 234. Hiệu đúng là:',
        accepted: intAccepted(496544),
        display: '496 544',
      },
      {
        label: 'c) Nhân x với 5 nhưng nhầm × thành : nên được số nhỏ nhất có 5 chữ số khác nhau có hàng chục nghìn là 2 (20 134). Tích đúng là:',
        accepted: intAccepted(503350),
        display: '503 350',
      },
      {
        label: 'd) Chia x cho 4 nhưng nhầm : thành × nên được số lớn nhất có 6 chữ số khác nhau có hàng trăm nghìn là 5 (598 764). Tìm số bị chia x:',
        accepted: intAccepted(149691),
        display: '149 691',
      },
    ],
    hints: [
      'a) x = 801 234 − 333 333 = 467 901 → tổng đúng = 801 234 + 467 901 = 1 269 135.',
      'b) x = 701 234 − 102 345 = 598 889 → hiệu đúng = 598 889 − 102 345 = 496 544.',
      'c) x = 20 134 × 5 = 100 670 → tích đúng = 100 670 × 5 = 503 350. d) x = 598 764 : 4 = 149 691.',
    ],
    rubricGuide: 'a) 1 269 135; b) 496 544; c) 503 350; d) 149 691.',
  }),

  // ===========================================================================
  // TUẦN 11
  // ===========================================================================
  tdhFill({
    id: 'toan_tdh_w11_p1_b1_2',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b38',
    difficulty: 'van_dung',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 11) Tính giá trị biểu thức và khôi phục phép tính có dấu ★:',
    points: 3,
    steps: [
      { label: 'a) (212 105 + 108 937) × 3 =', accepted: intAccepted(963126), display: '963 126' },
      { label: 'b) 672 029 − 103 005 × 4 =', accepted: intAccepted(260009), display: '260 009' },
      { label: 'c) 519 613 + 6 × 29 679 =', accepted: intAccepted(697687), display: '697 687' },
      { label: 'd) 24 168 × (675 012 − 675 004) =', accepted: intAccepted(193344), display: '193 344' },
      {
        label: 'e) Khôi phục phép cộng: 8★6★48 + 45 76★ = 902 6★3. Nhập tổng đúng:',
        accepted: intAccepted(902613),
        display: '902 613',
      },
      {
        label: 'f) Khôi phục phép nhân: 2★3★★6 × 4 = ★9★82★. Nhập tích đúng:',
        accepted: intAccepted(893824),
        display: '893 824',
      },
    ],
    hints: [
      'a) 321 042 × 3 = 963 126; b) 672 029 − 412 020 = 260 009.',
      'c) 519 613 + 178 074 = 697 687; d) 24 168 × 8 = 193 344.',
      'e) 856 848 + 45 765 = 902 613; f) 223 456 × 4 = 893 824.',
    ],
    rubricGuide: 'a) 963 126; b) 260 009; c) 697 687; d) 193 344; e) 902 613; f) 893 824.',
  }),

  tdhFill({
    id: 'toan_tdh_w11_p1_b2bd',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b38',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 11 · Bài 2b, 2d) Khôi phục phép trừ và phép nhân có chữ số bị ẩn bởi dấu ★:',
    points: 1.5,
    steps: [
      {
        label: 'a) Khôi phục phép trừ: ★★2 04★ − 3★ 5★9 = 62 ★78. Nhập hiệu đúng của phép trừ:',
        accepted: intAccepted(62478),
        display: '62 478',
      },
      {
        label: 'b) Khôi phục phép nhân: ★0★ 21★ × 7 = 7★7 ★★1. Nhập tích đúng của phép nhân:',
        accepted: intAccepted(757491),
        display: '757 491',
      },
    ],
    hints: [
      'Xét từ hàng đơn vị lên hàng cao nhất để tìm lần lượt từng dấu ★.',
      'a) 102 047 − 39 569 = 62 478.',
      'b) 108 213 × 7 = 757 491.',
    ],
    rubricGuide: 'a) 62 478 (102 047 − 39 569); b) 757 491 (108 213 × 7).',
  }),

  tdhFill({
    id: 'toan_tdh_w11_p1_b3_4',
    topicId: 'toan_sgk_cd4',
    lessonId: 'toan_sgk_b21',
    difficulty: 'co_ban',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 11) Đổi và so sánh các đơn vị đo diện tích (m², dm², cm²):',
    points: 3,
    steps: [
      { label: 'a) 5 m² 3 dm² 25 cm² = … cm²:', accepted: intAccepted(50325), display: '50 325 cm²' },
      { label: 'b) 404 dm² = 4 m² … cm²:', accepted: intAccepted(400), display: '400 cm²' },
      { label: 'c) 10 400 cm² = 1 m² … dm²:', accepted: intAccepted(4), display: '4 dm²' },
      { label: 'd) 12 m² 500 cm² = … dm²:', accepted: intAccepted(1205), display: '1205 dm²' },
      {
        label: 'e) Điền dấu (>, <, =): 475 dm² 5 cm²  □  4 m² 755 cm²',
        placeholder: '>, < hoặc =',
        accepted: ['>'],
        display: '>',
      },
      {
        label: 'f) Điền dấu (>, <, =): 15 m² 15 cm²  □  1515 cm²',
        placeholder: '>, < hoặc =',
        accepted: ['>'],
        display: '>',
      },
      {
        label: 'g) Điền dấu (>, <, =): 4 m² 6 dm²  □  40 600 cm²',
        placeholder: '>, < hoặc =',
        accepted: ['='],
        display: '=',
      },
    ],
    hints: [
      '1 m² = 100 dm² = 10 000 cm²; 1 dm² = 100 cm².',
      'a) 50 000 + 300 + 25 = 50 325 cm²; c) 10 400 cm² = 10 000 cm² + 400 cm² = 1 m² 4 dm².',
      'e) 47 505 cm² > 40 755 cm²; f) 150 015 cm² > 1515 cm²; g) 4 m² 6 dm² = 40 600 cm².',
    ],
    rubricGuide: 'a) 50 325; b) 400; c) 4; d) 1205; e) >; f) >; g) =.',
  }),

  tdhFill({
    id: 'toan_tdh_w11_p1_b5_6_7_8',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b4',
    difficulty: 'van_dung',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 11) Tính giá trị biểu thức chứa chữ và tìm phép nhân, phép chia:',
    points: 3,
    steps: [
      {
        label: 'a) a − b − c : 3 với a = 24 368, b = 9785, c = 4272:',
        accepted: intAccepted(13159),
        display: '13 159',
      },
      {
        label: 'b) a + b − 78 544 : c với a = 84 032, b = 32 608, c = 8:',
        accepted: intAccepted(106822),
        display: '106 822',
      },
      {
        label: 'c) 907 402 − a × b với a = 102 365, b = 7:',
        accepted: intAccepted(190847),
        display: '190 847',
      },
      {
        label: 'd) 7 × (b − c) với b = 120 128, c = 18 543:',
        accepted: intAccepted(711095),
        display: '711 095',
      },
      {
        label: 'e) Trong phép chia, số bị chia gấp 8 lần thương và gấp 3456 lần số chia. Tìm số bị chia:',
        accepted: intAccepted(27648),
        display: '27 648',
      },
      {
        label: 'f) Trong phép nhân, tích gấp 7 lần thừa số thứ nhất và thừa số thứ hai kém thừa số thứ nhất 106 536. Tìm tích:',
        accepted: intAccepted(745801),
        display: '745 801',
      },
    ],
    hints: [
      'a) 24 368 − 9785 − 1424 = 13 159; b) 116 640 − 9818 = 106 822.',
      'e) Số chia = 8, thương = 3456 → số bị chia = 3456 × 8 = 27 648.',
      'f) Thừa số thứ hai = 7 → thừa số thứ nhất = 106 536 + 7 = 106 543 → tích = 745 801.',
    ],
    rubricGuide: 'a) 13 159; b) 106 822; c) 190 847; d) 711 095; e) 27 648; f) 745 801.',
  }),

  tdhFill({
    id: 'toan_tdh_w11_p1_b6bd',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b4',
    difficulty: 'co_ban',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 11 · Bài 6b, 6d) Tính giá trị của hai biểu thức chứa hai chữ:',
    points: 1,
    steps: [
      {
        label: 'a) 168 784 × (a : b) với a = 36, b = 9:',
        accepted: intAccepted(675136),
        display: '675 136',
      },
      {
        label: 'b) a − 24 784 × b với a = 724 008, b = 8:',
        accepted: intAccepted(525736),
        display: '525 736',
      },
    ],
    hints: [
      'Thay giá trị của a và b vào biểu thức rồi tính theo thứ tự ngoặc / nhân chia trước.',
      'a) 168 784 × (36 : 9) = 168 784 × 4 = 675 136.',
      'b) 724 008 − 24 784 × 8 = 724 008 − 198 272 = 525 736.',
    ],
    rubricGuide: 'a) 675 136; b) 525 736.',
  }),

  tdhFill({
    id: 'toan_tdh_w11_p1_b9',
    topicId: 'toan_sgk_cd7',
    lessonId: 'toan_sgk_b37',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 11) Điền các số 4, 5 hoặc 11 vào bảng vuông 3 × 3 dưới đây sao cho tổng các số ở mỗi hàng ngang và mỗi cột dọc đều bằng nhau (bằng 20):',
    image: 'tdh_w11_ma_phuong_3x3.svg',
    imageCaption: 'Bảng vuông 3 × 3 cần điền các số 4, 5, 11 (Tuần 11)',
    points: 1.5,
    steps: [
      { label: 'Hàng 1 gồm ba số (từ trái sang phải, cách nhau bởi dấu phẩy):', placeholder: 'Ví dụ: 4, 11, 5', accepted: ['4, 11, 5', '4,11,5', '5, 11, 4', '5,11,4'], display: '4, 11, 5' },
      { label: 'Hàng 2 (ứng với hàng 1 là 4, 11, 5) có số ở chính giữa là:', accepted: intAccepted(4), display: '4 (hàng 2: 5, 4, 11)' },
      { label: 'Hàng 3 (ứng với hàng 1 là 4, 11, 5) gồm ba số (cách nhau bởi dấu phẩy):', placeholder: 'Ví dụ: 11, 5, 4', accepted: ['11, 5, 4', '11,5,4'], display: '11, 5, 4' },
    ],
    hints: [
      'Mỗi hàng, mỗi cột chứa đúng một lần mỗi số 4, 5, 11 để tổng luôn bằng 4 + 5 + 11 = 20.',
      'Ô (hàng 1, cột 2) = 11 và ô (hàng 3, cột 1) = 11 nên ô (hàng 2, cột 3) bắt buộc là 11.',
      'Hàng 1: 4, 11, 5; Hàng 2: 5, 4, 11; Hàng 3: 11, 5, 4.',
    ],
    rubricGuide: 'Bảng hoàn chỉnh: (4, 11, 5) / (5, 4, 11) / (11, 5, 4).',
  }),

  tdhFill({
    id: 'toan_tdh_w11_p2_b1_2_3_4_5_6_7_8',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b40',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 11) Tính thuận tiện bằng tính chất giao hoán – kết hợp và giải các bài toán tự luận Tuần 11:',
    points: 3,
    steps: [
      { label: 'a) Tính nhanh: 6 × 125 × 275 × 4 =', accepted: intAccepted(825000), display: '825 000' },
      { label: 'b) Hai biển hình chữ nhật (9 m × 4 m) và hình vuông có cùng diện tích. Cần bao nhiêu mét nhôm viền cả hai biển?', accepted: intAccepted(50), display: '50 m' },
      { label: 'c) Lát sân dùng 700 viên gạch vuông cạnh 50 cm. Diện tích sân là bao nhiêu m²?', accepted: intAccepted(175), display: '175 m²' },
      { label: 'd) 4 khối, mỗi khối 8 hàng, mỗi hàng 24 học sinh. Tổng số học sinh diễu hành là:', accepted: intAccepted(768), display: '768 học sinh' },
      { label: 'e) Thửa 1 rộng 1775 m², thửa 2 gấp 3 lần thửa 1, mỗi m² thu 1 kg thóc. Cả hai thửa thu được bao nhiêu tạ thóc?', accepted: intAccepted(71), display: '71 tạ' },
      { label: 'f) Chở 548 tấn xi măng + 756 tấn VLXD, mỗi xe 8 tấn cần mấy chuyến?', accepted: intAccepted(163), display: '163 chuyến' },
    ],
    hints: [
      'a) (125 × 4 × 2) × (275 × 3) = 1000 × 825 = 825 000.',
      'b) Diện tích 36 m² → cạnh HV = 6 m → tổng chu vi = (9 + 4) × 2 + 6 × 4 = 26 + 24 = 50 m. c) 700 × 2500 cm² = 1 750 000 cm² = 175 m².',
      'e) 1775 × 4 = 7100 kg = 71 tạ. f) (548 + 756) : 8 = 1304 : 8 = 163 chuyến.',
    ],
    rubricGuide: 'a) 825 000; b) 50 m; c) 175 m²; d) 768; e) 71 tạ; f) 163 chuyến.',
  }),

  tdhFill({
    id: 'toan_tdh_w11_p2_b1b_7',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b40',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 11 · Tự luận Bài 1b, Bài 7) Tính nhanh và giải bài toán chia hàng cho ba công trình:',
    points: 1.5,
    steps: [
      {
        label: 'a) Tính nhanh: 625 × 150 × 4 × 4 =',
        accepted: intAccepted(1500000),
        display: '1 500 000',
      },
      {
        label: 'b) Ba công trình nhận tổng cộng 467 tấn xi măng; công trình I nhận ít hơn công trình II là 23 tấn và nhiều hơn công trình III là 12 tấn. Nhập số tấn của ba công trình I, II, III (cách nhau bởi dấu phẩy):',
        placeholder: 'Ví dụ: 152, 175, 140',
        accepted: ['152, 175, 140', '152,175,140', '152; 175; 140'],
        display: '152; 175; 140',
      },
    ],
    hints: [
      'a) (625 × 4 × 4) × 150 = 10 000 × 150 = 1 500 000.',
      'b) 3 lần số tấn của công trình I bằng 467 − 23 + 12 = 456 tấn → công trình I nhận 456 : 3 = 152 tấn.',
      'Công trình II nhận 152 + 23 = 175 tấn; công trình III nhận 152 − 12 = 140 tấn.',
    ],
    rubricGuide: 'a) 1 500 000; b) 152 tấn, 175 tấn, 140 tấn.',
  }),

  tdhMc({
    id: 'toan_tdh_w11_p2_b8',
    topicId: 'toan_sgk_cd7',
    lessonId: 'toan_sgk_b37',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 11 · Tự luận Bài 8) Có 8 cây cau, làm thế nào để trồng thành 6 hàng mà mỗi hàng có đúng 3 cây?',
    options: [
      'Xếp 8 cây nằm trên một đường tròn bất kì',
      'Xếp lưới 3 × 3 gồm 9 vị trí rồi bỏ đi 1 đỉnh góc (còn 8 cây nằm trên 2 hàng ngang, 2 hàng dọc và 2 đường chéo hoặc 4 cạnh + 2 đường chéo chữ X có tâm)',
      'Xếp 2 hàng song song mỗi hàng 4 cây',
      'Xếp thành hai hình vuông rời nhau mỗi hình 4 cây',
    ],
    correct: 'b',
    explanation:
      'Trên lưới 3 × 3 gồm 9 vị trí (tạo 3 ngang + 3 dọc + 2 chéo = 8 hàng 3 cây), nếu bỏ bớt 1 vị trí ở trung điểm cạnh (hoặc 1 vị trí góc ngoài sao cho mất đúng 2 hàng không đi qua đó: ví dụ bỏ ô chính giữa một cạnh mất 1 hàng ngang + 1 hàng dọc, còn lại đúng 2 ngang + 2 dọc + 2 chéo = 6 hàng mỗi hàng 3 cây!).',
    hints: [
      'Một lưới 3 × 3 gồm 9 vị trí có 3 hàng ngang, 3 hàng dọc và 2 đường chéo (tổng 8 hàng).',
      'Bỏ đi 1 điểm ở trung điểm một cạnh của hình vuông 3 × 3 thì điểm đó chỉ thuộc 1 hàng ngang và 1 hàng dọc.',
      'Khi đó còn 8 cây tạo thành 8 − 2 = 6 hàng, mỗi hàng đều có đúng 3 cây.',
    ],
    rubricGuide: 'Chọn B (bỏ 1 điểm ở trung điểm cạnh của lưới 3 × 3 → còn 8 cây tạo 6 hàng mỗi hàng 3 cây).',
  }),

  // ===========================================================================
  // TUẦN 12
  // ===========================================================================
  tdhFill({
    id: 'toan_tdh_w12_p1_b1_2_3_5_6_9',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b43',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 12) Thực hiện phép nhân với số có hai chữ số, đổi thời gian và tìm số theo quy luật:',
    points: 3,
    steps: [
      { label: 'a) 12 403 + 321 × 18 =', accepted: intAccepted(18181), display: '18 181' },
      { label: 'b) Đổi: 25 phút 30 giây = … giây:', accepted: intAccepted(1530), display: '1530 giây' },
      { label: 'c) Giảm số có 7 chữ số đi 12 lần được số gấp 15 lần 34 205. Số đó là:', accepted: intAccepted(6156900), display: '6 156 900' },
      { label: 'd) Giảm số có 6 chữ số đi 25 lần được số nhỏ nhất có 5 chữ số khác nhau (10 234). Số đó là:', accepted: intAccepted(255850), display: '255 850' },
      { label: 'e) Khu đất hình chữ nhật rộng 74 m, dài gấp 15 lần rộng. Diện tích khu đất (m²) là:', accepted: intAccepted(82140), display: '82 140 m²' },
      { label: 'f) Quy luật: 30 (50) 20 ; 17 (48) 35 ; 9 (42) 49. Tìm số thay dấu ? trong 27 (?) 48:', accepted: intAccepted(25), display: '25' },
    ],
    hints: [
      'a) 12 403 + 5778 = 18 181. c) 34 205 × 15 × 12 = 6 156 900.',
      'd) 10 234 × 25 = 255 850. e) Dài = 74 × 15 = 1110 m → diện tích = 1110 × 74 = 82 140 m².',
      'f) 30 + 50 + 20 = 100; 17 + 48 + 35 = 100 → 100 − 27 − 48 = 25.',
    ],
    rubricGuide: 'a) 18 181; b) 1530; c) 6 156 900; d) 255 850; e) 82 140; f) 25.',
  }),

  tdhFill({
    id: 'toan_tdh_w12_p1_b1bcd_3b',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b43',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 12 · Bài 1b, 1c, 1d và Bài 3b) Tính giá trị các biểu thức nhân với số có hai chữ số:',
    points: 2,
    steps: [
      { label: 'a) 52 348 − 167 × 35 =', accepted: intAccepted(46503), display: '46 503' },
      { label: 'b) 12 × 403 + 516 × 15 =', accepted: intAccepted(12576), display: '12 576' },
      { label: 'c) 7312 × 24 − 42 × 2143 =', accepted: intAccepted(85482), display: '85 482' },
      { label: 'd) 23 102 × 21 + 5420 =', accepted: intAccepted(490562), display: '490 562' },
    ],
    hints: [
      'Thực hiện phép nhân trước rồi mới cộng hoặc trừ.',
      'a) 52 348 − 5845 = 46 503; b) 4836 + 7740 = 12 576.',
      'c) 175 488 − 90 006 = 85 482; d) 485 142 + 5420 = 490 562.',
    ],
    rubricGuide: 'a) 46 503; b) 12 576; c) 85 482; d) 490 562.',
  }),

  tdhFill({
    id: 'toan_tdh_w12_p1_b2bcd',
    topicId: 'toan_sgk_cd4',
    lessonId: 'toan_sgk_b21',
    difficulty: 'co_ban',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 12 · Bài 2b, 2c, 2d) Đổi các đơn vị đo thời gian:',
    points: 1.5,
    steps: [
      { label: 'a) 4 giờ 25 phút = … phút:', accepted: intAccepted(265), display: '265 phút' },
      { label: 'b) 452 phút = 7 giờ … phút:', accepted: intAccepted(32), display: '32 phút' },
      { label: 'c) 3672 giây = 1 giờ 1 phút … giây:', accepted: intAccepted(12), display: '12 giây' },
    ],
    hints: [
      '1 giờ = 60 phút = 3600 giây; 1 phút = 60 giây.',
      'a) 4 × 60 + 25 = 265 phút; b) 452 − 7 × 60 = 32 phút.',
      'c) 3672 − 3600 − 60 = 12 giây.',
    ],
    rubricGuide: 'a) 265; b) 32; c) 12.',
  }),

  tdhMc({
    id: 'toan_tdh_w12_p1_b7_8',
    topicId: 'toan_sgk_cd2',
    lessonId: 'toan_sgk_b8',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 12) Quan sát lưới gồm 3 đường thẳng nằm ngang vuông góc với 4 đường thẳng thẳng đứng dưới đây. Hình có bao nhiêu cặp đường thẳng song song và bao nhiêu cặp đường thẳng vuông góc?',
    image: 'tdh_w12_luoi_duong_thang.svg',
    imageCaption: 'Lưới 3 đường thẳng ngang cắt vuông góc 4 đường thẳng đứng',
    options: [
      '6 cặp song song và 7 cặp vuông góc',
      '9 cặp song song và 12 cặp vuông góc',
      '8 cặp song song và 12 cặp vuông góc',
      '9 cặp song song và 9 cặp vuông góc',
    ],
    correct: 'b',
    explanation:
      '3 đường thẳng ngang tạo (3 × 2) : 2 = 3 cặp song song; 4 đường thẳng đứng tạo (4 × 3) : 2 = 6 cặp song song → tổng 3 + 6 = 9 cặp song song (Bài 7: D). Mỗi đường ngang vuông góc với cả 4 đường đứng → 3 × 4 = 12 cặp vuông góc (Bài 8: B).',
    hints: [
      'Tính riêng số cặp song song ngang (3 cặp) và đứng (6 cặp).',
      '3 + 6 = 9 cặp song song.',
      'Số cặp vuông góc = số đường ngang × số đường đứng = 3 × 4 = 12 cặp.',
    ],
    rubricGuide: 'Chọn B (9 cặp song song và 12 cặp vuông góc).',
  }),

  tdhFill({
    id: 'toan_tdh_w12_p1_b4_p2_b1_2_3',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b42',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 12) Tính thuận tiện bằng tính chất phân phối của phép nhân đối với phép cộng và phép trừ:',
    points: 3,
    steps: [
      { label: 'a) 4528 × 27 + 44 × 5472 + 73 × 4528 + 5472 × 56 =', accepted: intAccepted(1000000), display: '1 000 000' },
      { label: 'b) 6318 × 36 + 11 × 10 336 + 72 × 3159 + 2584 × 56 =', accepted: intAccepted(713296), display: '713 296' },
      { label: 'c) 12 475 × 3 + 43 459 × 6 + 7 × 12 475 + 6 × 56 541 =', accepted: intAccepted(724750), display: '724 750' },
      { label: 'd) 6578 × 37 + 43 × 3422 + 63 × 6578 + 3422 × 57 =', accepted: intAccepted(1000000), display: '1 000 000' },
      { label: 'e) 25 × 750 × 24 =', accepted: intAccepted(450000), display: '450 000' },
      { label: 'f) 67 × 36 454 − 36 454 × 17 + 93 × 73 546 − 73 546 × 43 =', accepted: intAccepted(5500000), display: '5 500 000' },
    ],
    hints: [
      'a) 4528 × (27 + 73) + 5472 × (44 + 56) = (4528 + 5472) × 100 = 1 000 000.',
      'b) 72 × 3159 = 36 × 6318; 11 × 10 336 = 44 × 2584 → 6318 × 72 + 2584 × 100 = 454 896 + 258 400 = 713 296.',
      'c) 12 475 × 10 + 6 × 100 000 = 724 750; f) 50 × (36 454 + 73 546) = 50 × 110 000 = 5 500 000.',
    ],
    rubricGuide: 'a) 1 000 000; b) 713 296; c) 724 750; d) 1 000 000; e) 450 000; f) 5 500 000.',
  }),

  tdhFill({
    id: 'toan_tdh_w12_p2_b2b_3b',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b42',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 12 · Tự luận Bài 2b, 3b) Tính bằng cách thuận tiện nhất:',
    points: 1.5,
    steps: [
      { label: 'a) 75 × 224 × 125 =', accepted: intAccepted(2100000), display: '2 100 000' },
      { label: 'b) 423 × 25 − 25 × 223 + 549 × 75 − 75 × 149 =', accepted: intAccepted(35000), display: '35 000' },
    ],
    hints: [
      'a) Tách 224 = 4 × 8 × 7 → (75 × 4) × (125 × 8) × 7 = 300 × 1000 × 7 = 2 100 000.',
      'b) 25 × (423 − 223) + 75 × (549 − 149) = 25 × 200 + 75 × 400.',
      '5000 + 30 000 = 35 000.',
    ],
    rubricGuide: 'a) 2 100 000; b) 35 000.',
  }),

  tdhFill({
    id: 'toan_tdh_w12_p2_b4_5_6_7_8',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b5',
    difficulty: 'van_dung',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 12) Giải các bài toán tự luận có lời văn sau:',
    points: 2,
    steps: [
      { label: 'a) Quý I bán 102 345 tấn xi măng; nếu quý II bán thêm 250 tấn thì gấp đôi quý I. Cả hai quý bán mấy tấn?', accepted: intAccepted(306785), display: '306 785 tấn' },
      { label: 'b) Quý I dệt 104 470 m vải; nếu quý I thêm 5260 m thì bằng quý II. Cả hai quý dệt bao nhiêu mét vải?', accepted: intAccepted(214200), display: '214 200 m' },
      { label: 'c) Xã Thắng Lợi có 12 845 người, thôn Đông có 3562 người. Xã nhiều hơn 3 lần thôn Đông mấy người?', accepted: intAccepted(2159), display: '2159 người' },
      { label: 'd) Xe chở 6 chuyến được 48 tấn. Cần ít nhất mấy chuyến để chở hết 380 tấn?', accepted: intAccepted(48), display: '48 chuyến' },
    ],
    hints: [
      'a) Quý II = 102 345 × 2 − 250 = 204 440 → tổng = 306 785 tấn.',
      'b) Quý II = 104 470 + 5260 = 109 730 → tổng = 214 200 m.',
      'c) 12 845 − 3562 × 3 = 2159 người. d) Mỗi chuyến 8 tấn; 380 : 8 = 47 dư 4 → 48 chuyến.',
    ],
    rubricGuide: 'a) 306 785; b) 214 200; c) 2159; d) 48.',
  }),

  tdhMc({
    id: 'toan_tdh_w12_p2_b8',
    topicId: 'toan_sgk_cd7',
    lessonId: 'toan_sgk_b37',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 12 · Tự luận Bài 8) Có 9 cây cau, cách trồng nào dưới đây tạo thành đúng 8 hàng mà mỗi hàng đều có 3 cây?',
    options: [
      'Xếp 9 cây theo lưới hình vuông 3 × 3 (gồm 3 hàng ngang, 3 hàng dọc và 2 đường chéo)',
      'Xếp 9 cây trên một đường thẳng duy nhất',
      'Xếp 9 cây thành 3 tam giác rời nhau',
      'Xếp 9 cây thành vòng tròn đều nhau',
    ],
    correct: 'a',
    explanation:
      'Xếp 9 cây tại 9 giao điểm của lưới vuông 3 × 3 ta có: 3 hàng ngang + 3 hàng dọc + 2 đường chéo chính = 8 hàng, mỗi hàng đều có đúng 3 cây.',
    hints: [
      'Nghĩ đến hình vuông gồm 3 hàng × 3 cột.',
      'Đếm số hàng ngang (3), số hàng dọc (3) và số đường chéo (2).',
      '3 + 3 + 2 = 8 hàng, mỗi hàng có đúng 3 cây.',
    ],
    rubricGuide: 'Chọn A (lưới vuông 3 × 3: 3 ngang + 3 dọc + 2 chéo = 8 hàng).',
  }),

  // ===========================================================================
  // TUẦN 13
  // ===========================================================================
  tdhFill({
    id: 'toan_tdh_w13_p1_b1_2_3_5_6_7_8',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b43',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 13) Nhân số có ba chữ số, tính nhanh, tìm y và giải toán tổng – hiệu – TBC:',
    points: 3,
    steps: [
      { label: 'a) 830 547 − 335 × 218 =', accepted: intAccepted(757517), display: '757 517' },
      { label: 'b) 437 × 213 + 563 × 6184 − 5184 × 563 + 787 × 437 =', accepted: intAccepted(1000000), display: '1 000 000' },
      { label: 'c) Tìm y: y : 214 − 23 006 = 325 × 14:', accepted: intAccepted(5896984), display: '5 896 984' },
      { label: 'd) Tổng hai số bằng 248; chuyển 12 từ số thứ nhất sang số thứ hai thì số thứ hai hơn số thứ nhất 48. Hai số đó là (thứ nhất, thứ hai):', placeholder: 'Ví dụ: 112, 136', accepted: ['112, 136', '112,136', '112; 136'], display: '112 và 136' },
      { label: 'e) TBC hai số bằng 60; tăng số thứ nhất gấp 3 lần thì TBC bằng 100. Hai số đó là (thứ nhất, thứ hai):', placeholder: 'Ví dụ: 40, 80', accepted: ['40, 80', '40,80', '40; 80'], display: '40 và 80' },
      { label: 'f) TBC ba số bằng 50; số thứ hai hơn số thứ nhất 12 và kém số thứ ba 12. Ba số đó là (cách nhau bởi dấu phẩy):', placeholder: 'Ví dụ: 38, 50, 62', accepted: ['38, 50, 62', '38,50,62', '38; 50; 62'], display: '38; 50; 62' },
    ],
    hints: [
      'b) 437 × (213 + 787) + 563 × (6184 − 5184) = (437 + 563) × 1000 = 1 000 000.',
      'c) y : 214 = 4550 + 23 006 = 27 556 → y = 5 896 984.',
      'd) Ban đầu số thứ hai hơn số thứ nhất 48 − 24 = 24 → số bé 112, số lớn 136. e) 2 lần số thứ nhất = 200 − 120 = 80 → 40 và 80.',
    ],
    rubricGuide: 'a) 757 517; b) 1 000 000; c) 5 896 984; d) 112, 136; e) 40, 80; f) 38, 50, 62.',
  }),

  tdhFill({
    id: 'toan_tdh_w13_p1_b1bcd_2b_5b',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b43',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 13 · Bài 1b, 1c, 1d, 2b và 5b) Tính giá trị biểu thức, tính nhanh và tìm y:',
    points: 2.5,
    steps: [
      { label: 'a) 42 308 + 127 × 305 =', accepted: intAccepted(81043), display: '81 043' },
      { label: 'b) 142 × 403 + 216 × 15 =', accepted: intAccepted(60466), display: '60 466' },
      { label: 'c) 7312 × 24 − 402 × 143 =', accepted: intAccepted(118002), display: '118 002' },
      { label: 'd) Tính nhanh: 561 × 418 + 439 × 307 + 582 × 561 + 693 × 439 =', accepted: intAccepted(1000000), display: '1 000 000' },
      { label: 'e) Tìm y: (y − 42 214) : 109 = 335 × 26:', accepted: intAccepted(991604), display: '991 604' },
    ],
    hints: [
      'a) 42 308 + 38 735 = 81 043; b) 57 226 + 3240 = 60 466; c) 175 488 − 57 486 = 118 002.',
      'd) 561 × (418 + 582) + 439 × (307 + 693) = (561 + 439) × 1000 = 1 000 000.',
      'e) y − 42 214 = 8710 × 109 = 949 390 → y = 991 604.',
    ],
    rubricGuide: 'a) 81 043; b) 60 466; c) 118 002; d) 1 000 000; e) 991 604.',
  }),

  tdhFill({
    id: 'toan_tdh_w13_p1_b3',
    topicId: 'toan_sgk_cd3',
    lessonId: 'toan_sgk_b11',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 13 · Bài 3) Thay dấu ★ bằng chữ số thích hợp (chữ số hàng trăm nghìn khác 0) để có bất đẳng thức đúng:',
    points: 1.5,
    steps: [
      {
        label: 'a) ★★9 107 < 110 098. Viết số có 6 chữ số ở vế trái:',
        accepted: intAccepted(109107),
        display: '109 107',
      },
      {
        label: 'b) ★96 ★98 < 1★6 189. Viết số có 6 chữ số ở vế trái:',
        accepted: intAccepted(196098),
        display: '196 098',
      },
      {
        label: 'c) 18★ 191 > ★89 ★92. Viết số có 6 chữ số ở vế phải:',
        accepted: intAccepted(189092),
        display: '189 092',
      },
    ],
    hints: [
      'So sánh từ hàng cao nhất (hàng trăm nghìn) đến hàng thấp hơn.',
      'a) Hàng trăm nghìn là 1, hàng chục nghìn phải là 0 → 109 107 < 110 098.',
      'b) 196 098 < 196 189; c) 189 191 > 189 092.',
    ],
    rubricGuide: 'a) 109 107; b) 196 098; c) 189 092.',
  }),

  tdhMatch({
    id: 'toan_tdh_w13_p1_b4',
    topicId: 'toan_sgk_cd4',
    lessonId: 'toan_sgk_b21',
    difficulty: 'co_ban',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 13 · Bài 4) Nối mỗi số đo khối lượng ở Cột A với giá trị bằng nó ở Cột B:',
    leftTitle: 'Số đo khối lượng',
    rightTitle: 'Đổi sang kg',
    points: 2,
    pairs: [
      ['4 tấn 3 tạ 2 yến', '4320 kg'],
      ['3 tấn 2 tạ 8 kg', '3208 kg'],
      ['5 tấn 8 yến 12 kg', '5092 kg'],
      ['2 tạ 4 yến 6 kg', '246 kg'],
      ['7 tấn 12 yến 135 kg', '7255 kg'],
    ],
    hints: [
      '1 tấn = 1000 kg; 1 tạ = 100 kg; 1 yến = 10 kg.',
      '5 tấn 8 yến 12 kg = 5000 + 80 + 12 = 5092 kg.',
      '7 tấn 12 yến 135 kg = 7000 + 120 + 135 = 7255 kg.',
    ],
    rubricGuide: '1–4320 kg; 2–3208 kg; 3–5092 kg; 4–246 kg; 5–7255 kg.',
  }),

  tdhFill({
    id: 'toan_tdh_w13_p1_b9_p2_b5',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b71',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 13) Quan sát bảng số quy luật (Bài 9) và bài ghép 2 mảnh hình chữ nhật (15 cm × 6 cm) cùng 8 mảnh tam giác vuông cân (6 cm × 6 cm) thành 1 hình chữ nhật (Tự luận Bài 5):',
    image: 'tdh_w13_bang_so_va_ghep_hinh.svg',
    imageCaption: 'Bảng số quy luật 2 × 4 (trái) và các mảnh gỗ ghép hình chữ nhật (phải)',
    points: 2,
    steps: [
      { label: 'a) Số thích hợp điền vào ô trống ở hàng trên cột 4 (phía trên số 27):', accepted: intAccepted(111), display: '111' },
      { label: 'b) Diện tích hình chữ nhật ghép từ 10 mảnh gỗ đó (cm²):', accepted: intAccepted(324), display: '324 cm²' },
      { label: 'c) Chu vi hình chữ nhật ghép được (chiều rộng 6 cm, chiều dài 54 cm) là bao nhiêu cm?', accepted: intAccepted(120), display: '120 cm' },
    ],
    hints: [
      'a) Trong mỗi cột: ô trên = ô dưới × 4 + 3 (25 × 4 + 3 = 103; 10 × 4 + 3 = 43; 12 × 4 + 3 = 51) → 27 × 4 + 3 = 111.',
      'b) 8 tam giác vuông cân cạnh 6 cm ghép thành 4 hình vuông cạnh 6 cm → xếp nối tiếp 2 HCN (15 cm) + 4 HV (6 cm) được chiều dài 30 + 24 = 54 cm, rộng 6 cm.',
      'Diện tích = 54 × 6 = 324 cm²; chu vi = (54 + 6) × 2 = 120 cm.',
    ],
    rubricGuide: 'a) 111; b) 324 cm²; c) 120 cm.',
  }),

  tdhFill({
    id: 'toan_tdh_w13_p2_b1_2_3_4_6_7_8',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b52',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 13) Giải các bài toán tự luận về tìm y, diện tích – xây tường và sơ đồ Ven:',
    points: 3,
    steps: [
      { label: 'a) Tìm y: y : 312 + 23 006 = 475 × 74:', accepted: intAccepted(3788928), display: '3 788 928' },
      { label: 'b) Giảm 6 lần một số có 5 chữ số được số lớn hơn số lớn nhất có 4 chữ số khác nhau (9876) là 245. Tìm số đó:', accepted: intAccepted(60726), display: '60 726' },
      { label: 'c) Khu đất HCN diện tích 256 m², dài gấp 4 lần rộng; xây tường bao cao 1 m chừa cổng rộng 3 m, mỗi m² cần 50 viên gạch. Cần bao nhiêu viên gạch?', accepted: intAccepted(3850), display: '3850 viên gạch' },
      { label: 'd) Khu đất 240 m² gồm ao và vườn hoa; diện tích trồng hoa hơn diện tích ao 140 m². Diện tích ao là bao nhiêu m²?', accepted: intAccepted(50), display: '50 m²' },
      { label: 'e) Trong bài toán ở câu d), diện tích trồng hoa và cây cảnh là bao nhiêu m²?', accepted: intAccepted(190), display: '190 m²' },
      { label: 'f) Khu đất dài 324 m, rộng 284 m chia thành 4 phần bằng nhau. Diện tích mỗi phần (m²) là:', accepted: intAccepted(23004), display: '23 004 m²' },
      { label: 'g) Đội tuyển 25 em có 18 em đá cầu lông và 12 em cờ vua (ai cũng thi ít nhất 1 môn). Có mấy em thi cả hai môn?', accepted: intAccepted(5), display: '5 em' },
    ],
    hints: [
      'a) y : 312 = 35 150 − 23 006 = 12 144 → y = 3 788 928. b) (9876 + 245) × 6 = 60 726.',
      'c) Chia thành 4 HV, mỗi HV 64 m² → rộng 8 m, dài 32 m → chu vi 80 m → chiều dài tường 77 m → 77 × 50 = 3850 viên.',
      'd–e) Ao = (240 − 140) : 2 = 50 m²; vườn hoa = 50 + 140 = 190 m². f) 324 × 284 : 4 = 23 004 m². g) 18 + 12 − 25 = 5 em.',
    ],
    rubricGuide: 'a) 3 788 928; b) 60 726; c) 3850; d) 50; e) 190; f) 23 004; g) 5.',
  }),

  tdhFill({
    id: 'toan_tdh_w13_p2_b1b_3',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b43',
    difficulty: 'van_dung',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 13 · Tự luận Bài 1b, Bài 3) Tìm y và tìm số có năm chữ số:',
    points: 1.5,
    steps: [
      { label: 'a) Tìm y: (y : 124) : 259 = 14 × 17:', accepted: intAccepted(7643608), display: '7 643 608' },
      { label: 'b) Gấp 5 lần một số có năm chữ số ta được số lớn hơn số lớn nhất có năm chữ số khác nhau (98 765) là 120 đơn vị. Tìm số đó:', accepted: intAccepted(19777), display: '19 777' },
    ],
    hints: [
      'a) y : 124 = 238 × 259 = 61 642 → y = 61 642 × 124 = 7 643 608.',
      'b) Số lớn nhất có năm chữ số khác nhau là 98 765.',
      '(98 765 + 120) : 5 = 98 885 : 5 = 19 777.',
    ],
    rubricGuide: 'a) 7 643 608; b) 19 777.',
  }),

  // ===========================================================================
  // TUẦN 14
  // ===========================================================================
  tdhFill({
    id: 'toan_tdh_w14_p1_b1_2_3_4_5_6_7',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b48',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 14) Ôn tập chia một số cho một tích, chia một tích cho một số, TBC và tìm y:',
    points: 3,
    steps: [
      { label: 'a) Điền dấu (>, <, =): số ngày của 1/5 năm thường  □  số ngày 2 tháng đầu năm thường:', placeholder: '>, < hoặc =', accepted: ['>'], display: '>' },
      { label: 'b) TBC hai số là 312, thêm số thứ ba 162 thì TBC ba số là:', accepted: intAccepted(262), display: '262' },
      { label: 'c) 325 687 − 345 684 : 4 =', accepted: intAccepted(239266), display: '239 266' },
      { label: 'd) Tìm y: y × 9 + 23 454 = 7416 × 208:', accepted: intAccepted(168786), display: '168 786' },
      { label: 'e) Điền dấu (>, <, =): 324 024 : (4 × 6)  □  324 024 : 4 × 6', placeholder: '>, < hoặc =', accepted: ['<'], display: '<' },
      { label: 'f) Phép chia có số bị chia gấp 8 lần thương và thương gấp 245 lần số chia. Tìm số bị chia:', accepted: intAccepted(15680), display: '15 680' },
    ],
    hints: [
      'a) 365 : 5 = 73 ngày > 31 + 28 = 59 ngày. b) (312 × 2 + 162) : 3 = 262.',
      'd) 7416 × 208 = 1 542 528 → y = (1 542 528 − 23 454) : 9 = 168 786.',
      'f) Số chia = 8, thương = 245 × 8 = 1960 → số bị chia = 1960 × 8 = 15 680.',
    ],
    rubricGuide: 'a) >; b) 262; c) 239 266; d) 168 786; e) <; f) 15 680.',
  }),

  tdhFill({
    id: 'toan_tdh_w14_p1_b1bc_3_6bcd',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b48',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 14 · Bài 1b, 1c, Bài 3 và Bài 6b, 6c, 6d) So sánh đơn vị thời gian, tính TBC và so sánh biểu thức phép chia:',
    points: 3,
    steps: [
      { label: 'a) Điền dấu (>, <, =): 1/5 thế kỉ  □  20 năm', placeholder: '>, < hoặc =', accepted: ['='], display: '=' },
      { label: 'b) Điền dấu (>, <, =): 1/4 ngày  □  6 giờ', placeholder: '>, < hoặc =', accepted: ['='], display: '=' },
      { label: 'c) Trung bình cộng của bốn số bằng 150. Trung bình cộng của hai số đầu bằng 173. Trung bình cộng của hai số cuối là:', accepted: intAccepted(127), display: '127' },
      { label: 'd) Điền dấu (>, <, =): (1248 × 328) : 8  □  (1248 : 8) × (328 : 8)', placeholder: '>, < hoặc =', accepted: ['>'], display: '>' },
      { label: 'e) Điền dấu (>, <, =): 324 024 : (4 × 6)  □  324 024 : 4 : 6', placeholder: '>, < hoặc =', accepted: ['='], display: '=' },
      { label: 'f) Điền dấu (>, <, =): (1248 × 328) : 8  □  (1248 : 8) × 328', placeholder: '>, < hoặc =', accepted: ['='], display: '=' },
    ],
    hints: [
      'a) 1 thế kỉ = 100 năm → 1/5 thế kỉ = 20 năm; b) 1 ngày = 24 giờ → 1/4 ngày = 6 giờ.',
      'c) Tổng 4 số = 600, tổng 2 số đầu = 346 → tổng 2 số cuối = 254 → TBC = 127.',
      'd–f) Chia một tích cho một số chỉ chia một thừa số: (a × b) : c = (a : c) × b.',
    ],
    rubricGuide: 'a) =; b) =; c) 127; d) >; e) =; f) =.',
  }),

  tdhFill({
    id: 'toan_tdh_w14_p1_b4bcd_5b',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b48',
    difficulty: 'van_dung',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 14 · Bài 4b, 4c, 4d và Bài 5b) Tính giá trị biểu thức và tìm y:',
    points: 2,
    steps: [
      { label: 'a) 715 824 : 8 × 426 =', accepted: intAccepted(38117628), display: '38 117 628' },
      { label: 'b) 75 480 : (5 × 6) =', accepted: intAccepted(2516), display: '2516' },
      { label: 'c) 7 215 478 − (123 208 × 424) : 8 =', accepted: intAccepted(685454), display: '685 454' },
      { label: 'd) Tìm y: 874 424 − 8 × y = 168 × 2354:', accepted: intAccepted(59869), display: '59 869' },
    ],
    hints: [
      'a) 89 478 × 426 = 38 117 628; b) 75 480 : 30 = 2516.',
      'c) 123 208 × (424 : 8) = 123 208 × 53 = 6 530 024 → 7 215 478 − 6 530 024 = 685 454.',
      'd) 168 × 2354 = 395 472 → 8 × y = 874 424 − 395 472 = 478 952 → y = 59 869.',
    ],
    rubricGuide: 'a) 38 117 628; b) 2516; c) 685 454; d) 59 869.',
  }),

  tdhTf({
    id: 'toan_tdh_w14_p1_b8',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b48',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 14) Đúng ghi Đ, sai ghi S cho các quy tắc chia một tích cho một số và chia một số cho một tích:',
    points: 2,
    items: [
      {
        text: 'a) Khi chia một tích cho một số, ta chia từng thừa số của tích cho số đó rồi nhân hai kết quả tìm được.',
        isTrue: false,
        explanation: 'Sai: nếu chia cả hai thừa số thì kết quả bị giảm đi gấp đôi số lần chia.',
      },
      {
        text: 'b) Khi chia một số cho một tích, ta chia số đó cho từng thừa số của tích.',
        isTrue: true,
        explanation: 'Đúng: a : (b × c) = a : b : c.',
      },
      {
        text: 'c) Khi chia một số cho một tích, ta chia số đó cho một thừa số của tích rồi nhân kết quả tìm được với thừa số thứ hai.',
        isTrue: false,
        explanation: 'Sai: phải chia tiếp cho thừa số thứ hai chứ không nhân.',
      },
      {
        text: 'd) Khi chia một tích cho một số, ta chia một thừa số của tích (chia hết) cho số đó rồi nhân với thừa số thứ hai.',
        isTrue: true,
        explanation: 'Đúng: (a × b) : c = (a : c) × b = a × (b : c).',
      },
    ],
    hints: [
      'Nhớ công thức: a : (b × c) = (a : b) : c.',
      'Và (a × b) : c = (a : c) × b (chỉ chia một thừa số).',
      'Thứ tự đúng: S, Đ, S, Đ.',
    ],
    rubricGuide: 'a) S; b) Đ; c) S; d) Đ.',
  }),

  tdhFill({
    id: 'toan_tdh_w14_p1_b9',
    topicId: 'toan_sgk_cd7',
    lessonId: 'toan_sgk_b37',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 14) Theo quy luật của ba bảng số 2 × 2 ở hàng trên, hãy điền số thích hợp vào ô trống góc dưới bên trái ở bảng dưới:',
    image: 'tdh_w14_bang_so_2x2.svg',
    imageCaption: 'Ba bảng số 2 × 2 mẫu và bảng cần điền (Tuần 14)',
    points: 1,
    steps: [
      { label: 'Số cần điền vào ô trống là:', accepted: intAccepted(84), display: '84' },
    ],
    hints: [
      'Theo chiều kim đồng hồ từ ô góc trên bên trái: 1 × 1 × 2 = 2; 1 × 2 × 3 = 6; 3 × 1 × 3 = 9.',
      'Ô góc dưới bên trái bằng tích của ba ô còn lại.',
      '2 × 6 × 7 = 84.',
    ],
    rubricGuide: 'Đáp số: 84.',
  }),

  tdhFill({
    id: 'toan_tdh_w14_p2_b1_9',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b48',
    difficulty: 'van_dung',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 14) Giải các bài toán tự luận Tuần 14:',
    points: 3,
    steps: [
      { label: 'a) Gấp một số có 5 chữ số lên 7 lần ta được số gấp 3 lần 140 784. Tìm số có 5 chữ số đó:', accepted: intAccepted(60336), display: '60 336' },
      { label: 'b) Cửa hàng mở 8 giờ sáng – 9 giờ tối (nghỉ trưa 1 giờ = 12 giờ/ngày), đóng cửa thứ Hai. Ngày 1 tháng 3 là thứ Năm. Tháng 3 mở mấy giờ?', accepted: intAccepted(324), display: '324 giờ' },
      { label: 'c) Tính 345 864 : 4 − 315 684 : 9 =', accepted: intAccepted(51390), display: '51 390' },
      { label: 'd) Mua 115 tá bút chì giá 264 000 đồng/tá, đưa 62 tờ 500 000 đồng. Tiền trả lại (đồng) là:', accepted: intAccepted(640000), display: '640 000 đồng' },
      { label: 'e) Mua 9 tá bút chì, đưa 5 tờ 50 000 đồng, trả lại 34 000 đồng. Giá 1 tá bút chì (đồng) là:', accepted: intAccepted(24000), display: '24 000 đồng' },
      { label: 'f) Khối Bốn có 35 em học ngoại khoá: 25 em Toán, 20 em Tiếng Việt. Có mấy em học cả hai môn?', accepted: intAccepted(10), display: '10 em' },
    ],
    hints: [
      'a) 140 784 × 3 : 7 = 60 336. b) Tháng 3 có 4 ngày thứ Hai (5, 12, 19, 26) → mở 27 ngày × 12 = 324 giờ.',
      'c) 86 466 − 35 076 = 51 390. d) 31 000 000 − 30 360 000 = 640 000 đồng.',
      'e) (250 000 − 34 000) : 9 = 24 000 đồng. f) 25 + 20 − 35 = 10 em.',
    ],
    rubricGuide: 'a) 60 336; b) 324; c) 51 390; d) 640 000; e) 24 000; f) 10.',
  }),

  tdhFill({
    id: 'toan_tdh_w14_p2_b2_4bcd',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b48',
    difficulty: 'van_dung',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 14 · Tự luận Bài 2 và Bài 4b, 4c, 4d) Tìm số và tính giá trị biểu thức:',
    points: 2,
    steps: [
      { label: 'a) Gấp một số có sáu chữ số lên 6 lần ta được số lớn gấp 12 lần số nhỏ nhất có sáu chữ số khác nhau (102 345). Tìm số có sáu chữ số đó:', accepted: intAccepted(204690), display: '204 690' },
      { label: 'b) 715 824 : 8 + 572 × 426 =', accepted: intAccepted(333150), display: '333 150' },
      { label: 'c) 475 480 : 5 × 7 =', accepted: intAccepted(665672), display: '665 672' },
      { label: 'd) 2 054 478 − (3208 × 211) : 8 =', accepted: intAccepted(1969867), display: '1 969 867' },
    ],
    hints: [
      'a) Số đó bằng 102 345 × 12 : 6 = 102 345 × 2 = 204 690.',
      'b) 89 478 + 243 672 = 333 150; c) 95 096 × 7 = 665 672.',
      'd) (3208 : 8) × 211 = 401 × 211 = 84 611 → 2 054 478 − 84 611 = 1 969 867.',
    ],
    rubricGuide: 'a) 204 690; b) 333 150; c) 665 672; d) 1 969 867.',
  }),

  tdhFill({
    id: 'toan_tdh_w14_p2_b5ab_8',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b48',
    difficulty: 'van_dung',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 14 · Tự luận Bài 5 và Bài 8) Tìm y và giải bài toán chia nước mắm:',
    points: 2,
    steps: [
      { label: 'a) Tìm y: 5 234 508 − 9 × y = 7416 × 143:', accepted: intAccepted(463780), display: '463 780' },
      { label: 'b) Tìm y: 5 × y × 9 = 345 × 207:', accepted: intAccepted(1587), display: '1587' },
      { label: 'c) Xí nghiệp có 8 tổ, mỗi tổ sản xuất 12 420 lít nước mắm rồi chia đều vào 9 chum. Mỗi chum đựng bao nhiêu lít?', accepted: intAccepted(11040), display: '11 040 lít' },
    ],
    hints: [
      'a) 7416 × 143 = 1 060 488 → 9 × y = 5 234 508 − 1 060 488 = 4 174 020 → y = 463 780.',
      'b) y = (345 : 5) × (207 : 9) = 69 × 23 = 1587.',
      'c) 8 × (12 420 : 9) = 8 × 1380 = 11 040 lít.',
    ],
    rubricGuide: 'a) 463 780; b) 1587; c) 11 040 lít.',
  }),

  // ===========================================================================
  // TUẦN 15
  // ===========================================================================
  tdhFill({
    id: 'toan_tdh_w15_p1_b1_8',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b44',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 15) Chia cho số có hai chữ số, chia có dư và tính giá trị biểu thức:',
    points: 3,
    steps: [
      { label: 'a) 43 764 : 12 + 76 236 : 12 + (3275 × 14 + 2725 × 14) =', accepted: intAccepted(94000), display: '94 000' },
      { label: 'b) Tìm y: 57 494 − 34 × y = 105 × 544:', accepted: intAccepted(11), display: '11' },
      { label: 'c) Chia một số cho 34 được thương gấp 132 lần số chia. Tìm số bị chia:', accepted: intAccepted(152592), display: '152 592' },
      { label: 'd) Mỗi hộp 12 bút chì, mỗi thùng 72 hộp. Xếp hết 15 000 bút chì cần ít nhất mấy thùng?', accepted: intAccepted(18), display: '18 thùng' },
      { label: 'e) Chia một số cho 38 được thương 145. Giá trị lớn nhất của số bị chia là:', accepted: intAccepted(5547), display: '5547' },
      { label: 'f) Đi xe đạp 1 giờ 24 phút được 21 km. Trung bình 1 giờ đi được bao nhiêu km?', accepted: intAccepted(15), display: '15 km' },
    ],
    hints: [
      'a) (43 764 + 76 236) : 12 + (3275 + 2725) × 14 = 10 000 + 84 000 = 94 000.',
      'b) 34 × y = 57 494 − 57 120 = 374 → y = 11. d) Mỗi thùng 864 bút; 15 000 : 864 = 17 dư 312 → 18 thùng.',
      'e) Số dư lớn nhất là 37 → 145 × 38 + 37 = 5547. f) 84 phút đi 21 000 m → 1 phút 250 m → 60 phút = 15 km.',
    ],
    rubricGuide: 'a) 94 000; b) 11; c) 152 592; d) 18; e) 5547; f) 15.',
  }),

  tdhFill({
    id: 'toan_tdh_w15_p1_b1b_2b_7_10',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b44',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 15 · Bài 1b, 2b, 7 và Bài 10) Tính nhanh, tìm y, phép chia có dư và tìm quy luật nhóm số:',
    points: 2,
    steps: [
      { label: 'a) 189 750 : 550 − 189 750 : 22 : 25 =', accepted: intAccepted(0), display: '0' },
      { label: 'b) Tìm y: y × 25 : 32 = 21 × 75:', accepted: intAccepted(2016), display: '2016' },
      { label: 'c) Chia một số tự nhiên cho 45 được thương gấp 124 lần số chia và dư 3. Tìm số bị chia:', accepted: intAccepted(251103), display: '251 103' },
      { label: 'd) Theo quy luật 12 (14) 16 ; 21 (24) 27 ; 34 (40) 46, điền số thay dấu ? trong 105 (?) 141:', accepted: intAccepted(123), display: '123' },
    ],
    hints: [
      'a) Vì 22 × 25 = 550 nên 189 750 : 22 : 25 = 189 750 : 550 → hiệu bằng 0.',
      'b) y = 21 × (75 : 25) × 32 = 21 × 3 × 32 = 2016. c) Thương = 45 × 124 = 5580 → 5580 × 45 + 3 = 251 103.',
      'd) Số ở giữa là trung bình cộng hai số bên ngoài: (105 + 141) : 2 = 123.',
    ],
    rubricGuide: 'a) 0; b) 2016; c) 251 103; d) 123.',
  }),

  tdhFill({
    id: 'toan_tdh_w15_p1_b4abcd',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b4',
    difficulty: 'van_dung',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 15 · Bài 4) Tính giá trị của các biểu thức chứa hai chữ:',
    points: 2,
    steps: [
      { label: 'a) 267 840 : (a × b) với a = 24, b = 45:', accepted: intAccepted(248), display: '248' },
      { label: 'b) 161 832 : (a : b) với a = 2112, b = 32:', accepted: intAccepted(2452), display: '2452' },
      { label: 'c) (a × 495) : b với a = 1246, b = 45:', accepted: intAccepted(13706), display: '13 706' },
      { label: 'd) a × 564 − 26 414 : b với a = 341, b = 47:', accepted: intAccepted(191762), display: '191 762' },
    ],
    hints: [
      'a) 24 × 45 = 1080 → 267 840 : 1080 = 248; b) 2112 : 32 = 66 → 161 832 : 66 = 2452.',
      'c) 1246 × (495 : 45) = 1246 × 11 = 13 706.',
      'd) 341 × 564 − 562 = 192 324 − 562 = 191 762.',
    ],
    rubricGuide: 'a) 248; b) 2452; c) 13 706; d) 191 762.',
  }),

  tdhMc({
    id: 'toan_tdh_w15_p1_b9',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b44',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 15) Giá trị thích hợp của y để y : 32 = 25 (dư 34) là:',
    options: ['834', '800', '832', 'Cả ba đáp án trên đều sai'],
    correct: 'd',
    explanation:
      'Trong mọi phép chia có dư, số dư bắt buộc phải BÉ HƠN số chia. Ở đây số dư 34 lớn hơn số chia 32 nên không tồn tại số tự nhiên y nào thoả mãn (834 : 32 = 26 dư 2). Do đó đáp án đúng là D.',
    hints: [
      'Kiểm tra ngay điều kiện của số dư trong phép chia có dư.',
      'Số dư phải nhỏ hơn số chia: 34 > 32 là vô lí!',
      'Thử kiểm tra lại 834 : 32 = 26 (dư 2), không phải 25 (dư 34) → chọn D.',
    ],
    rubricGuide: 'Chọn D (đã hiệu đính lỗi in đáp án gốc của sách vì số dư 34 > số chia 32).',
  }),

  tdhFill({
    id: 'toan_tdh_w15_p2_b1_8',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b44',
    difficulty: 'nang_cao',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 15) Giải các bài toán tự luận Tuần 15 (chia cho số có hai chữ số):',
    points: 3,
    steps: [
      { label: 'a) 37 572 : 12 + 82 428 : 12 + (2448 × 18 + 2552 × 18) =', accepted: intAccepted(100000), display: '100 000' },
      { label: 'b) Tìm y: 12 × y × 11 = 458 × 132:', accepted: intAccepted(458), display: '458' },
      { label: 'c) Chia cho số có hai chữ số: số bị chia gấp 74 lần thương và gấp 246 lần số chia. Số bị chia là:', accepted: intAccepted(18204), display: '18 204' },
      { label: 'd) Khu đất HCN có cùng diện tích với HV cạnh 108 m, rộng 54 m. Trồng bạch đàn xung quanh cách đều 2 m cần mấy cây?', accepted: intAccepted(270), display: '270 cây' },
      { label: 'e) Mỗi thùng 84 hộp phấn, mỗi chuyến chở 48 thùng. Chở hết 122 640 hộp cần ít nhất mấy chuyến?', accepted: intAccepted(31), display: '31 chuyến' },
      { label: 'f) Sân HCN rộng 42 m, dài gấp 3 lần rộng, mỗi m² lát 4 viên gạch, mỗi chuyến chở 200 viên. Cần ít nhất mấy chuyến?', accepted: intAccepted(106), display: '106 chuyến' },
    ],
    hints: [
      'a) 120 000 : 12 + 5000 × 18 = 100 000. b) 12 × 11 = 132 nên y = 458.',
      'd) Dài HCN = (108 × 108) : 54 = 216 m → chu vi = (216 + 54) × 2 = 540 m → 540 : 2 = 270 cây.',
      'e) Mỗi chuyến 84 × 48 = 4032 hộp → 122 640 : 4032 = 30 dư 1680 → 31 chuyến. f) 42 × 126 × 4 : 200 = 21 168 : 200 = 105 dư 168 → 106 chuyến.',
    ],
    rubricGuide: 'a) 100 000; b) 458; c) 18 204; d) 270; e) 31; f) 106.',
  }),

  tdhFill({
    id: 'toan_tdh_w15_p2_b1b_2b_3_7',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b44',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 15 · Tự luận Bài 1b, 2b, 3 và Bài 7) Tính nhanh, tìm y, phép nhân và bài toán can nước mắm:',
    points: 2.5,
    steps: [
      { label: 'a) 696 960 : 15 : 32 − 696 960 : 480 =', accepted: intAccepted(0), display: '0' },
      { label: 'b) Tìm y: 213 405 − y × 15 = 327 × 45:', accepted: intAccepted(13246), display: '13 246' },
      { label: 'c) Khi nhân một số với 42 ta được tích lớn gấp 125 lần thừa số thứ hai. Tìm tích của phép nhân đó:', accepted: intAccepted(5250), display: '5250' },
      { label: 'd) Đổ nước mắm vào 45 can loại 18 lít (44 can đầy, 1 can chưa đầy, số lít là số tự nhiên). Cửa hàng có ít nhất bao nhiêu lít?', accepted: intAccepted(793), display: '793 lít' },
      { label: 'e) Trong bài toán ở câu d), cửa hàng có nhiều nhất bao nhiêu lít nước mắm?', accepted: intAccepted(809), display: '809 lít' },
    ],
    hints: [
      'a) 15 × 32 = 480 nên hai thương bằng nhau → hiệu bằng 0. b) 15 × y = 213 405 − 14 715 = 198 690 → y = 13 246.',
      'c) Thừa số thứ nhất = 125 → tích = 125 × 42 = 5250.',
      'd–e) 44 can đầy có 44 × 18 = 792 lít; can thứ 45 chứa ít nhất 1 lít (793 lít) và nhiều nhất 17 lít (809 lít).',
    ],
    rubricGuide: 'a) 0; b) 13 246; c) 5250; d) 793 lít; e) 809 lít.',
  }),

  // ===========================================================================
  // TUẦN 16
  // ===========================================================================
  tdhTf({
    id: 'toan_tdh_w16_p1_b1',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b44',
    difficulty: 'co_ban',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 16) Chọn Đ (Đúng) hoặc S (Sai) cho mỗi kết quả biểu thức chia số có ba chữ số:',
    points: 3,
    items: [
      { text: 'a) 24 304 − 16 058 : 217 = 38', isTrue: false, explanation: 'Sai: lỗi trừ trước khi chia.' },
      { text: 'b) 24 304 − 16 058 : 217 = 24 230', isTrue: true, explanation: 'Đúng: 24 304 − 74 = 24 230.' },
      { text: 'c) 127 × 435 + 2465 : 145 = 55 262', isTrue: true, explanation: 'Đúng: 55 245 + 17 = 55 262.' },
      { text: 'd) 127 × 435 + 2465 : 145 = 398', isTrue: false, explanation: 'Sai: lỗi cộng trước rồi chia 145.' },
      { text: 'e) 76 464 − (40 500 + 18 792) : 324 = 76 281', isTrue: true, explanation: 'Đúng: 76 464 − 59 292 : 324 = 76 464 − 183 = 76 281.' },
      { text: 'f) 76 464 − (40 500 + 18 792) : 324 = 53', isTrue: false, explanation: 'Sai: lỗi trừ trước khi chia 324.' },
    ],
    hints: [
      'Thực hiện nhân chia trước, cộng trừ sau.',
      '16 058 : 217 = 74; 2465 : 145 = 17; 59 292 : 324 = 183.',
      'Thứ tự đúng: S, Đ, Đ, S, Đ, S.',
    ],
    rubricGuide: 'a) S; b) Đ; c) Đ; d) S; e) Đ; f) S.',
  }),

  tdhFill({
    id: 'toan_tdh_w16_p1_b2_8',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b45',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 16) Giải các bài toán về thương gần đúng, chia cho số có ba chữ số và quy luật số:',
    points: 3,
    steps: [
      { label: 'a) Hiệu của số liền sau số nhỏ nhất có 6 chữ số khác nhau có hàng trăm nghìn là 5 và số liền trước số có 6 chữ số giống nhau hàng chục là 3:', accepted: intAccepted(167903), display: '167 903' },
      { label: 'b) Chia một số cho 312 được thương gần đúng bằng 11. Giá trị nhỏ nhất và lớn nhất của số bị chia là (cách nhau bởi dấu phẩy):', placeholder: 'Ví dụ: 3432, 3743', accepted: ['3432, 3743', '3432,3743', '3432; 3743'], display: '3432 và 3743' },
      { label: 'c) Thương của 777 777 với 259 là:', accepted: intAccepted(3003), display: '3003' },
      { label: 'd) Chia x cho 987 nhưng nhầm : thành × nên được 2 922 507. Thương đúng của phép chia là:', accepted: intAccepted(3), display: '3' },
      { label: 'e) Chia x cho 207 nhưng bỏ quên chữ số 0 của 207 nên được thương 828. Thương đúng của phép chia là:', accepted: intAccepted(108), display: '108' },
      { label: 'f) Quy luật: 1 (2) 2 ; 2 (3) 6 ; 4 (2) 8. Điền số thay dấu ? trong 15 (?) 60:', accepted: intAccepted(4), display: '4' },
    ],
    hints: [
      'b) Nhỏ nhất = 312 × 11 = 3432 (dư 0); lớn nhất = 312 × 11 + 311 = 3743.',
      'd) x = 2 922 507 : 987 = 2961 → thương đúng = 2961 : 987 = 3.',
      'e) x = 828 × 27 = 22 356 → 22 356 : 207 = 108. f) 60 : 15 = 4.',
    ],
    rubricGuide: 'a) 167 903; b) 3432, 3743; c) 3003; d) 3; e) 108; f) 4.',
  }),

  tdhFill({
    id: 'toan_tdh_w16_p1_b2b_7',
    topicId: 'toan_sgk_cd4',
    lessonId: 'toan_sgk_b21',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 16 · Bài 2b và Bài 7) Tính hiệu hai số tự nhiên và so sánh các số đo diện tích, khối lượng:',
    points: 2.5,
    steps: [
      { label: 'a) Hiệu của số liền sau số nhỏ nhất có sáu chữ số và số liền trước số lớn nhất có năm chữ số khác nhau là:', accepted: intAccepted(1237), display: '1237' },
      { label: 'b) Điền dấu (>, <, =): 4 m² 5 dm² 5 cm²  □  40 505 cm²', placeholder: '>, < hoặc =', accepted: ['='], display: '=' },
      { label: 'c) Điền dấu (>, <, =): 25 dm² 25 cm²  □  250 025 cm²', placeholder: '>, < hoặc =', accepted: ['<'], display: '<' },
      { label: 'd) Điền dấu (>, <, =): 5 tấn 6 yến  □  560 kg', placeholder: '>, < hoặc =', accepted: ['>'], display: '>' },
      { label: 'e) Điền dấu (>, <, =): 21 tấn 7 tạ 5 kg  □  21 705 kg', placeholder: '>, < hoặc =', accepted: ['='], display: '=' },
    ],
    hints: [
      'a) 100 001 − 98 764 = 1237.',
      'b) 4 m² 5 dm² 5 cm² = 40 505 cm²; c) 25 dm² 25 cm² = 2525 cm² < 250 025 cm².',
      'd) 5 tấn 6 yến = 5060 kg > 560 kg; e) 21 tấn 7 tạ 5 kg = 21 705 kg.',
    ],
    rubricGuide: 'a) 1237; b) =; c) <; d) >; e) =.',
  }),

  tdhFill({
    id: 'toan_tdh_w16_p2_b1',
    topicId: 'toan_sgk_cd2',
    lessonId: 'toan_sgk_b8',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 16) Quan sát hình chữ nhật ABCD với điểm M trên AB và điểm N trên BD như hình vẽ rồi kể tên và đếm các tam giác:',
    image: 'tdh_w16_tam_giac_hcn.svg',
    imageCaption: 'Hình chữ nhật ABCD với đoạn DM, BD và NC (Tuần 16)',
    points: 1.5,
    steps: [
      {
        label: 'a) Tam giác có 3 góc nhọn trong hình là:',
        placeholder: 'Ví dụ: BNC',
        accepted: ['BNC', 'BCN', 'CBN', 'CNB', 'NBC', 'NCB', 'bnc'],
        display: 'BNC',
      },
      {
        label: 'b) Trong hình có mấy tam giác có 1 góc tù?',
        accepted: intAccepted(2),
        display: '2 tam giác',
      },
      {
        label: 'c) Trong hình có mấy tam giác có 1 góc vuông?',
        accepted: intAccepted(3),
        display: '3 tam giác',
      },
    ],
    hints: [
      'Góc BNC, NBC, BCN đều nhọn → tam giác BNC có 3 góc nhọn.',
      'Hai tam giác có góc tù là DMB (tù ở M) và DNC (tù ở N).',
      'Ba tam giác vuông là ADM (vuông ở A), ADB (vuông ở A), CBD (vuông ở C).',
    ],
    rubricGuide: 'a) BNC; b) 2 (DMB, DNC); c) 3 (ADM, ADB, CBD).',
  }),

  tdhFill({
    id: 'toan_tdh_w16_p2_b2_8',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b68',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 16) Giải các bài toán tìm kết quả đúng khi mắc sơ suất nhân/chia số có ba chữ số và bài toán tổ hợp:',
    points: 3,
    steps: [
      { label: 'a) Nhân x với 235 nhưng đặt các tích riêng thẳng cột nên được 12 340. Tích đúng là:', accepted: intAccepted(289990), display: '289 990' },
      { label: 'b) Nhân x với 306 nhưng bỏ quên chữ số 0 của 306 nên tích giảm đi 33 210. Tích đúng là:', accepted: intAccepted(37638), display: '37 638' },
      { label: 'c) Nhân x với 207 nhưng bỏ quên chữ số 0 của 207 nên được 9315. Tích đúng là:', accepted: intAccepted(71415), display: '71 415' },
      { label: 'd) Chia x cho 305 nhưng bỏ quên chữ số 0 nên được thương 1220. Thương đúng là:', accepted: intAccepted(140), display: '140' },
      { label: 'e) Chia x cho 312 nhưng đổi chỗ chữ số hàng chục và đơn vị của số chia nên được thương 936. Thương đúng là:', accepted: intAccepted(963), display: '963' },
      { label: 'f) Tổ Một lớp 4A có 8 học sinh. Cô giáo có bao nhiêu cách cử 2 em làm trực nhật?', accepted: intAccepted(28), display: '28 cách' },
    ],
    hints: [
      'a) Đặt thẳng cột nghĩa là nhân với (2 + 3 + 5) = 10 → x = 1234 → 1234 × 235 = 289 990.',
      'b) 306 − 36 = 270 → x = 33 210 : 270 = 123 → 123 × 306 = 37 638. c) x = 9315 : 27 = 345 → 345 × 207 = 71 415.',
      'd) x = 1220 × 35 = 42 700 → 42 700 : 305 = 140. e) x = 936 × 321 = 300 456 → : 312 = 963. f) (8 × 7) : 2 = 28 cách.',
    ],
    rubricGuide: 'a) 289 990; b) 37 638; c) 71 415; d) 140; e) 963; f) 28.',
  }),

  tdhFill({
    id: 'toan_tdh_w16_p2_b6',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b68',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 16 · Tự luận Bài 6) Khi chia một số tự nhiên cho 305, do sơ suất, một học sinh đã bỏ quên chữ số 0 của số chia đồng thời chép nhầm dấu chia (:) thành dấu nhân (×) nên nhận được kết quả bằng 1 494 500.',
    points: 1.5,
    steps: [
      { label: 'a) Tìm số bị chia x của phép chia đó:', accepted: intAccepted(42700), display: '42 700' },
      { label: 'b) Tìm kết quả (thương) đúng của phép chia đó:', accepted: intAccepted(140), display: '140' },
    ],
    hints: [
      'Học sinh đã lấy x × 35 = 1 494 500.',
      'Số bị chia x = 1 494 500 : 35 = 42 700.',
      'Thương đúng = 42 700 : 305 = 140.',
    ],
    rubricGuide: 'a) 42 700; b) 140.',
  }),

  // ===========================================================================
  // TUẦN 17
  // ===========================================================================
  tdhTf({
    id: 'toan_tdh_w17_p1_b1_2_3_4',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b3',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 17) Kiểm tra dấu hiệu chia hết cho 2, cho 5 và số chẵn, số lẻ. Chọn Đ (Đúng) hoặc S (Sai):',
    points: 3,
    items: [
      { text: 'a) Số có chữ số tận cùng bằng 0 hoặc 2 thì chia hết cho 2.', isTrue: true, explanation: 'Đúng: 0 và 2 đều là chữ số chẵn.' },
      { text: 'b) Số chia hết cho 2 thì chỉ có chữ số tận cùng bằng 2 hoặc 4.', isTrue: false, explanation: 'Sai: có thể tận cùng là 0, 2, 4, 6 hoặc 8.' },
      { text: 'c) Số không chia hết cho 2 thì chỉ có chữ số tận cùng bằng 3 hoặc 7.', isTrue: false, explanation: 'Sai: số lẻ tận cùng bằng 1, 3, 5, 7 hoặc 9.' },
      { text: 'd) Số chia hết cho 5 thì chỉ có chữ số tận cùng bằng 5.', isTrue: false, explanation: 'Sai: số chia hết cho 5 có tận cùng là 0 hoặc 5.' },
      { text: 'e) Số chia hết cho cả 2 và 5 thì có chữ số tận cùng bằng 0 (và ngược lại).', isTrue: true, explanation: 'Đúng: dấu hiệu chia hết cho cả 2 và 5 là tận cùng bằng 0.' },
      { text: 'f) Một số chia cho 5 dư 1, 2, 3, 4 có chữ số tận cùng tương ứng là (1 hoặc 6), (2 hoặc 7), (3 hoặc 8), (4 hoặc 9).', isTrue: true, explanation: 'Đúng: mọi bội của 5 tận cùng là 0 hoặc 5, cộng thêm số dư r sẽ ra r hoặc r + 5.' },
    ],
    hints: [
      'Phân biệt chiều thuận ("tận cùng 0, 2 thì chia hết cho 2" là Đúng) và chiều ngược ("chia hết cho 2 thì chỉ tận cùng 2, 4" là Sai).',
      'Tương tự, chia hết cho 5 gồm cả tận cùng 0 lẫn 5.',
      'Các số chia 5 dư r (1 ≤ r ≤ 4) luôn tận cùng là r hoặc r + 5.',
    ],
    rubricGuide: 'a) Đ; b) S; c) S; d) S; e) Đ; f) Đ.',
  }),

  tdhFill({
    id: 'toan_tdh_w17_p1_b5_6_7_8',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b3',
    difficulty: 'van_dung',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 17) Tìm số theo dấu hiệu chia hết cho 2, cho 5 và phép chia có dư:',
    points: 3,
    steps: [
      { label: 'a) Số chẵn lớn nhất có năm chữ số chia cho 5 dư 4 là:', accepted: intAccepted(99994), display: '99 994' },
      { label: 'b) Số lẻ nhỏ nhất có năm chữ số chia cho 5 dư 3 là:', accepted: intAccepted(10003), display: '10 003' },
      { label: 'c) Số chẵn nhỏ nhất có năm chữ số lớn hơn 70 000 chia cho 5 dư 1 là:', accepted: intAccepted(70006), display: '70 006' },
      { label: 'd) Số lẻ lớn nhất có năm chữ số nhỏ hơn 40 000 chia cho 5 dư 2 là:', accepted: intAccepted(39997), display: '39 997' },
      { label: 'e) Trong phép trừ, số trừ kém số bị trừ 29 816 và bằng 1/4 hiệu số. Tìm số bị trừ:', accepted: intAccepted(37270), display: '37 270' },
      { label: 'f) Đội thứ nhất có 165 người, đội thứ hai có 159 người, chia đều thành 12 tổ. Mỗi tổ có bao nhiêu người?', accepted: intAccepted(27), display: '27 người' },
      { label: 'g) Chia một số có 6 chữ số cho 216 được thương 2355 và còn dư. Giá trị lớn nhất của số bị chia là:', accepted: intAccepted(508895), display: '508 895' },
    ],
    hints: [
      'a) Chia 5 dư 4 tận cùng là 4 hoặc 9; vì chẵn nên tận cùng là 4 → 99 994. b) Lẻ chia 5 dư 3 tận cùng 3 → 10 003.',
      'c) Chẵn chia 5 dư 1 tận cùng 6 → 70 006. d) Lẻ chia 5 dư 2 tận cùng 7 → 39 997.',
      'e) Hiệu = 29 816, số trừ = 7454 → số bị trừ = 37 270. f) (165 + 159) : 12 = 27 người. g) 2355 × 216 + 215 = 508 895.',
    ],
    rubricGuide: 'a) 99 994; b) 10 003; c) 70 006; d) 39 997; e) 37 270; f) 27; g) 508 895.',
  }),

  tdhMatch({
    id: 'toan_tdh_w17_p1_b9',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b48',
    difficulty: 'van_dung',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 17) Tính giá trị và nối mỗi biểu thức ở Cột A với kết quả ở Cột B:',
    points: 2,
    pairs: [
      ['425 × 4 + 2640 : 12', '1920'],
      ['143 × 108 − 1 750 625 : 125', '1439'],
      ['2 308 848 : 412 + 512 × 247', '132 068'],
      ['2254 × 25 − 1 344 576 : 32', '14 332'],
      ['252 647 − (45 613 + 181 405)', '25 629'],
    ],
    hints: [
      '425 × 4 + 220 = 1920; 15 444 − 14 005 = 1439.',
      '5604 + 126 464 = 132 068; 56 350 − 42 018 = 14 332.',
      '252 647 − 227 018 = 25 629.',
    ],
    rubricGuide: '1–1920; 2–1439; 3–132 068; 4–14 332; 5–25 629.',
  }),

  tdhFill({
    id: 'toan_tdh_w17_p1_b10',
    topicId: 'toan_sgk_cd7',
    lessonId: 'toan_sgk_b37',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 17) Áp dụng quy luật của ba chữ thập số A, B, C để tìm số thay cho dấu ? ở hình D:',
    image: 'tdh_w17_chu_thap_so.svg',
    imageCaption: 'Bốn chữ thập số A, B, C, D (Tuần 17)',
    points: 1,
    steps: [
      { label: 'Số thích hợp điền vào ô ? ở hình D là:', accepted: intAccepted(16), display: '16' },
    ],
    hints: [
      'Xét tích ba ô (trên, dưới, phải) chia cho ô trái: A: 3 × 5 × 4 : 15 = 4; B: 4 × 6 × 5 : 8 = 15; C: 5 × 7 × 6 : 14 = 15.',
      'Ô ở giữa = (ô trên × ô dưới × ô phải) : ô trái.',
      'Hình D: (6 × 8 × 7) : 21 = 336 : 21 = 16.',
    ],
    rubricGuide: 'Đáp số: 16.',
  }),

  tdhFill({
    id: 'toan_tdh_w17_p2_b1_9',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b67',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 17) Giải tổng hợp các bài toán tự luận Tuần 17 (lập số chia hết cho 2, 5; bài toán thùng đinh; tính nhanh; tư duy):',
    points: 3,
    steps: [
      { label: 'a) Từ năm chữ số 0, 1, 2, 4 và 5, có bao nhiêu số chẵn có 4 chữ số khác nhau chia hết cho 5?', accepted: intAccepted(24), display: '24 số' },
      { label: 'b) Khu đất HCN chu vi 558 m, rộng kém dài 69 m. Diện tích khu đất (m²) là:', accepted: intAccepted(18270), display: '18 270 m²' },
      { label: 'c) Sân HCN diện tích 6732 m², dài là số nhỏ nhất có 3 chữ số khác nhau (102 m). Trồng phi lao cách 2 m, chừa cổng 4 m cần mấy cây?', accepted: intAccepted(167), display: '167 cây' },
      { label: 'd) Bốn thùng đinh 40 kg, 25 kg, 37 kg, 60 kg gồm đinh 5 phân và 10 phân. Bán hết 1 thùng 5 phân thì đinh 10 phân còn lại gấp 4 lần đinh 5 phân. Lúc đầu có bao nhiêu kg đinh 5 phân?', accepted: intAccepted(62), display: '62 kg' },
      { label: 'e) Trong bài toán ở câu d), lúc đầu cửa hàng có bao nhiêu kg đinh 10 phân?', accepted: intAccepted(100), display: '100 kg' },
      { label: 'f) Tính nhanh: (a × 27 + 116 × b) : c với a = 1368, b = 54, c = 108:', accepted: intAccepted(400), display: '400' },
      { label: 'g) Rán 9 miếng bánh mì hai mặt (mỗi mặt 2 phút, chảo vừa 6 miếng). Cần ít nhất mấy phút?', accepted: intAccepted(6), display: '6 phút' },
    ],
    hints: [
      'a) Chia hết cho cả 2 và 5 nên tận cùng là 0 → 3 vị trí đầu chọn từ {1, 2, 4, 5}: 4 × 3 × 2 = 24 số.',
      'b) Nửa chu vi 279 m → dài 174 m, rộng 105 m → 174 × 105 = 18 270 m². c) Rộng 66 m → chu vi 336 m → (336 − 4) : 2 + 1 = 167 cây.',
      'd–e) Tổng 162 kg chia 5 dư 2; thùng đã bán là 37 kg → đinh 5 phân lúc đầu 37 + 25 = 62 kg, đinh 10 phân lúc đầu 40 + 60 = 100 kg. f) (342 × 108 + 58 × 108) : 108 = 400.',
    ],
    rubricGuide: 'a) 24; b) 18 270; c) 167; d) 62; e) 100; f) 400; g) 6.',
  }),

  tdhFill({
    id: 'toan_tdh_w17_p2_b1acd_2',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b67',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 17 · Tự luận Bài 1a, 1c, 1d và Bài 2) Đếm số lập từ các chữ số {0, 1, 2, 4, 5} và tìm số theo dấu hiệu chia hết:',
    points: 2,
    steps: [
      { label: 'a) Từ {0, 1, 2, 4, 5}, viết được bao nhiêu số chẵn có bốn chữ số có hàng chục bằng 4?', accepted: intAccepted(60), display: '60 số' },
      { label: 'b) Từ {0, 1, 2, 4, 5}, viết được bao nhiêu số lẻ có bốn chữ số khác nhau chia hết cho 5?', accepted: intAccepted(18), display: '18 số' },
      { label: 'c) Từ {0, 1, 2, 4, 5}, viết được bao nhiêu số có bốn chữ số khác nhau chia hết cho 5 và nhỏ hơn 4000?', accepted: intAccepted(24), display: '24 số' },
      { label: 'd) Thay a bởi chữ số thích hợp để n = 54a là số chẵn, chia cho 5 dư 4. Viết số n:', accepted: intAccepted(544), display: '544' },
    ],
    hints: [
      'a) Hàng nghìn 4 cách (1,2,4,5), hàng trăm 5 cách, hàng chục 1 cách (4), hàng đơn vị chẵn 3 cách (0,2,4) → 4 × 5 × 1 × 3 = 60 số.',
      'b) Tận cùng 5; hàng nghìn 3 cách (1,2,4), hàng trăm 3 cách, hàng chục 2 cách → 3 × 3 × 2 = 18 số.',
      'c) Hàng nghìn ∈ {1, 2} (2 cách), tận cùng ∈ {0, 5} (2 cách), hai hàng giữa 3 × 2 = 6 cách → 2 × 2 × 6 = 24 số. d) Tận cùng 4 → 544.',
    ],
    rubricGuide: 'a) 60; b) 18; c) 24; d) 544.',
  }),

  tdhFill({
    id: 'toan_tdh_w17_p2_b6abcd',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b40',
    difficulty: 'van_dung',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 17 · Tự luận Bài 6) Tính giá trị các biểu thức bằng cách hợp lí nhất:',
    points: 2,
    steps: [
      { label: 'a) 25 × 425 × 125 × 8 × 4 =', accepted: intAccepted(42500000), display: '42 500 000' },
      { label: 'b) 27 × 4 × 240 × 125 × 5 =', accepted: intAccepted(16200000), display: '16 200 000' },
      { label: 'c) 21 087 + 36 725 + 78 913 + 63 275 =', accepted: intAccepted(200000), display: '200 000' },
      { label: 'd) 274 × 24 + 76 × 312 + 24 × 226 + 188 × 76 =', accepted: intAccepted(50000), display: '50 000' },
    ],
    hints: [
      'a) (25 × 4) × (125 × 8) × 425 = 100 × 1000 × 425 = 42 500 000.',
      'b) 240 = 3 × 80 → (27 × 3) × (4 × 5) × (80 × 125) = 81 × 20 × 10 000 = 16 200 000.',
      'c) 100 000 + 100 000 = 200 000; d) 24 × 500 + 76 × 500 = 100 × 500 = 50 000.',
    ],
    rubricGuide: 'a) 42 500 000; b) 16 200 000; c) 200 000; d) 50 000.',
  }),

  tdhTf({
    id: 'toan_tdh_w17_p2_b8',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b67',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 17 · Tự luận Bài 8) Không làm phép tính, hãy cho biết mỗi phép tính sau Đúng (Đ) hay Sai (S):',
    points: 1,
    items: [
      {
        text: 'a) 312 425 + 459 560 + 5 × 678 = 775 573',
        isTrue: false,
        explanation: 'Sai: cả ba số hạng ở vế trái đều chia hết cho 5 nên tổng chia hết cho 5, còn 775 573 có tận cùng là 3 không chia hết cho 5.',
      },
      {
        text: 'b) abcd − bcad = 428 (với a, b, c, d là các chữ số)',
        isTrue: false,
        explanation: 'Sai: abcd và bcad có cùng tổng các chữ số nên hiệu của chúng luôn chia hết cho 9, còn 428 (4 + 2 + 8 = 14) không chia hết cho 9.',
      },
    ],
    hints: [
      'a) Kiểm tra tính chia hết cho 5 của từng số hạng ở vế trái và kết quả ở vế phải.',
      'b) Hai số tạo từ cùng một bộ chữ số luôn có hiệu chia hết cho 9.',
      'Cả hai phép tính đều Sai (S).',
    ],
    rubricGuide: 'a) S; b) S.',
  }),

  // ===========================================================================
  // TUẦN 18
  // ===========================================================================
  tdhTf({
    id: 'toan_tdh_w18_p1_b1_2_3_4_5',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b67',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 18) Kiểm tra tính chất chia hết cho 3, cho 9 và nhận xét nhanh phép tính không cần đặt tính. Chọn Đ (Đúng) hoặc S (Sai):',
    points: 3,
    items: [
      { text: 'a) Số tự nhiên a và tổng các chữ số của nó khi chia cho 9 (hoặc chia cho 3) luôn có cùng số dư.', isTrue: true, explanation: 'Đúng: tính chất cơ bản của dấu hiệu chia hết cho 3 và 9 (Bài 1, 2 đều Đúng).' },
      { text: 'b) Tổng (hoặc hiệu) của hai số chia hết cho 9 (hoặc cho 3) cũng chia hết cho 9 (hoặc cho 3).', isTrue: true, explanation: 'Đúng: tính chất chia hết của tổng và hiệu (Bài 3, 4 đều Đúng).' },
      { text: 'c) Phép tính aaa9 + b1bb2 = ccc31 có thể đúng với các chữ số a, b, c thích hợp.', isTrue: false, explanation: 'Sai: aaa9 và b1bb2 đều chia hết cho 3 (tổng chữ số chia hết cho 3), còn ccc31 chia 3 dư 1.' },
      { text: 'd) Phép tính abc × 6 − 753 = 42 có thể đúng với số abc thích hợp.', isTrue: false, explanation: 'Sai: abc × 6 và 42 chia hết cho 6 nhưng 753 không chia hết cho 6.' },
      { text: 'e) Phép tính abc8 × 7 − ab5 = 2650 có thể đúng.', isTrue: false, explanation: 'Sai: chữ số tận cùng vế trái là 6 − 5 = 1 ≠ 0.' },
      { text: 'f) Phép tính 4509 − aaa × 3 = 3288 có thể đúng.', isTrue: false, explanation: 'Sai: 4509 và aaa × 3 đều chia hết cho 9, còn 3288 có tổng chữ số 21 không chia hết cho 9.' },
    ],
    hints: [
      'Bài 1, 2, 3, 4 trong sách đều khẳng định các quy tắc đúng về chia hết cho 3 và 9.',
      'Bài 5 kiểm tra tính chia hết cho 3, cho 6, cho 9 và chữ số tận cùng để bác bỏ cả 4 đẳng thức.',
      'Thứ tự đúng: Đ, Đ, S, S, S, S.',
    ],
    rubricGuide: 'a) Đ; b) Đ; c) S; d) S; e) S; f) S.',
  }),

  tdhFill({
    id: 'toan_tdh_w18_p1_b6_7_8_9',
    topicId: 'toan_sgk_cd7',
    lessonId: 'toan_sgk_b37',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 18) Tìm phép tính theo tỉ số và giải ô chữ thập số hình D dưới đây:',
    image: 'tdh_w18_chu_thap_so.svg',
    imageCaption: 'Bốn chữ thập số A, B, C, D (Tuần 18)',
    points: 2,
    steps: [
      { label: 'a) Phép chia có số bị chia gấp 249 lần thương và thương gấp 3 lần số chia. Tìm số bị chia:', accepted: intAccepted(186003), display: '186 003 (186 003 : 249 = 747)' },
      { label: 'b) Phép nhân có tích gấp 85 lần thừa số thứ nhất và thừa số thứ nhất gấp 9 lần thừa số thứ hai. Tìm tích:', accepted: intAccepted(65025), display: '65 025 (765 × 85 = 65 025)' },
      { label: 'c) Phép cộng có tổng hơn số hạng thứ hai 23 498 và số hạng thứ hai gấp 3 lần số hạng thứ nhất. Tìm tổng:', accepted: intAccepted(93992), display: '93 992 (23 498 + 70 494)' },
      { label: 'd) Theo quy luật chữ thập A, B, C trên hình vẽ, số điền vào dấu ? ở hình D là:', accepted: intAccepted(0), display: '0' },
    ],
    hints: [
      'a) Số chia = 249, thương = 249 × 3 = 747 → số bị chia = 186 003.',
      'b) Thừa số thứ hai = 85, thừa số thứ nhất = 85 × 9 = 765 → tích = 65 025. c) Số hạng 1 = 23 498 → tổng = 23 498 × 4 = 93 992.',
      'd) Quy luật chữ thập: ô trên : (tổng 3 ô hàng giữa) = ô dưới. A: 120 : 15 = 8; B: 180 : 20 = 9; C: 48 : 12 = 4 → D: 28 : (? + 1 + 3) = 7 → ? = 0.',
    ],
    rubricGuide: 'a) 186 003; b) 65 025; c) 93 992; d) 0.',
  }),

  tdhFill({
    id: 'toan_tdh_w18_p2_b1_10',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b67',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 18) Giải tổng hợp các bài toán tự luận về dấu hiệu chia hết cho 2, 3, 5, 9 và hình học:',
    points: 3,
    steps: [
      { label: 'a) Tìm số có 4 chữ số khác nhau dạng 2a5b chia hết cho 3 và 5:', accepted: intAccepted(2850), display: '2850' },
      { label: 'b) Tìm số lớn nhất có 5 chữ số khác nhau dạng a54bc chia hết cho 5 và 9:', accepted: intAccepted(85410), display: '85 410' },
      { label: 'c) Tìm số nhỏ nhất có 5 chữ số khác nhau dạng a3b7c chia 5 dư 3 và chia 9 dư 5:', accepted: intAccepted(13478), display: '13 478' },
      { label: 'd) Có bao nhiêu số chẵn có hai chữ số chia hết cho 3?', accepted: intAccepted(15), display: '15 số' },
      { label: 'e) Năm thùng trứng 267, 174, 220, 204, 156 quả; bán hết 1 thùng trứng gà thì gà còn lại bằng nửa vịt. Lúc đầu có bao nhiêu trứng gà?', accepted: intAccepted(487), display: '487 quả' },
      { label: 'f) Khu đất HCN diện tích 486 m², dài gấp 6 lần rộng; xây tường cao 2 m chừa cổng 3 m, mỗi m² cần 65 viên gạch. Cần bao nhiêu viên gạch?', accepted: intAccepted(15990), display: '15 990 viên' },
    ],
    hints: [
      'a) b = 0 để không trùng 5 → 2 + a + 5 + 0 = 7 + a chia hết cho 3 → a = 8 (a = 2, 5 trùng chữ số) → 2850.',
      'b) Nếu a = 9, c = 0 thì b ∈ {0, 9} bị trùng; chọn a = 8, c = 0, b = 1 → 85 410.',
      'c) Chia 5 dư 3 và khác 3 nên c = 8; a = 1 nhỏ nhất → 19 + b chia 9 dư 5 → b = 4 → 13 478. f) 6 HV × 81 m² → rộng 9 m, dài 54 m → chu vi 126 m → 123 × 2 × 65 = 15 990 viên.',
    ],
    rubricGuide: 'a) 2850; b) 85 410; c) 13 478; d) 15; e) 487; f) 15 990.',
  }),

  tdhFill({
    id: 'toan_tdh_w18_p2_b2_6_7_8b',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b67',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 18 · Tự luận Bài 2, 6, 7 và Bài 8) Tìm số theo dấu hiệu chia hết cho 3, 5, 9 và tìm số trứng vịt lúc đầu:',
    points: 2,
    steps: [
      { label: 'a) Tìm số chẵn lớn nhất có 5 chữ số khác nhau dạng a461b chia hết cho 9:', accepted: intAccepted(74610), display: '74 610' },
      { label: 'b) Có bao nhiêu số lẻ có ba chữ số chia hết cho 9?', accepted: intAccepted(50), display: '50 số' },
      { label: 'c) Có bao nhiêu số chẵn có ba chữ số khi chia cho 5 dư 3?', accepted: intAccepted(90), display: '90 số' },
      { label: 'd) Trong bài toán 5 thùng trứng (267, 174, 220, 204, 156 quả; bán 1 thùng gà thì gà còn lại bằng nửa vịt), lúc đầu có bao nhiêu quả trứng vịt?', accepted: intAccepted(534), display: '534 quả' },
    ],
    hints: [
      'a) Thử a = 9 → b = 7 (lẻ); a = 8 → b = 8 (trùng); a = 7 → b = 0 → 74 610.',
      'b) Số lẻ 3 chữ số chia hết cho 9 từ 117 đến 999 cách đều 18: (999 − 117) : 18 + 1 = 50 số.',
      'c) Chẵn chia 5 dư 3 tận cùng bằng 8 (108 đến 998): (998 − 108) : 10 + 1 = 90 số. d) Tổng 1021 − 487 = 534 quả.',
    ],
    rubricGuide: 'a) 74 610; b) 50; c) 90; d) 534 quả.',
  }),

  tdhMc({
    id: 'toan_tdh_w18_p2_b10',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b71',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 18 · Tự luận Bài 10) Có 12 que diêm bằng nhau, cách xếp nào dưới đây tạo thành đúng 5 hình tam giác?',
    options: [
      'Xếp 5 hình tam giác rời nhau hoàn toàn',
      'Xếp 1 hình tam giác lớn cạnh bằng 2 que diêm (6 que) và chia bên trong bởi 3 đường trung bình (3 que → 9 que tạo 5 tam giác), còn thừa 3 que',
      'Xếp 1 hình thoi gồm 2 tam giác đều chung cạnh (5 que), ghép thêm 2 tam giác đều chung cạnh nối tiếp (4 que) và thêm 1 tam giác đều rời (3 que) — tổng 12 que tạo đúng 5 hình tam giác',
      'Xếp 4 hình vuông liền nhau thành một hàng ngang',
    ],
    correct: 'c',
    explanation:
      'Để dùng hết đúng 12 que diêm tạo 5 hình tam giác: ghép 3 tam giác đều liên tiếp dùng 3 + 2 + 2 = 7 que (3 tam giác), hoặc 4 tam giác liên tiếp dùng 3 + 2 + 2 + 2 = 9 que (4 tam giác) cộng thêm 1 tam giác đều rời (3 que) = đúng 12 que và 5 tam giác (hoặc 1 hình thoi 2 tam giác = 5 que + 2 tam giác ghép chung cạnh = 4 que + 1 tam giác rời = 3 que → 12 que, 5 tam giác).',
    hints: [
      'Mỗi tam giác đều rời cần 3 que; mỗi tam giác ghép thêm chung 1 cạnh chỉ cần thêm 2 que.',
      'Nếu dùng 12 que mà không ghép chung cạnh nào thì chỉ tạo được 12 : 3 = 4 tam giác.',
      'Ghép chung cạnh 3 lần (tiết kiệm 3 que) sẽ tạo được 5 tam giác bằng đúng 12 que diêm.',
    ],
    rubricGuide: 'Chọn C (dùng đúng 12 que diêm xếp thành 5 hình tam giác bằng cách ghép chung cạnh).',
  }),
];
