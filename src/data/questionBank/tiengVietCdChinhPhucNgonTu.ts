import { Question } from '../../types/curriculum';

/**
 * CHUYÊN ĐỀ: CHINH PHỤC NGÔN TỪ – TIẾNG VIỆT LỚP 4 (8 PHIẾU)
 * Đồng bộ hoàn toàn phong cách hiển thị và tương tác trực tiếp môn Tiếng Việt.
 */
export const TIENG_VIET_CD_NGON_TU_QUESTIONS: Question[] = [
  // =========================================================================
  // PHIẾU 1: MỖI NGƯỜI MỘT VẺ
  // =========================================================================
  {
    id: 'tv_cd_nt_p1_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ngon_tu',
    lessonId: 'tv_cd_nt_p1',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'van_dung',
    prompt: 'Đọc văn bản dưới đây rồi tìm TỪ trong văn bản tương ứng với mỗi nghĩa cho sẵn:',
    contextPassage:
      'NGỮ LIỆU ĐỌC HIỂU\n' +
      '“Bà nội có bàn chân rất kì lạ. Những ngón chân của bà choãi ra như cái chạc gỗ, quanh năm khô quạch nứt nẻ. Thỉnh thoảng về quê, Hà lại nghịch ngợm nắn mấy đầu ngón chân của bà rồi tỉ mỉ quan sát. Những lúc ấy, bà vừa bỏm bẻm nhai trầu vừa cười phô hàm răng cái còn cái mất, mắng yêu: “Cha bố cô! Chân bà già lội ruộng, lạ lẫm hả?” Lạ nhất là quanh năm, dù mùa đông hay mùa hạ, lúc nào bà cũng đi chân đất. Chân bà dầm trong nước mưa tê buốt, chân bà liêu xiêu trên con đường đê trưa hè bỏng rát… Hôm bà lên cũng là lần hiếm hoi Hà thấy bà đi hài. Đôi hài thêu hoa rất đẹp khiến Hà cứ khen mãi…”',
    expression: 'Tìm 6 từ trong văn bản ứng với 6 nghĩa (1)–(6)',
    steps: [
      {
        id: 's1',
        label: '(1) nứt thành nhiều đường ngang dọc chằng chịt: ...............',
        placeholder: 'Nhập từ (1)',
        acceptedAnswers: ['nứt nẻ'],
        displayAnswer: 'nứt nẻ',
        points: 0.5,
      },
      {
        id: 's2',
        label: '(2) rất lạ, tới mức không thể ngờ được: ...............',
        placeholder: 'Nhập từ (2)',
        acceptedAnswers: ['lạ lẫm', 'kì lạ', 'kỳ lạ'],
        displayAnswer: 'lạ lẫm',
        points: 0.5,
      },
      {
        id: 's3',
        label: '(3) hiếm có: ...............',
        placeholder: 'Nhập từ (3)',
        acceptedAnswers: ['hiếm hoi'],
        displayAnswer: 'hiếm hoi',
        points: 0.5,
      },
      {
        id: 's4',
        label: '(4) đầy đủ mọi khía cạnh, kĩ đến từng chi tiết nhỏ: ...............',
        placeholder: 'Nhập từ (4)',
        acceptedAnswers: ['tỉ mỉ', 'tỷ mỷ'],
        displayAnswer: 'tỉ mỉ',
        points: 0.5,
      },
      {
        id: 's5',
        label: '(5) từ gợi tả kiểu (người già) nhai lâu, thong thả, miệng không mở to: ...............',
        placeholder: 'Nhập từ (5)',
        acceptedAnswers: ['bỏm bẻm'],
        displayAnswer: 'bỏm bẻm',
        points: 0.5,
      },
      {
        id: 's6',
        label: '(6) ở trạng thái ngả nghiêng, xiêu vẹo, như muốn ngã: ...............',
        placeholder: 'Nhập từ (6)',
        acceptedAnswers: ['liêu xiêu'],
        displayAnswer: 'liêu xiêu',
        points: 0.5,
      },
    ],
    points: 3,
    hints: {
      step1: 'Đọc kĩ từng lời giải thích rồi dò tìm từ láy hoặc từ ghép gợi tả tương ứng ngay trong đoạn văn.',
      step2: 'Chú ý các từ tả bàn chân (nứt nẻ), cảm giác lạ (lạ lẫm / kì lạ), mức độ hiếm (hiếm hoi), cách quan sát (tỉ mỉ), dáng nhai trầu (bỏm bẻm) và dáng bước đi (liêu xiêu).',
      step3: 'Đáp án: (1) nứt nẻ; (2) lạ lẫm (hoặc kì lạ); (3) hiếm hoi; (4) tỉ mỉ; (5) bỏm bẻm; (6) liêu xiêu.',
    },
    rubricGuide: 'Mỗi từ tìm đúng trong văn bản được 0,5 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_nt_p1_b2a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ngon_tu',
    lessonId: 'tv_cd_nt_p1',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    prompt:
      'Đọc đoạn văn “Vườn hoa cụ Thái” rồi ghi lại những từ ngữ miêu tả sinh động theo từng đối tượng:\n' +
      'a) Hoa hồng:\n' +
      'b) Hoa thược dược:\n' +
      'c) Luống huệ:\n' +
      'd) Hoa mào gà:\n' +
      'e) Luống hoa cỏ:',
    contextPassage:
      'ĐOẠN VĂN “VƯỜN HOA CỤ THÁI”\n' +
      '“Vườn hoa cụ Thái đẹp nhất là về mùa xuân. Những luống hoa hồng Đà Lạt, cành tím, có nhiều hoa nhỏ, sắc hoa đỏ tươi, toả mùi hương ngào ngạt. Hoa thược dược nở xoè to. Hoa sắc vàng, sắc trắng, sắc hồng vô cùng rực rỡ. Những luống huệ tươi tốt, cành lá xanh màu ngọc, hoa nở trắng nõn, toả hương lâng lâng nhẹ nhàng. Hoa mào gà đỏ tía. Những luống hoa cỏ màu vàng tươi, màu hồng nhạt, màu tím biếc, xa trông như những đàn bướm sặc sỡ, chập chờn bay lượn.”',
    minWords: 20,
    placeholder: 'Ghi các từ ngữ miêu tả tương ứng với từng loài hoa...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Hoa hồng (cành tím, hoa nhỏ, đỏ tươi, ngào ngạt)',
        keywords: ['cành tím', 'đỏ tươi', 'ngào ngạt', 'hoa nhỏ', 'đà lạt'],
        minMatches: 2,
        points: 0.6,
        sampleDetail: 'Hoa hồng: Đà Lạt, cành tím, nhiều hoa nhỏ, sắc hoa đỏ tươi, toả mùi hương ngào ngạt.',
      },
      {
        id: 'c2',
        label: 'b) Hoa thược dược (nở xoè to, sắc vàng/trắng/hồng rực rỡ)',
        keywords: ['xoè to', 'xòe to', 'rực rỡ', 'sắc vàng', 'sắc trắng', 'sắc hồng'],
        minMatches: 2,
        points: 0.6,
        sampleDetail: 'Hoa thược dược: nở xoè to, sắc vàng, sắc trắng, sắc hồng vô cùng rực rỡ.',
      },
      {
        id: 'c3',
        label: 'c) Luống huệ (tươi tốt, xanh màu ngọc, trắng nõn, lâng lâng nhẹ nhàng)',
        keywords: ['tươi tốt', 'xanh màu ngọc', 'trắng nõn', 'lâng lâng', 'nhẹ nhàng'],
        minMatches: 2,
        points: 0.6,
        sampleDetail: 'Luống huệ: tươi tốt, cành lá xanh màu ngọc, hoa nở trắng nõn, toả hương lâng lâng nhẹ nhàng.',
      },
      {
        id: 'c4',
        label: 'd) Hoa mào gà (đỏ tía)',
        keywords: ['đỏ tía'],
        minMatches: 1,
        points: 0.6,
        sampleDetail: 'Hoa mào gà: đỏ tía.',
      },
      {
        id: 'c5',
        label: 'e) Luống hoa cỏ (vàng tươi, hồng nhạt, tím biếc, sặc sỡ, chập chờn bay lượn)',
        keywords: ['vàng tươi', 'hồng nhạt', 'tím biếc', 'sặc sỡ', 'chập chờn'],
        minMatches: 2,
        points: 0.6,
        sampleDetail: 'Luống hoa cỏ: vàng tươi, hồng nhạt, tím biếc, sặc sỡ, chập chờn bay lượn.',
      },
    ],
    modelAnswer:
      'a) Hoa hồng: Đà Lạt, cành tím, nhiều hoa nhỏ, sắc hoa đỏ tươi, toả mùi hương ngào ngạt.\n' +
      'b) Hoa thược dược: nở xoè to, sắc vàng, sắc trắng, sắc hồng vô cùng rực rỡ.\n' +
      'c) Luống huệ: tươi tốt, cành lá xanh màu ngọc, hoa nở trắng nõn, toả hương lâng lâng nhẹ nhàng.\n' +
      'd) Hoa mào gà: đỏ tía.\n' +
      'e) Luống hoa cỏ: màu vàng tươi, màu hồng nhạt, màu tím biếc, sặc sỡ, chập chờn bay lượn.',
    points: 3,
    hints: {
      step1: 'Gạch chân các tính từ tả màu sắc, hình dáng và mùi hương của từng loài hoa trong đoạn văn.',
      step2: 'Lọc riêng từng loài theo đúng thứ tự: hoa hồng → hoa thược dược → luống huệ → hoa mào gà → luống hoa cỏ.',
      step3: 'Ghi đủ các cụm từ nổi bật như đỏ tươi, ngào ngạt; nở xoè to, rực rỡ; xanh màu ngọc, trắng nõn; đỏ tía; vàng tươi, hồng nhạt, tím biếc, sặc sỡ, chập chờn bay lượn.',
    },
    rubricGuide: 'Ghi đúng từ ngữ miêu tả của mỗi loài hoa được 0,6 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_nt_p1_b2b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ngon_tu',
    lessonId: 'tv_cd_nt_p1',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'van_dung',
    prompt: 'Đọc đoạn văn miêu tả đàn bướm của Vũ Tú Nam và phân loại 12 từ ngữ gợi tả vào 4 nhóm thích hợp:',
    contextPassage:
      'ĐOẠN VĂN MIÊU TẢ ĐÀN BƯỚM (Vũ Tú Nam)\n' +
      '“Chao ôi, những con bướm đủ hình dáng, đủ sắc màu. Con xanh biếc pha đen như nhung bay nhanh loang loáng. Con vàng sẫm, nhiều hình mặt nguyệt, ven cánh có răng cưa, lượn lờ như trôi trong nắng. Con bướm quạ to bằng hai bàn tay người lớn, màu nâu xỉn, có hình đôi mắt tròn, vẻ dữ tợn. Bướm trắng bay theo đàn líu ríu như hoa nắng. Loại bướm nhỏ đen kịt, là là theo chiều gió, hệt như tàn than của những đám đốt nương.”',
    instruction: 'Kéo thả hoặc chạm vào từng từ ngữ để xếp đúng vào nhóm Màu sắc, Hình dáng, Kích thước hoặc Hành động – trạng thái.',
    items: [
      { id: 'i1', label: 'xanh biếc pha đen như nhung' },
      { id: 'i2', label: 'vàng sẫm' },
      { id: 'i3', label: 'nâu xỉn' },
      { id: 'i4', label: 'đen kịt' },
      { id: 'i5', label: 'hình mặt nguyệt' },
      { id: 'i6', label: 'ven cánh có răng cưa' },
      { id: 'i7', label: 'hình đôi mắt tròn' },
      { id: 'i8', label: 'to bằng hai bàn tay người lớn' },
      { id: 'i9', label: 'nhỏ' },
      { id: 'i10', label: 'bay nhanh loang loáng' },
      { id: 'i11', label: 'lượn lờ như trôi trong nắng' },
      { id: 'i12', label: 'bay theo đàn líu ríu' },
    ],
    zones: [
      {
        id: 'z_mau',
        label: 'Màu sắc',
        acceptedItemIds: ['i1', 'i2', 'i3', 'i4'],
        pointsPerItem: 0.25,
      },
      {
        id: 'z_hinh',
        label: 'Hình dáng',
        acceptedItemIds: ['i5', 'i6', 'i7'],
        pointsPerItem: 0.25,
      },
      {
        id: 'z_kich_thuoc',
        label: 'Kích thước',
        acceptedItemIds: ['i8', 'i9'],
        pointsPerItem: 0.25,
      },
      {
        id: 'z_hanh_dong',
        label: 'Hành động – trạng thái',
        acceptedItemIds: ['i10', 'i11', 'i12'],
        pointsPerItem: 0.25,
      },
    ],
    points: 3,
    hints: {
      step1: 'Phân biệt rõ: màu sắc (xanh, vàng, nâu, đen), hình dáng (hoa văn, đường viền cánh), kích thước (to, nhỏ) và hành động bay lượn.',
      step2: '“to bằng hai bàn tay người lớn” và “nhỏ” thuộc Kích thước; các cụm có “bay, lượn lờ” thuộc Hành động – trạng thái.',
      step3: 'Màu sắc: xanh biếc pha đen như nhung, vàng sẫm, nâu xỉn, đen kịt | Hình dáng: hình mặt nguyệt, ven cánh có răng cưa, hình đôi mắt tròn | Kích thước: to bằng hai bàn tay người lớn, nhỏ | Hành động: bay nhanh loang loáng, lượn lờ như trôi trong nắng, bay theo đàn líu ríu.',
    },
    rubricGuide: 'Mỗi từ ngữ xếp đúng nhóm được 0,25 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_nt_p1_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ngon_tu',
    lessonId: 'tv_cd_nt_p1',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'nang_cao',
    prompt: 'Chọn từ ngữ sinh động, ấn tượng điền trực tiếp vào 7 chỗ trống (1)–(7) để hoàn thiện đoạn văn tả hồ Y-rơ-pao:',
    contextPassage:
      'ĐOẠN VĂN TẢ HỒ Y-RƠ-PAO\n' +
      'Kho từ ngữ cho sẵn: lăn tăn, soi bóng, ríu rít, xanh thẫm, trắng muốt, thánh thót, rộn rã\n' +
      '“Những cơn gió nhẹ làm mặt nước hồ Y-rơ-pao (1) ............... Bầu trời trong xanh (2) ............... xuống đáy hồ, mặt hồ càng xanh thêm và như rộng ra mênh mông. Nơi đây cất lên những tiếng chim (3) ............... Chim đại bàng chân vàng mỏ đỏ đang chao lượn, bóng che rợp mặt đất. Mỗi lần đại bàng vỗ cánh lại phát ra những tiếng vi vu vi vút từ trên nền trời (4) ..............., giống như có hàng trăm chiếc đàn cùng hoà âm. Bầy thiên nga (5) ............... đang bơi lội. Những con chim kơ púc mình đỏ chót và nhỏ như quả ớt cố rướn cặp mỏ thanh mảnh của mình hót lên (6) ............... nghe như tiếng sáo. Họ nhà chim đủ các loài, đủ các màu sắc ríu rít bay đến đậu ở những bụi cây quanh hồ, tiếng hót (7) ............... cả mặt nước.”',
    expression: 'Điền 7 từ gợi tả vào đoạn văn hồ Y-rơ-pao',
    steps: [
      {
        id: 's1',
        label: 'Ô trống (1)',
        placeholder: 'Chọn từ (1)',
        acceptedAnswers: ['lăn tăn', 'gợn sóng'],
        displayAnswer: 'lăn tăn',
        points: 0.5,
      },
      {
        id: 's2',
        label: 'Ô trống (2)',
        placeholder: 'Chọn từ (2)',
        acceptedAnswers: ['soi bóng', 'in bóng'],
        displayAnswer: 'soi bóng',
        points: 0.5,
      },
      {
        id: 's3',
        label: 'Ô trống (3)',
        placeholder: 'Chọn từ (3)',
        acceptedAnswers: ['ríu rít', 'ngân vang', 'lảnh lót'],
        displayAnswer: 'ríu rít',
        points: 0.5,
      },
      {
        id: 's4',
        label: 'Ô trống (4)',
        placeholder: 'Chọn từ (4)',
        acceptedAnswers: ['xanh thẫm', 'xanh ngắt', 'xanh biếc'],
        displayAnswer: 'xanh thẫm',
        points: 0.5,
      },
      {
        id: 's5',
        label: 'Ô trống (5)',
        placeholder: 'Chọn từ (5)',
        acceptedAnswers: ['trắng muốt', 'trắng tinh', 'trắng phau'],
        displayAnswer: 'trắng muốt',
        points: 0.5,
      },
      {
        id: 's6',
        label: 'Ô trống (6)',
        placeholder: 'Chọn từ (6)',
        acceptedAnswers: ['thánh thót', 'véo von', 'lảnh lót'],
        displayAnswer: 'thánh thót',
        points: 0.5,
      },
      {
        id: 's7',
        label: 'Ô trống (7)',
        placeholder: 'Chọn từ (7)',
        acceptedAnswers: ['rộn rã', 'vang vọng', 'rộn ràng'],
        displayAnswer: 'rộn rã',
        points: 0.5,
      },
    ],
    points: 3.5,
    hints: {
      step1: 'Quan sát sự vật đứng trước mỗi chỗ trống: mặt nước, bầu trời, tiếng chim, nền trời, bầy thiên nga, tiếng hót như tiếng sáo.',
      step2: 'Mặt nước gặp gió nhẹ → lăn tăn; bầu trời chiếu xuống đáy hồ → soi bóng; bầy thiên nga → trắng muốt; hót như tiếng sáo → thánh thót.',
      step3: 'Thứ tự điền chuẩn: (1) lăn tăn; (2) soi bóng; (3) ríu rít; (4) xanh thẫm; (5) trắng muốt; (6) thánh thót; (7) rộn rã.',
    },
    rubricGuide: 'Mỗi ô trống điền đúng từ ngữ gợi tả phù hợp ngữ cảnh được 0,5 điểm (tổng 3,5 điểm).',
  },

  // =========================================================================
  // PHIẾU 2: TRẢI NGHIỆM VÀ KHÁM PHÁ
  // =========================================================================
  {
    id: 'tv_cd_nt_p2_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ngon_tu',
    lessonId: 'tv_cd_nt_p2',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'van_dung',
    prompt: 'Đọc đoạn văn của Trần Tùng Chinh rồi tìm TỪ trong văn bản tương ứng với mỗi nghĩa bên dưới:',
    contextPassage:
      'NGỮ LIỆU ĐỌC HIỂU (Trần Tùng Chinh)\n' +
      '“Sâu Bướm bé nhỏ vội vã lau đi những giọt nước mắt. Đúng rồi, mẹ đã từng nói về sự chăm chỉ và nụ cười sẽ làm cho mình xinh tươi hơn. Và Sâu Bướm quyết tâm làm theo lời mẹ dặn. Đầu tiên, Sâu Bướm tìm một chiếc lá non rồi kín đáo cuộn mình lại bên trong. Bằng cách này, nó sẽ có thể nguỵ trang để chống lại mấy lão ong bắp cày hay đi săn mồi. Sâu Bướm cũng khéo léo chừa ra một lỗ nhỏ ở cuối chiếc lá… Tiếp đến, Sâu Bướm kiên trì nhai thật nhiều lá non để tích trữ cho mình thật nhiều thức ăn và năng lượng. Chẳng bao lâu sau, lớp da của Sâu Bướm trở nên chật cứng. Nó kiên trì làm đi làm lại điều đó để chuẩn bị cho lần lột xác quan trọng cuối cùng.”',
    expression: 'Tìm 6 từ trong văn bản ứng với 6 nghĩa (1)–(6)',
    steps: [
      {
        id: 's1',
        label: '(1) xinh và tươi tắn, có sức sống: ...............',
        placeholder: 'Nhập từ (1)',
        acceptedAnswers: ['xinh tươi'],
        displayAnswer: 'xinh tươi',
        points: 0.5,
      },
      {
        id: 's2',
        label: '(2) không thay đổi ý định, ý chí để làm việc gì đó đến cùng, mặc dù gặp khó khăn: ...............',
        placeholder: 'Nhập từ (2)',
        acceptedAnswers: ['kiên trì'],
        displayAnswer: 'kiên trì',
        points: 0.5,
      },
      {
        id: 's3',
        label: '(3) trút bỏ lớp vỏ, lớp da bên ngoài để thay vỏ, thay da: ...............',
        placeholder: 'Nhập từ (3)',
        acceptedAnswers: ['lột xác'],
        displayAnswer: 'lột xác',
        points: 0.5,
      },
      {
        id: 's4',
        label: '(4) tỏ ra khéo trong cách làm hoặc cách đối xử: ...............',
        placeholder: 'Nhập từ (4)',
        acceptedAnswers: ['khéo léo'],
        displayAnswer: 'khéo léo',
        points: 0.5,
      },
      {
        id: 's5',
        label: '(5) góp dần và trữ lại với số lượng lớn nhằm mục đích nào đó: ...............',
        placeholder: 'Nhập từ (5)',
        acceptedAnswers: ['tích trữ'],
        displayAnswer: 'tích trữ',
        points: 0.5,
      },
      {
        id: 's6',
        label: '(6) kín để có thể tránh được những tác động, những điều không có lợi từ bên ngoài: ...............',
        placeholder: 'Nhập từ (6)',
        acceptedAnswers: ['kín đáo'],
        displayAnswer: 'kín đáo',
        points: 0.5,
      },
    ],
    points: 3,
    hints: {
      step1: 'Đối chiếu từng cụm từ chìa khoá trong lời giải nghĩa với từ xuất hiện trực tiếp trong đoạn văn.',
      step2: 'xinh và tươi tắn → xinh tươi; trút bỏ lớp da để thay da → lột xác; góp dần và trữ lại → tích trữ.',
      step3: 'Đáp án: (1) xinh tươi; (2) kiên trì; (3) lột xác; (4) khéo léo; (5) tích trữ; (6) kín đáo.',
    },
    rubricGuide: 'Mỗi từ tìm đúng trong văn bản được 0,5 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_nt_p2_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ngon_tu',
    lessonId: 'tv_cd_nt_p2',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Đọc đoạn trích truyện “Bambi – câu chuyện rừng xanh” và ghi lại các từ ngữ miêu tả sinh động theo 5 đối tượng:\n' +
      'a) Cảm xúc của Bambi:\n' +
      'b) Bầu trời:\n' +
      'c) Ánh nắng:\n' +
      'd) Cây lá:\n' +
      'e) Mùi hương:',
    contextPassage:
      'ĐOẠN TRÍCH “BAMBI – CÂU CHUYỆN RỪNG XANH”\n' +
      '“Bambi nhảy vọt ra. Một niềm vui sướng vô bờ bến bừng lên trong chú hươu non, cảm xúc ấy mạnh mẽ như có phép thần khiến nó quên béng đi mọi lo âu. Hồi ở trong rừng rậm, nó chỉ thấy có tán lá xanh rì trên đầu và hiếm hoi lắm mới thấp thoáng thấy những mảnh trời xanh trong. Còn bây giờ nó được chiêm ngưỡng cả bầu trời mênh mông, và chẳng hiểu vì sao nó lại thấy thích chí lạ. Trong rừng, nó chỉ thấy ánh sáng chiếu xiên qua đây đó, hoặc các đốm nắng dịu dàng lấp loá đùa chơi trên những khóm lá cành cây. Thế mà giờ đây Bambi bỗng nhiên lại được đứng dưới vầng thái dương rực rỡ chói loà ôm ấp sưởi ấm nó… Bambi ngây ngất, trong nó chỉ còn niềm sung sướng thoả mãn… Mùi hương thơm nồng của đồng cỏ khiến chú hươu non hạnh phúc hơn bao giờ hết, tới mức nó phải nhảy cẫng lên.”',
    minWords: 18,
    placeholder: 'Ghi các từ ngữ miêu tả từng đối tượng...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Cảm xúc của Bambi',
        keywords: ['vui sướng', 'thích chí', 'ngây ngất', 'sung sướng', 'hạnh phúc'],
        minMatches: 2,
        points: 0.8,
        sampleDetail: 'vui sướng vô bờ bến, thích chí lạ, ngây ngất, sung sướng thoả mãn, hạnh phúc hơn bao giờ hết.',
      },
      {
        id: 'c2',
        label: 'b) Bầu trời',
        keywords: ['xanh trong', 'mênh mông'],
        minMatches: 1,
        points: 0.6,
        sampleDetail: 'xanh trong, mênh mông.',
      },
      {
        id: 'c3',
        label: 'c) Ánh nắng',
        keywords: ['chiếu xiên', 'dịu dàng', 'lấp loá', 'rực rỡ', 'chói loà'],
        minMatches: 2,
        points: 0.6,
        sampleDetail: 'chiếu xiên, dịu dàng lấp loá, rực rỡ chói loà.',
      },
      {
        id: 'c4',
        label: 'd) Cây lá',
        keywords: ['xanh rì'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'tán lá xanh rì.',
      },
      {
        id: 'c5',
        label: 'e) Mùi hương',
        keywords: ['thơm nồng'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'thơm nồng.',
      },
    ],
    modelAnswer:
      'a) Cảm xúc của Bambi: vui sướng vô bờ bến, thích chí lạ, ngây ngất, sung sướng thoả mãn, hạnh phúc hơn bao giờ hết.\n' +
      'b) Bầu trời: xanh trong, mênh mông.\n' +
      'c) Ánh nắng: chiếu xiên, dịu dàng lấp loá, rực rỡ chói loà.\n' +
      'd) Cây lá: tán lá xanh rì.\n' +
      'e) Mùi hương: thơm nồng.',
    points: 3,
    hints: {
      step1: 'Đọc lướt đoạn văn và tìm những tính từ, cụm tính từ miêu tả cảm xúc của Bambi và cảnh vật xung quanh.',
      step2: 'Chú ý các cụm từ: “vui sướng vô bờ bến”, “xanh trong, mênh mông”, “dịu dàng lấp loá, rực rỡ chói loà”, “xanh rì”, “thơm nồng”.',
      step3: 'Trình bày rõ ràng theo 5 ý a, b, c, d, e.',
    },
    rubricGuide: 'Ghi đầy đủ từ ngữ gợi tả cho cả 5 đối tượng (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_nt_p2_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ngon_tu',
    lessonId: 'tv_cd_nt_p2',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'nang_cao',
    prompt: 'Chọn từ ngữ sinh động, ấn tượng điền trực tiếp vào 7 chỗ trống (1)–(7) để hoàn thiện đoạn văn của Trần Tùng Chinh:',
    contextPassage:
      'ĐOẠN VĂN HÀNH TRÌNH HOÁ BƯỚM (Trần Tùng Chinh)\n' +
      'Kho từ ngữ cho sẵn: ngắn ngủi, rạng rỡ, ngọt ngào, mềm mại, rực rỡ, rung mình, kì diệu\n' +
      '“Sáng ra, Sâu Bướm tìm đến một cành cây khuất gió và trong khoảnh khắc (1) ............... nó rùng mình biến thành nhộng… Sâu Bướm làm việc đó lặng thầm mà quyết liệt, môi không ngừng nở nụ cười (2) ............... dù hơi thở có lúc rất khó nhọc. May mà Sâu Bướm đã dự trữ rất nhiều thức ăn bên trong cơ thể nên sự sinh sôi mới của nó luôn tràn đầy sức sống và sinh lực. Và một ngày cũng ngập tràn những ánh nắng (3) ............... như mật ong, với những làn gió (4) ............... như tơ lụa mơn man cây lá trong vườn, từ trong cái kén của mình, Sâu Bướm – lúc này là một cô bướm xinh xắn, (5) ............... sắc màu với đôi cánh được vẽ lên rất nhiều những hoa văn tinh xảo, bắt đầu cựa mình và tung cánh… Có những bông hoa còn (6) ............... tung lên những đợt phấn hoa lấp lánh trong ánh nắng mai như mời gọi cô sà đến hút mật. Lúc này cô không còn là bé Sâu Bướm xấu xí nữa. Đã có một sự lột xác vô cùng (7) ............... mang đến cho cô một hình hài mới mẻ, xinh tươi và quyến rũ.”',
    expression: 'Điền 7 từ gợi tả vào đoạn văn Sâu Bướm hoá bướm',
    steps: [
      {
        id: 's1',
        label: 'Ô trống (1)',
        placeholder: 'Chọn từ (1)',
        acceptedAnswers: ['ngắn ngủi', 'kì diệu', 'kỳ diệu'],
        displayAnswer: 'ngắn ngủi',
        points: 0.5,
      },
      {
        id: 's2',
        label: 'Ô trống (2)',
        placeholder: 'Chọn từ (2)',
        acceptedAnswers: ['rạng rỡ', 'tươi tắn', 'tươi cười'],
        displayAnswer: 'rạng rỡ',
        points: 0.5,
      },
      {
        id: 's3',
        label: 'Ô trống (3)',
        placeholder: 'Chọn từ (3)',
        acceptedAnswers: ['ngọt ngào', 'ấm áp'],
        displayAnswer: 'ngọt ngào',
        points: 0.5,
      },
      {
        id: 's4',
        label: 'Ô trống (4)',
        placeholder: 'Chọn từ (4)',
        acceptedAnswers: ['mềm mại', 'dịu dàng', 'nhẹ nhàng'],
        displayAnswer: 'mềm mại',
        points: 0.5,
      },
      {
        id: 's5',
        label: 'Ô trống (5)',
        placeholder: 'Chọn từ (5)',
        acceptedAnswers: ['rực rỡ', 'sặc sỡ'],
        displayAnswer: 'rực rỡ',
        points: 0.5,
      },
      {
        id: 's6',
        label: 'Ô trống (6)',
        placeholder: 'Chọn từ (6)',
        acceptedAnswers: ['rung mình', 'khẽ rung'],
        displayAnswer: 'rung mình',
        points: 0.5,
      },
      {
        id: 's7',
        label: 'Ô trống (7)',
        placeholder: 'Chọn từ (7)',
        acceptedAnswers: ['kì diệu', 'kỳ diệu', 'ngoạn mục'],
        displayAnswer: 'kì diệu',
        points: 0.5,
      },
    ],
    points: 3.5,
    hints: {
      step1: 'Chú ý các hình ảnh so sánh đi kèm: “... như mật ong” (ngọt ngào), “... như tơ lụa” (mềm mại).',
      step2: 'Nụ cười đi với “rạng rỡ”; sắc màu đi với “rực rỡ”; bông hoa tung phấn hoa đi với động từ “rung mình”; sự lột xác đi với “kì diệu”.',
      step3: 'Thứ tự điền chuẩn: (1) ngắn ngủi; (2) rạng rỡ; (3) ngọt ngào; (4) mềm mại; (5) rực rỡ; (6) rung mình; (7) kì diệu.',
    },
    rubricGuide: 'Mỗi chỗ trống điền đúng từ gợi tả được 0,5 điểm (tổng 3,5 điểm).',
  },

  // =========================================================================
  // PHIẾU 3: ĐIỀU KÌ DIỆU
  // =========================================================================
  {
    id: 'tv_cd_nt_p3_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ngon_tu',
    lessonId: 'tv_cd_nt_p3',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'van_dung',
    prompt: 'Đọc trích đoạn truyện của Trần Hoài Dương và tìm TỪ trong văn bản tương ứng với mỗi nghĩa bên dưới:',
    contextPassage:
      'NGỮ LIỆU ĐỌC HIỂU (Trần Hoài Dương)\n' +
      '“Cô Sách Giáo Khoa vốn là một người hiểu biết. Cô kể cho chúng tôi nghe về một xứ sở kỳ lạ. Ở đấy mọi người đều sống rất sung sướng và điều làm chúng tôi mê nhất là có Cung điện Ánh sáng, nơi dành riêng cho trẻ em ngày ngày đến vui chơi… Đối với các bạn, đó chỉ là những quyển sách, nhưng đối với họ nhà chữ chúng tôi thì đó là những tòa lâu đài thật sự. Từ thời xa xưa, khi tổ tiên loài chữ chúng tôi còn phải sống trên những tấm da cừu, những thanh tre, các cụ đã từng mơ ước sau này con cháu được ở trong những tòa lâu đài đồ sộ… Khi muốn ước, chỉ cần nói: “Sách ơi, mở ra! Ước gì được…” là bông sen từ từ nở, một ánh sáng kỳ ảo, một làn hương lạ lùng bắt đầu tỏa ra và cuốn sách lấp lánh trước mắt cho mình tha hồ ước…”',
    expression: 'Tìm 6 từ trong văn bản ứng với 6 nghĩa (1)–(6)',
    steps: [
      {
        id: 's1',
        label: '(1) quê hương, đất nước: ...............',
        placeholder: 'Nhập từ (1)',
        acceptedAnswers: ['xứ sở'],
        displayAnswer: 'xứ sở',
        points: 0.5,
      },
      {
        id: 's2',
        label: '(2) đến mức cảm thấy rất lạ, rất đáng ngạc nhiên: ...............',
        placeholder: 'Nhập từ (2)',
        acceptedAnswers: ['kỳ lạ', 'kì lạ', 'lạ lùng'],
        displayAnswer: 'kỳ lạ',
        points: 0.5,
      },
      {
        id: 's3',
        label: '(3) nhà có quy mô to lớn, cao rộng, đẹp và sang: ...............',
        placeholder: 'Nhập từ (3)',
        acceptedAnswers: ['lâu đài'],
        displayAnswer: 'lâu đài',
        points: 0.5,
      },
      {
        id: 's4',
        label: '(4) nhà ở và làm việc của vua chúa: ...............',
        placeholder: 'Nhập từ (4)',
        acceptedAnswers: ['cung điện'],
        displayAnswer: 'cung điện',
        points: 0.5,
      },
      {
        id: 's5',
        label: '(5) có ánh sáng phản chiếu, tựa như mặt nước dưới ánh trăng, vẻ sinh động, đẹp mắt: ...............',
        placeholder: 'Nhập từ (5)',
        acceptedAnswers: ['lấp lánh', 'lóng lánh'],
        displayAnswer: 'lấp lánh',
        points: 0.5,
      },
      {
        id: 's6',
        label: '(6) to lớn hơn mức bình thường rất nhiều: ...............',
        placeholder: 'Nhập từ (6)',
        acceptedAnswers: ['đồ sộ'],
        displayAnswer: 'đồ sộ',
        points: 0.5,
      },
    ],
    points: 3,
    hints: {
      step1: 'Tìm các danh từ và tính từ nổi bật trong câu chuyện của cô Sách Giáo Khoa.',
      step2: 'quê hương, đất nước → xứ sở; nhà vua chúa → cung điện; nhà to lớn cao rộng đẹp sang → lâu đài; to lớn hơn bình thường rất nhiều → đồ sộ.',
      step3: 'Đáp án: (1) xứ sở; (2) kỳ lạ (hoặc lạ lùng); (3) lâu đài; (4) cung điện; (5) lấp lánh; (6) đồ sộ.',
    },
    rubricGuide: 'Mỗi từ tìm đúng trong văn bản được 0,5 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_nt_p3_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ngon_tu',
    lessonId: 'tv_cd_nt_p3',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt:
      'Đọc đoạn văn của Trần Hoài Dương và thực hiện các yêu cầu sau:\n' +
      'a) Ghi lại các từ ngữ miêu tả trong đoạn theo 4 nhóm: Màu sắc; Hình dáng – kích thước; Âm thanh; Cảm xúc – cảm giác.\n' +
      'b) Tìm từ đồng nghĩa (ĐN) và trái nghĩa (TN) với mỗi từ: thong thả, mới mẻ, tí xíu, xúc động.\n' +
      'c) Giải nghĩa và đặt 1 câu với các từ gợi tả: xập xoè, bập bùng, tròng trành, chễm chệ.\n' +
      'd) Viết 1–2 câu tả cảnh thiên nhiên có sử dụng ít nhất 2 từ gợi tả em vừa tích luỹ.',
    contextPassage:
      'ĐOẠN VĂN CỦA TRẦN HOÀI DƯƠNG\n' +
      '“Chú chim bay thong thả, chấp chới lúc cao lúc thấp… Cánh chim cứ xập xoè phía trước, ngay sát gần tôi… Cảnh đẹp mới mẻ của thiên nhiên làm tôi xúc động. Trước mặt tôi, một cây sồi cao lớn phủ đầy lá đỏ. Bên cạnh đó, như để tôn thêm màu đỏ chói lọi kia lại là màu vàng rực rỡ của mấy cây cơm nguội… Một làn gió rì rào chạy qua, những chiếc lá rập rình lay động như những đốm lửa bập bùng cháy… Tôi ngắt một chiếc lá sồi đỏ thẫm thả xuống dòng nước. Chiếc lá vừa chạm mặt nước, lập tức một chú nhái bén tí xíu nhảy phóc lên ngồi chễm chệ trên đó. Chiếc lá thoáng tròng trành…”',
    minWords: 35,
    placeholder: 'Trình bày rõ ràng theo từng ý a), b), c), d)...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Ghi từ ngữ miêu tả (màu sắc, kích thước, âm thanh, cảm xúc)',
        keywords: ['đỏ', 'vàng rực rỡ', 'cao lớn', 'tí xíu', 'rì rào', 'xúc động'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Màu sắc: đỏ, đỏ chói lọi, vàng rực rỡ, đỏ thẫm | Kích thước: cao lớn, tí xíu | Âm thanh: rì rào | Cảm xúc: xúc động.',
      },
      {
        id: 'c2',
        label: 'b) Tìm từ đồng nghĩa – trái nghĩa của thong thả, mới mẻ, tí xíu, xúc động',
        keywords: ['ung dung', 'vội vã', 'tươi mới', 'cũ kĩ', 'nhỏ bé', 'to lớn', 'cảm động', 'bình thản'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'thong thả (ung dung / vội vã); mới mẻ (tươi mới / cũ kĩ); tí xíu (nhỏ bé / to lớn); xúc động (cảm động / bình thản).',
      },
      {
        id: 'c3',
        label: 'c) Giải nghĩa và đặt câu với xập xoè, bập bùng, tròng trành, chễm chệ',
        keywords: ['xập xoè', 'xập xòe', 'bập bùng', 'tròng trành', 'chễm chệ'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'xập xoè (xoè ra rồi khép lại liên tiếp); bập bùng (cháy lúc bùng lên lúc dịu xuống); tròng trành (nghiêng ngả qua lại); chễm chệ (ngồi ngay ngắn, vẻ đường hoàng, tự đắc).',
      },
      {
        id: 'c4',
        label: 'd) Viết 1–2 câu tả cảnh thiên nhiên có dùng ít nhất 2 từ gợi tả',
        keywords: ['rực rỡ', 'rì rào', 'chói lọi', 'rập rình', 'xập xoè', 'tròng trành', 'bập bùng'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Mùa thu về, những tán lá vàng rực rỡ khẽ rập rình lay động trong làn gió mát rì rào.',
      },
    ],
    modelAnswer:
      'a) Màu sắc: đỏ, đỏ chói lọi, vàng rực rỡ, đỏ thẫm | Hình dáng – kích thước: cao lớn, tí xíu | Âm thanh: rì rào | Cảm xúc – cảm giác: xúc động.\n' +
      'b) thong thả (ĐN: ung dung, khoan thai / TN: vội vã, hối hả); mới mẻ (ĐN: tươi mới, lạ lẫm / TN: cũ kĩ); tí xíu (ĐN: nhỏ bé, bé xíu / TN: to lớn, khổng lồ); xúc động (ĐN: cảm động, bồi hồi / TN: bình thản, thờ ơ).\n' +
      'c) xập xoè: xoè ra rồi khép lại liên tiếp (Cánh chim trắng xập xoè bay là là trên mặt sông); bập bùng: cháy lúc bùng lên lúc dịu xuống (Ngọn lửa trại cháy bập bùng trong đêm); tròng trành: nghiêng ngả qua lại, không giữ được thăng bằng (Chiếc thuyền nan tròng trành theo nhịp sóng vỗ); chễm chệ: ngồi ngay ngắn, tỏ vẻ đường hoàng, tự đắc (Chú mèo mướp ngồi chễm chệ trên bệ cửa sổ).\n' +
      'd) Mùa thu về, những tán lá vàng rực rỡ khẽ rập rình lay động trong làn gió mát rì rào.',
    points: 4,
    hints: {
      step1: 'Lọc trước các từ miêu tả trong đoạn văn cho ý a), sau đó mới tìm cặp từ đồng nghĩa – trái nghĩa ở ý b).',
      step2: 'Khi giải nghĩa từ láy (xập xoè, bập bùng, tròng trành, chễm chệ), chú ý gợi tả rõ động tác hoặc trạng thái.',
      step3: 'Viết 1–2 câu trọn ý tả cảnh thiên nhiên có lồng ghép tự nhiên ít nhất 2 từ gợi tả vừa học.',
    },
    rubricGuide: 'Mỗi ý a, b, c, d làm đầy đủ, chính xác được 1 điểm (tổng 4 điểm).',
  },
  {
    id: 'tv_cd_nt_p3_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ngon_tu',
    lessonId: 'tv_cd_nt_p3',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'van_dung',
    prompt: 'Chọn từ ngữ sinh động, ấn tượng điền trực tiếp vào 3 chỗ trống (1)–(3) để hoàn thiện đoạn văn dưới đây:',
    contextPassage:
      'ĐOẠN VĂN ĐỌC SÁCH ĐÊM TRĂNG\n' +
      'Kho từ ngữ cho sẵn: dịu dàng, rực, nhẹ nhàng\n' +
      '“Đêm ấy dù người mỏi nhừ sau chuyến xe dài, chẳng hiểu sao tôi cứ trằn trọc mãi không sao chợp mắt được. Mấy cuốn sách nằm im lìm dưới ánh trăng (1) ............... rọi vào qua cửa sổ. Những cuốn sách nằm im nhưng tôi biết chúng không hề ngủ mà đang nhìn tôi chăm chăm. Tôi nhỏm dậy với một cuốn và khẽ mở ra… “Một chiều (2) ............... nắng vàng / Con thuyền lướt (3) ............... / Những cánh tay nhỏ bé / Vụng về khua mái chèo…””',
    expression: 'Điền 3 từ gợi tả vào đoạn văn đêm trăng',
    steps: [
      {
        id: 's1',
        label: 'Ô trống (1)',
        placeholder: 'Chọn từ (1)',
        acceptedAnswers: ['dịu dàng', 'sáng vằng vặc', 'vằng vặc', 'bạc'],
        displayAnswer: 'dịu dàng',
        points: 1,
      },
      {
        id: 's2',
        label: 'Ô trống (2)',
        placeholder: 'Chọn từ (2)',
        acceptedAnswers: ['rực', 'đầy', 'ngập'],
        displayAnswer: 'rực',
        points: 1,
      },
      {
        id: 's3',
        label: 'Ô trống (3)',
        placeholder: 'Chọn từ (3)',
        acceptedAnswers: ['nhẹ nhàng', 'êm đềm', 'bồng bềnh'],
        displayAnswer: 'nhẹ nhàng',
        points: 1,
      },
    ],
    points: 3,
    hints: {
      step1: 'Đọc nhịp điệu của đoạn văn và khổ thơ để chọn từ phù hợp cả về nghĩa lẫn số tiếng.',
      step2: 'Ánh trăng rọi qua cửa sổ thường “dịu dàng” (hoặc “sáng vằng vặc”); dòng thơ 5 tiếng “Một chiều ... nắng vàng” cần 1 tiếng “rực”; “Con thuyền lướt ...” cần 2 tiếng “nhẹ nhàng”.',
      step3: 'Đáp án: (1) dịu dàng (hoặc sáng vằng vặc); (2) rực; (3) nhẹ nhàng.',
    },
    rubricGuide: 'Mỗi ô trống điền đúng được 1 điểm (tổng 3 điểm).',
  },

  // =========================================================================
  // PHIẾU 4: CHẮP CÁNH ƯỚC MƠ
  // =========================================================================
  {
    id: 'tv_cd_nt_p4_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ngon_tu',
    lessonId: 'tv_cd_nt_p4',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'van_dung',
    prompt: 'Đọc văn bản “Câu chuyện của hai hạt mầm” và tìm TỪ trong văn bản tương ứng với mỗi nghĩa bên dưới:',
    contextPassage:
      'CÂU CHUYỆN CỦA HAI HẠT MẦM (Theo Hạt giống tâm hồn)\n' +
      '“Có hai hạt mầm nằm cạnh nhau trên một mảnh đất màu mỡ. Hạt mầm thứ nhất nói: Tôi muốn lớn lên thật nhanh. Tôi muốn bén rễ sâu xuống lòng đất và đâm chồi nảy lộc xuyên qua lớp đất cứng phía trên… Tôi muốn nở ra những cánh hoa dịu dàng như dấu hiệu chào đón mùa xuân… Tôi muốn cảm nhận sự ấm áp của ánh mặt trời và thưởng thức những giọt sương mai đọng trên cành lá. Và rồi hạt mầm mọc lên. Hạt mầm thứ hai bảo: – Tôi sợ lắm… Không, tốt hơn hết là tôi nên nằm ở đây cho đến khi cảm thấy thật an toàn đã… Trong cuộc sống sẽ luôn có những cơ hội cho những ai dám chấp nhận mạo hiểm, trải nghiệm những thử thách, mạnh dạn vượt qua những khuôn khổ lối mòn để bước lên những con đường mới.”',
    expression: 'Tìm 6 từ trong văn bản ứng với 6 nghĩa (1)–(6)',
    steps: [
      {
        id: 's1',
        label: '(1) nhận biết được và hưởng thụ một cách thích thú: ...............',
        placeholder: 'Nhập từ (1)',
        acceptedAnswers: ['thưởng thức'],
        displayAnswer: 'thưởng thức',
        points: 0.5,
      },
      {
        id: 's2',
        label: '(2) hân hoan đón mừng: ...............',
        placeholder: 'Nhập từ (2)',
        acceptedAnswers: ['chào đón'],
        displayAnswer: 'chào đón',
        points: 0.5,
      },
      {
        id: 's3',
        label: '(3) đặt vào tình huống khó khăn, nguy hiểm để qua đó thấy rõ tinh thần, khả năng của con người: ...............',
        placeholder: 'Nhập từ (3)',
        acceptedAnswers: ['thử thách'],
        displayAnswer: 'thử thách',
        points: 0.5,
      },
      {
        id: 's4',
        label: '(4) yên ổn, loại trừ nguy hiểm, hoặc tránh được sự cố: ...............',
        placeholder: 'Nhập từ (4)',
        acceptedAnswers: ['an toàn'],
        displayAnswer: 'an toàn',
        points: 0.5,
      },
      {
        id: 's5',
        label: '(5) (ruộng đất) giàu chất dinh dưỡng, thuận lợi cho cây trồng phát triển: ...............',
        placeholder: 'Nhập từ (5)',
        acceptedAnswers: ['màu mỡ'],
        displayAnswer: 'màu mỡ',
        points: 0.5,
      },
      {
        id: 's6',
        label: '(6) tỏ ra dịu, có tác dụng gây cảm giác dễ chịu, tác động êm nhẹ đến các giác quan hoặc tinh thần: ...............',
        placeholder: 'Nhập từ (6)',
        acceptedAnswers: ['dịu dàng'],
        displayAnswer: 'dịu dàng',
        points: 0.5,
      },
    ],
    points: 3,
    hints: {
      step1: 'Đọc câu chứa các cụm từ về đất, cánh hoa, mùa xuân, giọt sương mai, cảm giác yên ổn và khó khăn.',
      step2: 'mảnh đất giàu dinh dưỡng → màu mỡ; cánh hoa êm nhẹ dễ chịu → dịu dàng; hưởng thụ giọt sương mai → thưởng thức.',
      step3: 'Đáp án: (1) thưởng thức; (2) chào đón; (3) thử thách; (4) an toàn; (5) màu mỡ; (6) dịu dàng.',
    },
    rubricGuide: 'Mỗi từ tìm đúng trong văn bản được 0,5 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_nt_p4_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ngon_tu',
    lessonId: 'tv_cd_nt_p4',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    prompt:
      'Mở rộng vốn từ theo chủ điểm “Chắp cánh ước mơ”:\n' +
      'a) Tìm 5 từ có nghĩa giống với từ “ước mơ”.\n' +
      'b) Đặt 1 câu với một từ em vừa tìm được.',
    minWords: 12,
    placeholder: 'Viết 5 từ đồng nghĩa với “ước mơ” và đặt 1 câu hoàn chỉnh...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Tìm được ít nhất 5 từ có nghĩa giống với “ước mơ”',
        keywords: ['ước vọng', 'mơ ước', 'mong ước', 'khát vọng', 'hoài bão', 'ước ao', 'ao ước', 'ước muốn', 'nguyện vọng'],
        minMatches: 4,
        points: 1.5,
        sampleDetail: 'ước vọng, mơ ước, mong ước, khát vọng, hoài bão (hoặc ước ao, ao ước).',
      },
      {
        id: 'c2',
        label: 'b) Đặt 1 câu đúng ngữ pháp, giàu ý nghĩa với từ vừa tìm',
        keywords: ['ước vọng', 'mơ ước', 'mong ước', 'khát vọng', 'hoài bão', 'ao ước', 'ước ao', 'em', 'tôi', 'trở thành'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Em luôn nuôi dưỡng khát vọng trở thành một kĩ sư sáng chế rô-bốt.',
      },
    ],
    modelAnswer:
      'a) 5 từ có nghĩa giống với “ước mơ”: ước vọng, mơ ước, mong ước, khát vọng, hoài bão (hoặc ước ao, ao ước).\n' +
      'b) Đặt câu: Em luôn nuôi dưỡng khát vọng trở thành một kĩ sư sáng chế rô-bốt có ích cho cuộc sống.',
    points: 3,
    hints: {
      step1: 'Nghĩ các từ ghép chứa tiếng “ước”, “mơ”, “mong”, “khát” hoặc từ Hán Việt chỉ ước muốn lớn lao.',
      step2: 'Gợi ý: ước vọng, mơ ước, mong ước, khát vọng, hoài bão, ước ao, ao ước.',
      step3: 'Đặt 1 câu đủ Chủ ngữ – Vị ngữ, đầu câu viết hoa, cuối câu có dấu chấm.',
    },
    rubricGuide: 'Tìm đúng 5 từ cùng nghĩa (1,5 điểm) và đặt câu hay, đúng ngữ pháp (1,5 điểm).',
  },
  {
    id: 'tv_cd_nt_p4_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ngon_tu',
    lessonId: 'tv_cd_nt_p4',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'nang_cao',
    prompt: 'Chọn từ ngữ sinh động, ấn tượng điền trực tiếp vào 8 chỗ trống (1)–(8) để hoàn thiện bức thư “Thư kể về ước mơ”:',
    contextPassage:
      'BỨC THƯ “THƯ KỂ VỀ ƯỚC MƠ”\n' +
      'Kho từ ngữ cho sẵn: kì diệu, mới mẻ, sâu sắc, rèn luyện, phong phú, kì thú, chu du, cao đẹp\n' +
      '“Ước mơ của tớ hình thành đơn giản lắm! Tớ nhận ra rằng mọi câu chuyện đều có sức mạnh (1) ............... Chúng có thể khơi dậy nhiều cảm xúc đẹp trong lòng người đọc, đưa họ đến những thế giới (2) ............... Tớ thấy bao sự ngây thơ hồn nhiên, bao bài học (3) ............... trong mỗi câu chuyện. Và tớ muốn chính tớ sẽ tạo ra những câu chuyện ý nghĩa ấy. Dương à, tớ đang (4) ............... mỗi ngày để thực hiện ước mơ của mình đấy! Tớ đã bắt đầu viết những câu chuyện nhỏ bằng trí tưởng tượng (5) ............... của mình. Mỗi lần viết, tớ cảm giác như mình được bước vào thế giới (6) ..............., được (7) ............... đến nhiều nơi mới lạ… Những câu chuyện với thông điệp hay sẽ giúp các bạn lớn lên với bao tình cảm (8) ...............”',
    expression: 'Điền 8 từ ngữ sinh động vào bức thư kể về ước mơ',
    steps: [
      {
        id: 's1',
        label: 'Ô trống (1)',
        placeholder: 'Chọn từ (1)',
        acceptedAnswers: ['kì diệu', 'kỳ diệu'],
        displayAnswer: 'kì diệu',
        points: 0.5,
      },
      {
        id: 's2',
        label: 'Ô trống (2)',
        placeholder: 'Chọn từ (2)',
        acceptedAnswers: ['mới mẻ', 'kì thú', 'kỳ thú'],
        displayAnswer: 'mới mẻ',
        points: 0.5,
      },
      {
        id: 's3',
        label: 'Ô trống (3)',
        placeholder: 'Chọn từ (3)',
        acceptedAnswers: ['sâu sắc', 'ý nghĩa', 'quý giá'],
        displayAnswer: 'sâu sắc',
        points: 0.5,
      },
      {
        id: 's4',
        label: 'Ô trống (4)',
        placeholder: 'Chọn từ (4)',
        acceptedAnswers: ['rèn luyện', 'cố gắng', 'nỗ lực'],
        displayAnswer: 'rèn luyện',
        points: 0.5,
      },
      {
        id: 's5',
        label: 'Ô trống (5)',
        placeholder: 'Chọn từ (5)',
        acceptedAnswers: ['phong phú', 'bay bổng'],
        displayAnswer: 'phong phú',
        points: 0.5,
      },
      {
        id: 's6',
        label: 'Ô trống (6)',
        placeholder: 'Chọn từ (6)',
        acceptedAnswers: ['kì thú', 'kỳ thú', 'diệu kì', 'diệu kỳ', 'kì diệu'],
        displayAnswer: 'kì thú',
        points: 0.5,
      },
      {
        id: 's7',
        label: 'Ô trống (7)',
        placeholder: 'Chọn từ (7)',
        acceptedAnswers: ['chu du', 'phiêu lưu'],
        displayAnswer: 'chu du',
        points: 0.5,
      },
      {
        id: 's8',
        label: 'Ô trống (8)',
        placeholder: 'Chọn từ (8)',
        acceptedAnswers: ['cao đẹp', 'tốt đẹp', 'trong sáng'],
        displayAnswer: 'cao đẹp',
        points: 0.5,
      },
    ],
    points: 4,
    hints: {
      step1: 'Xác định từ loại cần điền: (4) và (7) là động từ (“rèn luyện”, “chu du”); các ô còn lại là tính từ.',
      step2: 'Ghép cặp quen thuộc: sức mạnh kì diệu, bài học sâu sắc, trí tưởng tượng phong phú, tình cảm cao đẹp.',
      step3: 'Đáp án: (1) kì diệu; (2) mới mẻ; (3) sâu sắc; (4) rèn luyện; (5) phong phú; (6) kì thú (hoặc diệu kì); (7) chu du; (8) cao đẹp.',
    },
    rubricGuide: 'Mỗi ô trống điền đúng được 0,5 điểm (tổng 4 điểm).',
  },

  // =========================================================================
  // PHIẾU 5: QUÊ HƯƠNG TRONG TÔI
  // =========================================================================
  {
    id: 'tv_cd_nt_p5_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ngon_tu',
    lessonId: 'tv_cd_nt_p5',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Đọc đoạn văn “Quê hương trong tôi” (Phong Dương) và thực hiện các yêu cầu sau:\n' +
      'a) Tìm 2 cặp từ có nghĩa giống nhau trong đoạn văn trên.\n' +
      'b) Giải nghĩa ngắn gọn 5 từ: da diết, thân thương, lồng lộng, thiêng liêng, yên bình.\n' +
      'c) Đặt 2 câu với từ “da diết” và “thân thương”.',
    contextPassage:
      'ĐOẠN VĂN “QUÊ HƯƠNG TRONG TÔI” (Phong Dương)\n' +
      '“Tôi xa quê bao nhiêu năm nhưng những buổi chiều đồng làng luôn nằm trong góc nhỏ lòng mình, da diết và đằm sâu. Bởi lẽ, quê hương dù đi đâu ai cũng nhớ và cũng mong ước ngày trở về. Lại được thả chân trần đi trên con đê lồng lộng gió, qua bến đò ngay gốc gạo mà nghe giọng quê mình sao thân thương quá đỗi! Tâm hồn tôi như được sống lại trong mênh mông hồi ức đẹp đẽ một thời nơi cố hương… Quê hương xứ sở là một điều thiêng liêng đã đằm sâu tận trong huyết quản. Dù ai đi đâu về đâu thì chốn quê hương vẫn là nơi yên bình nhất để tìm về với thương nhớ trọn vòng tay.”',
    minWords: 30,
    placeholder: 'Trình bày rõ ràng theo từng ý a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Tìm đúng 2 cặp từ cùng nghĩa trong đoạn văn',
        keywords: ['quê hương', 'cố hương', 'xứ sở', 'nhớ', 'thương nhớ'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'quê hương – cố hương (hoặc xứ sở); nhớ – thương nhớ.',
      },
      {
        id: 'c2',
        label: 'b) Giải nghĩa đúng 5 từ (da diết, thân thương, lồng lộng, thiêng liêng, yên bình)',
        keywords: ['nhớ nhung', 'sâu sắc', 'thân thiết', 'rộng mở', 'thoáng gió', 'cao quý', 'yên ổn', 'thanh bình'],
        minMatches: 3,
        points: 1.5,
        sampleDetail: 'da diết (nhớ nhung sâu sắc, day dứt không nguôi); thân thương (rất thân thiết, đáng yêu thương); lồng lộng (rộng mở, thoáng gió); thiêng liêng (cao quý, đáng tôn kính); yên bình (yên ổn, thanh bình).',
      },
      {
        id: 'c3',
        label: 'c) Đặt câu đúng và hay với “da diết” và “thân thương”',
        keywords: ['da diết', 'thân thương'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Em nhớ da diết tiếng ru êm ái của bà mỗi trưa hè. Giọng nói của mẹ luôn ấm áp, thân thương lạ thường.',
      },
    ],
    modelAnswer:
      'a) 2 cặp từ có nghĩa giống nhau trong đoạn: quê hương – cố hương (hoặc quê hương – xứ sở); nhớ – thương nhớ.\n' +
      'b) Giải nghĩa:\n' +
      '- da diết: tình cảm nhớ nhung sâu sắc, day dứt không nguôi.\n' +
      '- thân thương: rất thân thiết và đáng yêu thương.\n' +
      '- lồng lộng: rộng mở và thoáng gió.\n' +
      '- thiêng liêng: cao quý, đáng tôn kính.\n' +
      '- yên bình: yên ổn, thanh bình.\n' +
      'c) Đặt câu: Em nhớ da diết tiếng ru êm ái của bà mỗi dịp hè về. Giọng nói của mẹ luôn ấm áp, thân thương lạ thường.',
    points: 3.5,
    hints: {
      step1: 'Tìm trong đoạn các từ cùng chỉ “quê hương” (cố hương, xứ sở) và cùng chỉ nỗi “nhớ” (thương nhớ).',
      step2: 'Đặt từng từ vào câu văn gốc để giải thích nghĩa sát nhất: “con đê lồng lộng gió” → rộng mở, thoáng gió.',
      step3: 'Đặt 2 câu rõ ràng, diễn đạt tự nhiên với “da diết” và “thân thương”.',
    },
    rubricGuide: 'Ý a (1 điểm), ý b (1,5 điểm), ý c (1 điểm); tổng 3,5 điểm.',
  },
  {
    id: 'tv_cd_nt_p5_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ngon_tu',
    lessonId: 'tv_cd_nt_p5',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Đọc đoạn văn trích “Ngọn đồi biết hát” (Dương Hằng) và thực hiện các yêu cầu:\n' +
      'a) Tìm 3 cặp từ có nghĩa giống nhau trong đoạn văn trên.\n' +
      'b) Tìm các từ ngữ trái nghĩa với mỗi cặp từ vừa tìm được (ít nhất 5 từ trái nghĩa).',
    contextPassage:
      'ĐOẠN TRÍCH “NGỌN ĐỒI BIẾT HÁT” (Dương Hằng)\n' +
      '“Tôi sung sướng chạy ra sau nhà, vác cái vó chạy đi trong bóng tối đen kịt và mưa vẫn lất phất rơi… Buồn rầu, tôi đành lững thững đặt vó cạnh chú Vĩnh… Bố đã mua sẵn cho tôi một cái xô nhựa nhỏ để đựng cá. Tôi vội múc một ít nước cho vào xô để lũ cá có dòng nước hít thở, tung tăng bơi lội… Có những con cá bống bé xíu, tôi thích thú cho vào giữa hai bàn tay đang khum khum, say sưa ngắm nhìn. Thằng Trung không mê trò kéo vó như tôi… Nó gồng mình mới kéo nổi cái vó, và sự rề rà, chậm chạp ấy đã cho lũ cá cơ hội thoát thân mất rồi. Vó lên, duy nhất chỉ có một con đỉa chui vào. Tôi bò lăn ra cười với “thành quả” của nó. Nó hờn dỗi: – Trả mày đấy, Đen. Nó quay đi, miệng vẫn không ngớt làu bàu…”',
    minWords: 20,
    placeholder: 'Ghi 3 cặp từ giống nghĩa và các từ trái nghĩa tương ứng...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Tìm đúng 3 cặp từ giống nghĩa (sung sướng – thích thú; bé xíu – nhỏ; rề rà – chậm chạp)',
        keywords: ['sung sướng', 'thích thú', 'bé xíu', 'nhỏ', 'rề rà', 'chậm chạp'],
        minMatches: 4,
        points: 1.5,
        sampleDetail: '(1) sung sướng – thích thú; (2) bé xíu – nhỏ; (3) rề rà – chậm chạp.',
      },
      {
        id: 'c2',
        label: 'b) Tìm được ít nhất 5 từ trái nghĩa tương ứng với 3 cặp từ trên',
        keywords: ['buồn rầu', 'chán nản', 'hờn dỗi', 'to lớn', 'khổng lồ', 'đồ sộ', 'nhanh nhẹn', 'vội vã', 'thoăn thoắt', 'khẩn trương'],
        minMatches: 4,
        points: 1.5,
        sampleDetail: 'sung sướng/thích thú ↔ buồn rầu, chán nản, hờn dỗi; bé xíu/nhỏ ↔ to lớn, khổng lồ, đồ sộ; rề rà/chậm chạp ↔ nhanh nhẹn, vội vã, thoăn thoắt, khẩn trương.',
      },
    ],
    modelAnswer:
      'a) 3 cặp từ có nghĩa giống nhau trong đoạn văn:\n' +
      '(1) sung sướng – thích thú\n' +
      '(2) bé xíu – nhỏ\n' +
      '(3) rề rà – chậm chạp\n' +
      'b) Từ ngữ trái nghĩa với mỗi cặp từ trên:\n' +
      '- Trái nghĩa với sung sướng / thích thú: buồn rầu, chán nản, khổ sở, hờn dỗi, ủ rũ.\n' +
      '- Trái nghĩa với bé xíu / nhỏ: to lớn, khổng lồ, đồ sộ, vĩ đại, bao la.\n' +
      '- Trái nghĩa với rề rà / chậm chạp: nhanh nhẹn, vội vã, thoăn thoắt, hối hả, khẩn trương.',
    points: 3,
    hints: {
      step1: 'Tìm các cặp tính từ cùng chỉ cảm xúc vui, kích thước nhỏ và tốc độ chậm trong đoạn.',
      step2: '3 cặp là: sung sướng – thích thú; bé xíu – nhỏ; rề rà – chậm chạp.',
      step3: 'Tìm các từ trái nghĩa cho mỗi nhóm (ví dụ: buồn rầu, to lớn, khổng lồ, nhanh nhẹn, thoăn thoắt...).',
    },
    rubricGuide: 'Tìm đúng 3 cặp từ giống nghĩa (1,5 điểm) và đủ 5+ từ trái nghĩa phù hợp (1,5 điểm).',
  },
  {
    id: 'tv_cd_nt_p5_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ngon_tu',
    lessonId: 'tv_cd_nt_p5',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'nang_cao',
    prompt: 'Chọn từ ngữ sinh động, ấn tượng điền trực tiếp vào 6 chỗ trống (1)–(6) để hoàn thiện hai đoạn văn sau:',
    contextPassage:
      'HAI ĐOẠN VĂN VỀ QUÊ HƯƠNG VÀ THIÊN NHIÊN\n' +
      'Kho từ ngữ cho sẵn: êm ả, ngọt ngào, ngẩn ngơ, trong trẻo, du dương, rực rỡ\n' +
      'a) “Mùa xuân trở về. Nước biển ấm hẳn lên. Những con sóng không còn ầm ào nữa. Đại dương (1) ............... hát những lời ca (2) ............... Đàn cá hồi bỗng ngừng kiếm ăn, (3) ............... nhớ tới quê hương… “Nơi chôn rau cắt rốn” của chúng là thượng nguồn của dòng sông.” (Đặng Chương Ngạn)\n' +
      'b) “Trước khi về với thiên nhiên, tôi lưu luyến ngoảnh lại, cất tiếng ca (4) ..............., (5) ............... nhất như món quà cuối cùng dành tặng người bạn nhỏ… Nhất định khi trở về với núi rừng đại ngàn, tôi sẽ đặt nụ cười rạng rỡ của cậu bé vào trái tim – nụ cười ấy (6) ............... như ánh mặt trời.” (Sưu tầm)',
    expression: 'Điền 6 từ ngữ sinh động vào hai đoạn văn',
    steps: [
      {
        id: 's1',
        label: 'Ô trống (1)',
        placeholder: 'Chọn từ (1)',
        acceptedAnswers: ['êm ả', 'dịu dàng', 'êm đềm'],
        displayAnswer: 'êm ả',
        points: 0.5,
      },
      {
        id: 's2',
        label: 'Ô trống (2)',
        placeholder: 'Chọn từ (2)',
        acceptedAnswers: ['ngọt ngào', 'thiết tha', 'du dương'],
        displayAnswer: 'ngọt ngào',
        points: 0.5,
      },
      {
        id: 's3',
        label: 'Ô trống (3)',
        placeholder: 'Chọn từ (3)',
        acceptedAnswers: ['ngẩn ngơ', 'bâng khuâng'],
        displayAnswer: 'ngẩn ngơ',
        points: 0.5,
      },
      {
        id: 's4',
        label: 'Ô trống (4)',
        placeholder: 'Chọn từ (4)',
        acceptedAnswers: ['trong trẻo', 'cao vút'],
        displayAnswer: 'trong trẻo',
        points: 0.5,
      },
      {
        id: 's5',
        label: 'Ô trống (5)',
        placeholder: 'Chọn từ (5)',
        acceptedAnswers: ['du dương', 'ngọt ngào', 'thánh thót'],
        displayAnswer: 'du dương',
        points: 0.5,
      },
      {
        id: 's6',
        label: 'Ô trống (6)',
        placeholder: 'Chọn từ (6)',
        acceptedAnswers: ['rực rỡ', 'ấm áp', 'tỏa sáng', 'toả sáng'],
        displayAnswer: 'rực rỡ',
        points: 0.5,
      },
    ],
    points: 3,
    hints: {
      step1: 'Đoạn a) tả biển mùa xuân hết ầm ào nên cần tính từ nhẹ nhàng; đàn cá hồi dừng kiếm ăn để nhớ quê nên cần từ tả dáng vẻ “ngẩn ngơ”.',
      step2: 'Đoạn b) tả tiếng ca chim muông (“trong trẻo, du dương”) và nụ cười so sánh với ánh mặt trời (“rực rỡ” hoặc “ấm áp”).',
      step3: 'Đáp án: (1) êm ả; (2) ngọt ngào; (3) ngẩn ngơ; (4) trong trẻo; (5) du dương; (6) rực rỡ.',
    },
    rubricGuide: 'Mỗi ô trống điền đúng được 0,5 điểm (tổng 3 điểm).',
  },

  // =========================================================================
  // PHIẾU 6: CUỘC SỐNG MẾN YÊU
  // =========================================================================
  {
    id: 'tv_cd_nt_p6_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ngon_tu',
    lessonId: 'tv_cd_nt_p6',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'van_dung',
    prompt: 'Đọc đoạn trích của Trần Tùng Chinh và tìm TỪ trong văn bản tương ứng với mỗi nghĩa bên dưới:',
    contextPassage:
      'ĐOẠN TRÍCH (Trần Tùng Chinh)\n' +
      '“Và một ngày cũng ngập tràn những ánh nắng ngọt ngào như mật ong, với những làn gió mềm mại như tơ lụa mơn man cây lá trong vườn, từ trong cái kén của mình, Sâu Bướm – lúc này là một cô bướm xinh xắn, rực rỡ sắc màu với đôi cánh được vẽ lên rất nhiều những hoa văn tinh xảo, bắt đầu cựa mình và tung cánh… Những bông hoa tràn ngập hương thơm gần đó, nghiêng người gửi đến cô bướm những lời chúc mừng nồng nhiệt. Có những bông hoa còn rung mình tung lên những đợt phấn hoa lấp lánh trong ánh nắng mai như mời gọi cô sà đến hút mật. Lúc này cô không còn là bé Sâu Bướm xấu xí nữa. Đã có một sự lột xác vô cùng kỳ diệu mang đến cho cô một hình hài mới mẻ, xinh tươi và quyến rũ.”',
    expression: 'Tìm 6 từ trong văn bản ứng với 6 nghĩa (1)–(6)',
    steps: [
      {
        id: 's1',
        label: '(1) rất tinh vi và khéo léo: ...............',
        placeholder: 'Nhập từ (1)',
        acceptedAnswers: ['tinh xảo'],
        displayAnswer: 'tinh xảo',
        points: 0.5,
      },
      {
        id: 's2',
        label: '(2) lướt nhẹ trên bề mặt, gây cảm giác dễ chịu: ...............',
        placeholder: 'Nhập từ (2)',
        acceptedAnswers: ['mơn man'],
        displayAnswer: 'mơn man',
        points: 0.5,
      },
      {
        id: 's3',
        label: '(3) làm cho người ta mê mẩn mà theo: ...............',
        placeholder: 'Nhập từ (3)',
        acceptedAnswers: ['quyến rũ'],
        displayAnswer: 'quyến rũ',
        points: 0.5,
      },
      {
        id: 's4',
        label: '(4) đầy nhiệt tình và rất thắm thiết: ...............',
        placeholder: 'Nhập từ (4)',
        acceptedAnswers: ['nồng nhiệt'],
        displayAnswer: 'nồng nhiệt',
        points: 0.5,
      },
      {
        id: 's5',
        label: '(5) có màu sắc tươi sáng đẹp đẽ và nổi bật hẳn lên, làm cho ai cũng phải chú ý: ...............',
        placeholder: 'Nhập từ (5)',
        acceptedAnswers: ['rực rỡ'],
        displayAnswer: 'rực rỡ',
        points: 0.5,
      },
      {
        id: 's6',
        label: '(6) có rất nhiều, đến mức như bao phủ, che lấp hết cả bề mặt: ...............',
        placeholder: 'Nhập từ (6)',
        acceptedAnswers: ['ngập tràn', 'tràn ngập'],
        displayAnswer: 'ngập tràn',
        points: 0.5,
      },
    ],
    points: 3,
    hints: {
      step1: 'Tìm các từ miêu tả hoa văn đôi cánh, làn gió lướt qua cây lá, lời chúc mừng và sắc màu cánh bướm.',
      step2: 'hoa văn rất tinh vi khéo léo → tinh xảo; gió lướt nhẹ dễ chịu → mơn man; đầy nhiệt tình → nồng nhiệt.',
      step3: 'Đáp án: (1) tinh xảo; (2) mơn man; (3) quyến rũ; (4) nồng nhiệt; (5) rực rỡ; (6) ngập tràn.',
    },
    rubricGuide: 'Mỗi từ tìm đúng trong văn bản được 0,5 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_nt_p6_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ngon_tu',
    lessonId: 'tv_cd_nt_p6',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Tìm ít nhất 2 từ có nghĩa giống nhau (ĐN) và 2 từ có nghĩa trái ngược (TN) với mỗi từ dưới đây:\n' +
      'a) mềm mại\n' +
      'b) ngập tràn\n' +
      'c) nồng nhiệt\n' +
      'd) hạnh phúc',
    minWords: 20,
    placeholder: 'Ghi rõ Nghĩa giống và Nghĩa trái ngược cho từng từ a), b), c), d)...',
    criteria: [
      {
        id: 'c1',
        label: 'a) mềm mại (ĐN & TN)',
        keywords: ['dịu dàng', 'uyển chuyển', 'thướt tha', 'cứng nhắc', 'thô cứng', 'cứng'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'ĐN: dịu dàng, uyển chuyển, thướt tha | TN: cứng nhắc, thô cứng.',
      },
      {
        id: 'c2',
        label: 'b) ngập tràn (ĐN & TN)',
        keywords: ['tràn đầy', 'đầy ắp', 'chan chứa', 'vơi cạn', 'trống rỗng', 'thiếu thốn'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'ĐN: tràn đầy, đầy ắp, chan chứa | TN: vơi cạn, trống rỗng.',
      },
      {
        id: 'c3',
        label: 'c) nồng nhiệt (ĐN & TN)',
        keywords: ['nhiệt tình', 'thắm thiết', 'tha thiết', 'lạnh nhạt', 'hờ hững', 'thờ ơ'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'ĐN: nhiệt tình, tha thiết, thắm thiết | TN: lạnh nhạt, hờ hững.',
      },
      {
        id: 'c4',
        label: 'd) hạnh phúc (ĐN & TN)',
        keywords: ['vui sướng', 'sung sướng', 'mãn nguyện', 'đau khổ', 'bất hạnh', 'buồn khổ'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'ĐN: vui sướng, sung sướng, mãn nguyện | TN: đau khổ, bất hạnh.',
      },
    ],
    modelAnswer:
      'a) mềm mại → ĐN: dịu dàng, thướt tha, uyển chuyển | TN: cứng nhắc, thô cứng.\n' +
      'b) ngập tràn → ĐN: tràn đầy, đầy ắp, chan chứa | TN: vơi cạn, trống rỗng.\n' +
      'c) nồng nhiệt → ĐN: nhiệt tình, tha thiết, thắm thiết | TN: lạnh nhạt, hờ hững.\n' +
      'd) hạnh phúc → ĐN: vui sướng, sung sướng, mãn nguyện | TN: đau khổ, bất hạnh.',
    points: 3,
    hints: {
      step1: 'Hiểu rõ nghĩa cốt lõi của từng tính từ rồi tìm từ cùng sắc thái (đồng nghĩa) và đối lập sắc thái (trái nghĩa).',
      step2: 'Ví dụ: “ngập tràn” chỉ sự đầy ắp → trái nghĩa là “vơi cạn, trống rỗng”; “nồng nhiệt” → trái nghĩa là “lạnh nhạt, hờ hững”.',
      step3: 'Trình bày rõ ràng 4 mục a, b, c, d với đủ cả đồng nghĩa và trái nghĩa.',
    },
    rubricGuide: 'Mỗi ý tìm đủ đồng nghĩa và trái nghĩa chính xác được 0,75 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_nt_p6_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ngon_tu',
    lessonId: 'tv_cd_nt_p6',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'van_dung',
    prompt: 'Chọn từ ngữ sinh động, ấn tượng điền trực tiếp vào 6 chỗ trống (1)–(6) để hoàn thiện đoạn truyện Bambi:',
    contextPassage:
      'ĐOẠN TRUYỆN “BAMBI – CÂU CHUYỆN RỪNG XANH”\n' +
      'Kho từ ngữ cho sẵn: vui sướng, xanh rì, mênh mông, hạnh phúc, khao khát, thơm nồng\n' +
      '“Bambi nhảy vọt ra. Một niềm (1) ............... vô bờ bến bừng lên trong chú hươu non, cảm xúc ấy mạnh mẽ như có phép thần khiến nó quên béng đi mọi lo âu. Hồi ở trong rừng rậm, nó chỉ thấy có tán lá (2) ............... trên đầu và hiếm hoi lắm mới thấp thoáng thấy những mảnh trời xanh trong. Còn bây giờ nó được chiêm ngưỡng cả bầu trời (3) ..............., và chẳng hiểu vì sao nó lại thấy thích chí lạ… Thế mà giờ đây Bambi bỗng nhiên lại được đứng dưới vầng thái dương rực rỡ chói loà ôm ấp sưởi ấm nó, khiến mắt chú hươu non nhắm tịt nhưng tim nó lại căng phồng (4) ............... Bambi ngây ngất; trong nó chỉ còn niềm sung sướng thoả mãn… Nó thèm muốn, nó (5) ............... được nhảy… Mùi hương (6) ............... của đồng cỏ khiến chú hươu non hạnh phúc hơn bao giờ hết, tới mức nó phải nhảy cẫng lên.”',
    expression: 'Điền 6 từ ngữ gợi tả vào đoạn truyện Bambi',
    steps: [
      {
        id: 's1',
        label: 'Ô trống (1)',
        placeholder: 'Chọn từ (1)',
        acceptedAnswers: ['vui sướng'],
        displayAnswer: 'vui sướng',
        points: 0.5,
      },
      {
        id: 's2',
        label: 'Ô trống (2)',
        placeholder: 'Chọn từ (2)',
        acceptedAnswers: ['xanh rì'],
        displayAnswer: 'xanh rì',
        points: 0.5,
      },
      {
        id: 's3',
        label: 'Ô trống (3)',
        placeholder: 'Chọn từ (3)',
        acceptedAnswers: ['mênh mông'],
        displayAnswer: 'mênh mông',
        points: 0.5,
      },
      {
        id: 's4',
        label: 'Ô trống (4)',
        placeholder: 'Chọn từ (4)',
        acceptedAnswers: ['hạnh phúc'],
        displayAnswer: 'hạnh phúc',
        points: 0.5,
      },
      {
        id: 's5',
        label: 'Ô trống (5)',
        placeholder: 'Chọn từ (5)',
        acceptedAnswers: ['khao khát'],
        displayAnswer: 'khao khát',
        points: 0.5,
      },
      {
        id: 's6',
        label: 'Ô trống (6)',
        placeholder: 'Chọn từ (6)',
        acceptedAnswers: ['thơm nồng'],
        displayAnswer: 'thơm nồng',
        points: 0.5,
      },
    ],
    points: 3,
    hints: {
      step1: 'Dựa vào các danh từ và động từ đứng liền trước: niềm..., tán lá..., bầu trời..., căng phồng..., thèm muốn / ..., mùi hương...',
      step2: 'Tán lá → xanh rì; bầu trời → mênh mông; đồng nghĩa với thèm muốn → khao khát; mùi hương đồng cỏ → thơm nồng.',
      step3: 'Đáp án: (1) vui sướng; (2) xanh rì; (3) mênh mông; (4) hạnh phúc; (5) khao khát; (6) thơm nồng.',
    },
    rubricGuide: 'Mỗi ô trống điền đúng được 0,5 điểm (tổng 3 điểm).',
  },

  // =========================================================================
  // PHIẾU 7: MẢNH GHÉP YÊU THƯƠNG
  // =========================================================================
  {
    id: 'tv_cd_nt_p7_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ngon_tu',
    lessonId: 'tv_cd_nt_p7',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'van_dung',
    prompt: 'Đọc đoạn trích truyện “Bác rất thương loài vật” và tìm TỪ trong văn bản tương ứng với mỗi nghĩa bên dưới:',
    contextPassage:
      'TRÍCH TRUYỆN “BÁC RẤT THƯƠNG LOÀI VẬT”\n' +
      '“Lúc ở chiến khu, Bác Hồ nuôi một con chó, một con mèo và một con khỉ… Không biết Bác dạy thế nào mà chúng lại quấn quýt nhau, thường đùa giỡn, không trêu chọc nhau bao giờ… Chó chạy thong thả, khỉ buông thõng hai tay, ngồi ngúc nga ngúc ngắc. Ai trông thấy cũng phải cười. Con mèo đen có đốm trắng thì ngao ngao, lững thững chạy theo. Bữa nọ, Bác vừa quay lưng ngó ra sân, nó bèn rón rén bốc trộm cơm của Bác… Con khỉ vội lom khom chạy đi, vừa chạy vừa quay lại nhìn như sợ Bác giận. Bác mỉm cười, nụ cười rất hiền lành.”',
    expression: 'Tìm 6 từ trong văn bản ứng với 6 nghĩa (1)–(6)',
    steps: [
      {
        id: 's1',
        label: '(1) luôn luôn ở bên nhau như không thể rời xa, vì yêu mến, quyến luyến: ...............',
        placeholder: 'Nhập từ (1)',
        acceptedAnswers: ['quấn quýt'],
        displayAnswer: 'quấn quýt',
        points: 0.5,
      },
      {
        id: 's2',
        label: '(2) từ gợi tả dáng đi thong thả, chậm rãi từng bước một: ...............',
        placeholder: 'Nhập từ (2)',
        acceptedAnswers: ['lững thững'],
        displayAnswer: 'lững thững',
        points: 0.5,
      },
      {
        id: 's3',
        label: '(3) từ gợi tả dáng điệu của động tác cố làm cho thật nhẹ nhàng vì sợ gây tiếng động: ...............',
        placeholder: 'Nhập từ (3)',
        acceptedAnswers: ['rón rén'],
        displayAnswer: 'rón rén',
        points: 0.5,
      },
      {
        id: 's4',
        label: '(4) tỏ ra rất hiền và tốt bụng, không hề có những hành động gây hại cho bất kì ai: ...............',
        placeholder: 'Nhập từ (4)',
        acceptedAnswers: ['hiền lành'],
        displayAnswer: 'hiền lành',
        points: 0.5,
      },
      {
        id: 's5',
        label: '(5) đùa chơi cho vui (nói khái quát): ...............',
        placeholder: 'Nhập từ (5)',
        acceptedAnswers: ['đùa giỡn'],
        displayAnswer: 'đùa giỡn',
        points: 0.5,
      },
      {
        id: 's6',
        label: '(6) từ gợi tả tư thế còng lưng xuống để làm việc gì đó: ...............',
        placeholder: 'Nhập từ (6)',
        acceptedAnswers: ['lom khom'],
        displayAnswer: 'lom khom',
        points: 0.5,
      },
    ],
    points: 3,
    hints: {
      step1: 'Tìm các từ láy và từ ghép gợi tả hành động của chó, mèo, khỉ và nụ cười của Bác Hồ.',
      step2: 'dáng đi chậm rãi → lững thững; cố làm nhẹ nhàng sợ gây tiếng động → rón rén; tư thế còng lưng → lom khom.',
      step3: 'Đáp án: (1) quấn quýt; (2) lững thững; (3) rón rén; (4) hiền lành; (5) đùa giỡn; (6) lom khom.',
    },
    rubricGuide: 'Mỗi từ tìm đúng trong văn bản được 0,5 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_nt_p7_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ngon_tu',
    lessonId: 'tv_cd_nt_p7',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Đọc truyện “Kiến Mẹ và các con” rồi thực hiện 2 yêu cầu:\n' +
      'a) Giải nghĩa ngắn gọn 4 từ: tất bật, vỗ về, thì thầm, âu yếm.\n' +
      'b) Đặt câu với 2 từ em thích nhất trong 4 từ trên.',
    contextPassage:
      'TRUYỆN “KIẾN MẸ VÀ CÁC CON”\n' +
      '“Kiến là một gia đình lớn. Kiến Mẹ có chín nghìn bảy trăm con. Tối nào Kiến Mẹ cũng tất bật trong phòng ngủ của đàn con để vỗ về và thơm từng đứa… Kiến Mẹ đến thơm vào má chú kiến con nằm ở hàng đầu tiên. Sau khi được mẹ thơm, chú kiến này quay sang thơm vào má kiến con bên cạnh và thì thầm: – Mẹ gửi một cái hôn cho em đấy! Cứ thế lần lượt các kiến con hôn truyền nhau và nhờ thế Kiến Mẹ có thể chợp mắt mà vẫn âu yếm được cả đàn con.”',
    minWords: 22,
    placeholder: 'Giải nghĩa 4 từ ở ý a) và đặt 2 câu hoàn chỉnh ở ý b)...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Giải nghĩa 4 từ (tất bật, vỗ về, thì thầm, âu yếm)',
        keywords: ['bận rộn', 'vội vã', 'an ủi', 'dỗ dành', 'nói nhỏ', 'yêu thương', 'trìu mến'],
        minMatches: 3,
        points: 2,
        sampleDetail: 'tất bật (vội vã, bận rộn không ngừng tay); vỗ về (an ủi, dỗ dành nhẹ nhàng); thì thầm (nói nhỏ nhẹ như chỉ đủ cho người bên cạnh nghe); âu yếm (biểu lộ tình yêu thương trìu mến).',
      },
      {
        id: 'c2',
        label: 'b) Đặt 2 câu hay, đúng ngữ pháp với 2 trong 4 từ đã giải nghĩa',
        keywords: ['tất bật', 'vỗ về', 'thì thầm', 'âu yếm'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Mẹ luôn tất bật chuẩn bị bữa sáng cho cả nhà. Bà âu yếm xoa đầu và vỗ về em mỗi khi em buồn.',
      },
    ],
    modelAnswer:
      'a) Giải nghĩa:\n' +
      '- tất bật: vội vã, bận rộn không ngừng tay.\n' +
      '- vỗ về: an ủi, dỗ dành nhẹ nhàng.\n' +
      '- thì thầm: nói nhỏ nhẹ như chỉ đủ cho người bên cạnh nghe.\n' +
      '- âu yếm: biểu lộ tình yêu thương trìu mến.\n' +
      'b) Đặt câu:\n' +
      '- Mẹ luôn tất bật chuẩn bị bữa sáng rồi âu yếm dặn dò em trước khi đi học.\n' +
      '- Đêm xuống, mẹ nhẹ nhàng vỗ về và thì thầm kể chuyện cổ tích cho bé ngủ.',
    points: 3,
    hints: {
      step1: 'Gắn từng từ vào tình huống Kiến Mẹ chăm sóc đàn con để giải nghĩa thật chính xác.',
      step2: 'tất bật → bận rộn không ngừng tay; vỗ về → dỗ dành nhẹ nhàng; thì thầm → nói rất nhỏ bên tai; âu yếm → đầy trìu mến yêu thương.',
      step3: 'Đặt 2 câu có chứa ít nhất 2 từ trong nhóm trên, diễn đạt tự nhiên, giàu cảm xúc.',
    },
    rubricGuide: 'Giải nghĩa chính xác 4 từ (2 điểm) và đặt 2 câu đúng ngữ pháp (1 điểm).',
  },
  {
    id: 'tv_cd_nt_p7_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ngon_tu',
    lessonId: 'tv_cd_nt_p7',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'nang_cao',
    prompt: 'Chọn từ ngữ sinh động, ấn tượng điền trực tiếp vào 9 chỗ trống (1)–(9) để hoàn thiện đoạn văn của Trần Tùng Chinh:',
    contextPassage:
      'ĐOẠN VĂN VỀ ƯỚC MƠ CA SĨ (Trần Tùng Chinh)\n' +
      'Kho từ ngữ cho sẵn: bất hạnh, thiệt thòi, lảnh lót, thánh thót, éo le, xích lại, yêu thương, chăm chỉ, kiên trì\n' +
      '“– Con gái ngoan, khi con làm ca sĩ, con không chỉ hát nhạc vui mà còn hát nhạc buồn. Đôi khi người ta phải biết buồn thì cuộc sống mới đẹp hơn con à. Ví dụ như khi con cất tiếng hát của mình để chia sẻ với những bạn nhỏ (1) ..............., (2) ............... Ừ nhỉ, Phương hiểu rồi. Mai mốt lớn lên, khi ước mơ ca sĩ trở thành sự thật, Phương sẽ hát thật vui, (3) ............... như chim hoạ mi và (4) ............... như chim sơn ca để có thể bay đi khắp nơi biểu diễn cho tất cả mọi người. Và Phương cũng sẽ hát cho mọi người biết buồn trước những cảnh đời (5) ..............., để mọi người sẽ (6) ............... đến nhau nhiều hơn, (7) ............... nhau nhiều hơn. Nhưng muốn trở thành ca sĩ thì Phương phải (8) ............... và (9) ............... luyện tập thôi.”',
    expression: 'Điền 9 từ ngữ giàu cảm xúc vào đoạn văn của Trần Tùng Chinh',
    steps: [
      {
        id: 's1',
        label: 'Ô trống (1)',
        placeholder: 'Chọn từ (1)',
        acceptedAnswers: ['bất hạnh', 'thiệt thòi', 'khó khăn'],
        displayAnswer: 'bất hạnh',
        points: 0.5,
      },
      {
        id: 's2',
        label: 'Ô trống (2)',
        placeholder: 'Chọn từ (2)',
        acceptedAnswers: ['thiệt thòi', 'bất hạnh', 'nghèo khó'],
        displayAnswer: 'thiệt thòi',
        points: 0.5,
      },
      {
        id: 's3',
        label: 'Ô trống (3)',
        placeholder: 'Chọn từ (3)',
        acceptedAnswers: ['lảnh lót', 'thánh thót', 'véo von'],
        displayAnswer: 'lảnh lót',
        points: 0.5,
      },
      {
        id: 's4',
        label: 'Ô trống (4)',
        placeholder: 'Chọn từ (4)',
        acceptedAnswers: ['thánh thót', 'lảnh lót', 'véo von'],
        displayAnswer: 'thánh thót',
        points: 0.5,
      },
      {
        id: 's5',
        label: 'Ô trống (5)',
        placeholder: 'Chọn từ (5)',
        acceptedAnswers: ['éo le', 'bất hạnh', 'khốn khó'],
        displayAnswer: 'éo le',
        points: 0.5,
      },
      {
        id: 's6',
        label: 'Ô trống (6)',
        placeholder: 'Chọn từ (6)',
        acceptedAnswers: ['xích lại', 'gần gũi'],
        displayAnswer: 'xích lại',
        points: 0.5,
      },
      {
        id: 's7',
        label: 'Ô trống (7)',
        placeholder: 'Chọn từ (7)',
        acceptedAnswers: ['yêu thương', 'quan tâm', 'chia sẻ'],
        displayAnswer: 'yêu thương',
        points: 0.5,
      },
      {
        id: 's8',
        label: 'Ô trống (8)',
        placeholder: 'Chọn từ (8)',
        acceptedAnswers: ['chăm chỉ', 'kiên trì', 'nỗ lực'],
        displayAnswer: 'chăm chỉ',
        points: 0.5,
      },
      {
        id: 's9',
        label: 'Ô trống (9)',
        placeholder: 'Chọn từ (9)',
        acceptedAnswers: ['kiên trì', 'chăm chỉ', 'bền bỉ'],
        displayAnswer: 'kiên trì',
        points: 0.5,
      },
    ],
    points: 4.5,
    hints: {
      step1: 'Chia 9 ô theo 4 cụm ý: (1)–(2) tả hoàn cảnh bạn nhỏ cần chia sẻ; (3)–(4) tả tiếng hát như hoạ mi, sơn ca; (5)–(7) cảnh đời & gắn kết yêu thương; (8)–(9) thái độ luyện tập.',
      step2: 'cảnh đời → éo le; ... đến nhau nhiều hơn → xích lại; ... nhau nhiều hơn → yêu thương.',
      step3: 'Đáp án: (1) bất hạnh; (2) thiệt thòi; (3) lảnh lót; (4) thánh thót; (5) éo le; (6) xích lại; (7) yêu thương; (8) chăm chỉ; (9) kiên trì.',
    },
    rubricGuide: 'Mỗi chỗ trống điền đúng được 0,5 điểm (tổng 4,5 điểm).',
  },

  // =========================================================================
  // PHIẾU 8: THANH ÂM ĐẸP ĐẼ
  // =========================================================================
  {
    id: 'tv_cd_nt_p8_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ngon_tu',
    lessonId: 'tv_cd_nt_p8',
    examIds: [],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    prompt: 'Đọc đoạn văn trích “Bambi – câu chuyện rừng xanh” rồi nối mỗi âm thanh ở cột trái với từ mô phỏng tương ứng ở cột phải:',
    contextPassage:
      'ĐOẠN TRÍCH “BAMBI – CÂU CHUYỆN RỪNG XANH”\n' +
      '“Từ ngoài rừng vọng vào tiếng cành lá lao xao. Thi thoảng có tiếng kêu ríu rít của bầy sẻ ngô, tiếng gõ kiến gõ vào cây nghe cồng cộc, hay tiếng quạ quang quác não nề. Nhưng ngoài ra thì không còn một âm thanh nào khác, tất cả đều chìm trong im lặng. Nếu chăm chú lắng nghe, ta còn nghe được cả tiếng không khí cháy xèo xèo dưới cái nắng giữa trưa.”',
    instruction: 'Chọn từng âm thanh ở cột trái rồi nối với từ tượng thanh miêu tả đúng ở cột phải.',
    leftColumnTitle: 'Âm thanh trong rừng',
    rightColumnTitle: 'Từ mô phỏng âm thanh',
    pairs: [
      { id: 'p1', leftText: '1) Tiếng cành lá', rightText: 'lao xao (nhiều tiếng nhỏ, khẽ, xen lẫn nhau)' },
      { id: 'p2', leftText: '2) Tiếng không khí cháy', rightText: 'xèo xèo (tiếng như vật cháy hoặc nước gặp lửa nóng)' },
      { id: 'p3', leftText: '3) Tiếng kêu của bầy sẻ ngô', rightText: 'ríu rít (tiếng chim kêu nhỏ, liên tiếp, vui tai)' },
      { id: 'p4', leftText: '4) Tiếng gõ kiến', rightText: 'cồng cộc (tiếng gõ vang, khô và đục vào gỗ)' },
      { id: 'p5', leftText: '5) Tiếng quạ', rightText: 'quang quác (tiếng kêu to, vang và khô của quạ)' },
    ],
    rightOrder: ['p2', 'p4', 'p1', 'p3', 'p5'],
    points: 2.5,
    hints: {
      step1: 'Đọc từng cụm danh từ và từ tượng thanh đi liền sau nó trong đoạn văn Bambi.',
      step2: 'cành lá – lao xao; không khí cháy – xèo xèo; sẻ ngô – ríu rít; gõ kiến – cồng cộc; quạ – quang quác.',
      step3: 'Kết quả nối: 1 – lao xao; 2 – xèo xèo; 3 – ríu rít; 4 – cồng cộc; 5 – quang quác.',
    },
    rubricGuide: 'Mỗi cặp nối chính xác được 0,5 điểm (tổng 2,5 điểm).',
  },
  {
    id: 'tv_cd_nt_p8_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ngon_tu',
    lessonId: 'tv_cd_nt_p8',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Đọc đoạn trích của Trần Hoài Dương và thực hiện 2 yêu cầu:\n' +
      'a) Ghi lại ít nhất 5 từ ngữ mô phỏng âm thanh (từ tượng thanh) có trong đoạn văn trên.\n' +
      'b) Chọn 2 từ tượng thanh em vừa tìm được và giải nghĩa ngắn gọn.',
    contextPassage:
      'ĐOẠN TRÍCH (Trần Hoài Dương)\n' +
      '“Tiếng hò reo lại rộ lên. Hoạ Mi mừng rỡ hót ríu ran… Tiếng hót của Hoạ Mi lúc ấy chưa được hay như bây giờ, chỉ “chíp chiu… chíp chiu…” nhưng chú vẫn nhiệt tình hót với tất cả tấm lòng mình… Tiếng cây xào xạc, tiếng sóng biển gầm thét, tiếng dòng sông rì rào, tiếng suối chảy róc rách, tiếng rì rầm của mưa rơi, tiếng cựa mình của lộc non chồi biếc, tiếng lá reo, tiếng chim hót… Cả bầu trời xao xuyến vì những tiếng vàng tiếng bạc ngân nga. Tưởng như có muôn ngàn chiếc chuông nhỏ cùng rung lên thánh thót.”',
    minWords: 15,
    placeholder: 'Ghi các từ mô phỏng âm thanh ở ý a) và giải nghĩa 2 từ ở ý b)...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Tìm được ít nhất 5 từ mô phỏng âm thanh trong đoạn văn',
        keywords: ['ríu ran', 'chíp chiu', 'xào xạc', 'gầm thét', 'rì rào', 'róc rách', 'rì rầm', 'ngân nga', 'thánh thót'],
        minMatches: 5,
        points: 2,
        sampleDetail: 'ríu ran, chíp chiu, xào xạc, gầm thét, rì rào, róc rách, rì rầm, ngân nga, thánh thót.',
      },
      {
        id: 'c2',
        label: 'b) Giải nghĩa ngắn gọn, chính xác 2 từ tượng thanh vừa tìm',
        keywords: ['tiếng', 'âm thanh', 'chim', 'suối', 'lá', 'nước', 'trong trẻo', 'nhỏ', 'vang'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'róc rách: tiếng nước suối chảy qua khe đá nhẹ nhàng, liên tiếp; thánh thót: âm thanh cao, trong trẻo và ngân vang êm tai.',
      },
    ],
    modelAnswer:
      'a) Các từ ngữ mô phỏng âm thanh trong đoạn: ríu ran, chíp chiu, xào xạc, gầm thét, rì rào, róc rách, rì rầm, ngân nga, thánh thót.\n' +
      'b) Giải nghĩa 2 từ:\n' +
      '- róc rách: tiếng nước suối chảy nhẹ, đều và trong trẻo qua khe đá.\n' +
      '- thánh thót: âm thanh trong trẻo, cao vút, khi khoan khi nhặt nghe rất êm tai.',
    points: 3,
    hints: {
      step1: 'Lần theo các cụm “Tiếng cây…”, “tiếng sóng biển…”, “tiếng dòng sông…”, “tiếng suối chảy…”, “tiếng … của mưa rơi”.',
      step2: 'Các từ tượng thanh gồm: ríu ran, chíp chiu, xào xạc, gầm thét, rì rào, róc rách, rì rầm, ngân nga, thánh thót.',
      step3: 'Chọn 2 từ quen thuộc như “róc rách” và “thánh thót” để giải nghĩa ngắn gọn.',
    },
    rubricGuide: 'Tìm đúng từ 5 từ tượng thanh trở lên (2 điểm) và giải nghĩa đúng 2 từ (1 điểm).',
  },
  {
    id: 'tv_cd_nt_p8_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ngon_tu',
    lessonId: 'tv_cd_nt_p8',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'nang_cao',
    prompt: 'Chọn từ ngữ sinh động, ấn tượng điền trực tiếp vào 9 chỗ trống (1)–(9) để hoàn thiện hai đoạn văn “Cây âm nhạc” và “Hoạ mi hót”:',
    contextPassage:
      'HAI ĐOẠN VĂN “CÂY ÂM NHẠC” & “HOẠ MI HÓT”\n' +
      'Kho từ ngữ cho sẵn: tài ba, rộn rã, xanh rì, trầm bổng, mát lành, thánh thót, ngon lành, vang lừng\n' +
      'a) CÂY ÂM NHẠC: “Tiếc là những nốt nhạc ấy không viết vào khuôn cho nên không một nhạc công nào, dù tài giỏi đến đâu, tấu nổi bản nhạc của thiên nhiên ấy, chỉ trừ những nhạc sĩ (1) ............... của mùa hè là những chú ve sầu (2) ............... trong tán lá xanh nồng nàn bằng những chiếc vĩ cầm vô hình. Cây sấu là cây âm nhạc đó, với cái gốc có vẻ cô bạnh và tán lá tròn (3) ............... óng biếc sau cơn mưa, mà mỗi quả sấu là một nốt nhạc (4) ............... trong gió trong trời.” (Băng Sơn)\n' +
      'b) HOẠ MI HÓT: “Hình như nó vui mừng vì suốt ngày đã được tha hồ rong ruổi bay chơi trong khắp trời mây gió, uống bao nhiêu nước suối (5) ............... trong khe núi. Cho nên những buổi chiều tiếng hót có khi (6) ..............., có khi (7) ..............., như một điệu đàn trong bóng xế… Hót một lúc lâu, nhạc sĩ giang hồ không tên không tuổi ấy từ từ nhắm hai mắt lại, thu đầu vào lông cổ, im lặng ngủ, ngủ (8) ............... sau một cuộc viễn du trong bóng đêm dày. Rồi hôm sau, khi phương đông vừa vẩn bụi hồng, con hoạ mi ấy lại hót (9) ............... chào nắng sớm.” (Ngọc Giao)',
    expression: 'Điền 9 từ ngữ sinh động vào hai đoạn văn (lưu ý “trầm bổng” có thể dùng 2 lần)',
    steps: [
      {
        id: 's1',
        label: 'Ô trống (1)',
        placeholder: 'Chọn từ (1)',
        acceptedAnswers: ['tài ba', 'tài hoa'],
        displayAnswer: 'tài ba',
        points: 0.5,
      },
      {
        id: 's2',
        label: 'Ô trống (2)',
        placeholder: 'Chọn từ (2)',
        acceptedAnswers: ['rộn rã', 'say sưa'],
        displayAnswer: 'rộn rã',
        points: 0.5,
      },
      {
        id: 's3',
        label: 'Ô trống (3)',
        placeholder: 'Chọn từ (3)',
        acceptedAnswers: ['xanh rì', 'xanh um'],
        displayAnswer: 'xanh rì',
        points: 0.5,
      },
      {
        id: 's4',
        label: 'Ô trống (4)',
        placeholder: 'Chọn từ (4)',
        acceptedAnswers: ['trầm bổng', 'ngân vang'],
        displayAnswer: 'trầm bổng',
        points: 0.5,
      },
      {
        id: 's5',
        label: 'Ô trống (5)',
        placeholder: 'Chọn từ (5)',
        acceptedAnswers: ['mát lành', 'trong vắt', 'mát lạnh'],
        displayAnswer: 'mát lành',
        points: 0.5,
      },
      {
        id: 's6',
        label: 'Ô trống (6)',
        placeholder: 'Chọn từ (6)',
        acceptedAnswers: ['trầm bổng', 'êm ái'],
        displayAnswer: 'trầm bổng',
        points: 0.5,
      },
      {
        id: 's7',
        label: 'Ô trống (7)',
        placeholder: 'Chọn từ (7)',
        acceptedAnswers: ['thánh thót', 'véo von'],
        displayAnswer: 'thánh thót',
        points: 0.5,
      },
      {
        id: 's8',
        label: 'Ô trống (8)',
        placeholder: 'Chọn từ (8)',
        acceptedAnswers: ['ngon lành', 'say sưa'],
        displayAnswer: 'ngon lành',
        points: 0.5,
      },
      {
        id: 's9',
        label: 'Ô trống (9)',
        placeholder: 'Chọn từ (9)',
        acceptedAnswers: ['vang lừng', 'vang vọng', 'rộn rã'],
        displayAnswer: 'vang lừng',
        points: 0.5,
      },
    ],
    points: 4.5,
    hints: {
      step1: 'Đoạn a): nhạc sĩ mùa hè (tài ba), ve sầu (rộn rã), tán lá tròn (xanh rì), nốt nhạc (trầm bổng).',
      step2: 'Đoạn b): nước suối (mát lành), tiếng hót khi trầm bổng khi thánh thót, ngủ (ngon lành), hót (vang lừng) chào nắng sớm.',
      step3: 'Đáp án: (1) tài ba; (2) rộn rã; (3) xanh rì; (4) trầm bổng; (5) mát lành; (6) trầm bổng; (7) thánh thót; (8) ngon lành; (9) vang lừng.',
    },
    rubricGuide: 'Mỗi chỗ trống điền đúng được 0,5 điểm (tổng 4,5 điểm).',
  },
  {
    id: 'tv_cd_nt_p8_b4',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ngon_tu',
    lessonId: 'tv_cd_nt_p8',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt:
      'Dựa vào sơ đồ gợi ý dưới đây, viết đoạn văn ngắn (5–7 câu) miêu tả sức lay động kì diệu của tiếng chim buổi sớm, trong đó dùng ít nhất 3 từ ngữ gợi tả sinh động:',
    contextPassage:
      'SƠ ĐỒ GỢI Ý HÌNH ẢNH\n' +
      '• Tiếng chim: lảnh lót, thánh thót, ngân vang, ríu rít…\n' +
      '• Mặt trời: từ từ thức dậy, vén màn mây trắng.\n' +
      '• Ánh nắng: dịu dàng nhuộm vàng đồng cỏ, nhảy nhót trên kẽ lá.\n' +
      '• Cây cối: vươn mình đón gió, chồi non bừng tỉnh.\n' +
      '• Hoa & Ong bướm: hoa bừng nở khoe sắc rực rỡ, ong bướm dập dìu bay lượn.',
    minWords: 45,
    placeholder: 'Viết đoạn văn 5–7 câu giàu hình ảnh và cảm xúc...',
    criteria: [
      {
        id: 'c1',
        label: 'Tả được âm thanh trong trẻo của tiếng chim buổi sớm',
        keywords: ['tiếng chim', 'thánh thót', 'lảnh lót', 'ngân vang', 'ríu rít', 'trong trẻo'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Mở đầu buổi sớm bằng tiếng chim hót lảnh lót, thánh thót ngân vang.',
      },
      {
        id: 'c2',
        label: 'Miêu tả sức lay động tới thiên nhiên (mặt trời, nắng, cây cối, hoa, ong bướm)',
        keywords: ['mặt trời', 'nắng', 'cây', 'hoa', 'ong', 'bướm', 'đánh thức', 'bừng tỉnh'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Tiếng chim đánh thức ông mặt trời vén màn mây, nắng nhuộm vàng đồng cỏ, cây cối vươn mình, hoa bừng nở, ong bướm dập dìu.',
      },
      {
        id: 'c3',
        label: 'Dùng ít nhất 3 từ ngữ gợi tả sinh động, câu văn giàu cảm xúc',
        keywords: ['thánh thót', 'ngân vang', 'vén', 'bừng tỉnh', 'rực rỡ', 'dập dìu', 'lảnh lót', 'vươn mình', 'lung linh'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Sử dụng sinh động các từ như lảnh lót, thánh thót, rực rỡ, dập dìu, bừng tỉnh...',
      },
    ],
    modelAnswer:
      'Sáng sớm tinh mơ, khi màn sương còn giăng nhẹ trên khu vườn, tiếng chim hót lảnh lót bỗng cất lên như một bản nhạc diệu kì. Những âm thanh thánh thót, ngân vang ấy đánh thức ông mặt trời vén màn mây hồng từ từ thức dậy. Từng tia nắng dịu dàng nhảy nhót xuống khu vườn, nhuộm vàng cả đồng cỏ đẫm sương mai. Nghe tiếng chim gọi, hàng cây xanh vươn mình đón gió, những chồi non cũng khẽ bừng tỉnh. Dưới ánh nắng rực rỡ, muôn loài hoa đua nhau bừng nở, mời gọi đàn ong bướm dập dìu bay lượn tìm mật. Tiếng chim buổi sớm thật kì diệu vì đã mang sức sống tràn đầy đến cho muôn vật!',
    points: 3,
    hints: {
      step1: 'Mở đoạn bằng âm thanh tiếng chim buổi sáng sớm, rồi lần lượt tả sự thay đổi của mặt trời, nắng, cây cối, hoa và ong bướm.',
      step2: 'Lồng ghép tự nhiên ít nhất 3 từ gợi tả sinh động như: lảnh lót, thánh thót, ngân vang, bừng tỉnh, rực rỡ, dập dìu.',
      step3: 'Kết đoạn bằng một câu nêu cảm xúc yêu mến thiên nhiên buổi sớm của em.',
    },
    rubricGuide: 'Đoạn 5–7 câu mạch lạc, tả rõ sức lay động của tiếng chim buổi sớm và dùng đúng >=3 từ gợi tả sinh động (3 điểm).',
  },
];
