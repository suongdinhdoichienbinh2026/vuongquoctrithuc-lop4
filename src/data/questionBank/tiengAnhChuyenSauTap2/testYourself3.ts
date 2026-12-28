import {
  CS2_SOURCE_LABEL,
  Cs2QuestionList,
  Cs2Scope,
  cs2Fill,
  cs2Match,
  cs2Mc,
  cs2Order,
} from './helpers';

const TY3_SCOPE: Cs2Scope = {
  topicId: 'ta_gs_r3',
  lessonId: 'ta_cs2_r3_ty3',
  examIds: ['ta_cs2_exam_ty3'],
};

const TY3_READING_PASSAGE = [
  `Nguồn: ${CS2_SOURCE_LABEL} — Test Yourself III (Tổng ôn Unit 11–15)`,
  'My name is Jim. My hobby is playing sports. I play soccer and badminton with my father in my free time. I like reading books because I think it is so interesting but I usually read it in the evening. At the weekend, I often go to the gym to do exercise or go to the zoo with my parents. My best friend loves listening to music and dancing in his free time. He doesn’t like reading books because he thinks it is boring. We sometimes play chess together after school.',
].join('\n');

export const TIENG_ANH_CS2_TEST_YOURSELF_3: Cs2QuestionList = [
  // =========================================================================
  // PART I: Circle the word that has an underlined part different from others (5)
  // =========================================================================
  cs2Mc(
    TY3_SCOPE,
    'ta_cs2_ty3_p1_1',
    'Test Yourself III · Part I (1/5): Circle the word that has an underlined part pronounced differently from the others.',
    [
      ['a', 'b<u>i</u>g'],
      ['b', 'sw<u>i</u>m'],
      ['c', 'h<u>i</u>de'],
      ['d', 'h<u>i</u>m'],
    ],
    'c',
    '"hide" phát âm phần gạch chân là /aɪ/, còn big, swim, him đều là /ɪ/.',
  ),
  cs2Mc(
    TY3_SCOPE,
    'ta_cs2_ty3_p1_2',
    'Test Yourself III · Part I (2/5): Circle the word that has an underlined part pronounced differently from the others.',
    [
      ['a', 'f<u>ar</u>mer'],
      ['b', '<u>Ar</u>ab'],
      ['c', 'g<u>ar</u>dener'],
      ['d', 'f<u>ar</u>m'],
    ],
    'b',
    '"Arab" phát âm là /ˈærəb/, còn farmer, gardener, farm đều phát âm /ɑː/.',
  ),
  cs2Mc(
    TY3_SCOPE,
    'ta_cs2_ty3_p1_3',
    'Test Yourself III · Part I (3/5): Circle the word that has an underlined part pronounced differently from the others.',
    [
      ['a', '<u>r</u>ound'],
      ['b', '<u>r</u>un'],
      ['c', '<u>r</u>ed'],
      ['d', 'bi<u>r</u>d'],
    ],
    'd',
    '"bird" (/bɜːd/) có chữ "r" kết hợp với "i" tạo nguyên âm dài /ɜː/, khác với âm phụ âm đầu /r/ trong round, run, red.',
  ),
  cs2Mc(
    TY3_SCOPE,
    'ta_cs2_ty3_p1_4',
    'Test Yourself III · Part I (4/5): Circle the word that has an underlined part pronounced differently from the others.',
    [
      ['a', '<u>s</u>ugar'],
      ['b', '<u>s</u>ee'],
      ['c', '<u>s</u>ea'],
      ['d', '<u>s</u>end'],
    ],
    'a',
    '"sugar" có chữ "s" phát âm là /ʃ/, còn see, sea, send đều phát âm là /s/.',
  ),
  cs2Mc(
    TY3_SCOPE,
    'ta_cs2_ty3_p1_5',
    'Test Yourself III · Part I (5/5): Circle the word that has an underlined part pronounced differently from the others.',
    [
      ['a', 'televi<u>s</u>ion'],
      ['b', 'deci<u>s</u>ion'],
      ['c', 'vi<u>s</u>ion'],
      ['d', '<u>sh</u>ell'],
    ],
    'd',
    '"shell" phát âm là /ʃ/, còn television, decision, vision phát âm phần gạch chân là /ʒ/.',
  ),

  // =========================================================================
  // PART II: Circle the odd one out (5)
  // =========================================================================
  cs2Mc(
    TY3_SCOPE,
    'ta_cs2_ty3_p2_1',
    'Test Yourself III · Part II (1/5): Circle the odd one out.',
    [
      ['a', 'busy'],
      ['b', 'city'],
      ['c', 'quiet'],
      ['d', 'noisy'],
    ],
    'b',
    '"city" là danh từ (thành phố), còn busy, quiet, noisy là tính từ miêu tả.',
  ),
  cs2Mc(
    TY3_SCOPE,
    'ta_cs2_ty3_p2_2',
    'Test Yourself III · Part II (2/5): Circle the odd one out.',
    [
      ['a', 'teacher'],
      ['b', 'factory'],
      ['c', 'office'],
      ['d', 'hospital'],
    ],
    'a',
    '"teacher" là nghề nghiệp, còn factory, office, hospital là nơi làm việc.',
  ),
  cs2Mc(
    TY3_SCOPE,
    'ta_cs2_ty3_p2_3',
    'Test Yourself III · Part II (3/5): Circle the odd one out.',
    [
      ['a', 'long'],
      ['b', 'tall'],
      ['c', 'thin'],
      ['d', 'nose'],
    ],
    'd',
    '"nose" là bộ phận cơ thể (danh từ), còn long, tall, thin là tính từ.',
  ),
  cs2Mc(
    TY3_SCOPE,
    'ta_cs2_ty3_p2_4',
    'Test Yourself III · Part II (4/5): Circle the odd one out.',
    [
      ['a', 'cook'],
      ['b', 'clothes'],
      ['c', 'clean'],
      ['d', 'wash'],
    ],
    'b',
    '"clothes" là danh từ (quần áo), còn cook, clean, wash là động từ.',
  ),
  cs2Mc(
    TY3_SCOPE,
    'ta_cs2_ty3_p2_5',
    'Test Yourself III · Part II (5/5): Circle the odd one out.',
    [
      ['a', 'pool'],
      ['b', 'cinema'],
      ['c', 'gym'],
      ['d', 'yoga'],
    ],
    'd',
    '"yoga" là môn tập/hoạt động, còn pool, cinema, gym là địa điểm.',
  ),

  // =========================================================================
  // PART III: Read and circle the correct answers (10)
  // =========================================================================
  cs2Mc(
    TY3_SCOPE,
    'ta_cs2_ty3_p3_1',
    'Test Yourself III · Part III (1/10): I live ________ 77 Hai Ba Trung Street.',
    [
      ['a', 'in'],
      ['b', 'on'],
      ['c', 'at'],
      ['d', 'from'],
    ],
    'c',
    'Trước địa chỉ có số nhà cụ thể (77 Hai Ba Trung Street), dùng giới từ "at".',
  ),
  cs2Mc(
    TY3_SCOPE,
    'ta_cs2_ty3_p3_2',
    'Test Yourself III · Part III (2/10): It’s a ________ road. There aren’t any cars and motorbikes.',
    [
      ['a', 'quiet'],
      ['b', 'nice'],
      ['c', 'excellent'],
      ['d', 'busy'],
    ],
    'a',
    'Không có ô tô và xe máy nên đó là một con đường yên tĩnh (quiet).',
  ),
  cs2Mc(
    TY3_SCOPE,
    'ta_cs2_ty3_p3_3',
    'Test Yourself III · Part III (3/10): Where do ________ work?',
    [
      ['a', 'you'],
      ['b', 'he'],
      ['c', 'she'],
      ['d', 'it'],
    ],
    'a',
    'Trợ động từ "do" đi với chủ ngữ "you" (he/she/it dùng "does").',
  ),
  cs2Mc(
    TY3_SCOPE,
    'ta_cs2_ty3_p3_4',
    'Test Yourself III · Part III (4/10): My father ________ at a primary school.',
    [
      ['a', 'work'],
      ['b', 'works'],
      ['c', 'is work'],
      ['d', 'working'],
    ],
    'b',
    'Chủ ngữ số ít "My father" ở hiện tại đơn → thêm -s: works.',
  ),
  cs2Mc(
    TY3_SCOPE,
    'ta_cs2_ty3_p3_5',
    'Test Yourself III · Part III (5/10): What does ________ look like?',
    [
      ['a', 'he'],
      ['b', 'they'],
      ['c', 'you'],
      ['d', 'we'],
    ],
    'a',
    'Trợ động từ "does" đi với chủ ngữ ngôi thứ ba số ít "he".',
  ),
  cs2Mc(
    TY3_SCOPE,
    'ta_cs2_ty3_p3_6',
    'Test Yourself III · Part III (6/10): Does she ________ a sister, Jim?',
    [
      ['a', 'have'],
      ['b', 'has'],
      ['c', 'had'],
      ['d', 'haves'],
    ],
    'a',
    'Sau trợ động từ "Does", động từ chính giữ nguyên mẫu: have.',
  ),
  cs2Mc(
    TY3_SCOPE,
    'ta_cs2_ty3_p3_7',
    'Test Yourself III · Part III (7/10): What ________ he do in the morning?',
    [
      ['a', 'do'],
      ['b', 'does'],
      ['c', 'is'],
      ['d', 'done'],
    ],
    'b',
    'Với chủ ngữ "he" và động từ thường "do", dùng trợ động từ "does".',
  ),
  cs2Mc(
    TY3_SCOPE,
    'ta_cs2_ty3_p3_8',
    'Test Yourself III · Part III (8/10): Linda usually ________ homework before watching TV in the evening.',
    [
      ['a', 'do'],
      ['b', 'does'],
      ['c', 'help'],
      ['d', 'helps'],
    ],
    'b',
    'Chủ ngữ số ít "Linda" → chia "do homework" thành "does homework".',
  ),
  cs2Mc(
    TY3_SCOPE,
    'ta_cs2_ty3_p3_9',
    'Test Yourself III · Part III (9/10): ________ Sundays, I usually watch films with my parents.',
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
    TY3_SCOPE,
    'ta_cs2_ty3_p3_10',
    'Test Yourself III · Part III (10/10): Hoa does ________ on Saturdays.',
    [
      ['a', 'yoga'],
      ['b', 'tennis'],
      ['c', 'cook'],
      ['d', 'pool'],
    ],
    'a',
    'Cụm động từ đúng là "do yoga" (tập yoga).',
  ),

  // =========================================================================
  // PART IV: Match each question with a suitable answer (5 pairs)
  // =========================================================================
  cs2Match(
    TY3_SCOPE,
    'ta_cs2_ty3_p4',
    'Test Yourself III · Part IV: Match each question with a suitable answer.',
    [
      { leftText: '1. Where do you live?', rightText: 'C. I live in a village in the south of Viet Nam.' },
      { leftText: '2. Do they work at a factory?', rightText: 'E. Yes, they do.' },
      { leftText: '3. Where does your brother go on Sundays?', rightText: 'D. He goes to the gym.' },
      { leftText: '4. Does he have long hands?', rightText: 'A. Yes, he does.' },
      { leftText: '5. When do you clean the floor?', rightText: 'B. I clean the floor in the morning.' },
    ],
    {
      leftColumnTitle: 'Questions',
      rightColumnTitle: 'Answers',
    },
  ),

  // =========================================================================
  // PART V: Find mistakes and correct the sentences (5 items)
  // =========================================================================
  cs2Fill(
    TY3_SCOPE,
    'ta_cs2_ty3_p5',
    'Test Yourself III · Part V: Find mistakes and correct the sentences (Nhập theo mẫu "từ sai -> từ đúng" hoặc viết lại cả câu đúng).',
    [
      {
        label: '1. What are the village like?',
        answer: 'are -> is',
        accepted: ['is', 'What is the village like?'],
      },
      {
        label: '2. My mother is a farmer. She works at a farm.',
        answer: 'at -> on',
        accepted: ['on', 'She works on a farm.', 'My mother is a farmer. She works on a farm.'],
      },
      {
        label: '3. My little sister have big eyes.',
        answer: 'have -> has',
        accepted: ['has', 'My little sister has big eyes.'],
      },
      {
        label: '4. She clean the floor in the evening.',
        answer: 'clean -> cleans',
        accepted: ['cleans', 'She cleans the floor in the evening.'],
      },
      {
        label: '5. My parents plays tennis in the morning.',
        answer: 'plays -> play',
        accepted: ['play', 'My parents play tennis in the morning.'],
      },
    ],
    { difficulty: 'van_dung' },
  ),

  // =========================================================================
  // PART VI: Reorder the words to make complete sentences (5 items)
  // =========================================================================
  cs2Order(
    TY3_SCOPE,
    'ta_cs2_ty3_p6_1',
    'Test Yourself III · Part VI (1/5): Reorder the words to make a complete sentence.',
    ['and', 'a', 'village', 'It', 'is', 'beautiful', 'quiet', '.'],
    'It is a beautiful and quiet village.',
    {
      acceptedSentences: ['It is a quiet and beautiful village.'],
    },
  ),
  cs2Order(
    TY3_SCOPE,
    'ta_cs2_ty3_p6_2',
    'Test Yourself III · Part VI (2/5): Reorder the words to make a complete sentence.',
    ['My', 'a', 'nurse', 'is', 'sister', '.'],
    'My sister is a nurse.',
  ),
  cs2Order(
    TY3_SCOPE,
    'ta_cs2_ty3_p6_3',
    'Test Yourself III · Part VI (3/5): Reorder the words to make a complete sentence.',
    ['father', 'is', 'tall', 'My', 'very', 'and', 'slim', '.'],
    'My father is very tall and slim.',
    {
      acceptedSentences: ['My father is very slim and tall.'],
    },
  ),
  cs2Order(
    TY3_SCOPE,
    'ta_cs2_ty3_p6_4',
    'Test Yourself III · Part VI (4/5): Reorder the words to make a complete sentence.',
    ['every', 'evening', 'together', 'family', 'watches', 'My', 'TV', '.'],
    'My family watches TV together every evening.',
  ),
  cs2Order(
    TY3_SCOPE,
    'ta_cs2_ty3_p6_5',
    'Test Yourself III · Part VI (5/5): Reorder the words to make a complete sentence.',
    ['television', 'Sundays', 'on', 'My', 'watches', 'family', '.'],
    'My family watches television on Sundays.',
  ),

  // =========================================================================
  // PART VII: Read and answer the questions (5 Q&A)
  // =========================================================================
  cs2Fill(
    TY3_SCOPE,
    'ta_cs2_ty3_p7',
    'Test Yourself III · Part VII: Read the passage about Jim and answer the questions.',
    [
      {
        label: '1. What does Jim do in his free time?',
        answer: 'He plays soccer and badminton with his father.',
        accepted: [
          'He plays soccer and badminton.',
          'Jim plays soccer and badminton with his father.',
        ],
      },
      {
        label: '2. Does he like reading books?',
        answer: 'Yes, he does.',
      },
      {
        label: '3. What does he do at the weekend?',
        answer: 'He often goes to the gym to do exercise or goes to the zoo with his parents.',
        accepted: [
          'He goes to the gym to do exercise or goes to the zoo with his parents.',
          'He often goes to the gym or goes to the zoo with his parents.',
        ],
      },
      {
        label: '4. Does his best friend like listening to music?',
        answer: 'Yes, he does.',
      },
      {
        label: '5. Do they play chess together after school?',
        answer: 'Yes, they do.',
      },
    ],
    {
      contextPassage: TY3_READING_PASSAGE,
      difficulty: 'van_dung',
    },
  ),
];
