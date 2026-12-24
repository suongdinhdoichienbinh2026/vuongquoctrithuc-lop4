import { Question } from '../../types/curriculum';

/**
 * CHUYÊN ĐỀ: ĐỌC HIỂU VÀ CẢM NHẬN – TIẾNG VIỆT LỚP 4 (8 PHIẾU)
 * Đồng bộ hoàn toàn phong cách hiển thị, ngữ liệu đầy đủ và tương tác trực tiếp môn Tiếng Việt.
 */
export const TIENG_VIET_CD_DOC_HIEU_QUESTIONS: Question[] = [
  // =========================================================================
  // PHIẾU 1: MỖI NGƯỜI MỘT VẺ
  // =========================================================================
  {
    id: 'tv_cd_dh_p1_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_doc_hieu',
    lessonId: 'tv_cd_dh_p1',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    prompt:
      'Đọc tóm tắt câu chuyện “Ghét cái răng khểnh” (Nguyễn Ngọc Thuần) và trả lời 3 câu hỏi đọc hiểu:\n' +
      'a) Tụi bạn của nhân vật “tôi” đã gọi cái răng khểnh là gì? Theo tụi bạn ấy, lí do gì khiến nhân vật “tôi” có chiếc răng đó?\n' +
      'b) Người bố có phản ứng như thế nào khi biết lí do con không cười và đã giải thích thế nào để thuyết phục con?\n' +
      'c) Nhân vật “tôi” đã phát hiện những điều bí mật nào về cô giáo? Cô giáo đã nói gì khiến em đồng ý kể bí mật của mình?',
    contextPassage:
      'TÓM TẮT TRUYỆN “GHÉT CÁI RĂNG KHỂNH” (Nguyễn Ngọc Thuần)\n' +
      'Nhân vật “tôi” có một cái răng khểnh. Đến trường, tụi bạn trêu chọc gọi đó là “cái răng bừa cào” và bảo rằng đó là do “không chịu đánh răng, những người đánh răng, răng mòn đều”. Vì thế, “tôi” rất đau khổ và không dám cười nữa. Thấy vậy, người bố hỏi han rồi bật cười bảo: “Khuôn mặt đẹp nhất là nụ cười... Bố thấy đẹp lắm! Nó làm nụ cười của con khác với những đứa bạn. Đáng lý con phải tự hào vì nó.” Bố khuyên con hãy quan sát sẽ thấy mỗi đứa trẻ đều có một điều kì lạ riêng và biết nhiều điều bí mật về mọi người. Nhân vật “tôi” phát hiện cô giáo có cái mũi rất hồng và khi trợn mắt thì mắt cô thật to; cô giáo hứa sẽ cùng giữ chung bí mật nếu em kể, khiến em vui vẻ kể bí mật của mình và từ đó luôn cười suốt ngày.',
    minWords: 30,
    placeholder: 'Trả lời rõ ràng từng ý a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Tụi bạn gọi là “cái răng bừa cào” và bảo do không chịu đánh răng',
        keywords: ['bừa cào', 'đánh răng', 'mòn đều'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Tụi bạn gọi là “cái răng bừa cào” và cho rằng do “không chịu đánh răng, những người đánh răng, răng mòn đều”.',
      },
      {
        id: 'c2',
        label: 'b) Bố bật cười và giải thích khuôn mặt đẹp nhất là nụ cười, răng khểnh đáng tự hào',
        keywords: ['bật cười', 'nụ cười', 'tự hào', 'khác', 'kì lạ'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Bố ngạc nhiên rồi bật cười, giải thích khuôn mặt đẹp nhất là nụ cười, răng khểnh làm nụ cười khác biệt và đáng tự hào.',
      },
      {
        id: 'c3',
        label: 'c) Bí mật về cô giáo (mũi hồng, trợn mắt thì mắt rất to) và lời hứa giữ chung bí mật',
        keywords: ['mũi', 'hồng', 'mắt', 'to', 'giữ chung', 'bí mật'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Phát hiện cô giáo có cái mũi rất hồng và khi trợn mắt thì mắt rất to; cô hứa cùng giữ chung bí mật nếu em kể.',
      },
    ],
    modelAnswer:
      'a) Tụi bạn gọi chiếc răng khểnh là “cái răng bừa cào” và cho rằng đó là do “không chịu đánh răng, những người đánh răng, răng mòn đều”.\n' +
      'b) Người bố ngạc nhiên rồi bật cười, giải thích rằng khuôn mặt đẹp nhất là nụ cười; chiếc răng khểnh làm nụ cười của con khác biệt với bạn bè, đáng tự hào; mỗi đứa trẻ đều có một nét kì lạ riêng.\n' +
      'c) Nhân vật “tôi” phát hiện cô giáo có cái mũi rất hồng và khi trợn mắt thì mắt cô rất to. Cô giáo nói khi kể bí mật cho người biết giữ bí mật thì hai người sẽ cùng giữ chung bí mật đó, khiến em vui vẻ kể ra.',
    points: 3,
    hints: {
      step1: 'Tìm chính xác câu nói của tụi bạn, lời giải thích của bố và chi tiết về cô giáo trong đoạn ngữ liệu.',
      step2: 'Gạch ý chính: “cái răng bừa cào” / “không chịu đánh răng”; bố “bật cười” / “khuôn mặt đẹp nhất là nụ cười”; cô giáo “mũi rất hồng, trợn mắt thì mắt thật to” / “cùng giữ chung bí mật”.',
      step3: 'Diễn đạt thành câu trả lời trọn ý cho cả 3 phần a, b, c.',
    },
    rubricGuide: 'Trả lời đúng và đủ ý cho mỗi phần a, b, c được 1 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_dh_p1_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_doc_hieu',
    lessonId: 'tv_cd_dh_p1',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Từ câu chuyện “Ghét cái răng khểnh” (Nguyễn Ngọc Thuần), hãy suy ngẫm và trả lời:\n' +
      'a) Qua câu chuyện trên, em rút ra được bài học ý nghĩa nào?\n' +
      'b) Người bố cho rằng “Khuôn mặt đẹp nhất là nụ cười.”, em có đồng ý với điều đó không? Vì sao?',
    contextPassage:
      'GỢI NHỚ CÂU CHUYỆN “GHÉT CÁI RĂNG KHỂNH”\n' +
      'Nhân vật “tôi” từng xấu hổ không dám cười vì bị bạn trêu chiếc răng khểnh. Nhưng lời động viên dịu dàng của bố: “Khuôn mặt đẹp nhất là nụ cười... Nó làm nụ cười của con khác với những đứa bạn. Đáng lý con phải tự hào vì nó” đã giúp cậu bé nhận ra nét đẹp riêng của mình và tự tin cười suốt ngày.',
    minWords: 25,
    placeholder: 'Nêu bài học rút ra ở ý a) và bày tỏ quan điểm ở ý b)...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Rút ra thông điệp trân trọng nét riêng của bản thân, tự tin, không tự ti',
        keywords: ['nét riêng', 'tự tin', 'trân trọng', 'tự hào', 'khác biệt', 'không tự ti'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Mỗi người sinh ra đều có nét riêng đáng quý, cần tự tin và trân trọng chính mình, không tự ti trước lời trêu chọc.',
      },
      {
        id: 'c2',
        label: 'b) Bày tỏ đồng ý và giải thích ý nghĩa đẹp đẽ của nụ cười',
        keywords: ['đồng ý', 'nụ cười', 'rạng rỡ', 'vui', 'lạc quan', 'thân thiện', 'tự tin'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Đồng ý, vì nụ cười mang lại sự rạng rỡ, lạc quan, ấm áp và lan toả niềm vui cho cả mình lẫn mọi người xung quanh.',
      },
    ],
    modelAnswer:
      'a) Qua câu chuyện, em rút ra bài học: mỗi người sinh ra đều có nét riêng đáng quý, chúng ta cần biết tự tin và trân trọng chính mình, không nên tự ti trước lời trêu chọc của người khác.\n' +
      'b) Em hoàn toàn đồng ý với câu nói “Khuôn mặt đẹp nhất là nụ cười.” Vì nụ cười thể hiện sự tự tin, tinh thần lạc quan, thân thiện và mang lại niềm vui, sự rạng rỡ cho cả bản thân lẫn mọi người xung quanh.',
    points: 3,
    hints: {
      step1: 'Nghĩ về điều khiến nhân vật “tôi” thay đổi từ buồn bã sang vui vẻ cười suốt ngày.',
      step2: 'Ý a) tập trung vào sự tự tin và trân trọng nét riêng; ý b) nêu tác dụng của nụ cười với bản thân và người đối diện.',
      step3: 'Viết 2–3 câu rõ ràng, chân thành cho mỗi ý.',
    },
    rubricGuide: 'Ý a rút ra thông điệp đúng (1,5 điểm); ý b nêu quan điểm rõ ràng và giải thích thuyết phục (1,5 điểm).',
  },
  {
    id: 'tv_cd_dh_p1_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_doc_hieu',
    lessonId: 'tv_cd_dh_p1',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Thực hành “Điều bí mật đáng yêu”:\n' +
      'a) Em hãy “bật mí” một điều bí mật (nét riêng đáng yêu) của bản thân mình.\n' +
      'b) Quan sát và chia sẻ điều bí mật em phát hiện về 2 người xung quanh (Ví dụ: Bố tớ – Bố có vầng trán cao thật cao).',
    minWords: 20,
    placeholder: 'Chia sẻ nét riêng đáng yêu của bản thân và 2 người xung quanh...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Chia sẻ chân thực một nét riêng đáng yêu của bản thân',
        keywords: ['em', 'mình', 'tớ', 'có', 'thích', 'riêng', 'bí mật'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Em có hai má lúm đồng tiền nhỏ mỗi khi cười và rất thích gấp giấy nghệ thuật.',
      },
      {
        id: 'c2',
        label: 'b) Quan sát và nêu được nét riêng đáng yêu của 2 người xung quanh',
        keywords: ['bố', 'mẹ', 'bạn', 'ông', 'bà', 'cô', 'anh', 'chị', 'em'],
        minMatches: 2,
        points: 2,
        sampleDetail: 'Người 1: Mẹ em – mỗi khi tập trung nấu ăn mẹ hay khẽ ngân nga một bài hát. Người 2: Bạn Minh – bạn có giọng cười giòn tan và rất hay giúp đỡ mọi người.',
      },
    ],
    modelAnswer:
      'a) Nét riêng đáng yêu của bản thân em: Em có một chiếc má lúm đồng tiền bên má trái, mỗi khi cười tươi ai cũng khen rất duyên.\n' +
      'b) Điều bí mật về 2 người xung quanh:\n' +
      '- Người 1: Mẹ em → Mỗi khi mẹ vui vẻ nấu ăn trong bếp, mẹ đều khẽ ngân nga một giai điệu rất êm tai.\n' +
      '- Người 2: Bạn An cùng bàn → Bạn có đôi mắt híp lại như vầng trăng khuyết mỗi khi cười và viết chữ cực kì nắn nót.',
    points: 3,
    hints: {
      step1: 'Hãy nghĩ một đặc điểm ngoại hình hoặc thói quen đáng yêu khiến em trở nên đặc biệt.',
      step2: 'Chọn 2 người thân thiết (bố, mẹ, anh chị hoặc bạn cùng lớp) và nêu chi tiết em quan sát tinh tế được ở họ.',
      step3: 'Trình bày tự nhiên, thân thiện và tích cực.',
    },
    rubricGuide: 'Bật mí nét riêng của bản thân (1 điểm) và quan sát tinh tế 2 người xung quanh (2 điểm).',
  },

  // =========================================================================
  // PHIẾU 2: TRẢI NGHIỆM VÀ KHÁM PHÁ
  // =========================================================================
  {
    id: 'tv_cd_dh_p2_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_doc_hieu',
    lessonId: 'tv_cd_dh_p2',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Đọc tóm tắt câu chuyện “Bướm tìm lối ra” (Đào Trung Uyên) và trả lời các câu hỏi:\n' +
      'a) Thấy cửa sổ đang hé mở, Bướm bay vào để làm gì? Vì sao sau đó Bướm lại muốn ra ngoài trời?\n' +
      'b) Sau khi lao thẳng vào cửa kính, Bướm gặp phải chuyện gì? Cuối cùng, Bướm đã thoát ra bằng cách nào?\n' +
      'c) Qua câu chuyện trên, em rút ra được bài học ý nghĩa nào cho bản thân khi gặp khó khăn?',
    contextPassage:
      'TÓM TẮT TRUYỆN “BƯỚM TÌM LỐI RA” (Đào Trung Uyên)\n' +
      'Thấy bình hoa ly rất đẹp sau khung cửa sổ đang hé mở, Bướm lập tức bay vào hút mật. Khi đã no mật hoa và cảm thấy ngột ngạt, Bướm muốn ra ngoài trời nhưng cửa sổ đã đóng từ bao giờ. Bướm lượn lờ đợi mãi không thấy cửa mở, liền bực tức lao thẳng vào cửa kính khiến đầu u lên một cục to, choáng váng và kiệt sức. Đúng lúc ấy, Ruồi bay đến khuyên: “Nếu cứ làm theo cách cũ thì làm sao cậu thu được kết quả mới? Cậu chỉ cần bay sang bên phải một chút là đã thấy cửa chính đang mở toang rồi!” Bướm rời khỏi cửa sổ, bay ra ngoài qua cánh cửa chính rộng mở và sung sướng hít thở không khí trong lành.',
    minWords: 30,
    placeholder: 'Trả lời đầy đủ từng ý a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Bay vào hút mật bình hoa ly đẹp; muốn ra vì no mật và thấy ngột ngạt',
        keywords: ['hoa ly', 'hút mật', 'ngột ngạt'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Bướm bay vào để thưởng thức mật của bình hoa ly đẹp; sau khi hút no mật, không khí ngột ngạt nên Bướm muốn bay ra ngoài.',
      },
      {
        id: 'c2',
        label: 'b) Bị u đầu, choáng váng, kiệt sức; nhờ lời khuyên của Ruồi thoát ra qua cửa chính bên phải',
        keywords: ['u lên', 'u đầu', 'choáng váng', 'kiệt sức', 'ruồi', 'cửa chính', 'bên phải'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Bướm bị u đầu, choáng váng, kiệt sức. Nhờ lời khuyên của Ruồi, Bướm bay sang bên phải và thoát ra qua cánh cửa chính đang mở toang.',
      },
      {
        id: 'c3',
        label: 'c) Bài học: bình tĩnh, không lặp lại mãi cách cũ, biết lắng nghe và thay đổi hướng đi',
        keywords: ['bình tĩnh', 'cách cũ', 'hướng đi', 'thay đổi', 'lắng nghe', 'nóng vội'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Khi gặp bế tắc hay thất bại, không nên nóng vội, cố chấp lặp lại cách làm cũ; cần bình tĩnh lắng nghe lời khuyên và mạnh dạn thay đổi hướng đi để tìm cơ hội mới.',
      },
    ],
    modelAnswer:
      'a) Thấy cửa sổ hé mở, Bướm bay vào để thưởng thức mật của bình hoa ly rất đẹp. Sau khi hút no mật, cảm thấy không khí trong phòng ngột ngạt nên Bướm muốn bay ra ngoài trời.\n' +
      'b) Sau khi lao thẳng vào cửa kính, đầu Bướm bị u lên một cục to, choáng váng và kiệt sức. Cuối cùng, nhờ lời khuyên của Ruồi, Bướm bay sang bên phải và thoát ra ngoài qua cánh cửa chính đang mở toang.\n' +
      'c) Bài học ý nghĩa: Khi gặp bế tắc hay khó khăn, không nên nóng vội hay cố chấp lặp lại mãi cách làm cũ; cần bình tĩnh quan sát, lắng nghe lời khuyên và mạnh dạn thay đổi hướng đi để tìm lối thoát mới.',
    points: 3,
    hints: {
      step1: 'Tìm lí do vào – ra ở 2 câu đầu, hậu quả khi lao vào kính và lời khuyên của Ruồi ở phần sau.',
      step2: 'Từ lời khuyên “Nếu cứ làm theo cách cũ thì làm sao cậu thu được kết quả mới?”, rút ra thông điệp cho bản thân.',
      step3: 'Viết đủ 3 ý a, b, c mạch lạc, rõ ràng.',
    },
    rubricGuide: 'Mỗi ý a, b, c trả lời chính xác và đủ ý được 1 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_dh_p2_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_doc_hieu',
    lessonId: 'tv_cd_dh_p2',
    examIds: [],
    type: 'sentence_order',
    difficulty: 'co_ban',
    prompt: 'Sắp xếp 6 sự việc sau theo đúng trình tự diễn ra trong hành trình trải nghiệm của chú Bướm (“Bướm tìm lối ra”):',
    contextPassage:
      'GỢI NHỚ TRÌNH TỰ CÂU CHUYỆN “BƯỚM TÌM LỐI RA”\n' +
      'Hãy nhớ lại diễn biến từ lúc Bướm nhìn thấy vườn hoa/bình hoa đẹp, bay vào qua cửa sổ hé mở, cảm thấy ngột ngạt, gặp rắc rối khi cửa sổ đóng, được Ruồi chỉ lối và cuối cùng bay ra ngoài tự do.',
    instruction: 'Bấm chọn lần lượt từng sự việc theo đúng thứ tự từ 1 đến 6.',
    words: [
      'Bướm lượn lờ quanh cửa sổ, cửa vẫn im lìm đóng.',
      'Bướm ra ngoài bằng cửa chính.',
      'Bướm liền bay về phía cửa sổ vì cảm thấy ngột ngạt.',
      'Bướm thấy cửa sổ hé mở liền bay vào.',
      'Bướm trông thấy vườn hoa rất đẹp.',
      'Ruồi đã nói cho Bướm biết rằng cửa chính đang mở toang.',
    ],
    correctSentence:
      'Bướm trông thấy vườn hoa rất đẹp. ' +
      'Bướm thấy cửa sổ hé mở liền bay vào. ' +
      'Bướm liền bay về phía cửa sổ vì cảm thấy ngột ngạt. ' +
      'Bướm lượn lờ quanh cửa sổ, cửa vẫn im lìm đóng. ' +
      'Ruồi đã nói cho Bướm biết rằng cửa chính đang mở toang. ' +
      'Bướm ra ngoài bằng cửa chính.',
    points: 3,
    hints: {
      step1: 'Mở đầu là lúc Bướm nhìn thấy hoa đẹp rồi thấy cửa sổ hé mở liền bay vào.',
      step2: 'Tiếp theo là khi Bướm cảm thấy ngột ngạt bay về cửa sổ → lượn lờ quanh cửa sổ đóng kín.',
      step3: 'Trình tự đúng: (1) Bướm trông thấy vườn hoa rất đẹp → (2) Bướm thấy cửa sổ hé mở liền bay vào → (3) Bướm liền bay về phía cửa sổ vì cảm thấy ngột ngạt → (4) Bướm lượn lờ quanh cửa sổ, cửa vẫn im lìm đóng → (5) Ruồi đã nói cho Bướm biết rằng cửa chính đang mở toang → (6) Bướm ra ngoài bằng cửa chính.',
    },
    rubricGuide: 'Sắp xếp chính xác toàn bộ 6 sự việc theo đúng trình tự thời gian của câu chuyện (3 điểm).',
  },

  // =========================================================================
  // PHIẾU 3: ĐIỀU KÌ DIỆU
  // =========================================================================
  {
    id: 'tv_cd_dh_p3_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_doc_hieu',
    lessonId: 'tv_cd_dh_p3',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Đọc câu chuyện “Mai rùa nở hoa” (Đào Trung Uyên) và thực hiện 4 yêu cầu:\n' +
      'a) Khi rơi trúng mai Rùa, hạt giống và Rùa có suy nghĩ khác nhau như thế nào?\n' +
      'b) Rùa đã làm những gì để chăm sóc hạt giống ấy? Điều kì diệu nào đã xảy ra?\n' +
      'c) Em hiểu câu nói của Rùa: “Trong chuyện ngỡ là không may, có khi lại có điều hay.” có ý nghĩa gì?\n' +
      'd) Qua câu chuyện, em rút ra bài học nào ý nghĩa và có cảm nhận gì về nhân vật Rùa?',
    contextPassage:
      'CÂU CHUYỆN “MAI RÙA NỞ HOA” (Đào Trung Uyên)\n' +
      'Một hạt giống bị chim tha đi rồi rơi trúng mai Rùa. Hạt than thân trách phận đen đủi vì không được rơi vào đất, còn Rùa điềm tĩnh bảo: “Trong chuyện ngỡ là không may, có khi lại có điều hay.” Rùa nhờ Chuột Chũi xúc đất ủ ấm hạt, hằng ngày hứng sương, tìm nước nuôi hạt và đi dạo thật chậm để mầm cây tắm nắng, hóng gió mát. Chú bước thật khẽ vì sợ làm động đến sự sống mong manh trên lưng mình. Dần dần, cây lớn khoẻ và nở thành khóm hoa thơm ngát ngay trên mai Rùa, khiến cư dân trong rừng trầm trồ đến ngắm.',
    minWords: 35,
    placeholder: 'Trả lời đầy đủ từng ý a), b), c), d)...',
    criteria: [
      {
        id: 'c1',
        label: 'a) So sánh đúng suy nghĩ trái ngược giữa hạt giống (bi quan, than trách) và Rùa (điềm tĩnh, lạc quan)',
        keywords: ['than thân', 'bi quan', 'đen đủi', 'điềm tĩnh', 'lạc quan', 'điều hay'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Hạt giống than thân trách phận đen đủi, bi quan; Rùa lại điềm tĩnh, lạc quan tin rằng điều ngỡ là không may có khi lại mang đến điều hay.',
      },
      {
        id: 'c2',
        label: 'b) Nêu việc làm chăm sóc của Rùa và điều kì diệu (khóm hoa nở rực rỡ, thơm ngát trên mai Rùa)',
        keywords: ['chuột chũi', 'xúc đất', 'hứng sương', 'tắm nắng', 'khóm hoa', 'thơm ngát'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Rùa nhờ Chuột Chũi xúc đất ủ ấm, hứng sương tưới nước và đi dạo thật chậm cho cây tắm nắng, hóng gió. Điều kì diệu: khóm hoa nở rực rỡ, thơm ngát ngay trên mai Rùa.',
      },
      {
        id: 'c3',
        label: 'c) Giải thích được ý nghĩa câu nói của Rùa',
        keywords: ['không may', 'kiên trì', 'lạc quan', 'nỗ lực', 'tốt đẹp', 'phép màu'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Khi gặp chuyện tưởng như không may, nếu biết lạc quan, kiên trì và nỗ lực vượt qua thì vẫn có thể tạo nên kết quả tốt đẹp, kì diệu.',
      },
      {
        id: 'c4',
        label: 'd) Bài học ý nghĩa và cảm nhận về tấm lòng nhân hậu, kiên nhẫn của Rùa',
        keywords: ['nhân hậu', 'kiên trì', 'kiên nhẫn', 'tốt bụng', 'nâng niu', 'sẻ chia'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Bài học về sự kiên trì, lạc quan và lòng nhân hậu. Rùa là người bạn tốt bụng, âm thầm hành động nâng niu sự sống mong manh.',
      },
    ],
    modelAnswer:
      'a) Khi rơi trúng mai Rùa, hạt giống than thân trách phận đen đủi, bi quan; còn Rùa lại rất điềm tĩnh, lạc quan tin rằng chuyện ngỡ là không may có khi lại mang đến điều hay.\n' +
      'b) Rùa đã nhờ Chuột Chũi xúc đất ủ ấm hạt, hằng ngày hứng sương, tìm nước tưới và đi dạo thật chậm, thật khẽ để mầm cây tắm nắng, hóng gió mát. Điều kì diệu là mầm cây đã lớn khoẻ và nở thành khóm hoa thơm ngát ngay trên mai Rùa.\n' +
      'c) Câu nói của Rùa có ý nghĩa: trong cuộc sống, khi gặp chuyện tưởng như không may hay trắc trở, nếu ta giữ tinh thần lạc quan, kiên trì và nỗ lực thì vẫn có thể mở ra điều tốt đẹp, kì diệu.\n' +
      'd) Câu chuyện cho em bài học về sự lạc quan, kiên trì và lòng nhân hậu. Em rất khâm phục chú Rùa tốt bụng, không chỉ an ủi bằng lời nói mà còn bền bỉ chăm sóc, nâng niu từng sự sống nhỏ bé.',
    points: 4,
    hints: {
      step1: 'Đọc kỹ câu thoại của Rùa và liệt kê đủ 3 việc làm Rùa chăm sóc cho hạt giống.',
      step2: 'Khi phân tích câu nói ở ý c), liên hệ giữa “điều ngỡ không may” với “sự lạc quan, kiên trì”.',
      step3: 'Ở ý d), nêu rõ cảm phục trước tấm lòng nhân hậu, sự dịu dàng và kiên nhẫn của Rùa.',
    },
    rubricGuide: 'Mỗi ý a, b, c, d đạt chuẩn được 1 điểm (tổng 4 điểm).',
  },
  {
    id: 'tv_cd_dh_p3_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_doc_hieu',
    lessonId: 'tv_cd_dh_p3',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Đọc tóm tắt câu chuyện “Chú bù nhìn rơm đầu trái bưởi” (Trần Hoài Dương) và trả lời 3 câu hỏi:\n' +
      'a) Những cây que, trái bòng trái bưởi, mo cau đã có ước muốn dễ thương nào?\n' +
      'b) Cô Gió và ông lão đã giúp đỡ chú “bù nhìn rơm” như thế nào để điều kì diệu xảy ra?\n' +
      'c) Chú bé đầu trái bưởi có cảm xúc gì khi ước muốn thành hiện thực? Vì sao chú có cảm xúc ấy?',
    contextPassage:
      'TÓM TẮT TRUYỆN “CHÚ BÙ NHÌN RƠM ĐẦU TRÁI BƯỞI” (Trần Hoài Dương)\n' +
      'Trên gò đất đầu làng, bọn trẻ thường nô đùa rộn rã. Khi trẻ về, những cây que, trái bưởi héo và mo cau bị bỏ lại bỗng ao ước được biến thành người để đáng yêu như lũ trẻ. Cảm động trước ước muốn đó, cô Gió thổi giúp chúng sáp lại gần nhau tạo thành dáng người sơ sài. Tiếp đó, một ông lão đi ngang qua đã khéo léo ghép cây que làm tay chân, đầu là trái bưởi héo, mo cau và rơm khô làm áo quần thành một chú bù nhìn rơm đứng kiêu hãnh trên gò. Đêm ấy, chú bé đầu trái bưởi thao thức không ngủ được, nóng lòng chờ sáng để hoà nhập vào thế giới trẻ thơ.',
    minWords: 28,
    placeholder: 'Trả lời rõ ràng từng ý a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Ao ước được biến thành người để đáng yêu và vui đùa như lũ trẻ',
        keywords: ['biến thành người', 'đáng yêu', 'lũ trẻ', 'vui đùa'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Ao ước được biến thành người để đáng yêu và vui đùa như lũ trẻ.',
      },
      {
        id: 'c2',
        label: 'b) Cô Gió thổi sáp lại gần nhau; ông lão ghép que, trái bưởi, mo cau, rơm thành chú bù nhìn rơm',
        keywords: ['cô gió', 'thổi', 'sáp lại', 'ông lão', 'ghép', 'tay chân', 'bù nhìn rơm'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Cô Gió thổi giúp chúng sáp lại gần nhau tạo dáng người sơ sài; ông lão khéo léo ghép cây que làm tay chân, đầu trái bưởi, mo cau và rơm khô làm áo quần thành chú bù nhìn rơm hoàn chỉnh.',
      },
      {
        id: 'c3',
        label: 'c) Thao thức, hồi hộp, háo hức chờ sáng vì sắp được hoà nhập vào thế giới trẻ thơ',
        keywords: ['thao thức', 'không ngủ', 'nóng lòng', 'háo hức', 'chờ sáng', 'trẻ thơ'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Chú thao thức, hồi hộp, nóng lòng chờ trời sáng vì sắp được hoà nhập vào thế giới trẻ thơ.',
      },
    ],
    modelAnswer:
      'a) Những cây que, trái bưởi héo và mo cau ao ước được biến thành người để đáng yêu và vui đùa như lũ trẻ.\n' +
      'b) Cô Gió đã thổi giúp chúng sáp lại gần nhau tạo thành dáng người sơ sài; sau đó ông lão khéo léo ghép cây que làm tay chân, trái bưởi héo làm đầu, mo cau và rơm khô làm áo quần tạo thành chú bù nhìn rơm đứng kiêu hãnh trên gò.\n' +
      'c) Khi ước muốn thành hiện thực, chú bé đầu trái bưởi cảm thấy thao thức không ngủ được, hồi hộp và háo hức chờ trời sáng vì chú sắp được hoà nhập vào thế giới trẻ thơ tươi vui.',
    points: 3,
    hints: {
      step1: 'Tìm cụm “ao ước…” ở câu thứ hai, hành động của cô Gió và ông lão ở giữa đoạn, và cảm xúc ở câu cuối.',
      step2: 'Nhấn mạnh hai sự giúp đỡ nối tiếp nhau: cô Gió tạo dáng sơ sài → ông lão khéo léo ghép hoàn chỉnh.',
      step3: 'Viết đủ 3 ý a, b, c rõ ràng, mạch lạc.',
    },
    rubricGuide: 'Mỗi ý a, b, c trả lời đầy đủ, đúng ngữ liệu được 1 điểm (tổng 3 điểm).',
  },

  // =========================================================================
  // PHIẾU 4: CHẮP CÁNH ƯỚC MƠ
  // =========================================================================
  {
    id: 'tv_cd_dh_p4_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_doc_hieu',
    lessonId: 'tv_cd_dh_p4',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    prompt:
      'Đọc tóm tắt bức thư của Nguyễn Lan Chi gửi bạn Hương (Hà Nội, 26/8/2018) và trả lời:\n' +
      'a) Ước mơ của người viết thư (Lan Chi) là gì? Ước mơ ấy xuất hiện trong hoàn cảnh nào?\n' +
      'b) Theo em, Lan Chi sẽ làm gì để đạt được ước mơ ấy? Em có suy nghĩ gì về ước mơ của Lan Chi?',
    contextPassage:
      'TÓM TẮT BỨC THƯ CỦA NGUYỄN LAN CHI GỬI BẠN HƯƠNG (Hà Nội, 26/8/2018)\n' +
      'Trong thư gửi Hương, Lan Chi chia sẻ niềm vui buồn lẫn lộn khi hai bạn học hai trường khác nhau nhưng Hương vẫn khoẻ mạnh và học tốt. Sau đó, Lan Chi kể về ước mơ mới của mình: em rất muốn trở thành một hoạ sĩ. Ước mơ ấy chợt hiện lên trong một buổi chiều đầy nắng khi em đi xem triển lãm tranh và thấy những bức tranh vẽ nhiều cảm xúc như khuyên bảo con người điều nên làm. Tối hôm đó, Chi mơ mình cầm cọ vẽ nên những ý tưởng riêng và từ đó quyết tâm chăm chỉ học hành để biến ước mơ thành hiện thực.',
    minWords: 25,
    placeholder: 'Trả lời rõ ràng ý a) và ý b)...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Ước mơ trở thành hoạ sĩ; xuất hiện vào buổi chiều đầy nắng khi đi xem triển lãm tranh',
        keywords: ['hoạ sĩ', 'họa sĩ', 'chiều đầy nắng', 'triển lãm tranh'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Lan Chi ước mơ trở thành hoạ sĩ; ước mơ xuất hiện vào một buổi chiều đầy nắng khi bạn đi xem triển lãm tranh.',
      },
      {
        id: 'c2',
        label: 'b) Chăm chỉ học hành, rèn luyện vẽ; nhận xét ước mơ đẹp, ý nghĩa',
        keywords: ['chăm chỉ', 'học hành', 'rèn luyện', 'vẽ', 'đẹp', 'ý nghĩa', 'bài học'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Lan Chi sẽ chăm chỉ học hành và rèn luyện kĩ năng vẽ; ước mơ của bạn rất đẹp và ý nghĩa vì muốn dùng tranh vẽ gửi gắm những bài học tốt đẹp cho mọi người.',
      },
    ],
    modelAnswer:
      'a) Ước mơ của Lan Chi là trở thành một hoạ sĩ. Ước mơ ấy xuất hiện vào một buổi chiều đầy nắng khi bạn đi xem triển lãm tranh và thấy những bức tranh giàu cảm xúc như khuyên bảo con người điều nên làm.\n' +
      'b) Để đạt được ước mơ, Lan Chi sẽ chăm chỉ học hành, kiên trì tập vẽ và nuôi dưỡng ý tưởng sáng tạo mỗi ngày. Em thấy ước mơ của Lan Chi thật đẹp và ý nghĩa vì bạn muốn dùng hội hoạ để lan toả những thông điệp tốt đẹp đến mọi người.',
    points: 3,
    hints: {
      step1: 'Đọc câu 2 và câu 3 trong bức thư để tìm nghề nghiệp Lan Chi mơ ước và hoàn cảnh xuất hiện.',
      step2: 'Ở ý b), nêu việc làm cụ thể (chăm chỉ học, luyện vẽ) và nhận xét vì sao ước mơ ấy đáng quý.',
      step3: 'Viết đầy đủ, rõ ràng 2 ý a và b.',
    },
    rubricGuide: 'Ý a (1,5 điểm) và ý b (1,5 điểm); tổng 3 điểm.',
  },
  {
    id: 'tv_cd_dh_p4_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_doc_hieu',
    lessonId: 'tv_cd_dh_p4',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Liên hệ với bộ phim ngắn “Ước mơ trên cánh đồng rơm” hoặc một câu chuyện vượt khó theo đuổi ước mơ ngoài thực tế mà em biết, hãy trả lời:\n' +
      'a) Nhân vật chính có ước mơ gì và nhờ đâu mà nhân vật tìm thấy ước mơ của mình?\n' +
      'b) Nhân vật gặp khó khăn gì, đã làm gì để theo đuổi ước mơ và nhận được sự khích lệ từ ai?\n' +
      'c) Nhân vật có đạt được ước mơ không? Qua câu chuyện đó, em rút ra bài học gì cho bản thân?',
    contextPassage:
      'GỢI Ý MỞ RỘNG CHỦ ĐIỂM “CHẮP CÁNH ƯỚC MƠ”\n' +
      'Em có thể kể về nhân vật trong phim ngắn “Ước mơ trên cánh đồng rơm” (cậu bé yêu thích nghệ thuật/chơi nhạc, vượt qua thiếu thốn vật chất bằng niềm đam mê và sự ủng hộ của người thân) hoặc một tấm gương vượt khó thực tế như thầy giáo Nguyễn Ngọc Ký, vận động viên, nhà khoa học mà em ngưỡng mộ.',
    minWords: 35,
    placeholder: 'Trả lời đầy đủ từng ý a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Nêu được ước mơ và nguồn cảm hứng của nhân vật',
        keywords: ['ước mơ', 'đam mê', 'nhờ', 'tìm thấy', 'mong muốn', 'trở thành'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Nêu rõ ước mơ cao đẹp của nhân vật và hoàn cảnh khơi nguồn đam mê.',
      },
      {
        id: 'c2',
        label: 'b) Nêu được khó khăn, nỗ lực rèn luyện và sự khích lệ từ gia đình/thầy cô/bạn bè',
        keywords: ['khó khăn', 'kiên trì', 'nỗ lực', 'rèn luyện', 'gia đình', 'thầy cô', 'bạn bè', 'động viên'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Dù gặp khó khăn thiếu thốn, nhân vật vẫn kiên trì luyện tập và nhận được sự động viên từ gia đình, thầy cô, bạn bè.',
      },
      {
        id: 'c3',
        label: 'c) Nêu kết quả và bài học dám ước mơ, nỗ lực không ngừng',
        keywords: ['thành công', 'đạt được', 'bài học', 'ước mơ', 'nỗ lực', 'kiên trì', 'không bỏ cuộc'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Bài học: Dám ước mơ và nỗ lực không ngừng sẽ giúp ta chạm tới điều mình mong muốn.',
      },
    ],
    modelAnswer:
      'a) Em rất ấn tượng với câu chuyện thầy giáo Nguyễn Ngọc Ký: từ nhỏ, thầy có ước mơ cháy bỏng được đi học biết chữ và sau này trở thành thầy giáo, bắt nguồn từ niềm ham học hỏi khi thấy bạn bè cắp sách đến trường.\n' +
      'b) Khó khăn lớn nhất là đôi tay thầy bị liệt từ nhỏ. Thầy đã kiên trì tập viết bằng đôi chân dù nhiều lần chuột rút, đau nhức, và luôn nhận được sự động viên yêu thương từ bố mẹ, thầy cô, bạn bè.\n' +
      'c) Cuối cùng thầy đã đạt được ước mơ trở thành nhà giáo ưu tú đáng kính. Qua câu chuyện, em rút ra bài học: chỉ cần dám ước mơ và kiên trì nỗ lực không ngừng, ta nhất định sẽ vượt qua mọi trở ngại.',
    points: 3,
    hints: {
      step1: 'Chọn một câu chuyện em hiểu rõ nhất (phim “Ước mơ trên cánh đồng rơm” hoặc tấm gương vượt khó như thầy Nguyễn Ngọc Ký).',
      step2: 'Trả lời lần lượt: ước mơ là gì → gặp trở ngại gì và cố gắng ra sao → kết quả và bài học.',
      step3: 'Diễn đạt rõ ràng, giàu cảm xúc khâm phục.',
    },
    rubricGuide: 'Mỗi ý a, b, c trình bày rõ ràng, đúng trọng tâm được 1 điểm (tổng 3 điểm).',
  },

  // =========================================================================
  // PHIẾU 5: QUÊ HƯƠNG TRONG TÔI
  // =========================================================================
  {
    id: 'tv_cd_dh_p5_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_doc_hieu',
    lessonId: 'tv_cd_dh_p5',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    prompt:
      'Đọc đoạn văn tóm tắt “Quê hương” (Văn học và tuổi trẻ, 2007) và trả lời 3 câu hỏi:\n' +
      'a) Thảo yêu những gì nơi quê hương mình và nhớ những kỉ niệm đẹp đẽ nào ở quê?\n' +
      'b) Theo cảm nhận của Thảo, thành phố và vùng quê khác nhau ra sao? Khi ở thành phố, Thảo mong ước điều gì?\n' +
      'c) Ghi lại một câu văn có sử dụng biện pháp so sánh trong đoạn ngữ liệu trên.',
    contextPassage:
      'ĐOẠN VĂN TÓM TẮT “QUÊ HƯƠNG” (Văn học và tuổi trẻ, 2007)\n' +
      'Quê Thảo là vùng nông thôn trù phú. Thảo yêu mái nhà tranh của bà, giàn hoa thiên lí thơm ngát, tiếng võng kẽo kẹt mẹ đưa, lũ trẻ hồn nhiên, hương đồng lúa chín và hương hạt gạo mẹ sàng sảy. Thảo nhớ những buổi sáng đi chăn trâu cùng cái Tí cười rũ rượi, chiều bắt châu chấu, tối ra sân đình xem đom đóm bay như những ngọn đèn nhỏ, còn màn đêm giống như nàng tiên khoác chiếc áo nhung đen thêu nhiều kim tuyến lóng lánh. Khi chuyển về thành phố ồn ã, sôi động chứ không yên tĩnh như ở quê, mỗi tối Thảo thường ngẩng nhìn bầu trời đếm sao và mong đến kì nghỉ hè để lại được về quê.',
    minWords: 30,
    placeholder: 'Trả lời rõ ràng từng ý a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Nêu hình ảnh Thảo yêu và các kỉ niệm ở quê (chăn trâu, bắt châu chấu, xem đom đóm)',
        keywords: ['nhà tranh', 'thiên lí', 'tiếng võng', 'lúa chín', 'chăn trâu', 'châu chấu', 'đom đóm'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Thảo yêu mái nhà tranh của bà, giàn hoa thiên lí, tiếng võng kẽo kẹt, hương lúa chín, hạt gạo mẹ sàng; nhớ kỉ niệm chăn trâu cùng cái Tí, bắt châu chấu, xem đom đóm sân đình.',
      },
      {
        id: 'c2',
        label: 'b) Thành phố ồn ã, sôi động khác vùng quê yên tĩnh; Thảo mong đến kì nghỉ hè để về quê',
        keywords: ['ồn ã', 'sôi động', 'yên tĩnh', 'nghỉ hè', 'về quê'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Thành phố ồn ã, sôi động; vùng quê yên tĩnh, bình dị. Thảo mong đến kì nghỉ hè để lại được về quê.',
      },
      {
        id: 'c3',
        label: 'c) Ghi đúng câu văn có hình ảnh so sánh (đom đóm như ngọn đèn nhỏ / màn đêm như nàng tiên)',
        keywords: ['như những ngọn đèn nhỏ', 'giống như nàng tiên', 'đom đóm', 'màn đêm'],
        minMatches: 2,
        points: 1,
        sampleDetail: '“...tối ra sân đình xem đom đóm bay như những ngọn đèn nhỏ, còn màn đêm giống như nàng tiên khoác chiếc áo nhung đen thêu nhiều kim tuyến lóng lánh.”',
      },
    ],
    modelAnswer:
      'a) Thảo yêu mái nhà tranh của bà, giàn hoa thiên lí thơm ngát, tiếng võng kẽo kẹt mẹ đưa, lũ trẻ hồn nhiên, hương đồng lúa chín và hương hạt gạo mẹ sàng sảy. Thảo nhớ những kỉ niệm đi chăn trâu cùng cái Tí, chiều bắt châu chấu và tối ra sân đình xem đom đóm.\n' +
      'b) Theo Thảo, thành phố thì ồn ã, sôi động còn vùng quê lại yên tĩnh, bình dị. Khi ở thành phố, Thảo luôn mong đến kì nghỉ hè để lại được về quê.\n' +
      'c) Câu văn có sử dụng biện pháp so sánh: “Thảo nhớ những buổi sáng đi chăn trâu cùng cái Tí cười rũ rượi, chiều bắt châu chấu, tối ra sân đình xem đom đóm bay như những ngọn đèn nhỏ, còn màn đêm giống như nàng tiên khoác chiếc áo nhung đen thêu nhiều kim tuyến lóng lánh.”',
    points: 3,
    hints: {
      step1: 'Liệt kê các chi tiết sau cụm “Thảo yêu…” và “Thảo nhớ…” cho ý a).',
      step2: 'Đọc câu cuối của đoạn ngữ liệu để trả lời ý b); tìm từ so sánh “như”, “giống như” cho ý c).',
      step3: 'Trình bày sạch đẹp đủ 3 phần a, b, c.',
    },
    rubricGuide: 'Mỗi ý a, b, c chính xác được 1 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_dh_p5_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_doc_hieu',
    lessonId: 'tv_cd_dh_p5',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Đọc khổ thơ trong bài “Quê hương” (Đỗ Trung Quân) và trả lời 2 câu hỏi cảm thụ:\n' +
      'a) Qua hai hình ảnh “con diều biếc” và “con đò nhỏ”, quê hương hiện lên với vẻ đẹp như thế nào?\n' +
      'b) Điệp ngữ “Quê hương là...” kết hợp với biện pháp so sánh giúp em cảm nhận được tình cảm gì của tác giả đối với quê hương? Vì sao tác giả có tình cảm ấy?',
    contextPassage:
      'KHỔ THƠ “QUÊ HƯƠNG” (Đỗ Trung Quân)\n' +
      '“Quê hương là con diều biếc\n' +
      'Tuổi thơ con thả trên đồng\n' +
      'Quê hương là con đò nhỏ\n' +
      'Êm đềm khua nước ven sông.”',
    minWords: 25,
    placeholder: 'Viết cảm thụ rõ ràng cho ý a) và ý b)...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Cảm nhận vẻ đẹp bình dị, thơ mộng, thanh bình gắn liền với tuổi thơ',
        keywords: ['bình dị', 'thơ mộng', 'thanh bình', 'êm đềm', 'tuổi thơ', 'gần gũi'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Quê hương hiện lên thật bình dị, thơ mộng, thanh bình và gắn liền với những kỉ niệm tuổi thơ trong sáng.',
      },
      {
        id: 'c2',
        label: 'b) Cảm nhận tình cảm yêu mến, trân trọng, gắn bó thiết tha của tác giả',
        keywords: ['yêu mến', 'yêu thương', 'trân trọng', 'gắn bó', 'thiết tha', 'kỉ niệm', 'nuôi dưỡng'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Tác giả dành tình cảm yêu mến, trân trọng và gắn bó sâu nặng với quê hương vì nơi đây lưu giữ bao kỉ niệm êm đềm, nuôi dưỡng tâm hồn từ thuở nhỏ.',
      },
    ],
    modelAnswer:
      'a) Qua hai hình ảnh “con diều biếc” bay lượn trên cánh đồng tuổi thơ và “con đò nhỏ” êm đềm khua nước ven sông, quê hương hiện lên với vẻ đẹp thật bình dị, thanh bình, thơ mộng và gần gũi.\n' +
      'b) Điệp ngữ “Quê hương là...” kết hợp biện pháp so sánh thể hiện tình yêu mến, trân trọng và gắn bó thiết tha của tác giả với quê hương; bởi nơi ấy lưu giữ bao kỉ niệm tuổi thơ trong trẻo và nuôi dưỡng tâm hồn tác giả từ thuở nhỏ.',
    points: 3,
    hints: {
      step1: 'Hình dung khung cảnh cánh đồng thả diều và dòng sông có con đò nhỏ: chúng mang lại cảm giác bình dị, êm đềm, thơ mộng.',
      step2: 'Điệp ngữ “Quê hương là...” nhắc đi nhắc lại như nhịp đập trái tim đầy tự hào, gắn bó sâu nặng.',
      step3: 'Viết lời cảm thụ mượt mà, giàu cảm xúc cho cả 2 ý.',
    },
    rubricGuide: 'Ý a (1,5 điểm) và ý b (1,5 điểm); tổng 3 điểm.',
  },
  {
    id: 'tv_cd_dh_p5_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_doc_hieu',
    lessonId: 'tv_cd_dh_p5',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt:
      'Viết đoạn văn ngắn (khoảng 5–7 câu) giới thiệu một cảnh đẹp bình dị ở quê hương em (hoặc nơi em sinh sống) và bày tỏ tình cảm gắn bó của em với nơi ấy:',
    minWords: 45,
    placeholder: 'Viết đoạn văn 5–7 câu giới thiệu quê hương thân yêu...',
    criteria: [
      {
        id: 'c1',
        label: 'Giới thiệu được quê hương / nơi em sinh sống và cảnh đẹp nổi bật',
        keywords: ['quê hương', 'nơi em', 'cánh đồng', 'dòng sông', 'con đường', 'hàng cây', 'làng quê', 'phố'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Giới thiệu rõ nét đẹp đặc trưng của quê hương hoặc nơi em sinh sống.',
      },
      {
        id: 'c2',
        label: 'Sử dụng từ ngữ gợi tả hoặc hình ảnh so sánh/nhân hoá sinh động',
        keywords: ['như', 'xanh', 'vàng', 'êm đềm', 'rực rỡ', 'mênh mông', 'thơm', 'trong lành'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Có hình ảnh so sánh hoặc từ ngữ gợi tả cảnh vật sinh động.',
      },
      {
        id: 'c3',
        label: 'Bày tỏ tình cảm yêu mến, tự hào, gắn bó chân thành',
        keywords: ['yêu', 'tự hào', 'gắn bó', 'nhớ', 'quý', 'giữ gìn'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Bộc lộ tình cảm yêu quý, tự hào và gắn bó thiết tha với quê hương.',
      },
    ],
    modelAnswer:
      'Quê hương em là một miền quê yên bình nằm nép mình bên dòng sông hiền hoà. Em thích nhất là con đê xanh rì cỏ non chạy dài tít tắp quanh làng. Mỗi buổi chiều hè lộng gió, dòng sông ánh lên màu nắng vàng lấp lánh như một dải lụa mềm mại. Trên triền đê, chúng em thường rủ nhau thả những cánh diều sặc sỡ bay cao giữa bầu trời trong xanh. Hương lúa chín thoang thoảng trong gió quyện với tiếng cười giòn tan làm khung cảnh quê em thêm thơ mộng biết bao. Dù sau này có đi xa đến đâu, em vẫn luôn yêu quý, tự hào và nhớ mãi miền quê thân thương ấy.',
    points: 3,
    hints: {
      step1: 'Câu mở đoạn giới thiệu tên hoặc khung cảnh chung của quê hương/nơi em sống.',
      step2: '3–4 câu thân đoạn tả cảnh đẹp bình dị bằng màu sắc, âm thanh, hương thơm và ít nhất 1 hình ảnh so sánh.',
      step3: 'Câu kết đoạn bày tỏ tình cảm yêu mến, gắn bó của em.',
    },
    rubricGuide: 'Đoạn văn 5–7 câu mạch lạc, có từ gợi tả/so sánh và bộc lộ tình cảm chân thành (3 điểm).',
  },

  // =========================================================================
  // PHIẾU 6: CUỘC SỐNG MẾN YÊU
  // =========================================================================
  {
    id: 'tv_cd_dh_p6_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_doc_hieu',
    lessonId: 'tv_cd_dh_p6',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Đọc tóm tắt văn bản “Cô gà mái Hoa Mơ” (Thân Phương Thu) và trả lời 3 câu hỏi đọc hiểu – cảm thụ:\n' +
      'a) Nhân vật “tôi” đã trông thấy cảnh tượng gì lúc trời đổ mưa sầm sập? Vì sao nhân vật “tôi” lại “không bao giờ quên được” cảnh tượng ấy?\n' +
      'b) Câu văn cuối cùng (“Vậy mà cứ mỗi khi trời mưa, các cô cậu gà to cộ ấy vẫn cứ thích nép sát và cố rúc vào đôi cánh của mẹ Hoa Mơ...”) giúp em hiểu được điều gì đẹp đẽ?\n' +
      'c) Trong câu chuyện trên, chi tiết nào khiến em cảm thấy xúc động nhất? Chi tiết ấy thể hiện điều gì?',
    contextPassage:
      'TÓM TẮT VĂN BẢN “CÔ GÀ MÁI HOA MƠ” (Thân Phương Thu)\n' +
      'Một buổi chiều hè trời bất ngờ đổ mưa sầm sập, nhân vật “tôi” nhìn ra sân thấy cảnh tượng không bao giờ quên: cô gà mái Hoa Mơ đang xoè đôi cánh che cho lũ con. Bầy con chen chúc, có đứa rúc đầu vào bụng mẹ, có đứa chen phần đuôi, vài đứa chân cao hơn mẹ vẫn cố chui vào dưới cánh. Đôi chân nhỏ của cô gà mẹ run rẩy nhưng vẫn trụ vững trên mặt sân ngập nước; từ đám lông bạc phếch xơ xác ló ra mấy đôi mắt gà con tròn xoe lấp lánh như đốm sao. Nhiều tháng trôi qua, khi đàn con đã lớn thành những cậu trống choai, gà cồ oai vệ, vậy mà cứ mỗi khi trời mưa, các cô cậu gà to cộ ấy vẫn cứ thích nép sát và cố rúc vào đôi cánh của mẹ Hoa Mơ.',
    minWords: 30,
    placeholder: 'Trả lời rõ ràng từng ý a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Thấy cô gà mái Hoa Mơ xoè cánh che mưa cho con; không quên vì xúc động trước tình mẫu tử',
        keywords: ['xoè đôi cánh', 'xòe đôi cánh', 'che', 'mưa', 'tình mẫu tử', 'xúc động', 'trụ vững'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Thấy cô gà mái Hoa Mơ xoè đôi cánh che mưa cho bầy con dù chân run rẩy vẫn trụ vững; không quên vì xúc động sâu sắc trước tình mẫu tử thiêng liêng.',
      },
      {
        id: 'c2',
        label: 'b) Thể hiện sự gắn bó không rời, vòng tay mẹ luôn là chốn bình yên nhất',
        keywords: ['gắn bó', 'tình cảm', 'mẹ con', 'bình yên', 'che chở', 'yêu thương'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Câu văn cuối thể hiện sự gắn bó không rời và tình cảm mẹ con sâu nặng: dù đàn con đã khôn lớn, vòng tay mẹ vẫn luôn là chốn bình yên nhất.',
      },
      {
        id: 'c3',
        label: 'c) Chọn chi tiết xúc động nhất và nêu rõ ý nghĩa của chi tiết ấy',
        keywords: ['đôi chân', 'run rẩy', 'trụ vững', 'đôi mắt', 'tròn xoe', 'đôi cánh', 'hi sinh', 'che chở'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Chi tiết đôi chân nhỏ bé run rẩy của mẹ Hoa Mơ vẫn trụ vững trên mặt sân ngập nước che mưa cho con, thể hiện tình yêu thương và sự hi sinh vô bờ của người mẹ.',
      },
    ],
    modelAnswer:
      'a) Lúc trời đổ mưa sầm sập, nhân vật “tôi” trông thấy cô gà mái Hoa Mơ xoè đôi cánh che mưa cho đàn con, đôi chân nhỏ run rẩy nhưng vẫn trụ vững giữa sân ngập nước. Nhân vật “tôi” không bao giờ quên vì vô cùng xúc động trước tình mẫu tử thiêng liêng và sự che chở bền bỉ của gà mẹ.\n' +
      'b) Câu văn cuối giúp em hiểu về tình cảm mẹ con sâu nặng và sự gắn bó không rời: dù đàn con đã khôn lớn, oai vệ thì đôi cánh của mẹ vẫn luôn là nơi ấm áp, bình yên nhất.\n' +
      'c) Chi tiết khiến em xúc động nhất là “đôi chân nhỏ của cô gà mẹ run rẩy nhưng vẫn trụ vững trên mặt sân ngập nước” để che chắn cho đàn con. Chi tiết ấy thể hiện đức hi sinh cao cả và tình yêu thương bao la của người mẹ dành cho con.',
    points: 3,
    hints: {
      step1: 'Chú ý hình ảnh đối lập đầy xúc động: đôi chân mẹ run rẩy, bộ lông xơ xác ↔ đôi mắt gà con tròn xoe lấp lánh bình yên.',
      step2: 'Câu cuối cho thấy trong lòng con cái, mẹ luôn là chỗ dựa ấm áp nhất dù con đã lớn.',
      step3: 'Trình bày đủ 3 ý a, b, c bằng lời văn giàu cảm xúc.',
    },
    rubricGuide: 'Mỗi ý a, b, c trả lời đầy đủ, sâu sắc được 1 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_dh_p6_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_doc_hieu',
    lessonId: 'tv_cd_dh_p6',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Hãy viết một đoạn văn ngắn (4–5 câu) chia sẻ một câu chuyện nhỏ mà em từng trải qua hoặc chứng kiến khiến em thêm yêu cuộc sống:',
    minWords: 35,
    placeholder: 'Kể lại câu chuyện nhỏ giàu cảm xúc khiến em thêm yêu cuộc sống...',
    criteria: [
      {
        id: 'c1',
        label: 'Kể rõ hoàn cảnh và diễn biến câu chuyện nhỏ em trải qua hoặc chứng kiến',
        keywords: ['một lần', 'hôm', 'em', 'thấy', 'giúp', 'chia sẻ', 'mưa', 'bạn', 'mẹ', 'ông', 'bà'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Kể tự nhiên một kỉ niệm đẹp về sự giúp đỡ, lòng nhân ái hoặc khoảnh khắc thiên nhiên tươi đẹp.',
      },
      {
        id: 'c2',
        label: 'Nêu rõ cảm xúc ấm áp, thêm yêu cuộc sống từ câu chuyện ấy',
        keywords: ['yêu cuộc sống', 'ấm áp', 'xúc động', 'hạnh phúc', 'tốt đẹp', 'vui', 'biết ơn'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Nêu cảm xúc ấm áp, niềm tin vào những điều tốt đẹp quanh ta.',
      },
    ],
    modelAnswer:
      'Chiều tuần trước, khi tan học trời bỗng đổ cơn mưa rào rất to mà em lại quên mang áo mưa. Thấy em đứng lúng túng ở cổng trường, bạn Minh lớp bên cạnh đã vui vẻ chạy tới che chung chiếc ô nhỏ và đi bộ đưa em về tận đầu ngõ. Dù một bên vai áo của Minh bị ướt đẫm, bạn vẫn cười rất tươi và bảo không sao đâu. Khoảnh khắc giản dị ấy khiến lòng em ấm áp vô cùng và càng thêm yêu cuộc sống quanh mình vì có thật nhiều tấm lòng nhân hậu.',
    points: 3,
    hints: {
      step1: 'Nhớ lại một việc tử tế nhỏ em từng gặp (được bạn che ô, nhặt giúp đồ, chăm sóc thú cưng hay ngắm bình minh đẹp).',
      step2: 'Kể ngắn gọn trong 3–4 câu về sự việc đã xảy ra.',
      step3: 'Kết bằng 1 câu nói rõ vì sao điều đó khiến em thêm yêu cuộc sống.',
    },
    rubricGuide: 'Đoạn văn 4–5 câu chân thật, mạch lạc và bộc lộ rõ tình yêu cuộc sống (3 điểm).',
  },

  // =========================================================================
  // PHIẾU 7: MẢNH GHÉP YÊU THƯƠNG
  // =========================================================================
  {
    id: 'tv_cd_dh_p7_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_doc_hieu',
    lessonId: 'tv_cd_dh_p7',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Đọc tóm tắt câu chuyện “Cây bưởi mẹ và Bưởi Út” (Trần Hoài Dương) và trả lời 4 câu hỏi:\n' +
      'a) Khó khăn nào đã ập đến với cây bưởi? Điều gì đã khiến cây bưởi mẹ “quyết không chịu gục ngã”?\n' +
      'b) Vì sao Bưởi Út lại quyết định buông mình rời khỏi cành? Sự hi sinh ấy khiến bưởi mẹ có cảm xúc, suy nghĩ ra sao?\n' +
      'c) Sau khi cơn bão qua đi, cảnh tượng trong vườn hiện ra thế nào? Câu văn nào thể hiện niềm tin yêu, hi vọng của cây bưởi mẹ?\n' +
      'd) Chi tiết nào khiến em xúc động nhất? Nêu ít nhất 2 lí do khiến em yêu thích câu chuyện trên.',
    contextPassage:
      'TÓM TẮT TRUYỆN “CÂY BƯỞI MẸ VÀ BƯỞI ÚT” (Trần Hoài Dương)\n' +
      'Cơn mưa bão dữ dội suốt nhiều giờ khiến cây bưởi mẹ mệt rã rời, thân lay lắc răng rắc như sắp gãy. Nhưng nghĩ đến mấy chục đứa con đang đeo trên cành cần được sống để đón đêm Trung Thu, cây bưởi mẹ “quyết không chịu gục ngã”. Khi trận gió xoáy ập tới khiến cây mẹ sắp gãy gập, Bưởi Út thương mẹ oằn lưng gánh nặng nên đã chủ động buông mình rời khỏi cành để cánh tay mẹ nhẹ bớt một phần. Sau cơn bão, cảnh tượng khu vườn xơ xác, nhiều trái bưởi non rụng nằm lăn lóc. Bưởi mẹ lòng tê tái thương con nhưng vẫn tự nhủ: “Những trái bưởi còn lại sẽ chín vàng trên cánh tay của mẹ và sẽ đi khắp ngả mang niềm vui chia đều cho các em nhỏ.”',
    minWords: 40,
    placeholder: 'Trả lời đầy đủ từng ý a), b), c), d)...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Cơn mưa bão dữ dội; mẹ quyết không gục ngã vì nghĩ đến bầy con cần sống đón Trung Thu',
        keywords: ['mưa bão', 'bầy con', 'đứa con', 'trung thu'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Cơn mưa bão dữ dội đe doạ quật ngã cây bưởi; cây mẹ quyết không gục ngã vì nghĩ đến bầy con trên cành cần được sống trọn vẹn đến đêm Trung Thu.',
      },
      {
        id: 'c2',
        label: 'b) Bưởi Út buông mình để giảm sức nặng cho mẹ; mẹ đau xót, tê tái thương con',
        keywords: ['nhẹ bớt', 'sức nặng', 'thương mẹ', 'tê tái', 'đau xót', 'tự hào'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Bưởi Út buông mình rơi xuống để giảm bớt sức nặng cho cánh tay mẹ; bưởi mẹ lòng tê tái thương con nhưng vẫn vững tin vào những trái còn lại.',
      },
      {
        id: 'c3',
        label: 'c) Khu vườn xơ xác, bưởi non rụng lăn lóc; ghi đúng câu thể hiện niềm tin của bưởi mẹ',
        keywords: ['xơ xác', 'lăn lóc', 'chín vàng', 'niềm vui', 'chia đều'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Khu vườn xơ xác, nhiều trái bưởi non rụng lăn lóc. Câu thể hiện niềm tin: “Những trái bưởi còn lại sẽ chín vàng trên cánh tay của mẹ và sẽ đi khắp ngả mang niềm vui chia đều cho các em nhỏ.”',
      },
      {
        id: 'c4',
        label: 'd) Nêu chi tiết xúc động nhất và >=2 lí do yêu thích (tình mẫu tử, đức hi sinh, niềm lạc quan)',
        keywords: ['xúc động', 'tình mẫu tử', 'hi sinh', 'anh em', 'yêu thương', 'bưởi út', 'bưởi mẹ'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Yêu thích vì câu chuyện ca ngợi tình mẫu tử bao la, tình anh em gắn bó và đức hi sinh cao đẹp.',
      },
    ],
    modelAnswer:
      'a) Cơn mưa bão dữ dội suốt nhiều giờ đã ập đến đe doạ quật ngã cây bưởi. Cây bưởi mẹ “quyết không chịu gục ngã” vì nghĩ đến mấy chục đứa con đang đeo trên cành cần được sống để đón đêm Trung Thu.\n' +
      'b) Bưởi Út thương mẹ oằn lưng gánh nặng sắp gãy gập nên đã chủ động buông mình rời khỏi cành để cánh tay mẹ nhẹ bớt một phần. Sự hi sinh ấy khiến bưởi mẹ lòng tê tái đau xót, thương con nhưng cũng rất trân trọng và tự hào.\n' +
      'c) Sau cơn bão, khu vườn trở nên xơ xác, nhiều trái bưởi non rụng nằm lăn lóc. Câu văn thể hiện niềm tin yêu, hi vọng của bưởi mẹ là: “Những trái bưởi còn lại sẽ chín vàng trên cánh tay của mẹ và sẽ đi khắp ngả mang niềm vui chia đều cho các em nhỏ.”\n' +
      'd) Em xúc động nhất trước chi tiết Bưởi Út tự nguyện buông mình để cứu mẹ và các anh chị. Em yêu thích câu chuyện vì nó ca ngợi tình mẫu tử bao la, đức hi sinh cao đẹp và niềm tin lạc quan sau giông bão.',
    points: 4,
    hints: {
      step1: 'Lần theo mạch truyện: trong bão (ý a, b) → sau bão (ý c) → cảm nhận bản thân (ý d).',
      step2: 'Chép chính xác câu nói cuối đoạn trong dấu ngoặc kép cho ý c).',
      step3: 'Ở ý d), nêu rõ ít nhất 2 lí do yêu thích câu chuyện.',
    },
    rubricGuide: 'Mỗi ý a, b, c, d trả lời đầy đủ, sâu sắc được 1 điểm (tổng 4 điểm).',
  },
  {
    id: 'tv_cd_dh_p7_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_doc_hieu',
    lessonId: 'tv_cd_dh_p7',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Đọc chia sẻ về dự án “Nấu ăn cho em” (Đen Vâu) và trả lời:\n' +
      'a) Em nhận được thông điệp ý nghĩa gì từ chia sẻ trên?\n' +
      'b) Hãy kể 1–2 việc làm cụ thể thể hiện lòng yêu thương, sẻ chia của em hoặc bạn bè.',
    contextPassage:
      'CHIA SẺ VỀ DỰ ÁN “NẤU ĂN CHO EM” (Đen Vâu)\n' +
      '“Những việc tốt cũng không có nghĩa là cần làm điều gì vĩ đại... Một cái kẹp tóc cho em gái, một trái banh cho em trai, những con gấu bông, một bữa cơm ngon lành... Ai cũng làm được những điều đó. Và để làm việc tốt thì cũng cần phải học.”',
    minWords: 25,
    placeholder: 'Nêu thông điệp ở ý a) và kể 1–2 việc làm yêu thương ở ý b)...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Thông điệp: làm việc tốt không cần vĩ đại, bắt đầu từ hành động nhỏ bé chân thành và biết học hỏi',
        keywords: ['việc tốt', 'nhỏ bé', 'không cần', 'vĩ đại', 'học', 'chân thành', 'sẻ chia'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Làm việc tốt không cần điều gì quá to tát, chỉ cần bắt đầu từ những hành động nhỏ bé, chân thành hằng ngày và học hỏi từ những tấm gương quanh mình.',
      },
      {
        id: 'c2',
        label: 'b) Kể được 1–2 việc làm thiết thực thể hiện lòng yêu thương của bản thân/bạn bè',
        keywords: ['quyên góp', 'sách vở', 'quần áo', 'giúp đỡ', 'chia sẻ', 'chăm sóc', 'tặng'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Em cùng các bạn quyên góp sách truyện, quần áo ấm gửi tặng bạn nhỏ vùng cao và giúp bạn cùng lớp chép bài khi bạn bị ốm.',
      },
    ],
    modelAnswer:
      'a) Thông điệp ý nghĩa em nhận được là: làm việc tốt không nhất thiết phải làm điều gì quá to tát, vĩ đại mà bắt đầu ngay từ những hành động nhỏ bé, chân thành mỗi ngày; và chúng ta cũng cần học cách yêu thương, sẻ chia đúng cách.\n' +
      'b) Ở trường, em và các bạn đã cùng nhau quyên góp sách vở, truyện tranh và áo ấm gửi tặng các bạn nhỏ vùng cao. Ngoài ra, khi bạn cùng bàn bị ốm nghỉ học, em đã chép bài giúp và sang giảng lại bài cho bạn.',
    points: 3,
    hints: {
      step1: 'Đọc câu mở đầu và câu kết của đoạn chia sẻ để nắm trọn thông điệp.',
      step2: 'Liên hệ những việc tốt vừa sức học sinh lớp 4: quyên góp sách áo, giúp bạn học tập, giúp đỡ bố mẹ, nhường ghế cho người lớn tuổi.',
      step3: 'Trình bày rõ ràng cả 2 ý a và b.',
    },
    rubricGuide: 'Nêu đúng thông điệp (1,5 điểm) và kể 1–2 việc làm cụ thể, ý nghĩa (1,5 điểm).',
  },

  // =========================================================================
  // PHIẾU 8: THANH ÂM ĐẸP ĐẼ
  // =========================================================================
  {
    id: 'tv_cd_dh_p8_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_doc_hieu',
    lessonId: 'tv_cd_dh_p8',
    examIds: [],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    prompt: 'Đọc văn bản “Hãy lắng nghe” (Băng Sơn) và nối 7 âm thanh ở cột trái với đúng đặc điểm miêu tả ở cột phải:',
    contextPassage:
      'VĂN BẢN “HÃY LẮNG NGHE” (Băng Sơn)\n' +
      '“Hãy lắng nghe tiếng gió trên bãi mía. Đó là tiếng xào xạc nhè nhẹ của không gian. Hãy lắng nghe tiếng gió trên trà lúa, đó là tiếng thì thầm của ấm no. Tiếng sóng vỗ vào ghềnh đá cần cù suốt ngày này sang tháng khác. Tiếng mưa rào rào như bước chân người đi vội... Con cuốc gõ vào mùa hè buồn thảm bao nhiêu thì con chim sơn ca hót véo von, lảnh lót, rộn rã bấy nhiêu... Cây cỏ, chim muông, cả tiếng mưa, tiếng nắng... lúc nào cũng thầm thì, lao xao, náo nức, tí tách... Tất cả hoà vào nhau tạo thành cái diệu kì, nâng hồn ta lên, đầy mê thích.”',
    instruction: 'Chọn từng âm thanh ở cột trái rồi nối với đúng đặc điểm miêu tả trong bài ở cột phải.',
    leftColumnTitle: 'Âm thanh trong văn bản',
    rightColumnTitle: 'Đặc điểm miêu tả',
    pairs: [
      { id: 'p1', leftText: '1) Tiếng gió trên bãi mía', rightText: 'xào xạc nhè nhẹ của không gian' },
      { id: 'p2', leftText: '2) Tiếng gió trên trà lúa', rightText: 'thì thầm của ấm no' },
      { id: 'p3', leftText: '3) Tiếng sóng vỗ vào ghềnh đá', rightText: 'cần cù suốt ngày này sang tháng khác' },
      { id: 'p4', leftText: '4) Tiếng mưa', rightText: 'rào rào như bước chân người đi vội' },
      { id: 'p5', leftText: '5) Tiếng con cuốc gõ vào mùa hè', rightText: 'buồn thảm' },
      { id: 'p6', leftText: '6) Tiếng chim sơn ca', rightText: 'véo von, lảnh lót, rộn rã' },
      { id: 'p7', leftText: '7) Tiếng của thiên nhiên', rightText: 'thầm thì, lao xao, náo nức, tí tách' },
    ],
    rightOrder: ['p4', 'p1', 'p6', 'p2', 'p7', 'p3', 'p5'],
    points: 3.5,
    hints: {
      step1: 'Đọc lần lượt từng câu trong văn bản “Hãy lắng nghe” để đối chiếu đúng từng âm thanh.',
      step2: 'Gió bãi mía → xào xạc nhè nhẹ; gió trà lúa → thì thầm của ấm no; sóng vỗ → cần cù; mưa → rào rào như bước chân người đi vội.',
      step3: 'Cuốc kêu → buồn thảm; sơn ca → véo von, lảnh lót, rộn rã; thiên nhiên nói chung → thầm thì, lao xao, náo nức, tí tách.',
    },
    rubricGuide: 'Mỗi cặp nối chính xác được 0,5 điểm (tổng 3,5 điểm).',
  },
  {
    id: 'tv_cd_dh_p8_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_doc_hieu',
    lessonId: 'tv_cd_dh_p8',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Từ văn bản “Hãy lắng nghe” (Băng Sơn), hãy trả lời 2 câu hỏi:\n' +
      'a) Theo tác giả, khi biết lắng nghe thiên nhiên, điều ta nhận được là gì? Tác giả muốn nhắn nhủ người đọc điều gì?\n' +
      'b) Trong các âm thanh trên, em ấn tượng nhất với âm thanh nào? Vì sao?',
    contextPassage:
      'VĂN BẢN “HÃY LẮNG NGHE” (Băng Sơn)\n' +
      '“Hãy lắng nghe tiếng gió trên bãi mía. Đó là tiếng xào xạc nhè nhẹ của không gian. Hãy lắng nghe tiếng gió trên trà lúa, đó là tiếng thì thầm của ấm no. Tiếng sóng vỗ vào ghềnh đá cần cù suốt ngày này sang tháng khác. Tiếng mưa rào rào như bước chân người đi vội... Con cuốc gõ vào mùa hè buồn thảm bao nhiêu thì con chim sơn ca hót véo von, lảnh lót, rộn rã bấy nhiêu... Cây cỏ, chim muông, cả tiếng mưa, tiếng nắng... lúc nào cũng thầm thì, lao xao, náo nức, tí tách... Tất cả hoà vào nhau tạo thành cái diệu kì, nâng hồn ta lên, đầy mê thích.”',
    minWords: 25,
    placeholder: 'Trả lời rõ ràng ý a) và ý b)...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Nhận được điều diệu kì, nâng tâm hồn lên đầy mê thích; nhắn nhủ biết lắng nghe, trân trọng thiên nhiên',
        keywords: ['diệu kì', 'nâng hồn', 'mê thích', 'thư thái', 'lắng nghe', 'trân trọng', 'thiên nhiên'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Khi biết lắng nghe, ta cảm nhận được bản hoà nhạc diệu kì nâng tâm hồn trở nên thư thái, mê thích; tác giả nhắn nhủ hãy biết lắng nghe và trân trọng món quà quý báu của thiên nhiên.',
      },
      {
        id: 'c2',
        label: 'b) Chọn 1 âm thanh ấn tượng nhất và giải thích lí do thuyết phục',
        keywords: ['tiếng', 'ấn tượng', 'thích', 'vì', 'bởi vì'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Em ấn tượng nhất với tiếng gió trên trà lúa vì đó là “tiếng thì thầm của ấm no”, gợi lên hình ảnh mùa màng bội thu và niềm vui của bác nông dân.',
      },
    ],
    modelAnswer:
      'a) Theo tác giả, khi biết lắng nghe thiên nhiên, ta sẽ cảm nhận được sự hoà quyện tạo thành cái diệu kì, nâng tâm hồn ta lên đầy mê thích, thư thái và yêu đời hơn. Tác giả muốn nhắn nhủ mọi người hãy dành thời gian lắng nghe và trân trọng những thanh âm quý giá của thiên nhiên quanh mình.\n' +
      'b) Trong các âm thanh trên, em ấn tượng nhất với tiếng gió trên trà lúa vì tác giả gọi đó là “tiếng thì thầm của ấm no”, nghe thật dịu dàng và gợi lên hình ảnh cánh đồng trĩu hạt, cuộc sống đủ đầy của người nông dân.',
    points: 3,
    hints: {
      step1: 'Đọc câu kết “Tất cả hoà vào nhau tạo thành cái diệu kì, nâng hồn ta lên, đầy mê thích” để trả lời ý a).',
      step2: 'Chọn âm thanh em yêu thích nhất trong 7 âm thanh và nói rõ cảm giác âm thanh đó mang lại cho em.',
      step3: 'Viết lời giải thích tự nhiên, sâu sắc cho cả 2 ý.',
    },
    rubricGuide: 'Ý a (1,5 điểm) và ý b (1,5 điểm); tổng 3 điểm.',
  },
  {
    id: 'tv_cd_dh_p8_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_doc_hieu',
    lessonId: 'tv_cd_dh_p8',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt:
      'Đọc khổ thơ “Tiếng chim buổi sáng” (Định Hải) và thực hiện 2 yêu cầu cảm thụ:\n' +
      'a) Ghi lại các từ ngữ nhân hoá được dùng cho tiếng chim và nêu cảm nhận của em về tiếng chim buổi sáng qua những từ ngữ ấy.\n' +
      'b) Viết đoạn văn ngắn (4–5 câu) miêu tả sức lay động kì diệu của tiếng chim buổi sớm (tới Mặt trời, Nắng, Cây cối, Hoa, Ong bướm).',
    contextPassage:
      'KHỔ THƠ “TIẾNG CHIM BUỔI SÁNG” (Định Hải)\n' +
      '“Tiếng chim lay động lá cành\n' +
      'Tiếng chim đánh thức chồi xanh dậy cùng\n' +
      'Tiếng chim vỗ cánh bầy ong\n' +
      'Tiếng chim tha nắng rải đồng vàng thơm...”',
    minWords: 40,
    placeholder: 'Phân tích từ ngữ nhân hoá ở ý a) và viết đoạn văn 4–5 câu ở ý b)...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Tìm đúng từ ngữ nhân hoá (lay động, đánh thức, dậy, vỗ, tha, rải) và nêu cảm nhận',
        keywords: ['lay động', 'đánh thức', 'dậy', 'vỗ', 'tha', 'rải', 'sống động', 'sức sống'],
        minMatches: 4,
        points: 1.5,
        sampleDetail: 'Các từ ngữ nhân hoá: lay động, đánh thức, dậy, vỗ (cánh), tha, rải — khiến tiếng chim trở nên sống động, có tâm hồn như người bạn đánh thức thiên nhiên bừng tỉnh.',
      },
      {
        id: 'c2',
        label: 'b) Đoạn văn 4–5 câu tả sức lay động kì diệu của tiếng chim tới thiên nhiên buổi sớm',
        keywords: ['tiếng chim', 'mặt trời', 'nắng', 'cây', 'hoa', 'ong', 'bướm'],
        minMatches: 3,
        points: 1.5,
        sampleDetail: 'Đoạn văn 4–5 câu tả tiếng chim thánh thót gọi mặt trời vén mây, nắng nhuộm vàng đồng cỏ, cây cối vươn mình, hoa bừng nở và ong bướm dập dìu.',
      },
    ],
    modelAnswer:
      'a) Các từ ngữ nhân hoá trong khổ thơ: lay động, đánh thức, dậy, vỗ (cánh), tha, rải. Kết hợp cùng điệp ngữ “Tiếng chim”, biện pháp nhân hoá khiến tiếng chim buổi sáng hiện lên vô cùng sống động, gần gũi như người bạn thân thiết đánh thức cả thiên nhiên bừng tỉnh tràn đầy sức sống.\n' +
      'b) Sáng sớm, tiếng chim thánh thót cất lên như một bản nhạc diệu kì đánh thức cả đất trời. Nghe tiếng chim gọi, ông mặt trời khẽ vén màn mây thức dậy, thả những tia nắng ấm áp nhuộm vàng đồng cỏ. Hàng cây xanh vươn mình đón gió mai, những nụ hoa rực rỡ bừng nở khoe sắc. Đàn ong bướm cũng dập dìu vỗ cánh bay lượn khắp khu vườn, mở ra một ngày mới tràn ngập niềm vui.',
    points: 3,
    hints: {
      step1: 'Liệt kê đủ 6 động từ nhân hoá: lay động, đánh thức, dậy, vỗ, tha, rải.',
      step2: 'Nêu tác dụng: làm tiếng chim như có hành động, tình cảm của con người, mang lại sức sống cho buổi sáng.',
      step3: 'Viết đoạn 4–5 câu tả lần lượt: tiếng chim → mặt trời, nắng → cây cối, hoa, ong bướm.',
    },
    rubricGuide: 'Ý a phân tích đúng từ nhân hoá và cảm thụ hay (1,5 điểm); ý b đoạn 4–5 câu sinh động (1,5 điểm).',
  },
];
