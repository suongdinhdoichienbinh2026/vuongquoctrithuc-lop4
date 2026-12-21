import { Question } from '../../types/curriculum';
import {
  buildScienceWorksheetLesson,
  ScienceWorksheetLessonSpec,
} from './khoaHocPhieuHelpers';

const CD2_SPECS: ScienceWorksheetLessonSpec[] = [
  // =========================================================================
  // BÀI 8: ÁNH SÁNG VÀ SỰ TRUYỀN ÁNH SÁNG
  // =========================================================================
  {
    lessonNumber: 8,
    topicId: 'kh_sgk_cd2',
    lessonId: 'kh_sgk_b8',
    fillStationName: 'Luồng sáng thẳng tắp',
    fillPrompt: 'Điền từ thích hợp vào chỗ trống để hoàn thành kiến thức vật lí ánh sáng:',
    fillBlanks: [
      {
        sentence: 'Trong không khí, ánh sáng luôn được truyền đi theo ___.',
        displayAnswer: 'đường thẳng',
        acceptedAnswers: ['đường thẳng', 'một đường thẳng'],
      },
      {
        sentence:
          'Mặt Trời, ngọn nến đang cháy, bóng đèn điện đang sáng được gọi là những ___ tự nhiên hoặc nhân tạo.',
        displayAnswer: 'vật phát sáng',
        acceptedAnswers: ['vật phát sáng', 'nguồn sáng', 'vật tự phát sáng'],
      },
    ],
    matching: {
      stationName: 'Truyền qua hay cản lại?',
      instruction: 'Nối vật liệu ở Cột A với khả năng cho ánh sáng đi qua tương ứng ở Cột B:',
      leftColumnTitle: 'Cột A — Vật / Nguồn sáng',
      rightColumnTitle: 'Cột B — Đặc điểm về ánh sáng',
      pairs: [
        ['Tấm kính trong, túi ni-lông trong suốt', 'Vật cho hầu hết ánh sáng truyền qua dễ dàng.'],
        ['Quyển sách, tấm bìa cứng, bức tường', 'Vật cản ánh sáng, tạo ra bóng ở phía sau vật.'],
        ['Mặt Trăng, bông hoa, chiếc bàn', 'Là những vật được chiếu sáng, không tự phát sáng.'],
        ['Ngọn đuốc đang cháy, đèn pin bật sáng', 'Là những vật phát sáng tự nhiên hoặc nhân tạo.'],
      ],
      rightOrder: ['p4', 'p3', 'p2', 'p1'],
    },
    tfStationName: 'Thám hiểm ánh sáng',
    tfGroups: [
      {
        groupTitle: 'Đường truyền và nguồn sáng',
        statements: [
          {
            text: 'Ánh sáng từ đèn pin truyền đi theo đường cong ngoằn ngoèo để tránh vật cản.',
            isTrue: false,
            explanation: 'Ánh sáng luôn truyền theo đường thẳng trong không khí, không uốn cong tránh vật cản.',
          },
          {
            text: 'Mặt Trăng là một nguồn sáng tự phát sáng vào ban đêm.',
            isTrue: false,
            explanation: 'Mặt Trăng là vật được chiếu sáng (phản chiếu ánh sáng từ Mặt Trời), không tự phát sáng.',
          },
          {
            text: 'Mắt chúng ta chỉ có thể nhìn thấy một vật khi có ánh sáng từ vật đó truyền vào mắt.',
            isTrue: true,
            explanation: 'Ánh sáng từ vật truyền thẳng vào mắt giúp ta nhìn thấy vật đó.',
          },
          {
            text: 'Đom đóm phát sáng lập lòe vào ban đêm là một vật phát sáng tự nhiên.',
            isTrue: true,
            explanation: 'Cơ thể đom đóm tự phát ra ánh sáng nên là vật phát sáng tự nhiên.',
          },
        ],
      },
      {
        groupTitle: 'Vật cản sáng và bóng của vật',
        statements: [
          {
            text: 'Tấm kính cửa sổ trong suốt cho toàn bộ ánh sáng đi qua nên tạo ra bóng đậm nét trên nền nhà.',
            isTrue: false,
            explanation: 'Tấm kính trong suốt cho hầu hết ánh sáng đi qua nên không tạo ra bóng đậm nét.',
          },
          {
            text: 'Bóng của vật cản ánh sáng xuất hiện ở phía sau vật khi vật được chiếu sáng.',
            isTrue: true,
            explanation: 'Khi ánh sáng bị vật cản chắn lại, vùng tối phía sau vật tạo thành bóng của vật.',
          },
          {
            text: 'Khi ta di chuyển đèn pin lại gần vật cản sáng, bóng của vật trên tường sẽ to ra.',
            isTrue: true,
            explanation: 'Đưa nguồn sáng lại gần vật cản làm bóng của vật lớn hơn.',
          },
          {
            text: 'Bóng của ngôi nhà đổ về hướng đông vào buổi sáng sớm khi Mặt Trời mọc ở hướng tây.',
            isTrue: false,
            explanation: 'Buổi sáng Mặt Trời mọc ở hướng đông nên bóng của ngôi nhà đổ về hướng tây.',
          },
        ],
      },
    ],
    mcqStationName: 'Chinh phục luồng sáng',
    mcqs: [
      {
        prompt: 'Nhóm vật nào dưới đây hoàn toàn là những vật tự phát sáng (nguồn sáng)?',
        options: [
          'Mặt Trăng, ngọn nến tắt, quyển sách.',
          'Mặt Trời, ngọn nến đang cháy, bóng đèn điện đang sáng.',
          'Gương soi, ngọn đuốc tắt, tấm kính thủy tinh.',
          'Chiếc bàn gỗ, bông hoa hồng, đèn đường tắt.',
        ],
        correct: 'B',
        explanation: 'Mặt Trời, ngọn nến đang cháy và bóng đèn điện đang sáng đều tự phát ra ánh sáng.',
      },
      {
        prompt: 'Hiện tượng bóng của chiếc bút chì trên mặt bàn thay đổi kích thước to hay nhỏ xảy ra khi nào?',
        options: [
          'Khi ta thay đổi vị trí của nguồn sáng chiếu vào chiếc bút chì.',
          'Khi ta đem phơi chiếc bút chì dưới trời nắng to.',
          'Khi ta đổi chiếc bút chì sang một chiếc bút màu khác.',
          'Khi ta đặt chiếc bút chì trong phòng tối hoàn toàn.',
        ],
        correct: 'A',
        explanation: 'Thay đổi vị trí, khoảng cách của nguồn sáng chiếu vào vật làm kích thước bóng thay đổi.',
      },
    ],
    essayStationName: 'Tư duy thực nghiệm',
    essays: [
      {
        prompt:
          'Em hãy mô tả một thí nghiệm đơn giản trong sách giáo khoa để chứng minh: "Ánh sáng truyền đi theo đường thẳng".',
        modelAnswer:
          'Dùng 3 tấm bìa cứng đục lỗ nhỏ cùng độ cao và đặt thẳng hàng trước một đèn pin đang bật. Khi 3 lỗ thẳng hàng, mắt nhìn qua lỗ sẽ thấy ánh sáng đèn pin. Nếu xê dịch lệch đi 1 tấm bìa khiến 3 lỗ không còn thẳng hàng, ta không nhìn thấy ánh sáng nữa, chứng tỏ ánh sáng truyền đi theo đường thẳng.',
        criteria: [
          {
            label: 'Nêu dụng cụ 3 tấm bìa đục lỗ và đèn pin/nguồn sáng đặt thẳng hàng',
            keywords: ['tấm bìa', 'đục lỗ', 'thẳng hàng', 'đèn pin', 'ống thẳng'],
            minMatches: 2,
            sampleDetail: 'Đặt 3 tấm bìa đục lỗ thẳng hàng trước nguồn sáng đèn pin thì nhìn thấy ánh sáng.',
          },
          {
            label: 'Nêu hiện tượng khi làm lệch tấm bìa hoặc uốn cong ống thì không thấy ánh sáng',
            keywords: ['lệch', 'xê dịch', 'cong', 'không nhìn thấy', 'đường thẳng'],
            minMatches: 2,
            sampleDetail: 'Khi xê dịch 1 tấm bìa lệch đi sẽ không thấy ánh sáng nữa → ánh sáng truyền thẳng.',
          },
        ],
      },
      {
        prompt:
          'Tại sao khi đi đường vào ban đêm, người ta cần bật đèn pha xe máy hoặc xe đạp? Mắt ta có nhìn thấy đường nếu không có đèn chiếu sáng không? Vì sao?',
        modelAnswer:
          'Ban đêm cần bật đèn pha để ánh sáng từ đèn chiếu vào mặt đường và chướng ngại vật, rồi ánh sáng từ vật phản chiếu truyền vào mắt giúp ta nhìn thấy đường đi an toàn. Nếu không có ánh sáng chiếu vào đường, không có ánh sáng từ vật truyền tới mắt nên mắt ta sẽ không nhìn thấy gì.',
        criteria: [
          {
            label: 'Giải thích đèn pha chiếu sáng vào đường và ánh sáng từ đường truyền vào mắt',
            keywords: ['chiếu sáng', 'truyền vào mắt', 'nhìn thấy đường', 'an toàn'],
            minMatches: 2,
            sampleDetail: 'Đèn chiếu ánh sáng lên đường, ánh sáng từ đường truyền vào mắt giúp ta thấy rõ.',
          },
          {
            label: 'Trả lời rõ nếu không có đèn/ánh sáng thì không nhìn thấy đường vì không có ánh sáng truyền vào mắt',
            keywords: ['không nhìn thấy', 'không có ánh sáng', 'tối'],
            minMatches: 2,
            sampleDetail: 'Nếu không có đèn chiếu sáng thì không có ánh sáng truyền vào mắt nên không thấy đường.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // BÀI 9: VAI TRÒ CỦA ÁNH SÁNG
  // =========================================================================
  {
    lessonNumber: 9,
    topicId: 'kh_sgk_cd2',
    lessonId: 'kh_sgk_b9',
    fillStationName: 'Nguồn sống ngập tràn',
    fillPrompt: 'Điền từ thích hợp vào chỗ trống để hoàn thành vai trò của ánh sáng:',
    fillBlanks: [
      {
        sentence:
          'Nhờ có ánh sáng mặt trời, lá cây xanh có thể thực hiện quá trình ___ để tự chế tạo chất dinh dưỡng duy trì sự sống.',
        displayAnswer: 'quang hợp',
        acceptedAnswers: ['quang hợp'],
      },
      {
        sentence:
          'Đọc sách ở nơi thiếu ánh sáng hoặc ánh sáng quá mạnh có thể gây hại nghiêm trọng cho ___ của chúng mình.',
        displayAnswer: 'mắt',
        acceptedAnswers: ['mắt', 'đôi mắt', 'thị giác'],
      },
    ],
    matching: {
      stationName: 'Vai trò thiết yếu',
      instruction: 'Nối đối tượng ở Cột A với vai trò của ánh sáng tương ứng ở Cột B:',
      leftColumnTitle: 'Cột A — Đối tượng / Lưu ý',
      rightColumnTitle: 'Cột B — Vai trò của ánh sáng',
      pairs: [
        ['Đối với thực vật', 'Giúp quang hợp tốt, lá cây có màu xanh lục tươi tốt, cây lớn nhanh.'],
        ['Đối với động vật', 'Giúp nhìn thấy đường đi, tìm kiếm thức ăn, phát hiện kẻ thù bám sát.'],
        ['Đối với con người', 'Giúp học tập, làm việc, sinh hoạt hằng ngày và nhìn rõ mọi vật xung quanh.'],
        ['Tránh ánh sáng quá mạnh', 'Bảo vệ võng mạc, tránh bị tổn thương mắt do ánh nắng mặt trời gắt hoặc tia hàn.'],
      ],
      rightOrder: ['p2', 'p1', 'p4', 'p3'],
    },
    tfStationName: 'Bảo vệ đôi mắt sáng',
    tfGroups: [
      {
        groupTitle: 'Vai trò của ánh sáng đối với đời sống sinh vật',
        statements: [
          {
            text: 'Cây xanh trồng ở nơi bóng râm hoàn toàn, không có ánh sáng vẫn phát triển tươi tốt khỏe mạnh.',
            isTrue: false,
            explanation: 'Thiếu ánh sáng mặt trời cây không quang hợp được, lá sẽ vàng úa và chết dần.',
          },
          {
            text: 'Ánh sáng mặt trời chiếu sáng ban ngày giúp chim đi kiếm mồi, tránh thú dữ tấn công.',
            isTrue: true,
            explanation: 'Ánh sáng giúp động vật quan sát môi trường, tìm thức ăn và tránh kẻ thù.',
          },
          {
            text: 'Một số loài động vật săn mồi vào ban đêm như cú mèo, hổ có cấu tạo mắt đặc biệt phù hợp bóng tối.',
            isTrue: true,
            explanation: 'Mắt của cú mèo, hổ thích nghi tốt giúp thu nhận ánh sáng mờ khi săn mồi ban đêm.',
          },
          {
            text: 'Thực vật không cần ánh sáng vẫn có thể ra hoa kết trái ngọt ngào.',
            isTrue: false,
            explanation: 'Không có ánh sáng thực vật không quang hợp được nên không thể phát triển và ra hoa kết trái.',
          },
        ],
      },
      {
        groupTitle: 'Cách sử dụng ánh sáng an toàn cho mắt',
        statements: [
          {
            text: 'Nhìn trực tiếp vào ánh sáng Mặt Trời lúc giữa trưa giúp mắt hấp thụ nhiều vitamin D tốt.',
            isTrue: false,
            explanation: 'Nhìn trực tiếp vào Mặt Trời gây bỏng, tổn thương võng mạc mắt rất nguy hiểm.',
          },
          {
            text: 'Khi ngồi học, chúng ta cần điều chỉnh đèn bàn chiếu đủ ánh sáng vào trang sách, tránh khuất bóng.',
            isTrue: true,
            explanation: 'Chiếu sáng đúng hướng và đủ độ sáng giúp mắt không bị mỏi hay cận thị.',
          },
          {
            text: 'Xem điện thoại, máy tính trong phòng tối hoàn toàn giúp mắt tập trung tốt hơn và không mỏi mắt.',
            isTrue: false,
            explanation: 'Xem màn hình trong bóng tối làm mắt phải điều tiết mạnh, dễ mỏi mắt và giảm thị lực.',
          },
          {
            text: 'Đeo kính râm khi ra trời nắng gắt là biện pháp bảo vệ mắt an toàn hiệu quả.',
            isTrue: true,
            explanation: 'Kính râm giúp giảm chói và hạn chế tia cực tím có hại chiếu vào mắt.',
          },
        ],
      },
    ],
    mcqStationName: 'Bạn nhỏ thông minh',
    mcqs: [
      {
        prompt:
          'Tại sao cây trồng trong nhà thường có xu hướng mọc cong và hướng ngọn về phía cửa sổ có ánh sáng?',
        options: [
          'Vì ngọn cây bị gió từ cửa sổ thổi xiêu vẹo.',
          'Vì cây cần hướng về nguồn sáng để thực hiện quá trình quang hợp chế tạo chất dinh dưỡng.',
          'Vì rễ cây đẩy ngọn cây đổ về hướng cửa sổ.',
          'Vì cây không thích sống ở trong không gian tối của căn phòng.',
        ],
        correct: 'B',
        explanation: 'Cây xanh có tính hướng sáng để lá đón được nhiều ánh sáng cho quá trình quang hợp.',
      },
      {
        prompt: 'Hành động nào dưới đây thể hiện việc sử dụng ánh sáng an toàn để bảo vệ mắt của học sinh?',
        options: [
          'Nằm bò ra bàn đọc sách dưới ánh nến tù mù lung linh.',
          'Ngồi học ngay ngắn ở nơi có đủ ánh sáng tự nhiên hoặc đèn bàn học công suất phù hợp.',
          'Nhìn chăm chú vào tia lửa phát ra từ máy hàn điện của chú thợ xây.',
          'Đọc truyện tranh say sưa dưới trời nắng gắt ngoài sân trường.',
        ],
        correct: 'B',
        explanation: 'Ngồi học đúng tư thế nơi đủ ánh sáng giúp bảo vệ đôi mắt sáng khỏe, phòng tránh cận thị.',
      },
    ],
    essayStationName: 'Góc tự luận sáng tạo',
    essays: [
      {
        prompt:
          'Em hãy giải thích vì sao ánh sáng có vai trò quyết định đến sự tồn tại của mọi loài sinh vật (con người, động vật, thực vật) trên Trái Đất?',
        modelAnswer:
          'Ánh sáng mặt trời giúp thực vật quang hợp tạo chất dinh dưỡng và thải ra khí ô-xi. Nhờ có thực vật làm nguồn thức ăn và khí ô-xi, động vật ăn thực vật rồi động vật ăn thịt mới tồn tại. Con người cũng nhờ ánh sáng mà có thức ăn, không khí trong lành, nhìn rõ mọi vật để học tập và lao động.',
        criteria: [
          {
            label: 'Nêu vai trò ánh sáng giúp thực vật quang hợp tạo chất dinh dưỡng và khí ô-xi',
            keywords: ['quang hợp', 'thực vật', 'chất dinh dưỡng', 'ô-xi'],
            minMatches: 2,
            sampleDetail: 'Ánh sáng giúp cây xanh quang hợp tạo chất dinh dưỡng và cung cấp khí ô-xi.',
          },
          {
            label: 'Nêu vai trò đối với động vật và con người (thức ăn, nhìn rõ, sinh hoạt)',
            keywords: ['động vật', 'con người', 'thức ăn', 'nhìn', 'sinh tồn', 'sự sống'],
            minMatches: 2,
            sampleDetail: 'Động vật và con người nhờ thực vật và ánh sáng để có thức ăn, nhìn thấy và sinh tồn.',
          },
        ],
      },
      {
        prompt:
          'Em hãy đề xuất 3 thói quen tốt hằng ngày giúp bảo vệ đôi mắt của bản thân khi ngồi học tập tại lớp và tại nhà.',
        modelAnswer:
          'Ba thói quen tốt bảo vệ mắt: Ngồi học thẳng lưng, giữ đúng khoảng cách từ mắt đến vở ở nơi đủ ánh sáng; không đọc sách hay xem điện thoại trong bóng tối hoặc quá lâu; cho mắt nghỉ ngơi sau mỗi 30–40 phút học bằng cách nhìn ra xa về phía cây xanh.',
        criteria: [
          {
            label: 'Ngồi học đúng tư thế, đủ ánh sáng',
            keywords: ['đủ ánh sáng', 'ngồi thẳng', 'tư thế', 'khoảng cách', 'đèn bàn'],
            minMatches: 1,
            sampleDetail: 'Ngồi học ngay ngắn ở nơi đủ ánh sáng tự nhiên hoặc đèn bàn phù hợp.',
          },
          {
            label: 'Hạn chế xem màn hình trong bóng tối và cho mắt nghỉ ngơi định kì',
            keywords: ['điện thoại', 'tivi', 'bóng tối', 'nghỉ ngơi', 'nhìn ra xa', 'cây xanh'],
            minMatches: 2,
            sampleDetail: 'Không xem thiết bị điện tử trong phòng tối và cho mắt nghỉ ngơi nhìn ra xa sau 30–40 phút.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // BÀI 10: ÂM THANH VÀ SỰ TRUYỀN ÂM THANH
  // =========================================================================
  {
    lessonNumber: 10,
    topicId: 'kh_sgk_cd2',
    lessonId: 'kh_sgk_b10',
    fillStationName: 'Nhịp điệu rung động',
    fillPrompt: 'Điền từ thích hợp vào chỗ trống để hoàn thành kiến thức về âm thanh:',
    fillBlanks: [
      {
        sentence:
          'Khi phát ra âm thanh, các vật phát ra âm thanh đều có sự ___ (ví dụ như mặt trống rung động làm nảy các vụn giấy).',
        displayAnswer: 'rung động',
        acceptedAnswers: ['rung động', 'dao động'],
      },
      {
        sentence: 'Khi chúng ta di chuyển ra xa nguồn âm, âm thanh nghe được sẽ càng ngày càng ___ đi.',
        displayAnswer: 'nhỏ',
        acceptedAnswers: ['nhỏ', 'yếu', 'nhỏ yếu', 'nhỏ dần'],
      },
    ],
    matching: {
      stationName: 'Môi trường truyền âm',
      instruction: 'Nối ví dụ ở Cột A với môi trường truyền âm tương ứng ở Cột B:',
      leftColumnTitle: 'Cột A — Hiện tượng',
      rightColumnTitle: 'Cột B — Môi trường / Giải thích',
      pairs: [
        ['Nghe tiếng tích tắc của đồng hồ qua mặt bàn gỗ', 'Âm thanh truyền qua môi trường chất rắn (gỗ).'],
        ['Nghe tiếng kèn xe inh ỏi chạy trên đường phố', 'Âm thanh truyền qua môi trường chất khí (không khí).'],
        ['Cá bơi xa khi nghe thấy tiếng chân người đi trên bờ', 'Âm thanh truyền qua môi trường chất lỏng (nước).'],
        ['Các hạt giấy nhảy múa rộn rã trên mặt trống', 'Biểu hiện mặt trống rung động phát ra âm thanh.'],
      ],
      rightOrder: ['p3', 'p4', 'p2', 'p1'],
    },
    tfStationName: 'Bản lĩnh nhà âm nhạc',
    tfGroups: [
      {
        groupTitle: 'Sự phát ra và truyền đi của âm thanh',
        statements: [
          {
            text: 'Một vật phát ra âm thanh mà không hề có sự rung động nào xảy ra.',
            isTrue: false,
            explanation: 'Mọi vật phát ra âm thanh đều phải có sự rung động.',
          },
          {
            text: 'Âm thanh có thể truyền qua được cả chất khí, chất lỏng và chất rắn.',
            isTrue: true,
            explanation: 'Âm thanh truyền qua được ba môi trường: chất rắn, chất lỏng và chất khí.',
          },
          {
            text: 'Trong môi trường chân không (không có không khí), âm thanh vẫn truyền đi bình thường.',
            isTrue: false,
            explanation: 'Âm thanh không thể truyền qua môi trường chân không.',
          },
          {
            text: 'Khi áp tai vào tường gỗ, ta nghe tiếng động phòng bên cạnh rõ hơn nhờ tính truyền âm tốt của chất rắn.',
            isTrue: true,
            explanation: 'Chất rắn truyền âm thanh rất tốt, tốt hơn cả chất lỏng và chất khí.',
          },
        ],
      },
      {
        groupTitle: 'Độ to nhỏ của âm thanh và tiếng ồn',
        statements: [
          {
            text: 'Khi ta đứng càng gần nguồn âm, âm thanh nghe được sẽ càng nhỏ và yếu đi.',
            isTrue: false,
            explanation: 'Càng đứng gần nguồn âm ta nghe âm thanh càng to và rõ.',
          },
          {
            text: 'Tiếng ồn lớn kéo dài từ động cơ máy móc có thể gây hại lớn cho thính giác và làm đau đầu.',
            isTrue: true,
            explanation: 'Tiếng ồn lớn kéo dài gây hại cho tai, làm giảm thính lực và gây căng thẳng, đau đầu.',
          },
          {
            text: 'Tiếng chim hót ríu rít, tiếng gió thổi nhẹ được gọi là tiếng ồn ô nhiễm môi trường.',
            isTrue: false,
            explanation: 'Tiếng chim hót, gió thổi nhẹ là âm thanh tự nhiên dễ chịu, không phải tiếng ồn gây hại.',
          },
          {
            text: 'Trồng nhiều cây xanh xung quanh nhà giúp giảm thiểu tác hại của tiếng ồn đô thị.',
            isTrue: true,
            explanation: 'Tán cây xanh giúp cản bớt và phân tán âm thanh, giảm tiếng ồn hiệu quả.',
          },
        ],
      },
    ],
    mcqStationName: 'Thử tài phán đoán',
    mcqs: [
      {
        prompt: 'Âm thanh có thể truyền qua những môi trường chất nào dưới đây?',
        options: [
          'Chỉ truyền qua môi trường chất khí.',
          'Chỉ truyền qua môi trường chất lỏng và chất rắn.',
          'Truyền qua được cả môi trường chất khí, chất lỏng và chất rắn.',
          'Không truyền được qua môi trường chất nào cả.',
        ],
        correct: 'C',
        explanation: 'Âm thanh truyền qua được cả ba môi trường chất khí, chất lỏng và chất rắn.',
      },
      {
        prompt: 'Thí nghiệm rắc một ít mẩu giấy vụn lên mặt trống rồi gõ trống, các mẩu giấy nhảy múa chứng tỏ điều gì?',
        options: [
          'Mẩu giấy tự có khả năng nhảy múa khi gặp người gõ trống.',
          'Mặt trống đã rung động khi được gõ và phát ra âm thanh làm mẩu giấy nhảy theo.',
          'Không khí xung quanh trống thổi làm mẩu giấy bay lên.',
          'Trống có nam châm hút các mẩu giấy vụn.',
        ],
        correct: 'B',
        explanation: 'Mẩu giấy nảy lên chứng tỏ mặt trống rung động khi phát ra âm thanh.',
      },
    ],
    essayStationName: 'Em yêu thí nghiệm',
    essays: [
      {
        prompt:
          'Em hãy mô tả một thí nghiệm đơn giản đã được học để chứng minh: "Âm thanh có thể truyền qua được môi trường chất lỏng".',
        modelAnswer:
          'Đặt một chiếc đồng hồ báo thức đang kêu vào trong túi ni-lông buộc thật kín rồi dìm xuống đáy chậu nước. Áp một tai sát thành chậu nước, tai kia bịt lại, ta vẫn nghe rõ tiếng chuông đồng hồ vang lên. Điều đó chứng tỏ âm thanh truyền qua được môi trường chất lỏng (nước).',
        criteria: [
          {
            label: 'Nêu dụng cụ đồng hồ/chuông bọc túi ni-lông kín thả vào chậu nước',
            keywords: ['đồng hồ', 'túi ni-lông', 'buộc kín', 'chậu nước', 'thả'],
            minMatches: 3,
            sampleDetail: 'Cho đồng hồ đang reo vào túi ni-lông buộc kín rồi thả chìm vào chậu nước.',
          },
          {
            label: 'Nêu kết quả áp tai sát thành chậu vẫn nghe thấy tiếng chuông → truyền qua chất lỏng',
            keywords: ['áp tai', 'nghe thấy', 'chất lỏng', 'nước'],
            minMatches: 2,
            sampleDetail: 'Áp tai vào thành chậu vẫn nghe rõ tiếng chuông, chứng tỏ âm thanh truyền qua chất lỏng.',
          },
        ],
      },
      {
        prompt:
          'Tiếng ồn là gì? Hãy nêu ít nhất 2 tác hại của tiếng ồn đối với cuộc sống của con người hằng ngày.',
        modelAnswer:
          'Tiếng ồn là những âm thanh quá to, kéo dài làm người nghe khó chịu và ảnh hưởng xấu đến sức khỏe. Hai tác hại thường gặp: gây hại tai, làm giảm thính lực; gây mất ngủ, đau đầu, căng thẳng thần kinh và giảm khả năng tập trung học tập, làm việc.',
        criteria: [
          {
            label: 'Nêu đúng khái niệm tiếng ồn (âm thanh to, kéo dài gây khó chịu)',
            keywords: ['âm thanh', 'to', 'kéo dài', 'khó chịu'],
            minMatches: 2,
            sampleDetail: 'Tiếng ồn là âm thanh quá to, kéo dài làm người nghe khó chịu.',
          },
          {
            label: 'Nêu ít nhất 2 tác hại cụ thể đối với sức khỏe / sinh hoạt',
            keywords: ['thính lực', 'tai', 'mất ngủ', 'đau đầu', 'căng thẳng', 'tập trung'],
            minMatches: 2,
            sampleDetail: 'Làm giảm thính lực, gây đau đầu, mất ngủ, mất tập trung.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // BÀI 11: ÂM THANH TRONG CUỘC SỐNG
  // =========================================================================
  {
    lessonNumber: 11,
    topicId: 'kh_sgk_cd2',
    lessonId: 'kh_sgk_b11',
    fillStationName: 'Nhịp điệu cuộc sống',
    fillPrompt: 'Điền từ thích hợp vào chỗ trống để hoàn thành kiến thức về âm thanh:',
    fillBlanks: [
      {
        sentence:
          'Để nhận biết các tình huống khẩn cấp, chúng ta có thể sử dụng âm thanh từ ___ (như còi xe cứu thương, xe cảnh sát cứu hỏa).',
        displayAnswer: 'tiếng còi báo hiệu',
        acceptedAnswers: ['tiếng còi báo hiệu', 'còi báo hiệu', 'còi báo động', 'tiếng còi'],
      },
      {
        sentence:
          'Các âm thanh quá to hoặc kéo dài liên tục gây ảnh hưởng lớn đến cuộc sống và sức khỏe con người gọi là ___.',
        displayAnswer: 'tiếng ồn',
        acceptedAnswers: ['tiếng ồn', 'ô nhiễm tiếng ồn'],
      },
    ],
    matching: {
      stationName: 'Vai trò và Ngăn ngừa',
      instruction: 'Nối hoạt động ở Cột A sao cho tương ứng với ý nghĩa ở Cột B:',
      leftColumnTitle: 'Cột A — Hoạt động / Tình huống',
      rightColumnTitle: 'Cột B — Ý nghĩa / Tác dụng',
      pairs: [
        ['Trò chuyện, giao lưu học tập', 'Thể hiện vai trò giao tiếp quan trọng của âm thanh hằng ngày.'],
        ['Bịt tai, lắp cửa kính cách âm', 'Biện pháp hạn chế tác hại của tiếng ồn đối với cơ thể người.'],
        ['Tiếng còi xe cứu thương réo vang', 'Âm thanh làm nhiệm vụ báo hiệu nguy hiểm/tình huống khẩn cấp.'],
        ['Đóng cửa phòng học sát công trường', 'Giúp giảm thiểu tiếng ồn truyền qua môi trường chất khí vào lớp.'],
      ],
      rightOrder: ['p3', 'p1', 'p4', 'p2'],
    },
    tfStationName: 'Bản lĩnh màng nhĩ',
    tfGroups: [
      {
        groupTitle: 'Ích lợi và tác hại của âm thanh',
        statements: [
          {
            text: 'Tiếng còi báo cháy giúp con người nhanh chóng thoát khỏi nguy hiểm kịp thời.',
            isTrue: true,
            explanation: 'Âm thanh có vai trò báo hiệu nguy hiểm rất quan trọng trong đời sống.',
          },
          {
            text: 'Tiếng ồn lớn kéo dài liên tục giúp tai nhạy bén hơn, không hề gây đau đầu hay mất ngủ.',
            isTrue: false,
            explanation: 'Tiếng ồn lớn kéo dài gây tổn hại thính giác, đau đầu, mất ngủ và mệt mỏi.',
          },
          {
            text: 'Nhạc nhẹ nhàng với âm lượng vừa phải giúp chúng ta thư giãn, học tập hiệu quả.',
            isTrue: true,
            explanation: 'Âm nhạc êm dịu vừa phải mang lại cảm giác thoải mái, giảm căng thẳng.',
          },
          {
            text: 'Tiếng ồn từ máy khoan bê tông ngoài công trường kéo dài liên tục chính là ô nhiễm tiếng ồn.',
            isTrue: true,
            explanation: 'Âm thanh máy khoan quá to kéo dài gây ô nhiễm tiếng ồn xung quanh.',
          },
        ],
      },
      {
        groupTitle: 'Biện pháp giảm thiểu ô nhiễm tiếng ồn',
        statements: [
          {
            text: 'Trồng nhiều cây xanh xung quanh nhà và trường học giúp tán lá hấp thụ, giảm độ to của tiếng ồn.',
            isTrue: true,
            explanation: 'Cây xanh giúp cản và làm suy yếu tiếng ồn lan truyền từ đường phố.',
          },
          {
            text: 'Sử dụng còi xe inh ỏi bừa bãi vào giờ cao điểm giúp giảm thiểu ô nhiễm tiếng ồn đô thị.',
            isTrue: false,
            explanation: 'Bấm còi xe bừa bãi làm tăng nặng thêm ô nhiễm tiếng ồn.',
          },
          {
            text: 'Treo biển cấm bóp còi gần khu vực bệnh viện, trường học giúp duy trì trật tự yên tĩnh cần thiết.',
            isTrue: true,
            explanation: 'Bệnh viện và trường học cần sự yên tĩnh để khám chữa bệnh và học tập.',
          },
          {
            text: 'Các vật ngăn cách cách âm tốt là các vật liệu ít cho âm thanh truyền qua như bông, xốp, kính cách âm.',
            isTrue: true,
            explanation: 'Vật liệu xốp, bông, kính cách âm hấp thụ và ngăn truyền âm rất tốt.',
          },
        ],
      },
    ],
    mcqStationName: 'Thử tài phán đoán',
    mcqs: [
      {
        prompt: 'Tiếp xúc với tiếng ồn quá to và kéo dài liên tục có thể gây ra hậu quả nghiêm trọng nào cho sức khỏe?',
        options: [
          'Giúp thính giác nhạy bén, tai nghe rõ hơn.',
          'Ngủ không sâu giấc, đau đầu, giảm thính lực của tai.',
          'Tăng chiều cao nhanh chóng cho học sinh.',
          'Không gây bất kỳ ảnh hưởng nào đến cơ thể.',
        ],
        correct: 'B',
        explanation: 'Tiếng ồn kéo dài gây mất ngủ, đau đầu, căng thẳng và suy giảm thính lực.',
      },
      {
        prompt:
          'Để giảm thiểu tiếng ồn truyền qua môi trường chất khí vào phòng học nằm gần đường giao thông sầm uất, giải pháp nào sau đây là tốt nhất?',
        options: [
          'Trồng nhiều cây xanh ven đường, lắp kính cách âm cho cửa sổ và đóng cửa.',
          'Mở toang toàn bộ cửa ra vào và cửa sổ để tiếng ồn bay đi.',
          'Sử dụng loa công suất lớn phát nhạc lớn át đi tiếng ồn.',
          'Chặt bớt toàn bộ cây xanh xung quanh trường học.',
        ],
        correct: 'A',
        explanation: 'Trồng cây xanh, lắp kính cách âm và đóng cửa phòng học giúp giảm tiếng ồn rất hiệu quả.',
      },
    ],
    essayStationName: 'Góc nhìn thực tế',
    essays: [
      {
        prompt:
          'Âm thanh có vai trò quan trọng như thế nào đối với cuộc sống của con người hằng ngày? Em hãy nêu ít nhất 3 ví dụ thực tế.',
        modelAnswer:
          'Âm thanh giúp con người giao tiếp, học tập, giải trí và nhận biết các tín hiệu báo hiệu. Ví dụ thực tế: trò chuyện trao đổi bài với thầy cô và bạn bè; nghe nhạc thư giãn; nghe tiếng trống trường báo giờ học hoặc tiếng còi xe cứu thương để nhường đường.',
        criteria: [
          {
            label: 'Nêu các vai trò chính: giao tiếp, học tập, giải trí, báo hiệu',
            keywords: ['giao tiếp', 'học tập', 'giải trí', 'báo hiệu'],
            minMatches: 2,
            sampleDetail: 'Âm thanh dùng để giao tiếp, học tập, giải trí và báo hiệu.',
          },
          {
            label: 'Nêu ví dụ thực tế minh họa (nói chuyện, âm nhạc, trống trường, còi xe...)',
            keywords: ['trò chuyện', 'âm nhạc', 'nghe nhạc', 'trống trường', 'còi xe', 'chuông'],
            minMatches: 2,
            sampleDetail: 'Ví dụ: nói chuyện học tập, nghe nhạc, nghe tiếng trống trường, còi xe cứu thương.',
          },
        ],
      },
      {
        prompt:
          'Hãy đề xuất 2 hành động cụ thể và thiết thực nhất mà học sinh chúng mình có thể thực hiện hằng ngày để phòng chống ô nhiễm tiếng ồn tại trường học.',
        modelAnswer:
          'Hai hành động thiết thực ở trường học: đi nhẹ, nói khẽ, giữ trật tự trong lớp học, thư viện và hành lang; không la hét, nô đùa gây ồn ào hay bật loa, thiết bị phát âm thanh quá to làm ảnh hưởng các lớp học xung quanh.',
        criteria: [
          {
            label: 'Đi nhẹ nói khẽ, giữ trật tự ở lớp học/hành lang/thư viện',
            keywords: ['nói khẽ', 'đi nhẹ', 'trật tự', 'yên tĩnh'],
            minMatches: 1,
            sampleDetail: 'Đi nhẹ nói khẽ, giữ trật tự trong lớp học và hành lang.',
          },
          {
            label: 'Không la hét, nô đùa ồn ào hoặc mở âm lượng quá lớn',
            keywords: ['không la hét', 'không đùa', 'âm lượng', 'vặn nhỏ', 'trồng cây'],
            minMatches: 1,
            sampleDetail: 'Không la hét, đùa nghịch gây ồn ào hoặc mở âm lượng quá to.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // BÀI 12: NHIỆT ĐỘ VÀ SỰ TRUYỀN NHIỆT
  // =========================================================================
  {
    lessonNumber: 12,
    topicId: 'kh_sgk_cd2',
    lessonId: 'kh_sgk_b12',
    fillStationName: 'Cảm nhận nóng lạnh',
    fillPrompt: 'Điền từ thích hợp vào chỗ trống để hoàn thành kiến thức khoa học:',
    fillBlanks: [
      {
        sentence: 'Để biết chính xác mức độ nóng, lạnh của một vật, người ta sử dụng dụng cụ đo là ___.',
        displayAnswer: 'nhiệt kế',
        acceptedAnswers: ['nhiệt kế', 'cái nhiệt kế', 'chiếc nhiệt kế'],
      },
      {
        sentence: 'Đơn vị đo nhiệt độ thường dùng nhất ở nước ta hiện nay là ___ (ký hiệu là °C).',
        displayAnswer: 'độ Xen-xi-út',
        acceptedAnswers: ['độ Xen-xi-út', 'Xen-xi-út', 'độ C', 'độ xê', 'Celsius', 'độ Celsius'],
      },
    ],
    matching: {
      stationName: 'Kết nối nhiệt kế',
      instruction: 'Nối hoạt động/dụng cụ ở Cột A với nguyên lý tương ứng ở Cột B:',
      leftColumnTitle: 'Cột A — Hoạt động / Dụng cụ',
      rightColumnTitle: 'Cột B — Nguyên lí / Cách dùng',
      pairs: [
        ['Thả đá viên vào cốc nước nóng', 'Nhiệt truyền từ cốc nước nóng sang làm đá viên tan ra.'],
        ['Nhiệt kế thủy ngân, nhiệt kế rượu', 'Dụng cụ truyền thống đo nhiệt độ dựa trên sự co giãn vì nhiệt của chất lỏng.'],
        ['Đo nhiệt độ cơ thể người bị sốt', 'Thường sử dụng nhiệt kế điện tử hoặc nhiệt kế hồng ngoại để đo nhanh.'],
        ['Treo nhiệt kế ở vị trí ngang tầm mắt', 'Thao tác đo nhiệt độ không khí chuẩn xác trong phòng học.'],
      ],
      rightOrder: ['p3', 'p1', 'p4', 'p2'],
    },
    tfStationName: 'Thử thách truyền nhiệt',
    tfGroups: [
      {
        groupTitle: 'Nhiệt độ và sự truyền nhiệt',
        statements: [
          {
            text: 'Nhiệt độ của nước đá đang tan quy ước là 0°C và nước đang sôi ở điều kiện thường là 100°C.',
            isTrue: true,
            explanation: 'Trong thang nhiệt độ Xen-xi-út, nước đá đang tan là 0°C và nước sôi là 100°C.',
          },
          {
            text: 'Nhiệt luôn truyền từ vật lạnh hơn sang vật nóng hơn để cân bằng nhiệt độ.',
            isTrue: false,
            explanation: 'Nhiệt luôn truyền từ vật nóng hơn (nhiệt độ cao hơn) sang vật lạnh hơn (nhiệt độ thấp hơn).',
          },
          {
            text: 'Khi ta chạm tay vào cốc nước ấm, nhiệt truyền từ cốc nước ấm sang tay làm tay ta cảm thấy nóng.',
            isTrue: true,
            explanation: 'Cốc nước ấm có nhiệt độ cao hơn tay nên nhiệt truyền từ cốc sang tay ta.',
          },
          {
            text: 'Thủy ngân trong nhiệt kế là một chất lỏng rất độc hại, tuyệt đối không được để thủy ngân dính vào da khi nhiệt kế bị vỡ.',
            isTrue: true,
            explanation: 'Thủy ngân rất độc, tuyệt đối không chạm tay trực tiếp nếu nhiệt kế thủy ngân bị vỡ.',
          },
        ],
      },
      {
        groupTitle: 'Sự giãn nở vì nhiệt của chất lỏng',
        statements: [
          {
            text: 'Khi gặp nóng, chất lỏng co giãn nở ra làm cột chất lỏng trong nhiệt kế dâng cao lên.',
            isTrue: true,
            explanation: 'Chất lỏng nở ra khi nóng lên khiến mực chất lỏng trong ống nhiệt kế dâng cao.',
          },
          {
            text: 'Nhiệt độ trung bình bình thường của cơ thể người khỏe mạnh dao động khoảng 39°C đến 40°C.',
            isTrue: false,
            explanation: 'Thân nhiệt bình thường của người khỏe mạnh khoảng 36,5°C – 37°C; 39°C–40°C là sốt cao.',
          },
          {
            text: 'Khi bị sốt cao trên 38,5°C, người bệnh cần được uống thuốc hạ sốt theo chỉ định của bác sĩ.',
            isTrue: true,
            explanation: 'Khi sốt cao trên 38,5°C cần theo dõi sát và dùng thuốc hạ sốt theo hướng dẫn y tế.',
          },
          {
            text: 'Nhiệt độ không khí thay đổi tùy thuộc vào thời tiết, mùa và các khu vực địa lý khác nhau.',
            isTrue: true,
            explanation: 'Nhiệt độ không khí khác nhau theo thời gian trong ngày, theo mùa và vùng miền.',
          },
        ],
      },
    ],
    mcqStationName: 'Nhà khoa học nhí',
    mcqs: [
      {
        prompt:
          'Khi đổ nước nóng vào một cốc thủy tinh có chứa sẵn một chiếc thìa kim loại, hiện tượng truyền nhiệt nào xảy ra?',
        options: [
          'Nhiệt truyền từ nước nóng sang chiếc thìa kim loại làm thìa nóng lên, nước nguội đi.',
          'Nhiệt truyền từ chiếc thìa lạnh sang cốc nước làm nước nóng thêm lên.',
          'Chiếc thìa tự phát ra nhiệt làm nước xung quanh bị đóng băng thành đá.',
          'Không xảy ra bất kỳ hiện tượng truyền nhiệt nào giữa thìa và nước.',
        ],
        correct: 'A',
        explanation: 'Nhiệt truyền từ nước nóng (vật nóng hơn) sang chiếc thìa (vật lạnh hơn).',
      },
      {
        prompt:
          'Khi đo nhiệt độ cơ thể của một bạn học sinh khỏe mạnh bình thường bằng nhiệt kế điện tử, kết quả hiển thị nào sau đây là hợp lý nhất?',
        options: ['100°C.', '0°C.', '37°C.', '42°C.'],
        correct: 'C',
        explanation: 'Nhiệt độ cơ thể người khỏe mạnh bình thường vào khoảng 37°C.',
      },
    ],
    essayStationName: 'Góc tư duy',
    essays: [
      {
        prompt:
          'Em hãy giải thích vì sao khi ngồi sưởi ấm bên bếp lửa vào mùa đông lạnh giá, chúng ta lại cảm thấy vô cùng ấm áp?',
        modelAnswer:
          'Khi ngồi bên bếp lửa, ngọn lửa có nhiệt độ cao hơn cơ thể ta. Nhờ hiện tượng truyền nhiệt, nhiệt từ bếp lửa (vật nóng hơn) truyền qua không khí đến cơ thể người (vật lạnh hơn) giúp ta cảm thấy ấm áp.',
        criteria: [
          {
            label: 'Nêu được bếp lửa là vật nóng hơn, cơ thể người là vật lạnh hơn',
            keywords: ['bếp lửa', 'ngọn lửa', 'vật nóng', 'vật lạnh', 'nhiệt độ cao'],
            minMatches: 2,
            sampleDetail: 'Bếp lửa có nhiệt độ cao hơn cơ thể người.',
          },
          {
            label: 'Giải thích nhiệt truyền từ bếp lửa qua không khí sang cơ thể người',
            keywords: ['truyền nhiệt', 'nhiệt truyền', 'không khí', 'ấm lên', 'ấm áp'],
            minMatches: 2,
            sampleDetail: 'Nhiệt truyền từ bếp lửa qua không khí sang cơ thể người làm cơ thể ấm lên.',
          },
        ],
      },
      {
        prompt:
          'Hãy trình bày ngắn gọn các bước đo nhiệt độ cơ thể bằng nhiệt kế y tế thủy ngân đảm bảo an toàn và chính xác.',
        modelAnswer:
          'Bước 1: Kiểm tra và vẩy nhẹ cho cột thủy ngân tụt xuống dưới vạch 35°C. Bước 2: Lau sạch đầu nhiệt kế rồi đặt bầu nhiệt kế vào nách và kẹp chặt cánh tay. Bước 3: Chờ khoảng 3 đến 5 phút. Bước 4: Rút nhiệt kế ra, đặt ngang tầm mắt để đọc chỉ số nhiệt độ và cất gọn an toàn.',
        criteria: [
          {
            label: 'Bước vẩy nhiệt kế xuống dưới 35°C và kẹp vào nách',
            keywords: ['35', 'vẩy', 'kẹp', 'nách'],
            minMatches: 2,
            sampleDetail: 'Vẩy nhiệt kế xuống dưới 35°C rồi kẹp bầu nhiệt kế vào nách.',
          },
          {
            label: 'Chờ 3–5 phút rồi rút ra đặt ngang tầm mắt để đọc nhiệt độ',
            keywords: ['phút', 'ngang tầm mắt', 'đọc'],
            minMatches: 2,
            sampleDetail: 'Giữ 3–5 phút rồi rút ra đặt ngang tầm mắt đọc chỉ số nhiệt độ.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // BÀI 13: VẬT DẪN NHIỆT TỐT, VẬT DẪN NHIỆT KÉM
  // =========================================================================
  {
    lessonNumber: 13,
    topicId: 'kh_sgk_cd2',
    lessonId: 'kh_sgk_b13',
    fillStationName: 'Khám phá vật liệu',
    fillPrompt: 'Điền từ thích hợp vào chỗ trống để hoàn thành kiến thức khoa học vật liệu:',
    fillBlanks: [
      {
        sentence: 'Các chất dẫn nhiệt tốt như bạc, đồng, nhôm, sắt... được gọi chung là ___.',
        displayAnswer: 'kim loại',
        acceptedAnswers: ['kim loại', 'các kim loại'],
      },
      {
        sentence:
          'Chất khí ở trạng thái đứng yên có tính dẫn nhiệt rất ___ (như không khí trong các sợi len giúp giữ ấm cơ thể).',
        displayAnswer: 'kém',
        acceptedAnswers: ['kém', 'thấp', 'yếu'],
      },
    ],
    matching: {
      stationName: 'Kết nối ứng dụng',
      instruction: 'Nối chất liệu ở Cột A với ứng dụng thực tế phù hợp nhất ở Cột B:',
      leftColumnTitle: 'Cột A — Vật liệu / Dụng cụ',
      rightColumnTitle: 'Cột B — Tính chất và ứng dụng',
      pairs: [
        ['Kim loại (đồng, nhôm, sắt, bạc...)', 'Vật dẫn nhiệt tốt, được dùng làm lòng xoong, nồi, chảo nấu bếp.'],
        ['Gỗ, nhựa, thủy tinh, cao su', 'Vật dẫn nhiệt kém, được dùng làm quai nồi, tay cầm chảo để tránh bỏng.'],
        ['Len, bông, xốp, không khí rỗng', 'Vật dẫn nhiệt kém, giữ nhiệt tốt làm chăn bông, áo ấm mùa đông.'],
        ['Giỏ ủ ấm bằng rơm rạ mục', 'Ứng dụng dẫn nhiệt kém của không khí để giữ ấm ấm nước chè lâu hơn.'],
      ],
      rightOrder: ['p3', 'p1', 'p4', 'p2'],
    },
    tfStationName: 'Đối phó thời tiết',
    tfGroups: [
      {
        groupTitle: 'Tính dẫn nhiệt của vật liệu',
        statements: [
          {
            text: 'Các kim loại như nhôm, đồng, sắt có tính dẫn nhiệt rất tốt, tốt hơn nhiều so với gỗ và nhựa.',
            isTrue: true,
            explanation: 'Kim loại (đồng, nhôm, sắt) là các vật dẫn nhiệt tốt, còn gỗ và nhựa dẫn nhiệt kém.',
          },
          {
            text: 'Gỗ và nhựa dẫn nhiệt kém nên khi cầm vào quai nồi bằng nhựa ta không thấy bị bỏng nóng.',
            isTrue: true,
            explanation: 'Quai nồi bằng nhựa hoặc gỗ dẫn nhiệt kém giúp cách nhiệt an toàn cho tay.',
          },
          {
            text: 'Lớp không khí giữa các sợi len giúp nhiệt độ cơ thể thoát ra ngoài nhanh hơn, làm mát cơ thể.',
            isTrue: false,
            explanation: 'Không khí giữa các sợi len dẫn nhiệt kém nên ngăn nhiệt cơ thể thoát ra ngoài, giúp giữ ấm.',
          },
          {
            text: 'Nồi gang dày dẫn nhiệt kém hơn nồi nhôm mỏng nhưng lại giữ nhiệt trong nồi được lâu hơn.',
            isTrue: true,
            explanation: 'Gang dẫn nhiệt chậm hơn nhôm nhưng tích và giữ nhiệt cho thức ăn lâu hơn.',
          },
        ],
      },
      {
        groupTitle: 'Ứng dụng trong thực tế và thiên nhiên',
        statements: [
          {
            text: 'Chim cánh cụt và gấu trắng có lớp mỡ dày và bộ lông dày giúp giữ ấm cơ thể nhờ tính dẫn nhiệt kém.',
            isTrue: true,
            explanation: 'Lớp mỡ dày và lớp không khí trong bộ lông dẫn nhiệt kém giúp động vật xứ lạnh giữ ấm.',
          },
          {
            text: 'Để nước trong ấm nóng lâu, ta nên đặt ấm nước trên tấm kim loại to bộc lộ ra ngoài trời lạnh.',
            isTrue: false,
            explanation: 'Kim loại dẫn nhiệt tốt sẽ làm nhiệt từ ấm nước truyền nhanh ra ngoài khiến nước mau nguội.',
          },
          {
            text: 'Mặc nhiều áo mỏng giúp giữ ấm cơ thể tốt hơn một áo dày vì có các lớp không khí cách nhiệt xen kẽ.',
            isTrue: true,
            explanation: 'Giữa các lớp áo mỏng có nhiều lớp không khí dẫn nhiệt kém nên giữ ấm rất tốt.',
          },
          {
            text: 'Đắp chăn bông dày giúp giữ ấm cho người vào mùa đông lạnh vì bông chứa nhiều không khí cách nhiệt.',
            isTrue: true,
            explanation: 'Bông và không khí trong ruột chăn đều dẫn nhiệt kém, giúp ngăn nhiệt cơ thể truyền ra ngoài.',
          },
        ],
      },
    ],
    mcqStationName: 'Thám hiểm thực tế',
    mcqs: [
      {
        prompt: 'Tại sao hầu hết các loại xoong, nồi nấu bếp thường có phần thân làm bằng nhôm còn quai cầm lại làm bằng nhựa?',
        options: [
          'Vì nhôm rẻ hơn nhựa rất nhiều lần.',
          'Phần thân xoong làm bằng nhôm dẫn nhiệt tốt để đun nấu nhanh; quai cầm làm bằng nhựa dẫn nhiệt kém để bưng bê không bị nóng bỏng.',
          'Vì nhựa dẫn nhiệt tốt hơn nhôm gấp nhiều lần.',
          'Làm như vậy chỉ để trang trí cho đẹp mắt chứ không có tác dụng gì.',
        ],
        correct: 'B',
        explanation: 'Thân kim loại dẫn nhiệt tốt giúp thức ăn mau chín; quai nhựa dẫn nhiệt kém giúp cầm không bỏng tay.',
      },
      {
        prompt: 'Đặc điểm tự nhiên nào giúp chim cánh cụt sống ở Nam Cực lạnh giá có thể giữ ấm tốt cho cơ thể?',
        options: [
          'Có làn da mỏng manh thoát nhiệt nhanh.',
          'Thường xuyên bơi dưới dòng nước đá nóng ấm.',
          'Chim cánh cụt không cần giữ ấm cơ thể vì thân nhiệt tự tăng.',
          'Có lớp mỡ dưới da dày và bộ lông dày chứa nhiều không khí dẫn nhiệt kém.',
        ],
        correct: 'D',
        explanation: 'Lớp mỡ dày và bộ lông giữ lớp không khí dẫn nhiệt kém giúp chim cánh cụt giữ ấm cơ thể.',
      },
    ],
    essayStationName: 'Em yêu khoa học',
    essays: [
      {
        prompt:
          'Tại sao vào mùa đông lạnh buốt, khi ta vịn tay vào lan can sắt ở hành lang trường học lại thấy lạnh hơn rất nhiều so với khi vịn tay vào lan can gỗ?',
        modelAnswer:
          'Vì sắt là kim loại dẫn nhiệt tốt, khi chạm tay vào lan can sắt thì nhiệt từ bàn tay ta (ấm hơn) truyền sang sắt rất nhanh nên tay bị mất nhiệt nhanh và cảm thấy rất lạnh. Còn gỗ dẫn nhiệt kém nên nhiệt từ tay truyền sang gỗ rất chậm, ta không thấy lạnh buốt.',
        criteria: [
          {
            label: 'Nêu sắt dẫn nhiệt tốt khiến nhiệt từ tay truyền nhanh sang sắt',
            keywords: ['sắt', 'dẫn nhiệt tốt', 'truyền nhanh', 'mất nhiệt'],
            minMatches: 2,
            sampleDetail: 'Sắt dẫn nhiệt tốt nên nhiệt từ tay truyền sang sắt rất nhanh làm tay thấy lạnh.',
          },
          {
            label: 'So sánh với gỗ dẫn nhiệt kém nên tay ít bị mất nhiệt',
            keywords: ['gỗ', 'dẫn nhiệt kém', 'chậm'],
            minMatches: 2,
            sampleDetail: 'Gỗ dẫn nhiệt kém nên nhiệt từ tay truyền sang gỗ chậm hơn nhiều.',
          },
        ],
      },
      {
        prompt:
          'Giải thích vì sao vào những ngày đông rét đậm, chúng ta thường mặc áo len ấm áp và đắp chăn bông dày khi đi ngủ?',
        modelAnswer:
          'Vì len và bông là các vật liệu dẫn nhiệt kém, giữa các sợi len và bông lại chứa nhiều không khí cũng dẫn nhiệt kém. Nhờ vậy, áo len và chăn bông ngăn cản nhiệt từ cơ thể truyền ra không khí lạnh bên ngoài, giúp giữ ấm cơ thể hiệu quả.',
        criteria: [
          {
            label: 'Nêu len, bông và không khí bên trong là vật dẫn nhiệt kém',
            keywords: ['len', 'bông', 'không khí', 'dẫn nhiệt kém'],
            minMatches: 2,
            sampleDetail: 'Len, bông và lớp không khí xen kẽ đều là vật dẫn nhiệt kém.',
          },
          {
            label: 'Giải thích tác dụng ngăn nhiệt cơ thể thoát ra ngoài giúp giữ ấm',
            keywords: ['ngăn', 'giữ ấm', 'giữ nhiệt', 'thoát ra ngoài'],
            minMatches: 1,
            sampleDetail: 'Giúp ngăn nhiệt cơ thể truyền ra môi trường lạnh bên ngoài, giữ ấm cho cơ thể.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // BÀI 14: ÔN TẬP CHỦ ĐỀ NĂNG LƯỢNG
  // =========================================================================
  {
    lessonNumber: 14,
    topicId: 'kh_sgk_cd2',
    lessonId: 'kh_sgk_b14',
    fillStationName: 'Hành trình năng lượng',
    fillPrompt: 'Điền từ thích hợp vào chỗ trống để củng cố kiến thức đã học:',
    fillBlanks: [
      {
        sentence:
          'Trong không khí, ánh sáng luôn được truyền đi theo ___ giúp chúng ta nhìn rõ mọi vật khi có nguồn sáng chiếu vào.',
        displayAnswer: 'đường thẳng',
        acceptedAnswers: ['đường thẳng', 'một đường thẳng'],
      },
      {
        sentence: 'Bóng của vật xuất hiện ở phía sau ___ khi vật đó được chiếu sáng.',
        displayAnswer: 'vật cản ánh sáng',
        acceptedAnswers: ['vật cản ánh sáng', 'vật cản sáng', 'vật cản'],
      },
    ],
    matching: {
      stationName: 'Nhận biết hiện tượng',
      instruction: 'Nối hiện tượng/sự vật ở Cột A sao cho khớp đúng bản chất ở Cột B:',
      leftColumnTitle: 'Cột A — Hiện tượng / Sự vật',
      rightColumnTitle: 'Cột B — Bản chất khoa học',
      pairs: [
        ['Mặt Trăng, gương soi', 'Vật được chiếu sáng, phản chiếu ánh sáng đến mắt ta để nhìn thấy.'],
        ['Mặt Trời, bóng đèn điện bật', 'Vật tự phát sáng (nguồn sáng) cung cấp năng lượng ánh sáng.'],
        ['Mặt trống gõ mạnh rung động', 'Sự phát ra âm thanh do rung động cơ học của vật thể.'],
        ['Đổ nước nóng vào cốc nước đá', 'Sự truyền nhiệt từ nước nóng sang nước đá làm đá nóng chảy.'],
      ],
      rightOrder: ['p2', 'p4', 'p1', 'p3'],
    },
    tfStationName: 'Bản lĩnh tổng hợp',
    tfGroups: [
      {
        groupTitle: 'Ánh sáng và Âm thanh',
        statements: [
          {
            text: 'Ánh sáng truyền đi trong không khí theo đường thẳng, không bao giờ uốn cong tránh vật cản.',
            isTrue: true,
            explanation: 'Ánh sáng luôn truyền theo đường thẳng trong môi trường không khí đồng nhất.',
          },
          {
            text: 'Âm thanh chỉ truyền qua các chất rắn, lỏng, khí và không thể lan truyền qua chân không.',
            isTrue: true,
            explanation: 'Âm thanh cần môi trường vật chất (rắn, lỏng, khí) để truyền đi, không truyền được trong chân không.',
          },
          {
            text: 'Độ to của âm thanh giảm đi rõ rệt khi chúng ta di chuyển ra xa nguồn âm phát ra.',
            isTrue: true,
            explanation: 'Càng ra xa nguồn âm, âm thanh nghe được càng nhỏ đi.',
          },
          {
            text: 'Đeo kính râm bảo vệ mắt tốt khi nhìn trực tiếp thẳng vào ánh sáng Mặt Trời lúc ban trưa.',
            isTrue: false,
            explanation: 'Kể cả khi đeo kính râm thông thường, tuyệt đối không nhìn trực tiếp vào Mặt Trời.',
          },
        ],
      },
      {
        groupTitle: 'Nhiệt độ và Sự truyền nhiệt',
        statements: [
          {
            text: 'Nhiệt kế hồng ngoại đo nhiệt độ trán là công cụ hữu ích y tế gia đình đo nhanh không tiếp xúc.',
            isTrue: true,
            explanation: 'Nhiệt kế hồng ngoại giúp đo nhanh thân nhiệt, tiện lợi và an toàn.',
          },
          {
            text: 'Đồng, sắt, nhôm có tính dẫn nhiệt cực tốt nên quai xoong nồi thường làm bằng kim loại trần.',
            isTrue: false,
            explanation: 'Quai xoong nồi cần làm bằng nhựa hoặc gỗ dẫn nhiệt kém để cầm không bị bỏng tay.',
          },
          {
            text: 'Khi trời lạnh, chim thường xù lông để tạo ra lớp không khí dẫn nhiệt kém giúp giữ ấm tốt hơn.',
            isTrue: true,
            explanation: 'Xù lông tạo thêm lớp không khí cách nhiệt giữa các sợi lông giúp chim giữ ấm.',
          },
          {
            text: 'Giỏ đựng ấm nước ủ rơm tận dụng tính chất dẫn nhiệt kém của không khí để giữ chè nóng lâu.',
            isTrue: true,
            explanation: 'Rơm rạ và không khí bên trong giỏ ủ dẫn nhiệt kém giúp giữ ấm nước chè rất lâu.',
          },
        ],
      },
    ],
    mcqStationName: 'Chinh phục năng lượng',
    mcqs: [
      {
        prompt:
          'Thí nghiệm rắc bột giấy lên mặt trống rồi gõ mạnh, ta vừa nghe thấy tiếng trống trường dõng dạc vang lên vừa thấy bột giấy nhảy múa rộn rã chứng tỏ điều gì?',
        options: [
          'Bột giấy tự có khả năng nhảy múa khi gặp người gõ trống.',
          'Không khí xung quanh trống thổi làm bột giấy bay lên.',
          'Mặt trống rung động phát ra âm thanh, truyền qua gỗ và không khí đến tai.',
          'Trống chứa nam châm hút bột giấy.',
        ],
        correct: 'C',
        explanation: 'Mặt trống rung động phát ra âm thanh truyền đến tai ta đồng thời làm bột giấy nhảy lên.',
      },
      {
        prompt: 'Tại sao người ta chế tạo thân nồi bằng kim loại còn quai xoong nồi bằng nhựa cách nhiệt tốt?',
        options: [
          'Kim loại dẫn nhiệt tốt đun nấu chín nhanh; nhựa dẫn nhiệt kém cách nhiệt bưng bê không bỏng.',
          'Nhựa dẫn nhiệt tốt hơn kim loại nên đun nấu nhanh hơn.',
          'Nhựa giữ nhiệt trong xoong nồi lâu hơn kim loại gấp nhiều lần.',
          'Chỉ để trang trí cho nồi thêm nhiều màu sắc sinh động.',
        ],
        correct: 'A',
        explanation: 'Kết hợp vật dẫn nhiệt tốt cho thân nồi và vật dẫn nhiệt kém cho tay cầm vừa nấu nhanh vừa an toàn.',
      },
    ],
    essayStationName: 'Thách thức trí tuệ',
    essays: [
      {
        prompt:
          'Em hãy so sánh sự khác biệt cơ bản về tính chất và ứng dụng giữa vật dẫn nhiệt tốt và vật dẫn nhiệt kém. Cho ví dụ thực tế minh họa.',
        modelAnswer:
          'Vật dẫn nhiệt tốt (như đồng, nhôm, sắt) cho nhiệt truyền qua nhanh, thường dùng làm thân xoong, nồi, chảo để nấu ăn mau chín. Vật dẫn nhiệt kém (như gỗ, nhựa, bông, len, không khí) hạn chế nhiệt truyền qua, thường dùng làm quai nồi, tay cầm chảo, áo ấm, chăn bông và giỏ ủ ấm.',
        criteria: [
          {
            label: 'Nêu tính chất và ví dụ/ứng dụng của vật dẫn nhiệt tốt (kim loại làm xoong nồi)',
            keywords: ['dẫn nhiệt tốt', 'nhôm', 'đồng', 'sắt', 'kim loại', 'xoong', 'nồi'],
            minMatches: 2,
            sampleDetail: 'Vật dẫn nhiệt tốt (đồng, nhôm, sắt) truyền nhiệt nhanh, dùng làm thân xoong, nồi.',
          },
          {
            label: 'Nêu tính chất và ví dụ/ứng dụng của vật dẫn nhiệt kém (gỗ, nhựa, len, bông)',
            keywords: ['dẫn nhiệt kém', 'gỗ', 'nhựa', 'len', 'bông', 'quai nồi', 'chăn', 'giữ ấm'],
            minMatches: 2,
            sampleDetail: 'Vật dẫn nhiệt kém (gỗ, nhựa, len, bông) cản nhiệt, dùng làm quai nồi, áo ấm, chăn bông.',
          },
        ],
      },
      {
        prompt:
          'Là học sinh lớp 4, em cần có những hành động thiết thực hằng ngày nào để bảo vệ an toàn và tiết kiệm năng lượng điện, nhiệt tại gia đình và trường học?',
        modelAnswer:
          'Để bảo vệ an toàn và tiết kiệm năng lượng, em sẽ tắt đèn, quạt, ti-vi khi ra khỏi phòng hoặc không sử dụng; mở cửa sổ tận dụng ánh sáng và gió tự nhiên ban ngày; đóng kín cửa khi bật điều hòa và để nhiệt độ hợp lí (khoảng 26°C); cẩn thận tránh xa bếp nóng, ổ điện để đảm bảo an toàn.',
        criteria: [
          {
            label: 'Tắt thiết bị điện (đèn, quạt, tivi) khi không dùng và tận dụng ánh sáng tự nhiên',
            keywords: ['tắt đèn', 'tắt quạt', 'không sử dụng', 'ánh sáng tự nhiên', 'cửa sổ'],
            minMatches: 2,
            sampleDetail: 'Tắt đèn, quạt, tivi khi không sử dụng và tận dụng ánh sáng tự nhiên ban ngày.',
          },
          {
            label: 'Sử dụng điều hòa/bếp nhiệt hợp lí, tiết kiệm và an toàn',
            keywords: ['điều hòa', 'đóng cửa', 'an toàn', 'tiết kiệm', '25', '26'],
            minMatches: 1,
            sampleDetail: 'Đóng kín cửa khi bật điều hòa ở mức nhiệt hợp lí và sử dụng thiết bị nhiệt an toàn.',
          },
        ],
      },
    ],
  },
];

export const KHOA_HOC_PHIEU_CD2_QUESTIONS: Question[] = CD2_SPECS.flatMap(
  buildScienceWorksheetLesson,
);
