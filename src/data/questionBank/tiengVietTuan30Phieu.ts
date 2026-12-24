import { Question } from '../../types/curriculum';

// =========================================================================
// NGỮ LIỆU ĐỌC HIỂU — BỘ PHIẾU LUYỆN TẬP MỞ RỘNG – NÂNG CAO TUẦN 30
// Chủ điểm: Quê hương trong tôi (5 phiếu: Thứ Hai – Thứ Sáu)
// =========================================================================

const PASSAGE_T30_T3_B1 = `HAI ĐOẠN TRÍCH TỪ BÀI ĐỌC TUẦN 30 (“NHỮNG CÁNH BUỒM” & “CÁI CẦU”)
• “Những ngày lộng gió, từ bờ tre làng, tôi nhìn thấy những cánh buồm căng phồng như ngực người khổng lồ đẩy thuyền đi đến chốn, về đến nơi, mọi ngả mọi miền, cần cù nhẫn nại, suốt năm suốt tháng, bất kể ngày đêm.” (Theo Băng Sơn)
• “Những cái cầu ơi, yêu sao yêu ghê!
Nhện qua chum nước bắc cầu tơ nhỏ
Con sáo sang sông bắc cầu ngọn gió
Con kiến sang ngòi bắc cầu lá tre.” (Phạm Tiến Duật)`;

const PASSAGE_T30_T4_CAYGAO = `BÀI VĂN “CÂY GẠO” (Nguyễn Thị Nga – Chinh phục Tiếng Việt 4, tr. 172)
“Mỗi ngày, sau khi tan học, chúng em lại tập trung ở đầu làng, dưới gốc cây gạo già mà chơi đùa vui vẻ.
Chẳng biết cây được trồng từ khi nào, bởi đến cả bà nội em cũng nói cây đã ở đây từ rất lâu rồi. Chắc vì lẽ ấy mà cây mang cho mình một dáng hình vững chãi, sừng sững như một ngọn hải đăng trên cạn. Thân cây gạo xù xì, thô ráp, lớn đến mức em vòng tay cũng ôm chẳng xuể. Bộ rễ của cây dường như đã ăn sâu vào lòng đất, chỉ có một vài chiếc rễ lớn trồi lên trên mặt đất như những con rắn đang trườn bò. Cây gạo có rất nhiều cành. Mỗi cành giống như cánh tay của người dũng sĩ khổng lồ, vươn ra bốn phía để che chở cho mái đình làng bên dưới. Lá của cây gạo còn to hơn cả bàn tay em. Lúc còn non lá mang màu xanh nõn và ngả sang vàng khi những chiếc lá ấy đã già.
Cứ mỗi khi tháng ba đến, cây gạo lại khoác lên mình chiếc áo lộng lẫy nhất. Ban đầu những nụ gạo màu nâu đỏ, nhỏ cỡ ngón út chỉ lấp ló nơi đầu cành. Thế rồi thời gian thấm thoát trôi, đến khi mặt trời mang những tia nắng ấm áp chiếu toả khắp không gian, hoa gạo liền nở bừng sức sống. Chỉ trong một thời gian ngắn, hoa gạo đã nở rực rỡ như có ai đó thắp lửa trên trời. Nhìn từ xa, tán cây đỏ rực như một mâm xôi gấc khổng lồ. Những ngày cây gạo nở hoa, làng quê em chợt rộn rã tiếng chim. Chào mào, sáo sậu, chích choè và vành khuyên thi nhau hót râm ran suốt cả ngày dài.
Bà thường bảo cây gạo đã trở thành hoa tiêu cho những người con xa quê trở về. Em sau này, dẫu có đi xa, em vẫn sẽ nhớ về cây gạo như một nét đẹp của quê hương mình.”`;

const PASSAGE_T30_T5_CAYBANG_BLANK = `BÀI VĂN “CÂY BÀNG THEO BỐN MÙA” (Theo Đào Vũ – Vở TLV 4, tr. 42–43)
Các câu văn cho sẵn:
(A) Sang cuối thu, lá của nó ngả màu vàng tía, cái màu tía kì diệu ấy càng nhìn càng thấy đẹp.
(B) Mùa hè, hết tầng lá nọ đến tầng lá kia che kín không cho một tia nắng nhỏ rọi được xuống đất.
(C) Cho tới mùa xuân, chỉ một đêm thôi, chồi xanh li ti đã điểm kín cành to, cành nhỏ.
(D) Qua mùa đông, cây bàng trụi không còn một lá, cành như khô lại, in trên nền trời đục.

Đối với Thuỳ, cây bàng này thật thân thiết. (1) ............... Những cái lá to của nó toàn một màu xanh ngắt, màu xanh mới mẻ biết bao nhiêu! (2) ............... Đố anh hoạ sĩ nào pha được đúng cái màu tía ấy của lá bàng cuối thu! (3) ............... Trong những ngày rét nhất, đám cành trơ trụi đó như cố co mình lại. (4) ............... Rồi từng ngày, những chồi xanh ấy lớn nhanh như thổi.`;

const PASSAGE_T30_T6_TIEUCHI = `ĐỀ BÀI & TIÊU CHÍ TỰ KIỂM TRA DÀN Ý (SGK tr. 104 – Phiếu Thứ Sáu)
Chọn 1 trong 3 đề trọng tâm:
• Đề 1: Tả một cây ăn quả mà em yêu thích.
• Đề 2: Tả một cây ở sân trường đã gắn bó với em và bạn bè.
• Đề 3: Tả một cây mà em biết qua phim ảnh, sách báo.

Tiêu chí tự kiểm tra & đánh giá dàn ý (Bài 3):
[ ] Đủ bố cục 3 phần (Mở bài – Thân bài – Kết bài), xác định rõ kiểu Mở bài và Kết bài.
[ ] Thân bài sắp xếp theo trình tự hợp lí (từng bộ phận hoặc từng thời kì phát triển).
[ ] Ghi chú được từ ngữ gợi tả nổi bật, hình ảnh so sánh/nhân hoá và sự vật liên quan đến cây.`;

export const TIENG_VIET_TUAN30_PHIEU_QUESTIONS: Question[] = [
  // =========================================================================
  // TUẦN 30 · THỨ HAI (tv_hk2_t30_t2) — Dấu ngoặc đơn
  // =========================================================================
  {
    id: 'tv_t30_t2_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan30',
    lessonId: 'tv_hk2_t30_t2',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'co_ban',
    prompt:
      'Xác định công dụng của dấu ngoặc đơn trong 3 câu sau rồi xếp vào đúng 2 nhóm (Đánh dấu phần giải thích, thuyết minh hay Đánh dấu phần bổ sung thông tin):',
    instruction: 'Kéo hoặc chạm chọn từng câu vào đúng nhóm công dụng của dấu ngoặc đơn.',
    points: 3,
    items: [
      {
        id: 'nd1',
        label: 'a) Lý Thái Tổ (hay còn gọi là Lý Công Uẩn) là vị hoàng đế sáng lập ra triều đại nhà Lý trong lịch sử Việt Nam.',
      },
      {
        id: 'nd2',
        label: 'b) Nón quai thao (cũng còn gọi là nón ba tầm) là một loại nón đẹp và sang trọng, thường được các bà, các cô đội trong những dịp lễ, hội hè.',
      },
      {
        id: 'nd3',
        label: 'c) Tắc kè Tokay là loại tắc kè lớn, đạt tổng chiều dài (bao gồm cả đuôi) lên đến 30 cm.',
      },
    ],
    zones: [
      {
        id: 'giai_thich',
        label: 'Đánh dấu phần giải thích, thuyết minh',
        description: 'Giải thích rõ tên gọi khác hoặc nghĩa của từ ngữ đứng trước',
        acceptedItemIds: ['nd1', 'nd2'],
        pointsPerItem: 1,
      },
      {
        id: 'bo_sung',
        label: 'Đánh dấu phần bổ sung thông tin',
        description: 'Bổ sung chi tiết làm rõ phạm vi, số liệu cho nội dung câu',
        acceptedItemIds: ['nd3'],
        pointsPerItem: 1,
      },
    ],
    hints: {
      step1: 'Câu a và câu b đều dùng cụm “hay còn gọi là...”, “cũng còn gọi là...” để giải thích tên gọi khác.',
      step2: 'Câu c dùng “(bao gồm cả đuôi)” để bổ sung thông tin về phạm vi đo tổng chiều dài.',
      step3: 'Giải thích, thuyết minh: a, b; Bổ sung thông tin: c.',
    },
    rubricGuide: 'Xếp đúng cả 3 câu vào 2 nhóm công dụng dấu ngoặc đơn (mỗi câu 1 điểm).',
  },
  {
    id: 'tv_t30_t2_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan30',
    lessonId: 'tv_hk2_t30_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Đặt dấu ngoặc đơn (...) vào vị trí thích hợp để đánh dấu phần chú thích trong mỗi đoạn văn dưới đây:
a) Tam giác mạch một loài hoa chịu được khí hậu khắc nghiệt như lạnh giá, thiếu nước dễ dàng sống ở khu vực cao nguyên núi đá như Hà Giang và các tỉnh Tây Bắc khác.
b) Máu trên chân con voi vẫn chảy. Người quản tượng bèn hái lá sài đất và lá nhọ nồi những thứ lá cầm máu rất nhanh giã giập rồi đắp lên vết thương cho con voi. (Theo Vũ Hùng)`,
    points: 2,
    minWords: 25,
    placeholder: 'Viết lại từng đoạn a) và b) có đặt cặp dấu ngoặc đơn (...) đúng vị trí...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Đặt dấu ngoặc đơn bao đúng phần chú thích “(một loài hoa chịu được khí hậu khắc nghiệt như lạnh giá, thiếu nước)”',
        keywords: ['(một loài hoa chịu được khí hậu khắc nghiệt như lạnh giá, thiếu nước)', 'tam giác mạch'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Tam giác mạch (một loài hoa chịu được khí hậu khắc nghiệt như lạnh giá, thiếu nước) dễ dàng sống ở khu vực cao nguyên núi đá như Hà Giang và các tỉnh Tây Bắc khác.',
      },
      {
        id: 'c2',
        label: 'Ý b) Đặt dấu ngoặc đơn bao đúng phần chú thích “(những thứ lá cầm máu rất nhanh)”',
        keywords: ['(những thứ lá cầm máu rất nhanh)', 'lá nhọ nồi'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Máu trên chân con voi vẫn chảy. Người quản tượng bèn hái lá sài đất và lá nhọ nồi (những thứ lá cầm máu rất nhanh) giã giập rồi đắp lên vết thương cho con voi.',
      },
    ],
    modelAnswer: `a) Tam giác mạch (một loài hoa chịu được khí hậu khắc nghiệt như lạnh giá, thiếu nước) dễ dàng sống ở khu vực cao nguyên núi đá như Hà Giang và các tỉnh Tây Bắc khác.
b) Máu trên chân con voi vẫn chảy. Người quản tượng bèn hái lá sài đất và lá nhọ nồi (những thứ lá cầm máu rất nhanh) giã giập rồi đắp lên vết thương cho con voi.`,
    hints: {
      step1: 'Đọc lướt để tách phần giải thích đặc điểm của “Tam giác mạch” và của “lá sài đất và lá nhọ nồi”.',
      step2: 'Thử bỏ phần nằm trong dấu ngoặc đơn đi — câu chính còn lại vẫn phải tròn nghĩa, đủ CN–VN.',
      step3: 'Phần đặt trong ngoặc: (một loài hoa chịu được khí hậu khắc nghiệt như lạnh giá, thiếu nước) và (những thứ lá cầm máu rất nhanh).',
    },
    rubricGuide: 'Đặt đúng cặp dấu ngoặc đơn cho cả 2 đoạn văn (mỗi đoạn 1 điểm).',
  },
  {
    id: 'tv_t30_t2_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan30',
    lessonId: 'tv_hk2_t30_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt: `Thay thế dấu ngoặc đơn và vận dụng đặt câu:
a) Viết lại câu sau bằng cách thay dấu ngoặc đơn bằng dấu gạch ngang hoặc dấu phẩy: “Bà ngoại cẩn thận rửa từng quả trám đen (món ăn quen thuộc của làng quê) rồi trộn lẫn với những hạt gạo nếp trắng tinh, tròn mẩy.”
b) Đặt 1 câu giới thiệu một danh lam thắng cảnh hoặc di tích lịch sử của quê hương em có dùng dấu ngoặc đơn.`,
    points: 2,
    minWords: 22,
    placeholder: 'Viết câu trả lời ý a) và câu văn vận dụng ở ý b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Thay đúng dấu ngoặc đơn quanh “món ăn quen thuộc của làng quê” bằng cặp dấu gạch ngang (– ... –) hoặc cặp dấu phẩy (, ...,)',
        keywords: ['quả trám đen', 'món ăn quen thuộc của làng quê', 'gạo nếp'],
        minMatches: 3,
        points: 1,
        sampleDetail:
          'Bà ngoại cẩn thận rửa từng quả trám đen – món ăn quen thuộc của làng quê – rồi trộn lẫn với những hạt gạo nếp trắng tinh, tròn mẩy.',
      },
      {
        id: 'c2',
        label: 'Ý b) Đặt câu đúng ngữ pháp giới thiệu danh lam thắng cảnh/di tích lịch sử và sử dụng hợp lí dấu ngoặc đơn (...)',
        keywords: ['(', ')'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Cầu Trường Tiền (cây cầu bắc qua dòng sông Hương thơ mộng) là biểu tượng nổi tiếng của xứ Huế.',
      },
    ],
    modelAnswer: `a) Cách 1 (dấu gạch ngang): Bà ngoại cẩn thận rửa từng quả trám đen – món ăn quen thuộc của làng quê – rồi trộn lẫn với những hạt gạo nếp trắng tinh, tròn mẩy.
(Hoặc Cách 2 – dấu phẩy: Bà ngoại cẩn thận rửa từng quả trám đen, món ăn quen thuộc của làng quê, rồi trộn lẫn với những hạt gạo nếp trắng tinh, tròn mẩy.)
b) Cầu Trường Tiền (cây cầu bắc qua dòng sông Hương thơ mộng) là biểu tượng nổi tiếng của xứ Huế.`,
    hints: {
      step1: 'Ý a: Thay trực tiếp dấu “(” và “)” bằng “ – ” và “ – ” hoặc bằng hai dấu phẩy “,”.',
      step2: 'Ý b: Chọn một cảnh đẹp hoặc di tích (Hồ Gươm, Cầu Trường Tiền, Vịnh Hạ Long, Đền Hùng...) và thêm chú thích ngắn trong dấu (...).',
      step3: 'Kiểm tra câu viết hoa đúng danh từ riêng và đủ dấu chấm cuối câu.',
    },
    rubricGuide: 'Ý a thay thế dấu câu chuẩn xác (1đ); ý b đặt câu hay, dùng dấu ngoặc đơn hợp lí (1đ).',
  },

  // =========================================================================
  // TUẦN 30 · THỨ BA (tv_hk2_t30_t3) — So sánh, Nhân hoá & Thực hành Dấu ngoặc đơn
  // =========================================================================
  {
    id: 'tv_t30_t3_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan30',
    lessonId: 'tv_hk2_t30_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T30_T3_B1,
    prompt: `Đọc hai đoạn trích ở khung trên (“Những cánh buồm” & “Cái cầu”) rồi thực hiện yêu cầu:
a) Tìm 1 hình ảnh so sánh trong đoạn văn “Những cánh buồm” và cho biết tác dụng của hình ảnh đó.
b) Trong khổ thơ “Cái cầu”, những sự vật nào được nhân hoá và chúng được nhân hoá bằng cách nào?`,
    points: 2,
    minWords: 26,
    placeholder: 'Trả lời đầy đủ ý a) và ý b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Nêu đúng hình ảnh “những cánh buồm căng phồng như ngực người khổng lồ” và tác dụng gợi sức mạnh, vẻ đẹp khoẻ khoắn, hiên ngang',
        keywords: ['cánh buồm', 'ngực người khổng lồ', 'sức mạnh', 'khoẻ khoắn', 'khỏe khoắn', 'hiên ngang', 'hình dung'],
        minMatches: 3,
        points: 1,
        sampleDetail:
          'Hình ảnh so sánh: “những cánh buồm căng phồng như ngực người khổng lồ”. Tác dụng: Giúp người đọc hình dung rõ sức mạnh, vẻ đẹp khoẻ khoắn, hiên ngang của cánh buồm khi đón gió đẩy thuyền đi xa.',
      },
      {
        id: 'c2',
        label: 'Ý b) Chỉ đúng các sự vật (con nhện, con sáo, con kiến) được nhân hoá bằng cách gán hoạt động của con người (bắc cầu)',
        keywords: ['nhện', 'sáo', 'kiến', 'bắc cầu', 'hoạt động', 'con người'],
        minMatches: 4,
        points: 1,
        sampleDetail:
          'Các sự vật được nhân hoá: con nhện, con sáo, con kiến (và cái cầu được gọi thân mật “ơi”). Chúng được nhân hoá bằng cách gán cho hoạt động của con người (bắc cầu tơ nhỏ, bắc cầu ngọn gió, bắc cầu lá tre).',
      },
    ],
    modelAnswer: `a) Hình ảnh so sánh: “những cánh buồm căng phồng như ngực người khổng lồ”. Tác dụng: Giúp người đọc hình dung rõ sức mạnh, vẻ đẹp khoẻ khoắn, hiên ngang của cánh buồm khi đón gió đẩy thuyền đi xa.
b) Các sự vật được nhân hoá: con nhện, con sáo, con kiến (ngoài ra còn gọi “Những cái cầu ơi”). Chúng được nhân hoá bằng cách gán cho hoạt động của con người: bắc cầu tơ nhỏ, bắc cầu ngọn gió, bắc cầu lá tre.`,
    hints: {
      step1: 'Tìm từ so sánh “như” trong đoạn “Những cánh buồm” để trích đúng hình ảnh so sánh.',
      step2: 'Trong khổ thơ “Cái cầu”, chú ý các con vật nhện, sáo, kiến làm hành động gì giống con người.',
      step3: 'Trình bày rõ ràng hai ý a) và b).',
    },
    rubricGuide: 'Ý a tìm đúng hình ảnh so sánh và nêu tác dụng (1đ); ý b chỉ đúng sự vật và cách nhân hoá (1đ).',
  },
  {
    id: 'tv_t30_t3_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan30',
    lessonId: 'tv_hk2_t30_t3',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    prompt:
      'Chọn thông tin thích hợp trong ngoặc đơn (Hà Nội, 1890 – 1969, Đà Nẵng) điền vào chỗ trống để hoàn thiện phần giải thích, bổ sung thông tin trong dấu ngoặc đơn cho mỗi câu sau:',
    expression: '',
    points: 1.5,
    steps: [
      {
        id: 's1',
        label: 'a) Hồ Chí Minh (...............), tên khai sinh là Nguyễn Sinh Cung, còn được biết với tên gọi thân mật là Bác Hồ.',
        placeholder: 'Điền năm sinh – năm mất',
        acceptedAnswers: ['1890 – 1969', '1890 - 1969', '1890-1969'],
        displayAnswer: '1890 – 1969',
        points: 0.5,
      },
      {
        id: 's2',
        label: 'b) Tháp Rùa là một ngọn tháp nhỏ nằm trên gò đảo giữa hồ Hoàn Kiếm (...............).',
        placeholder: 'Điền địa danh',
        acceptedAnswers: ['Hà Nội', 'Thủ đô Hà Nội'],
        displayAnswer: 'Hà Nội',
        points: 0.5,
      },
      {
        id: 's3',
        label: 'c) Cầu sông Hàn (...............) là cây cầu quay đầu tiên ở Việt Nam.',
        placeholder: 'Điền địa danh',
        acceptedAnswers: ['Đà Nẵng', 'thành phố Đà Nẵng'],
        displayAnswer: 'Đà Nẵng',
        points: 0.5,
      },
    ],
    hints: {
      step1: 'Bác Hồ sinh năm 1890, mất năm 1969 → điền “1890 – 1969”.',
      step2: 'Hồ Hoàn Kiếm nằm ở Thủ đô Hà Nội.',
      step3: 'Cầu sông Hàn là biểu tượng nổi tiếng của Đà Nẵng.',
    },
    rubricGuide: 'Điền chính xác cả 3 thông tin bổ sung trong dấu ngoặc đơn (mỗi câu 0,5 điểm).',
  },
  {
    id: 'tv_t30_t3_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan30',
    lessonId: 'tv_hk2_t30_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Viết đoạn văn ngắn (3–4 câu) kể về cảnh đẹp của một vùng quê hoặc nơi em sinh sống, trong đó có sử dụng ít nhất 1 cặp dấu ngoặc đơn (...) và 1 hình ảnh so sánh:',
    points: 3,
    minWords: 32,
    placeholder: 'Viết đoạn văn 3–4 câu tả cảnh đẹp quê hương có ít nhất 1 cặp dấu ngoặc đơn (...) và 1 hình ảnh so sánh...',
    criteria: [
      {
        id: 'c1',
        label: 'Giới thiệu được cảnh đẹp vùng quê/nơi em sống với chi tiết gợi tả sinh động',
        keywords: ['quê hương', 'dòng sông', 'cánh đồng', 'nắng', 'cảnh đẹp', 'làng', 'biển', 'núi', 'xanh'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Quê hương em nổi tiếng với dòng sông Đuống chảy qua bao làng mạc trù phú.',
      },
      {
        id: 'c2',
        label: 'Sử dụng hợp lí ít nhất 1 cặp dấu ngoặc đơn (...)',
        keywords: ['(', ')'],
        minMatches: 2,
        points: 1,
        sampleDetail: '(con sông hiền hoà chảy qua bao làng mạc trù phú)',
      },
      {
        id: 'c3',
        label: 'Có hình ảnh so sánh sinh động (dùng từ như / tựa như / giống như) và nêu cảm xúc yêu mến',
        keywords: ['như', 'tựa', 'giống', 'yêu', 'tự hào', 'đẹp'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Mặt sông lấp lánh ánh nắng vàng như một dải lụa đào mềm mại.',
      },
    ],
    modelAnswer: `Quê hương em nổi tiếng với dòng sông Đuống (con sông hiền hoà chảy qua bao làng mạc trù phú). Mỗi buổi chiều, mặt sông lấp lánh ánh nắng vàng như một dải lụa đào mềm mại. Đứng trên triền đê ngắm nhìn cánh đồng xanh mướt, lòng em trào dâng niềm yêu mến thiết tha.`,
    hints: {
      step1: 'Câu 1 giới thiệu một cảnh đẹp quen thuộc và lồng 1 cặp dấu ngoặc đơn (...) chú thích thêm về cảnh đó.',
      step2: 'Câu 2–3 miêu tả cảnh vật với 1 hình ảnh so sánh (dùng từ “như”, “tựa như”).',
      step3: 'Câu cuối bày tỏ tình cảm yêu quý, tự hào với quê hương.',
    },
    rubricGuide: 'Đoạn văn 3–4 câu mạch lạc, tả cảnh sinh động (1đ), dùng đúng dấu ngoặc đơn (1đ), có hình ảnh so sánh giàu cảm xúc (1đ).',
  },

  // =========================================================================
  // TUẦN 30 · THỨ TƯ (tv_hk2_t30_t4) — Đọc hiểu “Cây gạo” & Ngữ pháp
  // =========================================================================
  {
    id: 'tv_t30_t4_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan30',
    lessonId: 'tv_hk2_t30_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T30_T4_CAYGAO,
    prompt: `Đọc bài văn “Cây gạo” ở khung trên và trả lời các câu hỏi:
a) Chỉ ra 3 phần Mở bài – Thân bài – Kết bài của bài văn “Cây gạo” và nêu ngắn gọn ý chính của mỗi phần.
b) Tác giả đã miêu tả cây gạo theo trình tự nào (từng bộ phận hay thời gian)? Kể tên những sự vật, hoạt động liên quan đến cây được kết hợp miêu tả.
c) Tìm 1 hình ảnh so sánh và 1 hình ảnh nhân hoá trong bài văn trên.`,
    points: 3,
    minWords: 38,
    placeholder: 'Trả lời lần lượt các ý a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Xác định đúng Mở bài (đoạn 1), Thân bài (đoạn 2–3), Kết bài (đoạn 4) và nêu ý chính từng phần',
        keywords: ['mở bài', 'thân bài', 'kết bài', 'đầu làng', 'bộ phận', 'hoa', 'nhớ'],
        minMatches: 4,
        points: 1,
        sampleDetail:
          'Mở bài (đoạn 1): Giới thiệu cây gạo già đầu làng gắn với tuổi thơ. Thân bài (đoạn 2–3): Tả bao quát dáng cây, các bộ phận và vẻ đẹp mùa hoa tháng ba. Kết bài (đoạn 4): Nêu ý nghĩa của cây gạo và tình cảm nhớ thương của người viết.',
      },
      {
        id: 'c2',
        label: 'Ý b) Nhận ra sự kết hợp tả theo từng bộ phận và theo thời gian; kể được sự vật/hoạt động liên quan (nắng, mái đình, chim hót, trẻ em chơi đùa)',
        keywords: ['bộ phận', 'thời gian', 'chim', 'nắng', 'mái đình', 'chơi đùa'],
        minMatches: 3,
        points: 1,
        sampleDetail:
          'Kết hợp tả theo từng bộ phận (đoạn 2) và theo thời gian mùa hoa nở (đoạn 3). Sự vật, hoạt động liên quan: nắng ấm mặt trời, mái đình làng, tiếng chim hót râm ran, lũ trẻ chơi đùa.',
      },
      {
        id: 'c3',
        label: 'Ý c) Trích đúng 1 hình ảnh so sánh và 1 hình ảnh nhân hoá trong bài',
        keywords: ['như', 'hải đăng', 'mâm xôi gấc', 'con rắn', 'dũng sĩ', 'khoác lên mình', 'chiếc áo'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'So sánh: “sừng sững như một ngọn hải đăng trên cạn” (hoặc “tán cây đỏ rực như một mâm xôi gấc khổng lồ”). Nhân hoá: “cây gạo lại khoác lên mình chiếc áo lộng lẫy nhất”.',
      },
    ],
    modelAnswer: `a) Bố cục 3 phần:
- Mở bài (đoạn 1): Giới thiệu cây gạo già ở đầu làng gắn bó với tuổi thơ.
- Thân bài (đoạn 2 và 3): Tả bao quát dáng cây, các bộ phận (thân, rễ, cành, lá) và vẻ đẹp của cây gạo vào mùa hoa tháng ba.
- Kết bài (đoạn 4): Nêu ý nghĩa của cây gạo (hoa tiêu cho người xa quê) và tình cảm nhớ thương của người viết.
b) Tác giả kết hợp tả theo từng bộ phận (đoạn 2) và theo thời gian mùa hoa nở (đoạn 3). Các sự vật, hoạt động liên quan: ánh nắng mặt trời ấm áp, mái đình làng, tiếng chim chào mào/sáo sậu/chích choè/vành khuyên hót râm ran, lũ trẻ chơi đùa dưới gốc cây.
c) So sánh: “sừng sững như một ngọn hải đăng trên cạn” (hoặc “tán cây đỏ rực như một mâm xôi gấc khổng lồ”). Nhân hoá: “cây gạo lại khoác lên mình chiếc áo lộng lẫy nhất”.`,
    hints: {
      step1: 'Bài văn có 4 đoạn: Đoạn 1 là Mở bài, Đoạn 2–3 là Thân bài, Đoạn 4 là Kết bài.',
      step2: 'Đoạn 2 tả thân, rễ, cành, lá (từng bộ phận); Đoạn 3 tả từ lúc nụ lấp ló đến khi nở rực rỡ tháng ba (thời gian).',
      step3: 'Tìm cụm từ có “như” cho so sánh và hành động “khoác lên mình chiếc áo” cho nhân hoá.',
    },
    rubricGuide: 'Trả lời đầy đủ, chính xác cả 3 câu hỏi đọc hiểu (mỗi ý 1 điểm).',
  },
  {
    id: 'tv_t30_t4_b2a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan30',
    lessonId: 'tv_hk2_t30_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Xác định Trạng ngữ (TN) và dùng dấu gạch chéo (/) tách Chủ ngữ – Vị ngữ của câu sau: “Cứ mỗi khi tháng ba đến, cây gạo lại khoác lên mình chiếc áo lộng lẫy nhất.”',
    points: 2,
    minWords: 10,
    placeholder: 'Chạm chọn từ làm Trạng ngữ và chạm khoảng trống giữa CN / VN...',
    criteria: [
      {
        id: 'c1',
        label: 'Xác định đúng Trạng ngữ chỉ thời gian: “Cứ mỗi khi tháng ba đến”',
        keywords: ['cứ mỗi khi tháng ba đến', 'tn'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Cứ mỗi khi tháng ba đến (TN)',
      },
      {
        id: 'c2',
        label: 'Tách đúng Chủ ngữ “cây gạo” / Vị ngữ “lại khoác lên mình chiếc áo lộng lẫy nhất.”',
        keywords: ['cây gạo / lại khoác', 'cây gạo'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'cây gạo / lại khoác lên mình chiếc áo lộng lẫy nhất.',
      },
    ],
    modelAnswer: 'Cứ mỗi khi tháng ba đến (TN), cây gạo / lại khoác lên mình chiếc áo lộng lẫy nhất.',
    hints: {
      step1: 'Bộ phận đứng trước dấu phẩy chỉ thời điểm (“Cứ mỗi khi tháng ba đến”) là Trạng ngữ chỉ thời gian.',
      step2: 'Đặt câu hỏi: Cái gì lại khoác lên mình chiếc áo lộng lẫy nhất? → Chủ ngữ là “cây gạo”.',
      step3: 'Đặt dấu gạch chéo (/) ngay sau “cây gạo”.',
    },
    rubricGuide: 'Chọn đúng Trạng ngữ (1đ) và tách đúng Chủ ngữ / Vị ngữ (1đ).',
  },
  {
    id: 'tv_t30_t4_b2b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan30',
    lessonId: 'tv_hk2_t30_t4',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T30_T4_CAYGAO,
    prompt: 'Xếp 6 từ trích từ bài đọc “Cây gạo” ở khung trên vào đúng 3 nhóm Từ loại (Danh từ, Động từ, Tính từ):',
    instruction: 'Kéo hoặc chạm chọn từng từ vào đúng nhóm từ loại.',
    points: 3,
    items: [
      { id: 't1', label: 'xù xì' },
      { id: 't2', label: 'lộng lẫy' },
      { id: 't3', label: 'vươn ra' },
      { id: 't4', label: 'hoa tiêu' },
      { id: 't5', label: 'nở bừng' },
      { id: 't6', label: 'mái đình' },
    ],
    zones: [
      {
        id: 'danh_tu',
        label: 'Danh từ',
        description: 'Từ chỉ sự vật, người, vật thể',
        acceptedItemIds: ['t4', 't6'],
        pointsPerItem: 0.5,
      },
      {
        id: 'dong_tu',
        label: 'Động từ',
        description: 'Từ chỉ hoạt động, trạng thái',
        acceptedItemIds: ['t3', 't5'],
        pointsPerItem: 0.5,
      },
      {
        id: 'tinh_tu',
        label: 'Tính từ',
        description: 'Từ chỉ đặc điểm, tính chất',
        acceptedItemIds: ['t1', 't2'],
        pointsPerItem: 0.5,
      },
    ],
    hints: {
      step1: '“hoa tiêu”, “mái đình” gọi tên sự vật → Danh từ.',
      step2: '“vươn ra”, “nở bừng” chỉ hoạt động, sự vận động của cành/hoa → Động từ.',
      step3: '“xù xì”, “lộng lẫy” miêu tả đặc điểm bề mặt và vẻ đẹp → Tính từ.',
    },
    rubricGuide: 'Phân loại chính xác cả 6 từ vào 3 nhóm từ loại (mỗi từ 0,5 điểm).',
  },

  // =========================================================================
  // TUẦN 30 · THỨ NĂM (tv_hk2_t30_t5) — Mở bài, Kết bài & Phát triển đoạn tả cây
  // =========================================================================
  {
    id: 'tv_t30_t5_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan30',
    lessonId: 'tv_hk2_t30_t5',
    examIds: [],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    prompt:
      'Nối mỗi đoạn văn tả cây cối ở cột trái với đúng kiểu Mở bài (trực tiếp / gián tiếp) hoặc Kết bài (mở rộng / không mở rộng) ở cột phải:',
    instruction: 'Chọn đoạn văn ở cột trái rồi nối với kiểu Mở bài hoặc Kết bài tương ứng ở cột phải.',
    leftColumnTitle: 'Đoạn Mở bài / Kết bài',
    rightColumnTitle: 'Kiểu Mở bài / Kết bài',
    points: 2,
    pairs: [
      {
        id: 'k1',
        leftText: 'a) Mở bài 1: “Mảnh vườn nhỏ sau nhà ông bà có trồng một cây khế.”',
        rightText: 'Mở bài trực tiếp',
      },
      {
        id: 'k2',
        leftText: 'b) Mở bài 2: “Xa quê đã ngót chục năm trời, tôi vẫn nhớ da diết những cây trám đen ở đầu bản.”',
        rightText: 'Mở bài gián tiếp',
      },
      {
        id: 'k3',
        leftText: 'c) Kết bài 1: “Cùng với cây cam, cây bưởi, cây hồng, cây khế mang lại vẻ đẹp bình dị cho mảnh vườn nhỏ nhà ông bà.”',
        rightText: 'Kết bài không mở rộng',
      },
      {
        id: 'k4',
        leftText: 'd) Kết bài 2: “Em sẽ phụ giúp bà lấy ít bùn ao đắp quanh gốc cây. Em muốn cảm ơn cây khế đã cho mọi người quả quý quanh năm.”',
        rightText: 'Kết bài mở rộng',
      },
    ],
    rightOrder: ['k2', 'k4', 'k1', 'k3'],
    hints: {
      step1: 'Mở bài trực tiếp giới thiệu thẳng tên cây và nơi cây mọc (câu a); Mở bài gián tiếp dẫn từ nỗi nhớ xa quê (câu b).',
      step2: 'Kết bài không mở rộng chỉ nêu ngắn gọn vẻ đẹp/ích lợi của cây (câu c).',
      step3: 'Kết bài mở rộng liên hệ việc làm chăm sóc và lời cảm ơn dành cho cây (câu d).',
    },
    rubricGuide: 'Nối đúng cả 4 kiểu Mở bài / Kết bài (mỗi cặp đúng 0,5 điểm).',
  },
  {
    id: 'tv_t30_t5_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan30',
    lessonId: 'tv_hk2_t30_t5',
    examIds: [],
    type: 'matching_pairs',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T30_T5_CAYBANG_BLANK,
    prompt:
      'Chọn câu văn (A, B, C, D) điền vào đúng các vị trí (1)–(4) để hoàn thiện phần Thân bài tả cây bàng theo 4 mùa (xuân – hạ – thu – đông):',
    instruction: 'Kéo thả hoặc chạm chọn từng câu văn vào đúng chỗ trống (1)–(4) trong đoạn văn.',
    leftColumnTitle: 'Vị trí trong đoạn văn',
    rightColumnTitle: 'Câu văn cần điền',
    points: 2,
    pairs: [
      {
        id: 'cb1',
        leftText: 'Vị trí (1) — Trước câu tả lá to màu xanh ngắt',
        rightText: '(B) Mùa hè, hết tầng lá nọ đến tầng lá kia che kín không cho một tia nắng nhỏ rọi được xuống đất.',
      },
      {
        id: 'cb2',
        leftText: 'Vị trí (2) — Trước câu tả màu tía lá bàng cuối thu',
        rightText: '(A) Sang cuối thu, lá của nó ngả màu vàng tía, cái màu tía kì diệu ấy càng nhìn càng thấy đẹp.',
      },
      {
        id: 'cb3',
        leftText: 'Vị trí (3) — Trước câu tả đám cành trơ trụi ngày rét',
        rightText: '(D) Qua mùa đông, cây bàng trụi không còn một lá, cành như khô lại, in trên nền trời đục.',
      },
      {
        id: 'cb4',
        leftText: 'Vị trí (4) — Trước câu tả chồi xanh lớn nhanh như thổi',
        rightText: '(C) Cho tới mùa xuân, chỉ một đêm thôi, chồi xanh li ti đã điểm kín cành to, cành nhỏ.',
      },
    ],
    rightOrder: ['cb2', 'cb4', 'cb1', 'cb3'],
    hints: {
      step1: 'Đọc câu ngay sau mỗi chỗ trống để tìm dấu hiệu liên kết: (1) nối với “lá to màu xanh ngắt” → mùa hè (B).',
      step2: '(2) nối với “màu tía ấy của lá bàng cuối thu” → cuối thu (A); (3) nối với “đám cành trơ trụi ngày rét” → mùa đông (D).',
      step3: '(4) nối với “những chồi xanh ấy lớn nhanh như thổi” → mùa xuân (C). Đáp án: (1)–B; (2)–A; (3)–D; (4)–C.',
    },
    rubricGuide: 'Đặt chính xác cả 4 câu văn vào đúng mạch thời gian bốn mùa (mỗi chỗ đúng 0,5 điểm).',
  },
  {
    id: 'tv_t30_t5_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan30',
    lessonId: 'tv_hk2_t30_t5',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Thực hành viết Mở bài và Kết bài cho bài văn miêu tả một loài cây em yêu thích (cây ăn quả hoặc cây bóng mát ở sân trường):
a) Mở bài trực tiếp (1–2 câu giới thiệu thẳng tên cây và nơi cây mọc).
b) Mở bài gián tiếp (2–3 câu dẫn từ kỉ niệm, mùa trong năm hoặc cảnh vật xung quanh).
c) Kết bài mở rộng (2–3 câu nêu cảm nghĩ, sự gắn bó và việc làm chăm sóc/bảo vệ cây).`,
    points: 3,
    minWords: 38,
    placeholder: 'Viết hoàn chỉnh 3 đoạn a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Mở bài trực tiếp giới thiệu thẳng tên loài cây và vị trí cây mọc',
        keywords: ['cây', 'sân trường', 'vườn', 'trồng', 'nhà'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Giữa sân trường em có trồng một cây phượng vĩ rất lớn.',
      },
      {
        id: 'c2',
        label: 'Ý b) Mở bài gián tiếp dẫn dắt tự nhiên từ mùa, kỉ niệm hoặc khung cảnh xung quanh rồi mới giới thiệu cây',
        keywords: ['mùa', 'kỉ niệm', 'nắng', 'mỗi lần', 'nhớ', 'cây'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Mùa hè đến mang theo tiếng ve râm ran và những tia nắng rực rỡ. Mỗi lần ngắm sắc đỏ chói chang trên sân trường, em lại nghĩ ngay đến cây phượng già thân thiết.',
      },
      {
        id: 'c3',
        label: 'Ý c) Kết bài mở rộng nêu tình cảm gắn bó và hành động chăm sóc/bảo vệ cây',
        keywords: ['kỉ niệm', 'yêu', 'giữ gìn', 'chăm sóc', 'bảo vệ', 'tưới', 'bóng mát', 'quả'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Cây phượng đã lưu giữ bao kỉ niệm đẹp tuổi học trò của chúng em. Em và các bạn luôn tự nhủ sẽ giữ gìn, không bẻ cành hái hoa để cây mãi xanh tươi toả bóng mát.',
      },
    ],
    modelAnswer: `a) Mở bài trực tiếp: Giữa sân trường em có trồng một cây phượng vĩ rất lớn.
b) Mở bài gián tiếp: Mùa hè đến mang theo tiếng ve râm ran và những tia nắng rực rỡ. Mỗi lần ngắm sắc đỏ chói chang trên sân trường, em lại nghĩ ngay đến cây phượng già thân thiết.
c) Kết bài mở rộng: Cây phượng đã lưu giữ bao kỉ niệm đẹp tuổi học trò của chúng em. Em và các bạn luôn tự nhủ sẽ giữ gìn, không bẻ cành hái hoa để cây mãi xanh tươi toả bóng mát.`,
    hints: {
      step1: 'Chọn 1 loài cây quen thuộc (phượng vĩ, bàng, xoài, bưởi...) để viết thống nhất cả 3 ý.',
      step2: 'Phân biệt rõ: MB trực tiếp ngắn gọn đi thẳng vào cây; MB gián tiếp mở rộng từ không khí mùa hè hoặc khu vườn.',
      step3: 'KB mở rộng cần có thêm suy nghĩ, lời hứa chăm sóc hoặc bảo vệ cây.',
    },
    rubricGuide: 'Viết đúng thể thức và giàu cảm xúc cho cả 3 đoạn (mỗi đoạn 1 điểm).',
  },

  // =========================================================================
  // TUẦN 30 · THỨ SÁU (tv_hk2_t30_t6) — Kể chuyện “Về quê ngoại” & Lập dàn ý tả cây
  // =========================================================================
  {
    id: 'tv_t30_t6_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan30',
    lessonId: 'tv_hk2_t30_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Nói và nghe (Kể chuyện “Về quê ngoại”): Dựa vào câu chuyện bạn Bình được mẹ dẫn về quê ngoại chơi ở vùng biển, viết 3–4 câu tóm tắt kỉ niệm đẹp nhất của Bình với bà ngoại và nêu cảm nghĩ của em về tình cảm bà cháu (gợi ý: nghe bà hát ru, theo bà và chị Gô ra biển nhặt vỏ ốc, đón thuyền cá của cậu mợ và ôm hôn tạm biệt bà trước khi về...).',
    points: 2,
    minWords: 32,
    placeholder: 'Viết 3–4 câu tóm tắt kỉ niệm đẹp của Bình với bà ngoại và nêu cảm nghĩ...',
    criteria: [
      {
        id: 'c1',
        label: 'Tóm tắt được các kỉ niệm đáng nhớ của Bình ở quê ngoại cùng bà (nhặt vỏ ốc, đón thuyền cá, nghe hát ru, tạm biệt bà)',
        keywords: ['bình', 'bà ngoại', 'biển', 'vỏ ốc', 'thuyền cá', 'hát ru', 'tạm biệt'],
        minMatches: 3,
        points: 1,
        sampleDetail:
          'Trong câu chuyện “Về quê ngoại”, em thích nhất chi tiết sáng sớm bạn Bình được bà ngoại dắt ra biển nhặt vỏ ốc và ra bến đón thuyền cá của cậu mợ.',
      },
      {
        id: 'c2',
        label: 'Nêu được cảm nghĩ chân thành về tình cảm bà cháu ấm áp, sâu nặng',
        keywords: ['tình cảm', 'ấm áp', 'yêu thương', 'thiêng liêng', 'sâu nặng', 'gắn bó', 'gia đình'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Những buổi tối nghe bà hát ru và cái ôm tạm biệt ấm áp của hai bà cháu khiến em cảm nhận được tình cảm gia đình thật thiêng liêng, sâu nặng.',
      },
    ],
    modelAnswer: `Trong câu chuyện “Về quê ngoại”, em thích nhất chi tiết sáng sớm bạn Bình được bà ngoại dắt ra biển nhặt vỏ ốc và ra bến đón thuyền cá của cậu mợ. Những buổi tối nghe bà hát ru dịu êm và cái ôm tạm biệt ấm áp của hai bà cháu trước lúc rời quê thật xúc động. Câu chuyện giúp em cảm nhận được tình cảm bà cháu và tình yêu quê hương thật thiêng liêng, sâu nặng.`,
    hints: {
      step1: 'Nhớ lại 2–3 chi tiết tiêu biểu nhất giữa bạn Bình và bà ngoại ở vùng biển.',
      step2: 'Kết nối mạch lạc trong 3–4 câu ngắn gọn, đủ CN–VN.',
      step3: 'Dành câu cuối nêu cảm nghĩ của em về tình cảm bà cháu.',
    },
    rubricGuide: 'Tóm tắt đúng kỉ niệm nổi bật (1đ) và nêu cảm nghĩ sâu sắc về tình cảm bà cháu (1đ).',
  },
  {
    id: 'tv_t30_t6_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan30',
    lessonId: 'tv_hk2_t30_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    contextPassage: PASSAGE_T30_T6_TIEUCHI,
    prompt: `Lập dàn ý chi tiết cho bài văn miêu tả cây cối (Chọn 1 trong 3 đề trọng tâm SGK tr. 104 ở khung trên):
a) Đề bài em chọn, tên cây định tả & Mở bài (trực tiếp hay gián tiếp? Giới thiệu gì về cây?).
b) Thân bài — Tả bao quát (dáng cây, chiều cao, tán lá...) và tả chi tiết từng bộ phận hoặc từng thời kì phát triển (rễ, thân, cành, lá, hoa, quả...).
c) Thân bài — Sự vật, hoạt động liên quan đến cây (nắng, gió, chim chóc, kỉ niệm với em/bạn bè) & từ ngữ gợi tả/so sánh/nhân hoá dự kiến dùng.
d) Kết bài (mở rộng hay không mở rộng? Nêu cảm nghĩ, ích lợi, tình cảm với cây).`,
    points: 4,
    minWords: 55,
    placeholder: 'Lập dàn ý chi tiết đầy đủ cả 4 mục a), b), c), d)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Xác định rõ đề chọn, tên loài cây và định hướng Mở bài trực tiếp hoặc gián tiếp',
        keywords: ['cây', 'mở bài', 'trực tiếp', 'gián tiếp', 'giới thiệu', 'sân trường', 'vườn'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Đề 2 — Tả cây phượng vĩ ở sân trường. Mở bài gián tiếp: dẫn từ không khí mùa hè và tiếng ve râm ran.',
      },
      {
        id: 'c2',
        label: 'Ý b) Nêu rõ đặc điểm bao quát và trình tự miêu tả chi tiết các bộ phận (rễ, thân, cành, lá, hoa, quả) hoặc thời kì phát triển',
        keywords: ['thân', 'rễ', 'cành', 'lá', 'tán', 'hoa', 'quả', 'cao'],
        minMatches: 4,
        points: 1,
        sampleDetail: 'Tả bao quát dáng cây cao lớn; tả chi tiết rễ nổi gồ ghề, thân nâu sẫm, tán lá xoè rộng, lá kép nhỏ li ti, hoa nở đỏ rực.',
      },
      {
        id: 'c3',
        label: 'Ý c) Ghi chú được sự vật, hoạt động liên quan (nắng, gió, chim, học sinh) và hình ảnh so sánh/nhân hoá dự kiến',
        keywords: ['nắng', 'gió', 'chim', 'bạn bè', 'vui chơi', 'như', 'so sánh', 'nhân hoá'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Sự vật liên quan: nắng hè, tiếng ve, giờ ra chơi của học sinh; so sánh tán lá như chiếc ô khổng lồ.',
      },
      {
        id: 'c4',
        label: 'Ý d) Kết bài rõ kiểu (mở rộng/không mở rộng) và nêu cảm nghĩ, sự gắn bó với cây',
        keywords: ['kết bài', 'mở rộng', 'gắn bó', 'kỉ niệm', 'yêu quý', 'chăm sóc', 'bảo vệ'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Kết bài mở rộng: khẳng định cây phượng là người bạn lưu giữ tuổi học trò và lời hứa bảo vệ cây.',
      },
    ],
    modelAnswer: `a) Chọn Đề 2: Tả cây phượng vĩ ở sân trường em. Mở bài gián tiếp: Dẫn từ âm thanh tiếng ve râm ran mỗi độ hè về để giới thiệu cây phượng già giữa sân trường.
b) Thân bài (theo từng bộ phận):
- Tả bao quát: Cây phượng cao lớn, tán xoè rộng che mát một góc sân.
- Tả chi tiết: Bộ rễ ngoằn ngoèo trồi lên mặt đất như những con rắn lớn; thân cây to, vỏ nâu sẫm xù xì; cành vươn dài nhiều phía; lá phượng xanh non nhỏ li ti như lá me; mùa hè hoa phượng nở đỏ rực như những chùm lửa cháy sáng.
c) Sự vật & hoạt động liên quan: Tia nắng sớm xuyên qua kẽ lá, tiếng ve sầu gọi hè, chúng em vui chơi nhảy dây, đọc sách dưới gốc cây. Hình ảnh so sánh: tán cây như chiếc ô xanh khổng lồ; nhân hoá: bác phượng già dang tay che chở học trò.
d) Kết bài mở rộng: Bày tỏ tình yêu thương, sự gắn bó với cây phượng tuổi học trò và lời hứa chăm sóc, không bẻ cành hái hoa để cây mãi xanh tươi.`,
    hints: {
      step1: 'Chọn 1 đề mà em quan sát cây rõ nhất ngoài đời thực.',
      step2: 'Sắp xếp Thân bài theo trình tự hợp lí (bao quát → từng bộ phận hoặc theo 4 mùa).',
      step3: 'Đừng quên ghi chú sẵn 1–2 hình ảnh so sánh/nhân hoá và sự vật liên quan để Tuần 31 viết bài hoàn chỉnh thật hay.',
    },
    rubricGuide: 'Dàn ý đủ 3 phần rõ ràng, trình tự hợp lí, có từ gợi tả, so sánh/nhân hoá và sự vật liên quan (mỗi mục 1 điểm).',
  },
];
