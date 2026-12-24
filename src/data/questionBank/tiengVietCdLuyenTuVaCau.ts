import { Question } from '../../types/curriculum';

/**
 * CHUYÊN ĐỀ: LUYỆN TỪ VÀ CÂU – TIẾNG VIỆT LỚP 4 (10 PHIẾU)
 * Đồng bộ hoàn toàn các dạng bài tương tác trực tiếp của môn Tiếng Việt:
 * - Kéo thả phân loại, Đúng/Sai từng ý, Nối cặp
 * - Chạm tách CN / VN / TN & câu đảo ngữ
 * - Bấm chọn gạch chân Trạng ngữ trực tiếp
 * - Điền dấu câu & điền từ trực tiếp ngay trong đoạn văn
 */
export const TIENG_VIET_CD_LTVC_QUESTIONS: Question[] = [
  // =========================================================================
  // PHIẾU 1: DANH TỪ
  // =========================================================================
  {
    id: 'tv_cd_ltvc_p1_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p1',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'co_ban',
    prompt: 'Đọc đoạn văn về Bạch Thái Bưởi rồi phân loại 13 danh từ nổi bật vào 2 nhóm: Danh từ chung và Danh từ riêng:',
    contextPassage:
      'ĐOẠN VĂN VỀ BẠCH THÁI BƯỞI\n' +
      '“Năm đó, Bạch Thái Bưởi mở công ty vận tải đường thuỷ vào lúc những con tàu của người Hoa đã độc chiếm các đường sông miền Bắc. Không quản nắng mưa, ông cho người đến các bến tàu diễn thuyết. Trên mỗi chiếc tàu, ông dán dòng chữ “Người ta thì đi tàu ta” và treo một cái ống để khách nào đồng tình với ông tiếp sức cho chủ tàu. Khi bổ ống, tiền đồng rất nhiều, tiền hào, tiền xu thì vô kể. Nhiều chủ tàu người Hoa, người Pháp phải bán lại tàu cho ông.”',
    instruction: 'Kéo thả hoặc chạm từng danh từ để xếp vào đúng nhóm Danh từ chung hoặc Danh từ riêng.',
    items: [
      { id: 'i1', label: 'năm (đó)' },
      { id: 'i2', label: 'Bạch Thái Bưởi' },
      { id: 'i3', label: 'Hoa' },
      { id: 'i4', label: 'đường sông' },
      { id: 'i5', label: 'Bắc' },
      { id: 'i6', label: 'nắng mưa' },
      { id: 'i7', label: 'tàu' },
      { id: 'i8', label: 'ống' },
      { id: 'i9', label: 'khách' },
      { id: 'i10', label: 'tiền đồng' },
      { id: 'i11', label: 'tiền hào' },
      { id: 'i12', label: 'tiền xu' },
      { id: 'i13', label: 'Pháp' },
    ],
    zones: [
      {
        id: 'z_chung',
        label: 'Danh từ chung',
        description: 'Gọi tên một loại sự vật nói chung',
        acceptedItemIds: ['i1', 'i4', 'i6', 'i7', 'i8', 'i9', 'i10', 'i11', 'i12'],
        pointsPerItem: 0.25,
      },
      {
        id: 'z_rieng',
        label: 'Danh từ riêng',
        description: 'Gọi tên một sự vật cụ thể, riêng biệt (viết hoa)',
        acceptedItemIds: ['i2', 'i3', 'i5', 'i13'],
        pointsPerItem: 0.25,
      },
    ],
    points: 3.25,
    hints: {
      step1: 'Danh từ riêng gọi tên riêng người, dân tộc, vùng miền, quốc gia và luôn viết hoa chữ cái đầu mỗi tiếng.',
      step2: '“Năm đó” viết hoa chỉ vì đứng đầu câu nên “năm” vẫn là danh từ chung chỉ thời gian.',
      step3: 'Danh từ riêng: Bạch Thái Bưởi, Hoa, Bắc, Pháp. 9 từ còn lại là Danh từ chung.',
    },
    rubricGuide: 'Mỗi danh từ xếp đúng nhóm được 0,25 điểm (tổng 3,25 điểm).',
  },
  {
    id: 'tv_cd_ltvc_p1_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p1',
    examIds: [],
    type: 'multi_part_choice',
    difficulty: 'van_dung',
    prompt: 'Xác định từ đặt trong ngoặc kép ở mỗi câu sau có phải là Danh từ hay không:',
    trueLabel: 'Là Danh từ',
    falseLabel: 'Không phải Danh từ',
    statements: [
      {
        id: 'st1',
        label: 'a)',
        text: 'Cậu sắp xếp bên trái, bên phải “cân” rồi đấy.',
        isTrue: false,
        points: 0.6,
        explanation: '“cân” ở đây chỉ đặc điểm cân đối, cân bằng → là Tính từ.',
      },
      {
        id: 'st2',
        label: 'b)',
        text: 'Cô ấy đang “cân” thịt cho khách.',
        isTrue: false,
        points: 0.6,
        explanation: '“cân” đứng sau từ “đang”, chỉ hoạt động đo khối lượng → là Động từ.',
      },
      {
        id: 'st3',
        label: 'c)',
        text: 'Mẹ tôi mới mua một chiếc “cân” mới.',
        isTrue: true,
        points: 0.6,
        explanation: '“cân” đứng sau từ chỉ số lượng và đơn vị “một chiếc”, gọi tên đồ vật → là Danh từ.',
      },
      {
        id: 'st4',
        label: 'd)',
        text: 'Chị Lan đang “ước mơ” về một tương lai tươi sáng.',
        isTrue: false,
        points: 0.6,
        explanation: '“ước mơ” đứng sau từ “đang”, chỉ hoạt động/trạng thái mong muốn → là Động từ.',
      },
      {
        id: 'st5',
        label: 'e)',
        text: 'Đó là một “ước mơ” vô cùng cao cả.',
        isTrue: true,
        points: 0.6,
        explanation: '“ước mơ” đứng sau từ chỉ số lượng “một”, chỉ khái niệm → là Danh từ.',
      },
    ],
    points: 3,
    hints: {
      step1: 'Mẹo nhận biết: Danh từ thường đứng sau từ chỉ số lượng/đơn vị (một, một chiếc…); Động từ thường đứng sau “đang, đã, sẽ”.',
      step2: 'Câu c) có “một chiếc cân”, câu e) có “một ước mơ” → cả hai đều là Danh từ.',
      step3: 'Đáp án: c) và e) Là Danh từ; a) Tính từ, b) và d) Động từ → Không phải Danh từ.',
    },
    rubricGuide: 'Mỗi ý xác định đúng được 0,6 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_ltvc_p1_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p1',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: 'Xác định các danh từ riêng chưa viết hoa đúng trong bài ca dao dưới đây rồi viết lại toàn bộ các danh từ riêng đó cho đúng quy tắc viết hoa:',
    contextPassage:
      'BÀI CA DAO CẦN SỬA LỖI VIẾT HOA\n' +
      '“đồng đăng có phố kỳ lừa,\n' +
      'Có nàng tô thị, có chùa tam thanh.\n' +
      'Ai lên xứ lạng cùng anh,\n' +
      'Bõ công bác mẹ sinh thành ra em.\n' +
      'Tay cầm bầu rượu, nắm nem,\n' +
      'Mải vui quên hết lời em dặn dò.\n' +
      'Gánh vàng đi đổ sông ngô,\n' +
      'Đêm nằm mơ tưởng như mò sông thương.”',
    minWords: 12,
    placeholder: 'Liệt kê các danh từ riêng viết sai và sửa lại đúng quy tắc viết hoa...',
    criteria: [
      {
        id: 'c1',
        label: 'Sửa đúng Đồng Đăng, Kỳ Lừa, Tô Thị, Tam Thanh',
        keywords: ['đồng đăng', 'kỳ lừa', 'tô thị', 'tam thanh'],
        minMatches: 4,
        points: 1.5,
        sampleDetail: 'Đồng Đăng, Kỳ Lừa, Tô Thị, Tam Thanh.',
      },
      {
        id: 'c2',
        label: 'Sửa đúng Xứ Lạng (hoặc xứ Lạng), Sông Ngô (hoặc sông Ngô), Sông Thương (hoặc sông Thương)',
        keywords: ['lạng', 'ngô', 'thương'],
        minMatches: 3,
        points: 1.5,
        sampleDetail: 'Xứ Lạng (hoặc xứ Lạng), Sông Ngô (hoặc sông Ngô), Sông Thương (hoặc sông Thương).',
      },
    ],
    modelAnswer:
      'Các danh từ riêng viết sai và sửa lại đúng quy tắc viết hoa:\n' +
      '1. đồng đăng → Đồng Đăng\n' +
      '2. kỳ lừa → Kỳ Lừa\n' +
      '3. tô thị → Tô Thị\n' +
      '4. tam thanh → Tam Thanh\n' +
      '5. xứ lạng → Xứ Lạng (hoặc xứ Lạng)\n' +
      '6. sông ngô → sông Ngô (hoặc Sông Ngô)\n' +
      '7. sông thương → sông Thương (hoặc Sông Thương)',
    points: 3,
    hints: {
      step1: 'Tìm tất cả tên địa danh, tên nhân vật và tên sông xuất hiện trong 8 dòng ca dao.',
      step2: 'Viết hoa chữ cái đầu của tất cả các tiếng tạo thành tên riêng Việt Nam: Đồng Đăng, Kỳ Lừa, Tô Thị, Tam Thanh, Lạng, Ngô, Thương.',
      step3: 'Ghi rõ đủ 7 danh từ riêng đã sửa đúng chính tả viết hoa.',
    },
    rubricGuide: 'Tìm và sửa viết hoa đúng cả 7 danh từ riêng (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_ltvc_p1_b4',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p1',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt: 'Viết đoạn văn ngắn (5–6 câu) trình bày lí do em yêu thích một bộ phim, trong đó có sử dụng danh từ chung và ít nhất 2 danh từ riêng (nêu rõ 2 danh từ riêng đó ở cuối bài):',
    minWords: 45,
    placeholder: 'Viết đoạn văn 5–6 câu về bộ phim em yêu thích...',
    criteria: [
      {
        id: 'c1',
        label: 'Giới thiệu tên bộ phim và nêu lí do yêu thích rõ ràng',
        keywords: ['phim', 'thích', 'nhân vật', 'ý nghĩa', 'hấp dẫn', 'bài học'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Giới thiệu bộ phim yêu thích và nêu rõ lí do (cốt truyện hấp dẫn, nhân vật dũng cảm, thông điệp nhân văn).',
      },
      {
        id: 'c2',
        label: 'Sử dụng đúng danh từ chung và chỉ rõ ít nhất 2 danh từ riêng viết hoa chuẩn',
        keywords: ['danh từ riêng', 'tên', 'đạo diễn', 'nhân vật'],
        minMatches: 1,
        points: 1.5,
        sampleDetail: 'Dùng đúng và liệt kê rõ 2 danh từ riêng (tên phim, tên nhân vật hoặc tên đất nước/đạo diễn).',
      },
    ],
    modelAnswer:
      'Bộ phim hoạt hình em yêu thích nhất là “Đi tìm Nê-mô”. Bộ phim kể về hành trình dũng cảm vượt đại dương mênh mông của cá bố Mác-lin để tìm lại cậu con trai bé bỏng Nê-mô bị bắt lạc tận thành phố Xít-ni. Em rất thích bộ phim này vì hình ảnh thế giới dưới biển vô cùng rực rỡ, sinh động và hài hước. Nhân vật cô cá Đô-ri tuy hay quên nhưng lại vô cùng tốt bụng, sẵn sàng giúp đỡ bạn bè lúc khó khăn. Qua bộ phim, em thêm trân trọng tình yêu thương vô bờ bến của cha mẹ và giá trị của tình bạn chân thành.\n' +
      '• Danh từ riêng trong đoạn: Nê-mô, Mác-lin, Xít-ni, Đô-ri.',
    points: 3,
    hints: {
      step1: 'Chọn một bộ phim hoạt hình hoặc phim thiếu nhi em nhớ rõ tên nhân vật.',
      step2: 'Viết 5–6 câu giới thiệu nội dung ngắn gọn, nhân vật ấn tượng và lí do em thích bộ phim.',
      step3: 'Ghi rõ ở cuối đoạn ít nhất 2 danh từ riêng (viết hoa đúng quy tắc).',
    },
    rubricGuide: 'Đoạn văn 5–6 câu mạch lạc, nêu rõ lí do thích phim và dùng đúng >=2 danh từ riêng (3 điểm).',
  },

  // =========================================================================
  // PHIẾU 2: ĐỘNG TỪ
  // =========================================================================
  {
    id: 'tv_cd_ltvc_p2_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p2',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: 'Đọc đoạn văn trích “Chuyện con mèo dạy hải âu bay” (Luis Sepúlveda) rồi tìm và ghi lại các động từ được sử dụng trong đoạn văn:',
    contextPassage:
      'ĐOẠN TRÍCH “CHUYỆN CON MÈO DẠY HẢI ÂU BAY” (Luis Sepúlveda)\n' +
      '“Con mèo mun béo mập hít một hơi sâu, khoan khoái. Trong suốt bốn tuần lễ, nó đàng hoàng là chúa tể, là chủ nhân của cả căn hộ. Một người bạn của nhà chủ mỗi ngày sẽ tới mở một hộp đồ ăn mèo và dọn dẹp cái thùng vệ sinh của Zorba. Có tới những bốn tuần để nằm ườn trên ghế bành, trên giường hay vọt ra ban công, leo lên mái nhà lợp ngói, nhảy vù từ đó sang mấy cành cây dẻ già, rồi trượt theo thân cây xuống sân trong, nơi nó vẫn khoái tụ tập cùng đám mèo hàng xóm.”',
    minWords: 12,
    placeholder: 'Liệt kê các động từ có trong đoạn văn...',
    criteria: [
      {
        id: 'c1',
        label: 'Tìm được nhóm động từ đầu đoạn (hít, là, tới, mở, dọn dẹp)',
        keywords: ['hít', 'là', 'tới', 'mở', 'dọn dẹp'],
        minMatches: 3,
        points: 1.5,
        sampleDetail: 'hít, là, tới, mở, dọn dẹp.',
      },
      {
        id: 'c2',
        label: 'Tìm được nhóm động từ cuối đoạn (nằm ườn, vọt, leo, lợp, nhảy vù, trượt, tụ tập)',
        keywords: ['nằm ườn', 'vọt', 'leo', 'lợp', 'nhảy vù', 'nhảy', 'trượt', 'tụ tập'],
        minMatches: 4,
        points: 1.5,
        sampleDetail: 'nằm ườn, vọt, leo, lợp, nhảy vù, trượt, tụ tập.',
      },
    ],
    modelAnswer:
      'Các động từ được sử dụng trong đoạn văn là: hít, là, tới, mở, dọn dẹp, nằm ườn, vọt, leo, lợp, nhảy vù, trượt, tụ tập.',
    points: 3,
    hints: {
      step1: 'Đọc từng câu và hỏi: con mèo mun hoặc người bạn của nhà chủ đã làm gì, ở trạng thái nào?',
      step2: 'Đừng bỏ sót động từ “là”, “lợp” (lợp ngói) và chuỗi hành động của Zorba: nằm ườn, vọt, leo, nhảy vù, trượt, tụ tập.',
      step3: 'Đáp án đầy đủ: hít, là, tới, mở, dọn dẹp, nằm ườn, vọt, leo, lợp, nhảy vù, trượt, tụ tập.',
    },
    rubricGuide: 'Tìm đúng đầy đủ các động từ trong đoạn văn (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_ltvc_p2_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p2',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'co_ban',
    prompt: 'Xếp 14 động từ sau vào đúng 2 nhóm: Động từ chỉ hoạt động và Động từ chỉ trạng thái:',
    instruction: 'Kéo thả hoặc chạm vào từng từ để phân loại vào đúng nhóm.',
    items: [
      { id: 'i1', label: 'học tập' },
      { id: 'i2', label: 'suy nghĩ' },
      { id: 'i3', label: 'lau dọn' },
      { id: 'i4', label: 'ngủ' },
      { id: 'i5', label: 'sửa chữa' },
      { id: 'i6', label: 'quan sát' },
      { id: 'i7', label: 'buồn bã' },
      { id: 'i8', label: 'tức giận' },
      { id: 'i9', label: 'lục lọi' },
      { id: 'i10', label: 'chải chuốt' },
      { id: 'i11', label: 'đi đứng' },
      { id: 'i12', label: 'ăn uống' },
      { id: 'i13', label: 'yêu thương' },
      { id: 'i14', label: 'suy ngẫm' },
    ],
    zones: [
      {
        id: 'z_hd',
        label: 'Động từ chỉ hoạt động',
        description: 'Hoạt động có sự vận động, tác động bên ngoài',
        acceptedItemIds: ['i1', 'i3', 'i5', 'i6', 'i9', 'i10', 'i11', 'i12'],
        pointsPerItem: 0.25,
      },
      {
        id: 'z_tt',
        label: 'Động từ chỉ trạng thái',
        description: 'Trạng thái tâm lí, tình cảm, suy tư, nghỉ ngơi bên trong',
        acceptedItemIds: ['i2', 'i4', 'i7', 'i8', 'i13', 'i14'],
        pointsPerItem: 0.25,
      },
    ],
    points: 3.5,
    hints: {
      step1: 'Động từ chỉ hoạt động thường thể hiện động tác nhìn thấy được (lau dọn, sửa chữa, đi đứng, ăn uống...).',
      step2: 'Động từ chỉ trạng thái diễn tả tâm trạng, tình cảm, tư duy hoặc trạng thái cơ thể (suy nghĩ, ngủ, buồn bã, tức giận, yêu thương, suy ngẫm).',
      step3: 'Hoạt động: học tập, lau dọn, sửa chữa, quan sát, lục lọi, chải chuốt, đi đứng, ăn uống | Trạng thái: suy nghĩ, ngủ, buồn bã, tức giận, yêu thương, suy ngẫm.',
    },
    rubricGuide: 'Mỗi từ xếp đúng nhóm được 0,25 điểm (tổng 3,5 điểm).',
  },
  {
    id: 'tv_cd_ltvc_p2_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p2',
    examIds: [],
    type: 'multi_part_choice',
    difficulty: 'van_dung',
    prompt: 'Đọc 4 câu văn sau và cho biết từng nhận định về vị trí của Động từ là Đúng hay Sai:',
    contextPassage:
      '4 CÂU VĂN PHÂN BIỆT ĐỘNG TỪ VÀ DANH TỪ\n' +
      'a) Những phù thuỷ xứ Oz đang bàn về cách tiêu diệt lũ chuột bên chiếc bàn gỗ cũ kĩ.\n' +
      'b) Anh nông dân đã dùng chiếc cuốc mà cha tặng để cuốc từng tấc đất trên cánh đồng.\n' +
      'c) Anh gấu và chị thỏ đang tranh giành bức tranh vẽ khung cảnh bình minh.\n' +
      'd) Trong vườn đào thơ mộng, một vài chàng trai trẻ tuổi đang hì hục đào đất.',
    trueLabel: 'Đúng',
    falseLabel: 'Sai',
    statements: [
      {
        id: 'st1',
        label: 'a)',
        text: 'Trong câu a), từ “bàn” thứ nhất (sau “đang”) là động từ; từ “bàn” thứ hai là danh từ.',
        isTrue: true,
        points: 0.75,
        explanation: 'Đúng: “đang bàn” là động từ chỉ hoạt động bàn bạc; “chiếc bàn” là danh từ chỉ đồ vật.',
      },
      {
        id: 'st2',
        label: 'b)',
        text: 'Trong câu b), từ “cuốc” thứ nhất là động từ; từ “cuốc” thứ hai là danh từ.',
        isTrue: false,
        points: 0.75,
        explanation: 'Sai: “chiếc cuốc” (thứ nhất) là danh từ; “để cuốc” (thứ hai) mới là động từ.',
      },
      {
        id: 'st3',
        label: 'c)',
        text: 'Trong câu c), từ “tranh” thứ nhất (sau “đang”) là động từ; từ “tranh” thứ hai là danh từ.',
        isTrue: true,
        points: 0.75,
        explanation: 'Đúng: “đang tranh giành” là động từ; “bức tranh” là danh từ.',
      },
      {
        id: 'st4',
        label: 'd)',
        text: 'Trong câu d), từ “đào” thứ hai (đào đất) là động từ; từ “đào” thứ nhất (vườn đào) là danh từ.',
        isTrue: true,
        points: 0.75,
        explanation: 'Đúng: “vườn đào” chỉ loài cây (danh từ); “đang hì hục đào đất” là động từ.',
      },
    ],
    points: 3,
    hints: {
      step1: 'Kiểm tra từ đứng liền trước: sau “chiếc, bức, vườn” là Danh từ; sau “đang, để” là Động từ.',
      step2: 'Riêng câu b), “chiếc cuốc” (thứ nhất) là danh từ, “để cuốc” (thứ hai) mới là động từ nên nhận định b) Sai.',
      step3: 'Đáp án: a) Đúng; b) Sai; c) Đúng; d) Đúng.',
    },
    rubricGuide: 'Mỗi nhận định chọn đúng được 0,75 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_ltvc_p2_b4',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p2',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt:
      'Thực hành đặt câu và viết đoạn văn vận dụng Động từ:\n' +
      'a) Cho hai từ: đá, đạp. Hãy đặt 1 câu trong đó “đá”, “đạp” là danh từ và 1 câu trong đó “đá”, “đạp” là động từ.\n' +
      'b) Cho các từ: mở, treo, buộc. Hãy đặt câu với mỗi từ đóng vai trò là động từ chỉ trạng thái (Ví dụ: Cổng đã mở.).\n' +
      'c) Viết đoạn văn ngắn (5–6 câu) kể về một kỉ niệm ấn tượng nhất, dùng ít nhất 5 động từ chỉ hoạt động và 5 động từ chỉ trạng thái.',
    minWords: 55,
    placeholder: 'Trình bày rõ ràng theo từng ý a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Đặt đủ 2 câu phân biệt đúng “đá, đạp” làm danh từ và động từ',
        keywords: ['đá', 'đạp'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Trên bàn đá có cái bàn đạp xe (DT). Bé đang đá bóng và đạp xe ngoài sân (ĐT).',
      },
      {
        id: 'c2',
        label: 'b) Đặt đủ 3 câu với “mở, treo, buộc” làm động từ chỉ trạng thái',
        keywords: ['mở', 'treo', 'buộc'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Cửa sổ đã mở. Bức tranh đang treo trên tường. Sợi dây đã buộc chặt.',
      },
      {
        id: 'c3',
        label: 'c) Đoạn văn 5–6 câu kể kỉ niệm giàu động từ hoạt động và trạng thái',
        keywords: ['chạy', 'đi', 'nhìn', 'vui', 'nhớ', 'yêu', 'hồi hộp', 'ngạc nhiên', 'cười', 'học'],
        minMatches: 3,
        points: 1.5,
        sampleDetail: 'Đoạn văn kể kỉ niệm mạch lạc, có đủ 5 động từ chỉ hoạt động và 5 động từ chỉ trạng thái.',
      },
    ],
    modelAnswer:
      'a) - Danh từ: Trên chiếc bàn đá ngoài vườn có đặt một cái bàn đạp xe đạp mới.\n' +
      '- Động từ: Buổi chiều, các bạn nhỏ vui vẻ đá bóng và đạp xe trên sân làng.\n' +
      'b) - Cửa sổ phòng em đã mở rộng đón gió mát.\n' +
      '- Bức tranh phong cảnh đang treo ngay ngắn trên tường.\n' +
      '- Sợi dây diều đã buộc thật chặt vào cọc tre.\n' +
      'c) Kỉ niệm em nhớ mãi là lần đầu tiên được bố dạy tập đi xe đạp. Hôm ấy, em vừa hồi hộp vừa lo lắng khi ngồi lên yên xe. Bố nhẹ nhàng giữ yên sau, khích lệ em đạp đều hai chân và nhìn thẳng phía trước. Khi bố buông tay ra, chiếc xe bỗng lướt đi bon bon khiến em vô cùng ngạc nhiên và mừng rỡ. Em thích thú reo lên rồi cảm ơn bố rối rít. Kỉ niệm ấy khiến em luôn trân trọng và yêu thương bố nhiều hơn.',
    points: 3.5,
    hints: {
      step1: 'Ý a): bàn đá, bàn đạp là danh từ; đá bóng, đạp xe là động từ.',
      step2: 'Ý b): đưa đồ vật lên làm chủ ngữ để mở, treo, buộc chỉ trạng thái tồn tại (Cửa sổ đã mở; Tranh đang treo; Dây đã buộc chặt).',
      step3: 'Ý c): kết hợp động từ hành động (ngồi, đạp, giữ, lướt, reo) với động từ trạng thái (nhớ, hồi hộp, lo lắng, ngạc nhiên, yêu thương).',
    },
    rubricGuide: 'Ý a (1 điểm), ý b (1 điểm), ý c (1,5 điểm); tổng 3,5 điểm.',
  },

  // =========================================================================
  // PHIẾU 3: TÍNH TỪ
  // =========================================================================
  {
    id: 'tv_cd_ltvc_p3_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p3',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'van_dung',
    prompt: 'Đọc đoạn trích “Dế Mèn phiêu lưu kí” (Tô Hoài) và xếp 12 từ ngữ nổi bật vào đúng 3 nhóm: Danh từ, Động từ, Tính từ:',
    contextPassage:
      'ĐOẠN TRÍCH “DẾ MÈN PHIÊU LƯU KÍ” (Tô Hoài)\n' +
      '“Mấy hôm nọ, trời mưa lớn, trên những hồ ao quanh bãi trước mặt, nước dâng trắng mênh mông. Nước đầy và nước mới thì cua cá cũng tấp nập xuôi ngược, thế là bao nhiêu cò, sếu, vạc ở các bãi sông xơ xác tận đâu cũng bay cả về vùng nước mới để kiếm mồi. Suốt ngày, họ cãi cọ om bốn góc đầm, có khi chỉ vì tranh một mồi tép, có những anh cò vêu vao ngày ngày bì bõm lội bùn tím cả chân mà vẫn hếch mỏ.”',
    instruction: 'Kéo thả hoặc chạm vào từng từ ngữ để xếp vào đúng nhóm Danh từ, Động từ hoặc Tính từ.',
    items: [
      { id: 'i1', label: 'hồ ao' },
      { id: 'i2', label: 'nước' },
      { id: 'i3', label: 'mưa lớn' },
      { id: 'i4', label: 'bay' },
      { id: 'i5', label: 'cãi cọ' },
      { id: 'i6', label: 'tranh' },
      { id: 'i7', label: 'mênh mông' },
      { id: 'i8', label: 'đầy' },
      { id: 'i9', label: 'mới' },
      { id: 'i10', label: 'tấp nập' },
      { id: 'i11', label: 'xơ xác' },
      { id: 'i12', label: 'vêu vao' },
    ],
    zones: [
      {
        id: 'z_dt',
        label: 'Danh từ',
        acceptedItemIds: ['i1', 'i2'],
        pointsPerItem: 0.25,
      },
      {
        id: 'z_dongt',
        label: 'Động từ',
        acceptedItemIds: ['i3', 'i4', 'i5', 'i6'],
        pointsPerItem: 0.25,
      },
      {
        id: 'z_tt',
        label: 'Tính từ',
        acceptedItemIds: ['i7', 'i8', 'i9', 'i10', 'i11', 'i12'],
        pointsPerItem: 0.25,
      },
    ],
    points: 3,
    hints: {
      step1: 'Danh từ chỉ sự vật: hồ ao, nước.',
      step2: 'Động từ chỉ hiện tượng/hoạt động: mưa lớn (trời mưa lớn), bay, cãi cọ, tranh.',
      step3: 'Tính từ chỉ đặc điểm, tính chất: mênh mông, đầy, mới, tấp nập, xơ xác, vêu vao (gầy gò, hốc hác).',
    },
    rubricGuide: 'Mỗi từ xếp đúng nhóm được 0,25 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_ltvc_p3_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p3',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    prompt:
      'Mở rộng vốn Tính từ và đặt câu:\n' +
      'a) Tìm ít nhất 3 tính từ cho mỗi nhóm: Hình dáng; Âm thanh; Thời tiết.\n' +
      'b) Tạo 4 tính từ mới chứa mỗi tiếng cho sẵn: nhỏ; xanh; xa.\n' +
      'c) Đặt 2 câu với 2 tính từ em vừa tạo được ở mục b).',
    minWords: 28,
    placeholder: 'Trình bày rõ ràng theo từng ý a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Tìm đủ tính từ cho 3 nhóm Hình dáng, Âm thanh, Thời tiết',
        keywords: ['cao', 'mảnh', 'mũm mĩm', 'tròn', 'thánh thót', 'rì rào', 'ồn ào', 'oi bức', 'se lạnh', 'trong lành', 'ấm áp'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Hình dáng: cao ráo, mảnh mai, mũm mĩm; Âm thanh: thánh thót, rì rào, ồn ào; Thời tiết: oi bức, se lạnh, trong lành.',
      },
      {
        id: 'c2',
        label: 'b) Tạo được các tính từ chứa tiếng nhỏ, xanh, xa',
        keywords: ['nhỏ bé', 'nhỏ nhắn', 'nhỏ xíu', 'xanh biếc', 'xanh rì', 'xanh non', 'xanh mướt', 'xa xôi', 'xa tít', 'xa xăm'],
        minMatches: 4,
        points: 1,
        sampleDetail: 'nhỏ: nhỏ bé, nhỏ nhắn, nhỏ xíu, nhỏ nhoi; xanh: xanh biếc, xanh rì, xanh non, xanh mướt; xa: xa xôi, xa tít, xa xăm, xa lắc.',
      },
      {
        id: 'c3',
        label: 'c) Đặt 2 câu hay, đúng ngữ pháp với 2 tính từ vừa tạo',
        keywords: ['nhỏ', 'xanh', 'xa'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Cánh đồng lúa xanh mướt trải dài xa tít tận chân trời. Bên hiên nhà, chú mèo nhỏ nhắn đang nằm sưởi nắng.',
      },
    ],
    modelAnswer:
      'a) - Hình dáng: cao ráo, mảnh mai, mũm mĩm.\n' +
      '- Âm thanh: thánh thót, rì rào, ồn ào.\n' +
      '- Thời tiết: oi bức, se lạnh, trong lành.\n' +
      'b) - Tiếng “nhỏ”: nhỏ bé, nhỏ nhắn, nhỏ xíu, nhỏ nhoi.\n' +
      '- Tiếng “xanh”: xanh biếc, xanh rì, xanh non, xanh mướt.\n' +
      '- Tiếng “xa”: xa xôi, xa tít, xa xăm, xa lắc.\n' +
      'c) - Cánh đồng lúa xanh mướt trải dài xa tít tận chân trời.\n' +
      '- Những bông hoa nhỏ nhắn nở rộ bên hàng rào xanh rì.',
    points: 3,
    hints: {
      step1: 'Gọi tên đặc điểm dễ nhớ của hình dáng (cao ráo, mũm mĩm), âm thanh (thánh thót, rì rào), thời tiết (se lạnh, oi bức).',
      step2: 'Ghép tiếng “nhỏ / xanh / xa” với tiếng phụ để tạo tính từ gợi tả sắc thái (nhỏ xíu, xanh biếc, xa tít…).',
      step3: 'Đặt 2 câu đủ CN–VN có dùng 2 tính từ vừa tạo.',
    },
    rubricGuide: 'Mỗi ý a, b, c làm đầy đủ, chính xác được 1 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_ltvc_p3_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p3',
    examIds: [],
    type: 'multi_part_choice',
    difficulty: 'van_dung',
    prompt: 'Đọc 3 câu văn sau và xác định nhận định Đúng / Sai về từ loại của các từ trong ngoặc kép:',
    contextPassage:
      '3 CÂU VĂN NHẬN DIỆN TÍNH TỪ\n' +
      'a) Mọi người tấm tắc khen cậu bé ấy rằng cậu bé chưa phải “người lớn” nhưng có nét tính cách rất “người lớn”, chững chạc.\n' +
      'b) Vì sống ở “Trung Hoa” một thời gian dài nên cô ấy mang phong cách rất sâu sắc, rất tinh tế và cũng rất “Trung Hoa”.\n' +
      'c) Những tảng “băng” với đủ mọi hình thù trong hang động tạo nên một không gian vô cùng “băng giá”, lạnh đến thấu xương.',
    trueLabel: 'Đúng',
    falseLabel: 'Sai',
    statements: [
      {
        id: 'st1',
        label: 'a)',
        text: 'Trong câu a), cụm “người lớn” thứ hai (đứng sau từ “rất”) là Tính từ.',
        isTrue: true,
        points: 0.75,
        explanation: 'Đúng: “rất người lớn” chỉ đặc điểm tính cách chững chạc, đứng sau từ chỉ mức độ “rất” → là Tính từ.',
      },
      {
        id: 'st2',
        label: 'b)',
        text: 'Trong câu b), từ “Trung Hoa” thứ nhất (sống ở Trung Hoa) là Tính từ.',
        isTrue: false,
        points: 0.75,
        explanation: 'Sai: “Trung Hoa” thứ nhất là Danh từ riêng chỉ tên đất nước; “Trung Hoa” thứ hai (sau “rất”) mới là Tính từ.',
      },
      {
        id: 'st3',
        label: 'c)',
        text: 'Trong câu c), từ “băng giá” (sau “vô cùng”) là Tính từ, còn từ “băng” (những tảng băng) là Danh từ.',
        isTrue: true,
        points: 0.75,
        explanation: 'Đúng: “những tảng băng” gọi tên sự vật (Danh từ); “vô cùng băng giá” chỉ đặc điểm lạnh lẽo (Tính từ).',
      },
      {
        id: 'st4',
        label: 'd)',
        text: 'Dấu hiệu nhận biết tính từ trong cả 3 câu là chúng đứng sau các từ chỉ mức độ “rất” hoặc “vô cùng”.',
        isTrue: true,
        points: 0.75,
        explanation: 'Đúng: Khả năng kết hợp với các từ chỉ mức độ như “rất, hơi, khá, quá, lắm, vô cùng” là dấu hiệu đặc trưng của tính từ.',
      },
    ],
    points: 3,
    hints: {
      step1: 'Quan sát các từ chỉ mức độ “rất” và “vô cùng” đứng ngay trước từ cần xét.',
      step2: '“sống ở Trung Hoa” chỉ địa danh → Danh từ riêng; “rất Trung Hoa” chỉ nét đặc trưng phong cách → Tính từ.',
      step3: 'Đáp án: a) Đúng; b) Sai; c) Đúng; d) Đúng.',
    },
    rubricGuide: 'Mỗi nhận định chọn đúng được 0,75 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_ltvc_p3_b4',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p3',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt: 'Viết đoạn văn ngắn (8–10 câu) miêu tả một đồ vật mà em yêu thích, trong đó sử dụng ít nhất 3 tính từ gợi tả (liệt kê 3 tính từ đó ở cuối bài):',
    minWords: 60,
    placeholder: 'Viết đoạn văn 8–10 câu miêu tả đồ vật em yêu thích...',
    criteria: [
      {
        id: 'c1',
        label: 'Giới thiệu đồ vật, miêu tả rõ hình dáng, màu sắc, cấu tạo, công dụng',
        keywords: ['chiếc', 'màu', 'hình', 'bên ngoài', 'bên trong', 'giúp', 'em'],
        minMatches: 3,
        points: 1,
        sampleDetail: 'Tả rõ hình dáng, màu sắc, bộ phận chính và ích lợi của đồ vật.',
      },
      {
        id: 'c2',
        label: 'Dùng ít nhất 3 tính từ gợi tả sinh động (và nêu rõ cuối bài)',
        keywords: ['xinh xắn', 'nhỏ nhắn', 'bóng loáng', 'mềm mại', 'rực rỡ', 'vuông vắn', 'gọn gàng', 'chắc chắn', 'tính từ'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Sử dụng từ 3 tính từ gợi tả trở lên như vuông vắn, xinh xắn, chắc chắn, êm ái…',
      },
      {
        id: 'c3',
        label: 'Thể hiện tình cảm gắn bó, giữ gìn đồ vật',
        keywords: ['yêu thích', 'quý', 'giữ gìn', 'gắn bó', 'người bạn'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Nêu tình cảm quý trọng và cách bảo quản đồ vật.',
      },
    ],
    modelAnswer:
      'Vào dịp đầu năm học lớp 4, mẹ tặng em một chiếc cặp sách mới mà em vô cùng yêu thích. Chiếc cặp có dáng hình chữ nhật vuông vắn, khoác lên mình màu xanh da trời tươi sáng. Trên nắp cặp in hình chú phi hành gia đang bay giữa bầu trời đầy sao lấp lánh thật ngộ nghĩnh. Cặp được may bằng loại vải dù dày dặn, không thấm nước nên rất bền đẹp. Bên trong cặp có hai ngăn lớn rộng rãi để đựng sách vở và một ngăn nhỏ xinh xắn đựng hộp bút, thước kẻ. Hai bên hông cặp có túi lưới co giãn rất tiện để bình nước. Quai đeo được lót lớp đệm mềm mại, chắc chắn giúp vai em luôn êm ái mỗi khi đến trường. Chiếc cặp như người bạn thân thiết đồng hành cùng em suốt năm học. Em luôn giữ gìn và lau sạch cặp cẩn thận để cặp lúc nào cũng như mới.\n' +
      '• 3 tính từ gợi tả trong đoạn: vuông vắn, tươi sáng, mềm mại (còn có: lấp lánh, dày dặn, rộng rãi, xinh xắn, chắc chắn).',
    points: 3,
    hints: {
      step1: 'Chọn đồ vật gần gũi: chiếc cặp sách, chiếc đèn bàn, đồng hồ báo thức hoặc hộp bút.',
      step2: 'Tả từ bao quát (hình dáng, màu sắc) đến từng bộ phận chi tiết và công dụng.',
      step3: 'Lồng ghép >=3 tính từ gợi tả nổi bật và ghi chú lại ở cuối đoạn.',
    },
    rubricGuide: 'Đoạn văn 8–10 câu mạch lạc, tả sinh động đồ vật và dùng đúng >=3 tính từ gợi tả (3 điểm).',
  },

  // =========================================================================
  // PHIẾU 4: CÂU CHỦ ĐỀ
  // =========================================================================
  {
    id: 'tv_cd_ltvc_p4_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p4',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    prompt:
      'Đọc 2 đoạn văn dưới đây rồi thực hiện yêu cầu:\n' +
      'a) Nêu nội dung chính và ghi lại câu chủ đề (nêu vị trí đầu đoạn hay cuối đoạn) của Đoạn 1.\n' +
      'b) Nêu nội dung chính và ghi lại câu chủ đề (nêu vị trí đầu đoạn hay cuối đoạn) của Đoạn 2.',
    contextPassage:
      'ĐOẠN 1\n' +
      '“Khung cảnh mùa thu vàng ở quê tôi đẹp đến mê hồn! Trong vườn cây, quýt treo chi chít trên cành giống như vô số chiếc đèn lồng đỏ rực được thắp lên trong đêm Trung thu; những trái táo mật đỏ gay, như đang mời gọi mọi người đến hái. Giữa vườn rau, bí đỏ nằm la liệt trên đất tựa như đang so xem mình và đám mướp đang leo ở giàn tre kế bên ai cho nhiều trái hơn. Ngoài đồng, cây cao lương chín như đang thắp lên ngọn đuốc; lúa nặng trĩu hạt, oằn cong mình xuống...”\n\n' +
      'ĐOẠN 2\n' +
      '“Tôi bước xuống triền đê rồi chầm chậm dạo bước qua các vồng khoai để tiến ra giữa đồng. Từ xa, tôi đã thấy những hàng đậu ve sai trĩu quả... Bên cạnh những hàng đậu ve, bầu, bí xanh, mướp cũng cho trái lủng lẳng trên giàn. Hoa bầu trắng tinh; hoa mướp, hoa bí xanh vàng rực; những chú ong bầu bay vo ve trên các đoá hoa... Lá ngô reo vui như lời hứa hẹn cho vụ mùa bội thu. Tất cả tạo nên khung cảnh thật thơ mộng và yên bình.”',
    minWords: 25,
    placeholder: 'Trả lời rõ nội dung chính và câu chủ đề của Đoạn 1 (a) và Đoạn 2 (b)...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Đoạn 1: vẻ đẹp mùa thu vàng quê hương; câu chủ đề ở đầu đoạn',
        keywords: ['mùa thu', 'đầu đoạn', 'khung cảnh mùa thu vàng ở quê tôi đẹp đến mê hồn'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Nội dung chính: Vẻ đẹp rực rỡ, trù phú của mùa thu vàng ở quê hương. Câu chủ đề (đầu đoạn): “Khung cảnh mùa thu vàng ở quê tôi đẹp đến mê hồn!”',
      },
      {
        id: 'c2',
        label: 'b) Đoạn 2: khung cảnh đồng quê thơ mộng yên bình; câu chủ đề ở cuối đoạn',
        keywords: ['thơ mộng', 'yên bình', 'cuối đoạn', 'tất cả tạo nên khung cảnh thật thơ mộng và yên bình'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Nội dung chính: Khung cảnh đồng quê thơ mộng, yên bình với hoa trái xanh tươi. Câu chủ đề (cuối đoạn): “Tất cả tạo nên khung cảnh thật thơ mộng và yên bình.”',
      },
    ],
    modelAnswer:
      'a) Đoạn 1:\n' +
      '- Nội dung chính: Miêu tả vẻ đẹp rực rỡ, trù phú của mùa thu vàng ở quê hương.\n' +
      '- Câu chủ đề (nằm ở đầu đoạn): “Khung cảnh mùa thu vàng ở quê tôi đẹp đến mê hồn!”\n' +
      'b) Đoạn 2:\n' +
      '- Nội dung chính: Miêu tả khung cảnh đồng quê thơ mộng, yên bình với hoa trái xanh tươi.\n' +
      '- Câu chủ đề (nằm ở cuối đoạn): “Tất cả tạo nên khung cảnh thật thơ mộng và yên bình.”',
    points: 3,
    hints: {
      step1: 'Câu chủ đề bao quát ý toàn đoạn, thường đứng ngay câu mở đầu hoặc câu kết thúc đoạn.',
      step2: 'Đoạn 1 nêu nhận xét bao quát ngay câu 1; Đoạn 2 tổng kết bằng câu cuối bắt đầu bằng “Tất cả tạo nên…”.',
      step3: 'Ghi đủ nội dung chính và chép nguyên văn câu chủ đề của mỗi đoạn.',
    },
    rubricGuide: 'Mỗi đoạn nêu đúng nội dung chính, vị trí và câu chủ đề được 1,5 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_ltvc_p4_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p4',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt: 'Đọc đoạn văn của Nguyễn Minh Đức rồi xác định cấu tạo đoạn văn (câu chủ đề đứng ở đâu và chép lại câu chủ đề; các câu còn lại triển khai ý gì?):',
    contextPassage:
      'ĐOẠN VĂN (Nguyễn Minh Đức)\n' +
      '“Một sáng, khi tỉnh giấc, tôi nghe đâu đây tiếng hoạ mi hót đầy quen thuộc. Lắng nghe tiếng chim, cây cối trong vườn đã bừng tỉnh. Những bông hoa khoe chiếc váy sặc sỡ của mình. Dưới đất, từng chú kiến đen xếp thành một hàng nhỏ đi kiếm ăn. Từng tán lá rì rào nói chuyện. Tiếng chim còn thúc giục những chú ong vàng đi kiếm mật hay những chồi xanh vươn vai sau một giấc ngủ ấm áp dưới đất. Ông mặt trời xách giỏ nắng đi rắc lên cánh đồng lúa vàng ruộm. Vạn vật xung quanh thay đổi một cách đột ngột. Tiếng hoạ mi quả thực đã lan toả một sức sống mãnh liệt cho vùng quê nhỏ bé này.”',
    minWords: 20,
    placeholder: 'Chỉ rõ vị trí câu chủ đề và nội dung các câu triển khai...',
    criteria: [
      {
        id: 'c1',
        label: 'Xác định câu chủ đề nằm ở cuối đoạn và chép chính xác câu chủ đề',
        keywords: ['cuối đoạn', 'tiếng hoạ mi quả thực đã lan toả một sức sống mãnh liệt'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Câu chủ đề nằm ở cuối đoạn: “Tiếng hoạ mi quả thực đã lan toả một sức sống mãnh liệt cho vùng quê nhỏ bé này.”',
      },
      {
        id: 'c2',
        label: 'Nêu được các câu trước triển khai sự bừng tỉnh cụ thể của vạn vật (cây cối, hoa, kiến, lá, ong, mặt trời)',
        keywords: ['cây cối', 'hoa', 'kiến', 'ong', 'mặt trời', 'bừng tỉnh', 'sức sống'],
        minMatches: 3,
        points: 1.5,
        sampleDetail: 'Các câu trước miêu tả cụ thể sự bừng tỉnh, rộn ràng sức sống của cây cối, hoa, kiến đen, tán lá, ong vàng, chồi xanh và ông mặt trời khi nghe tiếng chim.',
      },
    ],
    modelAnswer:
      '- Câu chủ đề nằm ở cuối đoạn: “Tiếng hoạ mi quả thực đã lan toả một sức sống mãnh liệt cho vùng quê nhỏ bé này.”\n' +
      '- Các câu đứng trước câu chủ đề lần lượt triển khai ý bằng cách miêu tả cụ thể sự bừng tỉnh, thay đổi tràn đầy sức sống của vạn vật trong khu vườn (cây cối, bông hoa, kiến đen, tán lá, ong vàng, chồi xanh và ông mặt trời) khi lắng nghe tiếng chim hoạ mi hót buổi sáng.',
    points: 3,
    hints: {
      step1: 'Đọc câu đầu và câu cuối để xem câu nào khái quát ý nghĩa chung cho cả đoạn.',
      step2: 'Câu cuối dùng từ “quả thực đã lan toả một sức sống mãnh liệt…” để tổng kết toàn bộ các chi tiết tả cây cối, hoa, kiến, ong, mặt trời ở phía trước.',
      step3: 'Trình bày rõ 2 phần: vị trí + nội dung câu chủ đề, và cách các câu còn lại triển khai ý.',
    },
    rubricGuide: 'Xác định đúng câu chủ đề ở cuối đoạn (1,5 điểm) và phân tích đúng phần triển khai ý (1,5 điểm).',
  },
  {
    id: 'tv_cd_ltvc_p4_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p4',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt: 'Chọn 1 trong 3 câu chủ đề dưới đây rồi viết một đoạn văn (6–8 câu) triển khai nhất quán theo câu chủ đề đã chọn (đặt câu chủ đề ở đầu đoạn hoặc cuối đoạn):',
    contextPassage:
      '3 CÂU CHỦ ĐỀ CHO SẴN (Chọn 1 câu)\n' +
      '(1) Mùa thu đến, cảnh vật rực rỡ đến nao lòng!\n' +
      '(2) Sân trường khi ấy thật rộn rã, náo nhiệt.\n' +
      '(3) Cô Hồng là người mẹ dịu dàng và đầy ân cần của chúng tôi.',
    minWords: 50,
    placeholder: 'Viết đoạn văn 6–8 câu triển khai theo 1 trong 3 câu chủ đề...',
    criteria: [
      {
        id: 'c1',
        label: 'Đưa nguyên vẹn 1 trong 3 câu chủ đề vào đầu đoạn hoặc cuối đoạn',
        keywords: ['mùa thu đến, cảnh vật rực rỡ', 'sân trường khi ấy thật rộn rã', 'cô hồng là người mẹ dịu dàng'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'Đặt đúng câu chủ đề đã chọn ở vị trí đầu đoạn hoặc cuối đoạn.',
      },
      {
        id: 'c2',
        label: 'Các câu triển khai tập trung làm rõ câu chủ đề, giàu hình ảnh gợi tả',
        keywords: ['mùa thu', 'sân trường', 'cô hồng', 'trống', 'lá vàng', 'nắng', 'học sinh', 'giảng bài', 'vui'],
        minMatches: 2,
        points: 2,
        sampleDetail: '5–7 câu tiếp theo miêu tả cụ thể, nhất quán, không lạc đề.',
      },
    ],
    modelAnswer:
      'Sân trường khi ấy thật rộn rã, náo nhiệt. Ngay khi tiếng trống báo hiệu giờ ra chơi vang lên, từng cánh cửa lớp đồng loạt bật mở. Từ các dãy phòng học, học sinh ùa ra sân như đàn chim non vỡ tổ. Dưới tán bàng xanh mát, nhóm bạn nữ say sưa chơi nhảy dây, miệng đếm nhịp giòn tan. Giữa sân, mấy bạn nam hò reo cổ vũ trận đá cầu sôi nổi, quả cầu trắng bay vút lên không trung. Góc ghế đá bên vườn hoa, vài bạn ngồi đọc truyện tranh và trò chuyện rôm rả. Niềm vui tươi rạng rỡ trên từng khuôn mặt khiến giờ ra chơi trở thành khoảnh khắc đẹp nhất tuổi học trò.',
    points: 3,
    hints: {
      step1: 'Chọn 1 câu chủ đề em có nhiều ý tưởng nhất (ví dụ: câu 2 về giờ ra chơi trên sân trường).',
      step2: 'Đặt câu chủ đề ở đầu đoạn (hoặc cuối đoạn), các câu còn lại chỉ kể/tả những chi tiết làm nổi bật đúng ý câu chủ đề.',
      step3: 'Kiểm tra lại độ dài 6–8 câu, đủ dấu câu và không lặp từ.',
    },
    rubricGuide: 'Dùng đúng câu chủ đề (1 điểm) và triển khai 6–8 câu nhất quán, sinh động (2 điểm).',
  },

  // =========================================================================
  // PHIẾU 5: HAI THÀNH PHẦN CHÍNH CỦA CÂU
  // =========================================================================
  {
    id: 'tv_cd_ltvc_p5_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p5',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    prompt:
      'Thêm Chủ ngữ hoặc Vị ngữ thích hợp để hoàn chỉnh 4 câu văn dưới đây (viết lại cả câu hoàn chỉnh):\n' +
      'a) .............................. nhẹ lan khắp đó đây.\n' +
      'b) Con chuồn chuồn đỏ chót ..............................\n' +
      'c) Tiếng mưa rơi ..............................\n' +
      'd) .............................. bỗng vang lên.',
    minWords: 20,
    placeholder: 'Viết lại 4 câu hoàn chỉnh có đủ Chủ ngữ và Vị ngữ...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Thêm Chủ ngữ phù hợp cho “nhẹ lan khắp đó đây.”',
        keywords: ['nhẹ lan khắp đó đây'],
        minMatches: 1,
        points: 0.75,
        sampleDetail: 'Hương hoa bưởi nhẹ lan khắp đó đây.',
      },
      {
        id: 'c2',
        label: 'b) Thêm Vị ngữ phù hợp cho “Con chuồn chuồn đỏ chót”',
        keywords: ['con chuồn chuồn đỏ chót'],
        minMatches: 1,
        points: 0.75,
        sampleDetail: 'Con chuồn chuồn đỏ chót đậu trên cành sen.',
      },
      {
        id: 'c3',
        label: 'c) Thêm Vị ngữ phù hợp cho “Tiếng mưa rơi”',
        keywords: ['tiếng mưa rơi'],
        minMatches: 1,
        points: 0.75,
        sampleDetail: 'Tiếng mưa rơi tí tách trên mái ngói.',
      },
      {
        id: 'c4',
        label: 'd) Thêm Chủ ngữ phù hợp cho “bỗng vang lên.”',
        keywords: ['bỗng vang lên'],
        minMatches: 1,
        points: 0.75,
        sampleDetail: 'Tiếng trống trường bỗng vang lên.',
      },
    ],
    modelAnswer:
      'a) Hương hoa bưởi nhẹ lan khắp đó đây.\n' +
      'b) Con chuồn chuồn đỏ chót đậu nhẹ trên cành sen hồng.\n' +
      'c) Tiếng mưa rơi tí tách trên mái ngói.\n' +
      'd) Tiếng trống trường bỗng vang lên.',
    points: 3,
    hints: {
      step1: 'Câu a) và d) thiếu Chủ ngữ (trả lời câu hỏi Cái gì?); câu b) và c) thiếu Vị ngữ (trả lời Làm gì? / Thế nào?).',
      step2: 'Gợi ý: a) Hương hoa bưởi / Làn khói lam; b) đậu trên cành sen / chao lượn trên mặt hồ; c) tí tách trên mái ngói; d) Tiếng trống trường / Tiếng chim hót.',
      step3: 'Viết lại trọn vẹn 4 câu, đầu câu viết hoa và cuối câu có dấu chấm.',
    },
    rubricGuide: 'Mỗi câu hoàn chỉnh đủ CN–VN, hợp nghĩa được 0,75 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_ltvc_p5_b2a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p5',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Dùng dấu gạch chéo (/) tách Chủ ngữ (CN) – Vị ngữ (VN) và bấm chọn Trạng ngữ (TN) nếu có trong 6 câu sau (chú ý câu đảo ngữ):\n' +
      'a) Chúng há rộng cặp mỏ mềm và kêu khàn khàn.\n' +
      'b) Đàn cá hồi bỗng ngừng kiếm ăn, ngẩn ngơ nhớ tới quê hương.\n' +
      'c) Cành chanh bên cửa sổ đung đưa, xanh mát sau cơn mưa.\n' +
      'd) Ánh nắng ban mai trải xuống cánh đồng vàng óng, xua tan dần hơi lạnh mùa đông.\n' +
      'e) Lúa nặng trĩu bông ngả đầu vào nhau, thoang thoảng hương thơm.\n' +
      'g) Trên đồng, bỗng hiện ra những chùm hoa vàng xinh xắn. (Chú ý câu đảo ngữ)',
    minWords: 20,
    placeholder: 'Chạm trực tiếp giữa các từ để đặt dấu / tách CN – VN và chọn TN nếu có...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Chúng / há rộng cặp mỏ mềm và kêu khàn khàn.',
        keywords: ['chúng / há rộng'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Chúng (CN) / há rộng cặp mỏ mềm và kêu khàn khàn (VN).',
      },
      {
        id: 'c2',
        label: 'b) Đàn cá hồi / bỗng ngừng kiếm ăn, ngẩn ngơ nhớ tới quê hương.',
        keywords: ['đàn cá hồi / bỗng ngừng'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Đàn cá hồi (CN) / bỗng ngừng kiếm ăn, ngẩn ngơ nhớ tới quê hương (VN).',
      },
      {
        id: 'c3',
        label: 'c) Cành chanh bên cửa sổ / đung đưa, xanh mát sau cơn mưa.',
        keywords: ['cành chanh bên cửa sổ / đung đưa'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Cành chanh bên cửa sổ (CN) / đung đưa, xanh mát sau cơn mưa (VN).',
      },
      {
        id: 'c4',
        label: 'd) Ánh nắng ban mai / trải xuống cánh đồng vàng óng, xua tan dần hơi lạnh mùa đông.',
        keywords: ['ánh nắng ban mai / trải xuống'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Ánh nắng ban mai (CN) / trải xuống cánh đồng vàng óng, xua tan dần hơi lạnh mùa đông (VN).',
      },
      {
        id: 'c5',
        label: 'e) Lúa nặng trĩu bông / ngả đầu vào nhau, thoang thoảng hương thơm.',
        keywords: ['lúa nặng trĩu bông / ngả đầu'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Lúa nặng trĩu bông (CN) / ngả đầu vào nhau, thoang thoảng hương thơm (VN).',
      },
      {
        id: 'c6',
        label: 'g) Trên đồng (TN), bỗng hiện ra (VN) / những chùm hoa vàng xinh xắn (CN - đảo ngữ).',
        keywords: ['trên đồng', 'bỗng hiện ra / những chùm hoa'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Trên đồng (TN), bỗng hiện ra (VN) / những chùm hoa vàng xinh xắn (CN – câu đảo ngữ).',
      },
    ],
    modelAnswer:
      'a) Chúng (CN) / há rộng cặp mỏ mềm và kêu khàn khàn (VN).\n' +
      'b) Đàn cá hồi (CN) / bỗng ngừng kiếm ăn, ngẩn ngơ nhớ tới quê hương (VN).\n' +
      'c) Cành chanh bên cửa sổ (CN) / đung đưa, xanh mát sau cơn mưa (VN).\n' +
      'd) Ánh nắng ban mai (CN) / trải xuống cánh đồng vàng óng, xua tan dần hơi lạnh mùa đông (VN).\n' +
      'e) Lúa nặng trĩu bông (CN) / ngả đầu vào nhau, thoang thoảng hương thơm (VN).\n' +
      'g) Trên đồng (TN), bỗng hiện ra (VN) / những chùm hoa vàng xinh xắn (CN – câu đảo ngữ).',
    points: 3,
    hints: {
      step1: 'Không tách CN–VN tại dấu phẩy khi phía sau có nhiều hoạt động/đặc điểm nối tiếp nhau của cùng một chủ ngữ.',
      step2: 'Câu c) “bên cửa sổ” bổ sung cho “Cành chanh” nên thuộc CN; câu g) là câu đảo ngữ có TN “Trên đồng”, VN “bỗng hiện ra” đứng trước CN “những chùm hoa vàng xinh xắn”.',
      step3: 'Chạm tách đúng vị trí dấu / cho từng câu a–g và chọn TN “Trên đồng” ở câu g).',
    },
    rubricGuide: 'Mỗi câu phân tách đúng CN – VN (và TN nếu có) được 0,5 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_ltvc_p5_b2b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p5',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt:
      'Dùng dấu gạch chéo (/) tách Chủ ngữ (CN) – Vị ngữ (VN) và bấm chọn Trạng ngữ (TN) nếu có trong 6 câu tiếp theo (chú ý câu đảo ngữ):\n' +
      'a) Mỗi quả cà chua chín là một mặt trời nhỏ, hiền dịu.\n' +
      'b) Hai bên bờ kênh, dải cỏ xanh êm trải ra đón bước chân người.\n' +
      'c) Thoắt cái, trắng long lanh một cơn mưa tuyết trên những cành đào, lê, mận. (Chú ý câu đảo ngữ)\n' +
      'd) Bầy sáo cánh đen mỏ vàng chấp chới liệng trên cánh đồng lúa mùa thu đang kết đòng.\n' +
      'e) Hoa lá, quả chín, những vạt nấm ẩm ướt và con suối chảy thầm dưới chân đua nhau toả mùi thơm.\n' +
      'g) Những hạt mưa xuân bé nhỏ, mềm mại khẽ chạm xuống cánh hồng nhung.',
    minWords: 20,
    placeholder: 'Chạm trực tiếp giữa các từ để đặt dấu / tách CN – VN và chọn TN nếu có...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Mỗi quả cà chua chín / là một mặt trời nhỏ, hiền dịu.',
        keywords: ['mỗi quả cà chua chín / là'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Mỗi quả cà chua chín (CN) / là một mặt trời nhỏ, hiền dịu (VN).',
      },
      {
        id: 'c2',
        label: 'b) Hai bên bờ kênh (TN), dải cỏ xanh êm / trải ra đón bước chân người.',
        keywords: ['hai bên bờ kênh', 'dải cỏ xanh êm / trải ra'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Hai bên bờ kênh (TN), dải cỏ xanh êm (CN) / trải ra đón bước chân người (VN).',
      },
      {
        id: 'c3',
        label: 'c) Thoắt cái (TN), trắng long lanh (VN) / một cơn mưa tuyết trên những cành đào, lê, mận (CN - đảo ngữ).',
        keywords: ['thoắt cái', 'trắng long lanh / một cơn mưa tuyết'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Thoắt cái (TN), trắng long lanh (VN) / một cơn mưa tuyết trên những cành đào, lê, mận (CN – đảo ngữ).',
      },
      {
        id: 'c4',
        label: 'd) Bầy sáo cánh đen mỏ vàng / chấp chới liệng trên cánh đồng lúa mùa thu đang kết đòng.',
        keywords: ['bầy sáo cánh đen mỏ vàng / chấp chới'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Bầy sáo cánh đen mỏ vàng (CN) / chấp chới liệng trên cánh đồng lúa mùa thu đang kết đòng (VN).',
      },
      {
        id: 'c5',
        label: 'e) Hoa lá, quả chín, những vạt nấm ẩm ướt và con suối chảy thầm dưới chân / đua nhau toả mùi thơm.',
        keywords: ['dưới chân / đua nhau'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Hoa lá, quả chín, những vạt nấm ẩm ướt và con suối chảy thầm dưới chân (CN) / đua nhau toả mùi thơm (VN).',
      },
      {
        id: 'c6',
        label: 'g) Những hạt mưa xuân bé nhỏ, mềm mại / khẽ chạm xuống cánh hồng nhung.',
        keywords: ['mềm mại / khẽ chạm'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Những hạt mưa xuân bé nhỏ, mềm mại (CN) / khẽ chạm xuống cánh hồng nhung (VN).',
      },
    ],
    modelAnswer:
      'a) Mỗi quả cà chua chín (CN) / là một mặt trời nhỏ, hiền dịu (VN).\n' +
      'b) Hai bên bờ kênh (TN), dải cỏ xanh êm (CN) / trải ra đón bước chân người (VN).\n' +
      'c) Thoắt cái (TN), trắng long lanh (VN) / một cơn mưa tuyết trên những cành đào, lê, mận (CN – câu đảo ngữ).\n' +
      'd) Bầy sáo cánh đen mỏ vàng (CN) / chấp chới liệng trên cánh đồng lúa mùa thu đang kết đòng (VN).\n' +
      'e) Hoa lá, quả chín, những vạt nấm ẩm ướt và con suối chảy thầm dưới chân (CN) / đua nhau toả mùi thơm (VN).\n' +
      'g) Những hạt mưa xuân bé nhỏ, mềm mại (CN) / khẽ chạm xuống cánh hồng nhung (VN).',
    points: 3,
    hints: {
      step1: 'Câu b) có TN “Hai bên bờ kênh”; câu c) là câu đảo ngữ có TN “Thoắt cái”, VN “trắng long lanh” đảo lên trước CN.',
      step2: 'Câu d), e), g) có cụm Chủ ngữ dài kèm đặc điểm bổ sung hoặc nhiều sự vật liệt kê trước động từ chính (“chấp chới”, “đua nhau”, “khẽ chạm”).',
      step3: 'Bấm chọn TN ở câu b), c) và chạm đặt dấu / tách đúng CN – VN cho cả 6 câu.',
    },
    rubricGuide: 'Mỗi câu phân tách đúng CN – VN (và TN nếu có) được 0,5 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_ltvc_p5_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p5',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt:
      'Vận dụng đặt 2 câu văn hay và ghi rõ Chủ ngữ (CN), Vị ngữ (VN):\n' +
      'a) Một câu có chủ ngữ là cụm từ gồm sự vật + đặc điểm bổ sung.\n' +
      'b) Một câu đảo ngữ (Vị ngữ đứng trước Chủ ngữ) tả cảnh thiên nhiên.',
    minWords: 20,
    placeholder: 'Viết 2 câu văn theo yêu cầu và chú thích rõ CN, VN...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Đặt đúng câu có CN gồm sự vật + đặc điểm bổ sung và xác định đúng CN, VN',
        keywords: ['cn', 'vn', '/'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Những bông hoa phượng đỏ rực (CN) / bừng nở khắp sân trường (VN).',
      },
      {
        id: 'c2',
        label: 'b) Đặt đúng câu đảo ngữ tả cảnh thiên nhiên (VN đứng trước CN)',
        keywords: ['đảo ngữ', 'vn', 'cn', 'hiện ra', 'rực rỡ', 'xanh', 'lấp lánh', 'trắng'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Trên mặt hồ, lấp lánh (VN) / hàng ngàn tia nắng sớm mai (CN – đảo ngữ).',
      },
    ],
    modelAnswer:
      'a) Câu có CN gồm sự vật + đặc điểm bổ sung:\n' +
      'Những bông hoa phượng đỏ rực (CN) / đang bừng nở khắp sân trường em (VN).\n' +
      'b) Câu đảo ngữ tả cảnh thiên nhiên:\n' +
      'Trên sườn đồi, rực rỡ sắc vàng (VN) / một thảm hoa dã quỳ đang đón nắng sớm (CN).',
    points: 3,
    hints: {
      step1: 'Ý a): mở rộng chủ ngữ bằng tính từ miêu tả (ví dụ: “Những chú chim sơn ca nhỏ nhắn”, “Những bông hoa phượng đỏ rực”).',
      step2: 'Ý b): đưa tính từ hoặc cụm động từ tả cảnh lên trước chủ ngữ (ví dụ: “Rực rỡ sắc vàng / một thảm hoa cải…” hoặc “Lấp lánh trên mặt hồ / muôn vàn tia nắng sớm.”).',
      step3: 'Ghi rõ (CN) và (VN) ngay trong mỗi câu em đặt.',
    },
    rubricGuide: 'Đặt đúng và chỉ rõ CN, VN cho mỗi câu được 1,5 điểm (tổng 3 điểm).',
  },

  // =========================================================================
  // PHIẾU 6: TRẠNG NGỮ
  // =========================================================================
  {
    id: 'tv_cd_ltvc_p6_b1a',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p6',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'co_ban',
    prompt: 'Bấm chọn trực tiếp các từ tạo thành bộ phận Trạng ngữ trong 5 câu văn sau (Phần 1 – Câu a đến Câu e):',
    expression: 'Gạch chân bộ phận Trạng ngữ trong 5 câu (a–e)',
    steps: [
      {
        id: 's1',
        label: 'a) Trên đường vào xứ Huế, mái ngói đỏ tươi của nhà ga Phò Trạch đã hiện ra như hoa phượng vĩ nở giữa ngày xuân.',
        placeholder: 'Bấm chọn Trạng ngữ câu a)',
        acceptedAnswers: ['Trên đường vào xứ Huế'],
        displayAnswer: 'Trên đường vào xứ Huế',
        points: 0.6,
      },
      {
        id: 's2',
        label: 'b) Trên những bãi đất phù sa mịn hồng mơn mởn, các vòm cây quanh năm xanh um đã dần dần chuyển màu lốm đốm.',
        placeholder: 'Bấm chọn Trạng ngữ câu b)',
        acceptedAnswers: ['Trên những bãi đất phù sa mịn hồng mơn mởn'],
        displayAnswer: 'Trên những bãi đất phù sa mịn hồng mơn mởn',
        points: 0.6,
      },
      {
        id: 's3',
        label: 'c) Chỉ trong vài hôm mà chim chóc ở khu rừng nằm dọc bên một cái hồ lớn đã về đông đủ.',
        placeholder: 'Bấm chọn Trạng ngữ câu c)',
        acceptedAnswers: ['Chỉ trong vài hôm'],
        displayAnswer: 'Chỉ trong vài hôm',
        points: 0.6,
      },
      {
        id: 's4',
        label: 'd) Vì thương Kiến Mẹ quá vất vả, bác Cú Mèo đã nghĩ ra một cách.',
        placeholder: 'Bấm chọn Trạng ngữ câu d)',
        acceptedAnswers: ['Vì thương Kiến Mẹ quá vất vả'],
        displayAnswer: 'Vì thương Kiến Mẹ quá vất vả',
        points: 0.6,
      },
      {
        id: 's5',
        label: 'e) Bằng tất cả tình thương, Sẻ mẹ sẽ cố gắng giúp cho Sẻ con đạt được ước mơ của mình.',
        placeholder: 'Bấm chọn Trạng ngữ câu e)',
        acceptedAnswers: ['Bằng tất cả tình thương'],
        displayAnswer: 'Bằng tất cả tình thương',
        points: 0.6,
      },
    ],
    points: 3,
    hints: {
      step1: 'Trạng ngữ thường đứng ở đầu câu (ngăn cách bằng dấu phẩy hoặc nối bằng từ “mà”) để bổ sung ý nghĩa nơi chốn, thời gian, nguyên nhân, phương tiện.',
      step2: 'a) Trên đường vào xứ Huế (nơi chốn); b) Trên những bãi đất phù sa mịn hồng mơn mởn (nơi chốn); c) Chỉ trong vài hôm (thời gian).',
      step3: 'd) Vì thương Kiến Mẹ quá vất vả (nguyên nhân); e) Bằng tất cả tình thương (phương tiện).',
    },
    rubricGuide: 'Mỗi câu chọn đúng trọn vẹn Trạng ngữ được 0,6 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_ltvc_p6_b1b',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p6',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'van_dung',
    prompt: 'Bấm chọn trực tiếp các từ tạo thành bộ phận Trạng ngữ trong 5 câu văn tiếp theo (Phần 2 – Câu f đến Câu j):',
    expression: 'Gạch chân bộ phận Trạng ngữ trong 5 câu (f–j)',
    steps: [
      {
        id: 's1',
        label: 'a) Để tìm ra người chiến thắng, ban giám khảo đã cân nhắc rất kĩ.',
        placeholder: 'Bấm chọn Trạng ngữ câu f)',
        acceptedAnswers: ['Để tìm ra người chiến thắng'],
        displayAnswer: 'Để tìm ra người chiến thắng',
        points: 0.6,
      },
      {
        id: 's2',
        label: 'b) Khi cô Sách Giáo Khoa nói đến những cuốn sách như thế, cả hộp chữ chúng tôi xôn xao hẳn lên.',
        placeholder: 'Bấm chọn Trạng ngữ câu g)',
        acceptedAnswers: ['Khi cô Sách Giáo Khoa nói đến những cuốn sách như thế'],
        displayAnswer: 'Khi cô Sách Giáo Khoa nói đến những cuốn sách như thế',
        points: 0.6,
      },
      {
        id: 's3',
        label: 'c) Sáng nào cũng vậy, cứ khoảng bốn rưỡi, năm giờ, khi sương mù chưa tan, Bác Hồ đã dậy tập thể dục.',
        placeholder: 'Bấm chọn Trạng ngữ câu h)',
        acceptedAnswers: ['Sáng nào cũng vậy, cứ khoảng bốn rưỡi, năm giờ, khi sương mù chưa tan'],
        displayAnswer: 'Sáng nào cũng vậy, cứ khoảng bốn rưỡi, năm giờ, khi sương mù chưa tan',
        points: 0.6,
      },
      {
        id: 's4',
        label: 'd) Vì cơn gió đông lạnh buốt ấy, những cây lan trong chậu quắt đi.',
        placeholder: 'Bấm chọn Trạng ngữ câu i)',
        acceptedAnswers: ['Vì cơn gió đông lạnh buốt ấy'],
        displayAnswer: 'Vì cơn gió đông lạnh buốt ấy',
        points: 0.6,
      },
      {
        id: 's5',
        label: 'e) Trên nền cát trắng tinh, nơi ngực cô Mai tì xuống đón đường bay của giặc, mọc lên những bông hoa tím.',
        placeholder: 'Bấm chọn Trạng ngữ câu j)',
        acceptedAnswers: ['Trên nền cát trắng tinh, nơi ngực cô Mai tì xuống đón đường bay của giặc'],
        displayAnswer: 'Trên nền cát trắng tinh, nơi ngực cô Mai tì xuống đón đường bay của giặc',
        points: 0.6,
      },
    ],
    points: 3,
    hints: {
      step1: 'Chú ý các câu có nhiều cụm trạng ngữ nối tiếp nhau trước Chủ ngữ (câu h có 3 cụm thời gian; câu j có 2 cụm nơi chốn).',
      step2: 'a) Để tìm ra người chiến thắng (mục đích); b) Khi cô Sách Giáo Khoa nói đến những cuốn sách như thế (thời gian); d) Vì cơn gió đông lạnh buốt ấy (nguyên nhân).',
      step3: 'c) Sáng nào cũng vậy, cứ khoảng bốn rưỡi, năm giờ, khi sương mù chưa tan; e) Trên nền cát trắng tinh, nơi ngực cô Mai tì xuống đón đường bay của giặc.',
    },
    rubricGuide: 'Mỗi câu chọn đúng trọn vẹn Trạng ngữ được 0,6 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_ltvc_p6_b1c',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p6',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'van_dung',
    prompt: 'Phân loại 10 Trạng ngữ trong 10 câu văn (a–j) vào đúng 5 nhóm ý nghĩa: Thời gian, Nơi chốn, Nguyên nhân, Mục đích, Phương tiện:',
    contextPassage:
      'GỢI NHỚ 5 LOẠI TRẠNG NGỮ\n' +
      '• Trạng ngữ chỉ thời gian: trả lời câu hỏi Khi nào? Bao giờ? Trong bao lâu?\n' +
      '• Trạng ngữ chỉ nơi chốn: trả lời câu hỏi Ở đâu?\n' +
      '• Trạng ngữ chỉ nguyên nhân: trả lời câu hỏi Vì sao? Do đâu?\n' +
      '• Trạng ngữ chỉ mục đích: trả lời câu hỏi Để làm gì? Nhằm mục đích gì?\n' +
      '• Trạng ngữ chỉ phương tiện: trả lời câu hỏi Bằng gì? Với cái gì?',
    instruction: 'Kéo thả hoặc chạm vào từng Trạng ngữ để xếp vào đúng nhóm ý nghĩa.',
    items: [
      { id: 'i1', label: 'Trên đường vào xứ Huế' },
      { id: 'i2', label: 'Trên những bãi đất phù sa mịn hồng mơn mởn' },
      { id: 'i3', label: 'Chỉ trong vài hôm' },
      { id: 'i4', label: 'Vì thương Kiến Mẹ quá vất vả' },
      { id: 'i5', label: 'Bằng tất cả tình thương' },
      { id: 'i6', label: 'Để tìm ra người chiến thắng' },
      { id: 'i7', label: 'Khi cô Sách Giáo Khoa nói đến những cuốn sách như thế' },
      { id: 'i8', label: 'Sáng nào cũng vậy, cứ khoảng bốn rưỡi, năm giờ, khi sương mù chưa tan' },
      { id: 'i9', label: 'Vì cơn gió đông lạnh buốt ấy' },
      { id: 'i10', label: 'Trên nền cát trắng tinh, nơi ngực cô Mai tì xuống đón đường bay của giặc' },
    ],
    zones: [
      {
        id: 'z_tg',
        label: 'Trạng ngữ chỉ thời gian',
        acceptedItemIds: ['i3', 'i7', 'i8'],
        pointsPerItem: 0.3,
      },
      {
        id: 'z_nc',
        label: 'Trạng ngữ chỉ nơi chốn',
        acceptedItemIds: ['i1', 'i2', 'i10'],
        pointsPerItem: 0.3,
      },
      {
        id: 'z_nn',
        label: 'Trạng ngữ chỉ nguyên nhân',
        acceptedItemIds: ['i4', 'i9'],
        pointsPerItem: 0.3,
      },
      {
        id: 'z_md',
        label: 'Trạng ngữ chỉ mục đích',
        acceptedItemIds: ['i6'],
        pointsPerItem: 0.3,
      },
      {
        id: 'z_pt',
        label: 'Trạng ngữ chỉ phương tiện',
        acceptedItemIds: ['i5'],
        pointsPerItem: 0.3,
      },
    ],
    points: 3,
    hints: {
      step1: 'Nhìn từ mở đầu của mỗi Trạng ngữ: “Trên…” → Nơi chốn; “Vì…” → Nguyên nhân; “Để…” → Mục đích; “Bằng…” → Phương tiện.',
      step2: '“Chỉ trong vài hôm”, “Khi…”, “Sáng nào cũng vậy…” đều trả lời câu hỏi Khi nào / Bao lâu → Thời gian.',
      step3: 'Thời gian (3), Nơi chốn (3), Nguyên nhân (2), Mục đích (1), Phương tiện (1).',
    },
    rubricGuide: 'Mỗi trạng ngữ phân loại đúng nhóm được 0,3 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_ltvc_p6_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p6',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt:
      'Chỉ ra lỗi sai (thiếu Chủ ngữ hay Vị ngữ) trong 4 câu văn sau và chữa lại mỗi câu theo 2 cách cho đúng:\n' +
      'a) Trên cánh đồng bát ngát và ngào ngạt hương thơm.\n' +
      'b) Qua câu chuyện ấy đã cho chúng ta thấy tình bạn thật đẹp đẽ.\n' +
      'c) Một hôm, cậu bé đang ngủ say trên chiếc võng.\n' +
      'd) Những bông hoa dẻ toả hương thơm ngát ấy.',
    minWords: 45,
    placeholder: 'Nêu rõ lỗi sai và 2 cách chữa cho từng câu a), b), c), d)...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Chỉ ra thiếu cả CN và VN (chỉ có TN) và chữa 2 cách',
        keywords: ['thiếu', 'cánh đồng', 'bát ngát'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Lỗi: thiếu cả CN và VN. Cách 1: Cánh đồng bát ngát và ngào ngạt hương thơm. Cách 2: Trên cánh đồng bát ngát và ngào ngạt hương thơm, đàn cò trắng đang sải cánh bay.',
      },
      {
        id: 'c2',
        label: 'b) Chỉ ra thiếu CN (dùng thừa “Qua”) và chữa 2 cách',
        keywords: ['thiếu chủ ngữ', 'câu chuyện ấy', 'tình bạn'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Lỗi: thiếu CN. Cách 1: Câu chuyện ấy đã cho chúng ta thấy tình bạn thật đẹp đẽ. Cách 2: Qua câu chuyện ấy, chúng ta thấy tình bạn thật đẹp đẽ.',
      },
      {
        id: 'c3',
        label: 'c) Chỉ ra thiếu vế nêu sự việc chính (mới nêu bối cảnh) và chữa 2 cách',
        keywords: ['võng', 'ngủ say', 'bỗng', 'một hôm'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Lỗi: mới nêu bối cảnh, thiếu sự việc chính. Cách 1: Một hôm, khi cậu bé đang ngủ say trên chiếc võng thì có một chú chim đậu xuống cửa sổ. Cách 2: Một hôm, cậu bé ngủ say trên chiếc võng.',
      },
      {
        id: 'c4',
        label: 'd) Chỉ ra thiếu VN (chỉ là cụm danh từ) và chữa 2 cách',
        keywords: ['thiếu vị ngữ', 'hoa dẻ', 'thơm ngát'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Lỗi: thiếu VN. Cách 1: Những bông hoa dẻ ấy toả hương thơm ngát. Cách 2: Những bông hoa dẻ toả hương thơm ngát ấy khiến khu vườn thêm dịu mát.',
      },
    ],
    modelAnswer:
      'a) Lỗi sai: Thiếu cả Chủ ngữ và Vị ngữ (mới chỉ có Trạng ngữ).\n' +
      '+ Cách 1 (bỏ “Trên”): Cánh đồng bát ngát và ngào ngạt hương thơm.\n' +
      '+ Cách 2 (thêm CN–VN): Trên cánh đồng bát ngát và ngào ngạt hương thơm, các bác nông dân đang gặt lúa.\n' +
      'b) Lỗi sai: Thiếu Chủ ngữ (do dùng thừa từ “Qua”).\n' +
      '+ Cách 1 (bỏ “Qua”): Câu chuyện ấy đã cho chúng ta thấy tình bạn thật đẹp đẽ.\n' +
      '+ Cách 2 (bỏ “đã cho”, thêm dấu phẩy): Qua câu chuyện ấy, chúng ta thấy tình bạn thật đẹp đẽ.\n' +
      'c) Lỗi sai: Thiếu vế câu nêu sự việc chính (chỉ mới nêu bối cảnh “đang ngủ say”).\n' +
      '+ Cách 1 (thêm “khi” và vế sự việc): Một hôm, khi cậu bé đang ngủ say trên chiếc võng thì một cơn mưa rào bất ngờ ập tới.\n' +
      '+ Cách 2 (bỏ từ “đang” để thành câu kể hoàn chỉnh): Một hôm, cậu bé ngủ say trên chiếc võng.\n' +
      'd) Lỗi sai: Thiếu Vị ngữ (mới chỉ là một cụm danh từ có từ “ấy” khép lại).\n' +
      '+ Cách 1 (chuyển vị trí từ “ấy”): Những bông hoa dẻ ấy toả hương thơm ngát.\n' +
      '+ Cách 2 (thêm Vị ngữ): Những bông hoa dẻ toả hương thơm ngát ấy là kỉ niệm đẹp nhất của tuổi thơ em.',
    points: 4,
    hints: {
      step1: 'Kiểm tra từng câu xem đã có đủ 2 thành phần chính (CN – VN) hay mới chỉ là Trạng ngữ hoặc cụm danh từ.',
      step2: 'Hai cách chữa quen thuộc là: (1) bỏ quan hệ từ mở đầu TN / chuyển vị trí từ “ấy”, hoặc (2) giữ nguyên và bổ sung thêm CN/VN hoàn chỉnh.',
      step3: 'Trình bày rõ Lỗi sai, Cách 1 và Cách 2 cho cả 4 câu.',
    },
    rubricGuide: 'Mỗi câu chỉ đúng lỗi và chữa đúng 2 cách được 1 điểm (tổng 4 điểm).',
  },

  // =========================================================================
  // PHIẾU 7: DẤU GẠCH NGANG
  // =========================================================================
  {
    id: 'tv_cd_ltvc_p7_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p7',
    examIds: [],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    prompt: 'Nối mỗi câu văn có dấu gạch ngang ở cột trái với đúng công dụng của dấu gạch ngang ở cột phải:',
    instruction: 'Chọn từng câu ở cột trái rồi nối với công dụng thích hợp ở cột phải.',
    leftColumnTitle: 'Câu văn chứa dấu gạch ngang',
    rightColumnTitle: 'Công dụng của dấu gạch ngang',
    pairs: [
      {
        id: 'p1',
        leftText: '1) Đại bàng – vị vua của trời xanh, có một đôi cánh vô cùng chắc khoẻ.',
        rightText: 'Đánh dấu bộ phận chú thích trong câu.',
      },
      {
        id: 'p2',
        leftText: '2) Thanh kiếm lắc đầu nói: – Hoa hồng ơi, cậu lầm rồi...',
        rightText: 'Đánh dấu lời nói trực tiếp của nhân vật.',
      },
      {
        id: 'p3',
        leftText: '3) Để đạt thành tích tốt, chúng ta cần: – Chăm chỉ đọc sách. – Tự giác làm bài.',
        rightText: 'Đánh dấu các ý trong đoạn liệt kê.',
      },
      {
        id: 'p4',
        leftText: '4) Hôm nay, chủ tịch hai nước đã gặp mặt xây dựng tình hữu nghị Việt – Lào.',
        rightText: 'Nối các từ ngữ trong một liên danh.',
      },
    ],
    rightOrder: ['p2', 'p3', 'p4', 'p1'],
    points: 3,
    hints: {
      step1: 'Nhớ 4 công dụng của dấu gạch ngang: lời nói trực tiếp, ý liệt kê, nối liên danh và bộ phận chú thích.',
      step2: '“vị vua của trời xanh” giải thích cho “Đại bàng” → chú thích; “Việt – Lào” → liên danh.',
      step3: 'Kết quả nối: 1 – chú thích; 2 – lời nói trực tiếp; 3 – liệt kê; 4 – nối liên danh.',
    },
    rubricGuide: 'Mỗi cặp nối đúng được 0,75 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_ltvc_p7_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p7',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    prompt:
      'Đọc 2 đoạn văn sau và nêu rõ công dụng của dấu gạch ngang trong mỗi đoạn:\n' +
      'a) Nêu công dụng của dấu gạch ngang trong đoạn văn của Đoàn Minh Tuấn.\n' +
      'b) Nêu công dụng của dấu gạch ngang trong đoạn văn “Thiếu nhi tham gia công tác xã hội”.',
    contextPassage:
      'ĐOẠN a) (Đoàn Minh Tuấn)\n' +
      '“Đứng ở đây, nhìn ra xa, phong cảnh thật là đẹp. Bên phải là đỉnh Ba Vì vời vợi, nơi Mị Nương – con gái vua Hùng Vương thứ 18 – theo Sơn Tinh về trấn giữ núi cao.”\n\n' +
      'ĐOẠN b)\n' +
      '“Thiếu nhi tham gia công tác xã hội:\n' +
      '– Tham gia tuyên truyền, cổ động cho các phong trào.\n' +
      '– Tham gia Tết trồng cây, làm vệ sinh trường lớp, xóm làng.\n' +
      '– Chăm sóc gia đình thương binh, liệt sĩ...”',
    minWords: 15,
    placeholder: 'Nêu rõ công dụng của dấu gạch ngang ở đoạn a) và đoạn b)...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Đánh dấu bộ phận chú thích trong câu (“con gái vua Hùng Vương thứ 18”)',
        keywords: ['chú thích', 'con gái vua hùng'],
        minMatches: 1,
        points: 1.5,
        sampleDetail: 'Đánh dấu bộ phận chú thích trong câu (“con gái vua Hùng Vương thứ 18” giải thích rõ cho Mị Nương).',
      },
      {
        id: 'c2',
        label: 'b) Đánh dấu các ý trong một đoạn liệt kê',
        keywords: ['liệt kê', 'các ý'],
        minMatches: 1,
        points: 1.5,
        sampleDetail: 'Đánh dấu các ý trong một đoạn liệt kê (các hoạt động công tác xã hội của thiếu nhi).',
      },
    ],
    modelAnswer:
      'a) Trong đoạn văn của Đoàn Minh Tuấn, cặp dấu gạch ngang dùng để đánh dấu bộ phận chú thích trong câu (“con gái vua Hùng Vương thứ 18” chú thích thêm thông tin về nhân vật Mị Nương).\n' +
      'b) Trong đoạn b), các dấu gạch ngang đặt đầu dòng dùng để đánh dấu các ý trong một đoạn liệt kê (các việc làm thiếu nhi tham gia công tác xã hội).',
    points: 3,
    hints: {
      step1: 'Đoạn a) đặt cặp dấu gạch ngang kẹp giữa câu để giải thích Mị Nương là ai.',
      step2: 'Đoạn b) liệt kê từng đầu việc sau dấu hai chấm.',
      step3: 'Đáp án: a) đánh dấu bộ phận chú thích trong câu; b) đánh dấu các ý trong đoạn liệt kê.',
    },
    rubricGuide: 'Nêu đúng công dụng ở mỗi đoạn được 1,5 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_ltvc_p7_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p7',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Thực hành đặt 3 câu phân biệt dấu gạch ngang và dấu gạch nối:\n' +
      'a) Đặt 1 câu có dấu gạch ngang dùng để nối các từ ngữ trong một liên danh.\n' +
      'b) Đặt 1 câu có dấu gạch ngang dùng để đánh dấu bộ phận chú thích trong câu.\n' +
      'c) Đặt 1 câu có sử dụng dấu gạch nối (nối các tiếng trong từ mượn hoặc ngày tháng năm).',
    minWords: 22,
    placeholder: 'Viết rõ 3 câu theo từng yêu cầu a), b), c)...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Câu dùng dấu gạch ngang nối liên danh (VD: Hà Nội – Thành phố Hồ Chí Minh, Việt – Lào)',
        keywords: ['–', '-'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'Chuyến tàu Thống Nhất Hà Nội – Thành phố Hồ Chí Minh khởi hành đúng giờ.',
      },
      {
        id: 'c2',
        label: 'b) Câu dùng dấu gạch ngang đánh dấu phần chú thích',
        keywords: ['–', '-'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'Cố đô Huế – kinh đô xưa của triều Nguyễn – mang vẻ đẹp cổ kính, thơ mộng.',
      },
      {
        id: 'c3',
        label: 'c) Câu dùng dấu gạch nối (từ phiên âm hoặc ngày-tháng-năm)',
        keywords: ['-'],
        minMatches: 1,
        points: 1,
        sampleDetail: 'Ngày 2-9-1945 là ngày Quốc khánh của nước Việt Nam ta.',
      },
    ],
    modelAnswer:
      'a) Chuyến tàu Thống Nhất Hà Nội – Thành phố Hồ Chí Minh khởi hành rất đúng giờ.\n' +
      'b) Cố đô Huế – kinh đô xưa của triều Nguyễn – mang vẻ đẹp cổ kính, thơ mộng.\n' +
      'c) Ngày 2-9-1945 là ngày Quốc khánh thiêng liêng của đất nước ta. (Hoặc: Chú bé An-đrây-ca rất yêu thương ông ngoại.)',
    points: 3,
    hints: {
      step1: 'Dấu gạch ngang (–) dài hơn và có khoảng trắng hai bên khi nối liên danh hay chú thích.',
      step2: 'Dấu gạch nối (-) ngắn hơn, viết sát giữa các tiếng phiên âm tiếng nước ngoài (An-đrây-ca, Pa-ri) hoặc ngày-tháng-năm (2-9-1945).',
      step3: 'Đặt 3 câu hoàn chỉnh, đúng chính tả và công dụng.',
    },
    rubricGuide: 'Mỗi câu đặt đúng yêu cầu và đúng dấu câu được 1 điểm (tổng 3 điểm).',
  },

  // =========================================================================
  // PHIẾU 8: DẤU NGOẶC KÉP
  // =========================================================================
  {
    id: 'tv_cd_ltvc_p8_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p8',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    prompt:
      'Đọc đoạn văn của Pa-tri-xa Phơ-ríp và trả lời 2 câu hỏi:\n' +
      'a) Dấu ngoặc kép trong đoạn văn trên dùng để dẫn lời nói trực tiếp của ai?\n' +
      'b) Có thể thay thế dấu ngoặc kép trong đoạn văn ấy bằng loại dấu câu nào khác không? Nêu cách viết khi thay thế.',
    contextPassage:
      'ĐOẠN VĂN (Pa-tri-xa Phơ-ríp)\n' +
      '“Bạn tôi tiến đến quầy vé và hỏi: “Vé vào cửa là bao nhiêu? Bán cho tôi bốn vé”. Người bán vé trả lời: “3 đô la một vé cho người lớn và trẻ em trên sáu tuổi. Các cậu bé này bao nhiêu tuổi?””',
    minWords: 15,
    placeholder: 'Trả lời rõ ràng ý a) và ý b)...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Dẫn lời nói trực tiếp của người bạn và người bán vé',
        keywords: ['bạn', 'người bán vé'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Dấu ngoặc kép dẫn lời nói trực tiếp của người bạn (“Bạn tôi”) và người bán vé.',
      },
      {
        id: 'c2',
        label: 'b) Có thể thay bằng dấu gạch ngang đặt ở đầu dòng (sau dấu hai chấm và xuống dòng)',
        keywords: ['dấu gạch ngang', 'xuống dòng', 'đầu dòng'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Có thể thay thế bằng dấu gạch ngang đặt ở đầu dòng (sau dấu hai chấm thì xuống dòng rồi đặt dấu gạch ngang).',
      },
    ],
    modelAnswer:
      'a) Dấu ngoặc kép trong đoạn văn dùng để dẫn lời nói trực tiếp của hai nhân vật: người bạn (“Bạn tôi”) và người bán vé.\n' +
      'b) Có thể thay thế dấu ngoặc kép bằng dấu gạch ngang đặt ở đầu dòng (sau dấu hai chấm, ta xuống dòng rồi đặt dấu gạch ngang trước mỗi lời nói trực tiếp).',
    points: 3,
    hints: {
      step1: 'Tìm xem có mấy cặp dấu ngoặc kép dẫn lời đối thoại và ai là người nói câu đó.',
      step2: 'Khi dẫn lời nói trực tiếp của nhân vật, ngoài dấu ngoặc kép viết liền dòng sau dấu hai chấm, ta có thể xuống dòng dùng dấu gạch ngang.',
      step3: 'Trình bày đủ 2 ý a và b rõ ràng.',
    },
    rubricGuide: 'Ý a (1,5 điểm) và ý b (1,5 điểm); tổng 3 điểm.',
  },
  {
    id: 'tv_cd_ltvc_p8_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p8',
    examIds: [],
    type: 'drag_drop',
    difficulty: 'co_ban',
    prompt: 'Phân loại 5 câu văn (a–e) vào đúng 3 nhóm công dụng của dấu ngoặc kép:',
    instruction: 'Kéo thả hoặc chạm từng câu văn vào đúng công dụng của dấu ngoặc kép được dùng trong câu.',
    items: [
      { id: 'i1', label: 'a) Bãi cát ở đây từng được ngợi ca là “Bà chúa của các bãi tắm”.' },
      { id: 'i2', label: 'b) Tôi bao giờ cũng hi vọng khi tha thiết cầu xin: “Bay đi diều ơi! Bay đi!”.' },
      { id: 'i3', label: 'c) Qua câu chuyện “Chú đất nung”, tác giả gửi đến bài học về tinh thần kiên cường.' },
      { id: 'i4', label: 'd) Chỉ trong mười năm, Bạch Thái Bưởi đã trở thành “một bậc anh hùng kinh tế”.' },
      { id: 'i5', label: 'e) Cô gà bèn chèo “chiếc thuyền tạm bợ” của mình về phía bờ.' },
    ],
    zones: [
      {
        id: 'z_tac_pham',
        label: 'Đánh dấu tên tác phẩm',
        acceptedItemIds: ['i3'],
        pointsPerItem: 0.6,
      },
      {
        id: 'z_loi_noi',
        label: 'Dẫn lời nói trực tiếp',
        acceptedItemIds: ['i2'],
        pointsPerItem: 0.6,
      },
      {
        id: 'z_dac_biet',
        label: 'Đánh dấu từ ngữ dùng với ý nghĩa đặc biệt',
        acceptedItemIds: ['i1', 'i4', 'i5'],
        pointsPerItem: 0.6,
      },
    ],
    points: 3,
    hints: {
      step1: 'Câu c) “Chú đất nung” là tên truyện → Đánh dấu tên tác phẩm; Câu b) đi sau dấu hai chấm “cầu xin:” → Dẫn lời nói trực tiếp.',
      step2: 'Các câu a), d), e) dùng dấu ngoặc kép để nhấn mạnh cách gọi tôn vinh hoặc hình ảnh ví von đặc biệt.',
      step3: 'Tên tác phẩm: c | Lời nói trực tiếp: b | Ý nghĩa đặc biệt: a, d, e.',
    },
    rubricGuide: 'Mỗi câu phân loại đúng công dụng được 0,6 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_ltvc_p8_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p8',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'van_dung',
    prompt: 'Điền trực tiếp dấu ngoặc kép mở (“) hoặc đóng (”) vào 8 ô trống [1]–[8] trong các câu văn dưới đây:',
    contextPassage:
      'CÁC CÂU VĂN CẦN ĐIỀN DẤU NGOẶC KÉP (“ hoặc ”)\n' +
      '• Theo chân cô gà mái trong cuốn sách [1]Những cuộc phiêu lưu của cô gà mái Louise[2], bạn đọc không khỏi bất ngờ.\n' +
      '• Chú gà trống đã sử dụng [3]chiếc vương miện[4] màu đỏ rực rỡ của mình để thu hút ánh nhìn của mọi người.\n' +
      '• Trong bài thơ [5]Bầu trời trong quả trứng[6], nhà thơ Xuân Quỳnh đã viết: [7]Tôi đập vỡ màu nâu / Bầu trời trong quả trứng...[8]',
    expression: 'Điền dấu ngoặc kép mở (“) và đóng (”) vào 8 vị trí [1]–[8]',
    steps: [
      {
        id: 's1',
        label: 'Ô [1] (mở tên cuốn sách)',
        placeholder: '“',
        acceptedAnswers: ['“', '"'],
        displayAnswer: '“',
        points: 0.5,
      },
      {
        id: 's2',
        label: 'Ô [2] (đóng tên cuốn sách)',
        placeholder: '”',
        acceptedAnswers: ['”', '"'],
        displayAnswer: '”',
        points: 0.5,
      },
      {
        id: 's3',
        label: 'Ô [3] (mở từ ngữ nghĩa đặc biệt)',
        placeholder: '“',
        acceptedAnswers: ['“', '"'],
        displayAnswer: '“',
        points: 0.5,
      },
      {
        id: 's4',
        label: 'Ô [4] (đóng từ ngữ nghĩa đặc biệt)',
        placeholder: '”',
        acceptedAnswers: ['”', '"'],
        displayAnswer: '”',
        points: 0.5,
      },
      {
        id: 's5',
        label: 'Ô [5] (mở tên bài thơ)',
        placeholder: '“',
        acceptedAnswers: ['“', '"'],
        displayAnswer: '“',
        points: 0.5,
      },
      {
        id: 's6',
        label: 'Ô [6] (đóng tên bài thơ)',
        placeholder: '”',
        acceptedAnswers: ['”', '"'],
        displayAnswer: '”',
        points: 0.5,
      },
      {
        id: 's7',
        label: 'Ô [7] (mở lời thơ trích dẫn)',
        placeholder: '“',
        acceptedAnswers: ['“', '"'],
        displayAnswer: '“',
        points: 0.5,
      },
      {
        id: 's8',
        label: 'Ô [8] (đóng lời thơ trích dẫn)',
        placeholder: '”',
        acceptedAnswers: ['”', '"'],
        displayAnswer: '”',
        points: 0.5,
      },
    ],
    points: 4,
    hints: {
      step1: 'Dấu ngoặc kép luôn đi theo cặp: mở “ trước phần được đánh dấu và đóng ” ngay sau phần đó.',
      step2: 'Các phần cần đánh dấu: tên sách “Những cuộc phiêu lưu của cô gà mái Louise”, từ nghĩa đặc biệt “chiếc vương miện”, tên bài thơ “Bầu trời trong quả trứng” và câu thơ trích dẫn.',
      step3: 'Điền lần lượt: [1] “ ; [2] ” ; [3] “ ; [4] ” ; [5] “ ; [6] ” ; [7] “ ; [8] ”.',
    },
    rubricGuide: 'Mỗi ô trống điền đúng dấu ngoặc kép được 0,5 điểm (tổng 4 điểm).',
  },
  {
    id: 'tv_cd_ltvc_p8_b4',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p8',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt:
      'Đọc 2 đoạn A, B dưới đây rồi thực hiện 3 yêu cầu:\n' +
      'a) Chỉ ra lỗi sai dấu câu và sửa lại Đoạn A cho đúng.\n' +
      'b) Chỉ ra lỗi sai dấu câu và sửa lại Đoạn B cho đúng.\n' +
      'c) Viết đoạn văn ngắn (5–7 câu) giới thiệu 1 cuốn sách em yêu thích, trong đó có sử dụng dấu ngoặc kép với 2 tác dụng khác nhau.',
    contextPassage:
      'HAI ĐOẠN VĂN CẦN SỬA LỖI DẤU CÂU\n' +
      '• Đoạn A: Hôm nay, trong tiết Tiếng Việt, cô giáo đã yêu cầu chúng tôi viết đề văn sau:\n' +
      '– Sau giờ học, em phát hiện ra mình bị mất bút...\n\n' +
      '• Đoạn B: Một lần, bé sang nhà tôi chơi, tôi thân mật hỏi bé:\n' +
      '– “Cháu muốn làm cô tiên giúp cậu bé nhặt nhôm nhựa đấy hả?”',
    minWords: 55,
    placeholder: 'Sửa lỗi đoạn A (a), sửa lỗi đoạn B (b) và viết đoạn giới thiệu sách (c)...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Đoạn A: không dùng dấu gạch ngang cho đề văn trích dẫn mà phải đặt trong dấu ngoặc kép',
        keywords: ['ngoặc kép', 'sau giờ học'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Đoạn A: Bỏ dấu gạch ngang, đặt đề văn trích dẫn trong dấu ngoặc kép: “Sau giờ học, em phát hiện ra mình bị mất bút...”',
      },
      {
        id: 'c2',
        label: 'b) Đoạn B: không dùng đồng thời dấu gạch ngang và dấu ngoặc kép cho lời đối thoại',
        keywords: ['đồng thời', 'bỏ', 'ngoặc kép', 'gạch ngang', 'cháu muốn làm cô tiên'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Đoạn B: Không dùng cùng lúc cả dấu gạch ngang và dấu ngoặc kép (chỉ giữ 1 trong 2 dấu).',
      },
      {
        id: 'c3',
        label: 'c) Viết đoạn văn 5–7 câu giới thiệu cuốn sách có dùng dấu ngoặc kép với 2 tác dụng khác nhau',
        keywords: ['“', '"', 'sách', 'cuốn'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Giới thiệu 1 cuốn sách có dùng dấu ngoặc kép đánh dấu tên sách và trích dẫn lời nhân vật (hoặc từ ngữ nghĩa đặc biệt).',
      },
    ],
    modelAnswer:
      'a) Sửa Đoạn A: Không dùng dấu gạch ngang cho đề văn được trích dẫn, phải đặt trong dấu ngoặc kép → Hôm nay, trong tiết Tiếng Việt, cô giáo đã yêu cầu chúng tôi viết đề văn sau: “Sau giờ học, em phát hiện ra mình bị mất bút...”\n' +
      'b) Sửa Đoạn B: Không dùng đồng thời cả dấu gạch ngang và dấu ngoặc kép cho lời đối thoại → Bỏ dấu ngoặc kép (giữ dấu gạch ngang đầu dòng): – Cháu muốn làm cô tiên giúp cậu bé nhặt nhôm nhựa đấy hả? (Hoặc bỏ dấu gạch ngang, viết liền dòng trong dấu ngoặc kép).\n' +
      'c) Cuốn sách em yêu thích nhất là “Dế Mèn phiêu lưu kí” của nhà văn Tô Hoài. Truyện kể về hành trình khám phá thế giới rộng lớn của chú Dế Mèn dũng cảm nhưng thuở ban đầu cũng có lúc kiêu căng. Em nhớ mãi câu nói xúc động của Dế Choắt trước lúc ra đi: “Ở đời mà có thói hung hăng bậy bạ, có óc mà không biết nghĩ, sớm muộn rồi cũng mang vạ vào mình đấy.” Nhờ bài học thấm thía ấy, Dế Mèn đã trưởng thành và trở thành “chàng hiệp sĩ” giàu lòng nhân ái của thế giới côn trùng. Đọc cuốn sách này, em học được cách sống khiêm tốn và biết yêu thương mọi người.',
    points: 3.5,
    hints: {
      step1: 'Đoạn A trích dẫn đề văn nên dùng dấu ngoặc kép, không dùng dấu gạch ngang. Đoạn B mắc lỗi dùng thừa 2 dấu câu cùng một chức năng.',
      step2: 'Trong đoạn giới thiệu sách ở ý c), dễ nhất là dùng dấu ngoặc kép cho (1) tên cuốn sách và (2) dẫn lời nói nhân vật hoặc từ ngữ nghĩa đặc biệt.',
      step3: 'Trình bày rõ 3 ý a, b, c.',
    },
    rubricGuide: 'Ý a (1 điểm), ý b (1 điểm), ý c (1,5 điểm); tổng 3,5 điểm.',
  },

  // =========================================================================
  // PHIẾU 9: DẤU NGOẶC ĐƠN
  // =========================================================================
  {
    id: 'tv_cd_ltvc_p9_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p9',
    examIds: [],
    type: 'multi_part_choice',
    difficulty: 'co_ban',
    prompt: 'Xác định công dụng của dấu ngoặc đơn trong mỗi câu văn sau (đánh dấu phần giải thích, thuyết minh hay bổ sung thông tin):',
    trueLabel: 'Giải thích, thuyết minh',
    falseLabel: 'Bổ sung thông tin',
    statements: [
      {
        id: 'st1',
        label: 'a)',
        text: 'Lý Thái Tổ (hay còn gọi là Lý Công Uẩn) là vị hoàng đế sáng lập ra triều đại nhà Lý.',
        isTrue: true,
        points: 1,
        explanation: 'Phần trong ngoặc đơn giải thích, thuyết minh tên gọi khác của Lý Thái Tổ.',
      },
      {
        id: 'st2',
        label: 'b)',
        text: 'Rắn hổ mang rừng rậm (còn được gọi là rắn hổ mang đen) chủ yếu sống ở miền Trung và phía Tây châu Phi.',
        isTrue: true,
        points: 1,
        explanation: 'Phần trong ngoặc đơn giải thích, thuyết minh tên gọi khác của loài rắn hổ mang rừng rậm.',
      },
      {
        id: 'st3',
        label: 'c)',
        text: 'Tắc kè Tokay là loài tắc kè lớn, đạt tổng chiều dài (bao gồm cả đuôi) lên đến 30 cm.',
        isTrue: false,
        points: 1,
        explanation: 'Phần trong ngoặc đơn “(bao gồm cả đuôi)” bổ sung thêm thông tin chi tiết về phép đo tổng chiều dài.',
      },
    ],
    points: 3,
    hints: {
      step1: 'Các cụm bắt đầu bằng “hay còn gọi là…”, “còn được gọi là…” dùng để giải thích, thuyết minh.',
      step2: 'Cụm “(bao gồm cả đuôi)” bổ sung thêm thông tin làm rõ chi tiết tổng chiều dài 30 cm.',
      step3: 'Đáp án: a) Giải thích, thuyết minh; b) Giải thích, thuyết minh; c) Bổ sung thông tin.',
    },
    rubricGuide: 'Mỗi câu xác định đúng công dụng được 1 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_ltvc_p9_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p9',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'van_dung',
    prompt: 'Điền trực tiếp dấu ngoặc đơn mở “(” hoặc đóng “)” vào 6 ô trống [1]–[6] để đánh dấu đúng phần chú thích trong 3 đoạn văn dưới đây:',
    contextPassage:
      'BA ĐOẠN VĂN CẦN ĐIỀN DẤU NGOẶC ĐƠN ( hoặc )\n' +
      'a) Tam giác mạch [1]một loài hoa chịu được khí hậu khắc nghiệt như lạnh giá, thiếu nước[2] dễ dàng sống ở khu vực cao nguyên núi đá như Hà Giang và các tỉnh Tây Bắc khác.\n' +
      'b) Trong buổi gặp mặt đầu tiên với gia đình trưởng làng, thầy giáo đã lấy từ trong túi ra hai bọc bánh quy sữa [3]món ăn vốn xa lạ ở vùng núi[4] để tặng cho hai em nhỏ.\n' +
      'c) Người thợ may dùng vải gấm [5]một loại vải thượng hạng với hoa văn cầu kì, màu sắc bắt mắt[6] để may lễ phục cho công chúa.',
    expression: 'Điền dấu ngoặc đơn mở “(” và đóng “)” vào 6 vị trí [1]–[6]',
    steps: [
      {
        id: 's1',
        label: 'Ô [1] (mở phần giải thích hoa tam giác mạch)',
        placeholder: '(',
        acceptedAnswers: ['('],
        displayAnswer: '(',
        points: 0.5,
      },
      {
        id: 's2',
        label: 'Ô [2] (đóng phần giải thích hoa tam giác mạch)',
        placeholder: ')',
        acceptedAnswers: [')'],
        displayAnswer: ')',
        points: 0.5,
      },
      {
        id: 's3',
        label: 'Ô [3] (mở phần chú thích bánh quy sữa)',
        placeholder: '(',
        acceptedAnswers: ['('],
        displayAnswer: '(',
        points: 0.5,
      },
      {
        id: 's4',
        label: 'Ô [4] (đóng phần chú thích bánh quy sữa)',
        placeholder: ')',
        acceptedAnswers: [')'],
        displayAnswer: ')',
        points: 0.5,
      },
      {
        id: 's5',
        label: 'Ô [5] (mở phần giải thích vải gấm)',
        placeholder: '(',
        acceptedAnswers: ['('],
        displayAnswer: '(',
        points: 0.5,
      },
      {
        id: 's6',
        label: 'Ô [6] (đóng phần giải thích vải gấm)',
        placeholder: ')',
        acceptedAnswers: [')'],
        displayAnswer: ')',
        points: 0.5,
      },
    ],
    points: 3,
    hints: {
      step1: 'Mỗi đoạn có 1 bộ phận giải thích đứng ngay sau danh từ (Tam giác mạch, bánh quy sữa, vải gấm).',
      step2: 'Đặt dấu mở ngoặc đơn “(” ở đầu cụm giải thích và dấu đóng ngoặc đơn “)” ở cuối cụm giải thích.',
      step3: 'Đáp án: [1] ( ; [2] ) ; [3] ( ; [4] ) ; [5] ( ; [6] ).',
    },
    rubricGuide: 'Mỗi vị trí điền đúng dấu ngoặc đơn được 0,5 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_ltvc_p9_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p9',
    examIds: [],
    type: 'essay',
    difficulty: 'van_dung',
    prompt:
      'Thay thế dấu ngoặc đơn trong 2 câu sau bằng dấu phẩy hoặc cặp dấu gạch ngang rồi viết lại câu cho đúng:\n' +
      'a) Nàng Tiên Cá đã dùng mái tóc dài óng ả (vẻ đẹp mà nàng luôn tự hào) để đổi lấy lọ thuốc thần của mụ phù thuỷ.\n' +
      'b) Bà ngoại cẩn thận rửa từng quả trám đen (món ăn quen thuộc của làng quê) rồi trộn lẫn với những hạt gạo nếp trắng tinh.',
    minWords: 25,
    placeholder: 'Viết lại 2 câu a) và b) sau khi thay thế dấu ngoặc đơn...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Thay đúng dấu ngoặc đơn bằng cặp dấu gạch ngang hoặc cặp dấu phẩy trong câu a)',
        keywords: ['vẻ đẹp mà nàng luôn tự hào', 'nàng tiên cá'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Nàng Tiên Cá đã dùng mái tóc dài óng ả – vẻ đẹp mà nàng luôn tự hào – để đổi lấy lọ thuốc thần của mụ phù thuỷ.',
      },
      {
        id: 'c2',
        label: 'b) Thay đúng dấu ngoặc đơn bằng cặp dấu phẩy hoặc cặp dấu gạch ngang trong câu b)',
        keywords: ['món ăn quen thuộc của làng quê', 'quả trám đen'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Bà ngoại cẩn thận rửa từng quả trám đen, món ăn quen thuộc của làng quê, rồi trộn lẫn với những hạt gạo nếp trắng tinh.',
      },
    ],
    modelAnswer:
      'a) Nàng Tiên Cá đã dùng mái tóc dài óng ả – vẻ đẹp mà nàng luôn tự hào – để đổi lấy lọ thuốc thần của mụ phù thuỷ. (Hoặc dùng 2 dấu phẩy: …, vẻ đẹp mà nàng luôn tự hào, …)\n' +
      'b) Bà ngoại cẩn thận rửa từng quả trám đen, món ăn quen thuộc của làng quê, rồi trộn lẫn với những hạt gạo nếp trắng tinh. (Hoặc dùng 2 dấu gạch ngang: … – món ăn quen thuộc của làng quê – …)',
    points: 3,
    hints: {
      step1: 'Trong câu có phần chú thích ở giữa câu, ta có thể thay cặp dấu ngoặc đơn (…) bằng cặp dấu gạch ngang (– … –) hoặc cặp dấu phẩy (, …,).',
      step2: 'Nhớ giữ nguyên toàn bộ từ ngữ của câu gốc và chỉ thay thế cặp dấu câu.',
      step3: 'Viết lại trọn vẹn cả hai câu a) và b).',
    },
    rubricGuide: 'Mỗi câu chuyển đổi đúng dấu câu và giữ nguyên nội dung được 1,5 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_ltvc_p9_b4',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p9',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt: 'Viết đoạn văn ngắn (6–8 câu) miêu tả một cảnh đẹp mà em từng có dịp chiêm ngưỡng, trong đó có sử dụng đúng ít nhất 1 cặp dấu ngoặc đơn để giải thích hoặc bổ sung thông tin:',
    minWords: 50,
    placeholder: 'Viết đoạn văn 6–8 câu tả cảnh đẹp có dùng dấu ngoặc đơn (...)',
    criteria: [
      {
        id: 'c1',
        label: 'Miêu tả sinh động một cảnh đẹp em từng chiêm ngưỡng',
        keywords: ['cảnh', 'biển', 'núi', 'hồ', 'sông', 'xanh', 'nắng', 'gió', 'đẹp'],
        minMatches: 3,
        points: 1.5,
        sampleDetail: 'Tả cảnh đẹp (vịnh Hạ Long, hồ Hoàn Kiếm, bãi biển Đà Nẵng, Sa Pa...) bằng từ ngữ gợi tả giàu sức gợi.',
      },
      {
        id: 'c2',
        label: 'Sử dụng đúng cặp dấu ngoặc đơn (...) để giải thích hoặc bổ sung thông tin',
        keywords: ['(', ')'],
        minMatches: 2,
        points: 1.5,
        sampleDetail: 'Có sử dụng cặp dấu ngoặc đơn hợp lí, ví dụ: Hồ Hoàn Kiếm (còn gọi là Hồ Gươm) hoặc vịnh Hạ Long (Quảng Ninh).',
      },
    ],
    modelAnswer:
      'Kì nghỉ hè năm ngoái, em được bố mẹ đưa đi tham quan vịnh Hạ Long (tỉnh Quảng Ninh) – một trong những kì quan thiên nhiên nổi tiếng của đất nước ta. Đứng trên boong tàu, em ngỡ ngàng trước mặt biển xanh biếc mênh mông như một tấm gương khổng lồ. Hàng nghìn hòn đảo đá vôi lớn nhỏ nhấp nhô trên mặt nước với đủ hình thù kì thú như hòn Trống Mái, hòn Đỉnh Hương. Gió biển thổi lồng lộng mang theo vị mặn mòi mát rượi. Dưới ánh nắng vàng rực rỡ, làn nước trong vắt lấp lánh ánh bạc tuyệt đẹp. Chuyến đi ấy để lại trong em bao kỉ niệm khó quên và niềm tự hào sâu sắc về cảnh đẹp quê hương Việt Nam.',
    points: 3,
    hints: {
      step1: 'Chọn cảnh đẹp quen thuộc (Hồ Hoàn Kiếm, vịnh Hạ Long, biển Sầm Sơn, cầu Tràng Tiền, Sa Pa…).',
      step2: 'Dùng dấu ngoặc đơn để chú thích địa danh, tên gọi khác hoặc thông tin bổ sung ngay trong đoạn.',
      step3: 'Viết 6–8 câu mạch lạc, kết hợp cảm xúc yêu mến, tự hào.',
    },
    rubricGuide: 'Đoạn văn 6–8 câu tả cảnh sinh động (1,5 điểm) và dùng đúng dấu ngoặc đơn (1,5 điểm).',
  },

  // =========================================================================
  // PHIẾU 10: BIỆN PHÁP NHÂN HOÁ
  // =========================================================================
  {
    id: 'tv_cd_ltvc_p10_b1',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p10',
    examIds: [],
    type: 'essay',
    difficulty: 'co_ban',
    prompt:
      'Đọc 2 đoạn thơ dưới đây rồi chỉ ra các sự vật được nhân hoá cùng từ ngữ nhân hoá tương ứng:\n' +
      'a) Trong đoạn thơ của Trần Đăng Khoa: chỉ ra sự vật được nhân hoá và từ ngữ dùng để gọi/tả sự vật như người.\n' +
      'b) Trong đoạn thơ của Hoài Khánh: phân loại rõ từ ngữ “Gọi vật như gọi người” và “Tả vật như tả người”.',
    contextPassage:
      'ĐOẠN THƠ a) (Trần Đăng Khoa)\n' +
      '“Ông trời nổi lửa đằng đông\n' +
      'Bà sân vấn chiếc khăn hồng đẹp thay\n' +
      'Bố em xách điếu đi cày\n' +
      'Mẹ em tát nước nắng đầy trong khau\n' +
      'Cậu mèo đã dậy từ lâu\n' +
      'Cái tay rửa mặt, cái đầu nghiêng nghiêng.”\n\n' +
      'ĐOẠN THƠ b) (Hoài Khánh)\n' +
      '“Bác kim giờ thận trọng\n' +
      'Nhích từng li, từng li.\n' +
      'Anh kim phút lầm lì\n' +
      'Đi từng bước, từng bước.\n' +
      'Bé kim giây tinh nghịch\n' +
      'Chạy vút lên trước hàng.”',
    minWords: 25,
    placeholder: 'Trình bày rõ ràng theo từng ý a) và b)...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Chỉ đúng 3 sự vật (trời, sân, mèo) cùng từ gọi (Ông, Bà, Cậu) và từ tả (nổi lửa, vấn khăn, dậy, rửa mặt)',
        keywords: ['ông trời', 'nổi lửa', 'bà sân', 'vấn', 'cậu mèo', 'rửa mặt'],
        minMatches: 4,
        points: 1.5,
        sampleDetail: 'Ông trời (gọi: Ông; tả: nổi lửa), Bà sân (gọi: Bà; tả: vấn chiếc khăn hồng), Cậu mèo (gọi: Cậu; tả: dậy, rửa mặt, cái đầu nghiêng nghiêng).',
      },
      {
        id: 'c2',
        label: 'b) Phân biệt đúng Gọi vật như gọi người (Bác, Anh, Bé) và Tả vật như tả người (thận trọng, lầm lì, tinh nghịch, đi, chạy vút...)',
        keywords: ['bác', 'anh', 'bé', 'thận trọng', 'lầm lì', 'tinh nghịch', 'đi', 'chạy vút'],
        minMatches: 5,
        points: 1.5,
        sampleDetail: 'Gọi vật như người: Bác (kim giờ), Anh (kim phút), Bé (kim giây). Tả vật như người: thận trọng, nhích từng li; lầm lì, đi từng bước; tinh nghịch, chạy vút lên trước hàng.',
      },
    ],
    modelAnswer:
      'a) Đoạn thơ của Trần Đăng Khoa:\n' +
      '- Trời: gọi là “Ông”, tả “nổi lửa”.\n' +
      '- Sân: gọi là “Bà”, tả “vấn chiếc khăn hồng”.\n' +
      '- Mèo: gọi là “Cậu”, tả “dậy, cái tay rửa mặt, cái đầu nghiêng nghiêng”.\n' +
      'b) Đoạn thơ của Hoài Khánh:\n' +
      '- Gọi vật như gọi người: Bác (kim giờ), Anh (kim phút), Bé (kim giây).\n' +
      '- Tả vật như tả người: thận trọng, nhích từng li; lầm lì, đi từng bước; tinh nghịch, chạy vút lên trước hàng.',
    points: 3,
    hints: {
      step1: 'Trong đoạn a), “Bố em” và “Mẹ em” là người thật nên KHÔNG phải sự vật nhân hoá; chỉ có trời, sân, mèo được nhân hoá.',
      step2: 'Trong đoạn b), tách riêng từ xưng hô (Bác, Anh, Bé) với tính từ/động từ miêu tả tính cách và bước đi của 3 chiếc kim.',
      step3: 'Trình bày sạch sẽ đủ 2 ý a và b.',
    },
    rubricGuide: 'Ý a (1,5 điểm) và ý b (1,5 điểm); tổng 3 điểm.',
  },
  {
    id: 'tv_cd_ltvc_p10_b2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p10',
    examIds: [],
    type: 'convenient_calc',
    difficulty: 'van_dung',
    prompt: 'Chọn từ/cụm từ nhân hoá thích hợp điền trực tiếp vào 6 chỗ trống (1)–(6) trong các câu văn sau:',
    contextPassage:
      'CÁC CÂU VĂN VẬN DỤNG BIỆN PHÁP NHÂN HOÁ\n' +
      'Kho từ ngữ cho sẵn: che chắn, vỗ về, khoác lên, chị, nàng, khoe sắc\n' +
      'a) Những cành dâu lá (1) ............... ánh nắng chói chang, làm cho lớp cát dưới chân tôi mát rượi.\n' +
      'b) Dưới ánh trăng, dòng sông sáng rực lên, những con sóng nhỏ (2) ............... bờ cát.\n' +
      'c) Như có phép màu, mặt hồ bất ngờ (3) ............... tấm áo choàng mong manh, ánh vàng long lanh.\n' +
      'd) Khi (4) ............... Hoạ Mi cất tiếng hót vang lừng, các (5) ............... hoa trong vườn cũng bắt đầu (6) ...............',
    expression: 'Điền 6 từ ngữ nhân hoá vào 4 câu văn a–d',
    steps: [
      {
        id: 's1',
        label: 'Ô trống (1)',
        placeholder: 'Chọn từ (1)',
        acceptedAnswers: ['che chắn', 'xua tan', 'ngăn lại'],
        displayAnswer: 'che chắn',
        points: 0.5,
      },
      {
        id: 's2',
        label: 'Ô trống (2)',
        placeholder: 'Chọn từ (2)',
        acceptedAnswers: ['vỗ về', 'hôn lên', 'ôm ấp'],
        displayAnswer: 'vỗ về',
        points: 0.5,
      },
      {
        id: 's3',
        label: 'Ô trống (3)',
        placeholder: 'Chọn từ (3)',
        acceptedAnswers: ['khoác lên', 'mặc lên'],
        displayAnswer: 'khoác lên',
        points: 0.5,
      },
      {
        id: 's4',
        label: 'Ô trống (4)',
        placeholder: 'Chọn từ (4)',
        acceptedAnswers: ['chị', 'cô', 'nàng'],
        displayAnswer: 'chị',
        points: 0.5,
      },
      {
        id: 's5',
        label: 'Ô trống (5)',
        placeholder: 'Chọn từ (5)',
        acceptedAnswers: ['nàng', 'cô', 'chị'],
        displayAnswer: 'nàng',
        points: 0.5,
      },
      {
        id: 's6',
        label: 'Ô trống (6)',
        placeholder: 'Chọn từ (6)',
        acceptedAnswers: ['khoe sắc', 'lắng nghe', 'rung rinh múa hát'],
        displayAnswer: 'khoe sắc',
        points: 0.5,
      },
    ],
    points: 3,
    hints: {
      step1: 'Các ô (1), (2), (3), (6) cần động từ chỉ hoạt động của con người; ô (4), (5) cần từ gọi sự vật như gọi người.',
      step2: 'cành dâu lá → che chắn; sóng nhỏ → vỗ về; tấm áo choàng → khoác lên; Hoạ Mi / hoa → chị / nàng + khoe sắc.',
      step3: 'Đáp án: (1) che chắn; (2) vỗ về; (3) khoác lên; (4) chị; (5) nàng; (6) khoe sắc.',
    },
    rubricGuide: 'Mỗi ô trống điền đúng từ nhân hoá được 0,5 điểm (tổng 3 điểm).',
  },
  {
    id: 'tv_cd_ltvc_p10_b3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_cd_ltvc',
    lessonId: 'tv_cd_ltvc_p10',
    examIds: [],
    type: 'essay',
    difficulty: 'nang_cao',
    prompt:
      'Sử dụng biện pháp nhân hoá để viết lại 3 câu sau cho sinh động hơn và viết đoạn văn vận dụng:\n' +
      'a) Mấy con chim đang hót ríu rít trên cây.\n' +
      'b) Những cơn gió thổi nhè nhẹ trên mặt hồ nước trong xanh.\n' +
      'c) Hoa trổ từ gốc lên đến ngọn, sai chi chít.\n' +
      'd) Viết đoạn văn ngắn (5–7 câu) tả khu vườn mùa xuân hoặc đêm trăng đẹp có sử dụng ít nhất 2 hình ảnh nhân hoá.',
    minWords: 60,
    placeholder: 'Viết lại 3 câu a), b), c) có nhân hoá và viết đoạn văn 5–7 câu ở ý d)...',
    criteria: [
      {
        id: 'c1',
        label: 'a) Viết lại câu có nhân hoá đàn chim',
        keywords: ['chim', 'trò chuyện', 'ca hát', 'chú', 'cô', 'bạn', 'kể chuyện'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'Mấy chú chim đang ríu rít trò chuyện trên cành cây.',
      },
      {
        id: 'c2',
        label: 'b) Viết lại câu có nhân hoá những cơn gió',
        keywords: ['gió', 'vuốt ve', 'dạo chơi', 'chị', 'cô', 'nàng', 'mặt hồ'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'Cô gió khẽ vuốt ve mặt hồ nước trong xanh.',
      },
      {
        id: 'c3',
        label: 'c) Viết lại câu có nhân hoá những đoá hoa',
        keywords: ['hoa', 'khoe sắc', 'mỉm cười', 'nàng', 'chị', 'đua nhau'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'Những đoá hoa đua nhau khoe sắc rực rỡ từ gốc lên đến ngọn.',
      },
      {
        id: 'c4',
        label: 'd) Đoạn văn 5–7 câu tả khu vườn mùa xuân hoặc đêm trăng đẹp có >=2 hình ảnh nhân hoá',
        keywords: ['xuân', 'trăng', 'nàng', 'chị', 'ông', 'bác', 'mỉm cười', 'vươn vai', 'khoe sắc', 'thì thầm', 'nhảy múa'],
        minMatches: 3,
        points: 1.75,
        sampleDetail: 'Đoạn văn 5–7 câu mạch lạc, sử dụng tự nhiên ít nhất 2 hình ảnh nhân hoá sinh động.',
      },
    ],
    modelAnswer:
      'a) Mấy chú chim non đang ríu rít trò chuyện vui vẻ trên cành cây.\n' +
      'b) Cô gió xuân khẽ vuốt ve mặt hồ nước trong xanh.\n' +
      'c) Những nàng hoa đua nhau khoe sắc rực rỡ từ gốc lên đến ngọn.\n' +
      'd) Mùa xuân đến, khu vườn nhà em bỗng bừng tỉnh sau giấc ngủ đông dài. Nàng nắng mai dịu dàng vén màn sương mỏng, rải những sợi tơ vàng óng lên khắp vòm cây. Trên giàn, mấy chị hoa hồng đỏ thắm e ấp mỉm cười khoe bộ váy nhung rực rỡ. Đám cỏ non dưới đất vươn vai đón từng giọt sương trong vắt. Chị gió xuân thổi qua nhẹ nhàng thì thầm trò chuyện cùng hàng cây xanh mướt. Trên cành cao, mấy chú chim sâu nhảy nhót ca hát vang lừng chào đón ngày mới. Khu vườn mùa xuân thật sống động và tràn đầy sức sống!',
    points: 4,
    hints: {
      step1: 'Để nhân hoá câu văn, hãy thêm từ gọi như người (chú, cô, chị, nàng) hoặc thay động từ thường bằng hoạt động của người (trò chuyện, vuốt ve, đua nhau khoe sắc).',
      step2: 'Trong đoạn văn ý d), chọn khung cảnh khu vườn mùa xuân hoặc đêm trăng sáng và nhân hoá ít nhất 2 sự vật (trăng, gió, cây, hoa, chim…).',
      step3: 'Đọc lại bài để bảo đảm câu văn mượt mà, đủ dấu câu.',
    },
    rubricGuide: 'Viết lại sinh động 3 câu (2,25 điểm) và đoạn văn 5–7 câu có >=2 hình ảnh nhân hoá (1,75 điểm); tổng 4 điểm.',
  },
];
