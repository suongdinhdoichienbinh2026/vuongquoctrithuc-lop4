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
  gsImg,
} from './helpers';

const U15_THEORY: Cs2Scope = {
  topicId: 'ta_gs_u15',
  lessonId: 'ta_cs2_u15_theory',
  examIds: [],
};

const U15_VG: Cs2Scope = {
  topicId: 'ta_gs_u15',
  lessonId: 'ta_cs2_u15_vocab_gram',
  examIds: [],
};

const U15_RW: Cs2Scope = {
  topicId: 'ta_gs_u15',
  lessonId: 'ta_cs2_u15_read_write',
  examIds: [],
};

const U15_VOCAB_AND_GRAMMAR_GUIDE = [
  `Nguồn: ${CS2_SOURCE_LABEL} — Unit 15: My Family’s Weekends`,
  'I. VOCABULARY (8 từ vựng trọng tâm):',
  '1. cinema /ˈsɪnəmə/ (n): rạp chiếu phim — We go to the cinema today.',
  '2. shopping centre /ˈʃɒpɪŋ sentə(r)/ (n): trung tâm thương mại — My mom goes to the shopping centre every weekend.',
  '3. sports centre /ˈspɔːts sentə(r)/ (n): trung tâm thể thao — My dad goes to the sports centre on Saturdays.',
  '4. swimming pool /ˈswɪmɪŋ puːl/ (n): bể bơi — I go to the swimming pool.',
  '5. meal /miːl/ (n): bữa ăn — My dad cooks meals for us.',
  '6. yoga /ˈjəʊɡə/ (n): tập yo-ga — I do yoga in the morning.',
  '7. tennis /ˈtenɪs/ (n): môn quần vợt — I can’t play tennis.',
  '8. film /fɪlm/ (n): phim — We watch a film at noon.',
  '',
  'II. GRAMMAR (2 mẫu câu trọng tâm):',
  '1. Hỏi ai đó đi đâu vào thứ Bảy/Chủ nhật: Where does he/ she go on Saturdays/ Sundays? → He/ She goes to the + place. (VD: Where does she go on Sundays? — She goes to the cinema.)',
  '2. Hỏi ai đó làm gì vào thứ Bảy/Chủ nhật: What does he/ she do on Saturdays/ Sundays? → He/ She + V(s/es). (VD: What does he do on Saturdays? — He plays tennis.)',
  '',
  'III. PHONICS (Ngữ âm):',
  '• /g/: go, gate, good',
  '• /s/ (/ʒ/): television, decision, vision',
].join('\n');

export const U15_CS2_VOCAB_WORDS = [
  'cinema',
  'shopping centre',
  'sports centre',
  'swimming pool',
  'meal',
  'yoga',
  'tennis',
  'film',
];

const EX11_DIALOGUE = [
  'A: Tomorrow is Sunday, it’s my mom’s (1)____. I want to buy a gift for her.',
  'B: That’s great! (2)____ does your father go on Sundays?',
  'A: He (3)____ to the sports centre.',
  'B: What (4)____ he do there?',
  'A: He (5)____ tennis with his friends.',
].join('\n');

const EX13_PASSAGE = [
  'Minh has a small family with mother, father, and his sister. Today is Saturday. Minh and his family do a lot of things. His father goes to the gym. He plays tennis there. He goes there twice a week on Wednesdays and Saturdays. His mother goes to the shopping centre to buy food and drink for the family. She is a good cook. She usually cooks delicious meals for her family. His sister goes to the cinema with her friends. Minh stays at home and reads books. In the afternoon, his family will do the housework and then they prepare for dinner. In the evening, his family watches TV together and shares about their days.',
].join('\n');

const EX14_TABLE_CONTEXT = [
  'Bảng kế hoạch cuối tuần của gia đình Ben (Ví dụ mẫu 0):',
  '0. Ben | sports centre | plays football → Ben goes to the sports centre at the weekend. He plays football.',
  '1. His father | shopping centre | buys a birthday gift for his mother',
  '2. His mother | gym | does yoga',
  '3. His brother | swimming pool | swims',
].join('\n');

export const TIENG_ANH_CS2_UNIT15: Cs2QuestionList = [
  // =========================================================================
  // LESSON 1: I–III THEORY + PHONICS (Exercise 1 & 2)
  // =========================================================================
  cs2LetterBlank(
    U15_THEORY,
    'ta_cs2_u15_ex1_1',
    'Unit 15 · Exercise 1 (1/4): Complete the word with "g" or "s" (Nhìn tranh và điền "g" hoặc "s").',
    '__ o',
    'go',
    {
      imageUrl: cs2Img('u15_go_walk'),
      imageCaption: 'Đi bộ / di chuyển (go)',
      contextPassage: U15_VOCAB_AND_GRAMMAR_GUIDE,
    },
  ),
  cs2LetterBlank(
    U15_THEORY,
    'ta_cs2_u15_ex1_2',
    'Unit 15 · Exercise 1 (2/4): Complete the word with "g" or "s" (Nhìn tranh và điền "g" hoặc "s").',
    '__ a t e',
    'gate',
    {
      imageUrl: cs2Img('u15_gate'),
      imageCaption: 'Cái cổng nhà (gate)',
    },
  ),
  cs2LetterBlank(
    U15_THEORY,
    'ta_cs2_u15_ex1_3',
    'Unit 15 · Exercise 1 (3/4): Complete the word with "g" or "s" (Nhìn tranh và điền "g" hoặc "s").',
    't e l e v i __ i o n',
    'television',
    {
      imageUrl: gsImg('tv'),
      imageCaption: 'Chiếc ti vi (television)',
    },
  ),
  cs2LetterBlank(
    U15_THEORY,
    'ta_cs2_u15_ex1_4',
    'Unit 15 · Exercise 1 (4/4): Complete the word with "g" or "s" (Nhìn tranh và điền "g" hoặc "s").',
    'd e c i __ i o n',
    'decision',
    {
      imageUrl: cs2Img('u15_decision'),
      imageCaption: 'Sự quyết định / lựa chọn (decision)',
    },
  ),

  cs2Fill(
    U15_THEORY,
    'ta_cs2_u15_ex2',
    'Unit 15 · Exercise 2: Complete the sentences with the words from Exercise 1 (go, gate, television, decision).',
    [
      { label: '1. We will ____ to the beach this summer.', answer: 'go' },
      { label: '2. Our family watches ____ together.', answer: 'television' },
      { label: '3. There is a blue ____ in front of my house.', answer: 'gate' },
      { label: '4. I think I’ve made the right ____.', answer: 'decision' },
    ],
    {
      expression: 'Word bank: go · gate · television · decision',
    },
  ),

  // =========================================================================
  // LESSON 2: VOCABULARY & GRAMMAR (Exercises 3–10)
  // =========================================================================
  // Exercise 3: Look at the picture and Tick ✓ or Cross ✗ (8 items)
  cs2Mc(
    U15_VG,
    'ta_cs2_u15_ex3_1',
    'Unit 15 · Exercise 3 (1/8): Look at the picture and choose Tick (✓) or Cross (✗) for "sports centre".',
    [
      ['a', '✓ Đúng (Tick)'],
      ['b', '✗ Sai (Cross)'],
    ],
    'a',
    'Tranh vẽ sân vận động/trung tâm thể thao (sports centre) → Đúng (✓).',
    { imageUrl: cs2Img('u15_sports_centre'), imageCaption: 'sports centre?' },
  ),
  cs2Mc(
    U15_VG,
    'ta_cs2_u15_ex3_2',
    'Unit 15 · Exercise 3 (2/8): Look at the picture and choose Tick (✓) or Cross (✗) for "shopping centre".',
    [
      ['a', '✓ Đúng (Tick)'],
      ['b', '✗ Sai (Cross)'],
    ],
    'b',
    'Tranh vẽ công viên/sân chơi (park/playground), không phải trung tâm thương mại (shopping centre) → Sai (✗).',
    { imageUrl: gsImg('park'), imageCaption: 'shopping centre?' },
  ),
  cs2Mc(
    U15_VG,
    'ta_cs2_u15_ex3_3',
    'Unit 15 · Exercise 3 (3/8): Look at the picture and choose Tick (✓) or Cross (✗) for "swimming pool".',
    [
      ['a', '✓ Đúng (Tick)'],
      ['b', '✗ Sai (Cross)'],
    ],
    'a',
    'Tranh vẽ bể bơi (swimming pool) → Đúng (✓).',
    { imageUrl: gsImg('swimming_pool'), imageCaption: 'swimming pool?' },
  ),
  cs2Mc(
    U15_VG,
    'ta_cs2_u15_ex3_4',
    'Unit 15 · Exercise 3 (4/8): Look at the picture and choose Tick (✓) or Cross (✗) for "cinema".',
    [
      ['a', '✓ Đúng (Tick)'],
      ['b', '✗ Sai (Cross)'],
    ],
    'a',
    'Tranh vẽ rạp chiếu phim (cinema) → Đúng (✓).',
    { imageUrl: gsImg('cinema'), imageCaption: 'cinema?' },
  ),
  cs2Mc(
    U15_VG,
    'ta_cs2_u15_ex3_5',
    'Unit 15 · Exercise 3 (5/8): Look at the picture and choose Tick (✓) or Cross (✗) for "gym".',
    [
      ['a', '✓ Đúng (Tick)'],
      ['b', '✗ Sai (Cross)'],
    ],
    'a',
    'Tranh vẽ phòng tập thể dục/thể hình (gym) → Đúng (✓).',
    { imageUrl: gsImg('u09_gym'), imageCaption: 'gym?' },
  ),
  cs2Mc(
    U15_VG,
    'ta_cs2_u15_ex3_6',
    'Unit 15 · Exercise 3 (6/8): Look at the picture and choose Tick (✓) or Cross (✗) for "cook meals".',
    [
      ['a', '✓ Đúng (Tick)'],
      ['b', '✗ Sai (Cross)'],
    ],
    'a',
    'Tranh vẽ hoạt động nấu bữa ăn (cook meals) → Đúng (✓).',
    { imageUrl: gsImg('act_cook_kitchen'), imageCaption: 'cook meals?' },
  ),
  cs2Mc(
    U15_VG,
    'ta_cs2_u15_ex3_7',
    'Unit 15 · Exercise 3 (7/8): Look at the picture and choose Tick (✓) or Cross (✗) for "do yoga".',
    [
      ['a', '✓ Đúng (Tick)'],
      ['b', '✗ Sai (Cross)'],
    ],
    'a',
    'Tranh vẽ người đang tập yoga (do yoga) → Đúng (✓).',
    { imageUrl: gsImg('yoga'), imageCaption: 'do yoga?' },
  ),
  cs2Mc(
    U15_VG,
    'ta_cs2_u15_ex3_8',
    'Unit 15 · Exercise 3 (8/8): Look at the picture and choose Tick (✓) or Cross (✗) for "play tennis".',
    [
      ['a', '✓ Đúng (Tick)'],
      ['b', '✗ Sai (Cross)'],
    ],
    'a',
    'Tranh vẽ chơi quần vợt (play tennis) → Đúng (✓).',
    { imageUrl: gsImg('tennis'), imageCaption: 'play tennis?' },
  ),

  // Exercise 4: Unscramble 8 words
  cs2Fill(
    U15_VG,
    'ta_cs2_u15_ex4',
    'Unit 15 · Exercise 4: Unscramble the following words (Sắp xếp chữ cái thành 8 từ/cụm từ đúng).',
    [
      { label: '1. adecn →', answer: 'dance' },
      { label: '2. nemaci →', answer: 'cinema' },
      { label: '3. mingswim lpoo →', answer: 'swimming pool' },
      { label: '4. ppingsho trecen →', answer: 'shopping centre', accepted: ['shopping center'] },
      { label: '5. ortsps trecen →', answer: 'sports centre', accepted: ['sports center'] },
      { label: '6. ealm →', answer: 'meal' },
      { label: '7. gayo →', answer: 'yoga' },
      { label: '8. nisten →', answer: 'tennis' },
    ],
    { difficulty: 'co_ban' },
  ),

  // Exercise 5: Match collocations (6 pairs)
  cs2Match(
    U15_VG,
    'ta_cs2_u15_ex5',
    'Unit 15 · Exercise 5: Match each word in Column A with a suitable word in Column B to make a phrase.',
    [
      { leftText: '1. sport', rightText: 'centre' },
      { leftText: '2. swimming', rightText: 'pool' },
      { leftText: '3. cook', rightText: 'meals' },
      { leftText: '4. play', rightText: 'tennis' },
      { leftText: '5. do', rightText: 'yoga' },
      { leftText: '6. watch', rightText: 'films' },
    ],
    {
      leftColumnTitle: 'Cột A',
      rightColumnTitle: 'Cột B',
    },
  ),

  // Exercise 6: Odd one out (5 items)
  cs2Mc(
    U15_VG,
    'ta_cs2_u15_ex6_1',
    'Unit 15 · Exercise 6 (1/5): Circle the odd one out.',
    [
      ['a', 'cook'],
      ['b', 'play'],
      ['c', 'gym'],
      ['d', 'do'],
    ],
    'c',
    '"gym" là danh từ chỉ địa điểm, còn cook, play, do là động từ.',
  ),
  cs2Mc(
    U15_VG,
    'ta_cs2_u15_ex6_2',
    'Unit 15 · Exercise 6 (2/5): Circle the odd one out.',
    [
      ['a', 'watch'],
      ['b', 'pool'],
      ['c', 'centre'],
      ['d', 'cinema'],
    ],
    'a',
    '"watch" là động từ, còn pool, centre, cinema là danh từ chỉ địa điểm.',
  ),
  cs2Mc(
    U15_VG,
    'ta_cs2_u15_ex6_3',
    'Unit 15 · Exercise 6 (3/5): Circle the odd one out.',
    [
      ['a', 'listen to music'],
      ['b', 'cook meals'],
      ['c', 'play badminton'],
      ['d', 'gym'],
    ],
    'd',
    '"gym" là địa điểm, còn 3 phương án kia là cụm động từ chỉ hoạt động.',
  ),
  cs2Mc(
    U15_VG,
    'ta_cs2_u15_ex6_4',
    'Unit 15 · Exercise 6 (4/5): Circle the odd one out.',
    [
      ['a', 'cinema'],
      ['b', 'gym'],
      ['c', 'shopping centre'],
      ['d', 'do yoga'],
    ],
    'd',
    '"do yoga" là hoạt động, còn cinema, gym, shopping centre là địa điểm.',
  ),
  cs2Mc(
    U15_VG,
    'ta_cs2_u15_ex6_5',
    'Unit 15 · Exercise 6 (5/5): Circle the odd one out.',
    [
      ['a', 'Sunday'],
      ['b', 'Monday'],
      ['c', 'Friday'],
      ['d', 'weekend'],
    ],
    'd',
    '"weekend" là cuối tuần (gồm cả thứ Bảy & Chủ nhật), còn Sunday, Monday, Friday là tên các thứ trong tuần.',
  ),

  // Exercise 7: Look at the pictures and fill in the blanks (8 items)
  cs2Fill(
    U15_VG,
    'ta_cs2_u15_ex7_1',
    'Unit 15 · Exercise 7 (1/8): Look at the picture and fill in the blank.',
    [{ label: 'I go to the ____.', answer: 'swimming pool' }],
    { imageUrl: gsImg('swimming_pool'), imageCaption: 'Bể bơi (swimming pool)' },
  ),
  cs2Fill(
    U15_VG,
    'ta_cs2_u15_ex7_2',
    'Unit 15 · Exercise 7 (2/8): Look at the picture and fill in the blank.',
    [
      {
        label: 'She goes to the ____.',
        answer: 'shopping centre',
        accepted: ['shopping center'],
      },
    ],
    { imageUrl: cs2Img('u15_shopping_centre'), imageCaption: 'Trung tâm thương mại (shopping centre)' },
  ),
  cs2Fill(
    U15_VG,
    'ta_cs2_u15_ex7_3',
    'Unit 15 · Exercise 7 (3/8): Look at the picture and fill in the blank.',
    [
      {
        label: 'He goes to the ____.',
        answer: 'sports centre',
        accepted: ['sports center'],
      },
    ],
    { imageUrl: cs2Img('u15_sports_centre'), imageCaption: 'Trung tâm thể thao (sports centre)' },
  ),
  cs2Fill(
    U15_VG,
    'ta_cs2_u15_ex7_4',
    'Unit 15 · Exercise 7 (4/8): Look at the picture and fill in the blank.',
    [{ label: 'They go to the ____.', answer: 'cinema' }],
    { imageUrl: gsImg('cinema'), imageCaption: 'Rạp chiếu phim (cinema)' },
  ),
  cs2Fill(
    U15_VG,
    'ta_cs2_u15_ex7_5',
    'Unit 15 · Exercise 7 (5/8): Look at the picture and fill in the blank.',
    [{ label: 'Lina ____.', answer: 'cooks meals', accepted: ['cooks meal', 'cooks'] }],
    { imageUrl: gsImg('act_cook_kitchen'), imageCaption: 'Nấu bữa ăn (cooks meals)' },
  ),
  cs2Fill(
    U15_VG,
    'ta_cs2_u15_ex7_6',
    'Unit 15 · Exercise 7 (6/8): Look at the picture and fill in the blank.',
    [{ label: 'Ben ____.', answer: 'plays tennis' }],
    { imageUrl: gsImg('tennis'), imageCaption: 'Chơi quần vợt (plays tennis)' },
  ),
  cs2Fill(
    U15_VG,
    'ta_cs2_u15_ex7_7',
    'Unit 15 · Exercise 7 (7/8): Look at the picture and fill in the blank.',
    [{ label: 'We ____.', answer: 'watch films', accepted: ['watch a film'] }],
    { imageUrl: cs2Img('u15_watch_films'), imageCaption: 'Xem phim (watch films)' },
  ),
  cs2Fill(
    U15_VG,
    'ta_cs2_u15_ex7_8',
    'Unit 15 · Exercise 7 (8/8): Look at the picture and fill in the blank.',
    [{ label: 'My mother ____.', answer: 'does yoga' }],
    { imageUrl: gsImg('yoga'), imageCaption: 'Tập yoga (does yoga)' },
  ),

  // Exercise 8: Match 5 Q&A
  cs2Match(
    U15_VG,
    'ta_cs2_u15_ex8',
    'Unit 15 · Exercise 8: Match each question with a suitable answer (Nối câu hỏi với câu trả lời phù hợp).',
    [
      { leftText: '1. Where does your brother go on Sundays?', rightText: 'C. He goes to the gym.' },
      { leftText: '2. What does she do there?', rightText: 'A. She does yoga.' },
      { leftText: '3. Where do you go on Saturdays?', rightText: 'E. I go to the cinema on Saturdays.' },
      { leftText: '4. Do you go to the shopping centre?', rightText: 'B. No. I stay at home.' },
      { leftText: '5. What do you do at the weekend?', rightText: 'D. I cook meals for my family.' },
    ],
    {
      leftColumnTitle: 'Questions',
      rightColumnTitle: 'Answers',
    },
  ),

  // Exercise 9: 10 MCQs
  cs2Mc(
    U15_VG,
    'ta_cs2_u15_ex9_1',
    'Unit 15 · Exercise 9 (1/10): Where ____ your father go on Saturdays?',
    [
      ['a', 'do'],
      ['b', 'does'],
      ['c', 'is'],
      ['d', 'are'],
    ],
    'b',
    'Chủ ngữ số ít "your father" dùng trợ động từ "does".',
  ),
  cs2Mc(
    U15_VG,
    'ta_cs2_u15_ex9_2',
    'Unit 15 · Exercise 9 (2/10): Where ____ you go on Sundays?',
    [
      ['a', 'do'],
      ['b', 'does'],
      ['c', 'is'],
      ['d', 'are'],
    ],
    'a',
    'Chủ ngữ "you" dùng trợ động từ "do".',
  ),
  cs2Mc(
    U15_VG,
    'ta_cs2_u15_ex9_3',
    'Unit 15 · Exercise 9 (3/10): He ____ to the sports centre.',
    [
      ['a', 'go'],
      ['b', 'goes'],
      ['c', 'going'],
      ['d', 'is go'],
    ],
    'b',
    'Chủ ngữ "He" → động từ "go" thêm -es thành "goes".',
  ),
  cs2Mc(
    U15_VG,
    'ta_cs2_u15_ex9_4',
    'Unit 15 · Exercise 9 (4/10): I ____ to the cinema.',
    [
      ['a', 'go'],
      ['b', 'goes'],
      ['c', 'going'],
      ['d', 'am go'],
    ],
    'a',
    'Chủ ngữ "I" dùng động từ nguyên thể: go.',
  ),
  cs2Mc(
    U15_VG,
    'ta_cs2_u15_ex9_5',
    'Unit 15 · Exercise 9 (5/10): What does ____ do there?',
    [
      ['a', 'he'],
      ['b', 'you'],
      ['c', 'they'],
      ['d', 'we'],
    ],
    'a',
    'Trợ động từ "does" đi với chủ ngữ ngôi thứ ba số ít "he".',
  ),
  cs2Mc(
    U15_VG,
    'ta_cs2_u15_ex9_6',
    'Unit 15 · Exercise 9 (6/10): What do ____ do there?',
    [
      ['a', 'he'],
      ['b', 'she'],
      ['c', 'you'],
      ['d', 'it'],
    ],
    'c',
    'Trợ động từ "do" đi với chủ ngữ "you".',
  ),
  cs2Mc(
    U15_VG,
    'ta_cs2_u15_ex9_7',
    'Unit 15 · Exercise 9 (7/10): ____ Sundays, I usually watch films with my parents.',
    [
      ['a', 'In'],
      ['b', 'On'],
      ['c', 'At'],
      ['d', 'To'],
    ],
    'b',
    'Trước các thứ trong tuần dùng giới từ "On" (On Sundays).',
  ),
  cs2Mc(
    U15_VG,
    'ta_cs2_u15_ex9_8',
    'Unit 15 · Exercise 9 (8/10): ____ the weekend, my sister does yoga in the morning.',
    [
      ['a', 'In'],
      ['b', 'On'],
      ['c', 'At'],
      ['d', 'To'],
    ],
    'c',
    'Theo SGK Global Success (Anh-Anh), dùng cụm "At the weekend".',
  ),
  cs2Mc(
    U15_VG,
    'ta_cs2_u15_ex9_9',
    'Unit 15 · Exercise 9 (9/10): Minh goes to the ____ to buy groceries.',
    [
      ['a', 'cinema'],
      ['b', 'gym'],
      ['c', 'shopping centre'],
      ['d', 'swimming pool'],
    ],
    'c',
    'Mua đồ tạp hóa/thực phẩm (buy groceries) tại trung tâm thương mại (shopping centre).',
  ),
  cs2Mc(
    U15_VG,
    'ta_cs2_u15_ex9_10',
    'Unit 15 · Exercise 9 (10/10): Hoa goes to the ____ on Saturdays. She loves swimming.',
    [
      ['a', 'cinema'],
      ['b', 'gym'],
      ['c', 'shopping centre'],
      ['d', 'swimming pool'],
    ],
    'd',
    'Hoa đi đến bể bơi (swimming pool) vào các ngày thứ Bảy.',
  ),

  // Exercise 10: 5 sentence reorders
  cs2Order(
    U15_VG,
    'ta_cs2_u15_ex10_1',
    'Unit 15 · Exercise 10 (1/5): Reorder the words to make a complete sentence.',
    ['your', 'on', 'is', 'mother', 'Where', 'Sundays', '?'],
    'Where is your mother on Sundays?',
  ),
  cs2Order(
    U15_VG,
    'ta_cs2_u15_ex10_2',
    'Unit 15 · Exercise 10 (2/5): Reorder the words to make a complete sentence.',
    ['morning', 'she', 'What', 'in', 'does', 'the', 'do', '?'],
    'What does she do in the morning?',
  ),
  cs2Order(
    U15_VG,
    'ta_cs2_u15_ex10_3',
    'Unit 15 · Exercise 10 (3/5): Reorder the words to make a complete sentence.',
    ['television', 'Sundays', 'on', 'watch', 'We', '.'],
    'We watch television on Sundays.',
  ),
  cs2Order(
    U15_VG,
    'ta_cs2_u15_ex10_4',
    'Unit 15 · Exercise 10 (4/5): Reorder the words to make a complete sentence.',
    ['On', 'Sundays,', 'my', 'centre', 'father', 'sports', 'goes', 'to', '.'],
    'On Sundays, my father goes to sports centre.',
    {
      acceptedSentences: ['On Sundays, my father goes to the sports centre.'],
    },
  ),
  cs2Order(
    U15_VG,
    'ta_cs2_u15_ex10_5',
    'Unit 15 · Exercise 10 (5/5): Reorder the words to make a complete sentence.',
    ['does', 'do', 'he', 'What', 'there', '?'],
    'What does he do there?',
  ),

  // =========================================================================
  // LESSON 3: READING, MISTAKES & WRITING (Exercises 11–15)
  // =========================================================================
  cs2Fill(
    U15_RW,
    'ta_cs2_u15_ex11',
    'Unit 15 · Exercise 11: Read and complete the conversation using words in the box (chia động từ khi cần thiết).',
    [
      { label: '(1) it’s my mom’s ____.', answer: 'birthday' },
      { label: '(2) ____ does your father go on Sundays?', answer: 'Where' },
      { label: '(3) He ____ to the sports centre.', answer: 'goes' },
      { label: '(4) What ____ he do there?', answer: 'does' },
      { label: '(5) He ____ tennis with his friends.', answer: 'plays' },
    ],
    {
      contextPassage: EX11_DIALOGUE,
      expression: 'Box: Where · does · birthday · play (chia đúng ngôi) · goes',
      hint1: 'Lưu ý ở chỗ trống (5), chủ ngữ là "He" nên động từ "play" phải thêm -s thành "plays".',
    },
  ),

  // Exercise 12: Find mistakes and correct (items 2–10; item 1 is example)
  cs2Fill(
    U15_RW,
    'ta_cs2_u15_ex12',
    'Unit 15 · Exercise 12: Find the mistake and correct each sentence (Nhập phần sửa lỗi theo mẫu: "từ sai -> từ đúng" hoặc viết lại cả câu đúng. Ví dụ 1: She go to the cinema → go -> goes).',
    [
      {
        label: '2. Rose and her family does a lot of things on Sundays.',
        answer: 'does -> do',
        accepted: ['do', 'Rose and her family do a lot of things on Sundays.'],
      },
      {
        label: '3. My father play tennis in the morning.',
        answer: 'play -> plays',
        accepted: ['plays', 'My father plays tennis in the morning.'],
      },
      {
        label: '4. I watches a film at the cinema.',
        answer: 'watches -> watch',
        accepted: ['watch', 'I watch a film at the cinema.'],
      },
      {
        label: '5. My mother goes to the shopping centre in noon.',
        answer: 'in -> at',
        accepted: ['at', 'My mother goes to the shopping centre at noon.'],
      },
      {
        label: '6. What do she do on Saturdays?',
        answer: 'do -> does',
        accepted: ['does', 'What does she do on Saturdays?'],
      },
      {
        label: '7. Where are your sister at the weekend?',
        answer: 'are -> is',
        accepted: ['is', 'Where is your sister at the weekend?'],
      },
      {
        label: '8. I go to the cinema in Sundays.',
        answer: 'in -> on',
        accepted: ['on', 'I go to the cinema on Sundays.'],
      },
      {
        label: '9. He go to cinema with his son.',
        answer: 'go -> goes',
        accepted: [
          'goes',
          'He goes to cinema with his son.',
          'He goes to the cinema with his son.',
        ],
      },
      {
        label: '10. My grandparents stays at home at the weekend.',
        answer: 'stays -> stay',
        accepted: ['stay', 'My grandparents stay at home at the weekend.'],
      },
    ],
    {
      difficulty: 'van_dung',
      hint1: 'Kiểm tra sự hòa hợp Chủ ngữ – Động từ (số ít / số nhiều) và giới từ thời gian (at noon, on Sundays).',
    },
  ),

  // Exercise 13: Reading Minh's family (5 Q&A)
  cs2Fill(
    U15_RW,
    'ta_cs2_u15_ex13',
    'Unit 15 · Exercise 13: Read the text and answer the questions (Đọc đoạn văn về gia đình Minh và trả lời 5 câu hỏi).',
    [
      {
        label: '1. How many people are there in Minh’s family?',
        answer: 'There are four people in his family.',
        accepted: ['There are 4 people in his family.', 'Four', '4', 'There are four people.'],
      },
      {
        label: '2. What does his father do on Saturdays?',
        answer: 'He goes to the gym and plays tennis.',
        accepted: [
          'He goes to the gym and plays tennis there.',
          'He plays tennis.',
          'He goes to the gym.',
        ],
      },
      {
        label: '3. Where is his mother on Saturdays?',
        answer: 'She is at the shopping centre.',
        accepted: ['She goes to the shopping centre.', 'At the shopping centre.'],
      },
      {
        label: '4. What do they do in the evening?',
        answer: 'They watch TV together and share about their days.',
        accepted: ['They watch TV together.'],
      },
      {
        label: '5. Does his sister help parents with the housework?',
        answer: 'Yes, she does.',
      },
    ],
    {
      contextPassage: EX13_PASSAGE,
      difficulty: 'van_dung',
    },
  ),

  // Exercise 14: Make sentences from Ben's table (3 items)
  cs2Fill(
    U15_RW,
    'ta_cs2_u15_ex14',
    'Unit 15 · Exercise 14: Look at Ben’s family table and make sentences (Dựa vào bảng thông tin viết câu giống ví dụ 0).',
    [
      {
        label: '1. His father (shopping centre / buys a birthday gift for his mother):',
        answer:
          'His father goes to the shopping centre at the weekend. He buys a birthday gift for his mother.',
        accepted: [
          'His father goes to the shopping centre at the weekend and buys a birthday gift for his mother.',
        ],
      },
      {
        label: '2. His mother (gym / does yoga):',
        answer: 'His mother goes to the gym at the weekend. She does yoga.',
        accepted: ['His mother goes to the gym at the weekend and does yoga.'],
      },
      {
        label: '3. His brother (swimming pool / swims):',
        answer: 'His brother goes to the swimming pool at the weekend. He swims.',
        accepted: ['His brother goes to the swimming pool at the weekend and swims.'],
      },
    ],
    {
      contextPassage: EX14_TABLE_CONTEXT,
      difficulty: 'van_dung',
    },
  ),

  // Exercise 15: Guided writing
  cs2Essay(
    U15_RW,
    'ta_cs2_u15_ex15',
    'Unit 15 · Exercise 15: Write a short paragraph about your family’s weekend activities (Viết đoạn văn về hoạt động cuối tuần của gia đình em).',
    {
      contextPassage: [
        'Gợi ý (Cues):',
        '- Where does your father / mother / brother / sister go on Saturdays or Sundays?',
        '- What does he / she do there?',
        '- What do you and your family do together?',
      ].join('\n'),
      criteria: [
        {
          id: 'c1',
          label: 'Nêu địa điểm cuối tuần của các thành viên (cinema, shopping centre, sports centre, gym, swimming pool...)',
          points: 1,
          keywords: ['cinema', 'shopping centre', 'sports centre', 'gym', 'swimming pool'],
        },
        {
          id: 'c2',
          label: 'Nêu hoạt động cụ thể (plays tennis, does yoga, cooks meals, watches films, swims...)',
          points: 1,
          keywords: ['tennis', 'yoga', 'cook', 'meals', 'film', 'swim', 'TV'],
        },
        {
          id: 'c3',
          label: 'Chia đúng động từ ngôi thứ 3 số ít (goes, plays, does, cooks)',
          points: 1,
          keywords: ['goes', 'plays', 'does', 'weekend', 'Saturdays', 'Sundays'],
        },
      ],
      modelAnswer:
        'At the weekend, my family does many interesting things. On Saturdays, my father goes to the sports centre. He plays tennis with his friends. My mother goes to the shopping centre to buy food, and she cooks delicious meals for us. On Sundays, my sister goes to the gym and does yoga. I go to the swimming pool and swim. In the evening, we go to the cinema and watch a film together.',
      hint1: 'Giới thiệu từng thành viên trong gia đình đi đâu (goes to the...) và làm gì ở đó.',
      hint2: 'Chú ý chia đúng động từ số ít: goes, plays, does, cooks, watches.',
    },
  ),
];
