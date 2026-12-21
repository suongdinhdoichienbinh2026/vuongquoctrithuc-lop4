import { Question } from '../../types/curriculum';
import {
  buildScienceWorksheetLesson,
  ScienceWorksheetLessonSpec,
} from './khoaHocPhieuHelpers';

const CD34_SPECS: ScienceWorksheetLessonSpec[] = [
  // =========================================================================
  // BÀI 15: THỰC VẬT CẦN GÌ ĐỂ SỐNG?
  // =========================================================================
  {
    lessonNumber: 15,
    topicId: 'kh_sgk_cd3',
    lessonId: 'kh_sgk_b15',
    fillStationName: 'Nguồn sống xanh tươi',
    fillPrompt: 'Điền từ thích hợp vào chỗ trống để hoàn thiện kiến thức sinh học:',
    fillBlanks: [
      {
        sentence: 'Để cây xanh tự tổng hợp chất dinh dưỡng, yếu tố năng lượng quan trọng nhất là ___.',
        displayAnswer: 'ánh sáng',
        acceptedAnswers: ['ánh sáng', 'ánh sáng mặt trời', 'ánh nắng'],
      },
      {
        sentence:
          'Quá trình lá cây chế tạo chất dinh dưỡng từ nước, khí các-bô-níc dưới tác dụng của ánh sáng gọi là ___.',
        displayAnswer: 'quang hợp',
        acceptedAnswers: ['quang hợp', 'sự quang hợp', 'quá trình quang hợp'],
      },
    ],
    matching: {
      stationName: 'Kết nối nhu cầu',
      instruction: 'Nối yếu tố tự nhiên ở Cột A với vai trò sinh trưởng của thực vật ở Cột B:',
      leftColumnTitle: 'Cột A — Yếu tố tự nhiên',
      rightColumnTitle: 'Cột B — Vai trò với thực vật',
      pairs: [
        ['Nước dồi dào phì nhiêu', 'Thành phần hòa tan chất dinh dưỡng trong đất giúp rễ cây hấp thụ lên thân lá.'],
        ['Ánh sáng Mặt Trời ban ngày', 'Cung cấp năng lượng để thực vật quang hợp chế tạo chất dinh dưỡng xanh.'],
        ['Khí các-bô-níc trong không khí', 'Chất khí lá cây hấp thụ vào ban ngày trong quá trình quang hợp sinh dưỡng.'],
        ['Khí ô-xi lấy vào khi hô hấp', 'Chất khí thực vật cần dùng cả ngày lẫn đêm để duy trì sự sống hô hấp.'],
      ],
      rightOrder: ['p3', 'p1', 'p4', 'p2'],
    },
    tfStationName: 'Thử thách lá xanh',
    tfGroups: [
      {
        groupTitle: 'Các yếu tố cần cho sự sống của thực vật',
        statements: [
          {
            text: 'Thực vật cần đủ nước, không khí, ánh sáng, nhiệt độ thích hợp và chất khoáng để sống sót và phát triển tốt.',
            isTrue: true,
            explanation: 'Đây là 5 yếu tố thiết yếu giúp thực vật sinh trưởng và phát triển khỏe mạnh.',
          },
          {
            text: 'Cây trồng trong phòng tối hoàn toàn không thể quang hợp, lá sẽ vàng úa và chết dần sau một thời gian ngắn.',
            isTrue: true,
            explanation: 'Không có ánh sáng, lá cây không thể quang hợp nên sẽ úa vàng và héo chết.',
          },
          {
            text: 'Rễ cây hút nước và các chất khoáng hòa tan trong đất để nuôi cây thông qua hệ thống mạch dẫn.',
            isTrue: true,
            explanation: 'Rễ hút nước cùng chất khoáng hòa tan vận chuyển lên thân và lá nuôi cây.',
          },
          {
            text: 'Nhiệt độ môi trường quá thấp (băng giá) hoặc quá cao (sa mạc nóng gắt) đều làm thực vật kém phát triển hoặc bị chết.',
            isTrue: true,
            explanation: 'Mỗi loài cây cần khoảng nhiệt độ thích hợp; quá nóng hoặc quá rét đều gây hại cho cây.',
          },
        ],
      },
      {
        groupTitle: 'Quá trình quang hợp và hô hấp của thực vật',
        statements: [
          {
            text: 'Khi quang hợp, lá cây lấy khí các-bô-níc, nước dưới tác dụng ánh sáng và thải ra khí ô-xi cùng chất dinh dưỡng.',
            isTrue: true,
            explanation: 'Quang hợp diễn ra khi có ánh sáng, tạo chất dinh dưỡng cho cây và giải phóng khí ô-xi.',
          },
          {
            text: 'Quá trình quang hợp của thực vật diễn ra liên tục cả ngày lẫn đêm bất kể có ánh sáng hay không.',
            isTrue: false,
            explanation: 'Quang hợp chỉ diễn ra khi có ánh sáng; còn hô hấp mới diễn ra suốt ngày đêm.',
          },
          {
            text: 'Quá trình hô hấp của cây diễn ra suốt ngày đêm, cây lấy khí ô-xi và thải ra khí các-bô-níc.',
            isTrue: true,
            explanation: 'Giống như động vật, cây xanh hô hấp liên tục cả ngày lẫn đêm.',
          },
          {
            text: 'Đặt thật nhiều chậu cây xanh trong phòng ngủ kín ban đêm giúp không khí trong lành có lợi sức khỏe.',
            isTrue: false,
            explanation: 'Ban đêm cây chỉ hô hấp hút ô-xi và thải các-bô-níc nên dễ gây ngột ngạt trong phòng kín.',
          },
        ],
      },
    ],
    mcqStationName: 'Thử tài phán đoán',
    mcqs: [
      {
        prompt: 'Thực vật xanh cần những yếu tố thiết yếu nào từ môi trường để duy trì sự sống và lớn nhanh khỏe mạnh hằng ngày?',
        options: [
          'Chỉ cần nước và ánh sáng đèn điện.',
          'Nước, không khí, ánh sáng, nhiệt độ thích hợp và chất khoáng bồi bổ trong đất.',
          'Chỉ cần đất cát khô ráo và phân bón bồi dưỡng.',
          'Không khí trong lành và bóng tối mát mẻ.',
        ],
        correct: 'B',
        explanation: 'Thực vật cần đủ 5 yếu tố: nước, chất khoáng, không khí, ánh sáng và nhiệt độ thích hợp.',
      },
      {
        prompt:
          'Trong thí nghiệm gieo hạt đậu xanh ở các chậu đất ẩm bồi dưỡng khác nhau, chậu số 3 bôi dầu nhớt bọc lá cây bị héo úa chết chứng tỏ điều gì?',
        options: [
          'Cây đậu số 3 bị chết vì thiếu nước tưới tiêu trầm trọng.',
          'Cây đậu số 3 bị chết héo do lớp dầu bôi lên lá ngăn cản sự trao đổi khí và không khí quanh mặt lá.',
          'Cây đậu số 3 bị thối rễ do đất ngập úng gây đặc.',
          'Do ánh nắng mặt trời rọi vào chậu quá nóng gắt.',
        ],
        correct: 'B',
        explanation: 'Bôi dầu/keo bịt kín mặt lá khiến lá không thể trao đổi không khí với môi trường nên cây chết héo.',
      },
    ],
    essayStationName: 'Góc tư duy xanh',
    essays: [
      {
        prompt:
          'Em hãy mô tả lại tóm tắt quá trình quang hợp tự chế tạo chất dinh dưỡng diễn ra hằng ngày ở lá của cây xanh ngoài ánh sáng tự nhiên.',
        modelAnswer:
          'Quá trình quang hợp diễn ra chủ yếu ở lá cây vào ban ngày khi có ánh sáng mặt trời. Lá cây hấp thụ khí các-bô-níc từ không khí kết hợp với nước do rễ hút lên, nhờ năng lượng ánh sáng tạo thành chất dinh dưỡng nuôi cây đồng thời thải ra khí ô-xi cho môi trường.',
        criteria: [
          {
            label: 'Nêu nguyên liệu lấy vào: khí các-bô-níc, nước và điều kiện ánh sáng mặt trời',
            keywords: ['các-bô-níc', 'nước', 'ánh sáng', 'lá cây'],
            minMatches: 3,
            sampleDetail: 'Lá cây lấy khí các-bô-níc và nước dưới tác dụng của ánh sáng mặt trời.',
          },
          {
            label: 'Nêu sản phẩm tạo thành: chất dinh dưỡng nuôi cây và thải ra khí ô-xi',
            keywords: ['chất dinh dưỡng', 'ô-xi', 'thải ra', 'tạo ra'],
            minMatches: 2,
            sampleDetail: 'Tổng hợp chất dinh dưỡng nuôi cây và giải phóng khí ô-xi ra môi trường.',
          },
        ],
      },
      {
        prompt:
          'Tại sao buổi tối khi đi ngủ chúng mình tuyệt đối không nên để quá nhiều chậu cây cảnh xanh tươi trong phòng ngủ đóng kín chặt cửa phòng?',
        modelAnswer:
          'Vì vào ban đêm không có ánh sáng, thực vật ngừng quang hợp nhưng vẫn tiếp tục quá trình hô hấp. Cây sẽ lấy khí ô-xi trong phòng và thải ra khí các-bô-níc, làm phòng kín bị thiếu ô-xi, gây ngột ngạt và nguy hiểm cho hệ hô hấp của người ngủ.',
        criteria: [
          {
            label: 'Giải thích ban đêm cây ngừng quang hợp và vẫn hô hấp (hút ô-xi, thải các-bô-níc)',
            keywords: ['ban đêm', 'ngừng quang hợp', 'hô hấp', 'ô-xi', 'các-bô-níc'],
            minMatches: 3,
            sampleDetail: 'Ban đêm cây ngừng quang hợp, vẫn hô hấp lấy ô-xi và thải khí các-bô-níc.',
          },
          {
            label: 'Nêu tác hại thiếu ô-xi, ngột ngạt trong phòng kín',
            keywords: ['thiếu', 'ngột ngạt', 'nguy hiểm', 'khó thở'],
            minMatches: 1,
            sampleDetail: 'Làm phòng kín thiếu ô-xi, gây ngột ngạt, ảnh hưởng xấu tới sức khỏe.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // BÀI 16: ĐỘNG VẬT CẦN GÌ ĐỂ SỐNG?
  // =========================================================================
  {
    lessonNumber: 16,
    topicId: 'kh_sgk_cd3',
    lessonId: 'kh_sgk_b16',
    fillStationName: 'Nguồn sống muôn loài',
    fillPrompt: 'Điền từ hoặc cụm từ thích hợp vào chỗ trống để củng cố bài học:',
    fillBlanks: [
      {
        sentence:
          'Khác với thực vật, động vật là sinh vật dị dưỡng, chúng ___ tự tổng hợp chất dinh dưỡng hữu cơ mà phải lấy từ thực vật hoặc con vật khác.',
        displayAnswer: 'không có khả năng',
        acceptedAnswers: ['không có khả năng', 'không tự tổng hợp', 'không thể'],
      },
      {
        sentence:
          'Trong không khí hít vào, khí ___ là chất khí cần thiết và quan trọng hàng đầu cho sự thở của muôn loài động vật.',
        displayAnswer: 'ô-xi',
        acceptedAnswers: ['ô-xi', 'ô xi', 'oxi', 'oxygen'],
      },
    ],
    matching: {
      stationName: 'Khám phá thức ăn',
      instruction: 'Nối nhóm động vật ở Cột A sao cho đúng với đặc tính thức ăn tiêu biểu ở Cột B:',
      leftColumnTitle: 'Cột A — Nhóm động vật / Quá trình',
      rightColumnTitle: 'Cột B — Đặc điểm thức ăn / Trao đổi chất',
      pairs: [
        ['Động vật ăn thực vật (trâu, bò, ngựa)', 'Thức ăn chủ yếu là cỏ, lá cây, củ quả dồi dào chất xơ.'],
        ['Động vật ăn động vật (hổ, báo, đại bàng)', 'Thức ăn là thịt của các con vật khác nhờ săn mồi dũng mãnh.'],
        ['Động vật ăn tạp (lợn, gà, vịt, gấu)', 'Thức ăn rất đa dạng, bao gồm cả thực vật và động vật khác.'],
        ['Trao đổi chất ở động vật với môi trường', 'Quá trình lấy nước, không khí, thức ăn và thải ra khí các-bô-níc, phân, nước tiểu.'],
      ],
      rightOrder: ['p2', 'p4', 'p1', 'p3'],
    },
    tfStationName: 'Bản lĩnh muôn thú',
    tfGroups: [
      {
        groupTitle: 'Nhu cầu sống của động vật',
        statements: [
          {
            text: 'Động vật cần có đủ nước uống, thức ăn, không khí, nhiệt độ và ánh sáng thích hợp để duy trì sự sống.',
            isTrue: true,
            explanation: 'Đây là 5 yếu tố thiết yếu cho sự sống và phát triển của mọi loài động vật.',
          },
          {
            text: 'Động vật có khả năng tự tổng hợp chất dinh dưỡng tương tự thực vật xanh dưới ánh nắng mặt trời.',
            isTrue: false,
            explanation: 'Động vật không thể quang hợp mà phải ăn thực vật hoặc động vật khác để lấy chất dinh dưỡng.',
          },
          {
            text: 'Khi thiếu không khí (khí ô-xi để thở), động vật sẽ bị ngạt thở và chết chỉ sau vài phút ngắn ngủi.',
            isTrue: true,
            explanation: 'Khí ô-xi cần thiết liên tục cho hô hấp của động vật.',
          },
          {
            text: 'Ánh sáng giúp động vật nhìn rõ xung quanh, di chuyển kiếm ăn, sưởi ấm cơ thể và bảo vệ bản thân.',
            isTrue: true,
            explanation: 'Ánh sáng hỗ trợ động vật định hướng, kiếm mồi, sưởi ấm và tránh kẻ thù.',
          },
        ],
      },
      {
        groupTitle: 'Sự trao đổi chất và thích ứng',
        statements: [
          {
            text: 'Động vật thải ra môi trường bên ngoài khí các-bô-níc, nước tiểu, chất cặn bã (phân) thông qua bài tiết.',
            isTrue: true,
            explanation: 'Trong trao đổi chất, động vật thải ra khí các-bô-níc, phân và nước tiểu.',
          },
          {
            text: 'Nhiệt độ môi trường thay đổi đột ngột cực lạnh hoặc cực nóng không gây ảnh hưởng gì tới các loài thú.',
            isTrue: false,
            explanation: 'Nhiệt độ khắc nghiệt làm động vật suy kiệt, mắc bệnh hoặc chết nếu không thích nghi kịp.',
          },
          {
            text: 'Gấu Bắc Cực ngủ đông để tránh rét buốt và giảm tiêu thụ năng lượng khi thiếu thốn nguồn thức ăn.',
            isTrue: true,
            explanation: 'Ngủ đông giúp động vật tiết kiệm năng lượng để vượt qua mùa đông khắc nghiệt.',
          },
          {
            text: 'Trâu, bò bị bỏ đói, rét buốt kéo dài vào mùa đông miền Bắc có nguy cơ bị suy kiệt nghiêm trọng và chết hàng loạt.',
            isTrue: true,
            explanation: 'Trâu bò cần được che chắn chuồng ấm và cho ăn uống đầy đủ vào mùa rét đậm.',
          },
        ],
      },
    ],
    mcqStationName: 'Thử tài phán đoán',
    mcqs: [
      {
        prompt: 'Con hổ oai phong săn mồi trong rừng đại ngàn có thói quen ăn uống thuộc nhóm động vật nào?',
        options: [
          'Nhóm động vật ăn cỏ (ăn thực vật).',
          'Nhóm sinh vật tự dưỡng quang hợp.',
          'Nhóm động vật ăn động vật (săn mồi).',
          'Nhóm thực vật ăn thịt sâu bọ.',
        ],
        correct: 'C',
        explanation: 'Hổ ăn thịt các con vật khác nên thuộc nhóm động vật ăn động vật.',
      },
      {
        prompt: 'Trong quá trình trao đổi chất diễn ra hằng ngày, cơ thể động vật tiến hành lấy vào và thải ra những chất gì đối với môi trường?',
        options: [
          'Lấy vào khí các-bô-níc, phân bón; thải ra nước tinh khiết.',
          'Lấy vào nước, thức ăn, khí ô-xi; thải ra nước tiểu, phân, khí các-bô-níc.',
          'Chỉ lấy vào thức ăn thịt dồi dào chất xơ; không thải bất kỳ chất nào.',
          'Chỉ hấp thụ ánh nắng mặt trời và thải hơi nước mát mẻ.',
        ],
        correct: 'B',
        explanation: 'Động vật lấy vào thức ăn, nước uống, khí ô-xi và thải ra phân, nước tiểu, khí các-bô-níc.',
      },
    ],
    essayStationName: 'Góc nhìn sinh học',
    essays: [
      {
        prompt:
          'Em hãy mô tả sơ đồ quá trình trao đổi chất của động vật với môi trường ngoài (những chất lấy vào và những chất thải ra hằng ngày).',
        modelAnswer:
          'Trong quá trình trao đổi chất với môi trường: Động vật lấy vào thức ăn (thực vật hoặc động vật khác), nước uống và khí ô-xi (từ không khí); đồng thời thải ra môi trường khí các-bô-níc (qua hơi thở), nước tiểu và chất cặn bã (phân).',
        criteria: [
          {
            label: 'Nêu đủ các chất động vật lấy vào (thức ăn, nước, khí ô-xi)',
            keywords: ['lấy vào', 'thức ăn', 'nước', 'ô-xi'],
            minMatches: 3,
            sampleDetail: 'Lấy vào: thức ăn, nước uống, khí ô-xi.',
          },
          {
            label: 'Nêu đủ các chất động vật thải ra (khí các-bô-níc, phân, nước tiểu)',
            keywords: ['thải ra', 'các-bô-níc', 'phân', 'nước tiểu'],
            minMatches: 3,
            sampleDetail: 'Thải ra: khí các-bô-níc, phân và nước tiểu.',
          },
        ],
      },
      {
        prompt:
          'Thức ăn của thực vật có điểm gì khác biệt cơ bản so với thức ăn của động vật trong tự nhiên? Hãy giải thích rõ ràng.',
        modelAnswer:
          'Thực vật có khả năng tự tổng hợp chất dinh dưỡng hữu cơ từ nước, chất khoáng trong đất và khí các-bô-níc nhờ năng lượng ánh sáng Mặt Trời (quang hợp). Ngược lại, động vật không tự tổng hợp được chất dinh dưỡng mà phải trực tiếp ăn thực vật hoặc động vật khác để nuôi sống cơ thể.',
        criteria: [
          {
            label: 'Nêu thực vật tự tổng hợp chất dinh dưỡng nhờ quang hợp',
            keywords: ['thực vật', 'tự tổng hợp', 'quang hợp', 'ánh sáng'],
            minMatches: 2,
            sampleDetail: 'Thực vật tự tổng hợp chất dinh dưỡng nhờ quá trình quang hợp.',
          },
          {
            label: 'Nêu động vật không tự tổng hợp được mà phải ăn thực vật hoặc động vật khác',
            keywords: ['động vật', 'không', 'ăn thực vật', 'ăn động vật', 'sinh vật khác'],
            minMatches: 2,
            sampleDetail: 'Động vật không tự tổng hợp chất dinh dưỡng mà phải ăn thực vật hoặc con vật khác.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // BÀI 17: CHĂM SÓC CÂY TRỒNG, VẬT NUÔI
  // =========================================================================
  {
    lessonNumber: 17,
    topicId: 'kh_sgk_cd3',
    lessonId: 'kh_sgk_b17',
    fillStationName: 'Người làm vườn chăm chỉ',
    fillPrompt: 'Điền từ thích hợp vào chỗ trống để hoàn thành thông điệp bài học:',
    fillBlanks: [
      {
        sentence:
          'Mỗi loài cây trồng và vật nuôi đều có những ___ khác nhau về nước, nhiệt độ, chất dinh dưỡng... tùy theo từng giai đoạn phát triển.',
        displayAnswer: 'nhu cầu',
        acceptedAnswers: ['nhu cầu', 'nhu cầu sống', 'nhu cầu khác nhau'],
      },
      {
        sentence:
          'Để phòng bệnh chủ động và ngăn chặn dịch bệnh lây lan phá hủy đàn vật nuôi gia súc hằng năm, người ta cần tiến hành ___ định kỳ.',
        displayAnswer: 'tiêm vắc-xin',
        acceptedAnswers: ['tiêm vắc-xin', 'tiêm phòng', 'tiêm phòng vắc-xin', 'tiêm vacxin'],
      },
    ],
    matching: {
      stationName: 'Kết nối yêu thương',
      instruction: 'Nối công việc chăm sóc ở Cột A sao cho khớp đúng ý nghĩa bảo vệ sinh thái ở Cột B:',
      leftColumnTitle: 'Cột A — Công việc chăm sóc',
      rightColumnTitle: 'Cột B — Ý nghĩa khoa học',
      pairs: [
        ['Làm cỏ, vun xới đất bám quanh cây', 'Giúp đất tơi xốp rễ thở tốt, loại bỏ cỏ dại tranh giành chất dinh dưỡng.'],
        ['Che lưới đen giảm bớt nắng gắt cho cây', 'Biện pháp chống nóng thiết thực bảo vệ mầm cây non khỏi héo rũ.'],
        ['Thắp bóng đèn sưởi ấm cho gà con', 'Biện pháp giữ ấm chống rét đậm mùa đông cho đàn gia cầm non nớt.'],
        ['Bón phân đầy đủ theo chu kỳ sinh trưởng', 'Cung cấp đầy đủ lượng chất khoáng dinh dưỡng cần thiết giúp cây lớn nhanh.'],
      ],
      rightOrder: ['p2', 'p4', 'p1', 'p3'],
    },
    tfStationName: 'Bạn nhỏ thông thái',
    tfGroups: [
      {
        groupTitle: 'Chăm sóc cây trồng phát triển',
        statements: [
          {
            text: 'Lúa nước ở giai đoạn đẻ nhánh cần tưới tiêu ngập nước ruộng, khi chín cần giữ ruộng đủ ẩm.',
            isTrue: true,
            explanation: 'Cây lúa có nhu cầu nước khác nhau ở từng giai đoạn sinh trưởng.',
          },
          {
            text: 'Tưới nước thật nhiều bừa bãi vào buổi trưa nắng gắt 40°C giúp cây trồng mát mẻ hạ nhiệt nhanh.',
            isTrue: false,
            explanation: 'Tưới nước giữa trưa nắng gắt dễ làm cây sốc nhiệt và cháy lá; nên tưới vào sáng sớm hoặc chiều mát.',
          },
          {
            text: 'Vun xới gốc và làm sạch cỏ dại xung quanh giúp cây trồng hấp thụ dinh dưỡng trong đất tối đa.',
            isTrue: true,
            explanation: 'Đất tơi xốp thoáng khí và sạch cỏ dại giúp rễ cây hô hấp và hút chất khoáng tốt.',
          },
          {
            text: 'Che chắn cẩn thận hoặc ủ ấm gốc bằng rơm rạ là biện pháp bảo vệ cây trồng hiệu quả khi rét đậm miền Bắc.',
            isTrue: true,
            explanation: 'Ủ rơm rạ quanh gốc giúp giữ ấm rễ cây trong thời tiết giá rét.',
          },
        ],
      },
      {
        groupTitle: 'Chăm sóc vật nuôi khỏe mạnh',
        statements: [
          {
            text: 'Vật nuôi đói hay khát cần được bổ sung nước uống sạch sẽ và thức ăn giàu dinh dưỡng kịp thời.',
            isTrue: true,
            explanation: 'Thức ăn đủ chất và nước uống sạch giúp vật nuôi khỏe mạnh, lớn nhanh.',
          },
          {
            text: 'Chuồng trại vật nuôi nên bịt kín bưng không cần dọn dẹp vệ sinh phân nước tiểu để giữ ấm tuyệt đối.',
            isTrue: false,
            explanation: 'Chuồng trại cần thông thoáng hợp lí và thường xuyên dọn sạch sẽ để phòng bệnh cho vật nuôi.',
          },
          {
            text: 'Thắp đèn điện sưởi ấm và mặc áo ấm (bao tải) cho trâu bò giúp chúng vượt qua những ngày đông giá rét.',
            isTrue: true,
            explanation: 'Giữ ấm chuồng và khoác áo chống rét giúp bảo vệ trâu bò khi nhiệt độ xuống thấp.',
          },
          {
            text: 'Tiêm phòng định kỳ các loại vắc-xin giúp vật nuôi chủ động đề kháng ngăn chặn dịch bệnh nguy hiểm bùng phát.',
            isTrue: true,
            explanation: 'Tiêm vắc-xin định kì là biện pháp phòng dịch hiệu quả nhất cho vật nuôi.',
          },
        ],
      },
    ],
    mcqStationName: 'Thử tài phán đoán',
    mcqs: [
      {
        prompt:
          'Khi trồng hoa hoặc rau sạch tại ban công nhà mình vào mùa hè oi bức gắt gao, em cần thực hiện các công việc chăm sóc thích hợp nào giúp cây tránh bị héo rũ?',
        options: [
          'Bón phân bừa bãi liều lượng cực lớn giữa trưa.',
          'Che chắn bằng lưới đen chống nắng gắt; vun xới đất tơi xốp, làm cỏ dại; tưới nước đúng giờ sáng sớm/chiều mát hằng ngày.',
          'Tưới đẫm nước ngập úng gốc vào buổi trưa nắng to.',
          'Đặt chậu cây trong phòng tối kín mít không có không khí.',
        ],
        correct: 'B',
        explanation: 'Che nắng gắt, vun xới làm cỏ và tưới nước sáng sớm/chiều mát giúp cây tươi tốt mùa hè.',
      },
      {
        prompt:
          'Biện pháp tốt nhất, khoa học nhất giúp bảo vệ trâu, bò của người nông dân khỏi suy kiệt và chết rét trong những ngày rét đậm rét hại ở miền Bắc nước ta là gì?',
        options: [
          'Cho ăn uống đầy đủ sạch sẽ; sưởi ấm bằng đèn điện, che chắn chuồng kín gió, mặc áo chống rét bằng bao tải.',
          'Thả trâu bò tự do đi kiếm cỏ ngoài đồng ruộng ngập tuyết rơi.',
          'Dội nước lạnh liên tục lên thân gia súc để làm sạch da lông.',
          'Bịt kín toàn bộ chuồng trại không cho không khí lưu thông dọn dẹp.',
        ],
        correct: 'A',
        explanation: 'Che chắn kín gió, sưởi ấm, giữ chuồng sạch và bổ sung thức ăn ấm giúp trâu bò vượt rét an toàn.',
      },
    ],
    essayStationName: 'Góc trải nghiệm',
    essays: [
      {
        prompt:
          'Tại sao chúng ta cần phải tiến hành chăm sóc cây trồng và vật nuôi theo đúng nhu cầu sinh học và từng giai đoạn phát triển khác nhau của chúng?',
        modelAnswer:
          'Vì mỗi loài cây trồng và vật nuôi có nhu cầu riêng về nước, ánh sáng, nhiệt độ, thức ăn và chất dinh dưỡng tùy theo loài và giai đoạn lớn lên. Chăm sóc đúng nhu cầu giúp sinh vật khỏe mạnh, lớn nhanh, năng suất cao và tránh bị còi cọc, mắc bệnh hay chết héo.',
        criteria: [
          {
            label: 'Nêu mỗi loài và từng giai đoạn có nhu cầu sống khác nhau (nước, ánh sáng, dinh dưỡng, nhiệt độ)',
            keywords: ['nhu cầu', 'khác nhau', 'giai đoạn', 'ánh sáng', 'nước', 'dinh dưỡng'],
            minMatches: 3,
            sampleDetail: 'Mỗi loài và từng giai đoạn phát triển có nhu cầu khác nhau về nước, dinh dưỡng, nhiệt độ, ánh sáng.',
          },
          {
            label: 'Nêu lợi ích giúp cây/vật nuôi khỏe mạnh, phát triển tốt, tránh bệnh tật',
            keywords: ['khỏe mạnh', 'phát triển tốt', 'lớn nhanh', 'tránh bệnh', 'còi cọc'],
            minMatches: 1,
            sampleDetail: 'Chăm sóc đúng cách giúp sinh vật khỏe mạnh, sinh trưởng tốt và tránh bệnh tật.',
          },
        ],
      },
      {
        prompt:
          'Em hãy thiết lập một kế hoạch ngắn gọn (gồm việc tưới tiêu/cho ăn, ánh sáng, vệ sinh...) để chăm sóc một loài cây trồng hoặc vật nuôi cụ thể trong gia đình em.',
        modelAnswer:
          'Kế hoạch chăm sóc cây hoa hồng ban công: Tưới nước sạch đều đặn mỗi sáng sớm và chiều mát; đặt chậu nơi đón nắng buổi sáng 4–6 tiếng; định kì mỗi tháng bón phân hữu cơ quanh gốc; thường xuyên nhổ cỏ, vun xới đất tơi xốp, tỉa lá úa và bắt sâu.',
        criteria: [
          {
            label: 'Nêu cụ thể loài cây trồng hoặc vật nuôi và chế độ tưới nước / cho ăn uống',
            keywords: ['tưới nước', 'cho ăn', 'nước sạch', 'thức ăn', 'cây', 'chó', 'mèo', 'gà', 'cá'],
            minMatches: 2,
            sampleDetail: 'Nêu tên cây trồng hoặc vật nuôi và lịch tưới nước / cho ăn uống hằng ngày.',
          },
          {
            label: 'Nêu việc đảm bảo ánh sáng/nhiệt độ và vệ sinh, phòng bệnh (bón phân, dọn chuồng, tỉa lá)',
            keywords: ['ánh sáng', 'nắng', 'bón phân', 'vệ sinh', 'dọn chuồng', 'tỉa lá', 'bắt sâu', 'vắc-xin'],
            minMatches: 2,
            sampleDetail: 'Đảm bảo đủ ánh sáng, bón phân/dọn vệ sinh định kì và phòng sâu bệnh.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // BÀI 18: ÔN TẬP CHỦ ĐỀ THỰC VẬT VÀ ĐỘNG VẬT
  // =========================================================================
  {
    lessonNumber: 18,
    topicId: 'kh_sgk_cd3',
    lessonId: 'kh_sgk_b18',
    fillStationName: 'Hành trình kết nối',
    fillPrompt: 'Điền từ thích hợp vào chỗ trống để hoàn thiện mốc kiến thức trọng tâm:',
    fillBlanks: [
      {
        sentence:
          'Quá trình quang hợp của thực vật vào ban ngày dưới ánh nắng Mặt Trời giúp giải phóng dồi dào khí ___ ra môi trường xung quanh ta.',
        displayAnswer: 'ô-xi',
        acceptedAnswers: ['ô-xi', 'ô xi', 'oxi', 'khí ô-xi', 'oxygen'],
      },
      {
        sentence:
          'Quá trình cơ thể sinh vật liên tục hấp thụ các chất dinh dưỡng cần thiết từ môi trường ngoài và loại bỏ các chất cặn bã thừa thải ra ngoài gọi là ___.',
        displayAnswer: 'trao đổi chất',
        acceptedAnswers: ['trao đổi chất', 'sự trao đổi chất', 'quá trình trao đổi chất'],
      },
    ],
    matching: {
      stationName: 'Kết nối bản chất',
      instruction: 'Nối đặc tính sinh học ở Cột A sao cho tương ứng với bản chất ở Cột B:',
      leftColumnTitle: 'Cột A — Đặc tính sinh học',
      rightColumnTitle: 'Cột B — Bản chất',
      pairs: [
        ['Thực vật tự dưỡng quang hợp', 'Khả năng tự tổng hợp chất dinh dưỡng hữu cơ từ nước và khí các-bô-níc dưới ánh sáng.'],
        ['Động vật dị dưỡng tiêu hóa', 'Phải lấy thức ăn trực tiếp từ thực vật hoặc ăn thịt con vật khác để sinh tồn.'],
        ['Sự hô hấp của cây xanh suốt ngày đêm', 'Quá trình lấy vào khí ô-xi dồi dào và thải ngược khí các-bô-níc ra môi trường.'],
        ['Sự chăm sóc cây trồng và vật nuôi', 'Đáp ứng đầy đủ các nhu cầu sinh học thiết yếu giúp vật nuôi, cây trồng phát triển tốt.'],
      ],
      rightOrder: ['p3', 'p1', 'p4', 'p2'],
    },
    tfStationName: 'Bản lĩnh tổng hợp',
    tfGroups: [
      {
        groupTitle: 'Ôn tập kiến thức về Thực vật',
        statements: [
          {
            text: 'Nước, không khí, ánh sáng, nhiệt độ thích hợp và chất khoáng là các điều kiện sống thiết yếu của cây xanh.',
            isTrue: true,
            explanation: 'Cây xanh cần đủ cả 5 yếu tố này để sinh trưởng và phát triển khỏe mạnh.',
          },
          {
            text: 'Thực vật chỉ thực hiện quá trình hô hấp vào ban đêm khi Mặt Trời đã lặn hoàn toàn.',
            isTrue: false,
            explanation: 'Thực vật thực hiện quá trình hô hấp liên tục suốt cả ngày lẫn đêm.',
          },
          {
            text: 'Sơ đồ trao đổi khí khi quang hợp: lá cây hút khí các-bô-níc và thải ra khí ô-xi hữu ích.',
            isTrue: true,
            explanation: 'Khi quang hợp có ánh sáng, lá lấy khí các-bô-níc và giải phóng khí ô-xi.',
          },
          {
            text: 'Tưới tiêu bón phân hợp lý theo từng thời kỳ sinh trưởng giúp tăng năng suất chất lượng cây trồng.',
            isTrue: true,
            explanation: 'Chăm sóc đúng nhu cầu từng giai đoạn giúp cây khỏe và đạt năng suất cao.',
          },
        ],
      },
      {
        groupTitle: 'Ôn tập kiến thức về Động vật',
        statements: [
          {
            text: 'Động vật lấy chất dinh dưỡng nuôi cơ thể bằng cách ăn thực vật, động vật khác hoặc ăn tạp cả hai.',
            isTrue: true,
            explanation: 'Động vật chia làm 3 nhóm chính theo thức ăn: ăn thực vật, ăn động vật và ăn tạp.',
          },
          {
            text: 'Quá trình trao đổi chất ở động vật chỉ lấy vào các chất, tuyệt đối không thải ra chất gì ra môi trường.',
            isTrue: false,
            explanation: 'Động vật vừa lấy vào thức ăn, nước, ô-xi vừa thải ra khí các-bô-níc, phân và nước tiểu.',
          },
          {
            text: 'Lợn, gà là động vật ăn tạp rất dễ nuôi dưỡng nhờ nguồn thức ăn đa dạng thực động vật.',
            isTrue: true,
            explanation: 'Lợn và gà có thể ăn cả thức ăn nguồn gốc thực vật lẫn động vật.',
          },
          {
            text: 'Tiêm vắc-xin đầy đủ định kỳ là hành động bảo vệ an toàn sức khỏe dịch bệnh cho vật nuôi.',
            isTrue: true,
            explanation: 'Tiêm phòng định kì giúp đàn vật nuôi miễn dịch trước các bệnh truyền nhiễm nguy hiểm.',
          },
        ],
      },
    ],
    mcqStationName: 'Thử tài phán đoán',
    mcqs: [
      {
        prompt: 'Điểm khác biệt lớn nhất về sự thu nhận chất dinh dưỡng giữa thực vật và động vật trong tự nhiên hằng ngày là gì?',
        options: [
          'Thực vật tự tổng hợp chất dinh dưỡng nhờ quang hợp; động vật phải ăn sinh vật khác để lấy chất dinh dưỡng.',
          'Thực vật cần ăn thịt động vật khác; động vật tự tổng hợp nhờ ánh sáng.',
          'Động vật tự dưỡng quang hợp; thực vật chỉ đi hút chất dinh dưỡng từ mùn khoáng.',
          'Cả hai đều có cấu tạo cơ thể giống hệt nhau tự tổng hợp dinh dưỡng.',
        ],
        correct: 'A',
        explanation: 'Thực vật tự dưỡng nhờ quang hợp; động vật dị dưỡng phải ăn sinh vật khác.',
      },
      {
        prompt: 'Khái niệm chính xác và đầy đủ nhất về quá trình trao đổi chất của cơ thể sinh vật đối với môi trường tự nhiên hằng ngày là gì?',
        options: [
          'Chỉ là sự lấy nước uống sạch sẽ khi khát.',
          'Quá trình cây ra hoa kết trái ngọt ngào.',
          'Quá trình sinh vật liên tục lấy vào nước, không khí, chất dinh dưỡng thiết yếu và thải ra chất bã, nước tiểu, khí các-bô-níc ra ngoài.',
          'Chỉ là hoạt động hô hấp lấy khí ô-xi khi chạy nhảy.',
        ],
        correct: 'C',
        explanation: 'Trao đổi chất gồm hai chiều: lấy vào các chất cần thiết và thải ra các chất thừa, chất bã.',
      },
    ],
    essayStationName: 'Trải nghiệm khoa học',
    essays: [
      {
        prompt:
          'Em hãy so sánh sự khác biệt lớn nhất về quá trình trao đổi chất (lấy dinh dưỡng và trao đổi khí) của cơ thể thực vật so với cơ thể động vật đối với môi trường xung quanh.',
        modelAnswer:
          'Thực vật có khả năng tự tổng hợp chất dinh dưỡng nhờ quang hợp (rễ hút nước, chất khoáng; lá lấy khí các-bô-níc dưới ánh sáng và thải khí ô-xi). Động vật không quang hợp được mà phải ăn thực vật hoặc động vật khác, uống nước, hít khí ô-xi và thải ra khí các-bô-níc, phân, nước tiểu.',
        criteria: [
          {
            label: 'Nêu đặc điểm trao đổi chất của thực vật (tự tổng hợp dinh dưỡng nhờ quang hợp)',
            keywords: ['thực vật', 'quang hợp', 'nước', 'chất khoáng', 'các-bô-níc', 'ô-xi'],
            minMatches: 3,
            sampleDetail: 'Thực vật hút nước, chất khoáng, khí các-bô-níc để quang hợp tự tạo chất dinh dưỡng và thải ô-xi.',
          },
          {
            label: 'Nêu đặc điểm trao đổi chất của động vật (ăn sinh vật khác, hít ô-xi, thải phân/nước tiểu/các-bô-níc)',
            keywords: ['động vật', 'ăn', 'ô-xi', 'thải', 'phân', 'nước tiểu', 'các-bô-níc'],
            minMatches: 3,
            sampleDetail: 'Động vật phải ăn sinh vật khác, uống nước, hít ô-xi và thải khí các-bô-níc, phân, nước tiểu.',
          },
        ],
      },
      {
        prompt:
          'Là học sinh yêu thiên nhiên, em hãy thiết lập 2 hành động cụ thể để góp phần giữ gìn môi trường sống luôn trong lành cho các loài động, thực vật xung quanh trường học.',
        modelAnswer:
          'Hành động 1: Thường xuyên cùng các bạn tưới nước, nhổ cỏ, chăm sóc bồn hoa và cây xanh trong sân trường. Hành động 2: Không bẻ cành, hái hoa, không săn bắt chim hay phá tổ chim, đồng thời vứt rác đúng nơi quy định để giữ sân trường sạch đẹp.',
        criteria: [
          {
            label: 'Nêu hành động chăm sóc, tưới cây, bảo vệ bồn hoa cây xanh',
            keywords: ['chăm sóc', 'tưới nước', 'cây xanh', 'bồn hoa', 'trồng cây'],
            minMatches: 2,
            sampleDetail: 'Tưới nước, nhổ cỏ và chăm sóc cây xanh, bồn hoa ở trường.',
          },
          {
            label: 'Nêu hành động không bẻ cành/săn bắt động vật và giữ gìn vệ sinh không xả rác',
            keywords: ['không bẻ cành', 'không vứt rác', 'rác', 'chim', 'động vật', 'tuyên truyền'],
            minMatches: 1,
            sampleDetail: 'Không bẻ cành bứt lá, không phá tổ chim và bỏ rác đúng nơi quy định.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // BÀI 19: ĐẶC ĐIỂM CHUNG CỦA NẤM
  // =========================================================================
  {
    lessonNumber: 19,
    topicId: 'kh_sgk_cd4',
    lessonId: 'kh_sgk_b19',
    fillStationName: 'Khám phá vương quốc nấm',
    fillPrompt: 'Điền từ hoặc bộ phận thích hợp vào chỗ trống để hoàn thành kiến thức khoa học:',
    fillBlanks: [
      {
        sentence: 'Các bộ phận chính cấu tạo nên một cây nấm mũ điển hình trong tự nhiên bao gồm có: ___.',
        displayAnswer: 'mũ nấm, thân nấm và chân nấm',
        acceptedAnswers: [
          'mũ nấm, thân nấm và chân nấm',
          'mũ nấm, thân nấm, chân nấm',
          'mũ nấm thân nấm chân nấm',
        ],
      },
      {
        sentence:
          'Nấm là loài sinh vật phân bố rất rộng rãi, chúng phát triển và sinh sôi nảy nở cực nhanh tại những ___ (như gỗ mục, đất mùn ẩm).',
        displayAnswer: 'nơi ẩm ướt',
        acceptedAnswers: ['nơi ẩm ướt', 'chỗ ẩm ướt', 'môi trường ẩm ướt', 'nơi ẩm thấp'],
      },
    ],
    matching: {
      stationName: 'Kết nối hình dạng',
      instruction: 'Nối tên loại nấm ở Cột A với đặc điểm hình dạng tương ứng ở Cột B:',
      leftColumnTitle: 'Cột A — Loại nấm',
      rightColumnTitle: 'Cột B — Đặc điểm hình dạng',
      pairs: [
        ['Nấm rơm, nấm hương, nấm thông', 'Thuộc loại nấm mũ có cấu tạo gồm mũ nấm, thân nấm và chân nấm rõ rệt.'],
        ['Nấm tai mèo (mộc nhĩ)', 'Có dạng hình giống tai người màu nâu thẫm, thường mọc hoang dại trên gỗ mục.'],
        ['Nấm kim châm', 'Có hình dạng sợi mảnh nhỏ dài màu trắng mọc thành từng cụm dày xít.'],
        ['Nấm mốc', 'Dạng tơ mảnh mịn có màu sắc biến đổi, mọc trên đồ ăn ôi thiu hỏng.'],
      ],
      rightOrder: ['p2', 'p4', 'p1', 'p3'],
    },
    tfStationName: 'Bản lĩnh nhà sinh học nhí',
    tfGroups: [
      {
        groupTitle: 'Đặc điểm hình thái cấu tạo nấm',
        statements: [
          {
            text: 'Nấm vô cùng đa dạng về hình dạng, màu sắc, kích thước và môi trường sống tự nhiên.',
            isTrue: true,
            explanation: 'Nấm có nhiều hình dạng (hình mũ, hình tai, hình sợi, dạng tơ), màu sắc và kích thước khác nhau.',
          },
          {
            text: 'Nấm có khả năng tự quang hợp chế tạo chất hữu cơ xanh tương tự như một cây lúa nhỏ.',
            isTrue: false,
            explanation: 'Nấm không có chất diệp lục nên không thể tự quang hợp như thực vật.',
          },
          {
            text: 'Cấu trúc bộ phận của một nấm mũ cơ bản gồm có mũ nấm nằm trên cùng, thân nấm ở giữa và chân nấm ở đáy.',
            isTrue: true,
            explanation: 'Một cây nấm mũ điển hình gồm 3 bộ phận chính: mũ nấm, thân nấm và chân nấm.',
          },
          {
            text: 'Nấm có thể có kích thước từ siêu nhỏ (nấm mốc, nấm men mắt thường khó thấy) đến to lớn rõ rệt.',
            isTrue: true,
            explanation: 'Kích thước nấm rất đa dạng, từ nấm men hiển vi đến nấm rơm, nấm hương, nấm linh chi.',
          },
        ],
      },
      {
        groupTitle: 'Môi trường sinh sống phát triển của nấm',
        statements: [
          {
            text: 'Nấm thường sinh sôi nảy nở mạnh mẽ nhất tại những nơi tối tăm, ẩm ướt, rơm rạ, gỗ mục phong phú.',
            isTrue: true,
            explanation: 'Nơi ẩm ướt và giàu chất hữu cơ là điều kiện thuận lợi nhất cho nấm phát triển.',
          },
          {
            text: 'Bánh mì, hoa quả để lâu ngày ở nhiệt độ cao ẩm ướt tuyệt đối không bao giờ bị nấm mốc xâm hại hỏng.',
            isTrue: false,
            explanation: 'Bánh mì, hoa quả để nơi nóng ẩm lâu ngày rất dễ bị nấm mốc mọc và làm hỏng.',
          },
          {
            text: 'Nấm tai mèo thường chọn bám thân gỗ mục ẩm ven bờ suối ẩm mát để phát triển dồi dào.',
            isTrue: true,
            explanation: 'Mộc nhĩ (nấm tai mèo) thường mọc trên thân cây gỗ mục ẩm.',
          },
          {
            text: 'Quan sát hình vẽ tranh ảnh giúp học sinh phân biệt được các loại nấm khác nhau trong tự nhiên hằng ngày.',
            isTrue: true,
            explanation: 'Quan sát đặc điểm hình dạng, màu sắc giúp nhận diện các loại nấm quen thuộc.',
          },
        ],
      },
    ],
    mcqStationName: 'Thử tài phán đoán',
    mcqs: [
      {
        prompt: 'Một cây nấm mũ điển hình thường có cấu trúc bộ phận hoàn chỉnh bao gồm những gì từ trên xuống dưới?',
        options: [
          'Lá cây xanh mướt, rễ cây đâm sâu vào đất.',
          'Nhụy hoa, bông hoa sặc sỡ và trái ngọt ngào.',
          'Mũ nấm, thân nấm và chân nấm.',
          'Chỉ gồm có vệt mốc xanh mờ và rễ nấm dính cát bám.',
        ],
        correct: 'C',
        explanation: 'Cấu tạo nấm mũ từ trên xuống dưới gồm: mũ nấm, thân nấm và chân nấm.',
      },
      {
        prompt: 'Đâu là những môi trường sinh sống yêu thích nhất, giúp nấm phát triển dồi dào và nhanh chóng trong tự nhiên?',
        options: [
          'Đất ẩm, gỗ mục, rơm rạ hoai mục, thức ăn bảo quản kém ẩm ướt lâu ngày.',
          'Mặt cát khô ráo bốc hơi nóng gắt của sa mạc nhiệt đới.',
          'Đỉnh núi đá cao phủ băng tuyết giá lạnh buốt quanh năm.',
          'Đáy nước sâu thẳm ngoài đại dương bao la.',
        ],
        correct: 'A',
        explanation: 'Nấm thích sống ở nơi ẩm ướt, giàu chất hữu cơ như đất ẩm, rơm rạ mục, gỗ mục.',
      },
    ],
    essayStationName: 'Góc khoa học thực nghiệm',
    essays: [
      {
        prompt: 'Em hãy mô tả lại chi tiết cấu tạo các bộ phận cơ bản của một nấm mũ điển hình mà em đã được học.',
        modelAnswer:
          'Một cây nấm mũ điển hình (như nấm rơm, nấm hương) gồm 3 bộ phận chính từ trên xuống dưới: mũ nấm ở trên cùng xòe rộng như chiếc ô; thân nấm ở giữa hình trụ nâng đỡ mũ nấm; chân nấm ở dưới cùng bám vào đất ẩm hoặc gỗ mục để hút chất dinh dưỡng.',
        criteria: [
          {
            label: 'Kể đủ 3 bộ phận chính: mũ nấm, thân nấm, chân nấm',
            keywords: ['mũ nấm', 'thân nấm', 'chân nấm'],
            minMatches: 3,
            sampleDetail: 'Nấm mũ gồm 3 bộ phận: mũ nấm, thân nấm và chân nấm.',
          },
          {
            label: 'Mô tả vị trí hoặc chức năng của các bộ phận từ trên xuống dưới',
            keywords: ['trên cùng', 'ở giữa', 'đáy', 'nâng đỡ', 'bám', 'hút chất dinh dưỡng'],
            minMatches: 1,
            sampleDetail: 'Mũ nấm ở trên cùng, thân nấm ở giữa nâng đỡ, chân nấm ở đáy bám vào giá thể hút dinh dưỡng.',
          },
        ],
      },
      {
        prompt:
          'Tại sao nấm không được xếp vào nhóm thực vật mặc dù chúng cũng mọc lên từ đất ẩm hay thân cây gỗ mục?',
        modelAnswer:
          'Vì nấm không có chất diệp lục màu xanh như thực vật nên nấm không thể tự quang hợp để chế tạo chất dinh dưỡng từ ánh sáng mặt trời. Nấm phải hấp thụ trực tiếp chất hữu cơ có sẵn từ đất ẩm, gỗ mục hoặc xác sinh vật để sống.',
        criteria: [
          {
            label: 'Nêu nấm không có chất diệp lục và không thể tự quang hợp',
            keywords: ['diệp lục', 'không quang hợp', 'không có khả năng', 'quang hợp'],
            minMatches: 2,
            sampleDetail: 'Nấm không có chất diệp lục nên không thể tự quang hợp như thực vật.',
          },
          {
            label: 'Giải thích nấm lấy chất hữu cơ có sẵn từ môi trường (đất ẩm, gỗ mục)',
            keywords: ['dị dưỡng', 'hấp thụ', 'chất hữu cơ', 'đất ẩm', 'gỗ mục'],
            minMatches: 1,
            sampleDetail: 'Nấm sống dị dưỡng bằng cách hấp thụ chất hữu cơ có sẵn từ môi trường.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // BÀI 20: NẤM ĂN VÀ NẤM TRONG CHẾ BIẾN THỰC PHẨM
  // =========================================================================
  {
    lessonNumber: 20,
    topicId: 'kh_sgk_cd4',
    lessonId: 'kh_sgk_b20',
    fillStationName: 'Nhà ẩm thực thông thái',
    fillPrompt: 'Điền từ thích hợp vào chỗ trống để hoàn thiện mốc kiến thức:',
    fillBlanks: [
      {
        sentence:
          'Để bảo quản nấm ăn tươi sử dụng lâu dài, tránh thối hỏng, người ta thường ứng dụng phương pháp ___ hoặc cấp đông.',
        displayAnswer: 'sấy khô',
        acceptedAnswers: ['sấy khô', 'phơi khô', 'sấy khô, đông lạnh', 'làm khô'],
      },
      {
        sentence:
          'Loại nấm đơn bào siêu nhỏ có ứng dụng to lớn trong đời sống hằng ngày để chế biến, kích thích bột bánh mì phồng nở xốp khi nướng chính là ___.',
        displayAnswer: 'nấm men',
        acceptedAnswers: ['nấm men', 'men bánh mì'],
      },
    ],
    matching: {
      stationName: 'Kết nối lợi ích',
      instruction: 'Nối loại nấm ở Cột A sao cho đúng với ích lợi/tác hại ở Cột B:',
      leftColumnTitle: 'Cột A — Loại nấm',
      rightColumnTitle: 'Cột B — Ích lợi / Tác hại',
      pairs: [
        ['Nấm rơm, nấm sò, nấm kim châm', 'Là các loại nấm ăn giàu dinh dưỡng, chất xơ, vitamin quý giá tốt cho cơ thể.'],
        ['Nấm men bánh mì, rượu bia', 'Ứng dụng nấm sinh học lên men thực phẩm nở xốp phồng thơm ngon.'],
        ['Nấm mốc bám bánh mì để lâu', 'Nấm gây hỏng ôi thiu độc hại thực phẩm tiết chất độc nguy hiểm đường ruột.'],
        ['Nấm độc đỏ, nấm độc tán trắng', 'Chứa chất độc chết người tuyệt đối không được ăn nhầm.'],
      ],
      rightOrder: ['p3', 'p1', 'p4', 'p2'],
    },
    tfStationName: 'Thử thách tiêu dùng',
    tfGroups: [
      {
        groupTitle: 'Ích lợi của nấm ăn và nấm men',
        statements: [
          {
            text: 'Nấm rơm, nấm sò, mộc nhĩ là nguồn thực phẩm giàu đạm, vitamin, chất xơ có giá trị dinh dưỡng cao.',
            isTrue: true,
            explanation: 'Nấm ăn bổ sung chất đạm thực vật, chất xơ và nhiều vitamin tốt cho cơ thể.',
          },
          {
            text: 'Nấm men chỉ dùng để làm sạch phòng học sạch sẽ, không có tác dụng gì trong sản xuất bánh mì.',
            isTrue: false,
            explanation: 'Nấm men có vai trò rất quan trọng trong làm bánh mì, bánh bao và lên men thực phẩm.',
          },
          {
            text: 'Nấm men phân giải đường tạo bọt khí các-bô-níc làm bột bánh mì phồng nở xốp, nướng thơm ngon.',
            isTrue: true,
            explanation: 'Khí các-bô-níc sinh ra trong quá trình lên men của nấm men giúp khối bột nở xốp.',
          },
          {
            text: 'Bảo quản nấm ăn bằng phương pháp sấy khô, đông lạnh, đóng hộp giúp nấm giữ nguyên chất lượng lâu dài.',
            isTrue: true,
            explanation: 'Sấy khô, làm lạnh hoặc đóng hộp ngăn nấm mốc, vi khuẩn làm hỏng nấm ăn.',
          },
        ],
      },
      {
        groupTitle: 'Tác hại của nấm mốc và phòng tránh',
        statements: [
          {
            text: 'Nấm mốc bám thức ăn sinh ra các độc tố gây ngộ độc, phá hủy cơ quan gan thận, tiêu hóa.',
            isTrue: true,
            explanation: 'Thực phẩm nhiễm nấm mốc chứa độc tố nguy hiểm cho gan, thận và đường ruột.',
          },
          {
            text: 'Thức ăn bị nấm mốc nhẹ ta chỉ cần gạt bỏ phần mốc đi là có thể kho nấu lại ăn bình thường như mới.',
            isTrue: false,
            explanation: 'Sợi nấm mốc và độc tố đã ăn sâu vào bên trong thức ăn, cần bỏ toàn bộ không tiếc dùng lại.',
          },
          {
            text: 'Tuyệt đối không được ăn bất kỳ loại nấm lạ hoang dại hái ngoài rừng mọc sặc sỡ đốm trắng đốm đỏ.',
            isTrue: true,
            explanation: 'Nấm lạ mọc hoang rất dễ là nấm độc gây nguy hiểm đến tính mạng.',
          },
          {
            text: 'Khi bị ngộ độc do ăn phải nấm độc, người bệnh cần được sơ cứu gây nôn khẩn cấp và đưa ngay tới bệnh viện gần nhất.',
            isTrue: true,
            explanation: 'Gây nôn sớm (khi còn tỉnh) và đi cấp cứu ngay giúp cứu sống người bị ngộ độc nấm.',
          },
        ],
      },
    ],
    mcqStationName: 'Thám hiểm ẩm thực',
    mcqs: [
      {
        prompt: 'Nhóm nấm nào dưới đây hoàn toàn là những nấm có thể ăn được (nấm thực phẩm) dồi dào dưỡng chất bồi bổ cơ thể?',
        options: [
          'Nấm rơm, nấm hương, nấm sò, nấm kim châm, mộc nhĩ (nấm tai mèo).',
          'Nấm độc đỏ mọc hoang dại, nấm mốc đen hỏng quả cam thối.',
          'Nấm lim xanh hoang dại, nấm độc tán trắng đốm đỏ sặc sỡ.',
          'Chỉ gồm có nấm men làm bánh mì rỗng to.',
        ],
        correct: 'A',
        explanation: 'Nấm rơm, nấm hương, nấm sò, nấm kim châm và mộc nhĩ đều là các loại nấm ăn phổ biến, giàu dinh dưỡng.',
      },
      {
        prompt: 'Tại sao khi làm bánh mì có trộn nấm men, khối bột mì nhào nặn sau khi ủ ấm lại nở phồng to và mềm xốp rỗng sau khi nướng chín?',
        options: [
          'Vì bột mì tự phồng nở khi tiếp xúc với hơi ẩm không khí.',
          'Do khí các-bô-níc từ quá trình lên men sinh học của nấm men thoát ra làm bột phồng xốp.',
          'Do rễ nấm hút hết nước làm bột khô cứng dẻo lại.',
          'Do nước trong bột sôi bốc hơi bay ra ngoài thổi phồng bột.',
        ],
        correct: 'B',
        explanation: 'Nấm men lên men đường tạo ra nhiều bọt khí các-bô-níc giữ trong bột giúp bánh nở xốp.',
      },
    ],
    essayStationName: 'Góc nhìn thực nghiệm',
    essays: [
      {
        prompt: 'Em hãy giải thích vai trò kỳ diệu của loài nấm men đối với quy trình nhào ủ bột để sản xuất bánh mì thơm ngon xốp phồng hằng ngày.',
        modelAnswer:
          'Khi trộn nấm men vào bột mì có nước ấm và đường, nấm men hoạt động lên men phân giải đường và tạo ra nhiều bọt khí các-bô-níc. Các bọt khí bị giữ lại trong khối bột khiến bột nở phồng to, khi nướng chín tạo thành những lỗ khí nhỏ giúp bánh mì mềm xốp và thơm ngon.',
        criteria: [
          {
            label: 'Nêu nấm men lên men phân giải đường tạo khí các-bô-níc',
            keywords: ['lên men', 'đường', 'các-bô-níc', 'bọt khí'],
            minMatches: 2,
            sampleDetail: 'Nấm men lên men đường tạo ra nhiều bọt khí các-bô-níc trong khối bột.',
          },
          {
            label: 'Giải thích bọt khí làm khối bột nở phồng và bánh mì mềm xốp khi nướng',
            keywords: ['nở phồng', 'phồng', 'xốp', 'lỗ rỗng', 'mềm'],
            minMatches: 2,
            sampleDetail: 'Bọt khí làm bột nở phồng, khi nướng chín giúp bánh mì mềm xốp, thơm ngon.',
          },
        ],
      },
      {
        prompt: 'Hãy nêu ít nhất 3 biện pháp thiết thực, phổ biến nhất giúp bảo quản các loại nấm ăn tránh bị ẩm mốc hư hỏng trong gia đình em.',
        modelAnswer:
          'Ba biện pháp bảo quản nấm ăn phổ biến: 1) Sấy khô hoặc phơi khô để loại bỏ nước ẩm khiến nấm mốc không phát triển được; 2) Bảo quản lạnh hoặc cấp đông trong tủ lạnh để ức chế vi sinh vật; 3) Hút chân không, đóng gói kín hoặc đóng hộp ngăn tiếp xúc không khí ẩm.',
        criteria: [
          {
            label: 'Nêu phương pháp sấy khô / phơi khô và bảo quản lạnh / đông lạnh',
            keywords: ['sấy khô', 'phơi khô', 'đông lạnh', 'tủ lạnh', 'cấp đông'],
            minMatches: 2,
            sampleDetail: 'Sấy khô/phơi khô và bảo quản lạnh hoặc đông lạnh.',
          },
          {
            label: 'Nêu thêm phương pháp thứ ba (hút chân không, đóng gói kín, đóng hộp, muối chua...)',
            keywords: ['hút chân không', 'đóng hộp', 'đóng gói', 'kín', 'ướp muối'],
            minMatches: 1,
            sampleDetail: 'Hút chân không, đóng gói kín hoặc đóng hộp.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // BÀI 21: NẤM GÂY HỎNG THỰC PHẨM VÀ NẤM ĐỘC
  // =========================================================================
  {
    lessonNumber: 21,
    topicId: 'kh_sgk_cd4',
    lessonId: 'kh_sgk_b21',
    fillStationName: 'Hiệp sĩ thực phẩm',
    fillPrompt: 'Điền từ thích hợp vào chỗ trống để hoàn thành kiến thức khoa học:',
    fillBlanks: [
      {
        sentence: 'Nấm mốc phát triển mạnh nhất ở điều kiện nhiệt độ cao và ___ làm thối hỏng nhanh thực phẩm.',
        displayAnswer: 'độ ẩm cao',
        acceptedAnswers: ['độ ẩm cao', 'ẩm ướt', 'không khí ẩm ướt', 'nơi ẩm ướt'],
      },
      {
        sentence:
          'Khi phát hiện người bị ngộ độc nấm độc, chúng ta cần nhanh chóng sơ cứu bằng cách gây nôn và đưa ngay người bệnh đến ___ gần nhất.',
        displayAnswer: 'bệnh viện',
        acceptedAnswers: ['bệnh viện', 'cơ sở y tế', 'trạm y tế'],
      },
    ],
    matching: {
      stationName: 'Phân loại thông thái',
      instruction: 'Nối hiện tượng/sự vật ở Cột A sao cho tương ứng với mô tả ở Cột B:',
      leftColumnTitle: 'Cột A — Hiện tượng / Nấm độc',
      rightColumnTitle: 'Cột B — Đặc điểm nhận biết',
      pairs: [
        ['Bánh mì bị mốc', 'Bề mặt xuất hiện các vệt tơ mốc màu xanh, đen hoặc xám bám đầy.'],
        ['Nấm độc đỏ', 'Dạng hình tán, mũ màu đỏ sặc sỡ có các đốm trắng nổi bật.'],
        ['Quả cam bị mốc', 'Bề mặt xuất hiện vệt mốc màu trắng xám rồi chuyển sang đen thẫm làm quả thối nhũn.'],
        ['Nấm độc tán trắng', 'Có màu trắng, dạng hình tán, chứa độc tố cực mạnh gây chết người.'],
      ],
      rightOrder: ['p4', 'p1', 'p3', 'p2'],
    },
    tfStationName: 'Thử thách tiêu dùng',
    tfGroups: [
      {
        groupTitle: 'Tác hại và nguyên nhân gây hỏng thực phẩm của nấm mốc',
        statements: [
          {
            text: 'Thực phẩm bị mốc nhẹ chỉ cần kho nấu lại hoặc gạt bỏ phần mốc đi là có thể ăn bình thường.',
            isTrue: false,
            explanation: 'Thực phẩm đã mốc chứa độc tố ngấm sâu bên trong, tuyệt đối không ăn lại.',
          },
          {
            text: 'Nấm mốc tiết ra các độc tố nguy hiểm phá hủy cơ quan nội tạng gan, thận của con người.',
            isTrue: true,
            explanation: 'Độc tố vi nấm gây ngộ độc cấp tính và phá hủy gan, thận rất nguy hiểm.',
          },
          {
            text: 'Bảo quản thực phẩm khô ráo và giữ lạnh trong tủ lạnh giúp hạn chế tối đa nấm mốc sinh sôi.',
            isTrue: true,
            explanation: 'Giữ khô ráo và nhiệt độ thấp làm nấm mốc khó phát triển.',
          },
          {
            text: 'Đun nấu chín kỹ giúp thực phẩm bị mốc hoàn toàn trở nên an toàn 100% không còn độc tố.',
            isTrue: false,
            explanation: 'Nhiều độc tố của nấm mốc rất bền nhiệt, không bị phá hủy hoàn toàn khi đun nấu thông thường.',
          },
        ],
      },
      {
        groupTitle: 'Nhận diện và phòng ngừa ngộ độc nấm độc',
        statements: [
          {
            text: 'Các loại nấm độc trong tự nhiên thường có hình dáng và màu sắc rất sặc sỡ, nổi bật.',
            isTrue: true,
            explanation: 'Nhiều loài nấm độc có màu sắc rực rỡ (như nấm độc đỏ), nhưng cũng có loài màu trắng như nấm độc tán trắng.',
          },
          {
            text: 'Ta có thể tự tin ăn thử bất kỳ loại nấm dại nào mọc hoang trong rừng nếu thấy chúng thơm phức.',
            isTrue: false,
            explanation: 'Tuyệt đối không hái và ăn thử nấm lạ mọc hoang dại vì rất dễ trúng độc.',
          },
          {
            text: 'Nấm độc tán trắng có màu trắng tinh khiết, dạng hình tán, chứa chất độc cực kỳ nguy hiểm.',
            isTrue: true,
            explanation: 'Nấm độc tán trắng dù có màu trắng đơn giản nhưng chứa độc tố cực mạnh có thể gây tử vong.',
          },
          {
            text: 'Sơ cứu gây nôn kịp thời cho người bị ngộ độc nấm giúp tống bớt chất độc ra khỏi cơ thể trước khi đi viện.',
            isTrue: true,
            explanation: 'Khi người bệnh còn tỉnh táo, gây nôn kịp thời rồi đưa ngay tới bệnh viện giúp giảm lượng độc tố hấp thụ.',
          },
        ],
      },
    ],
    mcqStationName: 'Thám hiểm thực tế',
    mcqs: [
      {
        prompt: 'Hai yếu tố môi trường tự nhiên nào là nguyên nhân chính kích thích nấm mốc phát triển nhanh chóng làm hỏng thực phẩm hằng ngày?',
        options: [
          'Nhiệt độ thấp và môi trường khô ráo râm mát.',
          'Ánh sáng mạnh chiếu trực tiếp và độ ẩm thấp.',
          'Nhiệt độ cao và độ ẩm cao ẩm ướt.',
          'Môi trường chân không rỗng không có không khí.',
        ],
        correct: 'C',
        explanation: 'Nhiệt độ ấm/cao cùng độ ẩm cao là điều kiện lý tưởng để nấm mốc sinh sôi nhanh.',
      },
      {
        prompt: 'Loài nấm độc nào có đặc điểm nhận dạng nổi bật là mũ nấm màu đỏ sặc sỡ có các đốm trắng đính kèm trên tán nấm?',
        options: ['Nấm độc tán trắng.', 'Nấm rơm ẩm.', 'Nấm độc đỏ.', 'Nấm đùi gà.'],
        correct: 'C',
        explanation: 'Nấm độc đỏ có mũ màu đỏ tươi nổi bật với nhiều đốm trắng trên bề mặt.',
      },
    ],
    essayStationName: 'Góc tư duy khoa học',
    essays: [
      {
        prompt:
          'Hãy phân tích tác hại của nấm mốc đối với thực phẩm và sức khỏe con người nếu chúng ta vô tình ăn phải thực phẩm nhiễm mốc.',
        modelAnswer:
          'Đối với thực phẩm: nấm mốc làm biến đổi màu sắc, mùi vị, giảm chất dinh dưỡng và gây thối hỏng, ôi thiu. Đối với sức khỏe: nấm mốc tiết ra độc tố vi nấm nguy hiểm; nếu ăn phải sẽ gây đau bụng, nôn mửa, tiêu chảy, ngộ độc cấp tính và lâu dài có thể phá hủy gan, thận, thậm chí gây ung thư gan.',
        criteria: [
          {
            label: 'Nêu tác hại đối với thực phẩm (biến đổi màu mùi, ôi thiu, thối hỏng)',
            keywords: ['màu sắc', 'mùi vị', 'ôi thiu', 'thối hỏng', 'hỏng'],
            minMatches: 2,
            sampleDetail: 'Làm thực phẩm đổi màu, đổi mùi, mất dinh dưỡng và thối hỏng.',
          },
          {
            label: 'Nêu tác hại đối với sức khỏe con người (ngộ độc, đau bụng, hại gan thận)',
            keywords: ['độc tố', 'ngộ độc', 'đau bụng', 'nôn', 'gan', 'thận', 'ung thư'],
            minMatches: 2,
            sampleDetail: 'Tiết độc tố gây ngộ độc, đau bụng, nôn mửa và tổn hại gan, thận.',
          },
        ],
      },
      {
        prompt:
          'Khi phát hiện một người thân có biểu hiện đau bụng, nôn mửa dữ dội sau khi ăn phải một loại nấm lạ mọc hoang dã, em sẽ làm gì để cứu giúp họ?',
        modelAnswer:
          'Bước 1: Báo ngay cho người lớn và gọi cấp cứu; nếu người bệnh còn tỉnh táo thì hỗ trợ sơ cứu gây nôn để tống bớt nấm độc ra ngoài. Bước 2: Khẩn trương đưa người bệnh đến cơ sở y tế, bệnh viện gần nhất. Bước 3: Mang theo mẫu nấm lạ còn thừa để bác sĩ xác định đúng loại độc tố và điều trị kịp thời.',
        criteria: [
          {
            label: 'Gọi người lớn / cấp cứu và sơ cứu gây nôn khi người bệnh còn tỉnh',
            keywords: ['gây nôn', 'sơ cứu', 'người lớn', 'cấp cứu'],
            minMatches: 2,
            sampleDetail: 'Báo người lớn, hỗ trợ sơ cứu gây nôn (nếu còn tỉnh) và gọi cấp cứu.',
          },
          {
            label: 'Đưa ngay đến bệnh viện và giữ lại mẫu nấm lạ cho bác sĩ',
            keywords: ['bệnh viện', 'cơ sở y tế', 'mẫu nấm', 'bác sĩ'],
            minMatches: 2,
            sampleDetail: 'Đưa ngay tới bệnh viện gần nhất và giữ lại mẫu nấm để bác sĩ xác định độc tố.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // BÀI 22: ÔN TẬP CHỦ ĐỀ NẤM
  // =========================================================================
  {
    lessonNumber: 22,
    topicId: 'kh_sgk_cd4',
    lessonId: 'kh_sgk_b22',
    fillStationName: 'Hành trình tri thức',
    fillPrompt: 'Điền từ thích hợp vào chỗ trống để củng cố hệ thống kiến thức:',
    fillBlanks: [
      {
        sentence:
          'Nấm rất đa dạng về hình dạng, màu sắc, kích thước và nơi sống; chúng phát triển nhanh ở những nơi có độ ẩm cao và ___.',
        displayAnswer: 'ẩm ướt',
        acceptedAnswers: ['ẩm ướt', 'giàu chất hữu cơ', 'nhiệt độ ấm', 'nhiều chất hữu cơ'],
      },
      {
        sentence:
          'Loại nấm đơn bào siêu nhỏ có ứng dụng to lớn trong chế biến thực phẩm làm phồng nở các loại bột như bánh mì, bánh bao chính là ___.',
        displayAnswer: 'nấm men',
        acceptedAnswers: ['nấm men'],
      },
    ],
    matching: {
      stationName: 'Kết nối vương quốc nấm',
      instruction: 'Nối đặc trưng của nấm ở Cột A sao cho đúng với đặc điểm ở Cột B:',
      leftColumnTitle: 'Cột A — Nội dung về nấm',
      rightColumnTitle: 'Cột B — Đặc điểm tương ứng',
      pairs: [
        ['Cấu tạo của một cây nấm mũ', 'Cấu tạo hoàn chỉnh gồm có: mũ nấm, thân nấm và chân nấm.'],
        ['Ích lợi nổi bật của nấm', 'Làm thức ăn dồi dào dinh dưỡng, làm thuốc quý, lên men bánh mì rượu bia.'],
        ['Tác hại của nấm mốc', 'Gây thối hỏng đồ ăn để lâu ngày, giải phóng độc tố gây hại gan thận.'],
        ['Phòng tránh ngộ độc nấm', 'Tuyệt đối không hái, không ăn nấm lạ mọc hoang dại trong tự nhiên.'],
      ],
      rightOrder: ['p3', 'p4', 'p1', 'p2'],
    },
    tfStationName: 'Bản lĩnh nhà nấm học',
    tfGroups: [
      {
        groupTitle: 'Ôn tập đặc điểm hình thái và nơi sống của nấm',
        statements: [
          {
            text: 'Tất cả các loài nấm đều có cấu tạo khổng lồ, mắt thường có thể nhìn rõ từ xa.',
            isTrue: false,
            explanation: 'Nhiều loại nấm có kích thước rất nhỏ như nấm men, sợi nấm mốc phải dùng kính hiển vi mới thấy rõ.',
          },
          {
            text: 'Nấm không phải là thực vật vì chúng hoàn toàn không có chất diệp lục tự quang hợp.',
            isTrue: true,
            explanation: 'Nấm không có diệp lục và không quang hợp nên không thuộc nhóm thực vật.',
          },
          {
            text: 'Nấm rơm và nấm sò là hai loại nấm lành tính, ăn được và rất giàu dinh dưỡng.',
            isTrue: true,
            explanation: 'Nấm rơm, nấm sò là nấm thực phẩm phổ biến giàu đạm, vitamin và chất xơ.',
          },
          {
            text: 'Đất ẩm, gỗ mục và rơm rạ hoai mục là môi trường sinh sống lý tưởng của nấm.',
            isTrue: true,
            explanation: 'Nấm phát triển mạnh tại các nơi ẩm ướt, giàu chất hữu cơ mục nát.',
          },
        ],
      },
      {
        groupTitle: 'Ôn tập vai trò và tác hại của nấm',
        statements: [
          {
            text: 'Nấm men giúp phân giải chất đường tạo khí các-bô-níc làm bánh mì mềm xốp hơn.',
            isTrue: true,
            explanation: 'Khí các-bô-níc do nấm men tạo ra giúp khối bột bánh mì nở xốp.',
          },
          {
            text: 'Đồ ăn bị nấm mốc nhẹ ta chỉ cần vứt bỏ phần bị mốc ngoài vỏ là ăn được an toàn.',
            isTrue: false,
            explanation: 'Độc tố nấm mốc đã lan sâu bên trong thực phẩm nên không được ăn phần còn lại.',
          },
          {
            text: 'Nấm độc dã ngoại chứa độc tố mạnh, khi ăn nhầm có nguy cơ tử vong rất cao.',
            isTrue: true,
            explanation: 'Nấm độc hoang dại rất nguy hiểm, có thể gây tử vong nếu ăn nhầm.',
          },
          {
            text: 'Đọc kĩ nhãn mác hạn sử dụng là cách bảo vệ an toàn khi mua nấm tươi đóng gói ở siêu thị.',
            isTrue: true,
            explanation: 'Kiểm tra nguồn gốc, bao bì và hạn sử dụng giúp chọn mua nấm ăn an toàn.',
          },
        ],
      },
    ],
    mcqStationName: 'Thử tài phán đoán',
    mcqs: [
      {
        prompt: 'Cấu trúc đầy đủ từ trên xuống dưới của một cây nấm mũ điển hình trong tự nhiên bao gồm những bộ phận nào?',
        options: [
          'Rễ nấm, lá nấm, hoa nấm.',
          'Mũ nấm, thân nấm và chân nấm.',
          'Quả nấm, hạt nấm, tua nấm.',
          'Sợi mốc nấm và hạt bào tử.',
        ],
        correct: 'B',
        explanation: 'Nấm mũ điển hình có 3 bộ phận: mũ nấm, thân nấm và chân nấm.',
      },
      {
        prompt: 'Nhóm nấm nào dưới đây hoàn toàn là những nấm ăn được (nấm thực phẩm) dồi dào dưỡng chất tốt cho sức khỏe hằng ngày?',
        options: [
          'Nấm độc đỏ, nấm độc tán trắng hoang dã.',
          'Nấm mốc đen hỏng quả cam, nấm hương rừng.',
          'Nấm sò, nấm hương, nấm rơm, mộc nhĩ (nấm tai mèo).',
          'Nấm men bánh mì, nấm mốc bánh mì xanh đen.',
        ],
        correct: 'C',
        explanation: 'Nấm sò, nấm hương, nấm rơm và mộc nhĩ đều là các loại nấm ăn an toàn, bổ dưỡng.',
      },
    ],
    essayStationName: 'Góc khoa học thực nghiệm',
    essays: [
      {
        prompt:
          'Em hãy tóm tắt ngắn gọn các đặc điểm chung của nấm về hình dạng, kích thước, cấu tạo cơ bản và môi trường sống ưa thích.',
        modelAnswer:
          'Nấm rất đa dạng về hình dạng và kích thước (từ nấm men, nấm mốc siêu nhỏ đến nấm mũ, nấm hình tai, hình sợi). Một cây nấm mũ điển hình gồm mũ nấm, thân nấm và chân nấm. Nấm ưa sống ở nơi ẩm ướt, giàu chất hữu cơ như đất mùn, rơm rạ ẩm, gỗ mục.',
        criteria: [
          {
            label: 'Nêu sự đa dạng hình dạng, kích thước và cấu tạo nấm mũ (mũ, thân, chân nấm)',
            keywords: ['đa dạng', 'mũ nấm', 'thân nấm', 'chân nấm'],
            minMatches: 3,
            sampleDetail: 'Đa dạng hình dạng, kích thước; nấm mũ gồm mũ nấm, thân nấm và chân nấm.',
          },
          {
            label: 'Nêu môi trường sống ưa thích (ẩm ướt, đất mùn, gỗ mục, rơm rạ)',
            keywords: ['ẩm ướt', 'đất', 'gỗ mục', 'rơm rạ', 'hữu cơ'],
            minMatches: 2,
            sampleDetail: 'Nấm sống nơi ẩm ướt, giàu chất hữu cơ như đất ẩm, gỗ mục, rơm rạ.',
          },
        ],
      },
      {
        prompt:
          'Hãy liệt kê các nhánh liên hệ thực tế về nấm xung quanh ta (chia thành nhóm nấm có lợi và nhóm nấm có hại).',
        modelAnswer:
          'Nhánh 1 — Nấm có lợi: nấm ăn (nấm rơm, nấm hương, nấm kim châm, mộc nhĩ), nấm men làm bánh mì và nấm dược liệu (nấm linh chi). Nhánh 2 — Nấm có hại: nấm mốc gây hỏng thức ăn (bánh mì, hoa quả) tiết độc tố hại gan thận và nấm độc (nấm độc đỏ, nấm độc tán trắng) gây ngộ độc nguy hiểm.',
        criteria: [
          {
            label: 'Nêu nhóm nấm có lợi (nấm ăn, nấm men, nấm làm thuốc)',
            keywords: ['có lợi', 'nấm ăn', 'nấm men', 'nấm rơm', 'nấm hương', 'thuốc'],
            minMatches: 2,
            sampleDetail: 'Nấm có lợi: nấm ăn (nấm rơm, nấm hương, mộc nhĩ), nấm men làm bánh, nấm dược liệu.',
          },
          {
            label: 'Nêu nhóm nấm có hại (nấm mốc hỏng đồ ăn, nấm độc gây ngộ độc)',
            keywords: ['có hại', 'nấm mốc', 'nấm độc', 'hỏng', 'ngộ độc'],
            minMatches: 2,
            sampleDetail: 'Nấm có hại: nấm mốc làm hỏng thực phẩm và nấm độc đỏ, nấm độc tán trắng gây ngộ độc.',
          },
        ],
      },
    ],
  },
];

export const KHOA_HOC_PHIEU_CD34_QUESTIONS: Question[] = CD34_SPECS.flatMap(
  buildScienceWorksheetLesson,
);
