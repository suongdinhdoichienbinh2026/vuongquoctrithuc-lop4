import {
  GsQuestionList,
  GsScope,
  gsDragSort,
  gsFill,
  gsLetterBlank,
  gsMatch,
  gsMc,
  gsOrder,
  gsTrueFalse,
} from './helpers';

const s = (topicId: string, lessonId: string, examId: string): GsScope => ({
  topicId,
  lessonId,
  examIds: [examId],
});

// =============================================================================
// UNIT 11: MY HOME
// =============================================================================
const U11_PH = s('ta_gs_u11', 'ta_gs_u11_phonetics', 'ta_gs_exam_u11');
const U11_VC = s('ta_gs_u11', 'ta_gs_u11_vocab', 'ta_gs_exam_u11');
const U11_GR = s('ta_gs_u11', 'ta_gs_u11_grammar', 'ta_gs_exam_u11');
const U11_RD = s('ta_gs_u11', 'ta_gs_u11_reading', 'ta_gs_exam_u11');
const U11_WR = s('ta_gs_u11', 'ta_gs_u11_writing', 'ta_gs_exam_u11');

const UNIT_11: GsQuestionList = [
  // PART 1. PHONETICS — Exercise 1: Write E or I to complete the words (10 pictures)
  gsLetterBlank(U11_PH, 'ta_gs_u11_ph1_01', 'Unit 11 · Phonetics · Ex 1 (1/10): Look at the picture and write E or I to complete the word.', 'SH _ _ P', 'SHEEP', { imageSlug: 'sheep', imageCaption: 'Con cừu' }),
  gsLetterBlank(U11_PH, 'ta_gs_u11_ph1_02', 'Unit 11 · Phonetics · Ex 1 (2/10): Look at the picture and write E or I to complete the word.', 'M _ RROR', 'MIRROR', { imageSlug: 'mirror', imageCaption: 'Cái gương' }),
  gsLetterBlank(U11_PH, 'ta_gs_u11_ph1_03', 'Unit 11 · Phonetics · Ex 1 (3/10): Look at the picture and write E or I to complete the word.', 'B _ N', 'BIN', { imageSlug: 'bin', imageCaption: 'Thùng rác' }),
  gsLetterBlank(U11_PH, 'ta_gs_u11_ph1_04', 'Unit 11 · Phonetics · Ex 1 (4/10): Look at the picture and write E or I to complete the word.', 'B _ ANS', 'BEANS', { imageSlug: 'beans', imageCaption: 'Hạt đậu' }),
  gsLetterBlank(U11_PH, 'ta_gs_u11_ph1_05', 'Unit 11 · Phonetics · Ex 1 (5/10): Look at the picture and write E or I to complete the word.', 'P _ CN _ C', 'PICNIC', { imageSlug: 'picnic', imageCaption: 'Chuyến dã ngoại' }),
  gsLetterBlank(U11_PH, 'ta_gs_u11_ph1_06', 'Unit 11 · Phonetics · Ex 1 (6/10): Look at the picture and write E or I to complete the word.', 'CHE _ S _', 'CHEESE', { imageSlug: 'cheese', imageCaption: 'Phô mai' }),
  gsLetterBlank(U11_PH, 'ta_gs_u11_ph1_07', 'Unit 11 · Phonetics · Ex 1 (7/10): Look at the picture and write E or I to complete the word.', 'W _ _ K', 'WEEK', { imageSlug: 'week', imageCaption: 'Một tuần (7 ngày)' }),
  gsLetterBlank(U11_PH, 'ta_gs_u11_ph1_08', 'Unit 11 · Phonetics · Ex 1 (8/10): Look at the picture and write E or I to complete the word.', 'B _ SCU _ T', 'BISCUIT', { imageSlug: 'biscuit', imageCaption: 'Bánh quy' }),
  gsLetterBlank(U11_PH, 'ta_gs_u11_ph1_09', 'Unit 11 · Phonetics · Ex 1 (9/10): Look at the picture and write E or I to complete the word.', 'DR _ AM', 'DREAM', { imageSlug: 'dream', imageCaption: 'Giấc mơ' }),
  gsLetterBlank(U11_PH, 'ta_gs_u11_ph1_10', 'Unit 11 · Phonetics · Ex 1 (10/10): Look at the picture and write E or I to complete the word.', 'P _ G', 'PIG', { imageSlug: 'pig', imageCaption: 'Con lợn' }),

  // Phonetics Ex 2: Drag-sort /ɪ/ vs /iː/
  gsDragSort(
    U11_PH,
    'ta_gs_u11_ph2',
    'Unit 11 · Phonetics · Ex 2: Sort the words into the correct /ɪ/ or /iː/ sound group.',
    'Sort each word by the sound of the underlined letters: /ɪ/ (short) or /iː/ (long).',
    [
      { id: 'short_i', label: 'Sound /ɪ/', description: 'Short /ɪ/ sound', words: ['m<u>i</u>nute', 'dr<u>i</u>nk', 'm<u>i</u>lk'] },
      { id: 'long_i', label: 'Sound /iː/', description: 'Long /iː/ sound', words: ['ch<u>ea</u>p', 's<u>ee</u>', 'bel<u>ie</u>ve'] },
    ],
  ),

  // Phonetics Ex 3: Different sound
  gsMc(U11_PH, 'ta_gs_u11_ph3_01', 'Unit 11 · Phonetics · Ex 3 (1/5): Find the word which has a different sound in the part underlined.', [['a', '<u>i</u>ll'], ['b', 'ch<u>i</u>ldren'], ['c', 'd<u>i</u>fficult'], ['d', 's<u>ee</u>']], 'd', 'see phát âm /iː/, các từ còn lại phát âm /ɪ/.'),
  gsMc(U11_PH, 'ta_gs_u11_ph3_02', 'Unit 11 · Phonetics · Ex 3 (2/5): Find the word which has a different sound in the part underlined.', [['a', 'thr<u>ee</u>'], ['b', 'agr<u>ee</u>'], ['c', 'scr<u>ee</u>n'], ['d', 'm<u>i</u>lk']], 'd', 'milk phát âm /ɪ/, các từ còn lại phát âm /iː/.'),
  gsMc(U11_PH, 'ta_gs_u11_ph3_03', 'Unit 11 · Phonetics · Ex 3 (3/5): Find the word which has a different sound in the part underlined.', [['a', 'm<u>ea</u>l'], ['b', 'k<u>i</u>ss'], ['c', 'r<u>i</u>ng'], ['d', 'k<u>i</u>ller']], 'a', 'meal phát âm /iː/, các từ còn lại phát âm /ɪ/.'),
  gsMc(U11_PH, 'ta_gs_u11_ph3_04', 'Unit 11 · Phonetics · Ex 3 (4/5): Find the word which has a different sound in the part underlined.', [['a', 'dr<u>ea</u>m'], ['b', 'h<u>ea</u>t'], ['c', 'm<u>i</u>rror'], ['d', 'ch<u>ea</u>p']], 'c', 'mirror phát âm /ɪ/, các từ còn lại phát âm /iː/.'),
  gsMc(U11_PH, 'ta_gs_u11_ph3_05', 'Unit 11 · Phonetics · Ex 3 (5/5): Find the word which has a different sound in the part underlined.', [['a', 'ch<u>ie</u>f'], ['b', 'g<u>y</u>m'], ['c', 'ph<u>y</u>sic'], ['d', 's<u>y</u>stem']], 'a', 'chief phát âm /iː/, các từ còn lại phát âm /ɪ/.'),

  // PART 2. I. VOCABULARY — Exercise 1 (6 pictures)
  gsLetterBlank(U11_VC, 'ta_gs_u11_vc1_01', 'Unit 11 · Vocabulary · Ex 1 (1/6): Look at the picture and fill in the missing letters to complete the word.', 'H _ _ _', 'HOME', { imageSlug: 'home', imageCaption: 'Ngôi nhà' }),
  gsLetterBlank(U11_VC, 'ta_gs_u11_vc1_02', 'Unit 11 · Vocabulary · Ex 1 (2/6): Look at the picture and fill in the missing letters to complete the word.', 'P _ _ _ _', 'PARTY', { imageSlug: 'party', imageCaption: 'Bữa tiệc' }),
  gsLetterBlank(U11_VC, 'ta_gs_u11_vc1_03', 'Unit 11 · Vocabulary · Ex 1 (3/6): Look at the picture and fill in the missing letters to complete the word.', 'H _ _ _ _', 'HOTEL', { imageSlug: 'hotel', imageCaption: 'Khách sạn' }),
  gsLetterBlank(U11_VC, 'ta_gs_u11_vc1_04', 'Unit 11 · Vocabulary · Ex 1 (4/6): Look at the picture and fill in the missing letters to complete the word.', 'G _ _ _ _ _', 'GARDEN', { imageSlug: 'garden', imageCaption: 'Khu vườn' }),
  gsLetterBlank(U11_VC, 'ta_gs_u11_vc1_05', 'Unit 11 · Vocabulary · Ex 1 (5/6): Look at the picture and fill in the missing letters to complete the word.', 'S _ _ _ _ _', 'STREET', { imageSlug: 'street', imageCaption: 'Con phố' }),
  gsLetterBlank(U11_VC, 'ta_gs_u11_vc1_06', 'Unit 11 · Vocabulary · Ex 1 (6/6): Look at the picture and fill in the missing letters to complete the word.', 'R _ _ _', 'ROAD', { imageSlug: 'road', imageCaption: 'Con đường' }),

  // Vocabulary Ex 2: Reorder letters (10 words)
  gsFill(
    U11_VC,
    'ta_gs_u11_vc2',
    'Unit 11 · Vocabulary · Ex 2: Reorder the letters to make the correct words.',
    [
      { label: '1. O-N-S-Y-I →', answer: 'NOISY' },
      { label: '2. G-B-I →', answer: 'BIG' },
      { label: '3. S-B-U-Y →', answer: 'BUSY' },
      { label: '4. Q-T-I-E-U →', answer: 'QUIET', accepted: ['QUITE'] },
      { label: '5. R-A-D-O →', answer: 'ROAD' },
      { label: '6. A-T-F-L →', answer: 'FLAT' },
      { label: '7. I-L-E-V →', answer: 'LIVE' },
      { label: '8. T-N-W-O →', answer: 'TOWN' },
      { label: '9. L-A-S-L-M →', answer: 'SMALL' },
      { label: '10. G-E-N-E-R →', answer: 'GREEN' },
    ],
    { difficulty: 'co_ban' },
  ),

  // Vocabulary Ex 3: Odd one out
  gsMc(U11_VC, 'ta_gs_u11_vc3_01', 'Unit 11 · Vocabulary · Ex 3 (1/5): Odd one out.', [['a', 'noisy'], ['b', 'big'], ['c', 'beautiful'], ['d', 'city']], 'd', 'city là danh từ, các từ còn lại là tính từ.'),
  gsMc(U11_VC, 'ta_gs_u11_vc3_02', 'Unit 11 · Vocabulary · Ex 3 (2/5): Odd one out.', [['a', 'road'], ['b', 'street'], ['c', 'live'], ['d', 'flat']], 'c', 'live là động từ, các từ còn lại là danh từ chỉ nơi ở/đường phố.'),
  gsMc(U11_VC, 'ta_gs_u11_vc3_03', 'Unit 11 · Vocabulary · Ex 3 (3/5): Odd one out.', [['a', 'busy'], ['b', 'village'], ['c', 'mountain'], ['d', 'garden']], 'a', 'busy là tính từ, các từ còn lại là danh từ chỉ địa điểm.'),
  gsMc(U11_VC, 'ta_gs_u11_vc3_04', 'Unit 11 · Vocabulary · Ex 3 (4/5): Odd one out.', [['a', 'home'], ['b', 'come'], ['c', 'party'], ['d', 'street']], 'b', 'come là động từ, các từ còn lại là danh từ.'),
  gsMc(U11_VC, 'ta_gs_u11_vc3_05', 'Unit 11 · Vocabulary · Ex 3 (5/5): Odd one out.', [['a', 'am'], ['b', 'is'], ['c', 'where'], ['d', 'are']], 'c', 'where là từ để hỏi, các từ còn lại là động từ to be.'),

  // II. GRAMMAR — Ex 1: Fill in What / Where / How / When / Why
  gsFill(
    U11_GR,
    'ta_gs_u11_gr1',
    'Unit 11 · Grammar · Ex 1: Fill in the blanks with the suitable question words "What", "Where", "How", "When", "Why".',
    [
      { label: '1. ___ do you live? - I live on Hai Ba Trung Road.', answer: 'Where' },
      { label: "2. ___'s the town like? - It's a quiet town.", answer: 'What' },
      { label: "3. ___ are you? - I'm fine, thank you.", answer: 'How' },
      { label: "4. ___'s your sports day? - It's in September.", answer: 'When' },
      { label: '5. ___ do you like music? - Because I want to be a singer.', answer: 'Why' },
      { label: "6. ___'s your favorite subject, Nam? - It's English.", answer: 'What' },
      { label: '7. ___ does she live? - She lives in Le Lai street.', answer: 'Where' },
      { label: "8. ___'s the city like? - It's a noisy city.", answer: 'What' },
      { label: '9. ___ can it do? - It can fly.', answer: 'What' },
      { label: "10. ___'s your birthday? - It's in February.", answer: 'When' },
    ],
    { difficulty: 'co_ban' },
  ),

  // Grammar Ex 2: Circle the correct answers (10 items)
  gsMc(U11_GR, 'ta_gs_u11_gr2_01', 'Unit 11 · Grammar · Ex 2 (1/10): Where do you live? - I live ___ 9 Quang Trung street.', [['a', 'in'], ['b', 'at']], 'b', 'Trước địa chỉ có số nhà (9 Quang Trung street) dùng "at".'),
  gsMc(U11_GR, 'ta_gs_u11_gr2_02', 'Unit 11 · Grammar · Ex 2 (2/10): She ___ in a small flat with her parents.', [['a', 'lives'], ['b', 'live']], 'a', 'Chủ ngữ She (ngôi thứ 3 số ít) dùng "lives".'),
  gsMc(U11_GR, 'ta_gs_u11_gr2_03', 'Unit 11 · Grammar · Ex 2 (3/10): My grandparents live in ___ countryside.', [['a', 'a'], ['b', 'an'], ['c', 'the']], 'c', 'Cụm cố định: in the countryside.'),
  gsMc(U11_GR, 'ta_gs_u11_gr2_04', 'Unit 11 · Grammar · Ex 2 (4/10): My teacher lives ___ Hai Ba Trung Street.', [['a', 'on'], ['b', 'in']], 'b', 'Theo chương trình Global Success 4: live in + tên phố (in Hai Ba Trung Street).'),
  gsMc(U11_GR, 'ta_gs_u11_gr2_05', 'Unit 11 · Grammar · Ex 2 (5/10): They live in a big house with a beautiful garden in ___ village.', [['a', 'a'], ['b', 'the']], 'a', 'Nhắc đến lần đầu: in a village.'),
  gsMc(U11_GR, 'ta_gs_u11_gr2_06', 'Unit 11 · Grammar · Ex 2 (6/10): ___ grandparents live in a village.', [['a', 'Mine'], ['b', 'My']], 'b', 'Trước danh từ "grandparents" dùng tính từ sở hữu "My".'),
  gsMc(U11_GR, 'ta_gs_u11_gr2_07', 'Unit 11 · Grammar · Ex 2 (7/10): ___ is in a big town.', [['a', 'He'], ['b', 'You']], 'a', 'Động từ to be là "is" đi với chủ ngữ "He".'),
  gsMc(U11_GR, 'ta_gs_u11_gr2_08', 'Unit 11 · Grammar · Ex 2 (8/10): ___ the village like? - It\'s a busy village.', [['a', "Where's"], ['b', "What's"]], 'b', 'Hỏi nơi nào đó như thế nào: What\'s the ... like?'),
  gsMc(U11_GR, 'ta_gs_u11_gr2_09', 'Unit 11 · Grammar · Ex 2 (9/10): Where do you live? - ___ live in Thai Ha street.', [['a', 'I'], ['b', 'She']], 'a', 'Hỏi "you" trả lời "I", động từ "live" nguyên thể.'),
  gsMc(U11_GR, 'ta_gs_u11_gr2_10', 'Unit 11 · Grammar · Ex 2 (10/10): I live in a house. It\'s a small ___.', [['a', 'houses'], ['b', 'house']], 'b', 'Sau "a" dùng danh từ số ít "house".'),

  // Grammar Ex 3: 4-option MCQs (10 items)
  gsMc(U11_GR, 'ta_gs_u11_gr3_01', 'Unit 11 · Grammar · Ex 3 (1/10): Tom is in ___ big hotel.', [['a', 'the'], ['b', 'a'], ['c', 'an'], ['d', 'x']], 'b', 'big bắt đầu bằng phụ âm /b/ -> a big hotel.'),
  gsMc(U11_GR, 'ta_gs_u11_gr3_02', 'Unit 11 · Grammar · Ex 3 (2/10): What\'s the village like? - It\'s a quiet ___.', [['a', 'village'], ['b', 'town'], ['c', 'flat'], ['d', 'house']], 'a', 'Câu hỏi về the village -> trả lời a quiet village.'),
  gsMc(U11_GR, 'ta_gs_u11_gr3_03', 'Unit 11 · Grammar · Ex 3 (3/10): David ___ in Thang Long Street.', [['a', 'live'], ['b', 'lived'], ['c', 'lives'], ['d', 'living']], 'c', 'David là ngôi thứ 3 số ít ở hiện tại đơn -> lives.'),
  gsMc(U11_GR, 'ta_gs_u11_gr3_04', 'Unit 11 · Grammar · Ex 3 (4/10): I live in ___ house. It\'s a small house.', [['a', 'a'], ['b', 'an'], ['c', 'x'], ['d', 'the']], 'a', 'house bắt đầu bằng phụ âm /h/ -> a house.'),
  gsMc(U11_GR, 'ta_gs_u11_gr3_05', 'Unit 11 · Grammar · Ex 3 (5/10): ___ live in a small flat.', [['a', 'It'], ['b', 'She'], ['c', 'He'], ['d', 'I']], 'd', 'Động từ "live" nguyên thể đi với chủ ngữ "I".'),
  gsMc(U11_GR, 'ta_gs_u11_gr3_06', 'Unit 11 · Grammar · Ex 3 (6/10): Where ___ she live? - She lives at 81 Tran Hung Dao Street.', [['a', 'did'], ['b', 'do'], ['c', 'does'], ['d', "don't"]], 'c', 'Hỏi với chủ ngữ "she" ở hiện tại đơn dùng trợ động từ "does".'),
  gsMc(U11_GR, 'ta_gs_u11_gr3_07', 'Unit 11 · Grammar · Ex 3 (7/10): Le Lai Street is ___ busy.', [['a', 'too'], ['b', 'very'], ['c', 'to'], ['d', 'much']], 'b', 'Trạng từ chỉ mức độ trước tính từ: very busy.'),
  gsMc(U11_GR, 'ta_gs_u11_gr3_08', 'Unit 11 · Grammar · Ex 3 (8/10): He is ___ a villa near a big hotel.', [['a', 'in'], ['b', 'on'], ['c', 'at'], ['d', 'with']], 'a', 'Ở trong một ngôi biệt thự: in a villa.'),
  gsMc(U11_GR, 'ta_gs_u11_gr3_09', 'Unit 11 · Grammar · Ex 3 (9/10): ___ friend lives in a small village.', [['a', 'Mine'], ['b', 'I'], ['c', "I'm"], ['d', 'My']], 'd', 'Trước danh từ "friend" dùng tính từ sở hữu "My".'),
  gsMc(U11_GR, 'ta_gs_u11_gr3_10', 'Unit 11 · Grammar · Ex 3 (10/10): I ___ in a big city.', [['a', 'am live'], ['b', 'lives'], ['c', 'live'], ['d', 'living']], 'c', 'Chủ ngữ "I" đi với động từ nguyên thể "live".'),

  // Grammar Ex 4: Correct the mistake
  gsFill(
    U11_GR,
    'ta_gs_u11_gr4',
    'Unit 11 · Grammar · Ex 4: Find and correct the mistake in each sentence (format: wrong -> right, or write the correct word).',
    [
      { label: '1. Where does you live? - I live in Quang Trung Road.', answer: 'does -> do', accepted: ['do', 'does → do'] },
      { label: "2. What's the street like? - It's an busy street.", answer: 'an -> a', accepted: ['a', 'an → a'] },
      { label: '3. I lives in a big city.', answer: 'lives -> live', accepted: ['live', 'lives → live'] },
      { label: '4. Tom are in a big hotel.', answer: 'are -> is', accepted: ['is', 'are → is'] },
      { label: '5. On the weekend, I visit my parents.', answer: 'On -> At', accepted: ['At', 'On → At'] },
      { label: '6. At the weekend, I visited my parents.', answer: 'visited -> visit', accepted: ['visit', 'visited → visit'] },
      { label: '7. Where do you live? - I live at London Road.', answer: 'at -> in', accepted: ['in', 'on', 'at → in', 'at -> on'] },
      { label: '8. It are a quiet street.', answer: 'are -> is', accepted: ['is', 'are → is'] },
      { label: '9. A village is quiet and beautiful.', answer: 'A -> The', accepted: ['The', 'A → The'] },
      { label: '10. They live in a big house in a beautiful garden in a village.', answer: 'in a beautiful garden -> with a beautiful garden', accepted: ['in -> with', 'with', 'in → with', 'with a beautiful garden'] },
    ],
    { difficulty: 'van_dung' },
  ),

  // III. READING — Ex 1: Match questions with answers (10 pairs)
  gsMatch(
    U11_RD,
    'ta_gs_u11_rd1',
    'Unit 11 · Reading · Ex 1: Match the questions with the suitable answers.',
    [
      { leftText: "1. What's your name?", rightText: "My name's Anna." },
      { leftText: '2. Were you in the countryside last weekend?', rightText: "No, I wasn't. I was in the mountains." },
      { leftText: "3. When's your sports day?", rightText: "It's in October." },
      { leftText: '4. Why do you like English?', rightText: 'Because I want to be an English teacher.' },
      { leftText: '5. Where do you live?', rightText: 'I live in Nguyen Chi Thanh Street.' },
      { leftText: "6. What's the street like?", rightText: "It's a noisy street." },
      { leftText: '7. How old are you?', rightText: "I'm 10 years old." },
      { leftText: '8. What day is it today?', rightText: "It's Friday." },
      { leftText: '9. Where does she live?', rightText: 'She lives at 18 Tran Hung Dao Street.' },
      { leftText: '10. What do you want to drink?', rightText: 'I want some lemonade.' },
    ],
    { leftColumnTitle: 'Questions', rightColumnTitle: 'Answers' },
  ),

  // Reading Ex 2: Word box cloze
  gsFill(
    U11_RD,
    'ta_gs_u11_rd2',
    'Unit 11 · Reading · Ex 2: Fill in the blanks with the suitable words in the box: [ my | is | hometown | playgrounds | comfortable ].',
    [
      { label: 'Blank (1):', answer: 'hometown' },
      { label: 'Blank (2):', answer: 'is' },
      { label: 'Blank (3):', answer: 'playgrounds' },
      { label: 'Blank (4):', answer: 'comfortable' },
      { label: 'Blank (5):', answer: 'my' },
    ],
    {
      contextPassage:
        "My (1) ___ is a special place because it is where I grew up and where most of my friends and family live. It (2) ___ also a small and friendly community. I love to explore my town's different parks, (3) ___, and local shops. There is always something new to discover, and I feel safe and (4) ___ walking around. I am so grateful to have grown up in such a warm and welcoming place, and I will always cherish my memories of (5) ___ hometown.",
    },
  ),

  // Reading Ex 3: True/False — JOHN'S CITY
  gsTrueFalse(
    U11_RD,
    'ta_gs_u11_rd3',
    'Unit 11 · Reading · Ex 3: Read the text "JOHN\'S CITY" and decide if each statement is True (T) or False (F).',
    "JOHN'S CITY\nMy city is a beautiful place to live! There are tall buildings, parks with big trees, and many people walking around. I love going to the playground to swing and slide with my friends. We can also go to the library to read books or go to the museum to learn about history. Sometimes, we even go to the zoo to see various animals. In my city, there's always something fun to do!",
    [
      ['His city is a boring place to live.', false, 'Trong bài: "My city is a beautiful place to live!" và "there\'s always something fun to do!".'],
      ['There are tall buildings, parks with big trees, and many people walking around.', true, 'Đúng theo câu thứ hai của bài đọc.'],
      ['He loves going to the playground to swing and slide with his sisters.', false, 'Trong bài ghi "with my friends", không phải "sisters".'],
      ['He can also go to the library to read books or go to the museum to learn about history.', true, 'Đúng theo nội dung đoạn văn.'],
      ["In his city, there's always something fun to do!", true, 'Đúng theo câu cuối bài đọc.'],
    ],
  ),

  // IV. WRITING — Ex 1 Task 1 & Task 2
  gsFill(
    U11_WR,
    'ta_gs_u11_wr1_t1',
    'Unit 11 · Writing · Ex 1 (Task 1): Write questions and answers using the information given. (Example: busy / street → What\'s the street like? - It\'s a busy street.)',
    [
      { label: '1. quiet / village', answer: "What's the village like? - It's a quiet village.", accepted: ["What is the village like? - It is a quiet village."] },
      { label: '2. noisy / road', answer: "What's the road like? - It's a noisy road.", accepted: ["What is the road like? - It is a noisy road."] },
      { label: '3. big / city', answer: "What's the city like? - It's a big city.", accepted: ["What is the city like? - It is a big city."] },
      { label: '4. big / town', answer: "What's the town like? - It's a big town.", accepted: ["What is the town like? - It is a big town."] },
      { label: '5. small / house', answer: "What's the house like? - It's a small house.", accepted: ["What is the house like? - It is a small house."] },
      { label: '6. modern / city', answer: "What's the city like? - It's a modern city.", accepted: ["What is the city like? - It is a modern city."] },
      { label: '7. big / hotel', answer: "What's the hotel like? - It's a big hotel.", accepted: ["What is the hotel like? - It is a big hotel."] },
      { label: '8. beautiful / garden', answer: "What's the garden like? - It's a beautiful garden.", accepted: ["What is the garden like? - It is a beautiful garden."] },
      { label: '9. big / flat', answer: "What's the flat like? - It's a big flat.", accepted: ["What is the flat like? - It is a big flat."] },
      { label: '10. crowded / street', answer: "What's the street like? - It's a crowded street.", accepted: ["What is the street like? - It is a crowded street."] },
    ],
  ),
  gsFill(
    U11_WR,
    'ta_gs_u11_wr1_t2',
    'Unit 11 · Writing · Ex 1 (Task 2): Write questions and answers using the information given. (Example: you / in Tran Hung Dao Street → Where do you live? - I live in Tran Hung Dao Street.)',
    [
      { label: '1. he / in Quang Trung Street', answer: 'Where does he live? - He lives in Quang Trung Street.' },
      { label: '2. Linda / at 17 Quang Trung Street', answer: 'Where does Linda live? - She lives at 17 Quang Trung Street.', accepted: ['Where does Linda live? - Linda lives at 17 Quang Trung Street.'] },
      { label: '3. they / at 35 Green Street', answer: 'Where do they live? - They live at 35 Green Street.' },
      { label: '4. she / in Tran Phu Street', answer: 'Where does she live? - She lives in Tran Phu Street.' },
      { label: '5. Tom / in London Road', answer: 'Where does Tom live? - Tom lives in London Road.', accepted: ['Where does Tom live? - He lives in London Road.'] },
      { label: '6. May / in Thai Ha Street', answer: 'Where does May live? - May lives in Thai Ha Street.', accepted: ['Where does May live? - She lives in Thai Ha Street.'] },
      { label: '7. Hoa and Long / in Hai Ba Trung Street', answer: 'Where do Hoa and Long live? - They live in Hai Ba Trung Street.' },
      { label: '8. he / in Thang Long Street', answer: 'Where does he live? - He lives in Thang Long Street.' },
      { label: '9. they / in Le Lai Street', answer: 'Where do they live? - They live in Le Lai Street.' },
      { label: '10. he / at 1012 Thanh Xuan Street', answer: 'Where does he live? - He lives at 1012 Thanh Xuan Street.' },
    ],
  ),

  // Writing Ex 2: Sentence Order (10 items)
  gsOrder(U11_WR, 'ta_gs_u11_wr2_01', 'Unit 11 · Writing · Ex 2 (1/10): Put the words/phrases in the correct order to make a complete sentence.', ['a', 'My', 'village.', 'live', 'grandparents', 'in'], 'My grandparents live in a village.'),
  gsOrder(U11_WR, 'ta_gs_u11_wr2_02', 'Unit 11 · Writing · Ex 2 (2/10): Put the words/phrases in the correct order to make a complete sentence.', ['like?', 'street', "What's", 'the', '-', 'noisy', "It's", 'street.', 'a'], "What's the street like? - It's a noisy street."),
  gsOrder(U11_WR, 'ta_gs_u11_wr2_03', 'Unit 11 · Writing · Ex 2 (3/10): Put the words/phrases in the correct order to make a complete sentence.', ['in a village.', 'a beautiful garden', 'live', 'in a big house', 'They', 'with'], 'They live in a big house with a beautiful garden in a village.'),
  gsOrder(U11_WR, 'ta_gs_u11_wr2_04', 'Unit 11 · Writing · Ex 2 (4/10): Put the words/phrases in the correct order to make a complete sentence.', ['party', 'on Friday.', 'My birthday', 'is', 'my party?', 'Can', 'come to', 'you', '-', 'can.', 'I', 'Yes,'], 'My birthday party is on Friday. Can you come to my party? - Yes, I can.'),
  gsOrder(U11_WR, 'ta_gs_u11_wr2_05', 'Unit 11 · Writing · Ex 2 (5/10): Put the words/phrases in the correct order to make a complete sentence.', ['lives in', 'her parents.', 'with', 'a small flat', 'She'], 'She lives in a small flat with her parents.'),
  gsOrder(U11_WR, 'ta_gs_u11_wr2_06', 'Unit 11 · Writing · Ex 2 (6/10): Put the words/phrases in the correct order to make a complete sentence.', ['live', 'My', 'in the countryside.', 'grandparents'], 'My grandparents live in the countryside.'),
  gsOrder(U11_WR, 'ta_gs_u11_wr2_07', 'Unit 11 · Writing · Ex 2 (7/10): Put the words/phrases in the correct order to make a complete sentence.', ['my parents.', 'visit', 'At the weekend,', 'I'], 'At the weekend, I visit my parents.'),
  gsOrder(U11_WR, 'ta_gs_u11_wr2_08', 'Unit 11 · Writing · Ex 2 (8/10): Put the words/phrases in the correct order to make a complete sentence.', ['do', 'Where', 'live?', 'you', '-', 'live', 'in London Road.', 'I'], 'Where do you live? - I live in London Road.'),
  gsOrder(U11_WR, 'ta_gs_u11_wr2_09', 'Unit 11 · Writing · Ex 2 (9/10): Put the words/phrases in the correct order to make a complete sentence.', ['quiet', 'and', 'The', 'beautiful.', 'is', 'village'], 'The village is quiet and beautiful.'),
  gsOrder(U11_WR, 'ta_gs_u11_wr2_10', 'Unit 11 · Writing · Ex 2 (10/10): Put the words/phrases in the correct order to make a complete sentence.', ['house.', 'I', 'in', 'live', 'a', 'a', 'house.', "It's", 'small'], "I live in a house. It's a small house."),
];

// =============================================================================
// UNIT 12: JOBS
// =============================================================================
const U12_PH = s('ta_gs_u12', 'ta_gs_u12_phonetics', 'ta_gs_exam_u12');
const U12_VC = s('ta_gs_u12', 'ta_gs_u12_vocab', 'ta_gs_exam_u12');
const U12_GR = s('ta_gs_u12', 'ta_gs_u12_grammar', 'ta_gs_exam_u12');
const U12_RD = s('ta_gs_u12', 'ta_gs_u12_reading', 'ta_gs_exam_u12');
const U12_WR = s('ta_gs_u12', 'ta_gs_u12_writing', 'ta_gs_exam_u12');

const UNIT_12: GsQuestionList = [
  // PART 1. PHONETICS — Ex 1: Write AR or ER (10 pictures)
  gsLetterBlank(U12_PH, 'ta_gs_u12_ph1_01', 'Unit 12 · Phonetics · Ex 1 (1/10): Look at the picture and write AR or ER to complete the word.', 'P _ _ K', 'PARK', { imageSlug: 'park', imageCaption: 'Công viên' }),
  gsLetterBlank(U12_PH, 'ta_gs_u12_ph1_02', 'Unit 12 · Phonetics · Ex 1 (2/10): Look at the picture and write AR or ER to complete the word.', 'DESS _ _ T', 'DESSERT', { imageSlug: 'dessert', imageCaption: 'Món tráng miệng' }),
  gsLetterBlank(U12_PH, 'ta_gs_u12_ph1_03', 'Unit 12 · Phonetics · Ex 1 (3/10): Look at the picture and write AR or ER to complete the word.', 'P _ _ SON', 'PERSON', { imageSlug: 'person', imageCaption: 'Con người' }),
  gsLetterBlank(U12_PH, 'ta_gs_u12_ph1_04', 'Unit 12 · Phonetics · Ex 1 (4/10): Look at the picture and write AR or ER to complete the word.', 'F _ _ M', 'FARM', { imageSlug: 'farm', imageCaption: 'Nông trại' }),
  gsLetterBlank(U12_PH, 'ta_gs_u12_ph1_05', 'Unit 12 · Phonetics · Ex 1 (5/10): Look at the picture and write AR or ER to complete the word.', 'N _ _ VOUS', 'NERVOUS', { imageSlug: 'nervous', imageCaption: 'Lo lắng, hồi hộp' }),
  gsLetterBlank(U12_PH, 'ta_gs_u12_ph1_06', 'Unit 12 · Phonetics · Ex 1 (6/10): Look at the picture and write AR or ER to complete the word.', 'ST _ _', 'STAR', { imageSlug: 'star', imageCaption: 'Ngôi sao' }),
  gsLetterBlank(U12_PH, 'ta_gs_u12_ph1_07', 'Unit 12 · Phonetics · Ex 1 (7/10): Look at the picture and write AR or ER to complete the word.', '_ _ MY', 'ARMY', { imageSlug: 'army', imageCaption: 'Quân đội / Chú bộ đội' }),
  gsLetterBlank(U12_PH, 'ta_gs_u12_ph1_08', 'Unit 12 · Phonetics · Ex 1 (8/10): Look at the picture and write AR or ER to complete the word.', 'V _ _ B', 'VERB', { imageSlug: 'verb', imageCaption: 'Động từ (hành động)' }),
  gsLetterBlank(U12_PH, 'ta_gs_u12_ph1_09', 'Unit 12 · Phonetics · Ex 1 (9/10): Look at the picture and write AR or ER to complete the word.', 'S _ _ VE', 'SERVE', { imageSlug: 'serve', imageCaption: 'Phục vụ' }),
  gsLetterBlank(U12_PH, 'ta_gs_u12_ph1_10', 'Unit 12 · Phonetics · Ex 1 (10/10): Look at the picture and write AR or ER to complete the word.', 'G _ _ DEN', 'GARDEN', { imageSlug: 'garden', imageCaption: 'Khu vườn' }),

  // Phonetics Ex 2: Drag-sort /ɑː/ vs /ɜː/
  gsDragSort(
    U12_PH,
    'ta_gs_u12_ph2',
    'Unit 12 · Phonetics · Ex 2: Sort the words into the correct /ɑː/ or /ɜː/ sound group.',
    'Sort the words by the sound of the underlined letters: /ɑː/ or /ɜː/.',
    [
      { id: 'ar_sound', label: 'Sound /ɑː/', description: 'Long /ɑː/ sound', words: ['d<u>a</u>nce', 'cl<u>a</u>ss', '<u>a</u>fternoon'] },
      { id: 'er_sound', label: 'Sound /ɜː/', description: 'Long /ɜː/ sound', words: ['l<u>ear</u>n', 'f<u>ir</u>m', 'b<u>ir</u>d'] },
    ],
  ),

  // Phonetics Ex 3: Different sound
  gsMc(U12_PH, 'ta_gs_u12_ph3_01', 'Unit 12 · Phonetics · Ex 3 (1/5): Find the word which has a different sound in the part underlined.', [['a', 'b<u>a</u>th'], ['b', 'cl<u>a</u>ss'], ['c', 'f<u>a</u>st'], ['d', '<u>ea</u>rn']], 'd', 'earn phát âm /ɜː/, các từ còn lại phát âm /ɑː/.'),
  gsMc(U12_PH, 'ta_gs_u12_ph3_02', 'Unit 12 · Phonetics · Ex 3 (2/5): Find the word which has a different sound in the part underlined.', [['a', 'd<u>ar</u>k'], ['b', 'm<u>ar</u>ch'], ['c', '<u>ar</u>tist'], ['d', 'dess<u>er</u>t']], 'd', 'dessert phát âm /ɜː/, các từ còn lại phát âm /ɑː/.'),
  gsMc(U12_PH, 'ta_gs_u12_ph3_03', 'Unit 12 · Phonetics · Ex 3 (3/5): Find the word which has a different sound in the part underlined.', [['a', 'univ<u>er</u>sity'], ['b', 'n<u>er</u>vous'], ['c', 'lett<u>er</u>'], ['d', 'h<u>er</u>']], 'c', 'letter phát âm /ə/ ở âm tiết cuối, các từ còn lại phát âm /ɜː/.'),
  gsMc(U12_PH, 'ta_gs_u12_ph3_04', 'Unit 12 · Phonetics · Ex 3 (4/5): Find the word which has a different sound in the part underlined.', [['a', '<u>e</u>ngineer'], ['b', '<u>ea</u>rn'], ['c', '<u>ea</u>rth'], ['d', '<u>ea</u>rly']], 'a', 'engineer phát âm /e/, các từ còn lại phát âm /ɜː/.'),
  gsMc(U12_PH, 'ta_gs_u12_ph3_05', 'Unit 12 · Phonetics · Ex 3 (5/5): Find the word which has a different sound in the part underlined.', [['a', 'c<u>ar</u>'], ['b', 'p<u>ar</u>k'], ['c', 'c<u>a</u>tch'], ['d', 'c<u>ar</u>pet']], 'c', 'catch phát âm /æ/, các từ còn lại phát âm /ɑː/.'),

  // PART 2. I. VOCABULARY — Ex 1 (6 pictures)
  gsLetterBlank(U12_VC, 'ta_gs_u12_vc1_01', 'Unit 12 · Vocabulary · Ex 1 (1/6): Look at the picture and fill in the missing letters to complete the word.', 'N _ _ _ _', 'NURSE', { imageSlug: 'nurse', imageCaption: 'Y tá' }),
  gsLetterBlank(U12_VC, 'ta_gs_u12_vc1_02', 'Unit 12 · Vocabulary · Ex 1 (2/6): Look at the picture and fill in the missing letters to complete the word.', 'F _ _ _ _ _', 'FARMER', { imageSlug: 'farmer', imageCaption: 'Nông dân' }),
  gsLetterBlank(U12_VC, 'ta_gs_u12_vc1_03', 'Unit 12 · Vocabulary · Ex 1 (3/6): Look at the picture and fill in the missing letters to complete the word.', 'G _ _ _ _ _ _ _', 'GARDENER', { imageSlug: 'gardener', imageCaption: 'Người làm vườn' }),
  gsLetterBlank(U12_VC, 'ta_gs_u12_vc1_04', 'Unit 12 · Vocabulary · Ex 1 (4/6): Look at the picture and fill in the missing letters to complete the word.', 'P _ _ _ _', 'PHOTO', { imageSlug: 'photo', imageCaption: 'Chụp ảnh / Bức ảnh' }),
  gsLetterBlank(U12_VC, 'ta_gs_u12_vc1_05', 'Unit 12 · Vocabulary · Ex 1 (5/6): Look at the picture and fill in the missing letters to complete the word.', 'W _ _ _ _ _', 'WORKER', { imageSlug: 'worker', imageCaption: 'Công nhân' }),
  gsLetterBlank(U12_VC, 'ta_gs_u12_vc1_06', 'Unit 12 · Vocabulary · Ex 1 (6/6): Look at the picture and fill in the missing letters to complete the word.', 'F _ _ _ _ _', 'FAMILY', { imageSlug: 'family', imageCaption: 'Gia đình' }),

  // Vocabulary Ex 2: Reorder letters
  gsFill(
    U12_VC,
    'ta_gs_u12_vc2',
    'Unit 12 · Vocabulary · Ex 2: Reorder the letters to make the correct words.',
    [
      { label: '1. J-B-O →', answer: 'JOB' },
      { label: '2. A-M-L-Y-I-F →', answer: 'FAMILY' },
      { label: '3. P-O-L-E-P-E →', answer: 'PEOPLE' },
      { label: '4. T-E-R-O-M-H →', answer: 'MOTHER' },
      { label: '5. S-T-E-S-I-R →', answer: 'SISTER' },
      { label: '6. A-R-F-M →', answer: 'FARM' },
      { label: '7. H-M-O-E →', answer: 'HOME' },
      { label: '8. N-U-E-S-R →', answer: 'NURSE' },
      { label: '9. P-L-I-U-P →', answer: 'PUPIL' },
      { label: '10. W-K-O-R →', answer: 'WORK' },
    ],
    { difficulty: 'co_ban' },
  ),

  // Vocabulary Ex 3: Odd one out
  gsMc(U12_VC, 'ta_gs_u12_vc3_01', 'Unit 12 · Vocabulary · Ex 3 (1/5): Odd one out.', [['a', 'Accountant'], ['b', 'Job'], ['c', 'Lawyer'], ['d', 'Teacher']], 'b', 'Job là danh từ chung "nghề nghiệp", các từ còn lại là tên nghề cụ thể.'),
  gsMc(U12_VC, 'ta_gs_u12_vc3_02', 'Unit 12 · Vocabulary · Ex 3 (2/5): Odd one out.', [['a', 'Hotel'], ['b', 'Restaurant'], ['c', 'Office'], ['d', 'Postman']], 'd', 'Postman là người/nghề nghiệp, các từ còn lại là địa điểm làm việc.'),
  gsMc(U12_VC, 'ta_gs_u12_vc3_03', 'Unit 12 · Vocabulary · Ex 3 (3/5): Odd one out.', [['a', 'Eat'], ['b', 'Walk'], ['c', 'Factory'], ['d', 'Work']], 'c', 'Factory là danh từ chỉ nơi làm việc, các từ còn lại là động từ.'),
  gsMc(U12_VC, 'ta_gs_u12_vc3_04', 'Unit 12 · Vocabulary · Ex 3 (4/5): Odd one out.', [['a', 'Clothes'], ['b', 'Tidy'], ['c', 'Run'], ['d', 'Teach']], 'a', 'Clothes là danh từ, các từ còn lại là động từ.'),
  gsMc(U12_VC, 'ta_gs_u12_vc3_05', 'Unit 12 · Vocabulary · Ex 3 (5/5): Odd one out.', [['a', 'Milk'], ['b', 'Biscuit'], ['c', 'Sausage'], ['d', 'Table']], 'd', 'Table là đồ vật, các từ còn lại là đồ ăn/thức uống.'),

  // II. GRAMMAR — Ex 1: Choose correct verb form (10 items)
  gsMc(U12_GR, 'ta_gs_u12_gr1_01', 'Unit 12 · Grammar · Ex 1 (1/10): They ___ to the supermarket on foot.', [['a', 'go'], ['b', 'goes']], 'a', 'Chủ ngữ They (số nhiều) dùng "go".'),
  gsMc(U12_GR, 'ta_gs_u12_gr1_02', 'Unit 12 · Grammar · Ex 1 (2/10): My mother ___ the household chores.', [['a', 'do'], ['b', 'does']], 'b', 'Chủ ngữ My mother (ngôi thứ 3 số ít) dùng "does".'),
  gsMc(U12_GR, 'ta_gs_u12_gr1_03', 'Unit 12 · Grammar · Ex 1 (3/10): This student ___ an essay every evening.', [['a', 'write'], ['b', 'writes']], 'b', 'This student (số ít) dùng "writes".'),
  gsMc(U12_GR, 'ta_gs_u12_gr1_04', 'Unit 12 · Grammar · Ex 1 (4/10): Tom\'s parents ___ him to school on Mondays.', [['a', 'take'], ['b', 'takes']], 'a', 'Tom\'s parents (số nhiều) dùng "take".'),
  gsMc(U12_GR, 'ta_gs_u12_gr1_05', 'Unit 12 · Grammar · Ex 1 (5/10): The women ___ their hair in the morning.', [['a', 'brush'], ['b', 'brushes']], 'a', 'The women (số nhiều) dùng "brush".'),
  gsMc(U12_GR, 'ta_gs_u12_gr1_06', 'Unit 12 · Grammar · Ex 1 (6/10): I ___ at 7 a.m. every morning.', [['a', 'get up'], ['b', 'gets up']], 'a', 'Chủ ngữ I dùng động từ nguyên thể "get up".'),
  gsMc(U12_GR, 'ta_gs_u12_gr1_07', 'Unit 12 · Grammar · Ex 1 (7/10): We sometimes ___ badminton together.', [['a', 'play'], ['b', 'plays']], 'a', 'Chủ ngữ We dùng "play".'),
  gsMc(U12_GR, 'ta_gs_u12_gr1_08', 'Unit 12 · Grammar · Ex 1 (8/10): Mary rarely ___ the tree.', [['a', 'water'], ['b', 'waters']], 'b', 'Mary (ngôi thứ 3 số ít) dùng "waters".'),
  gsMc(U12_GR, 'ta_gs_u12_gr1_09', 'Unit 12 · Grammar · Ex 1 (9/10): My friends ___ to go fishing.', [['a', 'like'], ['b', 'likes']], 'a', 'My friends (số nhiều) dùng "like".'),
  gsMc(U12_GR, 'ta_gs_u12_gr1_10', 'Unit 12 · Grammar · Ex 1 (10/10): I ___ my house at 8 p.m.', [['a', 'clean'], ['b', 'cleans']], 'a', 'Chủ ngữ I dùng "clean".'),

  // Grammar Ex 2: 4-option MCQs (10 items)
  gsMc(U12_GR, 'ta_gs_u12_gr2_01', 'Unit 12 · Grammar · Ex 2 (1/10): Be quiet! You ___ too noisy.', [['a', 'am'], ['b', 'are'], ['c', 'were'], ['d', 'is']], 'b', 'Chủ ngữ You ở hiện tại dùng "are".'),
  gsMc(U12_GR, 'ta_gs_u12_gr2_02', 'Unit 12 · Grammar · Ex 2 (2/10): I ___ in class 5A.', [['a', 'am not'], ['b', "aren't"], ['c', 'were not'], ['d', "isn't"]], 'a', 'Chủ ngữ I đi với "am not".'),
  gsMc(U12_GR, 'ta_gs_u12_gr2_03', 'Unit 12 · Grammar · Ex 2 (3/10): ___ your father work in a factory? - Yes, he ___.', [['a', 'Do - do'], ['b', 'Do - does'], ['c', 'Does - do'], ['d', 'Does - does']], 'd', 'your father là ngôi thứ 3 số ít -> Does ...? Yes, he does.'),
  gsMc(U12_GR, 'ta_gs_u12_gr2_04', 'Unit 12 · Grammar · Ex 2 (4/10): Sam doesn\'t often ___ junk food.', [['a', 'play'], ['b', 'eat'], ['c', 'ate'], ['d', 'takes']], 'b', 'Sau doesn\'t dùng động từ nguyên thể; ăn đồ ăn vặt là "eat junk food".'),
  gsMc(U12_GR, 'ta_gs_u12_gr2_05', 'Unit 12 · Grammar · Ex 2 (5/10): Jim usually ___ a cup of hot milk before bedtime.', [['a', 'drink'], ['b', 'drinks'], ['c', 'drinking'], ['d', 'drinkes']], 'b', 'Jim là số ít ở hiện tại đơn -> drinks.'),
  gsMc(U12_GR, 'ta_gs_u12_gr2_06', 'Unit 12 · Grammar · Ex 2 (6/10): We ___ some cats.', [['a', 'have'], ['b', 'has'], ['c', 'having'], ['d', 'has had']], 'a', 'Chủ ngữ We đi với "have".'),
  gsMc(U12_GR, 'ta_gs_u12_gr2_07', 'Unit 12 · Grammar · Ex 2 (7/10): The children go to school ___ Saturday.', [['a', 'by'], ['b', 'in'], ['c', 'at'], ['d', 'on']], 'd', 'Trước thứ trong tuần dùng giới từ "on".'),
  gsMc(U12_GR, 'ta_gs_u12_gr2_08', 'Unit 12 · Grammar · Ex 2 (8/10): Kim speaks Chinese very ___.', [['a', 'good'], ['b', 'well'], ['c', 'better'], ['d', 'best']], 'b', 'Bổ nghĩa cho động từ "speaks" dùng trạng từ "well".'),
  gsMc(U12_GR, 'ta_gs_u12_gr2_09', 'Unit 12 · Grammar · Ex 2 (9/10): Linda ___ long black hair.', [['a', 'have'], ['b', 'has'], ['c', 'is'], ['d', 'had']], 'b', 'Linda là ngôi thứ 3 số ít -> has.'),
  gsMc(U12_GR, 'ta_gs_u12_gr2_10', 'Unit 12 · Grammar · Ex 2 (10/10): My father flies to New York ___ a year.', [['a', 'two'], ['b', 'second'], ['c', 'twice'], ['d', 'double']], 'c', 'Hai lần một năm: twice a year.'),

  // Grammar Ex 3: Circle the correct answers (10 items)
  gsMc(U12_GR, 'ta_gs_u12_gr3_01', 'Unit 12 · Grammar · Ex 3 (1/10): What ___ your father do? - He\'s a policeman.', [['a', 'do'], ['b', 'does']], 'b', 'Chủ ngữ your father số ít dùng "does".'),
  gsMc(U12_GR, 'ta_gs_u12_gr3_02', 'Unit 12 · Grammar · Ex 3 (2/10): My sister is ___ nurse.', [['a', 'an'], ['b', 'a']], 'b', 'nurse bắt đầu bằng phụ âm /n/ -> a nurse.'),
  gsMc(U12_GR, 'ta_gs_u12_gr3_03', 'Unit 12 · Grammar · Ex 3 (3/10): He ___ on a farm.', [['a', 'work'], ['b', 'works']], 'b', 'Chủ ngữ He dùng "works".'),
  gsMc(U12_GR, 'ta_gs_u12_gr3_04', 'Unit 12 · Grammar · Ex 3 (4/10): ___ sister is a nurse.', [['a', 'I'], ['b', 'My']], 'b', 'Trước danh từ sister dùng tính từ sở hữu "My".'),
  gsMc(U12_GR, 'ta_gs_u12_gr3_05', 'Unit 12 · Grammar · Ex 3 (5/10): Look ___ the photo of my family.', [['a', 'in'], ['b', 'at']], 'b', 'Cụm động từ: look at (nhìn vào).'),
  gsMc(U12_GR, 'ta_gs_u12_gr3_06', 'Unit 12 · Grammar · Ex 3 (6/10): ___ does Linda do? - She\'s a teacher.', [['a', 'What'], ['b', 'When']], 'a', 'Hỏi nghề nghiệp: What does ... do?'),
  gsMc(U12_GR, 'ta_gs_u12_gr3_07', 'Unit 12 · Grammar · Ex 3 (7/10): His mother ___ a singer.', [['a', 'are'], ['b', 'is']], 'b', 'His mother là số ít dùng "is".'),
  gsMc(U12_GR, 'ta_gs_u12_gr3_08', 'Unit 12 · Grammar · Ex 3 (8/10): I am a ___. I study at a primary school.', [['a', 'teacher'], ['b', 'pupil']], 'b', '"I study at a primary school" -> pupil (học sinh tiểu học).'),
  gsMc(U12_GR, 'ta_gs_u12_gr3_09', 'Unit 12 · Grammar · Ex 3 (9/10): Her father is an ___.', [['a', 'engineer'], ['b', 'doctor']], 'a', 'Mạo từ "an" đứng trước nguyên âm -> an engineer.'),
  gsMc(U12_GR, 'ta_gs_u12_gr3_10', 'Unit 12 · Grammar · Ex 3 (10/10): Where does she work? - She ___ at a nursing home.', [['a', 'work'], ['b', 'works']], 'b', 'Chủ ngữ She dùng "works".'),

  // Grammar Ex 4: Find and correct mistakes
  gsFill(
    U12_GR,
    'ta_gs_u12_gr4',
    'Unit 12 · Grammar · Ex 4: Find and correct the mistake in each sentence.',
    [
      { label: '1. What does he work? - He works on a farm.', answer: 'What -> Where', accepted: ['Where', 'What → Where'] },
      { label: "2. What does your father do? - He's an policeman.", answer: 'an -> a', accepted: ['a', 'an → a'] },
      { label: "3. What do Linda do? - She's a teacher.", answer: 'do -> does', accepted: ['What do -> What does', 'does', 'do → does'] },
      { label: "4. What does you grandfather do? - He's a gardener.", answer: 'you -> your', accepted: ['your', 'you → your'] },
      { label: "5. What does he do? - He's an actress.", answer: 'actress -> actor', accepted: ['actor', 'actress → actor'] },
      { label: '6. I studies at a primary school.', answer: 'studies -> study', accepted: ['study', 'studies → study'] },
      { label: '7. We study on school.', answer: 'on -> at', accepted: ['at', 'on → at'] },
      { label: '8. My brother and I are pupil.', answer: 'pupil -> pupils', accepted: ['pupils', 'pupil → pupils'] },
      { label: '9. He work on a farm.', answer: 'work -> works', accepted: ['works', 'work → works'] },
      { label: '10. She father is an engineer.', answer: 'She -> Her', accepted: ['Her', 'She → Her'] },
    ],
  ),

  // III. READING — Ex 1: Word box with colorful teacher illustration
  gsFill(
    U12_RD,
    'ta_gs_u12_rd1',
    'Unit 12 · Reading · Ex 1: Read the text and fill in the blanks with the suitable words: [ teacher | relationships | between | language | dream ].',
    [
      { label: 'Blank (1):', answer: 'dream' },
      { label: 'Blank (2):', answer: 'teacher' },
      { label: 'Blank (3):', answer: 'relationships' },
      { label: 'Blank (4):', answer: 'between' },
      { label: 'Blank (5):', answer: 'language' },
    ],
    {
      imageSlug: 'u12_teacher_board',
      imageCaption: 'Cô giáo đứng trước bảng "Back to school"',
      contextPassage:
        'Each person has a (1) ___ to pursue. To me, I want to be a teacher when I grow up. First, a (2) ___ has wide knowledge about many subjects to make her best effort to teach the student. Second, being a teacher, one can learn from themselves, society, and social (3) ___. A good teacher knows how to balance virtues (4) ___ teacher and student. Third, knowledge is limitless. Shortly, I hope to be an English teacher to bring a popular foreign (5) ___ to students in isolated areas. Since everyone is born fair, all the students have a right to go to school and learn from their friends and teachers. Despite the challenge of the job, I always choose to pursue my dream.',
    },
  ),

  // Reading Ex 2: Match dialogue blanks (Nancy & John)
  gsMatch(
    U12_RD,
    'ta_gs_u12_rd2',
    'Unit 12 · Reading · Ex 2: Match each blank (1)–(5) with the suitable sentence to complete the dialogue between Nancy and John.',
    [
      { leftText: 'Blank (1) — Nancy', rightText: 'Hi. It is good to see you, John.' },
      { leftText: 'Blank (2) — Nancy', rightText: "Yes, the last time we saw each other was New Year's Eve. What do you do?" },
      { leftText: 'Blank (3) — Nancy', rightText: "I'm a dancer. How about your mother? What does she do?" },
      { leftText: 'Blank (4) — John', rightText: 'What does your brother do?' },
      { leftText: 'Blank (5) — Nancy', rightText: 'He works in a store near here.' },
    ],
    {
      contextPassage:
        'Nancy: (1) ___\nJohn: Same here, Nancy. It has been a long time since I last saw you.\nNancy: (2) ___\nJohn: I\'m a singer. What do you do, Nancy?\nNancy: (3) ___\nJohn: She\'s a nurse at my dad\'s hospital. What does your father do, Nancy?\nNancy: He is a hairdresser.\nJohn: (4) ___\nNancy: He is a sales assistant.\nJohn: Where does he work?\nNancy: (5) ___',
      leftColumnTitle: 'Dialogue Blank',
      rightColumnTitle: 'Matching Sentence',
    },
  ),

  // Reading Ex 3: True/False (Kelly, John, David, Mary)
  gsTrueFalse(
    U12_RD,
    'ta_gs_u12_rd3',
    'Unit 12 · Reading · Ex 3: Read the four texts and decide if each statement is True (T) or False (F).',
    '• Hello, my name is Kelly. When I grow up, I want to be a doctor. I want to work in a hospital to help people when they are sick. I want to find cures for the diseases that affect children.\n• Hello, my name is John. When I grow up, I want to be a pilot. I want to fly planes to different countries. I like traveling very much. I would like to know the cultures of other people on our lovely planet.\n• Hello, my name is David. When I grow up, I want to be a policeman. I think the policemen work very hard to keep us safe. I want to arrest every thief and put them all in jail. I want to make my country the safest place on Earth.\n• Hello, my name is Mary. When I grow up, I want to be a teacher. I want to teach English. I want to teach children in primary schools. I want to play different games with my pupils to teach them. Teaching is my dream job.',
    [
      ['When Kelly grows up, she wants to be a doctor.', true, 'Kelly nói: "When I grow up, I want to be a doctor."'],
      ['David wants to find cures for the diseases that affect children.', false, 'Người muốn tìm thuốc chữa bệnh cho trẻ em là Kelly, không phải David.'],
      ['John wants to fly planes to different countries.', true, 'John nói: "I want to fly planes to different countries."'],
      ['Mary wants to arrest every thief and put them all in jail.', false, 'Người muốn bắt trộm là David (policeman), còn Mary muốn làm giáo viên.'],
      ["Teaching is Mary's dream job.", true, 'Mary nói: "Teaching is my dream job."'],
    ],
  ),

  // IV. WRITING — Ex 1: Write conversations from table (2-5)
  gsFill(
    U12_WR,
    'ta_gs_u12_wr1',
    'Unit 12 · Writing · Ex 1: Use the job and workplace cues to complete the conversations (Example: Your father / teacher / school → What does your father do? - He is a teacher. Where does he work? - He works in a school.).',
    [
      { label: '2. Her brother | doctor | hospital (Ask & answer about job)', answer: 'What does her brother do? - He is a doctor.', accepted: ["What does her brother do? - He's a doctor."] },
      { label: '2. Her brother | doctor | hospital (Ask & answer about workplace)', answer: 'Where does he work? - He works in a hospital.', accepted: ['Where does he work? - He works at a hospital.'] },
      { label: "3. Ben's mother | lawyer | lawyer's office (Ask & answer about job)", answer: "What does Ben's mother do? - She is a lawyer.", accepted: ["What does Ben's mother do? - She's a lawyer."] },
      { label: "3. Ben's mother | lawyer | lawyer's office (Ask & answer about workplace)", answer: "Where does she work? - She works in a lawyer's office.", accepted: ["Where does she work? - She works at a lawyer's office."] },
      { label: '4. His uncle | accountant | company (Ask & answer about job)', answer: 'What does his uncle do? - He is an accountant.', accepted: ["What does his uncle do? - He's an accountant."] },
      { label: '4. His uncle | accountant | company (Ask & answer about workplace)', answer: 'Where does he work? - He works in a company.', accepted: ['Where does he work? - He works at a company.'] },
      { label: '5. His parents | police officer | police station (Ask & answer about job)', answer: 'What do his parents do? - They are police officers.', accepted: ["What do his parents do? - They're police officers."] },
      { label: '5. His parents | police officer | police station (Ask & answer about workplace)', answer: 'Where do they work? - They work in a police station.', accepted: ['Where do they work? - They work at a police station.'] },
    ],
    {
      imageSlug: 'u12_teacher_pupil',
      imageCaption: 'Thầy giáo giảng bài trên lớp',
    },
  ),

  // Writing Ex 2: Write questions for the underlined words
  gsFill(
    U12_WR,
    'ta_gs_u12_wr2',
    'Unit 12 · Writing · Ex 2: Write suitable questions for the underlined words.',
    [
      { label: '1. I am [a worker].', answer: 'What do you do?', accepted: ['What is your job?', "What's your job?", 'What is your occupation?'] },
      { label: '2. Her father works [in a factory].', answer: 'Where does her father work?' },
      { label: '3. [Yes]. She is an accountant.', answer: 'Is she an accountant?' },
      { label: '4. John works [in a hospital].', answer: 'Where does John work?' },
      { label: "5. [No]. He doesn't work in a company.", answer: 'Does he work in a company?' },
    ],
  ),

  // Writing Ex 3: Sentence Order (10 items)
  gsOrder(U12_WR, 'ta_gs_u12_wr3_01', 'Unit 12 · Writing · Ex 3 (1/10): Put the words/phrases in the correct order to make a complete sentence.', ['work', 'your', 'a nursing home?', 'mother', 'Does', 'at', '-', 'she', "doesn't.", 'No,', 'a', 'at', 'hospital.', 'She', 'works'], "Does your mother work at a nursing home? - No, she doesn't. She works at a hospital."),
  gsOrder(U12_WR, 'ta_gs_u12_wr3_02', 'Unit 12 · Writing · Ex 3 (2/10): Put the words/phrases in the correct order to make a complete sentence.', ['in', 'are', 'my', '6 people', 'There', 'family:', 'me.', 'my sister', 'my parents,', 'and', 'my grandparents,'], 'There are 6 people in my family: my grandparents, my parents, my sister and me.'),
  gsOrder(U12_WR, 'ta_gs_u12_wr3_03', 'Unit 12 · Writing · Ex 3 (3/10): Put the words/phrases in the correct order to make a complete sentence.', ['at', 'I', 'a primary', 'a', 'school.', 'study', 'pupil.', 'I am'], 'I am a pupil. I study at a primary school.'),
  gsOrder(U12_WR, 'ta_gs_u12_wr3_04', 'Unit 12 · Writing · Ex 3 (4/10): Put the words/phrases in the correct order to make a complete sentence.', ['How many', 'your family?', 'there', 'in', 'people', 'are', '-', 'four.', 'are', 'There'], 'How many people are there in your family? - There are four.'),
  gsOrder(U12_WR, 'ta_gs_u12_wr3_05', 'Unit 12 · Writing · Ex 3 (5/10): Put the words/phrases in the correct order to make a complete sentence.', ['do?', 'What', 'your mother', 'does', '-', 'an', "She's", 'office worker.'], "What does your mother do? - She's an office worker."),
  gsOrder(U12_WR, 'ta_gs_u12_wr3_06', 'Unit 12 · Writing · Ex 3 (6/10): Put the words/phrases in the correct order to make a complete sentence.', ['four', 'are', 'in my family.', 'people', 'There'], 'There are four people in my family.'),
  gsOrder(U12_WR, 'ta_gs_u12_wr3_07', 'Unit 12 · Writing · Ex 3 (7/10): Put the words/phrases in the correct order to make a complete sentence.', ['does', 'Where', 'work?', 'farmer', 'the', '-', 'works', 'The', 'on the farm.', 'farmer'], 'Where does the farmer work? - The farmer works on the farm.'),
  gsOrder(U12_WR, 'ta_gs_u12_wr3_08', 'Unit 12 · Writing · Ex 3 (8/10): Put the words/phrases in the correct order to make a complete sentence.', ['brother', 'My', 'at a factory.', 'works'], 'My brother works at a factory.'),
  gsOrder(U12_WR, 'ta_gs_u12_wr3_09', 'Unit 12 · Writing · Ex 3 (9/10): Put the words/phrases in the correct order to make a complete sentence.', ['does', 'work?', 'the', 'Where', 'teacher', '-', 'teacher', 'at the school.', 'works', 'The'], 'Where does the teacher work? - The teacher works at the school.'),
  gsOrder(U12_WR, 'ta_gs_u12_wr3_10', 'Unit 12 · Writing · Ex 3 (10/10): Put the words/phrases in the correct order to make a complete sentence.', ['my family.', 'of', 'Look', 'the photo', 'at'], 'Look at the photo of my family.'),
];

// =============================================================================
// UNIT 13: APPEARANCE
// =============================================================================
const U13_PH = s('ta_gs_u13', 'ta_gs_u13_phonetics', 'ta_gs_exam_u13');
const U13_VC = s('ta_gs_u13', 'ta_gs_u13_vocab', 'ta_gs_exam_u13');
const U13_GR = s('ta_gs_u13', 'ta_gs_u13_grammar', 'ta_gs_exam_u13');
const U13_RD = s('ta_gs_u13', 'ta_gs_u13_reading', 'ta_gs_exam_u13');
const U13_WR = s('ta_gs_u13', 'ta_gs_u13_writing', 'ta_gs_exam_u13');

const UNIT_13: GsQuestionList = [
  // PART 1. PHONETICS — Ex 1: Write L or R (10 pictures)
  gsLetterBlank(U13_PH, 'ta_gs_u13_ph1_01', 'Unit 13 · Phonetics · Ex 1 (1/10): Look at the picture and write L or R to complete the word.', '_ AMP', 'LAMP', { imageSlug: 'lamp', imageCaption: 'Đèn bàn' }),
  gsLetterBlank(U13_PH, 'ta_gs_u13_ph1_02', 'Unit 13 · Phonetics · Ex 1 (2/10): Look at the picture and write L or R to complete the word.', '_ OAD', 'ROAD', { imageSlug: 'road', imageCaption: 'Con đường' }),
  gsLetterBlank(U13_PH, 'ta_gs_u13_ph1_03', 'Unit 13 · Phonetics · Ex 1 (3/10): Look at the picture and write L or R to complete the word.', 'RU _ ER', 'RULER', { imageSlug: 'ruler', imageCaption: 'Thước kẻ' }),
  gsLetterBlank(U13_PH, 'ta_gs_u13_ph1_04', 'Unit 13 · Phonetics · Ex 1 (4/10): Look at the picture and write L or R to complete the word.', 'SO _ _ Y', 'SORRY', { imageSlug: 'sorry', imageCaption: 'Xin lỗi' }),
  gsLetterBlank(U13_PH, 'ta_gs_u13_ph1_05', 'Unit 13 · Phonetics · Ex 1 (5/10): Look at the picture and write L or R to complete the word.', '_ OOM', 'ROOM', { imageSlug: 'room', imageCaption: 'Căn phòng' }),
  gsLetterBlank(U13_PH, 'ta_gs_u13_ph1_06', 'Unit 13 · Phonetics · Ex 1 (6/10): Look at the picture and write L or R to complete the word.', '_ EAF', 'LEAF', { imageSlug: 'leaf', imageCaption: 'Chiếc lá' }),
  gsLetterBlank(U13_PH, 'ta_gs_u13_ph1_07', 'Unit 13 · Phonetics · Ex 1 (7/10): Look at the picture and write L or R to complete the word.', 'W _ ITE', 'WRITE', { imageSlug: 'write', imageCaption: 'Viết bài' }),
  gsLetterBlank(U13_PH, 'ta_gs_u13_ph1_08', 'Unit 13 · Phonetics · Ex 1 (8/10): Look at the picture and write L or R to complete the word.', '_ AKE', 'LAKE', { imageSlug: 'lake', imageCaption: 'Hồ nước (Hồ Gươm)' }),
  gsLetterBlank(U13_PH, 'ta_gs_u13_ph1_09', 'Unit 13 · Phonetics · Ex 1 (9/10): Look at the picture and write L or R to complete the word.', 'SAI _', 'SAIL', { imageSlug: 'sail', imageCaption: 'Đi thuyền buồm' }),
  gsLetterBlank(U13_PH, 'ta_gs_u13_ph1_10', 'Unit 13 · Phonetics · Ex 1 (10/10): Look at the picture and write L or R to complete the word.', '_ AIN', 'RAIN', { imageSlug: 'rain', imageCaption: 'Trời mưa' }),

  // Phonetics Ex 2: Drag-sort /l/ vs /r/
  gsDragSort(
    U13_PH,
    'ta_gs_u13_ph2',
    'Unit 13 · Phonetics · Ex 2: Sort the words into the correct /l/ or /r/ sound group.',
    'Sort each word by the sound of the underlined letters: /l/ or /r/.',
    [
      { id: 'sound_l', label: 'Sound /l/', description: 'Consonant /l/', words: ['<u>l</u>unch', 'fami<u>l</u>y', 's<u>l</u>im', 'ta<u>ll</u>'] },
      { id: 'sound_r', label: 'Sound /r/', description: 'Consonant /r/', words: ['<u>r</u>oof', 'o<u>r</u>ange'] },
    ],
  ),

  // Phonetics Ex 3: Different sound
  gsMc(U13_PH, 'ta_gs_u13_ph3_01', 'Unit 13 · Phonetics · Ex 3 (1/5): Find the word which has a different sound in the part underlined.', [['a', 'ho<u>l</u>e'], ['b', 'penci<u>l</u>'], ['c', 'ski<u>n</u>'], ['d', 'ski<u>ll</u>']], 'c', 'skin phát âm /n/, các từ còn lại phát âm /l/.'),
  gsMc(U13_PH, 'ta_gs_u13_ph3_02', 'Unit 13 · Phonetics · Ex 3 (2/5): Find the word which has a different sound in the part underlined.', [['a', '<u>r</u>ich'], ['b', 'ye<u>ll</u>ow'], ['c', 'do<u>ll</u>ar'], ['d', 'fi<u>ll</u>']], 'a', 'rich phát âm /r/, các từ còn lại phát âm /l/.'),
  gsMc(U13_PH, 'ta_gs_u13_ph3_03', 'Unit 13 · Phonetics · Ex 3 (3/5): Find the word which has a different sound in the part underlined.', [['a', 'ca<u>rr</u>ot'], ['b', '<u>l</u>unch'], ['c', 'a<u>rr</u>ive'], ['d', 'hu<u>rr</u>y']], 'b', 'lunch phát âm /l/, các từ còn lại phát âm /r/.'),
  gsMc(U13_PH, 'ta_gs_u13_ph3_04', 'Unit 13 · Phonetics · Ex 3 (4/5): Find the word which has a different sound in the part underlined.', [['a', '<u>wr</u>ong'], ['b', 'simp<u>l</u>e'], ['c', '<u>wr</u>ite'], ['d', '<u>wr</u>ist']], 'b', 'simple phát âm /l/, các từ còn lại (wr) phát âm /r/.'),
  gsMc(U13_PH, 'ta_gs_u13_ph3_05', 'Unit 13 · Phonetics · Ex 3 (5/5): Find the word which has a different sound in the part underlined.', [['a', 'bow<u>l</u>'], ['b', 'bi<u>ll</u>'], ['c', 'f<u>l</u>ower'], ['d', 'f<u>r</u>uit']], 'd', 'fruit phát âm /r/, các từ còn lại phát âm /l/.'),

  // PART 2. I. VOCABULARY — Ex 1 (6 pictures)
  gsLetterBlank(U13_VC, 'ta_gs_u13_vc1_01', 'Unit 13 · Vocabulary · Ex 1 (1/6): Look at the picture and fill in the missing letters to complete the word.', 'E _ _ _', 'EYES', { imageSlug: 'eyes', imageCaption: 'Đôi mắt' }),
  gsLetterBlank(U13_VC, 'ta_gs_u13_vc1_02', 'Unit 13 · Vocabulary · Ex 1 (2/6): Look at the picture and fill in the missing letters to complete the word.', 'H _ _ _', 'HAIR', { imageSlug: 'hair', imageCaption: 'Mái tóc' }),
  gsLetterBlank(U13_VC, 'ta_gs_u13_vc1_03', 'Unit 13 · Vocabulary · Ex 1 (3/6): Look at the picture and fill in the missing letters to complete the word.', 'F _ _ _', 'FACE', { imageSlug: 'face', imageCaption: 'Khuôn mặt' }),
  gsLetterBlank(U13_VC, 'ta_gs_u13_vc1_04', 'Unit 13 · Vocabulary · Ex 1 (4/6): Look at the picture and fill in the missing letters to complete the word.', 'N _ _ _', 'NOSE', { imageSlug: 'nose', imageCaption: 'Cái mũi' }),
  gsLetterBlank(U13_VC, 'ta_gs_u13_vc1_05', 'Unit 13 · Vocabulary · Ex 1 (5/6): Look at the picture and fill in the missing letters to complete the word.', 'H _ _ _ _', 'HANDS', { imageSlug: 'hands', imageCaption: 'Đôi bàn tay' }),
  gsLetterBlank(U13_VC, 'ta_gs_u13_vc1_06', 'Unit 13 · Vocabulary · Ex 1 (6/6): Look at the picture and fill in the missing letters to complete the word.', 'T _ _ _', 'TALL', { imageSlug: 'tall', imageCaption: 'Cao (so với người thấp)' }),

  // Vocabulary Ex 2: Reorder letters
  gsFill(
    U13_VC,
    'ta_gs_u13_vc2',
    'Unit 13 · Vocabulary · Ex 2: Reorder the letters to make the correct words.',
    [
      { label: '1. O-L-K-O →', answer: 'LOOK' },
      { label: '2. K-I-L-E →', answer: 'LIKE' },
      { label: '3. U-O-D-R-N →', answer: 'ROUND' },
      { label: '4. A-F-E-C →', answer: 'FACE' },
      { label: '5. A-R-I-H →', answer: 'HAIR' },
      { label: '6. G-N-O-L →', answer: 'LONG' },
      { label: '7. E-E-S-Y →', answer: 'EYES' },
      { label: '8. S-M-I-L →', answer: 'SLIM' },
      { label: '9. G-B-I →', answer: 'BIG' },
      { label: '10. R-S-O-H-T →', answer: 'SHORT' },
    ],
    { difficulty: 'co_ban' },
  ),

  // Vocabulary Ex 3: Odd one out
  gsMc(U13_VC, 'ta_gs_u13_vc3_01', 'Unit 13 · Vocabulary · Ex 3 (1/5): Odd one out.', [['a', 'young'], ['b', 'eat'], ['c', 'tall'], ['d', 'beautiful']], 'b', 'eat là động từ, các từ còn lại là tính từ mô tả ngoại hình.'),
  gsMc(U13_VC, 'ta_gs_u13_vc3_02', 'Unit 13 · Vocabulary · Ex 3 (2/5): Odd one out.', [['a', 'short'], ['b', 'fat'], ['c', 'kind'], ['d', 'slim']], 'c', 'kind mô tả tính cách (tốt bụng), các từ còn lại mô tả ngoại hình.'),
  gsMc(U13_VC, 'ta_gs_u13_vc3_03', 'Unit 13 · Vocabulary · Ex 3 (3/5): Odd one out.', [['a', 'women'], ['b', 'pretty'], ['c', 'handsome'], ['d', 'expensive']], 'a', 'women là danh từ, các từ còn lại là tính từ.'),
  gsMc(U13_VC, 'ta_gs_u13_vc3_04', 'Unit 13 · Vocabulary · Ex 3 (4/5): Odd one out.', [['a', 'picture'], ['b', 'table'], ['c', 'chair'], ['d', 'weak']], 'd', 'weak là tính từ, các từ còn lại là danh từ chỉ đồ vật.'),
  gsMc(U13_VC, 'ta_gs_u13_vc3_05', 'Unit 13 · Vocabulary · Ex 3 (5/5): Odd one out.', [['a', 'she'], ['b', 'it'], ['c', 'woman'], ['d', 'he']], 'c', 'woman là danh từ, các từ còn lại là đại từ nhân xưng.'),

  // II. GRAMMAR — Ex 1: 10 colorful appearance picture MCQs
  gsMc(U13_GR, 'ta_gs_u13_gr1_01', 'Unit 13 · Grammar · Ex 1 (1/10): Look at the picture and choose the correct word. — What does she look like? - She is ___.', [['a', 'old'], ['b', 'young']], 'a', 'Tranh vẽ bà lão tóc bạc, đeo kính -> old.', { imageSlug: 'app_old', imageCaption: 'Quan sát tranh minh họa' }),
  gsMc(U13_GR, 'ta_gs_u13_gr1_02', 'Unit 13 · Grammar · Ex 1 (2/10): Look at the picture and choose the correct word. — What does he look like? - He is ___.', [['a', 'fat'], ['b', 'slim']], 'a', 'Tranh vẽ cậu bé mũm mĩm -> fat.', { imageSlug: 'app_fat', imageCaption: 'Quan sát tranh minh họa' }),
  gsMc(U13_GR, 'ta_gs_u13_gr1_03', 'Unit 13 · Grammar · Ex 1 (3/10): Look at the picture and choose the correct word. — What does he look like? - He is ___.', [['a', 'weak'], ['b', 'strong']], 'b', 'Tranh vẽ vận động viên nâng tạ rất khỏe -> strong.', { imageSlug: 'app_strong', imageCaption: 'Quan sát tranh minh họa' }),
  gsMc(U13_GR, 'ta_gs_u13_gr1_04', 'Unit 13 · Grammar · Ex 1 (4/10): Look at the picture and choose the correct word. — What does he look like? - He is ___.', [['a', 'tall'], ['b', 'short']], 'a', 'Mũi tên chỉ vào người cao hơn -> tall.', { imageSlug: 'tall', imageCaption: 'Quan sát tranh minh họa (người được mũi tên chỉ)' }),
  gsMc(U13_GR, 'ta_gs_u13_gr1_05', 'Unit 13 · Grammar · Ex 1 (5/10): Look at the picture and choose the correct word. — What does she look like? - She is ___.', [['a', 'old'], ['b', 'young']], 'b', 'Tranh vẽ bé gái nhỏ tuổi -> young.', { imageSlug: 'app_young', imageCaption: 'Quan sát tranh minh họa' }),
  gsMc(U13_GR, 'ta_gs_u13_gr1_06', 'Unit 13 · Grammar · Ex 1 (6/10): Look at the picture and choose the correct word. — What does he look like? - He is ___.', [['a', 'thin'], ['b', 'fat']], 'a', 'Tranh vẽ chàng trai dáng gầy -> thin.', { imageSlug: 'app_thin', imageCaption: 'Quan sát tranh minh họa' }),
  gsMc(U13_GR, 'ta_gs_u13_gr1_07', 'Unit 13 · Grammar · Ex 1 (7/10): Look at the picture and choose the correct word. — What does he look like? - He is ___.', [['a', 'old'], ['b', 'handsome']], 'b', 'Tranh vẽ chàng trai trẻ bảnh bao, đẹp trai -> handsome.', { imageSlug: 'app_handsome', imageCaption: 'Quan sát tranh minh họa' }),
  gsMc(U13_GR, 'ta_gs_u13_gr1_08', 'Unit 13 · Grammar · Ex 1 (8/10): Look at the picture and choose the correct word. — What does she look like? - She is ___.', [['a', 'short'], ['b', 'tall']], 'a', 'Bạn nữ đứng cạnh bạn nam có vóc dáng thấp hơn -> short.', { imageSlug: 'app_short', imageCaption: 'Quan sát tranh minh họa (bạn nữ)' }),
  gsMc(U13_GR, 'ta_gs_u13_gr1_09', 'Unit 13 · Grammar · Ex 1 (9/10): Look at the picture and choose the correct word. — What does she look like? - She is ___.', [['a', 'handsome'], ['b', 'pretty']], 'b', 'Tranh vẽ cô gái xinh đẹp -> pretty.', { imageSlug: 'app_pretty', imageCaption: 'Quan sát tranh minh họa' }),
  gsMc(U13_GR, 'ta_gs_u13_gr1_10', 'Unit 13 · Grammar · Ex 1 (10/10): Look at the picture and choose the correct word. — What does she look like? - She is ___.', [['a', 'fat'], ['b', 'slim']], 'b', 'Tranh vẽ cô gái dáng mảnh khảnh, thon thả -> slim.', { imageSlug: 'app_slim', imageCaption: 'Quan sát tranh minh họa' }),

  // Grammar Ex 2: 4-option MCQs (10 items)
  gsMc(U13_GR, 'ta_gs_u13_gr2_01', 'Unit 13 · Grammar · Ex 2 (1/10): Do you have ___ brother, Tom? - Yes, I do.', [['a', 'x'], ['b', 'a'], ['c', 'the'], ['d', 'an']], 'b', 'brother bắt đầu bằng phụ âm -> a brother.'),
  gsMc(U13_GR, 'ta_gs_u13_gr2_02', 'Unit 13 · Grammar · Ex 2 (2/10): What does ___ brother look like? - He\'s tall.', [['a', 'your'], ['b', 'my'], ['c', 'she'], ['d', 'he']], 'a', 'Hỏi về anh trai của bạn -> your brother.'),
  gsMc(U13_GR, 'ta_gs_u13_gr2_03', 'Unit 13 · Grammar · Ex 2 (3/10): My mother ___ long hair.', [['a', 'had'], ['b', "haven't"], ['c', 'has'], ['d', 'have']], 'c', 'My mother (số ít, hiện tại) -> has.'),
  gsMc(U13_GR, 'ta_gs_u13_gr2_04', 'Unit 13 · Grammar · Ex 2 (4/10): Tom ___ a long nose.', [['a', 'have'], ['b', "doesn't has"], ['c', 'have had'], ['d', 'has']], 'd', 'Tom (ngôi thứ 3 số ít) -> has.'),
  gsMc(U13_GR, 'ta_gs_u13_gr2_05', 'Unit 13 · Grammar · Ex 2 (5/10): I ___ my family.', [['a', 'love'], ['b', 'loves'], ['c', 'loving'], ['d', 'lovely']], 'a', 'Chủ ngữ I đi với động từ nguyên thể "love".'),
  gsMc(U13_GR, 'ta_gs_u13_gr2_06', 'Unit 13 · Grammar · Ex 2 (6/10): ___ does your teacher look like? - She has small eyes.', [['a', 'When'], ['b', 'Where'], ['c', 'Why'], ['d', 'What']], 'd', 'Hỏi ngoại hình: What does ... look like?'),
  gsMc(U13_GR, 'ta_gs_u13_gr2_07', 'Unit 13 · Grammar · Ex 2 (7/10): What ___ he look like? - He\'s short.', [['a', 'do'], ['b', 'does'], ['c', 'did'], ['d', 'done']], 'b', 'Chủ ngữ he dùng trợ động từ "does".'),
  gsMc(U13_GR, 'ta_gs_u13_gr2_08', 'Unit 13 · Grammar · Ex 2 (8/10): My father is ___ tall. My mother is slim.', [['a', 'so'], ['b', 'too'], ['c', 'very'], ['d', 'much']], 'c', 'very tall (rất cao).'),
  gsMc(U13_GR, 'ta_gs_u13_gr2_09', 'Unit 13 · Grammar · Ex 2 (9/10): My sister has a round face ___ big eyes.', [['a', 'and'], ['b', 'with'], ['c', 'in'], ['d', 'next']], 'a', 'Nối hai đặc điểm ngoại hình dùng "and".'),
  gsMc(U13_GR, 'ta_gs_u13_gr2_10', 'Unit 13 · Grammar · Ex 2 (10/10): Does your mother ___ long hair? - Yes, she does.', [['a', 'has'], ['b', 'had'], ['c', 'haves'], ['d', 'have']], 'd', 'Sau trợ động từ Does, động từ ở dạng nguyên thể "have".'),

  // Grammar Ex 3: Circle the correct answers (10 items)
  gsMc(U13_GR, 'ta_gs_u13_gr3_01', 'Unit 13 · Grammar · Ex 3 (1/10): What does he look like? - He ___ big.', [['a', 'are'], ['b', 'is']], 'b', 'He đi với "is".'),
  gsMc(U13_GR, 'ta_gs_u13_gr3_02', 'Unit 13 · Grammar · Ex 3 (2/10): Her baby ___ a round face and big eyes.', [['a', 'has'], ['b', 'have']], 'a', 'Her baby (số ít) dùng "has".'),
  gsMc(U13_GR, 'ta_gs_u13_gr3_03', 'Unit 13 · Grammar · Ex 3 (3/10): Lan is tall ___ slim.', [['a', 'end'], ['b', 'and']], 'b', 'Liên từ "and" (và).'),
  gsMc(U13_GR, 'ta_gs_u13_gr3_04', 'Unit 13 · Grammar · Ex 3 (4/10): How old is ___ mother? - She\'s thirty-five.', [['a', 'your'], ['b', 'my']], 'a', 'Hỏi tuổi mẹ của bạn -> your mother.'),
  gsMc(U13_GR, 'ta_gs_u13_gr3_05', 'Unit 13 · Grammar · Ex 3 (5/10): How old is your grandfather? - He\'s ___-nine.', [['a', 'sixti'], ['b', 'sixty']], 'b', 'Chính tả đúng của 69 là sixty-nine.'),
  gsMc(U13_GR, 'ta_gs_u13_gr3_06', 'Unit 13 · Grammar · Ex 3 (6/10): ___ your mother have long hair? - Yes, she does.', [['a', 'Do'], ['b', 'Does']], 'b', 'your mother số ít dùng "Does".'),
  gsMc(U13_GR, 'ta_gs_u13_gr3_07', 'Unit 13 · Grammar · Ex 3 (7/10): What does he look ___? - He\'s short.', [['a', 'like'], ['b', 'likes']], 'a', 'Mẫu câu: What does he look like? (like ở đây là giới từ, không thêm s).'),
  gsMc(U13_GR, 'ta_gs_u13_gr3_08', 'Unit 13 · Grammar · Ex 3 (8/10): What does she look like? - She\'s tall. She has long ___.', [['a', 'hairs'], ['b', 'hair']], 'b', 'hair (mái tóc) là danh từ không đếm được, không thêm s.'),
  gsMc(U13_GR, 'ta_gs_u13_gr3_09', 'Unit 13 · Grammar · Ex 3 (9/10): Do you ___ a sister, Bill? - Yes, I do.', [['a', 'have'], ['b', 'has']], 'a', 'Sau Do dùng động từ nguyên thể "have".'),
  gsMc(U13_GR, 'ta_gs_u13_gr3_10', 'Unit 13 · Grammar · Ex 3 (10/10): ___ does your father look like? - He\'s big and tall.', [['a', 'How'], ['b', 'What']], 'b', 'Hỏi ngoại hình dùng "What ... look like?".'),

  // Grammar Ex 4: Find and correct mistakes
  gsFill(
    U13_GR,
    'ta_gs_u13_gr4',
    'Unit 13 · Grammar · Ex 4: Find and correct the mistake in each sentence.',
    [
      { label: '1. Lan are tall and slim.', answer: 'are -> is', accepted: ['is', 'are → is'] },
      { label: '2. I has a big family.', answer: 'has -> have', accepted: ['have', 'has → have'] },
      { label: "3. What do she look like? - She's tall.", answer: 'do -> does', accepted: ['does', 'do → does'] },
      { label: "4. Does your mother have long hair? - Yes, she isn't.", answer: "isn't -> does", accepted: ['does', "isn't → does"] },
      { label: '5. What does he look like? - He has the round face.', answer: 'the -> a', accepted: ['a', 'the → a'] },
      { label: '6. Her faces is round.', answer: 'faces -> face', accepted: ['face', 'faces → face'] },
      { label: '7. What is that? - It is my brother.', answer: 'What -> Who', accepted: ['Who', 'What → Who'] },
      { label: "8. What does your brother look likes? - He's tall.", answer: 'likes -> like', accepted: ['like', 'likes → like'] },
      { label: '9. I teacher is slim and has short hair.', answer: 'I -> My', accepted: ['My', 'I → My'] },
      { label: '10. I loves my family.', answer: 'loves -> love', accepted: ['love', 'loves → love'] },
    ],
  ),

  // III. READING — Ex 1: Cloze passage about Billy (5 MCQs)
  gsMc(
    U13_RD,
    'ta_gs_u13_rd1_01',
    'Unit 13 · Reading · Ex 1 (1/5): Choose the correct answer for blank (1).',
    [['a', 'is'], ['b', 'have'], ['c', 'are'], ['d', 'has']],
    'd',
    'Thì hiện tại hoàn thành với chủ ngữ Billy (số ít): Billy has been my best friend...',
    {
      contextPassage:
        "Billy (1) ___ been my best friend since we were in primary school. He's a tall and slim young man with tanned skin and curly dark hair. He has small brown (2) ___ in an oval, shiny face. He always wears casual clothes in a very messy way. Billy is very outgoing. He is an extroverted person who loves having fun all the time. He's got a great sense of humor, and he always makes me laugh. Billy (3) ___ a very generous and sensitive person. Billy is very keen on playing games, particularly soccer. During the weekends, he (4) ___ hours either training his football team or watching matches on TV. Everybody likes him for his modesty and sociability. All in all, I'm satisfied to have such a good (5) ___ like Billy as a friend. I never feel bored or sad when I am with him. I'm sure we'll always be intimate friends.",
    },
  ),
  gsMc(U13_RD, 'ta_gs_u13_rd1_02', 'Unit 13 · Reading · Ex 1 (2/5): Choose the correct answer for blank (2) — "He has small brown (2) ___ in an oval, shiny face."', [['a', 'head'], ['b', 'eyes'], ['c', 'face'], ['d', 'eye']], 'b', 'Đôi mắt nâu nhỏ: small brown eyes.'),
  gsMc(U13_RD, 'ta_gs_u13_rd1_03', 'Unit 13 · Reading · Ex 1 (3/5): Choose the correct answer for blank (3) — "Billy (3) ___ a very generous and sensitive person."', [['a', 'are'], ['b', 'has'], ['c', 'have'], ['d', 'is']], 'd', 'Billy is a very generous and sensitive person.'),
  gsMc(U13_RD, 'ta_gs_u13_rd1_04', 'Unit 13 · Reading · Ex 1 (4/5): Choose the correct answer for blank (4) — "During the weekends, he (4) ___ hours either training his football team..."', [['a', 'spends'], ['b', 'take'], ['c', 'spend'], ['d', 'have']], 'a', 'spend + thời gian + V-ing; chủ ngữ he -> spends.'),
  gsMc(U13_RD, 'ta_gs_u13_rd1_05', 'Unit 13 · Reading · Ex 1 (5/5): Choose the correct answer for blank (5) — "...have such a good (5) ___ like Billy as a friend."', [['a', 'children'], ['b', 'people'], ['c', 'person'], ['d', 'boys']], 'c', 'Sau "a good" cần danh từ số ít -> person.'),

  // Reading Ex 2: Dialogue completion (Alice & Anna)
  gsMatch(
    U13_RD,
    'ta_gs_u13_rd2',
    'Unit 13 · Reading · Ex 2: Match each blank (1)–(5) with the suitable sentence to complete the dialogue between Alice and Anna.',
    [
      { leftText: 'Blank (1) — Alice', rightText: "There's a new girl in school, have you met her yet?" },
      { leftText: 'Blank (2) — Alice', rightText: "She's one of the prettiest girls at the school, but she's pretty short." },
      { leftText: 'Blank (3) — Alice', rightText: 'Maybe about 1,50 meters.' },
      { leftText: 'Blank (4) — Anna', rightText: 'What does she look like?' },
      { leftText: 'Blank (5) — Anna', rightText: 'Great idea!' },
    ],
    {
      contextPassage:
        "Alice: (1) ___\nAnna: No. Have you?\nAlice: Yes. She is my neighbor. (2) ___\nAnna: How tall would you say that she is?\nAlice: (3) ___\nAnna: (4) ___\nAlice: She's got long dark hair and light brown eyes, absolutely beautiful. She's outgoing and very athletic.\nAnna: Do you think she would like to meet me?\nAlice: Sure! Why don't we meet?\nAnna: (5) ___",
      leftColumnTitle: 'Dialogue Blank',
      rightColumnTitle: 'Matching Sentence',
    },
  ),

  // Reading Ex 3: Read passage about Alice's family and answer
  gsFill(
    U13_RD,
    'ta_gs_u13_rd3',
    'Unit 13 · Reading · Ex 3: Read the passage about Alice\'s family and answer the questions.',
    [
      { label: "1. What do Alice's grandparents look like?", answer: 'They are old.', accepted: ["They're old."] },
      { label: '2. What do her parents look like?', answer: 'They are tall and big.', accepted: ["They're tall and big."] },
      { label: '3. Who is taller, her father or her mother?', answer: 'Her father is.', accepted: ['Her father', 'Her father is taller than her mother.', 'Her father is taller.'] },
      { label: '4. What does her sister look like?', answer: 'She is slim.', accepted: ["She's slim."] },
      { label: '5. Who is taller, Alice or her sister?', answer: 'Her sister is.', accepted: ['Her sister', 'Her sister is taller than Alice.', 'Her sister is taller.'] },
    ],
    {
      contextPassage:
        'My name is Alice. I am ten years old. I am a pupil. I am from England. There are six people in my family. They are my grandparents, parents, sister and me. My grandparents are old. They are 74 years old. My parents are tall and big. They are 53 years old. My father is taller than my mother. My sister is twenty years old. She is a student. She is slim. I am shorter than my sister, and she is taller than my parents.',
    },
  ),

  // IV. WRITING — Ex 1: Questions & answers from prompts (2-10)
  gsFill(
    U13_WR,
    'ta_gs_u13_wr1',
    'Unit 13 · Writing · Ex 1: Write questions and answers using the information given. (Example: 1. Daniel - tall and thin → What does Daniel look like? - He is tall and thin.)',
    [
      { label: '2. Misa - young and nice', answer: 'What does Misa look like? - She is young and nice.', accepted: ["What does Misa look like? - She's young and nice."] },
      { label: '3. Bobby - short and fat', answer: 'What does Bobby look like? - He is short and fat.', accepted: ["What does Bobby look like? - He's short and fat."] },
      { label: '4. her mother - beautiful', answer: 'What does her mother look like? - She is beautiful.', accepted: ["What does her mother look like? - She's beautiful."] },
      { label: '5. his baby sister - cute', answer: 'What does his baby sister look like? - She is cute.', accepted: ["What does his baby sister look like? - She's cute."] },
      { label: '6. you - thin', answer: 'What do you look like? - I am thin.', accepted: ["What do you look like? - I'm thin."] },
      { label: '7. John - short', answer: 'What does John look like? - He is short.', accepted: ["What does John look like? - He's short."] },
      { label: '8. Anna - slim', answer: 'What does Anna look like? - She is slim.', accepted: ["What does Anna look like? - She's slim."] },
      { label: '9. you - old', answer: 'What do you look like? - I am old.', accepted: ["What do you look like? - I'm old."] },
      { label: '10. your sister - slim', answer: 'What does your sister look like? - She is slim.', accepted: ["What does your sister look like? - She's slim."] },
    ],
  ),

  // Writing Ex 2: Change into negative (-) and interrogative (?) (split into 2 clean groups of 5 for crisp UI)
  gsFill(
    U13_WR,
    'ta_gs_u13_wr2_a',
    'Unit 13 · Writing · Ex 2 (1–5): Change the affirmative (+) sentences into negative (-) and interrogative (?) forms.',
    [
      { label: '1 (-) I eat breakfast every morning.', answer: "I don't eat breakfast every morning.", accepted: ['I do not eat breakfast every morning.'] },
      { label: '1 (?) I eat breakfast every morning.', answer: 'Do you eat breakfast every morning?', accepted: ['Do I eat breakfast every morning?'] },
      { label: '2 (-) You drink coffee in the morning.', answer: "You don't drink coffee in the morning.", accepted: ['You do not drink coffee in the morning.'] },
      { label: '2 (?) You drink coffee in the morning.', answer: 'Do I drink coffee in the morning?', accepted: ['Do we drink coffee in the morning?', 'Do you drink coffee in the morning?'] },
      { label: '3 (-) He runs five miles every day.', answer: "He doesn't run five miles every day.", accepted: ['He does not run five miles every day.'] },
      { label: '3 (?) He runs five miles every day.', answer: 'Does he run five miles every day?' },
      { label: '4 (-) She reads a book before bed.', answer: "She doesn't read a book before bed.", accepted: ['She does not read a book before bed.'] },
      { label: '4 (?) She reads a book before bed.', answer: 'Does she read a book before bed?' },
      { label: '5 (-) It sleeps during the day.', answer: "It doesn't sleep during the day.", accepted: ['It does not sleep during the day.'] },
      { label: '5 (?) It sleeps during the day.', answer: 'Does it sleep during the day?' },
    ],
  ),
  gsFill(
    U13_WR,
    'ta_gs_u13_wr2_b',
    'Unit 13 · Writing · Ex 2 (6–10): Change the affirmative (+) sentences into negative (-) and interrogative (?) forms.',
    [
      { label: '6 (-) We watch television in the evening.', answer: "We don't watch television in the evening.", accepted: ['We do not watch television in the evening.'] },
      { label: '6 (?) We watch television in the evening.', answer: 'Do we watch television in the evening?', accepted: ['Do you watch television in the evening?', 'Do I watch television in the evening?'] },
      { label: '7 (-) They play video games on the weekend.', answer: "They don't play video games on the weekend.", accepted: ['They do not play video games on the weekend.'] },
      { label: '7 (?) They play video games on the weekend.', answer: 'Do they play video games on the weekend?' },
      { label: '8 (-) I do yoga to relax.', answer: "I don't do yoga to relax.", accepted: ['I do not do yoga to relax.'] },
      { label: '8 (?) I do yoga to relax.', answer: 'Do you do yoga to relax?', accepted: ['Do I do yoga to relax?'] },
      { label: '9 (-) You study for hours every night.', answer: "You don't study for hours every night.", accepted: ['You do not study for hours every night.'] },
      { label: '9 (?) You study for hours every night.', answer: 'Do you study for hours every night?', accepted: ['Do I study for hours every night?'] },
      { label: '10 (-) He works at a company downtown.', answer: "He doesn't work at a company downtown.", accepted: ['He does not work at a company downtown.'] },
      { label: '10 (?) He works at a company downtown.', answer: 'Does he work at a company downtown?' },
    ],
  ),

  // Writing Ex 3: Sentence Order (10 items)
  gsOrder(U13_WR, 'ta_gs_u13_wr3_01', 'Unit 13 · Writing · Ex 3 (1/10): Put the words/phrases in the correct order to make a complete sentence.', ['father', 'What', 'look', 'does', 'like?', 'your', '-', 'big.', "He's", 'and', 'short'], "What does your father look like? - He's short and big.", { acceptedSentences: ["What does your father look like? - He's big and short."] }),
  gsOrder(U13_WR, 'ta_gs_u13_wr3_02', 'Unit 13 · Writing · Ex 3 (2/10): Put the words/phrases in the correct order to make a complete sentence.', ['your', 'like?', 'teacher', 'does', 'look', 'What', '-', 'has', 'eyes.', 'small', 'She'], 'What does your teacher look like? - She has small eyes.'),
  gsOrder(U13_WR, 'ta_gs_u13_wr3_03', 'Unit 13 · Writing · Ex 3 (3/10): Put the words/phrases in the correct order to make a complete sentence.', ['What', 'sister', 'does', 'like?', 'your', 'look', '-', 'face.', 'She', 'chubby', 'has', 'a'], 'What does your sister look like? - She has a chubby face.'),
  gsOrder(U13_WR, 'ta_gs_u13_wr3_04', 'Unit 13 · Writing · Ex 3 (4/10): Put the words/phrases in the correct order to make a complete sentence.', ['your', 'does', 'like?', 'grandmother', 'What', 'look', '-', 'short.', "She's"], "What does your grandmother look like? - She's short."),
  gsOrder(U13_WR, 'ta_gs_u13_wr3_05', 'Unit 13 · Writing · Ex 3 (5/10): Put the words/phrases in the correct order to make a complete sentence.', ['does', 'father', 'like?', 'your', 'look', 'What', '-', 'tall.', "He's", 'and', 'big'], "What does your father look like? - He's big and tall.", { acceptedSentences: ["What does your father look like? - He's tall and big."] }),
  gsOrder(U13_WR, 'ta_gs_u13_wr3_06', 'Unit 13 · Writing · Ex 3 (6/10): Put the words/phrases in the correct order to make a complete sentence.', ['like?', 'What', 'look', 'does', 'he', '-', 'short.', "He's", 'a', 'has', 'round face.', 'He'], "What does he look like? - He's short. He has a round face."),
  gsOrder(U13_WR, 'ta_gs_u13_wr3_07', 'Unit 13 · Writing · Ex 3 (7/10): Put the words/phrases in the correct order to make a complete sentence.', ['big.', 'My', 'is', 'grandfather', 'My', 'too.', 'big,', 'grandmother', 'is'], 'My grandfather is big. My grandmother is big, too.'),
  gsOrder(U13_WR, 'ta_gs_u13_wr3_08', 'Unit 13 · Writing · Ex 3 (8/10): Put the words/phrases in the correct order to make a complete sentence.', ['and', 'has', 'My', 'round face', 'sister', 'big eyes.', 'a'], 'My sister has a round face and big eyes.'),
  gsOrder(U13_WR, 'ta_gs_u13_wr3_09', 'Unit 13 · Writing · Ex 3 (9/10): Put the words/phrases in the correct order to make a complete sentence.', ['old', 'mother?', 'How', 'your', 'is', '-', 'thirty-five.', "She's"], "How old is your mother? - She's thirty-five."),
  gsOrder(U13_WR, 'ta_gs_u13_wr3_10', 'Unit 13 · Writing · Ex 3 (10/10): Put the words/phrases in the correct order to make a complete sentence.', ['your', 'Does', 'long hair?', 'have', 'mother', '-', 'does.', 'Yes,', 'she'], 'Does your mother have long hair? - Yes, she does.'),
];

// =============================================================================
// UNIT 14: DAILY ACTIVITIES
// =============================================================================
const U14_PH = s('ta_gs_u14', 'ta_gs_u14_phonetics', 'ta_gs_exam_u14');
const U14_VC = s('ta_gs_u14', 'ta_gs_u14_vocab', 'ta_gs_exam_u14');
const U14_GR = s('ta_gs_u14', 'ta_gs_u14_grammar', 'ta_gs_exam_u14');
const U14_RD = s('ta_gs_u14', 'ta_gs_u14_reading', 'ta_gs_exam_u14');
const U14_WR = s('ta_gs_u14', 'ta_gs_u14_writing', 'ta_gs_exam_u14');

const UNIT_14: GsQuestionList = [
  // PART 1. PHONETICS — Ex 1: Write CH or SH (10 pictures)
  gsLetterBlank(U14_PH, 'ta_gs_u14_ph1_01', 'Unit 14 · Phonetics · Ex 1 (1/10): Look at the picture and write CH or SH to complete the word.', '_ _ OES', 'SHOES', { imageSlug: 'shoes', imageCaption: 'Đôi giày' }),
  gsLetterBlank(U14_PH, 'ta_gs_u14_ph1_02', 'Unit 14 · Phonetics · Ex 1 (2/10): Look at the picture and write CH or SH to complete the word.', 'TEA _ _ ER', 'TEACHER', { imageSlug: 'teacher', imageCaption: 'Giáo viên' }),
  gsLetterBlank(U14_PH, 'ta_gs_u14_ph1_03', 'Unit 14 · Phonetics · Ex 1 (3/10): Look at the picture and write CH or SH to complete the word.', 'KIT _ _ EN', 'KITCHEN', { imageSlug: 'kitchen', imageCaption: 'Nhà bếp' }),
  gsLetterBlank(U14_PH, 'ta_gs_u14_ph1_04', 'Unit 14 · Phonetics · Ex 1 (4/10): Look at the picture and write CH or SH to complete the word.', 'FI _ _', 'FISH', { imageSlug: 'fish', imageCaption: 'Con cá' }),
  gsLetterBlank(U14_PH, 'ta_gs_u14_ph1_05', 'Unit 14 · Phonetics · Ex 1 (5/10): Look at the picture and write CH or SH to complete the word.', 'CA _ _', 'CASH', { imageSlug: 'cash', imageCaption: 'Tiền mặt' }),
  gsLetterBlank(U14_PH, 'ta_gs_u14_ph1_06', 'Unit 14 · Phonetics · Ex 1 (6/10): Look at the picture and write CH or SH to complete the word.', 'MA _ _ INE', 'MACHINE', { imageSlug: 'machine', imageCaption: 'Cỗ máy' }),
  gsLetterBlank(U14_PH, 'ta_gs_u14_ph1_07', 'Unit 14 · Phonetics · Ex 1 (7/10): Look at the picture and write CH or SH to complete the word.', '_ _ EF', 'CHEF', { imageSlug: 'chef', imageCaption: 'Đầu bếp' }),
  gsLetterBlank(U14_PH, 'ta_gs_u14_ph1_08', 'Unit 14 · Phonetics · Ex 1 (8/10): Look at the picture and write CH or SH to complete the word.', '_ _ IPS', 'CHIPS', { imageSlug: 'chips', imageCaption: 'Khoai tây chiên' }),
  gsLetterBlank(U14_PH, 'ta_gs_u14_ph1_09', 'Unit 14 · Phonetics · Ex 1 (9/10): Look at the picture and write CH or SH to complete the word.', '_ _ IP', 'SHIP', { imageSlug: 'ship', imageCaption: 'Con tàu thủy' }),
  gsLetterBlank(U14_PH, 'ta_gs_u14_ph1_10', 'Unit 14 · Phonetics · Ex 1 (10/10): Look at the picture and write CH or SH to complete the word.', '_ _ ESS', 'CHESS', { imageSlug: 'chess', imageCaption: 'Bàn cờ vua' }),

  // Phonetics Ex 2: Drag-sort /ʃ/ vs /tʃ/
  gsDragSort(
    U14_PH,
    'ta_gs_u14_ph2',
    'Unit 14 · Phonetics · Ex 2: Sort the words into the correct /ʃ/ or /tʃ/ sound group.',
    'Sort each word by the sound of the underlined letters: /ʃ/ or /tʃ/.',
    [
      { id: 'sh_sound', label: 'Sound /ʃ/', description: 'Fricative /ʃ/ sound', words: ['na<u>ti</u>on', '<u>s</u>ure', 'so<u>ci</u>al'] },
      { id: 'ch_sound', label: 'Sound /tʃ/', description: 'Affricate /tʃ/ sound', words: ['ques<u>ti</u>on', 'fu<u>t</u>ure', '<u>ch</u>ild'] },
    ],
  ),

  // Phonetics Ex 3: Different sound
  gsMc(U14_PH, 'ta_gs_u14_ph3_01', 'Unit 14 · Phonetics · Ex 3 (1/5): Find the word which has a different sound in the part underlined.', [['a', '<u>tr</u>ee'], ['b', '<u>ch</u>urch'], ['c', '<u>ch</u>ild'], ['d', 'ri<u>ch</u>']], 'a', 'tree phát âm /tr/, các từ còn lại phát âm /tʃ/.'),
  gsMc(U14_PH, 'ta_gs_u14_ph3_02', 'Unit 14 · Phonetics · Ex 3 (2/5): Find the word which has a different sound in the part underlined.', [['a', 'cul<u>t</u>ure'], ['b', 'pic<u>t</u>ure'], ['c', 'ques<u>t</u>ion'], ['d', '<u>t</u>eam']], 'd', 'team phát âm /t/, các từ còn lại phát âm /tʃ/.'),
  gsMc(U14_PH, 'ta_gs_u14_ph3_03', 'Unit 14 · Phonetics · Ex 3 (3/5): Find the word which has a different sound in the part underlined.', [['a', '<u>ch</u>ef'], ['b', '<u>ch</u>ampagne'], ['c', 'wat<u>ch</u>'], ['d', 'ma<u>ch</u>ine']], 'c', 'watch phát âm /tʃ/, các từ còn lại phát âm /ʃ/.'),
  gsMc(U14_PH, 'ta_gs_u14_ph3_04', 'Unit 14 · Phonetics · Ex 3 (4/5): Find the word which has a different sound in the part underlined.', [['a', '<u>s</u>ure'], ['b', '<u>s</u>ugar'], ['c', 'en<u>s</u>ure'], ['d', 'mu<u>s</u>ic']], 'd', 'music phát âm /z/, các từ còn lại phát âm /ʃ/.'),
  gsMc(U14_PH, 'ta_gs_u14_ph3_05', 'Unit 14 · Phonetics · Ex 3 (5/5): Find the word which has a different sound in the part underlined.', [['a', 'kit<u>ch</u>en'], ['b', 'wat<u>ch</u>'], ['c', 'o<u>c</u>ean'], ['d', 'cat<u>ch</u>']], 'c', 'ocean phát âm /ʃ/, các từ còn lại phát âm /tʃ/.'),

  // PART 2. I. VOCABULARY — Ex 1 (6 pictures)
  gsLetterBlank(U14_VC, 'ta_gs_u14_vc1_01', 'Unit 14 · Vocabulary · Ex 1 (1/6): Look at the picture and fill in the missing letters to complete the word.', 'D _ _ _ _ _', 'DISHES', { imageSlug: 'dishes', imageCaption: 'Bát đĩa' }),
  gsLetterBlank(U14_VC, 'ta_gs_u14_vc1_02', 'Unit 14 · Vocabulary · Ex 1 (2/6): Look at the picture and fill in the missing letters to complete the word.', 'C _ _ _ _ _ _', 'CLOTHES', { imageSlug: 'clothes', imageCaption: 'Quần áo' }),
  gsLetterBlank(U14_VC, 'ta_gs_u14_vc1_03', 'Unit 14 · Vocabulary · Ex 1 (3/6): Look at the picture and fill in the missing letters to complete the word.', 'B _ _ _ _', 'BOOKS', { imageSlug: 'books', imageCaption: 'Những quyển sách' }),
  gsLetterBlank(U14_VC, 'ta_gs_u14_vc1_04', 'Unit 14 · Vocabulary · Ex 1 (4/6): Look at the picture and fill in the missing letters to complete the word.', 'H _ _ _ _ _ _ _ _', 'HOUSEWORK', { imageSlug: 'housework', imageCaption: 'Việc nhà' }),
  gsLetterBlank(U14_VC, 'ta_gs_u14_vc1_05', 'Unit 14 · Vocabulary · Ex 1 (5/6): Look at the picture and fill in the missing letters to complete the word.', 'F _ _ _ _', 'FLOOR', { imageSlug: 'floor', imageCaption: 'Sàn nhà' }),
  gsLetterBlank(U14_VC, 'ta_gs_u14_vc1_06', 'Unit 14 · Vocabulary · Ex 1 (6/6): Look at the picture and fill in the missing letters to complete the word.', 'T _', 'TV', { imageSlug: 'tv', imageCaption: 'Chiếc ti-vi' }),

  // Vocabulary Ex 2: Reorder letters
  gsFill(
    U14_VC,
    'ta_gs_u14_vc2',
    'Unit 14 · Vocabulary · Ex 2: Reorder the letters to make the correct words.',
    [
      { label: '1. A-I-D-Y-L →', answer: 'DAILY' },
      { label: '2. A-T-C-Y-I-I-V-T →', answer: 'ACTIVITY' },
      { label: '3. N-N-O-O →', answer: 'NOON' },
      { label: '4. E-R-D-A →', answer: 'READ' },
      { label: '5. A-T-H-W-C →', answer: 'WATCH' },
      { label: '6. S-W-A-H →', answer: 'WASH' },
      { label: '7. E-A-C-L-N →', answer: 'CLEAN' },
      { label: '8. E-H-L-P →', answer: 'HELP' },
      { label: '9. O-O-K-C →', answer: 'COOK' },
      { label: '10. O-D →', answer: 'DO' },
    ],
    { difficulty: 'co_ban' },
  ),

  // Vocabulary Ex 3: Odd one out
  gsMc(U14_VC, 'ta_gs_u14_vc3_01', 'Unit 14 · Vocabulary · Ex 3 (1/5): Odd one out.', [['a', 'noon'], ['b', 'afternoon'], ['c', 'beautiful'], ['d', 'morning']], 'c', 'beautiful là tính từ, các từ còn lại chỉ buổi trong ngày.'),
  gsMc(U14_VC, 'ta_gs_u14_vc3_02', 'Unit 14 · Vocabulary · Ex 3 (2/5): Odd one out.', [['a', 'watch'], ['b', 'do'], ['c', 'hobby'], ['d', 'read']], 'c', 'hobby là danh từ, các từ còn lại là động từ.'),
  gsMc(U14_VC, 'ta_gs_u14_vc3_03', 'Unit 14 · Vocabulary · Ex 3 (3/5): Odd one out.', [['a', 'garden'], ['b', 'help'], ['c', 'clean'], ['d', 'wash']], 'a', 'garden là danh từ, các từ còn lại là động từ.'),
  gsMc(U14_VC, 'ta_gs_u14_vc3_04', 'Unit 14 · Vocabulary · Ex 3 (4/5): Odd one out.', [['a', 'book'], ['b', 'clothes'], ['c', 'cook'], ['d', 'dishes']], 'c', 'cook là động từ, các từ còn lại là danh từ chỉ đồ vật.'),
  gsMc(U14_VC, 'ta_gs_u14_vc3_05', 'Unit 14 · Vocabulary · Ex 3 (5/5): Odd one out.', [['a', 'TV'], ['b', 'housework'], ['c', 'floor'], ['d', 'like']], 'd', 'like là động từ, các từ còn lại là danh từ.'),

  // II. GRAMMAR — Ex 1: Verb conjugation
  gsFill(
    U14_GR,
    'ta_gs_u14_gr1',
    'Unit 14 · Grammar · Ex 1: Complete the sentences with the correct form of the verbs.',
    [
      { label: '1. My dad ___ (watch) TV every morning.', answer: 'watches' },
      { label: '2. Children sometimes ___ (play) football in the park.', answer: 'play' },
      { label: '3. I usually ___ (get) up at 6 a.m.', answer: 'get' },
      { label: '4. The Earth ___ (move) around the Sun.', answer: 'moves' },
      { label: '5. She ___ (love) listening to music.', answer: 'loves' },
      { label: '6. Tom often ___ (walk) to school.', answer: 'walks' },
      { label: '7. My mom ___ (go) to the supermarket every day.', answer: 'goes' },
      { label: '8. His friends ___ (give) him a gift.', answer: 'give' },
      { label: '9. They ___ (like) reading books.', answer: 'like' },
      { label: '10. The dog ___ (run) away.', answer: 'runs' },
    ],
    { difficulty: 'co_ban' },
  ),

  // Grammar Ex 2: Circle the correct answers (10 items)
  gsMc(U14_GR, 'ta_gs_u14_gr2_01', 'Unit 14 · Grammar · Ex 2 (1/10): What is her hobby? - She ___ swimming.', [['a', 'likes'], ['b', 'like']], 'a', 'Chủ ngữ She dùng "likes".'),
  gsMc(U14_GR, 'ta_gs_u14_gr2_02', 'Unit 14 · Grammar · Ex 2 (2/10): ___ Sundays, we are at home.', [['a', 'On'], ['b', 'At']], 'a', 'Trước thứ trong tuần dùng "On".'),
  gsMc(U14_GR, 'ta_gs_u14_gr2_03', 'Unit 14 · Grammar · Ex 2 (3/10): My mum and I ___ dinner together.', [['a', 'cooks'], ['b', 'cook']], 'b', 'My mum and I (số nhiều) dùng "cook".'),
  gsMc(U14_GR, 'ta_gs_u14_gr2_04', 'Unit 14 · Grammar · Ex 2 (4/10): I read ___ in the morning with my dad.', [['a', 'book'], ['b', 'books']], 'b', 'Cụm từ phổ biến: read books (đọc sách).'),
  gsMc(U14_GR, 'ta_gs_u14_gr2_05', 'Unit 14 · Grammar · Ex 2 (5/10): ___ do you read books? - I read books in the evening.', [['a', 'When'], ['b', 'What']], 'a', 'Câu trả lời chỉ thời gian "in the evening" -> hỏi bằng "When".'),
  gsMc(U14_GR, 'ta_gs_u14_gr2_06', 'Unit 14 · Grammar · Ex 2 (6/10): I do the housework ___ Sundays.', [['a', 'on'], ['b', 'at']], 'a', 'Trước thứ trong tuần dùng "on".'),
  gsMc(U14_GR, 'ta_gs_u14_gr2_07', 'Unit 14 · Grammar · Ex 2 (7/10): I ___ the housework with my parents.', [['a', 'do'], ['b', 'does']], 'a', 'Chủ ngữ I dùng "do".'),
  gsMc(U14_GR, 'ta_gs_u14_gr2_08', 'Unit 14 · Grammar · Ex 2 (8/10): When do you ___ TV?', [['a', 'watches'], ['b', 'watch']], 'b', 'Sau trợ động từ "do" dùng động từ nguyên thể "watch".'),
  gsMc(U14_GR, 'ta_gs_u14_gr2_09', 'Unit 14 · Grammar · Ex 2 (9/10): I ___ books in the morning with my dad.', [['a', 'read'], ['b', 'reads']], 'a', 'Chủ ngữ I dùng "read".'),
  gsMc(U14_GR, 'ta_gs_u14_gr2_10', 'Unit 14 · Grammar · Ex 2 (10/10): I watch TV ___ noon.', [['a', 'on'], ['b', 'at']], 'b', 'Cụm cố định: at noon (vào buổi trưa).'),

  // Grammar Ex 3: 4-option MCQs (10 items)
  gsMc(U14_GR, 'ta_gs_u14_gr3_01', 'Unit 14 · Grammar · Ex 3 (1/10): I listen to music ___ noon.', [['a', 'in'], ['b', 'on'], ['c', 'into'], ['d', 'at']], 'd', 'at noon (vào buổi trưa).'),
  gsMc(U14_GR, 'ta_gs_u14_gr3_02', 'Unit 14 · Grammar · Ex 3 (2/10): What do you ___ on Sundays, Linh? - I do the housework.', [['a', 'did'], ['b', 'do'], ['c', 'does'], ['d', 'doing']], 'b', 'Sau "do you" dùng động từ nguyên thể "do".'),
  gsMc(U14_GR, 'ta_gs_u14_gr3_03', 'Unit 14 · Grammar · Ex 3 (3/10): She does ___ housework with her grandparents.', [['a', 'a'], ['b', 'the'], ['c', 'x'], ['d', 'an']], 'b', 'Cụm từ trong bài: do the housework.'),
  gsMc(U14_GR, 'ta_gs_u14_gr3_04', 'Unit 14 · Grammar · Ex 3 (4/10): What does your father do in the evening? - He ___ books.', [['a', 'reads'], ['b', 'read'], ['c', 'reading'], ['d', 'reades']], 'a', 'Chủ ngữ He (hiện tại đơn) -> reads.'),
  gsMc(U14_GR, 'ta_gs_u14_gr3_05', 'Unit 14 · Grammar · Ex 3 (5/10): What do you do in the morning? - I ___ my mum with the cooking.', [['a', 'helping'], ['b', 'help'], ['c', 'helps'], ['d', 'helped']], 'b', 'Chủ ngữ I dùng động từ nguyên thể "help".'),
  gsMc(U14_GR, 'ta_gs_u14_gr3_06', 'Unit 14 · Grammar · Ex 3 (6/10): I ___ the housework with my parents.', [['a', 'does'], ['b', 'done'], ['c', 'do'], ['d', 'doing']], 'c', 'Chủ ngữ I dùng "do".'),
  gsMc(U14_GR, 'ta_gs_u14_gr3_07', 'Unit 14 · Grammar · Ex 3 (7/10): When does he ___ TV?', [['a', 'watched'], ['b', 'watches'], ['c', 'watching'], ['d', 'watch']], 'd', 'Sau "does" dùng động từ nguyên thể "watch".'),
  gsMc(U14_GR, 'ta_gs_u14_gr3_08', 'Unit 14 · Grammar · Ex 3 (8/10): ___ do you do the housework? - I do the housework in the morning.', [['a', 'When'], ['b', 'Why'], ['c', 'How'], ['d', 'How often']], 'a', 'Trả lời thời gian "in the morning" -> When.'),
  gsMc(U14_GR, 'ta_gs_u14_gr3_09', 'Unit 14 · Grammar · Ex 3 (9/10): What ___ you do on Sundays? - I clean the floor.', [['a', 'doing'], ['b', 'did'], ['c', 'do'], ['d', 'does']], 'c', 'Hiện tại đơn với chủ ngữ "you" dùng trợ động từ "do".'),
  gsMc(U14_GR, 'ta_gs_u14_gr3_10', 'Unit 14 · Grammar · Ex 3 (10/10): What do you do in the morning? - I wash the ___.', [['a', 'cloths'], ['b', 'clothes'], ['c', 'clothed'], ['d', 'clothing']], 'b', 'Giặt quần áo: wash the clothes.'),

  // Grammar Ex 4: Find and correct mistakes
  gsFill(
    U14_GR,
    'ta_gs_u14_gr4',
    'Unit 14 · Grammar · Ex 4: Find and correct the mistake in each sentence.',
    [
      { label: '1. When do Hannah and Mary watch TV? - They watches TV at noon.', answer: 'watches -> watch', accepted: ['watch', 'watches → watch'] },
      { label: '2. What do you do on Tuesdays? - I goes to school.', answer: 'goes -> go', accepted: ['go', 'goes → go'] },
      { label: '3. I read books in the morning with mine dad.', answer: 'mine -> my', accepted: ['my', 'mine → my'] },
      { label: '4. When do you read books? - I read books in a evening.', answer: 'a -> the', accepted: ['the', 'a → the'] },
      { label: "5. What's your hobby, Mai? - I likes watching TV.", answer: 'likes -> like', accepted: ['like', 'likes → like'] },
      { label: '6. When do you listen in music? - At noon.', answer: 'in -> to', accepted: ['to', 'in → to'] },
      { label: '7. It are Sunday today. We are at home.', answer: 'are -> is', accepted: ['is', 'are → is'] },
      { label: '8. When do you read book? - In the morning.', answer: 'book -> books', accepted: ['books', 'book → books'] },
      { label: '9. Where do you do on Sundays? - I clean the floor.', answer: 'Where -> What', accepted: ['What', 'Where → What'] },
      { label: '10. What is her hobby? - He likes playing football.', answer: 'her -> his', accepted: ['He -> She', 'his', 'She', 'her → his', 'He → She'] },
    ],
  ),

  // III. READING — Ex 1: Match questions with answers (10 pairs)
  gsMatch(
    U14_RD,
    'ta_gs_u14_rd1',
    'Unit 14 · Reading · Ex 1: Match the questions with the suitable answers.',
    [
      { leftText: '1. What do you do in the morning?', rightText: 'I wash the dishes.' },
      { leftText: '2. What does Anna do in the morning?', rightText: 'She helps her mum with the cooking.' },
      { leftText: '3. What does he look like?', rightText: "He's short. He has a round face." },
      { leftText: '4. What does he do?', rightText: "He's an actor." },
      { leftText: '5. When do you watch TV?', rightText: 'I watch TV at noon.' },
      { leftText: '6. What does she look like?', rightText: "She's tall. She has long hair." },
      { leftText: '7. How many people are there in your family?', rightText: 'There are four.' },
      { leftText: '8. Does your mother work at a nursing home?', rightText: "No, she doesn't. She works at a hospital." },
      { leftText: '9. What does he do in the afternoon?', rightText: 'He plays soccer.' },
      { leftText: '10. My birthday party is on Friday. Can you come to my party?', rightText: 'Yes, I can.' },
    ],
    { leftColumnTitle: 'Questions', rightColumnTitle: 'Answers' },
  ),

  // Reading Ex 2: Number sentences in order (8-turn dialogue Tom & John)
  gsMatch(
    U14_RD,
    'ta_gs_u14_rd2',
    'Unit 14 · Reading · Ex 2: Put the sentences in the correct order (1 → 8) for the dialogue between Tom and John.',
    [
      { leftText: 'Turn 1', rightText: 'A. Tom: Tell me about your morning routine, John.' },
      { leftText: 'Turn 2', rightText: 'C. John: My morning routine? After I get up, I always go jogging.' },
      { leftText: 'Turn 3', rightText: "G. Tom: I don't particularly appreciate jogging. What time do you go to work, John?" },
      { leftText: 'Turn 4', rightText: "D. John: I go to work at 8 o'clock. What do you do after you get up, Tom?" },
      { leftText: 'Turn 5', rightText: 'E. Tom: I have breakfast, then go to work.' },
      { leftText: 'Turn 6', rightText: 'B. John: What do you do at noon, Tom?' },
      { leftText: 'Turn 7', rightText: 'H. Tom: I have lunch and take a rest at my company. How about you, John?' },
      { leftText: 'Turn 8', rightText: 'F. John: I go home then have lunch.' },
    ],
    { leftColumnTitle: 'Dialogue Order', rightColumnTitle: 'Sentence' },
  ),

  // Reading Ex 3: TONY'S DAY (5 MCQs)
  gsMc(
    U14_RD,
    'ta_gs_u14_rd3_01',
    'Unit 14 · Reading · Ex 3 (1/5): What does Tony usually do before breakfast in the morning?',
    [
      ['a', 'He usually wakes up early, takes a shower, brushes his teeth, and gets dressed.'],
      ['b', 'He usually wake up early, take a shower, brush his teeth, and get dressed.'],
    ],
    'a',
    'Chủ ngữ He (ngôi thứ 3 số ít) phải chia các động từ: wakes, takes, brushes, gets.',
    {
      contextPassage:
        "TONY'S DAY\nI usually wake up early and prepare for the day in the morning. I take a shower, brush my teeth and get dressed. After that, I like to have a nutritious breakfast that gives me energy for the day ahead. In the afternoon, I usually work on my tasks or run errands, depending on my schedule. I also like to take short breaks throughout the day to refresh my mind and stay productive. In the evening, I wind down by spending time with my family or doing something I enjoy. This could be reading a book, watching a movie, or practicing relaxation techniques to help me sleep better at night. I maintain a balanced routine to stay healthy and happy throughout the day.",
    },
  ),
  gsMc(U14_RD, 'ta_gs_u14_rd3_02', 'Unit 14 · Reading · Ex 3 (2/5): What does he like to have for breakfast?', [['a', 'He like to have a nutritious breakfast that gives my energy for the day ahead.'], ['b', 'He likes to have a nutritious breakfast that gives him energy for the day ahead.']], 'b', 'Động từ "likes" chia đúng với He và đại từ tân ngữ "him".'),
  gsMc(U14_RD, 'ta_gs_u14_rd3_03', 'Unit 14 · Reading · Ex 3 (3/5): What does he do in the afternoon?', [['a', 'He usually works on his tasks or runs errands, depending on his schedule.'], ['b', 'He usually work on his tasks or run errands, depending on his schedule.']], 'a', 'Chủ ngữ He chia động từ "works" và "runs".'),
  gsMc(U14_RD, 'ta_gs_u14_rd3_04', 'Unit 14 · Reading · Ex 3 (4/5): What does he do to stay productive throughout the day?', [['a', 'He takes short breaks throughout the day to refresh his mind and stay productive.'], ['b', 'He takes short breaks throughout the day to refresh my mind and stay productive.']], 'a', 'Tính từ sở hữu phải là "his mind" tương ứng với chủ ngữ "He".'),
  gsMc(U14_RD, 'ta_gs_u14_rd3_05', 'Unit 14 · Reading · Ex 3 (5/5): What does he do in the evening to wind down?', [['a', 'He spends time with him family or does something they enjoy like reading a book, watching a movie, or practicing relaxation techniques to help him sleep better at night.'], ['b', 'He spends time with his family or does something he enjoys like reading a book, watching a movie, or practicing relaxation techniques to help him sleep better at night.']], 'b', 'Dùng đúng "his family" và "something he enjoys".'),

  // IV. WRITING — Ex 1 Task 1 & Task 2
  gsFill(
    U14_WR,
    'ta_gs_u14_wr1_t1',
    'Unit 14 · Writing · Ex 1 (Task 1): Write questions and answers using the information given. (Example: you / watch TV / in the evening → What do you do in the evening? - I watch TV.)',
    [
      { label: '1. your mom / cook a meal / in the afternoon', answer: 'What does your mom do in the afternoon? - She cooks meals.', accepted: ['What does your mom do in the afternoon? - She cooks a meal.'] },
      { label: '2. your brother / read books / in the evening', answer: 'What does your brother do in the evening? - He reads books.' },
      { label: '3. your father / watch TV / in the afternoon', answer: 'What does your father do in the afternoon? - He watches TV.' },
      { label: '4. you / do housework / in the evening', answer: 'What do you do in the evening? - I do housework.', accepted: ['What do you do in the evening? - I do the housework.'] },
      { label: '5. your sister / wash the dishes / in the evening', answer: 'What does your sister do in the evening? - She washes the dishes.' },
      { label: '6. you / help my mom with the cooking / in the afternoon', answer: 'What do you do in the afternoon? - I help my mom with the cooking.' },
      { label: '7. she / wash the clothes / in the morning', answer: 'What does she do in the morning? - She washes the clothes.' },
      { label: '8. your friends / watch TV together / in the morning', answer: 'What do your friends do in the morning? - They watch TV together.' },
      { label: '9. he / play tennis / in the afternoon', answer: 'What does he do in the afternoon? - He plays tennis.' },
      { label: '10. he / clean the floor / in the evening', answer: 'What does he do in the evening? - He cleans the floor.' },
    ],
  ),
  gsFill(
    U14_WR,
    'ta_gs_u14_wr1_t2',
    'Unit 14 · Writing · Ex 1 (Task 2): Write questions and answers using the information given. (Example: you / watch TV / at noon → When do you watch TV? - I watch TV at noon.)',
    [
      { label: '1. she / clean the floor / in the afternoon', answer: 'When does she clean the floor? - She cleans the floor in the afternoon.' },
      { label: '2. Linda / read books / in the evening', answer: 'When does Linda read books? - She reads books in the evening.', accepted: ['When does Linda read books? - Linda reads books in the evening.'] },
      { label: '3. they / clean the floor / in the morning', answer: 'When do they clean the floor? - They clean the floor in the morning.' },
      { label: '4. she / help with the cooking / in the evening', answer: 'When does she help her mom with the cooking? - She helps her mom with the cooking in the evening.', accepted: ['When does she help with the cooking? - She helps with the cooking in the evening.'] },
      { label: '5. Tom / wash the clothes / at noon', answer: 'When does Tom wash the clothes? - Tom washes the clothes at noon.', accepted: ['When does Tom wash the clothes? - He washes the clothes at noon.'] },
      { label: '6. Mai / do her homework / in the evening', answer: 'When does Mai do her homework? - Mai does her homework in the evening.', accepted: ['When does Mai do her homework? - She does her homework in the evening.'] },
      { label: '7. Hoa and Long / go swimming / in the morning', answer: 'When do Hoa and Long go swimming? - They go swimming in the morning.' },
      { label: '8. he / wash the dishes / in the evening', answer: 'When does he wash the dishes? - He washes the dishes in the evening.' },
      { label: '9. they / play tennis / in the afternoon', answer: 'When do they play tennis? - They play tennis in the afternoon.' },
      { label: '10. Mary / do the housework / in the afternoon', answer: 'When does Mary do the housework? - She does the housework in the afternoon.', accepted: ['When does Mary do the housework? - Mary does the housework in the afternoon.'] },
    ],
  ),

  // Writing Ex 2: Sentence Order (10 items)
  gsOrder(U14_WR, 'ta_gs_u14_wr2_01', 'Unit 14 · Writing · Ex 2 (1/10): Put the words/phrases in the correct order to make a complete sentence.', ['is', 'What', 'hobby,', 'your', 'Sam?', '-', 'I', 'cartoons.', 'watching', 'like'], 'What is your hobby, Sam? - I like watching cartoons.'),
  gsOrder(U14_WR, 'ta_gs_u14_wr2_02', 'Unit 14 · Writing · Ex 2 (2/10): Put the words/phrases in the correct order to make a complete sentence.', ['do you do', 'When', 'housework?', 'the', '-', 'in the morning.', 'I', 'housework', 'the', 'do'], 'When do you do the housework? - I do the housework in the morning.'),
  gsOrder(U14_WR, 'ta_gs_u14_wr2_03', 'Unit 14 · Writing · Ex 2 (3/10): Put the words/phrases in the correct order to make a complete sentence.', ['do', 'What', 'your', 'on', 'does', 'Sundays?', 'brother', '-', 'the', 'He', 'clothes.', 'washes'], 'What does your brother do on Sundays? - He washes the clothes.'),
  gsOrder(U14_WR, 'ta_gs_u14_wr2_04', 'Unit 14 · Writing · Ex 2 (4/10): Put the words/phrases in the correct order to make a complete sentence.', ['I', 'with', 'read', 'my', 'in the morning', 'dad.', 'books'], 'I read books in the morning with my dad.', { acceptedSentences: ['I read books with my dad in the morning.'] }),
  gsOrder(U14_WR, 'ta_gs_u14_wr2_05', 'Unit 14 · Writing · Ex 2 (5/10): Put the words/phrases in the correct order to make a complete sentence.', ['watch TV?', 'When', 'you', 'do', '-', 'I', 'in the morning.', 'TV', 'watch'], 'When do you watch TV? - I watch TV in the morning.'),
  gsOrder(U14_WR, 'ta_gs_u14_wr2_06', 'Unit 14 · Writing · Ex 2 (6/10): Put the words/phrases in the correct order to make a complete sentence.', ['Linh?', 'What', 'do', 'on', 'do', 'Sundays,', 'you', '-', 'do', 'housework.', 'I', 'the'], 'What do you do on Sundays, Linh? - I do the housework.'),
  gsOrder(U14_WR, 'ta_gs_u14_wr2_07', 'Unit 14 · Writing · Ex 2 (7/10): Put the words/phrases in the correct order to make a complete sentence.', ['I', 'housework', 'do', 'on Sundays.', 'a lot of'], 'I do a lot of housework on Sundays.'),
  gsOrder(U14_WR, 'ta_gs_u14_wr2_08', 'Unit 14 · Writing · Ex 2 (8/10): Put the words/phrases in the correct order to make a complete sentence.', ['in the morning?', 'do you do', 'What', '-', 'the cooking.', 'I', 'help', 'with', 'my mum'], 'What do you do in the morning? - I help my mum with the cooking.'),
  gsOrder(U14_WR, 'ta_gs_u14_wr2_09', 'Unit 14 · Writing · Ex 2 (9/10): Put the words/phrases in the correct order to make a complete sentence.', ['the housework', 'my family', 'does', 'At the weekend,', 'together.'], 'At the weekend, my family does the housework together.'),
  gsOrder(U14_WR, 'ta_gs_u14_wr2_10', 'Unit 14 · Writing · Ex 2 (10/10): Put the words/phrases in the correct order to make a complete sentence.', ['do you do?', 'In the evening,', 'what', '-', 'my family.', 'I', 'with', 'watch TV'], 'In the evening, what do you do? - I watch TV with my family.'),
];

// =============================================================================
// UNIT 15: MY FAMILY'S WEEKENDS
// =============================================================================
const U15_PH = s('ta_gs_u15', 'ta_gs_u15_phonetics', 'ta_gs_exam_u15');
const U15_VC = s('ta_gs_u15', 'ta_gs_u15_vocab', 'ta_gs_exam_u15');
const U15_GR = s('ta_gs_u15', 'ta_gs_u15_grammar', 'ta_gs_exam_u15');
const U15_RD = s('ta_gs_u15', 'ta_gs_u15_reading', 'ta_gs_exam_u15');
const U15_WR = s('ta_gs_u15', 'ta_gs_u15_writing', 'ta_gs_exam_u15');

const UNIT_15: GsQuestionList = [
  // PART 1. PHONETICS — Ex 1: Write S or G (10 pictures)
  gsLetterBlank(U15_PH, 'ta_gs_u15_ph1_01', 'Unit 15 · Phonetics · Ex 1 (1/10): Look at the picture and write S or G to complete the word.', 'MEA _ URE', 'MEASURE', { imageSlug: 'measure', imageCaption: 'Đo lường' }),
  gsLetterBlank(U15_PH, 'ta_gs_u15_ph1_02', 'Unit 15 · Phonetics · Ex 1 (2/10): Look at the picture and write S or G to complete the word.', 'PI _', 'PIG', { imageSlug: 'pig', imageCaption: 'Con lợn' }),
  gsLetterBlank(U15_PH, 'ta_gs_u15_ph1_03', 'Unit 15 · Phonetics · Ex 1 (3/10): Look at the picture and write S or G to complete the word.', '_ OLD', 'GOLD', { imageSlug: 'gold', imageCaption: 'Thỏi vàng' }),
  gsLetterBlank(U15_PH, 'ta_gs_u15_ph1_04', 'Unit 15 · Phonetics · Ex 1 (4/10): Look at the picture and write S or G to complete the word.', 'BA _', 'BAG', { imageSlug: 'bag', imageCaption: 'Cặp sách / Ba lô' }),
  gsLetterBlank(U15_PH, 'ta_gs_u15_ph1_05', 'Unit 15 · Phonetics · Ex 1 (5/10): Look at the picture and write S or G to complete the word.', 'TREA _ URE', 'TREASURE', { imageSlug: 'treasure', imageCaption: 'Kho báu' }),
  gsLetterBlank(U15_PH, 'ta_gs_u15_ph1_06', 'Unit 15 · Phonetics · Ex 1 (6/10): Look at the picture and write S or G to complete the word.', 'VI _ ION', 'VISION', { imageSlug: 'vision', imageCaption: 'Thị giác / Ánh mắt' }),
  gsLetterBlank(U15_PH, 'ta_gs_u15_ph1_07', 'Unit 15 · Phonetics · Ex 1 (7/10): Look at the picture and write S or G to complete the word.', '_ ARDEN', 'GARDEN', { imageSlug: 'garden', imageCaption: 'Khu vườn' }),
  gsLetterBlank(U15_PH, 'ta_gs_u15_ph1_08', 'Unit 15 · Phonetics · Ex 1 (8/10): Look at the picture and write S or G to complete the word.', '_ IRLS', 'GIRLS', { imageSlug: 'girls', imageCaption: 'Các bạn gái' }),
  gsLetterBlank(U15_PH, 'ta_gs_u15_ph1_09', 'Unit 15 · Phonetics · Ex 1 (9/10): Look at the picture and write S or G to complete the word.', '_ REEN', 'GREEN', { imageSlug: 'green', imageCaption: 'Màu xanh lá cây' }),
  gsLetterBlank(U15_PH, 'ta_gs_u15_ph1_10', 'Unit 15 · Phonetics · Ex 1 (10/10): Look at the picture and write S or G to complete the word.', 'TELEVI _ ION', 'TELEVISION', { imageSlug: 'tv', imageCaption: 'Ti-vi' }),

  // Phonetics Ex 2: Drag-sort /g/ vs /ʒ/
  gsDragSort(
    U15_PH,
    'ta_gs_u15_ph2',
    'Unit 15 · Phonetics · Ex 2: Sort the words into the correct /g/ or /ʒ/ sound group.',
    'Sort each word by the sound of the underlined letter: /g/ or /ʒ/.',
    [
      { id: 'sound_g', label: 'Sound /g/', description: 'Consonant /g/', words: ['e<u>gg</u>', '<u>g</u>o', '<u>g</u>oat'] },
      { id: 'sound_zh', label: 'Sound /ʒ/', description: 'Consonant /ʒ/', words: ['gara<u>g</u>e', 'massa<u>g</u>e', 'A<u>s</u>ian'] },
    ],
  ),

  // Phonetics Ex 3: Different sound
  gsMc(U15_PH, 'ta_gs_u15_ph3_01', 'Unit 15 · Phonetics · Ex 3 (1/5): Find the word which has a different sound in the part underlined.', [['a', 'trea<u>s</u>ure'], ['b', 'mea<u>s</u>ure'], ['c', 'clo<u>s</u>ure'], ['d', '<u>s</u>ing']], 'd', 'sing phát âm /s/, các từ còn lại phát âm /ʒ/.'),
  gsMc(U15_PH, 'ta_gs_u15_ph3_02', 'Unit 15 · Phonetics · Ex 3 (2/5): Find the word which has a different sound in the part underlined.', [['a', 'gara<u>g</u>e'], ['b', '<u>g</u>oat'], ['c', '<u>g</u>lass'], ['d', '<u>g</u>old']], 'a', 'garage (chữ g thứ hai) phát âm /ʒ/, các từ còn lại phát âm /g/.'),
  gsMc(U15_PH, 'ta_gs_u15_ph3_03', 'Unit 15 · Phonetics · Ex 3 (3/5): Find the word which has a different sound in the part underlined.', [['a', 'e<u>gg</u>'], ['b', 'pi<u>gg</u>y'], ['c', 'fo<u>gg</u>y'], ['d', '<u>g</u>ym']], 'd', 'gym phát âm /dʒ/, các từ còn lại phát âm /g/.'),
  gsMc(U15_PH, 'ta_gs_u15_ph3_04', 'Unit 15 · Phonetics · Ex 3 (4/5): Find the word which has a different sound in the part underlined.', [['a', 'colla<u>g</u>en'], ['b', '<u>g</u>ender'], ['c', '<u>s</u>ix'], ['d', '<u>g</u>enius']], 'c', 'six phát âm /s/, các từ còn lại phát âm /dʒ/.'),
  gsMc(U15_PH, 'ta_gs_u15_ph3_05', 'Unit 15 · Phonetics · Ex 3 (5/5): Find the word which has a different sound in the part underlined.', [['a', '<u>g</u>ift'], ['b', '<u>g</u>arden'], ['c', '<u>g</u>ene'], ['d', '<u>g</u>un']], 'c', 'gene phát âm /dʒ/, các từ còn lại phát âm /g/.'),

  // PART 2. I. VOCABULARY — Ex 1 (6 pictures)
  gsLetterBlank(U15_VC, 'ta_gs_u15_vc1_01', 'Unit 15 · Vocabulary · Ex 1 (1/6): Look at the picture and fill in the missing letters to complete the word.', 'S _ _ _ _ _ _ _   P _ _ _', 'SWIMMING POOL', { imageSlug: 'swimming_pool', imageCaption: 'Bể bơi' }),
  gsLetterBlank(U15_VC, 'ta_gs_u15_vc1_02', 'Unit 15 · Vocabulary · Ex 1 (2/6): Look at the picture and fill in the missing letters to complete the word.', 'C _ _ _ _ _', 'CINEMA', { imageSlug: 'cinema', imageCaption: 'Rạp chiếu phim' }),
  gsLetterBlank(U15_VC, 'ta_gs_u15_vc1_03', 'Unit 15 · Vocabulary · Ex 1 (3/6): Look at the picture and fill in the missing letters to complete the word.', 'B _ _ _ _ _', 'BAKERY', { imageSlug: 'bakery', imageCaption: 'Tiệm bánh mì' }),
  gsLetterBlank(U15_VC, 'ta_gs_u15_vc1_04', 'Unit 15 · Vocabulary · Ex 1 (4/6): Look at the picture and fill in the missing letters to complete the word.', 'B _ _ _ _ _ _ _ _', 'BOOKSTORE', { imageSlug: 'bookstore', imageCaption: 'Hiệu sách' }),
  gsLetterBlank(U15_VC, 'ta_gs_u15_vc1_05', 'Unit 15 · Vocabulary · Ex 1 (5/6): Look at the picture and fill in the missing letters to complete the word.', 'Y _ _ _', 'YOGA', { imageSlug: 'yoga', imageCaption: 'Bài tập thiền dẻo dai' }),
  gsLetterBlank(U15_VC, 'ta_gs_u15_vc1_06', 'Unit 15 · Vocabulary · Ex 1 (6/6): Look at the picture and fill in the missing letters to complete the word.', 'T _ _ _ _ _', 'TENNIS', { imageSlug: 'tennis', imageCaption: 'Quần vợt' }),

  // Vocabulary Ex 2: Reorder letters
  gsFill(
    U15_VC,
    'ta_gs_u15_vc2',
    'Unit 15 · Vocabulary · Ex 2: Reorder the letters to make the correct words.',
    [
      { label: '1. W-I-M-S →', answer: 'SWIM' },
      { label: '2. K-O-C-O →', answer: 'COOK' },
      { label: '3. P-S-O-H-I-G-N-P →', answer: 'SHOPPING' },
      { label: '4. E-C-N-E-R-T →', answer: 'CENTER' },
      { label: '5. L-A-Y-P →', answer: 'PLAY' },
      { label: '6. A-E-V-H →', answer: 'HAVE' },
      { label: '7. F-I-M-L →', answer: 'FILM' },
      { label: '8. M-L-A-E →', answer: 'MEAL' },
      { label: '9. G-O-Y-A →', answer: 'YOGA' },
      { label: '10. S-P-R-T-O →', answer: 'SPORT' },
    ],
    { difficulty: 'co_ban' },
  ),

  // Vocabulary Ex 3: Odd one out
  gsMc(U15_VC, 'ta_gs_u15_vc3_01', 'Unit 15 · Vocabulary · Ex 3 (1/5): Odd one out.', [['a', 'what'], ['b', 'go'], ['c', 'play'], ['d', 'stay']], 'a', 'what là từ để hỏi, các từ còn lại là động từ.'),
  gsMc(U15_VC, 'ta_gs_u15_vc3_02', 'Unit 15 · Vocabulary · Ex 3 (2/5): Odd one out.', [['a', 'sports center'], ['b', 'cinema'], ['c', 'swimming pool'], ['d', 'do']], 'd', 'do là động từ, các từ còn lại là địa điểm.'),
  gsMc(U15_VC, 'ta_gs_u15_vc3_03', 'Unit 15 · Vocabulary · Ex 3 (3/5): Odd one out.', [['a', 'watch'], ['b', 'center'], ['c', 'swim'], ['d', 'cook']], 'b', 'center là danh từ, các từ còn lại là động từ.'),
  gsMc(U15_VC, 'ta_gs_u15_vc3_04', 'Unit 15 · Vocabulary · Ex 3 (4/5): Odd one out.', [['a', 'yoga'], ['b', 'tennis'], ['c', 'gym'], ['d', 'play']], 'd', 'play là động từ, các từ còn lại là danh từ về thể thao.'),
  gsMc(U15_VC, 'ta_gs_u15_vc3_05', 'Unit 15 · Vocabulary · Ex 3 (5/5): Odd one out.', [['a', 'nice'], ['b', 'badminton'], ['c', 'volleyball'], ['d', 'tennis']], 'a', 'nice là tính từ, các từ còn lại là các môn thể thao.'),

  // II. GRAMMAR — Ex 1: Circle the correct answers (10 items)
  gsMc(U15_GR, 'ta_gs_u15_gr1_01', 'Unit 15 · Grammar · Ex 1 (1/10): Where do you ___ on Saturdays? - I go to the zoo.', [['a', 'goes'], ['b', 'go']], 'b', 'Sau trợ động từ "do" dùng động từ nguyên thể "go".'),
  gsMc(U15_GR, 'ta_gs_u15_gr1_02', 'Unit 15 · Grammar · Ex 1 (2/10): I ___ at home on Sundays.', [['a', 'stay'], ['b', 'stays']], 'a', 'Chủ ngữ I dùng "stay".'),
  gsMc(U15_GR, 'ta_gs_u15_gr1_03', 'Unit 15 · Grammar · Ex 1 (3/10): Her mother ___ shopping.', [['a', 'go'], ['b', 'goes']], 'b', 'Her mother (số ít) dùng "goes".'),
  gsMc(U15_GR, 'ta_gs_u15_gr1_04', 'Unit 15 · Grammar · Ex 1 (4/10): In the evening, we have ___ nice meal together.', [['a', 'a'], ['b', 'an']], 'a', 'nice bắt đầu bằng phụ âm /n/ -> a nice meal.'),
  gsMc(U15_GR, 'ta_gs_u15_gr1_05', 'Unit 15 · Grammar · Ex 1 (5/10): I go to ___ cinema.', [['a', 'a'], ['b', 'the']], 'b', 'Cụm cố định: go to the cinema.'),
  gsMc(U15_GR, 'ta_gs_u15_gr1_06', 'Unit 15 · Grammar · Ex 1 (6/10): They go to the ___ center.', [['a', 'sports'], ['b', 'sport']], 'a', 'Cụm danh từ: sports center (trung tâm thể thao).'),
  gsMc(U15_GR, 'ta_gs_u15_gr1_07', 'Unit 15 · Grammar · Ex 1 (7/10): She goes ___ with my sister.', [['a', 'shop'], ['b', 'shopping']], 'b', 'Cụm động từ: go shopping (đi mua sắm).'),
  gsMc(U15_GR, 'ta_gs_u15_gr1_08', 'Unit 15 · Grammar · Ex 1 (8/10): Ben and ___ family do a lot of things.', [['a', 'he'], ['b', 'his']], 'b', 'Trước danh từ "family" dùng tính từ sở hữu "his".'),
  gsMc(U15_GR, 'ta_gs_u15_gr1_09', 'Unit 15 · Grammar · Ex 1 (9/10): What does she do on Sundays? - She ___ meals.', [['a', 'cooks'], ['b', 'cook']], 'a', 'Chủ ngữ She dùng "cooks".'),
  gsMc(U15_GR, 'ta_gs_u15_gr1_10', 'Unit 15 · Grammar · Ex 1 (10/10): Tom and his friend ___ to the cinema on Sundays.', [['a', 'went'], ['b', 'go']], 'b', 'on Sundays chỉ thói quen hiện tại -> hiện tại đơn "go".'),

  // Grammar Ex 2: 4-option MCQs (10 items)
  gsMc(U15_GR, 'ta_gs_u15_gr2_01', 'Unit 15 · Grammar · Ex 2 (1/10): Mary and ___ friends go to the zoo on Saturdays.', [['a', 'his'], ['b', 'her'], ['c', 'he'], ['d', 'she']], 'b', 'Mary là tên nữ nên tính từ sở hữu trước "friends" là "her" (bạn bè của cô ấy).'),
  gsMc(U15_GR, 'ta_gs_u15_gr2_02', 'Unit 15 · Grammar · Ex 2 (2/10): On Sundays, ___ stay at home and do the housework.', [['a', 'he'], ['b', 'she'], ['c', 'it'], ['d', 'we']], 'd', 'Động từ "stay" và "do" nguyên thể -> chủ ngữ số nhiều "we".'),
  gsMc(U15_GR, 'ta_gs_u15_gr2_03', 'Unit 15 · Grammar · Ex 2 (3/10): What do your family do in the cinema? - We ___ films.', [['a', 'watch'], ['b', 'watching'], ['c', 'watched'], ['d', 'watches']], 'a', 'Chủ ngữ We ở hiện tại đơn dùng "watch".'),
  gsMc(U15_GR, 'ta_gs_u15_gr2_04', 'Unit 15 · Grammar · Ex 2 (4/10): Jack ___ at home on Mondays.', [['a', 'stays'], ['b', 'stayed'], ['c', 'stay'], ['d', 'staying']], 'a', 'Jack (số ít) + thói quen on Mondays -> stays.'),
  gsMc(U15_GR, 'ta_gs_u15_gr2_05', 'Unit 15 · Grammar · Ex 2 (5/10): My family do a lot of things ___ the weekend together.', [['a', 'into'], ['b', 'at'], ['c', 'up'], ['d', 'in']], 'b', 'Cụm cố định: at the weekend.'),
  gsMc(U15_GR, 'ta_gs_u15_gr2_06', 'Unit 15 · Grammar · Ex 2 (6/10): I ___ to the cinema on Sundays with my family.', [['a', 'going'], ['b', 'went'], ['c', 'goes'], ['d', 'go']], 'd', 'Chủ ngữ I + on Sundays -> go.'),
  gsMc(U15_GR, 'ta_gs_u15_gr2_07', 'Unit 15 · Grammar · Ex 2 (7/10): My younger sister goes to ___ sports center.', [['a', 'the'], ['b', 'an'], ['c', 'x'], ['d', 'a']], 'a', 'Cụm cố định: go to the sports center.'),
  gsMc(U15_GR, 'ta_gs_u15_gr2_08', 'Unit 15 · Grammar · Ex 2 (8/10): She ___ shopping with her younger brother.', [['a', 'going'], ['b', 'gos'], ['c', 'goes'], ['d', 'goed']], 'c', 'go thêm -es với ngôi thứ 3 số ít -> goes.'),
  gsMc(U15_GR, 'ta_gs_u15_gr2_09', 'Unit 15 · Grammar · Ex 2 (9/10): We watch television ___ Sundays.', [['a', 'at'], ['b', 'on'], ['c', 'during'], ['d', 'before']], 'b', 'Trước các ngày trong tuần dùng "on".'),
  gsMc(U15_GR, 'ta_gs_u15_gr2_10', 'Unit 15 · Grammar · Ex 2 (10/10): What does Jenny do on Thursdays? - She ___ meals.', [['a', 'cooking'], ['b', 'cooked'], ['c', 'cooker'], ['d', 'cooks']], 'd', 'Chủ ngữ She ở hiện tại đơn dùng "cooks".'),

  // Grammar Ex 3: Word box fill (10 blanks)
  gsFill(
    U15_GR,
    'ta_gs_u15_gr3',
    'Unit 15 · Grammar · Ex 3: Fill in each blank with an appropriate word from the box: [ watches | likes | they | always | work | my | get | does | in | don\'t ].',
    [
      { label: '1. He ___ TV every day.', answer: 'watches' },
      { label: '2. How often ___ she go to the zoo?', answer: 'does' },
      { label: '3. I ___ brush my teeth.', answer: 'always' },
      { label: '4. What does she do ___ the morning?', answer: 'in' },
      { label: '5. He ___ playing chess with his friends.', answer: 'likes' },
      { label: '6. Does she go to ___ by bus?', answer: 'work' },
      { label: '7. Do ___ often play tennis?', answer: 'they' },
      { label: '8. Do you like badminton? - No, I ___.', answer: "don't" },
      { label: "9. I ___ up at seven o'clock in the morning.", answer: 'get' },
      { label: '10. I usually wash ___ clothes.', answer: 'my' },
    ],
    { difficulty: 'co_ban' },
  ),

  // Grammar Ex 4: Find and correct mistakes
  gsFill(
    U15_GR,
    'ta_gs_u15_gr4',
    'Unit 15 · Grammar · Ex 4: Find and correct the mistake in each sentence.',
    [
      { label: '1. I stay at home in Sundays.', answer: 'in -> on', accepted: ['on', 'in → on'] },
      { label: '2. In the evening, we has a nice meal together.', answer: 'has -> have', accepted: ['have', 'has → have'] },
      { label: '3. I goes to the bookstore on Tuesdays.', answer: 'goes -> go', accepted: ['go', 'goes → go'] },
      { label: '4. Her mother go shopping on Friday afternoon.', answer: 'go -> goes', accepted: ['goes', 'go → goes'] },
      { label: '5. They go to a sports center near their house.', answer: 'a -> the', accepted: ['the', 'a → the'] },
      { label: '6. What do she go on Saturday? - She goes to the cinema.', answer: 'do -> does', accepted: ['does', 'What do -> Where does', 'do → does'] },
      { label: '7. My family do a lot of thing at the weekend together.', answer: 'thing -> things', accepted: ['things', 'thing → things'] },
      { label: '8. On Sundays, we stay at home and does the housework.', answer: 'does -> do', accepted: ['do', 'does → do'] },
      { label: '9. When do you go on Saturdays? - I go to the zoo.', answer: 'When -> Where', accepted: ['Where', 'When → Where'] },
      { label: '10. What does he do on Sundays? - He watch films on TV.', answer: 'watch -> watches', accepted: ['watches', 'watch → watches'] },
    ],
  ),

  // III. READING — Ex 1: Match questions with answers (10 pairs)
  gsMatch(
    U15_RD,
    'ta_gs_u15_rd1',
    'Unit 15 · Reading · Ex 1: Match the questions with the suitable answers.',
    [
      { leftText: '1. Where does your father go on Saturdays?', rightText: 'He goes to the gym.' },
      { leftText: '2. What do you do on Sundays?', rightText: 'I clean the floor on Sundays.' },
      { leftText: '3. What is his hobby, Sam?', rightText: 'He likes playing football.' },
      { leftText: '4. When do you read books?', rightText: 'I read books in the evening.' },
      { leftText: '5. Do you have a brother, Tom?', rightText: 'Yes, I do.' },
      { leftText: '6. What does your father look like?', rightText: "He's short and big." },
      { leftText: '7. How old is your father, Mai?', rightText: "He's forty." },
      { leftText: '8. What does she do on Sundays?', rightText: 'She cooks meals.' },
      { leftText: '9. How old is your grandmother?', rightText: "She's sixty-nine." },
      { leftText: '10. What does your teacher look like?', rightText: 'She has small eyes.' },
    ],
    { leftColumnTitle: 'Questions', rightColumnTitle: 'Answers' },
  ),

  // Reading Ex 2: Jimmy's weekends (with colorful picture)
  gsFill(
    U15_RD,
    'ta_gs_u15_rd2',
    'Unit 15 · Reading · Ex 2: Read the text and fill in the blanks with the suitable words: [ afternoon | are | breakfast | friends | helps ].',
    [
      { label: 'Blank (1):', answer: 'are' },
      { label: 'Blank (2):', answer: 'helps' },
      { label: 'Blank (3):', answer: 'afternoon' },
      { label: 'Blank (4):', answer: 'breakfast' },
      { label: 'Blank (5):', answer: 'friends' },
    ],
    {
      imageSlug: 'u15_jimmy',
      imageCaption: 'Bạn Jimmy ôm sách vẫy tay chào',
      contextPassage:
        "Jimmy's weekends (1) ___ always special. On Saturdays, he (2) ___ his mom with chores around the house, like cleaning his room and watering the plants. In the (3) ___, he goes to the park to play with his friends. On Sundays, Jimmy and his family go to the library to read books together. They also have a yummy (4) ___ with pancakes. Jimmy loves his weekends because he gets to spend time with family and (5) ___ while doing fun things.",
    },
  ),

  // Reading Ex 3: Read passage and answer 5 questions
  gsFill(
    U15_RD,
    'ta_gs_u15_rd3',
    'Unit 15 · Reading · Ex 3: Read the passage, then answer the questions.',
    [
      { label: '1. What does his family like to do on weekends?', answer: 'His family likes to spend time together doing different things.', accepted: ['They like to spend time together doing different things.'] },
      { label: '2. Where do they go to play games and have a picnic?', answer: 'They go to the park.', accepted: ['To the park.', 'The park.'] },
      { label: '3. What do they do at the beach?', answer: 'They build sandcastles or swim in the ocean.' },
      { label: '4. Do they enjoy going on bike rides?', answer: 'Yes, they do.' },
      { label: '5. Do they enjoy hiking in the woods?', answer: 'Yes, they do.' },
    ],
    {
      contextPassage:
        "My family's weekends are always fun. We like to spend time together doing different things. Sometimes we go to the park and play games or have a picnic. We also go to the beach, build sandcastles, or swim in the ocean. We also love going on bike rides or hiking in the woods. We might watch a movie or play a game together in the evenings. No matter what we do, spending time with my family on the weekends is always great.",
    },
  ),

  // IV. WRITING — Ex 1 & Ex 2
  gsFill(
    U15_WR,
    'ta_gs_u15_wr1',
    'Unit 15 · Writing · Ex 1: Write questions and answers using the information given. (Example: he / play tennis / on Sundays → What does he do on Sundays? - He plays tennis on Sundays.)',
    [
      { label: '1. she / cook meals / on Saturdays', answer: 'What does she do on Saturdays? - She cooks meals on Saturdays.' },
      { label: '2. they / play tennis / on Sundays', answer: 'What do they do on Sundays? - They play tennis on Sundays.' },
      { label: '3. Linh / watch films / on Sundays', answer: 'What does Linh do on Sundays? - She watches films on Sundays.', accepted: ['What does Linh do on Sundays? - Linh watches films on Sundays.'] },
      { label: '4. your mom / do yoga / on Sundays', answer: 'What does your mom do on Sundays? - She does yoga on Sundays.' },
      { label: '5. she / go to the gym / on Saturdays', answer: 'What does she do on Saturdays? - She goes to the gym on Saturdays.' },
      { label: '6. Ben / stay at home / on Sundays', answer: 'What does Ben do on Sundays? - He stays at home on Sundays.', accepted: ['What does Ben do on Sundays? - Ben stays at home on Sundays.'] },
      { label: '7. you and your friends / have a nice meal / on Saturdays', answer: 'What do you and your friends do on Saturdays? - We have a nice meal on Saturdays.' },
      { label: '8. I / do housework / on Sundays', answer: 'What do you do on Sundays? - I do housework on Sundays.', accepted: ['What do you do on Sundays? - I do the housework on Sundays.'] },
      { label: '9. your brother / clean the floor / on Saturdays', answer: 'What does your brother do on Saturdays? - He cleans the floor on Saturdays.' },
      { label: '10. Long / do housework / on Sundays', answer: 'What does Long do on Sundays? - He does housework on Sundays.', accepted: ['What does Long do on Sundays? - Long does housework on Sundays.'] },
    ],
  ),
  gsFill(
    U15_WR,
    'ta_gs_u15_wr2',
    'Unit 15 · Writing · Ex 2: Write questions and answers using the information given. (Example: you / cinema / on Saturdays → Where do you go on Saturdays? - I go to the cinema.)',
    [
      { label: '1. he / sports center / on Sundays', answer: 'Where does he go on Sundays? - He goes to the sports center.' },
      { label: '2. Linda / stay at home / on Sundays', answer: 'Where does Linda go on Sundays? - She stays at home.', accepted: ['Where does Linda go on Sundays? - Linda stays at home.'] },
      { label: '3. they / shopping center / on Saturdays', answer: 'Where do they go on Saturdays? - They go to the shopping center.' },
      { label: '4. she / swimming pool / on Saturdays', answer: 'Where does she go on Saturdays? - She goes to the swimming pool.' },
      { label: '5. Tom / gym / on Sundays', answer: 'Where does Tom go on Sundays? - He goes to the gym.', accepted: ['Where does Tom go on Sundays? - Tom goes to the gym.'] },
      { label: '6. Mai / shopping center / on Saturdays', answer: 'Where does Mai go on Saturdays? - She goes to the shopping center.', accepted: ['Where does Mai go on Saturdays? - Mai goes to the shopping center.'] },
      { label: '7. Hoa and Long / swimming pool / on Sundays', answer: 'Where do Hoa and Long go on Sundays? - They go to the swimming pool.' },
      { label: '8. he / park / on Sundays', answer: 'Where does he go on Sundays? - He goes to the park.' },
      { label: '9. They / cinema / Saturdays', answer: 'Where do they go on Saturdays? - They go to the cinema.' },
      { label: '10. your parents / bookstore / on Saturdays', answer: 'Where do your parents go on Saturdays? - They go to the bookstore.' },
    ],
  ),

  // Writing Ex 3: Sentence Order (10 items)
  gsOrder(U15_WR, 'ta_gs_u15_wr3_01', 'Unit 15 · Writing · Ex 3 (1/10): Put the words/phrases in the correct order to make a complete sentence.', ['at the weekend', 'My family', 'things', 'do', 'together.', 'a lot of'], 'My family do a lot of things at the weekend together.'),
  gsOrder(U15_WR, 'ta_gs_u15_wr3_02', 'Unit 15 · Writing · Ex 3 (2/10): Put the words/phrases in the correct order to make a complete sentence.', ['a lot of', 'Ben', 'do', 'and', 'things.', 'his family'], 'Ben and his family do a lot of things.'),
  gsOrder(U15_WR, 'ta_gs_u15_wr3_03', 'Unit 15 · Writing · Ex 3 (3/10): Put the words/phrases in the correct order to make a complete sentence.', ['your brother', 'does', 'on Saturday?', 'Where', 'go', '-', 'the zoo.', 'to', 'He', 'goes'], 'Where does your brother go on Saturday? - He goes to the zoo.'),
  gsOrder(U15_WR, 'ta_gs_u15_wr3_04', 'Unit 15 · Writing · Ex 3 (4/10): Put the words/phrases in the correct order to make a complete sentence.', ['the sports center?', 'do', 'What', 'your sister', 'does', 'in', '-', 'yoga.', 'She', 'does'], 'What does your sister do in the sports center? - She does yoga.'),
  gsOrder(U15_WR, 'ta_gs_u15_wr3_05', 'Unit 15 · Writing · Ex 3 (5/10): Put the words/phrases in the correct order to make a complete sentence.', ['does', 'on Saturdays?', 'your brother', 'Where', 'go', '-', 'goes', 'the swimming pool.', 'to', 'He'], 'Where does your brother go on Saturdays? - He goes to the swimming pool.'),
  gsOrder(U15_WR, 'ta_gs_u15_wr3_06', 'Unit 15 · Writing · Ex 3 (6/10): Put the words/phrases in the correct order to make a complete sentence.', ['to', 'the sports center.', 'Sundays,', 'my father', 'On', 'goes', 'He', 'tennis.', 'plays'], 'On Sundays, my father goes to the sports center. He plays tennis.'),
  gsOrder(U15_WR, 'ta_gs_u15_wr3_07', 'Unit 15 · Writing · Ex 3 (7/10): Put the words/phrases in the correct order to make a complete sentence.', ['on Saturday?', 'go', 'does', 'Where', 'she', '-', 'goes', 'the shopping centre.', 'to', 'She'], 'Where does she go on Saturday? - She goes to the shopping centre.'),
  gsOrder(U15_WR, 'ta_gs_u15_wr3_08', 'Unit 15 · Writing · Ex 3 (8/10): Put the words/phrases in the correct order to make a complete sentence.', ['does', 'Where', 'your', 'on Saturday?', 'sister', 'go', '-', 'to', 'the swimming pool.', 'She', 'goes'], 'Where does your sister go on Saturday? - She goes to the swimming pool.'),
  gsOrder(U15_WR, 'ta_gs_u15_wr3_09', 'Unit 15 · Writing · Ex 3 (9/10): Put the words/phrases in the correct order to make a complete sentence.', ['to', 'I', 'the', 'cinema', 'at', 'weekends.', 'go'], 'I go to the cinema at weekends.'),
  gsOrder(U15_WR, 'ta_gs_u15_wr3_10', 'Unit 15 · Writing · Ex 3 (10/10): Put the words/phrases in the correct order to make a complete sentence.', ['Where', 'she', 'on Saturday?', 'go', 'does', '-', 'the cinema.', 'She', 'to', 'goes'], 'Where does she go on Saturday? - She goes to the cinema.'),
];

// =============================================================================
// REVIEW 3
// =============================================================================
const R3_P1 = s('ta_gs_r3', 'ta_gs_r3_part1', 'ta_gs_exam_r3');
const R3_P2 = s('ta_gs_r3', 'ta_gs_r3_part2', 'ta_gs_exam_r3');

const REVIEW_3: GsQuestionList = [
  // Ex 1: 10 picture letter-blanks (jobs & workplaces)
  gsLetterBlank(R3_P1, 'ta_gs_r3_ex1_01', 'Review 3 · Ex 1 (1/10): Look at the picture and fill in the missing letters to complete the word.', 'C _ _ _ _ _ _ _ _', 'CARPENTER', { imageSlug: 'carpenter', imageCaption: 'Thợ mộc' }),
  gsLetterBlank(R3_P1, 'ta_gs_r3_ex1_02', 'Review 3 · Ex 1 (2/10): Look at the picture and fill in the missing letters to complete the word.', 'D _ _ _ _ _ _', 'DENTIST', { imageSlug: 'dentist', imageCaption: 'Nha sĩ' }),
  gsLetterBlank(R3_P1, 'ta_gs_r3_ex1_03', 'Review 3 · Ex 1 (3/10): Look at the picture and fill in the missing letters to complete the word.', 'E _ _ _ _ _ _ _', 'ENGINEER', { imageSlug: 'engineer', imageCaption: 'Kỹ sư xây dựng' }),
  gsLetterBlank(R3_P1, 'ta_gs_r3_ex1_04', 'Review 3 · Ex 1 (4/10): Look at the picture and fill in the missing letters to complete the word.', 'F _ _ _ _ _ _', 'FIREMAN', { imageSlug: 'fireman', imageCaption: 'Lính cứu hỏa' }),
  gsLetterBlank(R3_P1, 'ta_gs_r3_ex1_05', 'Review 3 · Ex 1 (5/10): Look at the picture and fill in the missing letters to complete the word.', 'P _ _ _ _ _ _', 'POSTMAN', { imageSlug: 'postman', imageCaption: 'Người đưa thư' }),
  gsLetterBlank(R3_P1, 'ta_gs_r3_ex1_06', 'Review 3 · Ex 1 (6/10): Look at the picture and fill in the missing letters to complete the word.', 'F _ _ _ _ _', 'FARMER', { imageSlug: 'farmer', imageCaption: 'Bác nông dân' }),
  gsLetterBlank(R3_P1, 'ta_gs_r3_ex1_07', 'Review 3 · Ex 1 (7/10): Look at the picture and fill in the missing letters to complete the word.', 'D _ _ _ _ _', 'DRIVER', { imageSlug: 'driver', imageCaption: 'Tài xế lái xe' }),
  gsLetterBlank(R3_P1, 'ta_gs_r3_ex1_08', 'Review 3 · Ex 1 (8/10): Look at the picture and fill in the missing letters to complete the word.', 'H _ _ _ _ _ _ _', 'HOSPITAL', { imageSlug: 'hospital', imageCaption: 'Bệnh viện' }),
  gsLetterBlank(R3_P1, 'ta_gs_r3_ex1_09', 'Review 3 · Ex 1 (9/10): Look at the picture and fill in the missing letters to complete the word.', 'T _ _ _ _ _ _', 'TEACHER', { imageSlug: 'teacher', imageCaption: 'Thầy giáo' }),
  gsLetterBlank(R3_P1, 'ta_gs_r3_ex1_10', 'Review 3 · Ex 1 (10/10): Look at the picture and fill in the missing letters to complete the word.', 'A _ _ _ _ _ _', 'AIRPORT', { imageSlug: 'airport', imageCaption: 'Sân bay' }),

  // Ex 2: Match 10 colorful place pictures with words
  gsMatch(
    R3_P1,
    'ta_gs_r3_ex2',
    'Review 3 · Ex 2: Match the pictures with the correct words.',
    [
      { leftText: 'Picture 1', leftImageSlug: 'bookstore', rightText: 'bookstore' },
      { leftText: 'Picture 2', leftImageSlug: 'sweet_shop', rightText: 'sweet shop' },
      { leftText: 'Picture 3', leftImageSlug: 'bank', rightText: 'bank' },
      { leftText: 'Picture 4', leftImageSlug: 'airport', rightText: 'airport' },
      { leftText: 'Picture 5', leftImageSlug: 'cinema', rightText: 'cinema' },
      { leftText: 'Picture 6', leftImageSlug: 'bakery', rightText: 'bakery' },
      { leftText: 'Picture 7', leftImageSlug: 'greengrocers', rightText: 'greengrocers' },
      { leftText: 'Picture 8', leftImageSlug: 'church', rightText: 'church' },
      { leftText: 'Picture 9', leftImageSlug: 'pharmacy', rightText: 'pharmacy' },
      { leftText: 'Picture 10', leftImageSlug: 'swimming_pool', rightText: 'swimming pool' },
    ],
    { leftColumnTitle: 'Picture', rightColumnTitle: 'Place' },
  ),

  // Ex 3: Match 10 colorful daily activity pictures with phrases
  gsMatch(
    R3_P1,
    'ta_gs_r3_ex3',
    'Review 3 · Ex 3: Match the pictures with the correct phrases.',
    [
      { leftText: 'Picture 1', leftImageSlug: 'football', rightText: 'play football' },
      { leftText: 'Picture 2', leftImageSlug: 'do_homework', rightText: 'do the homework' },
      { leftText: 'Picture 3', leftImageSlug: 'cook_dinner', rightText: 'cook dinner' },
      { leftText: 'Picture 4', leftImageSlug: 'go_to_bed', rightText: 'go to bed' },
      { leftText: 'Picture 5', leftImageSlug: 'brush_teeth', rightText: 'brush the teeth' },
      { leftText: 'Picture 6', leftImageSlug: 'go_to_school', rightText: 'go to school' },
      { leftText: 'Picture 7', leftImageSlug: 'talk_friends', rightText: 'talk with friends' },
      { leftText: 'Picture 8', leftImageSlug: 'watch_tv', rightText: 'watch TV' },
      { leftText: 'Picture 9', leftImageSlug: 'go_shopping', rightText: 'go shopping' },
      { leftText: 'Picture 10', leftImageSlug: 'get_up', rightText: 'get up' },
    ],
    { leftColumnTitle: 'Picture', rightColumnTitle: 'Activity' },
  ),

  // Ex 4: Fill in each blank with a word from the box (jobs & workplaces)
  gsFill(
    R3_P2,
    'ta_gs_r3_ex4',
    'Review 3 · Ex 4: Fill in each blank with an appropriate word from the box: [ worker | airport | post office | doctor | school | shop | police station | field | office | receptionist ].',
    [
      { label: '1. A farmer works on a(n) ___.', answer: 'field' },
      { label: '2. A ___ works in a hospital.', answer: 'doctor' },
      { label: '3. A clerk works in a(n) ___.', answer: 'office' },
      { label: '4. A ___ works in a factory.', answer: 'worker' },
      { label: '5. A teacher works in a(n) ___.', answer: 'school' },
      { label: '6. A policeman works in a(n) ___.', answer: 'police station' },
      { label: '7. A postman works in a(n) ___.', answer: 'post office' },
      { label: '8. A ___ works in a hotel.', answer: 'receptionist' },
      { label: '9. A sales assistant works in a(n) ___.', answer: 'shop' },
      { label: '10. A flight attendant works in a(n) ___.', answer: 'airport' },
    ],
  ),

  // Ex 5: Match questions with answers (10 pairs)
  gsMatch(
    R3_P2,
    'ta_gs_r3_ex5',
    'Review 3 · Ex 5: Match the questions with the suitable answers.',
    [
      { leftText: '1. Where does she live?', rightText: 'She lives at 81 Tran Hung Dao Street.' },
      { leftText: "2. What's the village like?", rightText: "It's a busy village." },
      { leftText: '3. Where do you live?', rightText: 'I live at 9 Quang Trung street.' },
      { leftText: '4. How many people are there in your family?', rightText: 'There are five people in my family.' },
      { leftText: '5. What does your grandfather do?', rightText: "He's a gardener." },
      { leftText: '6. Does your mother work at a nursing home?', rightText: "No, she doesn't. She works at a hospital." },
      { leftText: '7. What does your father look like?', rightText: "He's short and big." },
      { leftText: '8. Do you have a brother, Tom?', rightText: 'Yes, I do.' },
      { leftText: '9. What do you do on Sundays?', rightText: 'I clean the floor.' },
      { leftText: '10. Where does your brother go on Saturdays?', rightText: 'He goes to the swimming pool.' },
    ],
    { leftColumnTitle: 'Questions', rightColumnTitle: 'Answers' },
  ),

  // Ex 6: Circle the correct answers (10 items)
  gsMc(R3_P2, 'ta_gs_r3_ex6_01', 'Review 3 · Ex 6 (1/10): Where ___ your father go on Saturdays? - He goes to the gym.', [['a', 'do'], ['b', 'does']], 'b', 'your father số ít dùng "does".'),
  gsMc(R3_P2, 'ta_gs_r3_ex6_02', 'Review 3 · Ex 6 (2/10): ___ does your sister do in the sports center? - She does yoga.', [['a', 'Where'], ['b', 'What']], 'b', 'Hỏi làm hoạt động gì -> What.'),
  gsMc(R3_P2, 'ta_gs_r3_ex6_03', 'Review 3 · Ex 6 (3/10): My ___ does a lot of things at the weekend together.', [['a', 'sister'], ['b', 'sisters']], 'a', 'Động từ "does" đi với danh từ số ít "sister".'),
  gsMc(R3_P2, 'ta_gs_r3_ex6_04', 'Review 3 · Ex 6 (4/10): What was the weather like in Hai Phong ___? - It was cloudy.', [['a', 'today'], ['b', 'yesterday']], 'b', 'Động từ "was" ở thì quá khứ đi với "yesterday".'),
  gsMc(R3_P2, 'ta_gs_r3_ex6_05', 'Review 3 · Ex 6 (5/10): What does it say? - It ___ "turn right".', [['a', 'say'], ['b', 'says']], 'b', 'Chủ ngữ It (ngôi thứ 3 số ít) dùng "says".'),
  gsMc(R3_P2, 'ta_gs_r3_ex6_06', 'Review 3 · Ex 6 (6/10): ___ can I get to the station? - Go straight and turn right.', [['a', 'When'], ['b', 'How']], 'b', 'Hỏi đường đi: How can I get to...?'),
  gsMc(R3_P2, 'ta_gs_r3_ex6_07', 'Review 3 · Ex 6 (7/10): How much ___ the ruler? - It\'s eight thousand VND.', [['a', 'is'], ['b', 'are']], 'a', 'the ruler là số ít dùng "is".'),
  gsMc(R3_P2, 'ta_gs_r3_ex6_08', 'Review 3 · Ex 6 (8/10): What ___ these animals? - They\'re lions.', [['a', 'is'], ['b', 'are']], 'b', 'these animals là số nhiều dùng "are".'),
  gsMc(R3_P2, 'ta_gs_r3_ex6_09', 'Review 3 · Ex 6 (9/10): I want to buy an ice cream. ___ 10,000 VND.', [['a', 'It is'], ['b', 'They are']], 'a', 'an ice cream là số ít -> It is.'),
  gsMc(R3_P2, 'ta_gs_r3_ex6_10', 'Review 3 · Ex 6 (10/10): What are you ___ at the campsite? - I\'m playing card games with my friends.', [['a', 'do'], ['b', 'doing']], 'b', 'Thì hiện tại tiếp diễn: What are you doing?'),

  // Ex 7: 4-option MCQs (10 items)
  gsMc(R3_P2, 'ta_gs_r3_ex7_01', 'Review 3 · Ex 7 (1/10): What ___ the weather like in Ha Noi yesterday? - It was rainy.', [['a', 'am'], ['b', 'is'], ['c', 'are'], ['d', 'was']], 'd', 'yesterday + the weather (số ít) -> was.'),
  gsMc(R3_P2, 'ta_gs_r3_ex7_02', 'Review 3 · Ex 7 (2/10): Do you want to go to the water park with me? - Yes, ___ do.', [['a', 'I'], ['b', 'you'], ['c', 'they'], ['d', 'he']], 'a', 'Hỏi "Do you...?" -> trả lời "Yes, I do."'),
  gsMc(R3_P2, 'ta_gs_r3_ex7_03', 'Review 3 · Ex 7 (3/10): What does it say? - It ___ "turn left".', [['a', 'say'], ['b', 'says'], ['c', 'is saying'], ['d', 'saying']], 'b', 'It says "turn left".'),
  gsMc(R3_P2, 'ta_gs_r3_ex7_04', 'Review 3 · Ex 7 (4/10): How much ___ the hat? - It\'s fifty thousand VND.', [['a', 'am'], ['b', 'is'], ['c', 'are'], ['d', 'was']], 'b', 'the hat số ít -> is.'),
  gsMc(R3_P2, 'ta_gs_r3_ex7_05', 'Review 3 · Ex 7 (5/10): Tom and his friend go to the cinema ___ Sunday.', [['a', 'at'], ['b', 'in'], ['c', 'under'], ['d', 'on']], 'd', 'Trước thứ trong tuần dùng "on".'),
  gsMc(R3_P2, 'ta_gs_r3_ex7_06', 'Review 3 · Ex 7 (6/10): Where does James go on Saturdays? - He ___ to the sports center.', [['a', 'go'], ['b', 'went'], ['c', 'goes'], ['d', 'gos']], 'c', 'He + hiện tại đơn -> goes.'),
  gsMc(R3_P2, 'ta_gs_r3_ex7_07', 'Review 3 · Ex 7 (7/10): ___ does he do on Sundays? - He watches films.', [['a', 'What'], ['b', 'Where'], ['c', 'When'], ['d', 'Why']], 'a', 'Hỏi làm gì vào Chủ nhật -> What.'),
  gsMc(R3_P2, 'ta_gs_r3_ex7_08', 'Review 3 · Ex 7 (8/10): How can I get to the shopping center? - Go straight. The shopping center ___ on the right.', [['a', 'am'], ['b', 'is'], ['c', 'are'], ['d', 'was']], 'b', 'The shopping center (số ít) -> is.'),
  gsMc(R3_P2, 'ta_gs_r3_ex7_09', 'Review 3 · Ex 7 (9/10): The giraffes ___ long necks and legs.', [['a', 'have'], ['b', 'has'], ['c', 'had'], ['d', 'having']], 'a', 'The giraffes (số nhiều) -> have.'),
  gsMc(R3_P2, 'ta_gs_r3_ex7_10', 'Review 3 · Ex 7 (10/10): What\'s Mary doing? - She\'s ___ a photo.', [['a', 'takeing'], ['b', 'take'], ['c', 'taking'], ['d', 'takes']], 'c', 'take bỏ e thêm -ing -> taking.'),
];

export const GS_BLOCK3_QUESTIONS: GsQuestionList = [
  ...UNIT_11,
  ...UNIT_12,
  ...UNIT_13,
  ...UNIT_14,
  ...UNIT_15,
  ...REVIEW_3,
];
