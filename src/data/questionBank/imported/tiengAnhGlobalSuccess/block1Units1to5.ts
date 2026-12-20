import { Question } from '../../../../types/curriculum';
import {
  GsScope,
  gsDragSort,
  gsFill,
  gsLetterBlank,
  gsMatch,
  gsMc,
  gsOrder,
  gsTrueFalse,
} from './helpers';

const scope = (topicId: string, lessonId: string, examId: string): GsScope => ({
  topicId,
  lessonId,
  examIds: [examId],
});

// =============================================================================
// STARTER
// =============================================================================
const stS = scope('ta_gs_starter', 'ta_gs_starter_l1', 'ta_gs_exam_starter');

const STARTER_QUESTIONS: Question[] = [
  gsLetterBlank(stS, 'ta_gs_st_01', 'Starter — Exercise 1 (1): Look at the picture and complete the word.', 'M __ __ __ __ __ __', 'MORNING', { imageSlug: 'morning', imageCaption: 'Buổi sáng (thức dậy)' }),
  gsLetterBlank(stS, 'ta_gs_st_02', 'Starter — Exercise 1 (2): Look at the picture and complete the word.', 'S __ __ __ __ __ __ __', 'STUDENTS', { imageSlug: 'students', imageCaption: 'Các bạn học sinh' }),
  gsLetterBlank(stS, 'ta_gs_st_03', 'Starter — Exercise 1 (3): Look at the picture and complete the word.', 'M __ __ __', 'MEET', { imageSlug: 'meet', imageCaption: 'Gặp gỡ, bắt tay' }),
  gsLetterBlank(stS, 'ta_gs_st_04', 'Starter — Exercise 1 (4): Look at the picture and complete the word.', 'N __ __ __ __', 'NIGHT', { imageSlug: 'night', imageCaption: 'Ban đêm (đi ngủ)' }),
  gsLetterBlank(stS, 'ta_gs_st_05', 'Starter — Exercise 1 (5): Look at the picture and complete the word.', 'V __ __ __ N __ __', 'VIET NAM', { imageSlug: 'flag_vietnam', imageCaption: 'Lá cờ đỏ sao vàng', extraAccepted: ['VIETNAM'] }),
  gsLetterBlank(stS, 'ta_gs_st_06', 'Starter — Exercise 1 (6): Look at the picture and complete the word.', 'G __ __ __ __ __ __', 'GOODBYE', { imageSlug: 'goodbye', imageCaption: 'Chào tạm biệt' }),
  gsLetterBlank(stS, 'ta_gs_st_07', 'Starter — Exercise 1 (7): Look at the picture and complete the word.', 'L __ __ __', 'LATE', { imageSlug: 'late', imageCaption: 'Muộn giờ học' }),
  gsLetterBlank(stS, 'ta_gs_st_08', 'Starter — Exercise 1 (8): Look at the picture and complete the word.', 'H __ __ __ __ __ __ __', 'HOMESTOWN'.replace('S', ''), { imageSlug: 'hometown', imageCaption: 'Quê hương' }),
  gsLetterBlank(stS, 'ta_gs_st_09', 'Starter — Exercise 1 (9): Look at the picture and complete the word.', 'A __ __ __ __ __ __ __ __', 'AFTERNOON', { imageSlug: 'afternoon', imageCaption: 'Buổi chiều' }),
  gsLetterBlank(stS, 'ta_gs_st_10', 'Starter — Exercise 1 (10): Look at the picture and complete the word.', 'E __ __ __ __ __ __', 'ENGLAND', { imageSlug: 'flag_england', imageCaption: 'Quốc kì Anh' }),
];

// =============================================================================
// UNIT 1: MY FRIENDS
// =============================================================================
const u1P = scope('ta_gs_u01', 'ta_gs_u01_phonetics', 'ta_gs_exam_u01');
const u1V = scope('ta_gs_u01', 'ta_gs_u01_vocab', 'ta_gs_exam_u01');
const u1G = scope('ta_gs_u01', 'ta_gs_u01_grammar', 'ta_gs_exam_u01');
const u1R = scope('ta_gs_u01', 'ta_gs_u01_reading', 'ta_gs_exam_u01');
const u1W = scope('ta_gs_u01', 'ta_gs_u01_writing', 'ta_gs_exam_u01');

const UNIT1_QUESTIONS: Question[] = [
  // Phonetics Ex 1 (Picture letter blanks)
  gsLetterBlank(u1P, 'ta_gs_u01_p1_01', 'Unit 1 · Phonetics Ex 1 (1): Write E, A, EE or EA to complete the word.', '__ A R', 'EAR', { imageSlug: 'ear', imageCaption: 'Cái tai' }),
  gsLetterBlank(u1P, 'ta_gs_u01_p1_02', 'Unit 1 · Phonetics Ex 1 (2): Write E, A, EE or EA to complete the word.', 'M O T H __ R', 'MOTHER', { imageSlug: 'mother', imageCaption: 'Mẹ' }),
  gsLetterBlank(u1P, 'ta_gs_u01_p1_03', 'Unit 1 · Phonetics Ex 1 (3): Write E, A, EE or EA to complete the word.', 'B __ __ R', 'BEER', { imageSlug: 'beer', imageCaption: 'Cốc bia / nước mạch nha' }),
  gsLetterBlank(u1P, 'ta_gs_u01_p1_04', 'Unit 1 · Phonetics Ex 1 (4): Write E, A, EE or EA to complete the word.', 'Z E B R __', 'ZEBRA', { imageSlug: 'zebra', imageCaption: 'Ngựa vằn' }),
  gsLetterBlank(u1P, 'ta_gs_u01_p1_05', 'Unit 1 · Phonetics Ex 1 (5): Write E, A, EE or EA to complete the word.', 'I D __ A', 'IDEA', { imageSlug: 'idea', imageCaption: 'Ý tưởng' }),
  gsLetterBlank(u1P, 'ta_gs_u01_p1_06', 'Unit 1 · Phonetics Ex 1 (6): Write E, A, EE or EA to complete the word.', 'B __ N __ N A', 'BANANA', { imageSlug: 'banana', imageCaption: 'Quả chuối' }),
  gsLetterBlank(u1P, 'ta_gs_u01_p1_07', 'Unit 1 · Phonetics Ex 1 (7): Write E, A, EE or EA to complete the word.', 'D I N N __ R', 'DINNER', { imageSlug: 'dinner', imageCaption: 'Bữa tối' }),
  gsLetterBlank(u1P, 'ta_gs_u01_p1_08', 'Unit 1 · Phonetics Ex 1 (8): Write E, A, EE or EA to complete the word.', 'T H __ __ T R E', 'THEATRE', { imageSlug: 'theatre', imageCaption: 'Nhà hát / Rạp kịch' }),
  gsLetterBlank(u1P, 'ta_gs_u01_p1_09', 'Unit 1 · Phonetics Ex 1 (9): Write E, A, EE or EA to complete the word.', 'H U N D R __ D', 'HUNDRED', { imageSlug: 'hundred', imageCaption: 'Số 100' }),
  gsLetterBlank(u1P, 'ta_gs_u01_p1_10', 'Unit 1 · Phonetics Ex 1 (10): Write E, A, EE or EA to complete the word.', 'S I N G __ R', 'SINGER', { imageSlug: 'singer', imageCaption: 'Ca sĩ' }),

  // Phonetics Ex 2 (Drag & drop sound sorting)
  gsDragSort(
    u1P,
    'ta_gs_u01_p2_01',
    'Unit 1 · Phonetics Ex 2: Match the underlined letter(s) in each word with its sound (/ə/ or /ɪə/).',
    'Kéo thả hoặc bấm chọn từng từ vào đúng nhóm phát âm /ə/ hoặc /ɪə/.',
    [
      { id: 'schwa', label: 'Âm /ə/', description: 'Âm ngắn nhẹ (schwa)', words: ['bigg<u>er</u>', 'answ<u>er</u>', 'breakf<u>a</u>st'] },
      { id: 'ear', label: 'Âm /ɪə/', description: 'Nguyên âm đôi /ɪə/', words: ['cl<u>ear</u>', 'ch<u>ee</u>rs', 'n<u>ear</u>'] },
    ],
  ),

  // Phonetics Ex 3 (Odd sound underlined)
  gsMc(u1P, 'ta_gs_u01_p3_01', 'Unit 1 · Phonetics Ex 3 (1): Find the word which has a different sound in the part underlined.', [['a', '<u>u</u>pon'], ['b', 'muse<u>u</u>m'], ['c', 's<u>u</u>ggest'], ['d', 'h<u>ea</u>r']], 'd', 'hear phát âm là /ɪə/, các từ còn lại phát âm là /ə/.'),
  gsMc(u1P, 'ta_gs_u01_p3_02', 'Unit 1 · Phonetics Ex 3 (2): Find the word which has a different sound in the part underlined.', [['a', '<u>a</u>ccept'], ['b', '<u>a</u>partment'], ['c', '<u>a</u>mazing'], ['d', 'b<u>a</u>ll']], 'd', 'ball phát âm là /ɔː/, các từ còn lại phát âm là /ə/.'),
  gsMc(u1P, 'ta_gs_u01_p3_03', 'Unit 1 · Phonetics Ex 3 (3): Find the word which has a different sound in the part underlined.', [['a', 'p<u>ee</u>r'], ['b', 'car<u>ee</u>r'], ['c', 'fath<u>er</u>'], ['d', 'engin<u>ee</u>r']], 'c', 'father phát âm là /ə/, các từ còn lại phát âm là /ɪə/.'),
  gsMc(u1P, 'ta_gs_u01_p3_04', 'Unit 1 · Phonetics Ex 3 (4): Find the word which has a different sound in the part underlined.', [['a', 'freed<u>o</u>m'], ['b', '<u>o</u>ld'], ['c', 't<u>o</u>night'], ['d', 'hands<u>o</u>me']], 'b', 'old phát âm là /əʊ/, các từ còn lại phát âm là /ə/.'),
  gsMc(u1P, 'ta_gs_u01_p3_05', 'Unit 1 · Phonetics Ex 3 (5): Find the word which has a different sound in the part underlined.', [['a', 'n<u>ea</u>r'], ['b', 'y<u>ea</u>r'], ['c', 's<u>ea</u>'], ['d', 'h<u>ea</u>r']], 'c', 'sea phát âm là /iː/, các từ còn lại phát âm là /ɪə/.'),

  // Vocabulary Ex 1 (Picture letter blanks — colorful flags!)
  gsLetterBlank(u1V, 'ta_gs_u01_v1_01', 'Unit 1 · Vocabulary Ex 1 (1): Look at the flag and complete the country name.', 'T __ __ __ __ __ __ __', 'THAILAND', { imageSlug: 'flag_thailand', imageCaption: 'Quốc kì Thái Lan' }),
  gsLetterBlank(u1V, 'ta_gs_u01_v1_02', 'Unit 1 · Vocabulary Ex 1 (2): Look at the flag and complete the country name.', 'M __ __ __ __ __ __ __', 'MALAYSIA', { imageSlug: 'flag_malaysia', imageCaption: 'Quốc kì nước Ma-lai-xi-a' }),
  gsLetterBlank(u1V, 'ta_gs_u01_v1_03', 'Unit 1 · Vocabulary Ex 1 (3): Look at the flag and complete the country name.', 'E __ __ __ __ __ __', 'ENGLAND', { imageSlug: 'flag_england', imageCaption: 'Quốc kì Anh' }),
  gsLetterBlank(u1V, 'ta_gs_u01_v1_04', 'Unit 1 · Vocabulary Ex 1 (4): Look at the flag and complete the country name.', 'J __ __ __ __', 'JAPAN', { imageSlug: 'flag_japan', imageCaption: 'Quốc kì Nhật Bản' }),
  gsLetterBlank(u1V, 'ta_gs_u01_v1_05', 'Unit 1 · Vocabulary Ex 1 (5): Look at the flag and complete the country name.', 'V __ __ __ N __ __', 'VIET NAM', { imageSlug: 'flag_vietnam', imageCaption: 'Lá cờ đỏ sao vàng', extraAccepted: ['VIETNAM'] }),
  gsLetterBlank(u1V, 'ta_gs_u01_v1_06', 'Unit 1 · Vocabulary Ex 1 (6): Look at the flag and complete the country name.', 'A __ __ __ __ __ __', 'AMERICA', { imageSlug: 'flag_america', imageCaption: 'Quốc kì Mỹ' }),

  // Vocabulary Ex 2 (Reorder letters — 2 clean multi-step cards)
  gsFill(u1V, 'ta_gs_u01_v2_01', 'Unit 1 · Vocabulary Ex 2 (1–5): Reorder the letters to make the correct words.', [
    { label: '1. T-N-O-C-U-Y-R →', answer: 'COUNTRY' },
    { label: '2. L-A-I-A-A-S-R-U-T →', answer: 'AUSTRALIA' },
    { label: '3. D-R-E-F-I-N →', answer: 'FRIEND' },
    { label: '4. O-D-G-O →', answer: 'GOOD' },
    { label: '5. E-W-R-H-E →', answer: 'WHERE' },
  ]),
  gsFill(u1V, 'ta_gs_u01_v2_02', 'Unit 1 · Vocabulary Ex 2 (6–10): Reorder the letters to make the correct words.', [
    { label: '6. O-F-R-M →', answer: 'FROM' },
    { label: '7. W-N-E →', answer: 'NEW' },
    { label: '8. C-D-A-N-A-A →', answer: 'CANADA' },
    { label: '9. P-A-N-J-A →', answer: 'JAPAN' },
    { label: '10. M-A-A-E-C-R-I →', answer: 'AMERICA' },
  ]),

  // Vocabulary Ex 3 (Odd one out)
  gsMc(u1V, 'ta_gs_u01_v3_01', 'Unit 1 · Vocabulary Ex 3 (1): Odd one out.', [['a', 'American'], ['b', 'English'], ['c', 'Viet Nam'], ['d', 'Chinese']], 'c', 'Viet Nam là tên quốc gia; các từ còn lại là quốc tịch.'),
  gsMc(u1V, 'ta_gs_u01_v3_02', 'Unit 1 · Vocabulary Ex 3 (2): Odd one out.', [['a', 'he'], ['b', 'she'], ['c', 'their'], ['d', 'it']], 'c', 'their là tính từ sở hữu; he, she, it là đại từ nhân xưng chủ ngữ.'),
  gsMc(u1V, 'ta_gs_u01_v3_03', 'Unit 1 · Vocabulary Ex 3 (3): Odd one out.', [['a', 'eleven'], ['b', 'school'], ['c', 'thirteen'], ['d', 'nineteen']], 'b', 'school là danh từ nơi chốn; các từ còn lại là số đếm.'),
  gsMc(u1V, 'ta_gs_u01_v3_04', 'Unit 1 · Vocabulary Ex 3 (4): Odd one out.', [['a', 'doctor'], ['b', 'teacher'], ['c', 'hospital'], ['d', 'farmer']], 'c', 'hospital là nơi làm việc; các từ còn lại là nghề nghiệp.'),
  gsMc(u1V, 'ta_gs_u01_v3_05', 'Unit 1 · Vocabulary Ex 3 (5): Odd one out.', [['a', 'brother'], ['b', 'fish'], ['c', 'sister'], ['d', 'grandmother']], 'b', 'fish là con vật/đồ ăn; các từ còn lại là thành viên gia đình.'),

  // Grammar Ex 1 (am/is/are — 10 MCQs)
  gsMc(u1G, 'ta_gs_u01_g1_01', 'Unit 1 · Grammar Ex 1 (1): I ________ Japanese.', [['a', 'am'], ['b', 'is'], ['c', 'are']], 'a', 'Chủ ngữ "I" đi với động từ to be "am".'),
  gsMc(u1G, 'ta_gs_u01_g1_02', 'Unit 1 · Grammar Ex 1 (2): Brazil ________ beautiful.', [['a', 'am'], ['b', 'is'], ['c', 'are']], 'b', 'Chủ ngữ số ít "Brazil" đi với "is".'),
  gsMc(u1G, 'ta_gs_u01_g1_03', 'Unit 1 · Grammar Ex 1 (3): They ________ Italian.', [['a', 'am'], ['b', 'is'], ['c', 'are']], 'c', 'Chủ ngữ số nhiều "They" đi với "are".'),
  gsMc(u1G, 'ta_gs_u01_g1_04', 'Unit 1 · Grammar Ex 1 (4): He ________ Spanish.', [['a', 'am'], ['b', 'is'], ['c', 'are']], 'b', 'Chủ ngữ "He" đi với "is".'),
  gsMc(u1G, 'ta_gs_u01_g1_05', 'Unit 1 · Grammar Ex 1 (5): We ________ French.', [['a', 'am'], ['b', 'is'], ['c', 'are']], 'c', 'Chủ ngữ "We" đi với "are".'),
  gsMc(u1G, 'ta_gs_u01_g1_06', 'Unit 1 · Grammar Ex 1 (6): You ________ Canadian.', [['a', 'am'], ['b', 'is'], ['c', 'are']], 'c', 'Chủ ngữ "You" đi với "are".'),
  gsMc(u1G, 'ta_gs_u01_g1_07', 'Unit 1 · Grammar Ex 1 (7): The US ________ big.', [['a', 'am'], ['b', 'is'], ['c', 'are']], 'b', 'Tên quốc gia "The US" là danh từ số ít, đi với "is".'),
  gsMc(u1G, 'ta_gs_u01_g1_08', 'Unit 1 · Grammar Ex 1 (8): Thailand ________ a nice country.', [['a', 'am'], ['b', 'is'], ['c', 'are']], 'b', 'Tên quốc gia "Thailand" là số ít, đi với "is".'),
  gsMc(u1G, 'ta_gs_u01_g1_09', 'Unit 1 · Grammar Ex 1 (9): I ________ unfamiliar with South Africa.', [['a', 'am'], ['b', 'is'], ['c', 'are']], 'a', 'Chủ ngữ "I" đi với "am".'),
  gsMc(u1G, 'ta_gs_u01_g1_10', 'Unit 1 · Grammar Ex 1 (10): Linh ________ from Viet Nam.', [['a', 'am'], ['b', 'is'], ['c', 'are']], 'b', 'Chủ ngữ ngôi thứ ba số ít "Linh" đi với "is".'),

  // Grammar Ex 2 (Word bank)
  gsFill(u1G, 'ta_gs_u01_g2_01', 'Unit 1 · Grammar Ex 2 (1–5): Fill in each blank with an appropriate word from the box.', [
    { label: '1. Where ________ you from?', answer: 'are' },
    { label: '2. I’m ________ Japan.', answer: 'from' },
    { label: '3. Where ________ he from?', answer: 'is' },
    { label: '4. He ________ from England.', answer: 'comes' },
    { label: '5. I’m from ________.', answer: 'America' },
  ], { contextPassage: 'Word box: are | come | Where | America | is | do | she | does | from | nationality | comes | live' }),
  gsFill(u1G, 'ta_gs_u01_g2_02', 'Unit 1 · Grammar Ex 2 (6–10): Fill in each blank with an appropriate word from the box.', [
    { label: '6. Where do you ________?', answer: 'live' },
    { label: '7. Where is ________ from?', answer: 'she' },
    { label: '8. What ________ is she?', answer: 'nationality' },
    { label: '9. ________ is she from?', answer: 'Where' },
    { label: '10. I ________ from Viet Nam.', answer: 'come' },
  ], { contextPassage: 'Word box: are | come | Where | America | is | do | she | does | from | nationality | comes | live' }),

  // Grammar Ex 3 (Circle correct answers — 10 MCQs)
  gsMc(u1G, 'ta_gs_u01_g3_01', 'Unit 1 · Grammar Ex 3 (1): Laura ________ from America.', [['a', 'am'], ['b', 'is'], ['c', 'are'], ['d', 'to be']], 'b', 'Laura là chủ ngữ số ít → dùng "is".'),
  gsMc(u1G, 'ta_gs_u01_g3_02', 'Unit 1 · Grammar Ex 3 (2): ________’s from America.', [['a', 'Mary'], ['b', 'I'], ['c', 'They'], ['d', 'Mary and John']], 'a', 'Chủ ngữ số ít "Mary" kết hợp được với "\'s" (= is).'),
  gsMc(u1G, 'ta_gs_u01_g3_03', 'Unit 1 · Grammar Ex 3 (3): Ben ________ from Australia.', [['a', 'to be'], ['b', 'am'], ['c', 'is'], ['d', 'are']], 'c', 'Ben là chủ ngữ số ít → dùng "is".'),
  gsMc(u1G, 'ta_gs_u01_g3_04', 'Unit 1 · Grammar Ex 3 (4): I ________ Mary. I’m from America.', [['a', 'is'], ['b', 'to be'], ['c', 'are'], ['d', 'am']], 'd', 'Chủ ngữ "I" đi với "am".'),
  gsMc(u1G, 'ta_gs_u01_g3_05', 'Unit 1 · Grammar Ex 3 (5): ________ is from Viet Nam.', [['a', 'Nam and Minh'], ['b', 'They'], ['c', 'Minh'], ['d', 'Minh and I']], 'c', 'Động từ "is" cần chủ ngữ số ít → "Minh".'),
  gsMc(u1G, 'ta_gs_u01_g3_06', 'Unit 1 · Grammar Ex 3 (6): A: ________’s he from? - B: He’s from Malaysia.', [['a', 'Where'], ['b', 'How'], ['c', 'What'], ['d', 'Who']], 'a', 'Hỏi quê quán dùng "Where\'s he from?".'),
  gsMc(u1G, 'ta_gs_u01_g3_07', 'Unit 1 · Grammar Ex 3 (7): Hello. I’m Minh. I’m from Viet Nam. Where are you ________?', [['a', 'be'], ['b', 'stay'], ['c', 'come'], ['d', 'from']], 'd', 'Mẫu câu chuẩn: "Where are you from?".'),
  gsMc(u1G, 'ta_gs_u01_g3_08', 'Unit 1 · Grammar Ex 3 (8): ________, Minh. I’m Mary. I’m from America.', [['a', 'Goodbye'], ['b', 'Hi'], ['c', 'Bye'], ['d', 'See you']], 'b', 'Lời chào làm quen đầu hội thoại dùng "Hi".'),
  gsMc(u1G, 'ta_gs_u01_g3_09', 'Unit 1 · Grammar Ex 3 (9): Hi, Lucy. I’m Ben. I ________ from Australia.', [['a', 'is'], ['b', 'to be'], ['c', 'am'], ['d', 'are']], 'c', 'Chủ ngữ "I" đi với "am".'),
  gsMc(u1G, 'ta_gs_u01_g3_10', 'Unit 1 · Grammar Ex 3 (10): A: Where’s he from? - B: ________’s from Singapore.', [['a', 'He'], ['b', 'She'], ['c', 'They'], ['d', 'I']], 'a', 'Câu hỏi dùng "he" → câu trả lời dùng "He\'s from Singapore.".'),

  // Grammar Ex 4 (Find and correct mistakes)
  gsFill(u1G, 'ta_gs_u01_g4_01', 'Unit 1 · Grammar Ex 4 (1–5): Find and correct the mistake in each sentence (gõ từ đúng để sửa lỗi).', [
    { label: '1. Hello, I’m Minh. I are from Viet Nam. → Sửa "are" thành:', answer: 'am', accepted: ['are -> am', 'are → am', 'I am'] },
    { label: '2. Minh is nine year old. → Sửa "year" thành:', answer: 'years', accepted: ['year -> years', 'year → years'] },
    { label: '3. Where’s she from? - She am from Japan. → Sửa "am" thành:', answer: 'is', accepted: ['am -> is', 'am → is'] },
    { label: '4. I’m from Britain. Where are you form? → Sửa "form" thành:', answer: 'from', accepted: ['form -> from', 'form → from'] },
    { label: '5. Goodbye, Minh. I’m Mary. → Sửa "Goodbye" thành:', answer: 'Hi', accepted: ['Hello', 'Hi / Hello', 'Goodbye -> Hi', 'Goodbye -> Hello'] },
  ]),
  gsFill(u1G, 'ta_gs_u01_g4_02', 'Unit 1 · Grammar Ex 4 (6–10): Find and correct the mistake in each sentence (gõ từ đúng để sửa lỗi).', [
    { label: '6. A: Hello, Ben. What are you from? - B: I’m from Australia. → Sửa "What" thành:', answer: 'Where', accepted: ['What -> Where', 'What → Where'] },
    { label: '7. Hi. I’m Lucy. I’m from Britain. Where is you from? → Sửa "is" thành:', answer: 'are', accepted: ['is -> are', 'is → are'] },
    { label: '8. A: Hello, Mary. Where are you from? - B: She’s from America. → Sửa "She’s" thành:', answer: "I'm", accepted: ['I am', "I'm / I am", "She's -> I'm"] },
    { label: '9. A: Who’s she from? - B: She’s from Thailand. → Sửa "Who’s" thành:', answer: "Where's", accepted: ['Where is', "Who's -> Where's"] },
    { label: '10. A: Where’s she from? - B: She’s from Japanese. → Sửa "Japanese" thành:', answer: 'Japan', accepted: ['Japanese -> Japan', 'Japanese → Japan'] },
  ]),

  // Reading Ex 1 (Passage Cloze about Hannah)
  ...[
    { n: 1, opts: [['a', 'a'], ['b', 'an'], ['c', 'some'], ['d', 'any']] as [string, string][], ans: 'a', exp: 'new bắt đầu bằng phụ âm /n/ nên dùng mạo từ "a".' },
    { n: 2, opts: [['a', 'has'], ['b', 'to'], ['c', 'of'], ['d', 'from']] as [string, string][], ans: 'd', exp: 'be from + quốc gia: đến từ nước nào đó.' },
    { n: 3, opts: [['a', 'my'], ['b', 'her'], ['c', 'he'], ['d', 'she']] as [string, string][], ans: 'b', exp: 'Trước danh từ "classmates" cần tính từ sở hữu của Hannah → "her".' },
    { n: 4, opts: [['a', 'his'], ['b', 'nationalitys'], ['c', 'peoples'], ['d', 'nationalities']] as [string, string][], ans: 'd', exp: 'different + danh từ số nhiều → nationalities.' },
    { n: 5, opts: [['a', 'run'], ['b', 'look'], ['c', 'listens'], ['d', 'listen']] as [string, string][], ans: 'c', exp: 'Chủ ngữ "she" thì hiện tại đơn → listens (to music).' },
  ].map((q) =>
    gsMc(
      u1R,
      `ta_gs_u01_r1_0${q.n}`,
      `Unit 1 · Reading Ex 1 (${q.n}): Read the passage about Hannah and choose the correct answer for blank (${q.n}).`,
      q.opts,
      q.ans,
      q.exp,
      {
        imageSlug: 'girl_hannah',
        imageCaption: 'Bạn Hannah đến từ nước Úc',
        contextPassage:
          'Hannah is (1) ______ new student in the class. She is nine years old. She is (2) ______ Australia. She is Australian. Today is her first day in class. She is introducing herself to five other students. One of (3) ______ classmates is from Russia. Her name is Anna. She is nine years old, too. Other classmates have different (4) ______. Some are Mexican, Vietnamese, and Spanish. Hannah lives downtown with her uncle, aunt, and two cousins. Her favourite subject is Maths. In her free time, she (5) ______ to music and reads books.',
      },
    ),
  ),

  // Reading Ex 2 (Conversation Matching)
  gsMatch(
    u1R,
    'ta_gs_u01_r2_01',
    'Unit 1 · Reading Ex 2: Match each numbered blank (1)–(5) with the suitable sentence to complete the conversation.',
    [
      { leftText: 'Chỗ trống (1) — Jane', rightText: 'Hello. How are you today?' },
      { leftText: 'Chỗ trống (2) — Jane', rightText: 'What nationality are you?' },
      { leftText: 'Chỗ trống (3) — Jane', rightText: 'What languages do you speak?' },
      { leftText: 'Chỗ trống (4) — Anna', rightText: 'No, but I like Mexican TV shows.' },
      { leftText: 'Chỗ trống (5) — Anna', rightText: 'I like French food and Thai food.' },
    ],
    {
      leftColumnTitle: 'Vị trí chỗ trống',
      rightColumnTitle: 'Câu hội thoại phù hợp',
      contextPassage:
        'Jane: (1) _________________________\nAnna: I’m fine, thank you.\nJane: Where are you from?\nAnna: I’m from Viet Nam.\nJane: (2) _________________________\nAnna: I’m Vietnamese.\nJane: (3) _________________________\nAnna: I speak Vietnamese, English and I study Spanish.\nJane: That’s cool. Do you have friends from Spain?\nAnna: (4) _________________________\nJane: What foods do you like?\nAnna: (5) _________________________',
    },
  ),

  // Reading Ex 3 (True/False — John & Akio)
  gsTrueFalse(
    u1R,
    'ta_gs_u01_r3_01',
    'Unit 1 · Reading Ex 3: Read about John and Akio and decide if each statement is True (T) or False (F).',
    'John:\nHello. My name is John. I’m 10 years old. I’m from America. I’m American. I speak English and Vietnamese. My favourite subject is Maths. I usually play video games in my free time.\n\nAkio:\nHello. My name is Akio. I’m 9 years old. I’m from Japan. I’m Japanese. I speak English and Japanese. My favourite subject is History. I usually listen to music in my free time.',
    [
      ['John is 9 years old.', false, 'Sai — John 10 tuổi (I’m 10 years old).'],
      ['Akio is from America.', false, 'Sai — Akio đến từ Nhật Bản (I’m from Japan).'],
      ['Akio is Japanese.', true, 'Đúng — Akio nói "I’m Japanese."'],
      ['John speaks English and Vietnamese.', true, 'Đúng — John nói "I speak English and Vietnamese."'],
      ['Akio usually plays video games in his free time.', false, 'Sai — Akio thường nghe nhạc; John mới chơi trò chơi điện tử.'],
    ],
    { imageSlug: 'friends_john_akio', imageCaption: 'Hai bạn John và Akio' },
  ),

  // Writing Ex 1 (Questions & answers from cues)
  gsFill(u1W, 'ta_gs_u01_w1_01', 'Unit 1 · Writing Ex 1 (2–5): Write questions and answers using the information given. (Mẫu: you / Viet Nam → Where are you from? - I’m from Viet Nam.)', [
    { label: '2. he / Japan', answer: "Where is he from? - He's from Japan.", accepted: ["Where's he from? - He is from Japan.", 'Where is he from? - He is from Japan.'] },
    { label: '3. Daisy / Australia', answer: "Where is Daisy from? - She's from Australia.", accepted: ['Where is Daisy from? - She is from Australia.', "Where's Daisy from? - She's from Australia."] },
    { label: '4. she / Malaysia', answer: "Where is she from? - She's from Malaysia.", accepted: ['Where is she from? - She is from Malaysia.', "Where's she from? - She's from Malaysia."] },
    { label: '5. John / America', answer: "Where is John from? - He's from America.", accepted: ['Where is John from? - He is from America.', "Where's John from? - He's from America."] },
  ]),
  gsFill(u1W, 'ta_gs_u01_w1_02', 'Unit 1 · Writing Ex 1 (6–10): Write questions and answers using the information given.', [
    { label: '6. you / England', answer: "Where are you from? - I'm from England.", accepted: ['Where are you from? - I am from England.'] },
    { label: '7. Tommy / Scotland', answer: "Where is Tommy from? - He's from Scotland.", accepted: ['Where is Tommy from? - He is from Scotland.'] },
    { label: '8. they / Iceland', answer: "Where are they from? - They're from Iceland.", accepted: ['Where are they from? - They are from Iceland.'] },
    { label: '9. he / Italy', answer: "Where is he from? - He's from Italy.", accepted: ['Where is he from? - He is from Italy.'] },
    { label: '10. she / Spain', answer: "Where is she from? - She's from Spain.", accepted: ['Where is she from? - She is from Spain.'] },
  ]),

  // Writing Ex 2 (Write conversations from profile table)
  gsFill(u1W, 'ta_gs_u01_w2_01', 'Unit 1 · Writing Ex 2: Write answers in the conversation about John (Age: 6, Country: America, Nationality: American).', [
    { label: 'A: What is his name? → B:', answer: 'His name is John.' },
    { label: 'A: How old is he? → B:', answer: 'He is 6 years old.', accepted: ['He is six years old.', "He's 6 years old."] },
    { label: 'A: Where is he from? → B:', answer: 'He is from America.', accepted: ["He's from America."] },
    { label: 'A: What nationality is he? → B:', answer: 'He is American.', accepted: ["He's American."] },
  ]),
  gsFill(u1W, 'ta_gs_u01_w2_02', 'Unit 1 · Writing Ex 2: Write answers in the conversations about Hikaru (8, Japan, Japanese) & Anna (9, Malaysia, Malaysian).', [
    { label: 'Hikaru — Where is he from? → B:', answer: 'He is from Japan.', accepted: ["He's from Japan."] },
    { label: 'Hikaru — What nationality is he? → B:', answer: 'He is Japanese.', accepted: ["He's Japanese."] },
    { label: 'Anna — Where is she from? → B:', answer: 'She is from Malaysia.', accepted: ["She's from Malaysia."] },
    { label: 'Anna — What nationality is she? → B:', answer: 'She is Malaysian.', accepted: ["She's Malaysian."] },
  ]),

  // Writing Ex 3 (Sentence order — 10 items)
  gsOrder(u1W, 'ta_gs_u01_w3_01', 'Unit 1 · Writing Ex 3 (1): Reorder the words/phrases to make a complete sentence.', ['is', 'Hello, Hannah.', 'name', 'Mike.', 'My'], 'Hello, Hannah. My name is Mike.'),
  gsOrder(u1W, 'ta_gs_u01_w3_02', 'Unit 1 · Writing Ex 3 (2): Reorder the words/phrases to make a complete sentence.', ['Australia.', 'from', 'Tony', 'is'], 'Tony is from Australia.'),
  gsOrder(u1W, 'ta_gs_u01_w3_03', 'Unit 1 · Writing Ex 3 (3): Reorder the words/phrases to make a complete sentence.', ['years', 'is', 'nine', 'old.', 'Minh'], 'Minh is nine years old.'),
  gsOrder(u1W, 'ta_gs_u01_w3_04', 'Unit 1 · Writing Ex 3 (4): Reorder the words/phrases to make a complete sentence.', ['that?', "Who's", '-', 'friend.', 'my', "It's", 'new'], "Who's that? - It's my new friend."),
  gsOrder(u1W, 'ta_gs_u01_w3_05', 'Unit 1 · Writing Ex 3 (5): Reorder the words/phrases to make a complete sentence.', ['are', 'you', 'Where', 'from?', '-', 'Britain.', 'from', "I'm"], "Where are you from? - I'm from Britain."),
  gsOrder(u1W, 'ta_gs_u01_w3_06', 'Unit 1 · Writing Ex 3 (6): Reorder the words/phrases to make a complete sentence.', ['from?', 'he', "Where's", '-', 'from', "He's", 'Singapore.'], "Where's he from? - He's from Singapore."),
  gsOrder(u1W, 'ta_gs_u01_w3_07', 'Unit 1 · Writing Ex 3 (7): Reorder the words/phrases to make a complete sentence.', ['she', 'from?', "Where's", '-', "She's", 'Japan.', 'from'], "Where's she from? - She's from Japan."),
  gsOrder(u1W, 'ta_gs_u01_w3_08', 'Unit 1 · Writing Ex 3 (8): Reorder the words/phrases to make a complete sentence.', ['are', 'you', 'from?', 'Where', '-', 'Australia.', "I'm", 'from'], "Where are you from? - I'm from Australia."),
  gsOrder(u1W, 'ta_gs_u01_w3_09', 'Unit 1 · Writing Ex 3 (9): Reorder the words/phrases to make a complete sentence.', ['Australia.', "I'm Ben.", "I'm", 'from', 'Hi, Lucy.'], "Hi, Lucy. I'm Ben. I'm from Australia."),
  gsOrder(u1W, 'ta_gs_u01_w3_10', 'Unit 1 · Writing Ex 3 (10): Reorder the words/phrases to make a complete sentence.', ['Mary.', 'Hi,', "I'm", 'Minh.'], "Hi, Minh. I'm Mary.", { acceptedSentences: ["Hi, Mary. I'm Minh."] }),
];

// =============================================================================
// UNIT 2: TIME AND DAILY ROUTINES
// =============================================================================
const u2P = scope('ta_gs_u02', 'ta_gs_u02_phonetics', 'ta_gs_exam_u02');
const u2V = scope('ta_gs_u02', 'ta_gs_u02_vocab', 'ta_gs_exam_u02');
const u2G = scope('ta_gs_u02', 'ta_gs_u02_grammar', 'ta_gs_exam_u02');
const u2R = scope('ta_gs_u02', 'ta_gs_u02_reading', 'ta_gs_exam_u02');
const u2W = scope('ta_gs_u02', 'ta_gs_u02_writing', 'ta_gs_exam_u02');

const UNIT2_QUESTIONS: Question[] = [
  // Phonetics Ex 1 (Write T or D)
  gsLetterBlank(u2P, 'ta_gs_u02_p1_01', 'Unit 2 · Phonetics Ex 1 (1): Write T or D to complete the word.', '__ E A', 'TEA', { imageSlug: 'tea', imageCaption: 'Tách trà nóng' }),
  gsLetterBlank(u2P, 'ta_gs_u02_p1_02', 'Unit 2 · Phonetics Ex 1 (2): Write T or D to complete the word.', 'L E __ __ E R', 'LETTER', { imageSlug: 'letter', imageCaption: 'Bức thư' }),
  gsLetterBlank(u2P, 'ta_gs_u02_p1_03', 'Unit 2 · Phonetics Ex 1 (3): Write T or D to complete the word.', '__ R U M', 'DRUM', { imageSlug: 'drum', imageCaption: 'Cái trống' }),
  gsLetterBlank(u2P, 'ta_gs_u02_p1_04', 'Unit 2 · Phonetics Ex 1 (4): Write T or D to complete the word.', '__ E N', 'TEN', { imageSlug: 'number_ten', imageCaption: 'Số 10' }),
  gsLetterBlank(u2P, 'ta_gs_u02_p1_05', 'Unit 2 · Phonetics Ex 1 (5): Write T or D to complete the word.', 'P H O __ O', 'PHOTO', { imageSlug: 'photo', imageCaption: 'Bức ảnh gia đình' }),
  gsLetterBlank(u2P, 'ta_gs_u02_p1_06', 'Unit 2 · Phonetics Ex 1 (6): Write T or D to complete the word.', 'B O __ __ L E', 'BOTTLE', { imageSlug: 'bottle', imageCaption: 'Chai nước' }),
  gsLetterBlank(u2P, 'ta_gs_u02_p1_07', 'Unit 2 · Phonetics Ex 1 (7): Write T or D to complete the word.', 'G A R __ E N', 'GARDEN', { imageSlug: 'garden', imageCaption: 'Khu vườn' }),
  gsLetterBlank(u2P, 'ta_gs_u02_p1_08', 'Unit 2 · Phonetics Ex 1 (8): Write T or D to complete the word.', 'S E P __ E M B E R', 'SEPTEMBER', { imageSlug: 'september', imageCaption: 'Tháng Chín' }),
  gsLetterBlank(u2P, 'ta_gs_u02_p1_09', 'Unit 2 · Phonetics Ex 1 (9): Write T or D to complete the word.', '__ O O R', 'DOOR', { imageSlug: 'door', imageCaption: 'Cánh cửa' }),
  gsLetterBlank(u2P, 'ta_gs_u02_p1_10', 'Unit 2 · Phonetics Ex 1 (10): Write T or D to complete the word.', 'D A __', 'DAD', { imageSlug: 'dad', imageCaption: 'Bố' }),

  // Phonetics Ex 2 (Drag sort /t/ vs /d/)
  gsDragSort(u2P, 'ta_gs_u02_p2_01', 'Unit 2 · Phonetics Ex 2: Match each word with its underlined consonant sound (/t/ or /d/).', 'Kéo thả hoặc chọn từng từ vào đúng nhóm âm /t/ hoặc /d/.', [
    { id: 't_sound', label: 'Âm /t/', words: ['<u>t</u>eam', 'ligh<u>t</u>'] },
    { id: 'd_sound', label: 'Âm /d/', words: ['goo<u>d</u>', '<u>d</u>ifficult', 'foo<u>d</u>', 'la<u>d</u>y'] },
  ]),

  // Phonetics Ex 3 (Underlined odd one out)
  gsMc(u2P, 'ta_gs_u02_p3_01', 'Unit 2 · Phonetics Ex 3 (1): Find the word which has a different sound in the part underlined.', [['a', '<u>t</u>idy'], ['b', 'sui<u>t</u>'], ['c', '<u>t</u>ennis'], ['d', '<u>th</u>anks']], 'd', 'thanks có âm /θ/, các từ còn lại phát âm /t/.'),
  gsMc(u2P, 'ta_gs_u02_p3_02', 'Unit 2 · Phonetics Ex 3 (2): Find the word which has a different sound in the part underlined.', [['a', 'nee<u>d</u>'], ['b', 'sa<u>d</u>'], ['c', '<u>d</u>own'], ['d', '<u>t</u>een']], 'd', 'teen phát âm /t/, các từ còn lại phát âm /d/.'),
  gsMc(u2P, 'ta_gs_u02_p3_03', 'Unit 2 · Phonetics Ex 3 (3): Find the word which has a different sound in the part underlined.', [['a', '<u>d</u>ry'], ['b', 'lan<u>d</u>'], ['c', '<u>t</u>ear'], ['d', 'a<u>dd</u>']], 'c', 'tear phát âm /t/, các từ còn lại phát âm /d/.'),
  gsMc(u2P, 'ta_gs_u02_p3_04', 'Unit 2 · Phonetics Ex 3 (4): Find the word which has a different sound in the part underlined.', [['a', '<u>t</u>ie'], ['b', 'ba<u>t</u>'], ['c', 'for<u>t</u>y'], ['d', '<u>d</u>o']], 'd', 'do phát âm /d/, các từ còn lại phát âm /t/.'),
  gsMc(u2P, 'ta_gs_u02_p3_05', 'Unit 2 · Phonetics Ex 3 (5): Find the word which has a different sound in the part underlined.', [['a', 'a<u>dd</u>ress'], ['b', 'o<u>dd</u>'], ['c', 'sa<u>t</u>'], ['d', 'a<u>dd</u>']], 'c', 'sat phát âm /t/, các từ còn lại phát âm /d/.'),

  // Vocabulary Ex 1 (Picture letter blanks)
  gsLetterBlank(u2V, 'ta_gs_u02_v1_01', 'Unit 2 · Vocabulary Ex 1 (1): Look at the picture and complete the word.', 'T __ __ __', 'TIME', { imageSlug: 'time_clock', imageCaption: 'Đồng hồ bấm giờ' }),
  gsLetterBlank(u2V, 'ta_gs_u02_v1_02', 'Unit 2 · Vocabulary Ex 1 (2): Look at the picture and complete the phrase.', 'G __ __ U __', 'GET UP', { imageSlug: 'get_up', imageCaption: 'Thức dậy buổi sáng' }),
  gsLetterBlank(u2V, 'ta_gs_u02_v1_03', 'Unit 2 · Vocabulary Ex 1 (3): Look at the picture and complete the phrase.', 'H __ __ __ D __ __ __ __ __', 'HAVE DINNER', { imageSlug: 'dinner', imageCaption: 'Ăn tối cùng gia đình' }),
  gsLetterBlank(u2V, 'ta_gs_u02_v1_04', 'Unit 2 · Vocabulary Ex 1 (4): Look at the picture and complete the phrase.', 'G __ T __ S __ __ __ __ __', 'GO TO SCHOOL', { imageSlug: 'school_bus', imageCaption: 'Đi học bằng xe buýt trường' }),
  gsLetterBlank(u2V, 'ta_gs_u02_v1_05', 'Unit 2 · Vocabulary Ex 1 (5): Look at the picture and complete the phrase.', 'W __ __ __ T __ __ F __ __ __', 'WASH THE FACE', { imageSlug: 'wash_face', imageCaption: 'Rửa mặt' }),
  gsLetterBlank(u2V, 'ta_gs_u02_v1_06', 'Unit 2 · Vocabulary Ex 1 (6): Look at the picture and complete the phrase.', 'T __ __ __ A B __ __ __', 'TAKE A BATH', { imageSlug: 'take_bath', imageCaption: 'Tắm bồn' }),

  // Vocabulary Ex 2 (Reorder letters)
  gsFill(u2V, 'ta_gs_u02_v2_01', 'Unit 2 · Vocabulary Ex 2 (1–5): Reorder the letters to make the correct words.', [
    { label: '1. U-L-H-C-N →', answer: 'LUNCH' },
    { label: '2. T-T-H-E-E →', answer: 'TEETH' },
    { label: '3. A-S-W-H →', answer: 'WASH' },
    { label: '4. T-A-B-H →', answer: 'BATH' },
    { label: '5. A-H-R-I →', answer: 'HAIR' },
  ]),
  gsFill(u2V, 'ta_gs_u02_v2_02', 'Unit 2 · Vocabulary Ex 2 (6–10): Reorder the letters to make the correct words.', [
    { label: '6. A-F-C-E →', answer: 'FACE' },
    { label: '7. C-L-O-S-O-H →', answer: 'SCHOOL' },
    { label: '8. D-B-E →', answer: 'BED' },
    { label: '9. U-N-R →', answer: 'RUN' },
    { label: '10. T-S-A-R-T →', answer: 'START' },
  ]),

  // Vocabulary Ex 3 (Odd one out)
  gsMc(u2V, 'ta_gs_u02_v3_01', 'Unit 2 · Vocabulary Ex 3 (1): Odd one out.', [['a', 'first'], ['b', 'third'], ['c', 'four'], ['d', 'second']], 'c', 'four là số đếm; first, second, third là số thứ tự.'),
  gsMc(u2V, 'ta_gs_u02_v3_02', 'Unit 2 · Vocabulary Ex 3 (2): Odd one out.', [['a', 'breakfast'], ['b', 'have'], ['c', 'dinner'], ['d', 'lunch']], 'b', 'have là động từ; các từ còn lại là tên bữa ăn.'),
  gsMc(u2V, 'ta_gs_u02_v3_03', 'Unit 2 · Vocabulary Ex 3 (3): Odd one out.', [['a', 'look'], ['b', 'teeth'], ['c', 'hair'], ['d', 'eye']], 'a', 'look là động từ; các từ còn lại là bộ phận cơ thể.'),
  gsMc(u2V, 'ta_gs_u02_v3_04', 'Unit 2 · Vocabulary Ex 3 (4): Odd one out.', [['a', 'newspaper'], ['b', 'brush'], ['c', 'wash'], ['d', 'eat']], 'a', 'newspaper là danh từ; các từ còn lại là động từ.'),
  gsMc(u2V, 'ta_gs_u02_v3_05', 'Unit 2 · Vocabulary Ex 3 (5): Odd one out.', [['a', 'hand'], ['b', 'class'], ['c', 'hair'], ['d', 'ear']], 'b', 'class là lớp học; các từ còn lại là bộ phận cơ thể.'),

  // Grammar Ex 1 (Write the time — 8:05 to 8:55)
  gsFill(u2G, 'ta_gs_u02_g1_01', 'Unit 2 · Grammar Ex 1 (8:05–8:25): Write the time in English (ví dụ 8:00 → It’s eight o’clock.).', [
    { label: '8:05 →', answer: "It's eight oh five.", accepted: ["It's five past eight."] },
    { label: '8:10 →', answer: "It's eight ten.", accepted: ["It's ten past eight."] },
    { label: '8:15 →', answer: "It's eight fifteen.", accepted: ["It's a quarter past eight."] },
    { label: '8:20 →', answer: "It's eight twenty.", accepted: ["It's twenty past eight."] },
    { label: '8:25 →', answer: "It's eight twenty-five.", accepted: ["It's twenty-five past eight."] },
  ], { imageSlug: 'clock_8_15', imageCaption: 'Cách đọc giờ hơn và giờ kém trong tiếng Anh' }),
  gsFill(u2G, 'ta_gs_u02_g1_02', 'Unit 2 · Grammar Ex 1 (8:30–8:55): Write the time in English.', [
    { label: '8:30 →', answer: "It's eight thirty.", accepted: ["It's half past eight."] },
    { label: '8:35 →', answer: "It's eight thirty-five.", accepted: ["It's twenty-five to nine."] },
    { label: '8:40 →', answer: "It's eight forty.", accepted: ["It's twenty to nine."] },
    { label: '8:45 →', answer: "It's eight forty-five.", accepted: ["It's a quarter to nine."] },
    { label: '8:50 →', answer: "It's eight fifty.", accepted: ["It's ten to nine."] },
    { label: '8:55 →', answer: "It's eight fifty-five.", accepted: ["It's five to nine."] },
  ], { imageSlug: 'clock_8_45', imageCaption: 'Đồng hồ minh họa' }),

  // Grammar Ex 2 (Word box)
  gsFill(u2G, 'ta_gs_u02_g2_01', 'Unit 2 · Grammar Ex 2 (1–5): Fill in each blank with a word from the box.', [
    { label: '1. What ________ is it?', answer: 'time' },
    { label: '2. It’s seven ________.', answer: "o'clock" },
    { label: '3. What time do you ________ lunch?', answer: 'have' },
    { label: '4. I have lunch ________ twelve o’clock.', answer: 'at' },
    { label: '5. What ________ she do at 6:00 p.m.?', answer: 'does' },
  ], { contextPassage: "Word box: a.m. | time | o'clock | half | he | quarter | at | p.m. | have | does | six | his" }),
  gsFill(u2G, 'ta_gs_u02_g2_02', 'Unit 2 · Grammar Ex 2 (6–10): Fill in each blank with a word from the box.', [
    { label: '6. I often get up at ________ o’clock.', answer: 'six' },
    { label: '7. What time does ________ go to school?', answer: 'he' },
    { label: '8. Lan does her homework at a ________ past four.', answer: 'quarter' },
    { label: '9. My mother goes to bed at ________ past nine.', answer: 'half' },
    { label: '10. Tom plays soccer at 3:18 ________.', answer: 'p.m.' },
  ], { contextPassage: "Word box: a.m. | time | o'clock | half | he | quarter | at | p.m. | have | does | six | his" }),

  // Grammar Ex 3 (Circle correct answers)
  gsMc(u2G, 'ta_gs_u02_g3_01', 'Unit 2 · Grammar Ex 3 (1): What time ________ it? - It’s 4:30.', [['a', 'has'], ['b', 'is'], ['c', 'are'], ['d', 'have']], 'b', 'Hỏi giờ dùng "What time is it?".'),
  gsMc(u2G, 'ta_gs_u02_g3_02', 'Unit 2 · Grammar Ex 3 (2): What time do you go to school? - I go to school ________ 7:30.', [['a', 'at'], ['b', 'in'], ['c', 'on'], ['d', 'by']], 'a', 'Trước giờ giấc dùng giới từ "at".'),
  gsMc(u2G, 'ta_gs_u02_g3_03', 'Unit 2 · Grammar Ex 3 (3): What ________ do they have lunch? - They have lunch at 12:00.', [['a', 'clock'], ['b', 'place'], ['c', 'time'], ['d', 'hour']], 'c', 'Hỏi lúc mấy giờ dùng "What time".'),
  gsMc(u2G, 'ta_gs_u02_g3_04', 'Unit 2 · Grammar Ex 3 (4): ________ he arrive home at 5 p.m.? - Yes, he does.', [['a', 'Is'], ['b', 'Does'], ['c', 'Do'], ['d', 'Has']], 'b', 'Chủ ngữ "he" với động từ thường "arrive" dùng trợ động từ "Does".'),
  gsMc(u2G, 'ta_gs_u02_g3_05', 'Unit 2 · Grammar Ex 3 (5): I have three classes ________ the afternoon.', [['a', 'by'], ['b', 'on'], ['c', 'at'], ['d', 'in']], 'd', 'Cụm từ cố định: "in the afternoon".'),
  gsMc(u2G, 'ta_gs_u02_g3_06', 'Unit 2 · Grammar Ex 3 (6): I walk home at 5 o’clock and ________ dinner at 7 o’clock.', [['a', 'take'], ['b', 'have'], ['c', 'watch'], ['d', 'bed']], 'b', 'Ăn tối là "have dinner".'),
  gsMc(u2G, 'ta_gs_u02_g3_07', 'Unit 2 · Grammar Ex 3 (7): I have Literature and PE ________ Thursday and Friday.', [['a', 'on'], ['b', 'in'], ['c', 'at'], ['d', 'under']], 'a', 'Trước thứ trong tuần dùng giới từ "on".'),
  gsMc(u2G, 'ta_gs_u02_g3_08', 'Unit 2 · Grammar Ex 3 (8): I have lunch at 11:30 ________ the school canteen.', [['a', 'above'], ['b', 'to'], ['c', 'at'], ['d', 'under']], 'c', 'Tại căng-tin trường dùng "at the school canteen".'),
  gsMc(u2G, 'ta_gs_u02_g3_09', 'Unit 2 · Grammar Ex 3 (9): I usually get up at ________ quarter past seven in the morning.', [['a', 'the'], ['b', 'a'], ['c', 'an'], ['d', 'A, C are correct']], 'b', 'Cụm từ chuẩn: "a quarter past seven".'),
  gsMc(u2G, 'ta_gs_u02_g3_10', 'Unit 2 · Grammar Ex 3 (10): How ________ lessons do you have in the morning?', [['a', 'many'], ['b', 'much'], ['c', 'more'], ['d', 'most']], 'a', 'lessons là danh từ đếm được số nhiều → dùng "How many".'),

  // Grammar Ex 4 (Mistakes)
  gsFill(u2G, 'ta_gs_u02_g4_01', 'Unit 2 · Grammar Ex 4 (1–5): Find and correct the mistake in each sentence.', [
    { label: '1. What time do you get up? - I get up on five o’clock. → Sửa "on" thành:', answer: 'at' },
    { label: '2. Let’s goes into the classroom. → Sửa "goes" thành:', answer: 'go' },
    { label: '3. What time are it? - It’s four forty-five. → Sửa "are" thành:', answer: 'is' },
    { label: '4. What time does you go to bed? - I go to bed at 9 o’clock. → Sửa "does" thành:', answer: 'do' },
    { label: '5. I has lunch at school. → Sửa "has" thành:', answer: 'have' },
  ]),
  gsFill(u2G, 'ta_gs_u02_g4_02', 'Unit 2 · Grammar Ex 4 (6–10): Find and correct the mistake in each sentence.', [
    { label: '6. When time is it? - It’s three fifteen. → Sửa "When" thành:', answer: 'What' },
    { label: '7. I have dinner at six fiveteen. → Sửa "fiveteen" thành:', answer: 'fifteen' },
    { label: '8. What temi is it? - It’s six thirty. → Sửa "temi" thành:', answer: 'time' },
    { label: '9. She go to bed at nine forty-five. → Sửa "go" thành:', answer: 'goes', accepted: ['I', 'We', 'They', 'You'] },
    { label: '10. What time do you has breakfast? - At six fifteen. → Sửa "has" thành:', answer: 'have' },
  ]),

  // Reading Ex 1 (Dialogue choices)
  gsFill(u2R, 'ta_gs_u02_r1_01', 'Unit 2 · Reading Ex 1: Choose the correct word in each pair to complete the conversation.', [
    { label: '(1) What / When → ________ time do you get up?', answer: 'What' },
    { label: '(2) get / gets → I ________ up at 6 o’clock. And you?', answer: 'get' },
    { label: '(3) On / At → ________ five forty-five.', answer: 'At' },
    { label: '(4) are / is → What time ________ it? - It’s eight thirty.', answer: 'is' },
    { label: '(5) go / goes → Let’s ________ into the class.', answer: 'go' },
  ]),

  // Reading Ex 2 (Jay-G text word bank)
  gsFill(u2R, 'ta_gs_u02_r2_01', 'Unit 2 · Reading Ex 2: Read about Jay-G and fill in the blanks with the suitable words from the box.', [
    { label: 'Blank (1): I always wake ______ at 7 a.m.', answer: 'up' },
    { label: 'Blank (2): wash my face and ______ my teeth.', answer: 'brush' },
    { label: 'Blank (3): wait for the ______.', answer: 'school bus' },
    { label: 'Blank (4): take my lunch break and ______ with my friends.', answer: 'talk' },
    { label: 'Blank (5): ______ 9 o’clock, I read a book and go to sleep.', answer: 'At' },
  ], {
    imageSlug: 'boy_jayg',
    imageCaption: 'Hoạt động hằng ngày của bạn Jay-G',
    contextPassage:
      'Word box: school bus | talk | brush | up | At\n\nMy name is Jay-G. I always wake (1) ______ at 7 a.m., then I wash my face and (2) ______ my teeth. After that, I do some exercises, put my clothes on and prepare my school bag. Next, I have my breakfast and wait for the (3) ______. At 8 o’clock, I go to school and start my classes. After that, I take my lunch break and (4) ______ with my friends. At around noon, I go back home and take a rest. Next, I usually watch some TV and chat with my family, then I do my homework and help my mother in the house. (5) ______ 9 o’clock, I read a book and go to sleep.',
  }),

  // Reading Ex 3 (Vanilla reading Q&A)
  gsFill(u2R, 'ta_gs_u02_r3_01', 'Unit 2 · Reading Ex 3: Read the passage about Vanilla and answer the questions.', [
    { label: '1. What time does she get up?', answer: 'She gets up at 6.50.', accepted: ['She gets up at 6:50.', 'At 6.50.', 'At 6:50.'] },
    { label: '2. What does she do at 8.15?', answer: 'She catches the bus.', accepted: ['She catches the bus to get to the school where she teaches English.', 'She catches the bus to school.'] },
    { label: '3. What does she do at 12 o’clock?', answer: 'She has lunch.', accepted: ['She has lunch at 12 o’clock.'] },
    { label: '4. What time does she start teaching in the afternoon?', answer: 'She starts teaching at 1 p.m.', accepted: ['At 1 p.m.', 'She starts teaching in the afternoon at 1 p.m.'] },
    { label: '5. What time does she go to bed?', answer: 'She goes to bed at about 11 o’clock.', accepted: ['At about 11 o’clock.', 'She goes to bed at 11 o’clock.'] },
  ], {
    imageSlug: 'school_bus',
    imageCaption: 'Cô Vanilla đón xe buýt đi dạy Tiếng Anh',
    contextPassage:
      'My name is Vanilla. I get up at 6.50. I make a cup of tea and iron my clothes. After that, I have a shower and get dressed. I pack my bag with all my teaching materials. I then put on my coat and leave the house. I walk to the bus stop. I catch the bus at 8.15. It takes about 45 minutes to get to the school where I teach English. The class starts at 9.25 and ends at 11.25. I have lunch at 12 o’clock. I eat a sandwich at the café. I sometimes do some shopping before I walk back to school. I teach in the afternoon from 1 to 3 p.m. I then catch the bus back home and spend a couple of hours relaxing before I cook dinner. After dinner, I wash up and tidy up a bit. I make phone calls, mark my students’ work, and do the laundry. Then I go on Facebook or watch TV until about 10.30. At about 11 o’clock, I go to bed.',
  }),

  // Writing Ex 1 & 2 (Time & Daily Routines writing)
  gsFill(u2W, 'ta_gs_u02_w1_01', 'Unit 2 · Writing Ex 1 (Task 1): Write the time questions and answers. (Mẫu: 8:05 → What time is it? - It’s eight oh five.)', [
    { label: '2. 10:25', answer: "What time is it? - It's ten twenty-five.", accepted: ["What time is it? - It's twenty-five past ten."] },
    { label: '3. 7:40', answer: "What time is it? - It's seven forty.", accepted: ["What time is it? - It's twenty to eight."] },
    { label: '5. 9:15', answer: "What time is it? - It's nine fifteen.", accepted: ["What time is it? - It's a quarter past nine."] },
    { label: '7. 11:30', answer: "What time is it? - It's eleven thirty.", accepted: ["What time is it? - It's half past eleven."] },
    { label: '10. 4:45', answer: "What time is it? - It's four forty-five.", accepted: ["What time is it? - It's a quarter to five."] },
  ]),
  gsFill(u2W, 'ta_gs_u02_w1_02', 'Unit 2 · Writing Ex 1 (Task 2): Write questions and answers using the information given.', [
    { label: '2. she / go to school / 7:15', answer: 'What time does she go to school? - She goes to school at seven fifteen.', accepted: ['What time does she go to school? - She goes to school at a quarter past seven.'] },
    { label: '3. Anna / have lunch / 12:05', answer: 'What time does Anna have lunch? - She has lunch at twelve oh five.', accepted: ['What time does Anna have lunch? - She has lunch at five past twelve.'] },
    { label: '4. you / do homework / 8:20', answer: 'What time do you do homework? - I do my homework at eight twenty.', accepted: ['What time do you do your homework? - I do my homework at twenty past eight.', 'What time do you do homework? - I do my homework at twenty past eight.'] },
    { label: '6. David / listen to music / 4:30', answer: 'What time does David listen to music? - He listens to music at four thirty.', accepted: ['What time does David listen to music? - He listens to music at half past four.'] },
    { label: '10. you / go to bed / 10:05', answer: 'What time do you go to bed? - I go to bed at ten oh five.', accepted: ['What time do you go to bed? - I go to bed at five past ten.'] },
  ]),

  // Writing Ex 3 (Sentence order — 10 items)
  gsOrder(u2W, 'ta_gs_u02_w3_01', 'Unit 2 · Writing Ex 3 (1): Reorder the words/phrases to make a complete sentence.', ['it?', 'time', 'What', 'is', '-', "o'clock.", "It's", 'ten'], "What time is it? - It's ten o'clock."),
  gsOrder(u2W, 'ta_gs_u02_w3_02', 'Unit 2 · Writing Ex 3 (2): Reorder the words/phrases to make a complete sentence.', ['is', 'time', 'it?', 'What', '-', 'thirty.', 'three', "It's"], "What time is it? - It's three thirty."),
  gsOrder(u2W, 'ta_gs_u02_w3_03', 'Unit 2 · Writing Ex 3 (3): Reorder the words/phrases to make a complete sentence.', ['have', 'do you', 'What', 'breakfast?', 'time', '-', 'six', 'At', 'fifteen.'], 'What time do you have breakfast? - At six fifteen.'),
  gsOrder(u2W, 'ta_gs_u02_w3_04', 'Unit 2 · Writing Ex 3 (4): Reorder the words/phrases to make a complete sentence.', ['does', 'she', 'time', 'get up?', 'What', '-', 'five', 'gets up', 'at', "o'clock.", 'She'], "What time does she get up? - She gets up at five o'clock."),
  gsOrder(u2W, 'ta_gs_u02_w3_05', 'Unit 2 · Writing Ex 3 (5): Reorder the words/phrases to make a complete sentence.', ['go to school?', 'do you', 'What', 'time', '-', 'go to school', 'I', 'six forty-five.', 'at'], 'What time do you go to school? - I go to school at six forty-five.'),
  gsOrder(u2W, 'ta_gs_u02_w3_06', 'Unit 2 · Writing Ex 3 (6): Reorder the words/phrases to make a complete sentence.', ["seven o'clock.", 'I', 'at', 'go to school'], "I go to school at seven o'clock."),
  gsOrder(u2W, 'ta_gs_u02_w3_07', 'Unit 2 · Writing Ex 3 (7): Reorder the words/phrases to make a complete sentence.', ['at', 'I', 'have', 'six fifteen.', 'dinner'], 'I have dinner at six fifteen.'),
  gsOrder(u2W, 'ta_gs_u02_w3_08', 'Unit 2 · Writing Ex 3 (8): Reorder the words/phrases to make a complete sentence.', ['at', 'go to bed', 'nine forty-five.', 'I'], 'I go to bed at nine forty-five.'),
  gsOrder(u2W, 'ta_gs_u02_w3_09', 'Unit 2 · Writing Ex 3 (9): Reorder the words/phrases to make a complete sentence.', ['into', 'the', "Let's", 'classroom.', 'go'], "Let's go into the classroom."),
  gsOrder(u2W, 'ta_gs_u02_w3_10', 'Unit 2 · Writing Ex 3 (10): Reorder the words/phrases to make a complete sentence.', ['a break.', 'have', "Let's"], "Let's have a break."),
];

// =============================================================================
// UNIT 3: MY WEEK
// =============================================================================
const u3P = scope('ta_gs_u03', 'ta_gs_u03_phonetics', 'ta_gs_exam_u03');
const u3V = scope('ta_gs_u03', 'ta_gs_u03_vocab', 'ta_gs_exam_u03');
const u3G = scope('ta_gs_u03', 'ta_gs_u03_grammar', 'ta_gs_exam_u03');
const u3R = scope('ta_gs_u03', 'ta_gs_u03_reading', 'ta_gs_exam_u03');
const u3W = scope('ta_gs_u03', 'ta_gs_u03_writing', 'ta_gs_exam_u03');

const UNIT3_QUESTIONS: Question[] = [
  // Phonetics Ex 1 (Write U or O)
  gsLetterBlank(u3P, 'ta_gs_u03_p1_01', 'Unit 3 · Phonetics Ex 1 (1): Write U or O to complete the word.', 'M __ N D A Y', 'MONDAY', { imageSlug: 'cal_monday', imageCaption: 'Thứ Hai' }),
  gsLetterBlank(u3P, 'ta_gs_u03_p1_02', 'Unit 3 · Phonetics Ex 1 (2): Write U or O to complete the word.', 'L __ C K Y', 'LUCKY', { imageSlug: 'lucky', imageCaption: 'May mắn (cỏ bốn lá & hũ vàng)' }),
  gsLetterBlank(u3P, 'ta_gs_u03_p1_03', 'Unit 3 · Phonetics Ex 1 (3): Write U or O to complete the word.', 'J __ M P', 'JUMP', { imageSlug: 'jump', imageCaption: 'Nhảy dây' }),
  gsLetterBlank(u3P, 'ta_gs_u03_p1_04', 'Unit 3 · Phonetics Ex 1 (4): Write U or O to complete the word.', 'M __ N E Y', 'MONEY', { imageSlug: 'money', imageCaption: 'Tiền' }),
  gsLetterBlank(u3P, 'ta_gs_u03_p1_05', 'Unit 3 · Phonetics Ex 1 (5): Write U or O to complete the word.', 'M __ S I C', 'MUSIC', { imageSlug: 'music', imageCaption: 'Nghe nhạc' }),
  gsLetterBlank(u3P, 'ta_gs_u03_p1_06', 'Unit 3 · Phonetics Ex 1 (6): Write U or O to complete the word.', 'S __ N D A Y', 'SUNDAY', { imageSlug: 'cal_sunday', imageCaption: 'Chủ Nhật' }),
  gsLetterBlank(u3P, 'ta_gs_u03_p1_07', 'Unit 3 · Phonetics Ex 1 (7): Write U or O to complete the word.', '__ N C L E', 'UNCLE', { imageSlug: 'uncle', imageCaption: 'Chú / Cậu' }),
  gsLetterBlank(u3P, 'ta_gs_u03_p1_08', 'Unit 3 · Phonetics Ex 1 (8): Write U or O to complete the word.', 'C __ T E', 'CUTE', { imageSlug: 'cute_sloth', imageCaption: 'Chú lười dễ thương' }),
  gsLetterBlank(u3P, 'ta_gs_u03_p1_09', 'Unit 3 · Phonetics Ex 1 (9): Write U or O to complete the word.', 'C O M P __ T E R', 'COMPUTER', { imageSlug: 'computer', imageCaption: 'Máy vi tính' }),
  gsLetterBlank(u3P, 'ta_gs_u03_p1_10', 'Unit 3 · Phonetics Ex 1 (10): Write U or O to complete the word.', '__ M B R E L L A', 'UMBRELLA', { imageSlug: 'umbrella', imageCaption: 'Cây dù / cái ô' }),

  // Phonetics Ex 2
  gsDragSort(u3P, 'ta_gs_u03_p2_01', 'Unit 3 · Phonetics Ex 2: Match each word with its sound (/ju:/ or /ʌ/).', 'Kéo thả hoặc chọn từng từ vào đúng nhóm âm /ju:/ hoặc /ʌ/.', [
    { id: 'ju', label: 'Âm /ju:/', words: ['beautiful', 'future', 'uniform'] },
    { id: 'uh', label: 'Âm /ʌ/', words: ['blood', 'country', 'number'] },
  ]),

  // Phonetics Ex 3
  gsMc(u3P, 'ta_gs_u03_p3_01', 'Unit 3 · Phonetics Ex 3 (1): Find the word which has a different sound in the part underlined.', [['a', 'comm<u>u</u>nity'], ['b', 'h<u>u</u>man'], ['c', 'j<u>u</u>st'], ['d', 'm<u>u</u>tual']], 'c', 'just phát âm /ʌ/, các từ còn lại phát âm /ju:/.'),
  gsMc(u3P, 'ta_gs_u03_p3_02', 'Unit 3 · Phonetics Ex 3 (2): Find the word which has a different sound in the part underlined.', [['a', 'st<u>u</u>dy'], ['b', '<u>u</u>gly'], ['c', 'b<u>u</u>tter'], ['d', 'c<u>u</u>te']], 'd', 'cute phát âm /ju:/, các từ còn lại phát âm /ʌ/.'),
  gsMc(u3P, 'ta_gs_u03_p3_03', 'Unit 3 · Phonetics Ex 3 (3): Find the word which has a different sound in the part underlined.', [['a', 'n<u>ew</u>'], ['b', 'c<u>ou</u>ple'], ['c', 'y<u>ou</u>ng'], ['d', 'c<u>ou</u>ntry']], 'a', 'new phát âm /ju:/, các từ còn lại phát âm /ʌ/.'),
  gsMc(u3P, 'ta_gs_u03_p3_04', 'Unit 3 · Phonetics Ex 3 (4): Find the word which has a different sound in the part underlined.', [['a', 'h<u>u</u>mid'], ['b', 'ref<u>u</u>se'], ['c', 'j<u>u</u>mp'], ['d', 'am<u>u</u>se']], 'c', 'jump phát âm /ʌ/, các từ còn lại phát âm /ju:/.'),
  gsMc(u3P, 'ta_gs_u03_p3_05', 'Unit 3 · Phonetics Ex 3 (5): Find the word which has a different sound in the part underlined.', [['a', 'n<u>o</u>ne'], ['b', 's<u>o</u>n'], ['c', 'M<u>o</u>nday'], ['d', 'v<u>iew</u>']], 'd', 'view phát âm /ju:/, các từ còn lại phát âm /ʌ/.'),

  // Vocab Ex 1 (Picture letter blanks)
  gsLetterBlank(u3V, 'ta_gs_u03_v1_01', 'Unit 3 · Vocabulary Ex 1 (1): Look at the picture and complete the word.', 'F __ __ __ __ __ __ __', 'FOOTBALL', { imageSlug: 'football', imageCaption: 'Chơi bóng đá' }),
  gsLetterBlank(u3V, 'ta_gs_u03_v1_02', 'Unit 3 · Vocabulary Ex 1 (2): Look at the picture and complete the word.', 'S __ __ __ __ __', 'SCHOOL', { imageSlug: 'school', imageCaption: 'Trường học' }),
  gsLetterBlank(u3V, 'ta_gs_u03_v1_03', 'Unit 3 · Vocabulary Ex 1 (3): Look at the picture and complete the word.', 'S __ __ __ __', 'STUDY', { imageSlug: 'study', imageCaption: 'Học bài' }),
  gsLetterBlank(u3V, 'ta_gs_u03_v1_04', 'Unit 3 · Vocabulary Ex 1 (4): Look at the picture and complete the word.', 'H __ __ __', 'HOME', { imageSlug: 'home', imageCaption: 'Ở nhà' }),
  gsLetterBlank(u3V, 'ta_gs_u03_v1_05', 'Unit 3 · Vocabulary Ex 1 (5): Look at the picture and complete the word.', 'T __ __ __ __', 'TODAY', { imageSlug: 'cal_today', imageCaption: 'Hôm nay' }),
  gsLetterBlank(u3V, 'ta_gs_u03_v1_06', 'Unit 3 · Vocabulary Ex 1 (6): Look at the picture and complete the word.', 'W __ __ __', 'WEEK', { imageSlug: 'cal_week', imageCaption: 'Một tuần (7 ngày)' }),

  // Vocab Ex 2
  gsFill(u3V, 'ta_gs_u03_v2_01', 'Unit 3 · Vocabulary Ex 2 (1–5): Reorder the letters to make the correct words.', [
    { label: '1. O-M-D-N-Y-A →', answer: 'MONDAY' },
    { label: '2. O-U-H-E-S →', answer: 'HOUSE' },
    { label: '3. L-P-Y-A →', answer: 'PLAY' },
    { label: '4. S-M-I-U-C →', answer: 'MUSIC' },
    { label: '5. T-L-S-E-N-I →', answer: 'LISTEN' },
  ]),
  gsFill(u3V, 'ta_gs_u03_v2_02', 'Unit 3 · Vocabulary Ex 2 (6–10): Reorder the letters to make the correct words.', [
    { label: '6. D-N-A-S-Y-U →', answer: 'SUNDAY' },
    { label: '7. S-A-Y-T →', answer: 'STAY' },
    { label: '8. C-W-H-A-T →', answer: 'WATCH' },
    { label: '9. W-K-E-D-E-A-Y →', answer: 'WEEKDAY' },
    { label: '10. A-Y-D →', answer: 'DAY' },
  ]),

  // Vocab Ex 3
  gsMc(u3V, 'ta_gs_u03_v3_01', 'Unit 3 · Vocabulary Ex 3 (1): Odd one out.', [['a', 'Monday'], ['b', 'first'], ['c', 'Tuesday'], ['d', 'Sunday']], 'b', 'first là số thứ tự; các từ còn lại là thứ trong tuần.'),
  gsMc(u3V, 'ta_gs_u03_v3_02', 'Unit 3 · Vocabulary Ex 3 (2): Odd one out.', [['a', 'first'], ['b', 'second'], ['c', 'this'], ['d', 'third']], 'c', 'this là đại từ chỉ định; các từ còn lại là số thứ tự.'),
  gsMc(u3V, 'ta_gs_u03_v3_03', 'Unit 3 · Vocabulary Ex 3 (3): Odd one out.', [['a', 'her'], ['b', 'his'], ['c', 'he'], ['d', 'their']], 'c', 'he là đại từ chủ ngữ; các từ còn lại là tính từ sở hữu.'),
  gsMc(u3V, 'ta_gs_u03_v3_04', 'Unit 3 · Vocabulary Ex 3 (4): Odd one out.', [['a', 'nurse'], ['b', 'dentist'], ['c', 'person'], ['d', 'doctor']], 'c', 'person nghĩa là con người nói chung; các từ còn lại là nghề nghiệp y tế.'),
  gsMc(u3V, 'ta_gs_u03_v3_05', 'Unit 3 · Vocabulary Ex 3 (5): Odd one out.', [['a', 'usually'], ['b', 'month'], ['c', 'sometimes'], ['d', 'rarely']], 'b', 'month là danh từ chỉ tháng; các từ còn lại là trạng từ tần suất.'),

  // Grammar Ex 1 (3rd person singular verbs)
  gsFill(u3G, 'ta_gs_u03_g1_01', 'Unit 3 · Grammar Ex 1 (1–10): Write the correct 3rd person singular verb form (+s / +es).', [
    { label: '1. eat →', answer: 'eats' },
    { label: '2. drink →', answer: 'drinks' },
    { label: '6. do →', answer: 'does' },
    { label: '7. watch →', answer: 'watches' },
    { label: '8. teach →', answer: 'teaches' },
    { label: '9. brush →', answer: 'brushes' },
  ]),
  gsFill(u3G, 'ta_gs_u03_g1_02', 'Unit 3 · Grammar Ex 1 (11–20): Write the correct 3rd person singular verb form (+s / +ies).', [
    { label: '11. pay →', answer: 'pays' },
    { label: '13. enjoy →', answer: 'enjoys' },
    { label: '16. hurry →', answer: 'hurries' },
    { label: '18. study →', answer: 'studies' },
    { label: '19. tidy →', answer: 'tidies' },
    { label: '20. carry →', answer: 'carries' },
  ]),

  // Grammar Ex 2 (MCQs)
  gsMc(u3G, 'ta_gs_u03_g2_01', 'Unit 3 · Grammar Ex 2 (1): I ________ in a small house in the countryside.', [['a', 'live'], ['b', 'am live'], ['c', 'lives'], ['d', 'have live']], 'a', 'Chủ ngữ "I" dùng động từ nguyên mẫu "live".'),
  gsMc(u3G, 'ta_gs_u03_g2_02', 'Unit 3 · Grammar Ex 2 (2): My mother ________ clothes every evening.', [['a', 'is washed'], ['b', 'wash'], ['c', 'washes'], ['d', 'is washing']], 'c', 'My mother (số ít) + every evening (hiện tại đơn) → washes.'),
  gsMc(u3G, 'ta_gs_u03_g2_03', 'Unit 3 · Grammar Ex 2 (3): I like playing chess, but I ________ like playing volleyball.', [['a', 'am not'], ['b', 'haven’t'], ['c', 'doesn’t'], ['d', 'don’t']], 'd', 'Phủ định hiện tại đơn với chủ ngữ "I" dùng "don\'t".'),
  gsMc(u3G, 'ta_gs_u03_g2_04', 'Unit 3 · Grammar Ex 2 (4): ________ your cats sleep every day? - Yes, they ________.', [['a', 'Do – do'], ['b', 'Do – don’t'], ['c', 'Do – does'], ['d', 'Does – do']], 'a', 'your cats số nhiều → "Do ...? - Yes, they do."'),
  gsMc(u3G, 'ta_gs_u03_g2_05', 'Unit 3 · Grammar Ex 2 (5): What ________ is it today? - It’s Monday.', [['a', 'date'], ['b', 'month'], ['c', 'day'], ['d', 'year']], 'c', 'Hỏi thứ trong tuần dùng "What day is it today?".'),
  gsMc(u3G, 'ta_gs_u03_g2_06', 'Unit 3 · Grammar Ex 2 (6): What do you do on Monday? - I ________ to school in the morning.', [['a', 'am going'], ['b', 'went'], ['c', 'goes'], ['d', 'go']], 'd', 'Chủ ngữ "I" ở hiện tại đơn dùng "go".'),
  gsMc(u3G, 'ta_gs_u03_g2_07', 'Unit 3 · Grammar Ex 2 (7): What do you do on Sundays? - I visit my grandma ________ the morning.', [['a', 'in'], ['b', 'at'], ['c', 'by'], ['d', 'on']], 'a', 'Cụm từ cố định: "in the morning".'),
  gsMc(u3G, 'ta_gs_u03_g2_08', 'Unit 3 · Grammar Ex 2 (8): The kid ________ his room once a day.', [['a', 'has tidy'], ['b', 'tidys'], ['c', 'tidies'], ['d', 'tidied']], 'c', 'The kid (số ít): tidy → đổi y thành ies → tidies.'),
  gsMc(u3G, 'ta_gs_u03_g2_09', 'Unit 3 · Grammar Ex 2 (9): Lucy and Jane ________ in the mornings.', [['a', 'run'], ['b', 'have run'], ['c', 'runs'], ['d', 'running']], 'a', 'Lucy and Jane là chủ ngữ số nhiều → dùng "run".'),
  gsMc(u3G, 'ta_gs_u03_g2_10', 'Unit 3 · Grammar Ex 2 (10): Jim usually ________ a cup of hot milk before bedtime.', [['a', 'has drunk'], ['b', 'drinks'], ['c', 'drink'], ['d', 'is drinking']], 'b', 'Jim số ít + usually → drinks.'),

  // Grammar Ex 3 (Tick correct answers — WITH COLORFUL PICTURES!)
  gsMc(u3G, 'ta_gs_u03_g3_01', 'Unit 3 · Grammar Ex 3 (1): Look at the picture and tick (✓) the correct answer.\nIt ________ in the park every day.', [['a', 'run'], ['b', 'runs']], 'b', 'Chủ ngữ "It" số ít → runs.', { imageSlug: 'dog_park', imageCaption: 'Chú chó chạy trong công viên' }),
  gsMc(u3G, 'ta_gs_u03_g3_02', 'Unit 3 · Grammar Ex 3 (2): Look at the picture and tick (✓) the correct answer.\nTom ________ his face in the morning.', [['a', 'wash'], ['b', 'washes']], 'b', 'Chủ ngữ "Tom" số ít → washes.', { imageSlug: 'wash_face', imageCaption: 'Tom rửa mặt buổi sáng' }),
  gsMc(u3G, 'ta_gs_u03_g3_03', 'Unit 3 · Grammar Ex 3 (3): Look at the picture and tick (✓) the correct answer.\nHe ________ his homework every day.', [['a', 'does'], ['b', 'do']], 'a', 'Chủ ngữ "He" số ít → does.', { imageSlug: 'study', imageCaption: 'Làm bài tập về nhà' }),
  gsMc(u3G, 'ta_gs_u03_g3_04', 'Unit 3 · Grammar Ex 3 (4): Look at the picture and tick (✓) the correct answer.\nI ________ TV with my family.', [['a', 'watch'], ['b', 'watches']], 'a', 'Chủ ngữ "I" dùng động từ nguyên mẫu "watch".', { imageSlug: 'watch_tv', imageCaption: 'Xem TV cùng gia đình' }),
  gsMc(u3G, 'ta_gs_u03_g3_05', 'Unit 3 · Grammar Ex 3 (5): Look at the picture and tick (✓) the correct answer.\nTom and Tim ________ ice hockey in winter.', [['a', 'play'], ['b', 'plays']], 'a', 'Tom and Tim số nhiều → play.', { imageSlug: 'ice_hockey', imageCaption: 'Chơi khúc côn cầu trên băng' }),
  gsMc(u3G, 'ta_gs_u03_g3_06', 'Unit 3 · Grammar Ex 3 (6): Look at the picture and tick (✓) the correct answer.\nMy mum ________ at six o’clock.', [['a', 'gets up'], ['b', 'get up']], 'a', 'My mum số ít → gets up.', { imageSlug: 'get_up', imageCaption: 'Mẹ thức dậy lúc 6 giờ' }),
  gsMc(u3G, 'ta_gs_u03_g3_07', 'Unit 3 · Grammar Ex 3 (7): Look at the picture and tick (✓) the correct answer.\nMy sister ________ a bicycle.', [['a', 'ride'], ['b', 'rides']], 'b', 'My sister số ít → rides.', { imageSlug: 'ride_bike', imageCaption: 'Chị gái đạp xe đạp' }),
  gsMc(u3G, 'ta_gs_u03_g3_08', 'Unit 3 · Grammar Ex 3 (8): Look at the picture and tick (✓) the correct answer.\nI like to ________ books.', [['a', 'reads'], ['b', 'read']], 'b', 'Sau "like to" dùng động từ nguyên mẫu "read".', { imageSlug: 'read_book', imageCaption: 'Đọc sách' }),
  gsMc(u3G, 'ta_gs_u03_g3_09', 'Unit 3 · Grammar Ex 3 (9): Look at the picture and tick (✓) the correct answer.\nMy dad ________ every day.', [['a', 'works'], ['b', 'work']], 'a', 'My dad số ít → works.', { imageSlug: 'dad_work', imageCaption: 'Bố làm việc mỗi ngày' }),
  gsMc(u3G, 'ta_gs_u03_g3_10', 'Unit 3 · Grammar Ex 3 (10): Look at the picture and tick (✓) the correct answer.\n________ she like apples?', [['a', 'Do'], ['b', 'Does']], 'b', 'Câu hỏi với chủ ngữ "she" dùng "Does".', { imageSlug: 'girl_apple', imageCaption: 'Cô bé ăn táo' }),

  // Grammar Ex 4 (Mistakes)
  gsFill(u3G, 'ta_gs_u03_g4_01', 'Unit 3 · Grammar Ex 4 (1–5): Find and correct the mistake in each sentence.', [
    { label: '1. What day are it today? - It’s Monday. → Sửa "are" thành:', answer: 'is' },
    { label: '2. What do you do in Wednesdays? → Sửa "in" thành:', answer: 'on' },
    { label: '3. I do housework at Wednesdays. → Sửa "at" thành:', answer: 'on' },
    { label: '4. I stay at home in Sundays. → Sửa "in" thành:', answer: 'on' },
    { label: '5. At Tuesdays, I play football. → Sửa "At" thành:', answer: 'On' },
  ]),
  gsFill(u3G, 'ta_gs_u03_g4_02', 'Unit 3 · Grammar Ex 4 (6–10): Find and correct the mistake in each sentence.', [
    { label: '6. Who do you do at the weekend? → Sửa "Who" thành:', answer: 'What' },
    { label: '7. In the weekend, I stay at home. → Sửa "In" thành:', answer: 'At' },
    { label: '8. It are Friday today. → Sửa "are" thành:', answer: 'is' },
    { label: '9. I watches TV on Thursdays. → Sửa "watches" thành:', answer: 'watch' },
    { label: '10. What does you do on Saturdays? → Sửa "does" thành:', answer: 'do' },
  ]),

  // Reading Ex 1–3
  gsFill(u3R, 'ta_gs_u03_r1_01', 'Unit 3 · Reading Ex 1: Read the text and fill in the blanks with the suitable words.', [
    { label: 'Blank (1): My favourite day of the ______ is Saturday', answer: 'week' },
    { label: 'Blank (2): but on ______, I get up at nine.', answer: 'Saturdays' },
    { label: 'Blank (3): I do homework ______ about 10:00 to 12:00.', answer: 'from' },
    { label: 'Blank (4): my parents and my brother ______ the restaurant', answer: 'decide' },
    { label: 'Blank (5): make a special dinner on Saturday ______.', answer: 'night' },
  ], {
    imageSlug: 'happy_saturday',
    imageCaption: 'Ngày thứ Bảy vui vẻ',
    contextPassage:
      'Word box: night | from | Saturdays | week | decide\n\nMy favourite day of the (1) ______ is Saturday because it’s part of the weekend. I get up at seven during the week, but on (2) ______, I get up at nine. Then I like to make a great breakfast, coffee, toasts, orange juice, and fruit. After breakfast, I do homework (3) ______ about 10:00 to 12:00. After that, I usually have a shower, and I dress up and get pretty and go to a restaurant. Often, my parents and my brother (4) ______ the restaurant we are going to. I never choose. After eating we always do the shopping, and we always buy food to make a special dinner on Saturday (5) ______. After that, I usually watch a movie. Finally, I go to bed at about 12.',
  }),
  gsMatch(u3R, 'ta_gs_u03_r2_01', 'Unit 3 · Reading Ex 2: Match each blank (1)–(5) with the suitable sentence to complete the conversation between John and Daniel.', [
    { leftText: 'Chỗ trống (1) — Daniel', rightText: 'Today is Saturday.' },
    { leftText: 'Chỗ trống (2) — John', rightText: 'What day is it tomorrow?' },
    { leftText: 'Chỗ trống (3) — Daniel', rightText: 'I go to the zoo with my parents on Sundays. What do you do on Sundays?' },
    { leftText: 'Chỗ trống (4) — John', rightText: 'I play on Tuesday and Friday nights.' },
    { leftText: 'Chỗ trống (5) — Daniel', rightText: 'Yes, we play at the park at eight o’clock on Monday.' },
  ], {
    leftColumnTitle: 'Chỗ trống',
    rightColumnTitle: 'Câu hội thoại',
    contextPassage:
      'John: What day is it today?\nDaniel: (1) _________\nJohn: Do you go to school today?\nDaniel: No, I don’t. I don’t go to school on Saturdays.\nJohn: (2) _________\nDaniel: Tomorrow will be Sunday.\nJohn: What do you do on Sundays?\nDaniel: (3) _________\nJohn: I visit my grandparents.\nDaniel: When do you play soccer?\nJohn: (4) _________\nDaniel: Nice. I only play on Monday nights.\nJohn: Really, can I play with you?\nDaniel: (5) _________\nJohn: Great! See you soon.\nDaniel: See you then!',
  }),
  gsFill(u3R, 'ta_gs_u03_r3_01', 'Unit 3 · Reading Ex 3: Read the passage about Henry and answer the questions.', [
    { label: '1. Does Henry go to school in the summer?', answer: "No, he doesn't." },
    { label: '2. What do Henry and his older brother do on Monday?', answer: 'They study Maths.', accepted: ['They study Math.'] },
    { label: '3. What do they do on Tuesday?', answer: 'They study English from the school textbook.', accepted: ['They study English.'] },
    { label: '4. What do they do on Thursday?', answer: 'They practise speaking English.', accepted: ['They practice speaking English.'] },
    { label: '5. What do they do on Sunday?', answer: 'They play chess and listen to music.' },
  ], {
    imageSlug: 'music',
    imageCaption: 'Henry học ở nhà và nghe nhạc cuối tuần',
    contextPassage:
      'Hello, my name is Henry. I don’t have to go to school in the summer. So, I study at home with my older brother. On Monday, we study Maths. On Tuesday, we study English from the school textbook. On Wednesday, we practise listening to English lessons. On Thursday, we practise speaking English. On Friday, we practise writing vocabulary. On Saturday and Sunday, we don’t have any subjects, we play chess and listen to music.',
  }),

  // Writing Ex 1 & Ex 3
  gsFill(u3W, 'ta_gs_u03_w1_01', 'Unit 3 · Writing Ex 1: Write questions and answers using the days given. (Mẫu: Monday → What day is it today? - It’s Monday.)', [
    { label: '2. Tuesday', answer: "What day is it today? - It's Tuesday." },
    { label: '3. Wednesday', answer: "What day is it today? - It's Wednesday." },
    { label: '4. Thursday', answer: "What day is it today? - It's Thursday." },
    { label: '5. Friday', answer: "What day is it today? - It's Friday." },
    { label: '6. Saturday', answer: "What day is it today? - It's Saturday." },
    { label: '7. Sunday', answer: "What day is it today? - It's Sunday." },
  ]),
  gsFill(u3W, 'ta_gs_u03_w3_01', 'Unit 3 · Writing Ex 3: Write complete sentences using the table. (Mẫu: Mon / I – have some classes at school → I have some classes at school on Monday.)', [
    { label: '2. Tue / He – go to the English club', answer: 'He goes to the English club on Tuesday.' },
    { label: '3. Wed / They – play chess', answer: 'They play chess on Wednesday.' },
    { label: '4. Thu / She – do the gardening', answer: 'She does the gardening on Thursday.' },
    { label: '5. Fri / You – go to the zoo', answer: 'You go to the zoo on Friday.' },
    { label: '6. Sat / He – visit his parents', answer: 'He visits his parents on Saturday.' },
    { label: '7. Sun / She – watch TV', answer: 'She watches TV on Sunday.' },
  ]),
];

// =============================================================================
// UNIT 4: MY BIRTHDAY PARTY
// =============================================================================
const u4P = scope('ta_gs_u04', 'ta_gs_u04_phonetics', 'ta_gs_exam_u04');
const u4V = scope('ta_gs_u04', 'ta_gs_u04_vocab', 'ta_gs_exam_u04');
const u4G = scope('ta_gs_u04', 'ta_gs_u04_grammar', 'ta_gs_exam_u04');
const u4R = scope('ta_gs_u04', 'ta_gs_u04_reading', 'ta_gs_exam_u04');
const u4W = scope('ta_gs_u04', 'ta_gs_u04_writing', 'ta_gs_exam_u04');

const UNIT4_QUESTIONS: Question[] = [
  // Phonetics Ex 1 (Write J or W)
  gsLetterBlank(u4P, 'ta_gs_u04_p1_01', 'Unit 4 · Phonetics Ex 1 (1): Write J or W to complete the word.', '__ E A T H E R', 'WEATHER', { imageSlug: 'weather_all', imageCaption: 'Thời tiết' }),
  gsLetterBlank(u4P, 'ta_gs_u04_p1_02', 'Unit 4 · Phonetics Ex 1 (2): Write J or W to complete the word.', '__ O I N', 'JOIN', { imageSlug: 'join_team', imageCaption: 'Tham gia nhóm' }),
  gsLetterBlank(u4P, 'ta_gs_u04_p1_03', 'Unit 4 · Phonetics Ex 1 (3): Write J or W to complete the word.', 'S __ E E T', 'SWEET', { imageSlug: 'sweet', imageCaption: 'Kẹo ngọt' }),
  gsLetterBlank(u4P, 'ta_gs_u04_p1_04', 'Unit 4 · Phonetics Ex 1 (4): Write J or W to complete the word.', '__ A T E R', 'WATER', { imageSlug: 'bottle', imageCaption: 'Nước uống' }),
  gsLetterBlank(u4P, 'ta_gs_u04_p1_05', 'Unit 4 · Phonetics Ex 1 (5): Write J or W to complete the word.', '__ U L Y', 'JULY', { imageSlug: 'cal_july', imageCaption: 'Tháng Bảy' }),
  gsLetterBlank(u4P, 'ta_gs_u04_p1_06', 'Unit 4 · Phonetics Ex 1 (6): Write J or W to complete the word.', '__ E E P', 'JEEP', { imageSlug: 'jeep', imageCaption: 'Xe địa hình' }),
  gsLetterBlank(u4P, 'ta_gs_u04_p1_07', 'Unit 4 · Phonetics Ex 1 (7): Write J or W to complete the word.', '__ I N D', 'WIND', { imageSlug: 'windy', imageCaption: 'Gió thổi' }),
  gsLetterBlank(u4P, 'ta_gs_u04_p1_08', 'Unit 4 · Phonetics Ex 1 (8): Write J or W to complete the word.', '__ A M', 'JAM', { imageSlug: 'jam', imageCaption: 'Lọ mứt dâu' }),
  gsLetterBlank(u4P, 'ta_gs_u04_p1_09', 'Unit 4 · Phonetics Ex 1 (9): Write J or W to complete the word.', '__ U I C E', 'JUICE', { imageSlug: 'juice', imageCaption: 'Nước cam ép' }),
  gsLetterBlank(u4P, 'ta_gs_u04_p1_10', 'Unit 4 · Phonetics Ex 1 (10): Write J or W to complete the word.', '__ E L C O M E', 'WELCOME', { imageSlug: 'welcome', imageCaption: 'Chào mừng' }),

  // Phonetics Ex 2
  gsDragSort(u4P, 'ta_gs_u04_p2_01', 'Unit 4 · Phonetics Ex 2: Match each word with its sound (/dʒ/ or /w/).', 'Kéo thả hoặc chọn từng từ vào đúng nhóm âm /dʒ/ hoặc /w/.', [
    { id: 'dz', label: 'Âm /dʒ/', words: ['page', 'stage', 'age'] },
    { id: 'w', label: 'Âm /w/', words: ['swing', 'world', 'wet'] },
  ]),

  // Phonetics Ex 3
  gsMc(u4P, 'ta_gs_u04_p3_01', 'Unit 4 · Phonetics Ex 3 (1): Find the word which has a different sound in the part underlined.', [['a', '<u>w</u>orld'], ['b', '<u>w</u>ent'], ['c', 't<u>w</u>elve'], ['d', '<u>j</u>ob']], 'd', 'job phát âm /dʒ/, các từ còn lại phát âm /w/.'),
  gsMc(u4P, 'ta_gs_u04_p3_02', 'Unit 4 · Phonetics Ex 3 (2): Find the word which has a different sound in the part underlined.', [['a', 'e<u>dge</u>'], ['b', '<u>w</u>et'], ['c', 'fri<u>dge</u>'], ['d', 'ju<u>dge</u>']], 'b', 'wet phát âm /w/, các từ còn lại phát âm /dʒ/.'),
  gsMc(u4P, 'ta_gs_u04_p3_03', 'Unit 4 · Phonetics Ex 3 (3): Find the word which has a different sound in the part underlined.', [['a', '<u>g</u>iant'], ['b', 'un<u>w</u>ell'], ['c', 'al<u>w</u>ays'], ['d', 'a<u>w</u>ay']], 'a', 'giant phát âm /dʒ/, các từ còn lại phát âm /w/.'),
  gsMc(u4P, 'ta_gs_u04_p3_04', 'Unit 4 · Phonetics Ex 3 (4): Find the word which has a different sound in the part underlined.', [['a', 'langua<u>ge</u>'], ['b', '<u>wh</u>ich'], ['c', 'lar<u>ge</u>'], ['d', 'a<u>ge</u>']], 'b', 'which phát âm /w/, các từ còn lại phát âm /dʒ/.'),
  gsMc(u4P, 'ta_gs_u04_p3_05', 'Unit 4 · Phonetics Ex 3 (5): Find the word which has a different sound in the part underlined.', [['a', '<u>wh</u>at'], ['b', '<u>wh</u>en'], ['c', '<u>wh</u>y'], ['d', 'e<u>dge</u>']], 'd', 'edge phát âm /dʒ/, các từ còn lại phát âm /w/.'),

  // Vocabulary Ex 1
  gsLetterBlank(u4V, 'ta_gs_u04_v1_01', 'Unit 4 · Vocabulary Ex 1 (1): Look at the picture and complete the word.', 'B __ __ __ __ __ __ __', 'BIRTHDAY', { imageSlug: 'birthday', imageCaption: 'Bánh và tiệc sinh nhật' }),
  gsLetterBlank(u4V, 'ta_gs_u04_v1_02', 'Unit 4 · Vocabulary Ex 1 (2): Look at the picture and complete the word.', 'M __ __ __', 'MILK', { imageSlug: 'milk', imageCaption: 'Hộp sữa tươi' }),
  gsLetterBlank(u4V, 'ta_gs_u04_v1_03', 'Unit 4 · Vocabulary Ex 1 (3): Look at the picture and complete the word.', 'P __ __ __ __', 'PARTY', { imageSlug: 'party', imageCaption: 'Bữa tiệc bóng bay' }),
  gsLetterBlank(u4V, 'ta_gs_u04_v1_04', 'Unit 4 · Vocabulary Ex 1 (4): Look at the picture and complete the word.', 'L __ __ __ __ __ __ __', 'LEMONADE', { imageSlug: 'lemonade', imageCaption: 'Ly nước chanh mát' }),
  gsLetterBlank(u4V, 'ta_gs_u04_v1_05', 'Unit 4 · Vocabulary Ex 1 (5): Look at the picture and complete the word.', 'J __ __ __', 'JUNE', { imageSlug: 'cal_june', imageCaption: 'Tháng Sáu' }),
  gsLetterBlank(u4V, 'ta_gs_u04_v1_06', 'Unit 4 · Vocabulary Ex 1 (6): Look at the picture and complete the word.', 'C __ __ __ __', 'CHIPS', { imageSlug: 'chips', imageCaption: 'Khoai tây chiên' }),

  // Vocabulary Ex 2
  gsFill(u4V, 'ta_gs_u04_v2_01', 'Unit 4 · Vocabulary Ex 2 (1–5): Reorder the letters to make the correct words.', [
    { label: '1. A-W-T-E-R →', answer: 'WATER' },
    { label: '2. C-J-U-E-I →', answer: 'JUICE' },
    { label: '3. E-T-A-D →', answer: 'DATE' },
    { label: '4. J-Y-L-U →', answer: 'JULY' },
    { label: '5. M-J-A →', answer: 'JAM' },
  ]),
  gsFill(u4V, 'ta_gs_u04_v2_02', 'Unit 4 · Vocabulary Ex 2 (6–10): Reorder the letters to make the correct words.', [
    { label: '6. D-O-F-O →', answer: 'FOOD' },
    { label: '7. I-N-D-K-R →', answer: 'DRINK' },
    { label: '8. M-Y-A →', answer: 'MAY' },
    { label: '9. R-I-P-A-L →', answer: 'APRIL' },
    { label: '10. I-M-K-L →', answer: 'MILK' },
  ]),

  // Vocabulary Ex 3
  gsMc(u4V, 'ta_gs_u04_v3_01', 'Unit 4 · Vocabulary Ex 3 (1): Odd one out.', [['a', 'tenth'], ['b', 'October'], ['c', 'third'], ['d', 'sixth']], 'b', 'October là tháng; các từ còn lại là số thứ tự.'),
  gsMc(u4V, 'ta_gs_u04_v3_02', 'Unit 4 · Vocabulary Ex 3 (2): Odd one out.', [['a', 'June'], ['b', 'birthday'], ['c', 'March'], ['d', 'August']], 'b', 'birthday là sinh nhật; các từ còn lại là tên tháng.'),
  gsMc(u4V, 'ta_gs_u04_v3_03', 'Unit 4 · Vocabulary Ex 3 (3): Odd one out.', [['a', 'pen'], ['b', 'cake'], ['c', 'pizza'], ['d', 'sandwich']], 'a', 'pen là đồ dùng học tập; các từ còn lại là đồ ăn.'),
  gsMc(u4V, 'ta_gs_u04_v3_04', 'Unit 4 · Vocabulary Ex 3 (4): Odd one out.', [['a', 'spring'], ['b', 'winter'], ['c', 'autumn'], ['d', 'April']], 'd', 'April là tháng; các từ còn lại là mùa trong năm.'),
  gsMc(u4V, 'ta_gs_u04_v3_05', 'Unit 4 · Vocabulary Ex 3 (5): Odd one out.', [['a', 'grandma'], ['b', 'brother'], ['c', 'ten'], ['d', 'sister']], 'c', 'ten là số đếm; các từ còn lại là người thân trong gia đình.'),

  // Grammar Ex 1 (Match Personal pronouns -> Possessive adjectives)
  gsMatch(u4G, 'ta_gs_u04_g1_01', 'Unit 4 · Grammar Ex 1: Match each personal pronoun with its possessive adjective.', [
    { leftText: 'He', rightText: 'His' },
    { leftText: 'I', rightText: 'My' },
    { leftText: 'You', rightText: 'Your' },
    { leftText: 'She', rightText: 'Her' },
    { leftText: 'It', rightText: 'Its' },
  ], { leftColumnTitle: 'Personal pronouns', rightColumnTitle: 'Possessive adjectives' }),

  // Grammar Ex 2 (10 MCQs)
  gsMc(u4G, 'ta_gs_u04_g2_01', 'Unit 4 · Grammar Ex 2 (1): What is the date today? - It’s the ________ of October.', [['a', 'once'], ['b', 'one'], ['c', 'first'], ['d', 'two']], 'c', 'Ngày trong tháng dùng số thứ tự → the first of October.'),
  gsMc(u4G, 'ta_gs_u04_g2_02', 'Unit 4 · Grammar Ex 2 (2): When’s ________ birthday? - It’s on the first of January.', [['a', 'I'], ['b', 'yours'], ['c', 'you'], ['d', 'your']], 'd', 'Trước danh từ "birthday" dùng tính từ sở hữu "your".'),
  gsMc(u4G, 'ta_gs_u04_g2_03', 'Unit 4 · Grammar Ex 2 (3): ________ is the date today? - It’s the second of October.', [['a', 'What'], ['b', 'There'], ['c', 'When'], ['d', 'Where']], 'a', 'Hỏi ngày tháng hôm nay dùng "What is the date today?".'),
  gsMc(u4G, 'ta_gs_u04_g2_04', 'Unit 4 · Grammar Ex 2 (4): When’s your birthday? - It’s ________ the twenty-fourth of June.', [['a', 'in'], ['b', 'on'], ['c', 'at'], ['d', 'by']], 'b', 'Trước ngày cụ thể dùng giới từ "on".'),
  gsMc(u4G, 'ta_gs_u04_g2_05', 'Unit 4 · Grammar Ex 2 (5): When’s your birthday? - It’s on the fourteenth ________ March.', [['a', 'in'], ['b', 'on'], ['c', 'at'], ['d', 'of']], 'd', 'Cấu trúc ngày tháng: the + số thứ tự + of + tháng.'),
  gsMc(u4G, 'ta_gs_u04_g2_06', 'Unit 4 · Grammar Ex 2 (6): What is the date today? - ________ the twenty-second of October.', [['a', "He's"], ['b', "It's"], ['c', "They're"], ['d', "I'm"]], 'b', 'Trả lời ngày tháng dùng "It\'s...".'),
  gsMc(u4G, 'ta_gs_u04_g2_07', 'Unit 4 · Grammar Ex 2 (7): When________ her birthday? - It’s on the twelfth of February.', [['a', "'s"], ['b', "'re"], ['c', "'m"], ['d', "'ve"]], 'a', "When's = When is."),
  gsMc(u4G, 'ta_gs_u04_g2_08', 'Unit 4 · Grammar Ex 2 (8): What is the date today? - It’s the ________ of October.', [['a', 'thirty-first'], ['b', 'thirty-once'], ['c', 'thirty-one'], ['d', 'thirty-oneth']], 'a', 'Ngày 31 viết đúng là "thirty-first".'),
  gsMc(u4G, 'ta_gs_u04_g2_09', 'Unit 4 · Grammar Ex 2 (9): When’s your birthday? - It’s on the ________ of April.', [['a', 'twentty'], ['b', 'twenty'], ['c', 'twentieth'], ['d', 'twentithe']], 'c', 'Số thứ tự của 20 là "twentieth".'),
  gsMc(u4G, 'ta_gs_u04_g2_10', 'Unit 4 · Grammar Ex 2 (10): When’s ________ birthday? - It’s on the thirty-first of May.', [['a', 'him'], ['b', 'she'], ['c', 'he'], ['d', 'his']], 'd', 'Trước "birthday" cần tính từ sở hữu "his".'),

  // Grammar Ex 3 (Pronoun choice)
  gsFill(u4G, 'ta_gs_u04_g3_01', 'Unit 4 · Grammar Ex 3 (1–5): Choose the correct word in parentheses.', [
    { label: '1. When’s (you / your) birthday? - It’s in May.', answer: 'your' },
    { label: '2. Happy birthday, Lucy! - Thank (she / you).', answer: 'you' },
    { label: '3. What do you want to drink? - (He / I) want some juice.', answer: 'I' },
    { label: '4. Hi, Lucy. What are you doing? - (I’m / She’s) making a hat for my birthday party.', answer: "I'm" },
    { label: '5. (It / I) stay at home on Sundays.', answer: 'I' },
  ]),
  gsFill(u4G, 'ta_gs_u04_g3_02', 'Unit 4 · Grammar Ex 3 (6–10): Choose the correct word in parentheses.', [
    { label: '6. What do you want to eat, Nam? - (I / He) want some jam.', answer: 'I' },
    { label: '7. (I / She) likes jam.', answer: 'She' },
    { label: '8. (They / He) wants some lemonade.', answer: 'He' },
    { label: '9. What do (he / you) do at the weekend?', answer: 'you' },
    { label: '10. On Tuesdays, (they / she) play football.', answer: 'they' },
  ]),

  // Grammar Ex 4 (Mistakes)
  gsFill(u4G, 'ta_gs_u04_g4_01', 'Unit 4 · Grammar Ex 4 (1–5): Find and correct the mistake in each sentence.', [
    { label: '1. There’s jam in the table. → Sửa "in" thành:', answer: 'on' },
    { label: '2. What do you do at Thursdays? → Sửa "at" thành:', answer: 'on' },
    { label: '3. What does you want to eat? → Sửa "does" thành:', answer: 'do' },
    { label: '4. His birthday’s on March. → Sửa "on" thành:', answer: 'in' },
    { label: '5. I wants some grapes. → Sửa "wants" thành:', answer: 'want' },
  ]),
  gsFill(u4G, 'ta_gs_u04_g4_02', 'Unit 4 · Grammar Ex 4 (6–10): Find and correct the mistake in each sentence.', [
    { label: '6. What do you do on Sundays? - I listen with music. → Sửa "with" thành:', answer: 'to' },
    { label: '7. On Tuesdays, I plays football. → Sửa "plays" thành:', answer: 'play' },
    { label: '8. When day is it today? - It’s Thursday. → Sửa "When" thành:', answer: 'What' },
    { label: '9. What do you want to eat? - I want some grape. → Sửa "grape" thành:', answer: 'grapes' },
    { label: '10. I do housework in Friday. → Sửa "in" thành:', answer: 'on' },
  ]),

  // Reading Ex 1–3
  gsFill(u4R, 'ta_gs_u04_r1_01', 'Unit 4 · Reading Ex 1: Read about Bill’s birthday and fill in the blanks.', [
    { label: 'Blank (1): Yesterday was my birthday, ______ 29th.', answer: 'April' },
    { label: 'Blank (2): organized a ______ and I invited all my friends.', answer: 'party' },
    { label: 'Blank (3): There were nine ______ on it.', answer: 'candles' },
    { label: 'Blank (4): I was very ______, and we had lots of fun.', answer: 'happy' },
    { label: 'Blank (5): He will ______ the birthday party in the zoo.', answer: 'celebrate' },
  ], {
    imageSlug: 'party',
    imageCaption: 'Tiệc sinh nhật vui nhộn của Bill',
    contextPassage:
      'Word box: celebrate | party | candles | April | happy\n\nI’m Bill. Yesterday was my birthday, (1) ______ 29th. My parents and my brother organized a (2) ______ and I invited all my friends. On the table, there was a big cake. There were nine (3) ______ on it. Everyone had a piece of cake. Then I got my presents. I got a new CD from my brother. My friends gave me a football. I was very (4) ______, and we had lots of fun. My brother’s birthday is on October 12th. He will (5) ______ the birthday party in the zoo. He loves to see animals. I’m anxiously waiting for his birthday.',
  }),
  gsMatch(u4R, 'ta_gs_u04_r2_01', 'Unit 4 · Reading Ex 2: Match each blank (1)–(5) with the suitable sentence to complete the conversation between Tom and Linda.', [
    { leftText: 'Chỗ trống (1) — Tom', rightText: 'What are you doing, Linda?' },
    { leftText: 'Chỗ trống (2) — Tom', rightText: 'When’s his birthday?' },
    { leftText: 'Chỗ trống (3) — Linda', rightText: 'It’s May 13th.' },
    { leftText: 'Chỗ trống (4) — Linda', rightText: 'When’s your birthday?' },
    { leftText: 'Chỗ trống (5) — Linda', rightText: 'Let’s go into the other room and talk to some of our friends.' },
  ], {
    leftColumnTitle: 'Vị trí chỗ trống',
    rightColumnTitle: 'Câu hội thoại',
    contextPassage:
      'Tom: (1) ___\nLinda: I’m writing a birthday card to Jack.\nTom: (2) ___\nLinda: It’s on the 15th of May.\nTom: What is the date today?\nLinda: (3) ___ (4) ___\nTom: It’s on the 20th of August.\nLinda: (5) ___\nTom: Great! Let’s go.',
  }),
  gsTrueFalse(
    u4R,
    'ta_gs_u04_r3_01',
    'Unit 4 · Reading Ex 3: Read about James’s birthday and decide True (T) or False (F).',
    'My name’s James. My birthday is on the 17th of February. On Sunday, I celebrated my birthday. I received many gifts and surprises. There were many people at my birthday party. I was surprised to see my friends, relatives, and neighbors at my birthday party. My older brother decorated the house with many types of decorations. At 6:30 p.m., the guests came. My older sister served everyone food and drinks. The cake cutting was the best part for me. My friends sang a lovely happy birthday song for me and also organized some games. Then we had a delicious dinner. My mother ordered the food from a restaurant. The party ended at 8:30.',
    [
      ['His birthday is on the sixteenth of February.', false, 'Sai — Sinh nhật James là ngày 17 tháng 2 (the 17th of February).'],
      ['He celebrated his birthday on Saturday.', false, 'Sai — Cậu ấy tổ chức vào Chủ Nhật (On Sunday).'],
      ['He was surprised to see his friends, relatives, and neighbors at his birthday party.', true, 'Đúng — Khớp nguyên văn trong bài đọc.'],
      ['His younger sister served everyone food and drinks.', false, 'Sai — Chị gái (older sister) mới là người phục vụ đồ ăn thức uống.'],
      ['His friends sang a lovely happy birthday song for him and also organized some games.', true, 'Đúng — Khớp nguyên văn trong bài đọc.'],
    ],
    { imageSlug: 'birthday', imageCaption: 'Bữa tiệc sinh nhật của James' },
  ),

  // Writing Ex 1, 2, 3
  gsFill(u4W, 'ta_gs_u04_w1_01', 'Unit 4 · Writing Ex 1 & Ex 2: Write questions and answers about birthdays.', [
    { label: 'her / December →', answer: "When's her birthday? - It's in December.", accepted: ['When is her birthday? - It is in December.'] },
    { label: 'his / February →', answer: "When's his birthday? - It's in February.", accepted: ['When is his birthday? - It is in February.'] },
    { label: 'Daisy (24/9) →', answer: "When's her birthday? - It's on September 24th.", accepted: ["When's her birthday? - It's on the twenty-fourth of September."] },
    { label: 'Mark (3/6) →', answer: "When's his birthday? - It's on June 3rd.", accepted: ["When's his birthday? - It's on the third of June."] },
    { label: 'Mike (10/7) →', answer: "When's his birthday? - It's on July 10th.", accepted: ["When's his birthday? - It's on the tenth of July."] },
  ]),
  gsOrder(u4W, 'ta_gs_u04_w3_01', 'Unit 4 · Writing Ex 3 (1): Reorder the words/phrases to make a complete sentence.', ['birthday?', 'your', "When's", '-', "It's", 'February.', 'in'], "When's your birthday? - It's in February."),
  gsOrder(u4W, 'ta_gs_u04_w3_02', 'Unit 4 · Writing Ex 3 (2): Reorder the words/phrases to make a complete sentence.', ['day', 'it', 'What', 'today?', 'is', '-', 'Friday.', "It's"], "What day is it today? - It's Friday."),
  gsOrder(u4W, 'ta_gs_u04_w3_03', 'Unit 4 · Writing Ex 3 (3): Reorder the words/phrases to make a complete sentence.', ['do', 'on', 'What', 'do', 'Sundays?', 'you', '-', 'to', 'I', 'music.', 'listen'], 'What do you do on Sundays? - I listen to music.'),
  gsOrder(u4W, 'ta_gs_u04_w3_04', 'Unit 4 · Writing Ex 3 (4): Reorder the words/phrases to make a complete sentence.', ['table.', 'on', 'the', 'water', "There's"], "There's water on the table."),
  gsOrder(u4W, 'ta_gs_u04_w3_05', 'Unit 4 · Writing Ex 3 (5): Reorder the words/phrases to make a complete sentence.', ['to', 'Mondays.', 'go', 'school', 'I', 'on'], 'I go to school on Mondays.'),
  gsOrder(u4W, 'ta_gs_u04_w3_06', 'Unit 4 · Writing Ex 3 (6): Reorder the words/phrases to make a complete sentence.', ['want', 'What', 'drink?', 'do', 'you', 'to', '-', 'want', 'juice.', 'some', 'I'], 'What do you want to drink? - I want some juice.'),
  gsOrder(u4W, 'ta_gs_u04_w3_07', 'Unit 4 · Writing Ex 3 (7): Reorder the words/phrases to make a complete sentence.', ['stay', 'home.', 'weekend,', 'at', 'the', 'At', 'I'], 'At the weekend, I stay at home.'),
  gsOrder(u4W, 'ta_gs_u04_w3_08', 'Unit 4 · Writing Ex 3 (8): Reorder the words/phrases to make a complete sentence.', ['today?', 'What', 'is it', 'day', '-', 'Wednesday.', "It's"], "What day is it today? - It's Wednesday."),
  gsOrder(u4W, 'ta_gs_u04_w3_09', 'Unit 4 · Writing Ex 3 (9): Reorder the words/phrases to make a complete sentence.', ['What', 'Ben?', 'do', 'you', 'to drink,', 'want', '-', 'want', 'water.', 'some', 'I'], 'What do you want to drink, Ben? - I want some water.'),
  gsOrder(u4W, 'ta_gs_u04_w3_10', 'Unit 4 · Writing Ex 3 (10): Reorder the words/phrases to make a complete sentence.', ['I', 'on', 'do', 'Wednesdays.', 'housework'], 'I do housework on Wednesdays.'),
];

// =============================================================================
// UNIT 5: THINGS WE CAN DO
// =============================================================================
const u5P = scope('ta_gs_u05', 'ta_gs_u05_phonetics', 'ta_gs_exam_u05');
const u5V = scope('ta_gs_u05', 'ta_gs_u05_vocab', 'ta_gs_exam_u05');
const u5G = scope('ta_gs_u05', 'ta_gs_u05_grammar', 'ta_gs_exam_u05');
const u5R = scope('ta_gs_u05', 'ta_gs_u05_reading', 'ta_gs_exam_u05');
const u5W = scope('ta_gs_u05', 'ta_gs_u05_writing', 'ta_gs_exam_u05');

const UNIT5_QUESTIONS: Question[] = [
  // Phonetics Ex 1 (Write Y or N)
  gsLetterBlank(u5P, 'ta_gs_u05_p1_01', 'Unit 5 · Phonetics Ex 1 (1): Write Y or N to complete the word.', '__ A R D', 'YARD', { imageSlug: 'yard', imageCaption: 'Sân vườn trước nhà' }),
  gsLetterBlank(u5P, 'ta_gs_u05_p1_02', 'Unit 5 · Phonetics Ex 1 (2): Write Y or N to complete the word.', '__ I G H T', 'NIGHT', { imageSlug: 'night', imageCaption: 'Ban đêm' }),
  gsLetterBlank(u5P, 'ta_gs_u05_p1_03', 'Unit 5 · Phonetics Ex 1 (3): Write Y or N to complete the word.', 'K __ E E', 'KNEE', { imageSlug: 'knee', imageCaption: 'Đầu gối' }),
  gsLetterBlank(u5P, 'ta_gs_u05_p1_04', 'Unit 5 · Phonetics Ex 1 (4): Write Y or N to complete the word.', '__ O S E', 'NOSE', { imageSlug: 'nose', imageCaption: 'Cái mũi' }),
  gsLetterBlank(u5P, 'ta_gs_u05_p1_05', 'Unit 5 · Phonetics Ex 1 (5): Write Y or N to complete the word.', '__ E L L O W', 'YELLOW', { imageSlug: 'yellow_paint', imageCaption: 'Màu vàng' }),
  gsLetterBlank(u5P, 'ta_gs_u05_p1_06', 'Unit 5 · Phonetics Ex 1 (6): Write Y or N to complete the word.', '__ U R S E', 'NURSE', { imageSlug: 'nurse', imageCaption: 'Y tá' }),
  gsLetterBlank(u5P, 'ta_gs_u05_p1_07', 'Unit 5 · Phonetics Ex 1 (7): Write Y or N to complete the word.', '__ E S', 'YES', { imageSlug: 'yes_sign', imageCaption: 'Biểu tượng đồng ý' }),
  gsLetterBlank(u5P, 'ta_gs_u05_p1_08', 'Unit 5 · Phonetics Ex 1 (8): Write Y or N to complete the word.', '__ O U R S E L F', 'YOURSELF', { imageSlug: 'yourself', imageCaption: 'Chính bạn' }),
  gsLetterBlank(u5P, 'ta_gs_u05_p1_09', 'Unit 5 · Phonetics Ex 1 (9): Write Y or N to complete the word.', '__ O R T H', 'NORTH', { imageSlug: 'compass_north', imageCaption: 'Hướng Bắc trên la bàn' }),
  gsLetterBlank(u5P, 'ta_gs_u05_p1_10', 'Unit 5 · Phonetics Ex 1 (10): Write Y or N to complete the word.', '__ U M M Y', 'YUMMY', { imageSlug: 'yummy', imageCaption: 'Ngon tuyệt' }),

  // Phonetics Ex 2
  gsDragSort(u5P, 'ta_gs_u05_p2_01', 'Unit 5 · Phonetics Ex 2: Match each word with its sound (/j/ or /n/).', 'Kéo thả hoặc chọn từng từ vào đúng nhóm âm /j/ hoặc /n/.', [
    { id: 'j_sound', label: 'Âm /j/', words: ['yogurt', 'yo-yo', 'yacht'] },
    { id: 'n_sound', label: 'Âm /n/', words: ['knit', 'know', 'noon'] },
  ]),

  // Phonetics Ex 3
  gsMc(u5P, 'ta_gs_u05_p3_01', 'Unit 5 · Phonetics Ex 3 (1): Find the word which has a different sound in the part underlined.', [['a', '<u>y</u>ield'], ['b', '<u>y</u>ear'], ['c', '<u>y</u>o-<u>y</u>o'], ['d', '<u>n</u>umber']], 'd', 'number phát âm /n/, các từ còn lại phát âm /j/.'),
  gsMc(u5P, 'ta_gs_u05_p3_02', 'Unit 5 · Phonetics Ex 3 (2): Find the word which has a different sound in the part underlined.', [['a', '<u>n</u>ew'], ['b', '<u>n</u>oon'], ['c', '<u>kn</u>owledge'], ['d', '<u>y</u>our']], 'd', 'your phát âm /j/, các từ còn lại phát âm /n/.'),
  gsMc(u5P, 'ta_gs_u05_p3_03', 'Unit 5 · Phonetics Ex 3 (3): Find the word which has a different sound in the part underlined.', [['a', '<u>y</u>awn'], ['b', '<u>y</u>es'], ['c', '<u>y</u>ou'], ['d', '<u>n</u>ear']], 'd', 'near phát âm /n/, các từ còn lại phát âm /j/.'),
  gsMc(u5P, 'ta_gs_u05_p3_04', 'Unit 5 · Phonetics Ex 3 (4): Find the word which has a different sound in the part underlined.', [['a', '<u>n</u>ame'], ['b', '<u>n</u>ext'], ['c', '<u>n</u>ovel'], ['d', '<u>y</u>ucking']], 'd', 'yucking phát âm /j/, các từ còn lại phát âm /n/.'),
  gsMc(u5P, 'ta_gs_u05_p3_05', 'Unit 5 · Phonetics Ex 3 (5): Find the word which has a different sound in the part underlined.', [['a', '<u>y</u>eanling'], ['b', '<u>n</u>otice'], ['c', '<u>n</u>oodle'], ['d', '<u>n</u>arrow']], 'a', 'yeanling phát âm /j/, các từ còn lại phát âm /n/.'),

  // Vocab Ex 1
  gsLetterBlank(u5V, 'ta_gs_u05_v1_01', 'Unit 5 · Vocabulary Ex 1 (1): Look at the picture and complete the word.', 'V __ __ __ __ __ __ __ __ __', 'VOLLEYBALL', { imageSlug: 'volleyball', imageCaption: 'Bóng chuyền' }),
  gsLetterBlank(u5V, 'ta_gs_u05_v1_02', 'Unit 5 · Vocabulary Ex 1 (2): Look at the picture and complete the word.', 'T __ __ __ __ __', 'TENNIS', { imageSlug: 'tennis', imageCaption: 'Quần vợt' }),
  gsLetterBlank(u5V, 'ta_gs_u05_v1_03', 'Unit 5 · Vocabulary Ex 1 (3): Look at the picture and complete the word.', 'C __ __ __ __', 'CHESS', { imageSlug: 'chess', imageCaption: 'Cờ vua' }),
  gsLetterBlank(u5V, 'ta_gs_u05_v1_04', 'Unit 5 · Vocabulary Ex 1 (4): Look at the picture and complete the word.', 'P __ __ __ __', 'PIANO', { imageSlug: 'piano', imageCaption: 'Đàn dương cầm' }),
  gsLetterBlank(u5V, 'ta_gs_u05_v1_05', 'Unit 5 · Vocabulary Ex 1 (5): Look at the picture and complete the word.', 'G __ __ __ __ __', 'GUITAR', { imageSlug: 'guitar', imageCaption: 'Đàn ghi-ta' }),
  gsLetterBlank(u5V, 'ta_gs_u05_v1_06', 'Unit 5 · Vocabulary Ex 1 (6): Look at the picture and complete the word.', 'S __ __ __', 'SWIM', { imageSlug: 'swim', imageCaption: 'Bơi lội' }),

  // Vocab Ex 2
  gsFill(u5V, 'ta_gs_u05_v2_01', 'Unit 5 · Vocabulary Ex 2 (1–5): Reorder the letters to make the correct words.', [
    { label: '1. Y-F-L →', answer: 'FLY' },
    { label: '2. O-C-K-O →', answer: 'COOK' },
    { label: '3. R-D-W-A →', answer: 'DRAW' },
    { label: '4. Y-P-A-L →', answer: 'PLAY' },
    { label: '5. W-L-A-K →', answer: 'WALK' },
  ]),
  gsFill(u5V, 'ta_gs_u05_v2_02', 'Unit 5 · Vocabulary Ex 2 (6–10): Reorder the letters to make the correct words.', [
    { label: '6. K-T-I-E →', answer: 'KITE' },
    { label: '7. V-D-I-R-E →', answer: 'DRIVE' },
    { label: '8. A-D-C-N-E →', answer: 'DANCE' },
    { label: '9. W-G-S-I-N →', answer: 'SWING' },
    { label: '10. S-E-O-C-R-C →', answer: 'SOCCER' },
  ]),

  // Vocab Ex 3
  gsMc(u5V, 'ta_gs_u05_v3_01', 'Unit 5 · Vocabulary Ex 3 (1): Odd one out.', [['a', 'dance'], ['b', 'swim'], ['c', 'birthday'], ['d', 'drive']], 'c', 'birthday là danh từ; các từ còn lại là động từ chỉ hoạt động.'),
  gsMc(u5V, 'ta_gs_u05_v3_02', 'Unit 5 · Vocabulary Ex 3 (2): Odd one out.', [['a', 'violin'], ['b', 'guitar'], ['c', 'piano'], ['d', 'walk']], 'd', 'walk là động từ; các từ còn lại là nhạc cụ.'),
  gsMc(u5V, 'ta_gs_u05_v3_03', 'Unit 5 · Vocabulary Ex 3 (3): Odd one out.', [['a', 'teacher'], ['b', 'car'], ['c', 'ball'], ['d', 'book']], 'a', 'teacher chỉ người; các từ còn lại chỉ đồ vật.'),
  gsMc(u5V, 'ta_gs_u05_v3_04', 'Unit 5 · Vocabulary Ex 3 (4): Odd one out.', [['a', 'bad'], ['b', 'good'], ['c', 'great'], ['d', 'fantastic']], 'a', 'bad mang nghĩa tiêu cực; các từ còn lại mang nghĩa tích cực.'),
  gsMc(u5V, 'ta_gs_u05_v3_05', 'Unit 5 · Vocabulary Ex 3 (5): Odd one out.', [['a', 'Wednesday'], ['b', 'yesterday'], ['c', 'Monday'], ['d', 'Thursday']], 'b', 'yesterday là hôm qua; các từ còn lại là thứ trong tuần.'),

  // Grammar Ex 1 (can / can't)
  gsFill(u5G, 'ta_gs_u05_g1_01', 'Unit 5 · Grammar Ex 1 (1–5): Choose can or can’t.', [
    { label: '1. Can you ride a bike? - Yes, I (can / can’t).', answer: 'can' },
    { label: '2. Can you ride a horse? - No, I (can’t / can).', answer: "can't" },
    { label: '3. Ben can swim, but he (can / can’t) sing.', answer: "can't" },
    { label: '4. (Can / Can not) she cook? - Yes, she can.', answer: 'Can' },
    { label: '5. Can she draw? - No, she (can’t / can), but she can cook.', answer: "can't" },
  ]),
  gsFill(u5G, 'ta_gs_u05_g1_02', 'Unit 5 · Grammar Ex 1 (6–10): Choose can / can’t / cannot.', [
    { label: '6. Can she play football? - No, she can’t, but she (can / can’t) swim.', answer: 'can' },
    { label: '7. I (can / cannot) sing, but I can’t dance.', answer: 'can' },
    { label: '8. Lucy can run, but she (cannot / can not) ride a bike.', answer: 'cannot' },
    { label: '9. Can you draw? - Yes, I (can / cannot).', answer: 'can' },
    { label: '10. Can she skate? - No, she can’t, but she (can / cannot) ride a bike.', answer: 'can' },
  ]),

  // Grammar Ex 2 (MCQs)
  gsMc(u5G, 'ta_gs_u05_g2_01', 'Unit 5 · Grammar Ex 2 (1): What can ________ do, Phong? - I can dance.', [['a', 'it'], ['b', 'you'], ['c', 'he'], ['d', 'your']], 'b', 'Hỏi trực tiếp Phong nên dùng "you".'),
  gsMc(u5G, 'ta_gs_u05_g2_02', 'Unit 5 · Grammar Ex 2 (2): What can you do? - I can ________.', [['a', 'skipping'], ['b', 'skipped'], ['c', 'skip'], ['d', 'skips']], 'c', 'Sau "can" dùng động từ nguyên mẫu "skip".'),
  gsMc(u5G, 'ta_gs_u05_g2_03', 'Unit 5 · Grammar Ex 2 (3): Can he ________ the guitar? - No, he can’t.', [['a', 'play'], ['b', 'plays'], ['c', 'playing'], ['d', 'played']], 'a', 'Sau "Can he" dùng động từ nguyên mẫu "play".'),
  gsMc(u5G, 'ta_gs_u05_g2_04', 'Unit 5 · Grammar Ex 2 (4): ________ can you do? - I can skate.', [['a', 'How'], ['b', 'Where'], ['c', 'Which'], ['d', 'What']], 'd', 'Hỏi khả năng dùng "What can you do?".'),
  gsMc(u5G, 'ta_gs_u05_g2_05', 'Unit 5 · Grammar Ex 2 (5): Can you play the piano? - ________, I can.', [['a', 'None'], ['b', 'Ok'], ['c', 'Yes'], ['d', 'No']], 'c', 'Trả lời khẳng định: "Yes, I can."'),
  gsMc(u5G, 'ta_gs_u05_g2_06', 'Unit 5 · Grammar Ex 2 (6): What can she do? - She ________ cook.', [['a', 'caned'], ['b', 'can'], ['c', 'cans'], ['d', 'canes']], 'b', 'Động từ khuyết thiếu "can" không thêm s/es/ed.'),
  gsMc(u5G, 'ta_gs_u05_g2_07', 'Unit 5 · Grammar Ex 2 (7): Can you ________ volleyball? - No, I can’t, but I can play football.', [['a', 'playing'], ['b', 'plays'], ['c', 'play'], ['d', 'have played']], 'c', 'Sau "Can you" dùng động từ nguyên mẫu "play".'),
  gsMc(u5G, 'ta_gs_u05_g2_08', 'Unit 5 · Grammar Ex 2 (8): What can ________ do? - I can swim.', [['a', 'it'], ['b', 'she'], ['c', 'me'], ['d', 'you']], 'd', 'Câu trả lời là "I can swim" nên câu hỏi dùng "you".'),
  gsMc(u5G, 'ta_gs_u05_g2_09', 'Unit 5 · Grammar Ex 2 (9): Can you play table tennis? - Yes, I ________.', [['a', 'cannot'], ['b', 'can'], ['c', "can't"], ['d', 'no can']], 'b', 'Câu trả lời đồng ý: "Yes, I can."'),
  gsMc(u5G, 'ta_gs_u05_g2_10', 'Unit 5 · Grammar Ex 2 (10): Can ________ fly? - Yes, they can.', [['a', 'they'], ['b', 'he'], ['c', 'their'], ['d', 'them']], 'a', 'Câu trả lời dùng "they" nên câu hỏi dùng chủ ngữ "they".'),

  // Grammar Ex 3 (Word box)
  gsFill(u5G, 'ta_gs_u05_g3_01', 'Unit 5 · Grammar Ex 3 (1–10): Fill in each blank with a word from the box.', [
    { label: '1. ______ can you see?', answer: 'What' },
    { label: '2. I can see ______ dog.', answer: 'a' },
    { label: '3. Can ______ help me?', answer: 'you' },
    { label: '4. No, I ______.', answer: "can't" },
    { label: '5. ______ you play soccer?', answer: 'Can' },
  ], { contextPassage: "Word box: What | drive | she | you | uses | your | use | a | the | Can | can't | see" }),
  gsFill(u5G, 'ta_gs_u05_g3_02', 'Unit 5 · Grammar Ex 3 (6–10): Fill in each blank with a word from the box.', [
    { label: '6. He can’t ______ a computer.', answer: 'use' },
    { label: '7. She can walk ______ dog.', answer: 'the' },
    { label: '8. He can’t ______ a car.', answer: 'drive' },
    { label: '9. Can she swim? - Yes, ______ can.', answer: 'she' },
    { label: '10. I can’t ______ a tiger.', answer: 'see' },
  ], { contextPassage: "Word box: What | drive | she | you | uses | your | use | a | the | Can | can't | see" }),

  // Grammar Ex 4 (Look at the ✓/✗ COLORFUL PICTURES and answer!)
  gsFill(u5G, 'ta_gs_u05_g4_01', 'Unit 5 · Grammar Ex 4 (1): Look at the picture (✓) and answer: Can he ride a bike?', [{ label: 'Answer:', answer: 'Yes, he can.' }], { imageSlug: 'can_ride_bike_yes', imageCaption: 'Cậu bé đạp xe (✓)' }),
  gsFill(u5G, 'ta_gs_u05_g4_02', 'Unit 5 · Grammar Ex 4 (2): Look at the picture (✗) and answer: Can you swim?', [{ label: 'Answer:', answer: "No, I can't." }], { imageSlug: 'can_swim_no', imageCaption: 'Bơi lội (✗)' }),
  gsFill(u5G, 'ta_gs_u05_g4_03', 'Unit 5 · Grammar Ex 4 (3): Look at the picture (✓) and answer: Can you draw a picture?', [{ label: 'Answer:', answer: 'Yes, I can.' }], { imageSlug: 'can_draw_yes', imageCaption: 'Vẽ tranh (✓)' }),
  gsFill(u5G, 'ta_gs_u05_g4_04', 'Unit 5 · Grammar Ex 4 (4): Look at the picture (✗) and answer: Can she sing a song?', [{ label: 'Answer:', answer: "No, she can't." }], { imageSlug: 'can_sing_no', imageCaption: 'Hát (✗)' }),
  gsFill(u5G, 'ta_gs_u05_g4_05', 'Unit 5 · Grammar Ex 4 (5): Look at the picture (✓) and answer: Can he play the piano?', [{ label: 'Answer:', answer: 'Yes, he can.' }], { imageSlug: 'can_piano_yes', imageCaption: 'Chơi piano (✓)' }),
  gsFill(u5G, 'ta_gs_u05_g4_06', 'Unit 5 · Grammar Ex 4 (6): Look at the picture (✓) and answer: Can they play badminton?', [{ label: 'Answer:', answer: 'Yes, they can.' }], { imageSlug: 'can_badminton_yes', imageCaption: 'Chơi cầu lông (✓)' }),
  gsFill(u5G, 'ta_gs_u05_g4_07', 'Unit 5 · Grammar Ex 4 (7): Look at the picture (✓) and answer: Can they play chess?', [{ label: 'Answer:', answer: 'Yes, they can.' }], { imageSlug: 'can_chess_yes', imageCaption: 'Chơi cờ vua (✓)' }),
  gsFill(u5G, 'ta_gs_u05_g4_08', 'Unit 5 · Grammar Ex 4 (8): Look at the picture (✓) and answer: Can it run fast?', [{ label: 'Answer:', answer: 'Yes, it can.' }], { imageSlug: 'can_cheetah_yes', imageCaption: 'Báo chạy nhanh (✓)' }),
  gsFill(u5G, 'ta_gs_u05_g4_09', 'Unit 5 · Grammar Ex 4 (9): Look at the picture (✗) and answer: Can she play soccer?', [{ label: 'Answer:', answer: "No, she can't." }], { imageSlug: 'can_soccer_no', imageCaption: 'Đá bóng (✗)' }),
  gsFill(u5G, 'ta_gs_u05_g4_10', 'Unit 5 · Grammar Ex 4 (10): Look at the picture (✓) and answer: Can she cook?', [{ label: 'Answer:', answer: 'Yes, she can.' }], { imageSlug: 'can_cook_yes', imageCaption: 'Nấu ăn (✓)' }),

  // Reading Ex 1 (David cloze)
  ...[
    { n: 1, opts: [['a', 'year'], ['b', 'a year'], ['c', 'is'], ['d', 'years']] as [string, string][], ans: 'd', exp: 'nine years old (số nhiều).' },
    { n: 2, opts: [['a', 'swims'], ['b', 'swimming'], ['c', 'swim'], ['d', 'to swim']] as [string, string][], ans: 'c', exp: 'Sau "can" dùng động từ nguyên mẫu "swim".' },
    { n: 3, opts: [['a', 'play'], ['b', 'played'], ['c', 'plays'], ['d', 'playing']] as [string, string][], ans: 'a', exp: 'Sau "can\'t" dùng động từ nguyên mẫu "play".' },
    { n: 4, opts: [['a', 'England'], ['b', 'English'], ['c', 'Japan'], ['d', 'Viet Nam']] as [string, string][], ans: 'b', exp: 'speak + ngôn ngữ → speak English.' },
    { n: 5, opts: [['a', 'can'], ['b', 'is'], ['c', "isn't"], ['d', "can't"]] as [string, string][], ans: 'd', exp: 'Có từ nối đối lập "but" → She can ride a bike, but she can\'t swim.' },
  ].map((q) =>
    gsMc(
      u5R,
      `ta_gs_u05_r1_0${q.n}`,
      `Unit 5 · Reading Ex 1 (${q.n}): Read the passage about David and choose the correct answer for blank (${q.n}).`,
      q.opts,
      q.ans,
      q.exp,
      {
        imageSlug: 'football',
        imageCaption: 'David thích chơi các môn thể thao',
        contextPassage:
          'My name’s David. I’m nine (1) ______ old. I love sports. I can (2) ______, and I can play football. I can play basketball too because we are learning at school! But I can’t (3) ______ baseball. We don’t have baseball lessons at my school. Hmm. What else can I do? Well, I can’t speak German or French, but I can speak (4) ______, of course! That is my younger sister, Mary. She’s seven years old. She loves sports, too. She can play badminton, but she cannot play table tennis. She can ride a bike, but she (5) ______ swim. She can speak English and German.',
      },
    ),
  ),

  // Reading Ex 2 & Ex 3
  gsMatch(u5R, 'ta_gs_u05_r2_01', 'Unit 5 · Reading Ex 2: Match each blank (1)–(5) to complete the conversation between Emily and James.', [
    { leftText: 'Chỗ trống (1) — James', rightText: 'I am pretty good at sports. I can play basketball and baseball, and I can run pretty fast, but I cannot jump that high.' },
    { leftText: 'Chỗ trống (2) — James', rightText: 'What can you do?' },
    { leftText: 'Chỗ trống (3) — James', rightText: 'Can you play an instrument?' },
    { leftText: 'Chỗ trống (4) — James', rightText: 'I’m pretty good with cars. I can fix them if they need repairs.' },
    { leftText: 'Chỗ trống (5) — Emily', rightText: 'Oh, that’s great.' },
  ], {
    leftColumnTitle: 'Chỗ trống',
    rightColumnTitle: 'Câu hội thoại',
    contextPassage:
      'Emily: Are you good at sports?\nJames: (1) ___ (2) ___\nEmily: I can sing very well.\nJames: (3) ___\nEmily: No, I cannot play an instrument. Are you good with cars?\nJames: (4) ___\nEmily: (5) ___',
  }),
  gsTrueFalse(
    u5R,
    'ta_gs_u05_r3_01',
    'Unit 5 · Reading Ex 3: Read about Tommy’s trip to an art museum and decide True (T) or False (F).',
    'My name’s Tommy. Our class is going on a trip to an art museum for the first time. We can learn about art there. Before entering the building, the employees will remind us of the rules of the art museum. We can’t shout in the museum. We also can’t run or jump. We can sit, and we can walk around quietly. We can take photographs but be aware that occasionally a "no photography" symbol is on a label adjacent to a work of art. We can’t eat or drink inside the art museum, and we can’t touch the art. The slightest contact can damage the surface of a painting. Lastly, we can have fun and learn!',
    [
      ['His class is going on a trip to an art museum for the first time.', true, 'Đúng — Khớp câu đầu tiên trong bài.'],
      ['Visitors can’t shout in the museum.', true, 'Đúng — "We can’t shout in the museum."'],
      ['Visitors can run and jump in the museum.', false, 'Sai — "We also can’t run or jump."'],
      ['Visitors can’t eat or drink inside the art museum.', true, 'Đúng — "We can’t eat or drink inside the art museum."'],
      ['Visitors can touch the art because slight contact can’t damage the surface of a painting.', false, 'Sai — Không được chạm vào tác phẩm nghệ thuật vì có thể làm hỏng bề mặt tranh.'],
    ],
    { imageSlug: 'art_museum', imageCaption: 'Chuyến tham quan bảo tàng nghệ thuật' },
  ),

  // Writing Ex 1 & Ex 3
  gsFill(u5W, 'ta_gs_u05_w1_01', 'Unit 5 · Writing Ex 1 (2–6): Make positive (✓) or negative (✗) sentences with can / can’t.', [
    { label: '2. he / (✗) use a computer →', answer: "He can't use a computer.", accepted: ['He cannot use a computer.'] },
    { label: '3. they / (✗) dance →', answer: "They can't dance.", accepted: ['They cannot dance.'] },
    { label: '4. she / (✓) draw →', answer: 'She can draw.' },
    { label: '5. I / (✓) play badminton →', answer: 'I can play badminton.' },
    { label: '6. Mary / (✗) swim →', answer: "Mary can't swim.", accepted: ['Mary cannot swim.'] },
  ]),
  gsFill(u5W, 'ta_gs_u05_w1_02', 'Unit 5 · Writing Ex 1 (7–10): Make positive (✓) or negative (✗) sentences with can / can’t.', [
    { label: '7. we / (✗) ride a horse →', answer: "We can't ride a horse.", accepted: ['We cannot ride a horse.'] },
    { label: '8. she / (✓) roller-skate →', answer: 'She can roller-skate.' },
    { label: '9. he / (✗) ride a bike →', answer: "He can't ride a bike.", accepted: ['He cannot ride a bike.'] },
    { label: '10. they / (✓) play the piano →', answer: 'They can play the piano.' },
  ]),
  gsOrder(u5W, 'ta_gs_u05_w3_01', 'Unit 5 · Writing Ex 3 (1): Reorder the words/phrases to make a complete sentence.', ['draw.', 'She', 'can'], 'She can draw.'),
  gsOrder(u5W, 'ta_gs_u05_w3_02', 'Unit 5 · Writing Ex 3 (2): Reorder the words/phrases to make a complete sentence.', ['horse?', 'a', 'Can', 'ride', 'you', '-', "can't.", 'No,', 'I'], "Can you ride a horse? - No, I can't."),
  gsOrder(u5W, 'ta_gs_u05_w3_03', 'Unit 5 · Writing Ex 3 (3): Reorder the words/phrases to make a complete sentence.', ['the', 'you', 'guitar?', 'Can', 'play', '-', 'No,', "can't.", 'I'], "Can you play the guitar? - No, I can't."),
  gsOrder(u5W, 'ta_gs_u05_w3_04', 'Unit 5 · Writing Ex 3 (4): Reorder the words/phrases to make a complete sentence.', ['can', 'He', 'swim.'], 'He can swim.'),
  gsOrder(u5W, 'ta_gs_u05_w3_05', 'Unit 5 · Writing Ex 3 (5): Reorder the words/phrases to make a complete sentence.', ['you', 'draw?', 'Can', '-', 'can.', 'Yes,', 'I'], 'Can you draw? - Yes, I can.'),
  gsOrder(u5W, 'ta_gs_u05_w3_06', 'Unit 5 · Writing Ex 3 (6): Reorder the words/phrases to make a complete sentence.', ['play', 'Can', 'football?', 'she', '-', 'she', 'can', 'No,', 'she', 'swim.', "can't,", 'but'], "Can she play football? - No, she can't, but she can swim."),
  gsOrder(u5W, 'ta_gs_u05_w3_07', 'Unit 5 · Writing Ex 3 (7): Reorder the words/phrases to make a complete sentence.', ['dance.', 'can', 'She'], 'She can dance.'),
  gsOrder(u5W, 'ta_gs_u05_w3_08', 'Unit 5 · Writing Ex 3 (8): Reorder the words/phrases to make a complete sentence.', ['Can', 'roller-skate?', 'she', '-', 'she', 'No,', 'but', 'can', 'she', 'ride a bike.', "can't,"], "Can she roller-skate? - No, she can't, but she can ride a bike."),
  gsOrder(u5W, 'ta_gs_u05_w3_09', 'Unit 5 · Writing Ex 3 (9): Reorder the words/phrases to make a complete sentence.', ['He', 'cook.', 'can'], 'He can cook.'),
  gsOrder(u5W, 'ta_gs_u05_w3_10', 'Unit 5 · Writing Ex 3 (10): Reorder the words/phrases to make a complete sentence.', ['ride a bike,', 'He', 'ride a horse.', 'he', 'can', 'but', "can't"], "He can't ride a bike, but he can ride a horse.", { acceptedSentences: ["He can ride a bike, but he can't ride a horse."] }),
];

// =============================================================================
// REVIEW 1 (UNITS 1–5)
// =============================================================================
const r1A = scope('ta_gs_r1', 'ta_gs_r1_part1', 'ta_gs_exam_r1');
const r1B = scope('ta_gs_r1', 'ta_gs_r1_part2', 'ta_gs_exam_r1');

const REVIEW1_QUESTIONS: Question[] = [
  // Ex 1: Write country under each landmark picture (8 colorful landmark illustrations!)
  gsFill(r1A, 'ta_gs_r1_e1_01', 'Review 1 · Exercise 1 (1): Look at the colorful landmark picture and write the country name. (America / Australia / England / Japan / Malaysia / Viet Nam / China / France)', [{ label: 'Country:', answer: 'America' }], { imageSlug: 'landmark_america', imageCaption: 'Tượng Nữ thần Tự do' }),
  gsFill(r1A, 'ta_gs_r1_e1_02', 'Review 1 · Exercise 1 (2): Look at the landmark picture and write the country name.', [{ label: 'Country:', answer: 'Malaysia' }], { imageSlug: 'landmark_malaysia', imageCaption: 'Tháp đôi Petronas' }),
  gsFill(r1A, 'ta_gs_r1_e1_03', 'Review 1 · Exercise 1 (3): Look at the landmark picture and write the country name.', [{ label: 'Country:', answer: 'China' }], { imageSlug: 'landmark_china', imageCaption: 'Vạn Lý Trường Thành' }),
  gsFill(r1A, 'ta_gs_r1_e1_04', 'Review 1 · Exercise 1 (4): Look at the landmark picture and write the country name.', [{ label: 'Country:', answer: 'Australia' }], { imageSlug: 'landmark_australia', imageCaption: 'Nhà hát Opera Sydney' }),
  gsFill(r1A, 'ta_gs_r1_e1_05', 'Review 1 · Exercise 1 (5): Look at the landmark picture and write the country name.', [{ label: 'Country:', answer: 'France' }], { imageSlug: 'landmark_france', imageCaption: 'Tháp Eiffel' }),
  gsFill(r1A, 'ta_gs_r1_e1_06', 'Review 1 · Exercise 1 (6): Look at the landmark picture and write the country name.', [{ label: 'Country:', answer: 'England' }], { imageSlug: 'landmark_england', imageCaption: 'Tháp đồng hồ Big Ben' }),
  gsFill(r1A, 'ta_gs_r1_e1_07', 'Review 1 · Exercise 1 (7): Look at the landmark picture and write the country name.', [{ label: 'Country:', answer: 'Viet Nam', accepted: ['Vietnam'] }], { imageSlug: 'landmark_vietnam', imageCaption: 'Chùa Một Cột — Hà Nội' }),
  gsFill(r1A, 'ta_gs_r1_e1_08', 'Review 1 · Exercise 1 (8): Look at the landmark picture and write the country name.', [{ label: 'Country:', answer: 'Japan' }], { imageSlug: 'landmark_japan', imageCaption: 'Núi Phú Sĩ và hoa anh đào' }),

  // Ex 2: When / What / Where with colorful pictures!
  gsMc(r1A, 'ta_gs_r1_e2_01', 'Review 1 · Exercise 2 (1): ________ is he? - He is at the cinema.', [['a', 'When'], ['b', 'What'], ['c', 'Where']], 'c', 'Hỏi nơi chốn dùng "Where".', { imageSlug: 'cinema', imageCaption: 'Rạp chiếu phim' }),
  gsMc(r1A, 'ta_gs_r1_e2_02', 'Review 1 · Exercise 2 (2): ________ is that? - It is a present.', [['a', 'When'], ['b', 'What'], ['c', 'Where']], 'b', 'Hỏi đồ vật dùng "What".', { imageSlug: 'gift', imageCaption: 'Hộp quà' }),
  gsMc(r1A, 'ta_gs_r1_e2_03', 'Review 1 · Exercise 2 (3): ________ is the exam? - It is next week.', [['a', 'When'], ['b', 'What'], ['c', 'Where']], 'a', 'Hỏi thời gian dùng "When".', { imageSlug: 'study', imageCaption: 'Kì thi tuần sau' }),
  gsMc(r1A, 'ta_gs_r1_e2_04', 'Review 1 · Exercise 2 (4): ________ is this? - This is a mouse.', [['a', 'When'], ['b', 'What'], ['c', 'Where']], 'b', 'Hỏi con vật dùng "What".', { imageSlug: 'mouse', imageCaption: 'Chú chuột nhỏ' }),
  gsMc(r1A, 'ta_gs_r1_e2_05', 'Review 1 · Exercise 2 (5): ________ time is it? - It’s twelve fifteen.', [['a', 'When'], ['b', 'What'], ['c', 'Where']], 'b', 'Hỏi giờ dùng "What time is it?".', { imageSlug: 'time_clock', imageCaption: 'Đồng hồ 12:15' }),
  gsMc(r1A, 'ta_gs_r1_e2_06', 'Review 1 · Exercise 2 (6): ________ is the boy? - He’s at the water park.', [['a', 'When'], ['b', 'What'], ['c', 'Where']], 'c', 'Hỏi địa điểm dùng "Where".', { imageSlug: 'swim', imageCaption: 'Công viên nước' }),
  gsMc(r1A, 'ta_gs_r1_e2_07', 'Review 1 · Exercise 2 (7): ________ do you live? - I live in Hanoi.', [['a', 'When'], ['b', 'What'], ['c', 'Where']], 'c', 'Hỏi nơi sinh sống dùng "Where".', { imageSlug: 'landmark_vietnam', imageCaption: 'Hà Nội' }),
  gsMc(r1A, 'ta_gs_r1_e2_08', 'Review 1 · Exercise 2 (8): ________ is her birthday? - It’s in December.', [['a', 'When'], ['b', 'What'], ['c', 'Where']], 'a', 'Hỏi thời điểm sinh nhật dùng "When".', { imageSlug: 'birthday', imageCaption: 'Sinh nhật tháng 12' }),
  gsMc(r1A, 'ta_gs_r1_e2_09', 'Review 1 · Exercise 2 (9): ________ is the date today? - It’s October 8th.', [['a', 'When'], ['b', 'What'], ['c', 'Where']], 'b', 'Hỏi ngày hôm nay dùng "What is the date today?".', { imageSlug: 'cal_today', imageCaption: 'Tờ lịch tháng 10' }),
  gsMc(r1A, 'ta_gs_r1_e2_10', 'Review 1 · Exercise 2 (10): ________ is Halloween? - It’s on the 31st of October.', [['a', 'When'], ['b', 'What'], ['c', 'Where']], 'a', 'Hỏi thời gian lễ hội dùng "When".', { imageSlug: 'halloween', imageCaption: 'Giỏ bí ngô Halloween' }),

  // Ex 3: Match colorful pictures with hobby phrases!
  gsMatch(r1A, 'ta_gs_r1_e3_01', 'Review 1 · Exercise 3 (1–5): Match the colorful pictures with the correct phrases.', [
    { leftText: 'Picture 1', leftImageSlug: 'go_climbing', rightText: 'go climbing' },
    { leftText: 'Picture 2', leftImageSlug: 'collect_stamps', rightText: 'collect stamps' },
    { leftText: 'Picture 3', leftImageSlug: 'ride_bike', rightText: 'ride a bike' },
    { leftText: 'Picture 4', leftImageSlug: 'go_shopping', rightText: 'go shopping' },
    { leftText: 'Picture 5', leftImageSlug: 'make_origami', rightText: 'make origami' },
  ], { leftColumnTitle: 'Hình ảnh hoạt động', rightColumnTitle: 'Cụm từ tiếng Anh' }),
  gsMatch(r1A, 'ta_gs_r1_e3_02', 'Review 1 · Exercise 3 (6–10): Match the colorful pictures with the correct phrases.', [
    { leftText: 'Picture 6', leftImageSlug: 'go_skiing', rightText: 'go skiing' },
    { leftText: 'Picture 7', leftImageSlug: 'collect_coins', rightText: 'collect coins' },
    { leftText: 'Picture 8', leftImageSlug: 'fly_kite', rightText: 'fly a kite' },
    { leftText: 'Picture 9', leftImageSlug: 'take_photos', rightText: 'take photographs' },
    { leftText: 'Picture 10', leftImageSlug: 'music', rightText: 'listen to music' },
  ], { leftColumnTitle: 'Hình ảnh hoạt động', rightColumnTitle: 'Cụm từ tiếng Anh' }),

  // Ex 4: Word bank
  gsFill(r1B, 'ta_gs_r1_e4_01', 'Review 1 · Exercise 4 (1–5): Fill in each blank with a word from the box.', [
    { label: '1. What ________ are you in?', answer: 'class' },
    { label: '2. Maira goes to sleep ________ 9 p.m.', answer: 'at' },
    { label: '3. My birthday is ________ October.', answer: 'in' },
    { label: '4. She lives in ________.', answer: 'London' },
    { label: '5. Meet Simon at ________ end of the road.', answer: 'the' },
  ], { contextPassage: "Word box: night | at | the | on | London | class | I'm | Where | in | Her" }),
  gsFill(r1B, 'ta_gs_r1_e4_02', 'Review 1 · Exercise 4 (6–10): Fill in each blank with a word from the box.', [
    { label: '6. Do you work ________ Mondays?', answer: 'on' },
    { label: '7. ________ is your school?', answer: 'Where' },
    { label: '8. ________ in class 4A1.', answer: "I'm" },
    { label: '9. The stars shine at ________.', answer: 'night' },
    { label: '10. ________ birthday is on 20th November.', answer: 'Her' },
  ], { contextPassage: "Word box: night | at | the | on | London | class | I'm | Where | in | Her" }),

  // Ex 5: Circle correct answers
  gsMc(r1B, 'ta_gs_r1_e5_01', 'Review 1 · Exercise 5 (1): Where is he from?', [['a', "She's from Thailand."], ['b', "He's from Malaysia."], ['c', 'He are from Japan.']], 'b', 'Chủ ngữ "he" → "He\'s from Malaysia.".'),
  gsMc(r1B, 'ta_gs_r1_e5_02', 'Review 1 · Exercise 5 (2): What do you do on Mondays?', [['a', 'I listens to music.'], ['b', 'She does housework.'], ['c', 'I study at school.']], 'c', 'Hỏi "you" → trả lời "I study at school.".'),
  gsMc(r1B, 'ta_gs_r1_e5_03', 'Review 1 · Exercise 5 (3): What time is it?', [['a', 'It ten fifteen.'], ['b', 'They are ten o’clock.'], ['c', "It's ten forty-five."]], 'c', 'Trả lời giờ đúng cấu trúc: "It\'s ten forty-five.".'),
  gsMc(r1B, 'ta_gs_r1_e5_04', 'Review 1 · Exercise 5 (4): What do you want to eat?', [['a', 'I want some waters.'], ['b', 'I want a juice.'], ['c', 'I want some grapes.']], 'c', 'eat là ăn → grapes (nho).'),
  gsMc(r1B, 'ta_gs_r1_e5_05', 'Review 1 · Exercise 5 (5): Can he cook?', [['a', 'Yes, he can.'], ['b', "Yes, he can't."], ['c', 'Yes, I can.']], 'a', 'Hỏi "Can he...?" → "Yes, he can.".'),
  gsMc(r1B, 'ta_gs_r1_e5_06', 'Review 1 · Exercise 5 (6): What day is it today?', [['a', "It's February."], ['b', "It's Three."], ['c', "It's Saturday."]], 'c', 'Hỏi thứ dùng "It\'s Saturday.".'),
  gsMc(r1B, 'ta_gs_r1_e5_07', 'Review 1 · Exercise 5 (7): What time do you go to school?', [['a', 'I gos to school at seven fifteen.'], ['b', 'I goes to school at seven forty-five.'], ['c', 'I go to school at half past seven.']], 'c', 'Chủ ngữ "I" đi với "go".'),
  gsMc(r1B, 'ta_gs_r1_e5_08', 'Review 1 · Exercise 5 (8): How old is she?', [['a', 'She is January.'], ['b', 'She is ten.'], ['c', 'She is tenth.']], 'b', 'Trả lời tuổi dùng số đếm: "She is ten.".'),

  // Ex 6: Match questions & answers
  gsMatch(r1B, 'ta_gs_r1_e6_01', 'Review 1 · Exercise 6 (1–5): Match the questions with the suitable answers.', [
    { leftText: '1. What day is it today?', rightText: "It's Monday." },
    { leftText: '2. What do you do on Thursdays?', rightText: 'I study at school.' },
    { leftText: '3. What are you doing?', rightText: "I'm making a hat for my birthday party." },
    { leftText: "4. When's your birthday?", rightText: "It's in March." },
    { leftText: '5. What do you want to eat, Nam?', rightText: 'I want some jam.' },
  ], { leftColumnTitle: 'Questions', rightColumnTitle: 'Answers' }),
  gsMatch(r1B, 'ta_gs_r1_e6_02', 'Review 1 · Exercise 6 (6–10): Match the questions with the suitable answers.', [
    { leftText: '6. What do you want to drink?', rightText: 'I want some juice.' },
    { leftText: '7. Can you ride a bike?', rightText: 'Yes, I can.' },
    { leftText: '8. Can she roller-skate?', rightText: "No, she can't, but she can ride a bike." },
    { leftText: '9. What does she do on Sundays?', rightText: 'She listens to music.' },
    { leftText: '10. Can he draw?', rightText: 'Yes, he can.' },
  ], { leftColumnTitle: 'Questions', rightColumnTitle: 'Answers' }),

  // Ex 7: Picture cloze stories!
  gsFill(r1B, 'ta_gs_r1_e7_01', 'Review 1 · Exercise 7 (Task 1): Look at the 4 colorful pictures and fill in the blanks to complete Mary’s birthday story.', [
    { label: '(1) Country flag picture:', answer: 'America' },
    { label: '(2) Birthday picture:', answer: 'cake' },
    { label: '(3) Snack picture:', answer: 'chips' },
    { label: '(4) Drink picture:', answer: 'milk' },
  ], {
    imageSlug: 'review1_task1_collage',
    imageCaption: '4 hình minh họa cho các chỗ trống (1)–(4)',
    contextPassage:
      'Hi. My name is Mary and I am from (1) ______. Today is the sixth of March. It is my birthday. I am having a great time. I have a big birthday (2) ______ from my parents. Lots of friends come to my party. We eat some (3) ______ and drink some (4) ______. They give me many beautiful presents.',
  }),
  gsFill(r1B, 'ta_gs_r1_e7_02', 'Review 1 · Exercise 7 (Task 2): Look at the 4 colorful pictures and fill in the blanks to complete Rosie’s story.', [
    { label: '(1) Action picture 1:', answer: 'roller-skate', accepted: ['roller skate'] },
    { label: '(2) Action picture 2:', answer: 'play the guitar' },
    { label: '(3) Action picture 3:', answer: 'play the piano' },
    { label: '(4) Action picture 4:', answer: 'ride a bike' },
  ], {
    imageSlug: 'review1_task2_collage',
    imageCaption: '4 hình minh họa cho các chỗ trống (1)–(4)',
    contextPassage:
      'Hi, I’m Rosie. This is my sister, Sue. We all can (1) ______ but we can’t skateboard. My parents can (2) ______ and my sister can (3) ______. My sister can (4) ______ but I can’t. She often takes me to the park near my house by bike.',
  }),
];

export const GS_BLOCK1_QUESTIONS: Question[] = [
  ...STARTER_QUESTIONS,
  ...UNIT1_QUESTIONS,
  ...UNIT2_QUESTIONS,
  ...UNIT3_QUESTIONS,
  ...UNIT4_QUESTIONS,
  ...UNIT5_QUESTIONS,
  ...REVIEW1_QUESTIONS,
];
