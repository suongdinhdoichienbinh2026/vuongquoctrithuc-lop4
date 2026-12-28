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

const TOPIC = 'ta_gs_u12';

const S1: Cs2Scope = {
  topicId: TOPIC,
  lessonId: 'ta_cs2_u12_theory',
  examIds: [],
};

const S2: Cs2Scope = {
  topicId: TOPIC,
  lessonId: 'ta_cs2_u12_vocab_gram',
  examIds: [],
};

const S3: Cs2Scope = {
  topicId: TOPIC,
  lessonId: 'ta_cs2_u12_read_write',
  examIds: [],
};

const U12_VOCAB_CARD = `I. VOCABULARY — Unit 12: Jobs (13 từ vựng trọng tâm):
1. actor /ˈæktə(r)/ (n): diễn viên (nam) — John is an actor.
2. farmer /ˈfɑːmə(r)/ (n): nông dân — My mother is a farmer.
3. doctor /ˈdɒktə(r)/ (n): bác sĩ — My father is a doctor.
4. nurse /nɜːs/ (n): y tá — My aunt is a nurse.
5. office worker /ˈɒfɪs wɜːkə(r)/ (n): nhân viên văn phòng — He is an office worker.
6. worker /wɜːkə(r)/ (n): công nhân — She is a worker.
7. policeman /pəˈliːsmən/ (n): cảnh sát — He is a policeman.
8. gardener /ˈɡɑːdnə(r)/ (n): người làm vườn — My mother is a good gardener.
9. factory /ˈfæktəri/ (n): nhà máy — This factory is very big.
10. farm /fɑːm/ (n): nông trại — I work on a farm.
11. hospital /ˈhɒspɪtl/ (n): bệnh viện — I work in this hospital.
12. nursing home /ˈnɜːsɪŋ həʊm/ (n): viện dưỡng lão — I work at a nursing home.
13. job /dʒɒb/ (n): nghề nghiệp — My father's job is a doctor.`;

const U12_GRAMMAR_CARD = `II. GRAMMAR — Unit 12: Jobs:
1. Hỏi và trả lời về nghề nghiệp của ai đó:
   • Câu hỏi: What does he/ she do?
   • Câu trả lời: He/ She is + a/an + job.
   • Ví dụ: What does Amy do? — She is a nurse.
2. Hỏi và trả lời về nơi làm việc của ai đó:
   • Câu hỏi: Where does he/ she work?
   • Câu trả lời: He/ She works + in/ at/ on + place. (on a farm, in a hospital, at a school/factory/nursing home)
   • Ví dụ: Where does he work? — He works on a farm.

III. PHONICS:
• /ar/: farmer, gardener, farm
• /ur/: nurse, burger, burn`;

const U12_EX11_PASSAGE = `I am Jennifer. I am going to talk about my family. I do not have a big family. I live in a small house with my mother and my brother. My father passed away five years ago. My mother is Vietnamese. She has got long brown hair, brown eyes, and a small nose. She is a teacher and works at Ba Dinh Primary School near my house. My brother is 20 years old. He has got short black hair and brown eyes. He is a student and he is studying medicine at the university.`;

const U12_EX13_PASSAGE = `My name is Vy. I'm from Viet Nam. I live in Nha Trang City with my father, my mother, and my younger brother. My father's (1)____ is Minh. He is a worker. He works in a (2)____. My mother's name is Trang. She's a (3)____. She works at a nursing home. Finally, my younger brother is 14 years old. He's a (4)____. Every day, we have dinner and (5)____ TV together. I love my family so much.`;

const U12_EX14_TABLE = `Bảng thông tin nghề nghiệp & nơi làm việc của bố mẹ các bạn:
• Mẫu (0) Minh: Father — doctor (hospital) | Mother — nurse (nursing home)
  → Minh's father is a doctor. He works in a hospital. His mother is a nurse. She works in a nursing home.
1. Lan: Father — teacher (school) | Mother — cook (restaurant)
2. Ben: Father — office worker (office) | Mother — accountant (company)
3. Amy: Father — policeman (police station) | Mother — factory worker (factory)
4. Henry: Father — farmer (farm) | Mother — nurse (hospital)`;

export const U12_CS2_VOCAB_WORDS = [
  'actor',
  'farmer',
  'doctor',
  'nurse',
  'office worker',
  'worker',
  'policeman',
  'gardener',
  'factory',
  'farm',
  'hospital',
  'nursing home',
  'job',
];

export const TIENG_ANH_CS2_UNIT12: Cs2QuestionList = [
  // ======================== LESSON 1: I. VOCABULARY, II. GRAMMAR, III. PHONICS & EX 1–2 ========================
  cs2Match(
    S1,
    'ta_cs2_u12_v1',
    'Unit 12 — I. Vocabulary (1/2): Nối các từ vựng nghề nghiệp (kèm IPA) với nghĩa tiếng Việt đúng',
    [
      { leftText: 'actor /ˈæktə(r)/ (n)', rightText: 'diễn viên (nam)' },
      { leftText: 'farmer /ˈfɑːmə(r)/ (n)', rightText: 'nông dân' },
      { leftText: 'doctor /ˈdɒktə(r)/ (n)', rightText: 'bác sĩ' },
      { leftText: 'nurse /nɜːs/ (n)', rightText: 'y tá' },
      { leftText: 'office worker /ˈɒfɪs wɜːkə(r)/ (n)', rightText: 'nhân viên văn phòng' },
      { leftText: 'worker /wɜːkə(r)/ (n)', rightText: 'công nhân' },
      { leftText: 'policeman /pəˈliːsmən/ (n)', rightText: 'cảnh sát' },
    ],
    {
      contextPassage: U12_VOCAB_CARD,
      leftColumnTitle: 'Từ vựng & Phiên âm',
      rightColumnTitle: 'Nghĩa tiếng Việt',
    },
  ),
  cs2Match(
    S1,
    'ta_cs2_u12_v2',
    'Unit 12 — I. Vocabulary (2/2): Nối các từ vựng nghề nghiệp & nơi làm việc còn lại với nghĩa tiếng Việt',
    [
      { leftText: 'gardener /ˈɡɑːdnə(r)/ (n)', rightText: 'người làm vườn' },
      { leftText: 'factory /ˈfæktəri/ (n)', rightText: 'nhà máy' },
      { leftText: 'farm /fɑːm/ (n)', rightText: 'nông trại' },
      { leftText: 'hospital /ˈhɒspɪtl/ (n)', rightText: 'bệnh viện' },
      { leftText: 'nursing home /ˈnɜːsɪŋ həʊm/ (n)', rightText: 'viện dưỡng lão' },
      { leftText: 'job /dʒɒb/ (n)', rightText: 'nghề nghiệp' },
    ],
    {
      contextPassage: U12_VOCAB_CARD,
      leftColumnTitle: 'Từ vựng & Phiên âm',
      rightColumnTitle: 'Nghĩa tiếng Việt',
    },
  ),
  cs2Mc(
    S1,
    'ta_cs2_u12_g1',
    'Unit 12 — II. Grammar: Chọn cặp hỏi - đáp đúng về nghề nghiệp và nơi làm việc',
    [
      ['a', 'What does he do? — He works on a farm.'],
      ['b', 'Where does he work? — He is a farmer.'],
      ['c', 'Where does he work? — He works on a farm.'],
      ['d', 'Where do he work? — He work on a farm.'],
    ],
    'c',
    '"Where does he work?" hỏi nơi làm việc → trả lời "He works on a farm." (nhớ chia "works" với "He" và dùng giới từ "on a farm").',
    { contextPassage: U12_GRAMMAR_CARD },
  ),

  // Exercise 1: Look at the photo and complete the word with missing letters ar or ur
  cs2LetterBlank(
    S1,
    'ta_cs2_u12_ex1_1',
    'Unit 12 — Exercise 1 (1/4): Look at the photo and complete the word with missing letters "ar" or "ur".',
    'f __ __ m e r',
    'farmer',
    {
      imageUrl: gsImg('farmer'),
      imageCaption: 'farmer',
      contextPassage: U12_GRAMMAR_CARD,
      hint1: 'Tranh vẽ người nông dân đang làm việc ngoài đồng. Điền "ar".',
    },
  ),
  cs2LetterBlank(
    S1,
    'ta_cs2_u12_ex1_2',
    'Unit 12 — Exercise 1 (2/4): Look at the photo and complete the word with missing letters "ar" or "ur".',
    'n __ __ s e',
    'nurse',
    {
      imageUrl: gsImg('nurse'),
      imageCaption: 'nurse',
      hint1: 'Tranh vẽ cô y tá. Điền "ur".',
    },
  ),
  cs2LetterBlank(
    S1,
    'ta_cs2_u12_ex1_3',
    'Unit 12 — Exercise 1 (3/4): Look at the photo and complete the word with missing letters "ar" or "ur".',
    'b __ __ g e r',
    'burger',
    {
      imageUrl: cs2Img('u12_burger'),
      imageCaption: 'burger',
      hint1: 'Tranh vẽ bánh mì kẹp thịt (burger). Điền "ur".',
    },
  ),
  cs2LetterBlank(
    S1,
    'ta_cs2_u12_ex1_4',
    'Unit 12 — Exercise 1 (4/4): Look at the photo and complete the word with missing letters "ar" or "ur".',
    'f __ __ m',
    'farm',
    {
      imageUrl: gsImg('farm'),
      imageCaption: 'farm',
      hint1: 'Tranh vẽ nông trại rộng lớn. Điền "ar".',
    },
  ),

  // Exercise 2: Complete the sentences with the words you've found in Exercise 1
  cs2Fill(
    S1,
    'ta_cs2_u12_ex2',
    'Unit 12 — Exercise 2: Complete the sentences with the words you found in Exercise 1 (farmer, nurse, burger, farm).',
    [
      { label: '1. My uncle is a ____. He works in the field.', answer: 'farmer' },
      { label: '2. My mother is a ____. She works in the hospital.', answer: 'nurse' },
      { label: '3. My favourite food is a ____.', answer: 'burger' },
      { label: '4. We grow vegetables and fruits on the ____.', answer: 'farm' },
    ],
    { expression: 'Word bank: farmer | nurse | burger | farm', difficulty: 'co_ban' },
  ),

  // ======================== LESSON 2: EXERCISES 3–10 ========================
  // Exercise 3: Unscramble the words & match pictures (8 items with pictures)
  cs2Fill(
    S2,
    'ta_cs2_u12_ex3_1',
    'Unit 12 — Exercise 3 (1/8): Look at the picture and unscramble the word: "merfar"',
    [{ label: 'merfar →', answer: 'farmer' }],
    { imageUrl: gsImg('farmer'), imageCaption: 'farmer', difficulty: 'co_ban' },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u12_ex3_2',
    'Unit 12 — Exercise 3 (2/8): Look at the picture and unscramble the word: "manlicepo"',
    [{ label: 'manlicepo →', answer: 'policeman' }],
    { imageUrl: cs2Img('u12_policeman'), imageCaption: 'policeman', difficulty: 'co_ban' },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u12_ex3_3',
    'Unit 12 — Exercise 3 (3/8): Look at the picture and unscramble the word: "iceoff kerwo"',
    [{ label: 'iceoff kerwo →', answer: 'office worker' }],
    { imageUrl: cs2Img('u12_office_worker'), imageCaption: 'office worker', difficulty: 'co_ban' },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u12_ex3_4',
    'Unit 12 — Exercise 3 (4/8): Look at the picture and unscramble the word: "torac"',
    [{ label: 'torac →', answer: 'actor' }],
    { imageUrl: cs2Img('u12_actor'), imageCaption: 'actor', difficulty: 'co_ban' },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u12_ex3_5',
    'Unit 12 — Exercise 3 (5/8): Look at the picture and unscramble the word: "otdocr"',
    [{ label: 'otdocr →', answer: 'doctor' }],
    { imageUrl: cs2Img('u12_doctor'), imageCaption: 'doctor', difficulty: 'co_ban' },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u12_ex3_6',
    'Unit 12 — Exercise 3 (6/8): Look at the picture and unscramble the word: "toryfac"',
    [{ label: 'toryfac →', answer: 'factory' }],
    { imageUrl: cs2Img('u12_factory'), imageCaption: 'factory', difficulty: 'co_ban' },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u12_ex3_7',
    'Unit 12 — Exercise 3 (7/8): Look at the picture and unscramble the word: "arfm"',
    [{ label: 'arfm →', answer: 'farm' }],
    { imageUrl: gsImg('farm'), imageCaption: 'farm', difficulty: 'co_ban' },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u12_ex3_8',
    'Unit 12 — Exercise 3 (8/8): Look at the picture and unscramble the word: "singnur meho"',
    [{ label: 'singnur meho →', answer: 'nursing home' }],
    { imageUrl: cs2Img('u12_nursing_home'), imageCaption: 'nursing home', difficulty: 'co_ban' },
  ),

  // Exercise 4: Circle the odd one out (5 items)
  cs2Mc(
    S2,
    'ta_cs2_u12_ex4_1',
    'Unit 12 — Exercise 4 (1/5): Circle the odd one out.',
    [
      ['a', 'teacher'],
      ['b', 'farmer'],
      ['c', 'factory'],
      ['d', 'actor'],
    ],
    'c',
    '"factory" (nhà máy) là nơi làm việc; teacher, farmer, actor đều là nghề nghiệp.',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u12_ex4_2',
    'Unit 12 — Exercise 4 (2/5): Circle the odd one out.',
    [
      ['a', 'nurse'],
      ['b', 'worker'],
      ['c', 'nursing home'],
      ['d', 'gardener'],
    ],
    'c',
    '"nursing home" (viện dưỡng lão) là nơi làm việc; nurse, worker, gardener đều là nghề nghiệp.',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u12_ex4_3',
    'Unit 12 — Exercise 4 (3/5): Circle the odd one out.',
    [
      ['a', 'farmer'],
      ['b', 'teacher'],
      ['c', 'doctor'],
      ['d', 'school'],
    ],
    'd',
    '"school" (trường học) là địa điểm; farmer, teacher, doctor đều là nghề nghiệp.',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u12_ex4_4',
    'Unit 12 — Exercise 4 (4/5): Circle the odd one out.',
    [
      ['a', 'nurse'],
      ['b', 'factory'],
      ['c', 'office'],
      ['d', 'hospital'],
    ],
    'a',
    '"nurse" (y tá) là nghề nghiệp; factory, office, hospital đều là nơi làm việc.',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u12_ex4_5',
    'Unit 12 — Exercise 4 (5/5): Circle the odd one out.',
    [
      ['a', 'father'],
      ['b', 'pupil'],
      ['c', 'grandfather'],
      ['d', 'brother'],
    ],
    'b',
    '"pupil" (học sinh) không phải là thành viên gia đình như father, grandfather, brother.',
  ),

  // Exercise 5: Look at the pictures and fill in the blanks (6 items)
  cs2Fill(
    S2,
    'ta_cs2_u12_ex5_1',
    'Unit 12 — Exercise 5 (1/6): Look at the picture and fill in the blank.',
    [{ label: '1. My mother is a ____.', answer: 'nurse' }],
    { imageUrl: gsImg('nurse'), imageCaption: 'nurse', difficulty: 'co_ban' },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u12_ex5_2',
    'Unit 12 — Exercise 5 (2/6): Look at the picture and fill in the blank.',
    [{ label: '2. She works at a ____.', answer: 'nursing home' }],
    { imageUrl: cs2Img('u12_nursing_home'), imageCaption: 'nursing home', difficulty: 'co_ban' },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u12_ex5_3',
    'Unit 12 — Exercise 5 (3/6): Look at the picture and fill in the blank.',
    [{ label: '3. Ms. Hoa is our ____.', answer: 'teacher' }],
    { imageUrl: gsImg('u12_teacher_board'), imageCaption: 'teacher', difficulty: 'co_ban' },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u12_ex5_4',
    'Unit 12 — Exercise 5 (4/6): Look at the picture and fill in the blank.',
    [{ label: '4. She works at a ____.', answer: 'school', accepted: ['primary school'] }],
    { imageUrl: gsImg('school'), imageCaption: 'school', difficulty: 'co_ban' },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u12_ex5_5',
    'Unit 12 — Exercise 5 (5/6): Look at the picture and fill in the blank.',
    [{ label: '5. I am an ____.', answer: 'office worker' }],
    { imageUrl: cs2Img('u12_office_worker'), imageCaption: 'office worker', difficulty: 'co_ban' },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u12_ex5_6',
    'Unit 12 — Exercise 5 (6/6): Look at the picture and fill in the blank.',
    [{ label: '6. I work at a ____.', answer: 'factory' }],
    { imageUrl: cs2Img('u12_factory'), imageCaption: 'factory', difficulty: 'co_ban' },
  ),

  // Exercise 6: Fill in the blank by using the words in the box
  cs2Fill(
    S2,
    'ta_cs2_u12_ex6',
    'Unit 12 — Exercise 6: Fill in the blank by using the words in the box (does, work, where, people, teacher).',
    [
      { label: '1. How many ____ are there in your family?', answer: 'people' },
      { label: '2. What ____ he do?', answer: 'does' },
      { label: '3. My mother is a ____. She works at a school.', answer: 'teacher' },
      { label: '4. Does your sister ____ at a nursing home?', answer: 'work' },
      { label: '5. ____ does he work?', answer: 'Where', accepted: ['where'] },
    ],
    { expression: 'Word box: does | work | where | people | teacher' },
  ),

  // Exercise 7: Match each question with a suitable answer
  cs2Match(
    S2,
    'ta_cs2_u12_ex7',
    'Unit 12 — Exercise 7: Match each question with a suitable answer.',
    [
      { leftText: '1. What does your mother do?', rightText: 'She is a teacher.' },
      { leftText: '2. Does she work on a farm?', rightText: 'No. She works at a school.' },
      { leftText: '3. Where does he work?', rightText: 'He works at a nursing home.' },
      { leftText: '4. Do they work at a factory?', rightText: 'Yes, they do.' },
      {
        leftText: '5. How many people are there in your family?',
        rightText: 'There are four people.',
      },
    ],
    { leftColumnTitle: 'Questions', rightColumnTitle: 'Answers' },
  ),

  // Exercise 8: Read and circle the correct answers (10 MCQs)
  cs2Mc(
    S2,
    'ta_cs2_u12_ex8_1',
    'Unit 12 — Exercise 8 (1/10): There are five ____ in my family.',
    [
      ['a', 'people'],
      ['b', 'peoples'],
      ['c', 'teacher'],
      ['d', 'teachers'],
    ],
    'a',
    '"people" đã là danh từ số nhiều (người/thành viên), không thêm "-s".',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u12_ex8_2',
    'Unit 12 — Exercise 8 (2/10): What ____ he do?',
    [
      ['a', 'do'],
      ['b', 'does'],
      ['c', 'is'],
      ['d', 'done'],
    ],
    'b',
    'Chủ ngữ "he" dùng trợ động từ "does".',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u12_ex8_3',
    'Unit 12 — Exercise 8 (3/10): What ____ you do?',
    [
      ['a', 'do'],
      ['b', 'does'],
      ['c', 'are'],
      ['d', 'done'],
    ],
    'a',
    'Chủ ngữ "you" dùng trợ động từ "do".',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u12_ex8_4',
    'Unit 12 — Exercise 8 (4/10): ____ does he work? — He works at a factory.',
    [
      ['a', 'Why'],
      ['b', 'Where'],
      ['c', 'How'],
      ['d', 'When'],
    ],
    'b',
    'Câu trả lời nêu nơi làm việc ("at a factory") nên dùng từ hỏi "Where".',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u12_ex8_5',
    'Unit 12 — Exercise 8 (5/10): Where do ____ work?',
    [
      ['a', 'they'],
      ['b', 'he'],
      ['c', 'she'],
      ['d', 'it'],
    ],
    'a',
    'Trợ động từ "do" đi với chủ ngữ số nhiều "they".',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u12_ex8_6',
    'Unit 12 — Exercise 8 (6/10): My mother ____ at a primary school.',
    [
      ['a', 'work'],
      ['b', 'works'],
      ['c', 'is work'],
      ['d', 'working'],
    ],
    'b',
    'Chủ ngữ số ít "My mother" chia động từ "works".',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u12_ex8_7',
    'Unit 12 — Exercise 8 (7/10): My grandparents ____ teachers.',
    [
      ['a', 'work'],
      ['b', 'works'],
      ['c', 'is'],
      ['d', 'are'],
    ],
    'd',
    'Chủ ngữ số nhiều "My grandparents" đi với động từ to be "are".',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u12_ex8_8',
    'Unit 12 — Exercise 8 (8/10): Does your aunt work ____ a farm?',
    [
      ['a', 'from'],
      ['b', 'in'],
      ['c', 'on'],
      ['d', 'to'],
    ],
    'c',
    'Cụm cố định: "work on a farm" (làm việc ở nông trại).',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u12_ex8_9',
    'Unit 12 — Exercise 8 (9/10): She works ____ a hospital.',
    [
      ['a', 'from'],
      ['b', 'in'],
      ['c', 'on'],
      ['d', 'of'],
    ],
    'b',
    'Cụm cố định: "work in a hospital" (làm việc ở bệnh viện).',
  ),
  cs2Mc(
    S2,
    'ta_cs2_u12_ex8_10',
    'Unit 12 — Exercise 8 (10/10): We are ____.',
    [
      ['a', 'students'],
      ['b', 'student'],
      ['c', 'pupiles'],
      ['d', 'pupil'],
    ],
    'a',
    'Chủ ngữ số nhiều "We" cần danh từ số nhiều viết đúng chính tả là "students".',
  ),

  // Exercise 9: Find the mistakes in the sentences and correct them (5 items)
  cs2Fill(
    S2,
    'ta_cs2_u12_ex9_1',
    'Unit 12 — Exercise 9 (1/5): Find the mistake and correct it (chọn từ sai và viết từ đúng).',
    [
      {
        label: 'Từ sai → Từ đúng (hoặc viết lại câu đúng):',
        answer: 'an',
        accepted: ['a -> an', 'a → an', 'My brother is an office worker.'],
      },
    ],
    {
      underlineSentence: 'My brother is a office worker.',
      hint1: '"office" bắt đầu bằng nguyên âm "o" nên không dùng mạo từ "a".',
      hint2: 'Đổi "a" thành "an".',
    },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u12_ex9_2',
    'Unit 12 — Exercise 9 (2/5): Find the mistake and correct it.',
    [
      {
        label: 'Từ sai → Từ đúng (hoặc viết lại câu đúng):',
        answer: 'gardener',
        accepted: ['gardeners -> gardener', 'gardeners → gardener', 'He is a gardener.'],
      },
    ],
    {
      underlineSentence: 'He is a gardeners.',
      hint1: 'Sau mạo từ "a" là danh từ đếm được số ít.',
      hint2: 'Đổi "gardeners" thành "gardener".',
    },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u12_ex9_3',
    'Unit 12 — Exercise 9 (3/5): Find the mistake and correct it.',
    [
      {
        label: 'Từ sai → Từ đúng (hoặc viết lại câu đúng):',
        answer: 'works',
        accepted: [
          'work -> works',
          'work → works',
          'My aunt is a teacher. She works at a primary school.',
          'She works at a primary school.',
        ],
      },
    ],
    {
      underlineSentence: 'My aunt is a teacher. She work at a primary school.',
      hint1: 'Chủ ngữ "She" ở thì hiện tại đơn cần chia động từ thêm "-s".',
      hint2: 'Đổi "work" thành "works".',
    },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u12_ex9_4',
    'Unit 12 — Exercise 9 (4/5): Find the mistake and correct it.',
    [
      {
        label: 'Từ sai → Từ đúng (hoặc viết lại câu đúng):',
        answer: 'is',
        accepted: [
          'are -> is',
          'are → is',
          'Our father is a nurse. He works at a nursing home.',
          'Our father is a nurse.',
        ],
      },
    ],
    {
      underlineSentence: 'Our father are a nurse. He works at a nursing home.',
      hint1: '"Our father" là danh từ số ít (1 người bố).',
      hint2: 'Đổi "are" thành "is".',
    },
  ),
  cs2Fill(
    S2,
    'ta_cs2_u12_ex9_5',
    'Unit 12 — Exercise 9 (5/5): Find the mistake and correct it.',
    [
      {
        label: 'Từ sai → Từ đúng (hoặc viết lại câu đúng):',
        answer: 'on',
        accepted: [
          'at -> on',
          'at → on',
          'My mother is a farmer. She works on a farm.',
          'She works on a farm.',
        ],
      },
    ],
    {
      underlineSentence: 'My mother is a farmer. She works at a farm.',
      hint1: 'Trước "a farm" dùng giới từ "on".',
      hint2: 'Đổi "at" thành "on".',
    },
  ),

  // Exercise 10: Read and reorder the words to make complete sentences (5 items)
  cs2Order(
    S2,
    'ta_cs2_u12_ex10_1',
    'Unit 12 — Exercise 10 (1/5): Read and reorder the words to make a complete sentence.',
    ['My', 'a', 'nurse', 'is', 'mother', '.'],
    'My mother is a nurse.',
    { translationHint: 'Mẹ của mình là y tá.' },
  ),
  cs2Order(
    S2,
    'ta_cs2_u12_ex10_2',
    'Unit 12 — Exercise 10 (2/5): Read and reorder the words to make a complete sentence.',
    ['What', 'she', 'do', 'does', '?'],
    'What does she do?',
    { translationHint: 'Cô ấy làm nghề gì?' },
  ),
  cs2Order(
    S2,
    'ta_cs2_u12_ex10_3',
    'Unit 12 — Exercise 10 (3/5): Read and reorder the words to make a complete sentence.',
    ['My', 'factory worker', 'is', 'father', 'a', '.'],
    'My father is a factory worker.',
    { translationHint: 'Bố của mình là công nhân nhà máy.' },
  ),
  cs2Order(
    S2,
    'ta_cs2_u12_ex10_4',
    'Unit 12 — Exercise 10 (4/5): Read and reorder the words to make a complete sentence.',
    ['Mr. Long', 'Ms. Hoa', 'are', 'teachers', 'and', 'my', '.'],
    'Mr. Long and Ms. Hoa are my teachers.',
    {
      acceptedSentences: ['Ms. Hoa and Mr. Long are my teachers.'],
      translationHint: 'Thầy Long và cô Hoa là giáo viên của mình.',
    },
  ),
  cs2Order(
    S2,
    'ta_cs2_u12_ex10_5',
    'Unit 12 — Exercise 10 (5/5): Read and reorder the words to make complete sentences.',
    ['I', 'a', 'pupil', 'am', '.', 'study', 'at', 'I', 'primary', 'a', 'school', '.'],
    'I am a pupil. I study at a primary school.',
    { translationHint: 'Mình là học sinh. Mình học tại một trường tiểu học.' },
  ),

  // ======================== LESSON 3: EXERCISES 11–15 ========================
  // Exercise 11: Read and decide True (T) or False (F)
  cs2TrueFalse(
    S3,
    'ta_cs2_u12_ex11',
    'Unit 12 — Exercise 11: Read the text about Jennifer and decide whether these statements are True (T) or False (F).',
    U12_EX11_PASSAGE,
    [
      ['Jennifer has a big family.', false, 'Sai — "I do not have a big family."'],
      [
        'She lives with her mother and her brother.',
        true,
        'Đúng — "I live in a small house with my mother and my brother."',
      ],
      ['Her mother is a worker.', false, 'Sai — "She is a teacher..."'],
      ['Her brother is twenty years old.', true, 'Đúng — "My brother is 20 years old."'],
      [
        'He studies at the university.',
        true,
        'Đúng — "he is studying medicine at the university."',
      ],
    ],
  ),

  // Exercise 12: Read the text (repeated for 100% self-containment!) and answer the questions
  cs2Fill(
    S3,
    'ta_cs2_u12_ex12',
    'Unit 12 — Exercise 12: Read the text about Jennifer and answer the following questions.',
    [
      {
        label: "1. How many members are there in Jennifer's family?",
        answer: 'There are three members.',
        accepted: ['There are three.', 'There are 3 members.', 'There are three people.', 'Three', '3'],
      },
      {
        label: '2. Is her mother Vietnamese?',
        answer: 'Yes, she is.',
        accepted: ['Yes'],
      },
      {
        label: '3. What does her mother do?',
        answer: 'Her mother is a teacher.',
        accepted: ['She is a teacher.', "She's a teacher.", 'A teacher'],
      },
      {
        label: '4. Where does her mother work?',
        answer: 'She works at Ba Dinh Primary School.',
        accepted: ['Her mother works at Ba Dinh Primary School.', 'At Ba Dinh Primary School'],
      },
      {
        label: '5. What does her brother do?',
        answer: 'He is a student.',
        accepted: ['Her brother is a student.', "He's a student.", 'A student'],
      },
    ],
    { contextPassage: U12_EX11_PASSAGE },
  ),

  // Exercise 13: Read and circle the correct option (5 cloze MCQs)
  cs2Mc(
    S3,
    'ta_cs2_u12_ex13_1',
    "Unit 12 — Exercise 13 (1/5): Read the passage and choose the correct word for blank (1): My father's (1)____ is Minh.",
    [
      ['a', 'job'],
      ['b', 'work'],
      ['c', 'name'],
      ['d', 'family'],
    ],
    'c',
    '"Minh" là tên của bố nên điền "name".',
    { contextPassage: U12_EX13_PASSAGE },
  ),
  cs2Mc(
    S3,
    'ta_cs2_u12_ex13_2',
    'Unit 12 — Exercise 13 (2/5): Choose the correct word for blank (2): He is a worker. He works in a (2)____.',
    [
      ['a', 'factory'],
      ['b', 'hospital'],
      ['c', 'school'],
      ['d', 'office'],
    ],
    'a',
    'Công nhân ("worker") làm việc ở nhà máy ("factory").',
    { contextPassage: U12_EX13_PASSAGE },
  ),
  cs2Mc(
    S3,
    'ta_cs2_u12_ex13_3',
    "Unit 12 — Exercise 13 (3/5): Choose the correct word for blank (3): She's a (3)____. She works at a nursing home.",
    [
      ['a', 'office worker'],
      ['b', 'teacher'],
      ['c', 'nurse'],
      ['d', 'farmer'],
    ],
    'c',
    'Làm việc tại viện dưỡng lão ("nursing home") nên mẹ là y tá ("nurse").',
    { contextPassage: U12_EX13_PASSAGE },
  ),
  cs2Mc(
    S3,
    'ta_cs2_u12_ex13_4',
    "Unit 12 — Exercise 13 (4/5): Choose the correct word for blank (4): Finally, my younger brother is 14 years old. He's a (4)____.",
    [
      ['a', 'student'],
      ['b', 'gardener'],
      ['c', 'policeman'],
      ['d', 'driver'],
    ],
    'a',
    'Em trai 14 tuổi nên là học sinh ("student").',
    { contextPassage: U12_EX13_PASSAGE },
  ),
  cs2Mc(
    S3,
    'ta_cs2_u12_ex13_5',
    'Unit 12 — Exercise 13 (5/5): Choose the correct word for blank (5): Every day, we have dinner and (5)____ TV together.',
    [
      ['a', 'see'],
      ['b', 'watch'],
      ['c', 'look'],
      ['d', 'glance'],
    ],
    'b',
    'Cụm động từ đúng là "watch TV" (xem ti vi).',
    { contextPassage: U12_EX13_PASSAGE },
  ),

  // Exercise 14: Look at the box below and write about their jobs and where they work (4 items)
  cs2Fill(
    S3,
    'ta_cs2_u12_ex14',
    'Unit 12 — Exercise 14: Look at the table and write about their parents’ jobs and places of work (follow Example 0).',
    [
      {
        label: '1. Lan (teacher / school; cook / restaurant):',
        answer: "Lan's father is a teacher. He works at school. Her mother is a cook. She works in a restaurant.",
        accepted: [
          "Lan's father is a teacher. He works at a school. Her mother is a cook. She works in a restaurant.",
          "Lan's father is a teacher. He works in a school. Her mother is a cook. She works at a restaurant.",
        ],
        points: 1,
      },
      {
        label: '2. Ben (office worker / office; accountant / company):',
        answer: "Ben's father is an office worker. He works in an office. His mother is an accountant. She works in a company.",
        accepted: [
          "Ben's father is an office worker. He works in an office. Her mother is an accountant. She works in a company.",
          "Ben's father is an office worker. He works at an office. His mother is an accountant. She works at a company.",
        ],
        points: 1,
      },
      {
        label: '3. Amy (policeman / police station; factory worker / factory):',
        answer: "Amy's father is a policeman. He works in a police station. Her mother is a factory worker. She works in a factory.",
        accepted: [
          "Amy's father is a policeman. He works at a police station. Her mother is a factory worker. She works at a factory.",
        ],
        points: 1,
      },
      {
        label: '4. Henry (farmer / farm; nurse / hospital):',
        answer: "Henry's father is a farmer. He works on a farm. His mother is a nurse. She works in a hospital.",
        accepted: [
          "Henry's father is a farmer. He works on a farm. His mother is a nurse. She works at a hospital.",
        ],
        points: 1,
      },
    ],
    {
      contextPassage: U12_EX14_TABLE,
      hint1: 'Viết theo đúng mẫu câu 0: [Name]\'s father is a/an [job]. He works in/at/on [place]. His/Her mother is a/an [job]. She works in/at/on [place].',
      hint2: 'Chú ý dùng "an" trước "office worker", "office", "accountant" và dùng "on a farm".',
    },
  ),

  // Exercise 15: Write about the jobs of your family members and where they work
  cs2Essay(
    S3,
    'ta_cs2_u12_ex15',
    'Unit 12 — Exercise 15: Write about the jobs of your family members and where they work.',
    {
      contextPassage:
        'Gợi ý triển khai:\n• How many people are there in your family?\n• What does your father/mother/brother/sister do?\n• Where does he/she work?',
      minWords: 20,
      criteria: [
        {
          id: 'family',
          label: 'Giới thiệu gia đình và các thành viên',
          keywords: ['family', 'father', 'mother', 'dad', 'mom', 'brother', 'sister', 'people'],
          minMatches: 2,
          points: 1,
          sampleDetail: 'There are four people in my family: my father, my mother, my sister and me.',
        },
        {
          id: 'jobs',
          label: 'Nêu nghề nghiệp các thành viên (doctor, teacher, nurse, farmer, worker, student...)',
          keywords: ['doctor', 'teacher', 'nurse', 'farmer', 'worker', 'actor', 'policeman', 'gardener', 'student', 'pupil', 'engineer', 'driver', 'cook'],
          minMatches: 2,
          points: 1,
          sampleDetail: 'My father is a doctor and my mother is a teacher.',
        },
        {
          id: 'places',
          label: 'Nêu nơi làm việc (works in/at/on...)',
          keywords: ['work', 'works', 'hospital', 'school', 'factory', 'farm', 'office', 'nursing home', 'company'],
          minMatches: 2,
          points: 1,
          sampleDetail: 'My father works in a hospital and my mother works at a primary school.',
        },
      ],
      modelAnswer:
        'There are four people in my family: my father, my mother, my older sister, and me. My father is a doctor. He works in a big hospital. My mother is a teacher. She works at a primary school near my house. My sister is a student at university, and I am a pupil at a primary school. I love my family very much.',
      hint1: 'Giới thiệu số thành viên trong gia đình, rồi lần lượt kể nghề nghiệp và nơi làm việc của từng người.',
      hint2: 'Dùng cấu trúc: My father is a/an... He works in/at/on... My mother is a/an... She works in/at/on...',
    },
  ),
];
