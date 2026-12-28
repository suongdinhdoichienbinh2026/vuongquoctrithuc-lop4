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

const TOPIC_ID = 'ta_gs_u19';

const SCOPE_THEORY: Cs2Scope = {
  topicId: TOPIC_ID,
  lessonId: 'ta_cs2_u19_theory',
  examIds: [],
};

const SCOPE_VOCAB_GRAM: Cs2Scope = {
  topicId: TOPIC_ID,
  lessonId: 'ta_cs2_u19_vocab_gram',
  examIds: [],
};

const SCOPE_READ_WRITE: Cs2Scope = {
  topicId: TOPIC_ID,
  lessonId: 'ta_cs2_u19_read_write',
  examIds: [],
};

const U19_VOCAB_TABLE = [
  `Nguồn: ${CS2_SOURCE_LABEL} — Unit 19: The Animal World (I. Vocabulary — Trọn bộ 17 từ vựng)`,
  '1. animal /ˈænɪml/ (n): động vật — There are many animals on Earth.',
  '2. crocodile /ˈkrɒkədaɪl/ (n): cá sấu — Crocodiles have sharp teeth.',
  '3. giraffe /dʒəˈrɑːf/ (n): hươu cao cổ — Giraffes have long necks.',
  '4. hippo /ˈhɪpəʊ/ (n): hà mã — Hippos look strong.',
  '5. lion /ˈlaɪən/ (n): sư tử — Lions roar loudly.',
  '6. peacock /ˈpiːkɒk/ (n): con công — Peacocks dance beautifully.',
  '7. bird /bɜːd/ (n): con chim — Birds sing merrily.',
  '8. dance /dɑːns/ (v): nhảy — Peacocks dance beautifully.',
  '9. roar /rɔː(r)/ (v): gầm — Lions roar loudly.',
  '10. run /rʌn/ (v): chạy — Giraffes run quickly.',
  '11. sing /sɪŋ/ (v): hát — Birds sing merrily.',
  '12. brave /breɪv/ (adj): dũng cảm — Lions look brave.',
  '13. strong /strɒŋ/ (adj): mạnh mẽ — Hippos look strong.',
  '14. beautifully /ˈbjuːtɪfli/ (adv): đẹp — Peacocks dance beautifully.',
  '15. loudly /ˈlaʊdli/ (adv): ầm ĩ, inh ỏi — She screamed loudly.',
  '16. quickly /ˈkwɪkli/ (adv): nhanh — Giraffes run quickly.',
  '17. merrily /ˈmerəli/ (adv): vui vẻ — Birds sing merrily.',
].join('\n');

const U19_GRAMMAR_BOX = [
  `Nguồn: ${CS2_SOURCE_LABEL} — Unit 19: The Animal World (II. Grammar & III. Phonics)`,
  '1. Hỏi và trả lời những con vật này là gì:',
  '   • Câu hỏi: What are these animals?',
  "   • Câu trả lời: They're + tên loài vật số nhiều. (VD: What are these animals? — They're giraffes.)",
  '2. Hỏi và trả lời lý do tại sao bạn thích loài vật nào đó:',
  '   • Câu hỏi: Why do you like + tên loài vật số nhiều?',
  '   • Câu trả lời: Because they + lý do. (VD: Why do you like birds? — Because they sing merrily.)',
  '3. Ngữ âm / Trọng âm (III. Phonics — nhấn trọng âm vào âm tiết thứ nhất):',
  "   • /ˈloudly/   • /ˈquickly/   • /ˈbeautifully/   • /ˈmerrily/",
].join('\n');

const U19_EX11_PASSAGE = [
  'My name is Lisa. Last weekend, my father wanted to take us somewhere. So we decided to go to the zoo. My mother made some sandwiches and packed some fruit. It was warm and sunny. After an hour\'s drive, we reached the zoo. The place was crowded. My father bought three tickets and we all walked into the zoo. Inside, we boarded a small train that took us around the park. I was so excited that I kept jumping on my seat. As the train moved slowly around the park, we saw a lion, peacocks, hippos, deer, giraffes, and crocodiles. I love peacocks because they can dance beautifully. However, my father and my brother like lions because they look strong and they can roar loudly.',
].join('\n');

const U19_EX13_PASSAGE = [
  'Last weekend, I and my friends (1)________ to the zoo. First, I saw monkeys. It (2)________ so much fun to watch them because they jump up and (3)________ quickly. Next, we went to see lions. I love (4)________ because they roar loudly. Finally, I saw (5)________. They are very cute and have long necks. I had a really fun time at the zoo.',
].join('\n');

export const U19_CS2_VOCAB_WORDS = [
  'animal',
  'crocodile',
  'giraffe',
  'hippo',
  'lion',
  'peacock',
  'bird',
  'dance',
  'roar',
  'run',
  'sing',
  'brave',
  'strong',
  'beautifully',
  'loudly',
  'quickly',
  'merrily',
];

export const TIENG_ANH_CS2_UNIT19: Cs2QuestionList = [
  // =========================================================================
  // LESSON 1: THEORY, VOCABULARY, GRAMMAR & PHONICS (Ex 1 – Ex 2 + Theory)
  // =========================================================================
  cs2Match(
    SCOPE_THEORY,
    'ta_cs2_u19_voc_1',
    '[Unit 19 — Vocabulary] Nối các danh từ chỉ động vật (animal, crocodile, giraffe, hippo, lion, peacock, bird) với nghĩa tiếng Việt và phiên âm tương ứng.',
    [
      { leftText: 'animal /ˈænɪml/ (n)', rightText: 'động vật' },
      { leftText: 'crocodile /ˈkrɒkədaɪl/ (n)', rightText: 'cá sấu' },
      { leftText: 'giraffe /dʒəˈrɑːf/ (n)', rightText: 'hươu cao cổ' },
      { leftText: 'hippo /ˈhɪpəʊ/ (n)', rightText: 'hà mã' },
      { leftText: 'lion /ˈlaɪən/ (n)', rightText: 'sư tử' },
      { leftText: 'peacock /ˈpiːkɒk/ (n)', rightText: 'con công' },
      { leftText: 'bird /bɜːd/ (n)', rightText: 'con chim' },
    ],
    {
      contextPassage: U19_VOCAB_TABLE,
      leftColumnTitle: 'Từ vựng (Nouns)',
      rightColumnTitle: 'Nghĩa tiếng Việt',
    },
  ),

  cs2Match(
    SCOPE_THEORY,
    'ta_cs2_u19_voc_2',
    '[Unit 19 — Vocabulary] Nối các động từ và tính từ (dance, roar, run, sing, brave, strong) với nghĩa tiếng Việt đúng.',
    [
      { leftText: 'dance /dɑːns/ (v)', rightText: 'nhảy' },
      { leftText: 'roar /rɔː(r)/ (v)', rightText: 'gầm' },
      { leftText: 'run /rʌn/ (v)', rightText: 'chạy' },
      { leftText: 'sing /sɪŋ/ (v)', rightText: 'hát' },
      { leftText: 'brave /breɪv/ (adj)', rightText: 'dũng cảm' },
      { leftText: 'strong /strɒŋ/ (adj)', rightText: 'mạnh mẽ' },
    ],
    {
      contextPassage: U19_VOCAB_TABLE,
      leftColumnTitle: 'Động từ & Tính từ',
      rightColumnTitle: 'Nghĩa tiếng Việt',
    },
  ),

  cs2Match(
    SCOPE_THEORY,
    'ta_cs2_u19_voc_3',
    '[Unit 19 — Vocabulary] Nối các trạng từ chỉ cách thức (beautifully, loudly, quickly, merrily) với nghĩa tiếng Việt và ví dụ tương ứng.',
    [
      { leftText: 'beautifully /ˈbjuːtɪfli/ (adv)', rightText: 'đẹp (Peacocks dance beautifully.)' },
      { leftText: 'loudly /ˈlaʊdli/ (adv)', rightText: 'ầm ĩ, inh ỏi (Lions roar loudly.)' },
      { leftText: 'quickly /ˈkwɪkli/ (adv)', rightText: 'nhanh (Giraffes run quickly.)' },
      { leftText: 'merrily /ˈmerəli/ (adv)', rightText: 'vui vẻ (Birds sing merrily.)' },
    ],
    {
      contextPassage: U19_VOCAB_TABLE,
      leftColumnTitle: 'Trạng từ (Adverbs)',
      rightColumnTitle: 'Nghĩa & Ví dụ',
    },
  ),

  cs2Mc(
    SCOPE_THEORY,
    'ta_cs2_u19_gram_1',
    '[Unit 19 — Grammar] Hoàn thành mẫu câu hỏi và trả lời về loài vật:\nA: "What ____ these animals?"\nB: "____ giraffes."',
    [
      ['a', "is / It's"],
      ['b', "are / They're"],
      ['c', "are / It's"],
      ['d', "do / They're"],
    ],
    'b',
    'Mẫu câu hỏi các loài vật số nhiều: "What are these animals? — They\'re + tên loài vật số nhiều."',
    { contextPassage: U19_GRAMMAR_BOX },
  ),

  cs2Mc(
    SCOPE_THEORY,
    'ta_cs2_u19_gram_2',
    '[Unit 19 — Grammar] Hoàn thành mẫu câu hỏi và trả lời lý do thích một loài vật:\nA: "____ do you like birds?"\nB: "____ they sing merrily."',
    [
      ['a', 'What / Because'],
      ['b', 'Where / And'],
      ['c', 'Why / Because'],
      ['d', 'How / Because'],
    ],
    'c',
    'Mẫu câu hỏi lý do: "Why do you like + animals? — Because they + reason."',
    { contextPassage: U19_GRAMMAR_BOX },
  ),

  // Exercise 1: Look at the photo and complete the word with missing letters.
  cs2LetterBlank(
    SCOPE_THEORY,
    'ta_cs2_u19_ex1_1',
    '[Unit 19 — Exercise 1.1] Look at the photo and complete the word with missing letters.',
    '_ _ _ _ l y',
    'loudly',
    {
      imageUrl: gsImg('u19_lion'),
      imageCaption: 'Lions roar loudly.',
      contextPassage: U19_GRAMMAR_BOX,
      hint1: 'Sư tử gầm rất to, ầm ĩ.',
    },
  ),
  cs2LetterBlank(
    SCOPE_THEORY,
    'ta_cs2_u19_ex1_2',
    '[Unit 19 — Exercise 1.2] Look at the photo and complete the word with missing letters.',
    '_ _ _ _ _ l y',
    'quickly',
    {
      imageUrl: cs2Img('u19_deer_running'),
      imageCaption: 'Running very fast!',
      contextPassage: U19_GRAMMAR_BOX,
      hint1: 'Trạng từ chỉ tốc độ chạy rất nhanh.',
    },
  ),
  cs2LetterBlank(
    SCOPE_THEORY,
    'ta_cs2_u19_ex1_3',
    '[Unit 19 — Exercise 1.3] Look at the photo and complete the word with missing letters.',
    '_ _ _ _ t i f u l l y',
    'beautifully',
    {
      imageUrl: gsImg('u19_peacock'),
      imageCaption: 'Peacocks dance beautifully.',
      contextPassage: U19_GRAMMAR_BOX,
      hint1: 'Con công múa rất đẹp.',
    },
  ),
  cs2LetterBlank(
    SCOPE_THEORY,
    'ta_cs2_u19_ex1_4',
    '[Unit 19 — Exercise 1.4] Look at the photo and complete the word with missing letters.',
    '_ _ _ r i l y',
    'merrily',
    {
      imageUrl: gsImg('u19_bird'),
      imageCaption: 'Birds sing merrily.',
      contextPassage: U19_GRAMMAR_BOX,
      hint1: 'Chim hót rất vui vẻ.',
    },
  ),

  // Exercise 2: Circle the part which has stronger sound than the others.
  cs2Mc(
    SCOPE_THEORY,
    'ta_cs2_u19_ex2_1',
    '[Unit 19 — Exercise 2.1] Chọn âm tiết nhận trọng âm (stronger sound) trong từ: LOUDLY',
    [
      ['a', 'LOUD (ˈloudly)'],
      ['b', 'LY (loudˈly)'],
    ],
    'a',
    'Từ "loudly" /ˈlaʊdli/ có trọng âm rơi vào âm tiết thứ nhất (LOUD).',
    { contextPassage: U19_GRAMMAR_BOX },
  ),
  cs2Mc(
    SCOPE_THEORY,
    'ta_cs2_u19_ex2_2',
    '[Unit 19 — Exercise 2.2] Chọn âm tiết nhận trọng âm (stronger sound) trong từ: QUICKLY',
    [
      ['a', 'QUICK (ˈquickly)'],
      ['b', 'LY (quickˈly)'],
    ],
    'a',
    'Từ "quickly" /ˈkwɪkli/ có trọng âm rơi vào âm tiết thứ nhất (QUICK).',
    { contextPassage: U19_GRAMMAR_BOX },
  ),
  cs2Mc(
    SCOPE_THEORY,
    'ta_cs2_u19_ex2_3',
    '[Unit 19 — Exercise 2.3] Chọn âm tiết nhận trọng âm (stronger sound) trong từ: BEAUTIFULLY',
    [
      ['a', 'BEAU (ˈbeautifully)'],
      ['b', 'TI (beauˈtifully)'],
      ['c', 'FUL (beautiˈfully)'],
      ['d', 'LY (beautifulˈly)'],
    ],
    'a',
    'Từ "beautifully" /ˈbjuːtɪfli/ có trọng âm rơi vào âm tiết thứ nhất (BEAU).',
    { contextPassage: U19_GRAMMAR_BOX },
  ),
  cs2Mc(
    SCOPE_THEORY,
    'ta_cs2_u19_ex2_4',
    '[Unit 19 — Exercise 2.4] Chọn âm tiết nhận trọng âm (stronger sound) trong từ: MERRILY',
    [
      ['a', 'MER (ˈmerrily)'],
      ['b', 'RI (merˈrily)'],
      ['c', 'LY (merriˈly)'],
    ],
    'a',
    'Từ "merrily" /ˈmerəli/ có trọng âm rơi vào âm tiết thứ nhất (MER).',
    { contextPassage: U19_GRAMMAR_BOX },
  ),

  // =========================================================================
  // LESSON 2: VOCABULARY & GRAMMAR PRACTICE (Ex 3 – Ex 10)
  // =========================================================================
  // Exercise 3A: Unscramble the letters to make animal words
  cs2Fill(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u19_ex3a',
    '[Unit 19 — Exercise 3A] Reorder the letters to make correct animal words (Sắp xếp các chữ cái thành tên loài vật đúng).',
    [
      { label: '1. f / f / e / g / i / r / a', answer: 'giraffe' },
      { label: '2. p / p / o / h / i', answer: 'hippo' },
      { label: '3. i / o / n / l', answer: 'lion' },
      { label: '4. c / o / d / i / l / e / c / r / o', answer: 'crocodile' },
      { label: '5. c / o / c / k / p / a / e', answer: 'peacock' },
      { label: '6. r / i / d / b', answer: 'bird' },
    ],
    {
      difficulty: 'co_ban',
      hint1: 'Các từ cần tìm đều là tên các loài vật trong bảng từ vựng Unit 19.',
    },
  ),

  // Exercise 3B: Match the animal words with the correct pictures
  cs2Match(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u19_ex3b',
    '[Unit 19 — Exercise 3B] Look and match each animal picture with its correct word (Nối hình ảnh loài vật với từ tiếng Anh đúng).',
    [
      { leftText: 'Hình 1', leftImageUrl: gsImg('u19_giraffe'), rightText: 'giraffe' },
      { leftText: 'Hình 2', leftImageUrl: gsImg('u19_hippo'), rightText: 'hippo' },
      { leftText: 'Hình 3', leftImageUrl: gsImg('u19_lion'), rightText: 'lion' },
      { leftText: 'Hình 4', leftImageUrl: gsImg('r4_crocodile'), rightText: 'crocodile' },
      { leftText: 'Hình 5', leftImageUrl: gsImg('u19_peacock'), rightText: 'peacock' },
      { leftText: 'Hình 6', leftImageUrl: gsImg('u19_bird'), rightText: 'bird' },
    ],
    {
      leftColumnTitle: 'Hình ảnh loài vật',
      rightColumnTitle: 'Từ tiếng Anh',
    },
  ),

  // Exercise 4: Circle the odd one out (5 MCQs)
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u19_ex4_1',
    '[Unit 19 — Exercise 4.1] Circle the odd one out (Chọn từ khác loại).',
    [
      ['a', 'giraffe'],
      ['b', 'lion'],
      ['c', 'animal'],
      ['d', 'peacock'],
    ],
    'c',
    '"animal" (động vật) là danh từ chỉ chung, còn giraffe, lion, peacock là tên loài vật cụ thể.',
  ),
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u19_ex4_2',
    '[Unit 19 — Exercise 4.2] Circle the odd one out (Chọn từ khác loại).',
    [
      ['a', 'dog'],
      ['b', 'cat'],
      ['c', 'fish'],
      ['d', 'crocodile'],
    ],
    'd',
    '"crocodile" (cá sấu) là động vật hoang dã, còn dog, cat, fish là thú nuôi trong nhà.',
  ),
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u19_ex4_3',
    '[Unit 19 — Exercise 4.3] Circle the odd one out (Chọn từ khác loại).',
    [
      ['a', 'strong'],
      ['b', 'run'],
      ['c', 'roar'],
      ['d', 'sing'],
    ],
    'a',
    '"strong" (mạnh mẽ) là tính từ, còn run, roar, sing là các động từ.',
  ),
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u19_ex4_4',
    '[Unit 19 — Exercise 4.4] Circle the odd one out (Chọn từ khác loại).',
    [
      ['a', 'beautifully'],
      ['b', 'quickly'],
      ['c', 'loud'],
      ['d', 'merrily'],
    ],
    'c',
    '"loud" là tính từ, còn beautifully, quickly, merrily là các trạng từ chỉ cách thức.',
  ),
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u19_ex4_5',
    '[Unit 19 — Exercise 4.5] Circle the odd one out (Chọn từ khác loại).',
    [
      ['a', 'brave'],
      ['b', 'strong'],
      ['c', 'quick'],
      ['d', 'loudly'],
    ],
    'd',
    '"loudly" là trạng từ, còn brave, strong, quick là các tính từ.',
  ),

  // Exercise 5: Look at the pictures and fill in the blanks (5 items with pictures)
  cs2Fill(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u19_ex5_1',
    '[Unit 19 — Exercise 5.1] Look at the picture and fill in the blank:\n____________ dance beautifully.',
    [{ label: 'Điền từ còn thiếu:', answer: 'Peacocks' }],
    {
      imageUrl: gsImg('u19_peacock'),
      imageCaption: 'Picture 1',
      difficulty: 'co_ban',
      hint1: 'Quan sát loài chim có bộ đuôi sặc sỡ biết múa đẹp (dùng số nhiều vì động từ "dance" không chia s).',
    },
  ),
  cs2Fill(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u19_ex5_2',
    '[Unit 19 — Exercise 5.2] Look at the picture and fill in the blank:\n____________ run quickly.',
    [{ label: 'Điền từ còn thiếu:', answer: 'Giraffes', accepted: ['Deer'] }],
    {
      imageUrl: gsImg('u19_giraffe'),
      imageCaption: 'Picture 2',
      difficulty: 'co_ban',
      hint1: 'Loài động vật cao lớn chạy rất nhanh (dùng số nhiều: Giraffes).',
    },
  ),
  cs2Fill(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u19_ex5_3',
    '[Unit 19 — Exercise 5.3] Look at the picture and fill in the blank:\nLions ____________.',
    [{ label: 'Điền cụm động từ + trạng từ:', answer: 'roar loudly' }],
    {
      imageUrl: gsImg('u19_lion'),
      imageCaption: 'Picture 3',
      difficulty: 'co_ban',
      hint1: 'Sư tử gầm thật to (roar + loudly).',
    },
  ),
  cs2Fill(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u19_ex5_4',
    '[Unit 19 — Exercise 5.4] Look at the picture and fill in the blank:\nBirds ____________.',
    [{ label: 'Điền cụm động từ + trạng từ:', answer: 'sing merrily' }],
    {
      imageUrl: gsImg('u19_bird'),
      imageCaption: 'Picture 4',
      difficulty: 'co_ban',
      hint1: 'Chim hót vui vẻ (sing + merrily).',
    },
  ),
  cs2Fill(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u19_ex5_5',
    '[Unit 19 — Exercise 5.5] Look at the picture and fill in the blank:\n____________ swim in the lake.',
    [{ label: 'Điền từ còn thiếu:', answer: 'Hippos' }],
    {
      imageUrl: gsImg('u19_hippo'),
      imageCaption: 'Picture 5',
      difficulty: 'co_ban',
      hint1: 'Loài hà mã bơi trong hồ (dùng số nhiều: Hippos).',
    },
  ),

  // Exercise 6: Read and write the names of the animals (5 clues)
  cs2Fill(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u19_ex6',
    '[Unit 19 — Exercise 6] Read the clues and write the names of the animals (Đọc gợi ý và viết tên loài vật).',
    [
      { label: '1. This animal has a long neck and legs.', answer: 'giraffe', accepted: ['a giraffe'] },
      { label: '2. This animal has short legs and looks strong.', answer: 'hippo', accepted: ['a hippo'] },
      { label: '3. This animal roars loudly.', answer: 'lion', accepted: ['a lion'] },
      { label: '4. This animal has big tails and dances beautifully.', answer: 'peacock', accepted: ['a peacock'] },
      { label: '5. This animal is small and sings merrily.', answer: 'bird', accepted: ['a bird'] },
    ],
    {
      difficulty: 'co_ban',
      hint1: 'Chú ý các đặc điểm nổi bật: long neck (cổ dài), short legs/strong (chân ngắn/mạnh mẽ), roars loudly (gầm to), dances beautifully (múa đẹp), sings merrily (hót vui vẻ).',
    },
  ),

  // Exercise 7: Match each question with a suitable answer (5 pairs)
  cs2Match(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u19_ex7',
    '[Unit 19 — Exercise 7] Match each question with a suitable answer (Nối câu hỏi với câu trả lời phù hợp).',
    [
      { leftText: '1. What are these animals?', rightText: "They're crocodiles." },
      { leftText: '2. Why do you like lions?', rightText: 'Because they roar loudly.' },
      { leftText: '3. What is this animal?', rightText: 'This is a hippo.' },
      { leftText: '4. Why do you like peacocks?', rightText: 'Because they dance beautifully.' },
      { leftText: '5. Why do you like giraffes?', rightText: 'Because they run quickly.' },
    ],
    {
      leftColumnTitle: 'Questions',
      rightColumnTitle: 'Answers',
    },
  ),

  // Exercise 8: Read and circle the correct answers (10 MCQs)
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u19_ex8_1',
    '[Unit 19 — Exercise 8.1] What are ________ animals?',
    [
      ['a', 'this'],
      ['b', 'that'],
      ['c', 'a'],
      ['d', 'these'],
    ],
    'd',
    '"animals" là danh từ số nhiều và đi với "are" nên chọn "these".',
  ),
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u19_ex8_2',
    '[Unit 19 — Exercise 8.2] Why do you like ________?',
    [
      ['a', 'peacock'],
      ['b', 'peacocks'],
      ['c', 'a peacock'],
      ['d', 'an peacock'],
    ],
    'b',
    'Khi nói thích chung một loài vật ta dùng danh từ số nhiều: "Why do you like peacocks?".',
  ),
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u19_ex8_3',
    '[Unit 19 — Exercise 8.3] ________ they dance beautifully.',
    [
      ['a', 'Because'],
      ['b', 'Why'],
      ['c', 'What'],
      ['d', 'Where'],
    ],
    'a',
    'Trả lời cho câu hỏi lý do (Why...) ta dùng "Because" (Bởi vì).',
  ),
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u19_ex8_4',
    '[Unit 19 — Exercise 8.4] What are those animals? — They ________ lions.',
    [
      ['a', 'is'],
      ['b', 'am'],
      ['c', 'are'],
      ['d', 'be'],
    ],
    'c',
    'Chủ ngữ số nhiều "They" đi với động từ to be "are".',
  ),
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u19_ex8_5',
    '[Unit 19 — Exercise 8.5] What are these animals? — They are ________.',
    [
      ['a', 'crocodiles'],
      ['b', 'a crocodile'],
      ['c', 'crocodile'],
      ['d', 'the crocodile'],
    ],
    'a',
    '"They are..." đi với danh từ số nhiều: "crocodiles".',
  ),
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u19_ex8_6',
    '[Unit 19 — Exercise 8.6] Why do you like birds? — Because they ________.',
    [
      ['a', 'roar loudly'],
      ['b', 'run quickly'],
      ['c', 'sing merrily'],
      ['d', 'dance beautifully'],
    ],
    'c',
    'Loài chim (birds) hót vui vẻ: "sing merrily".',
  ),
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u19_ex8_7',
    '[Unit 19 — Exercise 8.7] ________ giraffes run quickly?',
    [
      ['a', 'Do'],
      ['b', 'Does'],
      ['c', 'Are'],
      ['d', 'Is'],
    ],
    'a',
    'Động từ thường "run" với chủ ngữ số nhiều "giraffes" dùng trợ động từ "Do".',
  ),
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u19_ex8_8',
    '[Unit 19 — Exercise 8.8] These lions are roaring ________.',
    [
      ['a', 'loud'],
      ['b', 'loudly'],
      ['c', 'merrily'],
      ['d', 'beautifully'],
    ],
    'b',
    'Bổ nghĩa cho động từ "roaring" dùng trạng từ "loudly" (ầm ĩ, to).',
  ),
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u19_ex8_9',
    '[Unit 19 — Exercise 8.9] The hippos look ________.',
    [
      ['a', 'loudly'],
      ['b', 'quickly'],
      ['c', 'strong'],
      ['d', 'merrily'],
    ],
    'c',
    'Sau động từ chỉ giác quan "look" dùng tính từ: "look strong" (trông mạnh mẽ).',
  ),
  cs2Mc(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u19_ex8_10',
    '[Unit 19 — Exercise 8.10] This lion ________ brave.',
    [
      ['a', 'look'],
      ['b', 'looking'],
      ['c', 'to look'],
      ['d', 'looks'],
    ],
    'd',
    'Chủ ngữ số ít "This lion" ở thì hiện tại đơn nên động từ thêm -s: "looks".',
  ),

  // Exercise 9: Find mistakes and correct them (5 items)
  cs2Fill(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u19_ex9',
    '[Unit 19 — Exercise 9] Find the mistake in each sentence and rewrite the correct sentence (Tìm lỗi sai và viết lại câu đúng).\nVí dụ: Today is on Monday. → Today is Monday.',
    [
      {
        label: '1. These animals are lion.',
        answer: 'These animals are lions.',
        accepted: ['lions'],
      },
      {
        label: '2. Giraffes has long necks and legs.',
        answer: 'Giraffes have long necks and legs.',
        accepted: ['have'],
      },
      {
        label: '3. Peacocks dances beautifully.',
        answer: 'Peacocks dance beautifully.',
        accepted: ['dance'],
      },
      {
        label: '4. Birds sings merrily.',
        answer: 'Birds sing merrily.',
        accepted: ['sing'],
      },
      {
        label: '5. Why does you like peacocks?',
        answer: 'Why do you like peacocks?',
        accepted: ['do'],
      },
    ],
    {
      difficulty: 'van_dung',
      hint1: 'Kiểm tra sự hòa hợp giữa chủ ngữ số nhiều (These animals, Giraffes, Peacocks, Birds, you) và danh từ/động từ đi kèm.',
    },
  ),

  // Exercise 10: Reorder the words to make complete sentences (5 items)
  cs2Order(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u19_ex10_1',
    '[Unit 19 — Exercise 10.1] Reorder the words to make a complete sentence.',
    ['animals', 'What', 'those', 'are', '?'],
    'What are those animals?',
    { translationHint: 'Những con vật kia là gì?' },
  ),
  cs2Order(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u19_ex10_2',
    '[Unit 19 — Exercise 10.2] Reorder the words to make a complete sentence.',
    ['quickly', 'Those', 'running', 'animals', 'are', '.'],
    'Those animals are running quickly.',
    { translationHint: 'Những con vật kia đang chạy rất nhanh.' },
  ),
  cs2Order(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u19_ex10_3',
    '[Unit 19 — Exercise 10.3] Reorder the words to make a complete sentence.',
    ['are', 'These', 'roaring', 'lions', 'loudly', '.'],
    'These lions are roaring loudly.',
    { translationHint: 'Những con sư tử này đang gầm rất to.' },
  ),
  cs2Order(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u19_ex10_4',
    '[Unit 19 — Exercise 10.4] Reorder the words to make a complete sentence.',
    ['because', 'Rose', 'beautifully', 'loves', 'they', 'peacocks', 'dance', '.'],
    'Rose loves peacocks because they dance beautifully.',
    { translationHint: 'Rose thích công vì chúng múa rất đẹp.' },
  ),
  cs2Order(
    SCOPE_VOCAB_GRAM,
    'ta_cs2_u19_ex10_5',
    '[Unit 19 — Exercise 10.5] Reorder the words to make a complete sentence.',
    ['animals', 'your', 'What', 'like', 'brother', 'does', 'to', 'see', '?'],
    'What animals does your brother like to see?',
    { translationHint: 'Anh/em trai của bạn thích xem những loài vật nào?' },
  ),

  // =========================================================================
  // LESSON 3: READING & WRITING PRACTICE (Ex 11 – Ex 15)
  // =========================================================================
  // Exercise 11: Read and tick True or False (5 statements)
  cs2TrueFalse(
    SCOPE_READ_WRITE,
    'ta_cs2_u19_ex11',
    '[Unit 19 — Exercise 11] Read the passage about Lisa\'s trip to the zoo and choose True or False.',
    U19_EX11_PASSAGE,
    [
      [
        'The weather was cold and sunny.',
        false,
        'Bài đọc viết: "It was warm and sunny." (ấm áp và có nắng, không phải lạnh).',
      ],
      [
        'It took them one hour to get there.',
        true,
        'Bài đọc viết: "After an hour\'s drive, we reached the zoo."',
      ],
      [
        'They saw a lot of animals at the zoo.',
        true,
        'Bài đọc liệt kê rất nhiều loài vật: lion, peacocks, hippos, deer, giraffes, crocodiles.',
      ],
      [
        'Lisa loves peacocks.',
        true,
        'Bài đọc viết: "I love peacocks because they can dance beautifully."',
      ],
      [
        "Her father doesn't like lions.",
        false,
        'Bài đọc viết: "my father and my brother like lions because they look strong and they can roar loudly."',
      ],
    ],
    {
      imageUrl: gsImg('u19_zoo_gate'),
      imageCaption: 'At the zoo',
    },
  ),

  // Exercise 12: Read Exercise 11 again and answer the questions (SELF-CONTAINED!)
  cs2Fill(
    SCOPE_READ_WRITE,
    'ta_cs2_u19_ex12',
    '[Unit 19 — Exercise 12] Read the passage above and answer the questions (Đọc lại bài đọc về chuyến đi sở thú của Lisa và trả lời câu hỏi).',
    [
      {
        label: '1. Who went to the zoo last weekend?',
        answer: 'Lisa, her father and her brother went to the zoo last weekend.',
        accepted: [
          'Lisa, her father and her brother.',
          'Lisa, her father, and her brother went to the zoo last weekend.',
          "Lisa's family went to the zoo last weekend.",
          'Lisa, her parents and her brother went to the zoo last weekend.',
        ],
      },
      {
        label: '2. What animals does Lisa like?',
        answer: 'She likes peacocks.',
        accepted: ['Lisa likes peacocks.', 'Peacocks.'],
      },
      {
        label: '3. Why does she like them?',
        answer: 'Because they can dance beautifully.',
        accepted: ['Because they dance beautifully.'],
      },
      {
        label: '4. What animals do her father and her brother like?',
        answer: 'They like lions.',
        accepted: ['Her father and her brother like lions.', 'Lions.'],
      },
      {
        label: '5. Why do they like them?',
        answer: 'Because they look strong and they can roar loudly.',
        accepted: [
          'Because they look strong and roar loudly.',
          'Because they look strong and can roar loudly.',
        ],
      },
    ],
    {
      contextPassage: U19_EX11_PASSAGE,
      difficulty: 'van_dung',
      hint1: 'Tìm trực tiếp câu chứa từ khóa (zoo, Lisa, peacocks, father and brother, lions) trong đoạn văn phía trên.',
    },
  ),

  // Exercise 13: Read and fill in the blanks (5 blanks)
  cs2Fill(
    SCOPE_READ_WRITE,
    'ta_cs2_u19_ex13',
    '[Unit 19 — Exercise 13] Read the passage and fill in the 5 blanks with suitable words.',
    [
      { label: 'Chỗ trống (1)', answer: 'went' },
      { label: 'Chỗ trống (2)', answer: 'was' },
      { label: 'Chỗ trống (3)', answer: 'down' },
      { label: 'Chỗ trống (4)', answer: 'them', accepted: ['lions'] },
      { label: 'Chỗ trống (5)', answer: 'giraffes' },
    ],
    {
      contextPassage: U19_EX13_PASSAGE,
      difficulty: 'van_dung',
      hint1: '(1) quá khứ của go; (2) quá khứ của is; (3) cụm "jump up and ___"; (4) đại từ thay cho lions; (5) loài vật có cổ dài (have long necks).',
    },
  ),

  // Exercise 14: Make questions and answers using the given words (3 items)
  cs2Fill(
    SCOPE_READ_WRITE,
    'ta_cs2_u19_ex14',
    '[Unit 19 — Exercise 14] Make questions and answers using the given words.\nVí dụ: mother / lions / roar loudly\n→ Why does your mother like lions? — Because they can roar loudly.',
    [
      {
        label: '1a. Câu hỏi (Ben / giraffes / run quickly):',
        answer: 'Why does Ben like giraffes?',
      },
      {
        label: '1b. Câu trả lời (Ben / giraffes / run quickly):',
        answer: 'Because they can run quickly.',
        accepted: ['Because they run quickly.'],
      },
      {
        label: '2a. Câu hỏi (Minh / peacocks / dance beautifully):',
        answer: 'Why does Minh like peacocks?',
      },
      {
        label: '2b. Câu trả lời (Minh / peacocks / dance beautifully):',
        answer: 'Because they can dance beautifully.',
        accepted: ['Because they dance beautifully.'],
      },
      {
        label: '3a. Câu hỏi (your brother / birds / sing merrily):',
        answer: 'Why does your brother like birds?',
      },
      {
        label: '3b. Câu trả lời (your brother / birds / sing merrily):',
        answer: 'Because they can sing merrily.',
        accepted: ['Because they sing merrily.'],
      },
    ],
    {
      difficulty: 'van_dung',
      hint1: 'Cấu trúc: Why does + S (ngôi thứ 3 số ít) + like + animals? — Because they (can) + verb + adverb.',
    },
  ),

  // Exercise 15: Write about your favourite zoo animals
  cs2Essay(
    SCOPE_READ_WRITE,
    'ta_cs2_u19_ex15',
    '[Unit 19 — Exercise 15] Write about your favourite zoo animals (Viết đoạn văn ngắn tiếng Anh giới thiệu loài vật em yêu thích ở sở thú).',
    {
      contextPassage: [
        'Gợi ý viết bài (You may use the following cues):',
        '• When do you go to the zoo and who do you go with?',
        '• What animals can you see at the zoo?',
        '• What are your favourite animals?',
        '• Why do you like them? (dance beautifully / roar loudly / run quickly / sing merrily / look strong and brave)',
      ].join('\n'),
      imageUrl: gsImg('u19_zoo_gate'),
      imageCaption: 'My favourite zoo animals',
      minWords: 25,
      criteria: [
        {
          id: 'c1',
          label: 'Giới thiệu được chuyến đi sở thú và các loài vật nhìn thấy',
          points: 1,
          keywords: ['zoo', 'animals', 'lion', 'hippo', 'crocodile', 'giraffe', 'peacock', 'elephant', 'monkey', 'tiger', 'bird'],
        },
        {
          id: 'c2',
          label: 'Nêu rõ loài vật em yêu thích nhất',
          points: 1,
          keywords: ['favourite', 'favorite', 'like', 'love', 'peacocks', 'lions', 'giraffes', 'hippos', 'elephants', 'birds'],
        },
        {
          id: 'c3',
          label: 'Giải thích lý do bằng "Because they..." đúng ngữ pháp và dùng trạng từ/tính từ Unit 19',
          points: 1,
          keywords: ['because', 'beautifully', 'loudly', 'quickly', 'merrily', 'colourful', 'colorful', 'strong', 'cute', 'fast', 'dance', 'roar', 'sing', 'run'],
        },
      ],
      modelAnswer:
        'Last weekend, I went to the zoo with my family. We saw many animals there such as lions, hippos, crocodiles, giraffes, and peacocks. My favourite animals are peacocks because they are colourful and they dance beautifully. I also like birds because they are small and sing merrily. I had a wonderful time at the zoo.',
      hint1: 'Bắt đầu bằng việc em đi sở thú cùng ai và nhìn thấy những con vật nào.',
      hint2: 'Dùng cấu trúc "My favourite animals are... because they..." kèm các cụm dance beautifully, run quickly, sing merrily, roar loudly.',
    },
  ),
];
