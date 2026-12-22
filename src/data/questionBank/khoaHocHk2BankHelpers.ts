import {
  MultiPartChoiceQuestion,
  MultipleChoiceQuestion,
  Question,
} from '../../types/curriculum';

export type KhoaHocHk2TopicId = 'kh_sgk_cd4' | 'kh_sgk_cd5' | 'kh_sgk_cd6';

export interface KhoaHocMediaRef {
  imageUrl: string;
  imageCaption: string;
}

export const KH_HK2_MEDIA = {
  mushroomAnatomy: {
    imageUrl: '/assets/khoa_hoc/kh_hk2_mushroom_anatomy.jpg',
    imageCaption:
      'Minh họa cấu tạo cây nấm mũ (mũ nấm, phiến nấm, cuống nấm, chân nấm) và một số nấm ăn phổ biến: nấm rơm, mộc nhĩ, nấm đùi gà, nấm kim châm.',
  },
  fungiDiversity: {
    imageUrl: '/assets/khoa_hoc/kh_hk2_fungi_diversity.jpg',
    imageCaption:
      'Minh họa sự đa dạng về hình dạng, màu sắc và nơi sống của các loài nấm trong tự nhiên (nấm hương, nấm sò, nấm độc đỏ).',
  },
  poisonousMushrooms: {
    imageUrl: '/assets/khoa_hoc/kh_hk2_poisonous_mushrooms.jpg',
    imageCaption:
      'Minh họa hai loài nấm cực độc cần tránh: Nấm độc tán trắng (trái) và Nấm độc đỏ có đốm trắng (phải) với vòng bảo vệ ở cuống và bao gốc.',
  },
  foodSafetyScenes: {
    imageUrl: '/assets/khoa_hoc/kh_hk2_food_safety_scenes.jpg',
    imageCaption:
      'So sánh thực phẩm bảo quản an toàn (trái: rau tươi, thức ăn đậy kín trong tủ lạnh, lạc khô trong hũ kín) và thực phẩm không an toàn (phải: bánh mì mốc, táo thối, lạc mốc, thức ăn để hở có ruồi đậu).',
  },
  nutritionTable: {
    imageUrl: '/assets/khoa_hoc/bang_dinh_duong_100g.svg',
    imageCaption:
      'Bảng thành phần các chất dinh dưỡng và năng lượng có trong 100 g thực phẩm phổ biến (theo SGK Khoa học 4).',
  },
  nutritionPyramid: {
    imageUrl: '/assets/khoa_hoc/thap_dinh_duong_6_11.svg',
    imageCaption:
      'Tháp dinh dưỡng cho trẻ từ 6 đến 11 tuổi — mức khuyến nghị thực phẩm, nước uống và vận động mỗi ngày.',
  },
  mealTrays: {
    imageUrl: '/assets/khoa_hoc/kh_hk2_meal_trays_compare.jpg',
    imageCaption:
      'So sánh 3 khay thức ăn từ trái sang phải: Khay (a) cân bằng có cơm, cá kho, bầu luộc, giò, canh rau; Khay (b) nhiều thịt kho trứng, nem rán; Khay (c) cơm chiên, mì xào, đùi gà chiên, đậu rán (thiếu rau xanh).',
  },
  waterSafety: {
    imageUrl: '/assets/khoa_hoc/kh_hk2_water_safety_scenes.jpg',
    imageCaption:
      'So sánh tình huống an toàn (trái: mặc áo phao khi đi thuyền, bơi ở bể bơi có cứu hộ và phao tròn) và tình huống nguy hiểm (phải: bờ sông sâu dốc, đường ngập nước khi trời mưa giông).',
  },
  meadowFoodChain: {
    imageUrl: '/assets/khoa_hoc/kh_hk2_meadow_food_chain.jpg',
    imageCaption:
      'Minh họa chuỗi thức ăn trên đồng cỏ và ven ao: Cỏ → Châu chấu → Ếch → Rắn → Chim săn mồi.',
  },
  savannaFoodWeb: {
    imageUrl: '/assets/khoa_hoc/so_do_chuoi_thuc_an_dong_co.svg',
    imageCaption:
      'Sơ đồ mối liên hệ thức ăn của các sinh vật trên đồng cỏ: Cỏ → Thỏ/Linh dương → Báo đốm; Cỏ → Trâu rừng → Sư tử.',
  },
  gardenEcosystem: {
    imageUrl: '/assets/khoa_hoc/kh_hk2_garden_ecosystem.jpg',
    imageCaption:
      'Minh họa hệ sinh thái vườn rau, nương ngô: cây cải, cây ngô, sâu ăn lá, rệp, bọ rùa và ấu trùng bọ rùa, chim ăn sâu và rắn.',
  },
} as const satisfies Record<string, KhoaHocMediaRef>;

const TOPIC_HINT_STEP1: Record<KhoaHocHk2TopicId, string> = {
  kh_sgk_cd4:
    'Đọc kĩ câu hỏi và liên hệ kiến thức Chủ đề 4: Nấm (đặc điểm, cấu tạo nấm mũ, nấm ăn, nấm men, nấm mốc và phòng tránh ngộ độc nấm).',
  kh_sgk_cd5:
    'Đọc kĩ tình huống và liên hệ kiến thức Chủ đề 5: Con người và sức khỏe (4 nhóm chất dinh dưỡng, Tháp dinh dưỡng, bệnh dinh dưỡng, thực phẩm an toàn, phòng tránh đuối nước).',
  kh_sgk_cd6:
    'Đọc kĩ câu hỏi và liên hệ kiến thức Chủ đề 6: Sinh vật và môi trường (chuỗi thức ăn, chiều mũi tên và vai trò của thực vật trong tự nhiên).',
};

function cleanArrows(text: string): string {
  return text.replace(/\s*->\s*/g, ' → ');
}

export function kh2Mc(
  lessonNum: number,
  qNum: number,
  topicId: KhoaHocHk2TopicId,
  difficulty: Question['difficulty'],
  prompt: string,
  options: [string, string, string, string],
  correctOptionId: 'a' | 'b' | 'c' | 'd',
  explanation: string,
  media?: KhoaHocMediaRef,
): MultipleChoiceQuestion {
  const bCode = String(lessonNum).padStart(2, '0');
  const qCode = String(qNum).padStart(2, '0');
  const id = `kh_nh_b${bCode}_c${qCode}`;
  const cleanPrompt = cleanArrows(prompt);
  const cleanExplanation = cleanArrows(explanation);
  const optionObjs = (['a', 'b', 'c', 'd'] as const).map((optId, idx) => ({
    id: optId,
    text: cleanArrows(options[idx]),
  }));
  const correctText = optionObjs.find((o) => o.id === correctOptionId)?.text ?? '';

  return {
    id,
    subjectId: 'khoa_hoc',
    topicId,
    lessonId: `kh_sgk_b${lessonNum}`,
    examIds: [`kh_nh_b${bCode}`],
    type: 'multiple_choice',
    difficulty,
    prompt: cleanPrompt,
    ...(media ? { imageUrl: media.imageUrl, imageCaption: media.imageCaption } : {}),
    points: 1,
    options: optionObjs,
    correctOptionId,
    explanation: cleanExplanation,
    hints: {
      step1: TOPIC_HINT_STEP1[topicId],
      step2:
        'So sánh bốn phương án A, B, C, D và loại trừ những phương án không đúng với kiến thức khoa học lớp 4.',
      step3: `Đáp án đúng là ${correctOptionId.toUpperCase()} ("${correctText}"). Giải thích: ${cleanExplanation}`,
    },
    rubricGuide: `Chọn đúng đáp án ${correctOptionId.toUpperCase()} ("${correctText}"): 1.0 điểm. ${cleanExplanation}`,
  };
}

export function kh2Tf(
  lessonNum: number,
  dsNum: number,
  topicId: KhoaHocHk2TopicId,
  prompt: string,
  statements: [
    [string, boolean, string],
    [string, boolean, string],
    [string, boolean, string],
    [string, boolean, string],
  ],
  media?: KhoaHocMediaRef,
): MultiPartChoiceQuestion {
  const bCode = String(lessonNum).padStart(2, '0');
  const id = `kh_nh_b${bCode}_ds${dsNum}`;
  const labels = ['a', 'b', 'c', 'd'] as const;
  const cleanPrompt = cleanArrows(prompt);

  const builtStatements = labels.map((label, idx) => {
    const [text, isTrue, expl] = statements[idx];
    return {
      id: label,
      label,
      text: cleanArrows(text),
      isTrue,
      points: 0.25,
      explanation: cleanArrows(expl),
    };
  });

  const answerSummary = builtStatements
    .map((s) => `${s.label}) ${s.isTrue ? 'Đúng' : 'Sai'}`)
    .join(', ');

  return {
    id,
    subjectId: 'khoa_hoc',
    topicId,
    lessonId: `kh_sgk_b${lessonNum}`,
    examIds: [`kh_nh_b${bCode}`],
    type: 'multi_part_choice',
    difficulty: 'van_dung',
    prompt: cleanPrompt,
    ...(media ? { imageUrl: media.imageUrl, imageCaption: media.imageCaption } : {}),
    points: 1,
    trueLabel: 'Đúng',
    falseLabel: 'Sai',
    statements: builtStatements,
    hints: {
      step1: TOPIC_HINT_STEP1[topicId],
      step2:
        'Đọc kĩ từng nhận định a, b, c, d và đối chiếu với kiến thức SGK Khoa học 4 để chọn Đúng hoặc Sai.',
      step3: `Đáp án từng ý: ${answerSummary}.`,
    },
    rubricGuide: `Mỗi ý xác định đúng đạt 0,25 điểm (tổng 1,0 điểm): ${answerSummary}.`,
  };
}
