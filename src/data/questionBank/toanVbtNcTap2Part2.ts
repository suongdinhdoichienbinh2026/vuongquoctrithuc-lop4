import { Question } from '../../types/curriculum';
import { vbtEssay, vbtFill, vbtMatch, vbtMc, vbtTf } from './toanVbtNcTap2Helpers';

/**
 * Vở bài tập nâng cao Toán 4 – Tập Hai (KNTT)
 * Phần 2: Chủ đề 9 (Bài 49–52) & Chủ đề 10 (Bài 53–59)
 */
export const TOAN_VBT_NC_TAP2_PART2_QUESTIONS: Question[] = [
  // =========================================================================
  // CHỦ ĐỀ 9: LÀM QUEN VỚI YẾU TỐ THỐNG KÊ, XÁC SUẤT (Bài 49 – 52)
  // =========================================================================

  // --- BÀI 49: DÃY SỐ LIỆU THỐNG KÊ ---
  vbtFill({
    id: 'toan_vbtnc2_b49_01',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b49',
    difficulty: 'co_ban',
    prompt:
      'Bài 49 · Tiết 1 · Bài 1: Cho dãy số liệu về số quyển sách mà 5 bạn đọc được trong một tháng: 6 quyển; 9 quyển; 5 quyển; 12 quyển; 8 quyển. Điền số thích hợp vào chỗ chấm:',
    steps: [
      {
        label: 'a) Dãy số liệu trên có tất cả bao nhiêu số?',
        accepted: ['5', '5 số'],
        display: '5',
      },
      {
        label: 'b) Số quyển sách nhiều nhất một bạn đọc được là:',
        accepted: ['12', '12 quyển'],
        display: '12',
      },
      {
        label: 'c) Số quyển sách ít nhất một bạn đọc được là:',
        accepted: ['5', '5 quyển'],
        display: '5',
      },
      {
        label: 'd) Trung bình mỗi bạn đọc được bao nhiêu quyển sách?',
        accepted: ['8', '8 quyển'],
        display: '8',
      },
    ],
    hints: [
      'Đếm số lượng các số trong dãy: 6; 9; 5; 12; 8.',
      'Số lớn nhất là 12, số bé nhất là 5.',
      'Trung bình cộng = (6 + 9 + 5 + 12 + 8) : 5 = 40 : 5 = 8.',
    ],
    rubricGuide: 'Đọc đúng dãy số liệu thống kê và tính chính xác số trung bình cộng.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b49_02',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b49',
    difficulty: 'van_dung',
    prompt:
      'Bài 49 · Tiết 1 · Bài 3: Bảng dưới đây ghi lại chiều cao của 5 bạn trong tổ 1:\n\n| Tên bạn | An | Bình | Chi | Dũng | Hà |\n| --- | --- | --- | --- | --- | --- |\n| Chiều cao (cm) | 138 | 145 | 136 | 142 | 139 |\n\na) Viết dãy số liệu chiều cao của 5 bạn theo thứ tự từ bé đến lớn.\nb) Bạn nào cao nhất? Bạn nào thấp nhất? Bạn cao nhất hơn bạn thấp nhất bao nhiêu xăng-ti-mét?\nc) Tính chiều cao trung bình của 5 bạn trong tổ 1.',
    placeholder:
      'Bài làm:\na) Dãy số liệu từ bé đến lớn: ...\nb) Bạn cao nhất, thấp nhất và hiệu chiều cao: ...\nc) Chiều cao trung bình: ...',
    criteria: [
      {
        label: 'Sắp xếp đúng dãy số liệu từ bé đến lớn: 136; 138; 139; 142; 145',
        keywords: ['136', '138', '139', '142', '145'],
        minMatches: 4,
      },
      {
        label: 'Xác định đúng Bình cao nhất, Chi thấp nhất, hơn 9 cm',
        keywords: ['bình', 'chi', '9'],
        minMatches: 2,
      },
      {
        label: 'Tính đúng chiều cao trung bình là 140 cm',
        keywords: ['700', '140'],
        minMatches: 1,
      },
    ],
    modelAnswer:
      'Bài làm:\na) Dãy số liệu chiều cao theo thứ tự từ bé đến lớn:\n136 cm; 138 cm; 139 cm; 142 cm; 145 cm.\nb) Bạn cao nhất là Bình (145 cm), bạn thấp nhất là Chi (136 cm).\nBạn cao nhất hơn bạn thấp nhất là: 145 − 136 = 9 (cm).\nc) Chiều cao trung bình của 5 bạn là:\n(138 + 145 + 136 + 142 + 139) : 5 = 700 : 5 = 140 (cm).\nĐáp số: a) 136; 138; 139; 142; 145 (cm); b) Bình, Chi, 9 cm; c) 140 cm.',
    hints: [
      'So sánh 5 số 138, 145, 136, 142, 139 để sắp xếp từ bé đến lớn.',
      'Lấy số lớn nhất trừ số bé nhất để tìm hiệu chiều cao.',
      'Tính tổng 5 số liệu rồi chia cho 5 để tìm chiều cao trung bình.',
    ],
    rubricGuide: 'Sắp xếp đúng dãy số liệu và trả lời trọn vẹn cả 3 ý a, b, c.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b49_03',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b49',
    difficulty: 'nang_cao',
    prompt:
      'Bài 49 · Tiết 2 · Bài 4: Số cây xanh 4 lớp khối 4 trồng được trong Tết trồng cây lần lượt là: 4A trồng 32 cây, 4B trồng 38 cây, 4C trồng 35 cây, 4D trồng nhiều hơn trung bình cộng số cây của cả 4 lớp là 3 cây.\na) Tính tổng số cây của ba lớp 4A, 4B, 4C.\nb) Tính số cây lớp 4D trồng được và trung bình mỗi lớp trồng được bao nhiêu cây?',
    criteria: [
      {
        label: 'Tính đúng tổng số cây của 3 lớp 4A, 4B, 4C là 105 cây',
        keywords: ['105'],
      },
      {
        label: 'Tính đúng trung bình mỗi lớp trồng 36 cây',
        keywords: ['36'],
      },
      {
        label: 'Tính đúng lớp 4D trồng được 39 cây',
        keywords: ['39'],
      },
    ],
    modelAnswer:
      'Bài giải:\na) Tổng số cây của ba lớp 4A, 4B, 4C là:\n32 + 38 + 35 = 105 (cây)\nb) Vì lớp 4D trồng nhiều hơn trung bình cộng của cả 4 lớp là 3 cây nên 3 lần trung bình cộng số cây của cả 4 lớp là:\n105 + 3 = 108 (cây)\nTrung bình mỗi lớp trồng được số cây là:\n108 : 3 = 36 (cây)\nSố cây lớp 4D trồng được là:\n36 + 3 = 39 (cây)\nĐáp số: a) 105 cây; b) Lớp 4D: 39 cây; trung bình: 36 cây.',
    hints: [
      'Tính tổng số cây của 3 lớp 4A, 4B, 4C trước: 32 + 38 + 35.',
      'Vẽ sơ đồ: Tổng 4 lớp = 4 phần (mỗi phần là TBC); lớp 4D = 1 phần + 3 cây → tổng 3 lớp kia = 3 phần − 3 cây.',
      'Do đó 3 phần = 105 + 3 = 108, suy ra TBC = 108 : 3 = 36, lớp 4D = 36 + 3 = 39.',
    ],
    rubricGuide: 'Vận dụng phương pháp sơ đồ đoạn thẳng cho bài toán trung bình cộng nâng cao.',
  }),

  // --- BÀI 50: BIỂU ĐỒ CỘT ---
  vbtFill({
    id: 'toan_vbtnc2_b50_01',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b50',
    difficulty: 'co_ban',
    image: 'b50_t1_b1_bieu_do_hac_giay.svg',
    imageCaption: 'Biểu đồ số con hạc giấy các bạn đã gấp (Bài 50 · Tiết 1 · Bài 1)',
    prompt:
      'Bài 50 · Tiết 1 · Bài 1: Quan sát biểu đồ cột về số con hạc giấy các bạn đã gấp rồi điền đáp án đúng vào chỗ chấm:',
    steps: [
      {
        label: 'a) Bạn gấp được nhiều con hạc giấy nhất là:',
        accepted: ['Hùng', 'bạn Hùng'],
        display: 'Hùng',
      },
      {
        label: 'b) Bạn gấp được ít con hạc giấy nhất là:',
        accepted: ['Rô-bốt', 'Robot', 'Rô bốt'],
        display: 'Rô-bốt',
      },
      {
        label: 'c) Bạn Hùng gấp nhiều hơn bạn Rô-bốt bao nhiêu con hạc giấy?',
        accepted: ['10', '10 con'],
        display: '10',
      },
      {
        label: 'd) Cả 5 bạn gấp được tất cả bao nhiêu con hạc giấy?',
        accepted: ['64', '64 con'],
        display: '64',
      },
    ],
    hints: [
      'Đọc số ghi trên đỉnh từng cột: Nam 10, Việt 11, Mai 15, Rô-bốt 9, Hùng 19.',
      'Hùng nhiều nhất (19 con), Rô-bốt ít nhất (9 con), hiệu là 19 − 9 = 10 con.',
      'Tổng số con hạc giấy = 10 + 11 + 15 + 9 + 19 = 64 con.',
    ],
    rubricGuide: 'Đọc số liệu chính xác trên biểu đồ cột và thực hiện phép cộng, trừ.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b50_02',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b50',
    difficulty: 'van_dung',
    image: 'b50_t1_b2_bieu_do_diem_10.svg',
    imageCaption: 'Biểu đồ số điểm 10 môn Toán của các lớp khối 4 (Bài 50 · Tiết 1 · Bài 2)',
    prompt:
      'Bài 50 · Tiết 1 · Bài 2: Dựa vào biểu đồ cột về số điểm 10 môn Toán của các lớp khối 4, trả lời các câu hỏi sau:\na) Những lớp nào có cùng số điểm 10? Đó là bao nhiêu điểm 10?\nb) Lớp nào có nhiều điểm 10 nhất? Lớp nào có ít điểm 10 nhất?\nc) Trung bình mỗi lớp khối 4 đạt được bao nhiêu điểm 10 môn Toán?',
    criteria: [
      {
        label: 'Nêu đúng lớp 4A và 4C cùng có 8 điểm 10',
        keywords: ['4a', '4c', '8'],
        minMatches: 3,
      },
      {
        label: 'Nêu đúng lớp 4G nhiều nhất (10) và lớp 4D ít nhất (6)',
        keywords: ['4g', '4d'],
        minMatches: 2,
      },
      {
        label: 'Tính đúng tổng 48 điểm 10 và trung bình mỗi lớp 8 điểm 10',
        keywords: ['48', '8'],
        minMatches: 2,
      },
    ],
    modelAnswer:
      'Bài giải:\na) Lớp 4A và lớp 4C có cùng số điểm 10, mỗi lớp có 8 điểm 10.\nb) Lớp 4G có nhiều điểm 10 nhất (10 điểm 10). Lớp 4D có ít điểm 10 nhất (6 điểm 10).\nc) Tổng số điểm 10 của cả 6 lớp khối 4 là:\n8 + 9 + 8 + 6 + 7 + 10 = 48 (điểm 10)\nTrung bình mỗi lớp khối 4 đạt được số điểm 10 là:\n48 : 6 = 8 (điểm 10)\nĐáp số: a) 4A và 4C (8 điểm 10); b) 4G nhiều nhất, 4D ít nhất; c) 8 điểm 10.',
    hints: [
      'Đọc số liệu 6 lớp: 4A: 8; 4B: 9; 4C: 8; 4D: 6; 4E: 7; 4G: 10.',
      'Tìm hai cột có chiều cao bằng nhau; tìm cột cao nhất và thấp nhất.',
      'Tổng số điểm 10 của 6 lớp là 48, chia cho 6 lớp được trung bình 8 điểm 10.',
    ],
    rubricGuide: 'Khai thác dữ liệu từ biểu đồ cột và trình bày lời giải rõ ràng.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b50_03',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b50',
    difficulty: 'van_dung',
    image: 'b50_t1_b3_bieu_do_hoa_viec_tot.svg',
    imageCaption: 'Biểu đồ số bông hoa việc tốt của các lớp khối 4 (Bài 50 · Tiết 1 · Bài 3)',
    prompt:
      'Bài 50 · Tiết 1 · Bài 3: Quan sát biểu đồ số bông hoa việc tốt của các lớp khối 4 rồi thực hiện yêu cầu:\na) Tính tổng số bông hoa việc tốt của cả 6 lớp khối 4.\nb) Trung bình mỗi lớp làm được bao nhiêu bông hoa việc tốt?\nc) Có bao nhiêu lớp đạt số bông hoa việc tốt nhiều hơn mức trung bình của cả khối? Kể tên các lớp đó.',
    criteria: [
      {
        label: 'Tính đúng tổng số bông hoa việc tốt là 240 bông hoa',
        keywords: ['240'],
      },
      {
        label: 'Tính đúng trung bình mỗi lớp là 40 bông hoa',
        keywords: ['40'],
      },
      {
        label: 'Xác định đúng 3 lớp nhiều hơn mức trung bình là 4A, 4C, 4G',
        keywords: ['4a', '4c', '4g'],
        minMatches: 3,
      },
    ],
    modelAnswer:
      'Bài giải:\na) Tổng số bông hoa việc tốt của cả 6 lớp khối 4 là:\n42 + 36 + 42 + 40 + 34 + 46 = 240 (bông hoa)\nb) Trung bình mỗi lớp đạt được số bông hoa việc tốt là:\n240 : 6 = 40 (bông hoa)\nc) Các lớp có số bông hoa nhiều hơn mức trung bình (nhiều hơn 40 bông) gồm 3 lớp: lớp 4A (42 bông), lớp 4C (42 bông) và lớp 4G (46 bông).\nĐáp số: a) 240 bông hoa; b) 40 bông hoa; c) 3 lớp (4A, 4C, 4G).',
    hints: [
      'Cộng số bông hoa của 6 lớp: 42 + 36 + 42 + 40 + 34 + 46.',
      'Chia tổng 240 cho 6 lớp để tìm mức trung bình (40 bông).',
      'Lưu ý lớp 4D đạt đúng 40 bông (bằng mức trung bình, không nhiều hơn).',
    ],
    rubricGuide: 'Tính đúng tổng, trung bình cộng và so sánh chính xác với mức trung bình.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b50_04',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b50',
    difficulty: 'van_dung',
    image: 'b50_t2_b1_bieu_do_khach_mua.svg',
    imageCaption: 'Biểu đồ số lượt khách mua hàng trong tuần (Bài 50 · Tiết 2 · Bài 1)',
    prompt:
      'Bài 50 · Tiết 2 · Bài 1: Dựa vào biểu đồ cột số lượt khách mua hàng trong tuần của một cửa hàng:\na) Hai ngày cuối tuần (Thứ Bảy và Chủ nhật) có tất cả bao nhiêu lượt khách mua hàng?\nb) Năm ngày đầu tuần (từ Thứ Hai đến Thứ Sáu) có tất cả bao nhiêu lượt khách mua hàng?\nc) Trung bình mỗi ngày trong tuần cửa hàng đón bao nhiêu lượt khách mua hàng?',
    criteria: [
      {
        label: 'Tính đúng hai ngày cuối tuần có 182 lượt khách',
        keywords: ['182'],
      },
      {
        label: 'Tính đúng năm ngày đầu tuần có 182 lượt khách',
        keywords: ['182'],
      },
      {
        label: 'Tính đúng tổng cả tuần 364 lượt và trung bình mỗi ngày 52 lượt khách',
        keywords: ['364', '52'],
        minMatches: 2,
      },
    ],
    modelAnswer:
      'Bài giải:\na) Hai ngày cuối tuần có tất cả số lượt khách là:\n91 + 91 = 182 (lượt)\nb) Năm ngày đầu tuần có tất cả số lượt khách là:\n40 + 42 + 30 + 35 + 35 = 182 (lượt)\nc) Tổng số lượt khách trong cả tuần là:\n182 + 182 = 364 (lượt)\nTrung bình mỗi ngày cửa hàng đón số lượt khách là:\n364 : 7 = 52 (lượt)\nĐáp số: a) 182 lượt; b) 182 lượt; c) 52 lượt khách.',
    hints: [
      'Thứ Bảy: 91 lượt, Chủ nhật: 91 lượt → 91 + 91 = 182 lượt.',
      'Thứ Hai đến Thứ Sáu: 40 + 42 + 30 + 35 + 35 = 182 lượt.',
      'Cả tuần có 7 ngày: (182 + 182) : 7 = 364 : 7 = 52 lượt/ngày.',
    ],
    rubricGuide: 'Tổng hợp số liệu theo nhóm ngày và tính trung bình cộng cả tuần.',
  }),
  vbtFill({
    id: 'toan_vbtnc2_b50_05',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b50',
    difficulty: 'co_ban',
    image: 'b50_t2_b2_bieu_do_nang_nong.svg',
    imageCaption: 'Biểu đồ số ngày nắng nóng từ tháng 4 đến tháng 7 (Bài 50 · Tiết 2 · Bài 2)',
    prompt:
      'Bài 50 · Tiết 2 · Bài 2: Quan sát biểu đồ số ngày nắng nóng từ tháng 4 đến tháng 7 tại một địa phương rồi điền vào chỗ chấm:',
    steps: [
      {
        label: 'a) Tháng có nhiều ngày nắng nóng nhất là:',
        accepted: ['Tháng 6', 'tháng 6', '6'],
        display: 'Tháng 6',
      },
      {
        label: 'b) Tháng 6 có nhiều hơn tháng 4 bao nhiêu ngày nắng nóng?',
        accepted: ['15', '15 ngày'],
        display: '15',
      },
      {
        label: 'c) Cả bốn tháng có tất cả bao nhiêu ngày nắng nóng?',
        accepted: ['96', '96 ngày'],
        display: '96',
      },
      {
        label: 'd) Trung bình mỗi tháng (từ tháng 4 đến tháng 7) có bao nhiêu ngày nắng nóng?',
        accepted: ['24', '24 ngày'],
        display: '24',
      },
    ],
    hints: [
      'Đọc số liệu 4 tháng: Tháng 4: 14 ngày; Tháng 5: 28 ngày; Tháng 6: 29 ngày; Tháng 7: 25 ngày.',
      'Hiệu số ngày nắng nóng giữa tháng 6 và tháng 4: 29 − 14 = 15 ngày.',
      'Tổng = 14 + 28 + 29 + 25 = 96 ngày; trung bình = 96 : 4 = 24 ngày.',
    ],
    rubricGuide: 'Đọc đúng dữ liệu biểu đồ cột và tính tổng, hiệu, trung bình cộng.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b50_06',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b50',
    difficulty: 'nang_cao',
    image: 'b50_t2_b3_bieu_do_bach_thao.svg',
    imageCaption: 'Biểu đồ số lượt khách tham quan Công viên Bách Thảo (Bài 50 · Tiết 2 · Bài 3)',
    prompt:
      'Bài 50 · Tiết 2 · Bài 3: Quan sát biểu đồ số lượt khách tham quan Công viên Bách Thảo trong một tuần:\na) Ngày nào có số lượt khách đông nhất? Vì sao ngày đó có thể đông đột biến hơn cả cuối tuần?\nb) Tính tổng số lượt khách tham quan công viên trong cả tuần.\nc) Trung bình mỗi ngày công viên đón bao nhiêu lượt khách?',
    criteria: [
      {
        label: 'Nêu đúng Thứ Năm đông khách nhất với 1 400 lượt',
        keywords: ['thứ năm', '1400', '1 400'],
        minMatches: 2,
      },
      {
        label: 'Tính đúng tổng số lượt khách cả tuần là 3 900 lượt',
        keywords: ['3900', '3 900'],
      },
      {
        label: 'Tính đúng phép chia trung bình (hoặc tổng 7 ngày trừ/ước lượng); nhận xét hợp lí',
        keywords: ['557', 'dư 1', '3900 : 7', '3 900 : 7', 'lễ', 'tham quan', 'học sinh'],
        minMatches: 1,
      },
    ],
    modelAnswer:
      'Bài giải:\na) Thứ Năm có số lượt khách tham quan đông nhất (1 400 lượt). Ngày này có thể đông đột biến vì trùng dịp ngày lễ hoặc có nhiều đoàn học sinh đi tham quan ngoại khóa.\nb) Tổng số lượt khách tham quan công viên trong cả tuần là:\n200 + 250 + 300 + 1 400 + 200 + 750 + 800 = 3 900 (lượt)\nc) Ta có: 3 900 : 7 = 557 (dư 1). Vậy trung bình mỗi ngày công viên đón khoảng 557 lượt khách (riêng hai ngày cuối tuần Thứ Bảy và Chủ nhật đón 750 + 800 = 1 550 lượt khách).\nĐáp số: a) Thứ Năm (1 400 lượt); b) 3 900 lượt; c) khoảng 557 lượt/ngày.',
    hints: [
      'Cộng số lượt khách từng ngày: 200 + 250 + 300 + 1 400 + 200 + 750 + 800.',
      'Nhóm tròn trăm để tính nhanh: (200 + 800) + (250 + 750) + (300 + 200) + 1 400 = 1 000 + 1 000 + 500 + 1 400 = 3 900.',
      'Chia 3 900 cho 7 ngày được 557 (dư 1).',
    ],
    rubricGuide: 'Đọc biểu đồ cột có thang chia lớn và biết giải thích thực tế số liệu bất thường.',
  }),

  // --- BÀI 51: SỐ LẦN XUẤT HIỆN CỦA MỘT SỰ KIỆN ---
  vbtEssay({
    id: 'toan_vbtnc2_b51_01',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b51',
    difficulty: 'co_ban',
    image: 'b51_t2_b1_bang_kiem_oan_tu_ti.svg',
    imageCaption: 'Bảng kiểm đếm số lượt thắng trò chơi oẳn tù tì (Bài 51 · Tiết 2 · Bài 1)',
    prompt:
      'Bài 51 · Tiết 2 · Bài 1: Rô-bốt và Mai chơi trò chơi oẳn tù tì nhiều lượt (không tính các lượt hòa) và ghi lại số lượt thắng vào bảng kiểm đếm như hình vẽ.\na) Đếm số gạch kiểm đếm và cho biết mỗi bạn đã thắng bao nhiêu lượt.\nb) Rô-bốt thắng nhiều hơn Mai bao nhiêu lượt?\nc) Hai bạn đã chơi tổng cộng bao nhiêu lượt phân thắng bại?',
    criteria: [
      {
        label: 'Đếm đúng Rô-bốt thắng 14 lượt và Mai thắng 5 lượt',
        keywords: ['14', '5'],
        minMatches: 2,
      },
      {
        label: 'Tính đúng Rô-bốt thắng nhiều hơn Mai 9 lượt',
        keywords: ['9'],
      },
      {
        label: 'Tính đúng tổng cộng 19 lượt',
        keywords: ['19'],
      },
    ],
    modelAnswer:
      'Bài giải:\na) Dựa vào bảng kiểm đếm (mỗi bó gạch chéo gồm 5 lượt):\n- Rô-bốt thắng: 5 + 5 + 4 = 14 (lượt).\n- Mai thắng: 5 (lượt).\nb) Rô-bốt thắng nhiều hơn Mai số lượt là:\n14 − 5 = 9 (lượt).\nc) Hai bạn đã chơi tổng cộng số lượt phân thắng bại là:\n14 + 5 = 19 (lượt).\nĐáp số: a) Rô-bốt: 14 lượt, Mai: 5 lượt; b) 9 lượt; c) 19 lượt.',
    hints: [
      'Mỗi bó gồm 4 gạch thẳng và 1 gạch chéo biểu diễn 5 lượt.',
      'Rô-bốt có 2 bó 5 và 4 gạch lẻ → 14 lượt; Mai có 1 bó 5 → 5 lượt.',
      'Hiệu = 14 − 5 = 9 lượt; Tổng = 14 + 5 = 19 lượt.',
    ],
    rubricGuide: 'Đọc chính xác bảng kiểm đếm bằng vạch gạch (tally marks).',
  }),
  vbtTf({
    id: 'toan_vbtnc2_b51_02',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b51',
    difficulty: 'van_dung',
    image: 'b51_t2_b3_vong_quay.svg',
    imageCaption: 'Vòng quay may mắn chia 6 phần bằng nhau (Bài 51 · Tiết 2 · Bài 3)',
    prompt:
      'Bài 51 · Tiết 2 · Bài 3: Quan sát vòng quay may mắn gồm 6 phần bằng nhau ghi các số 1, 1, 1, 2, 3, 4. Quay vòng quay một lần rồi xét các khẳng định sau (ghi Đ nếu đúng, S nếu sai):',
    items: [
      {
        text: 'a) Kim có thể dừng lại ở ô ghi số 1, số 2, số 3 hoặc số 4.',
        isTrue: true,
        explanation: 'Đúng vì trên vòng quay có đầy đủ các ô ghi số 1, 2, 3, 4.',
      },
      {
        text: 'b) Kim có thể dừng lại ở ô ghi số 5.',
        isTrue: false,
        explanation: 'Sai vì trên vòng quay không có ô nào ghi số 5 (không thể xảy ra).',
      },
      {
        text: 'c) Khi quay nhiều lần, khả năng kim dừng ở ô ghi số 1 lớn hơn khả năng dừng ở ô ghi số 4.',
        isTrue: true,
        explanation: 'Đúng vì có 3 ô ghi số 1 trong khi chỉ có 1 ô ghi số 4.',
      },
      {
        text: 'd) Chắc chắn kim luôn dừng lại ở ô ghi số 1.',
        isTrue: false,
        explanation: 'Sai vì kim vẫn có thể dừng ở các ô ghi số 2, 3 hoặc 4.',
      },
    ],
    hints: [
      'Đếm số lượng từng chữ số xuất hiện trên 6 phần của vòng quay: ba số 1, một số 2, một số 3, một số 4.',
      'Sự kiện có số phần nhiều hơn sẽ có khả năng xuất hiện cao hơn, nhưng không phải chắc chắn.',
      'Số 5 không có trên vòng quay nên không thể xuất hiện.',
    ],
    rubricGuide: 'Phân biệt chính xác các khả năng: chắc chắn, có thể, không thể và so sánh khả năng xảy ra.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b51_03',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b51',
    difficulty: 'van_dung',
    prompt:
      'Bài 51 · Tiết 1 · Bài 2: Tung một đồng xu 20 lần liên tiếp, Nam ghi lại thấy mặt sấp (S) xuất hiện 11 lần, còn lại là mặt ngửa (N).\na) Mặt ngửa (N) xuất hiện bao nhiêu lần?\nb) Mặt sấp xuất hiện nhiều hơn mặt ngửa bao nhiêu lần?\nc) Nếu tung tiếp 1 lần nữa, mặt nào có thể xuất hiện?',
    criteria: [
      {
        label: 'Tính đúng mặt ngửa xuất hiện 9 lần',
        keywords: ['9'],
      },
      {
        label: 'Tính đúng mặt sấp nhiều hơn mặt ngửa 2 lần',
        keywords: ['2'],
      },
      {
        label: 'Nêu đúng có thể xuất hiện mặt sấp hoặc mặt ngửa',
        keywords: ['sấp', 'ngửa'],
        minMatches: 2,
      },
    ],
    modelAnswer:
      'Bài giải:\na) Số lần mặt ngửa (N) xuất hiện là:\n20 − 11 = 9 (lần)\nb) Mặt sấp xuất hiện nhiều hơn mặt ngửa số lần là:\n11 − 9 = 2 (lần)\nc) Khi tung tiếp 1 lần nữa, có thể xuất hiện mặt sấp hoặc mặt ngửa.\nĐáp số: a) 9 lần; b) 2 lần; c) Mặt sấp hoặc mặt ngửa.',
    hints: [
      'Tổng số lần tung là 20, trừ đi 11 lần mặt sấp sẽ ra số lần mặt ngửa.',
      'Lấy số lần mặt sấp trừ số lần mặt ngửa: 11 − 9 = 2.',
      'Mỗi lần tung đồng xu chỉ có 2 khả năng: mặt sấp hoặc mặt ngửa.',
    ],
    rubricGuide: 'Hiểu số lần xuất hiện của một sự kiện trong phép thử ngẫu nhiên.',
  }),

  // --- BÀI 52: LUYỆN TẬP CHUNG (CHỦ ĐỀ 9) ---
  vbtEssay({
    id: 'toan_vbtnc2_b52_01',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b52',
    difficulty: 'van_dung',
    image: 'b52_b3_bieu_do_di_muon.svg',
    imageCaption: 'Biểu đồ số học sinh đi học muộn trong tuần của 5 lớp (Bài 52 · Bài 3)',
    prompt:
      'Bài 52 · Bài 3: Quan sát biểu đồ cột ghi lại số học sinh đi học muộn trong một tuần của 5 lớp (2A, 3B, 4A, 4D, 5C):\na) Lớp nào có ít học sinh đi học muộn nhất? Lớp nào có nhiều học sinh đi học muộn nhất?\nb) Tổng số học sinh đi học muộn của cả 5 lớp là bao nhiêu em?\nc) Trung bình mỗi lớp có bao nhiêu học sinh đi học muộn? Em có lời khuyên gì để giúp các bạn khắc phục tình trạng đi học muộn?',
    criteria: [
      {
        label: 'Nêu đúng 4A ít nhất (2 học sinh) và 3B nhiều nhất (7 học sinh)',
        keywords: ['4a', '3b'],
        minMatches: 2,
      },
      {
        label: 'Tính đúng tổng số học sinh đi muộn là 20 học sinh',
        keywords: ['20'],
      },
      {
        label: 'Tính đúng trung bình mỗi lớp là 4 học sinh',
        keywords: ['4'],
      },
    ],
    modelAnswer:
      'Bài giải:\na) Lớp 4A có ít học sinh đi học muộn nhất (2 học sinh). Lớp 3B có nhiều học sinh đi học muộn nhất (7 học sinh).\nb) Tổng số học sinh đi học muộn của cả 5 lớp là:\n4 + 7 + 2 + 3 + 4 = 20 (học sinh)\nc) Trung bình mỗi lớp có số học sinh đi học muộn là:\n20 : 5 = 4 (học sinh)\nLời khuyên: Các bạn nên chuẩn bị sách vở từ tối hôm trước, đi ngủ đúng giờ và đặt báo thức dậy sớm hơn để đến lớp đúng giờ.\nĐáp số: a) Ít nhất: 4A, nhiều nhất: 3B; b) 20 học sinh; c) 4 học sinh.',
    hints: [
      'Đọc số liệu 5 lớp trên biểu đồ: 2A: 4; 3B: 7; 4A: 2; 4D: 3; 5C: 4.',
      'Tổng = 4 + 7 + 2 + 3 + 4 = 20 học sinh.',
      'Trung bình mỗi lớp = 20 : 5 = 4 học sinh.',
    ],
    rubricGuide: 'Đọc biểu đồ cột, tính tổng và trung bình cộng, rút ra nhận xét thực tế.',
  }),
  vbtMc({
    id: 'toan_vbtnc2_b52_02',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b52',
    difficulty: 'van_dung',
    prompt:
      'Bài 52 · Bài 2: Trong một chiếc hộp kín có 4 viên bi xanh và 1 viên bi đỏ có kích thước giống nhau. Không nhìn vào hộp, lấy ngẫu nhiên cùng lúc 2 viên bi. Sự kiện nào sau đây CHẮC CHẮN xảy ra?',
    options: [
      'A. Cả 2 viên bi lấy ra đều màu đỏ.',
      'B. Có ít nhất 1 viên bi lấy ra màu xanh.',
      'C. Cả 2 viên bi lấy ra đều màu xanh.',
      'D. Có đúng 1 viên bi màu đỏ.',
    ],
    correct: 'b',
    explanation:
      'Trong hộp chỉ có duy nhất 1 viên bi đỏ nên khi lấy ra 2 viên bi thì có thể được (2 xanh) hoặc (1 xanh, 1 đỏ). Trong cả hai trường hợp đều CHẮC CHẮN có ít nhất 1 viên bi màu xanh.',
    hints: [
      'Hộp chỉ có 1 viên bi đỏ nên không thể lấy ra 2 viên bi đỏ.',
      'Liệt kê mọi kết quả có thể khi lấy 2 viên: (2 xanh) hoặc (1 xanh, 1 đỏ).',
      'Cả 2 trường hợp đều có ít nhất 1 viên bi màu xanh.',
    ],
    rubricGuide: 'Phân tích đủ mọi trường hợp có thể xảy ra để xác định sự kiện chắc chắn.',
  }),

  // =========================================================================
  // CHỦ ĐỀ 10: PHÂN SỐ (Bài 53 – 59)
  // =========================================================================

  // --- BÀI 53: KHÁI NIỆM PHÂN SỐ ---
  vbtFill({
    id: 'toan_vbtnc2_b53_01',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b53',
    difficulty: 'co_ban',
    image: 'b53_t1_b1_to_mau_phan_so.svg',
    imageCaption: 'Bốn hình được chia thành các phần bằng nhau và tô màu (Bài 53 · Tiết 1 · Bài 1)',
    prompt:
      'Bài 53 · Tiết 1 · Bài 1: Quan sát hình vẽ rồi viết phân số chỉ phần đã tô màu của mỗi hình (dạng a/b):',
    steps: [
      {
        label: 'Hình a (tô màu mấy phần của hình tròn?):',
        accepted: ['3/8'],
        display: '3/8',
      },
      {
        label: 'Hình b (tô màu mấy phần của hình chữ nhật?):',
        accepted: ['4/8', '1/2'],
        display: '4/8',
      },
      {
        label: 'Hình c (tô màu mấy phần của băng giấy?):',
        accepted: ['3/5'],
        display: '3/5',
      },
      {
        label: 'Hình d (tô màu mấy phần của hình tròn?):',
        accepted: ['1/5'],
        display: '1/5',
      },
    ],
    hints: [
      'Mẫu số là tổng số phần bằng nhau của cả hình; tử số là số phần đã tô màu.',
      'Hình a chia 8 phần tô 3 phần → 3/8; Hình b chia 8 ô tô 4 ô → 4/8.',
      'Hình c chia 5 phần tô 3 phần → 3/5; Hình d chia 5 phần tô 1 phần → 1/5.',
    ],
    rubricGuide: 'Nhận biết tử số và mẫu số từ mô hình trực quan.',
  }),
  vbtMatch({
    id: 'toan_vbtnc2_b53_02',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b53',
    difficulty: 'co_ban',
    leftTitle: 'Cách đọc phân số',
    rightTitle: 'Viết phân số',
    prompt: 'Bài 53 · Tiết 2 · Bài 2: Nối cách đọc phân số ở Cột A với phân số viết đúng tương ứng ở Cột B:',
    pairs: [
      ['Năm phần bảy', '5/7'],
      ['Chín phần mười một', '9/11'],
      ['Mười ba phần hai mươi', '13/20'],
      ['Bảy phần mười lăm', '7/15'],
    ],
    hints: [
      'Số đọc trước chữ "phần" là tử số (viết trên dấu gạch ngang).',
      'Số đọc sau chữ "phần" là mẫu số (viết dưới dấu gạch ngang).',
      'Kiểm tra từng cặp đọc – viết tương ứng.',
    ],
    rubricGuide: 'Đọc và viết thành thạo phân số cơ bản.',
  }),

  // --- BÀI 54: PHÂN SỐ VÀ PHÉP CHIA SỐ TỰ NHIÊN ---
  vbtFill({
    id: 'toan_vbtnc2_b54_01',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b54',
    difficulty: 'co_ban',
    image: 'b54_t2_b3_can_dia_phan_so.svg',
    imageCaption: 'Hai cân đĩa ở trạng thái thăng bằng (Bài 54 · Tiết 2 · Bài 3)',
    prompt:
      'Bài 54 · Tiết 2 · Bài 3: Quan sát hai cân đĩa đang thăng bằng trong hình vẽ. Viết phân số thích hợp chỉ cân nặng của mỗi vật:',
    steps: [
      {
        label: 'a) Cân nặng của túi gạo là (đơn vị: kg):',
        accepted: ['2/4', '1/2', '2/4 kg', '1/2 kg'],
        display: '2/4 (hoặc 1/2)',
      },
      {
        label: 'b) Cân nặng của quả dưa là (đơn vị: kg):',
        accepted: ['3/3', '1', '3/3 kg', '1 kg'],
        display: '3/3 (hoặc 1)',
      },
    ],
    hints: [
      'Khi cân thăng bằng, cân nặng của vật bằng tổng cân nặng các quả cân ở đĩa bên kia.',
      'Túi gạo bằng 2 quả cân 1/4 kg → 2/4 kg (tức 1/2 kg).',
      'Quả dưa bằng 3 quả cân 1/3 kg → 3/3 kg (tức 1 kg).',
    ],
    rubricGuide: 'Biểu diễn khối lượng theo phân số và nhận biết phân số bằng 1.',
  }),
  vbtFill({
    id: 'toan_vbtnc2_b54_02',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b54',
    difficulty: 'van_dung',
    image: 'b54_t2_b5_doan_thang_ab_cd.svg',
    imageCaption: 'So sánh độ dài các đoạn thẳng AB, CD, MN (Bài 54 · Tiết 2 · Bài 5)',
    prompt:
      'Bài 54 · Tiết 2 · Bài 5: Quan sát hình vẽ các đoạn thẳng AB, CD, MN được chia thành các phần bằng nhau rồi viết phân số thích hợp vào chỗ chấm:',
    steps: [
      {
        label: 'a) Độ dài đoạn thẳng CD bằng mấy phần độ dài đoạn thẳng AB?',
        accepted: ['3/4'],
        display: '3/4',
      },
      {
        label: 'b) Độ dài đoạn thẳng MN bằng mấy phần độ dài đoạn thẳng AB?',
        accepted: ['5/4'],
        display: '5/4',
      },
      {
        label: 'c) Độ dài đoạn thẳng CD bằng mấy phần độ dài đoạn thẳng MN?',
        accepted: ['3/5'],
        display: '3/5',
      },
    ],
    hints: [
      'Đếm số phần bằng nhau trên từng đoạn thẳng: AB gồm 4 phần, CD gồm 3 phần, MN gồm 5 phần.',
      'So với AB (4 phần): CD bằng 3/4 độ dài AB; MN bằng 5/4 độ dài AB.',
      'So với MN (5 phần): CD bằng 3/5 độ dài MN.',
    ],
    rubricGuide: 'Dùng phân số biểu thị tỉ số độ dài hai đoạn thẳng trực quan.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b54_03',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b54',
    difficulty: 'van_dung',
    prompt:
      'Bài 54 · Tiết 1 · Bài 4: Có 5 cái bánh giống nhau chia đều cho 4 bạn nhỏ. Hỏi mỗi bạn nhận được bao nhiêu phần của cái bánh? Hãy trình bày phép chia viết dưới dạng phân số và giải thích vì sao phân số đó lớn hơn 1.',
    criteria: [
      {
        label: 'Viết đúng phép chia 5 : 4 = 5/4 (cái bánh)',
        keywords: ['5/4', '5 : 4'],
        minMatches: 1,
      },
      {
        label: 'Giải thích đúng vì tử số 5 lớn hơn mẫu số 4 (mỗi bạn được hơn 1 cái bánh)',
        keywords: ['lớn hơn', 'tử số', 'mẫu số', '1 cái'],
        minMatches: 2,
      },
    ],
    modelAnswer:
      'Bài giải:\nChia đều 5 cái bánh cho 4 bạn, mỗi bạn nhận được số phần cái bánh là:\n5 : 4 = 5/4 (cái bánh).\nPhân số 5/4 lớn hơn 1 vì tử số (5) lớn hơn mẫu số (4) — nghĩa là mỗi bạn nhận được 1 cái bánh nguyên và thêm 1/4 cái bánh nữa.\nĐáp số: 5/4 cái bánh.',
    hints: [
      'Thương của phép chia số tự nhiên a cho số tự nhiên b (b khác 0) viết là phân số a/b.',
      '5 : 4 = 5/4.',
      'Phân số có tử số lớn hơn mẫu số thì lớn hơn 1.',
    ],
    rubricGuide: 'Liên hệ phép chia số tự nhiên với phân số và so sánh phân số với 1.',
  }),

  // --- BÀI 55: TÍNH CHẤT CƠ BẢN CỦA PHÂN SỐ ---
  vbtFill({
    id: 'toan_vbtnc2_b55_01',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b55',
    difficulty: 'van_dung',
    image: 'b55_t2_b3_xoai_cam_phan_so.svg',
    imageCaption: 'Tìm số thích hợp thay cho quả xoài và quả cam (Bài 55 · Tiết 2 · Bài 3)',
    prompt:
      'Bài 55 · Tiết 2 · Bài 3: Quan sát đẳng thức phân số trong hình vẽ: 3/10 = Xoài/20 = Cam/50. Tìm số thích hợp thay cho mỗi loại quả:',
    steps: [
      {
        label: 'a) Số thích hợp thay cho quả xoài là:',
        accepted: ['6'],
        display: '6',
      },
      {
        label: 'b) Số thích hợp thay cho quả cam là:',
        accepted: ['15'],
        display: '15',
      },
      {
        label: 'c) Tổng hai số thay cho quả xoài và quả cam là:',
        accepted: ['21'],
        display: '21',
      },
    ],
    hints: [
      'Áp dụng tính chất cơ bản của phân số: nhân cả tử số và mẫu số với cùng một số tự nhiên khác 0.',
      '10 × 2 = 20 nên Xoài = 3 × 2 = 6.',
      '10 × 5 = 50 nên Cam = 3 × 5 = 15. Tổng = 6 + 15 = 21.',
    ],
    rubricGuide: 'Vận dụng tính chất cơ bản của phân số để tìm tử số chưa biết.',
  }),
  vbtFill({
    id: 'toan_vbtnc2_b55_02',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b55',
    difficulty: 'co_ban',
    prompt:
      'Bài 55 · Tiết 1 · Bài 2: Áp dụng tính chất cơ bản của phân số, điền số tự nhiên thích hợp vào chỗ chấm:\na) 4/7 = .../28\nb) 36/48 = .../4\nc) 5/9 = 35/...\nd) 45/60 = 3/...',
    steps: [
      { label: 'a) 4/7 = (...)/28 → tử số là:', accepted: ['16'], display: '16' },
      { label: 'b) 36/48 = (...)/4 → tử số là:', accepted: ['3'], display: '3' },
      { label: 'c) 5/9 = 35/(...) → mẫu số là:', accepted: ['63'], display: '63' },
      { label: 'd) 45/60 = 3/(...) → mẫu số là:', accepted: ['4'], display: '4' },
    ],
    hints: [
      'a) 28 : 7 = 4 nên tử số = 4 × 4 = 16; b) 48 : 4 = 12 nên tử số = 36 : 12 = 3.',
      'c) 35 : 5 = 7 nên mẫu số = 9 × 7 = 63.',
      'd) 45 : 3 = 15 nên mẫu số = 60 : 15 = 4.',
    ],
    rubricGuide: 'Thành thạo cả nhân và chia cả tử và mẫu với cùng một số tự nhiên khác 0.',
  }),

  // --- BÀI 56: RÚT GỌN PHÂN SỐ ---
  vbtMatch({
    id: 'toan_vbtnc2_b56_01',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b56',
    difficulty: 'van_dung',
    image: 'b56_t2_b3_coc_nuoc_phan_so.svg',
    imageCaption: 'Sáu cốc nước ghi các phân số bằng nhau từng cặp (Bài 56 · Tiết 2 · Bài 3)',
    prompt:
      'Bài 56 · Tiết 2 · Bài 3: Quan sát sáu cốc nước ghi các phân số trong hình vẽ. Hãy nối mỗi phân số ở Cột A với phân số bằng nó ở Cột B:',
    leftTitle: 'Nhóm cốc nước 1',
    rightTitle: 'Nhóm cốc nước 2',
    pairs: [
      ['3/8', '21/56'],
      ['10/18', '15/27'],
      ['11/14', '22/28'],
    ],
    hints: [
      'Rút gọn các phân số ở hàng dưới về dạng tối giản rồi so sánh với hàng trên.',
      '21/56 = (21:7)/(56:7) = 3/8; 22/28 = (22:2)/(28:2) = 11/14.',
      '10/18 = 5/9 và 15/27 = (15:3)/(27:3) = 5/9 nên 10/18 = 15/27.',
    ],
    rubricGuide: 'Rút gọn phân số về tối giản để nhận ra các phân số bằng nhau.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b56_02',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b56',
    difficulty: 'nang_cao',
    prompt:
      'Bài 56 · Tiết 2 · Bài 5: Tính rồi rút gọn biểu thức sau thành phân số tối giản bằng cách thuận tiện nhất:\nA = (1 × 2 × 3 × 4 × 5 × 6 × 7) / (2 × 3 × 4 × 5 × 6 × 7 × 8)',
    placeholder:
      'Bài làm:\nTrình bày cách rút gọn các thừa số giống nhau ở tử số và mẫu số để tìm kết quả tối giản...',
    criteria: [
      {
        label: 'Chỉ ra việc cùng chia nhẩm tử số và mẫu số cho các thừa số chung 2, 3, 4, 5, 6, 7',
        keywords: ['rút gọn', 'thừa số', 'giống nhau', 'chia'],
        minMatches: 1,
      },
      {
        label: 'Tìm đúng phân số tối giản là 1/8',
        keywords: ['1/8'],
      },
    ],
    modelAnswer:
      'Bài làm:\nTa thấy cả tử số và mẫu số đều có các thừa số chung là 2, 3, 4, 5, 6, 7.\nCùng chia tử số và mẫu số cho các thừa số giống nhau đó, ta được:\nA = (1 × 2 × 3 × 4 × 5 × 6 × 7) / (2 × 3 × 4 × 5 × 6 × 7 × 8) = 1/8.\nĐáp số: 1/8.',
    hints: [
      'Không cần nhân hết các số ở tử số và mẫu số vì sẽ rất lớn.',
      'Quan sát thấy các thừa số 2, 3, 4, 5, 6, 7 xuất hiện ở cả tử số và mẫu số.',
      'Rút gọn trực tiếp các thừa số chung đó, tử số còn lại 1 và mẫu số còn lại 8 → 1/8.',
    ],
    rubricGuide: 'Vận dụng kĩ thuật rút gọn thừa số chung ở tử và mẫu — dạng nâng cao đặc trưng của VBT.',
  }),

  // --- BÀI 57: QUY ĐỒNG MẪU SỐ CÁC PHÂN SỐ ---
  vbtMc({
    id: 'toan_vbtnc2_b57_01',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b57',
    difficulty: 'co_ban',
    prompt:
      'Bài 57 · Tiết 1 · Bài 2: Khi quy đồng mẫu số ba phân số 1/2, 2/3 và 5/12, ta có thể chọn mẫu số chung bé nhất là bao nhiêu?',
    options: ['A. 6', 'B. 12', 'C. 24', 'D. 72'],
    correct: 'b',
    explanation:
      'Vì 12 chia hết cho 2 (12 : 2 = 6), chia hết cho 3 (12 : 3 = 4) và chia hết cho 12 nên mẫu số chung bé nhất là 12.',
    hints: [
      'Kiểm tra xem mẫu số lớn nhất (12) có chia hết cho hai mẫu số còn lại (2 và 3) không.',
      '12 : 2 = 6 và 12 : 3 = 4 đều là phép chia hết.',
      'Vậy chọn mẫu số chung bé nhất là 12.',
    ],
    rubricGuide: 'Chọn mẫu số chung gọn nhất khi một mẫu số chia hết cho các mẫu số kia.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b57_02',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b57',
    difficulty: 'van_dung',
    prompt:
      'Bài 57 · Tiết 2 · Bài 3: Quy đồng mẫu số các phân số sau (chọn mẫu số chung nhỏ nhất):\na) 3/4 và 7/12\nb) 2/5, 3/10 và 11/20\nc) Rút gọn rồi quy đồng mẫu số hai phân số 12/18 và 15/25.',
    placeholder: 'Bài làm:\na) ...\nb) ...\nc) ...',
    criteria: [
      {
        label: 'Quy đồng đúng câu a: 3/4 = 9/12 và giữ nguyên 7/12',
        keywords: ['9/12', '7/12'],
        minMatches: 2,
      },
      {
        label: 'Quy đồng đúng câu b: 8/20, 6/20 và 11/20',
        keywords: ['8/20', '6/20', '11/20'],
        minMatches: 2,
      },
      {
        label: 'Rút gọn đúng 2/3 và 3/5 rồi quy đồng thành 10/15 và 9/15',
        keywords: ['10/15', '9/15'],
        minMatches: 2,
      },
    ],
    modelAnswer:
      'Bài làm:\na) Chọn mẫu số chung là 12:\n3/4 = (3 × 3)/(4 × 3) = 9/12; giữ nguyên phân số 7/12.\nVậy quy đồng được 9/12 và 7/12.\nb) Chọn mẫu số chung là 20:\n2/5 = (2 × 4)/(5 × 4) = 8/20;\n3/10 = (3 × 2)/(10 × 2) = 6/20;\ngiữ nguyên phân số 11/20.\nVậy quy đồng được 8/20; 6/20 và 11/20.\nc) Rút gọn trước:\n12/18 = 2/3 và 15/25 = 3/5.\nChọn mẫu số chung là 15:\n2/3 = 10/15 và 3/5 = 9/15.\nVậy quy đồng được 10/15 và 9/15.',
    hints: [
      'Câu a: 12 : 4 = 3 → nhân cả tử và mẫu của 3/4 với 3.',
      'Câu b: 20 chia hết cho 5 và 10 → chọn MSC = 20.',
      'Câu c: rút gọn 12/18 = 2/3 và 15/25 = 3/5 trước, rồi quy đồng với MSC = 15.',
    ],
    rubricGuide: 'Trình bày rõ ràng bước chọn mẫu số chung, rút gọn trước khi quy đồng.',
  }),

  // --- BÀI 58: SO SÁNH PHÂN SỐ ---
  vbtEssay({
    id: 'toan_vbtnc2_b58_01',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b58',
    difficulty: 'van_dung',
    image: 'b58_t2_b3_dua_hau_phan_so.svg',
    imageCaption: 'Cân nặng bốn quả dưa hấu A, B, C, D (Bài 58 · Tiết 2 · Bài 3)',
    prompt:
      'Bài 58 · Tiết 2 · Bài 3: Quan sát cân nặng của bốn quả dưa hấu trong hình vẽ: Quả A nặng 11/2 kg, Quả B nặng 19/3 kg, Quả C nặng 57/12 kg, Quả D nặng 31/6 kg.\na) Quy đồng mẫu số các phân số trên về mẫu số chung là 12.\nb) Sắp xếp tên các quả dưa hấu theo thứ tự cân nặng từ nhẹ đến nặng.',
    placeholder:
      'Bài giải:\na) Quy đồng mẫu số về mẫu số chung 12: ...\nb) Thứ tự từ nhẹ đến nặng: ...',
    criteria: [
      {
        label: 'Quy đồng đúng: 66/12; 76/12; 57/12; 62/12',
        keywords: ['66/12', '76/12', '57/12', '62/12'],
        minMatches: 3,
      },
      {
        label: 'Sắp xếp đúng thứ tự từ nhẹ đến nặng: C, D, A, B',
        keywords: ['c', 'd', 'a', 'b'],
        minMatches: 4,
      },
    ],
    modelAnswer:
      'Bài giải:\na) Chọn mẫu số chung là 12, ta quy đồng cân nặng các quả dưa hấu:\n- Quả A: 11/2 = 66/12 (kg)\n- Quả B: 19/3 = 76/12 (kg)\n- Quả C: giữ nguyên 57/12 (kg)\n- Quả D: 31/6 = 62/12 (kg)\nb) Vì 57/12 < 62/12 < 66/12 < 76/12 nên thứ tự các quả dưa hấu từ nhẹ đến nặng là:\nQuả C, Quả D, Quả A, Quả B.\nĐáp số: C, D, A, B.',
    hints: [
      '12 chia hết cho 2, 3, 6 nên chọn mẫu số chung là 12.',
      '11/2 = 66/12; 19/3 = 76/12; 57/12 giữ nguyên; 31/6 = 62/12.',
      'So sánh tử số: 57 < 62 < 66 < 76 → thứ tự C, D, A, B.',
    ],
    rubricGuide: 'Quy đồng chính xác và sắp xếp đúng thứ tự từ bé đến lớn.',
  }),
  vbtMc({
    id: 'toan_vbtnc2_b58_02',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b58',
    difficulty: 'van_dung',
    image: 'b58_t3_b3_binh_nuoc_phan_so.svg',
    imageCaption: 'Lượng nước trong bốn bình tưới cây (Bài 58 · Tiết 3 · Bài 3)',
    prompt:
      'Bài 58 · Tiết 3 · Bài 3: Quan sát lượng nước trong bốn bình tưới cây (Bình A: 19/3 l; Bình B: 27/4 l; Bình C: 31/6 l; Bình D: 67/12 l). Bình nào chứa NHIỀU nước nhất?',
    options: [
      'A. Bình A (19/3 lít)',
      'B. Bình B (27/4 lít)',
      'C. Bình C (31/6 lít)',
      'D. Bình D (67/12 lít)',
    ],
    correct: 'b',
    explanation:
      'Quy đồng về mẫu số chung 12: Bình A = 76/12 l; Bình B = 81/12 l; Bình C = 62/12 l; Bình D = 67/12 l. Vì 81/12 lớn nhất nên Bình B chứa nhiều nước nhất.',
    hints: [
      'Chọn mẫu số chung là 12 để quy đồng cả bốn phân số.',
      '19/3 = 76/12; 27/4 = 81/12; 31/6 = 62/12; 67/12 giữ nguyên.',
      'Phân số có tử số lớn nhất là 81/12 (Bình B).',
    ],
    rubricGuide: 'Quy đồng bốn phân số cùng mẫu số 12 để so sánh tìm giá trị lớn nhất.',
  }),
  vbtFill({
    id: 'toan_vbtnc2_b58_03',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b58',
    difficulty: 'van_dung',
    prompt:
      'Bài 58 · Tiết 1 · Bài 2: Điền dấu >, < hoặc = thích hợp vào chỗ chấm:\na) 5/9 ... 7/9\nb) 4/5 ... 4/7\nc) 8/7 ... 9/10\nd) 12/16 ... 3/4',
    steps: [
      { label: 'a) 5/9 ... 7/9', accepted: ['<'], display: '<' },
      { label: 'b) 4/5 ... 4/7', accepted: ['>'], display: '>' },
      { label: 'c) 8/7 ... 9/10', accepted: ['>'], display: '>' },
      { label: 'd) 12/16 ... 3/4', accepted: ['='], display: '=' },
    ],
    hints: [
      'a) Cùng mẫu số 9, tử 5 < 7 → <; b) Cùng tử số 4, mẫu 5 < 7 → phân số 4/5 lớn hơn.',
      'c) So sánh qua số 1: 8/7 > 1 còn 9/10 < 1 nên 8/7 > 9/10.',
      'd) Rút gọn 12/16 chia cả tử và mẫu cho 4 được 3/4 → =.',
    ],
    rubricGuide: 'Vận dụng linh hoạt 4 cách so sánh phân số: cùng mẫu, cùng tử, so với 1, rút gọn.',
  }),

  // --- BÀI 59: LUYỆN TẬP CHUNG (CHỦ ĐỀ 10) ---
  vbtMc({
    id: 'toan_vbtnc2_b59_01',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b59',
    difficulty: 'co_ban',
    image: 'b59_t1_b2_luc_giac_phan_so.svg',
    imageCaption: 'Bốn hình chia thành 10 ô vuông bằng nhau (Bài 59 · Tiết 1 · Bài 2)',
    prompt:
      'Bài 59 · Tiết 1 · Bài 2: Quan sát bốn hình A, B, C, D trong hình vẽ. Hình nào có phần tô màu biểu diễn phân số 3/5?',
    options: ['A. Hình A', 'B. Hình B', 'C. Hình C', 'D. Hình D'],
    correct: 'b',
    explanation:
      'Mỗi hình có 10 ô bằng nhau. Hình A tô 5/10 = 1/2; Hình B tô 6/10 = 3/5; Hình C tô 7/10; Hình D tô 4/10 = 2/5. Vậy đáp án đúng là Hình B.',
    hints: [
      'Đếm số ô được tô màu trên tổng số 10 ô bằng nhau của mỗi hình.',
      'Quy đồng 3/5 thành phân số có mẫu số 10: 3/5 = 6/10.',
      'Hình tô đúng 6 ô trong 10 ô là Hình B.',
    ],
    rubricGuide: 'Kết hợp phân số bằng nhau và biểu diễn trực quan.',
  }),
  vbtFill({
    id: 'toan_vbtnc2_b59_02',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b59',
    difficulty: 'van_dung',
    image: 'b59_t2_b3_doan_thang_ac.svg',
    imageCaption: 'Đoạn thẳng AC chia thành 7 phần bằng nhau, điểm B nằm trên AC (Bài 59 · Tiết 2 · Bài 3)',
    prompt:
      'Bài 59 · Tiết 2 · Bài 3: Quan sát đoạn thẳng AC được chia thành 7 phần bằng nhau (trong đó AB chiếm 3 phần, BC chiếm 4 phần). Điền phân số thích hợp vào chỗ chấm:',
    steps: [
      { label: 'a) BC = ... AC', accepted: ['4/7'], display: '4/7' },
      { label: 'b) AB = ... BC', accepted: ['3/4'], display: '3/4' },
      { label: 'c) BC = ... AB', accepted: ['4/3'], display: '4/3' },
    ],
    hints: [
      'Đếm số phần bằng nhau: AB = 3 phần, BC = 4 phần, AC = 7 phần.',
      'BC so với AC là 4/7; AB so với BC là 3/4.',
      'BC so với AB là 4/3.',
    ],
    rubricGuide: 'Viết chính xác tỉ số giữa các đoạn thẳng bằng phân số.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b59_03',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b59',
    difficulty: 'nang_cao',
    image: 'b59_t3_b3_hang_rao_phan_so.svg',
    imageCaption: 'Hai nhóm phân số ngoài hàng rào và trong hàng rào (Bài 59 · Tiết 3 · Bài 3)',
    prompt:
      'Bài 59 · Tiết 3 · Bài 3: Quan sát hai nhóm phân số trong hình vẽ:\n- Ngoài hàng rào: 8/19; 36/57; 13/19; 10/38\n- Trong hàng rào: 17/18; 67/72; 31/36; 5/6\na) Rút gọn rồi sắp xếp các phân số ngoài hàng rào theo thứ tự từ bé đến lớn.\nb) Quy đồng mẫu số rồi sắp xếp các phân số trong hàng rào theo thứ tự từ lớn đến bé.',
    placeholder:
      'Bài làm:\na) Ngoài hàng rào (từ bé đến lớn): ...\nb) Trong hàng rào (từ lớn đến bé): ...',
    criteria: [
      {
        label: 'Rút gọn đúng 36/57 = 12/19 và 10/38 = 5/19; xếp bé đến lớn: 10/38; 8/19; 36/57; 13/19',
        keywords: ['12/19', '5/19', '10/38', '36/57'],
        minMatches: 3,
      },
      {
        label: 'Quy đồng mẫu số chung 72: 68/72; 67/72; 62/72; 60/72 và xếp lớn đến bé: 17/18; 67/72; 31/36; 5/6',
        keywords: ['68/72', '62/72', '60/72', '17/18'],
        minMatches: 3,
      },
    ],
    modelAnswer:
      'Bài làm:\na) Rút gọn các phân số ngoài hàng rào về mẫu số 19:\n36/57 = (36 : 3)/(57 : 3) = 12/19;\n10/38 = (10 : 2)/(38 : 2) = 5/19.\nVì 5/19 < 8/19 < 12/19 < 13/19 nên sắp xếp theo thứ tự từ bé đến lớn là:\n10/38; 8/19; 36/57; 13/19.\nb) Quy đồng các phân số trong hàng rào về mẫu số chung 72:\n17/18 = 68/72; giữ nguyên 67/72; 31/36 = 62/72; 5/6 = 60/72.\nVì 68/72 > 67/72 > 62/72 > 60/72 nên sắp xếp theo thứ tự từ lớn đến bé là:\n17/18; 67/72; 31/36; 5/6.',
    hints: [
      'Nhóm ngoài hàng rào: chia cả tử và mẫu của 36/57 cho 3 được 12/19; chia 10/38 cho 2 được 5/19.',
      'Nhóm trong hàng rào: 72 chia hết cho 18, 36 và 6 → quy đồng về MSC = 72.',
      'Sắp xếp đúng yêu cầu: câu a từ bé đến lớn, câu b từ lớn đến bé (viết lại phân số ban đầu).',
    ],
    rubricGuide: 'Phối hợp rút gọn phân số và quy đồng mẫu số để sắp xếp dãy phân số nâng cao.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b59_04',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b59',
    difficulty: 'nang_cao',
    prompt:
      'Bài 59 · Tiết 3 · Bài 4 (Đố em): Có một sợi dây dài 2/3 m. Không dùng thước đo, hãy nêu cách gấp sợi dây đó để cắt ra một đoạn dây dài đúng 1/2 m.',
    placeholder:
      'Bài giải:\nGợi ý: So sánh 1/2 m với 2/3 m (quy đồng cùng mẫu số 6) rồi nêu cách gấp dây thành các phần bằng nhau...',
    criteria: [
      {
        label: 'Quy đồng nhận ra 2/3 = 4/6 và 1/2 = 3/6 (cần lấy 3 phần trong 4 phần bằng nhau)',
        keywords: ['4/6', '3/6', '4 phần', '3 phần'],
        minMatches: 2,
      },
      {
        label: 'Nêu đúng thao tác gấp đôi sợi dây hai lần liên tiếp rồi cắt bỏ 1 phần (lấy 3 phần)',
        keywords: ['gấp đôi', 'cắt', '3 phần'],
        minMatches: 2,
      },
    ],
    modelAnswer:
      'Bài giải:\nTa có: 2/3 = 4/6 và 1/2 = 3/6.\nNhư vậy, nếu chia sợi dây dài 2/3 m thành 4 phần bằng nhau thì mỗi phần dài 1/6 m, và 3 phần như thế dài đúng 3/6 m = 1/2 m.\nCách làm:\n- Bước 1: Gấp đôi sợi dây một lần để chia thành 2 phần bằng nhau.\n- Bước 2: Gấp đôi thêm một lần nữa để chia sợi dây thành 4 phần bằng nhau.\n- Bước 3: Mở sợi dây ra, cắt bỏ đi 1 phần (dài 1/6 m), đoạn dây còn lại gồm 3 phần có độ dài đúng 1/2 m.',
    hints: [
      'Quy đồng hai phân số 2/3 và 1/2 về mẫu số chung là 6: 2/3 = 4/6 và 1/2 = 3/6.',
      'Muốn lấy 3/6 m từ 4/6 m, ta cần chia đoạn dây thành 4 phần bằng nhau rồi lấy 3 phần.',
      'Cách chia sợi dây thành 4 phần bằng nhau không cần thước: gấp đôi liên tiếp 2 lần.',
    ],
    rubricGuide: 'Bài toán tư duy thực tế hay của VBT nâng cao: ứng dụng quy đồng phân số để giải bài toán gấp dây.',
  }),
];
