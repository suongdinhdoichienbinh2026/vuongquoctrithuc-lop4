import {
  CS2_SOURCE_LABEL,
  Cs2QuestionList,
  Cs2Scope,
  cs2Essay,
  cs2Fill,
  cs2Img,
  cs2LetterBlank,
  cs2Mc,
  cs2Order,
} from './helpers';

const U18_THEORY: Cs2Scope = {
  topicId: 'ta_gs_u18',
  lessonId: 'ta_cs2_u18_theory',
  examIds: [],
};

const U18_VG: Cs2Scope = {
  topicId: 'ta_gs_u18',
  lessonId: 'ta_cs2_u18_vocab_gram',
  examIds: [],
};

const U18_RW: Cs2Scope = {
  topicId: 'ta_gs_u18',
  lessonId: 'ta_cs2_u18_read_write',
  examIds: [],
};

const U18_VOCAB_AND_GRAMMAR_GUIDE = [
  `Nguồn: ${CS2_SOURCE_LABEL} — Unit 18: At the Shopping Centre`,
  'I. VOCABULARY (8 từ vựng trọng tâm):',
  '1. behind /bɪˈhaɪnd/ (prep): đằng sau — My house is behind the bakery.',
  '2. between /bɪˈtwiːn/ (prep): ở giữa — The pet shop is between the sports shop and the bookshop.',
  '3. near /nɪə(r)/ (prep): gần — My house is near the museum.',
  '4. opposite /ˈɒpəzɪt/ (prep): đối diện — The gift shop is opposite the cinema.',
  '5. shop /ʃɒp/ (n): cửa hàng — There are many shops in the shopping centre.',
  '6. skirt /skɜːt/ (n): váy — Your skirt is so nice.',
  '7. T-shirt /ˈtiː ʃɜːt/ (n): áo phông — My T-shirt is 50,000 dong.',
  '8. thousand /ˈθaʊznd/ (no.): nghìn — My pen is 30 thousand dong.',
  '',
  'II. GRAMMAR (2 mẫu câu trọng tâm):',
  '1. Hỏi vị trí của nơi nào đó: Where is the + place? → It’s + preposition + place. (VD: Where’s the bookshop? — It’s near the gift shop.)',
  '2. Hỏi giá tiền của đồ vật: How much is the + thing? → It’s + price. (VD: How much is the T-shirt? — It’s 50,000 dong.)',
  '',
  'III. PHONICS (Trọng âm rơi vào âm tiết thứ hai):',
  '• /beˈhind/ · /beˈtween/ · /beˈfore/ · /canˈteen/',
].join('\n');

export const U18_CS2_VOCAB_WORDS = [
  'behind',
  'between',
  'near',
  'opposite',
  'shop',
  'skirt',
  'T-shirt',
  'thousand',
];

const EX9_PASSAGE = [
  'Lily’s family is at the Aeon Mall. There are so many shops here so they can find anything they want. There is a bookshop in the corner of the centre. Lily’s brother buys a comic book. It is 50,000 dong. Her parents want to buy a new skirt for her so they go to the clothes shop. It is next to the bookshop. The skirt costs 90,000 dong. There is a bakery opposite the bookshop so they go there and buy some bread when they feel hungry. Lily wants to buy something for her dogs, so they go to the pet shop. The pet shop is behind the bakery. She buys food for her dogs. It is 90,000 dong.',
].join('\n');

export const TIENG_ANH_CS2_UNIT18: Cs2QuestionList = [
  // =========================================================================
  // LESSON 1: I–III THEORY + PHONICS (Exercise 1 & 2)
  // =========================================================================
  cs2LetterBlank(
    U18_THEORY,
    'ta_cs2_u18_ex1_1',
    'Unit 18 · Exercise 1 (1/4): Look at the photo and complete the word with missing letters.',
    'b e __ __ __ __',
    'behind',
    {
      imageUrl: cs2Img('u18_behind_bush'),
      imageCaption: 'Đằng sau bụi cây (behind)',
      contextPassage: U18_VOCAB_AND_GRAMMAR_GUIDE,
    },
  ),
  cs2LetterBlank(
    U18_THEORY,
    'ta_cs2_u18_ex1_2',
    'Unit 18 · Exercise 1 (2/4): Look at the photo and complete the word with missing letters.',
    'b e t __ __ __ __',
    'between',
    {
      imageUrl: cs2Img('u18_between_shops'),
      imageCaption: 'Ở giữa hai cửa hàng (between)',
    },
  ),
  cs2LetterBlank(
    U18_THEORY,
    'ta_cs2_u18_ex1_3',
    'Unit 18 · Exercise 1 (3/4): Look at the photo and complete the word with missing letters.',
    'b e __ __ __ __',
    'before',
    {
      imageUrl: cs2Img('u18_before_calendar'),
      imageCaption: 'Trước đó trên tờ lịch (before)',
    },
  ),
  cs2LetterBlank(
    U18_THEORY,
    'ta_cs2_u18_ex1_4',
    'Unit 18 · Exercise 1 (4/4): Look at the photo and complete the word with missing letters.',
    'c a n __ __ __ __',
    'canteen',
    {
      imageUrl: cs2Img('u18_canteen'),
      imageCaption: 'Căn tin trường học (canteen)',
    },
  ),

  // Exercise 2: Word stress (4 items — 2nd syllable!)
  cs2Mc(
    U18_THEORY,
    'ta_cs2_u18_ex2_1',
    'Unit 18 · Exercise 2 (1/4): Choose the syllable of "BEFORE" that has a stronger sound.',
    [
      ['a', 'BE (ˈbefore)'],
      ['b', 'FORE (beˈfore)'],
    ],
    'b',
    'Từ "before" (/bɪˈfɔː(r)/) nhấn trọng âm vào âm tiết thứ hai: FORE.',
  ),
  cs2Mc(
    U18_THEORY,
    'ta_cs2_u18_ex2_2',
    'Unit 18 · Exercise 2 (2/4): Choose the syllable of "BEHIND" that has a stronger sound.',
    [
      ['a', 'BE (ˈbehind)'],
      ['b', 'HIND (beˈhind)'],
    ],
    'b',
    'Từ "behind" (/bɪˈhaɪnd/) nhấn trọng âm vào âm tiết thứ hai: HIND.',
  ),
  cs2Mc(
    U18_THEORY,
    'ta_cs2_u18_ex2_3',
    'Unit 18 · Exercise 2 (3/4): Choose the syllable of "BETWEEN" that has a stronger sound.',
    [
      ['a', 'BET (ˈbetween)'],
      ['b', 'WEEN (beˈtween)'],
    ],
    'b',
    'Từ "between" (/bɪˈtwiːn/) nhấn trọng âm vào âm tiết thứ hai: WEEN.',
  ),
  cs2Mc(
    U18_THEORY,
    'ta_cs2_u18_ex2_4',
    'Unit 18 · Exercise 2 (4/4): Choose the syllable of "CANTEEN" that has a stronger sound.',
    [
      ['a', 'CAN (ˈcanteen)'],
      ['b', 'TEEN (canˈteen)'],
    ],
    'b',
    'Từ "canteen" (/kænˈtiːn/) nhấn trọng âm vào âm tiết thứ hai: TEEN.',
  ),

  // =========================================================================
  // LESSON 2: PREPOSITIONS & PRICES (Exercises 3–6)
  // =========================================================================
  cs2LetterBlank(
    U18_VG,
    'ta_cs2_u18_ex3_1',
    'Unit 18 · Exercise 3 (1/6): Look at the picture and fill in the missing letters.',
    'n __ __ r',
    'near',
    { imageUrl: cs2Img('u18_house_near_museum'), imageCaption: 'Ngôi nhà ở gần bảo tàng (near)' },
  ),
  cs2LetterBlank(
    U18_VG,
    'ta_cs2_u18_ex3_2',
    'Unit 18 · Exercise 3 (2/6): Look at the picture and fill in the missing letters.',
    'o p p __ s __ t e',
    'opposite',
    { imageUrl: cs2Img('u18_opposite_people'), imageCaption: 'Đứng đối diện nhau (opposite)' },
  ),
  cs2LetterBlank(
    U18_VG,
    'ta_cs2_u18_ex3_3',
    'Unit 18 · Exercise 3 (3/6): Look at the picture and fill in the missing letters.',
    'b __ h __ n d',
    'behind',
    { imageUrl: cs2Img('u18_house_behind_bakery'), imageCaption: 'Ngôi nhà ở đằng sau tiệm bánh (behind)' },
  ),
  cs2LetterBlank(
    U18_VG,
    'ta_cs2_u18_ex3_4',
    'Unit 18 · Exercise 3 (4/6): Look at the picture and fill in the missing letters.',
    'b __ t w e __ n',
    'between',
    { imageUrl: cs2Img('u18_between_shops'), imageCaption: 'Hiệu sách ở giữa tiệm bánh và rạp phim (between)' },
  ),
  cs2LetterBlank(
    U18_VG,
    'ta_cs2_u18_ex3_5',
    'Unit 18 · Exercise 3 (5/6): Look at the picture and fill in the missing letters.',
    't h __ u s __ n d',
    'thousand',
    { imageUrl: cs2Img('u18_note_1000'), imageCaption: 'Tờ tiền mệnh giá 1000 (thousand)' },
  ),
  cs2LetterBlank(
    U18_VG,
    'ta_cs2_u18_ex3_6',
    'Unit 18 · Exercise 3 (6/6): Look at the picture and fill in the missing letters.',
    'h __ n d r __ d',
    'hundred',
    { imageUrl: cs2Img('u18_note_100'), imageCaption: 'Tờ tiền mệnh giá 100 (hundred)' },
  ),

  // Exercise 4: Pick out redundant letter (5 items)
  cs2Fill(
    U18_VG,
    'ta_cs2_u18_ex4',
    'Unit 18 · Exercise 4: Pick out a redundant letter to make the correct word (Bỏ 1 chữ cái thừa và viết lại từ đúng).',
    [
      { label: '1. OPPOUSITE →', answer: 'opposite' },
      { label: '2. BETWIEEN →', answer: 'between' },
      { label: '3. NIEAR →', answer: 'near' },
      { label: '4. BEHAIND →', answer: 'behind' },
      { label: '5. THOUSAUND →', answer: 'thousand' },
    ],
    { difficulty: 'co_ban' },
  ),

  // Exercise 5: Look at pictures & answer (8 items)
  cs2Fill(
    U18_VG,
    'ta_cs2_u18_ex5_1',
    'Unit 18 · Exercise 5 (1/8): Look at the picture and answer the question.',
    [
      {
        label: '1. Where is the bookshop? — It’s ____ the supermarket.',
        answer: 'near',
        accepted: ['next to', "It's near the supermarket."],
      },
    ],
    {
      imageUrl: cs2Img('u18_ex5_bookshop_near_supermarket'),
      imageCaption: 'Hiệu sách ở gần siêu thị (near)',
    },
  ),
  cs2Fill(
    U18_VG,
    'ta_cs2_u18_ex5_2',
    'Unit 18 · Exercise 5 (2/8): Look at the picture and answer the question.',
    [
      {
        label: '2. Where is the cinema? — It’s ____.',
        answer: 'between the bookshop and the bakery',
        accepted: [
          'between the bakery and the bookshop',
          "It's between the bookshop and the bakery.",
          "It's between the bakery and the bookshop.",
        ],
      },
    ],
    {
      imageUrl: cs2Img('u18_ex5_cinema_between'),
      imageCaption: 'Rạp chiếu phim nằm giữa tiệm bánh và hiệu sách',
    },
  ),
  cs2Fill(
    U18_VG,
    'ta_cs2_u18_ex5_3',
    'Unit 18 · Exercise 5 (3/8): Look at the picture and answer the question.',
    [
      {
        label: '3. Where is the bakery? — It’s ____.',
        answer: 'behind the cinema',
        accepted: ["It's behind the cinema."],
      },
    ],
    {
      imageUrl: cs2Img('u18_ex5_bakery_behind_cinema'),
      imageCaption: 'Tiệm bánh nằm đằng sau rạp chiếu phim',
    },
  ),
  cs2Fill(
    U18_VG,
    'ta_cs2_u18_ex5_4',
    'Unit 18 · Exercise 5 (4/8): Look at the picture and answer the question.',
    [
      {
        label: '4. Where is the library? — It’s ____.',
        answer: 'opposite the food stall',
        accepted: ["It's opposite the food stall."],
      },
    ],
    {
      imageUrl: cs2Img('u18_ex5_library_opposite_foodstall'),
      imageCaption: 'Thư viện đối diện quầy đồ ăn qua con đường',
    },
  ),
  cs2Fill(
    U18_VG,
    'ta_cs2_u18_ex5_5',
    'Unit 18 · Exercise 5 (5/8): Look at the price tag and answer the question.',
    [
      {
        label: '5. How much is the pen? — It’s ____ dong.',
        answer: 'twenty thousand',
        accepted: ['20,000', '20.000', '20000'],
      },
    ],
    {
      imageUrl: cs2Img('u18_ex5_pen_20000'),
      imageCaption: 'Chiếc bút giá 20.000 đồng',
    },
  ),
  cs2Fill(
    U18_VG,
    'ta_cs2_u18_ex5_6',
    'Unit 18 · Exercise 5 (6/8): Look at the price tag and answer the question.',
    [
      {
        label: '6. How much is the skirt? — It’s ____ dong.',
        answer: 'eighty thousand',
        accepted: ['80,000', '80.000', '80000'],
      },
    ],
    {
      imageUrl: cs2Img('u18_ex5_skirt_80000'),
      imageCaption: 'Chân váy giá 80.000 đồng',
    },
  ),
  cs2Fill(
    U18_VG,
    'ta_cs2_u18_ex5_7',
    'Unit 18 · Exercise 5 (7/8): Look at the price tag and answer the question.',
    [
      {
        label: '7. How much is the T-shirt? — It’s ____.',
        answer: 'seventy thousand dong',
        accepted: ['70,000 dong', '70.000 dong', '70000 dong', "It's seventy thousand dong."],
      },
    ],
    {
      imageUrl: cs2Img('u18_ex5_tshirt_70000'),
      imageCaption: 'Áo phông giá 70.000 đồng',
    },
  ),
  cs2Fill(
    U18_VG,
    'ta_cs2_u18_ex5_8',
    'Unit 18 · Exercise 5 (8/8): Look at the price tag and answer the question.',
    [
      {
        label: '8. How much is the school bag? — It’s ____.',
        answer: 'ninety thousand dong',
        accepted: ['90,000 dong', '90.000 dong', '90000 dong', "It's ninety thousand dong."],
      },
    ],
    {
      imageUrl: cs2Img('u18_ex5_bag_90000'),
      imageCaption: 'Cặp sách giá 90.000 đồng',
    },
  ),

  // Exercise 6: Box cloze (5 items)
  cs2Fill(
    U18_VG,
    'ta_cs2_u18_ex6',
    'Unit 18 · Exercise 6: Fill in the blanks by using the words in the box.',
    [
      { label: '1. How can I ____ to the shopping centre?', answer: 'get' },
      { label: '2. Go straight and turn left. It’s ____ the bakery and the gift shop.', answer: 'between' },
      { label: '3. How ____ is this T-shirt?', answer: 'much' },
      { label: '4. It is ____ thousand dong.', answer: 'fifty' },
      { label: '5. How much is that ____ bag?', answer: 'school' },
    ],
    {
      expression: 'Box: school · fifty · get · between · much',
    },
  ),

  // =========================================================================
  // LESSON 3: DIALOGUE, REORDERING, READING & WRITING (Exercises 7–10)
  // =========================================================================
  cs2Order(
    U18_RW,
    'ta_cs2_u18_ex7_a',
    'Unit 18 · Exercise 7 (Part A): Read and number the sentences in the correct order (Hội thoại hỏi giá váy và áo sơ mi).',
    [
      'That is fifty thousand dong.',
      'And how much is that blouse?',
      'It’s ninety thousand dong.',
      'Excuse me! How much is this skirt?',
    ],
    'Excuse me! How much is this skirt? It’s ninety thousand dong. And how much is that blouse? That is fifty thousand dong.',
    {
      instruction: 'Bấm lần lượt 4 câu theo đúng thứ tự hội thoại từ 1 đến 4.',
      hint1: 'Câu hỏi mở đầu: "Excuse me! How much is this skirt?" (D → C → B → A).',
    },
  ),
  cs2Order(
    U18_RW,
    'ta_cs2_u18_ex7_b',
    'Unit 18 · Exercise 7 (Part B): Read and number the sentences in the correct order (Hội thoại khen áo phông đẹp và hỏi giá).',
    [
      'How much is it?',
      'It’s eighty thousand dong.',
      'Your T-shirt is so nice.',
      'It’s so nice of you. I love it very much.',
    ],
    'Your T-shirt is so nice. It’s so nice of you. I love it very much. How much is it? It’s eighty thousand dong.',
    {
      instruction: 'Bấm lần lượt 4 câu theo đúng thứ tự hội thoại từ 1 đến 4.',
      hint1: 'Câu mở đầu khen chiếc áo: "Your T-shirt is so nice." (A → D → B → C).',
    },
  ),

  // Exercise 8: 5 sentence reorders
  cs2Order(
    U18_RW,
    'ta_cs2_u18_ex8_1',
    'Unit 18 · Exercise 8 (1/5): Reorder the words to make a complete sentence.',
    ['opposite', 'pet', 'bookshop', 'shop', 'is', 'the', 'The', '.'],
    'The bookshop is opposite the pet shop.',
    { acceptedSentences: ['The pet shop is opposite the bookshop.'] },
  ),
  cs2Order(
    U18_RW,
    'ta_cs2_u18_ex8_2',
    'Unit 18 · Exercise 8 (2/5): Reorder the words to make a complete sentence.',
    ['clothes', 'Where', 'shop', 'is', 'the', '?'],
    'Where is the clothes shop?',
  ),
  cs2Order(
    U18_RW,
    'ta_cs2_u18_ex8_3',
    'Unit 18 · Exercise 8 (3/5): Reorder the words to make a complete sentence.',
    ['shop', 'The', 'sports', 'is', 'behind', 'toy', 'the', 'shop', '.'],
    'The sports shop is behind the toy shop.',
    { acceptedSentences: ['The toy shop is behind the sports shop.'] },
  ),
  cs2Order(
    U18_RW,
    'ta_cs2_u18_ex8_4',
    'Unit 18 · Exercise 8 (4/5): Reorder the words to make a complete sentence.',
    ['bakery', 'The', 'shopping', 'centre', 'is', 'near', 'the', '.'],
    'The shopping centre is near the bakery.',
    { acceptedSentences: ['The bakery is near the shopping centre.'] },
  ),
  cs2Order(
    U18_RW,
    'ta_cs2_u18_ex8_5',
    'Unit 18 · Exercise 8 (5/5): Reorder the words to make a complete sentence.',
    ['house', 'behind', 'My', 'is', 'school', 'my', '.'],
    'My house is behind my school.',
    { acceptedSentences: ['My school is behind my house.'] },
  ),

  // Exercise 9: Reading Aeon Mall (5 Q&A)
  cs2Fill(
    U18_RW,
    'ta_cs2_u18_ex9',
    'Unit 18 · Exercise 9: Read the passage about Lily’s family at the Aeon Mall and answer the questions.',
    [
      {
        label: '1. Where is the bookshop?',
        answer: "It's in the corner of the centre.",
        accepted: ['It is in the corner of the centre.', 'In the corner of the centre.'],
      },
      {
        label: '2. Where is the clothes shop?',
        answer: 'It is next to the bookshop.',
        accepted: ["It's next to the bookshop.", 'Next to the bookshop.'],
      },
      {
        label: '3. Where is the pet shop?',
        answer: 'It is behind the bakery.',
        accepted: ["It's behind the bakery.", 'Behind the bakery.'],
      },
      {
        label: '4. How much is the comic book?',
        answer: 'It is 50,000 dong.',
        accepted: ["It's 50,000 dong.", 'It is fifty thousand dong.', '50,000 dong'],
      },
      {
        label: '5. How much is the skirt?',
        answer: "It's 90,000 dong.",
        accepted: ['It is 90,000 dong.', 'It is ninety thousand dong.', '90,000 dong'],
      },
    ],
    {
      contextPassage: EX9_PASSAGE,
      difficulty: 'van_dung',
    },
  ),

  // Exercise 10: Guided writing
  cs2Essay(
    U18_RW,
    'ta_cs2_u18_ex10',
    'Unit 18 · Exercise 10: Write a paragraph about a shopping day of your family (Viết đoạn văn về một ngày đi mua sắm ở trung tâm thương mại cùng gia đình).',
    {
      contextPassage: [
        'You may use the following questions as cues:',
        '- Where is the clothes / gift / pet / book shop?',
        '- What do your family’s members want to buy?',
        '- How much is it?',
      ].join('\n'),
      criteria: [
        {
          id: 'c1',
          label: 'Dùng giới từ chỉ vị trí cửa hàng (near, opposite, behind, between, next to)',
          points: 1,
          keywords: ['near', 'opposite', 'behind', 'between', 'next to'],
        },
        {
          id: 'c2',
          label: 'Nêu tên cửa hàng và món đồ muốn mua (bookshop, clothes shop, skirt, T-shirt, pen...)',
          points: 1,
          keywords: ['shop', 'bookshop', 'skirt', 'T-shirt', 'buy', 'bakery'],
        },
        {
          id: 'c3',
          label: 'Nêu giá tiền bằng tiếng Anh (thousand dong / 50,000 dong...)',
          points: 1,
          keywords: ['thousand', 'dong', 'much', 'cost'],
        },
      ],
      modelAnswer:
        'Last Sunday, my family went to the shopping centre. First, we went to the clothes shop. It is opposite the bookshop. My mother bought a nice skirt for me. It is 80 thousand dong. Next, my father went to the sports shop behind the bakery to buy a new T-shirt. It is 70 thousand dong. Finally, my brother bought a comic book at the bookshop for 30 thousand dong. We had a great shopping day.',
      hint1: 'Mô tả vị trí các cửa hàng bằng near, opposite, behind, between.',
      hint2: 'Nêu món đồ từng người mua và giá tiền (It is ... thousand dong).',
    },
  ),
];
