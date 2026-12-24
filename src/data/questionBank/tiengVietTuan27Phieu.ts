import { Question } from '../../types/curriculum';

// =========================================================================
// NGỮ LIỆU ĐỌC HIỂU — BỘ PHIẾU LUYỆN TẬP MỞ RỘNG – NÂNG CAO TUẦN 27
// Ôn tập và Đánh giá giữa học kì II (5 phiếu: Thứ Hai – Thứ Sáu)
// =========================================================================

const PASSAGE_T27_T2_B1 = `HAI ĐOẠN VĂN CẦN TÁCH THÀNH PHẦN CÂU:
a) Thế là chiều qua, đàn gia súc trở về. Từ sáng sớm, cổng trang trại đã mở toang hai cánh đón chờ, chuồng nào chuồng nấy đầy ắp rơm tươi. [...] Từ xa, chúng tôi thấy đàn gia súc tiến bước giữa đám bụi hồng rạng rỡ. (An-phông-xơ Đô-đê)
b) Mặt trời cuối thu nhọc nhằn chọc thủng màn sương, từ từ nhô lên ngàn cây trên dãy núi đồi lẹt xẹt. Bầu trời dần tươi sáng. Tất cả thung lũng đều hiện màu vàng. Hương vị thôn quê đầy vẻ quyến rũ của mùi lúa chín ngào ngạt. (Theo Ngô Tất Tố)`;

const PASSAGE_T27_T3_B3A = `BA CÂU VĂN CÓ THÀNH PHẦN TRẠNG NGỮ:
• Nhìn từ xa, giữa cảnh mây nước long lanh, mấy chiếc thuyền lưới làm ăn nhiều khi vất vả nhưng trông cứ như những con thuyền du ngoạn.
• Hôm ở rừng học sa bàn đánh vào Đất Đỏ, anh Ba Đầu nói về đất đỏ là về quê hương của chị Võ Thị Sáu.
• Mấy ngày qua, trong mưa rây bụi mùa xuân, những chùm hoa khép miệng đã bắt đầu kết trái.`;

const PASSAGE_T27_T4_ZORBA = `ĐOẠN TRÍCH “CHUYỆN CON MÈO DẠY HẢI ÂU BAY” (Luis Sepúlveda – Chinh phục TV 4, tr. 75)
“Con mèo mun béo mập hít một hơi sâu, khoan khoái. Trong suốt bốn tuần lễ, nó đàng hoàng là chúa tể, là chủ nhân của cả căn hộ. Một người bạn của nhà chủ mỗi ngày sẽ tới mở một hộp đồ ăn mèo và dọn dẹp cái thùng vệ sinh của Zorba. Có tới những bốn tuần để nằm ườn trên ghế bành, trên giường hay vọt ra ban công, leo lên mái nhà lợp ngói, nhảy vù từ đó sang mấy cành cây dẻ già, rồi trượt theo thân cây xuống sân trong, nơi nó vẫn khoái tụ tập cùng đám mèo hàng xóm. Nó sẽ chẳng thấy chán tí nào đâu. Không đời nào!”`;

const PASSAGE_T27_T5_THOME = `HAI KHỔ THƠ TRÍCH TỪ BÀI “MẸ VẮNG NHÀ NGÀY BÃO” (Đặng Hiển)
Mấy ngày mẹ về quê
Là mấy ngày bão nổi
Con đường mẹ đi về
Cơn mưa dài chặn lối.

Thế rồi cơn bão qua
Bầu trời xanh trở lại
Mẹ về như nắng mới
Sáng ấm cả gian nhà.`;

const PASSAGE_T27_T5_NGUOITHAY_BLANK = `ĐOẠN VĂN NÊU LÍ DO YÊU THÍCH CÂU CHUYỆN “NGƯỜI THẦY ĐẦU TIÊN CỦA BỐ TÔI”
Kho từ ngữ cho sẵn: tâm trí thầy, xúc động, cuộc gặp gỡ cảm động, sự kính trọng, ấn tượng sâu sắc, bài chính tả, người thầy đầu tiên

Tuần trước, em vừa được đọc và tìm hiểu câu chuyện Người thầy đầu tiên của bố tôi. Câu chuyện để lại trong em (1) ............... về tình cảm thầy trò. Câu chuyện không có chi tiết li kì, gay cấn, mà nhẹ nhàng đưa em vào chuyến thăm hỏi của hai bố con với (2) ............... Cậu bé đã chứng kiến bố có những cử chỉ, lời nói thể hiện (3) ............... thầy giáo cũ. Thầy giáo đã dạy biết bao thế hệ học sinh, giờ đây tuy thầy đã già nhưng thầy vẫn nhớ học trò khi xưa. Hình ảnh cậu học trò từ lớp Một đến lớp Hai vẫn luôn đọng trong (4) ............... Đặc biệt, chi tiết khiến em nhớ mãi là chi tiết thầy giáo lục tìm trên giá sách, đưa cho bố cậu bé (5) ............... đã ngả vàng. Nhận lại bài chính tả, bố cậu bé vô cùng (6) ..............., rưng rưng nước mắt. Câu chuyện đã có một cái kết thật đẹp, tràn đầy tình cảm về (7) ............... của bố cậu bé với người thầy đầu tiên.`;

const PASSAGE_T27_T5_HOAMI = `ĐOẠN VĂN CỦA NGUYỄN MINH ĐỨC (Chinh phục TV 4)
“Một sáng, khi tỉnh giấc, tôi nghe đâu đây tiếng hoạ mi hót đầy quen thuộc. Lắng nghe tiếng chim, cây cối trong vườn đã bừng tỉnh. Những bông hoa khoe chiếc váy sặc sỡ của mình. Dưới đất, từng chú kiến đen xếp thành một hàng nhỏ đi kiếm ăn. Từng tán lá rì rào nói chuyện. Ông mặt trời xách giỏ nắng đi rắc lên cánh đồng lúa vàng ruộm. Tiếng hoạ mi quả thực đã lan toả một sức sống mãnh liệt cho vùng quê nhỏ bé này.”`;

const PASSAGE_T27_T6_CHINHTA = `ĐOẠN VĂN CẦN ĐIỀN ÂM ĐẦU (l/n hoặc s/x):
“...Hằng ngày, các chú bộ đội hải quân vẫn kiên cường bám trụ giữa trùng khơi (1).....óng gió. Những người (2).....ính đảo luôn (3).....êu cao tinh thần dũng cảm, giữ gìn từng tấc đất thiêng (4).....iêng của Tổ quốc. Ở nơi đầu (5).....óng ngọn gió ấy, dù cuộc (6).....ống còn nhiều gian khó nhưng trên môi các anh vẫn nở (7).....ụ cười rạng rỡ...”`;

export const TIENG_VIET_TUAN27_PHIEU_QUESTIONS: Question[] = [
  // =========================================================================
  // TUẦN 27 · THỨ HAI (tv_hk2_t27_t2)
  // =========================================================================
  {
    id: 'tv_t27_t2_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan27',
    lessonId: 'tv_hk2_t27_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T27_T2_B1,
    prompt: `Xác định Chủ ngữ (CN) và Vị ngữ (VN) của mỗi câu trong hai đoạn văn ở khung trên bằng cách dùng dấu gạch chéo (/) tách CN / VN (lưu ý tách riêng phần Trạng ngữ (TN) nếu có):
a) Đoạn văn của An-phông-xơ Đô-đê.
b) Đoạn văn của Ngô Tất Tố.`,
    points: 4,
    minWords: 45,
    placeholder: 'Chép lại từng câu của đoạn a) và đoạn b), ghi chú (TN) nếu có và dùng dấu (/) tách CN / VN...',
    criteria: [
      {
        id: 'c1',
        label: 'Đoạn a) Tách đúng 3 Trạng ngữ (“Thế là chiều qua”, “Từ sáng sớm”, “Từ xa”) và các cặp CN / VN (đàn gia súc / trở về; cổng trang trại / đã mở toang...; chuồng nào chuồng nấy / đầy ắp rơm tươi; chúng tôi / thấy...)',
        keywords: ['đàn gia súc /', 'cổng trang trại /', 'chuồng nào chuồng nấy /', 'chúng tôi /'],
        minMatches: 3,
        points: 2,
        sampleDetail:
          'Thế là chiều qua (TN), đàn gia súc / trở về. Từ sáng sớm (TN), cổng trang trại / đã mở toang hai cánh đón chờ, chuồng nào chuồng nấy / đầy ắp rơm tươi. Từ xa (TN), chúng tôi / thấy đàn gia súc tiến bước giữa đám bụi hồng rạng rỡ.',
      },
      {
        id: 'c2',
        label: 'Đoạn b) Tách đúng CN / VN của 4 câu (Mặt trời cuối thu / ...; Bầu trời / ...; Tất cả thung lũng / ...; Hương vị thôn quê / ...)',
        keywords: ['mặt trời cuối thu /', 'bầu trời /', 'tất cả thung lũng /', 'hương vị thôn quê /'],
        minMatches: 3,
        points: 2,
        sampleDetail:
          'Mặt trời cuối thu / nhọc nhằn chọc thủng màn sương, từ từ nhô lên ngàn cây trên dãy núi đồi lẹt xẹt. Bầu trời / dần tươi sáng. Tất cả thung lũng / đều hiện màu vàng. Hương vị thôn quê / đầy vẻ quyến rũ của mùi lúa chín ngào ngạt.',
      },
    ],
    modelAnswer: `a) Thế là chiều qua (TN), đàn gia súc / trở về. Từ sáng sớm (TN), cổng trang trại / đã mở toang hai cánh đón chờ, chuồng nào chuồng nấy / đầy ắp rơm tươi. Từ xa (TN), chúng tôi / thấy đàn gia súc tiến bước giữa đám bụi hồng rạng rỡ.
b) Mặt trời cuối thu / nhọc nhằn chọc thủng màn sương, từ từ nhô lên ngàn cây trên dãy núi đồi lẹt xẹt. Bầu trời / dần tươi sáng. Tất cả thung lũng / đều hiện màu vàng. Hương vị thôn quê / đầy vẻ quyến rũ của mùi lúa chín ngào ngạt.`,
    hints: {
      step1: 'Ở đoạn a, chú ý các cụm đứng trước dấu phẩy đầu câu (“Thế là chiều qua”, “Từ sáng sớm”, “Từ xa”) là Trạng ngữ; câu 2 có hai vế câu ghép.',
      step2: 'Ở đoạn b, cả 4 câu đều mở đầu ngay bằng Chủ ngữ (Mặt trời cuối thu, Bầu trời, Tất cả thung lũng, Hương vị thôn quê).',
      step3: 'Đặt dấu gạch chéo (/) ngăn cách rõ ranh giới Chủ ngữ và Vị ngữ trong từng câu.',
    },
    rubricGuide: 'Tách chính xác TN và CN / VN cho đoạn a (2đ) và đoạn b (2đ).',
  },
  {
    id: 'tv_t27_t2_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan27',
    lessonId: 'tv_hk2_t27_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Dùng dấu gạch chéo (/) tách bộ phận Chủ ngữ và bộ phận Vị ngữ của 5 câu có cấu trúc dài sau:
a) Những con cuốc đen trùi trũi len lỏi giữa các bụi ven bờ.
b) Những tia nắng xuân đầu tiên ấy như những ngón tay hồng nhẹ nhàng gõ cửa đánh thức vạn vật, muôn loài bừng tỉnh sau giấc ngủ say.
c) Những học sinh được trường khen thưởng về thành tích xuất sắc trong học tập và lao động hứa với các thầy cô giáo sẽ cố gắng để đạt thành tích cao hơn nữa.
d) Tiếng trống buổi sáng trong trẻo ấy là tiếng trống trường đầu tiên, âm vang mãi trong đời đi học của tôi.
e) Ngày chiếc máy bay địch bốc cháy đâm đầu xuống biển cũng là ngày cô Mai hi sinh.`,
    points: 5,
    minWords: 50,
    placeholder: 'Chép lại từng câu a), b), c), d), e) có đặt dấu gạch chéo (/) giữa CN và VN...',
    criteria: [
      {
        id: 'c1',
        label: 'Câu a) Tách đúng: Những con cuốc đen trùi trũi / len lỏi giữa các bụi ven bờ.',
        keywords: ['những con cuốc đen trùi trũi /', 'len lỏi'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Những con cuốc đen trùi trũi / len lỏi giữa các bụi ven bờ.',
      },
      {
        id: 'c2',
        label: 'Câu b) Tách đúng: Những tia nắng xuân đầu tiên ấy / như những ngón tay hồng nhẹ nhàng gõ cửa...',
        keywords: ['những tia nắng xuân đầu tiên ấy /', 'như những ngón tay hồng'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Những tia nắng xuân đầu tiên ấy / như những ngón tay hồng nhẹ nhàng gõ cửa đánh thức vạn vật, muôn loài bừng tỉnh sau giấc ngủ say.',
      },
      {
        id: 'c3',
        label: 'Câu c) Tách đúng: Những học sinh được trường khen thưởng về thành tích xuất sắc trong học tập và lao động / hứa với các thầy cô giáo...',
        keywords: ['trong học tập và lao động /', 'hứa với các thầy cô giáo'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Những học sinh được trường khen thưởng về thành tích xuất sắc trong học tập và lao động / hứa với các thầy cô giáo sẽ cố gắng để đạt thành tích cao hơn nữa.',
      },
      {
        id: 'c4',
        label: 'Câu d) Tách đúng: Tiếng trống buổi sáng trong trẻo ấy / là tiếng trống trường đầu tiên, âm vang mãi trong đời đi học của tôi.',
        keywords: ['tiếng trống buổi sáng trong trẻo ấy /', 'là tiếng trống trường đầu tiên'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Tiếng trống buổi sáng trong trẻo ấy / là tiếng trống trường đầu tiên, âm vang mãi trong đời đi học của tôi.',
      },
      {
        id: 'c5',
        label: 'Câu e) Tách đúng: Ngày chiếc máy bay địch bốc cháy đâm đầu xuống biển / cũng là ngày cô Mai hi sinh.',
        keywords: ['đâm đầu xuống biển /', 'cũng là ngày cô mai hi sinh'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Ngày chiếc máy bay địch bốc cháy đâm đầu xuống biển / cũng là ngày cô Mai hi sinh.',
      },
    ],
    modelAnswer: `a) Những con cuốc đen trùi trũi / len lỏi giữa các bụi ven bờ.
b) Những tia nắng xuân đầu tiên ấy / như những ngón tay hồng nhẹ nhàng gõ cửa đánh thức vạn vật, muôn loài bừng tỉnh sau giấc ngủ say.
c) Những học sinh được trường khen thưởng về thành tích xuất sắc trong học tập và lao động / hứa với các thầy cô giáo sẽ cố gắng để đạt thành tích cao hơn nữa.
d) Tiếng trống buổi sáng trong trẻo ấy / là tiếng trống trường đầu tiên, âm vang mãi trong đời đi học của tôi.
e) Ngày chiếc máy bay địch bốc cháy đâm đầu xuống biển / cũng là ngày cô Mai hi sinh.`,
    hints: {
      step1: 'Các cụm từ kết thúc bằng “ấy” (câu b, d) thường khép lại toàn bộ cụm danh từ làm Chủ ngữ.',
      step2: 'Ở câu c và câu e, đặt câu hỏi “Ai hứa với các thầy cô giáo?” và “Ngày nào cũng là ngày cô Mai hi sinh?” để xác định trọn vẹn Chủ ngữ dài.',
      step3: 'Đặt đúng 1 dấu gạch chéo (/) giữa Chủ ngữ và Vị ngữ cho mỗi câu.',
    },
    rubricGuide: 'Tách chính xác ranh giới CN / VN của cả 5 câu cấu trúc dài (mỗi câu 1 điểm).',
  },
  {
    id: 'tv_t27_t2_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan27',
    lessonId: 'tv_hk2_t27_t2',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt: `Dùng dấu gạch chéo (/) tách Chủ ngữ và Vị ngữ của từng cặp câu sau (chú ý phân biệt tinh tế ranh giới CN – VN):
a) Suối chảy róc rách. | Tiếng suối chảy róc rách.
b) Tiếng cá quẫy tũng tăng, xôn xao. | Cá quẫy tũng tăng, xôn xao.
c) Con gà to ngon. | Con gà to, ngon.
d) Cờ bay phấp phới trên những mái nhà, trên những cành cây, trên những góc phố. | Cờ bay đỏ những mái nhà, đỏ những cành cây, đỏ những góc phố.`,
    points: 4,
    minWords: 40,
    placeholder: 'Chép lại từng cặp câu a), b), c), d) có dùng dấu gạch chéo (/) tách rõ CN / VN...',
    criteria: [
      {
        id: 'c1',
        label: 'Cặp a) Suối / chảy róc rách. | Tiếng suối / chảy róc rách.',
        keywords: ['suối / chảy róc rách', 'tiếng suối / chảy róc rách'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Suối / chảy róc rách. | Tiếng suối / chảy róc rách.',
      },
      {
        id: 'c2',
        label: 'Cặp b) Tiếng cá quẫy / tũng tăng, xôn xao. | Cá / quẫy tũng tăng, xôn xao.',
        keywords: ['tiếng cá quẫy / tũng tăng', 'cá / quẫy tũng tăng'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Tiếng cá quẫy / tũng tăng, xôn xao. | Cá / quẫy tũng tăng, xôn xao.',
      },
      {
        id: 'c3',
        label: 'Cặp c) Con gà / to ngon. | Con gà / to, ngon. (hoặc phân biệt cụm “Con gà to / ngon.” khi “to” bổ sung cho “Con gà”)',
        keywords: ['con gà / to ngon', 'con gà / to, ngon', 'con gà to / ngon'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Con gà / to ngon. | Con gà / to, ngon.',
      },
      {
        id: 'c4',
        label: 'Cặp d) Cờ / bay phấp phới trên những mái nhà... | Cờ / bay đỏ những mái nhà...',
        keywords: ['cờ / bay phấp phới', 'cờ / bay đỏ'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Cờ / bay phấp phới trên những mái nhà, trên những cành cây, trên những góc phố. | Cờ / bay đỏ những mái nhà, đỏ những cành cây, đỏ những góc phố.',
      },
    ],
    modelAnswer: `a) Suối / chảy róc rách. | Tiếng suối / chảy róc rách.
b) Tiếng cá quẫy / tũng tăng, xôn xao. | Cá / quẫy tũng tăng, xôn xao.
c) Con gà / to ngon. | Con gà / to, ngon.
d) Cờ / bay phấp phới trên những mái nhà, trên những cành cây, trên những góc phố. | Cờ / bay đỏ những mái nhà, đỏ những cành cây, đỏ những góc phố.`,
    hints: {
      step1: 'Ở cặp b, chú ý sự khác nhau giữa “Tiếng cá quẫy” (âm thanh) làm Chủ ngữ với “Cá” (con vật) làm Chủ ngữ.',
      step2: 'Ở cặp c và cặp d, quan sát vị trí dấu phẩy và động từ trung tâm của Vị ngữ (“bay phấp phới...”, “bay đỏ...”).',
      step3: 'Đặt dấu gạch chéo (/) rõ ràng cho cả 2 câu trong mỗi cặp.',
    },
    rubricGuide: 'Tách đúng ranh giới CN / VN cho cả 4 cặp câu (mỗi cặp đúng 1 điểm).',
  },

  // =========================================================================
  // TUẦN 27 · THỨ BA (tv_hk2_t27_t3)
  // =========================================================================
  {
    id: 'tv_t27_t3_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan27',
    lessonId: 'tv_hk2_t27_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Hai câu sau sai vì không có sự phù hợp giữa Chủ ngữ và Vị ngữ. Hãy sửa lại cho đúng ngữ pháp:
a) Hình ảnh bà ngoại luôn chăm sóc em.
b) Lòng em xúc động, nhìn theo lá quốc kì.`,
    points: 2,
    minWords: 14,
    placeholder: 'Viết lại câu đã sửa lỗi cho từng ý a) và b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Sửa đúng sự tương hợp CN–VN (bỏ “Hình ảnh” → “Bà ngoại luôn chăm sóc em.” hoặc thêm VN phù hợp cho “Hình ảnh bà ngoại luôn chăm sóc em”)',
        keywords: ['bà ngoại luôn chăm sóc em', 'tâm trí', 'in đậm', 'kí ức'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'Bà ngoại luôn chăm sóc em. (Hoặc: Hình ảnh bà ngoại luôn chăm sóc em mãi in đậm trong tâm trí em.)',
      },
      {
        id: 'c2',
        label: 'Ý b) Sửa đúng sự tương hợp CN–VN (“Em xúc động, nhìn theo lá quốc kì.” hoặc “Lòng em xúc động khi nhìn theo lá quốc kì.”)',
        keywords: ['em xúc động', 'lòng em xúc động khi', 'nhìn theo lá quốc kì'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Em xúc động, nhìn theo lá quốc kì. (Hoặc: Lòng em xúc động khi nhìn theo lá quốc kì.)',
      },
    ],
    modelAnswer: `a) Bà ngoại luôn chăm sóc em. (Hoặc: Hình ảnh bà ngoại luôn chăm sóc em mãi in đậm trong tâm trí em.)
b) Em xúc động, nhìn theo lá quốc kì. (Hoặc: Lòng em xúc động khi nhìn theo lá quốc kì.)`,
    hints: {
      step1: 'Câu a sai vì “Hình ảnh” không thể thực hiện hoạt động “chăm sóc em” — chỉ có “Bà ngoại” mới chăm sóc em.',
      step2: 'Câu b sai vì “Lòng em” không thể thực hiện hành động “nhìn theo” — chỉ có “Em” mới nhìn theo lá quốc kì.',
      step3: 'Bỏ từ thừa ở Chủ ngữ hoặc chỉnh lại Vị ngữ cho phù hợp lô-gic.',
    },
    rubricGuide: 'Sửa đúng lỗi không tương hợp CN–VN cho cả 2 câu (mỗi câu 1 điểm).',
  },
  {
    id: 'tv_t27_t3_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan27',
    lessonId: 'tv_hk2_t27_t3',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Ghi rõ Trạng ngữ (TN) và dùng dấu gạch chéo (/) tách Chủ ngữ – Vị ngữ của 5 câu sau:
a) Lần nào trở về với bà, Thanh cũng thấy bình yên và thong thả như thế.
b) Ngoài đường, tiếng mưa rơi lộp độp.
c) Trong bóng nước láng trên cát như gương, những con chim bông biển trong suốt như thuỷ tinh lăn tròn trên những con sóng.
d) Trên bờ hè, dưới những chòm xoan tây lấp loáng hoa đỏ, mẹ tôi mặt rầu rầu, đầu hơi cúi, mắt nhìn như không thấy gì, đi rất chậm.
e) Thỉnh thoảng, từ chân trời phía xa, một vài đàn chim bay qua bầu trời ngoài cửa sổ về phương nam.`,
    points: 5,
    minWords: 55,
    placeholder: 'Chép từng câu a), b), c), d), e) có ghi chú (TN) và dấu (/) tách CN / VN...',
    criteria: [
      {
        id: 'c1',
        label: 'Câu a) Lần nào trở về với bà (TN), Thanh / cũng thấy bình yên và thong thả như thế.',
        keywords: ['lần nào trở về với bà', 'thanh /'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Lần nào trở về với bà (TN), Thanh / cũng thấy bình yên và thong thả như thế.',
      },
      {
        id: 'c2',
        label: 'Câu b) Ngoài đường (TN), tiếng mưa rơi / lộp độp.',
        keywords: ['ngoài đường', 'tiếng mưa rơi /'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Ngoài đường (TN), tiếng mưa rơi / lộp độp.',
      },
      {
        id: 'c3',
        label: 'Câu c) Trong bóng nước láng trên cát như gương (TN), những con chim bông biển trong suốt như thuỷ tinh / lăn tròn trên những con sóng.',
        keywords: ['như gương', 'như thuỷ tinh /', 'lăn tròn'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Trong bóng nước láng trên cát như gương (TN), những con chim bông biển trong suốt như thuỷ tinh / lăn tròn trên những con sóng.',
      },
      {
        id: 'c4',
        label: 'Câu d) Trên bờ hè, dưới những chòm xoan tây lấp loáng hoa đỏ (2 TN), mẹ tôi / mặt rầu rầu, đầu hơi cúi, mắt nhìn như không thấy gì, đi rất chậm.',
        keywords: ['trên bờ hè', 'hoa đỏ', 'mẹ tôi /'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Trên bờ hè, dưới những chòm xoan tây lấp loáng hoa đỏ (2 TN), mẹ tôi / mặt rầu rầu, đầu hơi cúi, mắt nhìn như không thấy gì, đi rất chậm.',
      },
      {
        id: 'c5',
        label: 'Câu e) Thỉnh thoảng, từ chân trời phía xa (2 TN), một vài đàn chim / bay qua bầu trời ngoài cửa sổ về phương nam.',
        keywords: ['thỉnh thoảng', 'phía xa', 'một vài đàn chim /'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Thỉnh thoảng, từ chân trời phía xa (2 TN), một vài đàn chim / bay qua bầu trời ngoài cửa sổ về phương nam.',
      },
    ],
    modelAnswer: `a) Lần nào trở về với bà (TN), Thanh / cũng thấy bình yên và thong thả như thế.
b) Ngoài đường (TN), tiếng mưa rơi / lộp độp.
c) Trong bóng nước láng trên cát như gương (TN), những con chim bông biển trong suốt như thuỷ tinh / lăn tròn trên những con sóng.
d) Trên bờ hè, dưới những chòm xoan tây lấp loáng hoa đỏ (2 TN), mẹ tôi / mặt rầu rầu, đầu hơi cúi, mắt nhìn như không thấy gì, đi rất chậm.
e) Thỉnh thoảng, từ chân trời phía xa (2 TN), một vài đàn chim / bay qua bầu trời ngoài cửa sổ về phương nam.`,
    hints: {
      step1: 'Câu d và câu e có liên tiếp 2 Trạng ngữ đứng trước Chủ ngữ (ngăn cách nhau bằng dấu phẩy).',
      step2: 'Ở câu c, toàn bộ cụm “những con chim bông biển trong suốt như thuỷ tinh” là Chủ ngữ.',
      step3: 'Ghi chú (TN) sau phần Trạng ngữ và đặt dấu (/) giữa CN và VN.',
    },
    rubricGuide: 'Tách đúng TN và CN / VN của cả 5 câu (mỗi câu 1 điểm).',
  },
  {
    id: 'tv_t27_t3_b3a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan27',
    lessonId: 'tv_hk2_t27_t3',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T27_T3_B3A,
    prompt: 'Phân biệt các Trạng ngữ trong 3 câu văn ở khung trên bằng cách xếp chúng vào 2 nhóm (Trạng ngữ chỉ thời gian và Trạng ngữ chỉ nơi chốn):',
    instruction: 'Kéo hoặc chạm chọn từng Trạng ngữ vào đúng nhóm.',
    points: 2,
    items: [
      { id: 't1', label: 'Nhìn từ xa, giữa cảnh mây nước long lanh' },
      { id: 't2', label: 'Hôm ở rừng học sa bàn đánh vào Đất Đỏ' },
      { id: 't3', label: 'Mấy ngày qua' },
      { id: 't4', label: 'trong mưa rây bụi mùa xuân' },
    ],
    zones: [
      {
        id: 'thoi_gian',
        label: 'Trạng ngữ chỉ thời gian',
        description: 'Xác định thời điểm diễn ra sự việc (Khi nào?)',
        acceptedItemIds: ['t2', 't3'],
        pointsPerItem: 0.5,
      },
      {
        id: 'noi_chon',
        label: 'Trạng ngữ chỉ nơi chốn',
        description: 'Xác định không gian, địa điểm (Ở đâu?)',
        acceptedItemIds: ['t1', 't4'],
        pointsPerItem: 0.5,
      },
    ],
    hints: {
      step1: '“Hôm ở rừng học sa bàn đánh vào Đất Đỏ” (bắt đầu bằng “Hôm”) và “Mấy ngày qua” chỉ thời gian.',
      step2: '“Nhìn từ xa, giữa cảnh mây nước long lanh” và “trong mưa rây bụi mùa xuân” xác định không gian, khung cảnh (nơi chốn).',
      step3: 'TN thời gian: 2 mục; TN nơi chốn: 2 mục.',
    },
    rubricGuide: 'Phân loại chính xác cả 4 Trạng ngữ vào 2 nhóm (mỗi mục đúng 0,5 điểm).',
  },
  {
    id: 'tv_t27_t3_b3b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan27',
    lessonId: 'tv_hk2_t27_t3',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    prompt: 'Điền Chủ ngữ (tên thành phố/cố đô của Việt Nam) thích hợp vào chỗ trống để hoàn thiện 4 câu sau:',
    expression: '',
    points: 2,
    steps: [
      {
        id: 'dd1',
        label: '(1) ............... là thành phố nghỉ mát nổi tiếng trên cao nguyên của nước ta.',
        placeholder: 'Nhập tên thành phố (1)',
        acceptedAnswers: ['Đà Lạt', 'Thành phố Đà Lạt'],
        displayAnswer: 'Đà Lạt',
        points: 0.5,
      },
      {
        id: 'dd2',
        label: '(2) ............... là thành phố mang tên Bác.',
        placeholder: 'Nhập tên thành phố (2)',
        acceptedAnswers: ['Thành phố Hồ Chí Minh', 'TP Hồ Chí Minh', 'TP. Hồ Chí Minh', 'Hồ Chí Minh'],
        displayAnswer: 'Thành phố Hồ Chí Minh',
        points: 0.5,
      },
      {
        id: 'dd3',
        label: '(3) ............... là thành phố hoa phượng đỏ.',
        placeholder: 'Nhập tên thành phố (3)',
        acceptedAnswers: ['Hải Phòng', 'Thành phố Hải Phòng'],
        displayAnswer: 'Hải Phòng',
        points: 0.5,
      },
      {
        id: 'dd4',
        label: '(4) ............... là cố đô cổ kính và thơ mộng của nước ta.',
        placeholder: 'Nhập tên cố đô (4)',
        acceptedAnswers: ['Huế', 'Cố đô Huế', 'Thành phố Huế'],
        displayAnswer: 'Huế',
        points: 0.5,
      },
    ],
    hints: {
      step1: 'Thành phố nghỉ mát nổi tiếng trên cao nguyên Lâm Viên → Đà Lạt; thành phố mang tên Bác → Thành phố Hồ Chí Minh.',
      step2: 'Thành phố hoa phượng đỏ → Hải Phòng; cố đô cổ kính, thơ mộng bên sông Hương → Huế.',
      step3: 'Nhớ viết hoa đúng quy tắc tên địa danh Việt Nam.',
    },
    rubricGuide: 'Điền đúng tên cả 4 địa danh (mỗi câu đúng 0,5 điểm).',
  },

  // =========================================================================
  // TUẦN 27 · THỨ TƯ (tv_hk2_t27_t4)
  // =========================================================================
  {
    id: 'tv_t27_t4_b1a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan27',
    lessonId: 'tv_hk2_t27_t4',
    examIds: [],
    type: 'multi_part_choice',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T27_T4_ZORBA,
    prompt: 'Đọc đoạn trích “Chuyện con mèo dạy hải âu bay” và xác định Đúng (Đ) hay Sai (S) cho từng nhận xét về chú mèo Zorba:',
    trueLabel: 'Đúng (Đ)',
    falseLabel: 'Sai (S)',
    points: 1.5,
    statements: [
      {
        id: 'z1',
        label: 'a',
        text: 'Trong bốn tuần lễ nhà chủ đi vắng, Zorba sống tự do như chủ nhân của cả căn hộ.',
        isTrue: true,
        points: 0.5,
        explanation: 'Đúng — đoạn văn nêu rõ: “Trong suốt bốn tuần lễ, nó đàng hoàng là chúa tể, là chủ nhân của cả căn hộ.”',
      },
      {
        id: 'z2',
        label: 'b',
        text: 'Không có ai chăm sóc hay dọn dẹp cho Zorba trong thời gian đó.',
        isTrue: false,
        points: 0.5,
        explanation: 'Sai — “Một người bạn của nhà chủ mỗi ngày sẽ tới mở một hộp đồ ăn mèo và dọn dẹp cái thùng vệ sinh của Zorba.”',
      },
      {
        id: 'z3',
        label: 'c',
        text: 'Zorba rất thích leo trèo ra ban công, mái nhà và tụ tập với đám mèo hàng xóm.',
        isTrue: true,
        points: 0.5,
        explanation: 'Đúng — Zorba vọt ra ban công, leo mái nhà lợp ngói, nhảy sang cây dẻ già rồi xuống sân tụ tập cùng đám mèo hàng xóm.',
      },
    ],
    hints: {
      step1: 'Đọc kĩ câu 2 và câu 3 trong đoạn văn để kiểm tra ý a và ý b.',
      step2: 'Ở ý b, có người bạn của nhà chủ sang cho ăn và dọn dẹp hằng ngày nên nhận xét b là Sai.',
      step3: 'Đáp án: a – Đúng; b – Sai; c – Đúng.',
    },
    rubricGuide: 'Chọn đúng Đúng/Sai cho cả 3 nhận xét (mỗi ý đúng 0,5 điểm).',
  },
  {
    id: 'tv_t27_t4_b1b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan27',
    lessonId: 'tv_hk2_t27_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T27_T4_ZORBA,
    prompt: 'Qua các hoạt động của Zorba trong đoạn văn trên, em thấy chú mèo này có tính cách như thế nào?',
    points: 2,
    minWords: 14,
    placeholder: 'Nêu nhận xét của em về tính cách chú mèo Zorba...',
    criteria: [
      {
        id: 'c1',
        label: 'Nêu được các nét tính cách nổi bật: tinh nghịch, lanh lợi, hiếu động, thích tự do khám phá',
        keywords: ['tinh nghịch', 'lanh lợi', 'tự do', 'khám phá', 'năng động', 'hiếu động', 'vui vẻ'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Chú mèo Zorba rất tinh nghịch, lanh lợi, thích tự do khám phá.',
      },
      {
        id: 'c2',
        label: 'Nêu thêm sự hòa đồng, yêu thích cuộc sống vui vẻ bên bạn bè (đám mèo hàng xóm)',
        keywords: ['bạn bè', 'hòa đồng', 'vui vẻ', 'mèo hàng xóm', 'cuộc sống', 'tụ tập'],
        minMatches: 1,
        points: 1,
        sampleDetail: '...và yêu thích cuộc sống vui vẻ, thân thiện bên bạn bè.',
      },
    ],
    modelAnswer:
      'Qua các hoạt động ấy, em thấy chú mèo Zorba rất tinh nghịch, lanh lợi, ưa thích tự do khám phá và rất yêu cuộc sống vui vẻ, hoà đồng bên đám bạn mèo hàng xóm.',
    hints: {
      step1: 'Các hoạt động vọt ra ban công, leo mái nhà, nhảy sang cây dẻ già cho thấy Zorba rất tinh nghịch, lanh lợi, thích tự do.',
      step2: 'Chi tiết khoái tụ tập cùng đám mèo hàng xóm cho thấy chú rất hoà đồng, thích vui vẻ bên bạn bè.',
      step3: 'Viết thành 1–2 câu nhận xét mạch lạc, rõ ý.',
    },
    rubricGuide: 'Nhận xét đúng ít nhất 2–3 nét tính cách tiêu biểu của Zorba (2 điểm).',
  },
  {
    id: 'tv_t27_t4_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan27',
    lessonId: 'tv_hk2_t27_t4',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T27_T4_ZORBA,
    prompt: `Luyện tập ngôn ngữ (Động từ, Tính từ & Trạng ngữ – CN – VN) dựa vào đoạn văn về Zorba:
a) Tìm trong đoạn văn trên: 4 động từ chỉ hoạt động của Zorba và 2 tính từ chỉ đặc điểm, trạng thái.
b) Xác định Trạng ngữ (TN), Chủ ngữ (CN), Vị ngữ (VN) trong câu: “Trong suốt bốn tuần lễ, nó đàng hoàng là chúa tể, là chủ nhân của cả căn hộ.”
c) Đặt 1 câu về Zorba có dùng Trạng ngữ chỉ mục đích hoặc nguyên nhân (ghi chú (TN) sau Trạng ngữ đó).`,
    points: 4.5,
    minWords: 32,
    placeholder: 'Trả lời đầy đủ từng ý a), b), c) vào các ô tương ứng...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Tìm đúng 4 động từ hoạt động (hít, nằm ườn, vọt, leo, nhảy, trượt, tụ tập, mở, dọn dẹp) và 2 tính từ (béo mập, khoan khoái, đàng hoàng, già, chán)',
        keywords: ['hít', 'nằm ườn', 'vọt', 'leo', 'nhảy', 'trượt', 'tụ tập', 'béo mập', 'khoan khoái', 'đàng hoàng', 'già', 'chán'],
        minMatches: 4,
        points: 1.5,
        sampleDetail: '4 động từ: hít, nằm ườn, leo, nhảy (hoặc vọt, trượt, tụ tập). 2 tính từ: béo mập, khoan khoái (hoặc đàng hoàng, già, chán).',
      },
      {
        id: 'c2',
        label: 'Ý b) Tách đúng: Trong suốt bốn tuần lễ (TN thời gian), nó (CN) / đàng hoàng là chúa tể, là chủ nhân của cả căn hộ (VN).',
        keywords: ['trong suốt bốn tuần lễ', 'nó', 'đàng hoàng là chúa tể'],
        minMatches: 3,
        points: 1.5,
        sampleDetail: 'Trong suốt bốn tuần lễ (TN thời gian), nó (CN) / đàng hoàng là chúa tể, là chủ nhân của cả căn hộ (VN).',
      },
      {
        id: 'c3',
        label: 'Ý c) Đặt 1 câu về Zorba có Trạng ngữ mục đích (Để/Nhằm...) hoặc nguyên nhân (Vì/Nhờ/Do...), có dấu phẩy và ghi chú (TN)',
        keywords: ['zorba', 'để', 'vì', 'nhờ', 'do', ','],
        minMatches: 3,
        points: 1.5,
        sampleDetail: 'Để không cảm thấy buồn chán khi nhà chủ đi vắng (TN mục đích), Zorba thường leo lên mái nhà rồi tụ tập cùng đám mèo hàng xóm.',
      },
    ],
    modelAnswer: `a) 4 động từ chỉ hoạt động của Zorba: hít, nằm ườn, leo, nhảy (cũng có thể chọn: vọt, trượt, tụ tập). 2 tính từ chỉ đặc điểm, trạng thái: béo mập, khoan khoái (cũng có thể chọn: đàng hoàng, già, chán).
b) Trong suốt bốn tuần lễ (TN thời gian), nó (CN) / đàng hoàng là chúa tể, là chủ nhân của cả căn hộ (VN).
c) Để không cảm thấy buồn chán khi nhà chủ đi vắng (TN mục đích), Zorba thường leo lên mái nhà rồi tụ tập cùng đám mèo hàng xóm.`,
    hints: {
      step1: 'Ý a: Động từ là các hoạt động chú mèo làm (hít, nằm ườn, vọt, leo, nhảy, trượt, tụ tập); tính từ tả dáng vẻ, cảm giác (béo mập, khoan khoái, đàng hoàng, già, chán).',
      step2: 'Ý b: “Trong suốt bốn tuần lễ” là TN thời gian; “nó” là CN; phần còn lại là VN.',
      step3: 'Ý c: Bắt đầu bằng “Để...” hoặc “Vì...”, có dấu phẩy, nêu sự việc gắn với Zorba.',
    },
    rubricGuide: 'Ý a đúng 4 ĐT và 2 TT (1,5đ); ý b tách đúng TN–CN–VN (1,5đ); ý c đặt câu đúng yêu cầu (1,5đ).',
  },

  // =========================================================================
  // TUẦN 27 · THỨ NĂM (tv_hk2_t27_t5)
  // =========================================================================
  {
    id: 'tv_t27_t5_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan27',
    lessonId: 'tv_hk2_t27_t5',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: PASSAGE_T27_T5_THOME,
    prompt:
      'Đọc hai khổ thơ trích từ bài “Mẹ vắng nhà ngày bão” (Đặng Hiển). Vì sao tác giả lại ví “Mẹ về như nắng mới / Sáng ấm cả gian nhà”? Hình ảnh đó gợi cho em cảm xúc gì về vai trò của mẹ?',
    points: 2.5,
    minWords: 22,
    placeholder: 'Nêu cảm nhận về hình ảnh so sánh “Mẹ về như nắng mới / Sáng ấm cả gian nhà” và vai trò của mẹ...',
    criteria: [
      {
        id: 'c1',
        label: 'Giải thích hình ảnh so sánh: khi mẹ vắng nhà, nhà thiếu hơi ấm như ngày bão; khi mẹ trở về, mẹ như ánh nắng mới làm bừng sáng và sưởi ấm cả gian nhà',
        keywords: ['vắng nhà', 'hơi ấm', 'ánh nắng mới', 'bừng sáng', 'sưởi ấm', 'bão'],
        minMatches: 3,
        points: 1.5,
        sampleDetail:
          'Khi mẹ vắng nhà, ngôi nhà như thiếu vắng hơi ấm, giống những ngày bão nổi. Khi mẹ trở về, mẹ giống như ánh nắng mới làm bừng sáng và sưởi ấm cả gian nhà.',
      },
      {
        id: 'c2',
        label: 'Nêu cảm xúc về vai trò không thể thay thế và tình yêu thương bao la của người mẹ trong gia đình',
        keywords: ['yêu thương', 'vai trò', 'không thể thay thế', 'gia đình', 'biết ơn', 'trân trọng'],
        minMatches: 2,
        points: 1,
        sampleDetail:
          'Hình ảnh so sánh cho thấy tình yêu thương bao la và vai trò không thể thay thế của người mẹ trong gia đình.',
      },
    ],
    modelAnswer:
      'Khi mẹ vắng nhà, ngôi nhà như thiếu vắng hơi ấm, u ám giống những ngày bão nổi. Khi mẹ trở về, mẹ giống như ánh nắng mới làm bừng sáng và sưởi ấm cả gian nhà. Hình ảnh so sánh giàu cảm xúc ấy giúp em càng thêm yêu thương, trân trọng và thấy rõ vai trò không thể thay thế của người mẹ trong gia đình.',
    hints: {
      step1: 'Đối chiếu không khí ngôi nhà ở khổ 1 (mẹ vắng nhà → bão nổi, mưa dài) với khổ 2 (mẹ về → bầu trời xanh, nắng mới sáng ấm).',
      step2: 'Liên hệ vai trò mang lại hơi ấm, niềm vui và hạnh phúc của mẹ đối với cả gia đình.',
      step3: 'Viết 2–3 câu cảm thụ giàu tình cảm, rõ ý.',
    },
    rubricGuide: 'Giải thích hay hình ảnh so sánh (1,5đ) và bộc lộ cảm xúc về vai trò của mẹ (1đ).',
  },
  {
    id: 'tv_t27_t5_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan27',
    lessonId: 'tv_hk2_t27_t5',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T27_T5_NGUOITHAY_BLANK,
    prompt:
      'Chọn từ ngữ thích hợp trong kho cho sẵn (tâm trí thầy, xúc động, cuộc gặp gỡ cảm động, sự kính trọng, ấn tượng sâu sắc, bài chính tả, người thầy đầu tiên) điền vào 7 chỗ trống để hoàn thiện đoạn văn:',
    expression: '',
    points: 3.5,
    steps: [
      {
        id: 'nt1',
        label: '(1) Câu chuyện để lại trong em ............... về tình cảm thầy trò.',
        placeholder: 'Điền từ ngữ (1)',
        acceptedAnswers: ['ấn tượng sâu sắc'],
        displayAnswer: 'ấn tượng sâu sắc',
        points: 0.5,
      },
      {
        id: 'nt2',
        label: '(2) ...đưa em vào chuyến thăm hỏi của hai bố con với ...............',
        placeholder: 'Điền từ ngữ (2)',
        acceptedAnswers: ['người thầy đầu tiên'],
        displayAnswer: 'người thầy đầu tiên',
        points: 0.5,
      },
      {
        id: 'nt3',
        label: '(3) Cậu bé đã chứng kiến bố có những cử chỉ, lời nói thể hiện ............... thầy giáo cũ.',
        placeholder: 'Điền từ ngữ (3)',
        acceptedAnswers: ['sự kính trọng'],
        displayAnswer: 'sự kính trọng',
        points: 0.5,
      },
      {
        id: 'nt4',
        label: '(4) Hình ảnh cậu học trò từ lớp Một đến lớp Hai vẫn luôn đọng trong ...............',
        placeholder: 'Điền từ ngữ (4)',
        acceptedAnswers: ['tâm trí thầy'],
        displayAnswer: 'tâm trí thầy',
        points: 0.5,
      },
      {
        id: 'nt5',
        label: '(5) ...thầy giáo lục tìm trên giá sách, đưa cho bố cậu bé ............... đã ngả vàng.',
        placeholder: 'Điền từ ngữ (5)',
        acceptedAnswers: ['bài chính tả'],
        displayAnswer: 'bài chính tả',
        points: 0.5,
      },
      {
        id: 'nt6',
        label: '(6) Nhận lại bài chính tả, bố cậu bé vô cùng ..............., rưng rưng nước mắt.',
        placeholder: 'Điền từ ngữ (6)',
        acceptedAnswers: ['xúc động'],
        displayAnswer: 'xúc động',
        points: 0.5,
      },
      {
        id: 'nt7',
        label: '(7) ...tràn đầy tình cảm về ............... của bố cậu bé với người thầy đầu tiên.',
        placeholder: 'Điền từ ngữ (7)',
        acceptedAnswers: ['cuộc gặp gỡ cảm động'],
        displayAnswer: 'cuộc gặp gỡ cảm động',
        points: 0.5,
      },
    ],
    hints: {
      step1: 'Đọc ngữ cảnh quanh mỗi chỗ trống: (1) để lại “ấn tượng sâu sắc”; (2) thăm hỏi “người thầy đầu tiên”; (3) thể hiện “sự kính trọng”.',
      step2: 'Tiếp theo: (4) đọng trong “tâm trí thầy”; (5) “bài chính tả” đã ngả vàng; (6) vô cùng “xúc động”.',
      step3: 'Chỗ trống cuối (7): “cuộc gặp gỡ cảm động”.',
    },
    rubricGuide: 'Điền đúng chính tả cả 7 cụm từ theo đúng ngữ cảnh (mỗi chỗ đúng 0,5 điểm).',
  },
  {
    id: 'tv_t27_t5_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan27',
    lessonId: 'tv_hk2_t27_t5',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: `Chuẩn bị cho phần Viết Giữa học kì II — Lập dàn ý nhanh cho 1 trong 3 đề bài trọng tâm sau:
• Đề 1: Viết đoạn văn nêu lí do em thích một câu chuyện đã học.
• Đề 2: Viết đoạn văn nêu tình cảm, cảm xúc về một người thân hoặc nhân vật văn học.
• Đề 3: Viết bài văn kể lại câu chuyện dân gian về một người anh hùng chống ngoại xâm (Thánh Gióng, An Dương Vương,...).

Hãy hoàn thành dàn ý theo 4 mục:
a) Đề bài em chọn.
b) Mở đầu / Mở bài.
c) Triển khai / Thân bài (2–3 ý hoặc sự việc chính kèm dẫn chứng).
d) Kết thúc / Kết bài.`,
    points: 4,
    minWords: 40,
    placeholder: 'Trình bày ngắn gọn dàn ý 4 mục a), b), c), d)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Ghi rõ đề bài lựa chọn (Đề 1, Đề 2 hoặc Đề 3) và đối tượng cụ thể',
        keywords: ['đề 1', 'đề 2', 'đề 3', 'câu chuyện', 'người thân', 'nhân vật', 'anh hùng'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Đề 1: Nêu lí do em thích câu chuyện “Ông Bụt đã đến” (hoặc Đề 3: Kể lại truyền thuyết Thánh Gióng).',
      },
      {
        id: 'c2',
        label: 'Ý b) Mở đầu / Mở bài giới thiệu được tên câu chuyện/nhân vật/người thân và ấn tượng chung',
        keywords: ['giới thiệu', 'truyện', 'nhân vật', 'người', 'ấn tượng', 'yêu thích', 'thân yêu'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Giới thiệu tên câu chuyện/người thân và cảm xúc, ý kiến khái quát ban đầu.',
      },
      {
        id: 'c3',
        label: 'Ý c) Triển khai / Thân bài nêu rõ 2–3 ý hoặc sự việc chính theo trình tự, có dẫn chứng cụ thể',
        keywords: ['chi tiết', 'hành động', 'lí do', 'sự việc', 'tính cách', 'cảm xúc', 'dẫn chứng'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Nêu 2–3 lí do/đặc điểm hoặc 3 sự việc chính kèm chi tiết tiêu biểu.',
      },
      {
        id: 'c4',
        label: 'Ý d) Kết thúc / Kết bài khẳng định lại tình cảm, ý kiến hoặc rút ra bài học ý nghĩa',
        keywords: ['khẳng định', 'tình cảm', 'bài học', 'biết ơn', 'trân trọng', 'yêu quý', 'tự hào'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'Khẳng định lại sự yêu mến, kính trọng và bài học ý nghĩa rút ra.',
      },
    ],
    modelAnswer: `a) Đề bài em chọn: Đề 1 — Viết đoạn văn nêu lí do em thích câu chuyện “Ông Bụt đã đến”.
b) Mở đầu: Giới thiệu câu chuyện “Ông Bụt đã đến” và khẳng định đây là câu chuyện giàu tình yêu thương khiến em vô cùng yêu thích.
c) Triển khai:
- Lí do 1: Cô bé Mai thật ngây thơ, hồn nhiên và có tấm lòng nhân hậu, biết thương hoa và tin vào điều kì diệu (nhỡ làm gãy nhánh hoa lan nên luôn lo lắng, mong ông Bụt giúp đỡ).
- Lí do 2: Nhạc sĩ già (ông ngoại) thật bao dung, tinh tế, lặng lẽ mua chậu lan mới thay vào để giữ trọn niềm tin đẹp đẽ cho cháu.
d) Kết thúc: Khẳng định câu chuyện để lại bài học ấm áp về lòng nhân ái, sự cảm thông và mong muốn gieo niềm vui cho mọi người xung quanh.`,
    hints: {
      step1: 'Chọn 1 đề tài mà em nhớ rõ chi tiết nhất để dễ phát triển thành bài viết ở phiếu Thứ Sáu.',
      step2: 'Lưu ý: Nếu chọn Đề 1 hoặc Đề 2 (đoạn văn) thì Triển khai nêu lí do/đặc điểm; nếu chọn Đề 3 (bài văn kể chuyện) thì Thân bài chia theo trình tự sự việc.',
      step3: 'Trình bày ngắn gọn, rõ ràng từng ý a, b, c, d.',
    },
    rubricGuide: 'Chọn đúng đề (0,5đ); Mở đầu/Mở bài rõ (1đ); Triển khai/Thân bài có 2–3 ý & dẫn chứng (1,5đ); Kết thúc/Kết bài sâu sắc (1đ).',
  },
  {
    id: 'tv_t27_t5_b4',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan27',
    lessonId: 'tv_hk2_t27_t5',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T27_T5_HOAMI,
    prompt: `Đọc đoạn văn của Nguyễn Minh Đức ở khung trên và thực hiện 2 yêu cầu:
a) Chép lại câu chủ đề của đoạn văn.
b) Cho biết vị trí của câu chủ đề (ở đầu đoạn hay cuối đoạn)?`,
    points: 2,
    minWords: 12,
    placeholder: 'Chép câu chủ đề ở ý a) và nêu vị trí (đầu đoạn hay cuối đoạn) ở ý b)...',
    criteria: [
      {
        id: 'c1',
        label: 'Ý a) Chép đúng câu chủ đề: “Tiếng hoạ mi quả thực đã lan toả một sức sống mãnh liệt cho vùng quê nhỏ bé này.”',
        keywords: ['tiếng hoạ mi', 'lan toả', 'sức sống mãnh liệt', 'vùng quê nhỏ bé'],
        minMatches: 3,
        points: 1.5,
        sampleDetail: 'Tiếng hoạ mi quả thực đã lan toả một sức sống mãnh liệt cho vùng quê nhỏ bé này.',
      },
      {
        id: 'c2',
        label: 'Ý b) Xác định đúng vị trí: ở cuối đoạn',
        keywords: ['cuối đoạn', 'cuối'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Vị trí: cuối đoạn.',
      },
    ],
    modelAnswer: `a) Câu chủ đề: “Tiếng hoạ mi quả thực đã lan toả một sức sống mãnh liệt cho vùng quê nhỏ bé này.”
b) Vị trí của câu chủ đề: ở cuối đoạn.`,
    hints: {
      step1: 'Câu chủ đề là câu khái quát nội dung chung của toàn bộ các câu tả cảnh cây cối, hoa, kiến, lá, mặt trời trong đoạn.',
      step2: 'Đọc câu cuối cùng của đoạn văn — câu đó tổng kết tác dụng của tiếng chim hoạ mi đối với cả vùng quê.',
      step3: 'Vì đứng ở vị trí cuối cùng nên vị trí là “cuối đoạn”.',
    },
    rubricGuide: 'Chép đúng câu chủ đề (1,5đ) và nêu đúng vị trí cuối đoạn (0,5đ).',
  },

  // =========================================================================
  // TUẦN 27 · THỨ SÁU (tv_hk2_t27_t6)
  // =========================================================================
  {
    id: 'tv_t27_t6_b1a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan27',
    lessonId: 'tv_hk2_t27_t6',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    contextPassage: PASSAGE_T27_T6_CHINHTA,
    prompt: 'Điền âm đầu thích hợp (l hoặc n; s hoặc x) vào 7 chỗ trống trong đoạn văn viết về người lính hải quân (có thể gõ riêng âm đầu hoặc gõ cả tiếng hoàn chỉnh):',
    expression: '',
    points: 3.5,
    steps: [
      {
        id: 'ct1',
        label: '(1) ...giữa trùng khơi (1).....óng gió.',
        placeholder: 's hay x (hoặc gõ cả tiếng)',
        acceptedAnswers: ['s', 'sóng'],
        displayAnswer: 's (sóng)',
        points: 0.5,
      },
      {
        id: 'ct2',
        label: '(2) Những người (2).....ính đảo...',
        placeholder: 'l hay n (hoặc gõ cả tiếng)',
        acceptedAnswers: ['l', 'lính'],
        displayAnswer: 'l (lính)',
        points: 0.5,
      },
      {
        id: 'ct3',
        label: '(3) ...luôn (3).....êu cao tinh thần dũng cảm...',
        placeholder: 'l hay n (hoặc gõ cả tiếng)',
        acceptedAnswers: ['n', 'nêu'],
        displayAnswer: 'n (nêu)',
        points: 0.5,
      },
      {
        id: 'ct4',
        label: '(4) ...từng tấc đất thiêng (4).....iêng của Tổ quốc.',
        placeholder: 'l hay n (hoặc gõ cả tiếng)',
        acceptedAnswers: ['l', 'liêng'],
        displayAnswer: 'l (liêng)',
        points: 0.5,
      },
      {
        id: 'ct5',
        label: '(5) Ở nơi đầu (5).....óng ngọn gió ấy...',
        placeholder: 's hay x (hoặc gõ cả tiếng)',
        acceptedAnswers: ['s', 'sóng'],
        displayAnswer: 's (sóng)',
        points: 0.5,
      },
      {
        id: 'ct6',
        label: '(6) ...dù cuộc (6).....ống còn nhiều gian khó...',
        placeholder: 's hay x (hoặc gõ cả tiếng)',
        acceptedAnswers: ['s', 'sống'],
        displayAnswer: 's (sống)',
        points: 0.5,
      },
      {
        id: 'ct7',
        label: '(7) ...trên môi các anh vẫn nở (7).....ụ cười rạng rỡ...',
        placeholder: 'l hay n (hoặc gõ cả tiếng)',
        acceptedAnswers: ['n', 'nụ'],
        displayAnswer: 'n (nụ)',
        points: 0.5,
      },
    ],
    hints: {
      step1: 'Các cụm quen thuộc: “sóng gió”, “lính đảo”, “nêu cao”, “thiêng liêng”.',
      step2: 'Các cụm tiếp theo: “đầu sóng ngọn gió”, “cuộc sống”, “nụ cười”.',
      step3: 'Thứ tự điền: sóng – lính – nêu – liêng – sóng – sống – nụ.',
    },
    rubricGuide: 'Điền đúng âm đầu chính tả cho cả 7 chỗ trống (mỗi chỗ đúng 0,5 điểm).',
  },
  {
    id: 'tv_t27_t6_b1b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan27',
    lessonId: 'tv_hk2_t27_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Kể tên 2 bài đọc thuộc hai chủ điểm “Sống để yêu thương” và “Uống nước nhớ nguồn” mà em nhớ nhất, sau đó nêu ngắn gọn bài học ý nghĩa từ 1 bài đọc trong đó:',
    points: 2.5,
    minWords: 22,
    placeholder: 'Nêu tên 2 bài đọc thuộc 2 chủ điểm và rút ra bài học ý nghĩa từ 1 bài...',
    criteria: [
      {
        id: 'c1',
        label: 'Kể đúng tên 2 bài đọc thuộc 2 chủ điểm “Sống để yêu thương” và “Uống nước nhớ nguồn”',
        keywords: ['hải thượng lãn ông', 'vệt phấn trên mặt bàn', 'ông bụt đã đến', 'quả ngọt cuối mùa', 'tờ báo tường của tôi', 'tiếng ru', 'chàng trai làng phù ủng', 'đền hùng', 'bóp nát quả cam', 'sự tích lễ hội chử đồng tử', 'vườn của ông tôi'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Ví dụ: “Ông Bụt đã đến” (Sống để yêu thương) và “Chàng trai làng Phù Ủng” (Uống nước nhớ nguồn).',
      },
      {
        id: 'c2',
        label: 'Nêu được bài học ý nghĩa thiết thực từ ít nhất 1 bài đọc vừa kể',
        keywords: ['bài học', 'dạy em', 'yêu thương', 'chia sẻ', 'cảm thông', 'yêu nước', 'biết ơn', 'rèn luyện'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Bài “Ông Bụt đã đến” dạy em biết cảm thông, chia sẻ và mang lại niềm vui cho người khác.',
      },
    ],
    modelAnswer:
      'Hai bài đọc em nhớ nhất là “Ông Bụt đã đến” (chủ điểm Sống để yêu thương) và “Chàng trai làng Phù Ủng” (chủ điểm Uống nước nhớ nguồn). Qua bài “Ông Bụt đã đến”, em học được bài học quý giá về sự cảm thông, lòng nhân hậu và biết lặng lẽ mang lại niềm vui cho người khác; còn bài “Chàng trai làng Phù Ủng” dạy em tinh thần yêu nước nồng nàn và ý chí rèn luyện vì dân tộc.',
    hints: {
      step1: 'Chủ điểm “Sống để yêu thương” (Tuần 19–22): Hải Thượng Lãn Ông, Vệt phấn trên mặt bàn, Ông Bụt đã đến, Quả ngọt cuối mùa, Tờ báo tường của tôi, Tiếng ru...',
      step2: 'Chủ điểm “Uống nước nhớ nguồn” (Tuần 23–26): Chàng trai làng Phù Ủng, Sự tích lễ hội Chử Đồng Tử, Vườn của ông tôi, Ngựa biên phòng...',
      step3: 'Chọn 1 bài ở mỗi chủ điểm rồi nêu ngắn gọn bài học ý nghĩa em rút ra.',
    },
    rubricGuide: 'Kể đúng tên 2 bài đọc thuộc 2 chủ điểm (1,5đ) và nêu được bài học sâu sắc (1đ).',
  },
  {
    id: 'tv_t27_t6_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan27',
    lessonId: 'tv_hk2_t27_t6',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt:
      'Thực hành viết bài tổng hợp Giữa học kì II (8–12 câu) theo dàn ý em đã lập ở Thứ Năm (Đề 1: nêu lí do thích câu chuyện; Đề 2: nêu tình cảm, cảm xúc về người thân/nhân vật văn học; Đề 3: kể lại câu chuyện dân gian về người anh hùng chống ngoại xâm). Yêu cầu nâng cao: Sử dụng ít nhất 1 Trạng ngữ chỉ thời gian/nơi chốn và 1 Trạng ngữ chỉ nguyên nhân/mục đích (ghi chú (TN) sau các Trạng ngữ đó), sau đó tự đọc soát lỗi bố cục, CN–VN và chính tả.',
    points: 5,
    minWords: 85,
    placeholder: 'Viết bài hoàn chỉnh (8–12 câu) đúng thể loại đã chọn, nhớ sử dụng và ghi chú 2 loại Trạng ngữ (TN)...',
    criteria: [
      {
        id: 'c1',
        label: 'Đủ bố cục 3 phần rõ ràng, đúng thể loại đã chọn (đoạn văn viết liền mạch hoặc bài văn kể chuyện có trình tự sự việc)',
        keywords: ['câu chuyện', 'nhân vật', 'yêu thích', 'tình cảm', 'anh hùng', 'mẹ', 'bà', 'ông', 'bố'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Mở đầu/Mở bài rõ ràng; Triển khai/Thân bài có dẫn chứng/chi tiết cụ thể; Kết thúc/Kết bài sâu sắc.',
      },
      {
        id: 'c2',
        label: 'Sử dụng đúng ít nhất 1 Trạng ngữ thời gian/nơi chốn và 1 Trạng ngữ nguyên nhân/mục đích, có ghi chú (TN)',
        keywords: ['tn', 'vì', 'nhờ', 'để', 'nhằm', ','],
        minMatches: 3,
        points: 1.5,
        sampleDetail: 'Tuần trước (TN thời gian), ... Nhờ lòng nhân hậu ấy (TN nguyên nhân), ... / Để bảo vệ đất nước (TN mục đích), ...',
      },
      {
        id: 'c3',
        label: 'Có dẫn chứng, chi tiết cụ thể và bộc lộ cảm xúc chân thực, câu văn đủ CN–VN (không mắc lỗi không tương hợp CN–VN)',
        keywords: ['xúc động', 'khâm phục', 'biết ơn', 'tự hào', 'yêu quý', 'chi tiết', 'bài học'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Dẫn chứng tiêu biểu gắn với cảm xúc tự nhiên, rõ ràng.',
      },
      {
        id: 'c4',
        label: 'Đủ độ dài 8–12 câu, dùng từ chính xác, đặt dấu câu hợp lí, không sai chính tả',
        keywords: ['.', ','],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Bài viết mạch lạc, sạch đẹp, đúng chuẩn chính tả lớp 4.',
      },
    ],
    modelAnswer: `Tuần trước (TN thời gian), trong giờ Tập đọc (TN nơi chốn), em đã được học câu chuyện “Ông Bụt đã đến” và cảm thấy vô cùng yêu thích câu chuyện giàu tình thương này. Nhân vật khiến em nhớ mãi đầu tiên là cô bé Mai hồn nhiên, giàu lòng trắc ẩn. Vì vô tình làm gãy nhánh hoa lan quý của ông ngoại (TN nguyên nhân), Mai vô cùng hối hận và lo lắng cho nhành hoa đang đau. Bằng tất cả niềm tin ngây thơ của trẻ nhỏ, cô bé thầm ước ông Bụt sẽ hiện ra chữa lành cho cây lan. Đặc biệt, tấm lòng nhân hậu và sự tinh tế của người ông nhạc sĩ đã làm em vô cùng xúc động. Để giữ trọn niềm tin trong sáng vào những điều tốt đẹp cho cháu gái (TN mục đích), ông đã lặng lẽ mua một chậu hoa lan mới y hệt đặt vào chỗ cũ. Khi thấy nhành hoa nguyên vẹn, niềm vui vỡ oà của Mai chính là món quà ngọt ngào nhất đối với ông. Qua câu chuyện giản dị mà sâu lắng ấy, em cảm nhận được sức mạnh kì diệu của tình yêu thương và lòng bao dung trong gia đình. Câu chuyện nhắc nhở em phải luôn sống nhân ái, biết cảm thông và sẻ chia để mang lại niềm vui cho những người xung quanh.`,
    hints: {
      step1: 'Bám sát dàn ý 3 phần đã lập ở phiếu Thứ Năm để bài viết không bị lạc đề hoặc thiếu ý.',
      step2: 'Kiểm tra kỹ 2 loại Trạng ngữ bắt buộc: 1 TN thời gian/nơi chốn và 1 TN nguyên nhân/mục đích, nhớ ghi chú (TN).',
      step3: 'Tự đọc soát lại để tránh lỗi thiếu Chủ ngữ, lỗi không tương hợp CN–VN và lỗi chính tả l/n, s/x.',
    },
    rubricGuide: 'Bố cục & thể loại chuẩn (1,5đ); đúng 2 loại Trạng ngữ (1,5đ); dẫn chứng & cảm xúc (1đ); độ dài, ngữ pháp & chính tả (1đ).',
  },
];
