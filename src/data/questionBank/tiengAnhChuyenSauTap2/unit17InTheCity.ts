import {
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

const U17_THEORY: Cs2Scope = {
  topicId: 'ta_gs_u17',
  lessonId: 'ta_cs2_u17_theory',
  examIds: [],
};

const U17_VG: Cs2Scope = {
  topicId: 'ta_gs_u17',
  lessonId: 'ta_cs2_u17_vocab_gram',
  examIds: [],
};

const U17_RW: Cs2Scope = {
  topicId: 'ta_gs_u17',
  lessonId: 'ta_cs2_u17_read_write',
  examIds: [],
};

export const U17_CS2_VOCAB_WORDS = [
  'get',
  'straight',
  'left',
  'right',
  'round',
  'stop',
  'turn',
  'cross',
];

const EX9_PASSAGE = [
  'My name is Victoria. I am a pupil at Archimes Primary School. My house is far from my school. It is about 12 km so I have to go to school early. I usually leave home at half past six. This is how I go to school every day. I go straight on the road, turn right at the Lotte centre, continue to go straight for about 5 minutes, then turn right at the crossroad and keep going straight for about 5 meters. And finally, I cycle along the trees from where I can see my school across the street.',
].join('\n');

export const TIENG_ANH_CS2_UNIT17: Cs2QuestionList = [
  // =========================================================================
  // LESSON 1: I–III THEORY + PHONICS (Exercise 1 & 2)
  // =========================================================================
  cs2LetterBlank(
    U17_THEORY,
    'ta_cs2_u17_ex1_1',
    'Unit 17 · Exercise 1 (1/4): Look at the photo and complete the word with missing letters.',
    'b __ __ k s h o p',
    'bookshop',
    {
      imageUrl: gsImg('bookstore'),
      imageCaption: 'Hiệu sách (bookshop)',
    },
  ),
  cs2LetterBlank(
    U17_THEORY,
    'ta_cs2_u17_ex1_2',
    'Unit 17 · Exercise 1 (2/4): Look at the photo and complete the word with missing letters.',
    'c __ m p s __ t e',
    'campsite',
    {
      imageUrl: gsImg('u10_campsite'),
      imageCaption: 'Khu cắm trại (campsite)',
    },
  ),
  cs2LetterBlank(
    U17_THEORY,
    'ta_cs2_u17_ex1_3',
    'Unit 17 · Exercise 1 (3/4): Look at the photo and complete the word with missing letters.',
    's __ p e r m __ r k e t',
    'supermarket',
    {
      imageUrl: gsImg('u10_supermarket'),
      imageCaption: 'Siêu thị (supermarket)',
    },
  ),
  cs2LetterBlank(
    U17_THEORY,
    'ta_cs2_u17_ex1_4',
    'Unit 17 · Exercise 1 (4/4): Look at the photo and complete the word with missing letters.',
    'b __ k __ r y',
    'bakery',
    {
      imageUrl: gsImg('bakery'),
      imageCaption: 'Tiệm bánh mì (bakery)',
    },
  ),

  // Exercise 2: Word stress (4 items)
  cs2Mc(
    U17_THEORY,
    'ta_cs2_u17_ex2_1',
    'Unit 17 · Exercise 2 (1/4): Choose the syllable of "BOOKSHOP" that has a stronger sound.',
    [
      ['a', 'BOOK (ˈbookshop)'],
      ['b', 'SHOP (bookˈshop)'],
    ],
    'a',
    'Từ ghép "bookshop" (/ˈbʊkʃɒp/) nhấn trọng âm vào âm tiết thứ nhất: BOOK.',
  ),
  cs2Mc(
    U17_THEORY,
    'ta_cs2_u17_ex2_2',
    'Unit 17 · Exercise 2 (2/4): Choose the syllable of "CAMPSITE" that has a stronger sound.',
    [
      ['a', 'CAMP (ˈcampsite)'],
      ['b', 'SITE (campˈsite)'],
    ],
    'a',
    'Từ ghép "campsite" (/ˈkæmpsaɪt/) nhấn trọng âm vào âm tiết thứ nhất: CAMP.',
  ),
  cs2Mc(
    U17_THEORY,
    'ta_cs2_u17_ex2_3',
    'Unit 17 · Exercise 2 (3/4): Choose the syllable of "SUPERMARKET" that has a stronger sound.',
    [
      ['a', 'SU (ˈsupermarket)'],
      ['b', 'PER (suˈpermarket)'],
      ['c', 'MAR (superˈmarket)'],
      ['d', 'KET (supermarˈket)'],
    ],
    'a',
    'Từ "supermarket" (/ˈsuːpəmɑːkɪt/) nhấn trọng âm chính vào âm tiết thứ nhất: SU.',
  ),
  cs2Mc(
    U17_THEORY,
    'ta_cs2_u17_ex2_4',
    'Unit 17 · Exercise 2 (4/4): Choose the syllable of "BAKERY" that has a stronger sound.',
    [
      ['a', 'BA (ˈbakery)'],
      ['b', 'KE (baˈkery)'],
      ['c', 'RY (bakeˈry)'],
    ],
    'a',
    'Từ "bakery" (/ˈbeɪkəri/) nhấn trọng âm vào âm tiết thứ nhất: BA.',
  ),

  // =========================================================================
  // LESSON 2: TRAFFIC SIGNS & DIRECTIONS (Exercises 3–6)
  // =========================================================================
  cs2Fill(
    U17_VG,
    'ta_cs2_u17_ex3_fill',
    'Unit 17 · Exercise 3A: Fill in the blanks to complete 6 traffic sign phrases.',
    [
      { label: '1. st_p →', answer: 'stop' },
      { label: '2. go str_ _ght →', answer: 'go straight' },
      { label: '3. t_rn r_ght →', answer: 'turn right' },
      { label: '4. tu_n left →', answer: 'turn left' },
      { label: '5. _urn r_und →', answer: 'turn round', accepted: ['turn around'] },
      { label: '6. cr_ss the r_ _d →', answer: 'cross the road' },
    ],
    { difficulty: 'co_ban' },
  ),
  cs2Match(
    U17_VG,
    'ta_cs2_u17_ex3_match',
    'Unit 17 · Exercise 3B: Match each direction phrase with the correct road sign picture.',
    [
      { leftText: '1. stop', rightText: 'Sign E', rightImageUrl: cs2Img('u17_sign_stop') },
      { leftText: '2. go straight', rightText: 'Sign C', rightImageUrl: cs2Img('u17_sign_straight') },
      { leftText: '3. turn right', rightText: 'Sign B', rightImageUrl: cs2Img('u17_sign_right') },
      { leftText: '4. turn left', rightText: 'Sign F', rightImageUrl: cs2Img('u17_sign_left') },
      { leftText: '5. turn round', rightText: 'Sign A', rightImageUrl: cs2Img('u17_sign_u_turn') },
      { leftText: '6. cross the road', rightText: 'Sign D', rightImageUrl: cs2Img('u17_sign_crosswalk') },
    ],
    {
      leftColumnTitle: 'Directions',
      rightColumnTitle: 'Traffic Signs',
    },
  ),

  // Exercise 4: Pick out redundant letter (5 items)
  cs2Fill(
    U17_VG,
    'ta_cs2_u17_ex4',
    'Unit 17 · Exercise 4: Pick out a redundant letter to make the correct phrase.',
    [
      { label: '1. CROSST THE ROAD →', answer: 'cross the road' },
      { label: '2. TEURN LEFT →', answer: 'turn left' },
      { label: '3. TURN RAIGHT →', answer: 'turn right' },
      { label: '4. STOPP →', answer: 'stop' },
      { label: '5. TURN ROUNND →', answer: 'turn round' },
    ],
    { difficulty: 'co_ban' },
  ),

  // Exercise 5: Look at pictures & answer (4 items)
  cs2Fill(
    U17_VG,
    'ta_cs2_u17_ex5_1',
    'Unit 17 · Exercise 5 (1/4): Look at the direction sign and answer the question.',
    [{ label: '1. How can I get to the swimming pool?', answer: 'Turn right.' }],
    {
      imageUrl: cs2Img('u17_dir_right_pool'),
      imageCaption: 'Biển rẽ phải → Bể bơi (swimming pool)',
    },
  ),
  cs2Fill(
    U17_VG,
    'ta_cs2_u17_ex5_2',
    'Unit 17 · Exercise 5 (2/4): Look at the direction signs and answer the question.',
    [{ label: '2. How can I get to the bookshop?', answer: 'Go straight and turn left.' }],
    {
      imageUrl: cs2Img('u17_dir_straight_left_bookshop'),
      imageCaption: 'Đi thẳng rồi rẽ trái → Hiệu sách (bookshop)',
    },
  ),
  cs2Fill(
    U17_VG,
    'ta_cs2_u17_ex5_3',
    'Unit 17 · Exercise 5 (3/4): Look at the direction signs and answer the question.',
    [{ label: '3. How can I get to the cinema?', answer: 'Go straight and turn right.' }],
    {
      imageUrl: cs2Img('u17_dir_straight_right_cinema'),
      imageCaption: 'Đi thẳng rồi rẽ phải → Rạp chiếu phim (cinema)',
    },
  ),
  cs2Fill(
    U17_VG,
    'ta_cs2_u17_ex5_4',
    'Unit 17 · Exercise 5 (4/4): Look at the direction sign and answer the question.',
    [
      {
        label: '4. How can I get to the bookshop?',
        answer: 'Turn round.',
        accepted: [
          'Turn around.',
          'Turn around and the bookshop is on the corner of the street.',
          'Turn round and the bookshop is on the corner of the street.',
        ],
      },
    ],
    {
      imageUrl: cs2Img('u17_dir_uturn_bookshop'),
      imageCaption: 'Quay đầu lại → Hiệu sách (bookshop)',
    },
  ),

  // Exercise 6: Complete 5 sentences
  cs2Fill(
    U17_VG,
    'ta_cs2_u17_ex6',
    'Unit 17 · Exercise 6: Read and complete the following sentences.',
    [
      {
        label: '1. Excuse me! How can I get to the shopping ____?',
        answer: 'centre',
        accepted: ['mall', 'center'],
      },
      { label: '2. ____ right at the bookshop. It’s next to the post office.', answer: 'Turn' },
      { label: '3. Is there a ____ near here? I want to buy some bread.', answer: 'bakery' },
      { label: '4. ____ straight and turn left.', answer: 'Go' },
      { label: '5. There is a food stall ____ Hai Ba Trung Street.', answer: 'in', accepted: ['on'] },
    ],
    { difficulty: 'van_dung' },
  ),

  // =========================================================================
  // LESSON 3: DIALOGUE, REORDERING, READING & WRITING (Exercises 7–10)
  // =========================================================================
  cs2Order(
    U17_RW,
    'ta_cs2_u17_ex7',
    'Unit 17 · Exercise 7: Read and order the sentences to make a complete conversation.',
    [
      'Yes. There’s a bookshop in Xuan Thuy Street.',
      'Go straight and turn right. It’s on your right.',
      'Thank you very much for your help.',
      'Excuse me. Is there a bookshop near here?',
      'From the bookshop, you go straight then turn right. It’s on the corner of the street.',
      'How can I get there?',
      'Got it. I have to go to the sports centre after that. Can you tell me how to get there?',
    ],
    'Excuse me. Is there a bookshop near here? Yes. There’s a bookshop in Xuan Thuy Street. How can I get there? Go straight and turn right. It’s on your right. Got it. I have to go to the sports centre after that. Can you tell me how to get there? From the bookshop, you go straight then turn right. It’s on the corner of the street. Thank you very much for your help.',
    {
      instruction: 'Click each sentence in order from 1 to 7.',
      points: 2,
      hint1: 'Câu mở đầu lịch sự hỏi đường: "Excuse me. Is there a bookshop near here?"',
      hint2: 'Thứ tự: D → A → F → B → G → E → C.',
    },
  ),

  // Exercise 8: Reorder 5 sentences
  cs2Order(
    U17_RW,
    'ta_cs2_u17_ex8_1',
    'Unit 17 · Exercise 8 (1/5): Reorder the words to make a complete sentence.',
    ['campsite', 'How', 'can', 'to', 'I', 'get', 'the', '?'],
    'How can I get to the campsite?',
  ),
  cs2Order(
    U17_RW,
    'ta_cs2_u17_ex8_2',
    'Unit 17 · Exercise 8 (2/5): Reorder the words to make a complete sentence.',
    ['bookshop', 'left', 'the', 'is', 'The', 'on', '.'],
    'The bookshop is on the left.',
  ),
  cs2Order(
    U17_RW,
    'ta_cs2_u17_ex8_3',
    'Unit 17 · Exercise 8 (3/5): Reorder the words to make a complete sentence.',
    ['straight', 'turn', 'and', 'Go', 'left', '.'],
    'Go straight and turn left.',
  ),
  cs2Order(
    U17_RW,
    'ta_cs2_u17_ex8_4',
    'Unit 17 · Exercise 8 (4/5): Reorder the words to make a complete sentence.',
    ['food stall', 'here', 'Is', 'near', 'a', 'there', '?'],
    'Is there a food stall near here?',
  ),
  cs2Order(
    U17_RW,
    'ta_cs2_u17_ex8_5',
    'Unit 17 · Exercise 8 (5/5): Reorder the words to make a complete sentence.',
    ['is', 'swimming pool', 'Oxford', 'in', 'Street', 'a', 'There', '.'],
    'There is a swimming pool in Oxford Street.',
  ),

  // Exercise 9: Reading True / False (Victoria)
  cs2TrueFalse(
    U17_RW,
    'ta_cs2_u17_ex9',
    'Unit 17 · Exercise 9: Read the passage about Victoria’s way to school and decide True (T) or False (F).',
    EX9_PASSAGE,
    [
      ['She studies at Archimes Primary School.', true, 'Đoạn văn viết: "I am a pupil at Archimes Primary School." → True.'],
      ['The school is near her house.', false, 'Đoạn văn viết: "My house is far from my school. It is about 12 km." → False.'],
      ['She has to leave home early.', true, 'Đoạn văn viết: "so I have to go to school early. I usually leave home at half past six." → True.'],
      ['She has to turn right at the Lotte centre.', true, 'Đoạn văn viết: "turn right at the Lotte centre" → True.'],
      ['She has to turn left at the crossroad.', false, 'Đoạn văn viết: "then turn right at the crossroad" (rẽ phải, không phải rẽ trái) → False.'],
    ],
  ),

  // Exercise 10: Guided writing with route diagram
  cs2Essay(
    U17_RW,
    'ta_cs2_u17_ex10',
    'Unit 17 · Exercise 10: Look at the route map and write about the way you go to your grandmother’s house.',
    {
      contextPassage: [
        'Follow the route arrows from the starting point to your grandmother’s house:',
        '1. Go straight',
        '2. Turn left and go straight',
        '3. Turn right and go straight',
        '4. Turn right again; the house is on the left / at the end of the road.',
      ].join('\n'),
      imageUrl: cs2Img('u17_grandma_route'),
      imageCaption: 'Sơ đồ đường đi tới nhà bà (Unit 17 · Exercise 10)',
      criteria: [
        {
          id: 'c1',
          label: 'Giới thiệu điểm đến (grandmother’s house / way to...)',
          points: 1,
          keywords: ['grandmother', 'house', 'way', 'go'],
        },
        {
          id: 'c2',
          label: 'Sử dụng đúng các cụm chỉ đường (go straight, turn left, turn right)',
          points: 1,
          keywords: ['straight', 'left', 'right', 'turn'],
        },
        {
          id: 'c3',
          label: 'Trình bày mạch lạc các bước theo thứ tự (First, Then, Next, Finally)',
          points: 1,
          keywords: ['first', 'then', 'next', 'finally', 'street', 'road'],
        },
      ],
      modelAnswer:
        'This is how I go to my grandmother’s house. First, I go straight along the road. Next, I turn left and keep going straight. Then, I turn right and walk straight to the corner. Finally, I turn right again and I can see my grandmother’s big house on the left.',
      hint1: 'Dùng các từ nối First, Next, Then, Finally để mô tả từng khúc cua theo mũi tên.',
      hint2: 'Nhớ dùng đúng cấu trúc: go straight, turn left, turn right.',
    },
  ),
];
