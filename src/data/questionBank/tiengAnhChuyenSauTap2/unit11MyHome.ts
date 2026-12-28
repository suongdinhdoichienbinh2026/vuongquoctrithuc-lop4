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

const TOPIC = 'ta_gs_u11';

const S1: Cs2Scope = {
  topicId: TOPIC,
  lessonId: 'ta_cs2_u11_theory',
  examIds: [],
};

const S2: Cs2Scope = {
  topicId: TOPIC,
  lessonId: 'ta_cs2_u11_vocab_gram',
  examIds: [],
};

const S3: Cs2Scope = {
  topicId: TOPIC,
  lessonId: 'ta_cs2_u11_read_write',
  examIds: [],
};

const U11_VOCAB_CARD = `I. VOCABULARY — Unit 11: My Home (10 từ vựng trọng tâm):
1. road /rəʊd/ (n): đường — The road is busy.
2. street /striːt/ (n): phố — I live in Tran Phu Street.
3. big /bɪɡ/ (adj): to, lớn — They live in a big house.
4. busy /ˈbɪzi/ (adj): bận rộn, náo nhiệt — The street is very busy.
5. live /lɪv/ (v): sống — He lives with his parents.
6. noisy /ˈnɔɪzi/ (adj): ồn ào — It's very noisy in the city.
7. quiet /ˈkwaɪət/ (adj): yên tĩnh — The village is quiet.
8. flat /flæt/ (n): căn hộ — I live in a small flat.
9. peaceful /ˈpiːsfl/ (adj): yên bình — My hometown is peaceful.
10. crowded /ˈkraʊdɪd/ (adj): đông đúc — The street is crowded.`;

const U11_GRAMMAR_CARD = `II. GRAMMAR — Unit 11: My Home:
1. Hỏi và trả lời xem bạn sống ở đâu:
   • Câu hỏi: Where do you live?
   • Câu trả lời: I live + prep + place. (in + tên phố/đường/thành phố/làng; at + số nhà cụ thể)
   • Ví dụ: Where do you live? — I live in Tran Hung Dao Street.
2. Hỏi và trả lời xem ai đó sống ở đâu:
   • Câu hỏi: Where does he/ she live?
   • Câu trả lời: He/ She lives + prep + place.
   • Ví dụ: Where does Minh live? — He lives at 9 Quang Trung Road.
3. Hỏi và trả lời xem nơi đó như thế nào:
   • Câu hỏi: What's the + place + like?
   • Câu trả lời: It's + a/an + adjective + place. (hoặc It's + adjective.)
   • Ví dụ: What's the street like? — It's a busy street.

III. PHONICS:
• /i/: big, swim, him
• /ee/: street, feet, seed`;

const U11_EX13_PASSAGE = `Ho Chi Minh City where I was born and raised is located in the southern part of Viet Nam. It is a metropolitan area with millions of people. The city is home to many cafes and restaurants serving food from all around the world. People can find almost all of the typical dishes from all parts of Vietnam. Ho Chi Minh has a lot of tourist attractions that are really worth coming so it's very crowded and busy. They can visit Ben Thanh Market, Nguyen Hue Walking Street, Grand Theater, etc. Visitors will also be keen on activities in the heart of the city such as the fair, art exhibition, and so on. To sum up, Ho Chi Minh can have almost all of the things that we want, and it is a really worthy place to live.`;

const U11_EX14_PASSAGE = `My name is Joana. I live in a small flat with my parents in New York City. It is on Manhattan Street. The street is very busy. At the weekend, I visit my aunt and my cousins. They live in a big house with a fantastic garden and a pond in a village. The village is peaceful. There are not many people there but they are very friendly.`;

export const U11_CS2_VOCAB_WORDS = [
  'road',
  'street',
  'big',
  'busy',
  'live',
  'noisy',
  'quiet',
  'flat',
  'peaceful',
  'crowded',
];

export const TIENG_ANH_CS2_UNIT11: Cs2QuestionList = [
  // ======================== LESSON 1: I. VOCABULARY, II. GRAMMAR, III. PHONICS & EX 1–2 ========================
  cs2Match(
    S1,
    'ta_cs2_u11_v1',
    'Unit 11 — I. Vocabulary (1/2): Nối từ vựng (kèm phiên âm IPA) với nghĩa tiếng Việt đúng',
    [
      { leftText: 'road /rəʊd/ (n)', rightText: 'đường (con đường)' },
      { leftText: 'street /striːt/ (n)', rightText: 'phố (đường phố)' },
      { leftText: 'big /bɪɡ/ (adj)', rightText: 'to, lớn' },
      { leftText: 'busy /ˈbɪzi/ (adj)', rightText: 'bận rộn, náo nhiệt' },
      { leftText: 'live /lɪv/ (v)', rightText: 'sống' },
    ],
    {
      contextPassage: U11_VOCAB_CARD,
      leftColumnTitle: 'Từ vựng & Phiên âm',
      rightColumnTitle: 'Nghĩa tiếng Việt',
    },
  ),
  cs2Match(
    S1,
    'ta_cs2_u11_v2',
    'Unit 11 — I. Vocabulary (2/2): Nối 5 từ vựng còn lại với nghĩa tiếng Việt đúng',
    [
      { leftText: 'noisy /ˈnɔɪzi/ (adj)', rightText: 'ồn ào' },
      { leftText: 'quiet /ˈkwaɪət/ (adj)', rightText: 'yên tĩnh' },
      { leftText: 'flat /flæt/ (n)', rightText: 'căn hộ' },
      { leftText: 'peaceful /ˈpiːsfl/ (adj)', rightText: 'yên bình' },
      { leftText: 'crowded /ˈkraʊdɪd/ (adj)', rightText: 'đông đúc' },
    ],
    {
      contextPassage: U11_VOCAB_CARD,
      leftColumnTitle: 'Từ vựng & Phiên âm',
      rightColumnTitle: 'Nghĩa tiếng Việt',
    },
  ),
  cs2Mc(
    S1,
    'ta_cs2_u11_g1',
    'Unit 11 — II. Grammar: Chọn câu trả lời đúng ngữ pháp cho câu hỏi "Where does Minh live?"',
    [
      ['a', 'He live at 9 Quang Trung Road.'],
      ['b', 'He lives at 9 Quang Trung Road.'],
      ['c', 'He lives in 9 Quang Trung Road.'],
      ['d', 'He is live at 9 Quang Trung Road.'],
    ],
    'b',
    'Chủ ngữ ngôi thứ ba số ít "He" đi với "lives", và trước địa chỉ có số nhà cụ thể ("9 Quang Trung Road") dùng giới từ "at".',
    { contextPassage: U11_GRAMMAR_CARD },
  ),

  // Exercise 1: Look at the photo and complete the word with missing letters i or ee
  cs2LetterBlank(
    S1,
    'ta_cs2_u11_ex1_1',
    'Unit 11 — Exercise 1 (1/4): Look at the photo and complete the word with missing letters "i" or "ee".',
    's t r __ __ t',
    'street',
    {
      imageUrl: gsImg('street'),
      imageCaption: 'street',
      contextPassage: U11_GRAMMAR_CARD,
      hint1: 'Tranh vẽ một con phố có nhà cửa, vỉa hè. Cần điền "ee" (/iː/).',
    },
  ),
  cs2LetterBlank(
    S1,
    'ta_cs2_u11_ex1_2',
    'Unit 11 — Exercise 1 (2/4): Look at the photo and complete the word with missing letters "i" or "ee".',
    'b __ g',
    'big',
    {
      imageUrl: cs2Img('u11_big_elephant'),
      imageCaption: 'big',
      hint1: 'Chú voi rất to lớn đứng cạnh chú gà con bé xíu. Cần điền "i".',
    },
  ),
  cs2LetterBlank(
    S1,
    'ta_cs2_u11_ex1_3',
    'Unit 11 — Exercise 1 (3/4): Look at the photo and complete the word with missing letters "i" or "ee".',
    's __ __ d s',
    'seeds',
    {
      imageUrl: cs2Img('u11_seeds'),
      imageCaption: 'seeds',
      hint1: 'Tranh vẽ các hạt giống cây trồng. Cần điền "ee".',
    },
  ),
  cs2LetterBlank(
    S1,
    'ta_cs2_u11_ex1_4',
    'Unit 11 — Exercise 1 (4/4): Look at the photo and complete the word with missing letters "i" or "ee".',
    's w __ m',
    'swim',
    {
      imageUrl: gsImg('swim'),
      imageCaption: 'swim',
      hint1: 'Bạn nhỏ đang bơi trong bể bơi. Cần điền "i".',
    },
  ),

  // Exercise 2: Complete the sentences with the words you've found in Exercise 1
  cs2Fill(
    S1,
    'ta_cs2_u11_ex2',
    'Unit 11 — Exercise 2: Complete the sentences with the words you found in Exercise 1 (street, big, seeds, swim).',
    [
      { label: '1. My school is in Tran Hung Dao ____.', answer: 'street', accepted: ['Street'] },
      { label: '2. Our new library is very ____.', answer: 'big' },
      { label: "3. I can't ____ but I can cycle.", answer: 'swim' },
      {
        label: '4. These vegetables can be grown from ____.',
        answer: 'seeds',
        accepted: ['seed'],
      },
    ],
    {
      expression: 'Word bank: street | big | seeds | swim',
      difficulty: 'co_ban',
    },
  ),

  // ======================== LESSON 2: EXERCISES 3–10 ========================
  // Exercise 3: Look at the pictures and fill in the blanks (8 pictures)
  cs2LetterBlank(
    S2,
    'ta_cs2_u11_ex3_1',
    'Unit 11 — Exercise 3 (1/8): Look at the picture and fill in the blanks.',
    's t __ __ e t',
    'street',
    { imageUrl: gsImg('street'), imageCaption: 'street' },
  ),
  cs2LetterBlank(
    S2,
    'ta_cs2_u11_ex3_2',
    'Unit 11 — Exercise 3 (2/8): Look at the picture and fill in the blanks.',
    'r __ __ d',
    'road',
    { imageUrl: gsImg('road'), imageCaption: 'road' },
  ),
  cs2LetterBlank(
    S2,
    'ta_cs2_u11_ex3_3',
    'Unit 11 — Exercise 3 (3/8): Look at the picture and fill in the blanks.',
    'b __ g',
    'big',
    { imageUrl: cs2Img('u11_big_elephant'), imageCaption: 'big' },
  ),
  cs2LetterBlank(
    S2,
    'ta_cs2_u11_ex3_4',
    'Unit 11 — Exercise 3 (4/8): Look at the picture and fill in the blanks.',
    'c __ t __',
    'city',
    { imageUrl: gsImg('u17_city'), imageCaption: 'city' },
  ),
  cs2LetterBlank(
    S2,
    'ta_cs2_u11_ex3_5',
    'Unit 11 — Exercise 3 (5/8): Look at the picture and fill in the blanks.',
    'v __ l l __ g e',
    'village',
    { imageUrl: gsImg('u06_village'), imageCaption: 'village' },
  ),
  cs2LetterBlank(
    S2,
    'ta_cs2_u11_ex3_6',
    'Unit 11 — Exercise 3 (6/8): Look at the picture and fill in the blanks.',
    'b __ s __',
    'busy',
    { imageUrl: cs2Img('u11_busy_person'), imageCaption: 'busy' },
  ),
  cs2LetterBlank(
    S2,
    'ta_cs2_u11_ex3_7',
    'Unit 11 — Exercise 3 (7/8): Look at the picture and fill in the blanks.',
    'q __ i __ t',
    'quiet',
    { imageUrl: cs2Img('u11_quiet_shh'), imageCaption: 'quiet' },
  ),
  cs2LetterBlank(
    S2,
    'ta_cs2_u11_ex3_8',
    'Unit 11 — Exercise 3 (8/8): Look at the picture and fill in the blanks.',
    'n __ i s __',
    'noisy',
    { imageUrl: cs2Img('u11_noisy_traffic'), imageCaption: 'noisy' },
  ),

  // Exercise 4: Circle the wrong (misspelled) words
  cs2Mc(
    S2,
    'ta_cs2_u11_ex4_1',
    'Unit 11 — Exercise 4 (1/5): Circle the wrong word (chọn từ viết sai chính tả).',
    [
      ['a', 'citi'],
      ['b', 'street'],
      ['c', 'road'],
      ['d', 'village'],
    ],
    'a',
    '"citi" viết sai chính tả; cách viết đúng là "city" (thành phố).',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u11_ex4_2',
    'Unit 11 — Exercise 4 (2/5): Circle the wrong word (chọn từ viết sai chính tả).',
    [
      ['a', 'live'],
      ['b', 'busy'],
      ['c', 'queit'],
      ['d', 'street'],
    ],
    'c',
    '"queit" viết sai chính tả; cách viết đúng là "quiet" (yên tĩnh).',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u11_ex4_3',
    'Unit 11 — Exercise 4 (3/5): Circle the wrong word (chọn từ viết sai chính tả).',
    [
      ['a', 'big'],
      ['b', 'small'],
      ['c', 'noisi'],
      ['d', 'beautiful'],
    ],
    'c',
    '"noisi" viết sai chính tả; cách viết đúng là "noisy" (ồn ào).',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u11_ex4_4',
    'Unit 11 — Exercise 4 (4/5): Circle the wrong word (chọn từ viết sai chính tả).',
    [
      ['a', 'excellent'],
      ['b', 'nice'],
      ['c', 'beautifull'],
      ['d', 'big'],
    ],
    'c',
    '"beautifull" thừa một chữ l; cách viết đúng là "beautiful" (xinh đẹp).',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u11_ex4_5',
    'Unit 11 — Exercise 4 (5/5): Circle the wrong word (chọn từ viết sai chính tả).',
    [
      ['a', 'strest'],
      ['b', 'road'],
      ['c', 'district'],
      ['d', 'quiet'],
    ],
    'a',
    '"strest" viết sai chính tả; cách viết đúng là "street" (đường phố).',
  ),

  // Exercise 5: Look at the pictures. Put a tick (✓) or a cross (✗)
  cs2Mc(
    S2,
    'ta_cs2_u11_ex5_1',
    'Unit 11 — Exercise 5 (1/5): Look at the street sign and decide: "I live in Tran Hung Dao Street."',
    [
      ['a', '✓ Đúng (Tick)'],
      ['b', '✗ Sai (Cross)'],
    ],
    'a',
    'Biển chỉ đường ghi "Phố Trần Hưng Đạo" — hoàn toàn khớp với câu "I live in Tran Hung Dao Street."',
    { imageUrl: cs2Img('u11_sign_tran_hung_dao'), imageCaption: 'Phố Trần Hưng Đạo' },
  ),
  cs2Mc(
    S2,
    'ta_cs2_u11_ex5_2',
    'Unit 11 — Exercise 5 (2/5): Look at the street sign and decide: "My family lives at 77 Nguyen Tuan Street."',
    [
      ['a', '✓ Đúng (Tick)'],
      ['b', '✗ Sai (Cross)'],
    ],
    'b',
    'Biển ghi "Đường 77 Nguyễn Trãi", không phải "77 Nguyen Tuan Street" nên chọn ✗ Sai.',
    { imageUrl: cs2Img('u11_sign_77_nguyen_trai'), imageCaption: 'Đường 77 Nguyễn Trãi' },
  ),
  cs2Mc(
    S2,
    'ta_cs2_u11_ex5_3',
    'Unit 11 — Exercise 5 (3/5): Look at the street sign and decide: "Minh lives in Quang Trung Road."',
    [
      ['a', '✓ Đúng (Tick)'],
      ['b', '✗ Sai (Cross)'],
    ],
    'a',
    'Biển ghi "Đường Quang Trung" — khớp với câu "Minh lives in Quang Trung Road."',
    { imageUrl: cs2Img('u11_sign_quang_trung'), imageCaption: 'Đường Quang Trung' },
  ),
  cs2Mc(
    S2,
    'ta_cs2_u11_ex5_4',
    'Unit 11 — Exercise 5 (4/5): Look at the street sign and decide: "Ms. Hoa lives in Bond Street."',
    [
      ['a', '✓ Đúng (Tick)'],
      ['b', '✗ Sai (Cross)'],
    ],
    'b',
    'Biển ghi "Phố Green", không phải "Bond Street" nên chọn ✗ Sai.',
    { imageUrl: cs2Img('u11_sign_green'), imageCaption: 'Phố Green' },
  ),
  cs2Mc(
    S2,
    'ta_cs2_u11_ex5_5',
    'Unit 11 — Exercise 5 (5/5): Look at the street sign and decide: "They live at 68 Tran Phu Road."',
    [
      ['a', '✓ Đúng (Tick)'],
      ['b', '✗ Sai (Cross)'],
    ],
    'b',
    'Biển ghi số nhà "86 Trần Phú", không phải "68 Tran Phu Road" nên chọn ✗ Sai.',
    { imageUrl: cs2Img('u11_sign_86_tran_phu'), imageCaption: '86 Trần Phú' },
  ),

  // Exercise 6: Unscramble the words (10 words)
  cs2Fill(
    S2,
    'ta_cs2_u11_ex6_a',
    'Unit 11 — Exercise 6 (1/2): Unscramble the words (1–5).',
    [
      { label: '1. schloo →', answer: 'school' },
      { label: '2. steert →', answer: 'street' },
      { label: '3. oard →', answer: 'road' },
      { label: '4. llagevi →', answer: 'village' },
      { label: '5. gib →', answer: 'big' },
    ],
    { difficulty: 'co_ban' },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u11_ex6_b',
    'Unit 11 — Exercise 6 (2/2): Unscramble the words (6–10).',
    [
      { label: '6. sybu →', answer: 'busy' },
      { label: '7. veli →', answer: 'live' },
      { label: '8. synoi →', answer: 'noisy' },
      { label: '9. etiqu →', answer: 'quiet' },
      { label: '10. eautifulb →', answer: 'beautiful' },
    ],
    { difficulty: 'co_ban' },
  ),

  // Exercise 7: Match each question with a suitable answer
  cs2Match(
    S2,
    'ta_cs2_u11_ex7',
    'Unit 11 — Exercise 7: Match each question with a suitable answer.',
    [
      { leftText: '1. Where does she live?', rightText: 'She lives in Le Lai Street.' },
      { leftText: '2. Do you live at 9 Quang Trung Road?', rightText: 'Yes, I do.' },
      { leftText: '3. Where was he last weekend?', rightText: 'He was at Green Hotel.' },
      { leftText: "4. What's the city like?", rightText: "It's big and busy." },
      { leftText: '5. Is the village noisy?', rightText: "No, it isn't. It is quiet and beautiful." },
    ],
    { leftColumnTitle: 'Questions', rightColumnTitle: 'Answers' },
  ),

  // Exercise 8: Look at the pictures and answer the questions (8 pictures)
  cs2Fill(
    S2,
    'ta_cs2_u11_ex8_1',
    'Unit 11 — Exercise 8 (1/8): Look at the sign and complete the answer.\nWhere do you live?',
    [
      {
        label: 'I live in ____.',
        answer: 'Phan Dinh Phung Street',
        accepted: ['Phan Dinh Phung Road', 'Phan Dinh Phung'],
      },
    ],
    {
      imageUrl: cs2Img('u11_sign_phan_dinh_phung'),
      imageCaption: 'Đường Phan Đình Phùng',
    },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u11_ex8_2',
    'Unit 11 — Exercise 8 (2/8): Look at the sign and complete the answer.\nWhere does she live?',
    [
      {
        label: 'She lives at ____.',
        answer: '23 Tran Phu Street',
        accepted: ['23 Tran Phu Road'],
      },
    ],
    {
      imageUrl: cs2Img('u11_sign_23_tran_phu'),
      imageCaption: 'Đường 23 Trần Phú',
    },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u11_ex8_3',
    'Unit 11 — Exercise 8 (3/8): Look at the sign and complete the answer.\nWhere do they live?',
    [
      {
        label: 'They live ____.',
        answer: 'at 92 Green Hill Street',
        accepted: ['at 92 Green Hill Road', 'at 92 Green Hill'],
      },
    ],
    {
      imageUrl: cs2Img('u11_sign_92_green_hill'),
      imageCaption: '92 Green Hill',
    },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u11_ex8_4',
    'Unit 11 — Exercise 8 (4/8): Look at the sign and complete the answer.\nWhere does Mr. Loc live?',
    [
      {
        label: 'He lives ____.',
        answer: 'in London Street',
        accepted: ['on London Street'],
      },
    ],
    {
      imageUrl: cs2Img('u11_sign_london'),
      imageCaption: 'Phố London',
    },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u11_ex8_5',
    "Unit 11 — Exercise 8 (5/8): Look at the picture and answer the question.\nWhat's the city like?",
    [
      {
        label: "It's ____.",
        answer: 'big',
        accepted: ['a big city', 'big and busy'],
      },
    ],
    { imageUrl: gsImg('u17_city'), imageCaption: 'big city' },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u11_ex8_6',
    "Unit 11 — Exercise 8 (6/8): Look at the picture and answer the question.\nWhat's the village like?",
    [
      {
        label: "It's ____.",
        answer: 'quiet',
        accepted: ['a quiet village', 'quiet and peaceful', 'peaceful'],
      },
    ],
    { imageUrl: gsImg('u06_village'), imageCaption: 'quiet village' },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u11_ex8_7',
    "Unit 11 — Exercise 8 (7/8): Look at the picture and answer the question.\nWhat's the street like?",
    [
      {
        label: "It's ____.",
        answer: 'busy',
        accepted: ['a busy street', 'crowded'],
      },
    ],
    { imageUrl: cs2Img('u11_busy_street'), imageCaption: 'busy street' },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u11_ex8_8',
    "Unit 11 — Exercise 8 (8/8): Look at the picture and answer the question.\nWhat's the road like?",
    [
      {
        label: "It's ____.",
        answer: 'noisy',
        accepted: ['a noisy road'],
      },
    ],
    { imageUrl: cs2Img('u11_noisy_traffic'), imageCaption: 'noisy road' },
  ),

  // Exercise 9: Fill in the blanks by using the words in the box
  cs2Fill(
    S2,
    'ta_cs2_u11_ex9',
    'Unit 11 — Exercise 9: Fill in the blanks by using the words in the box (in, busy, quiet, at, big).',
    [
      { label: '1. We live ____ 11 Chan Cam Street.', answer: 'at' },
      { label: "2. I live in a small village. It's ____.", answer: 'quiet' },
      {
        label: '3. My grandparents live in a ____ house. It has five bedrooms, and a garden.',
        answer: 'big',
      },
      { label: '4. The street is ____. Many people go shopping there.', answer: 'busy' },
      { label: '5. Ben lives ____ Xuan Dieu Road.', answer: 'in' },
    ],
    { expression: 'Word box: in | busy | quiet | at | big' },
  ),

  // Exercise 10: Read and circle the correct answers (10 MCQs)
  cs2Mc(
    S2,
    'ta_cs2_u11_ex10_1',
    'Unit 11 — Exercise 10 (1/10): ____ do you live?',
    [
      ['a', 'What'],
      ['b', 'When'],
      ['c', 'Where'],
      ['d', 'Who'],
    ],
    'c',
    'Hỏi địa điểm nơi ở dùng từ để hỏi "Where".',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u11_ex10_2',
    'Unit 11 — Exercise 10 (2/10): Where does ____ live?',
    [
      ['a', 'you'],
      ['b', 'I'],
      ['c', 'we'],
      ['d', 'she'],
    ],
    'd',
    'Trợ động từ "does" đi với chủ ngữ ngôi thứ ba số ít "she".',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u11_ex10_3',
    'Unit 11 — Exercise 10 (3/10): Where ____ they live?',
    [
      ['a', 'do'],
      ['b', 'does'],
      ['c', 'was'],
      ['d', 'are'],
    ],
    'a',
    'Chủ ngữ số nhiều "they" đi với trợ động từ "do".',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u11_ex10_4',
    'Unit 11 — Exercise 10 (4/10): I live ____ 88 Hai Ba Trung Street.',
    [
      ['a', 'in'],
      ['b', 'on'],
      ['c', 'at'],
      ['d', 'from'],
    ],
    'c',
    'Trước địa chỉ có số nhà cụ thể ("88 Hai Ba Trung Street") dùng giới từ "at".',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u11_ex10_5',
    'Unit 11 — Exercise 10 (5/10): He ____ in Oxford Road.',
    [
      ['a', 'live'],
      ['b', 'lives'],
      ['c', 'lived'],
      ['d', 'living'],
    ],
    'b',
    'Chủ ngữ "He" ở thì hiện tại đơn phải thêm "-s": "lives".',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u11_ex10_6',
    'Unit 11 — Exercise 10 (6/10): Hoa lives in a ____ flat.',
    [
      ['a', 'living'],
      ['b', 'garden'],
      ['c', 'small'],
      ['d', 'peace'],
    ],
    'c',
    'Trước danh từ "flat" cần tính từ miêu tả "small" (một căn hộ nhỏ).',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u11_ex10_7',
    'Unit 11 — Exercise 10 (7/10): My grandmother lives ____ a big city.',
    [
      ['a', 'in'],
      ['b', 'on'],
      ['c', 'at'],
      ['d', 'from'],
    ],
    'a',
    'Trước thành phố ("a big city") dùng giới từ "in".',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u11_ex10_8',
    'Unit 11 — Exercise 10 (8/10): What ____ the city like?',
    [
      ['a', 'is'],
      ['b', 'am'],
      ['c', 'are'],
      ['d', 'do'],
    ],
    'a',
    'Cấu trúc hỏi đặc điểm nơi chốn số ít: "What is the city like?"',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u11_ex10_9',
    "Unit 11 — Exercise 10 (9/10): It's a ____ road. There are so many cars and motorbikes.",
    [
      ['a', 'quiet'],
      ['b', 'nice'],
      ['c', 'excellent'],
      ['d', 'busy'],
    ],
    'd',
    'Có rất nhiều ô tô và xe máy nên con đường rất đông đúc, náo nhiệt ("busy").',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u11_ex10_10',
    "Unit 11 — Exercise 10 (10/10): It's a ____ street. No one lives there.",
    [
      ['a', 'quiet'],
      ['b', 'beautiful'],
      ['c', 'excellent'],
      ['d', 'noisy'],
    ],
    'a',
    'Không ai sống ở đó nên con phố rất yên tĩnh ("quiet").',
  ),

  // ======================== LESSON 3: EXERCISES 11–15 ========================
  // Exercise 11: Reorder the words to make complete sentences
  cs2Order(
    S3,
    'ta_cs2_u11_ex11_1',
    'Unit 11 — Exercise 11 (1/5): Reorder the words to make a complete sentence.',
    ['is', 'What', 'street', 'the', 'like', '?'],
    'What is the street like?',
    { translationHint: 'Con phố đó trông như thế nào?' },
  ),
  cs2Order(
    S3,
    'ta_cs2_u11_ex11_2',
    'Unit 11 — Exercise 11 (2/5): Reorder the words to make a complete sentence.',
    ['Hai Ba Trung', 'in', 'Street', 'lives', 'She', '.'],
    'She lives in Hai Ba Trung Street.',
    { translationHint: 'Cô ấy sống ở phố Hai Bà Trưng.' },
  ),
  cs2Order(
    S3,
    'ta_cs2_u11_ex11_3',
    'Unit 11 — Exercise 11 (3/5): Reorder the words to make a complete sentence.',
    ['and', 'a', 'village', 'It', 'is', 'beautiful', 'quiet', '.'],
    'It is a beautiful and quiet village.',
    {
      acceptedSentences: ['It is a quiet and beautiful village.'],
      translationHint: 'Đó là một ngôi làng xinh đẹp và yên tĩnh.',
    },
  ),
  cs2Order(
    S3,
    'ta_cs2_u11_ex11_4',
    'Unit 11 — Exercise 11 (4/5): Reorder the words to make a complete sentence.',
    ['Green', 'at', 'Hotel', 'My', 'are', 'parents', '.'],
    'My parents are at Green Hotel.',
    { translationHint: 'Bố mẹ mình đang ở khách sạn Green.' },
  ),
  cs2Order(
    S3,
    'ta_cs2_u11_ex11_5',
    'Unit 11 — Exercise 11 (5/5): Reorder the words to make a complete sentence.',
    ['big', 'house', 'lives', 'in', 'a', 'beautiful', 'a', 'with', 'garden', 'My', 'aunt', '.'],
    'My aunt lives in a big house with a beautiful garden.',
    {
      acceptedSentences: ['My aunt lives in a beautiful house with a big garden.'],
      translationHint: 'Cô của mình sống trong một ngôi nhà lớn có khu vườn xinh đẹp.',
    },
  ),

  // Exercise 12: Read and number the sentences in the correct order (7-line dialogue)
  cs2Order(
    S3,
    'ta_cs2_u11_ex12',
    'Unit 11 — Exercise 12: Read and order the sentences to make a complete conversation.',
    [
      "What's the street like?",
      'I live in a village in the north of Viet Nam.',
      'Where do you live? Do you live in a big city?',
      'What is the village like?',
      'Yes. I live in Tran Hung Dao Street.',
      'It is quiet and beautiful. People are friendly and the weather is very nice.',
      "It's a busy street. Many people sell and buy things there. How about you?",
    ],
    "Where do you live? Do you live in a big city? Yes. I live in Tran Hung Dao Street. What's the street like? It's a busy street. Many people sell and buy things there. How about you? I live in a village in the north of Viet Nam. What is the village like? It is quiet and beautiful. People are friendly and the weather is very nice.",
    {
      instruction:
        'Bấm lần lượt vào 7 câu hội thoại theo đúng thứ tự hỏi và đáp tự nhiên.',
      hint1: 'Câu mở đầu cuộc trò chuyện là lời hỏi nơi sống: "Where do you live? Do you live in a big city?"',
      hint2: 'Sau mỗi câu hỏi là câu trả lời tương ứng, rồi hỏi ngược lại "How about you?"',
      points: 2,
    },
  ),

  // Exercise 13: Read and decide True (T) or False (F)
  cs2TrueFalse(
    S3,
    'ta_cs2_u11_ex13',
    'Unit 11 — Exercise 13: Read the passage about Ho Chi Minh City and decide whether these statements are True (T) or False (F).',
    U11_EX13_PASSAGE,
    [
      [
        'Ho Chi Minh City is in the north of Viet Nam.',
        false,
        'Sai — bài đọc nói "located in the southern part of Viet Nam" (miền Nam).',
      ],
      [
        "It's crowded and busy.",
        true,
        'Đúng — "so it\'s very crowded and busy."',
      ],
      [
        'There are a lot of places to visit there.',
        true,
        'Đúng — có nhiều điểm du lịch như Ben Thanh Market, Nguyen Hue Walking Street, Grand Theater...',
      ],
      [
        "There aren't many people there.",
        false,
        'Sai — "It is a metropolitan area with millions of people."',
      ],
      [
        'It has almost everything you need.',
        true,
        'Đúng — "Ho Chi Minh can have almost all of the things that we want."',
      ],
    ],
  ),

  // Exercise 14: Read the text and complete the sentences
  cs2Fill(
    S3,
    'ta_cs2_u11_ex14',
    'Unit 11 — Exercise 14: Read the text about Joana and complete the sentences.',
    [
      { label: '1. Her name is ____.', answer: 'Joana' },
      {
        label: '2. She lives in ____.',
        answer: 'New York City',
        accepted: [
          'a small flat',
          'a small flat in New York City',
          'a small flat with her parents in New York City',
        ],
      },
      {
        label: '3. Manhattan Street is ____.',
        answer: 'very busy',
        accepted: ['busy'],
      },
      {
        label: '4. Her aunt lives ____.',
        answer: 'in a big house',
        accepted: ['in a village', 'in a big house in a village'],
      },
      {
        label: '5. The village is ____.',
        answer: 'peaceful',
        accepted: ['peaceful and friendly'],
      },
    ],
    { contextPassage: U11_EX14_PASSAGE },
  ),

  // Exercise 15: Write about the place you live
  cs2Essay(
    S3,
    'ta_cs2_u11_ex15',
    'Unit 11 — Exercise 15: Write about the place you live.',
    {
      contextPassage:
        'You can use the following questions as cues:\n• Where do you live?\n• Who do you live with?\n• What is it like?',
      minWords: 20,
      criteria: [
        {
          id: 'where',
          label: 'Nêu rõ địa chỉ / nơi em sống (live in/at...)',
          keywords: ['live', 'street', 'road', 'city', 'village', 'flat', 'house'],
          minMatches: 2,
          points: 1,
          sampleDetail: 'I live in a small house in Tran Phu Street.',
        },
        {
          id: 'who',
          label: 'Nêu người em sống cùng (with my family/parents...)',
          keywords: ['with', 'family', 'parents', 'mother', 'father', 'brother', 'sister', 'grandparents'],
          minMatches: 2,
          points: 1,
          sampleDetail: 'I live with my parents and my younger sister.',
        },
        {
          id: 'what_like',
          label: 'Miêu tả đặc điểm nơi em sống (big, busy, quiet, peaceful, noisy, beautiful...)',
          keywords: ['big', 'small', 'busy', 'quiet', 'peaceful', 'noisy', 'crowded', 'beautiful', 'friendly', 'nice'],
          minMatches: 2,
          points: 1,
          sampleDetail: 'My street is busy and crowded, but my neighbourhood is very friendly.',
        },
      ],
      modelAnswer:
        'My name is Minh. I live in a big house at 25 Tran Hung Dao Street in Ha Noi. I live with my parents and my little sister. My street is busy and noisy in the morning, but it is quiet and peaceful in the evening. People here are very friendly. I love my home very much.',
      hint1: 'Trả lời lần lượt 3 câu hỏi gợi ý: em sống ở đâu, sống với ai, nơi đó như thế nào.',
      hint2: 'Dùng các mẫu câu: I live in/at..., I live with my..., It is busy / quiet / peaceful / beautiful.',
    },
  ),
];
