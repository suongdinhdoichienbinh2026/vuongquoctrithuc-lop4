import {
  CS2_SOURCE_LABEL,
  Cs2QuestionList,
  Cs2Scope,
  cs2Fill,
  cs2Match,
  cs2Mc,
  cs2Order,
} from './helpers';

const SCOPE_TY4: Cs2Scope = {
  topicId: 'ta_gs_r4',
  lessonId: 'ta_cs2_r4_ty4',
  examIds: ['ta_cs2_exam_ty4'],
};

const TY4_PASSAGE = [
  `Nguồn: ${CS2_SOURCE_LABEL} — Test Yourself IV (Part VII)`,
  'My name is Sofia. Today is Sunday so my family has a lot of activities. In the morning, we clean the house, wash the clothes and go to the supermarket. In the afternoon, my mother has time to read her favourite book. My father and I water the plants and listen to our favourite songs. My little sister watches TV. In the evening, I help my mother with the cooking and we have dinner together.',
].join('\n');

export const TIENG_ANH_CS2_TEST_YOURSELF_4: Cs2QuestionList = [
  // =========================================================================
  // PART I: Circle the word which is stressed differently (5 MCQs)
  // =========================================================================
  cs2Mc(
    SCOPE_TY4,
    'ta_cs2_ty4_p1_1',
    '[Test Yourself IV — Part I.1] Circle the word which is stressed differently (Chọn từ có trọng âm khác).',
    [
      ['a', 'cloudy'],
      ['b', 'campsite'],
      ['c', 'snowy'],
      ['d', 'behind'],
    ],
    'd',
    '"behind" /bɪˈhaɪnd/ nhấn trọng âm 2; còn cloudy /ˈklaʊdi/, campsite /ˈkæmpsaɪt/, snowy /ˈsnəʊi/ nhấn trọng âm 1.',
  ),
  cs2Mc(
    SCOPE_TY4,
    'ta_cs2_ty4_p1_2',
    '[Test Yourself IV — Part I.2] Circle the word which is stressed differently (Chọn từ có trọng âm khác).',
    [
      ['a', 'sunny'],
      ['b', 'rainy'],
      ['c', 'between'],
      ['d', 'visit'],
    ],
    'c',
    '"between" /bɪˈtwiːn/ nhấn trọng âm 2; còn sunny, rainy, visit nhấn trọng âm 1.',
  ),
  cs2Mc(
    SCOPE_TY4,
    'ta_cs2_ty4_p1_3',
    '[Test Yourself IV — Part I.3] Circle the word which is stressed differently (Chọn từ có trọng âm khác).',
    [
      ['a', 'become'],
      ['b', 'bookshop'],
      ['c', 'email'],
      ['d', 'bakery'],
    ],
    'a',
    '"become" /bɪˈkʌm/ nhấn trọng âm 2; còn bookshop, email, bakery nhấn trọng âm 1.',
  ),
  cs2Mc(
    SCOPE_TY4,
    'ta_cs2_ty4_p1_4',
    '[Test Yourself IV — Part I.4] Circle the word which is stressed differently (Chọn từ có trọng âm khác).',
    [
      ['a', 'behind'],
      ['b', 'canteen'],
      ['c', 'supermarket'],
      ['d', 'before'],
    ],
    'c',
    '"supermarket" /ˈsuːpəmɑːkɪt/ nhấn trọng âm 1; còn behind, canteen, before nhấn trọng âm 2.',
  ),
  cs2Mc(
    SCOPE_TY4,
    'ta_cs2_ty4_p1_5',
    '[Test Yourself IV — Part I.5] Circle the word which is stressed differently (Chọn từ có trọng âm khác).',
    [
      ['a', 'windy'],
      ['b', 'weather'],
      ['c', 'loudly'],
      ['d', 'apply'],
    ],
    'd',
    '"apply" /əˈplaɪ/ nhấn trọng âm 2; còn windy, weather, loudly nhấn trọng âm 1.',
  ),

  // =========================================================================
  // PART II: Circle the odd one out (5 MCQs)
  // =========================================================================
  cs2Mc(
    SCOPE_TY4,
    'ta_cs2_ty4_p2_1',
    '[Test Yourself IV — Part II.1] Circle the odd one out (Chọn từ khác loại).',
    [
      ['a', 'rainy'],
      ['b', 'weather'],
      ['c', 'windy'],
      ['d', 'cloudy'],
    ],
    'b',
    '"weather" (thời tiết) là danh từ, còn rainy, windy, cloudy là tính từ miêu tả thời tiết.',
  ),
  cs2Mc(
    SCOPE_TY4,
    'ta_cs2_ty4_p2_2',
    '[Test Yourself IV — Part II.2] Circle the odd one out (Chọn từ khác loại).',
    [
      ['a', 'left'],
      ['b', 'right'],
      ['c', 'stop'],
      ['d', 'around'],
    ],
    'c',
    '"stop" (dừng lại) là động từ, còn left, right, around chỉ phương hướng/vị trí.',
  ),
  cs2Mc(
    SCOPE_TY4,
    'ta_cs2_ty4_p2_3',
    '[Test Yourself IV — Part II.3] Circle the odd one out (Chọn từ khác loại).',
    [
      ['a', 'behind'],
      ['b', 'skirt'],
      ['c', 'T-shirt'],
      ['d', 'pen'],
    ],
    'a',
    '"behind" (ở phía sau) là giới từ chỉ vị trí, còn skirt, T-shirt, pen là danh từ chỉ đồ vật.',
  ),
  cs2Mc(
    SCOPE_TY4,
    'ta_cs2_ty4_p2_4',
    '[Test Yourself IV — Part II.4] Circle the odd one out (Chọn từ khác loại).',
    [
      ['a', 'giraffes'],
      ['b', 'lions'],
      ['c', 'hippo'],
      ['d', 'crocodiles'],
    ],
    'c',
    '"hippo" là danh từ số ít, còn giraffes, lions, crocodiles đều ở dạng số nhiều.',
  ),
  cs2Mc(
    SCOPE_TY4,
    'ta_cs2_ty4_p2_5',
    '[Test Yourself IV — Part II.5] Circle the odd one out (Chọn từ khác loại).',
    [
      ['a', 'campfire'],
      ['b', 'dance'],
      ['c', 'story'],
      ['d', 'tent'],
    ],
    'b',
    '"dance" (nhảy múa) là động từ, còn campfire, story, tent là các danh từ.',
  ),

  // =========================================================================
  // PART III: Read and circle the correct answers (10 MCQs)
  // =========================================================================
  cs2Mc(
    SCOPE_TY4,
    'ta_cs2_ty4_p3_1',
    '[Test Yourself IV — Part III.1] What ________ the weather like last weekend?',
    [
      ['a', 'is'],
      ['b', 'was'],
      ['c', 'are'],
      ['d', 'were'],
    ],
    'b',
    'Có "last weekend" (cuối tuần trước) và chủ ngữ không đếm được "the weather" → dùng "was".',
  ),
  cs2Mc(
    SCOPE_TY4,
    'ta_cs2_ty4_p3_2',
    "[Test Yourself IV — Part III.2] Let's ________ to the bakery. I am so hungry.",
    [
      ['a', 'go'],
      ['b', 'goes'],
      ['c', 'going'],
      ['d', 'went'],
    ],
    'a',
    'Sau "Let\'s" luôn dùng động từ nguyên mẫu không to: "Let\'s go".',
  ),
  cs2Mc(
    SCOPE_TY4,
    'ta_cs2_ty4_p3_3',
    '[Test Yourself IV — Part III.3] How can I get to the shopping ________?',
    [
      ['a', 'shop'],
      ['b', 'bakery'],
      ['c', 'centre'],
      ['d', 'gym'],
    ],
    'c',
    'Cụm danh từ đúng: "shopping centre" (trung tâm mua sắm).',
  ),
  cs2Mc(
    SCOPE_TY4,
    'ta_cs2_ty4_p3_4',
    '[Test Yourself IV — Part III.4] ________ straight.',
    [
      ['a', 'Turn'],
      ['b', 'Go'],
      ['c', 'Stop'],
      ['d', 'Cross'],
    ],
    'b',
    'Cụm chỉ đường đúng: "Go straight" (Đi thẳng).',
  ),
  cs2Mc(
    SCOPE_TY4,
    'ta_cs2_ty4_p3_5',
    '[Test Yourself IV — Part III.5] How ________ is this T-shirt?',
    [
      ['a', 'many'],
      ['b', 'much'],
      ['c', 'does'],
      ['d', 'do'],
    ],
    'b',
    'Hỏi giá tiền dùng "How much": "How much is this T-shirt?".',
  ),
  cs2Mc(
    SCOPE_TY4,
    'ta_cs2_ty4_p3_6',
    '[Test Yourself IV — Part III.6] ________ is the bakery?',
    [
      ['a', 'How'],
      ['b', 'Where'],
      ['c', 'When'],
      ['d', 'Why'],
    ],
    'b',
    'Hỏi vị trí của tiệm bánh dùng "Where": "Where is the bakery?".',
  ),
  cs2Mc(
    SCOPE_TY4,
    'ta_cs2_ty4_p3_7',
    '[Test Yourself IV — Part III.7] Why do you like birds? — Because they ________.',
    [
      ['a', 'strong'],
      ['b', 'run quickly'],
      ['c', 'sing merrily'],
      ['d', 'dance beautifully'],
    ],
    'c',
    'Loài chim hót vui vẻ: "Because they sing merrily."',
  ),
  cs2Mc(
    SCOPE_TY4,
    'ta_cs2_ty4_p3_8',
    '[Test Yourself IV — Part III.8] These lions are roaring ________.',
    [
      ['a', 'quickly'],
      ['b', 'loudly'],
      ['c', 'beautifully'],
      ['d', 'merrily'],
    ],
    'b',
    'Sư tử gầm rất to: "roaring loudly".',
  ),
  cs2Mc(
    SCOPE_TY4,
    'ta_cs2_ty4_p3_9',
    '[Test Yourself IV — Part III.9] She is ________ hide-and-seek.',
    [
      ['a', 'playing'],
      ['b', 'singing'],
      ['c', 'dancing'],
      ['d', 'taking'],
    ],
    'a',
    'Cụm từ đúng: "playing hide-and-seek" (đang chơi trốn tìm).',
  ),
  cs2Mc(
    SCOPE_TY4,
    'ta_cs2_ty4_p3_10',
    '[Test Yourself IV — Part III.10] Mr. Long is putting up a ________.',
    [
      ['a', 'tent'],
      ['b', 'campfire'],
      ['c', 'story'],
      ['d', 'photo'],
    ],
    'a',
    'Cụm từ đúng: "putting up a tent" (đang dựng lều).',
  ),

  // =========================================================================
  // PART IV: Match each question with a suitable answer (5 pairs)
  // =========================================================================
  cs2Match(
    SCOPE_TY4,
    'ta_cs2_ty4_p4',
    '[Test Yourself IV — Part IV] Match each question with a suitable answer (Nối câu hỏi với câu trả lời phù hợp).',
    [
      { leftText: '1. What was the weather like?', rightText: "It's sunny." },
      { leftText: '2. Why do you like peacocks?', rightText: 'Because they dance beautifully.' },
      { leftText: '3. Is this T-shirt 50,000 dong?', rightText: "No. It's only 30,000 dong." },
      { leftText: '4. Can you tell me how to get there?', rightText: 'Go straight and turn right.' },
      { leftText: '5. Are they playing tug of war?', rightText: 'No. They are playing card games.' },
    ],
    {
      leftColumnTitle: 'Questions',
      rightColumnTitle: 'Answers',
    },
  ),

  // =========================================================================
  // PART V: Find mistakes and correct them (5 items)
  // =========================================================================
  cs2Fill(
    SCOPE_TY4,
    'ta_cs2_ty4_p5',
    '[Test Yourself IV — Part V] Find the mistake in each sentence and rewrite the correct sentence (Tìm lỗi sai và viết lại câu đúng).',
    [
      {
        label: '1. I went to Phu Quoc island with my family today.',
        answer: 'I go to Phu Quoc island with my family today.',
        accepted: [
          'go',
          'I am going to Phu Quoc island with my family today.',
          'I went to Phu Quoc island with my family yesterday.',
        ],
      },
      {
        label: '2. How can I gets to the cinema?',
        answer: 'How can I get to the cinema?',
        accepted: ['get'],
      },
      {
        label: '3. How much is the skirts?',
        answer: 'How much is the skirt?',
        accepted: ['skirt', 'How much are the skirts?'],
      },
      {
        label: '4. Giraffes has long necks and legs.',
        answer: 'Giraffes have long necks and legs.',
        accepted: ['have'],
      },
      {
        label: '5. Linda are taking photos.',
        answer: 'Linda is taking photos.',
        accepted: ['is'],
      },
    ],
    {
      difficulty: 'van_dung',
      hint1: 'Kiểm tra thì của động từ (today → go), động từ nguyên mẫu sau "can" (get), số ít/số nhiều (is + skirt, Giraffes + have, Linda + is).',
    },
  ),

  // =========================================================================
  // PART VI: Reorder the words to make complete sentences (5 items)
  // =========================================================================
  cs2Order(
    SCOPE_TY4,
    'ta_cs2_ty4_p6_1',
    '[Test Yourself IV — Part VI.1] Reorder the words to make a complete sentence.',
    ['pet shop', 'Do', 'the', 'you', 'to', 'go', 'to', 'want', '?'],
    'Do you want to go to the pet shop?',
    { translationHint: 'Bạn có muốn đi đến cửa hàng thú cưng không?' },
  ),
  cs2Order(
    SCOPE_TY4,
    'ta_cs2_ty4_p6_2',
    '[Test Yourself IV — Part VI.2] Reorder the words to make a complete sentence.',
    ['campsite', 'How', 'the', 'can', 'to', 'I', 'get', '?'],
    'How can I get to the campsite?',
    { translationHint: 'Tôi có thể đi đến khu cắm trại bằng cách nào?' },
  ),
  cs2Order(
    SCOPE_TY4,
    'ta_cs2_ty4_p6_3',
    '[Test Yourself IV — Part VI.3] Reorder the words to make a complete sentence.',
    ['near', 'the', 'gift', 'bookshop', 'shop', 'is', 'The', '.'],
    'The bookshop is near the gift shop.',
    {
      acceptedSentences: ['The gift shop is near the bookshop.'],
      translationHint: 'Hiệu sách ở gần cửa hàng quà tặng.',
    },
  ),
  cs2Order(
    SCOPE_TY4,
    'ta_cs2_ty4_p6_4',
    '[Test Yourself IV — Part VI.4] Reorder the words to make a complete sentence.',
    ['running', 'Those', 'quickly', 'giraffes', 'are', '.'],
    'Those giraffes are running quickly.',
    { translationHint: 'Những con hươu cao cổ kia đang chạy rất nhanh.' },
  ),
  cs2Order(
    SCOPE_TY4,
    'ta_cs2_ty4_p6_5',
    '[Test Yourself IV — Part VI.5] Reorder the words to make a complete sentence.',
    ['dancing', 'He', 'is', 'around', 'campfire', 'the', '.'],
    'He is dancing around the campfire.',
    { translationHint: 'Cậu ấy đang nhảy múa quanh đống lửa trại.' },
  ),

  // =========================================================================
  // PART VII: Read and answer the question (5 items)
  // =========================================================================
  cs2Fill(
    SCOPE_TY4,
    'ta_cs2_ty4_p7',
    "[Test Yourself IV — Part VII] Read the passage about Sofia's Sunday and answer the questions.",
    [
      {
        label: '1. What do they do in the morning?',
        answer: 'They clean the house, wash the clothes and go to the supermarket.',
        accepted: [
          'They clean the house, wash the clothes, and go to the supermarket.',
          'In the morning, they clean the house, wash the clothes and go to the supermarket.',
        ],
      },
      {
        label: '2. What does her father do in the afternoon?',
        answer: 'He waters the plants and listens to his favourite songs.',
        accepted: [
          'He waters the plants and listens to his favorite songs.',
          'He waters the plants and listens to their favourite songs.',
          'Her father waters the plants and listens to his favourite songs.',
        ],
      },
      {
        label: '3. What does her mother do in the afternoon?',
        answer: 'She reads her favourite book.',
        accepted: [
          'She reads her favorite book.',
          'She has time to read her favourite book.',
          'Her mother reads her favourite book.',
        ],
      },
      {
        label: '4. Does her sister read books in the evening?',
        answer: "No, she doesn't.",
        accepted: ['No, she does not.'],
      },
      {
        label: '5. Does Sofia help her mother with the cooking?',
        answer: 'Yes, she does.',
      },
    ],
    {
      contextPassage: TY4_PASSAGE,
      difficulty: 'van_dung',
      hint1: 'Chú ý chia động từ ngôi thứ 3 số ít (waters, listens, reads) khi trả lời về bố và mẹ Sofia.',
    },
  ),
];
