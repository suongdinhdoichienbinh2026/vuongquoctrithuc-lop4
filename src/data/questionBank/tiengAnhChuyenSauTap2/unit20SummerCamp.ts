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

const TOPIC_ID = 'ta_gs_u20';

const SCOPE_THEORY: Cs2Scope = {
  topicId: TOPIC_ID,
  lessonId: 'ta_cs2_u20_theory',
  examIds: [],
};

const SCOPE_VOCAB_GRAM: Cs2Scope = {
  topicId: TOPIC_ID,
  lessonId: 'ta_cs2_u20_vocab_gram',
  examIds: [],
};

const SCOPE_READ_WRITE: Cs2Scope = {
  topicId: TOPIC_ID,
  lessonId: 'ta_cs2_u20_read_write',
  examIds: [],
};

const U20_VOCAB_TABLE = [
  `Nguồn: ${CS2_SOURCE_LABEL} — Unit 20: At Summer Camp (I. Vocabulary — Trọn bộ 8 từ & cụm từ)`,
  '1. put up a tent /pʊt ʌp ə tent/ (v): dựng lều — Mr. Long is putting up a tent.',
  '2. tell a story /tel ə ˈstɔːri/ (v): kể chuyện — Loan is telling a story.',
  '3. build a campfire /bɪld ə ˈkæmpfaɪə(r)/ (v): đốt lửa trại — We are building a campfire.',
  '4. take a photo /teɪk ə ˈfəʊtəʊ/ (v): chụp ảnh — My mom is taking photos.',
  '5. email /ˈiːmeɪl/ (v): gửi thư điện tử — I am emailing my friends.',
  '6. campfire /ˈkæmpfaɪə(r)/ (n): lửa trại — We are dancing around the campfire.',
  '7. tug of war /ˌtʌɡ əv ˈwɔː(r)/ (n): kéo co — Bill and his friends are playing tug of war.',
  '8. card games /ˈkɑːd ɡeɪmz/ (n): chơi thẻ bài — We are playing card games.',
].join('\n');

const U20_GRAMMAR_BOX = [
  `Nguồn: ${CS2_SOURCE_LABEL} — Unit 20: At Summer Camp (II. Grammar & III. Phonics)`,
  '1. Hỏi và trả lời xem ai đó đang làm gì (Thì Hiện tại tiếp diễn):',
  '   • Câu hỏi: What + to be (am/is/are) + S + doing?',
  '   • Câu trả lời: S + to be (am/is/are) + V-ing.',
  "   • Ví dụ: What is he doing? — He's putting up a tent.",
  '            What are you doing? — I am playing card games.',
  '            What are they doing? — They are playing tug of war.',
  '2. Ngữ âm / Trọng âm (III. Phonics — nhấn trọng âm vào âm tiết thứ nhất):',
  "   • /ˈvisit/   • /ˈemail/   • /ˈstory/   • /ˈcampfire/",
].join('\n');

const U20_EX9_TABLE = [
  'Bảng hoạt động trại hè (Exercise 9):',
  '┌──────────┬───────────────┬─────────────┬─────────────────┬────────────┐',
  '│ Nhân vật │ put up a tent │ take photos │ play card games │ sing songs │',
  '├──────────┼───────────────┼─────────────┼─────────────────┼────────────┤',
  '│ Mr. Long │       ✓       │      ✓      │                 │            │',
  '│ Hoa      │               │      ✓      │                 │     ✓      │',
  '│ Ben      │       ✓       │             │        ✓        │            │',
  '│ Anna     │               │      ✓      │        ✓        │            │',
  '└──────────┴───────────────┴─────────────┴─────────────────┴────────────┘',
].join('\n');

const U20_EX13_PASSAGE = [
  "My name is Hazel. Today is Sunday. My classmates and I are at the campsite. In the morning, we put up a tent and take photos. In the afternoon, Helen and I play card games together. Bill and Kong help Mr. Long build a campfire. Some of my other friends are playing tug of war. It's 7 p.m. We are sitting around the campfire and singing songs. Loan is telling us an interesting story about her adventure. We are having a lot of fun.",
].join('\n');

const U20_EX14_PASSAGE = [
  'My name is Phong. Today (1)________ Saturday. My family and I are at the campsite. My father is telling his friends a story about (2)________ childhood. My mother and her friends are taking (3)________. Bill and I are playing (4)________ of war. Then all of us are singing songs and dancing around the (5)________. We are having a great time together.',
].join('\n');

export const U20_CS2_VOCAB_WORDS = [
  'put up a tent',
  'tell a story',
  'build a campfire',
  'take a photo',
  'email',
  'campfire',
  'tug of war',
  'card games',
];

export const TIENG_ANH_CS2_UNIT20: Cs2QuestionList = [
  // =========================================================================
  // LESSON 1: THEORY, VOCABULARY, GRAMMAR & PHONICS (Ex 1 – Ex 3 + Theory)
  // =========================================================================
  cs2Match(
    SCOPE_THEORY,
    'ta_cs2_u20_voc_1',
    '[Unit 20 — Vocabulary] Nối trọn bộ 8 từ và cụm từ vựng Unit 20 (At Summer Camp) với nghĩa tiếng Việt tương ứng.',
    [
      { leftText: 'put up a tent /pʊt ʌp ə tent/ (v)', rightText: 'dựng lều' },
      { leftText: 'tell a story /tel ə ˈstɔːri/ (v)', rightText: 'kể chuyện' },
      { leftText: 'build a campfire /bɪld ə ˈkæmpfaɪə(r)/ (v)', rightText: 'đốt lửa trại' },
      { leftText: 'take a photo /teɪk ə ˈfəʊtəʊ/ (v)', rightText: 'chụp ảnh' },
      { leftText: 'email /ˈiːmeɪl/ (v)', rightText: 'gửi thư điện tử' },
      { leftText: 'campfire /ˈkæmpfaɪə(r)/ (n)', rightText: 'lửa trại' },
      { leftText: 'tug of war /ˌtʌɡ əv ˈwɔː(r)/ (n)', rightText: 'kéo co' },
      { leftText: 'card games /ˈkɑːd ɡeɪmz/ (n)', rightText: 'chơi thẻ bài' },
    ],
    {
      contextPassage: U20_VOCAB_TABLE,
      leftColumnTitle: 'Từ / Cụm từ tiếng Anh',
      rightColumnTitle: 'Nghĩa tiếng Việt',
    },
  ),

  cs2Mc(
    SCOPE_THEORY,
    'ta_cs2_u20_gram_1',
    '[Unit 20 — Grammar] Hoàn thành mẫu câu hỏi và trả lời ai đó đang làm gì:\nA: "What ____ he doing?"\nB: "He\'s ____ up a tent."',
    [
      ['a', 'are / put'],
      ['b', 'is / putting'],
      ['c', 'is / put'],
      ['d', 'does / putting'],
    ],
    'b',
    'Thì hiện tại tiếp diễn: "What is he doing? — He\'s putting up a tent." (put → putting).',
    { contextPassage: U20_GRAMMAR_BOX },
  ),

  cs2Mc(
    SCOPE_THEORY,
    'ta_cs2_u20_gram_2',
    '[Unit 20 — Grammar] Hoàn thành câu trả lời:\nA: "What are they doing?"\nB: "They ____ playing tug of war."',
    [
      ['a', 'is'],
      ['b', 'am'],
      ['c', 'are'],
      ['d', 'do'],
    ],
    'c',
    'Chủ ngữ số nhiều "They" đi với "are" + V-ing: "They are playing tug of war."',
    { contextPassage: U20_GRAMMAR_BOX },
  ),

  // Exercise 1: Look at the photo and complete the word with missing letters.
  cs2LetterBlank(
    SCOPE_THEORY,
    'ta_cs2_u20_ex1_1',
    '[Unit 20 — Exercise 1.1] Look at the photo and complete the word with missing letters.',
    '_ _ s i t',
    'visit',
    {
      imageUrl: cs2Img('u20_visit_friends'),
      imageCaption: 'Visit friends / grandparents',
      contextPassage: U20_GRAMMAR_BOX,
      hint1: 'Động từ có nghĩa là "đến thăm".',
    },
  ),
  cs2LetterBlank(
    SCOPE_THEORY,
    'ta_cs2_u20_ex1_2',
    '[Unit 20 — Exercise 1.2] Look at the photo and complete the word with missing letters.',
    '_ m a i l',
    'email',
    {
      imageUrl: gsImg('u20_email'),
      imageCaption: 'Send an email',
      contextPassage: U20_GRAMMAR_BOX,
      hint1: 'Gửi thư điện tử qua máy tính.',
    },
  ),
  cs2LetterBlank(
    SCOPE_THEORY,
    'ta_cs2_u20_ex1_3',
    '[Unit 20 — Exercise 1.3] Look at the photo and complete the word with missing letters.',
    '_ _ _ r y',
    'story',
    {
      imageUrl: gsImg('u07_story'),
      imageCaption: 'A story book',
      contextPassage: U20_GRAMMAR_BOX,
      hint1: 'Câu chuyện (Tấm Cám là một câu chuyện cổ tích).',
    },
  ),
  cs2LetterBlank(
    SCOPE_THEORY,
    'ta_cs2_u20_ex1_4',
    '[Unit 20 — Exercise 1.4] Look at the photo and complete the word with missing letters.',
    '_ _ _ _ f i r e',
    'campfire',
    {
      imageUrl: cs2Img('u20_campfire'),
      imageCaption: 'Around the campfire',
      contextPassage: U20_GRAMMAR_BOX,
      hint1: 'Đống lửa trại ban đêm ở khu cắm trại.',
    },
  ),

  // Exercise 2: Circle the part which has stronger sound than the others.
  cs2Mc(
    SCOPE_THEORY,
    'ta_cs2_u20_ex2_1',
    '[Unit 20 — Exercise 2.1] Chọn âm tiết nhận trọng âm (stronger sound) trong từ: VISIT',
    [
      ['a', 'VI (ˈvisit)'],
      ['b', 'SIT (viˈsit)'],
    ],
    'a',
    'Từ "visit" /ˈvɪzɪt/ có trọng âm rơi vào âm tiết thứ nhất (VI).',
    { contextPassage: U20_GRAMMAR_BOX },
  ),
  cs2Mc(
    SCOPE_THEORY,
    'ta_cs2_u20_ex2_2',
    '[Unit 20 — Exercise 2.2] Chọn âm tiết nhận trọng âm (stronger sound) trong từ: EMAIL',
    [
      ['a', 'E (ˈemail)'],
      ['b', 'MAIL (eˈmail)'],
    ],
    'a',
    'Từ "email" /ˈiːmeɪl/ có trọng âm rơi vào âm tiết thứ nhất (E).',
    { contextPassage: U20_GRAMMAR_BOX },
  ),
  cs2Mc(
    SCOPE_THEORY,
    'ta_cs2_u20_ex2_3',
    '[Unit 20 — Exercise 2.3] Chọn âm tiết nhận trọng âm (stronger sound) trong từ: STORY',
    [
      ['a', 'STO (ˈstory)'],
      ['b', 'RY (stoˈry)'],
    ],
    'a',
    'Từ "story" /ˈstɔːri/ có trọng âm rơi vào âm tiết thứ nhất (STO).',
    { contextPassage: U20_GRAMMAR_BOX },
  ),
  cs2Mc(
    SCOPE_THEORY,
    'ta_cs2_u20_ex2_4',
    '[Unit 20 — Exercise 2.4] Chọn âm tiết nhận trọng âm (stronger sound) trong từ: CAMPFIRE',
    [
      ['a', 'CAMP (ˈcampfire)'],
      ['b', 'FIRE (campˈfire)'],
    ],
    'a',
    'Từ "campfire" /ˈkæmpfaɪə(r)/ có trọng âm rơi vào âm tiết thứ nhất (CAMP).',
    { contextPassage: U20_GRAMMAR_BOX },
  ),

  // Exercise 3: Look at the pictures and fill in the blanks (8 picture phrases)
  cs2LetterBlank(
    SCOPE_THEORY,
    'ta_cs2_u20_ex3_1',
    '[Unit 20 — Exercise 3.1] Look at the picture and fill in the missing letters.',
    'p _ t   u p   a   t _ n t',
    'put up a tent',
    {
      imageUrl: gsImg('u20_tent'),
      imageCaption: '1. Dựng lều',
    },
  ),
  cs2LetterBlank(
    SCOPE_THEORY,
    'ta_cs2_u20_ex3_2',
    '[Unit 20 — Exercise 3.2] Look at the picture and fill in the missing letters.',
    'b _ i l d   a   c _ m p f i r e',
    'build a campfire',
    {
      imageUrl: cs2Img('u20_build_campfire'),
      imageCaption: '2. Đốt lửa trại',
    },
  ),
  cs2LetterBlank(
    SCOPE_THEORY,
    'ta_cs2_u20_ex3_3',
    '[Unit 20 — Exercise 3.3] Look at the picture and fill in the missing letters.',
    't _ l l   a   s t _ r y',
    'tell a story',
    {
      imageUrl: cs2Img('u20_tell_story'),
      imageCaption: '3. Kể chuyện',
    },
  ),
  cs2LetterBlank(
    SCOPE_THEORY,
    'ta_cs2_u20_ex3_4',
    '[Unit 20 — Exercise 3.4] Look at the picture and fill in the missing letters.',
    't _ k e   a   p h _ t o',
    'take a photo',
    {
      imageUrl: gsImg('u20_photo'),
      imageCaption: '4. Chụp ảnh',
    },
  ),
  cs2LetterBlank(
    SCOPE_THEORY,
    'ta_cs2_u20_ex3_5',
    '[Unit 20 — Exercise 3.5] Look at the picture and fill in the missing letters.',
    'p l a y   t _ g   o f   w _ r',
    'play tug of war',
    {
      imageUrl: cs2Img('u20_tug_of_war'),
      imageCaption: '5. Chơi kéo co',
    },
  ),
  cs2LetterBlank(
    SCOPE_THEORY,
    'ta_cs2_u20_ex3_6',
    '[Unit 20 — Exercise 3.6] Look at the picture and fill in the missing letters.',
    'p l a y   c _ r d   g _ m e s',
    'play card games',
    {
      imageUrl: cs2Img('u20_card_games'),
      imageCaption: '6. Chơi thẻ bài',
    },
  ),
  cs2LetterBlank(
    SCOPE_THEORY,
    'ta_cs2_u20_ex3_7',
    '[Unit 20 — Exercise 3.7] Look at the picture and fill in the missing letters.',
    'd _ n c e   a r o u n d   t h e   c _ m p f i r e',
    'dance around the campfire',
    {
      imageUrl: cs2Img('u20_dance_campfire'),
      imageCaption: '7. Nhảy múa quanh lửa trại',
    },
  ),
  cs2LetterBlank(
    SCOPE_THEORY,
    'ta_cs2_u20_ex3_8',
    '[Unit 20 — Exercise 3.8] Look at the picture and fill in the missing letters.',
    's _ n g   a   s _ n g',
    'sing a song',
    {
      imageUrl: gsImg('u20_sing'),
      imageCaption: '8. Hát một bài hát',
    },
  ),

  // =========================================================================
  // LESSON 2: VOCABULARY & GRAMMAR PRACTICE (Ex 4 – Ex 10)
  // =========================================================================
  // Exercise 4: Circle the odd one out (5 MCQs)
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u20_ex4_1',
    '[Unit 20 — Exercise 4.1] Circle the odd one out (Chọn từ khác loại).',
    [
      ['a', 'tent'],
      ['b', 'campfire'],
      ['c', 'photo'],
      ['d', 'dance'],
    ],
    'd',
    '"dance" (nhảy múa) là động từ, còn tent, campfire, photo là các danh từ.',
  ),
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u20_ex4_2',
    '[Unit 20 — Exercise 4.2] Circle the odd one out (Chọn từ khác loại).',
    [
      ['a', 'tell'],
      ['b', 'build'],
      ['c', 'put'],
      ['d', 'story'],
    ],
    'd',
    '"story" (câu chuyện) là danh từ, còn tell, build, put là các động từ.',
  ),
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u20_ex4_3',
    '[Unit 20 — Exercise 4.3] Circle the odd one out (Chọn từ khác loại).',
    [
      ['a', 'tug of war'],
      ['b', 'card games'],
      ['c', 'hide-and-seek'],
      ['d', 'campsite'],
    ],
    'd',
    '"campsite" (khu cắm trại) là địa điểm, còn tug of war, card games, hide-and-seek là các trò chơi.',
  ),
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u20_ex4_4',
    '[Unit 20 — Exercise 4.4] Circle the odd one out (Chọn từ khác loại).',
    [
      ['a', 'is'],
      ['b', 'am'],
      ['c', 'are'],
      ['d', 'was'],
    ],
    'd',
    '"was" là động từ to be ở thì quá khứ, còn is, am, are ở thì hiện tại.',
  ),
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u20_ex4_5',
    '[Unit 20 — Exercise 4.5] Circle the odd one out (Chọn từ khác loại).',
    [
      ['a', 'singing'],
      ['b', 'put'],
      ['c', 'dancing'],
      ['d', 'emailing'],
    ],
    'b',
    '"put" là động từ nguyên mẫu, còn singing, dancing, emailing là động từ đuôi -ing.',
  ),

  // Exercise 5: Look at the picture and tick ✓ or cross ✗ (6 items with images)
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u20_ex5_1',
    "[Unit 20 — Exercise 5.1] Look at the picture and tick ✓ or cross ✗:\n\"He's telling a story.\"",
    [
      ['a', '✓ Đúng (Tick)'],
      ['b', '✗ Sai (Cross)'],
    ],
    'a',
    'Tranh vẽ thầy/chú đang kể chuyện cho các bạn nhỏ nghe → Đúng (✓).',
    { imageUrl: cs2Img('u20_tell_story'), imageCaption: 'Picture 1' },
  ),
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u20_ex5_2',
    "[Unit 20 — Exercise 5.2] Look at the picture and tick ✓ or cross ✗:\n\"He's singing a song.\"",
    [
      ['a', '✓ Đúng (Tick)'],
      ['b', '✗ Sai (Cross)'],
    ],
    'b',
    'Tranh vẽ bạn nam đang dựng lều (putting up a tent), không phải đang hát → Sai (✗).',
    { imageUrl: gsImg('u20_tent'), imageCaption: 'Picture 2' },
  ),
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u20_ex5_3',
    '[Unit 20 — Exercise 5.3] Look at the picture and tick ✓ or cross ✗:\n"They are putting up a tent."',
    [
      ['a', '✓ Đúng (Tick)'],
      ['b', '✗ Sai (Cross)'],
    ],
    'b',
    'Tranh vẽ các bạn đang đọc sách quanh bàn, không phải dựng lều → Sai (✗).',
    { imageUrl: cs2Img('u20_kids_reading'), imageCaption: 'Picture 3' },
  ),
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u20_ex5_4',
    '[Unit 20 — Exercise 5.4] Look at the picture and tick ✓ or cross ✗:\n"Linda is taking photos."',
    [
      ['a', '✓ Đúng (Tick)'],
      ['b', '✗ Sai (Cross)'],
    ],
    'a',
    'Tranh vẽ Linda đang cầm máy ảnh chụp hình → Đúng (✓).',
    { imageUrl: gsImg('u20_photo'), imageCaption: 'Picture 4' },
  ),
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u20_ex5_5',
    '[Unit 20 — Exercise 5.5] Look at the picture and tick ✓ or cross ✗:\n"We are playing card games."',
    [
      ['a', '✓ Đúng (Tick)'],
      ['b', '✗ Sai (Cross)'],
    ],
    'b',
    'Tranh vẽ các bạn đang dựng lều ở khu cắm trại, không phải chơi thẻ bài → Sai (✗).',
    { imageUrl: cs2Img('u20_kids_tent'), imageCaption: 'Picture 5' },
  ),
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u20_ex5_6',
    '[Unit 20 — Exercise 5.6] Look at the picture and tick ✓ or cross ✗:\n"Rose is playing tug of war."',
    [
      ['a', '✓ Đúng (Tick)'],
      ['b', '✗ Sai (Cross)'],
    ],
    'b',
    'Tranh vẽ các bạn đang chơi trốn tìm (hide-and-seek), không phải kéo co → Sai (✗).',
    { imageUrl: cs2Img('u20_hide_and_seek'), imageCaption: 'Picture 6' },
  ),

  // Exercise 6: Pick out a redundant letter to make the correct word (5 items)
  cs2Fill(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u20_ex6',
    '[Unit 20 — Exercise 6] Pick out a redundant letter and write the correct word (Bỏ 1 chữ cái thừa để viết lại từ đúng).',
    [
      { label: '1. CAMPSIATE', answer: 'campsite' },
      { label: '2. TEENT', answer: 'tent' },
      { label: '3. TUGS OF WAR', answer: 'tug of war' },
      { label: '4. KCARD GAMES', answer: 'card games' },
      { label: '5. CAMPFIARE', answer: 'campfire' },
    ],
    {
      difficulty: 'co_ban',
      hint1: 'Các chữ cái thừa lần lượt là A (CAMPSIATE), E (TEENT), S (TUGS), K (KCARD), A (CAMPFIARE).',
    },
  ),

  // Exercise 7: Look and write sentences about what they are doing (4 picture items)
  cs2Fill(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u20_ex7_1',
    '[Unit 20 — Exercise 7.1] Look at the picture and complete the sentence:\nThey are ________________________.',
    [
      {
        label: 'Hoàn thành câu:',
        answer: 'putting up a tent',
        accepted: ['They are putting up a tent.'],
      },
    ],
    {
      imageUrl: cs2Img('u20_kids_tent'),
      imageCaption: 'Picture 1: Dựng lều',
      difficulty: 'co_ban',
    },
  ),
  cs2Fill(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u20_ex7_2',
    '[Unit 20 — Exercise 7.2] Look at the picture and complete the sentence:\nShe is ________________________.',
    [
      {
        label: 'Hoàn thành câu:',
        answer: 'singing songs',
        accepted: ['singing a song', 'She is singing songs.', 'She is singing a song.'],
      },
    ],
    {
      imageUrl: gsImg('u20_sing'),
      imageCaption: 'Picture 2: Đang hát',
      difficulty: 'co_ban',
    },
  ),
  cs2Fill(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u20_ex7_3',
    '[Unit 20 — Exercise 7.3] Look at the picture and complete the sentence:\nHe ________________________.',
    [
      {
        label: 'Hoàn thành câu:',
        answer: 'is taking photos',
        accepted: ['is taking a photo', 'He is taking photos.', 'He is taking a photo.'],
      },
    ],
    {
      imageUrl: gsImg('take_photos'),
      imageCaption: 'Picture 3: Chụp ảnh',
      difficulty: 'co_ban',
    },
  ),
  cs2Fill(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u20_ex7_4',
    '[Unit 20 — Exercise 7.4] Look at the picture and complete the sentence:\nWe ________________________.',
    [
      {
        label: 'Hoàn thành câu:',
        answer: 'are dancing around the campfire',
        accepted: ['We are dancing around the campfire.'],
      },
    ],
    {
      imageUrl: cs2Img('u20_dance_campfire'),
      imageCaption: 'Picture 4: Nhảy múa quanh lửa trại',
      difficulty: 'co_ban',
    },
  ),

  // Exercise 8: Match each question with a suitable answer (5 pairs)
  cs2Match(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u20_ex8',
    '[Unit 20 — Exercise 8] Match each question with a suitable answer (Nối câu hỏi với câu trả lời phù hợp).',
    [
      { leftText: '1. Where is Ben?', rightText: "He's at the campsite." },
      { leftText: '2. Are they playing card games?', rightText: 'No. They are playing tug of war.' },
      { leftText: '3. What is she doing?', rightText: 'She is taking photos.' },
      { leftText: '4. Is Helen singing songs?', rightText: 'Yes, she is.' },
      { leftText: '5. What are they doing?', rightText: 'They are flying kites.' },
    ],
    {
      leftColumnTitle: 'Questions',
      rightColumnTitle: 'Answers',
    },
  ),

  // Exercise 9: Look at the table and fill in the blanks (5 items)
  cs2Fill(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u20_ex9',
    '[Unit 20 — Exercise 9] Look at the table and fill in the blanks (Quan sát bảng hoạt động và điền vào chỗ trống).',
    [
      {
        label: '1. Mr. Long and Ben are ________________________.',
        answer: 'putting up a tent',
      },
      {
        label: '2. Ben and Anna ________________________.',
        answer: 'are playing card games',
      },
      {
        label: '3. ________________________ is singing songs.',
        answer: 'Hoa',
      },
      {
        label: '4. ________________________ are taking photos.',
        answer: 'Mr. Long, Hoa and Anna',
        accepted: [
          'Mr. Long, Hoa, and Anna',
          'Mr Long, Hoa and Anna',
          'Mr. Long, Anna and Hoa',
          'Hoa, Mr. Long and Anna',
        ],
      },
      {
        label: '5. ________________________ is taking photos and singing songs.',
        answer: 'Hoa',
      },
    ],
    {
      contextPassage: U20_EX9_TABLE,
      difficulty: 'van_dung',
      hint1: 'Đối chiếu dấu ✓ trên từng hàng và cột trong bảng để điền đúng tên người hoặc động từ dạng V-ing.',
    },
  ),

  // Exercise 10: Read and circle the correct answers (10 MCQs)
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u20_ex10_1',
    '[Unit 20 — Exercise 10.1] ________ John and Bill at the campsite?',
    [
      ['a', 'Is'],
      ['b', 'Am'],
      ['c', 'Are'],
      ['d', 'Be'],
    ],
    'c',
    'Chủ ngữ số nhiều "John and Bill" (2 người) dùng động từ to be "Are".',
  ),
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u20_ex10_2',
    '[Unit 20 — Exercise 10.2] ________ is she doing at home?',
    [
      ['a', 'What'],
      ['b', 'When'],
      ['c', 'Where'],
      ['d', 'Why'],
    ],
    'a',
    'Hỏi ai đó đang làm gì dùng từ để hỏi "What": "What is she doing at home?".',
  ),
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u20_ex10_3',
    '[Unit 20 — Exercise 10.3] ________ you playing card games now?',
    [
      ['a', 'Is'],
      ['b', 'Am'],
      ['c', 'Are'],
      ['d', 'Be'],
    ],
    'c',
    'Chủ ngữ "you" đi với động từ to be "Are".',
  ),
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u20_ex10_4',
    '[Unit 20 — Exercise 10.4] Linda ________ dancing around the campfire.',
    [
      ['a', 'is'],
      ['b', 'am'],
      ['c', 'are'],
      ['d', 'be'],
    ],
    'a',
    'Chủ ngữ số ít "Linda" đi với "is".',
  ),
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u20_ex10_5',
    '[Unit 20 — Exercise 10.5] They ________ playing tug of war together.',
    [
      ['a', 'is'],
      ['b', 'am'],
      ['c', 'are'],
      ['d', 'be'],
    ],
    'c',
    'Chủ ngữ số nhiều "They" đi với "are".',
  ),
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u20_ex10_6',
    '[Unit 20 — Exercise 10.6] We are ________ "Happy Birthday" songs.',
    [
      ['a', 'sing'],
      ['b', 'sings'],
      ['c', 'singing'],
      ['d', 'sang'],
    ],
    'c',
    'Thì hiện tại tiếp diễn: "We are + V-ing" → "singing".',
  ),
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u20_ex10_7',
    '[Unit 20 — Exercise 10.7] He is ________ hide-and-seek.',
    [
      ['a', 'playing'],
      ['b', 'singing'],
      ['c', 'dancing'],
      ['d', 'taking'],
    ],
    'a',
    'Cụm từ đúng: "play hide-and-seek" (chơi trốn tìm) → "He is playing hide-and-seek."',
  ),
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u20_ex10_8',
    '[Unit 20 — Exercise 10.8] No one is putting up a ________.',
    [
      ['a', 'tent'],
      ['b', 'campfire'],
      ['c', 'story'],
      ['d', 'photo'],
    ],
    'a',
    'Cụm từ đúng: "put up a tent" (dựng lều).',
  ),
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u20_ex10_9',
    '[Unit 20 — Exercise 10.9] Mr. Long is telling us a wonderful ________.',
    [
      ['a', 'story'],
      ['b', 'stories'],
      ['c', 'song'],
      ['d', 'songs'],
    ],
    'a',
    'Sau mạo từ "a" là danh từ số ít và đi với động từ "tell" → "tell a story".',
  ),
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u20_ex10_10',
    "[Unit 20 — Exercise 10.10] Let's email our friends ________ the weekend.",
    [
      ['a', 'in'],
      ['b', 'of'],
      ['c', 'at'],
      ['d', 'from'],
    ],
    'c',
    'Cụm giới từ chỉ thời gian chuẩn Anh-Anh (Global Success): "at the weekend".',
  ),

  // =========================================================================
  // LESSON 3: READING & WRITING PRACTICE (Ex 11 – Ex 15)
  // =========================================================================
  // Exercise 11: Reorder the words to make complete sentences (5 items)
  cs2Order(
    SCOPE_READ_WRITE,
    'ta_cs2_u20_ex11_1',
    '[Unit 20 — Exercise 11.1] Reorder the words to make a complete sentence.',
    ['at', 'they', 'What', 'are', 'doing', 'campsite', 'the', '?'],
    'What are they doing at the campsite?',
    { translationHint: 'Họ đang làm gì ở khu cắm trại?' },
  ),
  cs2Order(
    SCOPE_READ_WRITE,
    'ta_cs2_u20_ex11_2',
    '[Unit 20 — Exercise 11.2] Reorder the words to make a complete sentence.',
    ['building', 'a', 'putting', 'He', 'is', 'tent', 'a', 'and', 'campfire', '.', 'up'],
    'He is putting up a tent and building a campfire.',
    {
      acceptedSentences: ['He is building a campfire and putting up a tent.'],
      translationHint: 'Anh ấy đang dựng lều và đốt lửa trại.',
    },
  ),
  cs2Order(
    SCOPE_READ_WRITE,
    'ta_cs2_u20_ex11_3',
    '[Unit 20 — Exercise 11.3] Reorder the words to make a complete sentence.',
    ['in', 'They', 'summer', 'visit', 'grandparents', 'their', 'the', '.'],
    'They visit their grandparents in the summer.',
    { translationHint: 'Họ đến thăm ông bà vào mùa hè.' },
  ),
  cs2Order(
    SCOPE_READ_WRITE,
    'ta_cs2_u20_ex11_4',
    '[Unit 20 — Exercise 11.4] Reorder the words to make a complete sentence.',
    ['weekend', 'the', 'emailing', 'his', 'friends', 'at', 'He', 'is', '.'],
    'He is emailing his friends at the weekend.',
    { translationHint: 'Anh ấy đang gửi email cho bạn bè vào cuối tuần.' },
  ),
  cs2Order(
    SCOPE_READ_WRITE,
    'ta_cs2_u20_ex11_5',
    '[Unit 20 — Exercise 11.5] Reorder the words to make a complete sentence.',
    ['friends', 'John', 'his', 'playing', 'tug', 'war', 'of', 'are', 'and', '.'],
    'John and his friends are playing tug of war.',
    { translationHint: 'John và các bạn của cậu ấy đang chơi kéo co.' },
  ),

  // Exercise 12: Read and number the sentences in the correct order (6 lines dialogue)
  cs2Order(
    SCOPE_READ_WRITE,
    'ta_cs2_u20_ex12',
    '[Unit 20 — Exercise 12] Read and arrange the sentences in the correct order to make a complete conversation (Sắp xếp các câu hội thoại theo đúng thứ tự).',
    [
      'We will put up a tent, build a campfire and dance together.',
      'Where is your mother, Ben?',
      'No. She\'s emailing her friends to invite them to our campsite this weekend.',
      'Is she sleeping now?',
      'What will we do there?',
      "She's in her room.",
    ],
    "Where is your mother, Ben? She's in her room. Is she sleeping now? No. She's emailing her friends to invite them to our campsite this weekend. What will we do there? We will put up a tent, build a campfire and dance together.",
    {
      instruction:
        'Bấm lần lượt vào từng câu hội thoại để sắp xếp theo đúng trình tự từ 1 đến 6.',
      hint1: 'Câu mở đầu là câu hỏi vị trí của mẹ Ben: "Where is your mother, Ben?" → Trả lời: "She\'s in her room."',
      hint2: 'Tiếp theo hỏi "Is she sleeping now?" → "No. She\'s emailing..." → "What will we do there?" → "We will put up a tent..."',
      points: 3,
    },
  ),

  // Exercise 13: Read and answer the question (5 items)
  cs2Fill(
    SCOPE_READ_WRITE,
    'ta_cs2_u20_ex13',
    '[Unit 20 — Exercise 13] Read the passage about Hazel\'s summer camp and answer the questions.',
    [
      {
        label: '1. Where are they today?',
        answer: 'They are at the campsite.',
        accepted: ['At the campsite.'],
      },
      {
        label: '2. What do they do in the morning?',
        answer: 'They put up a tent and take photos.',
        accepted: ['In the morning, they put up a tent and take photos.'],
      },
      {
        label: '3. What do Bill and Kong do in the afternoon?',
        answer: 'They help Mr. Long build a campfire.',
        accepted: [
          'They build up a campfire with Mr. Long.',
          'They build a campfire with Mr. Long.',
          'Bill and Kong help Mr. Long build a campfire.',
        ],
      },
      {
        label: '4. What is Loan doing at 7 p.m.?',
        answer: 'She is telling an interesting story about her adventure.',
        accepted: [
          'Loan is telling an interesting story about her adventure.',
          'She is telling them an interesting story about her adventure.',
          'She is telling us an interesting story about her adventure.',
          'She is telling a story.',
        ],
      },
      {
        label: '5. Are they having a lot of fun?',
        answer: 'Yes, they are.',
      },
    ],
    {
      contextPassage: U20_EX13_PASSAGE,
      imageUrl: gsImg('u10_campsite'),
      imageCaption: 'At the campsite',
      difficulty: 'van_dung',
    },
  ),

  // Exercise 14: Read and fill in the blanks (5 blanks)
  cs2Fill(
    SCOPE_READ_WRITE,
    'ta_cs2_u20_ex14',
    '[Unit 20 — Exercise 14] Read the passage and fill in the 5 blanks with suitable words.',
    [
      { label: 'Chỗ trống (1)', answer: 'is' },
      { label: 'Chỗ trống (2)', answer: 'his' },
      { label: 'Chỗ trống (3)', answer: 'photos' },
      { label: 'Chỗ trống (4)', answer: 'tug' },
      { label: 'Chỗ trống (5)', answer: 'campfire' },
    ],
    {
      contextPassage: U20_EX14_PASSAGE,
      difficulty: 'van_dung',
      hint1: '(1) Today ___ Saturday; (2) tính từ sở hữu của My father; (3) take ___; (4) ___ of war; (5) dance around the ___.',
    },
  ),

  // Exercise 15: Write about your summer camp activities
  cs2Essay(
    SCOPE_READ_WRITE,
    'ta_cs2_u20_ex15',
    '[Unit 20 — Exercise 15] Write about your summer camp activities (Viết đoạn văn ngắn tiếng Anh kể về các hoạt động trại hè của em).',
    {
      contextPassage: [
        'You may use the following questions as cues (Em có thể dùng các câu hỏi gợi ý sau):',
        "• What's your teacher doing?",
        '• What are the boys doing?',
        '• What are the girls doing?',
        '• What are you doing?',
      ].join('\n'),
      imageUrl: gsImg('u10_campsite'),
      imageCaption: 'At summer camp',
      minWords: 25,
      criteria: [
        {
          id: 'c1',
          label: 'Mô tả được hoạt động của thầy/cô giáo bằng thì Hiện tại tiếp diễn (is + V-ing)',
          points: 1,
          keywords: ['teacher', 'is putting', 'is building', 'is telling', 'is taking', 'is singing', 'is dancing', 'is helping'],
        },
        {
          id: 'c2',
          label: 'Mô tả được hoạt động của các bạn nam và các bạn nữ (are + V-ing)',
          points: 1,
          keywords: ['boys', 'girls', 'are playing', 'are singing', 'are dancing', 'are taking', 'are putting', 'are building'],
        },
        {
          id: 'c3',
          label: 'Nêu được hoạt động của bản thân và sử dụng đúng từ vựng Unit 20 (tent, campfire, tug of war, card games, photo, story)',
          points: 1,
          keywords: ['tent', 'campfire', 'tug of war', 'card games', 'photo', 'photos', 'story', 'summer camp', 'i am'],
        },
      ],
      modelAnswer:
        'Today is Sunday. My classmates and I are at the summer camp. Our teacher is putting up a tent and helping us build a campfire. The boys are playing tug of war happily. The girls are playing card games and singing songs. I am taking photos of everyone. We are having a great time together!',
      hint1: 'Dùng thì Hiện tại tiếp diễn (am / is / are + V-ing) để trả lời lần lượt 4 câu hỏi gợi ý.',
      hint2: 'Kết hợp các cụm từ: putting up a tent, building a campfire, telling a story, taking photos, playing tug of war, playing card games, dancing around the campfire.',
    },
  ),
];
