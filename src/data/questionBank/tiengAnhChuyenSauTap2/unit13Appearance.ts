import {
  Cs2QuestionList,
  Cs2Scope,
  cs2DragSort,
  cs2Essay,
  cs2Fill,
  cs2Img,
  cs2LetterBlank,
  cs2Match,
  cs2Mc,
  cs2Order,
  gsImg,
} from './helpers';

const TOPIC = 'ta_gs_u13';

const S1: Cs2Scope = {
  topicId: TOPIC,
  lessonId: 'ta_cs2_u13_theory',
  examIds: [],
};

const S2: Cs2Scope = {
  topicId: TOPIC,
  lessonId: 'ta_cs2_u13_vocab_gram',
  examIds: [],
};

const S3: Cs2Scope = {
  topicId: TOPIC,
  lessonId: 'ta_cs2_u13_read_write',
  examIds: [],
};

const U13_VOCAB_CARD = `I. VOCABULARY — Unit 13: Appearance (10 từ vựng trọng tâm):
1. big /bɪɡ/ (adj): to — My father is big.
2. short /ʃɔːt/ (adj): thấp, ngắn — My hair is short.
3. slim /slɪm/ (adj): gầy, mảnh khảnh — Linda is slim.
4. tall /tɔːl/ (adj): cao — My father is very tall.
5. eye /aɪ/ (n): mắt — Nancy has big eyes.
6. face /feɪs/ (n): mặt — He has a round face.
7. hair /heə(r)/ (n): tóc — Her hair is short.
8. long /lɒŋ/ (adj): dài — My hair is long.
9. round /raʊnd/ (adj): tròn — He has a round face.
10. hand /hænd/ (n): bàn tay — Andy's hands are long.`;

const U13_GRAMMAR_CARD = `II. GRAMMAR — Unit 13: Appearance:
Hỏi và trả lời về ngoại hình của ai đó:
• Câu hỏi: What does he/ she look like?
• Câu trả lời: He/ She is + adjective. Hoặc: He/ She has + (a/an) + adjective + noun.
• Ví dụ: What does he look like? — He has a round face. / What does she look like? — She has long hair.

Mở rộng — Cách tạo cụm danh từ miêu tả:
a. Với danh từ đếm được số ít: a/an + adjective + singular countable noun (VD: a round face)
b. Với danh từ đếm được số nhiều: adjective + plural countable noun (VD: big eyes)
c. Với danh từ không đếm được: adjective + uncountable noun (VD: long hair)
Lưu ý: Với bộ phận trên cơ thể có từ 2 trở lên, luôn dùng số nhiều (eyes, ears, hands...).

III. PHONICS:
• /l/: long, light, lemon
• /r/: round, run, red`;

const U13_EX12_LETTER = `Dear Jamie,
My name's Linda. I'm nine years old. I live in Ho Chi Minh City. There are four people in my family: my father, my mother, my brother, and me. My father's forty-five years old. He's a teacher, and he's tall and slim. My mother's thirty-six years old. She's a doctor. I think she's very beautiful. My brother and I are pupils at Ba Dinh Primary School. He is tall and big. I'm older than my brother but he's taller than me.
Best wishes,
Linda`;

const U13_EX13_TABLE = `Bảng đặc điểm ngoại hình các thành viên trong gia đình Mary:
• Mẫu (0) father: tall ✓ | slim ✓ | short hair ✓
  → Her father is tall and slim. He has short hair.
1. mother: short ✓ | slim ✓ | long hair ✓
2. brother: tall ✓ | big ✓ | short hair ✓
3. sister: tall ✓ | slim ✓ | long hair ✓`;

export const U13_CS2_VOCAB_WORDS = [
  'big',
  'short',
  'slim',
  'tall',
  'eye',
  'face',
  'hair',
  'long',
  'round',
  'hand',
];

export const TIENG_ANH_CS2_UNIT13: Cs2QuestionList = [
  // ======================== LESSON 1: I. VOCABULARY, II. GRAMMAR, III. PHONICS & EX 1–2 ========================
  cs2Match(
    S1,
    'ta_cs2_u13_v1',
    'Unit 13 — I. Vocabulary (1/2): Nối 5 từ vựng đầu tiên (kèm IPA) với nghĩa tiếng Việt đúng',
    [
      { leftText: 'big /bɪɡ/ (adj)', rightText: 'to' },
      { leftText: 'short /ʃɔːt/ (adj)', rightText: 'thấp, ngắn' },
      { leftText: 'slim /slɪm/ (adj)', rightText: 'gầy, mảnh khảnh' },
      { leftText: 'tall /tɔːl/ (adj)', rightText: 'cao' },
      { leftText: 'eye /aɪ/ (n)', rightText: 'mắt' },
    ],
    {
      contextPassage: U13_VOCAB_CARD,
      leftColumnTitle: 'Từ vựng & Phiên âm',
      rightColumnTitle: 'Nghĩa tiếng Việt',
    },
  ),
  cs2Match(
    S1,
    'ta_cs2_u13_v2',
    'Unit 13 — I. Vocabulary (2/2): Nối 5 từ vựng còn lại (kèm IPA) với nghĩa tiếng Việt đúng',
    [
      { leftText: 'face /feɪs/ (n)', rightText: 'mặt' },
      { leftText: 'hair /heə(r)/ (n)', rightText: 'tóc' },
      { leftText: 'long /lɒŋ/ (adj)', rightText: 'dài' },
      { leftText: 'round /raʊnd/ (adj)', rightText: 'tròn' },
      { leftText: 'hand /hænd/ (n)', rightText: 'bàn tay' },
    ],
    {
      contextPassage: U13_VOCAB_CARD,
      leftColumnTitle: 'Từ vựng & Phiên âm',
      rightColumnTitle: 'Nghĩa tiếng Việt',
    },
  ),
  cs2Mc(
    S1,
    'ta_cs2_u13_g1',
    'Unit 13 — II. Grammar: Chọn câu miêu tả ngoại hình viết đúng ngữ pháp theo quy tắc cụm danh từ',
    [
      ['a', 'She has a long hair and a big eyes.'],
      ['b', 'She has long hair and big eyes.'],
      ['c', 'She has round face and long hair.'],
      ['d', 'She have a round face and big eyes.'],
    ],
    'b',
    '"hair" không đếm được (không dùng a/an), "eyes" là số nhiều (không dùng a/an) → "She has long hair and big eyes."',
    { contextPassage: U13_GRAMMAR_CARD },
  ),

  // Exercise 1: Look at the photo and complete the word with the missing letter l or r
  cs2LetterBlank(
    S1,
    'ta_cs2_u13_ex1_1',
    'Unit 13 — Exercise 1 (1/4): Look at the photo and complete the word with the missing letter "l" or "r".',
    '__ o n g',
    'long',
    {
      imageUrl: cs2Img('u13_long_ruler'),
      imageCaption: 'long',
      contextPassage: U13_GRAMMAR_CARD,
      hint1: 'Mũi tên chỉ chiếc thước dài (long). Điền "l".',
    },
  ),
  cs2LetterBlank(
    S1,
    'ta_cs2_u13_ex1_2',
    'Unit 13 — Exercise 1 (2/4): Look at the photo and complete the word with the missing letter "l" or "r".',
    '__ o u n d',
    'round',
    {
      imageUrl: cs2Img('u13_round_circle'),
      imageCaption: 'round',
      hint1: 'Hình tròn (round). Điền "r".',
    },
  ),
  cs2LetterBlank(
    S1,
    'ta_cs2_u13_ex1_3',
    'Unit 13 — Exercise 1 (3/4): Look at the photo and complete the word with the missing letter "l" or "r".',
    '__ i g h t',
    'light',
    {
      imageUrl: cs2Img('u13_light_bulb'),
      imageCaption: 'light',
      hint1: 'Bóng đèn chiếu sáng (light). Điền "l".',
    },
  ),
  cs2LetterBlank(
    S1,
    'ta_cs2_u13_ex1_4',
    'Unit 13 — Exercise 1 (4/4): Look at the photo and complete the word with the missing letter "l" or "r".',
    '__ e d',
    'red',
    {
      imageUrl: cs2Img('u13_red_color'),
      imageCaption: 'red',
      hint1: 'Màu đỏ (red). Điền "r".',
    },
  ),

  // Exercise 2: Complete the sentences with the words you've found in Exercise 1
  cs2Fill(
    S1,
    'ta_cs2_u13_ex2',
    'Unit 13 — Exercise 2: Complete the sentences with the words you found in Exercise 1 (long, round, light, red).',
    [
      { label: '1. My mother has ____ black hair.', answer: 'long' },
      { label: '2. The Sun is ____ and big.', answer: 'round' },
      { label: "3. It's dark in here. Turn on the ____.", answer: 'light' },
      { label: '4. My niece is a foreigner. She has ____ hair.', answer: 'red' },
    ],
    { expression: 'Word bank: long | round | light | red', difficulty: 'co_ban' },
  ),

  // ======================== LESSON 2: EXERCISES 3–10 ========================
  // Exercise 3: Write the missing letters (items 2–10; item 1 Tuesday is example)
  cs2Fill(
    S2,
    'ta_cs2_u13_ex3_a',
    'Unit 13 — Exercise 3 (1/2): Write the missing letters to form complete words (2–5). (Example: 1. Tuesday)',
    [
      { label: '2. t_ll →', answer: 'tall', accepted: ['a'] },
      { label: '3. s_ort →', answer: 'short', accepted: ['h'] },
      { label: '4. sl_m →', answer: 'slim', accepted: ['i'] },
      { label: '5. f_ce →', answer: 'face', accepted: ['a'] },
    ],
    { difficulty: 'co_ban' },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u13_ex3_b',
    'Unit 13 — Exercise 3 (2/2): Write the missing letters to form complete words (6–10).',
    [
      { label: '6. l_ng →', answer: 'long', accepted: ['o'] },
      { label: '7. b_g →', answer: 'big', accepted: ['i'] },
      { label: '8. r_und →', answer: 'round', accepted: ['o'] },
      { label: '9. h_ir →', answer: 'hair', accepted: ['a'] },
      { label: '10. ey_s →', answer: 'eyes', accepted: ['e'] },
    ],
    { difficulty: 'co_ban' },
  ),

  // Exercise 4: Put the words in the right column (Appearance vs Part of body)
  cs2DragSort(
    S2,
    'ta_cs2_u13_ex4',
    'Unit 13 — Exercise 4: Put the words in the right column (Appearance / Part of body).',
    'Kéo thả từng từ vào đúng nhóm: Ngoại hình (Appearance) hoặc Bộ phận cơ thể (Part of body).',
    [
      {
        id: 'appearance',
        label: 'Appearance (Ngoại hình)',
        words: ['tall', 'slim', 'long', 'short'],
      },
      {
        id: 'body',
        label: 'Part of body (Bộ phận cơ thể)',
        words: ['hand', 'nose', 'face', 'hair', 'eyes'],
      },
    ],
  ),

  // Exercise 5: Look at the pictures and unscramble the words (2–8; 1 cefa -> face is example)
  cs2Fill(
    S2,
    'ta_cs2_u13_ex5_2',
    'Unit 13 — Exercise 5 (1/7): Look at the picture and unscramble the word: "llat" (Example: 1. cefa → face)',
    [{ label: '2. llat →', answer: 'tall' }],
    { imageUrl: gsImg('tall'), imageCaption: 'tall', difficulty: 'co_ban' },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u13_ex5_3',
    'Unit 13 — Exercise 5 (2/7): Look at the picture and unscramble the word: "horts"',
    [{ label: '3. horts →', answer: 'short' }],
    { imageUrl: gsImg('app_short'), imageCaption: 'short', difficulty: 'co_ban' },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u13_ex5_4',
    'Unit 13 — Exercise 5 (3/7): Look at the picture and unscramble the word: "gbi"',
    [{ label: '4. gbi →', answer: 'big' }],
    { imageUrl: cs2Img('u11_big_elephant'), imageCaption: 'big', difficulty: 'co_ban' },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u13_ex5_5',
    'Unit 13 — Exercise 5 (4/7): Look at the picture and unscramble the word: "lims"',
    [{ label: '5. lims →', answer: 'slim' }],
    { imageUrl: gsImg('app_slim'), imageCaption: 'slim', difficulty: 'co_ban' },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u13_ex5_6',
    'Unit 13 — Exercise 5 (5/7): Look at the picture and unscramble the word: "airh"',
    [{ label: '6. airh →', answer: 'hair' }],
    { imageUrl: gsImg('hair'), imageCaption: 'hair', difficulty: 'co_ban' },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u13_ex5_7',
    'Unit 13 — Exercise 5 (6/7): Look at the picture and unscramble the word: "andh"',
    [{ label: '7. andh →', answer: 'hand' }],
    { imageUrl: gsImg('hands'), imageCaption: 'hand', difficulty: 'co_ban' },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u13_ex5_8',
    'Unit 13 — Exercise 5 (7/7): Look at the picture and unscramble the word: "seno"',
    [{ label: '8. seno →', answer: 'nose' }],
    { imageUrl: gsImg('nose'), imageCaption: 'nose', difficulty: 'co_ban' },
  ),

  // Exercise 6: Look at the pictures and fill in the blanks (8 pictures)
  cs2Fill(
    S2,
    'ta_cs2_u13_ex6_1',
    'Unit 13 — Exercise 6 (1/8): Look at the picture and fill in the blank.',
    [
      {
        label: 'My father is ____.',
        answer: 'tall and slim',
        accepted: ['slim and tall', 'tall', 'slim'],
      },
    ],
    { imageUrl: cs2Img('u13_tall_slim_dad'), imageCaption: 'tall and slim' },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u13_ex6_2',
    'Unit 13 — Exercise 6 (2/8): Look at the picture and fill in the blank.',
    [
      {
        label: 'He has ____.',
        answer: 'short hair',
        accepted: ['short black hair'],
      },
    ],
    { imageUrl: cs2Img('u13_short_hair_man'), imageCaption: 'short hair' },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u13_ex6_3',
    'Unit 13 — Exercise 6 (3/8): Look at the picture and fill in the blank.',
    [
      {
        label: 'My aunt is ____.',
        answer: 'short and fat',
        accepted: ['short and big', 'big and short', 'fat and short', 'fat', 'big'],
      },
    ],
    { imageUrl: cs2Img('u13_short_fat_aunt'), imageCaption: 'short and fat' },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u13_ex6_4',
    'Unit 13 — Exercise 6 (4/8): Look at the picture and fill in the blank.',
    [{ label: 'She has ____.', answer: 'big eyes' }],
    { imageUrl: cs2Img('u13_big_eyes_girl'), imageCaption: 'big eyes' },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u13_ex6_5',
    'Unit 13 — Exercise 6 (5/8): Look at the picture and fill in the blank.',
    [{ label: 'My brother ____.', answer: 'has small eyes' }],
    { imageUrl: cs2Img('u13_small_eyes_boy'), imageCaption: 'small eyes' },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u13_ex6_6',
    'Unit 13 — Exercise 6 (6/8): Look at the picture and fill in the blank.',
    [{ label: 'Mr. Long ____.', answer: 'is big', accepted: ['is fat', 'is big and short'] }],
    { imageUrl: gsImg('app_fat'), imageCaption: 'big' },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u13_ex6_7',
    'Unit 13 — Exercise 6 (7/8): Look at the picture and fill in the blank.',
    [{ label: 'Jenny ____.', answer: 'has a round face' }],
    { imageUrl: cs2Img('u13_round_face_jenny'), imageCaption: 'a round face' },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u13_ex6_8',
    'Unit 13 — Exercise 6 (8/8): Look at the picture and fill in the blank.',
    [{ label: 'She ____.', answer: 'has short hair', accepted: ['has short black hair'] }],
    { imageUrl: cs2Img('u13_short_hair_girl'), imageCaption: 'short hair' },
  ),

  // Exercise 7: Circle the odd one out (5 items)
  cs2Mc(
    S2,
    'ta_cs2_u13_ex7_1',
    'Unit 13 — Exercise 7 (1/5): Circle the odd one out.',
    [
      ['a', 'slim'],
      ['b', 'short'],
      ['c', 'big'],
      ['d', 'eyes'],
    ],
    'd',
    '"eyes" là danh từ chỉ bộ phận cơ thể; slim, short, big là tính từ miêu tả ngoại hình.',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u13_ex7_2',
    'Unit 13 — Exercise 7 (2/5): Circle the odd one out.',
    [
      ['a', 'eyes'],
      ['b', 'hair'],
      ['c', 'slim'],
      ['d', 'face'],
    ],
    'c',
    '"slim" là tính từ; eyes, hair, face là danh từ chỉ bộ phận cơ thể.',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u13_ex7_3',
    'Unit 13 — Exercise 7 (3/5): Circle the odd one out.',
    [
      ['a', 'round'],
      ['b', 'slim'],
      ['c', 'small'],
      ['d', 'nose'],
    ],
    'd',
    '"nose" là danh từ chỉ bộ phận cơ thể; round, slim, small là tính từ.',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u13_ex7_4',
    'Unit 13 — Exercise 7 (4/5): Circle the odd one out.',
    [
      ['a', 'father'],
      ['b', 'family'],
      ['c', 'brother'],
      ['d', 'mother'],
    ],
    'b',
    '"family" nghĩa là gia đình (tập thể); father, brother, mother là từng thành viên cụ thể.',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u13_ex7_5',
    'Unit 13 — Exercise 7 (5/5): Circle the odd one out.',
    [
      ['a', 'hand'],
      ['b', 'face'],
      ['c', 'nose'],
      ['d', 'long'],
    ],
    'd',
    '"long" là tính từ; hand, face, nose là danh từ chỉ bộ phận cơ thể.',
  ),

  // Exercise 8: Read and circle the correct answers (10 MCQs)
  cs2Mc(
    S2,
    'ta_cs2_u13_ex8_1',
    'Unit 13 — Exercise 8 (1/10): ____ you have a brother?',
    [
      ['a', 'Do'],
      ['b', 'Does'],
      ['c', 'Did'],
      ['d', 'Done'],
    ],
    'a',
    'Câu hỏi hiện tại đơn với chủ ngữ "you" dùng trợ động từ "Do".',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u13_ex8_2',
    'Unit 13 — Exercise 8 (2/10): What does ____ look like?',
    [
      ['a', 'he'],
      ['b', 'they'],
      ['c', 'you'],
      ['d', 'we'],
    ],
    'a',
    'Trợ động từ "does" đi với chủ ngữ số ít "he".',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u13_ex8_3',
    'Unit 13 — Exercise 8 (3/10): My brother ____ long hands.',
    [
      ['a', 'have'],
      ['b', 'has'],
      ['c', 'had'],
      ['d', 'haves'],
    ],
    'b',
    'Chủ ngữ số ít "My brother" đi với "has".',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u13_ex8_4',
    'Unit 13 — Exercise 8 (4/10): I have ____ round face.',
    [
      ['a', 'a'],
      ['b', 'an'],
      ['c', 'the'],
      ['d', 'Ø (không điền)'],
    ],
    'a',
    '"face" là danh từ đếm được số ít và "round" bắt đầu bằng phụ âm /r/ nên dùng "a".',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u13_ex8_5',
    'Unit 13 — Exercise 8 (5/10): Does he ____ a sister, Jim?',
    [
      ['a', 'have'],
      ['b', 'has'],
      ['c', 'had'],
      ['d', 'haves'],
    ],
    'a',
    'Sau trợ động từ "Does", động từ phải ở dạng nguyên thể "have".',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u13_ex8_6',
    "Unit 13 — Exercise 8 (6/10): She's ____. She weighs 86 kilos.",
    [
      ['a', 'big'],
      ['b', 'slim'],
      ['c', 'tall'],
      ['d', 'round'],
    ],
    'a',
    'Cân nặng 86 kg mô tả vóc dáng to lớn ("big").',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u13_ex8_7',
    "Unit 13 — Exercise 8 (7/10): He's ____. He is 180 cm in height.",
    [
      ['a', 'tall'],
      ['b', 'short'],
      ['c', 'round'],
      ['d', 'small'],
    ],
    'a',
    'Chiều cao 180 cm là rất cao ("tall").',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u13_ex8_8',
    'Unit 13 — Exercise 8 (8/10): His father has ____ eyes.',
    [
      ['a', 'big'],
      ['b', 'tall'],
      ['c', 'thin'],
      ['d', 'long'],
    ],
    'a',
    'Tính từ phù hợp miêu tả đôi mắt là "big" (đôi mắt to).',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u13_ex8_9',
    'Unit 13 — Exercise 8 (9/10): ____ face is round.',
    [
      ['a', 'He'],
      ['b', 'She'],
      ['c', 'Her'],
      ['d', 'Him'],
    ],
    'c',
    'Trước danh từ "face" cần tính từ sở hữu "Her" (khuôn mặt của cô ấy).',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u13_ex8_10',
    'Unit 13 — Exercise 8 (10/10): ____ has short black hair.',
    [
      ['a', 'I'],
      ['b', 'They'],
      ['c', 'He'],
      ['d', 'We'],
    ],
    'c',
    'Động từ "has" chỉ đi với chủ ngữ ngôi thứ ba số ít "He".',
  ),

  // Exercise 9: Complete these sentences by filling in the blanks (6 items)
  cs2Fill(
    S2,
    'ta_cs2_u13_ex9',
    'Unit 13 — Exercise 9: Complete these sentences by filling in the blanks.',
    [
      { label: "1. How ____ is your father? — He's forty.", answer: 'old' },
      { label: '2. What ____ he look like?', answer: 'does' },
      { label: '3. ____ you have a brother?', answer: 'Do', accepted: ['do'] },
      { label: '4. My sister has ____ round face.', answer: 'a' },
      { label: '5. My mother is ____. She is 145 cm in height.', answer: 'short' },
      { label: '6. My grandfather and grandmother ____ old.', answer: 'are' },
    ],
  ),

  // Exercise 10: Find mistakes in these following sentences and correct them (items 2–10; 1 is example)
  cs2Fill(
    S2,
    'ta_cs2_u13_ex10_a',
    'Unit 13 — Exercise 10 (1/2): Find the mistakes and rewrite the corrected sentences (2–5). (Example: 1. Today is on Monday. → Today is Monday.)',
    [
      {
        label: '2. He has a long hair. →',
        answer: 'He has long hair.',
        accepted: ['a -> bỏ', 'bỏ a', 'long hair'],
      },
      {
        label: '3. She have a small face. →',
        answer: 'She has a small face.',
        accepted: ['have -> has', 'has'],
      },
      {
        label: '4. What do your mother look like? →',
        answer: 'What does your mother look like?',
        accepted: ['do -> does', 'does'],
      },
      {
        label: '5. My father has an round face. →',
        answer: 'My father has a round face.',
        accepted: ['an -> a', 'a'],
      },
    ],
  ),
  cs2Fill(
    S2,
    'ta_cs2_u13_ex10_b',
    'Unit 13 — Exercise 10 (2/2): Find the mistakes and rewrite the corrected sentences (6–10).',
    [
      {
        label: '6. My little sister have big eyes. →',
        answer: 'My little sister has big eyes.',
        accepted: ['have -> has', 'has'],
      },
      {
        label: '7. My mother has beautiful hand. →',
        answer: 'My mother has beautiful hands.',
        accepted: ['hand -> hands', 'hands'],
      },
      {
        label: '8. My grandfather are slim. →',
        answer: 'My grandfather is slim.',
        accepted: ['are -> is', 'is'],
      },
      {
        label: '9. Does you have a sister? →',
        answer: 'Do you have a sister?',
        accepted: ['Does -> Do', 'Do'],
      },
      {
        label: '10. No, I do. →',
        answer: "No, I don't.",
        accepted: ["do -> don't", "don't", 'No, I do not.'],
      },
    ],
  ),

  // ======================== LESSON 3: EXERCISES 11–15 ========================
  // Exercise 11: Reorder the words to make complete sentences (5 items)
  cs2Order(
    S3,
    'ta_cs2_u13_ex11_1',
    'Unit 13 — Exercise 11 (1/5): Reorder the words to make a complete sentence.',
    ['your', 'does', 'What', 'mother', 'like', 'look', '?'],
    'What does your mother look like?',
    { translationHint: 'Mẹ của bạn trông như thế nào?' },
  ),
  cs2Order(
    S3,
    'ta_cs2_u13_ex11_2',
    'Unit 13 — Exercise 11 (2/5): Reorder the words to make a complete sentence.',
    ['beautiful', 'slim', 'and', 'She', 'is', '.'],
    'She is slim and beautiful.',
    {
      acceptedSentences: ['She is beautiful and slim.'],
      translationHint: 'Cô ấy mảnh khảnh và xinh đẹp.',
    },
  ),
  cs2Order(
    S3,
    'ta_cs2_u13_ex11_3',
    'Unit 13 — Exercise 11 (3/5): Reorder the words to make a complete sentence.',
    ['brother', 'tall', 'My', 'very', 'and', 'slim', 'is', '.'],
    'My brother is very tall and slim.',
    {
      acceptedSentences: ['My brother is slim and very tall.'],
      translationHint: 'Anh trai mình rất cao và mảnh khảnh.',
    },
  ),
  cs2Order(
    S3,
    'ta_cs2_u13_ex11_4',
    'Unit 13 — Exercise 11 (4/5): Reorder the words to make a complete sentence.',
    ['has', 'My', 'five', 'members', 'family', '.'],
    'My family has five members.',
    { translationHint: 'Gia đình mình có năm thành viên.' },
  ),
  cs2Order(
    S3,
    'ta_cs2_u13_ex11_5',
    'Unit 13 — Exercise 11 (5/5): Reorder the words to make a complete sentence.',
    ['has', 'round', 'a', 'face', 'big', 'and', 'eyes', 'sister', 'My', '.'],
    'My sister has a round face and big eyes.',
    {
      acceptedSentences: ['My sister has big eyes and a round face.'],
      translationHint: 'Chị gái mình có khuôn mặt tròn và đôi mắt to.',
    },
  ),

  // Exercise 12: Read the letter from Linda and answer the questions (5 items)
  cs2Fill(
    S3,
    'ta_cs2_u13_ex12',
    'Unit 13 — Exercise 12: Read the letter from Linda and answer the questions.',
    [
      {
        label: '1. How many people are there in her family?',
        answer: 'There are four members in her family.',
        accepted: [
          'There are four people in her family.',
          'There are four people.',
          'There are four.',
          'Four',
          '4',
        ],
      },
      {
        label: '2. What does her father look like?',
        answer: 'Her father is tall and slim.',
        accepted: ['He is tall and slim.', "He's tall and slim.", 'Tall and slim'],
      },
      {
        label: '3. What does her mother look like?',
        answer: 'Her mother is beautiful.',
        accepted: [
          'Her mother is very beautiful.',
          'She is beautiful.',
          'She is very beautiful.',
          "She's very beautiful.",
          'Beautiful',
        ],
      },
      {
        label: '4. What does her brother look like?',
        answer: 'Her brother is tall and big.',
        accepted: ['He is tall and big.', "He's tall and big.", 'Tall and big'],
      },
      {
        label: '5. Who is taller, Linda or her brother?',
        answer: 'Her brother is taller.',
        accepted: ["Linda's brother is taller.", 'Her brother'],
      },
    ],
    { contextPassage: U13_EX12_LETTER },
  ),

  // Exercise 13: Make sentences about appearance of Mary's family members (3 items)
  cs2Fill(
    S3,
    'ta_cs2_u13_ex13',
    "Unit 13 — Exercise 13: Look at the table and make sentences about the appearance of Mary's family members (follow Example 0).",
    [
      {
        label: '1. mother (short, slim, long hair):',
        answer: 'Her mother is short and slim. She has long hair.',
        accepted: ['Her mother is slim and short. She has long hair.'],
        points: 1,
      },
      {
        label: '2. brother (tall, big, short hair):',
        answer: 'Her brother is tall and big. He has short hair.',
        accepted: ['Her brother is big and tall. He has short hair.'],
        points: 1,
      },
      {
        label: '3. sister (tall, slim, long hair):',
        answer: 'Her sister is tall and slim. She has long hair.',
        accepted: ['Her sister is slim and tall. She has long hair.'],
        points: 1,
      },
    ],
    { contextPassage: U13_EX13_TABLE },
  ),

  // Exercise 14: Read and complete the paragraph by filling in the blanks (5 blanks)
  cs2Fill(
    S3,
    'ta_cs2_u13_ex14',
    'Unit 13 — Exercise 14: Read and complete the paragraph by filling in the blanks.',
    [
      { label: '(1) There are four ____ in my family.', answer: 'people', accepted: ['members'] },
      { label: '(2) My father ____ very tall.', answer: 'is' },
      { label: '(3) My mother ____ beautiful.', answer: 'is' },
      { label: '(4) She ____ big eyes and long hair.', answer: 'has' },
      { label: '(5) My sister ____ short but she looks very cute.', answer: 'is' },
    ],
    {
      contextPassage:
        'There are four (1)____ in my family. My father (2)____ very tall. He has short hair. My mother (3)____ beautiful. She (4)____ big eyes and long hair. My sister (5)____ short but she looks very cute.',
    },
  ),

  // Exercise 15: Write a letter about your family's appearance to your pen friend
  cs2Essay(
    S3,
    'ta_cs2_u13_ex15',
    "Unit 13 — Exercise 15: Write a letter about your family's appearance to your pen friend.",
    {
      contextPassage:
        'Gợi ý (dùng các từ: tall, short, big, slim, short hair, long hair, round face, big eyes):\n• Dear [Pen friend],\n• Giới thiệu số thành viên trong gia đình em.\n• Miêu tả ngoại hình bố, mẹ, anh/chị/em của em.\n• Best wishes, [Your name]',
      minWords: 22,
      criteria: [
        {
          id: 'letter_format',
          label: 'Đúng hình thức bức thư gửi bạn qua thư (Dear..., Best wishes / Love...)',
          keywords: ['dear', 'family', 'father', 'mother', 'brother', 'sister'],
          minMatches: 3,
          points: 1,
          sampleDetail: 'Dear Tom, There are four people in my family...',
        },
        {
          id: 'height_build',
          label: 'Miêu tả chiều cao/vóc dáng bằng "is + tính từ" (tall, short, big, slim)',
          keywords: ['tall', 'short', 'big', 'slim', 'beautiful', 'young', 'old'],
          minMatches: 2,
          points: 1,
          sampleDetail: 'My father is tall and big. My mother is short and slim.',
        },
        {
          id: 'features',
          label: 'Miêu tả đặc điểm tóc/mắt/mặt bằng "has + cụm danh từ"',
          keywords: ['has', 'hair', 'eyes', 'face', 'long', 'round', 'short'],
          minMatches: 3,
          points: 1,
          sampleDetail: 'She has long black hair and big eyes. He has short hair and a round face.',
        },
      ],
      modelAnswer:
        'Dear Jamie,\nMy name is Lan. There are four people in my family: my father, my mother, my brother, and me. My father is tall and big. He has short black hair and a round face. My mother is short and slim. She has long hair and big eyes. My brother is tall and slim. He has short hair. Write to me soon!\nBest wishes,\nLan',
      hint1: 'Mở đầu thư bằng "Dear ...," và giới thiệu các thành viên trong gia đình.',
      hint2: 'Dùng "He/She is + tall/short/slim/big" và "He/She has + short hair / long hair / a round face / big eyes".',
    },
  ),
];
