import { Question } from '../../types/curriculum';
import {
  buildScienceWorksheetLesson,
  ScienceWorksheetLessonSpec,
} from './khoaHocPhieuHelpers';

const CD1_SPECS: ScienceWorksheetLessonSpec[] = [
  // =========================================================================
  // BÀI 1: TÍNH CHẤT CỦA NƯỚC VÀ NƯỚC VỚI CUỘC SỐNG
  // =========================================================================
  {
    lessonNumber: 1,
    topicId: 'kh_sgk_cd1',
    lessonId: 'kh_sgk_b1',
    fillStationName: 'Giọt nước tò mò',
    fillPrompt: 'Điền từ thích hợp vào chỗ trống để hoàn thành tính chất của nước:',
    fillBlanks: [
      {
        sentence: 'Nước là một chất lỏng trong suốt, ___.',
        displayAnswer: 'không màu, không mùi, không vị',
        acceptedAnswers: [
          'không màu, không mùi, không vị',
          'không màu không mùi không vị',
          'không màu, không mùi và không vị',
        ],
      },
      {
        sentence:
          'Nước không có hình dạng nhất định mà có hình dạng của vật chứa nó; nước chảy từ ___ và lan ra khắp mọi phía.',
        displayAnswer: 'cao xuống thấp',
        acceptedAnswers: ['cao xuống thấp', 'trên cao xuống thấp', 'nơi cao xuống nơi thấp'],
      },
    ],
    matching: {
      stationName: 'Hòa tan hay thấm qua?',
      instruction: 'Nối chất hoặc vật ở Cột A với đặc tính tương ứng của nước ở Cột B:',
      leftColumnTitle: 'Cột A — Chất / Vật',
      rightColumnTitle: 'Cột B — Đặc tính với nước',
      pairs: [
        ['Đường, muối ăn', 'Là những chất dễ dàng bị nước hòa tan.'],
        ['Dầu ăn, cát', 'Là những chất không bị nước hòa tan.'],
        ['Vải bông, giấy thấm', 'Là những vật dễ bị nước thấm qua.'],
        ['Ni-lông, tấm kính', 'Là những vật không cho nước thấm qua.'],
      ],
      rightOrder: ['p2', 'p1', 'p4', 'p3'],
    },
    tfStationName: 'Nhà bác học nhí',
    tfGroups: [
      {
        groupTitle: 'Tính chất vật lí của nước',
        statements: [
          {
            text: 'Nước có hình dạng hình cầu khi ta đổ nước vào bát dẹt.',
            isTrue: false,
            explanation:
              'Nước không có hình dạng nhất định; khi đổ vào bát dẹt, nước sẽ có hình dạng dẹt của chiếc bát.',
          },
          {
            text: 'Nước chỉ chảy theo một đường thẳng cố định, không lan ra xung quanh.',
            isTrue: false,
            explanation: 'Nước chảy từ cao xuống thấp và chảy lan ra khắp mọi phía.',
          },
          {
            text: 'Nước có thể hòa tan được súp, bột sủi vitamin C.',
            isTrue: true,
            explanation: 'Bột canh/súp và viên/bột sủi vitamin C đều dễ dàng hòa tan trong nước.',
          },
          {
            text: 'Nước thấm được qua chiếc khăn lau tay bằng vải.',
            isTrue: true,
            explanation: 'Vải là vật liệu cho nước thấm qua rất tốt nên được dùng làm khăn lau.',
          },
        ],
      },
      {
        groupTitle: 'Vai trò của nước đối với sự sống',
        statements: [
          {
            text: 'Con người có thể nhịn uống nước trong nhiều tháng mà vẫn sống khỏe mạnh.',
            isTrue: false,
            explanation:
              'Con người cần uống nước hằng ngày và không thể sống nếu thiếu nước nhiều ngày.',
          },
          {
            text: 'Động vật và thực vật chỉ cần không khí, không cần nước để duy trì sự sống.',
            isTrue: false,
            explanation: 'Cả động vật, thực vật và con người đều cần nước để duy trì sự sống.',
          },
          {
            text: 'Nước chiếm phần lớn trọng lượng cơ thể người, động vật và thực vật.',
            isTrue: true,
            explanation: 'Nước chiếm phần lớn khối lượng cơ thể mọi sinh vật sống.',
          },
          {
            text: 'Trong nông nghiệp, nước được dùng để tưới tiêu giúp cây trồng phát triển tốt.',
            isTrue: true,
            explanation: 'Cây trồng cần nước tưới để hút chất khoáng và phát triển tươi tốt.',
          },
        ],
      },
    ],
    mcqStationName: 'Thử thách trắc nghiệm',
    mcqs: [
      {
        prompt:
          'Khi đổ nước từ một chai thủy tinh hình tròn sang một chiếc bát dẹt hình vuông, nước sẽ thay đổi thế nào?',
        options: [
          'Nước vẫn giữ nguyên hình tròn của chai.',
          'Nước thay đổi hình dạng theo hình vuông dẹt của chiếc bát.',
          'Nước chuyển thành thể rắn.',
          'Nước biến mất hoàn toàn không còn hình dạng gì.',
        ],
        correct: 'B',
        explanation:
          'Nước không có hình dạng nhất định nên luôn mang hình dạng của vật chứa đựng nó.',
      },
      {
        prompt: 'Thí nghiệm nào chứng minh nước hòa tan được một số chất?',
        options: [
          'Cho đường vào cốc nước, khuấy đều và đường biến mất, nước có vị ngọt.',
          'Đổ nước lên một tấm ni-lông và thấy nước chảy tuột đi.',
          'Thả một viên đá lạnh vào cốc nước ấm thấy đá nóng chảy.',
          'Cho cát vào cốc nước, khuấy đều và thấy cát vẫn lắng ở đáy cốc.',
        ],
        correct: 'A',
        explanation:
          'Đường tan đều vào nước làm nước có vị ngọt, chứng tỏ nước hòa tan được một số chất.',
      },
    ],
    essayStationName: 'Em yêu khoa học',
    essays: [
      {
        prompt:
          'Em hãy tóm tắt lại các tính chất tự nhiên nổi bật của nước mà em đã được học trong bài.',
        modelAnswer:
          'Nước là chất lỏng trong suốt, không màu, không mùi, không vị, không có hình dạng nhất định; chảy từ cao xuống thấp và chảy lan ra khắp mọi phía; thấm qua một số vật và hòa tan một số chất.',
        criteria: [
          {
            label: 'Nêu tính chất trong suốt, không màu, không mùi, không vị, không có hình dạng nhất định',
            keywords: ['trong suốt', 'không màu', 'không mùi', 'không vị', 'hình dạng'],
            minMatches: 2,
            sampleDetail: 'Chất lỏng trong suốt, không màu, không mùi, không vị, không có hình dạng nhất định.',
          },
          {
            label: 'Nêu tính chảy từ cao xuống thấp, lan ra mọi phía, thấm qua một số vật và hòa tan một số chất',
            keywords: ['cao xuống thấp', 'lan ra', 'thấm qua', 'hòa tan'],
            minMatches: 2,
            sampleDetail: 'Chảy từ cao xuống thấp, lan ra khắp mọi phía, thấm qua một số vật và hòa tan một số chất.',
          },
        ],
      },
      {
        prompt:
          'Hãy kể tên 3 ví dụ trong cuộc sống hằng ngày thể hiện việc con người ứng dụng tính chất hòa tan của nước để chế biến món ăn hoặc đồ uống.',
        modelAnswer:
          'Ba ví dụ ứng dụng tính chất hòa tan của nước trong đời sống: hòa tan đường để pha nước chanh; hòa tan muối hoặc bột canh khi nấu canh, nấu súp; hòa tan bột sữa, trà sủi hoặc cà phê để pha đồ uống.',
        criteria: [
          {
            label: 'Nêu ví dụ hòa tan đường hoặc muối trong nấu ăn, pha chế',
            keywords: ['đường', 'nước chanh', 'muối', 'bột canh', 'nấu canh'],
            minMatches: 2,
            sampleDetail: 'Hòa tan đường pha nước chanh; hòa tan muối/bột canh khi nấu canh.',
          },
          {
            label: 'Nêu thêm ví dụ hòa tan thức uống hoặc gia vị khác',
            keywords: ['sữa', 'cà phê', 'trà', 'sủi', 'gia vị', 'nước mắm', 'đồ uống'],
            minMatches: 1,
            sampleDetail: 'Hòa tan bột sữa, trà sủi hoặc cà phê để pha đồ uống.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // BÀI 2: SỰ CHUYỂN THỂ CỦA NƯỚC VÀ VÒNG TUẦN HOÀN CỦA NƯỚC TRONG TỰ NHIÊN
  // =========================================================================
  {
    lessonNumber: 2,
    topicId: 'kh_sgk_cd1',
    lessonId: 'kh_sgk_b2',
    fillStationName: 'Hành trình chuyển thể',
    fillPrompt: 'Điền từ thích hợp vào chỗ trống để hoàn thành kiến thức khoa học:',
    fillBlanks: [
      {
        sentence:
          'Khi ta lấy một viên nước đá (thể rắn) ra ngoài nhiệt độ phòng, sau vài phút đá sẽ biến thành nước (thể lỏng), đây gọi là hiện tượng ___.',
        displayAnswer: 'nóng chảy',
        acceptedAnswers: ['nóng chảy', 'sự nóng chảy'],
      },
      {
        sentence:
          'Trong tự nhiên, hơi nước bay lên cao gặp lạnh ngưng tụ thành những giọt nước nhỏ li ti tạo thành mây trắng. Các giọt nước lớn dần tạo thành ___ rồi rơi xuống đất tạo thành mưa.',
        displayAnswer: 'đám mây đen',
        acceptedAnswers: ['đám mây đen', 'mây đen', 'những đám mây đen'],
      },
    ],
    matching: {
      stationName: 'Ghép mảnh chuyển thể',
      instruction: 'Nối quá trình chuyển thể ở Cột A với hiện tượng tương ứng ở Cột B:',
      leftColumnTitle: 'Cột A — Quá trình chuyển thể',
      rightColumnTitle: 'Cột B — Hiện tượng tương ứng',
      pairs: [
        ['Thể lỏng chuyển sang thể rắn', 'Đông đặc (ví dụ: nước làm thành đá trong tủ lạnh).'],
        ['Thể rắn chuyển sang thể lỏng', 'Nóng chảy (ví dụ: nước đá tan ra thành nước).'],
        ['Thể lỏng chuyển sang thể khí', 'Bay hơi (ví dụ: phơi quần áo ướt dưới ánh nắng).'],
        ['Thể khí chuyển sang thể lỏng', 'Ngưng tụ (ví dụ: hơi nước bám vào thành ngoài cốc đá).'],
      ],
      rightOrder: ['p2', 'p1', 'p4', 'p3'],
    },
    tfStationName: 'Đúng sai cùng mây nhỏ',
    tfGroups: [
      {
        groupTitle: 'Các thể của nước',
        statements: [
          {
            text: 'Nước chỉ có thể tồn tại ở thể lỏng và thể khí, không tồn tại ở thể rắn.',
            isTrue: false,
            explanation: 'Nước tồn tại ở cả ba thể: rắn (nước đá, băng), lỏng và khí (hơi nước).',
          },
          {
            text: 'Sương đọng trên lá vào sáng sớm là biểu hiện của hiện tượng ngưng tụ.',
            isTrue: true,
            explanation: 'Hơi nước trong không khí gặp lạnh ban đêm ngưng tụ thành các giọt sương trên lá.',
          },
          {
            text: 'Khi đun sôi nước, khói trắng bốc lên từ vòi ấm chính là hơi nước đang bay hơi.',
            isTrue: true,
            explanation:
              'Nước đun sôi bay hơi mạnh gặp không khí mát bên ngoài tạo làn hơi trắng bốc lên từ vòi ấm.',
          },
          {
            text: 'Nước đóng băng ở Bắc Cực là nước tồn tại ở thể khí.',
            isTrue: false,
            explanation: 'Nước đóng băng ở Bắc Cực tồn tại ở thể rắn.',
          },
        ],
      },
      {
        groupTitle: 'Vòng tuần hoàn của nước trong tự nhiên',
        statements: [
          {
            text: 'Nước mưa rơi xuống đất sẽ ngấm xuống đất hoặc chảy ra sông, hồ, biển.',
            isTrue: true,
            explanation: 'Nước mưa rơi xuống tạo thành nước ngầm hoặc chảy ra ao, hồ, sông, suối, biển.',
          },
          {
            text: 'Nước trong tự nhiên không bao giờ biến mất mà chuyển từ thể này sang thể khác liên tục.',
            isTrue: true,
            explanation: 'Nước luân chuyển liên tục qua các thể trong vòng tuần hoàn của tự nhiên.',
          },
          {
            text: 'Mặt Trời không đóng vai trò gì trong vòng tuần hoàn của nước.',
            isTrue: false,
            explanation:
              'Mặt Trời cung cấp nhiệt làm nước ở sông, hồ, biển bay hơi, khởi đầu vòng tuần hoàn của nước.',
          },
          {
            text: 'Hơi nước gặp khí lạnh ở trên cao sẽ ngưng tụ tạo thành những đám mây.',
            isTrue: true,
            explanation: 'Hơi nước bay lên cao gặp lạnh ngưng tụ thành các giọt nước nhỏ tạo thành mây.',
          },
        ],
      },
    ],
    mcqStationName: 'Thám hiểm vòng tuần hoàn',
    mcqs: [
      {
        prompt:
          'Khi lau bảng bằng giẻ ẩm, chỉ một lát sau bảng khô ráo. Hiện tượng này xảy ra do sự chuyển thể nào của nước?',
        options: ['Đông đặc.', 'Nóng chảy.', 'Bay hơi.', 'Ngưng tụ.'],
        correct: 'C',
        explanation: 'Nước lỏng trên mặt bảng bay hơi thành hơi nước vào không khí làm bảng khô ráo.',
      },
      {
        prompt: 'Những giọt nước li ti bám ở thành ngoài của cốc nước đá lạnh được hình thành do hiện tượng nào?',
        options: [
          'Ngưng tụ hơi nước có sẵn trong không khí xung quanh cốc.',
          'Nước từ trong lòng cốc thấm ngược qua thành thủy tinh ra ngoài.',
          'Nước đá trong cốc tan ra ngoài.',
          'Sự bay hơi của nước lạnh bên trong cốc.',
        ],
        correct: 'A',
        explanation:
          'Hơi nước có sẵn trong không khí gặp thành cốc lạnh nên ngưng tụ thành các giọt nước nhỏ bám bên ngoài.',
      },
    ],
    essayStationName: 'Góc tư duy',
    essays: [
      {
        prompt:
          'Em hãy mô tả bằng lời các bước chuyển thể từ thể rắn sang thể lỏng và từ thể lỏng sang thể khí của nước.',
        modelAnswer:
          'Từ thể rắn sang thể lỏng: khi nhiệt độ tăng lên (để nước đá ở nhiệt độ phòng), nước đá tan ra thành nước lỏng gọi là hiện tượng nóng chảy. Từ thể lỏng sang thể khí: khi đun nóng hoặc dưới ánh nắng mặt trời, nước lỏng hóa thành hơi nước gọi là hiện tượng bay hơi.',
        criteria: [
          {
            label: 'Mô tả đúng sự chuyển từ thể rắn sang thể lỏng (nóng chảy)',
            keywords: ['rắn', 'lỏng', 'nóng chảy'],
            minMatches: 2,
            sampleDetail: 'Nước ở thể rắn gặp nhiệt độ cao hơn sẽ nóng chảy thành thể lỏng.',
          },
          {
            label: 'Mô tả đúng sự chuyển từ thể lỏng sang thể khí (bay hơi)',
            keywords: ['lỏng', 'khí', 'bay hơi', 'hơi nước'],
            minMatches: 2,
            sampleDetail: 'Nước ở thể lỏng khi đun nóng hoặc phơi nắng sẽ bay hơi thành thể khí.',
          },
        ],
      },
      {
        prompt:
          'Tại sao hiện tượng mưa, bay hơi và ngưng tụ của nước trong tự nhiên lại được gọi là "vòng tuần hoàn"? Hãy giải thích ngắn gọn theo ý hiểu của em.',
        modelAnswer:
          'Gọi là vòng tuần hoàn vì nước ở sông, hồ, biển bay hơi thành hơi nước, lên cao gặp lạnh ngưng tụ thành mây rồi rơi xuống đất thành mưa; nước mưa lại chảy về sông, hồ, biển và tiếp tục bay hơi. Quá trình này diễn ra lặp đi lặp lại liên tục, khép kín.',
        criteria: [
          {
            label: 'Nêu đủ các mắt xích bay hơi → ngưng tụ thành mây → mưa rơi → quay về sông, hồ, biển',
            keywords: ['bay hơi', 'ngưng tụ', 'mây', 'mưa'],
            minMatches: 3,
            sampleDetail: 'Nước bay hơi → ngưng tụ thành mây → rơi thành mưa → quay lại sông, hồ, biển.',
          },
          {
            label: 'Giải thích quá trình lặp đi lặp lại liên tục khép kín',
            keywords: ['lặp đi lặp lại', 'liên tục', 'khép kín', 'quay trở lại'],
            minMatches: 1,
            sampleDetail: 'Quá trình diễn ra lặp đi lặp lại liên tục tạo thành vòng khép kín.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // BÀI 3: SỰ Ô NHIỄM VÀ BẢO VỆ NGUỒN NƯỚC. MỘT SỐ CÁCH LÀM SẠCH NƯỚC
  // =========================================================================
  {
    lessonNumber: 3,
    topicId: 'kh_sgk_cd1',
    lessonId: 'kh_sgk_b3',
    fillStationName: 'Hiệp sĩ bảo vệ nước',
    fillPrompt: 'Điền từ thích hợp vào chỗ trống để hoàn thành thông điệp bảo vệ nước:',
    fillBlanks: [
      {
        sentence:
          'Nguồn nước bị ___ khi có các dấu hiệu như có màu lạ, có mùi hôi tanh, chứa nhiều chất bẩn hoặc vi sinh vật gây hại vượt quá mức cho phép.',
        displayAnswer: 'ô nhiễm',
        acceptedAnswers: ['ô nhiễm'],
      },
      {
        sentence:
          'Để có nước uống trực tiếp an toàn cho cơ thể, chúng ta cần đem nước đã lọc sạch đi ___ để tiêu diệt hoàn toàn vi khuẩn có hại.',
        displayAnswer: 'đun sôi',
        acceptedAnswers: ['đun sôi', 'đun sôi để nguội', 'nấu sôi'],
      },
    ],
    matching: {
      stationName: 'Thử tài làm sạch',
      instruction: 'Nối phương pháp làm sạch nước ở Cột A với công dụng chính tương ứng ở Cột B:',
      leftColumnTitle: 'Cột A — Phương pháp làm sạch',
      rightColumnTitle: 'Cột B — Công dụng chính',
      pairs: [
        ['Lọc nước', 'Loại bỏ các chất không tan (như đất, cát, sỏi, bông) có trong nước.'],
        ['Khử trùng bằng hóa chất', 'Tiêu diệt vi khuẩn và mầm bệnh trong nước bằng lượng hóa chất khử trùng phù hợp.'],
        ['Đun sôi nước', 'Tiêu diệt vi khuẩn dưới tác dụng của nhiệt độ cao khi nước đạt 100°C.'],
        ['Sử dụng máy lọc nước RO', 'Tiêu diệt hầu hết vi khuẩn và loại bỏ các chất độc hại siêu nhỏ để uống trực tiếp.'],
      ],
      rightOrder: ['p4', 'p1', 'p3', 'p2'],
    },
    tfStationName: 'Đúng sai cùng giọt nước sạch',
    tfGroups: [
      {
        groupTitle: 'Nguyên nhân gây ô nhiễm và hậu quả',
        statements: [
          {
            text: 'Xả nước thải công nghiệp trực tiếp xuống sông hồ giúp cung cấp dinh dưỡng cho cá.',
            isTrue: false,
            explanation: 'Nước thải công nghiệp chứa hóa chất độc hại gây ô nhiễm nguồn nước và làm chết cá.',
          },
          {
            text: 'Nước bị ô nhiễm có thể truyền các bệnh về đường tiêu hóa, bệnh da liễu cho con người.',
            isTrue: true,
            explanation: 'Dùng nước ô nhiễm dễ mắc các bệnh tả, lị, tiêu chảy và bệnh ngoài da.',
          },
          {
            text: 'Sử dụng thuốc trừ sâu hóa chất bừa bãi trong nông nghiệp là nguyên nhân gây ô nhiễm nước ngầm.',
            isTrue: true,
            explanation: 'Thuốc trừ sâu ngấm dần xuống đất làm ô nhiễm mạch nước ngầm.',
          },
          {
            text: 'Cá chết hàng loạt là một trong những biểu hiện nguồn nước bị ô nhiễm nặng.',
            isTrue: true,
            explanation: 'Nguồn nước nhiễm độc nặng khiến cá và các sinh vật thủy sinh chết hàng loạt.',
          },
        ],
      },
      {
        groupTitle: 'Cách bảo vệ và làm sạch nước',
        statements: [
          {
            text: 'Nước sau khi lọc qua màng cát sỏi đã hoàn toàn sạch vi khuẩn và có thể uống trực tiếp không cần đun sôi.',
            isTrue: false,
            explanation:
              'Lọc qua cát sỏi chỉ loại bỏ cặn bẩn không tan, vẫn còn vi khuẩn nên cần đun sôi trước khi uống.',
          },
          {
            text: 'Tiết kiệm nước bằng cách tắt vòi nước khi không sử dụng là hành động bảo vệ nguồn tài nguyên nước.',
            isTrue: true,
            explanation: 'Khóa vòi nước khi không dùng giúp tránh lãng phí và bảo vệ nguồn nước sạch.',
          },
          {
            text: 'Mỗi chúng ta cần chung tay dọn rác thải ven bờ sông, kênh rạch để giữ sạch nguồn nước.',
            isTrue: true,
            explanation: 'Thu gom rác ven bờ ngăn rác phân hủy trôi xuống làm bẩn dòng nước.',
          },
          {
            text: 'Đổ dầu mỡ thừa xuống bồn rửa bát không gây ảnh hưởng gì đến hệ thống nước thải.',
            isTrue: false,
            explanation: 'Dầu mỡ thừa bám vào ống cống gây tắc nghẽn và làm ô nhiễm nguồn nước thải.',
          },
        ],
      },
    ],
    mcqStationName: 'Nhà thông thái nhí',
    mcqs: [
      {
        prompt: 'Hành động nào dưới đây là nguyên nhân trực tiếp gây ô nhiễm nguồn nước sông ngòi?',
        options: [
          'Trồng thêm nhiều cây xanh ven bờ sông để giữ đất.',
          'Xả chất thải sinh hoạt, rác thải nhựa và hóa chất độc hại bừa bãi xuống dòng sông.',
          'Sử dụng tiết kiệm nước trong sinh hoạt hằng ngày.',
          'Tuyên truyền cho mọi người bảo vệ môi trường nước.',
        ],
        correct: 'B',
        explanation:
          'Xả rác thải nhựa, chất thải sinh hoạt và hóa chất chưa xử lí xuống sông làm ô nhiễm trực tiếp nguồn nước.',
      },
      {
        prompt:
          'Để làm sạch nước đục chứa nhiều bùn đất cát thành nước trong không còn cặn bẩn, bước đầu tiên em cần thực hiện phương pháp nào?',
        options: [
          'Đun sôi nước trên bếp gas.',
          'Cho hóa chất khử trùng vào cốc nước.',
          'Lọc nước qua một bình lọc chứa bông, cát và sỏi.',
          'Đổ nước ra một cái bát và phơi nắng dưới ánh mặt trời.',
        ],
        correct: 'C',
        explanation: 'Lọc qua cát, sỏi, bông giúp giữ lại cặn bẩn bùn đất không tan để nước trong hơn.',
      },
    ],
    essayStationName: 'Sáng kiến xanh',
    essays: [
      {
        prompt:
          'Thế nào là nguồn nước bị ô nhiễm? Em hãy nêu ít nhất 3 biểu hiện của nguồn nước bị ô nhiễm mà em có thể nhận biết bằng mắt hoặc mũi.',
        modelAnswer:
          'Nguồn nước bị ô nhiễm là nguồn nước chứa nhiều chất bẩn, vi khuẩn hoặc hóa chất độc hại vượt mức cho phép gây hại cho sinh vật. Ba biểu hiện dễ nhận biết: nước có màu lạ đục ngầu, nước có mùi hôi tanh khó chịu, trên mặt nước có nhiều rác thải hoặc váng bẩn nổi lên.',
        criteria: [
          {
            label: 'Giải thích đúng khái niệm nguồn nước bị ô nhiễm',
            keywords: ['chất bẩn', 'vi khuẩn', 'hóa chất', 'gây hại', 'vượt mức'],
            minMatches: 1,
            sampleDetail: 'Nước chứa chất bẩn, vi khuẩn hoặc hóa chất gây hại cho sức khỏe sinh vật.',
          },
          {
            label: 'Nêu đủ 3 biểu hiện nhận biết bằng mắt hoặc mũi',
            keywords: ['màu', 'đục', 'mùi', 'hôi', 'tanh', 'rác'],
            minMatches: 3,
            sampleDetail: 'Nước có màu lạ đục ngầu, mùi hôi tanh, chứa nhiều rác thải nổi.',
          },
        ],
      },
      {
        prompt:
          'Nhà bạn Nam sống gần một con sông nhỏ đang có hiện tượng rác thải nổi lềnh bềnh. Em hãy đề xuất 2 hành động cụ thể để giúp Nam và mọi người xung quanh bảo vệ nguồn nước con sông đó.',
        modelAnswer:
          'Hai hành động cụ thể cho Nam: Thứ nhất, tuyên truyền nhắc nhở mọi người bỏ rác đúng nơi quy định, không vứt rác xuống lòng sông; Thứ hai, cùng gia đình và hàng xóm tổ chức thu gom, dọn dẹp rác thải ven bờ sông định kì.',
        criteria: [
          {
            label: 'Đề xuất không vứt rác xuống sông / tuyên truyền bỏ rác đúng nơi quy định',
            keywords: ['tuyên truyền', 'bỏ rác đúng nơi', 'không vứt rác', 'không xả rác'],
            minMatches: 1,
            sampleDetail: 'Tuyên truyền mọi người bỏ rác đúng nơi quy định, không xả rác xuống sông.',
          },
          {
            label: 'Đề xuất hành động dọn dẹp, thu gom rác ven bờ sông',
            keywords: ['dọn', 'thu gom', 'vớt rác', 'vệ sinh', 'ven bờ'],
            minMatches: 1,
            sampleDetail: 'Cùng mọi người tham gia dọn dẹp, thu gom rác thải ven bờ sông.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // BÀI 4: KHÔNG KHÍ CÓ Ở ĐÂU? TÍNH CHẤT VÀ THÀNH PHẦN CỦA KHÔNG KHÍ
  // =========================================================================
  {
    lessonNumber: 4,
    topicId: 'kh_sgk_cd1',
    lessonId: 'kh_sgk_b4',
    fillStationName: 'Khí xung quanh ta',
    fillPrompt: 'Điền từ thích hợp vào chỗ trống để hoàn thành kiến thức khoa học:',
    fillBlanks: [
      {
        sentence: 'Không khí có ở xung quanh mọi vật và có ở mọi ___ bên trong các vật.',
        displayAnswer: 'chỗ rỗng',
        acceptedAnswers: ['chỗ rỗng', 'khoảng rỗng'],
      },
      {
        sentence:
          'Thành phần của không khí gồm hai khí chính là khí ô-xi duy trì sự sống và khí ___ chiếm tỉ lệ lớn nhất (khoảng 78%).',
        displayAnswer: 'ni-tơ',
        acceptedAnswers: ['ni-tơ', 'ni tơ', 'nitơ', 'nitrogen'],
      },
    ],
    matching: {
      stationName: 'Phân chia tỉ lệ khí',
      instruction: 'Ghép thành phần không khí ở Cột A với đặc điểm/tỉ lệ tương ứng ở Cột B:',
      leftColumnTitle: 'Cột A — Thành phần không khí',
      rightColumnTitle: 'Cột B — Đặc điểm / Tỉ lệ',
      pairs: [
        ['Khí ni-tơ (nitrogen)', 'Chiếm khoảng 78% thể tích không khí, là thành phần khí nhiều nhất.'],
        ['Khí ô-xi (oxygen)', 'Chiếm khoảng 21% thể tích không khí, vô cùng cần thiết cho hô hấp và sự cháy.'],
        ['Khí các-bô-níc (carbon dioxide)', 'Có tỉ lệ rất nhỏ, là khí do con người và động vật thải ra khi thở.'],
        ['Hơi nước, bụi', 'Là những thành phần phụ có hàm lượng thay đổi tùy điều kiện môi trường.'],
      ],
      rightOrder: ['p2', 'p4', 'p1', 'p3'],
    },
    tfStationName: 'Tính chất không khí',
    tfGroups: [
      {
        groupTitle: 'Sự tồn tại và tính chất của không khí',
        statements: [
          {
            text: 'Không khí trong suốt, không màu, không mùi, không vị nên ta không thể nhìn thấy bằng mắt thường.',
            isTrue: true,
            explanation: 'Không khí trong suốt, không màu, không mùi, không vị.',
          },
          {
            text: 'Khi ta thổi vào bóng một quả bóng bay, quả bóng căng phồng chứng tỏ không khí có hình dạng quả bóng.',
            isTrue: true,
            explanation: 'Không khí không có hình dạng nhất định mà có hình dạng của vật chứa nó.',
          },
          {
            text: 'Trong một chai thủy tinh rỗng đậy nút kín hoàn toàn không chứa bất kỳ thứ gì, kể cả không khí.',
            isTrue: false,
            explanation: 'Bên trong chiếc chai trông có vẻ rỗng thực chất vẫn chứa đầy không khí.',
          },
          {
            text: 'Không khí có thể bị nén lại làm cho thể tích giảm đi hoặc giãn ra làm thể tích tăng lên.',
            isTrue: true,
            explanation: 'Không khí có tính chất bị nén lại hoặc giãn ra khi chịu tác động lực.',
          },
        ],
      },
      {
        groupTitle: 'Thành phần của không khí',
        statements: [
          {
            text: 'Khí ô-xi là thành phần chiếm tỉ lệ lớn nhất trong bầu khí quyển Trái Đất.',
            isTrue: false,
            explanation: 'Khí ni-tơ mới chiếm tỉ lệ lớn nhất (khoảng 78%), còn khí ô-xi chiếm khoảng 21%.',
          },
          {
            text: 'Khói bụi và hơi nước cũng là một phần tạo nên các thành phần có trong không khí xung quanh ta.',
            isTrue: true,
            explanation: 'Ngoài ni-tơ và ô-xi, không khí còn có khí các-bô-níc, hơi nước, bụi...',
          },
          {
            text: 'Nếu bầu không khí chỉ có khí ô-xi mà không có khí ni-tơ thì sự cháy sẽ xảy ra vô cùng mãnh liệt dữ dội.',
            isTrue: true,
            explanation: 'Ô-xi duy trì sự cháy, còn ni-tơ giúp làm dịu, hạn chế tốc độ cháy quá mạnh.',
          },
          {
            text: 'Khí các-bô-níc là chất khí duy trì và kích thích sự cháy diễn ra mạnh hơn.',
            isTrue: false,
            explanation: 'Khí các-bô-níc không duy trì sự cháy mà dùng để dập tắt lửa.',
          },
        ],
      },
    ],
    mcqStationName: 'Thí nghiệm vui',
    mcqs: [
      {
        prompt:
          'Thí nghiệm dùng ngón tay bịt kín đầu kim của ống tiêm rồi ấn ruột bơm tiêm vào sâu (thấy ruột bơm di chuyển vào một đoạn) chứng tỏ tính chất nào của không khí?',
        options: [
          'Không khí có thể bị nén lại.',
          'Không khí không có hình dạng nhất định.',
          'Không khí có màu trắng mờ.',
          'Không khí có thể biến thành thể lỏng.',
        ],
        correct: 'A',
        explanation: 'Ấn ruột bơm làm thể tích không khí bên trong giảm đi, chứng tỏ không khí có thể bị nén lại.',
      },
      {
        prompt:
          'Trong hai thành phần khí chính của bầu khí quyển Trái Đất, khí ni-tơ và khí ô-xi chiếm tổng tỉ lệ khoảng bao nhiêu phần trăm?',
        options: ['Chiếm khoảng 50%.', 'Chiếm khoảng 99%.', 'Chiếm khoảng 10%.', 'Chiếm khoảng 75%.'],
        correct: 'B',
        explanation: 'Khí ni-tơ (khoảng 78%) cộng khí ô-xi (khoảng 21%) chiếm khoảng 99% thể tích không khí.',
      },
    ],
    essayStationName: 'Nhà khoa học thực nghiệm',
    essays: [
      {
        prompt:
          'Em hãy mô tả lại một thí nghiệm đơn giản trong sách giáo khoa để chứng minh tính chất: "Không khí có thể bị nén lại hoặc giãn ra".',
        modelAnswer:
          'Dùng một chiếc bơm kim tiêm nhựa đã tháo kim. Bịt chặt đầu bơm bằng ngón tay rồi ấn pít-tông vào trong, ta thấy pít-tông dịch chuyển được một đoạn ngắn chứng tỏ không khí bị nén lại. Khi thả tay ấn pít-tông ra, pít-tông tự đẩy lùi về vị trí cũ chứng tỏ không khí giãn ra.',
        criteria: [
          {
            label: 'Nêu dụng cụ ống tiêm / bơm tiêm bịt kín đầu và thao tác ấn vào (nén lại)',
            keywords: ['bơm', 'ống tiêm', 'bịt', 'ấn', 'nén'],
            minMatches: 3,
            sampleDetail: 'Dùng bơm tiêm bịt kín đầu rồi ấn ruột bơm vào thấy không khí bị nén lại.',
          },
          {
            label: 'Nêu hiện tượng thả tay ra ruột bơm bật lại (giãn ra)',
            keywords: ['thả tay', 'lùi', 'đẩy', 'vị trí cũ', 'giãn ra'],
            minMatches: 2,
            sampleDetail: 'Thả tay ra pít-tông đẩy lùi về vị trí cũ chứng tỏ không khí giãn ra.',
          },
        ],
      },
      {
        prompt:
          'Hãy giải thích vì sao khi ta dìm một chiếc cốc thủy tinh úp ngược thẳng đứng xuống chậu nước, nước lại không tràn đầy vào trong chiếc cốc?',
        modelAnswer:
          'Vì bên trong chiếc cốc úp ngược đã chứa đầy không khí. Không khí chiếm không gian bên trong lòng cốc và đẩy cản lại nên nước không thể tràn đầy vào trong cốc.',
        criteria: [
          {
            label: 'Nêu được bên trong cốc đã chứa sẵn không khí',
            keywords: ['trong cốc', 'chứa', 'không khí'],
            minMatches: 2,
            sampleDetail: 'Bên trong chiếc cốc úp ngược đã chứa đầy không khí.',
          },
          {
            label: 'Giải thích không khí chiếm chỗ/không gian nên cản nước tràn vào',
            keywords: ['chiếm chỗ', 'chiếm không gian', 'cản', 'không cho nước'],
            minMatches: 1,
            sampleDetail: 'Không khí chiếm không gian bên trong nên cản không cho nước tràn đầy vào cốc.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // BÀI 5: VAI TRÒ CỦA KHÔNG KHÍ VÀ BẢO VỆ BẦU KHÔNG KHÍ TRONG LÀNH
  // =========================================================================
  {
    lessonNumber: 5,
    topicId: 'kh_sgk_cd1',
    lessonId: 'kh_sgk_b5',
    fillStationName: 'Hơi thở cuộc sống',
    fillPrompt: 'Điền từ thích hợp vào chỗ trống để hoàn thành kiến thức bài học:',
    fillBlanks: [
      {
        sentence:
          'Con người, động vật và thực vật đều cần khí ___ có trong không khí để thực hiện quá trình hô hấp duy trì sự sống.',
        displayAnswer: 'ô-xi',
        acceptedAnswers: ['ô-xi', 'ô xi', 'oxi', 'oxygen'],
      },
      {
        sentence:
          'Trong thí nghiệm úp cốc thủy tinh lên ngọn nến đang cháy, nến tắt sau vài giây vì lượng khí ô-xi duy trì ___ trong cốc đã bị tiêu hao hết.',
        displayAnswer: 'sự cháy',
        acceptedAnswers: ['sự cháy'],
      },
    ],
    matching: {
      stationName: 'Kết nối hành động',
      instruction: 'Nối hoạt động ở Cột A với ảnh hưởng tương ứng của nó ở Cột B:',
      leftColumnTitle: 'Cột A — Hoạt động',
      rightColumnTitle: 'Cột B — Ảnh hưởng tới không khí',
      pairs: [
        ['Trồng nhiều cây xanh xung quanh nhà', 'Giúp lọc bụi bẩn, cung cấp khí ô-xi cho bầu không khí luôn trong lành.'],
        ['Đốt rơm rạ, rác thải bừa bãi', 'Gây ra khói bụi mù mịt, làm giảm tầm nhìn và ảnh hưởng xấu đến đường hô hấp.'],
        ['Sử dụng năng lượng mặt trời, xe điện', 'Giải pháp sạch giúp giảm thiểu lượng khí thải nhà kính ra môi trường.'],
        ['Khói bụi từ nhà máy, xe cộ', 'Tạo ra lượng lớn khí độc hại và bụi bẩn làm ô nhiễm nghiêm trọng không khí.'],
      ],
      rightOrder: ['p4', 'p1', 'p2', 'p3'],
    },
    tfStationName: 'Bảo vệ bầu trời xanh',
    tfGroups: [
      {
        groupTitle: 'Vai trò của không khí đối với sự cháy và sự sống',
        statements: [
          {
            text: 'Ngọn nến sẽ cháy mãi mãi dưới một chiếc cốc thủy tinh úp ngược kín bưng.',
            isTrue: false,
            explanation: 'Nến sẽ tắt sau vài giây khi khí ô-xi bên trong cốc đã cháy hết.',
          },
          {
            text: 'Khí ô-xi là chất khí vô cùng quan trọng duy trì hô hấp của sinh vật trên Trái Đất.',
            isTrue: true,
            explanation: 'Con người, động vật và thực vật đều cần khí ô-xi để hô hấp duy trì sự sống.',
          },
          {
            text: 'Người ta sục không khí vào bể cá cảnh để cung cấp thêm khí các-bô-níc cho cá thở.',
            isTrue: false,
            explanation: 'Sục khí vào bể cá là để cung cấp thêm khí ô-xi hòa tan cho cá hô hấp.',
          },
          {
            text: 'Để dập tắt một đám cháy nhỏ, người ta có thể phủ một tấm chăn ướt lên đám cháy để ngăn không khí.',
            isTrue: true,
            explanation: 'Phủ chăn ướt ngăn không cho khí ô-xi tiếp xúc với ngọn lửa giúp dập tắt đám cháy.',
          },
        ],
      },
      {
        groupTitle: 'Ô nhiễm không khí và bảo vệ môi trường',
        statements: [
          {
            text: 'Ô nhiễm không khí gây ra các bệnh về đường hô hấp, bệnh về mắt cho con người.',
            isTrue: true,
            explanation: 'Hít thở không khí nhiều khói bụi dễ gây viêm phổi, hen suyễn, đau mắt đỏ.',
          },
          {
            text: 'Trồng cây xanh ven đường không có tác dụng gì trong việc ngăn cản bụi bẩn.',
            isTrue: false,
            explanation: 'Tán lá cây xanh giúp chắn bụi, lọc không khí và tạo khí ô-xi.',
          },
          {
            text: 'Việc quét dọn đường phố, thu gom rác đúng nơi quy định góp phần giữ bầu không khí sạch.',
            isTrue: true,
            explanation: 'Giữ vệ sinh môi trường giúp hạn chế mùi hôi, bụi bẩn và vi khuẩn trong không khí.',
          },
          {
            text: 'Bếp than tổ ong tỏa ra khí độc hại nên không nên sử dụng trong phòng kín.',
            isTrue: true,
            explanation: 'Đốt than tổ ong sinh khí độc rất nguy hiểm tính mạng nếu dùng trong phòng kín.',
          },
        ],
      },
    ],
    mcqStationName: 'Thử tài phán đoán',
    mcqs: [
      {
        prompt: 'Chất khí nào có vai trò duy trì sự cháy và cần thiết cho hô hấp của sinh vật?',
        options: ['Khí ni-tơ.', 'Khí ô-xi.', 'Khí các-bô-níc.', 'Hơi nước.'],
        correct: 'B',
        explanation: 'Khí ô-xi vừa duy trì sự cháy vừa cần thiết cho sự hô hấp của sinh vật.',
      },
      {
        prompt: 'Biện pháp nào thiết thực nhất giúp giảm thiểu ô nhiễm không khí ở các đô thị lớn hiện nay?',
        options: [
          'Tăng cường sử dụng bếp than tổ ong để tiết kiệm gas.',
          'Khuyến khích người dân đi bộ, đi xe đạp hoặc sử dụng các phương tiện giao thông công cộng như xe buýt điện.',
          'Chặt bớt cây xanh ven đường để lấy chỗ đỗ xe.',
          'Đốt rác thải ngay tại vỉa hè cho nhanh sạch gọn.',
        ],
        correct: 'B',
        explanation: 'Đi bộ, đi xe đạp, xe buýt điện giúp giảm đáng kể khói bụi và khí thải giao thông.',
      },
    ],
    essayStationName: 'Ý tưởng xanh',
    essays: [
      {
        prompt:
          'Em hãy giải thích vì sao khi ngủ chúng mình không nên đóng kín cửa phòng và không nên để quá nhiều chậu cây xanh trong phòng ngủ vào ban đêm?',
        modelAnswer:
          'Vào ban đêm, cây xanh ngừng quang hợp nhưng vẫn hô hấp (hút khí ô-xi và thải ra khí các-bô-níc). Nếu đóng kín cửa phòng và để nhiều cây xanh, cây sẽ tranh khí ô-xi với người và thải nhiều khí các-bô-níc làm phòng ngột ngạt, thiếu ô-xi, gây hại sức khỏe.',
        criteria: [
          {
            label: 'Giải thích ban đêm cây ngừng quang hợp và vẫn hô hấp (lấy ô-xi, thải các-bô-níc)',
            keywords: ['ban đêm', 'hô hấp', 'ô-xi', 'các-bô-níc'],
            minMatches: 3,
            sampleDetail: 'Ban đêm cây ngừng quang hợp, chỉ hô hấp lấy khí ô-xi và thải khí các-bô-níc.',
          },
          {
            label: 'Nêu hậu quả phòng kín bị thiếu khí ô-xi, ngột ngạt, khó thở',
            keywords: ['thiếu', 'ngột ngạt', 'khó thở', 'nguy hiểm', 'hại'],
            minMatches: 1,
            sampleDetail: 'Đóng kín cửa sẽ gây thiếu ô-xi, ngột ngạt, ảnh hưởng xấu đến giấc ngủ và sức khỏe.',
          },
        ],
      },
      {
        prompt:
          'Em hãy đề xuất 3 việc làm cụ thể, thiết thực mà học sinh lớp 4 tụi mình có thể thực hiện hằng ngày để cùng nhau bảo vệ bầu không khí quanh trường học luôn trong lành.',
        modelAnswer:
          'Ba việc làm bảo vệ không khí ở trường: Vứt rác đúng nơi quy định và không đốt rác lá cây bừa bãi; tích cực trồng và chăm sóc cây xanh ở bồn hoa sân trường; tham gia quét dọn lớp học, sân trường sạch sẽ để giảm bụi bẩn.',
        criteria: [
          {
            label: 'Nêu việc làm bỏ rác đúng nơi quy định / không đốt rác',
            keywords: ['rác', 'đúng nơi', 'không đốt'],
            minMatches: 1,
            sampleDetail: 'Vứt rác đúng nơi quy định, không đốt rác bừa bãi.',
          },
          {
            label: 'Nêu việc làm trồng/chăm sóc cây xanh và quét dọn vệ sinh trường lớp',
            keywords: ['cây xanh', 'tưới cây', 'chăm sóc', 'quét dọn', 'vệ sinh'],
            minMatches: 2,
            sampleDetail: 'Chăm sóc cây xanh và quét dọn sân trường, lớp học sạch sẽ.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // BÀI 6: GIÓ, BÃO VÀ PHÒNG CHỐNG BÃO
  // =========================================================================
  {
    lessonNumber: 6,
    topicId: 'kh_sgk_cd1',
    lessonId: 'kh_sgk_b6',
    fillStationName: 'Làn gió bay xa',
    fillPrompt: 'Điền từ thích hợp vào chỗ trống để hoàn thành kiến thức tự nhiên:',
    fillBlanks: [
      {
        sentence: 'Sự chuyển động của không khí từ ___ tạo ra gió trong tự nhiên.',
        displayAnswer: 'nơi lạnh đến nơi nóng',
        acceptedAnswers: [
          'nơi lạnh đến nơi nóng',
          'nơi lạnh sang nơi nóng',
          'nơi lạnh tới nơi nóng',
        ],
      },
      {
        sentence:
          'Khi gió thổi rất mạnh kèm theo mưa lớn, sấm sét dữ dội, hiện tượng thiên tai này được gọi là ___.',
        displayAnswer: 'bão',
        acceptedAnswers: ['bão', 'cơn bão', 'gió bão'],
      },
    ],
    matching: {
      stationName: 'Cấp độ của gió',
      instruction: 'Nối cấp gió ở Cột A với ảnh hưởng thực tế tương ứng của nó ở Cột B:',
      leftColumnTitle: 'Cột A — Cấp độ gió',
      rightColumnTitle: 'Cột B — Ảnh hưởng thực tế',
      pairs: [
        ['Cấp gió 0 – 3', 'Gió nhẹ, không gây nguy hại.'],
        [
          'Cấp gió 4 – 5',
          'Cây nhỏ có lá bắt đầu lay động, ảnh hưởng đến lúa đang phơi màu, biển hơi động, thuyền đánh cá bị chao nghiêng.',
        ],
        [
          'Cấp gió 8 – 9',
          'Gió làm gãy cành cây, tốc mái nhà gây thiệt hại về nhà cửa, không thể đi ngược gió, biển động rất mạnh.',
        ],
        [
          'Cấp gió 12 – 17',
          'Sức phá hoại cực kì lớn, sóng biển cực kì mạnh, đánh đắm tàu biển cỡ trọng tải lớn.',
        ],
      ],
      rightOrder: ['p3', 'p4', 'p1', 'p2'],
    },
    tfStationName: 'Đối phó thiên tai',
    tfGroups: [
      {
        groupTitle: 'Sự hình thành và tác hại của bão',
        statements: [
          {
            text: 'Không khí chuyển động từ nơi nóng đến nơi lạnh sinh ra gió trong tự nhiên.',
            isTrue: false,
            explanation: 'Không khí chuyển động từ nơi lạnh đến nơi nóng mới tạo thành gió.',
          },
          {
            text: 'Gió thổi càng mạnh càng gây ra thiệt hại lớn về người và tài sản cho con người.',
            isTrue: true,
            explanation: 'Gió càng mạnh sức tàn phá nhà cửa, cây cối, mùa màng càng lớn.',
          },
          {
            text: 'Cơn bão lớn có thể quật đổ cây cối, cột điện làm mất điện trên diện rộng.',
            isTrue: true,
            explanation: 'Bão lớn thường gây gãy đổ cây xanh, cột điện và hư hỏng đường dây điện.',
          },
          {
            text: 'Sóng biển dâng cao do bão không gây ảnh hưởng gì đến các tàu thuyền neo đậu ven bờ.',
            isTrue: false,
            explanation: 'Sóng bão rất mạnh có thể đánh chìm hoặc đập hỏng tàu thuyền nếu không tránh trú an toàn.',
          },
        ],
      },
      {
        groupTitle: 'Phòng chống và giảm thiểu thiệt hại do bão',
        statements: [
          {
            text: 'Gia cố, chằng chống mái nhà kiên cố là việc nên làm trước khi bão đổ bộ hằng năm.',
            isTrue: true,
            explanation: 'Chằng chống nhà cửa giúp hạn chế gió bão làm tốc mái.',
          },
          {
            text: 'Khi bão đổ bộ, chúng ta nên rủ nhau ra ngoài sân chơi thả diều, ngắm gió thổi mạnh.',
            isTrue: false,
            explanation: 'Khi có bão tuyệt đối ở trong nhà an toàn, không ra ngoài vì cây đổ, tôn bay rất nguy hiểm.',
          },
          {
            text: 'Thường xuyên theo dõi dự báo thời tiết giúp chủ động chuẩn bị các biện pháp phòng tránh bão.',
            isTrue: true,
            explanation: 'Theo dõi dự báo giúp chuẩn bị kịp thời lương thực, nước sạch và kế hoạch sơ tán.',
          },
          {
            text: 'Ngắt nguồn điện trong nhà khi bão lớn đổ bộ giúp hạn chế chập cháy nổ nguy hiểm.',
            isTrue: true,
            explanation: 'Ngắt cầu dao điện khi bão lớn giúp tránh chập điện, giật điện khi mưa ngập.',
          },
        ],
      },
    ],
    mcqStationName: 'Thám hiểm thiên nhiên',
    mcqs: [
      {
        prompt: 'Bản chất của gió trong tự nhiên là gì?',
        options: [
          'Là sự bay hơi của nước biển dưới sức nóng mặt trời.',
          'Sự chuyển động của không khí từ nơi lạnh đến nơi nóng.',
          'Là do hơi nước ngưng tụ tạo thành đám mây.',
          'Là sự chuyển động của mây đen khi trời sắp có mưa.',
        ],
        correct: 'B',
        explanation: 'Gió hình thành do không khí chuyển động từ nơi lạnh sang nơi nóng.',
      },
      {
        prompt:
          'Trước khi cơn bão lớn đổ bộ vào địa phương, em và gia đình nên thực hiện biện pháp an toàn nào?',
        options: [
          'Khẩn trương gia cố chằng chống nhà cửa, tỉa bớt cành cây to ven nhà và theo dõi tin tức thời tiết.',
          'Chèo thuyền ra sông lớn để đánh bắt mẻ cá lớn nhân lúc nước dâng.',
          'Mở toang tất cả các cửa sổ để gió bão thổi qua nhà cho mát.',
          'Bật tất cả các thiết bị điện trong nhà lên hoạt động hết công suất.',
        ],
        correct: 'A',
        explanation:
          'Cần theo dõi dự báo thời tiết, chằng chống nhà cửa, tỉa cành cây lớn và dự trữ nhu yếu phẩm trước khi bão đến.',
      },
    ],
    essayStationName: 'Hành động dũng cảm',
    essays: [
      {
        prompt:
          'Gió được hình thành như thế nào trong tự nhiên? Hãy giải thích sự di chuyển của luồng không khí nóng và lạnh.',
        modelAnswer:
          'Dưới ánh nắng mặt trời, không khí ở các vùng nóng lên không đều. Không khí ở nơi nóng nhẹ hơn nên bay lên cao, còn không khí ở nơi lạnh chuyển động đến thay thế tạo thành luồng gió thổi từ nơi lạnh đến nơi nóng.',
        criteria: [
          {
            label: 'Nêu sự chuyển động của không khí từ nơi lạnh đến nơi nóng',
            keywords: ['nơi lạnh', 'nơi nóng', 'chuyển động', 'di chuyển'],
            minMatches: 3,
            sampleDetail: 'Không khí chuyển động từ nơi lạnh đến nơi nóng tạo thành gió.',
          },
          {
            label: 'Giải thích không khí nóng bốc lên cao, không khí lạnh tràn tới thay thế',
            keywords: ['nóng', 'lạnh', 'lên cao', 'thay thế', 'chênh lệch'],
            minMatches: 2,
            sampleDetail: 'Không khí nóng bốc lên cao, không khí lạnh di chuyển đến thay thế.',
          },
        ],
      },
      {
        prompt:
          'Hãy đề xuất 3 hành động cụ thể để bảo vệ an toàn cho gia đình em khi nhận được thông tin có một cơn bão mạnh sắp đổ bộ vào quê hương.',
        modelAnswer:
          'Ba hành động cụ thể: Thường xuyên theo dõi bản tin dự báo bão; cùng gia đình chằng chống mái nhà, đóng chặt cửa và cất gọn đồ đạc ngoài sân; chuẩn bị sẵn nước sạch, thức ăn khô, đèn pin, thuốc men và ngắt điện khi bão đổ bộ.',
        criteria: [
          {
            label: 'Theo dõi dự báo thời tiết và gia cố, chằng chống nhà cửa',
            keywords: ['dự báo', 'chằng chống', 'cửa', 'gia cố', 'tỉa cành'],
            minMatches: 2,
            sampleDetail: 'Theo dõi tin dự báo bão và chằng chống nhà cửa, đóng kín cửa.',
          },
          {
            label: 'Chuẩn bị đồ dự trữ thiết yếu (nước sạch, thức ăn, đèn pin) hoặc ngắt điện',
            keywords: ['nước sạch', 'thức ăn', 'đèn pin', 'ngắt điện', 'dự trữ', 'tích trữ'],
            minMatches: 2,
            sampleDetail: 'Dự trữ nước sạch, thức ăn khô, đèn pin và ngắt điện khi bão lớn.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // BÀI 7: ÔN TẬP CHỦ ĐỀ CHẤT
  // =========================================================================
  {
    lessonNumber: 7,
    topicId: 'kh_sgk_cd1',
    lessonId: 'kh_sgk_b7',
    fillStationName: 'Hành trình tri thức',
    fillPrompt: 'Điền từ thích hợp vào chỗ trống để củng cố kiến thức đã học:',
    fillBlanks: [
      {
        sentence:
          'Sự chuyển hóa không ngừng của nước từ thể lỏng sang thể khí, ngưng tụ thành mây rồi rơi thành mưa được gọi là ___ của nước trong tự nhiên.',
        displayAnswer: 'vòng tuần hoàn',
        acceptedAnswers: ['vòng tuần hoàn', 'sự tuần hoàn'],
      },
      {
        sentence:
          'Không khí là một hỗn hợp khí trong suốt, không màu, không mùi, không vị, trong đó khí ___ là chất khí vô cùng quan trọng cho sự thở của sinh vật.',
        displayAnswer: 'ô-xi',
        acceptedAnswers: ['ô-xi', 'ô xi', 'oxi', 'oxygen'],
      },
    ],
    matching: {
      stationName: 'Kết nối bản chất',
      instruction: 'Nối đặc trưng của các chất ở Cột A sao cho đúng với biểu hiện ở Cột B:',
      leftColumnTitle: 'Cột A — Nội dung',
      rightColumnTitle: 'Cột B — Biểu hiện đặc trưng',
      pairs: [
        [
          'Tính chất của nước',
          'Chất lỏng không màu, không mùi, không vị, chảy từ cao xuống thấp và hòa tan một số chất.',
        ],
        [
          'Tính chất không khí',
          'Chất khí trong suốt, không có hình dạng nhất định, có thể bị nén lại hoặc giãn ra.',
        ],
        [
          'Vòng tuần hoàn của nước',
          'Hiện tượng bay hơi của nước ngưng tụ thành mây rồi rơi thành mưa quay lại đất sông hồ.',
        ],
        ['Bảo vệ bầu không khí', 'Trồng cây xanh, hạn chế khí thải, không đốt rác bừa bãi.'],
      ],
      rightOrder: ['p4', 'p1', 'p3', 'p2'],
    },
    tfStationName: 'Bản lĩnh nhà khoa học',
    tfGroups: [
      {
        groupTitle: 'Ôn tập kiến thức về Nước',
        statements: [
          {
            text: 'Nước tinh khiết có màu xanh lam nhạt và vị ngọt nhẹ tự nhiên.',
            isTrue: false,
            explanation: 'Nước tinh khiết hoàn toàn trong suốt, không màu, không mùi và không vị.',
          },
          {
            text: 'Hiện tượng đông đặc xảy ra khi nước từ thể lỏng chuyển sang thể rắn.',
            isTrue: true,
            explanation: 'Khi hạ nhiệt độ xuống 0°C, nước lỏng chuyển sang nước đá thể rắn gọi là đông đặc.',
          },
          {
            text: 'Đun sôi nước chín giúp tiêu diệt hầu hết vi khuẩn gây hại trước khi uống.',
            isTrue: true,
            explanation: 'Đun sôi nước ở 100°C diệt được hầu hết vi khuẩn gây bệnh trong nước.',
          },
          {
            text: 'Nước thải sinh hoạt chưa qua xử lý đổ thẳng ra sông hồ gây ô nhiễm nguồn nước nghiêm trọng.',
            isTrue: true,
            explanation: 'Nước thải chưa xử lí chứa nhiều chất bẩn và mầm bệnh làm ô nhiễm sông hồ.',
          },
        ],
      },
      {
        groupTitle: 'Ôn tập kiến thức về Không khí',
        statements: [
          {
            text: 'Không khí chỉ tồn tại ở những không gian rộng lớn ngoài trời, không có trong chai rỗng đậy kín.',
            isTrue: false,
            explanation: 'Không khí có ở khắp mọi nơi và trong mọi chỗ rỗng bên trong các vật.',
          },
          {
            text: 'Khí ô-xi chiếm khoảng 21% thể tích không khí và duy trì sự cháy.',
            isTrue: true,
            explanation: 'Khí ô-xi chiếm khoảng 21% thể tích không khí, duy trì hô hấp và sự cháy.',
          },
          {
            text: 'Gió thổi nhẹ giúp xua tan khói bụi, đem lại cảm giác mát mẻ trong lành.',
            isTrue: true,
            explanation: 'Gió nhẹ giúp lưu thông không khí, làm dịu nóng và phân tán khói bụi.',
          },
          {
            text: 'Trồng rừng và chăm sóc bảo vệ rừng đầu nguồn là giải pháp bảo vệ tài nguyên nước và không khí.',
            isTrue: true,
            explanation: 'Rừng đầu nguồn giữ đất, giữ nước ngầm và làm sạch bầu không khí.',
          },
        ],
      },
    ],
    mcqStationName: 'Chinh phục đỉnh cao',
    mcqs: [
      {
        prompt:
          'Biện pháp nào dưới đây vừa giúp tiết kiệm nước, vừa góp phần bảo vệ môi trường sạch đẹp?',
        options: [
          'Để vòi nước chảy tự do khi đang đánh răng.',
          'Khóa chặt vòi nước khi không sử dụng, tận dụng nước vo gạo để tưới cây.',
          'Dùng nước sạch xịt rửa sân vườn liên tục hằng ngày.',
          'Đổ hóa chất tẩy rửa trực tiếp xuống nguồn nước sạch.',
        ],
        correct: 'B',
        explanation:
          'Khóa vòi nước khi không dùng và tái sử dụng nước vo gạo tưới cây giúp tiết kiệm nước rất hiệu quả.',
      },
      {
        prompt:
          'Hai chất khí chiếm tỉ lệ thể tích lớn nhất và quan trọng hàng đầu trong thành phần không khí xung quanh ta là gì?',
        options: [
          'Khí các-bô-níc và hơi nước.',
          'Khí ni-tơ và khí ô-xi.',
          'Khí ô-xi và khí các-bô-níc.',
          'Khí ni-tơ và khói bụi.',
        ],
        correct: 'B',
        explanation: 'Khí ni-tơ (khoảng 78%) và khí ô-xi (khoảng 21%) là hai thành phần khí chính của không khí.',
      },
    ],
    essayStationName: 'Tổng hợp kiến thức',
    essays: [
      {
        prompt:
          'Hãy chỉ ra những đặc điểm giống nhau nổi bật về tính chất vật lí của Nước và Không khí mà em đã được tìm hiểu.',
        modelAnswer:
          'Nước và không khí có các tính chất vật lí giống nhau: đều trong suốt, không màu, không mùi, không vị và không có hình dạng nhất định (đều mang hình dạng của vật chứa chúng).',
        criteria: [
          {
            label: 'Nêu tính chất trong suốt, không màu, không mùi, không vị',
            keywords: ['trong suốt', 'không màu', 'không mùi', 'không vị'],
            minMatches: 3,
            sampleDetail: 'Cả hai đều trong suốt, không màu, không mùi, không vị.',
          },
          {
            label: 'Nêu đặc điểm không có hình dạng nhất định',
            keywords: ['hình dạng', 'vật chứa'],
            minMatches: 1,
            sampleDetail: 'Đều không có hình dạng nhất định mà có hình dạng của vật chứa nó.',
          },
        ],
      },
      {
        prompt:
          'Hãy tóm tắt ngắn gọn các nhánh kiến thức trọng tâm trong sơ đồ tư duy em đã học ở toàn bộ Chủ đề Chất.',
        modelAnswer:
          'Chủ đề Chất gồm 2 nhánh lớn: Nhánh 1 về Nước (tính chất vật lí, 3 thể rắn-lỏng-khí và sự chuyển thể, vòng tuần hoàn của nước, bảo vệ nguồn nước và cách làm sạch nước); Nhánh 2 về Không khí (sự tồn tại, tính chất nén/giãn, thành phần ni-tơ và ô-xi, vai trò, bảo vệ bầu không khí và gió, bão, phòng chống bão).',
        criteria: [
          {
            label: 'Tóm tắt nhánh kiến thức về Nước',
            keywords: ['nước', 'chuyển thể', 'tuần hoàn', 'làm sạch', 'bảo vệ'],
            minMatches: 2,
            sampleDetail: 'Nhánh Nước: tính chất, chuyển thể, vòng tuần hoàn, bảo vệ và làm sạch nước.',
          },
          {
            label: 'Tóm tắt nhánh kiến thức về Không khí và Gió, bão',
            keywords: ['không khí', 'thành phần', 'ô-xi', 'gió', 'bão'],
            minMatches: 2,
            sampleDetail: 'Nhánh Không khí: tính chất, thành phần, vai trò, bảo vệ không khí và phòng chống bão.',
          },
        ],
      },
    ],
  },
];

export const KHOA_HOC_PHIEU_CD1_QUESTIONS: Question[] = CD1_SPECS.flatMap(
  buildScienceWorksheetLesson,
);
