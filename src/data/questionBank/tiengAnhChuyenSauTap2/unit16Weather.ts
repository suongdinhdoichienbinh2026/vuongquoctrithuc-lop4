import {
  CS2_SOURCE_LABEL,
  Cs2QuestionList,
  Cs2Scope,
  cs2Essay,
  cs2Fill,
  cs2Img,
  cs2LetterBlank,
  cs2Match,
  cs2Mc,
  cs2Order,
  cs2TrueFalse,
  gsImg,
} from './helpers';

const U16_THEORY: Cs2Scope = {
  topicId: 'ta_gs_u16',
  lessonId: 'ta_cs2_u16_theory',
  examIds: [],
};

const U16_VG: Cs2Scope = {
  topicId: 'ta_gs_u16',
  lessonId: 'ta_cs2_u16_vocab_gram',
  examIds: [],
};

const U16_RW: Cs2Scope = {
  topicId: 'ta_gs_u16',
  lessonId: 'ta_cs2_u16_read_write',
  examIds: [],
};

const U16_VOCAB_AND_GRAMMAR_GUIDE = [
  `Nguồn: ${CS2_SOURCE_LABEL} — Unit 16: Weather`,
  'I. VOCABULARY (10 từ vựng trọng tâm):',
  '1. weather /ˈweðə(r)/ (n): thời tiết — What is the weather like?',
  '2. cloudy /ˈklaʊdi/ (adj): có mây — It’s cloudy.',
  '3. rainy /ˈreɪni/ (adj): có mưa — It’s rainy.',
  '4. sunny /ˈsʌni/ (adj): có nắng — It’s sunny.',
  '5. windy /ˈwɪndi/ (adj): có gió — It’s windy.',
  '6. snowy /ˈsnəʊi/ (adj): có tuyết — It’s snowy.',
  '7. bakery /ˈbeɪkəri/ (n): tiệm bánh mì — I go to the bakery.',
  '8. bookshop /ˈbʊkʃɒp/ (n): hiệu sách — She goes to the bookshop.',
  '9. food stall /fuːd stɔːl/ (n): quầy đồ ăn — I went to the food stall.',
  '10. water park /ˈwɔːtə pɑːk/ (n): công viên nước — They go to the water park.',
  '',
  'II. GRAMMAR (2 mẫu câu trọng tâm):',
  '1. Hỏi thời tiết trong quá khứ: What was the weather like last + time? → It was + adjective about weather. (VD: What was the weather like last weekend? — It was sunny.)',
  '2. Mời ai đó đi chơi đâu đó: Do you want to go to the + place? → Great! Let’s go. (đồng ý) / Sorry, I can’t. (từ chối). (VD: Do you want to go to the bakery? — Great! Let’s go.)',
  '',
  'III. PHONICS (Trọng âm từ có 2 âm tiết):',
  '• ˈsunny · ˈcloudy · ˈrainy · ˈwindy (trọng âm nhấn vào âm tiết thứ nhất)',
].join('\n');

export const U16_CS2_VOCAB_WORDS = [
  'weather',
  'cloudy',
  'rainy',
  'sunny',
  'windy',
  'snowy',
  'bakery',
  'bookshop',
  'food stall',
  'water park',
];

const EX13_PASSAGE = [
  'Last summer vacation, Ben went to Ha Long Bay with his family. It was sunny but not very hot. His parents sat in the sun and talked. Ben and his younger sister went swimming at the water park. Then, they went to some souvenir shops. They bought a lot of different gifts for their friends. Next, his family went to a food stall for lunch. They ate fish and crab. The food was delicious, but most things were not cheap. They were quite expensive. Finally, they took a lot of photos and went home by bus. After the trip, they felt very happy because they had a great time together.',
].join('\n');

const EX14_PASSAGE = [
  'It was a lovely day yesterday so my classmates decided not to stay at home. In the morning, we went to the cinema to watch films. After that, we went to the shopping centre by bus. Timmy was at the bookshop. He wanted some books. Amy was at the food stall. She wanted some chicken. I and Victoria were at the bakery. She wanted some bread. We had a happy shopping day.',
].join('\n');

export const TIENG_ANH_CS2_UNIT16: Cs2QuestionList = [
  // =========================================================================
  // LESSON 1: I–III THEORY + PHONICS (Exercise 1 & 2)
  // =========================================================================
  cs2LetterBlank(
    U16_THEORY,
    'ta_cs2_u16_ex1_1',
    'Unit 16 · Exercise 1 (1/4): Look at the photo and complete the word with missing letters.',
    's __ n n __',
    'sunny',
    {
      imageUrl: gsImg('u16_sunny'),
      imageCaption: 'Trời có nắng (sunny)',
      contextPassage: U16_VOCAB_AND_GRAMMAR_GUIDE,
    },
  ),
  cs2LetterBlank(
    U16_THEORY,
    'ta_cs2_u16_ex1_2',
    'Unit 16 · Exercise 1 (2/4): Look at the photo and complete the word with missing letters.',
    'c l __ u d __',
    'cloudy',
    {
      imageUrl: gsImg('u16_cloudy'),
      imageCaption: 'Trời có mây (cloudy)',
    },
  ),
  cs2LetterBlank(
    U16_THEORY,
    'ta_cs2_u16_ex1_3',
    'Unit 16 · Exercise 1 (3/4): Look at the photo and complete the word with missing letters.',
    'r __ i n __',
    'rainy',
    {
      imageUrl: gsImg('u16_rainy'),
      imageCaption: 'Trời có mưa (rainy)',
    },
  ),
  cs2LetterBlank(
    U16_THEORY,
    'ta_cs2_u16_ex1_4',
    'Unit 16 · Exercise 1 (4/4): Look at the photo and complete the word with missing letters.',
    'w __ n d __',
    'windy',
    {
      imageUrl: gsImg('u16_windy'),
      imageCaption: 'Trời có gió (windy)',
    },
  ),

  // Exercise 2: Word stress (4 items)
  cs2Mc(
    U16_THEORY,
    'ta_cs2_u16_ex2_1',
    'Unit 16 · Exercise 2 (1/4): Choose the part of the word "SUNNY" that has a stronger sound (trọng âm mạnh hơn).',
    [
      ['a', 'SUN (ˈsunny)'],
      ['b', 'NY (sunˈny)'],
    ],
    'a',
    'Từ "sunny" (/ˈsʌni/) nhấn trọng âm vào âm tiết thứ nhất: SUN.',
  ),
  cs2Mc(
    U16_THEORY,
    'ta_cs2_u16_ex2_2',
    'Unit 16 · Exercise 2 (2/4): Choose the part of the word "CLOUDY" that has a stronger sound (trọng âm mạnh hơn).',
    [
      ['a', 'CLOU (ˈcloudy)'],
      ['b', 'DY (clouˈdy)'],
    ],
    'a',
    'Từ "cloudy" (/ˈklaʊdi/) nhấn trọng âm vào âm tiết thứ nhất: CLOU.',
  ),
  cs2Mc(
    U16_THEORY,
    'ta_cs2_u16_ex2_3',
    'Unit 16 · Exercise 2 (3/4): Choose the part of the word "RAINY" that has a stronger sound (trọng âm mạnh hơn).',
    [
      ['a', 'RAI (ˈrainy)'],
      ['b', 'NY (raiˈny)'],
    ],
    'a',
    'Từ "rainy" (/ˈreɪni/) nhấn trọng âm vào âm tiết thứ nhất: RAI.',
  ),
  cs2Mc(
    U16_THEORY,
    'ta_cs2_u16_ex2_4',
    'Unit 16 · Exercise 2 (4/4): Choose the part of the word "WINDY" that has a stronger sound (trọng âm mạnh hơn).',
    [
      ['a', 'WIN (ˈwindy)'],
      ['b', 'DY (winˈdy)'],
    ],
    'a',
    'Từ "windy" (/ˈwɪndi/) nhấn trọng âm vào âm tiết thứ nhất: WIN.',
  ),

  // =========================================================================
  // LESSON 2: VOCABULARY & GRAMMAR (Exercises 3–10)
  // =========================================================================
  cs2Fill(
    U16_VG,
    'ta_cs2_u16_ex3_fill',
    'Unit 16 · Exercise 3A: Fill in the missing letters to complete 8 words (Viết đầy đủ 8 từ từ gợi ý bị khuyết chữ cái).',
    [
      { label: '1. s_ _ny →', answer: 'sunny' },
      { label: '2. w_nd_ →', answer: 'windy' },
      { label: '3. r_ _ny →', answer: 'rainy' },
      { label: '4. cl_ud_ →', answer: 'cloudy' },
      { label: '5. fo_d st_ll →', answer: 'food stall' },
      { label: '6. b_oksh_p →', answer: 'bookshop' },
      { label: '7. s_perm_rket →', answer: 'supermarket' },
      { label: '8. b_k_ry →', answer: 'bakery' },
    ],
    { difficulty: 'co_ban' },
  ),
  cs2Match(
    U16_VG,
    'ta_cs2_u16_ex3_match',
    'Unit 16 · Exercise 3B: Match each word with the suitable picture (Nối 8 từ vừa hoàn thành với đúng hình minh họa).',
    [
      { leftText: '1. sunny', rightText: 'g. trời nắng', rightImageUrl: gsImg('u16_sunny') },
      { leftText: '2. windy', rightText: 'f. trời gió', rightImageUrl: gsImg('u16_windy') },
      { leftText: '3. rainy', rightText: 'h. trời mưa', rightImageUrl: gsImg('u16_rainy') },
      { leftText: '4. cloudy', rightText: 'e. trời nhiều mây', rightImageUrl: gsImg('u16_cloudy') },
      { leftText: '5. food stall', rightText: 'd. quầy đồ ăn', rightImageUrl: cs2Img('u16_food_stall') },
      { leftText: '6. bookshop', rightText: 'b. hiệu sách', rightImageUrl: gsImg('bookstore') },
      { leftText: '7. supermarket', rightText: 'a. siêu thị', rightImageUrl: gsImg('u10_supermarket') },
      { leftText: '8. bakery', rightText: 'c. tiệm bánh mì', rightImageUrl: gsImg('bakery') },
    ],
    {
      leftColumnTitle: 'Từ vựng',
      rightColumnTitle: 'Tranh minh họa',
    },
  ),

  // Exercise 4: Pick out redundant letter (5 items)
  cs2Fill(
    U16_VG,
    'ta_cs2_u16_ex4',
    'Unit 16 · Exercise 4: Pick out a redundant letter to make the correct word (Bỏ 1 chữ cái thừa và viết lại từ đúng).',
    [
      { label: '1. WINDDY →', answer: 'windy' },
      { label: '2. SUPMERMARKET →', answer: 'supermarket' },
      { label: '3. BAEKERY →', answer: 'bakery' },
      { label: '4. FOOD STALLR →', answer: 'food stall' },
      { label: '5. RAINNY →', answer: 'rainy' },
    ],
    { difficulty: 'co_ban' },
  ),

  // Exercise 5: Look at picture and Tick ✓ or Cross ✗ (5 items)
  cs2Mc(
    U16_VG,
    'ta_cs2_u16_ex5_1',
    'Unit 16 · Exercise 5 (1/5): Look at the picture and tick (✓) or cross (✗): "It’s sunny today."',
    [
      ['a', '✓ Đúng (Tick)'],
      ['b', '✗ Sai (Cross)'],
    ],
    'a',
    'Tranh vẽ trời nắng rực rỡ → It’s sunny today là Đúng (✓).',
    { imageUrl: gsImg('u16_sunny'), imageCaption: 'It’s sunny today.' },
  ),
  cs2Mc(
    U16_VG,
    'ta_cs2_u16_ex5_2',
    'Unit 16 · Exercise 5 (2/5): Look at the picture and tick (✓) or cross (✗): "It’s windy today."',
    [
      ['a', '✓ Đúng (Tick)'],
      ['b', '✗ Sai (Cross)'],
    ],
    'b',
    'Tranh vẽ trời đang mưa (rainy), không phải windy → Sai (✗).',
    { imageUrl: gsImg('u16_rainy'), imageCaption: 'It’s windy today.' },
  ),
  cs2Mc(
    U16_VG,
    'ta_cs2_u16_ex5_3',
    'Unit 16 · Exercise 5 (3/5): Look at the picture and tick (✓) or cross (✗): "It was a snowy day."',
    [
      ['a', '✓ Đúng (Tick)'],
      ['b', '✗ Sai (Cross)'],
    ],
    'a',
    'Tranh vẽ tuyết rơi dày (snowy) → Đúng (✓).',
    { imageUrl: cs2Img('u16_snowy'), imageCaption: 'It was a snowy day.' },
  ),
  cs2Mc(
    U16_VG,
    'ta_cs2_u16_ex5_4',
    'Unit 16 · Exercise 5 (4/5): Look at the picture and tick (✓) or cross (✗): "It’s a rainy day."',
    [
      ['a', '✓ Đúng (Tick)'],
      ['b', '✗ Sai (Cross)'],
    ],
    'b',
    'Tranh vẽ đám mây thổi gió (windy), không phải rainy → Sai (✗).',
    { imageUrl: gsImg('u16_windy'), imageCaption: 'It’s a rainy day.' },
  ),
  cs2Mc(
    U16_VG,
    'ta_cs2_u16_ex5_5',
    'Unit 16 · Exercise 5 (5/5): Look at the picture and tick (✓) or cross (✗): "It’s cloudy in Sapa."',
    [
      ['a', '✓ Đúng (Tick)'],
      ['b', '✗ Sai (Cross)'],
    ],
    'a',
    'Tranh vẽ bầu trời nhiều mây (cloudy) → Đúng (✓).',
    { imageUrl: gsImg('u16_cloudy'), imageCaption: 'It’s cloudy in Sapa.' },
  ),

  // Exercise 6: Unscramble 10 words
  cs2Fill(
    U16_VG,
    'ta_cs2_u16_ex6',
    'Unit 16 · Exercise 6: Unscramble the following words (Sắp xếp chữ cái thành 10 từ vựng chủ đề Thời tiết & Địa điểm).',
    [
      { label: '1. nysun →', answer: 'sunny' },
      { label: '2. nyira →', answer: 'rainy' },
      { label: '3. dyinw →', answer: 'windy' },
      { label: '4. dyclou →', answer: 'cloudy' },
      { label: '5. mystor →', answer: 'stormy' },
      { label: '6. ysnwo →', answer: 'snowy' },
      { label: '7. makrepersu →', answer: 'supermarket' },
      { label: '8. rybake →', answer: 'bakery' },
      { label: '9. sophkboo →', answer: 'bookshop' },
      { label: '10. teraw rkpa →', answer: 'water park', accepted: ['waterpark'] },
    ],
    { difficulty: 'co_ban' },
  ),

  // Exercise 7: Match 5 Q&A
  cs2Match(
    U16_VG,
    'ta_cs2_u16_ex7',
    'Unit 16 · Exercise 7: Match each question with a suitable answer.',
    [
      { leftText: '1. What’s the weather like today?', rightText: 'C. It’s sunny.' },
      { leftText: '2. Was it a snowy day last Sunday?', rightText: 'D. No, it wasn’t.' },
      { leftText: '3. Do you want to go to the water park?', rightText: 'E. Sorry, I can’t. It’s rainy today.' },
      { leftText: '4. What was the weather like yesterday?', rightText: 'B. It was a stormy day.' },
      { leftText: '5. Do you want to go to the shopping centre?', rightText: 'A. Great! Let’s go.' },
    ],
    {
      leftColumnTitle: 'Questions',
      rightColumnTitle: 'Answers',
    },
  ),

  // Exercise 8: Look at the picture and answer the question (8 items)
  cs2Fill(
    U16_VG,
    'ta_cs2_u16_ex8_1',
    'Unit 16 · Exercise 8 (1/8): Look at the picture and complete the answer.',
    [
      {
        label: '1. What was the weather like? — It was a ____ day.',
        answer: 'rainy',
        accepted: ['It was a rainy day.'],
      },
    ],
    { imageUrl: gsImg('u16_rainy'), imageCaption: 'Trời mưa (rainy)' },
  ),
  cs2Fill(
    U16_VG,
    'ta_cs2_u16_ex8_2',
    'Unit 16 · Exercise 8 (2/8): Look at the picture and complete the answer.',
    [
      {
        label: '2. What is the weather like? — It is ____.',
        answer: 'sunny',
        accepted: ['It is sunny.'],
      },
    ],
    { imageUrl: gsImg('u16_sunny'), imageCaption: 'Trời nắng (sunny)' },
  ),
  cs2Fill(
    U16_VG,
    'ta_cs2_u16_ex8_3',
    'Unit 16 · Exercise 8 (3/8): Look at the picture and complete the answer.',
    [
      {
        label: '3. What was the weather like? — It ____ day.',
        answer: 'was a windy',
        accepted: ['It was a windy day.'],
      },
    ],
    { imageUrl: gsImg('u16_windy'), imageCaption: 'Trời nhiều gió (windy)' },
  ),
  cs2Fill(
    U16_VG,
    'ta_cs2_u16_ex8_4',
    'Unit 16 · Exercise 8 (4/8): Look at the picture and complete the answer.',
    [
      {
        label: '4. What is the weather like? — It ____.',
        answer: 'is cloudy',
        accepted: ['It is cloudy.'],
      },
    ],
    { imageUrl: gsImg('u16_cloudy'), imageCaption: 'Trời nhiều mây (cloudy)' },
  ),
  cs2Fill(
    U16_VG,
    'ta_cs2_u16_ex8_5',
    'Unit 16 · Exercise 8 (5/8): Look at the picture (thumbs up = đồng ý) and complete the answer.',
    [
      {
        label: '5. Do you want to go to the bookshop? — ____! Let’s go.',
        answer: 'Great',
        accepted: ['Great!', "Great! Let's go."],
      },
    ],
    { imageUrl: cs2Img('u16_bookshop_yes'), imageCaption: 'Hiệu sách + đồng ý (✓)' },
  ),
  cs2Fill(
    U16_VG,
    'ta_cs2_u16_ex8_6',
    'Unit 16 · Exercise 8 (6/8): Look at the picture (thumbs down = từ chối) and complete the answer.',
    [
      {
        label: '6. Do you want to go to the bakery? — Sorry, I ____.',
        answer: "can't",
        accepted: ['cannot', "Sorry, I can't."],
      },
    ],
    { imageUrl: cs2Img('u16_bakery_no'), imageCaption: 'Tiệm bánh mì + từ chối (✗)' },
  ),
  cs2Fill(
    U16_VG,
    'ta_cs2_u16_ex8_7',
    'Unit 16 · Exercise 8 (7/8): Look at the picture (thumbs down = từ chối) and answer the question.',
    [
      {
        label: '7. Do you want to go to the food stall?',
        answer: "Sorry, I can't.",
        accepted: ['Sorry, I cannot.'],
      },
    ],
    { imageUrl: cs2Img('u16_food_stall_no'), imageCaption: 'Quầy đồ ăn + từ chối (✗)' },
  ),
  cs2Fill(
    U16_VG,
    'ta_cs2_u16_ex8_8',
    'Unit 16 · Exercise 8 (8/8): Look at the picture (thumbs up = đồng ý) and answer the question.',
    [
      {
        label: '8. Do you want to go to the supermarket?',
        answer: "Great! Let's go.",
        accepted: ['Great! Let’s go.'],
      },
    ],
    { imageUrl: cs2Img('u16_supermarket_yes'), imageCaption: 'Siêu thị + đồng ý (✓)' },
  ),

  // Exercise 9: Fill blanks using box (5 items)
  cs2Fill(
    U16_VG,
    'ta_cs2_u16_ex9',
    'Unit 16 · Exercise 9: Read and fill in the blanks by using the words in the box.',
    [
      { label: '1. I want to buy some books. Let’s go to the ____.', answer: 'bookshop' },
      { label: '2. It’s ____ today. Let’s go to the water park.', answer: 'sunny' },
      { label: '3. Linda feels hungry so she goes to the ____ to buy some bread.', answer: 'bakery' },
      { label: '4. It’s a ____ day. My mother doesn’t let us play outside.', answer: 'rainy' },
      { label: '5. It’s ____. It’s very cold outside.', answer: 'snowy' },
    ],
    {
      expression: 'Box: snowy · bookshop · rainy · sunny · bakery',
    },
  ),

  // Exercise 10: 10 MCQs
  cs2Mc(
    U16_VG,
    'ta_cs2_u16_ex10_1',
    'Unit 16 · Exercise 10 (1/10): What ____ the weather like today?',
    [
      ['a', 'is'],
      ['b', 'was'],
      ['c', 'are'],
      ['d', 'were'],
    ],
    'a',
    '"today" là hiện tại, "the weather" là danh từ không đếm được → dùng "is".',
  ),
  cs2Mc(
    U16_VG,
    'ta_cs2_u16_ex10_2',
    'Unit 16 · Exercise 10 (2/10): What ____ the weather like last weekend?',
    [
      ['a', 'is'],
      ['b', 'was'],
      ['c', 'are'],
      ['d', 'were'],
    ],
    'b',
    '"last weekend" là quá khứ → dùng "was".',
  ),
  cs2Mc(
    U16_VG,
    'ta_cs2_u16_ex10_3',
    'Unit 16 · Exercise 10 (3/10): It was rainy ____.',
    [
      ['a', 'today'],
      ['b', 'Sunday'],
      ['c', 'yesterday'],
      ['d', 'Monday'],
    ],
    'c',
    'Động từ quá khứ "was" đi với trạng từ quá khứ "yesterday" (hôm qua).',
  ),
  cs2Mc(
    U16_VG,
    'ta_cs2_u16_ex10_4',
    'Unit 16 · Exercise 10 (4/10): Kate ____ at the bookshop last week.',
    [
      ['a', 'is'],
      ['b', 'was'],
      ['c', 'are'],
      ['d', 'were'],
    ],
    'b',
    '"last week" ở thì quá khứ đơn, chủ ngữ số ít "Kate" → dùng "was".',
  ),
  cs2Mc(
    U16_VG,
    'ta_cs2_u16_ex10_5',
    'Unit 16 · Exercise 10 (5/10): Let’s ____ to the food stall. I am so hungry.',
    [
      ['a', 'go'],
      ['b', 'goes'],
      ['c', 'going'],
      ['d', 'went'],
    ],
    'a',
    'Cấu trúc đề nghị: Let’s + V-nguyên thể → Let’s go.',
  ),
  cs2Mc(
    U16_VG,
    'ta_cs2_u16_ex10_6',
    'Unit 16 · Exercise 10 (6/10): ____ you want to go to the bakery? — Great! Let’s go.',
    [
      ['a', 'Do'],
      ['b', 'Does'],
      ['c', 'Did'],
      ['d', 'Done'],
    ],
    'a',
    'Lời mời với chủ ngữ "you": Do you want to go to...?',
  ),
  cs2Mc(
    U16_VG,
    'ta_cs2_u16_ex10_7',
    'Unit 16 · Exercise 10 (7/10): ____ he want to go to the swimming pool?',
    [
      ['a', 'Do'],
      ['b', 'Does'],
      ['c', 'Is'],
      ['d', 'Done'],
    ],
    'b',
    'Chủ ngữ "he" và động từ thường "want" → dùng trợ động từ "Does".',
  ),
  cs2Mc(
    U16_VG,
    'ta_cs2_u16_ex10_8',
    'Unit 16 · Exercise 10 (8/10): Do you want to ____ to the water park with me?',
    [
      ['a', 'go'],
      ['b', 'going'],
      ['c', 'goes'],
      ['d', 'went'],
    ],
    'a',
    'Cấu trúc: want to + V-nguyên thể → want to go.',
  ),
  cs2Mc(
    U16_VG,
    'ta_cs2_u16_ex10_9',
    'Unit 16 · Exercise 10 (9/10): Do you want to go to the ____? I want to buy some clothes.',
    [
      ['a', 'bakery'],
      ['b', 'bookshop'],
      ['c', 'food stall'],
      ['d', 'shopping centre'],
    ],
    'd',
    'Mua quần áo (buy some clothes) thì đi đến trung tâm thương mại (shopping centre).',
  ),
  cs2Mc(
    U16_VG,
    'ta_cs2_u16_ex10_10',
    'Unit 16 · Exercise 10 (10/10): Sorry, I ____. I’m doing my homework.',
    [
      ['a', 'can'],
      ['b', 'can’t'],
      ['c', 'could'],
      ['d', 'couldn’t'],
    ],
    'b',
    'Câu từ chối lịch sự: Sorry, I can’t.',
  ),

  // =========================================================================
  // LESSON 3: REORDERING, DIALOGUE, READING & WRITING (Exercises 11–15)
  // =========================================================================
  cs2Order(
    U16_RW,
    'ta_cs2_u16_ex11_1',
    'Unit 16 · Exercise 11 (1/5): Reorder the words to make a complete sentence.',
    ['the', 'like', 'weather', 'today', 'What', 'is', '?'],
    'What is the weather like today?',
  ),
  cs2Order(
    U16_RW,
    'ta_cs2_u16_ex11_2',
    'Unit 16 · Exercise 11 (2/5): Reorder the words to make a complete sentence.',
    ['today', 'It', 'sunny', 'is', '.'],
    'It is sunny today.',
    { acceptedSentences: ["It's sunny today."] },
  ),
  cs2Order(
    U16_RW,
    'ta_cs2_u16_ex11_3',
    'Unit 16 · Exercise 11 (3/5): Reorder the words to make a complete sentence.',
    ['bookshop', 'Do', 'the', 'you', 'to', 'go', 'to', 'want', '?'],
    'Do you want to go to the bookshop?',
  ),
  cs2Order(
    U16_RW,
    'ta_cs2_u16_ex11_4',
    'Unit 16 · Exercise 11 (4/5): Reorder the words to make a complete sentence.',
    ['water', "Let's", 'park', 'go', 'to', 'the', '.'],
    "Let's go to the water park.",
  ),
  cs2Order(
    U16_RW,
    'ta_cs2_u16_ex11_5',
    'Unit 16 · Exercise 11 (5/5): Reorder the words to make a complete sentence.',
    ["can't", 'day', 'I', 'all', 'play', 'outside', 'rainy', 'because', "it's", '.'],
    "I can't play outside because it's rainy all day.",
  ),

  // Exercise 12: Dialogue ordering (7 lines)
  cs2Order(
    U16_RW,
    'ta_cs2_u16_ex12',
    'Unit 16 · Exercise 12: Read and number the sentences in the correct order (Sắp xếp 7 lời thoại về chuyến đi cuối tuần trước).',
    [
      'I went to Phu Quoc island with my family.',
      'I went to the countryside with my parents.',
      'What was the weather like?',
      'No, it wasn’t. It rained all day, so we stayed at home.',
      'It’s windy and sunny. How about you?',
      'Hi, Tony. Where were you last weekend?',
      'Was it sunny there?',
    ],
    'Hi, Tony. Where were you last weekend? I went to Phu Quoc island with my family. What was the weather like? It’s windy and sunny. How about you? I went to the countryside with my parents. Was it sunny there? No, it wasn’t. It rained all day, so we stayed at home.',
    {
      instruction: 'Bấm lần lượt vào từng câu theo thứ tự từ 1 đến 7 để hoàn chỉnh hội thoại.',
      points: 2,
      hint1: 'Lời chào mở đầu: "Hi, Tony. Where were you last weekend?"',
      hint2: 'Thứ tự: F → A → C → E → B → G → D.',
    },
  ),

  // Exercise 13: True / False (Ha Long Bay)
  cs2TrueFalse(
    U16_RW,
    'ta_cs2_u16_ex13',
    'Unit 16 · Exercise 13: Read the text about Ben’s trip to Ha Long Bay and decide True (T) or False (F).',
    EX13_PASSAGE,
    [
      ['The weather is very hot and sunny.', false, 'Đoạn văn viết: "It was sunny but not very hot." → False.'],
      ['Ben and his sister went to the water park.', true, 'Đoạn văn viết: "Ben and his younger sister went swimming at the water park." → True.'],
      ['They have lunch at a food stall.', true, 'Đoạn văn viết: "Next, his family went to a food stall for lunch." → True.'],
      ['All the food was very cheap.', false, 'Đoạn văn viết: "most things were not cheap. They were quite expensive." → False.'],
      ['His family had a good time together.', true, 'Đoạn văn viết: "they had a great time together." → True.'],
    ],
  ),

  // Exercise 14: Read and complete the sentences (5 items)
  cs2Fill(
    U16_RW,
    'ta_cs2_u16_ex14',
    'Unit 16 · Exercise 14: Read the text and complete the sentences.',
    [
      { label: '1. It was a ____ day.', answer: 'lovely' },
      { label: '2. They went to the cinema to ____.', answer: 'watch films' },
      { label: '3. Timmy was at the ____.', answer: 'bookshop' },
      { label: '4. Amy was ____.', answer: 'at the food stall' },
      { label: '5. Victoria ____.', answer: 'was at the bakery' },
    ],
    {
      contextPassage: EX14_PASSAGE,
      difficulty: 'van_dung',
    },
  ),

  // Exercise 15: Guided writing
  cs2Essay(
    U16_RW,
    'ta_cs2_u16_ex15',
    'Unit 16 · Exercise 15: Write about your family’s shopping day (Viết đoạn văn về một ngày đi mua sắm của gia đình em).',
    {
      contextPassage: [
        'You may use the following questions as cues:',
        '- What’s the weather like today?',
        '- Where do your family go?',
        '- What do your family’s members want to buy?',
      ].join('\n'),
      criteria: [
        {
          id: 'c1',
          label: 'Miêu tả thời tiết (sunny, cloudy, windy, rainy, weather...)',
          points: 1,
          keywords: ['weather', 'sunny', 'cloudy', 'windy', 'rainy', 'lovely'],
        },
        {
          id: 'c2',
          label: 'Nêu các địa điểm mua sắm (shopping centre, bookshop, bakery, food stall, supermarket)',
          points: 1,
          keywords: ['shopping centre', 'bookshop', 'bakery', 'food stall', 'supermarket'],
        },
        {
          id: 'c3',
          label: 'Nêu các món đồ mỗi thành viên muốn mua (want to buy...)',
          points: 1,
          keywords: ['buy', 'want', 'bread', 'books', 'clothes', 'chicken', 'family'],
        },
      ],
      modelAnswer:
        'It is sunny and cool today, so my family goes to the shopping centre. First, I go to the bookshop because I want to buy some comic books. Next, my mother goes to the bakery to buy some bread and cakes. My father goes to the supermarket to buy fruit and milk. After that, we go to the food stall to eat chicken and noodles. We have a very happy shopping day.',
      hint1: 'Bắt đầu bằng câu tả thời tiết hôm nay (It is sunny / cool today...).',
      hint2: 'Kể tên các cửa hàng cả nhà ghé qua (bookshop, bakery, supermarket, food stall) và món đồ muốn mua.',
    },
  ),
];
