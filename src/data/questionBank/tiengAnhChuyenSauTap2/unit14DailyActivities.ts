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

const U14_THEORY: Cs2Scope = {
  topicId: 'ta_gs_u14',
  lessonId: 'ta_cs2_u14_theory',
  examIds: [],
};

const U14_VG: Cs2Scope = {
  topicId: 'ta_gs_u14',
  lessonId: 'ta_cs2_u14_vocab_gram',
  examIds: [],
};

const U14_RW: Cs2Scope = {
  topicId: 'ta_gs_u14',
  lessonId: 'ta_cs2_u14_read_write',
  examIds: [],
};

const U14_VOCAB_AND_GRAMMAR_GUIDE = [
  `Nguồn: ${CS2_SOURCE_LABEL} — Unit 14: Daily Activities`,
  'I. VOCABULARY (12 từ vựng trọng tâm):',
  '1. noon /nuːn/ (n): buổi trưa — I have lunch at noon.',
  '2. afternoon /ˌɑːftəˈnuːn/ (n): buổi chiều — I read books in the afternoon.',
  '3. evening /ˈiːvnɪŋ/ (n): buổi tối — In the evening, I watch TV.',
  '4. morning /ˈmɔːnɪŋ/ (n): buổi sáng — I get up early in the morning.',
  '5. clean /kliːn/ (v; adj): làm sạch; sạch sẽ — My dad cleans the floor in the afternoon.',
  '6. floor /flɔː(r)/ (n): sàn (nhà), tầng (nhà) — My bedroom is on the second floor.',
  '7. help /help/ (v): giúp đỡ — He always helps with the housework.',
  '8. cook /kʊk/ (v): nấu ăn — My mother cooks very well.',
  '9. wash /wɒʃ/ (v): rửa, giặt — Ben washes his hands before meals.',
  '10. clothes /kləʊz/ (n): quần áo — I bought some new clothes for the trip.',
  '11. dish /dɪʃ/ (n): bát đĩa — I wash the dishes after meals.',
  '12. activity /ækˈtɪvəti/ (n): hoạt động — There are many activities in a day.',
  '',
  'II. GRAMMAR (4 mẫu câu trọng tâm):',
  '1. Hỏi khi nào bạn làm gì: When do you + V-infinitive? → I + V-infinitive + time. (VD: When do you clean the floor? — I clean the floor in the morning.)',
  '2. Hỏi khi nào anh ấy/cô ấy làm gì: When does he/ she + V-infinitive? → He/ She + V(s/es) + time. (VD: When does your mother clean the floor? — She cleans the floor in the evening.)',
  '3. Hỏi bạn làm gì vào buổi nào: What do you do + time? → I + V-infinitive. (VD: What do you do in the morning? — I go to school.)',
  '4. Hỏi anh ấy/cô ấy làm gì vào buổi nào: What does he/ she do + time? → He/ She + V(s/es). (VD: What does Mr. Andrew do in the evening? — He watches TV.)',
  '',
  'III. PHONICS (Ngữ âm):',
  '• /tch/: watch, hatch, match',
  '• /sh/: wash, shape, shine',
].join('\n');

export const U14_CS2_VOCAB_WORDS = [
  'noon',
  'afternoon',
  'evening',
  'morning',
  'clean',
  'floor',
  'help',
  'cook',
  'wash',
  'clothes',
  'dish',
  'activity',
];

const EX12_PASSAGE = [
  'On Sunday morning, I get up early at 5 o’clock, wash my face, and clean my teeth for five minutes. Then I have breakfast for about 15 minutes with bread and eggs. Next, I get dressed then go to the supermarket to buy some things and go to the comic store to read a book.',
  'At noon, I go home and help my mother with the cooking. In the afternoon, I teach myself to do the exercises given by the teacher and the advanced exercises for the English team. In the evening, I do homework and watch TV with my family.',
].join('\n');

const EX13_PASSAGE_BLANKS = [
  'There are many things I can do at the weekend, but I always spend time with my family. (1)____ Saturdays, I help my parents with the housework (2)____ 8.00 a.m to noon. After that, I have (3)____ with my family at 11:30 o’clock. In the afternoon, my family and I go (4)____ at Vinmart or Lotte mart. In the evening, we usually (5)____ movies at home. I prefer science fiction movies, but my younger sister likes cartoons or comedies.',
].join('\n');

const EX14_PASSAGE_FILLED = [
  'There are many things I can do at the weekend, but I always spend time with my family. On Saturdays, I help my parents with the housework from 8.00 a.m to noon. After that, I have lunch with my family at 11:30 o’clock. In the afternoon, my family and I go shopping at Vinmart or Lotte mart. In the evening, we usually watch movies at home. I prefer science fiction movies, but my younger sister likes cartoons or comedies.',
].join('\n');

export const TIENG_ANH_CS2_UNIT14: Cs2QuestionList = [
  // =========================================================================
  // LESSON 1: I–III THEORY + PHONICS (Exercise 1 & 2)
  // =========================================================================
  cs2LetterBlank(
    U14_THEORY,
    'ta_cs2_u14_ex1_1',
    'Unit 14 · Exercise 1 (1/4): Complete the word with "tch" or "sh" (Nhìn tranh và điền "tch" hoặc "sh").',
    'w a __ __ __',
    'watch',
    {
      imageUrl: gsImg('watch_tv'),
      imageCaption: 'Xem ti vi / đồng hồ đeo tay (watch)',
      contextPassage: U14_VOCAB_AND_GRAMMAR_GUIDE,
      hint1: 'Động từ chỉ hành động xem ti vi kết thúc bằng cụm chữ cái "tch".',
    },
  ),
  cs2LetterBlank(
    U14_THEORY,
    'ta_cs2_u14_ex1_2',
    'Unit 14 · Exercise 1 (2/4): Complete the word with "tch" or "sh" (Nhìn tranh và điền "tch" hoặc "sh").',
    'w a __ __',
    'wash',
    {
      imageUrl: gsImg('dishes'),
      imageCaption: 'Rửa bát đĩa (wash)',
      hint1: 'Động từ "rửa, giặt" kết thúc bằng âm /ʃ/ ("sh").',
    },
  ),
  cs2LetterBlank(
    U14_THEORY,
    'ta_cs2_u14_ex1_3',
    'Unit 14 · Exercise 1 (3/4): Complete the word with "tch" or "sh" (Nhìn tranh và điền "tch" hoặc "sh").',
    '__ __ a p e',
    'shape',
    {
      imageUrl: cs2Img('u14_shapes'),
      imageCaption: 'Các hình dạng hình học (shape)',
      hint1: 'Danh từ chỉ hình dạng bắt đầu bằng "sh".',
    },
  ),
  cs2LetterBlank(
    U14_THEORY,
    'ta_cs2_u14_ex1_4',
    'Unit 14 · Exercise 1 (4/4): Complete the word with "tch" or "sh" (Nhìn tranh và điền "tch" hoặc "sh").',
    'm a __ __ __',
    'match',
    {
      imageUrl: cs2Img('u14_matchstick'),
      imageCaption: 'Que diêm đang cháy (match)',
      hint1: 'Danh từ chỉ que diêm kết thúc bằng "tch".',
    },
  ),

  cs2Fill(
    U14_THEORY,
    'ta_cs2_u14_ex2',
    'Unit 14 · Exercise 2: Complete the sentences with the words from Exercise 1 (watch, wash, shape, match — chia số nhiều hoặc động từ nếu cần).',
    [
      { label: '1. I ____ TV in the evening.', answer: 'watch' },
      {
        label: '2. Don’t play with ____. You may get a burn.',
        answer: 'matches',
        accepted: ['match'],
      },
      { label: '3. What ____ is it?', answer: 'shape' },
      { label: '4. She ____ the dishes after dinner.', answer: 'washes' },
    ],
    {
      expression: 'Word bank: watch · match · shape · wash',
      hint1: 'Lưu ý chia động từ ở câu 4 (She → washes) và danh từ số nhiều ở câu 2 (matches).',
      hint2: '1. watch TV | 2. play with matches | 3. What shape | 4. She washes the dishes.',
    },
  ),

  // =========================================================================
  // LESSON 2: VOCABULARY & GRAMMAR (Exercises 3–10)
  // =========================================================================
  cs2Match(
    U14_VG,
    'ta_cs2_u14_ex3',
    'Unit 14 · Exercise 3: Match each phrase with the correct picture (Nối 8 cụm từ chỉ hoạt động hằng ngày với tranh tương ứng).',
    [
      { leftText: '1. do homework', rightText: 'làm bài tập về nhà', rightImageUrl: gsImg('act_do_homework') },
      { leftText: '2. watch TV', rightText: 'xem ti vi', rightImageUrl: gsImg('act_watch_tv') },
      { leftText: '3. read books', rightText: 'đọc sách', rightImageUrl: gsImg('act_read_book') },
      { leftText: '4. wash the clothes', rightText: 'giặt quần áo', rightImageUrl: cs2Img('u14_wash_clothes') },
      { leftText: '5. wash the dishes', rightText: 'rửa bát đĩa', rightImageUrl: gsImg('dishes') },
      { leftText: '6. help with the cooking', rightText: 'phụ giúp nấu ăn', rightImageUrl: gsImg('act_cook_kitchen') },
      { leftText: '7. listen to music', rightText: 'nghe nhạc', rightImageUrl: gsImg('act_listen_music') },
      { leftText: '8. clean the floor', rightText: 'lau sàn nhà', rightImageUrl: gsImg('act_clean_floor') },
    ],
    {
      leftColumnTitle: 'Cụm từ hoạt động',
      rightColumnTitle: 'Tranh minh họa',
    },
  ),

  cs2Fill(
    U14_VG,
    'ta_cs2_u14_ex4',
    'Unit 14 · Exercise 4: Write the missing letters to complete each phrase (Viết trọn vẹn cụm từ đúng từ gợi ý chữ cái bị thiếu).',
    [
      { label: '1. w_sh the cl_thes →', answer: 'wash the clothes' },
      { label: '2. d_ the housew_rk →', answer: 'do the housework' },
      { label: '3. cl_an the fl_or →', answer: 'clean the floor' },
      { label: '4. h_lp with the c_oking →', answer: 'help with the cooking' },
      { label: '5. wa_h the d_shes →', answer: 'wash the dishes' },
      { label: '6. w_tc_ TV →', answer: 'watch TV', accepted: ['watch tv'] },
    ],
    {
      difficulty: 'co_ban',
      hint1: 'Điền đúng các nguyên âm/phụ âm còn thiếu rồi viết nguyên cụm từ tiếng Anh.',
    },
  ),

  cs2Fill(
    U14_VG,
    'ta_cs2_u14_ex5',
    'Unit 14 · Exercise 5: Unscramble the following words (Sắp xếp các chữ cái thành 8 từ vựng đúng của Unit 14).',
    [
      { label: '1. chwat →', answer: 'watch' },
      { label: '2. shwa →', answer: 'wash' },
      { label: '3. theclos →', answer: 'clothes' },
      { label: '4. eancl →', answer: 'clean' },
      { label: '5. rfloo →', answer: 'floor' },
      { label: '6. lphe →', answer: 'help' },
      { label: '7. shdi →', answer: 'dish' },
      { label: '8. workhoues →', answer: 'housework' },
    ],
    {
      difficulty: 'co_ban',
    },
  ),

  // Exercise 6: Odd one out (5 items)
  cs2Mc(
    U14_VG,
    'ta_cs2_u14_ex6_1',
    'Unit 14 · Exercise 6 (1/5): Circle the odd one out.',
    [
      ['a', 'clean'],
      ['b', 'wash'],
      ['c', 'help'],
      ['d', 'floor'],
    ],
    'd',
    '"floor" là danh từ (sàn nhà), còn clean, wash, help đều là động từ.',
  ),
  cs2Mc(
    U14_VG,
    'ta_cs2_u14_ex6_2',
    'Unit 14 · Exercise 6 (2/5): Circle the odd one out.',
    [
      ['a', 'clothes'],
      ['b', 'dishes'],
      ['c', 'housework'],
      ['d', 'wash'],
    ],
    'd',
    '"wash" là động từ (rửa, giặt), còn clothes, dishes, housework là danh từ.',
  ),
  cs2Mc(
    U14_VG,
    'ta_cs2_u14_ex6_3',
    'Unit 14 · Exercise 6 (3/5): Circle the odd one out.',
    [
      ['a', 'watch'],
      ['b', 'morning'],
      ['c', 'evening'],
      ['d', 'afternoon'],
    ],
    'a',
    '"watch" là động từ, còn morning, evening, afternoon là danh từ chỉ buổi trong ngày.',
  ),
  cs2Mc(
    U14_VG,
    'ta_cs2_u14_ex6_4',
    'Unit 14 · Exercise 6 (4/5): Circle the odd one out.',
    [
      ['a', 'wash'],
      ['b', 'watch'],
      ['c', 'TV'],
      ['d', 'do'],
    ],
    'c',
    '"TV" là danh từ, còn wash, watch, do là động từ.',
  ),
  cs2Mc(
    U14_VG,
    'ta_cs2_u14_ex6_5',
    'Unit 14 · Exercise 6 (5/5): Circle the odd one out.',
    [
      ['a', 'cook'],
      ['b', 'homework'],
      ['c', 'listen'],
      ['d', 'read'],
    ],
    'b',
    '"homework" là danh từ (bài tập về nhà), còn cook, listen, read là động từ.',
  ),

  // Exercise 7: Look at the pictures and fill in the blanks (8 items)
  cs2Fill(
    U14_VG,
    'ta_cs2_u14_ex7_1',
    'Unit 14 · Exercise 7 (1/8): Look at the picture and fill in the blank.',
    [{ label: 'When do you ____?', answer: 'watch TV', accepted: ['watch tv'] }],
    {
      imageUrl: gsImg('act_watch_tv'),
      imageCaption: 'Xem ti vi (watch TV)',
    },
  ),
  cs2Fill(
    U14_VG,
    'ta_cs2_u14_ex7_2',
    'Unit 14 · Exercise 7 (2/8): Look at the picture and fill in the blank.',
    [{ label: 'When do you ____?', answer: 'clean the floor' }],
    {
      imageUrl: gsImg('act_clean_floor'),
      imageCaption: 'Lau sàn nhà (clean the floor)',
    },
  ),
  cs2Fill(
    U14_VG,
    'ta_cs2_u14_ex7_3',
    'Unit 14 · Exercise 7 (3/8): Look at the picture and fill in the blank.',
    [{ label: 'When do you ____?', answer: 'read books', accepted: ['read a book'] }],
    {
      imageUrl: gsImg('act_read_book'),
      imageCaption: 'Đọc sách (read books)',
    },
  ),
  cs2Fill(
    U14_VG,
    'ta_cs2_u14_ex7_4',
    'Unit 14 · Exercise 7 (4/8): Look at the picture and fill in the blank.',
    [{ label: 'When do you ____?', answer: 'listen to music' }],
    {
      imageUrl: gsImg('act_listen_music'),
      imageCaption: 'Nghe nhạc (listen to music)',
    },
  ),
  cs2Fill(
    U14_VG,
    'ta_cs2_u14_ex7_5',
    'Unit 14 · Exercise 7 (5/8): Look at the picture and fill in the blank.',
    [{ label: 'I ____ in the evening.', answer: 'wash the dishes' }],
    {
      imageUrl: gsImg('dishes'),
      imageCaption: 'Rửa bát đĩa (wash the dishes)',
    },
  ),
  cs2Fill(
    U14_VG,
    'ta_cs2_u14_ex7_6',
    'Unit 14 · Exercise 7 (6/8): Look at the picture and fill in the blank.',
    [{ label: 'She ____ in the morning.', answer: 'washes the clothes' }],
    {
      imageUrl: cs2Img('u14_wash_clothes'),
      imageCaption: 'Giặt quần áo — chú ý chia động từ với chủ ngữ She',
    },
  ),
  cs2Fill(
    U14_VG,
    'ta_cs2_u14_ex7_7',
    'Unit 14 · Exercise 7 (7/8): Look at the picture and fill in the blank.',
    [
      {
        label: 'My sister ____ every day.',
        answer: 'helps with the cooking',
        accepted: ['cooks', 'helps her mom with the cooking'],
      },
    ],
    {
      imageUrl: gsImg('act_cook_kitchen'),
      imageCaption: 'Phụ giúp nấu ăn — chú ý chia động từ với chủ ngữ My sister',
    },
  ),
  cs2Fill(
    U14_VG,
    'ta_cs2_u14_ex7_8',
    'Unit 14 · Exercise 7 (8/8): Look at the picture and fill in the blank.',
    [
      {
        label: 'He ____ at noon.',
        answer: 'does his homework',
        accepted: ['does homework'],
      },
    ],
    {
      imageUrl: gsImg('act_do_homework'),
      imageCaption: 'Làm bài tập về nhà — chú ý chia động từ với chủ ngữ He',
    },
  ),

  // Exercise 8: 10 MCQs
  cs2Mc(
    U14_VG,
    'ta_cs2_u14_ex8_1',
    'Unit 14 · Exercise 8 (1/10): I wash the dishes ____ noon.',
    [
      ['a', 'in'],
      ['b', 'on'],
      ['c', 'at'],
      ['d', 'to'],
    ],
    'c',
    'Dùng giới từ "at" trước "noon" (at noon = vào buổi trưa).',
  ),
  cs2Mc(
    U14_VG,
    'ta_cs2_u14_ex8_2',
    'Unit 14 · Exercise 8 (2/10): She ____ the floor every day.',
    [
      ['a', 'clean'],
      ['b', 'cleaning'],
      ['c', 'cleans'],
      ['d', 'cleaned'],
    ],
    'c',
    'Chủ ngữ ngôi thứ ba số ít "She" ở thì hiện tại đơn → thêm -s: cleans.',
  ),
  cs2Mc(
    U14_VG,
    'ta_cs2_u14_ex8_3',
    'Unit 14 · Exercise 8 (3/10): My dad ____ my mom with the cooking.',
    [
      ['a', 'helps'],
      ['b', 'help'],
      ['c', 'helped'],
      ['d', 'helping'],
    ],
    'a',
    'Chủ ngữ số ít "My dad" → động từ chia "helps".',
  ),
  cs2Mc(
    U14_VG,
    'ta_cs2_u14_ex8_4',
    'Unit 14 · Exercise 8 (4/10): I usually ____ homework before watching TV in the evening.',
    [
      ['a', 'do'],
      ['b', 'does'],
      ['c', 'did'],
      ['d', 'doing'],
    ],
    'a',
    'Chủ ngữ "I" ở thì hiện tại đơn dùng động từ nguyên thể: do homework.',
  ),
  cs2Mc(
    U14_VG,
    'ta_cs2_u14_ex8_5',
    'Unit 14 · Exercise 8 (5/10): He ____ books every Sunday morning.',
    [
      ['a', 'read'],
      ['b', 'reads'],
      ['c', 'reading'],
      ['d', 'to read'],
    ],
    'b',
    'Chủ ngữ "He" → động từ thêm -s: reads.',
  ),
  cs2Mc(
    U14_VG,
    'ta_cs2_u14_ex8_6',
    'Unit 14 · Exercise 8 (6/10): ____ do you watch TV? — In the evening.',
    [
      ['a', 'When'],
      ['b', 'What'],
      ['c', 'Where'],
      ['d', 'Who'],
    ],
    'a',
    'Dùng "When" để hỏi về thời điểm (khi nào bạn xem ti vi?).',
  ),
  cs2Mc(
    U14_VG,
    'ta_cs2_u14_ex8_7',
    'Unit 14 · Exercise 8 (7/10): What ____ she do in the morning?',
    [
      ['a', 'do'],
      ['b', 'does'],
      ['c', 'is'],
      ['d', 'are'],
    ],
    'b',
    'Với chủ ngữ "she" và động từ thường "do", dùng trợ động từ "does".',
  ),
  cs2Mc(
    U14_VG,
    'ta_cs2_u14_ex8_8',
    'Unit 14 · Exercise 8 (8/10): What ____ they do at noon?',
    [
      ['a', 'do'],
      ['b', 'does'],
      ['c', 'is'],
      ['d', 'are'],
    ],
    'a',
    'Với chủ ngữ số nhiều "they", dùng trợ động từ "do".',
  ),
  cs2Mc(
    U14_VG,
    'ta_cs2_u14_ex8_9',
    'Unit 14 · Exercise 8 (9/10): Do you wash the dishes in the evening? — Yes, ____ do.',
    [
      ['a', 'he'],
      ['b', 'she'],
      ['c', 'they'],
      ['d', 'I'],
    ],
    'd',
    'Hỏi "Do you...?" trả lời khẳng định: "Yes, I do."',
  ),
  cs2Mc(
    U14_VG,
    'ta_cs2_u14_ex8_10',
    'Unit 14 · Exercise 8 (10/10): Does your father ____ the floor in the morning?',
    [
      ['a', 'clean'],
      ['b', 'cleans'],
      ['c', 'cleaning'],
      ['d', 'cleaned'],
    ],
    'a',
    'Sau trợ động từ "Does", động từ chính giữ nguyên mẫu không chia: clean.',
  ),

  // Exercise 9: Look at the pictures and answer the questions (items 2–10; item 1 is example)
  cs2Fill(
    U14_VG,
    'ta_cs2_u14_ex9_2',
    'Unit 14 · Exercise 9 (2/10): Look at the picture and answer the question. (Example 1: What do you do in the morning? → I have breakfast in the morning.)',
    [
      {
        label: '2. What does she do in the morning?',
        answer: 'She washes the clothes in the morning.',
        accepted: ['She washes the clothes.'],
      },
    ],
    {
      imageUrl: cs2Img('u14_wash_clothes'),
      imageCaption: 'Cô ấy giặt quần áo vào buổi sáng',
    },
  ),
  cs2Fill(
    U14_VG,
    'ta_cs2_u14_ex9_3',
    'Unit 14 · Exercise 9 (3/10): Look at the picture and answer the question.',
    [
      {
        label: '3. What does he do in the evening?',
        answer: 'He washes the dishes in the evening.',
        accepted: ['He washes the dishes.'],
      },
    ],
    {
      imageUrl: gsImg('dishes'),
      imageCaption: 'Cậu ấy rửa bát đĩa vào buổi tối',
    },
  ),
  cs2Fill(
    U14_VG,
    'ta_cs2_u14_ex9_4',
    'Unit 14 · Exercise 9 (4/10): Look at the picture and answer the question.',
    [
      {
        label: '4. What do they do in the morning?',
        answer: 'They clean the floor in the morning.',
        accepted: ['They clean the floor.'],
      },
    ],
    {
      imageUrl: gsImg('act_clean_floor'),
      imageCaption: 'Họ lau sàn nhà vào buổi sáng',
    },
  ),
  cs2Fill(
    U14_VG,
    'ta_cs2_u14_ex9_5',
    'Unit 14 · Exercise 9 (5/10): Look at the picture and answer the question.',
    [
      {
        label: '5. When do you watch TV?',
        answer: 'I watch TV in the evening.',
        accepted: ['In the evening.', 'I watch tv in the evening.'],
      },
    ],
    {
      imageUrl: cs2Img('u14_tv_8pm'),
      imageCaption: 'Xem ti vi lúc 8:00 tối (8:00 PM)',
    },
  ),
  cs2Fill(
    U14_VG,
    'ta_cs2_u14_ex9_6',
    'Unit 14 · Exercise 9 (6/10): Look at the picture and answer the question.',
    [
      {
        label: '6. When does she cook dinner?',
        answer: 'She cooks dinner in the evening.',
        accepted: ['In the evening.'],
      },
    ],
    {
      imageUrl: cs2Img('u14_cook_6pm'),
      imageCaption: 'Nấu bữa tối lúc 6:00 tối (6:00 PM)',
    },
  ),
  cs2Fill(
    U14_VG,
    'ta_cs2_u14_ex9_7',
    'Unit 14 · Exercise 9 (7/10): Look at the picture and answer the question.',
    [
      {
        label: '7. When do they do the housework?',
        answer: 'They do the housework in the morning.',
        accepted: ['In the morning.'],
      },
    ],
    {
      imageUrl: cs2Img('u14_housework_9am'),
      imageCaption: 'Làm việc nhà lúc 9:00 sáng (9:00 AM)',
    },
  ),
  cs2Fill(
    U14_VG,
    'ta_cs2_u14_ex9_8',
    'Unit 14 · Exercise 9 (8/10): Look at the picture and answer the question.',
    [
      {
        label: '8. When do you read books?',
        answer: 'I read books in the evening.',
        accepted: ['In the evening.', 'I read books at night.', 'At night.'],
      },
    ],
    {
      imageUrl: cs2Img('u14_read_10pm'),
      imageCaption: 'Đọc sách lúc 10:00 tối (10:00 PM)',
    },
  ),
  cs2Fill(
    U14_VG,
    'ta_cs2_u14_ex9_9',
    'Unit 14 · Exercise 9 (9/10): Look at the picture and answer the question.',
    [
      {
        label: '9. Do you listen to music at noon?',
        answer: 'Yes, I do.',
      },
    ],
    {
      imageUrl: cs2Img('u14_music_1130am'),
      imageCaption: 'Nghe nhạc lúc 11:30 trưa (11:30 AM)',
    },
  ),
  cs2Fill(
    U14_VG,
    'ta_cs2_u14_ex9_10',
    'Unit 14 · Exercise 9 (10/10): Look at the picture and answer the question.',
    [
      {
        label: '10. Does she do the housework in the morning?',
        answer: "No, she doesn't.",
        accepted: ['No, she does not.'],
      },
    ],
    {
      imageUrl: cs2Img('u14_housework_830pm'),
      imageCaption: 'Làm việc nhà lúc 8:30 tối (8:30 PM)',
    },
  ),

  // Exercise 10: Dialogue ordering (6 lines)
  cs2Order(
    U14_VG,
    'ta_cs2_u14_ex10',
    'Unit 14 · Exercise 10: Read and number the sentences in the correct order (Sắp xếp 6 câu hội thoại về kế hoạch nghỉ hè theo đúng trình tự).',
    [
      'I do it in the morning. How about you? Do you have any plans yet?',
      'It’s so nice. When do you read English books?',
      'It’s summer vacation now. Do you have any plans for summer?',
      'Cool. I wish I can cook delicious meals for my family, too.',
      'Yes, I do. I will spend time listening to music and cooking meals for my family.',
      'Sure. I plan to read more English books and help my mom with the housework.',
    ],
    'It’s summer vacation now. Do you have any plans for summer? Sure. I plan to read more English books and help my mom with the housework. It’s so nice. When do you read English books? I do it in the morning. How about you? Do you have any plans yet? Yes, I do. I will spend time listening to music and cooking meals for my family. Cool. I wish I can cook delicious meals for my family, too.',
    {
      instruction: 'Bấm lần lượt vào từng lời thoại theo thứ tự từ 1 đến 6 để tạo thành đoạn hội thoại hoàn chỉnh.',
      points: 2,
      hint1: 'Câu mở đầu giới thiệu kỳ nghỉ hè và hỏi về kế hoạch: "It’s summer vacation now..."',
      hint2: 'Thứ tự: hỏi kế hoạch → trả lời đọc sách & làm việc nhà → hỏi khi nào đọc → trả lời buổi sáng & hỏi lại → trả lời nghe nhạc & nấu ăn → khen ngợi.',
    },
  ),

  // =========================================================================
  // LESSON 3: READING, REORDERING & WRITING (Exercises 11–15)
  // =========================================================================
  cs2Order(
    U14_RW,
    'ta_cs2_u14_ex11_1',
    'Unit 14 · Exercise 11 (1/5): Reorder the words to make a complete sentence.',
    ['do', 'in', 'you', 'What', 'the', 'do', 'morning', '?'],
    'What do you do in the morning?',
  ),
  cs2Order(
    U14_RW,
    'ta_cs2_u14_ex11_2',
    'Unit 14 · Exercise 11 (2/5): Reorder the words to make a complete sentence.',
    ['cooking', 'I', 'with', 'mother', 'help', 'the', 'my', '.'],
    'I help my mother with the cooking.',
  ),
  cs2Order(
    U14_RW,
    'ta_cs2_u14_ex11_3',
    'Unit 14 · Exercise 11 (3/5): Reorder the words to make a complete sentence.',
    ['in', 'together', 'TV', 'evening', 'family', 'My', 'watches', 'the', '.'],
    'My family watches TV together in the evening.',
  ),
  cs2Order(
    U14_RW,
    'ta_cs2_u14_ex11_4',
    'Unit 14 · Exercise 11 (4/5): Reorder the words to make a complete sentence.',
    ['your', 'afternoon', 'wash', 'you', 'in', 'Do', 'clothes', 'the', '?'],
    'Do you wash your clothes in the afternoon?',
  ),
  cs2Order(
    U14_RW,
    'ta_cs2_u14_ex11_5',
    'Unit 14 · Exercise 11 (5/5): Reorder the words to make a complete sentence.',
    ['with', 'housework', 'parents', 'I', 'the', 'do', 'my', '.'],
    'I do the housework with my parents.',
  ),

  // Exercise 12: Reading comprehension (5 Q&A)
  cs2Fill(
    U14_RW,
    'ta_cs2_u14_ex12',
    'Unit 14 · Exercise 12: Read the text and answer the questions (Đọc bài về ngày Chủ nhật và trả lời 5 câu hỏi).',
    [
      {
        label: '1. What does she do after having breakfast?',
        answer: 'She gets dressed, goes to the supermarket and goes to the comic store.',
        accepted: [
          'She gets dressed and goes to the supermarket to buy some things and goes to the comic store to read a book.',
          'She gets dressed then goes to the supermarket to buy some things and goes to the comic store to read a book.',
          'She gets dressed and goes to the supermarket.',
          'She gets dressed and has breakfast.',
        ],
      },
      {
        label: '2. What does she do at noon?',
        answer: 'She goes home and helps her mother with the cooking.',
        accepted: ['At noon, she goes home and helps her mother with the cooking.'],
      },
      {
        label: '3. When does she do the exercises given by the teacher?',
        answer: 'She does the exercises given by the teacher in the afternoon.',
        accepted: ['In the afternoon.', 'She does the exercises in the afternoon.'],
      },
      {
        label: '4. When does she watch TV?',
        answer: 'She watches TV in the evening.',
        accepted: ['In the evening.', 'She watches TV with her family in the evening.'],
      },
      {
        label: '5. Does she help her parents wash clothes?',
        answer: "No, she doesn't.",
        accepted: ['No, she does not.'],
      },
    ],
    {
      contextPassage: EX12_PASSAGE,
      difficulty: 'van_dung',
    },
  ),

  // Exercise 13: Cloze reading (5 blanks)
  cs2Fill(
    U14_RW,
    'ta_cs2_u14_ex13',
    'Unit 14 · Exercise 13: Read and fill in the blanks with suitable words (Điền 5 từ thích hợp vào chỗ trống).',
    [
      { label: 'Chỗ trống (1) — ____ Saturdays', answer: 'On' },
      { label: 'Chỗ trống (2) — ____ 8.00 a.m to noon', answer: 'from' },
      { label: 'Chỗ trống (3) — have ____ with my family at 11:30', answer: 'lunch' },
      { label: 'Chỗ trống (4) — go ____ at Vinmart or Lotte mart', answer: 'shopping' },
      { label: 'Chỗ trống (5) — usually ____ movies at home', answer: 'watch' },
    ],
    {
      contextPassage: EX13_PASSAGE_BLANKS,
      difficulty: 'van_dung',
      hint1: 'Chú ý các cụm cố định: On + thứ trong tuần, from ... to ..., have lunch, go shopping, watch movies.',
    },
  ),

  // Exercise 14: Match times to activities (self-contained with full passage!)
  cs2Match(
    U14_RW,
    'ta_cs2_u14_ex14',
    'Unit 14 · Exercise 14: Read the text above again and match the time with the correct activity (Đọc lại đoạn văn và nối thời điểm với hoạt động tương ứng).',
    [
      { leftText: '1. in the morning (8.00 a.m to noon)', rightText: 'do the housework' },
      { leftText: '2. at noon (11:30)', rightText: 'have lunch' },
      { leftText: '3. in the afternoon', rightText: 'go shopping' },
      { leftText: '4. in the evening', rightText: 'watch movies' },
    ],
    {
      contextPassage: EX14_PASSAGE_FILLED,
      leftColumnTitle: 'Thời điểm (Time)',
      rightColumnTitle: 'Hoạt động (Activity)',
    },
  ),

  // Exercise 15: Guided writing
  cs2Essay(
    U14_RW,
    'ta_cs2_u14_ex15',
    'Unit 14 · Exercise 15: Write a short paragraph about your Sunday activities (Viết đoạn văn ngắn kể về các hoạt động ngày Chủ nhật của em).',
    {
      contextPassage: [
        'Gợi ý (Cues):',
        '- What do you do on Sunday morning?',
        '- What do you do at noon?',
        '- What do you do in the afternoon?',
        '- What do you do in the evening?',
      ].join('\n'),
      criteria: [
        {
          id: 'c1',
          label: 'Nêu hoạt động buổi sáng & buổi trưa (morning / at noon)',
          points: 1,
          keywords: ['morning', 'noon', 'breakfast', 'lunch', 'clean', 'cook', 'housework'],
        },
        {
          id: 'c2',
          label: 'Nêu hoạt động buổi chiều & buổi tối (afternoon / evening)',
          points: 1,
          keywords: ['afternoon', 'evening', 'read', 'music', 'watch', 'homework', 'dishes'],
        },
        {
          id: 'c3',
          label: 'Đúng ngữ pháp thì Hiện tại đơn và diễn đạt mạch lạc',
          points: 1,
          keywords: ['Sunday', 'I', 'family', 'my'],
        },
      ],
      modelAnswer:
        'On Sunday morning, I get up at 7 o’clock and have breakfast with my family. Then I clean the floor and wash the clothes. At noon, I help my mother with the cooking and have lunch. In the afternoon, I read books and listen to music. In the evening, I do my homework and watch TV with my parents.',
      hint1: 'Viết lần lượt 4 buổi: in the morning → at noon → in the afternoon → in the evening.',
      hint2: 'Sử dụng các cụm từ vựng Unit 14: clean the floor, help with the cooking, wash the dishes, read books, watch TV.',
    },
  ),
];
