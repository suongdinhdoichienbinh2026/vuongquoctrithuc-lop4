import { Question } from '../../types/curriculum';
import {
  IMG_B15_NATURE,
  IMG_VN_MAP_2025,
  LSDL_B15_LESSON_ID,
  SVG_B15_CLIMATE_A,
  SVG_B15_CLIMATE_B,
  SVG_B15_CLIMATE_C,
  mkEssay,
  mkMatch,
  mkMc,
  mkTf,
} from './lichSuDiaLiKnttB15B17Helpers';

const L = LSDL_B15_LESSON_ID;

export const LICH_SU_KNTT_BAI15_QUESTIONS: Question[] = [
  // =========================================================================
  // BÀI 15 — MÃ ĐỀ 101 (40 phút, 12 câu, 10,0 điểm)
  // =========================================================================
  mkMatch({
    id: 'lsdl_b15_m101_q1',
    lessonId: L,
    examId: 'lsdl_b15_m101',
    prompt: 'Nối mỗi thông tin ở cột A với một nội dung phù hợp ở cột B.',
    points: 2,
    pairs: [
      { id: 'p1', leftText: 'Dãy Trường Sơn', rightText: 'Dải núi lớn ở phía tây của vùng.' },
      { id: 'p2', leftText: 'Quần đảo Trường Sa', rightText: 'Một quần đảo ở Biển Đông.' },
      { id: 'p3', leftText: 'Đất phù sa', rightText: 'Loại đất chủ yếu ở các đồng bằng ven biển.' },
      { id: 'p4', leftText: 'Rừng khộp', rightText: 'Một kiểu rừng đặc trưng, nhiều cây rụng lá vào mùa khô.' },
    ],
    rightOrder: ['p3', 'p1', 'p4', 'p2'], // A: đất phù sa, B: Trường Sơn, C: rừng khộp, D: Trường Sa -> 1-B, 2-D, 3-A, 4-C
  }),
  mkMc({
    id: 'lsdl_b15_m101_q2a',
    lessonId: L,
    examId: 'lsdl_b15_m101',
    prompt: 'Vùng Bắc Trung Bộ và Nam Trung Bộ nằm ở phần nào của lãnh thổ nước ta?',
    options: ['Phía cực bắc.', 'Phía cực nam.', 'Phần giữa.', 'Ngoài khơi xa.'],
    correct: 'c',
    explanation: 'Vùng nằm ở phần giữa đất nước, nối phần lãnh thổ phía bắc và phía nam.',
    imageUrl: IMG_VN_MAP_2025,
    imageCaption: 'Bản đồ hành chính Việt Nam năm 2025 (quan sát vị trí vùng Bắc Trung Bộ và Nam Trung Bộ)',
  }),
  mkMc({
    id: 'lsdl_b15_m101_q2b',
    lessonId: L,
    examId: 'lsdl_b15_m101',
    prompt: 'Địa hình phía đông của vùng chủ yếu có dạng nào?',
    options: [
      'Dải đồng bằng ven biển nhỏ, hẹp.',
      'Cao nguyên rộng xếp tầng.',
      'Đồng bằng châu thổ rộng lớn.',
      'Dãy núi cao liên tục.',
    ],
    correct: 'a',
    explanation: 'Dải đồng bằng nhỏ, hẹp nằm về phía đông, sát biển.',
    imageUrl: IMG_B15_NATURE,
    imageCaption: 'Cảnh quan thiên nhiên từ tây sang đông vùng Bắc Trung Bộ và Nam Trung Bộ',
  }),
  mkMc({
    id: 'lsdl_b15_m101_q3a',
    lessonId: L,
    examId: 'lsdl_b15_m101',
    prompt: 'Nhiều sông của vùng có đặc điểm gì?',
    options: ['Dài và ít dốc.', 'Ngắn và dốc.', 'Ngắn và ít dốc.', 'Dài và dốc.'],
    correct: 'b',
    explanation: 'Phần lớn các sông trong vùng ngắn và dốc.',
  }),
  mkMc({
    id: 'lsdl_b15_m101_q3b',
    lessonId: L,
    examId: 'lsdl_b15_m101',
    prompt: 'Bắc Trung Bộ thường chịu ảnh hưởng rõ hơn của loại gió nào vào mùa đông?',
    options: ['Gió Tây khô nóng.', 'Gió biển ban ngày.', 'Gió mùa Tây Nam.', 'Gió mùa Đông Bắc.'],
    correct: 'd',
    explanation: 'Bắc Trung Bộ nằm phía bắc dãy Bạch Mã, chịu ảnh hưởng của gió mùa Đông Bắc.',
  }),
  mkMc({
    id: 'lsdl_b15_m101_q4a',
    lessonId: L,
    examId: 'lsdl_b15_m101',
    difficulty: 'van_dung',
    prompt:
      'Một địa phương có bờ biển đẹp, nước trong và nhiều cảnh quan ven biển. Hoạt động nào phù hợp nhất với thế mạnh này?',
    options: [
      'Trồng chè trên núi cao.',
      'Làm thủy điện ở thượng nguồn.',
      'Phát triển du lịch biển.',
      'Khai thác quặng ở vùng núi.',
    ],
    correct: 'c',
    explanation: 'Bãi biển và cảnh quan đẹp là thế mạnh phát triển du lịch biển.',
  }),
  mkMc({
    id: 'lsdl_b15_m101_q4b',
    lessonId: L,
    examId: 'lsdl_b15_m101',
    difficulty: 'van_dung',
    prompt:
      'Ở khu vực ven biển, gió mạnh thường thổi cát vào ruộng. Biện pháp nào tác động trực tiếp tới nguyên nhân này?',
    options: [
      'Trồng đai cây chắn gió, chắn cát.',
      'Tăng bón phân cho cây trồng.',
      'Đào ao để nuôi cá.',
      'Mở rộng diện tích gieo trồng.',
    ],
    correct: 'a',
    explanation: 'Đai cây giúp cản gió, giữ cát và giảm tác động của cát bay.',
  }),
  mkTf({
    id: 'lsdl_b15_m101_q5',
    lessonId: L,
    examId: 'lsdl_b15_m101',
    statements: [
      {
        label: 'a',
        text: 'Một cao nguyên có đất phe-ra-lít màu mỡ và khí hậu phù hợp. Trồng cây cà phê ở đó là cách tận dụng điều kiện tự nhiên.',
        isTrue: true,
        explanation: 'Đất phe-ra-lít ở đồi núi, cao nguyên có thể thuận lợi cho cà phê khi khí hậu phù hợp.',
      },
      {
        label: 'b',
        text: 'Nơi có độ dốc lớn, mưa kéo dài và nước sông dâng nhanh sẽ ít có nguy cơ xảy ra lũ quét.',
        isTrue: false,
        explanation: 'Mưa lớn trên địa hình dốc làm nước tập trung nhanh, có thể gây lũ quét.',
      },
      {
        label: 'c',
        text: 'Một khu rừng trên sườn đồi được giữ gìn. Thảm thực vật và rễ cây góp phần hạn chế đất bị rửa trôi.',
        isTrue: true,
        explanation: 'Tán cây và rễ cây làm giảm nước chảy tràn, giữ đất.',
      },
      {
        label: 'd',
        text: 'Một hồ chứa có đủ nước sau mùa mưa. Giảm lượng nước dự trữ trước mùa khô sẽ giúp hồ cung cấp nhiều nước tưới hơn trong mùa khô.',
        isTrue: false,
        explanation: 'Cần giữ và sử dụng nước hợp lí để hỗ trợ tưới vào mùa khô.',
      },
    ],
  }),
  mkEssay({
    id: 'lsdl_b15_m101_q6',
    lessonId: L,
    examId: 'lsdl_b15_m101',
    difficulty: 'van_dung',
    prompt:
      'Quan sát bảng nhiệt độ và lượng mưa tại điểm A thuộc khu vực cao nguyên. So sánh lượng mưa của tháng 1–2 với tháng 7–8. Theo bảng, nhóm tháng nào mưa nhiều hơn? Nêu một nhận xét về sự thay đổi nhiệt độ giữa bốn tháng.',
    imageUrl: SVG_B15_CLIMATE_A,
    imageCaption: 'Bảng và biểu đồ nhiệt độ, lượng mưa tại điểm A (số liệu giả định luyện tập)',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c6a',
        label: 'So sánh lượng mưa tháng 1–2 và tháng 7–8',
        keywords: ['tháng 7', 'tháng 8', 'mưa nhiều hơn', '260', '310', 'nhiều hơn'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Tháng 7–8 mưa nhiều hơn tháng 1–2 (260–310 mm so với 12–18 mm).',
      },
      {
        id: 'c6b',
        label: 'Nhận xét sự thay đổi nhiệt độ giữa bốn tháng',
        keywords: ['21', '24', 'tăng nhẹ', 'bằng nhau', 'chênh lệch', '3', 'ít thay đổi', 'ổn định'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Nhiệt độ tăng nhẹ từ 21°C lên 24°C, tháng 7 và 8 bằng nhau (chênh lệch không lớn, 3°C).',
      },
    ],
    modelAnswer:
      'Theo bảng, nhóm tháng 7–8 (260 mm và 310 mm) có lượng mưa nhiều hơn hẳn tháng 1–2 (12 mm và 18 mm). Về nhiệt độ, nhiệt độ tăng nhẹ từ 21°C (tháng 1) lên 24°C (tháng 7 và tháng 8 bằng nhau), chênh lệch không lớn (3°C).',
    step2Hint:
      'Đọc hàng Lượng mưa để so sánh nhóm tháng 1–2 (12–18 mm) với tháng 7–8 (260–310 mm), sau đó đọc hàng Nhiệt độ (21, 23, 24, 24°C) để nêu nhận xét.',
  }),
  mkEssay({
    id: 'lsdl_b15_m101_q7',
    lessonId: L,
    examId: 'lsdl_b15_m101',
    difficulty: 'van_dung',
    prompt:
      'Trước khi bão đến, gia đình em đang ở một địa phương ven biển. Em sẽ thực hiện hai việc gì cùng người lớn để bảo đảm an toàn? Nêu lí do của từng việc.',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c7a',
        label: 'Việc làm an toàn thứ nhất và lí do',
        keywords: ['trong nhà', 'nơi trú', 'an toàn', 'không ra ngoài', 'tránh gió', 'chằng chống', 'cửa'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Ở trong nhà/nơi trú an toàn theo hướng dẫn, tránh ra ngoài để tránh gió mạnh và vật rơi.',
      },
      {
        id: 'c7b',
        label: 'Việc làm an toàn thứ hai và lí do',
        keywords: ['thông báo', 'dự báo', 'nước', 'đèn pin', 'di chuyển', 'người lớn', 'chủ động', 'ứng phó', 'đồ ăn'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Theo dõi thông báo, chuẩn bị nước uống, đèn pin hoặc di chuyển theo hướng dẫn của người lớn để chủ động ứng phó.',
      },
    ],
    modelAnswer:
      'Thứ nhất, ở trong nhà hoặc nơi trú ẩn an toàn, không ra ngoài để tránh gió mạnh và vật rơi. Thứ hai, cùng người lớn theo dõi thông báo dự báo bão, chuẩn bị nước sạch, đèn pin và sẵn sàng di chuyển theo hướng dẫn của cơ quan chức năng để chủ động ứng phó.',
    step2Hint:
      'Chọn hai việc làm an toàn, phù hợp lứa tuổi khi có bão cùng người lớn (trú ẩn trong nhà, chuẩn bị đồ thiết yếu, theo dõi cảnh báo) và giải thích vì sao cần làm.',
  }),
  mkEssay({
    id: 'lsdl_b15_m101_q8',
    lessonId: L,
    examId: 'lsdl_b15_m101',
    difficulty: 'van_dung',
    prompt:
      'Trong chuyến tham quan một khu bảo tồn thiên nhiên, em thấy bạn định bẻ cành cây để mang về. Em sẽ nhắc bạn điều gì và đề xuất thêm một việc làm để bảo vệ thiên nhiên ở đó? Giải thích.',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c8a',
        label: 'Lời nhắc bạn không bẻ cành và lí do',
        keywords: ['không bẻ', 'cành', 'tổn hại', 'hại cây', 'môi trường', 'bảo vệ cây'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Nhắc bạn không bẻ cành vì làm tổn hại cây và môi trường sống.',
      },
      {
        id: 'c8b',
        label: 'Đề xuất thêm việc làm bảo vệ thiên nhiên và giải thích',
        keywords: ['đúng lối', 'không hái hoa', 'không xả rác', 'bỏ rác', 'nội quy', 'bảo vệ thiên nhiên', 'giữ sạch'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Đi đúng lối, không hái hoa, không xả rác, tuân thủ nội quy để bảo vệ thiên nhiên.',
      },
    ],
    modelAnswer:
      'Em sẽ nhắc bạn không bẻ cành cây vì làm như vậy sẽ tổn hại đến cây xanh và môi trường sống của sinh vật. Ngoài ra, em đề xuất cả nhóm đi đúng lối quy định, không xả rác và tuân thủ nội quy khu bảo tồn để giữ gìn cảnh quan thiên nhiên xanh sạch.',
    step2Hint:
      'Nêu lời nhắc nhẹ nhàng khuyên bạn không bẻ cành kèm lí do, rồi đề xuất thêm một việc làm tốt khác như không xả rác hoặc đi đúng lối.',
  }),
  mkEssay({
    id: 'lsdl_b15_m101_q9',
    lessonId: L,
    examId: 'lsdl_b15_m101',
    difficulty: 'van_dung',
    prompt:
      'Một trường học ở miền Trung bị ngập lụt, nhiều bạn thiếu đồ dùng học tập. Lớp em muốn giúp đỡ. Hãy đề xuất hai việc làm cụ thể và nêu ích lợi của từng việc.',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c9a',
        label: 'Việc làm cụ thể 1 và ích lợi',
        keywords: ['sách', 'vở', 'bút', 'đồ dùng', 'quyên góp', 'ủng hộ', 'học tập'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Góp sách, vở, bút còn tốt qua nhà trường để các bạn có đồ dùng học tập.',
      },
      {
        id: 'c9b',
        label: 'Việc làm cụ thể 2 và ích lợi',
        keywords: ['thư', 'động viên', 'quỹ', 'quần áo', 'chia sẻ', 'khó khăn', 'động lực', 'khích lệ'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Tham gia quyên góp phù hợp hoặc gửi thư động viên qua người lớn để chia sẻ khó khăn, giúp bạn có thêm động lực.',
      },
    ],
    modelAnswer:
      'Thứ nhất, quyên góp sách, vở, bút còn tốt gửi qua nhà trường để các bạn có đủ đồ dùng tiếp tục học tập. Thứ hai, viết thư động viên gửi kèm để chia sẻ khó khăn, giúp các bạn có thêm niềm vui và động lực vượt qua bão lũ.',
    step2Hint:
      'Đề xuất 2 hoạt động thiết thực của học sinh lớp 4 (góp sách vở/đồ dùng học tập, viết thư động viên hoặc tham gia gây quỹ trường) và nêu rõ ích lợi.',
  }),

  // =========================================================================
  // BÀI 15 — MÃ ĐỀ 102 (40 phút, 12 câu, 10,0 điểm)
  // =========================================================================
  mkMatch({
    id: 'lsdl_b15_m102_q1',
    lessonId: L,
    examId: 'lsdl_b15_m102',
    prompt: 'Nối mỗi thông tin ở cột A với một nội dung phù hợp ở cột B.',
    points: 2,
    pairs: [
      { id: 'p1', leftText: 'Dãy Bạch Mã', rightText: 'Dãy núi chạy theo hướng tây – đông, kéo dài ra đến biển.' },
      { id: 'p2', leftText: 'Quần đảo Hoàng Sa', rightText: 'Một quần đảo thuộc vùng biển Việt Nam.' },
      { id: 'p3', leftText: 'Đất phe-ra-lít', rightText: 'Loại đất chiếm diện tích lớn ở đồi núi và cao nguyên.' },
      { id: 'p4', leftText: 'Rừng ngập mặn', rightText: 'Kiểu rừng thích nghi với vùng đất ngập nước mặn hoặc nước lợ.' },
    ],
    rightOrder: ['p4', 'p2', 'p1', 'p3'], // 1-C, 2-B, 3-D, 4-A
  }),
  mkMc({
    id: 'lsdl_b15_m102_q2a',
    lessonId: L,
    examId: 'lsdl_b15_m102',
    prompt: 'Vùng Bắc Trung Bộ và Nam Trung Bộ có vai trò kết nối những phần nào của nước ta?',
    options: [
      'Phần đất liền với các đảo xa bờ.',
      'Phần lãnh thổ phía bắc và phía nam.',
      'Vùng biển phía đông với vùng biển phía tây.',
      'Đồng bằng Bắc Bộ với vùng núi phía Bắc.',
    ],
    correct: 'b',
    explanation: 'Vùng nằm ở giữa lãnh thổ, là cầu nối giữa phía bắc và phía nam.',
    imageUrl: IMG_VN_MAP_2025,
    imageCaption: 'Bản đồ hành chính Việt Nam năm 2025',
  }),
  mkMc({
    id: 'lsdl_b15_m102_q2b',
    lessonId: L,
    examId: 'lsdl_b15_m102',
    prompt: 'Dạng địa hình nào phổ biến ở phía tây của vùng?',
    options: [
      'Đồng bằng rộng và thấp.',
      'Đảo san hô và bãi cát.',
      'Đầm phá và đồng bằng ven biển.',
      'Đồi núi và cao nguyên.',
    ],
    correct: 'd',
    explanation: 'Phía tây có đồi núi cùng các cao nguyên rộng lớn.',
    imageUrl: IMG_B15_NATURE,
    imageCaption: 'Địa hình đồi núi, cao nguyên phía tây và đồng bằng ven biển phía đông của vùng',
  }),
  mkMc({
    id: 'lsdl_b15_m102_q3a',
    lessonId: L,
    examId: 'lsdl_b15_m102',
    prompt: 'Nhiều thác ghềnh trên sông trong vùng là điều kiện thuận lợi để phát triển ngành nào?',
    options: [
      'Sản xuất điện từ gió.',
      'Khai thác muối biển.',
      'Sản xuất thủy điện.',
      'Nuôi thủy sản nước mặn.',
    ],
    correct: 'c',
    explanation: 'Sông có độ dốc và thác ghềnh tạo tiềm năng thủy điện.',
  }),
  mkMc({
    id: 'lsdl_b15_m102_q3b',
    lessonId: L,
    examId: 'lsdl_b15_m102',
    prompt: 'Khí hậu Nam Trung Bộ có hai mùa rõ rệt là:',
    options: [
      'Mùa mưa và mùa khô.',
      'Mùa xuân và mùa thu.',
      'Mùa đông và mùa xuân.',
      'Mùa hạ và mùa đông.',
    ],
    correct: 'a',
    explanation: 'Nam Trung Bộ phân hóa mùa mưa, mùa khô; thời gian hai mùa khác nhau giữa ven biển và cao nguyên.',
  }),
  mkMc({
    id: 'lsdl_b15_m102_q4a',
    lessonId: L,
    examId: 'lsdl_b15_m102',
    difficulty: 'van_dung',
    prompt:
      'Một đồng bằng ven biển có đất màu mỡ, đủ nước ngọt và mặt ruộng bằng phẳng. Cách sử dụng đất phù hợp nhất là gì?',
    options: ['Làm ruộng muối.', 'Trồng lúa.', 'Xây dựng bến tàu biển.', 'Phát triển điện gió trên núi.'],
    correct: 'b',
    explanation: 'Đất màu mỡ, nước ngọt và mặt ruộng bằng phẳng thuận lợi cho trồng lúa.',
  }),
  mkMc({
    id: 'lsdl_b15_m102_q4b',
    lessonId: L,
    examId: 'lsdl_b15_m102',
    difficulty: 'van_dung',
    prompt:
      'Một khu vực đồi dốc có nguy cơ sạt lở khi mưa kéo dài. Việc nào góp phần hạn chế nguy cơ lâu dài?',
    options: [
      'Mở rộng đường qua sườn dốc.',
      'Đào đất dưới chân đồi.',
      'Bỏ trống các sườn đồi.',
      'Trồng và bảo vệ rừng đầu nguồn.',
    ],
    correct: 'd',
    explanation: 'Giữ rừng đầu nguồn góp phần giữ đất, điều tiết nước và hạn chế xói mòn, sạt lở.',
  }),
  mkTf({
    id: 'lsdl_b15_m102_q5',
    lessonId: L,
    examId: 'lsdl_b15_m102',
    statements: [
      {
        label: 'a',
        text: 'Một nơi có bờ biển dài, vùng nước phù hợp cho nuôi hải sản. Những điều kiện đó tạo thế mạnh chủ yếu để xây nhà máy thủy điện.',
        isTrue: false,
        explanation: 'Bờ biển và vùng nước phù hợp tạo thế mạnh nuôi trồng thủy sản; thủy điện cần dòng nước chảy có độ dốc.',
      },
      {
        label: 'b',
        text: 'Nơi có nhiều sông ngắn và dốc, mưa rất lớn. Nước có thể dồn xuống hạ lưu nhanh, làm tăng nguy cơ lũ.',
        isTrue: true,
        explanation: 'Địa hình dốc, sông ngắn và mưa lớn có thể làm nước dâng nhanh.',
      },
      {
        label: 'c',
        text: 'Một khu rừng có nhiều loài cây và thú quý bị phá để lấy đất. Việc đó giúp duy trì nơi sinh sống của các loài quý hiếm.',
        isTrue: false,
        explanation: 'Phá rừng làm mất môi trường sống của nhiều sinh vật.',
      },
      {
        label: 'd',
        text: 'Một địa phương thường khô hạn. Sử dụng nước tiết kiệm và tích trữ nước khi có điều kiện giúp giảm khó khăn do thiếu nước.',
        isTrue: true,
        explanation: 'Tiết kiệm, dự trữ nước hợp lí góp phần ứng phó khô hạn.',
      },
    ],
  }),
  mkEssay({
    id: 'lsdl_b15_m102_q6',
    lessonId: L,
    examId: 'lsdl_b15_m102',
    difficulty: 'van_dung',
    prompt:
      'Quan sát bảng nhiệt độ và lượng mưa tại điểm B thuộc khu vực ven biển. So sánh lượng mưa của tháng 3–4 với tháng 10–11. Theo bảng, nhóm tháng nào mưa nhiều hơn? Nêu một nhận xét về sự thay đổi nhiệt độ giữa bốn tháng.',
    imageUrl: SVG_B15_CLIMATE_B,
    imageCaption: 'Bảng và biểu đồ nhiệt độ, lượng mưa tại điểm B (số liệu giả định luyện tập)',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c6a',
        label: 'So sánh lượng mưa tháng 3–4 và tháng 10–11',
        keywords: ['tháng 10', 'tháng 11', 'mưa nhiều hơn', '340', '295', 'nhiều hơn'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Tháng 10–11 mưa nhiều hơn tháng 3–4 (340 mm, 295 mm so với 22 mm, 35 mm).',
      },
      {
        id: 'c6b',
        label: 'Nhận xét sự thay đổi nhiệt độ giữa bốn tháng',
        keywords: ['27', '23', 'tăng', 'giảm', 'chênh lệch', '4', 'cao nhất'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Nhiệt độ tăng đến 27°C ở tháng 4 rồi giảm còn 23°C ở tháng 11; chênh lệch không lớn (4°C).',
      },
    ],
    modelAnswer:
      'Theo bảng, nhóm tháng 10–11 (340 mm và 295 mm) mưa nhiều hơn hẳn tháng 3–4 (22 mm và 35 mm). Về nhiệt độ, nhiệt độ tăng từ 25°C lên 27°C ở tháng 4 rồi giảm còn 23°C ở tháng 11, mức chênh lệch không lớn (4°C).',
    step2Hint:
      'So sánh lượng mưa tháng 3–4 (22–35 mm) với tháng 10–11 (340–295 mm), rồi nhận xét nhiệt độ 25 → 27 → 25 → 23°C.',
  }),
  mkEssay({
    id: 'lsdl_b15_m102_q7',
    lessonId: L,
    examId: 'lsdl_b15_m102',
    difficulty: 'van_dung',
    prompt:
      'Bản tin cảnh báo mưa kéo dài, có nguy cơ sạt lở ở nơi gia đình em đang nghỉ. Em sẽ thực hiện hai việc gì cùng người lớn để giữ an toàn? Nêu lí do của từng việc.',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c7a',
        label: 'Hành động an toàn 1 và lí do',
        keywords: ['người lớn', 'di chuyển', 'nơi an toàn', 'báo ngay', 'tránh vùng nguy hiểm'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Báo ngay cho người lớn, theo hướng dẫn di chuyển tới nơi an toàn để tránh vùng nguy hiểm.',
      },
      {
        id: 'c7b',
        label: 'Hành động an toàn 2 và lí do',
        keywords: ['sườn dốc', 'vết nứt', 'nước xiết', 'cảnh báo', 'không đến gần', 'nguy cơ', 'sạt lở'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Không đến gần sườn dốc, vết nứt đất, dòng nước xiết; theo dõi cảnh báo để kịp tránh nguy cơ.',
      },
    ],
    modelAnswer:
      'Thứ nhất, báo ngay cho người lớn và làm theo hướng dẫn di chuyển đến nơi an toàn để tránh vùng có nguy cơ sạt lở. Thứ hai, không đến gần sườn dốc, vết nứt đất hay dòng nước chảy xiết và thường xuyên theo dõi cảnh báo thời tiết để kịp thời phòng tránh nguy hiểm.',
    step2Hint:
      'Nêu 2 việc làm an toàn cùng người lớn khi có cảnh báo sạt lở (di chuyển tới nơi an toàn, tránh xa sườn dốc/vết nứt/dòng nước xiết) và lí do.',
  }),
  mkEssay({
    id: 'lsdl_b15_m102_q8',
    lessonId: L,
    examId: 'lsdl_b15_m102',
    difficulty: 'van_dung',
    prompt:
      'Khi đi dã ngoại ven biển, em thấy bạn định bỏ túi ni-lông xuống bãi cát. Em sẽ nhắc bạn điều gì và đề xuất thêm một việc làm để bảo vệ môi trường biển? Giải thích.',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c8a',
        label: 'Lời nhắc bạn về túi ni-lông và lí do',
        keywords: ['thùng rác', 'không vứt', 'ô nhiễm', 'sinh vật', 'bãi cát', 'rác'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Nhắc bạn bỏ túi vào thùng rác phù hợp, không vứt bừa bãi vì gây ô nhiễm, có hại cho sinh vật.',
      },
      {
        id: 'c8b',
        label: 'Việc làm thêm bảo vệ môi trường biển và giải thích',
        keywords: ['tái sử dụng', 'nhặt rác', 'giữ sạch', 'bãi biển', 'hạn chế nhựa', 'nhắc mọi người'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Dùng đồ tái sử dụng, nhặt rác an toàn dưới hướng dẫn hoặc nhắc mọi người giữ sạch bãi biển.',
      },
    ],
    modelAnswer:
      'Em sẽ nhắc bạn bỏ túi ni-lông đúng vào thùng rác, không vứt ra bãi cát vì túi ni-lông gây ô nhiễm và làm hại sinh vật biển. Ngoài ra, em đề xuất dùng bình nước và túi tái sử dụng, đồng thời cùng người lớn nhặt rác giữ sạch bãi biển.',
    step2Hint:
      'Nhắc bạn bỏ túi ni-lông vào thùng rác vì gây ô nhiễm biển, rồi đề xuất thêm việc làm như dùng đồ tái sử dụng hoặc nhặt rác cùng người lớn.',
  }),
  mkEssay({
    id: 'lsdl_b15_m102_q9',
    lessonId: L,
    examId: 'lsdl_b15_m102',
    difficulty: 'van_dung',
    prompt:
      'Sau một đợt bão, các bạn ở một trường học miền Trung thiếu sách truyện và đồ dùng cá nhân. Em hãy đề xuất hai cách để lớp em chia sẻ khó khăn với các bạn và nêu ích lợi.',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c9a',
        label: 'Cách chia sẻ 1 và ích lợi',
        keywords: ['sách', 'truyện', 'nhà trường', 'quyên góp', 'tiếp tục học', 'đọc'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Góp sách truyện sạch, còn tốt thông qua nhà trường để các bạn tiếp tục học và đọc.',
      },
      {
        id: 'c9b',
        label: 'Cách chia sẻ 2 và ích lợi',
        keywords: ['đồ dùng', 'quần áo', 'thông điệp', 'động viên', 'thư', 'khó khăn', 'ủng hộ'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Quyên góp đồ dùng thiết yếu phù hợp theo hướng dẫn hoặc gửi thông điệp động viên giúp các bạn vơi bớt khó khăn.',
      },
    ],
    modelAnswer:
      'Thứ nhất, lớp em quyên góp sách truyện còn sạch đẹp gửi qua nhà trường để các bạn có sách đọc và học tập. Thứ hai, góp đồ dùng cá nhân thiết yếu cùng thiệp gửi lời động viên để giúp các bạn vơi bớt khó khăn sau bão.',
    step2Hint:
      'Nêu 2 cách chia sẻ phù hợp lứa tuổi (góp sách truyện, đồ dùng cá nhân, viết thiệp động viên) kèm ích lợi cụ thể.',
  }),

  // =========================================================================
  // BÀI 15 — MÃ ĐỀ 103 (40 phút, 12 câu, 10,0 điểm)
  // =========================================================================
  mkMatch({
    id: 'lsdl_b15_m103_q1',
    lessonId: L,
    examId: 'lsdl_b15_m103',
    prompt: 'Nối mỗi thông tin ở cột A với một nội dung phù hợp ở cột B.',
    points: 2,
    pairs: [
      { id: 'p1', leftText: 'Đèo Hải Vân', rightText: 'Đèo nằm trên tuyến đường qua dãy Bạch Mã.' },
      { id: 'p2', leftText: 'Đầm phá Tam Giang – Cầu Hai', rightText: 'Vùng đầm phá ven biển ở thành phố Huế.' },
      { id: 'p3', leftText: 'Cao nguyên Lâm Viên', rightText: 'Một cao nguyên có địa hình tương đối cao ở phía tây của vùng.' },
      { id: 'p4', leftText: 'Rừng rậm nhiệt đới', rightText: 'Kiểu rừng có nhiều tầng cây, thảm thực vật phong phú.' },
    ],
    rightOrder: ['p2', 'p4', 'p3', 'p1'], // 1-D, 2-A, 3-C, 4-B
  }),
  mkMc({
    id: 'lsdl_b15_m103_q2a',
    lessonId: L,
    examId: 'lsdl_b15_m103',
    prompt: 'Phía đông của vùng Bắc Trung Bộ và Nam Trung Bộ giáp vùng biển nào?',
    options: ['Biển Đỏ.', 'Biển Đông.', 'Biển Hoa Đông.', 'Biển Nhật Bản.'],
    correct: 'b',
    explanation: 'Phía đông của vùng tiếp giáp Biển Đông.',
    imageUrl: IMG_VN_MAP_2025,
    imageCaption: 'Bản đồ hành chính Việt Nam năm 2025',
  }),
  mkMc({
    id: 'lsdl_b15_m103_q2b',
    lessonId: L,
    examId: 'lsdl_b15_m103',
    prompt: 'Loại đất nào chiếm diện tích lớn ở khu vực đồi núi và cao nguyên của vùng?',
    options: ['Đất phèn.', 'Đất mặn.', 'Đất phù sa.', 'Đất phe-ra-lít.'],
    correct: 'd',
    explanation: 'Đất phe-ra-lít chiếm diện tích lớn ở khu vực đồi núi, cao nguyên.',
  }),
  mkMc({
    id: 'lsdl_b15_m103_q3a',
    lessonId: L,
    examId: 'lsdl_b15_m103',
    prompt: 'Mùa mưa, nước ở nhiều sông trong vùng thường có đặc điểm gì?',
    options: ['Dâng lên nhanh.', 'Luôn cạn khô.', 'Giữ nguyên mức nước.', 'Luôn chảy chậm hơn.'],
    correct: 'a',
    explanation: 'Khi mưa lớn, nước ở các sông ngắn và dốc thường dâng nhanh.',
    imageUrl: IMG_B15_NATURE,
    imageCaption: 'Sông suối chảy từ vùng núi dốc phía tây ra đồng bằng ven biển',
  }),
  mkMc({
    id: 'lsdl_b15_m103_q3b',
    lessonId: L,
    examId: 'lsdl_b15_m103',
    prompt: 'Vào mùa hạ, Bắc Trung Bộ thường có loại gió nào gây thời tiết khô nóng?',
    options: ['Gió mùa Đông Bắc.', 'Gió Tây khô nóng.', 'Gió biển mát.', 'Gió mùa Đông Nam.'],
    correct: 'b',
    explanation: 'Mùa hạ Bắc Trung Bộ thường có gió Tây khô nóng, ít mưa.',
  }),
  mkMc({
    id: 'lsdl_b15_m103_q4a',
    lessonId: L,
    examId: 'lsdl_b15_m103',
    difficulty: 'van_dung',
    prompt:
      'Một địa phương có nhiều giờ nắng, mặt bằng phù hợp, ít sông dốc và ít gió mạnh. Nguồn điện nào tận dụng tốt nhất thế mạnh tự nhiên này?',
    options: ['Nhiệt điện.', 'Thủy điện.', 'Điện gió.', 'Điện mặt trời.'],
    correct: 'd',
    explanation: 'Ánh nắng là nguồn năng lượng cho điện mặt trời.',
  }),
  mkMc({
    id: 'lsdl_b15_m103_q4b',
    lessonId: L,
    examId: 'lsdl_b15_m103',
    difficulty: 'van_dung',
    prompt:
      'Một làng ven biển thường chịu tác động của sóng lớn. Ven bờ có vùng đất ngập nước mặn thích hợp để trồng cây. Biện pháp nào góp phần giảm tác động của sóng?',
    options: [
      'Đào kênh tưới cho ruộng.',
      'Xây bể dự trữ nước ngọt.',
      'Trồng và bảo vệ rừng ngập mặn.',
      'Trồng cây ăn quả trong vườn.',
    ],
    correct: 'c',
    explanation: 'Rừng ngập mặn phù hợp giúp cản sóng, giữ đất ven bờ.',
  }),
  mkTf({
    id: 'lsdl_b15_m103_q5',
    lessonId: L,
    examId: 'lsdl_b15_m103',
    statements: [
      {
        label: 'a',
        text: 'Một khu vực đồi núi có đất và khí hậu thích hợp cho cây công nghiệp. Người dân có thể trồng chè hoặc cà phê phù hợp với từng nơi.',
        isTrue: true,
        explanation: 'Đất và khí hậu đồi núi phù hợp có thể tạo điều kiện cho cây công nghiệp.',
      },
      {
        label: 'b',
        text: 'Khu rừng được bảo vệ và tổ chức tham quan theo quy định. Cảnh quan, hệ sinh thái phong phú có thể hỗ trợ phát triển du lịch sinh thái.',
        isTrue: true,
        explanation: 'Rừng có giá trị bảo tồn và tạo điều kiện phát triển du lịch sinh thái.',
      },
      {
        label: 'c',
        text: 'Một con sông nước dâng nhanh sau mưa lớn. Khu đất thấp ven sông ít có nguy cơ ngập hơn khu đất cao ở gần đó.',
        isTrue: false,
        explanation: 'Nước dâng nhanh có thể gây ngập lụt ở vùng thấp.',
      },
      {
        label: 'd',
        text: 'Một vùng có thời gian dài ít mưa, ruộng thiếu nước. Tăng diện tích cây cần nhiều nước khi chưa có thêm nguồn tưới là cách giảm khó khăn do hạn hán.',
        isTrue: false,
        explanation: 'Khi thiếu nước, cần dự trữ và sử dụng nước hợp lí thay vì lãng phí.',
      },
    ],
  }),
  mkEssay({
    id: 'lsdl_b15_m103_q6',
    lessonId: L,
    examId: 'lsdl_b15_m103',
    difficulty: 'van_dung',
    prompt:
      'Quan sát bảng nhiệt độ và lượng mưa tại điểm C thuộc khu vực Bắc Trung Bộ. So sánh lượng mưa của tháng 1–2 với tháng 9–10. Theo bảng, nhóm tháng nào mưa nhiều hơn? Nêu một nhận xét về sự khác biệt nhiệt độ giữa hai nhóm tháng.',
    imageUrl: SVG_B15_CLIMATE_C,
    imageCaption: 'Bảng và biểu đồ nhiệt độ, lượng mưa tại điểm C (số liệu giả định luyện tập)',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c6a',
        label: 'So sánh lượng mưa tháng 1–2 và tháng 9–10',
        keywords: ['tháng 9', 'tháng 10', 'mưa nhiều hơn', '280', '355', 'nhiều hơn'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Tháng 9–10 mưa nhiều hơn tháng 1–2 (280–355 mm so với 45–32 mm).',
      },
      {
        id: 'c6b',
        label: 'Nhận xét sự khác biệt nhiệt độ giữa hai nhóm tháng',
        keywords: ['cao hơn', 'dưới 20', '18', '19', '27', '25', 'ấm hơn', 'lạnh hơn'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Nhiệt độ tháng 9–10 cao hơn tháng 1–2 (tháng 1–2 dưới 20°C: 18–19°C; tháng 9–10 từ 25°C trở lên: 25–27°C).',
      },
    ],
    modelAnswer:
      'Theo bảng, nhóm tháng 9–10 (280 mm và 355 mm) mưa nhiều hơn hẳn tháng 1–2 (45 mm và 32 mm). Về nhiệt độ, tháng 9–10 có nhiệt độ cao hơn tháng 1–2: tháng 1–2 dưới 20°C (18°C và 19°C), còn tháng 9–10 từ 25°C trở lên (27°C và 25°C).',
    step2Hint:
      'So sánh lượng mưa tháng 1–2 (45, 32 mm) với tháng 9–10 (280, 355 mm), rồi so sánh nhiệt độ hai nhóm tháng (18–19°C so với 25–27°C).',
  }),
  mkEssay({
    id: 'lsdl_b15_m103_q7',
    lessonId: L,
    examId: 'lsdl_b15_m103',
    difficulty: 'van_dung',
    prompt:
      'Ở nơi gia đình em đang lưu trú, mưa lớn có thể gây ngập lụt. Em hãy nêu hai việc nên làm cùng người lớn khi có cảnh báo lũ và giải thích lí do.',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c7a',
        label: 'Việc làm an toàn 1 và lí do',
        keywords: ['cảnh báo', 'người lớn', 'di chuyển', 'nơi an toàn', 'tránh ngập', 'nơi cao'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Theo dõi cảnh báo, làm theo người lớn và di chuyển đến nơi an toàn khi được yêu cầu để tránh ngập sâu.',
      },
      {
        id: 'c7b',
        label: 'Việc làm an toàn 2 và lí do',
        keywords: ['không đi qua', 'đường ngập', 'nước chảy xiết', 'chuẩn bị', 'đồ thiết yếu', 'nguy hiểm', 'chủ động'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Không đi qua đường ngập, dòng nước chảy xiết; chuẩn bị đồ thiết yếu cùng người lớn để giảm nguy hiểm.',
      },
    ],
    modelAnswer:
      'Thứ nhất, theo dõi cảnh báo lũ, làm theo người lớn và di chuyển đến nơi cao, an toàn khi có yêu cầu để tránh ngập sâu. Thứ hai, tuyệt đối không đi qua đường ngập hay dòng nước chảy xiết và cùng người lớn chuẩn bị đồ thiết yếu để giảm nguy hiểm, chủ động ứng phó.',
    step2Hint:
      'Nêu hai việc làm an toàn cùng người lớn khi có lũ (theo dõi cảnh báo – di chuyển nơi an toàn; không đi qua nước chảy xiết – chuẩn bị đồ thiết yếu) kèm lí do.',
  }),
  mkEssay({
    id: 'lsdl_b15_m103_q8',
    lessonId: L,
    examId: 'lsdl_b15_m103',
    difficulty: 'van_dung',
    prompt:
      'Khi tham quan một khu rừng, em thấy nhóm bạn định đi ra khỏi lối tham quan được phép để tìm chim rừng. Em sẽ nhắc nhóm điều gì và đề xuất thêm một việc làm để bảo vệ rừng? Giải thích.',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c8a',
        label: 'Lời nhắc đi đúng lối và lí do',
        keywords: ['đúng lối', 'quy định', 'hại cây', 'động vật', 'nguy hiểm', 'lạc'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Nhắc đi đúng lối quy định để tránh làm hại cây, quấy nhiễu động vật hoặc gặp nguy hiểm.',
      },
      {
        id: 'c8b',
        label: 'Việc làm bảo vệ rừng khác và giải thích',
        keywords: ['tiếng động', 'không bắt', 'không hái', 'gom rác', 'không xả rác', 'bảo vệ rừng', 'yên tĩnh'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Không gây tiếng động lớn, không bắt động vật, không hái cây hoặc thu gom rác an toàn theo hướng dẫn.',
      },
    ],
    modelAnswer:
      'Em sẽ nhắc nhóm bạn đi đúng lối tham quan quy định để không làm hại cây cối, không quấy nhiễu chim rừng và tránh gặp nguy hiểm, bị lạc. Em đề xuất thêm là cả nhóm giữ yên lặng, không bắt động vật và không xả rác để bảo vệ môi trường rừng.',
    step2Hint:
      'Nhắc bạn đi đúng lối quy định để giữ an toàn và không quấy nhiễu động vật, rồi nêu thêm một việc bảo vệ rừng như không xả rác/giữ yên tĩnh.',
  }),
  mkEssay({
    id: 'lsdl_b15_m103_q9',
    lessonId: L,
    examId: 'lsdl_b15_m103',
    difficulty: 'van_dung',
    prompt:
      'Một địa phương vùng cao nguyên gặp hạn hán, các bạn nhỏ phải tiết kiệm nước sạch. Lớp em muốn gửi lời động viên và hỗ trợ. Hãy nêu hai việc làm cụ thể và ích lợi của từng việc.',
    points: 1,
    minWords: 12,
    criteria: [
      {
        id: 'c9a',
        label: 'Việc làm động viên 1 và ích lợi',
        keywords: ['viết thư', 'thiệp', 'động viên', 'chia sẻ', 'khích lệ'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Viết thư, làm thiệp hoặc gửi lời động viên qua giáo viên để chia sẻ, khích lệ các bạn.',
      },
      {
        id: 'c9b',
        label: 'Việc làm hỗ trợ 2 và ích lợi',
        keywords: ['quyên góp', 'nhà trường', 'tiết kiệm nước', 'tuyên truyền', 'ủng hộ', 'cộng đồng'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Tham gia quyên góp phù hợp theo chương trình của nhà trường hoặc tuyên truyền tiết kiệm nước để hỗ trợ cộng đồng.',
      },
    ],
    modelAnswer:
      'Thứ nhất, lớp em viết thư và làm thiệp gửi lời động viên qua giáo viên để chia sẻ, khích lệ tinh thần các bạn. Thứ hai, tham gia quyên góp nước sạch hoặc đồ dùng thiết yếu qua chương trình nhà trường và tuyên truyền tiết kiệm nước để nâng cao ý thức bảo vệ nguồn nước.',
    step2Hint:
      'Nêu 2 việc làm thiết thực (viết thư/thiệp động viên; tham gia quyên góp theo nhà trường hoặc tuyên truyền tiết kiệm nước) cùng ích lợi.',
  }),

  // =========================================================================
  // BÀI 15 — BỘ 3 ĐỀ ÔN TẬP: ĐỀ SỐ 01 (25–30 phút, 11 câu, 10,0 điểm)
  // =========================================================================
  mkMatch({
    id: 'lsdl_b15_de01_q1',
    lessonId: L,
    examId: 'lsdl_b15_de01',
    prompt: 'Nối mỗi yếu tố ở cột A với nội dung phù hợp ở cột B.',
    points: 1,
    pairs: [
      {
        id: 'p1',
        leftText: 'Dãy núi Bạch Mã',
        rightText: 'Ranh giới tự nhiên tạo sự khác biệt nhiệt độ giữa phía bắc và phía nam vùng.',
      },
      {
        id: 'p2',
        leftText: 'Đồng bằng ven biển',
        rightText: 'Dải đất nhỏ, hẹp nằm ở phía đông, thường có cồn cát và đầm phá.',
      },
      {
        id: 'p3',
        leftText: 'Sông ngòi trong vùng',
        rightText: 'Phần lớn là sông ngắn và dốc, nước lên nhanh vào mùa mưa lũ.',
      },
      {
        id: 'p4',
        leftText: 'Hoàng Sa và Trường Sa',
        rightText: 'Hai quần đảo lớn của Việt Nam nằm trên vùng Biển Đông thuộc miền Trung.',
      },
    ],
    rightOrder: ['p3', 'p4', 'p1', 'p2'], // 1-(3), 2-(4), 3-(1), 4-(2)
  }),
  mkMc({
    id: 'lsdl_b15_de01_q2a',
    lessonId: L,
    examId: 'lsdl_b15_de01',
    prompt: 'Vùng Bắc Trung Bộ và Nam Trung Bộ tiếp giáp với hai quốc gia nào ở phía tây?',
    options: ['Trung Quốc và Lào.', 'Lào và Cam-pu-chia.', 'Trung Quốc và Cam-pu-chia.', 'Thái Lan và Lào.'],
    correct: 'b',
    explanation: 'Vùng Bắc Trung Bộ và Nam Trung Bộ nằm ở giữa lãnh thổ nước ta, phía tây tiếp giáp với Lào và Cam-pu-chia.',
    imageUrl: IMG_VN_MAP_2025,
    imageCaption: 'Bản đồ hành chính Việt Nam năm 2025 (quan sát các quốc gia tiếp giáp phía tây)',
  }),
  mkMc({
    id: 'lsdl_b15_de01_q2b',
    lessonId: L,
    examId: 'lsdl_b15_de01',
    prompt: 'Vai trò vị trí địa lí nổi bật của vùng Bắc Trung Bộ và Nam Trung Bộ là:',
    options: [
      'Là cầu nối giữa vùng lãnh thổ phía bắc và phía nam đất nước.',
      'Là vùng duy nhất nước ta không giáp biển.',
      'Nằm hoàn toàn ở phía bắc sông Hồng.',
      'Chỉ tiếp giáp với một quốc gia duy nhất là Trung Quốc.',
    ],
    correct: 'a',
    explanation: 'Do nằm ở vị trí trung tâm, vùng là cầu nối giao thông, kinh tế giữa miền Bắc và miền Nam nước ta.',
  }),
  mkMc({
    id: 'lsdl_b15_de01_q3a',
    lessonId: L,
    examId: 'lsdl_b15_de01',
    prompt: 'Sự khác biệt địa hình từ tây sang đông của vùng Bắc Trung Bộ và Nam Trung Bộ là:',
    options: [
      'Phía tây là biển rộng, phía đông là núi cao.',
      'Toàn bộ là đồng bằng thấp bằng phẳng.',
      'Phía tây là đồi núi, phía đông là đồng bằng nhỏ hẹp ven biển.',
      'Phía tây là đầm phá, phía đông là cao nguyên đá.',
    ],
    correct: 'c',
    explanation: 'Địa hình có sự chuyển tiếp rõ rệt từ đồi núi phía tây xuống dải đồng bằng nhỏ, hẹp ven biển phía đông.',
    imageUrl: IMG_B15_NATURE,
    imageCaption: 'Sự chuyển tiếp địa hình từ đồi núi phía tây xuống đồng bằng ven biển phía đông',
  }),
  mkMc({
    id: 'lsdl_b15_de01_q3b',
    lessonId: L,
    examId: 'lsdl_b15_de01',
    prompt: 'Vào mùa hạ, khu vực phía bắc dãy Bạch Mã thường có đặc điểm thời tiết nào?',
    options: [
      'Rét đậm và có băng tuyết.',
      'Mưa rào kéo dài liên tục suốt tháng.',
      'Có gió mùa Đông Bắc tràn về gây lạnh.',
      'Ít mưa, chịu ảnh hưởng của gió Tây Nam khô nóng.',
    ],
    correct: 'd',
    explanation: 'Mùa hạ ở phần phía bắc dãy Bạch Mã ít mưa và chịu tác động của gió Tây Nam khô nóng (gió Lào).',
  }),
  mkMc({
    id: 'lsdl_b15_de01_q4a',
    lessonId: L,
    examId: 'lsdl_b15_de01',
    prompt: 'Dãy sông nào sau đây đều thuộc vùng Bắc Trung Bộ và Nam Trung Bộ?',
    options: [
      'Sông Hồng, sông Thái Bình, sông Lô.',
      'Sông Mã, sông Hương, sông Thu Bồn.',
      'Sông Tiền, sông Hậu, sông Sài Gòn.',
      'Sông Đà, sông Chảy, sông Gâm.',
    ],
    correct: 'b',
    explanation: 'Sông Mã, sông Cả, sông Gianh, sông Hương, sông Thu Bồn, sông Trà Khúc là các sông tiêu biểu ở miền Trung.',
  }),
  mkMc({
    id: 'lsdl_b15_de01_q4b',
    lessonId: L,
    examId: 'lsdl_b15_de01',
    prompt: 'Hiện tượng thiên tai nào thường xảy ra ở vùng núi miền Trung vào mùa mưa lũ?',
    options: [
      'Băng tuyết phủ dày.',
      'Sương muối kéo dài.',
      'Hạn hán, thiếu nước quanh năm.',
      'Lũ quét và sạt lở đất.',
    ],
    correct: 'd',
    explanation: 'Do sông ngắn, dốc và địa hình đồi núi, mưa lớn mùa lũ dễ gây ra lũ quét và sạt lở đất.',
  }),
  mkTf({
    id: 'lsdl_b15_de01_q5',
    lessonId: L,
    examId: 'lsdl_b15_de01',
    prompt: 'Đúng ghi Đ, sai ghi S vào ô trống.',
    statements: [
      {
        label: 'a',
        text: 'Vùng Bắc Trung Bộ và Nam Trung Bộ tiếp giáp với Biển Đông ở phía đông.',
        isTrue: true,
        explanation: 'Đúng vị trí địa lí của vùng.',
      },
      {
        label: 'b',
        text: 'Phần phía nam dãy Bạch Mã hằng năm thường có 1–2 tháng nhiệt độ dưới 20°C.',
        isTrue: false,
        explanation: 'Đây là đặc điểm của phần phía bắc dãy Bạch Mã; phía nam nhiệt độ cao quanh năm.',
      },
      {
        label: 'c',
        text: 'Ven biển của vùng thường xuất hiện các cồn cát và đầm phá.',
        isTrue: true,
        explanation: 'Đúng đặc điểm địa hình ven biển miền Trung.',
      },
      {
        label: 'd',
        text: 'Đồng bằng ven biển miền Trung rất thích hợp để trồng rừng phòng hộ đầu nguồn.',
        isTrue: false,
        explanation: 'Rừng phòng hộ đầu nguồn được trồng ở vùng đồi núi phía tây; đồng bằng trồng cây công nghiệp hằng năm như lạc, mía.',
      },
    ],
  }),
  mkEssay({
    id: 'lsdl_b15_de01_q6',
    lessonId: L,
    examId: 'lsdl_b15_de01',
    difficulty: 'van_dung',
    prompt:
      'So sánh sự khác nhau về nhiệt độ giữa phần phía bắc và phần phía nam dãy núi Bạch Mã. Giải thích ngắn gọn vì sao có sự khác nhau đó.',
    points: 1.5,
    minWords: 15,
    criteria: [
      {
        id: 'c6_1',
        label: 'Nhiệt độ phần phía bắc dãy Bạch Mã',
        keywords: ['phía bắc', 'dưới 20', '1–2 tháng', '1-2 tháng', 'mùa đông', 'lạnh'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Phía bắc dãy Bạch Mã có khoảng 1–2 tháng nhiệt độ dưới 20°C.',
      },
      {
        id: 'c6_2',
        label: 'Nhiệt độ phần phía nam dãy Bạch Mã',
        keywords: ['phía nam', 'cao quanh năm', 'nóng quanh năm', 'ấm áp quanh năm'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Phía nam dãy Bạch Mã có nhiệt độ cao quanh năm.',
      },
      {
        id: 'c6_3',
        label: 'Giải thích vai trò dãy Bạch Mã',
        keywords: ['chắn', 'gió mùa đông bắc', 'bạch mã'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'Dãy Bạch Mã chắn gió mùa Đông Bắc nên phía bắc chịu ảnh hưởng rõ, còn phía nam ít chịu ảnh hưởng.',
      },
    ],
    modelAnswer:
      'Phần phía bắc dãy Bạch Mã có khoảng 1–2 tháng nhiệt độ dưới 20°C, còn phần phía nam dãy Bạch Mã có nhiệt độ cao quanh năm. Nguyên nhân là do dãy núi Bạch Mã chắn gió mùa Đông Bắc nên phía bắc chịu ảnh hưởng rõ rệt, còn phía nam ít chịu ảnh hưởng của gió mùa Đông Bắc.',
    step2Hint:
      'Nêu đủ 3 ý: nhiệt độ phía bắc dãy Bạch Mã (1–2 tháng dưới 20°C), nhiệt độ phía nam (cao quanh năm) và lí do (dãy Bạch Mã chắn gió mùa Đông Bắc).',
  }),
  mkEssay({
    id: 'lsdl_b15_de01_q7',
    lessonId: L,
    examId: 'lsdl_b15_de01',
    difficulty: 'van_dung',
    prompt:
      'Nêu 2 tác động tích cực và 2 tác động tiêu cực của môi trường thiên nhiên đối với đời sống và sản xuất của người dân vùng Bắc Trung Bộ và Nam Trung Bộ.',
    points: 1.5,
    minWords: 16,
    criteria: [
      {
        id: 'c7_1',
        label: 'Nêu được 2 tác động tích cực',
        keywords: ['hải sản', 'làm muối', 'du lịch', 'lạc', 'mía', 'cây lâu năm', 'thuỷ điện', 'điện gió', 'điện mặt trời', 'trồng rừng'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'Biển rộng thuận lợi đánh bắt/nuôi hải sản, làm muối, du lịch biển; đồi núi trồng cây lâu năm, thuỷ điện, điện gió, điện mặt trời.',
      },
      {
        id: 'c7_2',
        label: 'Nêu được 2 tác động tiêu cực',
        keywords: ['bão', 'ngập lụt', 'lũ quét', 'sạt lở', 'hạn hán', 'cát bay', 'thiếu nước'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'Mùa mưa có bão gây ngập lụt đồng bằng, lũ quét, sạt lở đất miền núi; mùa khô có hạn hán, cát bay ven biển.',
      },
    ],
    modelAnswer:
      'Tác động tích cực: vùng biển rộng thuận lợi đánh bắt hải sản, làm muối, phát triển du lịch biển; đồng bằng trồng lạc, mía và đồi núi giàu tiềm năng trồng cây công nghiệp, thuỷ điện, điện gió, điện mặt trời. Tác động tiêu cực: mùa mưa bão dễ gây ngập lụt, lũ quét, sạt lở đất; mùa khô thường xảy ra hạn hán thiếu nước và cát bay ven biển.',
    step2Hint:
      'Chia câu trả lời thành 2 phần rõ ràng: 2 thuận lợi (tích cực) từ biển, đất, nắng gió và 2 khó khăn (tiêu cực) từ bão lũ, sạt lở, hạn hán, cát bay.',
  }),
  mkEssay({
    id: 'lsdl_b15_de01_q8',
    lessonId: L,
    examId: 'lsdl_b15_de01',
    difficulty: 'nang_cao',
    prompt:
      'Vào mùa mưa bão, nhiều bạn học sinh ở vùng Bắc Trung Bộ và Nam Trung Bộ gặp khó khăn vì ngập lụt, mất sách vở. Em hãy đề xuất 2 biện pháp phòng, chống thiên tai lâu dài cho vùng và kể 2 việc em có thể làm để chia sẻ khó khăn với các bạn.',
    points: 2,
    minWords: 20,
    criteria: [
      {
        id: 'c8_1',
        label: '2 biện pháp phòng, chống thiên tai lâu dài',
        keywords: ['trồng rừng', 'bảo vệ rừng', 'dự báo', 'thuỷ lợi', 'đê điều', 'chắn sóng', 'chắn cát'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Trồng và bảo vệ rừng; dự báo thiên tai kịp thời; xây dựng, hoàn thiện hệ thống thuỷ lợi, đê điều/công trình chắn sóng.',
      },
      {
        id: 'c8_2',
        label: '2 việc làm chia sẻ phù hợp lứa tuổi',
        keywords: ['quyên góp', 'sách vở', 'quần áo', 'đồ dùng', 'gây quỹ', 'ủng hộ', 'viết thư', 'động viên'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Quyên góp sách vở, quần áo, đồ dùng học tập; tham gia phong trào gây quỹ ủng hộ; viết thư động viên bạn bè.',
      },
    ],
    modelAnswer:
      'Hai biện pháp lâu dài: trồng và bảo vệ rừng đầu nguồn, rừng phòng hộ ven biển; đồng thời dự báo thiên tai kịp thời và hoàn thiện hệ thống thuỷ lợi, đê điều chắn sóng. Hai việc em có thể làm: quyên góp sách vở, quần áo, đồ dùng học tập ủng hộ các bạn và viết thư động viên giúp các bạn vượt qua khó khăn.',
    step2Hint:
      'Gồm 2 phần: (1) 2 biện pháp lâu dài của địa phương/nhà nước (trồng rừng, dự báo, thuỷ lợi); (2) 2 việc làm chia sẻ của học sinh (quyên góp sách vở, viết thư động viên).',
  }),

  // =========================================================================
  // BÀI 15 — BỘ 3 ĐỀ ÔN TẬP: ĐỀ SỐ 02 (25–30 phút, 11 câu, 10,0 điểm)
  // =========================================================================
  mkMatch({
    id: 'lsdl_b15_de02_q1',
    lessonId: L,
    examId: 'lsdl_b15_de02',
    prompt: 'Nối mỗi tiềm năng / đặc điểm ở cột A với hoạt động sản xuất hoặc tác động ở cột B.',
    points: 1,
    pairs: [
      {
        id: 'p1',
        leftText: 'Vùng biển rộng, bờ biển dài',
        rightText: 'Đánh bắt, nuôi trồng hải sản, du lịch biển, sản xuất muối và giao thông biển.',
      },
      {
        id: 'p2',
        leftText: 'Đồng bằng ven biển',
        rightText: 'Thích hợp trồng các loại cây công nghiệp hằng năm như lạc, mía.',
      },
      {
        id: 'p3',
        leftText: 'Vùng đồi núi, cao nguyên',
        rightText: 'Phát triển trồng rừng, cây công nghiệp lâu năm (cà phê, chè) và chăn nuôi gia súc.',
      },
      {
        id: 'p4',
        leftText: 'Nhiều nắng và gió quanh năm',
        rightText: 'Tiềm năng lớn để phát triển năng lượng tái tạo như điện gió, điện mặt trời.',
      },
    ],
    rightOrder: ['p4', 'p1', 'p3', 'p2'], // 1-(2), 2-(4), 3-(3), 4-(1)
  }),
  mkMc({
    id: 'lsdl_b15_de02_q2a',
    lessonId: L,
    examId: 'lsdl_b15_de02',
    prompt: 'Vùng Bắc Trung Bộ và Nam Trung Bộ KHÔNG tiếp giáp với vùng nào sau đây?',
    options: [
      'Trung du và miền núi phía Bắc.',
      'Đồng bằng Bắc Bộ.',
      'Nam Bộ.',
      'Trung Quốc (biên giới phía bắc).',
    ],
    correct: 'd',
    explanation: 'Vùng tiếp giáp với Lào, Cam-pu-chia, Biển Đông, Trung du và miền núi phía Bắc, Đồng bằng Bắc Bộ và Nam Bộ — không giáp Trung Quốc.',
    imageUrl: IMG_VN_MAP_2025,
    imageCaption: 'Bản đồ hành chính Việt Nam năm 2025',
  }),
  mkMc({
    id: 'lsdl_b15_de02_q2b',
    lessonId: L,
    examId: 'lsdl_b15_de02',
    prompt: 'Địa danh thiên nhiên nổi tiếng nào nằm ở vùng Bắc Trung Bộ và Nam Trung Bộ?',
    options: [
      'Vườn quốc gia Phong Nha – Kẻ Bàng.',
      'Đỉnh núi Phan-xi-păng.',
      'Vịnh Hạ Long.',
      'Đồng bằng sông Cửu Long.',
    ],
    correct: 'a',
    explanation: 'Vườn quốc gia Phong Nha – Kẻ Bàng nằm ở miền Trung (giáp dãy Trường Sơn).',
  }),
  mkMc({
    id: 'lsdl_b15_de02_q3a',
    lessonId: L,
    examId: 'lsdl_b15_de02',
    prompt: 'Vì sao sông ngòi ở vùng Bắc Trung Bộ và Nam Trung Bộ phần lớn ngắn và dốc?',
    options: [
      'Vì vùng toàn bộ là đồng bằng phẳng rộng lớn.',
      'Vì dãy núi ở phía tây nằm gần sát biển ở phía đông.',
      'Vì vùng này không có mưa trong cả năm.',
      'Vì sông chỉ chảy từ nam ra bắc.',
    ],
    correct: 'b',
    explanation: 'Do dải đất hẹp ngang, dãy Trường Sơn nằm sát Biển Đông nên sông bắt nguồn từ núi đổ nhanh ra biển, tạo đặc điểm ngắn và dốc.',
    imageUrl: IMG_B15_NATURE,
    imageCaption: 'Dải đất hẹp ngang với dãy núi phía tây gần sát Biển Đông',
  }),
  mkMc({
    id: 'lsdl_b15_de02_q3b',
    lessonId: L,
    examId: 'lsdl_b15_de02',
    prompt: 'Hiện tượng thiên nhiên nào ở vùng ven biển miền Trung ảnh hưởng xấu đến sinh hoạt và sản xuất?',
    options: [
      'Tuyết rơi dày đặc.',
      'Mưa đá quanh năm.',
      'Cát bay lấn đồng ruộng, đường giao thông.',
      'Nước biển đóng băng.',
    ],
    correct: 'c',
    explanation: 'Ven biển miền Trung có nhiều cồn cát nên vào mùa gió mạnh dễ xảy ra hiện tượng cát bay.',
  }),
  mkMc({
    id: 'lsdl_b15_de02_q4a',
    lessonId: L,
    examId: 'lsdl_b15_de02',
    prompt: 'Mùa mưa bão thường tập trung vào khoảng thời gian nào ở vùng Bắc Trung Bộ và Nam Trung Bộ?',
    options: ['Mùa xuân.', 'Mùa thu – đông.', 'Chỉ vào tháng 1 âm lịch.', 'Không có mùa mưa.'],
    correct: 'b',
    explanation: 'Vào mùa thu – đông, vùng Bắc Trung Bộ và Nam Trung Bộ thường đón nhiều đợt mưa lớn và bão.',
  }),
  mkMc({
    id: 'lsdl_b15_de02_q4b',
    lessonId: L,
    examId: 'lsdl_b15_de02',
    prompt: 'Nguồn năng lượng sạch nào có tiềm năng phát triển mạnh ở vùng này nhờ lợi thế tự nhiên?',
    options: [
      'Điện gió, điện mặt trời và thuỷ điện.',
      'Chỉ có nhiệt điện than.',
      'Điện từ băng tan.',
      'Không thể xây dựng nhà máy điện.',
    ],
    correct: 'a',
    explanation: 'Địa hình dốc có sông suối thuận lợi thuỷ điện; nhiều nắng và gió thuận lợi cho điện mặt trời, điện gió.',
  }),
  mkTf({
    id: 'lsdl_b15_de02_q5',
    lessonId: L,
    examId: 'lsdl_b15_de02',
    prompt: 'Đúng ghi Đ, sai ghi S vào ô trống.',
    statements: [
      {
        label: 'a',
        text: 'Đèo Hải Vân là một địa danh nổi tiếng nằm trên dãy núi Bạch Mã.',
        isTrue: true,
        explanation: 'Đúng đặc điểm địa lí Bài 15 KNTT.',
      },
      {
        label: 'b',
        text: 'Mùa hạ ở vùng Bắc Trung Bộ và Nam Trung Bộ luôn mát mẻ và mưa to nhất năm.',
        isTrue: false,
        explanation: 'Mùa hạ thường ít mưa; phía bắc có gió Tây Nam khô nóng, phía nam dễ hạn hán.',
      },
      {
        label: 'c',
        text: 'Trồng và bảo vệ rừng giúp giảm lũ quét, sạt lở đất và chắn cát bay ven biển.',
        isTrue: true,
        explanation: 'Đúng vai trò thiết thực của rừng phòng hộ.',
      },
      {
        label: 'd',
        text: 'Vùng này có diện tích đồng bằng lớn hơn nhiều so với Đồng bằng sông Cửu Long.',
        isTrue: false,
        explanation: 'Đồng bằng miền Trung nhỏ hẹp, bị chia cắt bởi các dãy núi lan ra sát biển.',
      },
    ],
  }),
  mkEssay({
    id: 'lsdl_b15_de02_q6',
    lessonId: L,
    examId: 'lsdl_b15_de02',
    difficulty: 'van_dung',
    prompt:
      'Trình bày 2 đặc điểm chính của sông ngòi vùng Bắc Trung Bộ và Nam Trung Bộ. Kể tên 3 con sông tiêu biểu của vùng.',
    points: 1.5,
    minWords: 14,
    criteria: [
      {
        id: 'c6_1',
        label: 'Nêu 2 đặc điểm chính của sông ngòi',
        keywords: ['ngắn', 'dốc', 'lên nhanh', 'ngập lụt', 'lũ quét', 'nhiều sông'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'Nhiều sông nhưng phần lớn ngắn và dốc; vào mùa mưa lũ nước sông lên nhanh dễ gây ngập lụt, lũ quét.',
      },
      {
        id: 'c6_2',
        label: 'Kể tên 3 con sông tiêu biểu của vùng',
        keywords: ['sông mã', 'sông cả', 'sông gianh', 'sông hương', 'sông thu bồn', 'sông trà khúc', 'sông ba', 'sông đà rằng'],
        minMatches: 3,
        points: 0.75,
        sampleDetail: 'Ví dụ: sông Mã, sông Cả, sông Gianh, sông Hương, sông Thu Bồn, sông Trà Khúc.',
      },
    ],
    modelAnswer:
      'Vùng có nhiều sông nhưng phần lớn đều ngắn và dốc; vào mùa mưa lũ nước sông dâng lên rất nhanh, dễ gây ngập lụt và lũ quét. Ba con sông tiêu biểu của vùng là: sông Mã, sông Hương và sông Thu Bồn (hoặc sông Cả, sông Gianh, sông Trà Khúc).',
    step2Hint:
      'Nêu 2 đặc điểm sông ngòi (ngắn và dốc; mùa mưa nước lên nhanh) và kể ít nhất 3 tên sông ở miền Trung.',
  }),
  mkEssay({
    id: 'lsdl_b15_de02_q7',
    lessonId: L,
    examId: 'lsdl_b15_de02',
    difficulty: 'van_dung',
    prompt:
      'Dựa vào đặc điểm thiên nhiên đã học, em hãy giải thích vì sao vùng Bắc Trung Bộ và Nam Trung Bộ rất thuận lợi để phát triển du lịch biển và nghề làm muối.',
    points: 1.5,
    minWords: 16,
    criteria: [
      {
        id: 'c7_1',
        label: 'Giải thích thuận lợi phát triển du lịch biển',
        keywords: ['bãi biển đẹp', 'bờ biển dài', 'vũng vịnh', 'đầm phá', 'đảo', 'biển rộng', 'cảnh quan'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'Có vùng biển rộng, bờ biển kéo dài, nhiều bãi biển đẹp, vũng vịnh, đầm phá và đảo (như Lý Sơn...).',
      },
      {
        id: 'c7_2',
        label: 'Giải thích thuận lợi phát triển nghề làm muối',
        keywords: ['nước biển mặn', 'nhiều nắng', 'bay hơi', 'mùa khô', 'ít mưa', 'nắng'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'Có bờ biển dài, nước biển mặn và nhiều ngày nắng (nhất là mùa khô, ít mưa) giúp nước biển bay hơi nhanh.',
      },
    ],
    modelAnswer:
      'Vùng thuận lợi phát triển du lịch biển vì có vùng biển rộng, bờ biển dài với nhiều bãi biển đẹp, vũng vịnh, đầm phá và đảo. Vùng thuận lợi làm muối vì có nước biển mặn và nhiều ngày nắng (nhất là vào mùa khô, ít mưa) giúp nước biển bay hơi nhanh để kết tinh muối.',
    step2Hint:
      'Giải thích riêng 2 ngành: du lịch biển nhờ bãi biển đẹp/vũng vịnh/đảo; làm muối nhờ nước biển mặn và nhiều nắng giúp bay hơi nhanh.',
  }),
  mkEssay({
    id: 'lsdl_b15_de02_q8',
    lessonId: L,
    examId: 'lsdl_b15_de02',
    difficulty: 'nang_cao',
    prompt:
      'Hãy viết 1 câu thơ hoặc câu hát mà em biết về dãy Trường Sơn (hoặc vùng đất miền Trung). Theo em, vì sao việc trồng và bảo vệ rừng ở vùng núi phía tây lại giúp bảo vệ được cả người dân ở đồng bằng ven biển?',
    points: 2,
    minWords: 20,
    criteria: [
      {
        id: 'c8_1',
        label: 'Ghi đúng 1 câu thơ hoặc câu hát về Trường Sơn / miền Trung',
        keywords: ['trường sơn', 'hai màu mây', 'nơi nắng nơi mưa', 'miền trung', 'đông trường sơn', 'tây trường sơn', 'bạch mã'],
        minMatches: 1,
        points: 0.75,
        sampleDetail: 'Ví dụ: "Một dãy núi mà hai màu mây / Nơi nắng nơi mưa, khí trời cũng khác" (Phạm Tiến Duật).',
      },
      {
        id: 'c8_2',
        label: 'Giải thích vai trò rừng vùng núi phía tây đối với đồng bằng ven biển',
        keywords: ['giữ nước', 'xói mòn', 'lũ quét', 'sạt lở', 'ngập lụt', 'đồng bằng', 'dòng chảy'],
        minMatches: 2,
        points: 1.25,
        sampleDetail: 'Rừng đầu nguồn giúp giữ nước, ngăn dòng chảy xiết và xói mòn; hạn chế lũ quét, sạt lở và giảm nước dồn ồ ạt gây ngập lụt đồng bằng ven biển.',
      },
    ],
    modelAnswer:
      'Câu thơ về dãy Trường Sơn: "Một dãy núi mà hai màu mây / Nơi nắng nơi mưa, khí trời cũng khác" (Phạm Tiến Duật). Việc trồng và bảo vệ rừng đầu nguồn ở vùng núi phía tây giúp tán cây và rễ cây giữ nước, ngăn dòng chảy xiết và xói mòn đất; nhờ đó hạn chế lũ quét, sạt lở đất và giảm lượng nước dồn ồ ạt gây ngập lụt ở đồng bằng ven biển.',
    step2Hint:
      'Viết 1 câu thơ/câu hát về dãy Trường Sơn (như thơ Phạm Tiến Duật), sau đó giải thích cơ chế rừng đầu nguồn giữ nước giúp giảm lũ lụt cho vùng đồng bằng hạ lưu.',
  }),

  // =========================================================================
  // BÀI 15 — BỘ 3 ĐỀ ÔN TẬP: ĐỀ SỐ 03 (25–30 phút, 11 câu, 10,0 điểm)
  // =========================================================================
  mkMatch({
    id: 'lsdl_b15_de03_q1',
    lessonId: L,
    examId: 'lsdl_b15_de03',
    prompt: 'Nối mỗi thiên tai ở cột A với khu vực thường xảy ra hoặc biện pháp ứng phó phù hợp ở cột B.',
    points: 1,
    pairs: [
      {
        id: 'p1',
        leftText: 'Lũ quét, sạt lở đất',
        rightText: 'Thường xảy ra ở vùng đồi núi dốc khi có mưa lớn kéo dài.',
      },
      {
        id: 'p2',
        leftText: 'Ngập lụt diện rộng',
        rightText: 'Thường xảy ra ở các đồng bằng ven biển vào mùa mưa bão.',
      },
      {
        id: 'p3',
        leftText: 'Hạn hán thiếu nước',
        rightText: 'Thường xảy ra vào mùa khô, nhất là ở phía nam dãy Bạch Mã.',
      },
      {
        id: 'p4',
        leftText: 'Cát bay ven biển',
        rightText: 'Khắc phục bằng cách trồng dải cây phi lao, rừng phòng hộ chắn gió ven biển.',
      },
    ],
    rightOrder: ['p3', 'p4', 'p2', 'p1'], // 1-(4), 2-(3), 3-(1), 4-(2)
  }),
  mkMc({
    id: 'lsdl_b15_de03_q2a',
    lessonId: L,
    examId: 'lsdl_b15_de03',
    prompt: 'Vùng đất nào gồm cả phần phía bắc và phần phía nam dãy núi Bạch Mã, kéo dài ven Biển Đông?',
    options: [
      'Vùng Trung du và miền núi phía Bắc.',
      'Vùng Đồng bằng Bắc Bộ.',
      'Vùng Bắc Trung Bộ và Nam Trung Bộ.',
      'Vùng Nam Bộ.',
    ],
    correct: 'c',
    explanation: 'Dãy núi Bạch Mã nằm giữa dải đất miền Trung, chia vùng Bắc Trung Bộ và Nam Trung Bộ thành hai phần có sự khác biệt về nhiệt độ.',
    imageUrl: IMG_VN_MAP_2025,
    imageCaption: 'Bản đồ hành chính Việt Nam năm 2025',
  }),
  mkMc({
    id: 'lsdl_b15_de03_q2b',
    lessonId: L,
    examId: 'lsdl_b15_de03',
    prompt: 'Hai câu thơ “Một dãy núi mà hai màu mây / Nơi nắng nơi mưa, khí trời cũng khác” gợi nhắc đến dãy núi nào?',
    options: ['Dãy Hoàng Liên Sơn.', 'Dãy Trường Sơn.', 'Dãy Tam Đảo.', 'Dãy Đông Triều.'],
    correct: 'b',
    explanation: 'Đó là hai câu thơ nổi tiếng của nhà thơ Phạm Tiến Duật viết về dãy Trường Sơn.',
  }),
  mkMc({
    id: 'lsdl_b15_de03_q3a',
    lessonId: L,
    examId: 'lsdl_b15_de03',
    prompt: 'Đồng bằng ven biển ở vùng Bắc Trung Bộ và Nam Trung Bộ thích hợp trồng những loại cây nào sau đây?',
    options: [
      'Cây công nghiệp hằng năm như lạc, mía.',
      'Cây hoa tuy-líp xứ lạnh.',
      'Chỉ trồng được cây rừng ngập mặn.',
      'Không thể trồng bất kì loại cây nào.',
    ],
    correct: 'a',
    explanation: 'Các đồng bằng ven biển miền Trung phù hợp trồng cây công nghiệp hằng năm như lạc, mía và một số cây lương thực.',
  }),
  mkMc({
    id: 'lsdl_b15_de03_q3b',
    lessonId: L,
    examId: 'lsdl_b15_de03',
    prompt: 'Điều nào sau đây là ĐÚNG về khí hậu phần phía nam dãy Bạch Mã?',
    options: [
      'Có mùa đông lạnh giá kéo dài 4 tháng.',
      'Thường có băng tuyết vào tháng 12.',
      'Hoàn toàn không có gió.',
      'Ít chịu ảnh hưởng gió mùa Đông Bắc, nhiệt độ cao quanh năm.',
    ],
    correct: 'd',
    explanation: 'Phía nam dãy Bạch Mã nóng quanh năm và ít chịu ảnh hưởng của gió mùa Đông Bắc.',
  }),
  mkMc({
    id: 'lsdl_b15_de03_q4a',
    lessonId: L,
    examId: 'lsdl_b15_de03',
    prompt: 'Khi so sánh với Đồng bằng Bắc Bộ, đồng bằng ở vùng Bắc Trung Bộ và Nam Trung Bộ có đặc điểm nào khác biệt?',
    options: [
      'Rộng lớn hơn rất nhiều.',
      'Nhỏ, hẹp và kéo dài ven biển.',
      'Nằm sâu trong đất liền, không giáp biển.',
      'Không có sông chảy qua.',
    ],
    correct: 'b',
    explanation: 'Đồng bằng Bắc Bộ rộng lớn, dạng tam giác; còn đồng bằng miền Trung nhỏ, hẹp nằm dọc ven biển.',
  }),
  mkMc({
    id: 'lsdl_b15_de03_q4b',
    lessonId: L,
    examId: 'lsdl_b15_de03',
    prompt: 'Hành động nào sau đây KHÔNG phải là biện pháp phòng, chống thiên tai hiệu quả?',
    options: [
      'Chặt phá rừng đầu nguồn để lấy gỗ bán.',
      'Theo dõi dự báo thời tiết, thiên tai kịp thời.',
      'Trồng và bảo vệ rừng phòng hộ.',
      'Xây dựng, hoàn thiện hệ thống thuỷ lợi.',
    ],
    correct: 'a',
    explanation: 'Chặt phá rừng đầu nguồn làm gia tăng nguy cơ lũ quét, sạt lở đất và hạn hán.',
  }),
  mkTf({
    id: 'lsdl_b15_de03_q5',
    lessonId: L,
    examId: 'lsdl_b15_de03',
    prompt: 'Đúng ghi Đ, sai ghi S vào ô trống.',
    statements: [
      {
        label: 'a',
        text: 'Đảo Lý Sơn là một hòn đảo nằm ở vùng biển Bắc Trung Bộ và Nam Trung Bộ.',
        isTrue: true,
        explanation: 'Đúng kiến thức Bài 15 KNTT.',
      },
      {
        label: 'b',
        text: 'Gió Tây Nam khô nóng vào mùa hạ gây mưa lớn kéo dài ở phần phía bắc dãy Bạch Mã.',
        isTrue: false,
        explanation: 'Gió Tây Nam khô nóng gây thời tiết khô, nóng và ít mưa.',
      },
      {
        label: 'c',
        text: 'Vùng đồi núi và cao nguyên của vùng thuận lợi trồng cây công nghiệp lâu năm như cà phê, chè.',
        isTrue: true,
        explanation: 'Đúng tác động tích cực của thiên nhiên vùng.',
      },
      {
        label: 'd',
        text: 'Sông Hồng là con sông lớn chảy qua giữa vùng Bắc Trung Bộ và Nam Trung Bộ.',
        isTrue: false,
        explanation: 'Sông Hồng thuộc vùng Đồng bằng Bắc Bộ.',
      },
    ],
  }),
  mkEssay({
    id: 'lsdl_b15_de03_q6',
    lessonId: L,
    examId: 'lsdl_b15_de03',
    difficulty: 'van_dung',
    prompt:
      'Hoàn thành ý so sánh địa hình giữa vùng Đồng bằng Bắc Bộ với đồng bằng ở vùng Bắc Trung Bộ và Nam Trung Bộ (nêu ít nhất 2 điểm khác nhau).',
    imageUrl: IMG_B15_NATURE,
    imageCaption: 'Đặc điểm dải đồng bằng nhỏ, hẹp ven biển với cồn cát, đầm phá và sát đồi núi ở miền Trung',
    points: 1.5,
    minWords: 16,
    criteria: [
      {
        id: 'c6_1',
        label: 'Điểm khác nhau 1: Quy mô và hình dạng',
        keywords: ['rộng lớn', 'nhỏ', 'hẹp', 'dọc ven biển', 'bằng phẳng'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'Đồng bằng Bắc Bộ rộng lớn, bằng phẳng; đồng bằng miền Trung nhỏ, hẹp nằm dọc ven biển.',
      },
      {
        id: 'c6_2',
        label: 'Điểm khác nhau 2: Đặc điểm bồi đắp và ven biển',
        keywords: ['sông hồng', 'chia cắt', 'cồn cát', 'đầm phá', 'sát đồi núi', 'dãy núi'],
        minMatches: 2,
        points: 0.75,
        sampleDetail: 'Đồng bằng Bắc Bộ do sông Hồng – Thái Bình bồi đắp, không bị núi chia cắt ngang; miền Trung sát đồi núi, ven biển có nhiều cồn cát, đầm phá.',
      },
    ],
    modelAnswer:
      'Thứ nhất về quy mô: Đồng bằng Bắc Bộ rộng lớn, bằng phẳng, còn đồng bằng miền Trung nhỏ, hẹp kéo dài dọc ven biển. Thứ hai về đặc điểm: Đồng bằng Bắc Bộ do hệ thống sông Hồng – Thái Bình bồi đắp, ít bị chia cắt, còn đồng bằng miền Trung sát đồi núi, bị các nhánh núi chia cắt ngang và ven biển có nhiều cồn cát, đầm phá.',
    step2Hint:
      'So sánh theo 2 tiêu chí: (1) diện tích/hình dạng (rộng lớn vs nhỏ hẹp dọc ven biển); (2) đặc điểm xung quanh (bồi đắp sông Hồng vs sát đồi núi, nhiều cồn cát, đầm phá).',
  }),
  mkEssay({
    id: 'lsdl_b15_de03_q7',
    lessonId: L,
    examId: 'lsdl_b15_de03',
    difficulty: 'van_dung',
    prompt:
      'Hãy kể tên 3 biện pháp giúp người dân vùng Bắc Trung Bộ và Nam Trung Bộ phòng, chống thiên tai (bão, lũ, hạn hán, cát bay).',
    points: 1.5,
    minWords: 14,
    criteria: [
      {
        id: 'c7_1',
        label: 'Biện pháp 1: Trồng và bảo vệ rừng phòng hộ',
        keywords: ['trồng rừng', 'bảo vệ rừng', 'rừng đầu nguồn', 'chắn cát', 'phi lao'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Trồng và bảo vệ rừng đầu nguồn, rừng ven biển chắn cát bay.',
      },
      {
        id: 'c7_2',
        label: 'Biện pháp 2: Dự báo thiên tai kịp thời',
        keywords: ['dự báo', 'cảnh báo', 'thời tiết', 'chủ động'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Theo dõi và dự báo thiên tai kịp thời.',
      },
      {
        id: 'c7_3',
        label: 'Biện pháp 3: Hệ thống thuỷ lợi / gia cố công trình',
        keywords: ['thuỷ lợi', 'hồ chứa', 'đê điều', 'gia cố', 'chắn sóng', 'trữ nước'],
        minMatches: 1,
        points: 0.5,
        sampleDetail: 'Xây dựng, hoàn thiện hệ thống thuỷ lợi tích trữ nước mùa khô, tiêu lũ mùa mưa và gia cố nhà cửa.',
      },
    ],
    modelAnswer:
      'Ba biện pháp phòng, chống thiên tai là: (1) Trồng và bảo vệ rừng đầu nguồn, rừng phòng hộ ven biển chắn cát; (2) Theo dõi, dự báo thời tiết và thiên tai kịp thời; (3) Xây dựng, hoàn thiện hệ thống thuỷ lợi tích trữ nước mùa khô, tiêu lũ mùa mưa và gia cố nhà cửa trước bão.',
    step2Hint:
      'Kể đủ 3 biện pháp thiết thực: trồng & bảo vệ rừng, dự báo thiên tai kịp thời, xây dựng hệ thống thuỷ lợi/đê điều.',
  }),
  mkEssay({
    id: 'lsdl_b15_de03_q8',
    lessonId: L,
    examId: 'lsdl_b15_de03',
    difficulty: 'nang_cao',
    prompt:
      'Giả sử gia đình em dự định đi du lịch biển ở một tỉnh miền Trung vào mùa thu – đông. Em sẽ khuyên bố mẹ nên lưu ý điều gì về thời tiết? Nếu muốn tận hưởng nắng ấm đẹp trời hơn, em gợi ý đi vào mùa nào và ở phía nào của dãy Bạch Mã?',
    points: 2,
    minWords: 20,
    criteria: [
      {
        id: 'c8_1',
        label: 'Lưu ý về thời tiết mùa thu – đông ở miền Trung',
        keywords: ['mưa lớn', 'bão', 'dự báo thời tiết', 'an toàn', 'mưa bão'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Mùa thu – đông thường có mưa lớn và bão ở miền Trung, cần theo dõi kĩ dự báo thời tiết để đảm bảo an toàn.',
      },
      {
        id: 'c8_2',
        label: 'Gợi ý mùa đi hợp lí và khu vực phía nam dãy Bạch Mã',
        keywords: ['mùa khô', 'ít mưa', 'mùa xuân', 'đầu hè', 'phía nam', 'bạch mã', 'ấm áp'],
        minMatches: 2,
        points: 1,
        sampleDetail: 'Nên đi vào mùa khô / ít mưa (mùa xuân – đầu hè) và chọn bãi biển ở phía nam dãy Bạch Mã vì nhiệt độ ấm áp quanh năm.',
      },
    ],
    modelAnswer:
      'Em sẽ khuyên bố mẹ lưu ý rằng mùa thu – đông là mùa thường có mưa lớn và bão ở miền Trung, nên cần theo dõi kĩ dự báo thời tiết để đảm bảo an toàn. Nếu muốn tận hưởng nắng ấm đẹp trời hơn, em gợi ý gia đình nên đi vào mùa khô/ít mưa (khoảng mùa xuân đến đầu hè) và chọn các bãi biển ở phía nam dãy Bạch Mã vì nơi đây có nhiệt độ ấm áp quanh năm.',
    step2Hint:
      'Gồm 2 ý: (1) lưu ý mùa thu – đông hay có mưa bão, cần xem dự báo thời tiết; (2) gợi ý đi mùa khô/ít mưa và chọn phía nam dãy Bạch Mã vì ấm áp quanh năm.',
  }),
];
