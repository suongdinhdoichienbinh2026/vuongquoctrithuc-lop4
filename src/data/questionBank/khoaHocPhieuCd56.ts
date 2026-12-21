import { Question } from '../../types/curriculum';
import { buildScienceWorksheetLesson } from './khoaHocPhieuHelpers';

/**
 * Phiếu bài tập Khoa học 4 (Kết nối tri thức với cuộc sống)
 * Chủ đề 5: Con người và sức khoẻ (Bài 23 – Bài 28)
 * Chủ đề 6: Sinh vật và môi trường (Bài 29 – Bài 31)
 */
export const KHOA_HOC_PHIEU_CD56_QUESTIONS: Question[] = [
  // =========================================================================
  // BÀI 23: VAI TRÒ CỦA CHẤT DINH DƯỠNG ĐỐI VỚI CƠ THỂ
  // =========================================================================
  ...buildScienceWorksheetLesson({
    lessonNumber: 23,
    topicId: 'kh_sgk_cd5',
    lessonId: 'kh_sgk_b23',
    fillStationName: 'Nguồn năng lượng diệu kỳ',
    fillPrompt: 'Điền từ hoặc cụm từ thích hợp vào chỗ trống (___) về vai trò các nhóm chất dinh dưỡng.',
    fillBlanks: [
      {
        sentence:
          'Nhóm ___ (như gạo, khoai, sắn, bánh mì) có vai trò chính là cung cấp năng lượng trực tiếp cho mọi hoạt động sống hằng ngày.',
        displayAnswer: 'chất bột đường',
        acceptedAnswers: ['chất bột đường', 'nhóm chất bột đường', 'bột đường'],
      },
      {
        sentence:
          'Nhóm ___ (như thịt, cá, trứng, sữa) đóng vai trò xây dựng tế bào, giúp cơ thể phát triển lớn lên khỏe mạnh.',
        displayAnswer: 'chất đạm',
        acceptedAnswers: ['chất đạm', 'nhóm chất đạm', 'đạm', 'protein'],
      },
    ],
    matching: {
      stationName: 'Kết nối dưỡng chất',
      instruction: 'Ghép nhóm chất dinh dưỡng ở Cột A với vai trò tương ứng đối với cơ thể ở Cột B.',
      leftColumnTitle: 'Nhóm chất dinh dưỡng',
      rightColumnTitle: 'Vai trò đối với cơ thể',
      pairs: [
        [
          'Chất béo',
          'Dự trữ năng lượng cho cơ thể và giúp hấp thụ các vi-ta-min A, D, E, K quý báu',
        ],
        [
          'Chất đạm',
          'Xây dựng cơ thể, giúp cơ thể phát triển và lớn lên khỏe mạnh cân đối',
        ],
        [
          'Vi-ta-min và chất khoáng',
          'Tăng cường sức đề kháng, giúp cơ thể chống lại bệnh tật và tiêu hóa tốt',
        ],
        [
          'Chất xơ và nước',
          'Phòng tránh táo bón, hòa tan chất dinh dưỡng và đào thải tốt chất cặn bã',
        ],
      ],
      rightOrder: ['p2', 'p1', 'p4', 'p3'],
    },
    tfStationName: 'Bản lĩnh nhà dinh dưỡng',
    tfGroups: [
      {
        groupTitle: 'Vai trò của bốn nhóm chất dinh dưỡng',
        statements: [
          {
            text: 'Chất bột đường là chất duy nhất cơ thể cần, các nhóm chất đạm, béo khác không có vai trò gì.',
            isTrue: false,
            explanation: 'Cơ thể cần đầy đủ cả 4 nhóm chất dinh dưỡng (chất bột đường, chất đạm, chất béo, vi-ta-min và chất khoáng) vì mỗi nhóm có vai trò riêng không thể thay thế.',
          },
          {
            text: 'Chất béo cung cấp năng lượng dự trữ dồi dào và giúp cơ thể hòa tan, hấp thụ một số vi-ta-min.',
            isTrue: true,
            explanation: 'Chất béo dự trữ năng lượng và giúp cơ thể hấp thụ các vi-ta-min tan trong dầu như A, D, E, K.',
          },
          {
            text: 'Vi-ta-min và chất khoáng giúp tăng cường sức đề kháng, bảo vệ cơ thể chống lại mầm bệnh xâm nhập.',
            isTrue: true,
            explanation: 'Vi-ta-min và chất khoáng tuy cần lượng nhỏ nhưng rất quan trọng cho hệ miễn dịch và hoạt động sống.',
          },
          {
            text: 'Cơ thể học sinh nếu thiếu chất đạm kéo dài sẽ chậm lớn, gầy gò và kém phát triển thể chất.',
            isTrue: true,
            explanation: 'Chất đạm có vai trò xây dựng và đổi mới cơ thể; thiếu đạm làm trẻ chậm lớn, còi cọc.',
          },
        ],
      },
      {
        groupTitle: 'Nước và chất xơ trong thực phẩm',
        statements: [
          {
            text: 'Chất xơ chứa hàm lượng chất béo bôi trơn trực tiếp rất cao có lợi cho cơ bắp phát triển.',
            isTrue: false,
            explanation: 'Chất xơ có nhiều trong rau xanh, hoa quả và ngũ cốc nguyên hạt; chất xơ không chứa chất béo mà giúp kích thích tiêu hóa và phòng táo bón.',
          },
          {
            text: 'Nước chiếm phần lớn trọng lượng cơ thể, giúp điều hòa thân nhiệt thông qua mồ hôi và bài tiết.',
            isTrue: true,
            explanation: 'Nước hòa tan chất dinh dưỡng, giúp tiêu hóa, bài tiết chất thải và điều hòa nhiệt độ cơ thể.',
          },
          {
            text: 'Ăn nhiều rau xanh và hoa quả chín giúp ngăn ngừa táo bón rất hiệu quả nhờ lượng chất xơ dồi dào.',
            isTrue: true,
            explanation: 'Chất xơ giúp tăng nhu động ruột, làm mềm phân và phòng tránh táo bón hiệu quả.',
          },
          {
            text: 'Uống nước ngọt có ga hằng ngày có thể thay thế hoàn toàn nước lọc tinh khiết có lợi cho sức khỏe.',
            isTrue: false,
            explanation: 'Nước ngọt có ga chứa nhiều đường và chất phụ gia, không thể thay thế nước lọc và uống nhiều dễ gây sâu răng, béo phì.',
          },
        ],
      },
    ],
    mcqStationName: 'Thám hiểm thực đơn',
    mcqs: [
      {
        prompt: 'Chất đạm (protein) có vai trò quan trọng hàng đầu nào đối với cơ thể của học sinh lớp 4?',
        options: [
          'Cung cấp năng lượng trực tiếp duy nhất cho não bộ hoạt động.',
          'Giúp xây dựng tế bào, làm cơ thể phát triển khỏe mạnh, lớn lên và phục hồi tổn thương cơ bắp.',
          'Chỉ giúp hòa tan các loại vi-ta-min tan trong dầu.',
          'Chỉ có tác dụng tạo hương vị thơm ngon cho bữa cơm.',
        ],
        correct: 'B',
        explanation: 'Chất đạm đóng vai trò xây dựng cơ thể, tạo tế bào mới giúp học sinh lớp 4 lớn lên và phát triển khỏe mạnh.',
      },
      {
        prompt: 'Nhóm thực phẩm nào dưới đây chứa hàm lượng vi-ta-min và chất khoáng vô cùng dồi dào, phong phú nhất?',
        options: [
          'Đường kính trắng, kẹo mút, nước ngọt có ga.',
          'Quả cam, rau bắp cải, bông cải xanh, quả dâu tây chín đỏ.',
          'Mỡ lợn rán, dầu ăn tinh luyện, bơ thực vật.',
          'Bánh quy bơ, khoai tây chiên giòn đóng gói.',
        ],
        correct: 'B',
        explanation: 'Rau xanh và quả chín tươi là nguồn cung cấp vi-ta-min, chất khoáng và chất xơ dồi dào nhất.',
      },
    ],
    essayStationName: 'Góc nhìn sinh học',
    essays: [
      {
        prompt: 'Tại sao hằng ngày chúng mình cần ăn nhiều rau xanh và quả chín dù chúng không chứa nhiều đạm hay chất béo?',
        modelAnswer:
          'Rau xanh và quả chín cung cấp dồi dào vi-ta-min, chất khoáng, nước và đặc biệt là chất xơ. Vi-ta-min và chất khoáng giúp tăng cường sức đề kháng, phòng chống bệnh tật; chất xơ giúp hệ tiêu hóa hoạt động tốt và ngăn ngừa táo bón; còn nước giúp hòa tan chất dinh dưỡng và đào thải chất cặn bã.',
        criteria: [
          {
            label: 'Nêu rau xanh, quả chín giàu vi-ta-min, chất khoáng và chất xơ',
            keywords: ['vi-ta-min', 'vitamin', 'chất khoáng', 'khoáng', 'chất xơ'],
            minMatches: 2,
            sampleDetail: 'Rau xanh và quả chín giàu vi-ta-min, chất khoáng và chất xơ.',
          },
          {
            label: 'Nêu vai trò tăng sức đề kháng, chống bệnh tật',
            keywords: ['sức đề kháng', 'đề kháng', 'bệnh tật', 'khỏe mạnh'],
            minMatches: 1,
            sampleDetail: 'Vi-ta-min và chất khoáng giúp tăng cường sức đề kháng, phòng bệnh.',
          },
          {
            label: 'Nêu vai trò của chất xơ giúp tiêu hóa tốt, phòng táo bón',
            keywords: ['tiêu hóa', 'táo bón', 'ruột', 'cặn bã'],
            minMatches: 1,
            sampleDetail: 'Chất xơ giúp hệ tiêu hóa hoạt động tốt, phòng tránh táo bón.',
          },
        ],
      },
      {
        prompt: 'Phân tích điểm khác biệt lớn về vai trò đối với cơ thể giữa nhóm chất bột đường và nhóm chất béo.',
        modelAnswer:
          'Nhóm chất bột đường (gạo, khoai, sắn, ngô...) là nguồn cung cấp năng lượng chính, trực tiếp và nhanh chóng cho mọi hoạt động sống hằng ngày. Trong khi đó, nhóm chất béo (dầu thực vật, mỡ động vật...) có vai trò dự trữ năng lượng lâu dài và giúp cơ thể hòa tan, hấp thụ các vi-ta-min tan trong dầu như A, D, E, K.',
        criteria: [
          {
            label: 'Nêu vai trò của chất bột đường là cung cấp năng lượng trực tiếp hằng ngày',
            keywords: ['bột đường', 'năng lượng', 'hoạt động', 'trực tiếp'],
            minMatches: 2,
            sampleDetail: 'Chất bột đường cung cấp năng lượng chính cho mọi hoạt động hằng ngày.',
          },
          {
            label: 'Nêu vai trò của chất béo là dự trữ năng lượng',
            keywords: ['chất béo', 'dự trữ', 'năng lượng'],
            minMatches: 2,
            sampleDetail: 'Chất béo giúp dự trữ năng lượng lâu dài cho cơ thể.',
          },
          {
            label: 'Nêu chất béo giúp hấp thụ các vi-ta-min A, D, E, K',
            keywords: ['hấp thụ', 'vi-ta-min', 'vitamin', 'tan trong dầu'],
            minMatches: 2,
            sampleDetail: 'Chất béo giúp cơ thể hòa tan và hấp thụ các vi-ta-min A, D, E, K.',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // BÀI 24: CHẾ ĐỘ ĂN UỐNG CÂN BẰNG
  // =========================================================================
  ...buildScienceWorksheetLesson({
    lessonNumber: 24,
    topicId: 'kh_sgk_cd5',
    lessonId: 'kh_sgk_b24',
    fillStationName: 'Bảng điều hướng Tháp',
    fillPrompt: 'Điền từ hoặc cụm từ thích hợp vào chỗ trống (___) về chế độ ăn uống cân bằng và Tháp dinh dưỡng.',
    fillBlanks: [
      {
        sentence:
          '___ là mô hình trực quan giúp chúng ta lựa chọn chính xác khối lượng thực phẩm của từng nhóm chất dinh dưỡng cho cơ thể mỗi ngày.',
        displayAnswer: 'Tháp dinh dưỡng',
        acceptedAnswers: ['Tháp dinh dưỡng', 'tháp dinh dưỡng'],
      },
      {
        sentence:
          'Để bảo vệ tim mạch và tránh gây gánh nặng cho gan thận hằng ngày, chúng ta cần chủ động ăn hạn chế hai gia vị là ___.',
        displayAnswer: 'muối và đường',
        acceptedAnswers: ['muối và đường', 'đường và muối', 'muối, đường', 'đường, muối'],
      },
    ],
    matching: {
      stationName: 'Thiết lập tầng tháp',
      instruction: 'Ghép từng tầng của Tháp dinh dưỡng hoặc nhu cầu nước ở Cột A với khuyến nghị phù hợp ở Cột B.',
      leftColumnTitle: 'Tầng tháp / Nhu cầu',
      rightColumnTitle: 'Khuyến nghị mỗi ngày',
      pairs: [
        [
          'Tầng đáy Tháp dinh dưỡng',
          'Nhóm lương thực (gạo, ngô, khoai củ): cần ăn đủ từ 150–250g hằng ngày',
        ],
        [
          'Tầng sát đỉnh Tháp dinh dưỡng',
          'Dầu mỡ, chất béo động thực vật: cần ăn ít, dưới 15g hằng ngày',
        ],
        [
          'Tầng đỉnh Tháp dinh dưỡng',
          'Muối ăn tinh luyện: cần ăn hạn chế dưới 4g mỗi ngày',
        ],
        [
          'Lượng nước uống lọc hằng ngày',
          'Bổ sung đầy đủ cho hoạt động cơ thể từ 1 300 ml đến 1 500 ml mỗi ngày',
        ],
      ],
      rightOrder: ['p2', 'p1', 'p4', 'p3'],
    },
    tfStationName: 'Bản lĩnh bàn ăn',
    tfGroups: [
      {
        groupTitle: 'Cấu trúc phân bố các nhóm thực phẩm trên Tháp dinh dưỡng',
        statements: [
          {
            text: 'Nhóm ngũ cốc và khoai củ nằm ở đáy tháp, là nhóm thực phẩm cung cấp tinh bột cần ăn đủ dồi dào.',
            isTrue: true,
            explanation: 'Ngũ cốc và khoai củ là nguồn năng lượng chính nên nằm ở tầng rộng gần đáy Tháp dinh dưỡng.',
          },
          {
            text: 'Muối ăn tinh và đường kính trắng nằm ở phần rộng nhất của tháp để khuyến khích học sinh ăn nhiều.',
            isTrue: false,
            explanation: 'Muối và đường nằm ở đỉnh hẹp nhất của Tháp dinh dưỡng, cần ăn hạn chế để bảo vệ sức khỏe.',
          },
          {
            text: 'Nhóm rau xanh lá và quả chín nằm ở tầng ăn đủ, cần được bổ sung nhiều chất xơ và vi-ta-min hằng ngày.',
            isTrue: true,
            explanation: 'Rau xanh và quả chín thuộc nhóm cần ăn đủ hằng ngày để cung cấp vi-ta-min, chất khoáng và chất xơ.',
          },
          {
            text: 'Chất béo, mỡ và dầu thực vật nằm ở tầng gần sát đỉnh tháp, chỉ nên tiêu thụ ở mức ăn ít.',
            isTrue: true,
            explanation: 'Dầu mỡ và chất béo cần ăn có mức độ, tránh ăn quá nhiều gây thừa cân, béo phì.',
          },
        ],
      },
      {
        groupTitle: 'Thói quen ăn uống cân bằng, lành mạnh',
        statements: [
          {
            text: 'Bữa ăn cân bằng là sự phối hợp đa dạng, đầy đủ bốn nhóm chất theo tỷ lệ hợp lý của Tháp dinh dưỡng.',
            isTrue: true,
            explanation: 'Phối hợp đa dạng đủ 4 nhóm chất giúp cơ thể phát triển toàn diện và khỏe mạnh.',
          },
          {
            text: 'Một bạn nhỏ rất thích đùi gà rán nên chỉ cần ăn gà rán liên tục cả tuần mà không cần ăn rau xanh.',
            isTrue: false,
            explanation: 'Ăn đơn điệu một món chiên rán sẽ thừa chất béo nhưng thiếu chất xơ, vi-ta-min và gây hại sức khỏe.',
          },
          {
            text: 'Học sinh tiểu học cần chú ý uống đầy đủ từ 1 300 ml đến 1 500 ml nước mỗi ngày để cơ thể khỏe mạnh.',
            isTrue: true,
            explanation: 'Uống đủ nước hằng ngày giúp trao đổi chất, tiêu hóa và điều hòa thân nhiệt tốt.',
          },
          {
            text: 'Chủ động ăn bớt lượng muối tinh luyện hằng ngày giúp bảo vệ an toàn tim mạch và phòng tăng huyết áp.',
            isTrue: true,
            explanation: 'Ăn quá mặn có hại cho tim mạch và thận, nên giảm muối theo khuyến nghị dưới 4g/ngày.',
          },
        ],
      },
    ],
    mcqStationName: 'Thử tài tiêu dùng',
    mcqs: [
      {
        prompt: 'Nhóm thực phẩm, gia vị nào nằm ở vị trí cao nhất trên đỉnh của Tháp dinh dưỡng và cần tiêu thụ hạn chế nhất hằng ngày?',
        options: [
          'Rau lá xanh đậm và trái cây chín tươi.',
          'Muối ăn tinh luyện và đường kính trắng, đồ ngọt.',
          'Gạo, ngô, khoai, sắn và các loại ngũ cốc.',
          'Thịt nạc, cá biển, trứng gà và đậu phụ.',
        ],
        correct: 'B',
        explanation: 'Đỉnh Tháp dinh dưỡng là muối và đường — nhóm cần ăn hạn chế nhất mỗi ngày.',
      },
      {
        prompt: 'Tại sao hằng ngày chúng ta cần thực hiện nghiêm túc chế độ ăn uống cân bằng, lành mạnh theo hướng dẫn của Tháp dinh dưỡng?',
        options: [
          'Để chỉ cần ăn đúng một loại thực phẩm đắt tiền duy nhất.',
          'Để không cần uống nước lọc và không cần tập thể dục.',
          'Giúp cơ thể luôn được cung cấp đầy đủ, cân đối các nhóm dưỡng chất và năng lượng cần thiết, phòng tránh bệnh tật.',
          'Để tăng cân thật nhanh trong thời gian ngắn nhất.',
        ],
        correct: 'C',
        explanation: 'Chế độ ăn uống cân bằng đảm bảo đủ 4 nhóm chất theo tỷ lệ hợp lý, giúp cơ thể lớn khỏe và phòng bệnh.',
      },
    ],
    essayStationName: 'Góc nhìn thực tế',
    essays: [
      {
        prompt: 'Thế nào là một chế độ ăn uống cân bằng, lành mạnh đối với học sinh lớp 4?',
        modelAnswer:
          'Chế độ ăn uống cân bằng, lành mạnh là ăn phối hợp đa dạng nhiều loại thức ăn, đủ bốn nhóm chất dinh dưỡng theo tỷ lệ hợp lý của Tháp dinh dưỡng: ăn đủ lương thực, nhiều rau xanh và quả chín; ăn vừa phải thịt, cá, trứng, sữa; ăn ít dầu mỡ; hạn chế muối và đường; uống đủ 1,3 đến 1,5 lít nước mỗi ngày và kết hợp vận động thể lực.',
        criteria: [
          {
            label: 'Nêu ăn đa dạng, đủ 4 nhóm chất dinh dưỡng theo Tháp dinh dưỡng',
            keywords: ['đa dạng', 'bốn nhóm', '4 nhóm', 'tháp dinh dưỡng', 'cân đối'],
            minMatches: 2,
            sampleDetail: 'Phối hợp đa dạng đủ bốn nhóm chất theo Tháp dinh dưỡng.',
          },
          {
            label: 'Nêu ăn nhiều rau quả, hạn chế muối, đường và dầu mỡ',
            keywords: ['rau xanh', 'quả chín', 'hạn chế', 'muối', 'đường', 'dầu mỡ'],
            minMatches: 2,
            sampleDetail: 'Ăn nhiều rau xanh, quả chín; hạn chế đường, muối và chất béo.',
          },
          {
            label: 'Nêu uống đủ nước hằng ngày (1,3 – 1,5 lít)',
            keywords: ['uống đủ nước', 'nước', '1,3', '1,5', '1300', '1500'],
            minMatches: 1,
            sampleDetail: 'Uống đủ từ 1,3 đến 1,5 lít nước mỗi ngày.',
          },
        ],
      },
      {
        prompt: 'Tại sao không nên ăn liên tục một món ăn yêu thích duy nhất dù rất đắt đỏ, bổ dưỡng (ví dụ như đùi gà rán)?',
        modelAnswer:
          'Vì không có một loại thực phẩm riêng lẻ nào chứa đầy đủ tất cả các chất dinh dưỡng cơ thể cần. Nếu chỉ ăn mãi một món yêu thích như đùi gà rán sẽ bị thừa chất béo, năng lượng gây thừa cân béo phì, đồng thời thiếu hụt nghiêm trọng chất xơ, vi-ta-min và chất khoáng dẫn đến táo bón, suy giảm sức đề kháng.',
        criteria: [
          {
            label: 'Giải thích không có một thực phẩm nào chứa đủ mọi chất dinh dưỡng',
            keywords: ['không có', 'đầy đủ', 'tất cả', 'dinh dưỡng', 'riêng lẻ'],
            minMatches: 2,
            sampleDetail: 'Không có một loại thức ăn nào chứa đủ tất cả các chất dinh dưỡng.',
          },
          {
            label: 'Chỉ ra hậu quả vừa thừa một số chất vừa thiếu các chất khác',
            keywords: ['thừa', 'thiếu', 'béo phì', 'táo bón', 'mất cân bằng'],
            minMatches: 2,
            sampleDetail: 'Gây thừa dầu mỡ, béo phì nhưng lại thiếu chất xơ và vi-ta-min.',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // BÀI 25: MỘT SỐ BỆNH LIÊN QUAN ĐẾN DINH DƯỠNG
  // =========================================================================
  ...buildScienceWorksheetLesson({
    lessonNumber: 25,
    topicId: 'kh_sgk_cd5',
    lessonId: 'kh_sgk_b25',
    fillStationName: 'Chẩn đoán y khoa',
    fillPrompt: 'Điền từ hoặc cụm từ thích hợp vào chỗ trống (___) về các bệnh liên quan đến dinh dưỡng.',
    fillBlanks: [
      {
        sentence:
          'Bệnh thiếu máu dinh dưỡng ở học sinh thường xảy ra do chế độ ăn uống hằng ngày bị thiếu hụt nghiêm trọng vi chất ___.',
        displayAnswer: 'chất sắt',
        acceptedAnswers: ['chất sắt', 'sắt', 'vi chất sắt'],
      },
      {
        sentence:
          'Việc nạp quá nhiều năng lượng từ bột đường, chất béo vượt nhu cầu kết hợp với ít vận động cơ thể sẽ dẫn đến bệnh ___.',
        displayAnswer: 'thừa cân béo phì',
        acceptedAnswers: ['thừa cân béo phì', 'béo phì', 'thừa cân, béo phì', 'thừa cân'],
      },
    ],
    matching: {
      stationName: 'Nhận biết mầm bệnh',
      instruction: 'Ghép tên bệnh dinh dưỡng hoặc biện pháp chăm sóc ở Cột A với biểu hiện, nguyên nhân tương ứng ở Cột B.',
      leftColumnTitle: 'Bệnh lý / Biện pháp',
      rightColumnTitle: 'Biểu hiện & Cách phòng tránh',
      pairs: [
        [
          'Bệnh thừa cân béo phì',
          'Thừa năng lượng, tích tụ nhiều mỡ dưới cánh tay, bụng, cằm do lười vận động tập luyện',
        ],
        [
          'Bệnh suy dinh dưỡng thấp còi',
          'Thiếu đạm và năng lượng nuôi cơ thể, chiều cao và cân nặng thấp hơn chuẩn độ tuổi',
        ],
        [
          'Bệnh thiếu máu thiếu sắt',
          'Thiếu sắt cấu tạo hồng cầu, da dẻ xanh xao, hay mệt mỏi ngủ gật, khó tập trung học tập',
        ],
        [
          'Chăm sóc phòng bệnh dinh dưỡng',
          'Tích cực vận động thể thao tối thiểu 60 phút mỗi ngày và theo dõi cân nặng, chiều cao định kỳ',
        ],
      ],
      rightOrder: ['p2', 'p1', 'p4', 'p3'],
    },
    tfStationName: 'Bản lĩnh hiệp sĩ y học',
    tfGroups: [
      {
        groupTitle: 'Nguyên nhân gây ra các bệnh liên quan đến dinh dưỡng',
        statements: [
          {
            text: 'Suy dinh dưỡng thấp còi xảy ra chủ yếu chỉ do cơ thể lười ăn các loại rau quả chứa chất xơ.',
            isTrue: false,
            explanation: 'Suy dinh dưỡng thấp còi xảy ra chủ yếu do cơ thể thiếu hụt chất đạm, năng lượng và các vi chất dinh dưỡng kéo dài.',
          },
          {
            text: 'Bệnh béo phì chỉ mang tính chất bẩm sinh do di truyền, không liên quan gì đến thói quen ăn đồ chiên rán.',
            isTrue: false,
            explanation: 'Nguyên nhân phổ biến của béo phì là ăn quá nhiều chất béo, đồ ngọt, thức ăn nhanh kết hợp lối sống ít vận động.',
          },
          {
            text: 'Thiếu hụt chất sắt trong khẩu phần ăn hằng ngày là tác nhân trực tiếp gây ra bệnh thiếu máu thiếu sắt.',
            isTrue: true,
            explanation: 'Sắt cần thiết để tạo hồng cầu; thiếu sắt kéo dài làm cơ thể không sản xuất đủ hồng cầu gây thiếu máu.',
          },
          {
            text: 'Cơ thể nhiễm giun sán hoặc mắc các bệnh đường tiêu hóa kéo dài cũng dễ dẫn đến suy dinh dưỡng thấp còi.',
            isTrue: true,
            explanation: 'Bệnh tiêu hóa và nhiễm giun sán làm giảm hấp thụ chất dinh dưỡng, dễ gây suy dinh dưỡng ở trẻ em.',
          },
        ],
      },
      {
        groupTitle: 'Biểu hiện bệnh lý và giải pháp ngăn ngừa',
        statements: [
          {
            text: 'Da dẻ nhợt nhạt, móng tay nhạt màu, hay chóng mặt xây xẩm là dấu hiệu cảnh báo bệnh thiếu máu.',
            isTrue: true,
            explanation: 'Người thiếu máu thường xanh xao, lòng bàn tay và móng tay nhợt nhạt, dễ mệt mỏi và chóng mặt.',
          },
          {
            text: 'Học sinh bị béo phì cần lập tức nhịn ăn hoàn toàn cơm hằng ngày để ép cân giảm mỡ nhanh nhất.',
            isTrue: false,
            explanation: 'Trẻ đang tuổi lớn không được nhịn ăn cực đoan vì sẽ thiếu năng lượng và hại sức khỏe; cần ăn cân đối và tăng vận động.',
          },
          {
            text: 'Thường xuyên đo đạc kiểm tra cân nặng và chiều cao định kỳ giúp phát hiện sớm các bệnh dinh dưỡng.',
            isTrue: true,
            explanation: 'Theo dõi chiều cao, cân nặng định kỳ giúp điều chỉnh chế độ ăn và vận động kịp thời.',
          },
          {
            text: 'Khuyến khích tham gia hoạt động chạy nhảy, thể dục tối thiểu 60 phút mỗi ngày giúp phòng chống béo phì hiệu quả.',
            isTrue: true,
            explanation: 'Vận động ít nhất 60 phút/ngày giúp tiêu hao năng lượng dư thừa và phát triển chiều cao.',
          },
        ],
      },
    ],
    mcqStationName: 'Thử tài phán đoán',
    mcqs: [
      {
        prompt: 'Nguyên nhân chủ yếu dẫn đến tình trạng thừa cân, béo phì ở lứa tuổi học sinh là gì?',
        options: [
          'Uống đủ nước lọc ấm và ăn nhiều rau xanh luộc mỗi ngày.',
          'Thường xuyên chạy bộ, bơi lội và chơi thể thao ngoài trời.',
          'Thường xuyên nạp quá nhiều đồ ăn nhanh, chiên rán nhiều dầu mỡ, uống nhiều nước ngọt và lười hoạt động thể lực.',
          'Ngủ đúng giờ và ăn sáng đầy đủ dinh dưỡng trước khi đi học.',
        ],
        correct: 'C',
        explanation: 'Ăn thừa năng lượng từ đồ chiên rán, đồ ngọt kết hợp ít vận động là nguyên nhân chính gây thừa cân, béo phì.',
      },
      {
        prompt: 'Để phòng tránh và cải thiện bệnh thiếu máu thiếu sắt hiệu quả, nên bổ sung nhóm thực phẩm giàu sắt nào sau đây?',
        options: [
          'Gan động vật, các loại thịt đỏ (bò, lợn), lòng đỏ trứng gà, rau cải bó xôi xanh đậm.',
          'Kẹo dẻo, nước ngọt có ga, bánh snack khoai tây chiên.',
          'Nước đá lạnh, đường kính trắng và bơ thực vật.',
          'Mì ăn liền khô và nước tăng lực đóng lon.',
        ],
        correct: 'A',
        explanation: 'Thịt đỏ, gan, lòng đỏ trứng và rau xanh đậm chứa nhiều sắt dễ hấp thụ, giúp phòng chống thiếu máu.',
      },
    ],
    essayStationName: 'Bác sĩ nhí tư duy',
    essays: [
      {
        prompt: 'Phân tích nguyên nhân cốt lõi dẫn đến bệnh thừa cân, béo phì và đề xuất 3 hành động cụ thể để phòng tránh.',
        modelAnswer:
          'Nguyên nhân chính gây béo phì là ăn quá nhiều chất bột đường, chất béo, đồ chiên rán và nước ngọt nhưng lại ít vận động thể lực. Ba hành động phòng tránh: (1) Ăn uống cân bằng, giảm đồ ăn nhanh, dầu mỡ, đồ ngọt và ăn nhiều rau xanh, quả chín; (2) Vận động thể dục thể thao tối thiểu 60 phút mỗi ngày như chạy bộ, bơi lội, nhảy dây; (3) Theo dõi chiều cao, cân nặng định kỳ để điều chỉnh kịp thời.',
        criteria: [
          {
            label: 'Nêu nguyên nhân ăn thừa năng lượng (béo, ngọt) và ít vận động',
            keywords: ['thừa năng lượng', 'đồ ngọt', 'chiên rán', 'dầu mỡ', 'ít vận động', 'lười vận động'],
            minMatches: 2,
            sampleDetail: 'Nạp quá nhiều chất béo, đồ ngọt, thức ăn nhanh và lười vận động.',
          },
          {
            label: 'Đề xuất điều chỉnh chế độ ăn uống lành mạnh (giảm mỡ ngọt, tăng rau quả)',
            keywords: ['hạn chế', 'rau xanh', 'quả chín', 'ăn uống hợp lý', 'cân bằng'],
            minMatches: 2,
            sampleDetail: 'Hạn chế đồ ăn nhanh, nước ngọt và ăn nhiều rau xanh, quả chín.',
          },
          {
            label: 'Đề xuất tăng cường vận động thể thao (60 phút/ngày) và theo dõi sức khỏe',
            keywords: ['vận động', 'thể thao', 'thể dục', '60 phút', 'cân nặng', 'chiều cao'],
            minMatches: 2,
            sampleDetail: 'Tập thể dục tối thiểu 60 phút mỗi ngày và theo dõi chiều cao, cân nặng.',
          },
        ],
      },
      {
        prompt: 'Tại sao thiếu chất sắt dẫn đến bệnh thiếu máu? Nêu các dấu hiệu nhận biết một người bị thiếu máu thiếu sắt.',
        modelAnswer:
          'Chất sắt là thành phần quan trọng giúp cơ thể tạo nên hồng cầu vận chuyển ô-xi. Khi thiếu sắt, cơ thể không sản xuất đủ hồng cầu dẫn đến thiếu máu. Dấu hiệu nhận biết: da dẻ xanh xao, niêm mạc và lòng bàn tay nhợt nhạt, hay mệt mỏi, uể oải, chóng mặt, buồn ngủ và kém tập trung trong học tập.',
        criteria: [
          {
            label: 'Giải thích sắt cần để tạo hồng cầu (vận chuyển ô-xi)',
            keywords: ['sắt', 'hồng cầu', 'ô-xi', 'máu'],
            minMatches: 2,
            sampleDetail: 'Chất sắt cấu tạo nên hồng cầu; thiếu sắt không tạo đủ hồng cầu gây thiếu máu.',
          },
          {
            label: 'Nêu đúng các dấu hiệu nhận biết (da xanh xao, mệt mỏi, chóng mặt, kém tập trung)',
            keywords: ['xanh xao', 'nhợt nhạt', 'mệt mỏi', 'chóng mặt', 'tập trung', 'ngủ gật'],
            minMatches: 2,
            sampleDetail: 'Da xanh xao, nhợt nhạt, mệt mỏi, hay chóng mặt và kém tập trung học tập.',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // BÀI 26: THỰC PHẨM AN TOÀN
  // =========================================================================
  ...buildScienceWorksheetLesson({
    lessonNumber: 26,
    topicId: 'kh_sgk_cd5',
    lessonId: 'kh_sgk_b26',
    fillStationName: 'Nhà tiêu dùng thông thái',
    fillPrompt: 'Điền từ hoặc cụm từ thích hợp vào chỗ trống (___) về thực phẩm an toàn.',
    fillBlanks: [
      {
        sentence:
          'Khi chọn thực phẩm đóng gói sẵn, chúng ta cần quan sát kĩ bao bì để bảo đảm có tem nhãn ghi rõ hạn sử dụng và ___ của sản phẩm.',
        displayAnswer: 'nguồn gốc xuất xứ',
        acceptedAnswers: ['nguồn gốc xuất xứ', 'xuất xứ', 'nguồn gốc'],
      },
      {
        sentence:
          'Việc ăn phải các thực phẩm ôi thiu, thối hỏng hoặc chứa tàn dư thuốc trừ sâu độc hại vượt mức cho phép sẽ dẫn đến tai nạn nguy hiểm gọi là ___.',
        displayAnswer: 'ngộ độc thực phẩm',
        acceptedAnswers: ['ngộ độc thực phẩm', 'ngộ độc'],
      },
    ],
    matching: {
      stationName: 'Hành trình sạch đẹp',
      instruction: 'Ghép mỗi khâu bảo đảm an toàn thực phẩm hoặc hậu quả ở Cột A với mô tả phù hợp ở Cột B.',
      leftColumnTitle: 'Khâu / Vấn đề',
      rightColumnTitle: 'Đặc điểm tương ứng',
      pairs: [
        [
          'Nuôi trồng thực phẩm an toàn',
          'Sử dụng phân bón hữu cơ sinh học, tưới nước sạch, không lạm dụng hóa chất độc hại',
        ],
        [
          'Chế biến thực phẩm an toàn',
          'Rửa sạch dưới vòi nước chảy, dùng thớt riêng cho đồ sống và đồ chín, nấu chín kỹ',
        ],
        [
          'Hậu quả của thực phẩm bẩn',
          'Đau bụng, nôn mửa, tiêu chảy, ngộ độc cấp tính và tổn hại gan thận lâu dài',
        ],
        [
          'Bảo quản thực phẩm an toàn',
          'Bảo quản lạnh trong tủ lạnh, sấy khô hoặc đóng gói hút chân không kín',
        ],
      ],
      rightOrder: ['p2', 'p1', 'p4', 'p3'],
    },
    tfStationName: 'Bản lĩnh thám tử thực phẩm',
    tfGroups: [
      {
        groupTitle: 'Dấu hiệu nhận biết thực phẩm an toàn',
        statements: [
          {
            text: 'Thực phẩm có màu sắc quá lòe loẹt khác thường chứng tỏ chứa phẩm màu cực tốt cho sức khỏe.',
            isTrue: false,
            explanation: 'Thực phẩm có màu sắc lòe loẹt bất thường thường bị tẩm phẩm màu hóa học độc hại, không an toàn.',
          },
          {
            text: 'Sản phẩm tươi đóng khay ở siêu thị có bao bì sạch sẽ, còn hạn sử dụng và dán nhãn nhà sản xuất rõ ràng là đáng tin cậy.',
            isTrue: true,
            explanation: 'Thực phẩm có nguồn gốc xuất xứ rõ ràng, bao bì nguyên vẹn và còn hạn sử dụng đảm bảo an toàn.',
          },
          {
            text: 'Ta có thể mua và ăn vô tư các loại đồ nướng vỉa hè bám đầy bụi cát vì nướng lửa đã diệt sạch mọi chất độc.',
            isTrue: false,
            explanation: 'Đồ ăn vỉa hè không che đậy dễ nhiễm bụi bẩn, vi khuẩn và hóa chất, dầu chiên đi chiên lại gây hại sức khỏe.',
          },
          {
            text: 'Các loại rau củ dập nát, thối rữa một phần đã có vi khuẩn và nấm mốc tấn công sâu vào bên trong.',
            isTrue: true,
            explanation: 'Rau củ dập nát, thối hỏng dễ sinh độc tố và vi sinh vật gây hại, không nên sử dụng.',
          },
        ],
      },
      {
        groupTitle: 'Quy tắc chế biến ăn chín uống sôi vệ sinh',
        statements: [
          {
            text: 'Rửa tay sạch bằng xà phòng trước khi chế biến món ăn là thói quen quan trọng ngăn mầm bệnh truyền nhiễm.',
            isTrue: true,
            explanation: 'Rửa tay bằng xà phòng loại bỏ vi khuẩn trên tay trước khi chạm vào thực phẩm.',
          },
          {
            text: 'Dùng chung một chiếc dao, thớt vừa cắt thịt sống xong lại cắt giò lụa chín ăn liền rất nhanh gọn và an toàn.',
            isTrue: false,
            explanation: 'Dùng chung dao thớt cho đồ sống và đồ chín gây nhiễm chéo vi khuẩn nguy hiểm.',
          },
          {
            text: 'Thức ăn dư thừa muốn giữ lại cần được che đậy cẩn thận và bảo quản lạnh trong tủ lạnh kịp thời.',
            isTrue: true,
            explanation: 'Đậy kín và bảo quản lạnh giúp hạn chế vi khuẩn, nấm mốc làm ôi thiu thức ăn.',
          },
          {
            text: 'Nước giếng khoan bị ô nhiễm hóa chất chỉ cần đun sôi sùng sục là loại bỏ hoàn toàn các kim loại nặng độc hại.',
            isTrue: false,
            explanation: 'Đun sôi chỉ tiêu diệt vi khuẩn, không loại bỏ được kim loại nặng hay hóa chất độc hại hòa tan trong nước.',
          },
        ],
      },
    ],
    mcqStationName: 'Thử tài phán đoán',
    mcqs: [
      {
        prompt: 'Dấu hiệu quan trọng nào thể hiện miếng thịt lợn tươi ngon, an toàn vệ sinh?',
        options: [
          'Thịt có màu tím tái, nhớt dính tay và có mùi hôi lạ.',
          'Thịt có màu hồng tươi tự nhiên, thớ thịt đàn hồi tốt khi ấn tay vào, không có chất dịch lạ bám dính.',
          'Thịt bị ruồi nhặng bu đậu dày đặc, chảy nhiều nước đục.',
          'Thịt đã ngả màu xanh xám và mềm nhũn khi chạm vào.',
        ],
        correct: 'B',
        explanation: 'Thịt tươi an toàn có màu sắc tự nhiên, săn chắc, đàn hồi tốt và không có mùi ôi thiu hay dịch nhớt.',
      },
      {
        prompt: 'Tại sao chúng ta cần chú trọng lựa chọn và sử dụng thực phẩm sạch, an toàn hằng ngày?',
        options: [
          'Chỉ để món ăn có màu sắc sặc sỡ hơn bình thường.',
          'Để không cần rửa thực phẩm trước khi nấu.',
          'Giúp bảo vệ sức khỏe cơ thể, phòng tránh ngộ độc thực phẩm cấp tính và ngăn tích tụ độc tố gây hại nội tạng.',
          'Để tiết kiệm hoàn toàn thời gian nấu chín thức ăn.',
        ],
        correct: 'C',
        explanation: 'Thực phẩm an toàn giúp cung cấp dưỡng chất sạch, phòng ngộ độc cấp tính và các bệnh nguy hiểm lâu dài.',
      },
    ],
    essayStationName: 'Trải nghiệm gia đình',
    essays: [
      {
        prompt: 'Thế nào là thực phẩm an toàn? Tại sao tuyệt đối không nên mua đồ ăn vặt bán rong không rõ nguồn gốc ở cổng trường?',
        modelAnswer:
          'Thực phẩm an toàn là thực phẩm được nuôi trồng, thu hoạch, chế biến và bảo quản hợp vệ sinh, có nguồn gốc rõ ràng, còn hạn sử dụng, không ôi thiu hay nhiễm hóa chất độc hại. Không nên mua đồ ăn vặt bán rong cổng trường vì thường không rõ nguồn gốc, không được che đậy nên bám bụi và ruồi nhặng, dễ chứa phẩm màu độc hại hoặc dầu chiên đi chiên lại gây ngộ độc thực phẩm.',
        criteria: [
          {
            label: 'Nêu đúng khái niệm thực phẩm an toàn (rõ nguồn gốc, hợp vệ sinh, không ôi thiu/hóa chất)',
            keywords: ['nguồn gốc', 'vệ sinh', 'ôi thiu', 'hóa chất', 'hạn sử dụng'],
            minMatches: 2,
            sampleDetail: 'Nuôi trồng, chế biến, bảo quản hợp vệ sinh; rõ nguồn gốc; không ôi thiu hay nhiễm độc.',
          },
          {
            label: 'Giải thích nguy cơ của đồ ăn vặt cổng trường (bụi bẩn, không rõ nguồn gốc, phẩm màu, ngộ độc)',
            keywords: ['không rõ nguồn gốc', 'bụi', 'ruồi', 'phẩm màu', 'ngộ độc', 'dầu mỡ'],
            minMatches: 2,
            sampleDetail: 'Đồ bán rong không rõ nguồn gốc, bám bụi bẩn, dễ dùng phẩm màu độc hại gây ngộ độc.',
          },
        ],
      },
      {
        prompt: 'Hãy tóm tắt quy trình 3 bước xử lí thực phẩm (chọn mua – sơ chế – chế biến & bảo quản) tại gia đình để bảo đảm an toàn vệ sinh.',
        modelAnswer:
          'Bước 1 (Chọn mua và sơ chế): Chọn thực phẩm tươi ngon, rõ nguồn gốc, còn hạn sử dụng; nhặt bỏ phần hỏng và rửa sạch dưới vòi nước chảy. Bước 2 (Chế biến vệ sinh): Rửa tay bằng xà phòng trước khi nấu; dùng dao, thớt riêng cho đồ sống và đồ chín. Bước 3 (Đun nấu và bảo quản): Nấu chín hoàn toàn, ăn chín uống sôi; thức ăn chưa dùng phải đậy kín, để nguội rồi bảo quản trong tủ lạnh.',
        criteria: [
          {
            label: 'Bước 1: Chọn mua thực phẩm tươi sạch, rõ nguồn gốc và rửa sạch',
            keywords: ['chọn mua', 'tươi', 'nguồn gốc', 'rửa sạch', 'nước chảy'],
            minMatches: 2,
            sampleDetail: 'Chọn thực phẩm tươi ngon, rõ nguồn gốc và rửa sạch dưới vòi nước chảy.',
          },
          {
            label: 'Bước 2: Rửa tay bằng xà phòng, dùng dao thớt riêng cho đồ sống và chín',
            keywords: ['rửa tay', 'xà phòng', 'dao', 'thớt riêng', 'sống', 'chín'],
            minMatches: 2,
            sampleDetail: 'Rửa tay xà phòng, dùng dao thớt riêng cho thực phẩm sống và chín.',
          },
          {
            label: 'Bước 3: Ăn chín uống sôi, che đậy kín và bảo quản lạnh hợp lý',
            keywords: ['nấu chín', 'ăn chín', 'đậy kín', 'tủ lạnh', 'bảo quản'],
            minMatches: 2,
            sampleDetail: 'Đun nấu chín kỹ, che đậy kín và bảo quản thức ăn thừa trong tủ lạnh.',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // BÀI 27: PHÒNG TRÁNH ĐUỐI NƯỚC
  // =========================================================================
  ...buildScienceWorksheetLesson({
    lessonNumber: 27,
    topicId: 'kh_sgk_cd5',
    lessonId: 'kh_sgk_b27',
    fillStationName: 'Hành động an toàn',
    fillPrompt: 'Điền từ hoặc cụm từ thích hợp vào chỗ trống (___) về kỹ năng phòng tránh đuối nước.',
    fillBlanks: [
      {
        sentence:
          'Chúng mình chỉ nên đi bơi hoặc tập bơi tại các bể bơi an toàn, sạch sẽ dưới sự giám sát chặt chẽ của nhân viên cứu hộ và ___.',
        displayAnswer: 'người lớn',
        acceptedAnswers: ['người lớn', 'người lớn giám sát', 'phụ huynh', 'bố mẹ', 'thầy cô'],
      },
      {
        sentence:
          'Khi tham gia di chuyển giao thông trên sông nước bằng xuồng, đò nhỏ, tất cả mọi người đều bắt buộc phải mặc ___ đúng quy định.',
        displayAnswer: 'áo phao',
        acceptedAnswers: ['áo phao', 'áo phao cứu sinh'],
      },
    ],
    matching: {
      stationName: 'Bản lĩnh cứu hộ',
      instruction: 'Ghép mỗi tình huống ở Cột A với hành động hoặc đánh giá an toàn tương ứng ở Cột B.',
      leftColumnTitle: 'Tình huống',
      rightColumnTitle: 'Hành động / Đánh giá an toàn',
      pairs: [
        [
          'Trước khi bước xuống bể bơi',
          'Khởi động kỹ toàn thân làm nóng cơ bắp để tránh co rút, chuột rút nguy hiểm',
        ],
        [
          'Chơi đùa chạy nhảy ven bờ sông dốc',
          'Hành động vô cùng nguy hiểm, dễ sụt lở trượt chân rơi xuống dòng nước cuốn trôi',
        ],
        [
          'Đi đò, xuồng di chuyển đường sông',
          'Mặc áo phao cài khóa đầy đủ bảo vệ an toàn tính mạng suốt hành trình',
        ],
        [
          'Ao hồ, giếng nước quanh gia đình',
          'Chủ động làm hàng rào chắn kỹ càng, đậy kín nắp giếng và bồn chứa nước sâu',
        ],
      ],
      rightOrder: ['p2', 'p1', 'p4', 'p3'],
    },
    tfStationName: 'Đối phó khẩn cấp',
    tfGroups: [
      {
        groupTitle: 'Hành động nên làm và không nên làm để phòng tránh đuối nước',
        statements: [
          {
            text: 'Rủ bạn bè tự ý ra sông tắm vào những trưa hè nắng nóng mà không có người lớn đi cùng.',
            isTrue: false,
            explanation: 'Tự ý tắm sông suối rất nguy hiểm vì nước sâu, chảy xiết và không có người lớn cứu hộ.',
          },
          {
            text: 'Học bơi và tập bơi thường xuyên giúp học sinh nâng cao thể chất và có kỹ năng tự vệ dưới nước.',
            isTrue: true,
            explanation: 'Biết bơi và nắm vững kỹ năng an toàn dưới nước giúp giảm mạnh nguy cơ đuối nước.',
          },
          {
            text: 'Giếng khơi, bể chứa nước sâu quanh nhà chỉ cần để hở tự nhiên cho thoáng khí, không cần đậy nắp.',
            isTrue: false,
            explanation: 'Giếng, chum vại, bể nước sâu phải được đậy nắp chắc chắn hoặc rào chắn để tránh trẻ nhỏ rơi xuống.',
          },
          {
            text: 'Đứng xa mép cống thoát nước, khu vực ngập úng mỗi khi trời mưa lớn nước chảy xiết nguy hiểm.',
            isTrue: true,
            explanation: 'Mưa lớn tạo dòng chảy xiết và hố sâu khuất tầm nhìn, cần tránh xa để bảo vệ tính mạng.',
          },
        ],
      },
      {
        groupTitle: 'Nguyên tắc an toàn bơi lội và xử lí khi gặp đuối nước',
        statements: [
          {
            text: 'Tắm tráng bằng nước sạch và khởi động kỹ trước khi xuống bể bơi giúp cơ thể thích nghi nhiệt độ nước tốt hơn.',
            isTrue: true,
            explanation: 'Tắm tráng và khởi động giúp giữ vệ sinh bể bơi, làm ấm cơ khớp và phòng ngừa chuột rút.',
          },
          {
            text: 'Chơi nhảy cắm đầu mạnh xuống bể bơi nông cạn giúp rèn luyện thói quen lặn nước giỏi hơn.',
            isTrue: false,
            explanation: 'Nhảy cắm đầu ở nơi nước nông rất dễ gây chấn thương nặng vùng đầu và cột sống cổ.',
          },
          {
            text: 'Khi thấy bạn bị trượt chân đuối nước khẩn cấp, em lập tức nhảy xuống nước ôm bạn kéo lên ngay.',
            isTrue: false,
            explanation: 'Học sinh nhỏ không được tự nhảy xuống cứu trực tiếp vì người đuối nước hoảng loạn dễ kéo chìm cả hai.',
          },
          {
            text: 'Khẩn trương hô to kêu cứu người lớn trợ giúp, đồng thời ném phao hoặc đưa sào dài cho bạn bám khi gặp đuối nước.',
            isTrue: true,
            explanation: 'Hô hoán gọi người lớn và cứu gián tiếp bằng phao, sào dài là cách xử lí an toàn và đúng kỹ năng.',
          },
        ],
      },
    ],
    mcqStationName: 'Bản lĩnh phản xạ nhí',
    mcqs: [
      {
        prompt: 'Thao tác khởi động kỹ toàn cơ thể trước khi xuống bể bơi nhằm mục đích chính là gì?',
        options: [
          'Để làm mất sức nhanh hơn trước khi xuống nước.',
          'Kích hoạt lưu thông máu, làm nóng cơ khớp để phòng ngừa chuột rút co cơ nguy hiểm dưới nước.',
          'Để không cần mặc áo phao hay tuân thủ nội quy bể bơi.',
          'Để có thể bơi một mình ở vùng nước sâu không cần người lớn.',
        ],
        correct: 'B',
        explanation: 'Khởi động làm nóng cơ bắp và khớp, giúp phòng tránh chuột rút đột ngột khi bơi.',
      },
      {
        prompt: 'Khi phát hiện một bạn nhỏ đang vùng vẫy kêu cứu dưới mương nước sâu, cách xử lí đúng nhất của em là gì?',
        options: [
          'Lặng lẽ bỏ đi nơi khác vì sợ bị mắng.',
          'Lập tức nhảy ngay xuống mương nước sâu để kéo bạn lên một mình.',
          'Khẩn trương hô hoán thật to tìm sự trợ giúp của người lớn gần nhất; đồng thời quăng phao cứu sinh hoặc đưa sào dài cho bạn bám.',
          'Đứng trên bờ quay video để đăng lên mạng.',
        ],
        correct: 'C',
        explanation: 'Luôn ưu tiên hô hoán gọi người lớn và sử dụng vật nổi, sào dài để cứu gián tiếp an toàn.',
      },
    ],
    essayStationName: 'Hiệp sĩ bảo vệ',
    essays: [
      {
        prompt: 'Nêu 3 việc nên làm và 3 việc không nên làm để chủ động phòng tránh đuối nước hằng ngày.',
        modelAnswer:
          'Ba việc nên làm: (1) Học bơi tại bể bơi an toàn có người lớn và nhân viên cứu hộ giám sát; (2) Khởi động kỹ trước khi bơi; (3) Mặc áo phao cài khóa đúng quy định khi đi thuyền, đò. Ba việc không nên làm: (1) Tự ý rủ nhau ra sông, hồ, ao, suối tắm khi không có người lớn; (2) Chơi đùa, xô đẩy gần bờ ao, sông dốc; (3) Tự ý nhảy xuống nước cứu trực tiếp khi thấy người đuối nước.',
        criteria: [
          {
            label: 'Nêu được các việc nên làm (học bơi, có người lớn giám sát, mặc áo phao, khởi động)',
            keywords: ['học bơi', 'người lớn', 'áo phao', 'khởi động', 'bể bơi an toàn'],
            minMatches: 2,
            sampleDetail: 'Học bơi ở nơi an toàn có người lớn giám sát, mặc áo phao khi đi đò, khởi động kỹ.',
          },
          {
            label: 'Nêu được các việc không nên làm (tự tắm sông hồ, đùa nghịch gần mép nước, tự nhảy xuống cứu)',
            keywords: ['không tự ý', 'sông', 'ao hồ', 'xô đẩy', 'chơi đùa', 'nhảy xuống'],
            minMatches: 2,
            sampleDetail: 'Không tự ý tắm sông hồ, không đùa nghịch gần mép nước sâu, không tự nhảy xuống cứu.',
          },
        ],
      },
      {
        prompt: 'Tại sao khởi động kỹ trước khi bơi và không bơi khi trời mưa sấm sét, nắng gắt hay trời tối là nguyên tắc an toàn bắt buộc?',
        modelAnswer:
          'Khởi động kỹ giúp làm nóng cơ bắp, khớp xương và tăng lưu thông máu, giúp cơ thể thích nghi dần với nhiệt độ nước và phòng tránh chuột rút nguy hiểm. Không bơi khi trời nắng gắt để tránh cảm nắng, sốc nhiệt; không bơi khi trời mưa sấm sét hay trời tối vì tầm nhìn hạn chế, nước chảy xiết và sét đánh xuống nước truyền điện cực kỳ nguy hiểm đến tính mạng.',
        criteria: [
          {
            label: 'Giải thích khởi động giúp làm nóng cơ, phòng chuột rút',
            keywords: ['khởi động', 'làm nóng', 'chuột rút', 'co cơ'],
            minMatches: 2,
            sampleDetail: 'Khởi động giúp làm nóng cơ bắp, phòng ngừa chuột rút dưới nước.',
          },
          {
            label: 'Giải thích không bơi khi trời mưa sấm sét, nắng gắt hoặc trời tối',
            keywords: ['sấm sét', 'sét đánh', 'sốc nhiệt', 'cảm nắng', 'tầm nhìn', 'nguy hiểm'],
            minMatches: 2,
            sampleDetail: 'Trời nắng gắt dễ sốc nhiệt; trời mưa sấm sét dễ bị sét đánh, trời tối khó quan sát.',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // BÀI 28: ÔN TẬP CHỦ ĐỀ CON NGƯỜI VÀ SỨC KHOẺ
  // =========================================================================
  ...buildScienceWorksheetLesson({
    lessonNumber: 28,
    topicId: 'kh_sgk_cd5',
    lessonId: 'kh_sgk_b28',
    fillStationName: 'Hành trình rèn luyện',
    fillPrompt: 'Điền từ hoặc cụm từ thích hợp vào chỗ trống (___) để ôn tập chủ đề Con người và sức khoẻ.',
    fillBlanks: [
      {
        sentence:
          'Bữa ăn cân bằng lành mạnh đòi hỏi sự kết hợp đa dạng các nhóm chất đạm, chất béo, chất bột đường, vi-ta-min và chất khoáng cùng nước và nguồn ___ tự nhiên từ rau củ để phòng táo bón.',
        displayAnswer: 'chất xơ',
        acceptedAnswers: ['chất xơ', 'xơ'],
      },
      {
        sentence:
          'Mô hình phân chia tỷ lệ các nhóm thực phẩm phù hợp hằng ngày khuyến nghị cho học sinh tiểu học phát triển tốt chính là ___.',
        displayAnswer: 'Tháp dinh dưỡng',
        acceptedAnswers: ['Tháp dinh dưỡng', 'tháp dinh dưỡng'],
      },
    ],
    matching: {
      stationName: 'Kết nối y khoa nhí',
      instruction: 'Ghép mỗi nội dung ôn tập ở Cột A với kiến thức trọng tâm tương ứng ở Cột B.',
      leftColumnTitle: 'Nội dung ôn tập',
      rightColumnTitle: 'Kiến thức trọng tâm',
      pairs: [
        [
          'Bệnh thừa cân béo phì',
          'Thừa năng lượng tích mỡ; cần giảm đồ ăn nhiều dầu mỡ, đồ ngọt và tăng vận động thể lực',
        ],
        [
          'Bệnh suy dinh dưỡng thấp còi',
          'Thiếu chất đạm và năng lượng kéo dài khiến cơ thể thấp bé, chậm lớn hơn chuẩn tuổi tác',
        ],
        [
          'Phòng ngừa đuối nước',
          'Học bơi ở bể bơi an toàn có cứu hộ và mặc áo phao cài khóa đầy đủ khi đi thuyền đò',
        ],
        [
          'Sử dụng thực phẩm an toàn',
          'Chọn rau quả, thịt cá có nguồn gốc rõ ràng, dùng thớt riêng, ăn chín uống sôi kỹ càng',
        ],
      ],
      rightOrder: ['p2', 'p1', 'p4', 'p3'],
    },
    tfStationName: 'Bản lĩnh anh hùng y học',
    tfGroups: [
      {
        groupTitle: 'Ôn tập kiến thức về Dinh dưỡng và Bệnh lý',
        statements: [
          {
            text: 'Gan động vật, lòng đỏ trứng, thịt bò tươi và rau xanh đậm chứa hàm lượng sắt dồi dào giúp phòng thiếu máu.',
            isTrue: true,
            explanation: 'Đây là những thực phẩm giàu chất sắt rất tốt để tạo hồng cầu và phòng chống thiếu máu.',
          },
          {
            text: 'Thiếu máu thiếu sắt khiến trẻ em mệt mỏi, da xanh xao, hay buồn ngủ và giảm tập trung trong học tập.',
            isTrue: true,
            explanation: 'Thiếu máu làm các cơ quan thiếu ô-xi, gây mệt mỏi, xanh xao và suy giảm tập trung.',
          },
          {
            text: 'Chỉ người béo mới bị thiếu chất dinh dưỡng, còn người gầy gò thì bị thừa cân béo phì.',
            isTrue: false,
            explanation: 'Cả người gầy và người béo đều có thể mất cân bằng dinh dưỡng; người gầy thường thiếu năng lượng/suy dinh dưỡng chứ không phải béo phì.',
          },
          {
            text: 'Ăn uống lành mạnh phối hợp rèn luyện thể thao ít nhất 60 phút mỗi ngày giúp đẩy lùi thừa cân, béo phì.',
            isTrue: true,
            explanation: 'Kết hợp ăn cân đối và vận động đều đặn giúp kiểm soát cân nặng và phát triển thể chất tốt.',
          },
        ],
      },
      {
        groupTitle: 'Ôn tập kỹ năng Phòng tránh đuối nước',
        statements: [
          {
            text: 'Cần khởi động kỹ toàn thân và tắm tráng nước sạch trước khi bơi để tránh chuột rút nguy hiểm.',
            isTrue: true,
            explanation: 'Khởi động và tắm tráng giúp cơ thể làm quen nhiệt độ nước và ngăn chuột rút.',
          },
          {
            text: 'Khi trời giông bão, sấm chớp ta vẫn có thể xuống bể ngoài trời tắm bơi để giải nhiệt cho mát.',
            isTrue: false,
            explanation: 'Tuyệt đối không bơi khi trời mưa giông, sấm chớp vì sét đánh xuống nước rất nguy hiểm tính mạng.',
          },
          {
            text: 'Gặp bạn đuối nước khẩn cấp, ta nên lập tức nhảy ngay xuống nước ôm chặt lấy bạn để kéo lên bờ.',
            isTrue: false,
            explanation: 'Không được tự nhảy xuống cứu trực tiếp; phải gọi người lớn và dùng phao, sào dài cứu gián tiếp.',
          },
          {
            text: 'Hô hoán thật to tìm cứu trợ của người lớn và quăng phao hoặc đưa sào dài cho bạn bám là cách xử lí an toàn đúng đắn.',
            isTrue: true,
            explanation: 'Đây là quy trình cứu nạn gián tiếp an toàn dành cho học sinh tiểu học.',
          },
        ],
      },
    ],
    mcqStationName: 'Chinh phục đỉnh cao',
    mcqs: [
      {
        prompt: 'Bốn nhóm chất dinh dưỡng cốt lõi cần có trong các bữa ăn hằng ngày là gì?',
        options: [
          'Nước ngọt, muối ăn, đường kính và chất bảo quản.',
          'Nhóm chất bột đường, chất đạm, chất béo, vi-ta-min và chất khoáng.',
          'Chỉ gồm chất đạm và chất béo từ thịt chiên rán.',
          'Chỉ gồm nước lọc và các loại gia vị mặn ngọt.',
        ],
        correct: 'B',
        explanation: 'Bốn nhóm chất dinh dưỡng chính gồm: chất bột đường, chất đạm, chất béo, vi-ta-min và chất khoáng.',
      },
      {
        prompt: 'Thao tác bắt buộc nào thể hiện đúng nguyên tắc bảo vệ an toàn khi đi bơi hoặc tập bơi?',
        options: [
          'Tự ý rủ bạn ra sông sâu tập bơi lúc giữa trưa vắng người.',
          'Ăn thật no rồi nhảy ngay xuống nước mà không khởi động.',
          'Không bơi một mình, bơi dưới sự giám sát chặt chẽ của người lớn và có đầy đủ phương tiện cứu hộ an toàn.',
          'Chơi trò nhấn nước và xô đẩy nhau trên thành bể bơi trơn trượt.',
        ],
        correct: 'C',
        explanation: 'An toàn bơi lội bắt buộc phải có người lớn giám sát, khởi động kỹ và trang bị cứu hộ đầy đủ.',
      },
    ],
    essayStationName: 'Góc nhìn thực tiễn',
    essays: [
      {
        prompt: 'Tóm tắt mối liên hệ giữa 3 mảng kiến thức của chủ đề: Dinh dưỡng hợp lí – Phòng ngừa bệnh tật – Phòng tránh đuối nước.',
        modelAnswer:
          'Ba mảng kiến thức gắn kết chặt chẽ để bảo vệ sức khỏe và tính mạng học sinh: (1) Ăn uống cân bằng theo Tháp dinh dưỡng và chọn thực phẩm an toàn cung cấp năng lượng, dưỡng chất cho cơ thể khỏe mạnh; (2) Nhờ dinh dưỡng hợp lí và vận động hằng ngày, cơ thể phòng tránh được các bệnh suy dinh dưỡng, thiếu máu, béo phì và ngộ độc thực phẩm; (3) Cơ thể khỏe mạnh cùng kỹ năng phòng tránh đuối nước giúp học bơi an toàn và bảo vệ tính mạng.',
        criteria: [
          {
            label: 'Nêu nhánh Dinh dưỡng lành mạnh và Thực phẩm an toàn',
            keywords: ['dinh dưỡng', 'tháp dinh dưỡng', 'thực phẩm an toàn', 'cân bằng'],
            minMatches: 2,
            sampleDetail: 'Ăn uống cân bằng theo Tháp dinh dưỡng và dùng thực phẩm sạch, an toàn.',
          },
          {
            label: 'Nêu nhánh Phòng tránh bệnh tật dinh dưỡng',
            keywords: ['phòng bệnh', 'suy dinh dưỡng', 'béo phì', 'thiếu máu', 'ngộ độc'],
            minMatches: 2,
            sampleDetail: 'Phòng tránh suy dinh dưỡng, thiếu máu thiếu sắt, thừa cân béo phì và ngộ độc.',
          },
          {
            label: 'Nêu nhánh An toàn tính mạng và Phòng tránh đuối nước',
            keywords: ['đuối nước', 'tính mạng', 'an toàn', 'học bơi'],
            minMatches: 2,
            sampleDetail: 'Rèn thể lực, học bơi và thực hiện quy tắc phòng tránh đuối nước để bảo vệ tính mạng.',
          },
        ],
      },
      {
        prompt: 'Tự nhận xét thói quen ăn uống và vận động hiện tại của bản thân và nêu kế hoạch thay đổi để cơ thể khỏe mạnh, cân đối hơn.',
        modelAnswer:
          'Nhận xét bản thân: Hằng ngày em đã ăn đủ bữa cơm với thịt cá, nhưng đôi khi còn ít ăn rau xanh, thích uống đồ ngọt và mới vận động khoảng 30 phút. Kế hoạch thay đổi: Em sẽ ăn đa dạng hơn, tăng cường rau xanh và quả chín mỗi bữa, hạn chế nước ngọt và đồ chiên rán, uống đủ 1,3–1,5 lít nước mỗi ngày và tăng thời gian vận động thể thao (nhảy dây, đạp xe, bơi lội) lên ít nhất 60 phút mỗi ngày.',
        criteria: [
          {
            label: 'Có phần tự nhận xét cụ thể về thói quen ăn uống và vận động hiện tại',
            keywords: ['nhận xét', 'hằng ngày', 'ăn', 'vận động', 'thói quen'],
            minMatches: 2,
            sampleDetail: 'Nêu điểm tốt và điểm cần khắc phục trong ăn uống, vận động hằng ngày.',
          },
          {
            label: 'Đề ra kế hoạch điều chỉnh ăn uống cân đối (thêm rau quả, giảm ngọt mỡ, đủ nước)',
            keywords: ['rau xanh', 'quả chín', 'hạn chế', 'uống đủ nước', 'cân bằng'],
            minMatches: 2,
            sampleDetail: 'Ăn nhiều rau xanh, quả chín, giảm đồ ngọt/dầu mỡ và uống đủ nước.',
          },
          {
            label: 'Đề ra kế hoạch tăng cường vận động thể thao đều đặn',
            keywords: ['thể thao', 'vận động', '60 phút', 'tập thể dục', 'bơi', 'đạp xe'],
            minMatches: 1,
            sampleDetail: 'Tăng thời gian vận động thể dục thể thao lên ít nhất 60 phút mỗi ngày.',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // BÀI 29: CHUỖI THỨC ĂN TRONG TỰ NHIÊN
  // =========================================================================
  ...buildScienceWorksheetLesson({
    lessonNumber: 29,
    topicId: 'kh_sgk_cd6',
    lessonId: 'kh_sgk_b29',
    fillStationName: 'Mắt xích đồng quê',
    fillPrompt: 'Điền từ hoặc cụm từ thích hợp vào chỗ trống (___) về chuỗi thức ăn trong tự nhiên.',
    fillBlanks: [
      {
        sentence:
          'Trong tự nhiên, sinh vật luôn đóng vai trò khởi đầu đứng trước mọi chuỗi thức ăn chính là ___ nhờ khả năng tự dưỡng quang hợp.',
        displayAnswer: 'thực vật',
        acceptedAnswers: ['thực vật', 'cây xanh', 'cỏ', 'cây cỏ'],
      },
      {
        sentence:
          'Sơ đồ vẽ các sinh vật nối tiếp nhau bằng dấu mũi tên thể hiện mối liên hệ thức ăn từ loài này sang loài khác gọi là ___.',
        displayAnswer: 'chuỗi thức ăn',
        acceptedAnswers: ['chuỗi thức ăn', 'mối liên hệ thức ăn'],
      },
    ],
    matching: {
      stationName: 'Thiết lập chuỗi xích',
      instruction: 'Ghép mỗi khái niệm hoặc chuỗi sinh thái ở Cột A với nội dung tương ứng ở Cột B.',
      leftColumnTitle: 'Khái niệm / Môi trường',
      rightColumnTitle: 'Mô tả tương ứng',
      pairs: [
        [
          'Chuỗi thức ăn đồng ruộng lúa',
          'Cây lúa → Con châu chấu → Con ếch → Rắn hổ mang',
        ],
        [
          'Chuỗi thức ăn đầm hồ sông lạch',
          'Rong đuôi chồn → Cá con → Cá chép lớn → Chim bồ nông',
        ],
        [
          'Sinh vật đứng đầu chuỗi thức ăn',
          'Thường là thực vật tự tổng hợp chất hữu cơ nhờ quang hợp dưới ánh sáng Mặt Trời',
        ],
        [
          'Ý nghĩa chiều mũi tên trong chuỗi',
          'Chỉ sinh vật đứng trước là thức ăn của sinh vật đứng sau và chiều chuyển năng lượng',
        ],
      ],
      rightOrder: ['p2', 'p1', 'p4', 'p3'],
    },
    tfStationName: 'Bản lĩnh thám hiểm sinh thái',
    tfGroups: [
      {
        groupTitle: 'Mối liên hệ thức ăn giữa các loài sinh vật',
        statements: [
          {
            text: 'Một chuỗi thức ăn trong tự nhiên luôn bắt đầu bằng một loài động vật ăn thịt dữ tợn.',
            isTrue: false,
            explanation: 'Hầu hết chuỗi thức ăn trong tự nhiên bắt đầu từ thực vật vì thực vật tự tổng hợp được chất dinh dưỡng.',
          },
          {
            text: 'Sơ đồ: Cỏ → Sâu xanh → Chim ăn sâu → Đại bàng thể hiện mối liên hệ thức ăn chuẩn xác.',
            isTrue: true,
            explanation: 'Cỏ là thức ăn của sâu xanh, sâu xanh là thức ăn của chim ăn sâu, chim là thức ăn của đại bàng.',
          },
          {
            text: 'Động vật ăn cỏ có thể ăn trực tiếp thực vật xanh để lấy chất dinh dưỡng nuôi sống cơ thể.',
            isTrue: true,
            explanation: 'Động vật ăn cỏ (trâu, bò, thỏ, châu chấu...) lấy năng lượng trực tiếp từ thực vật.',
          },
          {
            text: 'Con chuột ăn hạt ngô có thể trở thành thức ăn cho loài rắn săn mồi.',
            isTrue: true,
            explanation: 'Ta có chuỗi thức ăn đồng ruộng quen thuộc: Cây ngô → Chuột → Rắn.',
          },
        ],
      },
      {
        groupTitle: 'Chuỗi thức ăn dưới nước tự nhiên',
        statements: [
          {
            text: 'Rong rêu, tảo biển, thực vật phù du là những sinh vật đứng đầu các chuỗi thức ăn dưới đầm hồ, đại dương.',
            isTrue: true,
            explanation: 'Rong rêu, tảo là thực vật dưới nước có khả năng quang hợp, khởi đầu chuỗi thức ăn thủy sinh.',
          },
          {
            text: 'Cá lóc ăn các loài cá con nhỏ, còn cá con nhỏ ăn rong rêu, bèo tấm và ấu trùng tôm.',
            isTrue: true,
            explanation: 'Đây là mối liên hệ thức ăn phổ biến trong hệ sinh thái ao hồ.',
          },
          {
            text: 'Cây xanh bị sâu bọ ăn lá không bao giờ tham gia vào chuỗi thức ăn nào trong tự nhiên.',
            isTrue: false,
            explanation: 'Cây xanh bị sâu ăn lá chính là hai mắt xích đầu tiên của chuỗi thức ăn: Cây xanh → Sâu ăn lá → Chim sâu.',
          },
          {
            text: 'Sơ đồ: Bèo tấm → Ốc vặn → Cá trê là một chuỗi thức ăn hoàn chỉnh trong môi trường ao hồ.',
            isTrue: true,
            explanation: 'Bắt đầu từ thực vật nước (bèo tấm), nối tiếp sang ốc và cá ăn thịt nhỏ.',
          },
        ],
      },
    ],
    mcqStationName: 'Thám hiểm muông thú',
    mcqs: [
      {
        prompt: 'Hãy chỉ ra chuỗi thức ăn hoàn chỉnh, đúng chiều mũi tên khoa học trong các phương án sau?',
        options: [
          'Chim sâu → Sâu ăn lá ngô → Cây ngô tươi.',
          'Cây ngô tươi → Con sâu ăn lá ngô → Chim sâu.',
          'Con sâu ăn lá ngô → Cây ngô tươi → Chim sâu.',
          'Chim sâu → Cây ngô tươi → Con sâu ăn lá ngô.',
        ],
        correct: 'B',
        explanation: 'Mũi tên hướng từ sinh vật bị ăn sang sinh vật ăn nó, khởi đầu từ thực vật: Cây ngô → Sâu → Chim sâu.',
      },
      {
        prompt: 'Tại sao thực vật trong tự nhiên luôn giữ vị trí đứng đầu trong hầu hết các chuỗi thức ăn?',
        options: [
          'Vì thực vật có thể di chuyển chạy nhanh hơn các loài thú.',
          'Vì thực vật săn bắt và ăn thịt tất cả các loài động vật khác.',
          'Nhờ có chất diệp lục tự tổng hợp chất dinh dưỡng từ nước và khí các-bô-níc dưới ánh sáng Mặt Trời qua quang hợp.',
          'Vì thực vật không cần nước, không khí hay ánh sáng để sống.',
        ],
        correct: 'C',
        explanation: 'Chỉ thực vật có khả năng quang hợp tạo ra chất hữu cơ, làm nguồn năng lượng khởi đầu cho toàn chuỗi.',
      },
    ],
    essayStationName: 'Góc nhìn sinh thái nhí',
    essays: [
      {
        prompt: 'Em hiểu thế nào là một chuỗi thức ăn trong tự nhiên? Hãy giải thích ý nghĩa chiều hướng của dấu mũi tên trong sơ đồ chuỗi thức ăn.',
        modelAnswer:
          'Chuỗi thức ăn trong tự nhiên là sơ đồ mô tả mối liên hệ thức ăn nối tiếp nhau giữa các loài sinh vật cùng sống trong một môi trường. Chiều mũi tên (A → B) có nghĩa là sinh vật đứng trước mũi tên (A) là thức ăn của sinh vật đứng sau mũi tên (B), đồng thời biểu thị chiều truyền năng lượng dinh dưỡng trong chuỗi.',
        criteria: [
          {
            label: 'Nêu khái niệm chuỗi thức ăn (mối liên hệ thức ăn nối tiếp giữa các sinh vật)',
            keywords: ['mối liên hệ', 'thức ăn', 'nối tiếp', 'sinh vật'],
            minMatches: 2,
            sampleDetail: 'Mô tả mối liên hệ thức ăn nối tiếp nhau giữa các loài sinh vật.',
          },
          {
            label: 'Giải thích đúng ý nghĩa chiều mũi tên (sinh vật trước là thức ăn của sinh vật sau)',
            keywords: ['mũi tên', 'đứng trước', 'thức ăn', 'đứng sau', 'năng lượng'],
            minMatches: 2,
            sampleDetail: 'Mũi tên chỉ sinh vật đứng trước là thức ăn của sinh vật đứng sau.',
          },
        ],
      },
      {
        prompt: 'Tại sao thực vật (rêu, cỏ, lúa, cây xanh) luôn là sinh vật khởi đầu trong hầu hết các chuỗi thức ăn tự nhiên?',
        modelAnswer:
          'Vì thực vật là sinh vật tự dưỡng: lá cây có chất diệp lục hấp thụ ánh sáng Mặt Trời để thực hiện quang hợp, tự tổng hợp chất dinh dưỡng (chất bột đường) từ nước và khí các-bô-níc. Động vật và con người không tự tổng hợp được chất dinh dưỡng mà phải ăn thực vật hoặc ăn động vật ăn thực vật, nên thực vật luôn đứng đầu chuỗi thức ăn.',
        criteria: [
          {
            label: 'Nêu thực vật tự tổng hợp chất dinh dưỡng nhờ quang hợp dưới ánh sáng Mặt Trời',
            keywords: ['quang hợp', 'tự tổng hợp', 'diệp lục', 'ánh sáng', 'chất dinh dưỡng'],
            minMatches: 2,
            sampleDetail: 'Thực vật quang hợp tự tổng hợp chất dinh dưỡng từ nước, khí các-bô-níc và ánh sáng.',
          },
          {
            label: 'Nêu động vật không tự tổng hợp được nên phụ thuộc vào thực vật',
            keywords: ['động vật', 'không thể tự tổng hợp', 'ăn thực vật', 'khởi đầu', 'năng lượng'],
            minMatches: 2,
            sampleDetail: 'Động vật không tự tạo chất dinh dưỡng nên phải ăn thực vật hoặc động vật ăn thực vật.',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // BÀI 30: VAI TRÒ CỦA THỰC VẬT TRONG CHUỖI THỨC ĂN
  // =========================================================================
  ...buildScienceWorksheetLesson({
    lessonNumber: 30,
    topicId: 'kh_sgk_cd6',
    lessonId: 'kh_sgk_b30',
    fillStationName: 'Lá phổi xanh rừng',
    fillPrompt: 'Điền từ hoặc cụm từ thích hợp vào chỗ trống (___) về vai trò của thực vật trong chuỗi thức ăn.',
    fillBlanks: [
      {
        sentence:
          'Lá cây xanh quang hợp giải phóng khí ô-xi cho động vật hít thở, đồng thời ___ nuôi sống trực tiếp các loài thú ăn cỏ hằng ngày.',
        displayAnswer: 'tự tổng hợp chất dinh dưỡng',
        acceptedAnswers: [
          'tự tổng hợp chất dinh dưỡng',
          'tạo chất dinh dưỡng',
          'cung cấp thức ăn',
          'tổng hợp chất dinh dưỡng',
          'quang hợp',
        ],
      },
      {
        sentence:
          'Giữ gìn và bảo vệ số lượng các mắt xích sinh vật trong tự nhiên ổn định chính là giải pháp hữu hiệu bảo đảm duy trì sự ___.',
        displayAnswer: 'cân bằng chuỗi thức ăn',
        acceptedAnswers: [
          'cân bằng chuỗi thức ăn',
          'cân bằng sinh thái',
          'cân bằng tự nhiên',
          'cân bằng',
        ],
      },
    ],
    matching: {
      stationName: 'Kết nối thăng bằng',
      instruction: 'Ghép mỗi vai trò hoặc hiện tượng ở Cột A với ý nghĩa tương ứng ở Cột B.',
      leftColumnTitle: 'Vai trò / Hiện tượng',
      rightColumnTitle: 'Ý nghĩa sinh thái',
      pairs: [
        [
          'Thực vật đối với chuỗi thức ăn',
          'Đóng vai trò khởi đầu, cung cấp thức ăn dồi dào trực tiếp hoặc gián tiếp cho muông thú sinh tồn',
        ],
        [
          'Mất cân bằng chuỗi thức ăn',
          'Số lượng một loài vật giảm mạnh hoặc tăng đột biến làm xáo trộn, phá vỡ các mắt xích liên quan',
        ],
        [
          'Hành vi bảo vệ thiên nhiên',
          'Tích cực trồng rừng phủ xanh đồi trọc, không săn bắn mua bán động vật hoang dã',
        ],
        [
          'Con người trong chuỗi tự nhiên',
          'Mắt xích tiêu thụ cao nhất, cần giữ gìn môi trường xanh để duy trì nguồn thực phẩm lâu dài',
        ],
      ],
      rightOrder: ['p2', 'p1', 'p4', 'p3'],
    },
    tfStationName: 'Bản lĩnh nhà bảo tồn rừng',
    tfGroups: [
      {
        groupTitle: 'Vai trò của thực vật rừng đối với chuỗi thức ăn',
        statements: [
          {
            text: 'Cây xanh bị chặt phá hủy hoại trơ trụi sẽ cắt đứt nguồn thức ăn trực tiếp của các loài động vật ăn cỏ.',
            isTrue: true,
            explanation: 'Thực vật là thức ăn trực tiếp của động vật ăn cỏ; mất thực vật làm cả chuỗi thức ăn suy kiệt.',
          },
          {
            text: 'Rừng rậm tươi tốt cung cấp khí ô-xi cho chim thú hô hấp và tạo bóng râm, nơi trú ẩn an toàn.',
            isTrue: true,
            explanation: 'Cây rừng vừa là nguồn thức ăn, vừa cung cấp ô-xi và môi trường sống cho sinh vật.',
          },
          {
            text: 'Nếu thảm cỏ và thực vật cạn kiệt đột ngột, các loài động vật ăn thịt như hổ, báo vẫn sống tốt không bị ảnh hưởng gì.',
            isTrue: false,
            explanation: 'Mất cỏ làm động vật ăn cỏ chết đói, kéo theo động vật ăn thịt không còn con mồi và cũng suy giảm theo.',
          },
          {
            text: 'Trồng cây xanh giúp lọc bụi, giữ đất, giữ nguồn nước sạch và góp phần bảo vệ cả chuỗi thức ăn dưới nước.',
            isTrue: true,
            explanation: 'Cây xanh giữ đất chống xói mòn, hạn chế rửa trôi đất bẩn xuống sông hồ.',
          },
        ],
      },
      {
        groupTitle: 'Bảo vệ cân bằng chuỗi thức ăn tự nhiên',
        statements: [
          {
            text: 'Dùng thuốc độc hóa học bừa bãi để tiêu diệt sạch chuột đồng giúp bảo vệ lúa và giữ cân bằng chuỗi thức ăn tốt nhất.',
            isTrue: false,
            explanation: 'Thuốc độc hóa học bừa bãi đầu độc đất, nước và giết chết cả các thiên địch có ích (chim, rắn, ếch), phá vỡ cân bằng.',
          },
          {
            text: 'Săn bắt hổ, báo, rắn quá mức làm chuột, thỏ tăng đột biến và tàn phá nặng nề mùa màng, cây cối.',
            isTrue: true,
            explanation: 'Thiếu thiên địch ăn thịt khiến động vật ăn thực vật sinh sôi mất kiểm soát, phá hại mùa màng.',
          },
          {
            text: 'Tuyên truyền bảo vệ rừng đầu nguồn giúp bảo vệ ngôi nhà chung và giữ cân bằng sinh học cho muôn loài.',
            isTrue: true,
            explanation: 'Bảo vệ rừng giữ vững mắt xích thực vật khởi đầu và môi trường sống của toàn hệ sinh thái.',
          },
          {
            text: 'Săn bắt chim thú rừng hoang dã làm đặc sản là hành vi phá vỡ mắt xích cân bằng chuỗi thức ăn.',
            isTrue: true,
            explanation: 'Săn bắt động vật hoang dã làm đứt gãy chuỗi thức ăn và đẩy nhiều loài đến nguy cơ tuyệt chủng.',
          },
        ],
      },
    ],
    mcqStationName: 'Thử tài phán đoán',
    mcqs: [
      {
        prompt: 'Thực vật có vai trò quyết định nào đối với đời sống của các loài động vật ăn cỏ và toàn chuỗi thức ăn?',
        options: [
          'Chỉ có tác dụng làm đẹp cảnh quan, không cung cấp dinh dưỡng.',
          'Cung cấp chất dinh dưỡng qua quang hợp làm thức ăn trực tiếp, cung cấp khí ô-xi để hô hấp và nơi trú ẩn.',
          'Săn bắt động vật ăn cỏ để khống chế số lượng của chúng.',
          'Tiêu thụ hết khí ô-xi trong không khí vào ban ngày.',
        ],
        correct: 'B',
        explanation: 'Thực vật quang hợp tạo chất dinh dưỡng làm thức ăn trực tiếp cho thú ăn cỏ, nhả khí ô-xi và tạo nơi trú ẩn.',
      },
      {
        prompt: 'Hiện tượng gì sẽ xảy ra với chuỗi thức ăn: Cỏ xanh → Thỏ → Cáo nếu con người săn bắt tiêu diệt hết loài cáo?',
        options: [
          'Số lượng thỏ giảm nhanh ngay lập tức còn thảm cỏ mọc rậm rạp hơn.',
          'Thỏ sinh sôi tăng nhanh vượt mức kiểm soát, ăn trụi thảm cỏ xanh rồi thiếu thức ăn và chết đói hàng loạt, làm mất cân bằng chuỗi.',
          'Cả cỏ và thỏ đều giữ nguyên số lượng mãi mãi không đổi.',
          'Cỏ xanh biến thành loài động vật ăn thịt thay thế loài cáo.',
        ],
        correct: 'B',
        explanation: 'Mất loài cáo (thiên địch), thỏ tăng đột biến phá hủy nguồn cỏ, sau đó thỏ cũng thiếu thức ăn và chết hàng loạt.',
      },
    ],
    essayStationName: 'Góc nhìn dũng cảm',
    essays: [
      {
        prompt: 'Phân tích diễn biến xảy ra đối với chuỗi thức ăn: Khoai tây → Chuột đồng → Rắn nếu con người săn bắt rắn quá mức làm rắn biến mất.',
        modelAnswer:
          'Khi rắn bị săn bắt đến biến mất, chuột đồng không còn kẻ thù tự nhiên kìm hãm nên sinh sôi, tăng số lượng rất nhanh. Đàn chuột quá đông sẽ ăn phá trụi ruộng khoai tây. Khi khoai tây cạn kiệt, chuột đồng mất nguồn thức ăn sẽ đói khát, phát sinh dịch bệnh và chết hàng loạt, khiến toàn bộ chuỗi thức ăn bị mất cân bằng nghiêm trọng.',
        criteria: [
          {
            label: 'Nêu số lượng chuột tăng nhanh do không còn rắn kìm hãm',
            keywords: ['chuột', 'tăng nhanh', 'sinh sôi', 'không còn rắn', 'kẻ thù'],
            minMatches: 2,
            sampleDetail: 'Không còn rắn ăn chuột nên chuột sinh sôi tăng nhanh mất kiểm soát.',
          },
          {
            label: 'Nêu ruộng khoai tây bị chuột ăn tàn phá cạn kiệt',
            keywords: ['khoai tây', 'tàn phá', 'ăn hết', 'cạn kiệt', 'trơ trụi'],
            minMatches: 2,
            sampleDetail: 'Số lượng chuột quá lớn sẽ tàn phá cạn kiệt ruộng khoai tây.',
          },
          {
            label: 'Nêu hậu quả chuột chết đói hàng loạt và chuỗi thức ăn mất cân bằng',
            keywords: ['chết', 'đói', 'mất cân bằng', 'chuỗi thức ăn'],
            minMatches: 2,
            sampleDetail: 'Khi khoai tây hết, chuột thiếu thức ăn chết hàng loạt, chuỗi thức ăn mất cân bằng.',
          },
        ],
      },
      {
        prompt: 'Nêu 3 hành động cụ thể, thiết thực của học sinh lớp 4 để góp phần giữ gìn sự cân bằng chuỗi thức ăn quanh em.',
        modelAnswer:
          'Ba hành động thiết thực: (1) Tích cực trồng, tưới nước và chăm sóc cây xanh ở nhà và sân trường, không bẻ cành hái lá bừa bãi; (2) Bảo vệ các loài vật nhỏ có ích như chim sâu, ếch nhái, không săn bắt hay phá tổ chim; (3) Giữ vệ sinh nguồn nước, bỏ rác đúng nơi quy định và tuyên truyền người thân không mua bán, tiêu thụ động vật hoang dã.',
        criteria: [
          {
            label: 'Nêu hành động trồng và chăm sóc bảo vệ cây xanh',
            keywords: ['trồng cây', 'cây xanh', 'chăm sóc', 'không bẻ cành'],
            minMatches: 2,
            sampleDetail: 'Trồng và chăm sóc cây xanh tại nhà và trường học.',
          },
          {
            label: 'Nêu hành động bảo vệ động vật có ích, không săn bắt chim thú',
            keywords: ['không săn bắt', 'bảo vệ', 'chim', 'ếch', 'hoang dã'],
            minMatches: 2,
            sampleDetail: 'Bảo vệ chim sâu, ếch nhái và không săn bắt hay tiêu thụ động vật hoang dã.',
          },
          {
            label: 'Nêu hành động giữ sạch môi trường, nguồn nước và tuyên truyền mọi người',
            keywords: ['vứt rác', 'dọn rác', 'nguồn nước', 'tuyên truyền', 'môi trường'],
            minMatches: 1,
            sampleDetail: 'Không xả rác xuống sông hồ và tuyên truyền gia đình bảo vệ thiên nhiên.',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // BÀI 31: ÔN TẬP CHỦ ĐỀ SINH VẬT VÀ MÔI TRƯỜNG
  // =========================================================================
  ...buildScienceWorksheetLesson({
    lessonNumber: 31,
    topicId: 'kh_sgk_cd6',
    lessonId: 'kh_sgk_b31',
    fillStationName: 'Hành trình kết nối',
    fillPrompt: 'Điền từ hoặc cụm từ thích hợp vào chỗ trống (___) để ôn tập chủ đề Sinh vật và môi trường.',
    fillBlanks: [
      {
        sentence:
          'Sự cân bằng của ___ trong thiên nhiên đóng vai trò cốt lõi giúp duy trì cuộc sống hài hòa, ổn định của các loài sinh vật và con người.',
        displayAnswer: 'chuỗi thức ăn',
        acceptedAnswers: ['chuỗi thức ăn', 'các chuỗi thức ăn', 'hệ sinh thái'],
      },
      {
        sentence:
          'Đứng đầu mọi chuỗi thức ăn đồng ruộng, vườn tược luôn là ___ dồi dào sinh khối chất bột đường.',
        displayAnswer: 'thực vật',
        acceptedAnswers: ['thực vật', 'cây xanh', 'cỏ', 'cây cỏ'],
      },
    ],
    matching: {
      stationName: 'Thiết kế chuỗi xanh',
      instruction: 'Ghép mỗi nội dung ôn tập ở Cột A với ví dụ hoặc giải pháp phù hợp ở Cột B.',
      leftColumnTitle: 'Nội dung ôn tập',
      rightColumnTitle: 'Ví dụ / Giải pháp tương ứng',
      pairs: [
        [
          'Chuỗi thức ăn bãi cỏ',
          'Cỏ tươi → Sâu ăn cỏ → Chim ăn sâu → Diều hâu',
        ],
        [
          'Chuỗi thức ăn mặt đầm ao sạch',
          'Rong rêu xanh → Ốc vặn → Cá chép → Con người',
        ],
        [
          'Hành vi phá vỡ cân bằng tự nhiên',
          'Chặt phá đốt rừng bừa bãi, xả nước thải hóa chất làm cá chết hàng loạt',
        ],
        [
          'Giải pháp sinh học diệt muỗi thông minh',
          'Thả cá nhỏ ăn bọ gậy trong ao và bảo vệ ếch nhái ăn muỗi thay vì phun thuốc độc',
        ],
      ],
      rightOrder: ['p2', 'p1', 'p4', 'p3'],
    },
    tfStationName: 'Đối phó thiên tai xanh',
    tfGroups: [
      {
        groupTitle: 'Ôn tập kiến thức về Chuỗi thức ăn trong tự nhiên',
        statements: [
          {
            text: 'Thực vật tự tổng hợp chất bột đường qua quang hợp là nguồn thức ăn khởi phát cho các loài động vật.',
            isTrue: true,
            explanation: 'Thực vật là mắt xích mở đầu cung cấp năng lượng cho toàn bộ chuỗi thức ăn.',
          },
          {
            text: 'Sơ đồ: Bắp cải non → Sâu ăn lá bắp cải → Chim ăn sâu là chuỗi thức ăn đúng chuẩn khoa học.',
            isTrue: true,
            explanation: 'Bắt đầu từ cây bắp cải (thực vật), tiếp đến sâu ăn lá và chim ăn sâu.',
          },
          {
            text: 'Con sâu ăn lá cây có thể trở thành nguồn thức ăn nuôi dưỡng các loài chim sẻ, chim sâu.',
            isTrue: true,
            explanation: 'Chim ăn sâu sử dụng sâu bọ làm thức ăn, giúp bảo vệ mùa màng tự nhiên.',
          },
          {
            text: 'Săn bắt chim muông, bẫy rắn bừa bãi giúp bảo vệ an toàn và làm chuỗi thức ăn cân bằng tốt hơn.',
            isTrue: false,
            explanation: 'Săn bắt chim và rắn làm giảm thiên địch, khiến sâu bọ và chuột bùng phát phá hại mùa màng.',
          },
        ],
      },
      {
        groupTitle: 'Ôn tập kỹ năng bảo vệ cân bằng môi trường sinh thái',
        statements: [
          {
            text: 'Trồng rừng phòng hộ ven sông hồ giúp chống xói lở đất cát và giữ sạch nguồn nước cho cá sinh sản.',
            isTrue: true,
            explanation: 'Rừng phòng hộ giữ đất, lọc nước và bảo vệ hệ sinh thái thủy sinh.',
          },
          {
            text: 'Phun thuốc hóa học diệt sâu rầy quá liều lượng cho phép giúp giữ thăng bằng chuỗi thức ăn tốt nhất.',
            isTrue: false,
            explanation: 'Lạm dụng thuốc hóa học gây ô nhiễm đất, nước và giết chết nhiều sinh vật có ích.',
          },
          {
            text: 'Sử dụng phân bón hữu cơ ủ hoai mục từ rơm rạ, rau thừa giúp đất tơi xốp và bảo vệ giun đất có ích.',
            isTrue: true,
            explanation: 'Phân hữu cơ an toàn cho đất, giúp vi sinh vật và giun đất phát triển tốt.',
          },
          {
            text: 'Học sinh nên tuyên truyền gia đình không ăn thịt, không mua bán hay bẫy bắt động vật rừng quý hiếm.',
            isTrue: true,
            explanation: 'Không tiêu thụ động vật hoang dã là hành động thiết thực bảo vệ đa dạng sinh học.',
          },
        ],
      },
    ],
    mcqStationName: 'Thử tài phán đoán',
    mcqs: [
      {
        prompt: 'Hành vi nào của con người gây phá hủy nghiêm trọng nhất sự cân bằng các chuỗi thức ăn hoang dã?',
        options: [
          'Trồng thêm cây xanh phủ xanh đồi trọc và ven sông hồ.',
          'Chặt phá, đốt rừng đầu nguồn nguyên sinh và săn lùng, bẫy bắt thú hoang dã bừa bãi.',
          'Sử dụng phân bón hữu cơ và bảo vệ các loài chim ăn sâu.',
          'Thu gom rác thải nhựa và làm sạch bờ sông ao hồ.',
        ],
        correct: 'B',
        explanation: 'Phá rừng làm mất mắt xích thực vật khởi đầu và nơi ở, còn săn bắt làm đứt gãy các mắt xích động vật.',
      },
      {
        prompt: 'Nếu trên Trái Đất biến mất hoàn toàn các loài thực vật xanh quang hợp, hậu quả nào sẽ xảy ra?',
        options: [
          'Các loài động vật ăn cỏ tự chuyển sang quang hợp thay cây xanh.',
          'Không có ảnh hưởng gì vì động vật chỉ cần uống nước là đủ sống.',
          'Toàn bộ hệ sinh thái sụp đổ vì không còn nguồn tạo chất dinh dưỡng và khí ô-xi, khiến động vật và con người không thể sinh tồn.',
          'Lượng khí ô-xi trong bầu khí quyển tăng vọt gấp đôi.',
        ],
        correct: 'C',
        explanation: 'Thực vật vừa là mắt xích tạo thức ăn khởi đầu vừa cung cấp khí ô-xi; thiếu thực vật hệ sinh thái sẽ sụp đổ.',
      },
    ],
    essayStationName: 'Trải nghiệm bảo vệ',
    essays: [
      {
        prompt: 'Tại sao nói bảo vệ rừng đầu nguồn và trồng nhiều cây xanh là biện pháp căn bản, bền vững nhất để giữ cân bằng chuỗi thức ăn?',
        modelAnswer:
          'Vì cây xanh và rừng đầu nguồn vừa là sinh vật khởi đầu tạo nguồn thức ăn và khí ô-xi cho toàn chuỗi thức ăn, vừa là nơi cư trú, sinh sản an toàn của hàng triệu loài động vật. Ngoài ra, rừng còn giữ đất, giữ nước ngầm, ngăn lũ lụt và điều hòa khí hậu; khi môi trường sống và nguồn thức ăn gốc được giữ vững thì mọi chuỗi thức ăn sẽ luôn cân bằng bền vững.',
        criteria: [
          {
            label: 'Nêu rừng và cây xanh là nguồn thức ăn khởi đầu và cung cấp khí ô-xi',
            keywords: ['khởi đầu', 'thức ăn', 'ô-xi', 'quang hợp', 'sản xuất'],
            minMatches: 2,
            sampleDetail: 'Cây xanh đứng đầu chuỗi thức ăn, cung cấp thức ăn và khí ô-xi cho sinh vật.',
          },
          {
            label: 'Nêu rừng là nơi ở, trú ẩn và giúp giữ đất, giữ nước, điều hòa khí hậu',
            keywords: ['nơi sống', 'trú ẩn', 'giữ đất', 'giữ nước', 'khí hậu', 'cân bằng'],
            minMatches: 2,
            sampleDetail: 'Rừng là nơi trú ẩn cho muôn loài, giúp giữ đất, giữ nước và giữ cân bằng chuỗi thức ăn.',
          },
        ],
      },
      {
        prompt: 'Ở một hồ nước tự nhiên xuất hiện nhiều muỗi sinh sản, hãy đề xuất 1 giải pháp ứng dụng chuỗi thức ăn sinh học để diệt muỗi thay cho phun thuốc hóa học.',
        modelAnswer:
          'Giải pháp sinh học: Thả các loài cá nhỏ (như cá cờ, cá bảy màu) vào hồ để cá ăn sạch bọ gậy (ấu trùng muỗi) dưới nước, đồng thời giữ rặng cây cỏ ven bờ để bảo vệ các loài ếch, nhái, chuồn chuồn giúp săn bắt muỗi trưởng thành. Cách này ứng dụng đúng chuỗi thức ăn tự nhiên, vừa tiêu diệt muỗi hiệu quả vừa giữ nguồn nước sạch, không gây ô nhiễm như thuốc hóa học.',
        criteria: [
          {
            label: 'Đề xuất thả cá nhỏ (cá cờ, cá bảy màu) ăn bọ gậy dưới nước',
            keywords: ['thả cá', 'cá nhỏ', 'cá cờ', 'cá bảy màu', 'bọ gậy'],
            minMatches: 2,
            sampleDetail: 'Thả cá nhỏ như cá cờ, cá bảy màu vào hồ để ăn bọ gậy (ấu trùng muỗi).',
          },
          {
            label: 'Nêu bảo vệ ếch nhái, chuồn chuồn bắt muỗi và lợi ích bảo vệ nguồn nước sạch',
            keywords: ['ếch', 'nhái', 'chuồn chuồn', 'an toàn', 'không ô nhiễm', 'nguồn nước'],
            minMatches: 2,
            sampleDetail: 'Bảo vệ ếch nhái, chuồn chuồn săn muỗi giúp giữ nguồn nước sạch, không ô nhiễm hóa chất.',
          },
        ],
      },
    ],
  }),
];
