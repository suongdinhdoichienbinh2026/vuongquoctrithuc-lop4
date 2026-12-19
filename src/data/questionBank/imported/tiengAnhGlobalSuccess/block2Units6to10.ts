import {
  gsDragSort,
  gsFill,
  gsLetterBlank,
  gsMatch,
  gsMc,
  gsOrder,
  GsQuestionList,
  GsScope,
  gsTrueFalse,
} from './helpers';

// ============================================================================
// UNIT 6: OUR SCHOOL FACILITIES
// ============================================================================
const U6_PH: GsScope = { topicId: 'ta_gs_u06', lessonId: 'ta_gs_u06_phonetics', examIds: ['ta_gs_exam_u06'] };
const U6_VC: GsScope = { topicId: 'ta_gs_u06', lessonId: 'ta_gs_u06_vocab', examIds: ['ta_gs_exam_u06'] };
const U6_GR: GsScope = { topicId: 'ta_gs_u06', lessonId: 'ta_gs_u06_grammar', examIds: ['ta_gs_exam_u06'] };
const U6_RD: GsScope = { topicId: 'ta_gs_u06', lessonId: 'ta_gs_u06_reading', examIds: ['ta_gs_exam_u06'] };
const U6_WR: GsScope = { topicId: 'ta_gs_u06', lessonId: 'ta_gs_u06_writing', examIds: ['ta_gs_exam_u06'] };

const UNIT6_QUESTIONS: GsQuestionList = [
  // Phonetics Ex 1: Write Z or E
  gsLetterBlank(U6_PH, 'ta_gs_u06_ph1_1', 'Unit 6 — Phonetics Ex 1 (1/10): Write Z or E to complete the word.', '__ E R O', 'ZERO', { imageSlug: 'u06_zero', imageCaption: 'Số 0' }),
  gsLetterBlank(U6_PH, 'ta_gs_u06_ph1_2', 'Unit 6 — Phonetics Ex 1 (2/10): Write Z or E to complete the word.', 'L O V __', 'LOVE', { imageSlug: 'u06_love', imageCaption: 'Tình yêu thương' }),
  gsLetterBlank(U6_PH, 'ta_gs_u06_ph1_3', 'Unit 6 — Phonetics Ex 1 (3/10): Write Z or E to complete the word.', 'R O S __', 'ROSE', { imageSlug: 'u06_rose', imageCaption: 'Bông hoa hồng' }),
  gsLetterBlank(U6_PH, 'ta_gs_u06_ph1_4', 'Unit 6 — Phonetics Ex 1 (4/10): Write Z or E to complete the word.', 'F R O __ E N', 'FROZEN', { imageSlug: 'u06_frozen', imageCaption: 'Đóng băng, lạnh cóng' }),
  gsLetterBlank(U6_PH, 'ta_gs_u06_ph1_5', 'Unit 6 — Phonetics Ex 1 (5/10): Write Z or E to complete the word.', 'W I S H __ S', 'WISHES', { imageSlug: 'u06_wishes', imageCaption: 'Những điều ước' }),
  gsLetterBlank(U6_PH, 'ta_gs_u06_ph1_6', 'Unit 6 — Phonetics Ex 1 (6/10): Write Z or E to complete the word.', 'L A __ Y', 'LAZY', { imageSlug: 'u06_lazy', imageCaption: 'Lười biếng' }),
  gsLetterBlank(U6_PH, 'ta_gs_u06_ph1_7', 'Unit 6 — Phonetics Ex 1 (7/10): Write Z or E to complete the word.', 'C L O S __', 'CLOSE', { imageSlug: 'u06_close', imageCaption: 'Đóng cửa' }),
  gsLetterBlank(U6_PH, 'ta_gs_u06_ph1_8', 'Unit 6 — Phonetics Ex 1 (8/10): Write Z or E to complete the word.', 'S I __ E', 'SIZE', { imageSlug: 'u06_size', imageCaption: 'Kích cỡ giấy A0–A4' }),
  gsLetterBlank(U6_PH, 'ta_gs_u06_ph1_9', 'Unit 6 — Phonetics Ex 1 (9/10): Write Z or E to complete the word.', 'C R A __ Y', 'CRAZY', { imageSlug: 'u06_crazy', imageCaption: 'Ngộ nghĩnh, vui nhộn' }),
  gsLetterBlank(U6_PH, 'ta_gs_u06_ph1_10', 'Unit 6 — Phonetics Ex 1 (10/10): Write Z or E to complete the word.', '__ X A M', 'EXAM', { imageSlug: 'u06_exam', imageCaption: 'Kỳ thi, bài kiểm tra' }),

  // Phonetics Ex 2: Sound sorting /z/ vs /ɪz/
  gsDragSort(
    U6_PH,
    'ta_gs_u06_ph2',
    'Unit 6 — Phonetics Ex 2: Match each word with its sound (/z/ or /ɪz/).',
    'Kéo thả từng từ vào nhóm phát âm /z/ hoặc /ɪz/ tương ứng.',
    [
      { id: 'z_z', label: 'Âm /z/', words: ['calls', 'easy', 'rise'] },
      { id: 'z_iz', label: 'Âm /ɪz/', words: ['wishes', 'garages', 'changes'] },
    ],
  ),

  // Phonetics Ex 3: Different sound
  gsMc(U6_PH, 'ta_gs_u06_ph3_1', 'Unit 6 — Phonetics Ex 3 (1/5): Find the word which has a different sound in the part underlined.', [['a', '<u>z</u>oo'], ['b', '<u>z</u>ipper'], ['c', 'ea<u>s</u>y'], ['d', 'match<u>es</u>']], 'd', '"matches" phát âm đuôi /ɪz/, các từ còn lại phát âm /z/.'),
  gsMc(U6_PH, 'ta_gs_u06_ph3_2', 'Unit 6 — Phonetics Ex 3 (2/5): Find the word which has a different sound in the part underlined.', [['a', 'wish<u>es</u>'], ['b', 'garag<u>es</u>'], ['c', 'chang<u>es</u>'], ['d', 'call<u>s</u>']], 'd', '"calls" phát âm đuôi /z/, các từ còn lại phát âm /ɪz/.'),
  gsMc(U6_PH, 'ta_gs_u06_ph3_3', 'Unit 6 — Phonetics Ex 3 (3/5): Find the word which has a different sound in the part underlined.', [['a', 'qui<u>z</u>'], ['b', '<u>z</u>oo'], ['c', 'la<u>z</u>y'], ['d', '<u>z</u>ip']], 'a', 'Theo đáp án sách bài tập: chọn A (quiz — âm /z/ ở cuối từ).'),
  gsMc(U6_PH, 'ta_gs_u06_ph3_4', 'Unit 6 — Phonetics Ex 3 (4/5): Find the word which has a different sound in the part underlined.', [['a', 'bus<u>es</u>'], ['b', 'plac<u>es</u>'], ['c', 'choos<u>es</u>'], ['d', 'leav<u>es</u>']], 'd', '"leaves" phát âm đuôi /z/, các từ còn lại phát âm /ɪz/.'),
  gsMc(U6_PH, 'ta_gs_u06_ph3_5', 'Unit 6 — Phonetics Ex 3 (5/5): Find the word which has a different sound in the part underlined.', [['a', 'dog<u>s</u>'], ['b', 'lov<u>es</u>'], ['c', 'pag<u>es</u>'], ['d', 'com<u>es</u>']], 'c', '"pages" phát âm đuôi /ɪz/, các từ còn lại phát âm /z/.'),

  // Vocab Ex 1: Pictures
  gsLetterBlank(U6_VC, 'ta_gs_u06_vc1_1', 'Unit 6 — Vocabulary Ex 1 (1/6): Look at the picture and complete the word.', 'S __ __ __ __ __', 'STREET', { imageSlug: 'u06_street', imageCaption: 'Con phố' }),
  gsLetterBlank(U6_VC, 'ta_gs_u06_vc1_2', 'Unit 6 — Vocabulary Ex 1 (2/6): Look at the picture and complete the word.', 'B __ __ __ __ __ __ __', 'BUILDING', { imageSlug: 'u06_building', imageCaption: 'Tòa nhà' }),
  gsLetterBlank(U6_VC, 'ta_gs_u06_vc1_3', 'Unit 6 — Vocabulary Ex 1 (3/6): Look at the picture and complete the word.', 'V __ __ __ __ __ __', 'VILLAGE', { imageSlug: 'u06_village', imageCaption: 'Ngôi làng' }),
  gsLetterBlank(U6_VC, 'ta_gs_u06_vc1_4', 'Unit 6 — Vocabulary Ex 1 (4/6): Look at the picture and complete the word.', 'M __ __ __ __ __ __ __', 'MOUNTAIN', { imageSlug: 'u06_mountain', imageCaption: 'Ngọn núi' }),
  gsLetterBlank(U6_VC, 'ta_gs_u06_vc1_5', 'Unit 6 — Vocabulary Ex 1 (5/6): Look at the picture and complete the word.', 'S __ __ __ __ __', 'STREAM', { imageSlug: 'u06_stream', imageCaption: 'Con suối' }),
  gsLetterBlank(U6_VC, 'ta_gs_u06_vc1_6', 'Unit 6 — Vocabulary Ex 1 (6/6): Look at the picture and complete the word.', 'R __ __ __', 'ROAD', { imageSlug: 'u06_road', imageCaption: 'Con đường' }),

  // Vocab Ex 2: Reorder letters
  gsFill(
    U6_VC,
    'ta_gs_u06_vc2',
    'Unit 6 — Vocabulary Ex 2: Reorder the letters to make the correct words.',
    [
      { label: '1. O-O-S-L-H-C →', answer: 'SCHOOL' },
      { label: '2. O-D-R-A →', answer: 'ROAD' },
      { label: '3. T-D-I-T-S-R-I-C →', answer: 'DISTRICT' },
      { label: '4. F-C-L-I-I-A-Y-T →', answer: 'FACILITY' },
      { label: '5. T-W-O-N →', answer: 'TOWN' },
      { label: '6. A-G-R-N-E-D →', answer: 'GARDEN' },
      { label: '7. R-E-T-E →', answer: 'TREE' },
      { label: '8. F-O-E-W-L-R →', answer: 'FLOWER' },
      { label: '9. U-S-Y-T-D →', answer: 'STUDY' },
      { label: '10. C-A-L-S-S →', answer: 'CLASS' },
    ],
  ),

  // Vocab Ex 3: Odd one out
  gsMc(U6_VC, 'ta_gs_u06_vc3_1', 'Unit 6 — Vocabulary Ex 3 (1/5): Odd one out.', [['a', 'city'], ['b', 'street'], ['c', 'district'], ['d', 'eat']], 'd', '"eat" là động từ; các từ còn lại là danh từ chỉ địa điểm.'),
  gsMc(U6_VC, 'ta_gs_u06_vc3_2', 'Unit 6 — Vocabulary Ex 3 (2/5): Odd one out.', [['a', 'school'], ['b', 'strong'], ['c', 'hospital'], ['d', 'restaurant']], 'b', '"strong" là tính từ; các từ còn lại là địa điểm.'),
  gsMc(U6_VC, 'ta_gs_u06_vc3_3', 'Unit 6 — Vocabulary Ex 3 (3/5): Odd one out.', [['a', 'bike'], ['b', 'car'], ['c', 'computer'], ['d', 'motorbike']], 'c', '"computer" là thiết bị điện tử; các từ còn lại là phương tiện giao thông.'),
  gsMc(U6_VC, 'ta_gs_u06_vc3_4', 'Unit 6 — Vocabulary Ex 3 (4/5): Odd one out.', [['a', 'friend'], ['b', 'uncle'], ['c', 'sister'], ['d', 'address']], 'd', '"address" là địa chỉ; các từ còn lại chỉ người.'),
  gsMc(U6_VC, 'ta_gs_u06_vc3_5', 'Unit 6 — Vocabulary Ex 3 (5/5): Odd one out.', [['a', 'England'], ['b', 'Japan'], ['c', 'Australian'], ['d', 'Viet Nam']], 'c', '"Australian" là quốc tịch; các từ còn lại là tên đất nước.'),

  // Grammar Ex 1: Circle the correct answers (There is / There are)
  gsMc(U6_GR, 'ta_gs_u06_gr1_1', 'Unit 6 — Grammar Ex 1 (1/10): There are two ___ on the wall.', [['a', 'picture'], ['b', 'pictures']], 'b', 'Sau "two" dùng danh từ số nhiều "pictures".'),
  gsMc(U6_GR, 'ta_gs_u06_gr1_2', 'Unit 6 — Grammar Ex 1 (2/10): There is ___ black shelf.', [['a', 'a'], ['b', 'an']], 'a', '"black" bắt đầu bằng phụ âm nên dùng "a".'),
  gsMc(U6_GR, 'ta_gs_u06_gr1_3', 'Unit 6 — Grammar Ex 1 (3/10): There ___ ten balls under the bed.', [['a', 'is'], ['b', 'are']], 'b', '"ten balls" là số nhiều nên dùng "are".'),
  gsMc(U6_GR, 'ta_gs_u06_gr1_4', 'Unit 6 — Grammar Ex 1 (4/10): There ___ a pink ball.', [['a', 'is'], ['b', 'are']], 'a', '"a pink ball" là số ít nên dùng "is".'),
  gsMc(U6_GR, 'ta_gs_u06_gr1_5', 'Unit 6 — Grammar Ex 1 (5/10): There are two ___.', [['a', 'wardrobe'], ['b', 'wardrobes']], 'b', 'Sau "two" dùng danh từ số nhiều "wardrobes".'),
  gsMc(U6_GR, 'ta_gs_u06_gr1_6', 'Unit 6 — Grammar Ex 1 (6/10): There is a ___ on the table.', [['a', 'clock'], ['b', 'clocks']], 'a', 'Sau "a" dùng danh từ số ít "clock".'),
  gsMc(U6_GR, 'ta_gs_u06_gr1_7', 'Unit 6 — Grammar Ex 1 (7/10): ___ are two boxes in the kitchen.', [['a', 'This'], ['b', 'There']], 'b', 'Cấu trúc "There are + danh từ số nhiều" (Có...).'),
  gsMc(U6_GR, 'ta_gs_u06_gr1_8', 'Unit 6 — Grammar Ex 1 (8/10): There are three ___ in my house.', [['a', 'bed'], ['b', 'beds']], 'b', 'Sau "three" dùng số nhiều "beds".'),
  gsMc(U6_GR, 'ta_gs_u06_gr1_9', 'Unit 6 — Grammar Ex 1 (9/10): ___ is a mirror.', [['a', 'There'], ['b', 'These']], 'a', 'Cấu trúc "There is + a + danh từ số ít".'),
  gsMc(U6_GR, 'ta_gs_u06_gr1_10', 'Unit 6 — Grammar Ex 1 (10/10): There ___ a door.', [['a', 'is'], ['b', 'are']], 'a', '"a door" là số ít nên dùng "is".'),

  // Grammar Ex 2: MCQs
  gsMc(U6_GR, 'ta_gs_u06_gr2_1', 'Unit 6 — Grammar Ex 2 (1/10): Where’s ___ school? - It’s in Nguyen Trai Street in Ha Noi.', [['a', 'you'], ['b', 'your'], ['c', 'yours'], ['d', 'it']], 'b', 'Trước danh từ "school" dùng tính từ sở hữu "your".'),
  gsMc(U6_GR, 'ta_gs_u06_gr2_2', 'Unit 6 — Grammar Ex 2 (2/10): ___ class is he in? - He’s in class 4A.', [['a', 'How'], ['b', 'Where'], ['c', 'What'], ['d', 'When']], 'c', 'Hỏi lớp nào: "What class is he in?".'),
  gsMc(U6_GR, 'ta_gs_u06_gr2_3', 'Unit 6 — Grammar Ex 2 (3/10): Where’s your school? – It ___ in Oxford Street.', [['a', 'has'], ['b', 'is'], ['c', 'are'], ['d', 'am']], 'b', 'Chủ ngữ "It" đi với động từ "is".'),
  gsMc(U6_GR, 'ta_gs_u06_gr2_4', 'Unit 6 — Grammar Ex 2 (4/10): What class is ___ in? - He’s in class 3C.', [['a', 'he'], ['b', 'she'], ['c', 'his'], ['d', 'him']], 'a', 'Câu trả lời là "He’s..." nên câu hỏi dùng chủ ngữ "he".'),
  gsMc(U6_GR, 'ta_gs_u06_gr2_5', 'Unit 6 — Grammar Ex 2 (5/10): Where’s your ___? - It’s in Hoa Binh Road in Long An.', [['a', 'schools'], ['b', 'scool'], ['c', 'school'], ['d', 'schooles']], 'c', 'Sau "Where’s your" dùng danh từ số ít viết đúng chính tả "school".'),
  gsMc(U6_GR, 'ta_gs_u06_gr2_6', 'Unit 6 — Grammar Ex 2 (6/10): What class are you ___? - I’m in class 4F.', [['a', 'at'], ['b', 'of'], ['c', 'on'], ['d', 'in']], 'd', 'Cụm "be in class ..." (học lớp nào).'),
  gsMc(U6_GR, 'ta_gs_u06_gr2_7', 'Unit 6 — Grammar Ex 2 (7/10): What do you ___ on your birthday?', [['a', 'doing'], ['b', 'done'], ['c', 'did'], ['d', 'do']], 'd', 'Sau trợ động từ "do" dùng động từ nguyên mẫu "do".'),
  gsMc(U6_GR, 'ta_gs_u06_gr2_8', 'Unit 6 — Grammar Ex 2 (8/10): What class are you in? - ___ in class 2D.', [['a', 'I’m'], ['b', 'My'], ['c', 'Her’s'], ['d', 'She’s']], 'a', 'Hỏi "you" trả lời "I’m".'),
  gsMc(U6_GR, 'ta_gs_u06_gr2_9', 'Unit 6 — Grammar Ex 2 (9/10): Where’s your school? - It’s ___ Nguyen Du Street, Hoan Kiem District, Ha Noi.', [['a', 'behind'], ['b', 'in'], ['c', 'under'], ['d', 'by']], 'b', 'Trước tên phố dùng giới từ "in" (in Nguyen Du Street).'),
  gsMc(U6_GR, 'ta_gs_u06_gr2_10', 'Unit 6 — Grammar Ex 2 (10/10): I cannot ___ the piano.', [['a', 'plays'], ['b', 'playing'], ['c', 'play'], ['d', 'played']], 'c', 'Sau "cannot" dùng động từ nguyên mẫu "play".'),

  // Grammar Ex 3: Circle correct answers
  gsMc(U6_GR, 'ta_gs_u06_gr3_1', 'Unit 6 — Grammar Ex 3 (1/10): Where ___ your school, Lucy? - It’s in the city.', [['a', 'are'], ['b', 'is']], 'b', '"your school" là số ít nên dùng "is".'),
  gsMc(U6_GR, 'ta_gs_u06_gr3_2', 'Unit 6 — Grammar Ex 3 (2/10): Where’s your school? - It’s ___ the village.', [['a', 'in'], ['b', 'at']], 'a', 'Cụm "in the village".'),
  gsMc(U6_GR, 'ta_gs_u06_gr3_3', 'Unit 6 — Grammar Ex 3 (3/10): There ___ a big playground.', [['a', 'is'], ['b', 'are']], 'a', '"a big playground" là số ít nên dùng "is".'),
  gsMc(U6_GR, 'ta_gs_u06_gr3_4', 'Unit 6 — Grammar Ex 3 (4/10): My school is ___ the village.', [['a', 'on'], ['b', 'in']], 'b', 'Cụm "in the village".'),
  gsMc(U6_GR, 'ta_gs_u06_gr3_5', 'Unit 6 — Grammar Ex 3 (5/10): My school ___ in the mountains.', [['a', 'is'], ['b', 'are']], 'a', '"My school" là số ít nên dùng "is".'),
  gsMc(U6_GR, 'ta_gs_u06_gr3_6', 'Unit 6 — Grammar Ex 3 (6/10): How ___ computer rooms are there at your school? - There are two.', [['a', 'much'], ['b', 'many']], 'b', '"computer rooms" đếm được số nhiều nên dùng "How many".'),
  gsMc(U6_GR, 'ta_gs_u06_gr3_7', 'Unit 6 — Grammar Ex 3 (7/10): How many playgrounds ___ at your school? - There is one.', [['a', 'are there'], ['b', 'there are']], 'a', 'Câu hỏi đảo ngữ: "How many ... are there...?".'),
  gsMc(U6_GR, 'ta_gs_u06_gr3_8', 'Unit 6 — Grammar Ex 3 (8/10): ___ your school, Hung? - It’s in the mountains.', [['a', 'What’s'], ['b', 'Where’s']], 'b', 'Hỏi vị trí dùng "Where’s".'),
  gsMc(U6_GR, 'ta_gs_u06_gr3_9', 'Unit 6 — Grammar Ex 3 (9/10): Our school is near two ___.', [['a', 'towns'], ['b', 'town']], 'a', 'Sau "two" dùng số nhiều "towns".'),
  gsMc(U6_GR, 'ta_gs_u06_gr3_10', 'Unit 6 — Grammar Ex 3 (10/10): There ___ two mountains not far from my school.', [['a', 'are'], ['b', 'is']], 'a', '"two mountains" là số nhiều nên dùng "are".'),

  // Grammar Ex 4: Find and correct the mistake
  gsFill(
    U6_GR,
    'ta_gs_u06_gr4',
    'Unit 6 — Grammar Ex 4: Find and correct the mistake in each sentence (gõ "từ sai -> từ đúng" hoặc chỉ gõ từ đúng).',
    [
      { label: '1. How many buildings is there at your school?', answer: 'is -> are', accepted: ['are', 'is → are'] },
      { label: '2. The garden have many trees and flowers.', answer: 'have -> has', accepted: ['has', 'have → has'] },
      { label: '3. Our school is near two town.', answer: 'town -> towns', accepted: ['towns', 'town → towns'] },
      { label: '4. How much computer rooms are there at your school?', answer: 'much -> many', accepted: ['many', 'much → many'] },
      { label: '5. When’s your school? - It’s in the town.', answer: "When's -> Where's", accepted: ["Where's", "When's → Where's", 'Where is'] },
      { label: '6. How many building are there at your school? - There are three.', answer: 'building -> buildings', accepted: ['buildings', 'building → buildings'] },
      { label: '7. There is two mountains not far from my school.', answer: 'is -> are', accepted: ['are', 'is → are'] },
      { label: '8. These is a big playground.', answer: 'These -> There', accepted: ['There', 'These → There'] },
      { label: '9. Where’s your school, Lucy? - It’s at the city.', answer: 'at -> in', accepted: ['in', 'at → in'] },
      { label: '10. My school are in the mountains.', answer: 'are -> is', accepted: ['is', 'are → is'] },
    ],
  ),

  // Reading Ex 1: Cloze MCQ (Hannah's school)
  ...[
    ['1', [['a', 'come'], ['b', 'comes'], ['c', 'came'], ['d', 'coming']], 'a', 'I come from Spain.'],
    ['2', [['a', 'schools'], ['b', 'shops'], ['c', 'houses'], ['d', 'school']], 'd', 'a private school (số ít).'],
    ['3', [['a', 'wears'], ['b', 'wear'], ['c', 'buys'], ['d', 'sings']], 'b', 'Sau "must" dùng động từ nguyên mẫu "wear a uniform".'],
    ['4', [['a', 'teachers'], ['b', 'student'], ['c', 'teacher'], ['d', 'pupil']], 'a', 'Động từ là "are" nên chủ ngữ là số nhiều "The teachers".'],
    ['5', [['a', 'keep'], ['b', 'kepes'], ['c', 'keeps'], ['d', 'kept']], 'c', '"my mother" là ngôi thứ 3 số ít nên dùng "keeps".'],
  ].map(([num, opts, ans, exp]) =>
    gsMc(
      U6_RD,
      `ta_gs_u06_rd1_${num}`,
      `Unit 6 — Reading Ex 1 (${num}/5): Choose the correct answer for blank (${num}).`,
      opts as [string, string][],
      ans as string,
      exp as string,
      {
        difficulty: 'van_dung',
        imageSlug: 'u06_school_building',
        contextPassage:
          'Hello, I’m Hannah. I (1) ___ from Spain, but recently I moved to London and started studying in a private (2) ___ there.\nFirst, I couldn’t find the school. It is located in an isolated place, so it was very difficult to get there. Then, the school rules were different from my former school. I must (3) ___ a uniform and I mustn’t run in the school building. I mustn’t eat or drink in class, I mustn’t chew gum and I mustn’t cheat in exams, either.\nI like my new school. The (4) ___ are kind and attentive. The school building is in excellent conditions. I made some new friends in my classroom. Look at my new school. That is my classroom. It is big. And that is the computer room. It is new but small. Look at the library. It is large and new. And look at the gym. It is big but old.\nAfter school, I get the same orders at home. In the morning, my mother (5) ___ telling me: “Get up, don’t be late, and make your bed”.',
      },
    ),
  ),

  // Reading Ex 2: Dialogue matching
  gsMatch(
    U6_RD,
    'ta_gs_u06_rd2',
    'Unit 6 — Reading Ex 2: Fill in the blanks with the suitable sentence to complete the conversation.',
    [
      { leftText: 'Chỗ trống (1) — Alice', rightText: 'She has just gone to school. She is a bit nervous as it is her first day at school.' },
      { leftText: 'Chỗ trống (2) — Emily', rightText: 'Where is her school?' },
      { leftText: 'Chỗ trống (3) — Emily', rightText: 'Is it Ha Dong primary school?' },
      { leftText: 'Chỗ trống (4) — Alice', rightText: 'Yes, it is. She is in class 1B.' },
      { leftText: 'Chỗ trống (5) — Emily', rightText: 'He is in class 1A. He studies at Ha Dong primary school, too.' },
    ],
    {
      contextPassage:
        'Emily: Hey, Alice. Where is your daughter, Mimi?\nAlice: (1) ___\nEmily: Yes, I understand. A lot of children find the classroom situation a bit overwhelming at first. But, she’ll be full of smiles when you see her in the afternoon. (2) ___\nAlice: Thank you. It’s at 97 Le Loi street.\nEmily: (3) ___ What class is she in?\nAlice: (4) ___\nEmily: What time can you come and collect her?\nAlice: I can collect her at 5 p.m. What class is your son in?\nEmily: (5) ___\nAlice: Oh, then, see you at 5 p.m., at school.',
      leftColumnTitle: 'Vị trí chỗ trống',
      rightColumnTitle: 'Câu hoàn chỉnh',
    },
  ),

  // Reading Ex 3: Read passage (Long) and answer questions
  gsFill(
    U6_RD,
    'ta_gs_u06_rd3',
    'Unit 6 — Reading Ex 3: Read the passage and answer the questions.',
    [
      { label: '1. Where is Long’s school?', answer: "It's at 35 Ba Trieu street.", accepted: ['It is at 35 Ba Trieu street.', 'At 35 Ba Trieu street.'] },
      { label: '2. Is his school full of colorful flowers and green plants?', answer: 'Yes, it is.' },
      { label: '3. What class is Long in?', answer: 'He is in class 3D.', accepted: ["He's in class 3D.", 'Class 3D'] },
      { label: '4. What class is Linh in?', answer: 'She is in class 3A.', accepted: ["She's in class 3A.", 'Class 3A'] },
      { label: '5. What does Long do during break time?', answer: 'He plays and has lunch with his friends.' },
    ],
    {
      imageSlug: 'u06_school_building',
      contextPassage:
        'Hello, my name is Long. I am nine years old. Currently, I study at Le Loi primary school. It is full of colorful flowers and green plants. It’s at 35 Ba Trieu street. It is a two-storey building with thirty classrooms. Our teachers teach us to obey our parents, respect elders, and be good citizens. I have many friends at school in different classes. I am in class 3D, Linh is in class 3A, Giang is in class 3E, and Ngọc is in class 3B. I play and have lunch with them during break time. My school is the best in the whole city because we all live in school like a family. We help and support one another in hard times.',
    },
  ),

  // Writing Ex 1: Task 1 & Task 2
  gsFill(
    U6_WR,
    'ta_gs_u06_wr1_t1',
    'Unit 6 — Writing Ex 1 (Task 1): Write questions and answers using the information given. (Model: your / city → Where’s your school? - It’s in the city.)',
    [
      { label: '2. his / mountains', answer: "Where's his school? - It's in the mountains.", accepted: ['Where is his school? - It is in the mountains.'] },
      { label: '3. her / village', answer: "Where's her school? - It's in the village.", accepted: ['Where is her school? - It is in the village.'] },
      { label: '4. their / town', answer: "Where's their school? - It's in the town.", accepted: ['Where is their school? - It is in the town.'] },
      { label: '5. your / village', answer: "Where's your school? - It's in the village.", accepted: ['Where is your school? - It is in the village.'] },
    ],
  ),
  gsFill(
    U6_WR,
    'ta_gs_u06_wr1_t2',
    'Unit 6 — Writing Ex 1 (Task 2): Write questions and answers using the information given. (Model: your / three / building → How many buildings are there at your school? - There are three.)',
    [
      { label: '7. his / one / playground', answer: 'How many playgrounds are there at his school? - There is one.' },
      { label: '8. her / two / computer room', answer: 'How many computer rooms are there at her school? - There are two.' },
      { label: '9. your / one / garden', answer: 'How many gardens are there at your school? - There is one.' },
      { label: '10. their / three / building', answer: 'How many buildings are there at their school? - There are three.' },
    ],
  ),

  // Writing Ex 2: Table info (Me, Mimi, Tony)
  gsFill(
    U6_WR,
    'ta_gs_u06_wr2',
    'Unit 6 — Writing Ex 2: Write answers based on the table (I: 7, Tran Phu — 55 Nguyen Du street, 2A4 | Mimi: 9, An Duong Vuong — Thai Thinh street, 4E | Tony: 6, Nguyen Hue — 34 Le Van Luong street, 1A7).',
    [
      { label: '1a. About me — How old are you?', answer: "I'm 7 years old.", accepted: ['I am 7 years old.', "I'm seven years old."] },
      { label: '1b. About me — What’s the name of your school?', answer: 'Tran Phu.', accepted: ["It's Tran Phu.", 'Tran Phu Primary School.'] },
      { label: '1c. About me — Where is your school?', answer: "It's at 55 Nguyen Du street.", accepted: ['It is at 55 Nguyen Du street.'] },
      { label: '1d. About me — What class are you in?', answer: "I'm in class 2A4.", accepted: ['I am in class 2A4.'] },
      { label: '2a. About Mimi — How old is she?', answer: "She's 9 years old.", accepted: ['She is 9 years old.'] },
      { label: '2b. About Mimi — Where is her school?', answer: "It's on Thai Thinh street.", accepted: ["It's in Thai Thinh street.", 'It is on Thai Thinh street.'] },
      { label: '2c. About Mimi — What class is she in?', answer: "She's in class 4E.", accepted: ['She is in class 4E.'] },
      { label: '3a. About Tony — How old is he?', answer: "He's 6 years old.", accepted: ['He is 6 years old.'] },
      { label: '3b. About Tony — Where is his school?', answer: "It's at 34 Le Van Luong street.", accepted: ['It is at 34 Le Van Luong street.'] },
      { label: '3c. About Tony — What class is he in?', answer: "He's in class 1A7.", accepted: ['He is in class 1A7.'] },
    ],
  ),

  // Writing Ex 3: Reorder sentences
  gsOrder(U6_WR, 'ta_gs_u06_wr3_1', 'Unit 6 — Writing Ex 3 (1/10): Reorder the words/phrases to make a complete sentence.', ['big', 'a', 'There', 'playground.', 'is'], 'There is a big playground.'),
  gsOrder(U6_WR, 'ta_gs_u06_wr3_2', 'Unit 6 — Writing Ex 3 (2/10): Reorder the words/phrases to make a complete sentence.', ['There', 'a garden', 'are', 'three', 'at our school.', 'buildings and'], 'There are three buildings and a garden at our school.'),
  gsOrder(U6_WR, 'ta_gs_u06_wr3_3', 'Unit 6 — Writing Ex 3 (3/10): Reorder the words/phrases to make a complete sentence.', ['school?', 'your', "Where's", '-', 'the', "It's", 'village.', 'in'], "Where's your school? - It's in the village."),
  gsOrder(U6_WR, 'ta_gs_u06_wr3_4', 'Unit 6 — Writing Ex 3 (4/10): Reorder the words/phrases to make a complete sentence.', ['How', 'your school?', 'many', 'computer', 'are there', 'at', 'rooms', '-', 'two.', 'There', 'are'], 'How many computer rooms are there at your school? - There are two.'),
  gsOrder(U6_WR, 'ta_gs_u06_wr3_5', 'Unit 6 — Writing Ex 3 (5/10): Reorder the words/phrases to make a complete sentence.', ['near', 'There', 'my school.', 'are', 'villages', 'three'], 'There are three villages near my school.'),
  gsOrder(U6_WR, 'ta_gs_u06_wr3_6', 'Unit 6 — Writing Ex 3 (6/10): Reorder the words/phrases to make a complete sentence.', ['is', 'My', 'the village.', 'school', 'in'], 'My school is in the village.'),
  gsOrder(U6_WR, 'ta_gs_u06_wr3_7', 'Unit 6 — Writing Ex 3 (7/10): Reorder the words/phrases to make a complete sentence.', ['trees and flowers.', 'The', 'has', 'garden', 'many'], 'The garden has many trees and flowers.'),
  gsOrder(U6_WR, 'ta_gs_u06_wr3_8', 'Unit 6 — Writing Ex 3 (8/10): Reorder the words/phrases to make a complete sentence.', ["Where's", 'school?', 'your', '-', 'the', 'in', 'town.', "It's"], "Where's your school? - It's in the town."),
  gsOrder(U6_WR, 'ta_gs_u06_wr3_9', 'Unit 6 — Writing Ex 3 (9/10): Reorder the words/phrases to make a complete sentence.', ['There', 'my school.', 'are', 'not far from', 'mountains', 'two'], 'There are two mountains not far from my school.'),
  gsOrder(U6_WR, 'ta_gs_u06_wr3_10', 'Unit 6 — Writing Ex 3 (10/10): Reorder the words/phrases to make a complete sentence.', ['buildings', 'How', 'there', 'many', 'your school?', 'are', 'at', '-', 'are', 'three.', 'There'], 'How many buildings are there at your school? - There are three.'),
];

// ============================================================================
// UNIT 7: OUR TIMETABLES
// ============================================================================
const U7_PH: GsScope = { topicId: 'ta_gs_u07', lessonId: 'ta_gs_u07_phonetics', examIds: ['ta_gs_exam_u07'] };
const U7_VC: GsScope = { topicId: 'ta_gs_u07', lessonId: 'ta_gs_u07_vocab', examIds: ['ta_gs_exam_u07'] };
const U7_GR: GsScope = { topicId: 'ta_gs_u07', lessonId: 'ta_gs_u07_grammar', examIds: ['ta_gs_exam_u07'] };
const U7_RD: GsScope = { topicId: 'ta_gs_u07', lessonId: 'ta_gs_u07_reading', examIds: ['ta_gs_exam_u07'] };
const U7_WR: GsScope = { topicId: 'ta_gs_u07', lessonId: 'ta_gs_u07_writing', examIds: ['ta_gs_exam_u07'] };

const UNIT7_QUESTIONS: GsQuestionList = [
  // Phonetics Ex 1: Write S or Z
  gsLetterBlank(U7_PH, 'ta_gs_u07_ph1_1', 'Unit 7 — Phonetics Ex 1 (1/10): Write S or Z to complete the word.', 'A M A __ I N G', 'AMAZING', { imageSlug: 'u07_amazing', imageCaption: 'Tuyệt vời!' }),
  gsLetterBlank(U7_PH, 'ta_gs_u07_ph1_2', 'Unit 7 — Phonetics Ex 1 (2/10): Write S or Z to complete the word.', '__ T O R Y', 'STORY', { imageSlug: 'u07_story', imageCaption: 'Kể chuyện' }),
  gsLetterBlank(U7_PH, 'ta_gs_u07_ph1_3', 'Unit 7 — Phonetics Ex 1 (3/10): Write S or Z to complete the word.', '__ A Y', 'SAY', { imageSlug: 'u07_say', imageCaption: 'Nói chuyện / chào hỏi' }),
  gsLetterBlank(U7_PH, 'ta_gs_u07_ph1_4', 'Unit 7 — Phonetics Ex 1 (4/10): Write S or Z to complete the word.', '__ E B R A', 'ZEBRA', { imageSlug: 'u07_zebra', imageCaption: 'Con ngựa vằn' }),
  gsLetterBlank(U7_PH, 'ta_gs_u07_ph1_5', 'Unit 7 — Phonetics Ex 1 (5/10): Write S or Z to complete the word.', '__ O M E', 'SOME', { imageSlug: 'u07_some', imageCaption: 'Một vài ly đồ uống' }),
  gsLetterBlank(U7_PH, 'ta_gs_u07_ph1_6', 'Unit 7 — Phonetics Ex 1 (6/10): Write S or Z to complete the word.', '__ O O', 'ZOO', { imageSlug: 'u07_zoo', imageCaption: 'Sở thú' }),
  gsLetterBlank(U7_PH, 'ta_gs_u07_ph1_7', 'Unit 7 — Phonetics Ex 1 (7/10): Write S or Z to complete the word.', '__ U M B A', 'ZUMBA', { imageSlug: 'u07_zumba', imageCaption: 'Điệu nhảy thể dục nhịp điệu' }),
  gsLetterBlank(U7_PH, 'ta_gs_u07_ph1_8', 'Unit 7 — Phonetics Ex 1 (8/10): Write S or Z to complete the word.', 'H O U __ E', 'HOUSE', { imageSlug: 'u07_house', imageCaption: 'Ngôi nhà' }),
  gsLetterBlank(U7_PH, 'ta_gs_u07_ph1_9', 'Unit 7 — Phonetics Ex 1 (9/10): Write S or Z to complete the word.', 'D E __ K', 'DESK', { imageSlug: 'u07_desk', imageCaption: 'Cái bàn học' }),
  gsLetterBlank(U7_PH, 'ta_gs_u07_ph1_10', 'Unit 7 — Phonetics Ex 1 (10/10): Write S or Z to complete the word.', '__ C I S S O R S', 'SCISSORS', { imageSlug: 'u07_scissors', imageCaption: 'Cái kéo' }),

  // Phonetics Ex 2: /z/ vs /s/
  gsDragSort(
    U7_PH,
    'ta_gs_u07_ph2',
    'Unit 7 — Phonetics Ex 2: Match each word with its sound (/z/ or /s/).',
    'Kéo thả từng từ vào nhóm phát âm /z/ hoặc /s/.',
    [
      { id: 'z_z', label: 'Âm /z/', words: ['raise', 'ozone', 'lose'] },
      { id: 'z_s', label: 'Âm /s/', words: ['sue', 'race', 'rice'] },
    ],
  ),

  // Phonetics Ex 3: Different sound
  gsMc(U7_PH, 'ta_gs_u07_ph3_1', 'Unit 7 — Phonetics Ex 3 (1/5): Find the word which has a different sound in the part underlined.', [['a', '<u>s</u>ee'], ['b', '<u>s</u>ound'], ['c', '<u>s</u>pring'], ['d', '<u>z</u>umba']], 'd', '"zumba" phát âm /z/, các từ còn lại phát âm /s/.'),
  gsMc(U7_PH, 'ta_gs_u07_ph3_2', 'Unit 7 — Phonetics Ex 3 (2/5): Find the word which has a different sound in the part underlined.', [['a', '<u>c</u>ity'], ['b', '<u>c</u>ircle'], ['c', 'pen<u>c</u>il'], ['d', '<u>c</u>ut']], 'd', '"cut" phát âm /k/, các từ còn lại phát âm /s/.'),
  gsMc(U7_PH, 'ta_gs_u07_ph3_3', 'Unit 7 — Phonetics Ex 3 (3/5): Find the word which has a different sound in the part underlined.', [['a', 'sea<u>s</u>on'], ['b', 'ea<u>s</u>y'], ['c', 'noi<u>s</u>y'], ['d', '<u>s</u>imple']], 'd', '"simple" phát âm /s/, các từ còn lại phát âm /z/.'),
  gsMc(U7_PH, 'ta_gs_u07_ph3_4', 'Unit 7 — Phonetics Ex 3 (4/5): Find the word which has a different sound in the part underlined.', [['a', '<u>s</u>ing'], ['b', '<u>s</u>ome'], ['c', '<u>s</u>un'], ['d', '<u>z</u>ebra']], 'd', '"zebra" phát âm /z/, các từ còn lại phát âm /s/.'),
  gsMc(U7_PH, 'ta_gs_u07_ph3_5', 'Unit 7 — Phonetics Ex 3 (5/5): Find the word which has a different sound in the part underlined.', [['a', 'fro<u>z</u>en'], ['b', 'cra<u>z</u>y'], ['c', '<u>z</u>oo'], ['d', '<u>s</u>ay']], 'd', '"say" phát âm /s/, các từ còn lại phát âm /z/.'),

  // Vocab Ex 1: Pictures
  gsLetterBlank(U7_VC, 'ta_gs_u07_vc1_1', 'Unit 7 — Vocabulary Ex 1 (1/6): Look at the picture and complete the word.', 'T __ __ __ __ __ __ __ __', 'TIMETABLE', { imageSlug: 'u07_timetable', imageCaption: 'Thời khóa biểu' }),
  gsLetterBlank(U7_VC, 'ta_gs_u07_vc1_2', 'Unit 7 — Vocabulary Ex 1 (2/6): Look at the picture and complete the word.', 'M __ __ __ __', 'MATHS', { imageSlug: 'u07_maths', imageCaption: 'Môn Toán' }),
  gsLetterBlank(U7_VC, 'ta_gs_u07_vc1_3', 'Unit 7 — Vocabulary Ex 1 (3/6): Look at the picture and complete the word.', 'E __ __ __ __ __ __', 'ENGLISH', { imageSlug: 'u07_english', imageCaption: 'Môn Tiếng Anh' }),
  gsLetterBlank(U7_VC, 'ta_gs_u07_vc1_4', 'Unit 7 — Vocabulary Ex 1 (4/6): Look at the picture and complete the word.', 'A __ __', 'ART', { imageSlug: 'u07_art', imageCaption: 'Môn Mĩ thuật' }),
  gsLetterBlank(U7_VC, 'ta_gs_u07_vc1_5', 'Unit 7 — Vocabulary Ex 1 (5/6): Look at the picture and complete the word.', 'M __ __ __ __', 'MUSIC', { imageSlug: 'u07_music', imageCaption: 'Môn Âm nhạc' }),
  gsLetterBlank(U7_VC, 'ta_gs_u07_vc1_6', 'Unit 7 — Vocabulary Ex 1 (6/6): Look at the picture and complete the word.', 'S __ __ __ __ __', 'SCHOOL', { imageSlug: 'u06_school_building', imageCaption: 'Trường học' }),

  // Vocab Ex 2: Reorder letters
  gsFill(
    U7_VC,
    'ta_gs_u07_vc2',
    'Unit 7 — Vocabulary Ex 2: Reorder the letters to make the correct words.',
    [
      { label: '1. M-T-H-S-A →', answer: 'MATHS' },
      { label: '2. E-N-S-H-G-I-L →', answer: 'ENGLISH' },
      { label: '3. U-M-I-C-S →', answer: 'MUSIC' },
      { label: '4. R-A-T →', answer: 'ART' },
      { label: '5. I-M-E-T →', answer: 'TIME' },
      { label: '6. O-G →', answer: 'GO' },
      { label: '7. C-S-I-N-E-E-C →', answer: 'SCIENCE' },
      { label: '8. C-S-O-L-O-H →', answer: 'SCHOOL' },
      { label: '9. U-J-C-E-T-S-B →', answer: 'SUBJECT' },
      { label: '10. T-B-E-L-A →', answer: 'TABLE' },
    ],
  ),

  // Vocab Ex 3: Odd one out
  gsMc(U7_VC, 'ta_gs_u07_vc3_1', 'Unit 7 — Vocabulary Ex 3 (1/5): Odd one out.', [['a', 'when'], ['b', 'History'], ['c', 'what'], ['d', 'where']], 'b', '"History" là tên môn học; các từ còn lại là từ để hỏi.'),
  gsMc(U7_VC, 'ta_gs_u07_vc3_2', 'Unit 7 — Vocabulary Ex 3 (2/5): Odd one out.', [['a', 'Music'], ['b', 'Science'], ['c', 'subject'], ['d', 'Biology']], 'c', '"subject" là danh từ chung (môn học); các từ còn lại là tên môn học cụ thể.'),
  gsMc(U7_VC, 'ta_gs_u07_vc3_3', 'Unit 7 — Vocabulary Ex 3 (3/5): Odd one out.', [['a', 'house'], ['b', 'garden'], ['c', 'yard'], ['d', 'collect']], 'd', '"collect" là động từ; các từ còn lại là danh từ chỉ nhà/sân vườn.'),
  gsMc(U7_VC, 'ta_gs_u07_vc3_4', 'Unit 7 — Vocabulary Ex 3 (4/5): Odd one out.', [['a', 'Literature'], ['b', 'Maths'], ['c', 'book'], ['d', 'History']], 'c', '"book" là đồ vật; các từ còn lại là tên môn học.'),
  gsMc(U7_VC, 'ta_gs_u07_vc3_5', 'Unit 7 — Vocabulary Ex 3 (5/5): Odd one out.', [['a', 'old'], ['b', 'new'], ['c', 'modern'], ['d', 'dog']], 'd', '"dog" là danh từ chỉ động vật; các từ còn lại là tính từ.'),

  // Grammar Ex 1: Correct form of have/has
  gsFill(
    U7_GR,
    'ta_gs_u07_gr1',
    'Unit 7 — Grammar Ex 1: Provide the correct form of the words in brackets (have / has / don’t have / doesn’t have / Do...have / Does...have).',
    [
      { label: '1. Pat (have) ___ a little sister.', answer: 'has' },
      { label: '2. The boys (have) ___ two balloons.', answer: 'have' },
      { label: '3. ___ she (have) ___ a pretty painting? (điền 2 từ cách nhau bằng " ... ")', answer: 'Does ... have', accepted: ['Does - have', 'Does, have', 'Does have'] },
      { label: '4. My town (have) ___ four primary schools.', answer: 'has' },
      { label: '5. Those horses (not have) ___ long brown tails.', answer: "don't have", accepted: ['do not have'] },
      { label: '6. ___ he (have) ___ Maths on Mondays? (điền 2 từ cách nhau bằng " ... ")', answer: 'Does ... have', accepted: ['Does - have', 'Does, have', 'Does have'] },
      { label: '7. The kitten (not have) ___ two brown noses.', answer: "doesn't have", accepted: ['does not have'] },
      { label: '8. Her garden (have) ___ many flowers.', answer: 'has' },
      { label: '9. My younger sister (have) ___ two bikes.', answer: 'has' },
      { label: '10. ___ you (have) ___ a pen? (điền 2 từ cách nhau bằng " ... ")', answer: 'Do ... have', accepted: ['Do - have', 'Do, have', 'Do have'] },
    ],
  ),

  // Grammar Ex 2: MCQs
  gsMc(U7_GR, 'ta_gs_u07_gr2_1', 'Unit 7 — Grammar Ex 2 (1/10): ___ subjects do you have today? - I have Maths.', [['a', 'Which'], ['b', 'When'], ['c', 'That'], ['d', 'What']], 'd', 'Hỏi hôm nay có môn học nào: "What subjects do you have today?".'),
  gsMc(U7_GR, 'ta_gs_u07_gr2_2', 'Unit 7 — Grammar Ex 2 (2/10): When do you have Science, Fred? - I ___ it on Thursdays.', [['a', "haven't"], ['b', 'had'], ['c', 'have'], ['d', 'has']], 'c', 'Chủ ngữ "I" chia ở hiện tại đơn là "have".'),
  gsMc(U7_GR, 'ta_gs_u07_gr2_3', 'Unit 7 — Grammar Ex 2 (3/10): What subjects do you ___ today? - I have Science.', [['a', 'had'], ['b', 'have'], ['c', 'has'], ['d', 'have had']], 'b', 'Sau trợ động từ "do" dùng động từ nguyên mẫu "have".'),
  gsMc(U7_GR, 'ta_gs_u07_gr2_4', 'Unit 7 — Grammar Ex 2 (4/10): ___ do you have Art, Winnie? - I have it on Fridays.', [['a', 'When'], ['b', 'What'], ['c', 'Where'], ['d', 'How']], 'a', 'Trả lời "on Fridays" (thời gian) nên hỏi bằng "When".'),
  gsMc(U7_GR, 'ta_gs_u07_gr2_5', 'Unit 7 — Grammar Ex 2 (5/10): What subjects does he have today? - He ___ IT, English and Art.', [['a', 'had'], ['b', 'have had'], ['c', 'has'], ['d', 'have']], 'c', 'Chủ ngữ "He" dùng "has".'),
  gsMc(U7_GR, 'ta_gs_u07_gr2_6', 'Unit 7 — Grammar Ex 2 (6/10): When do you have Maths, Mimi? - I have it on Mondays ___ Wednesdays.', [['a', 'but'], ['b', 'end'], ['c', 'and'], ['d', 'by']], 'c', 'Nối hai thứ trong tuần dùng "and".'),
  gsMc(U7_GR, 'ta_gs_u07_gr2_7', 'Unit 7 — Grammar Ex 2 (7/10): What subjects do you have today? - I have ___.', [['a', 'Viet Nams'], ['b', 'Viet Nammese'], ['c', 'Viet Nam'], ['d', 'Vietnamese']], 'd', 'Tên môn Tiếng Việt là "Vietnamese".'),
  gsMc(U7_GR, 'ta_gs_u07_gr2_8', 'Unit 7 — Grammar Ex 2 (8/10): When ___ he have History, Sam? - He has it on Mondays.', [['a', 'does'], ['b', 'do'], ['c', 'is'], ['d', 'have']], 'a', 'Chủ ngữ "he" dùng trợ động từ "does".'),
  gsMc(U7_GR, 'ta_gs_u07_gr2_9', 'Unit 7 — Grammar Ex 2 (9/10): What subjects does she have today? - ___ has Art and Maths.', [['a', 'It'], ['b', 'She'], ['c', 'I'], ['d', 'His']], 'b', 'Hỏi "she" nên trả lời "She".'),
  gsMc(U7_GR, 'ta_gs_u07_gr2_10', 'Unit 7 — Grammar Ex 2 (10/10): What ___ do you have today? - I have Music, Maths and English.', [['a', 'toys'], ['b', 'subjects'], ['c', 'places'], ['d', 'pictures']], 'b', 'Music, Maths, English là các môn học (subjects).'),

  // Grammar Ex 3: Word box
  gsFill(
    U7_GR,
    'ta_gs_u07_gr3',
    'Unit 7 — Grammar Ex 3: Fill in each blank with an appropriate word from the box.',
    [
      { label: '1. What ___ do you have today?', answer: 'subjects' },
      { label: '2. I have Maths ___ Monday.', answer: 'on' },
      { label: '3. ___ do you have Music?', answer: 'When' },
      { label: '4. I ___ IT on Tuesday.', answer: 'have' },
      { label: '5. Tom and Jenny have ___ on Thursday.', answer: 'English' },
      { label: '6. When ___ she have Art?', answer: 'does' },
      { label: '7. ___ has Art on Friday.', answer: 'She' },
      { label: '8. Jack ___ Linda have PE on Tuesday.', answer: 'and' },
      { label: '9. Does he have Vietnamese on Monday? - ___, he does.', answer: 'Yes' },
      { label: '10. No, I ___.', answer: "don't" },
    ],
    { expression: 'Word box: don’t | When | have | She | English | on | does | and | subjects | Yes' },
  ),

  // Grammar Ex 4: Find and correct mistakes
  gsFill(
    U7_GR,
    'ta_gs_u07_gr4',
    'Unit 7 — Grammar Ex 4: Find and correct the mistake in each sentence.',
    [
      { label: '1. What time do you have class today, Minh? - In eight, Mum.', answer: 'In -> At', accepted: ['At', 'In → At'] },
      { label: '2. What subjects do you has today? - I have IT and Art.', answer: 'has -> have', accepted: ['have', 'has → have'] },
      { label: '3. What day are it today? - It’s Tuesday.', answer: 'are -> is', accepted: ['is', 'are → is'] },
      { label: '4. We has Science today.', answer: 'has -> have', accepted: ['have', 'has → have'] },
      { label: '5. What do you have Art? - I have it on Mondays.', answer: 'What -> When', accepted: ['When', 'What → When'] },
      { label: '6. Do you have Science today? - No, I do.', answer: "do -> don't", accepted: ["don't", "do → don't"] },
      { label: '7. Which do you have History and Geography? - I have it on Tuesdays and Fridays.', answer: 'Which -> When', accepted: ['When', 'Which → When'] },
      { label: '8. What subjects do she have today? - She has English and Maths.', answer: 'do -> does', accepted: ['does', 'do → does'] },
      { label: '9. I have Vietnamese every school date.', answer: 'date -> day', accepted: ['day', 'date → day'] },
      { label: '10. When do you have Maths? - I have is on Mondays and Fridays.', answer: 'is -> it', accepted: ['it', 'is → it'] },
    ],
  ),

  // Reading Ex 1: Word box dialogue
  gsFill(
    U7_RD,
    'ta_gs_u07_rd1',
    'Unit 7 — Reading Ex 1: Fill in the blanks with the suitable words in the box.',
    [
      { label: '(1)', answer: 'meet' },
      { label: '(2)', answer: 'subjects' },
      { label: '(3)', answer: 'Vietnamese' },
      { label: '(4)', answer: 'When' },
      { label: '(5)', answer: 'Wednesday' },
    ],
    {
      expression: 'Word box: meet | Wednesday | Vietnamese | When | subjects',
      contextPassage:
        'Sam: Hi, I’m Sam. Nice to meet you.\nBill: I’m Bill. Nice to (1) ___ you, too.\nSam: What class are you in, Bill?\nBill: I’m in class 4A. How about you?\nSam: I’m in Class 5A. What (2) ___ do you have today?\nBill: I have Maths and (3) ___. What subjects do you have today, Sam?\nSam: I have English and Music. (4) ___ do you have Art, Bill?\nBill: I have it on Mondays. When do you have PE?\nSam: I have it on (5) ___.',
    },
  ),

  // Reading Ex 2: Complete sentences from passage
  gsFill(
    U7_RD,
    'ta_gs_u07_rd2',
    'Unit 7 — Reading Ex 2: Read the passage and complete the following sentences.',
    [
      { label: '1. My favourite subject is English because ___.', answer: 'it helps me express myself better' },
      { label: '2. I ___ and how to use them in sentences.', answer: 'love learning new words' },
      { label: '3. ___ make me feel creative.', answer: 'Reading books and writing stories' },
      { label: '4. English is spoken ___.', answer: 'worldwide' },
      { label: '5. ___ whether learning grammar or practicing speaking.', answer: 'I always have fun in my English class' },
    ],
    {
      imageSlug: 'u07_english_kids',
      contextPassage:
        'My favourite subject is English because it helps me express myself better. I love learning new words and how to use them in sentences. Reading books and writing stories make me feel creative, and I can use my imagination to create my worlds. Besides, English is spoken worldwide, so it’s important for me to communicate effectively with people from different places. Whether it’s learning grammar or practicing speaking, I always have fun in my English class.',
    },
  ),

  // Reading Ex 3: True/False (Anna's timetable)
  gsTrueFalse(
    U7_RD,
    'ta_gs_u07_rd3',
    'Unit 7 — Reading Ex 3: Read the text and decide if each statement is True (T) or False (F).',
    'Anna has a very busy timetable at school. On Mondays, Wednesdays, and Fridays, she starts her day with English class, followed by two periods of Maths. Then, she has a short break before heading to History, Science, and Physical Education. Tuesdays and Thursdays are different, as Anna has Music class first, followed by Art, and then continues with Science, Social Studies, and Spanish. After her classes end around 3 p.m., Anna usually stays after school for extracurricular activities such as the debate team, drama club, or volunteer work.',
    [
      ['Anna has a very busy timetable at home.', false, 'Sai: "at school", không phải "at home".'],
      ['On Mondays, Wednesdays, and Fridays, she starts her day with English class, followed by two periods of Maths.', true, 'Đúng theo thông tin câu 2.'],
      ['She has a long break before heading to History, Science, and Physical Education.', false, 'Sai: "a short break" (giờ nghỉ ngắn).'],
      ['Her classes end around 4 p.m.', false, 'Sai: lớp học kết thúc khoảng 3 p.m.'],
      ['Anna usually stays after school for extracurricular activities such as the debate team, drama club, or volunteer work.', true, 'Đúng theo câu cuối bài đọc.'],
    ],
    { imageSlug: 'u07_girl_books' },
  ),

  // Writing Ex 1: Timetable table Q&A
  gsFill(
    U7_WR,
    'ta_gs_u07_wr1',
    'Unit 7 — Writing Ex 1: Write questions and answers based on the timetable.\n(I: Mon English | Tue Maths | Wed Music | Thu History | Fri Art)\n(Tony: Mon History | Tue Music | Wed Maths | Thu Art | Fri English)',
    [
      { label: '2a. Today is Tuesday — Ask & answer about you:', answer: 'What subjects do you have today? - I have Maths.' },
      { label: '2b. Today is Tuesday — Ask & answer about Tony:', answer: 'What subjects does Tony have today? - He has Music.' },
      { label: '3a. Today is Wednesday — Ask & answer about you:', answer: 'What subjects do you have today? - I have Music.' },
      { label: '3b. Today is Wednesday — Ask & answer about Tony:', answer: 'What subjects does Tony have today? - He has Maths.' },
      { label: '4a. Today is Thursday — Ask & answer about you:', answer: 'What subjects do you have today? - I have History.' },
      { label: '4b. Today is Thursday — Ask & answer about Tony:', answer: 'What subjects does Tony have today? - He has Art.' },
      { label: '5a. Today is Friday — Ask & answer about you:', answer: 'What subjects do you have today? - I have Art.' },
      { label: '5b. Today is Friday — Ask & answer about Tony:', answer: 'What subjects does Tony have today? - He has English.' },
    ],
  ),

  // Writing Ex 2: Answer questions from timetable
  gsFill(
    U7_WR,
    'ta_gs_u07_wr2',
    'Unit 7 — Writing Ex 2: Answer the questions using the timetable.\n(I: Mon English | Tue Maths | Wed Music | Thu History | Fri Art)\n(Tony: Mon History | Tue Music | Wed Maths | Thu Art | Fri English)',
    [
      { label: '1. When do you have English?', answer: 'I have it on Monday.', accepted: ['I have English on Monday.', 'On Monday.'] },
      { label: '2. When does Tony have Maths?', answer: 'He has it on Wednesday.', accepted: ['He has Maths on Wednesday.', 'On Wednesday.'] },
      { label: '3. When do you have Music?', answer: 'I have it on Wednesday.', accepted: ['I have Music on Wednesday.', 'On Wednesday.'] },
      { label: '4. When does Tony have History?', answer: 'He has it on Monday.', accepted: ['He has History on Monday.', 'On Monday.'] },
      { label: '5. When do you have Art?', answer: 'I have it on Friday.', accepted: ['I have Art on Friday.', 'On Friday.'] },
    ],
  ),

  // Writing Ex 3: Reorder sentences
  gsOrder(U7_WR, 'ta_gs_u07_wr3_1', 'Unit 7 — Writing Ex 3 (1/10): Reorder the words/phrases to make a complete sentence.', ['Music?', 'When', 'have', 'do', 'you', '-', 'I', 'Wednesday.', 'it', 'on', 'have'], 'When do you have Music? - I have it on Wednesday.'),
  gsOrder(U7_WR, 'ta_gs_u07_wr3_2', 'Unit 7 — Writing Ex 3 (2/10): Reorder the words/phrases to make a complete sentence.', ['today?', 'Peter', 'subjects', 'does', 'What', 'have', '-', 'He', 'Science.', 'has'], 'What subjects does Peter have today? - He has Science.'),
  gsOrder(U7_WR, 'ta_gs_u07_wr3_3', 'Unit 7 — Writing Ex 3 (3/10): Reorder the words/phrases to make a complete sentence.', ['is', 'What', 'today?', 'day', 'it', '-', 'Tuesday.', "It's"], "What day is it today? - It's Tuesday."),
  gsOrder(U7_WR, 'ta_gs_u07_wr3_4', 'Unit 7 — Writing Ex 3 (4/10): Reorder the words/phrases to make a complete sentence.', ['have', 'What', 'you', 'subjects', 'today?', 'do', '-', 'I', 'Maths.', 'and', 'have', 'Art'], 'What subjects do you have today? - I have Art and Maths.'),
  gsOrder(U7_WR, 'ta_gs_u07_wr3_5', 'Unit 7 — Writing Ex 3 (5/10): Reorder the words/phrases to make a complete sentence.', ['English?', 'When', 'have', 'do', 'you', '-', 'I', 'Monday, Tuesday and Thursday.', 'on', 'have', 'it'], 'When do you have English? - I have it on Monday, Tuesday and Thursday.'),
  gsOrder(U7_WR, 'ta_gs_u07_wr3_6', 'Unit 7 — Writing Ex 3 (6/10): Reorder the words/phrases to make a complete sentence.', ['What', 'have', 'subjects', 'today?', 'do', 'you', '-', 'I', 'Science and English.', 'have'], 'What subjects do you have today? - I have Science and English.'),
  gsOrder(U7_WR, 'ta_gs_u07_wr3_7', 'Unit 7 — Writing Ex 3 (7/10): Reorder the words/phrases to make a complete sentence.', ['Science', 'Do', 'you', 'today?', 'have', '-', "don't.", 'No,', 'I'], "Do you have Science today? - No, I don't."),
  gsOrder(U7_WR, 'ta_gs_u07_wr3_8', 'Unit 7 — Writing Ex 3 (8/10): Reorder the words/phrases to make a complete sentence.', ['have', 'What', 'do', 'subjects', 'you', 'today?', '-', 'Math, Science and Vietnamese.', 'have', 'I'], 'What subjects do you have today? - I have Math, Science and Vietnamese.'),
  gsOrder(U7_WR, 'ta_gs_u07_wr3_9', 'Unit 7 — Writing Ex 3 (9/10): Reorder the words/phrases to make a complete sentence.', ['subjects', 'What', 'today?', 'does', 'have', 'she', '-', 'has', 'English and Maths.', 'She'], 'What subjects does she have today? - She has English and Maths.'),
  gsOrder(U7_WR, 'ta_gs_u07_wr3_10', 'Unit 7 — Writing Ex 3 (10/10): Reorder the words/phrases to make a complete sentence.', ['every', 'Vietnamese', 'school day.', 'I', 'have'], 'I have Vietnamese every school day.'),
];

// ============================================================================
// UNIT 8: MY FAVOURITE SUBJECTS
// ============================================================================
const U8_PH: GsScope = { topicId: 'ta_gs_u08', lessonId: 'ta_gs_u08_phonetics', examIds: ['ta_gs_exam_u08'] };
const U8_VC: GsScope = { topicId: 'ta_gs_u08', lessonId: 'ta_gs_u08_vocab', examIds: ['ta_gs_exam_u08'] };
const U8_GR: GsScope = { topicId: 'ta_gs_u08', lessonId: 'ta_gs_u08_grammar', examIds: ['ta_gs_exam_u08'] };
const U8_RD: GsScope = { topicId: 'ta_gs_u08', lessonId: 'ta_gs_u08_reading', examIds: ['ta_gs_exam_u08'] };
const U8_WR: GsScope = { topicId: 'ta_gs_u08', lessonId: 'ta_gs_u08_writing', examIds: ['ta_gs_exam_u08'] };

const UNIT8_QUESTIONS: GsQuestionList = [
  // Phonetics Ex 1: Write T or K
  gsLetterBlank(U8_PH, 'ta_gs_u08_ph1_1', 'Unit 8 — Phonetics Ex 1 (1/10): Write T or K to complete the word.', '__ A L L', 'TALL', { imageSlug: 'u08_tall', imageCaption: 'Cao' }),
  gsLetterBlank(U8_PH, 'ta_gs_u08_ph1_2', 'Unit 8 — Phonetics Ex 1 (2/10): Write T or K to complete the word.', 'L I __ E', 'LIKE', { imageSlug: 'u08_like', imageCaption: 'Thích' }),
  gsLetterBlank(U8_PH, 'ta_gs_u08_ph1_3', 'Unit 8 — Phonetics Ex 1 (3/10): Write T or K to complete the word.', '__ I N G', 'KING', { imageSlug: 'u08_king', imageCaption: 'Nhà vua' }),
  gsLetterBlank(U8_PH, 'ta_gs_u08_ph1_4', 'Unit 8 — Phonetics Ex 1 (4/10): Write T or K to complete the word.', 'L O O __', 'LOOK', { imageSlug: 'u08_look', imageCaption: 'Nhìn bằng ống nhòm' }),
  gsLetterBlank(U8_PH, 'ta_gs_u08_ph1_5', 'Unit 8 — Phonetics Ex 1 (5/10): Write T or K to complete the word.', '__ E Y', 'KEY', { imageSlug: 'u08_key', imageCaption: 'Chìa khóa' }),
  gsLetterBlank(U8_PH, 'ta_gs_u08_ph1_6', 'Unit 8 — Phonetics Ex 1 (6/10): Write T or K to complete the word.', '__ I M E', 'TIME', { imageSlug: 'u08_time', imageCaption: 'Thời gian / đồng hồ' }),
  gsLetterBlank(U8_PH, 'ta_gs_u08_ph1_7', 'Unit 8 — Phonetics Ex 1 (7/10): Write T or K to complete the word.', 'T A L __', 'TALK', { imageSlug: 'u08_talk', imageCaption: 'Trò chuyện' }),
  gsLetterBlank(U8_PH, 'ta_gs_u08_ph1_8', 'Unit 8 — Phonetics Ex 1 (8/10): Write T or K to complete the word.', '__ E N N I S', 'TENNIS', { imageSlug: 'u08_tennis', imageCaption: 'Quần vợt' }),
  gsLetterBlank(U8_PH, 'ta_gs_u08_ph1_9', 'Unit 8 — Phonetics Ex 1 (9/10): Write T or K to complete the word.', '__ O W N', 'TOWN', { imageSlug: 'u08_town', imageCaption: 'Thị trấn' }),
  gsLetterBlank(U8_PH, 'ta_gs_u08_ph1_10', 'Unit 8 — Phonetics Ex 1 (10/10): Write T or K to complete the word.', 'B O O __', 'BOOK', { imageSlug: 'u08_book', imageCaption: 'Quyển sách' }),

  // Phonetics Ex 2: /t/ vs /k/
  gsDragSort(
    U8_PH,
    'ta_gs_u08_ph2',
    'Unit 8 — Phonetics Ex 2: Match each word with its sound (/t/ or /k/).',
    'Kéo thả từng từ vào nhóm phát âm /t/ hoặc /k/.',
    [
      { id: 'z_t', label: 'Âm /t/', words: ['television', 'toy', 'next'] },
      { id: 'z_k', label: 'Âm /k/', words: ['kind', 'silk', 'Christmas'] },
    ],
  ),

  // Phonetics Ex 3: Different sound
  gsMc(U8_PH, 'ta_gs_u08_ph3_1', 'Unit 8 — Phonetics Ex 3 (1/5): Find the word which has a different sound in the part underlined.', [['a', 'sui<u>t</u>'], ['b', 'ligh<u>t</u>'], ['c', 'pho<u>t</u>o'], ['d', 's<u>k</u>ip']], 'd', '"skip" phát âm /k/, các từ còn lại phát âm /t/.'),
  gsMc(U8_PH, 'ta_gs_u08_ph3_2', 'Unit 8 — Phonetics Ex 3 (2/5): Find the word which has a different sound in the part underlined.', [['a', 'ma<u>k</u>e'], ['b', 'li<u>k</u>e'], ['c', '<u>t</u>ool'], ['d', 'thin<u>k</u>']], 'c', '"tool" phát âm /t/, các từ còn lại phát âm /k/.'),
  gsMc(U8_PH, 'ta_gs_u08_ph3_3', 'Unit 8 — Phonetics Ex 3 (3/5): Find the word which has a different sound in the part underlined.', [['a', '<u>ch</u>ef'], ['b', '<u>Ch</u>ristmas'], ['c', '<u>ch</u>emist'], ['d', 'stoma<u>ch</u>']], 'a', '"chef" phát âm /ʃ/, các từ còn lại phát âm /k/.'),
  gsMc(U8_PH, 'ta_gs_u08_ph3_4', 'Unit 8 — Phonetics Ex 3 (4/5): Find the word which has a different sound in the part underlined.', [['a', 'ti<u>ck</u>'], ['b', 'ea<u>t</u>'], ['c', 'ba<u>ck</u>'], ['d', 'blo<u>ck</u>']], 'b', '"eat" phát âm /t/, các từ còn lại phát âm /k/.'),
  gsMc(U8_PH, 'ta_gs_u08_ph3_5', 'Unit 8 — Phonetics Ex 3 (5/5): Find the word which has a different sound in the part underlined.', [['a', 'wes<u>t</u>'], ['b', '<u>k</u>iss'], ['c', '<u>k</u>itchen'], ['d', 'la<u>k</u>e']], 'a', '"west" phát âm /t/, các từ còn lại phát âm /k/.'),

  // Vocab Ex 1: Pictures
  gsLetterBlank(U8_VC, 'ta_gs_u08_vc1_1', 'Unit 8 — Vocabulary Ex 1 (1/6): Look at the picture and complete the word.', 'B __ __ __ __ __ __', 'BIOLOGY', { imageSlug: 'u08_biology', imageCaption: 'Môn Sinh học' }),
  gsLetterBlank(U8_VC, 'ta_gs_u08_vc1_2', 'Unit 8 — Vocabulary Ex 1 (2/6): Look at the picture and complete the word.', 'G __ __ __ __ __ __ __ __', 'GEOGRAPHY', { imageSlug: 'u08_geography', imageCaption: 'Môn Địa lí' }),
  gsLetterBlank(U8_VC, 'ta_gs_u08_vc1_3', 'Unit 8 — Vocabulary Ex 1 (3/6): Look at the picture and complete the word.', 'H __ __ __ __ __ __', 'HISTORY', { imageSlug: 'u08_history', imageCaption: 'Môn Lịch sử' }),
  gsLetterBlank(U8_VC, 'ta_gs_u08_vc1_4', 'Unit 8 — Vocabulary Ex 1 (4/6): Look at the picture and complete the word.', 'P __', 'PE', { imageSlug: 'u08_pe', imageCaption: 'Môn Thể dục' }),
  gsLetterBlank(U8_VC, 'ta_gs_u08_vc1_5', 'Unit 8 — Vocabulary Ex 1 (5/6): Look at the picture and complete the word.', 'R __ __', 'RUN', { imageSlug: 'u08_run', imageCaption: 'Chạy bộ' }),
  gsLetterBlank(U8_VC, 'ta_gs_u08_vc1_6', 'Unit 8 — Vocabulary Ex 1 (6/6): Look at the picture and complete the word.', 'T __ __ __ __ __ __', 'TEACHER', { imageSlug: 'u08_teacher', imageCaption: 'Giáo viên' }),

  // Vocab Ex 2: Reorder letters
  gsFill(
    U8_VC,
    'ta_gs_u08_vc2',
    'Unit 8 — Vocabulary Ex 2: Reorder the letters to make the correct words.',
    [
      { label: '1. E-A-T-E-R-H-C →', answer: 'TEACHER' },
      { label: '2. I-N-S-E-G-R →', answer: 'SINGER' },
      { label: '3. A-I-N-T-P-R-E →', answer: 'PAINTER' },
      { label: '4. T-S-U-Y-D →', answer: 'STUDY' },
      { label: '5. A-F-O-U-I-E-V-R-T →', answer: 'FAVOURITE' },
      { label: '6. L-T-E-E-R-T →', answer: 'LETTER' },
      { label: '7. K-I-L-E →', answer: 'LIKE' },
      { label: '8. S-B-J-E-T-C-U →', answer: 'SUBJECT' },
      { label: '9. T-I →', answer: 'IT' },
      { label: '10. E-P →', answer: 'PE' },
    ],
  ),

  // Vocab Ex 3: Look at the colorful timetable chart and complete the sentences
  gsFill(
    U8_VC,
    'ta_gs_u08_vc3',
    'Unit 8 — Vocabulary Ex 3: Look at the colourful timetable chart of Anna, Tom, and Jenny and complete the sentences.',
    [
      { label: '1. Anna and Tom have ___ on Tuesdays.', answer: 'English' },
      { label: '2. Tom has ___ on Mondays.', answer: 'Music' },
      { label: '3. Jenny has Music on ___ and ___. (viết 2 thứ cách nhau bằng " - ")', answer: 'Mondays - Wednesdays', accepted: ['Mondays, Wednesdays', 'Mondays and Wednesdays', 'Monday - Wednesday'] },
      { label: '4. Tom has Maths on ___.', answer: 'Thursdays', accepted: ['Thursday'] },
      { label: '5. Tom and Jenny ___ Music on Mondays.', answer: 'have' },
      { label: '6. Anna has ___ on Thursdays.', answer: 'IT' },
      { label: '7. Tom has Vietnamese ___ Fridays.', answer: 'on' },
      { label: '8. ___ has IT on Wednesdays.', answer: 'Tom' },
      { label: '9. ___ and ___ have Maths on Thursdays. (viết 2 tên cách nhau bằng " - ")', answer: 'Tom - Jenny', accepted: ['Tom, Jenny', 'Tom and Jenny', 'Jenny - Tom', 'Jenny and Tom'] },
      { label: '10. Jenny ___ English on Fridays.', answer: 'has' },
    ],
    {
      imageSlug: 'u08_timetable_chart',
      imageCaption: 'Thời khóa biểu màu sắc của Anna, Tom và Jenny (Thứ 2 – Thứ 6)',
    },
  ),

  // Grammar Ex 1: Why / Because
  gsFill(
    U8_GR,
    'ta_gs_u08_gr1',
    'Unit 8 — Grammar Ex 1: Fill in the blanks with "Why" or "Because" (viết 2 từ cho 2 chỗ trống, cách nhau bằng " - ").',
    [
      { label: '1. ___ do you like Maths? - ___ it’s fun to count and add numbers.', answer: 'Why - Because', accepted: ['Why, Because', 'Why Because'] },
      { label: '2. ___ does she like English? - ___ she loves to learn new words.', answer: 'Why - Because', accepted: ['Why, Because', 'Why Because'] },
      { label: '3. ___ do you like Music? - ___ it makes me happy, and I like singing along.', answer: 'Why - Because', accepted: ['Why, Because', 'Why Because'] },
      { label: '4. ___ do they like Art? - ___ they can use their creativity to make beautiful things.', answer: 'Why - Because', accepted: ['Why, Because', 'Why Because'] },
      { label: '5. ___ do you like Science? - ___ I get to do experiments and learn about how things work.', answer: 'Why - Because', accepted: ['Why, Because', 'Why Because'] },
    ],
  ),

  // Grammar Ex 2: Circle correct answers
  gsMc(U8_GR, 'ta_gs_u08_gr2_1', 'Unit 8 — Grammar Ex 2 (1/10): I ___ Art.', [['a', 'like'], ['b', 'likes']], 'a', 'Chủ ngữ "I" dùng động từ nguyên mẫu "like".'),
  gsMc(U8_GR, 'ta_gs_u08_gr2_2', 'Unit 8 — Grammar Ex 2 (2/10): What’s your favourite ___? - It’s Music.', [['a', 'subjects'], ['b', 'subject']], 'b', '"What’s" (What is) đi với danh từ số ít "subject".'),
  gsMc(U8_GR, 'ta_gs_u08_gr2_3', 'Unit 8 — Grammar Ex 2 (3/10): Why do you like Art? - Because I ___ to be a painter.', [['a', 'want'], ['b', 'wants']], 'a', 'Chủ ngữ "I" dùng "want".'),
  gsMc(U8_GR, 'ta_gs_u08_gr2_4', 'Unit 8 — Grammar Ex 2 (4/10): I like IT. It’s ___ favourite subject.', [['a', 'my'], ['b', 'his'], ['c', 'her']], 'a', 'Chủ ngữ "I" tương ứng tính từ sở hữu "my".'),
  gsMc(U8_GR, 'ta_gs_u08_gr2_5', 'Unit 8 — Grammar Ex 2 (5/10): ___ like Vietnamese.', [['a', 'I'], ['b', 'She'], ['c', 'He']], 'a', 'Động từ nguyên mẫu "like" đi với chủ ngữ "I".'),
  gsMc(U8_GR, 'ta_gs_u08_gr2_6', 'Unit 8 — Grammar Ex 2 (6/10): His favourite subject ___ English.', [['a', 'is'], ['b', 'are']], 'a', '"His favourite subject" là số ít nên dùng "is".'),
  gsMc(U8_GR, 'ta_gs_u08_gr2_7', 'Unit 8 — Grammar Ex 2 (7/10): I like computers. My favourite subject is ___.', [['a', 'PE'], ['b', 'IT']], 'b', 'Máy tính (computers) liên quan tới môn Tin học (IT).'),
  gsMc(U8_GR, 'ta_gs_u08_gr2_8', 'Unit 8 — Grammar Ex 2 (8/10): I write ___ letter.', [['a', 'an'], ['b', 'a']], 'b', '"letter" bắt đầu bằng phụ âm /l/ nên dùng "a".'),
  gsMc(U8_GR, 'ta_gs_u08_gr2_9', 'Unit 8 — Grammar Ex 2 (9/10): Music ___ his favourite subject.', [['a', 'is not'], ['b', 'are not']], 'a', '"Music" là danh từ số ít nên dùng "is not".'),
  gsMc(U8_GR, 'ta_gs_u08_gr2_10', 'Unit 8 — Grammar Ex 2 (10/10): I like ___. My favourite subject is Art.', [['a', 'drawing'], ['b', 'draws'], ['c', 'draw']], 'a', 'Sau "like" dùng V-ing: "like drawing".'),

  // Grammar Ex 3: MCQs
  gsMc(U8_GR, 'ta_gs_u08_gr3_1', 'Unit 8 — Grammar Ex 3 (1/10): I ___ running. My favourite subject is PE.', [['a', 'likes'], ['b', 'like'], ['c', 'do'], ['d', 'does']], 'b', 'I like running.'),
  gsMc(U8_GR, 'ta_gs_u08_gr3_2', 'Unit 8 — Grammar Ex 3 (2/10): ___ your favourite subject? - It’s Music.', [['a', "When's"], ['b', "Who's"], ['c', 'How'], ['d', "What's"]], 'd', 'Hỏi môn học yêu thích: "What’s your favourite subject?".'),
  gsMc(U8_GR, 'ta_gs_u08_gr3_3', 'Unit 8 — Grammar Ex 3 (3/10): Hi, Linh. What subjects do you have today? - I have English, Science ___ Maths.', [['a', 'and'], ['b', 'to'], ['c', 'with'], ['d', 'on']], 'a', 'Liệt kê môn học cuối dùng "and".'),
  gsMc(U8_GR, 'ta_gs_u08_gr3_4', 'Unit 8 — Grammar Ex 3 (4/10): I like Music because I want to ___ a singer.', [['a', 'is'], ['b', 'am'], ['c', 'be'], ['d', 'are']], 'c', 'Cấu trúc "want to be + nghề nghiệp".'),
  gsMc(U8_GR, 'ta_gs_u08_gr3_5', 'Unit 8 — Grammar Ex 3 (5/10): He has four ___ at school.', [['a', 'subject'], ['b', 'lesson'], ['c', 'study'], ['d', 'subjects']], 'd', 'Sau "four" dùng danh từ số nhiều "subjects".'),
  gsMc(U8_GR, 'ta_gs_u08_gr3_6', 'Unit 8 — Grammar Ex 3 (6/10): I write ___ story.', [['a', 'a'], ['b', 'an'], ['c', 'the'], ['d', 'x']], 'a', '"a story".'),
  gsMc(U8_GR, 'ta_gs_u08_gr3_7', 'Unit 8 — Grammar Ex 3 (7/10): What’s your favourite subject? - ___ IT.', [['a', "They's"], ['b', "It's"], ['c', 'They are'], ['d', 'It']], 'b', 'Trả lời: "It’s IT."'),
  gsMc(U8_GR, 'ta_gs_u08_gr3_8', 'Unit 8 — Grammar Ex 3 (8/10): I ___ Vietnamese.', [['a', 'hates'], ['b', 'likes'], ['c', 'like'], ['d', 'enjoys']], 'c', 'Chủ ngữ "I" dùng động từ nguyên mẫu "like".'),
  gsMc(U8_GR, 'ta_gs_u08_gr3_9', 'Unit 8 — Grammar Ex 3 (9/10): Why do you like Maths? - ___ I want to be a Maths teacher.', [['a', 'Because'], ['b', 'Although'], ['c', 'Though'], ['d', 'So']], 'a', 'Hỏi "Why" trả lời "Because".'),
  gsMc(U8_GR, 'ta_gs_u08_gr3_10', 'Unit 8 — Grammar Ex 3 (10/10): Why do you like English? - Because I want to be an English ___.', [['a', 'teaches'], ['b', 'teaching'], ['c', 'taught'], ['d', 'teacher']], 'd', 'an English teacher (giáo viên tiếng Anh).'),

  // Grammar Ex 4: Find and correct mistakes
  gsFill(
    U8_GR,
    'ta_gs_u08_gr4',
    'Unit 8 — Grammar Ex 4: Find and correct the mistake in each sentence.',
    [
      { label: '1. I writes in English.', answer: 'writes -> write', accepted: ['write', 'writes → write'] },
      { label: '2. His favourite subjects is English.', answer: 'subjects -> subject', accepted: ['subject', 'subjects → subject'] },
      { label: '3. Is your favourite subject? - It’s Art.', answer: "Is -> What's", accepted: ["What's", 'What is', "Is → What's", 'Is -> What is'] },
      { label: '4. I like computers. My favourite subject are IT.', answer: 'are -> is', accepted: ['is', 'are → is'] },
      { label: '5. Why do you like Maths? - Because I want to be an Maths teacher.', answer: 'an -> a', accepted: ['a', 'an → a'] },
      { label: '6. What’s you favourite subject? - It’s Art. I like it.', answer: 'you -> your', accepted: ['your', 'you → your'] },
      { label: '7. Music are not his favourite subject.', answer: 'are -> is', accepted: ['is', 'are → is'] },
      { label: '8. I like musician.', answer: 'musician -> Music', accepted: ['Music', 'musician → Music'] },
      { label: '9. I likes English.', answer: 'likes -> like', accepted: ['like', 'likes → like'] },
      { label: '10. Why does you like Music? - Because I want to be a singer.', answer: 'does -> do', accepted: ['do', 'does → do'] },
    ],
  ),

  // Reading Ex 1: Cloze MCQ (English is my favourite subject)
  ...[
    ['1', [['a', 'subject'], ['b', 'Maths'], ['c', 'subjects'], ['d', 'books']], 'a', 'my favourite subject (số ít).'],
    ['2', [['a', 'I'], ['b', 'hungry'], ['c', 'tired'], ['d', 'good']], 'd', 'Cụm "be good at ..." (giỏi môn gì).'],
    ['3', [['a', 'gains'], ['b', 'gain'], ['c', 'gaining'], ['d', 'to gain']], 'b', 'Sau "can" dùng động từ nguyên mẫu "gain".'],
    ['4', [['a', 'Viet Nam'], ['b', 'England'], ['c', 'Japan'], ['d', 'English']], 'd', 'read the news in English (đọc tin tức bằng tiếng Anh).'],
    ['5', [['a', 'my'], ['b', 'him'], ['c', 'yours'], ['d', 'she']], 'a', 'for my future (cho tương lai của tôi).'],
  ].map(([num, opts, ans, exp]) =>
    gsMc(
      U8_RD,
      `ta_gs_u08_rd1_${num}`,
      `Unit 8 — Reading Ex 1 (${num}/5): Choose the correct answer for blank (${num}).`,
      opts as [string, string][],
      ans as string,
      exp as string,
      {
        difficulty: 'van_dung',
        imageSlug: 'u08_english_banner',
        contextPassage:
          'English is my favourite (1) ___. English is not difficult to learn, and you need to work hard to gain good results. It’s the fact that English is the most common language spoken in the world, and studying it brings me lots of opportunities. First of all, being (2) ___ at English, I can talk with foreign people and tourists, which expands my knowledge about each culture in the world. Besides, English documents provide a more accurate source of information. As a result, by reading them, I can (3) ___ deep knowledge in any field such as science, economics, ...\nFurthermore, I can watch films, and read the news in (4) ___ without subtitles. In the future, after graduating, with English skills, I can join international organizations or multinational corporations and have a good career. It’s also common sense that people who know English will have a higher salary than others with the same job. I want to go abroad to study as well, so English is necessary. In conclusion, English is an exciting subject and quite important for (5) ___ future.',
      },
    ),
  ),

  // Reading Ex 2: Answer questions (Eddie's subjects)
  gsFill(
    U8_RD,
    'ta_gs_u08_rd2',
    'Unit 8 — Reading Ex 2: Read the passage and answer the questions.',
    [
      { label: '1. What subjects does he have on Monday?', answer: 'He has English, Maths, PE, and Art.', accepted: ['He has English, Maths, PE and Art.', 'English, Maths, PE, and Art.'] },
      { label: '2. When does he have Art?', answer: 'He has it on Monday.', accepted: ['He has Art on Monday.', 'On Monday.'] },
      { label: '3. What subjects does he have on Wednesday?', answer: 'He has PE, English, and Maths.', accepted: ['He has PE, English and Maths.', 'PE, English, and Maths.'] },
      { label: '4. When does he have English?', answer: 'He has it on Monday, Tuesday, Wednesday, Thursday, and Friday.', accepted: ['He has English from Monday to Friday.', 'From Monday to Friday.', 'Monday, Tuesday, Wednesday, Thursday and Friday.'] },
      { label: '5. What subjects does he have on Thursday?', answer: 'He has English, Maths, and PE.', accepted: ['He has English, Maths and PE.', 'English, Maths, and PE.'] },
    ],
    {
      imageSlug: 'u08_subjects_collage',
      contextPassage:
        'Hello, my name is Eddie. I study a lot from Monday to Friday. I have four classes on Monday. They are English, Maths, PE, and Art. On Tuesday, I have Maths, Music, English, and PE. On Wednesday, I have three classes. They are PE, English, and Maths. On Thursday, there are English, Maths, and PE. On Friday, I have six classes and have to study from 7:30 to 12:00. The first class is History, then I have Maths, following History again, after that English, and two IT classes. My favourite subject is English. I like it because I’m the top student in the class. I also can ask some important questions in English class, and when I get the answers from my teacher, it makes me happy. My teacher says I’m good in class, so it motivates me to keep studying hard.',
    },
  ),

  // Writing Ex 1: Task 1 & Task 2
  gsFill(
    U8_WR,
    'ta_gs_u08_wr1_t1',
    'Unit 8 — Writing Ex 1 (Task 1): Write questions and answers. (Model: your / Science → What’s your favourite subject? - It’s Science.)',
    [
      { label: '2. her / Art', answer: "What's her favourite subject? - It's Art.", accepted: ['What is her favourite subject? - It is Art.'] },
      { label: '3. his / Music', answer: "What's his favourite subject? - It's Music.", accepted: ['What is his favourite subject? - It is Music.'] },
      { label: '4. their / Vietnamese', answer: "What's their favourite subject? - It's Vietnamese.", accepted: ['What is their favourite subject? - It is Vietnamese.'] },
      { label: '5. your / PE', answer: "What's your favourite subject? - It's PE.", accepted: ['What is your favourite subject? - It is PE.'] },
    ],
  ),
  gsFill(
    U8_WR,
    'ta_gs_u08_wr1_t2',
    'Unit 8 — Writing Ex 1 (Task 2): Write questions and answers. (Model: you / Maths / enjoy solving problems → Why do you like Maths? - Because I enjoy solving problems.)',
    [
      { label: '7. he / Science / want to learn about the world around him', answer: 'Why does he like Science? - Because he wants to learn about the world around him.' },
      { label: '8. she / English / love reading and writing stories', answer: 'Why does she like English? - Because she loves reading and writing stories.' },
      { label: '9. they / Music / love singing and playing instruments', answer: 'Why do they like Music? - Because they love singing and playing instruments.' },
      { label: '10. you / Physical Education / want to stay active and healthy', answer: 'Why do you like Physical Education? - Because I want to stay active and healthy.' },
    ],
  ),

  // Writing Ex 2: Reorder sentences
  gsOrder(U8_WR, 'ta_gs_u08_wr2_1', 'Unit 8 — Writing Ex 2 (1/10): Reorder the words/phrases to make a complete sentence.', ['four', 'at school.', 'He', 'subjects', 'has'], 'He has four subjects at school.'),
  gsOrder(U8_WR, 'ta_gs_u08_wr2_2', 'Unit 8 — Writing Ex 2 (2/10): Reorder the words/phrases to make a complete sentence.', ['favourite', 'His', 'is', 'English.', 'subject'], 'His favourite subject is English.'),
  gsOrder(U8_WR, 'ta_gs_u08_wr2_3', 'Unit 8 — Writing Ex 2 (3/10): Reorder the words/phrases to make a complete sentence.', ['not', 'subject.', 'Music', 'his', 'favourite', 'is'], 'Music is not his favourite subject.'),
  gsOrder(U8_WR, 'ta_gs_u08_wr2_4', 'Unit 8 — Writing Ex 2 (4/10): Reorder the words/phrases to make a complete sentence.', ['your', "What's", 'subject?', 'favourite', '-', 'Music.', "It's"], "What's your favourite subject? - It's Music."),
  gsOrder(U8_WR, 'ta_gs_u08_wr2_5', 'Unit 8 — Writing Ex 2 (5/10): Reorder the words/phrases to make a complete sentence.', ['favourite', 'I', 'like', 'Art.', 'drawing.', 'is', 'My', 'subject'], 'I like drawing. My favourite subject is Art.'),
  gsOrder(U8_WR, 'ta_gs_u08_wr2_6', 'Unit 8 — Writing Ex 2 (6/10): Reorder the words/phrases to make a complete sentence.', ['Art?', 'Why', 'like', 'you', 'do', '-', 'to be', 'I', 'Because', 'a painter.', 'want'], 'Why do you like Art? - Because I want to be a painter.'),
  gsOrder(U8_WR, 'ta_gs_u08_wr2_7', 'Unit 8 — Writing Ex 2 (7/10): Reorder the words/phrases to make a complete sentence.', ['your', "What's", 'subject?', 'favourite', '-', 'it.', "It's", 'like', 'Art.', 'I'], "What's your favourite subject? - It's Art. I like it."),
  gsOrder(U8_WR, 'ta_gs_u08_wr2_8', 'Unit 8 — Writing Ex 2 (8/10): Reorder the words/phrases to make a complete sentence.', ['subject?', "What's", 'favourite', 'your', '-', 'IT.', "It's"], "What's your favourite subject? - It's IT."),
  gsOrder(U8_WR, 'ta_gs_u08_wr2_9', 'Unit 8 — Writing Ex 2 (9/10): Reorder the words/phrases to make a complete sentence.', ['PE.', 'I', 'like', 'is', 'My', 'subject', 'favourite', 'running.'], 'I like running. My favourite subject is PE.'),
  gsOrder(U8_WR, 'ta_gs_u08_wr2_10', 'Unit 8 — Writing Ex 2 (10/10): Reorder the words/phrases to make a complete sentence.', ['letter.', 'write', 'I', 'a'], 'I write a letter.'),
];

// ============================================================================
// UNIT 9: OUR SPORTS DAY
// ============================================================================
const U9_PH: GsScope = { topicId: 'ta_gs_u09', lessonId: 'ta_gs_u09_phonetics', examIds: ['ta_gs_exam_u09'] };
const U9_VC: GsScope = { topicId: 'ta_gs_u09', lessonId: 'ta_gs_u09_vocab', examIds: ['ta_gs_exam_u09'] };
const U9_GR: GsScope = { topicId: 'ta_gs_u09', lessonId: 'ta_gs_u09_grammar', examIds: ['ta_gs_exam_u09'] };
const U9_RD: GsScope = { topicId: 'ta_gs_u09', lessonId: 'ta_gs_u09_reading', examIds: ['ta_gs_exam_u09'] };
const U9_WR: GsScope = { topicId: 'ta_gs_u09', lessonId: 'ta_gs_u09_writing', examIds: ['ta_gs_exam_u09'] };

const UNIT9_QUESTIONS: GsQuestionList = [
  // Phonetics Ex 1: Write I or Y
  gsLetterBlank(U9_PH, 'ta_gs_u09_ph1_1', 'Unit 9 — Phonetics Ex 1 (1/10): Write I or Y to complete the word.', 'S __ N G', 'SING', { imageSlug: 'u09_sing', imageCaption: 'Ca hát' }),
  gsLetterBlank(U9_PH, 'ta_gs_u09_ph1_2', 'Unit 9 — Phonetics Ex 1 (2/10): Write I or Y to complete the word.', 'E __ E S', 'EYES', { imageSlug: 'u09_eyes', imageCaption: 'Đôi mắt' }),
  gsLetterBlank(U9_PH, 'ta_gs_u09_ph1_3', 'Unit 9 — Phonetics Ex 1 (3/10): Write I or Y to complete the word.', 'F __ V E', 'FIVE', { imageSlug: 'u09_five', imageCaption: 'Số 5' }),
  gsLetterBlank(U9_PH, 'ta_gs_u09_ph1_4', 'Unit 9 — Phonetics Ex 1 (4/10): Write I or Y to complete the word.', 'G __ V E', 'GIVE', { imageSlug: 'u09_give', imageCaption: 'Tặng / đưa cho' }),
  gsLetterBlank(U9_PH, 'ta_gs_u09_ph1_5', 'Unit 9 — Phonetics Ex 1 (5/10): Write I or Y to complete the word.', 'F L __', 'FLY', { imageSlug: 'u09_fly', imageCaption: 'Chim đang bay' }),
  gsLetterBlank(U9_PH, 'ta_gs_u09_ph1_6', 'Unit 9 — Phonetics Ex 1 (6/10): Write I or Y to complete the word.', 'R __ N G', 'RING', { imageSlug: 'u09_ring', imageCaption: 'Chiếc nhẫn' }),
  gsLetterBlank(U9_PH, 'ta_gs_u09_ph1_7', 'Unit 9 — Phonetics Ex 1 (7/10): Write I or Y to complete the word.', 'R __ V E R', 'RIVER', { imageSlug: 'u09_river', imageCaption: 'Con sông' }),
  gsLetterBlank(U9_PH, 'ta_gs_u09_ph1_8', 'Unit 9 — Phonetics Ex 1 (8/10): Write I or Y to complete the word.', 'D E N __', 'DENY', { imageSlug: 'u09_deny', imageCaption: 'Từ chối' }),
  gsLetterBlank(U9_PH, 'ta_gs_u09_ph1_9', 'Unit 9 — Phonetics Ex 1 (9/10): Write I or Y to complete the word.', 'S K __', 'SKY', { imageSlug: 'u09_sky', imageCaption: 'Bầu trời' }),
  gsLetterBlank(U9_PH, 'ta_gs_u09_ph1_10', 'Unit 9 — Phonetics Ex 1 (10/10): Write I or Y to complete the word.', 'W __ N T E R', 'WINTER', { imageSlug: 'u09_winter', imageCaption: 'Mùa đông' }),

  // Phonetics Ex 2: /ɪ/ vs /aɪ/
  gsDragSort(
    U9_PH,
    'ta_gs_u09_ph2',
    'Unit 9 — Phonetics Ex 2: Match each word with its sound (/ɪ/ or /aɪ/).',
    'Kéo thả từng từ vào nhóm phát âm /ɪ/ hoặc /aɪ/.',
    [
      { id: 'z_short_i', label: 'Âm /ɪ/', words: ['bill', 'sister', 'big'] },
      { id: 'z_ai', label: 'Âm /aɪ/', words: ['white', 'buy', 'die'] },
    ],
  ),

  // Phonetics Ex 3: Different sound
  gsMc(U9_PH, 'ta_gs_u09_ph3_1', 'Unit 9 — Phonetics Ex 3 (1/5): Find the word which has a different sound in the part underlined.', [['a', 'l<u>ie</u>'], ['b', 'p<u>ie</u>'], ['c', 'p<u>i</u>nk'], ['d', 't<u>ie</u>']], 'c', '"pink" phát âm /ɪ/, các từ còn lại phát âm /aɪ/.'),
  gsMc(U9_PH, 'ta_gs_u09_ph3_2', 'Unit 9 — Phonetics Ex 3 (2/5): Find the word which has a different sound in the part underlined.', [['a', 'k<u>i</u>ss'], ['b', 'sk<u>y</u>'], ['c', 'r<u>i</u>ng'], ['d', 'l<u>i</u>ttle']], 'b', '"sky" phát âm /aɪ/, các từ còn lại phát âm /ɪ/.'),
  gsMc(U9_PH, 'ta_gs_u09_ph3_3', 'Unit 9 — Phonetics Ex 3 (3/5): Find the word which has a different sound in the part underlined.', [['a', 'g<u>y</u>m'], ['b', 's<u>y</u>mbol'], ['c', 't<u>y</u>pical'], ['d', 'cr<u>y</u>']], 'd', '"cry" phát âm /aɪ/, các từ còn lại phát âm /ɪ/.'),
  gsMc(U9_PH, 'ta_gs_u09_ph3_4', 'Unit 9 — Phonetics Ex 3 (4/5): Find the word which has a different sound in the part underlined.', [['a', 'r<u>i</u>ch'], ['b', 'r<u>igh</u>t'], ['c', 'fl<u>igh</u>t'], ['d', 'ton<u>igh</u>t']], 'a', '"rich" phát âm /ɪ/, các từ còn lại phát âm /aɪ/.'),
  gsMc(U9_PH, 'ta_gs_u09_ph3_5', 'Unit 9 — Phonetics Ex 3 (5/5): Find the word which has a different sound in the part underlined.', [['a', 'g<u>ui</u>tar'], ['b', 'appl<u>y</u>'], ['c', 'b<u>ui</u>ld'], ['d', 'bisc<u>ui</u>t']], 'b', '"apply" phát âm /aɪ/, các từ còn lại phát âm /ɪ/.'),

  // Vocab Ex 1: Pictures
  gsLetterBlank(U9_VC, 'ta_gs_u09_vc1_1', 'Unit 9 — Vocabulary Ex 1 (1/6): Look at the picture and complete the word.', 'S __ __ __ __ __', 'SPORTS', { imageSlug: 'u09_sports', imageCaption: 'Các môn thể thao' }),
  gsLetterBlank(U9_VC, 'ta_gs_u09_vc1_2', 'Unit 9 — Vocabulary Ex 1 (2/6): Look at the picture and complete the word.', 'P __ __ __ __', 'PLANE', { imageSlug: 'u09_plane', imageCaption: 'Máy bay' }),
  gsLetterBlank(U9_VC, 'ta_gs_u09_vc1_3', 'Unit 9 — Vocabulary Ex 1 (3/6): Look at the picture and complete the word.', 'G __ __', 'GYM', { imageSlug: 'u09_gym', imageCaption: 'Phòng thể chất' }),
  gsLetterBlank(U9_VC, 'ta_gs_u09_vc1_4', 'Unit 9 — Vocabulary Ex 1 (4/6): Nhìn tranh minh họa và điền các chữ cái còn thiếu.', 'P __ __ __ __ __ __', 'PICTURE', { imageSlug: 'u09_picture', imageCaption: 'Bức tranh' }),
  gsLetterBlank(U9_VC, 'ta_gs_u09_vc1_5', 'Unit 9 — Vocabulary Ex 1 (5/6): Look at the picture and complete the word.', 'V __ __ __ __ __ __ __ __ __', 'VOLLEYBALL', { imageSlug: 'u09_volleyball', imageCaption: 'Bóng chuyền' }),
  gsLetterBlank(U9_VC, 'ta_gs_u09_vc1_6', 'Unit 9 — Vocabulary Ex 1 (6/6): Look at the picture and complete the word.', 'B __ __ __ __ __ __ __ __ __', 'BASKETBALL', { imageSlug: 'u09_basketball', imageCaption: 'Bóng rổ' }),

  // Vocab Ex 2: Reorder letters
  gsFill(
    U9_VC,
    'ta_gs_u09_vc2',
    'Unit 9 — Vocabulary Ex 2: Reorder the letters to make the correct words.',
    [
      { label: '1. U-R-N →', answer: 'RUN' },
      { label: '2. A-B-L-L →', answer: 'BALL' },
      { label: '3. I-P-T-C-R-E-U →', answer: 'PICTURE' },
      { label: '4. W-N-E-H →', answer: 'WHEN' },
      { label: '5. S-O-P-T-R →', answer: 'SPORT' },
      { label: '6. A-R-E-C →', answer: 'RACE' },
      { label: '7. A-M-G-E →', answer: 'GAME' },
      { label: '8. A-D-Y →', answer: 'DAY' },
      { label: '9. K-I-L-E →', answer: 'LIKE' },
      { label: '10. L-V-E-O →', answer: 'LOVE' },
    ],
  ),

  // Grammar Ex 1: Circle correct answers
  gsMc(U9_GR, 'ta_gs_u09_gr1_1', 'Unit 9 — Grammar Ex 1 (1/10): Is your ___ day in May? - No, it isn’t. It’s in April.', [['a', 'sports'], ['b', 'sport']], 'a', 'Cụm từ cố định "sports day".'),
  gsMc(U9_GR, 'ta_gs_u09_gr1_2', 'Unit 9 — Grammar Ex 1 (2/10): Is your sports ___ in June? - Yes, it is.', [['a', 'day'], ['b', 'date']], 'a', '"sports day".'),
  gsMc(U9_GR, 'ta_gs_u09_gr1_3', 'Unit 9 — Grammar Ex 1 (3/10): Is your sports day in April? - ___, it isn’t. It’s in June.', [['a', 'No'], ['b', 'Yes']], 'a', 'Có "it isn’t" nên dùng "No".'),
  gsMc(U9_GR, 'ta_gs_u09_gr1_4', 'Unit 9 — Grammar Ex 1 (4/10): ___ your sports day in August? - No, it isn’t. It’s in July.', [['a', 'Is'], ['b', 'Are']], 'a', '"your sports day" là số ít nên dùng "Is".'),
  gsMc(U9_GR, 'ta_gs_u09_gr1_5', 'Unit 9 — Grammar Ex 1 (5/10): Is your sports day ___ February? - No, it isn’t. It’s in May.', [['a', 'on'], ['b', 'in']], 'b', 'Trước tháng dùng giới từ "in".'),
  gsMc(U9_GR, 'ta_gs_u09_gr1_6', 'Unit 9 — Grammar Ex 1 (6/10): When’s your sports day? - It’s ___ September.', [['a', 'in'], ['b', 'at']], 'a', 'Trước tháng dùng "in".'),
  gsMc(U9_GR, 'ta_gs_u09_gr1_7', 'Unit 9 — Grammar Ex 1 (7/10): ___ your sports day? - It’s in December.', [['a', "When's"], ['b', "What's"]], 'a', 'Hỏi khi nào dùng "When’s".'),
  gsMc(U9_GR, 'ta_gs_u09_gr1_8', 'Unit 9 — Grammar Ex 1 (8/10): ___ sports day is in November.', [['a', 'We'], ['b', 'Our']], 'b', 'Trước danh từ dùng tính từ sở hữu "Our".'),
  gsMc(U9_GR, 'ta_gs_u09_gr1_9', 'Unit 9 — Grammar Ex 1 (9/10): The ___ play basketball.', [['a', 'girls'], ['b', 'girl']], 'a', 'Động từ nguyên mẫu "play" nên chủ ngữ số nhiều "girls".'),
  gsMc(U9_GR, 'ta_gs_u09_gr1_10', 'Unit 9 — Grammar Ex 1 (10/10): The boys ___ badminton.', [['a', 'play'], ['b', 'plays']], 'a', '"The boys" số nhiều nên dùng "play".'),

  // Grammar Ex 2: MCQs
  gsMc(U9_GR, 'ta_gs_u09_gr2_1', 'Unit 9 — Grammar Ex 2 (1/10): When’s your sports day? - It’s ___ November.', [['a', 'in'], ['b', 'on'], ['c', 'at'], ['d', 'with']], 'a', 'Trước tháng dùng "in".'),
  gsMc(U9_GR, 'ta_gs_u09_gr2_2', 'Unit 9 — Grammar Ex 2 (2/10): Is your sports day in February? - No, it ___. It’s in May.', [['a', "aren't"], ['b', "isn't"], ['c', 'are not'], ['d', 'am not']], 'b', 'No, it isn’t.'),
  gsMc(U9_GR, 'ta_gs_u09_gr2_3', 'Unit 9 — Grammar Ex 2 (3/10): ___ your sports day? - It’s in September.', [['a', "What's"], ['b', 'How often'], ['c', 'Where'], ['d', "When's"]], 'd', 'Hỏi khi nào: "When’s your sports day?".'),
  gsMc(U9_GR, 'ta_gs_u09_gr2_4', 'Unit 9 — Grammar Ex 2 (4/10): When’s your sports ___? - It’s in December.', [['a', 'day'], ['b', 'date'], ['c', 'days'], ['d', 'dais']], 'a', 'sports day.'),
  gsMc(U9_GR, 'ta_gs_u09_gr2_5', 'Unit 9 — Grammar Ex 2 (5/10): ___ sports day is in November.', [['a', 'They'], ['b', 'Our'], ['c', 'I'], ['d', 'You']], 'b', 'Tính từ sở hữu "Our".'),
  gsMc(U9_GR, 'ta_gs_u09_gr2_6', 'Unit 9 — Grammar Ex 2 (6/10): The girls ___ basketball.', [['a', 'plays'], ['b', 'plais'], ['c', 'play'], ['d', 'playes']], 'c', '"The girls" số nhiều nên dùng "play".'),
  gsMc(U9_GR, 'ta_gs_u09_gr2_7', 'Unit 9 — Grammar Ex 2 (7/10): The ___ play badminton.', [['a', 'boys'], ['b', 'boies'], ['c', 'boyes'], ['d', 'boy']], 'a', 'Số nhiều của "boy" là "boys".'),
  gsMc(U9_GR, 'ta_gs_u09_gr2_8', 'Unit 9 — Grammar Ex 2 (8/10): ___ that? - It’s a picture of our sports day.', [['a', 'Who'], ['b', "What's"], ['c', 'Which'], ['d', 'What']], 'b', 'What’s that?'),
  gsMc(U9_GR, 'ta_gs_u09_gr2_9', 'Unit 9 — Grammar Ex 2 (9/10): ___ like July.', [['a', 'She'], ['b', 'It'], ['c', 'He'], ['d', 'I']], 'd', 'Động từ nguyên mẫu "like" đi với "I".'),
  gsMc(U9_GR, 'ta_gs_u09_gr2_10', 'Unit 9 — Grammar Ex 2 (10/10): Is ___ sports day in August? - No, it isn’t. It’s in July.', [['a', 'she'], ['b', 'he'], ['c', 'your'], ['d', 'they']], 'c', 'Tính từ sở hữu "your".'),

  // Grammar Ex 3: Mistakes
  gsFill(
    U9_GR,
    'ta_gs_u09_gr3',
    'Unit 9 — Grammar Ex 3: Find and correct the mistake in each sentence.',
    [
      { label: '1. Is your sports day in August? - No, it is. It’s in July.', answer: "it is -> it isn't", accepted: ["isn't", "it isn't", "is -> isn't", "it is → it isn't"] },
      { label: '2. Is your sports day in April? - Yes, it isn’t. It’s in June.', answer: 'Yes -> No', accepted: ['No', 'Yes → No'] },
      { label: '3. Are your sports day in February? - No, it isn’t. It’s in May.', answer: 'Are -> Is', accepted: ['Is', 'Are → Is'] },
      { label: '4. What’s that? - It’s an picture of our sports day.', answer: 'an -> a', accepted: ['a', 'an → a'] },
      { label: '5. When’s your sports dais? - It’s in December.', answer: 'dais -> day', accepted: ['day', 'dais → day'] },
      { label: '6. Our sports day are in February.', answer: 'are -> is', accepted: ['is', 'are → is', 'are -> in'] },
      { label: '7. I birthday is in July.', answer: 'I -> My', accepted: ['My', 'I → My'] },
      { label: '8. The sports day is in an school gym.', answer: 'an -> the', accepted: ['the', 'a', 'an → the'] },
      { label: '9. We sports day is in February.', answer: 'We -> Our', accepted: ['Our', 'We → Our'] },
      { label: '10. The girls plaies basketball.', answer: 'plaies -> play', accepted: ['play', 'plaies → play'] },
    ],
  ),

  // Reading Ex 1: Word box cloze
  gsFill(
    U9_RD,
    'ta_gs_u09_rd1',
    'Unit 9 — Reading Ex 1: Fill in the blanks with the suitable words in the box.',
    [
      { label: '(1)', answer: 'Sports' },
      { label: '(2)', answer: 'play' },
      { label: '(3)', answer: 'are' },
      { label: '(4)', answer: 'have' },
      { label: '(5)', answer: 'friends' },
    ],
    {
      expression: 'Word box: friends | play | are | have | Sports',
      contextPassage:
        '(1) ___ Day is a special day at school where students get to (2) ___ lots of different games and have fun doing physical activities. There (3) ___ races, relays, and even games like tug-of-war. Everyone gets a chance to play and (4) ___ fun, and parents come to watch and cheer us on. It’s a great way to stay active and healthy, while also having fun with our (5) ___.',
    },
  ),

  // Reading Ex 2: Circle correct answers
  ...[
    ['1', 'Our sports day is in ___.', [['a', 'January'], ['b', 'February']], 'a', 'Câu đầu: "Our sports day is in January."'],
    ['2', 'We run races, jump over hurdles, throw balls, and even ___.', [['a', 'play in teams'], ['b', 'come in teams']], 'a', '"and even play in teams."'],
    ['3', 'It’s a great way to ___ everything we’ve learned about being active and healthy.', [['a', 'get off'], ['b', 'show off']], 'b', '"show off everything we’ve learned..."'],
    ['4', 'We get to cheer each other on and show good ___.', [['a', 'sportswomanship'], ['b', 'sportsmanship']], 'b', '"show good sportsmanship."'],
    ['5', 'It’s a day we look forward to all ___ long!', [['a', 'year'], ['b', 'month']], 'a', '"all year long!"'],
  ].map(([num, q, opts, ans, exp]) =>
    gsMc(
      U9_RD,
      `ta_gs_u09_rd2_${num}`,
      `Unit 9 — Reading Ex 2 (${num}/5): ${q}`,
      opts as [string, string][],
      ans as string,
      exp as string,
      {
        difficulty: 'van_dung',
        contextPassage:
          'Our sports day is in January. It is a very exciting day when we play lots of games and have lots of fun! We run races, jump over hurdles, throw balls, and even play in teams. It’s a great way to show off everything we’ve learned about being active and healthy. We get to cheer each other on and show good sportsmanship. It’s a day we look forward to all year long!',
      },
    ),
  ),

  // Writing Ex 1: Task 1 & Task 2
  gsFill(
    U9_WR,
    'ta_gs_u09_wr1_t1',
    'Unit 9 — Writing Ex 1 (Task 1): Write questions and answers. (Model: April ✓ → Is your sports day in April? - Yes, it is.)',
    [
      { label: '2. May ✓', answer: 'Is your sports day in May? - Yes, it is.' },
      { label: '3. April ✗ / June ✓', answer: "Is your sports day in April? - No, it isn't. It's in June." },
      { label: '4. August ✗ / July ✓', answer: "Is your sports day in August? - No, it isn't. It's in July." },
      { label: '5. June ✓', answer: 'Is your sports day in June? - Yes, it is.' },
    ],
  ),
  gsFill(
    U9_WR,
    'ta_gs_u09_wr1_t2',
    'Unit 9 — Writing Ex 1 (Task 2): Write questions and answers. (Model: October → When’s your sports day? - It’s in October.)',
    [
      { label: '7. September', answer: "When's your sports day? - It's in September.", accepted: ['When is your sports day? - It is in September.'] },
      { label: '8. November', answer: "When's your sports day? - It's in November.", accepted: ['When is your sports day? - It is in November.'] },
      { label: '9. December', answer: "When's your sports day? - It's in December.", accepted: ['When is your sports day? - It is in December.'] },
      { label: '10. January', answer: "When's your sports day? - It's in January.", accepted: ['When is your sports day? - It is in January.'] },
    ],
  ),

  // Writing Ex 2: Reorder sentences
  gsOrder(U9_WR, 'ta_gs_u09_wr2_1', 'Unit 9 — Writing Ex 2 (1/10): Reorder the words/phrases to make a complete sentence.', ['that?', "What's", '-', 'day.', "It's", 'a picture of', 'our', 'sports'], "What's that? - It's a picture of our sports day."),
  gsOrder(U9_WR, 'ta_gs_u09_wr2_2', 'Unit 9 — Writing Ex 2 (2/10): Reorder the words/phrases to make a complete sentence.', ['Our', 'November.', 'sports', 'is in', 'day'], 'Our sports day is in November.'),
  gsOrder(U9_WR, 'ta_gs_u09_wr2_3', 'Unit 9 — Writing Ex 2 (3/10): Reorder the words/phrases to make a complete sentence.', ['day', 'Is', 'in', 'your', 'April?', 'sports', '-', 'it', 'is.', 'Yes,'], 'Is your sports day in April? - Yes, it is.'),
  gsOrder(U9_WR, 'ta_gs_u09_wr2_4', 'Unit 9 — Writing Ex 2 (4/10): Reorder the words/phrases to make a complete sentence.', ['your', 'Is', 'sports day in', 'too?', 'May', '-', "No, it isn't. It's in April."], "Is your sports day in May too? - No, it isn't. It's in April."),
  gsOrder(U9_WR, 'ta_gs_u09_wr2_5', 'Unit 9 — Writing Ex 2 (5/10): Reorder the words/phrases to make a complete sentence.', ['that?', "What's", '-', 'a picture of', 'sports', "It's", 'day.', 'our'], "What's that? - It's a picture of our sports day."),
  gsOrder(U9_WR, 'ta_gs_u09_wr2_6', 'Unit 9 — Writing Ex 2 (6/10): Reorder the words/phrases to make a complete sentence.', ['gym.', 'The', 'school', 'sports day is in the'], 'The sports day is in the school gym.'),
  gsOrder(U9_WR, 'ta_gs_u09_wr2_7', 'Unit 9 — Writing Ex 2 (7/10): Reorder the words/phrases to make a complete sentence.', ['boys', 'badminton.', 'play', 'The'], 'The boys play badminton.'),
  gsOrder(U9_WR, 'ta_gs_u09_wr2_8', 'Unit 9 — Writing Ex 2 (8/10): Reorder the words/phrases to make a complete sentence.', ['day?', 'your', "When's", 'sports', '-', 'in', 'September.', "It's"], "When's your sports day? - It's in September."),
  gsOrder(U9_WR, 'ta_gs_u09_wr2_9', 'Unit 9 — Writing Ex 2 (9/10): Reorder the words/phrases to make a complete sentence.', ['sports', 'Is', 'day', 'July?', 'in', 'your', '-', 'it', 'in', "isn't.", 'March.', 'No,', "It's"], "Is your sports day in July? - No, it isn't. It's in March."),
  gsOrder(U9_WR, 'ta_gs_u09_wr2_10', 'Unit 9 — Writing Ex 2 (10/10): Reorder the words/phrases to make a complete sentence.', ['day', 'Our', 'is in May.', 'sports', 'many', 'We', 'sports and games.', 'play', '-', 'I', 'sports.', 'Great!', 'like'], 'Our sports day is in May. We play many sports and games. - Great! I like sports.'),
];

// ============================================================================
// UNIT 10: OUR SUMMER HOLIDAYS
// ============================================================================
const U10_PH: GsScope = { topicId: 'ta_gs_u10', lessonId: 'ta_gs_u10_phonetics', examIds: ['ta_gs_exam_u10'] };
const U10_VC: GsScope = { topicId: 'ta_gs_u10', lessonId: 'ta_gs_u10_vocab', examIds: ['ta_gs_exam_u10'] };
const U10_GR: GsScope = { topicId: 'ta_gs_u10', lessonId: 'ta_gs_u10_grammar', examIds: ['ta_gs_exam_u10'] };
const U10_RD: GsScope = { topicId: 'ta_gs_u10', lessonId: 'ta_gs_u10_reading', examIds: ['ta_gs_exam_u10'] };
const U10_WR: GsScope = { topicId: 'ta_gs_u10', lessonId: 'ta_gs_u10_writing', examIds: ['ta_gs_exam_u10'] };

const UNIT10_QUESTIONS: GsQuestionList = [
  // Phonetics Ex 1: Write E or A
  gsLetterBlank(U10_PH, 'ta_gs_u10_ph1_1', 'Unit 10 — Phonetics Ex 1 (1/10): Write E or A to complete the word.', '__ I R', 'AIR', { imageSlug: 'u10_air', imageCaption: 'Không khí / làn gió' }),
  gsLetterBlank(U10_PH, 'ta_gs_u10_ph1_2', 'Unit 10 — Phonetics Ex 1 (2/10): Write E or A to complete the word.', '__ __ R T H', 'EARTH', { imageSlug: 'u10_earth', imageCaption: 'Trái Đất' }),
  gsLetterBlank(U10_PH, 'ta_gs_u10_ph1_3', 'Unit 10 — Phonetics Ex 1 (3/10): Write E or A to complete the word.', 'L __ __ R N', 'LEARN', { imageSlug: 'u10_learn', imageCaption: 'Học tập' }),
  gsLetterBlank(U10_PH, 'ta_gs_u10_ph1_4', 'Unit 10 — Phonetics Ex 1 (4/10): Write E or A to complete the word.', 'B __ __ R', 'BEAR', { imageSlug: 'u10_bear', imageCaption: 'Chú gấu bông' }),
  gsLetterBlank(U10_PH, 'ta_gs_u10_ph1_5', 'Unit 10 — Phonetics Ex 1 (5/10): Write E or A to complete the word.', 'C H __ I R', 'CHAIR', { imageSlug: 'u10_chair', imageCaption: 'Cái ghế' }),
  gsLetterBlank(U10_PH, 'ta_gs_u10_ph1_6', 'Unit 10 — Phonetics Ex 1 (6/10): Write E or A to complete the word.', 'S __ __ R C H', 'SEARCH', { imageSlug: 'u10_search', imageCaption: 'Tìm kiếm với kính lúp' }),
  gsLetterBlank(U10_PH, 'ta_gs_u10_ph1_7', 'Unit 10 — Phonetics Ex 1 (7/10): Write E or A to complete the word.', 'F __ I R Y', 'FAIRY', { imageSlug: 'u10_fairy', imageCaption: 'Cô tiên nhỏ' }),
  gsLetterBlank(U10_PH, 'ta_gs_u10_ph1_8', 'Unit 10 — Phonetics Ex 1 (8/10): Write E or A to complete the word.', 'C __ R __ M I C S', 'CERAMICS', { imageSlug: 'u10_ceramics', imageCaption: 'Đồ gốm sứ' }),
  gsLetterBlank(U10_PH, 'ta_gs_u10_ph1_9', 'Unit 10 — Phonetics Ex 1 (9/10): Write E or A to complete the word.', '__ __ R L Y', 'EARLY', { imageSlug: 'u10_early', imageCaption: 'Thức dậy sớm' }),
  gsLetterBlank(U10_PH, 'ta_gs_u10_ph1_10', 'Unit 10 — Phonetics Ex 1 (10/10): Write E or A to complete the word.', 'T __ R M', 'TERM', { imageSlug: 'u10_term', imageCaption: 'Học kì / kế hoạch' }),

  // Phonetics Ex 2: /ɜː/ vs /eə/
  gsDragSort(
    U10_PH,
    'ta_gs_u10_ph2',
    'Unit 10 — Phonetics Ex 2: Match each word with its sound (/ɜː/ or /eə/).',
    'Kéo thả từng từ vào nhóm phát âm /ɜː/ hoặc /eə/.',
    [
      { id: 'z_er', label: 'Âm /ɜː/', words: ['bird', 'word', 'prefer'] },
      { id: 'z_ea', label: 'Âm /eə/', words: ['area', 'wear', 'bare'] },
    ],
  ),

  // Phonetics Ex 3: Different sound
  gsMc(U10_PH, 'ta_gs_u10_ph3_1', 'Unit 10 — Phonetics Ex 3 (1/5): Find the word which has a different sound in the part underlined.', [['a', '<u>are</u>'], ['b', 'prep<u>are</u>'], ['c', 'st<u>are</u>'], ['d', 'f<u>are</u>']], 'a', '"are" phát âm /ɑː/, các từ còn lại phát âm /eə/.'),
  gsMc(U10_PH, 'ta_gs_u10_ph3_2', 'Unit 10 — Phonetics Ex 3 (2/5): Find the word which has a different sound in the part underlined.', [['a', 'v<u>er</u>b'], ['b', 'p<u>er</u>son'], ['c', 'pref<u>er</u>'], ['d', 'm<u>is</u>s']], 'd', '"miss" phát âm /ɪ/, các từ còn lại phát âm /ɜː/.'),
  gsMc(U10_PH, 'ta_gs_u10_ph3_3', 'Unit 10 — Phonetics Ex 3 (3/5): Find the word which has a different sound in the part underlined.', [['a', 'sh<u>ir</u>t'], ['b', 'd<u>ir</u>t'], ['c', 'b<u>ir</u>thday'], ['d', 'earl<u>y</u>']], 'd', '"early" gạch chân phần -y /i/, các từ còn lại phát âm /ɜː/.'),
  gsMc(U10_PH, 'ta_gs_u10_ph3_4', 'Unit 10 — Phonetics Ex 3 (4/5): Find the word which has a different sound in the part underlined.', [['a', 'w<u>ear</u>'], ['b', '<u>ear</u>'], ['c', 'b<u>ear</u>'], ['d', 'sw<u>ear</u>']], 'b', '"ear" phát âm /ɪə/, các từ còn lại phát âm /eə/.'),
  gsMc(U10_PH, 'ta_gs_u10_ph3_5', 'Unit 10 — Phonetics Ex 3 (5/5): Find the word which has a different sound in the part underlined.', [['a', 'h<u>air</u>'], ['b', 'p<u>air</u>'], ['c', 'res<u>u</u>lt'], ['d', 'st<u>air</u>s']], 'c', '"result" phát âm /ʌ/, các từ còn lại phát âm /eə/.'),

  // Vocab Ex 1: Pictures
  gsLetterBlank(U10_VC, 'ta_gs_u10_vc1_1', 'Unit 10 — Vocabulary Ex 1 (1/6): Look at the picture and complete the word.', 'C __ __ __ __ __ __ __ __ __ __', 'COUNTRYSIDE', { imageSlug: 'u10_countryside', imageCaption: 'Miền quê' }),
  gsLetterBlank(U10_VC, 'ta_gs_u10_vc1_2', 'Unit 10 — Vocabulary Ex 1 (2/6): Look at the picture and complete the word.', 'M __ __ __ __ __ __ __', 'MOUNTAIN', { imageSlug: 'u06_mountain', imageCaption: 'Ngọn núi' }),
  gsLetterBlank(U10_VC, 'ta_gs_u10_vc1_3', 'Unit 10 — Vocabulary Ex 1 (3/6): Look at the picture and complete the word.', 'Z __ __', 'ZOO', { imageSlug: 'u07_zoo', imageCaption: 'Sở thú' }),
  gsLetterBlank(U10_VC, 'ta_gs_u10_vc1_4', 'Unit 10 — Vocabulary Ex 1 (4/6): Look at the picture and complete the word.', 'C __ __ __ __ __ __ __', 'CAMPSITE', { imageSlug: 'u10_campsite', imageCaption: 'Khu cắm trại' }),
  gsLetterBlank(U10_VC, 'ta_gs_u10_vc1_5', 'Unit 10 — Vocabulary Ex 1 (5/6): Look at the picture and complete the word.', 'B __ __ __ __', 'BEACH', { imageSlug: 'u10_beach', imageCaption: 'Bãi biển' }),
  gsLetterBlank(U10_VC, 'ta_gs_u10_vc1_6', 'Unit 10 — Vocabulary Ex 1 (6/6): Look at the picture and complete the word.', 'S __ __ __ __ __ __ __ __ __ __', 'SUPERMARKET', { imageSlug: 'u10_supermarket', imageCaption: 'Siêu thị' }),

  // Vocab Ex 2: Reorder letters
  gsFill(
    U10_VC,
    'ta_gs_u10_vc2',
    'Unit 10 — Vocabulary Ex 2: Reorder the letters to make the correct words.',
    [
      { label: '1. U-S-M-E-M-R →', answer: 'SUMMER' },
      { label: '2. A-T-L-S →', answer: 'LAST' },
      { label: '3. S-Y-E →', answer: 'YES' },
      { label: '4. E-A-C-B-H →', answer: 'BEACH' },
      { label: '5. T-K-O-Y-O →', answer: 'TOKYO' },
      { label: '6. D-O-H-A-Y-I-L →', answer: 'HOLIDAY' },
      { label: '7. E-G-A-T-R →', answer: 'GREAT' },
      { label: '8. W-E-K-N-E-D-E →', answer: 'WEEKEND' },
      { label: '9. D-L-O-N-O-N →', answer: 'LONDON' },
      { label: '10. I-C-Y-T →', answer: 'CITY' },
    ],
  ),

  // Vocab Ex 3: Match 10 pictures with correct phrases
  gsMatch(
    U10_VC,
    'ta_gs_u10_vc3',
    'Unit 10 — Vocabulary Ex 3: Match the pictures with the correct phrases.',
    [
      { leftText: 'Picture 1', leftImageSlug: 'u07_zoo', rightText: 'at the zoo' },
      { leftText: 'Picture 2', leftImageSlug: 'u10_library', rightText: 'in the school library' },
      { leftText: 'Picture 3', leftImageSlug: 'u10_get_up', rightText: 'get up' },
      { leftText: 'Picture 4', leftImageSlug: 'u10_water_flowers', rightText: 'water flowers' },
      { leftText: 'Picture 5', leftImageSlug: 'u10_wash_hands', rightText: 'wash hands' },
      { leftText: 'Picture 6', leftImageSlug: 'u10_at_school', rightText: 'at school' },
      { leftText: 'Picture 7', leftImageSlug: 'u10_at_home', rightText: 'at home' },
      { leftText: 'Picture 8', leftImageSlug: 'u10_on_beach', rightText: 'on the beach' },
      { leftText: 'Picture 9', leftImageSlug: 'u10_last_night', rightText: 'last night' },
      { leftText: 'Picture 10', leftImageSlug: 'u10_paint_picture', rightText: 'paint a picture' },
    ],
    { leftColumnTitle: 'Tranh minh họa', rightColumnTitle: 'Cụm từ tiếng Anh' },
  ),

  // Grammar Ex 1: was / were
  gsFill(
    U10_GR,
    'ta_gs_u10_gr1',
    'Unit 10 — Grammar Ex 1: Fill in the blanks with "was" or "were".',
    [
      { label: '1. Anna ___ very happy last night.', answer: 'was' },
      { label: '2. The dog ___ in the living room this morning.', answer: 'was' },
      { label: '3. My dad and my brother ___ at my grandparent’s house.', answer: 'were' },
      { label: '4. The women ___ at the shopping mall yesterday.', answer: 'were' },
      { label: '5. Last summer, my family ___ on a vacation.', answer: 'was' },
      { label: '6. I ___ very tired because I didn’t sleep.', answer: 'was' },
      { label: '7. The book ___ on the shelf.', answer: 'was' },
      { label: '8. Tom ___ born in December.', answer: 'was' },
      { label: '9. Jackie and Sam ___ so busy.', answer: 'were' },
      { label: '10. The Maths test ___ too difficult.', answer: 'was' },
    ],
  ),

  // Grammar Ex 2: Circle correct answers
  gsMc(U10_GR, 'ta_gs_u10_gr2_1', 'Unit 10 — Grammar Ex 2 (1/10): The bay ___ beautiful.', [['a', 'were'], ['b', 'was']], 'b', '"The bay" số ít nên dùng "was".'),
  gsMc(U10_GR, 'ta_gs_u10_gr2_2', 'Unit 10 — Grammar Ex 2 (2/10): ___ you at the zoo last weekend? - Yes, I was.', [['a', 'Was'], ['b', 'Were']], 'b', 'Chủ ngữ "you" đi với "Were".'),
  gsMc(U10_GR, 'ta_gs_u10_gr2_3', 'Unit 10 — Grammar Ex 2 (3/10): Were you at the campsite last weekend? - ___, I was.', [['a', 'No'], ['b', 'Yes']], 'b', 'Khẳng định "I was" nên dùng "Yes".'),
  gsMc(U10_GR, 'ta_gs_u10_gr2_4', 'Unit 10 — Grammar Ex 2 (4/10): Where were you last summer? - I ___ in Tokyo.', [['a', 'was'], ['b', 'were']], 'a', 'Chủ ngữ "I" dùng "was".'),
  gsMc(U10_GR, 'ta_gs_u10_gr2_5', 'Unit 10 — Grammar Ex 2 (5/10): ___ were you last summer? - I was in Sydney.', [['a', 'What'], ['b', 'Where']], 'b', 'Hỏi địa điểm dùng "Where".'),
  gsMc(U10_GR, 'ta_gs_u10_gr2_6', 'Unit 10 — Grammar Ex 2 (6/10): Last summer, I was on holiday ___ London.', [['a', 'on'], ['b', 'in']], 'b', 'Trước tên thành phố dùng "in".'),
  gsMc(U10_GR, 'ta_gs_u10_gr2_7', 'Unit 10 — Grammar Ex 2 (7/10): ___ holiday was very nice!', [['a', 'My'], ['b', 'I']], 'a', 'Trước danh từ "holiday" dùng "My".'),
  gsMc(U10_GR, 'ta_gs_u10_gr2_8', 'Unit 10 — Grammar Ex 2 (8/10): ___ food was excellent.', [['a', 'A'], ['b', 'The']], 'b', '"food" không đếm được, xác định nên dùng "The".'),
  gsMc(U10_GR, 'ta_gs_u10_gr2_9', 'Unit 10 — Grammar Ex 2 (9/10): ___ was in the countryside last weekend. - That’s great!', [['a', 'I'], ['b', 'They']], 'a', 'Động từ "was" đi với "I".'),
  gsMc(U10_GR, 'ta_gs_u10_gr2_10', 'Unit 10 — Grammar Ex 2 (10/10): The city was ___.', [['a', 'busy'], ['b', 'busyer']], 'a', 'Câu miêu tả dùng tính từ gốc "busy".'),

  // Grammar Ex 3: MCQs
  gsMc(U10_GR, 'ta_gs_u10_gr3_1', 'Unit 10 — Grammar Ex 3 (1/10): ___ you at the campsite last weekend? - Yes, I was.', [['a', 'Are'], ['b', 'Were'], ['c', 'Is'], ['d', 'Was']], 'b', 'Quá khứ với chủ ngữ "you" dùng "Were".'),
  gsMc(U10_GR, 'ta_gs_u10_gr3_2', 'Unit 10 — Grammar Ex 3 (2/10): ___ were you last summer? - I was in Tokyo.', [['a', 'What'], ['b', 'When'], ['c', 'How'], ['d', 'Where']], 'd', 'Hỏi địa điểm dùng "Where".'),
  gsMc(U10_GR, 'ta_gs_u10_gr3_3', 'Unit 10 — Grammar Ex 3 (3/10): Where were you last summer? - I was ___ Sydney.', [['a', 'on'], ['b', 'at'], ['c', 'in'], ['d', 'with']], 'c', 'in Sydney.'),
  gsMc(U10_GR, 'ta_gs_u10_gr3_4', 'Unit 10 — Grammar Ex 3 (4/10): Last summer, ___ was on holiday in London.', [['a', 'I'], ['b', 'You'], ['c', 'They'], ['d', 'We']], 'a', '"was" đi với chủ ngữ "I".'),
  gsMc(U10_GR, 'ta_gs_u10_gr3_5', 'Unit 10 — Grammar Ex 3 (5/10): ___ people were friendly.', [['a', 'X'], ['b', 'A'], ['c', 'An'], ['d', 'The']], 'd', 'The people were friendly.'),
  gsMc(U10_GR, 'ta_gs_u10_gr3_6', 'Unit 10 — Grammar Ex 3 (6/10): Last summer, I was on holiday in Ha Long ___.', [['a', 'island'], ['b', 'desert'], ['c', 'Bay'], ['d', 'mountain']], 'c', 'Ha Long Bay (Vịnh Hạ Long).'),
  gsMc(U10_GR, 'ta_gs_u10_gr3_7', 'Unit 10 — Grammar Ex 3 (7/10): Where ___ you last summer? - I was in Bangkok.', [['a', 'do'], ['b', 'were'], ['c', 'was'], ['d', 'did']], 'b', 'Where were you last summer?'),
  gsMc(U10_GR, 'ta_gs_u10_gr3_8', 'Unit 10 — Grammar Ex 3 (8/10): Were you ___ London last summer, Mary? - No, I wasn’t.', [['a', 'at'], ['b', 'to'], ['c', 'on'], ['d', 'in']], 'd', 'in London.'),
  gsMc(U10_GR, 'ta_gs_u10_gr3_9', 'Unit 10 — Grammar Ex 3 (9/10): Were you on the beach last weekend? - No, I ___.', [['a', 'was'], ['b', "wasn't"], ['c', "weren't"], ['d', 'were']], 'b', 'No, I wasn’t.'),
  gsMc(U10_GR, 'ta_gs_u10_gr3_10', 'Unit 10 — Grammar Ex 3 (10/10): The bay ___ beautiful.', [['a', 'was'], ['b', 'is'], ['c', 'to be'], ['d', 'were']], 'a', 'Thì quá khứ đơn trong chủ điểm Unit 10: "The bay was beautiful."'),

  // Grammar Ex 4: Mistakes
  gsFill(
    U10_GR,
    'ta_gs_u10_gr4',
    'Unit 10 — Grammar Ex 4: Find and correct the mistake in each sentence.',
    [
      { label: '1. Last summer, I was on holiday in Ha Long island.', answer: 'island -> Bay', accepted: ['Bay', 'island → Bay'] },
      { label: '2. The people were friend.', answer: 'friend -> friendly', accepted: ['friendly', 'friend → friendly'] },
      { label: '3. My holiday was too nice!', answer: 'too -> very', accepted: ['very', 'too → very'] },
      { label: '4. A food was excellent.', answer: 'A -> The', accepted: ['The', 'A → The'] },
      { label: '5. When were you last summer? - I was in Sydney.', answer: 'When -> Where', accepted: ['Where', 'When → Where'] },
      { label: '6. Was you on the beach yesterday? - Yes, I was.', answer: 'Was -> Were', accepted: ['Were', 'Was → Were'] },
      { label: '7. Were you in London last summer, Mary? - No, I was.', answer: "was -> wasn't", accepted: ["wasn't", 'No -> Yes', "was → wasn't"] },
      { label: '8. I was in the campsite yesterday.', answer: 'in -> at', accepted: ['at', 'in → at'] },
      { label: '9. Where did you last summer? - I was in Tokyo.', answer: 'did -> were', accepted: ['were', 'did → were'] },
      { label: '10. The city was busier.', answer: 'busier -> busy', accepted: ['busy', 'busier → busy'] },
    ],
  ),

  // Reading Ex 1: was / were passage
  gsFill(
    U10_RD,
    'ta_gs_u10_rd1',
    'Unit 10 — Reading Ex 1: Fill in the blanks with "was" or "were".',
    [
      { label: '(1)', answer: 'were' },
      { label: '(2)', answer: 'were' },
      { label: '(3)', answer: 'was' },
      { label: '(4)', answer: 'were' },
      { label: '(5)', answer: 'was' },
    ],
    {
      contextPassage:
        'Yesterday, we (1) ___ at the park playing with our friends. We (2) ___ running around and having so much fun! The Sun (3) ___ shining bright, and the birds were singing. We were so happy to be outside playing on such a beautiful day. After a while, we (4) ___ getting tired, so we sat down on the grass to have a snack. We were eating sandwiches and apples and talking about what we wanted to do next. It (5) ___ a great day at the park!',
    },
  ),

  // Reading Ex 2: Complete conversation
  gsMatch(
    U10_RD,
    'ta_gs_u10_rd2',
    'Unit 10 — Reading Ex 2: Fill in the blanks with the suitable sentence to complete the conversation.',
    [
      { leftText: 'Chỗ trống (1) — John', rightText: 'Hello, Tim. What did you do last weekend?' },
      { leftText: 'Chỗ trống (2) — Tim', rightText: 'I bought some new clothes. I also played tennis. Where were you yesterday?' },
      { leftText: 'Chỗ trống (3) — Tim', rightText: 'Great! What did you do there, John?' },
      { leftText: 'Chỗ trống (4) — Tim', rightText: 'Yes, I did. My friend Jacky and I ate at KFC.' },
      { leftText: 'Chỗ trống (5) — Tim', rightText: 'Yes, we enjoyed our dinner very much.' },
    ],
    {
      contextPassage:
        'John: (1) ___\nTim: I did a lot of things. I went shopping.\nJohn: What did you buy?\nTim: (2) ___\nJohn: I was at the school library.\nTim: (3) ___\nJohn: I borrowed a Geography book. What did you do after your tennis match?\nTim: Well, I went home and took a shower and then went out.\nJohn: Did you eat in a restaurant?\nTim: (4) ___\nJohn: Did you enjoy your dinner?\nTim: (5) ___',
    },
  ),

  // Reading Ex 3: True/False (Emily's Sunday)
  gsTrueFalse(
    U10_RD,
    'ta_gs_u10_rd3',
    'Unit 10 — Reading Ex 3: Read the text and decide if each statement is True (T) or False (F).',
    'My name’s Emily. I’m nine years old. I’m from America. Yesterday was Sunday. My family was at home. In the morning, my father and I watered the flowers. My brother played football with his friends in the backyard. My mother worked in the kitchen. In the afternoon, we had lunch together. Then my brother and I played chess with my father. In the evening, we were happy at the dining table. After dinner, my father gave me a bar of chocolate. I like Sundays.',
    [
      ['Her family was at home yesterday.', true, 'Đúng: "Yesterday was Sunday. My family was at home."'],
      ['Emily and her father watered the flowers in the evening.', false, 'Sai: họ tưới hoa vào buổi sáng ("In the morning").'],
      ['Her brother played football with his friends in the backyard.', true, 'Đúng theo nội dung bài đọc.'],
      ['Emily’s family didn’t have lunch together.', false, 'Sai: "In the afternoon, we had lunch together."'],
      ['Emily’s father gave her a bar of chocolate after dinner.', true, 'Đúng: "After dinner, my father gave me a bar of chocolate."'],
    ],
    { imageSlug: 'u10_emily_brother' },
  ),

  // Writing Ex 1: Task 1 & Task 2
  gsFill(
    U10_WR,
    'ta_gs_u10_wr1_t1',
    'Unit 10 — Writing Ex 1 (Task 1): Write questions and answers. (Model: you / city / last month / ✗ / mountains → Were you in the city last month? - No, I wasn’t. I was in the mountains.)',
    [
      { label: '2. he / zoo / last week / ✓', answer: 'Was he at the zoo last week? - Yes, he was.' },
      { label: '3. she / beach / last weekend / ✗ / home', answer: "Was she on the beach last weekend? - No, she wasn't. She was at home." },
      { label: '4. they / campsite / last night / ✓', answer: 'Were they at the campsite last night? - Yes, they were.' },
      { label: '5. you / beach / yesterday / ✓', answer: 'Were you on the beach yesterday? - Yes, I was.' },
    ],
  ),
  gsFill(
    U10_WR,
    'ta_gs_u10_wr1_t2',
    'Unit 10 — Writing Ex 1 (Task 2): Write questions and answers. (Model: he / London → Where was he last summer? - He was in London.)',
    [
      { label: '7. you / Sydney', answer: 'Where were you last summer? - I was in Sydney.' },
      { label: '8. she / Viet Nam', answer: 'Where was she last summer? - She was in Viet Nam.' },
      { label: '9. you / Bangkok', answer: 'Where were you last summer? - I was in Bangkok.' },
      { label: '10. they / Ha Noi', answer: 'Where were they last summer? - They were in Ha Noi.' },
    ],
  ),

  // Writing Ex 2: Conversations
  gsFill(
    U10_WR,
    'ta_gs_u10_wr2',
    'Unit 10 — Writing Ex 2: Write conversations using the information given. (Model: Steven – at home – listen to music – yesterday → A: Where was Steven yesterday? B: He was at home. A: What did he do? B: He listened to music.)',
    [
      { label: '2a. Susan – at school – yesterday morning (Where...?)', answer: 'Where was Susan yesterday morning? - She was at school.' },
      { label: '2b. Susan – have some classes (What did she do?)', answer: 'What did she do? - She had some classes.' },
      { label: '3a. your brothers – at the zoo – last week (Where...?)', answer: 'Where were your brothers last week? - They were at the zoo.' },
      { label: '3b. see some gorillas (What did they do?)', answer: 'What did they do? - They saw some gorillas.' },
      { label: '4a. your best friend – on the beach – yesterday afternoon (Where...?)', answer: 'Where was your best friend yesterday afternoon? - He was on the beach.', accepted: ['Where was your best friend yesterday afternoon? - She was on the beach.', 'Where was your best friend yesterday afternoon? - He/ She was on the beach.'] },
      { label: '4b. build sandcastles (What did he/she do?)', answer: 'What did he do? - He built sandcastles.', accepted: ['What did she do? - She built sandcastles.', 'What did he/ she do? - He/ She built sandcastles.'] },
      { label: '5a. your parents – at home – last night (Where...?)', answer: 'Where were your parents last night? - They were at home.' },
      { label: '5b. water flowers (What did they do?)', answer: 'What did they do? - They watered flowers.' },
    ],
  ),

  // Writing Ex 3: Reorder sentences
  gsOrder(U10_WR, 'ta_gs_u10_wr3_1', 'Unit 10 — Writing Ex 3 (1/10): Reorder the words/phrases to make a complete sentence.', ['bay', 'beautiful.', 'was', 'The'], 'The bay was beautiful.'),
  gsOrder(U10_WR, 'ta_gs_u10_wr3_2', 'Unit 10 — Writing Ex 3 (2/10): Reorder the words/phrases to make a complete sentence.', ['excellent.', 'food', 'The', 'was'], 'The food was excellent.'),
  gsOrder(U10_WR, 'ta_gs_u10_wr3_3', 'Unit 10 — Writing Ex 3 (3/10): Reorder the words/phrases to make a complete sentence.', ['you', 'weekend?', 'beach', 'Were', 'on the', 'last', '-', 'No,', "wasn't.", 'I'], "Were you on the beach last weekend? - No, I wasn't."),
  gsOrder(U10_WR, 'ta_gs_u10_wr3_4', 'Unit 10 — Writing Ex 3 (4/10): Reorder the words/phrases to make a complete sentence.', ['zoo', 'was', 'I', 'at', 'last weekend.', 'the'], 'I was at the zoo last weekend.'),
  gsOrder(U10_WR, 'ta_gs_u10_wr3_5', 'Unit 10 — Writing Ex 3 (5/10): Reorder the words/phrases to make a complete sentence.', ['last weekend.', 'I', 'in the countryside', 'was', '-', 'great!', "That's"], "I was in the countryside last weekend. - That's great!"),
  gsOrder(U10_WR, 'ta_gs_u10_wr3_6', 'Unit 10 — Writing Ex 3 (6/10): Reorder the words/phrases to make a complete sentence.', ['were', 'last summer?', 'you', 'Where', '-', 'Bangkok.', 'I', 'in', 'was'], 'Where were you last summer? - I was in Bangkok.'),
  gsOrder(U10_WR, 'ta_gs_u10_wr3_7', 'Unit 10 — Writing Ex 3 (7/10): Reorder the words/phrases to make a complete sentence.', ['was', 'My', 'very nice!', 'holiday'], 'My holiday was very nice!'),
  gsOrder(U10_WR, 'ta_gs_u10_wr3_8', 'Unit 10 — Writing Ex 3 (8/10): Reorder the words/phrases to make a complete sentence.', ['you', 'the campsite', 'Were', 'last weekend?', 'at', '-', 'was.', 'Yes,', 'I'], 'Were you at the campsite last weekend? - Yes, I was.', { acceptedSentences: ['Were you at the campsite last weekend? - Yes, I was.'] }),
  gsOrder(U10_WR, 'ta_gs_u10_wr3_9', 'Unit 10 — Writing Ex 3 (9/10): Reorder the words/phrases to make a complete sentence.', ['in', 'Mary?', 'Were', 'last summer,', 'London', 'you', '-', "wasn't.", 'I', 'No,'], "Were you in London last summer, Mary? - No, I wasn't."),
  gsOrder(U10_WR, 'ta_gs_u10_wr3_10', 'Unit 10 — Writing Ex 3 (10/10): Reorder the words/phrases to make a complete sentence.', ['last weekend?', 'Were', 'in the mountains', 'you', '-', 'was', 'No,', 'I', 'in the countryside.', 'I', "wasn't."], "Were you in the mountains last weekend? - No, I wasn't. I was in the countryside."),
];

// ============================================================================
// REVIEW 2 (UNITS 6–10)
// ============================================================================
const R2_P1: GsScope = { topicId: 'ta_gs_r2', lessonId: 'ta_gs_r2_part1', examIds: ['ta_gs_exam_r2'] };
const R2_P2: GsScope = { topicId: 'ta_gs_r2', lessonId: 'ta_gs_r2_part2', examIds: ['ta_gs_exam_r2'] };

const REVIEW2_QUESTIONS: GsQuestionList = [
  // Ex 1: Match 10 pictures with phrases
  gsMatch(
    R2_P1,
    'ta_gs_r2_ex1',
    'Review 2 — Exercise 1: Match the pictures with the correct phrases.',
    [
      { leftText: 'Picture 1', leftImageSlug: 'r2_make_puppet', rightText: 'make a puppet' },
      { leftText: 'Picture 2', leftImageSlug: 'r2_read_text', rightText: 'read a text' },
      { leftText: 'Picture 3', leftImageSlug: 'r2_paper_planes', rightText: 'make paper planes' },
      { leftText: 'Picture 4', leftImageSlug: 'r2_watch_video', rightText: 'watch a video' },
      { leftText: 'Picture 5', leftImageSlug: 'r2_make_kite', rightText: 'make a kite' },
      { leftText: 'Picture 6', leftImageSlug: 'r2_write_dictation', rightText: 'write a dictation' },
      { leftText: 'Picture 7', leftImageSlug: 'r2_paper_houses', rightText: 'make paper houses' },
      { leftText: 'Picture 8', leftImageSlug: 'r2_paper_boat', rightText: 'make a paper boat' },
      { leftText: 'Picture 9', leftImageSlug: 'r2_play_badminton', rightText: 'play badminton' },
      { leftText: 'Picture 10', leftImageSlug: 'r2_play_soccer', rightText: 'play soccer' },
    ],
    { leftColumnTitle: 'Tranh minh họa', rightColumnTitle: 'Hoạt động' },
  ),

  // Ex 2: 10 picture preposition items (in, on, at)
  gsMc(R2_P1, 'ta_gs_r2_ex2_1', 'Review 2 — Exercise 2 (1/10): Look at the picture and choose in, on or at. They are ___ school now.', [['a', 'in'], ['b', 'on'], ['c', 'at']], 'c', 'Cụm "at school".', { imageSlug: 'u10_at_school' }),
  gsMc(R2_P1, 'ta_gs_r2_ex2_2', 'Review 2 — Exercise 2 (2/10): Look at the picture and choose in, on or at. Tom lives ___ England.', [['a', 'in'], ['b', 'on'], ['c', 'at']], 'a', 'Trước tên đất nước dùng "in".', { imageSlug: 'r2_boy_tom' }),
  gsMc(R2_P1, 'ta_gs_r2_ex2_3', 'Review 2 — Exercise 2 (3/10): Look at the picture and choose in, on or at. She’s wearing a hat ___ her head.', [['a', 'in'], ['b', 'on'], ['c', 'at']], 'b', 'Đội mũ trên đầu: "on her head".', { imageSlug: 'r2_girl_hat' }),
  gsMc(R2_P1, 'ta_gs_r2_ex2_4', 'Review 2 — Exercise 2 (4/10): Look at the picture and choose in, on or at. I get up early ___ the morning.', [['a', 'in'], ['b', 'on'], ['c', 'at']], 'a', 'Cụm "in the morning".', { imageSlug: 'u10_early' }),
  gsMc(R2_P1, 'ta_gs_r2_ex2_5', 'Review 2 — Exercise 2 (5/10): Look at the picture and choose in, on or at. Are you ___ home?', [['a', 'in'], ['b', 'on'], ['c', 'at']], 'c', 'Cụm "at home".', { imageSlug: 'u07_house' }),
  gsMc(R2_P1, 'ta_gs_r2_ex2_6', 'Review 2 — Exercise 2 (6/10): Look at the picture and choose in, on or at. There is an apple ___ the plate.', [['a', 'in'], ['b', 'on'], ['c', 'at']], 'b', 'Trên cái đĩa: "on the plate".', { imageSlug: 'r2_apple_plate' }),
  gsMc(R2_P1, 'ta_gs_r2_ex2_7', 'Review 2 — Exercise 2 (7/10): Look at the picture and choose in, on or at. I get up ___ six o’clock.', [['a', 'in'], ['b', 'on'], ['c', 'at']], 'c', 'Trước giờ dùng "at".', { imageSlug: 'r2_getup_6' }),
  gsMc(R2_P1, 'ta_gs_r2_ex2_8', 'Review 2 — Exercise 2 (8/10): Look at the picture and choose in, on or at. What do you do ___ Mondays?', [['a', 'in'], ['b', 'on'], ['c', 'at']], 'b', 'Trước thứ trong tuần dùng "on".', { imageSlug: 'r2_monday_cal' }),
  gsMc(R2_P1, 'ta_gs_r2_ex2_9', 'Review 2 — Exercise 2 (9/10): Look at the picture and choose in, on or at. Christmas is ___ December.', [['a', 'in'], ['b', 'on'], ['c', 'at']], 'a', 'Trước tháng dùng "in".', { imageSlug: 'r2_christmas' }),
  gsMc(R2_P1, 'ta_gs_r2_ex2_10', 'Review 2 — Exercise 2 (10/10): Look at the picture and choose in, on or at. He goes fishing ___ summer.', [['a', 'in'], ['b', 'on'], ['c', 'at']], 'a', 'Trước mùa dùng "in".', { imageSlug: 'r2_fishing' }),

  // Ex 3: Word box
  gsFill(
    R2_P1,
    'ta_gs_r2_ex3',
    'Review 2 — Exercise 3: Fill in each blank with an appropriate word from the box.',
    [
      { label: '1. I ___ going fishing.', answer: 'like' },
      { label: '2. He ___ like swimming.', answer: "doesn't" },
      { label: '3. Yes, I ___.', answer: 'do' },
      { label: '4. ___ do you like doing?', answer: 'What' },
      { label: '5. She ___ listening to music.', answer: 'likes' },
      { label: '6. What’s ___ hobby? - I like playing chess.', answer: 'your' },
      { label: '7. ___, I don’t.', answer: 'No' },
      { label: '8. What’s ___ hobby? - She likes collecting dolls.', answer: 'her' },
      { label: '9. He likes ___ soccer.', answer: 'playing' },
      { label: '10. ___ she like going shopping?', answer: 'Does' },
    ],
    { expression: 'Word box: do | Does | like | playing | likes | What | No | your | her | doesn’t' },
  ),

  // Ex 4: Match questions with answers
  gsMatch(
    R2_P1,
    'ta_gs_r2_ex4',
    'Review 2 — Exercise 4: Match the questions with the suitable answers.',
    [
      { leftText: '1. What do you do on Wednesdays?', rightText: 'A. I study at school.' },
      { leftText: '2. What subjects do you have today?', rightText: 'D. I have English.' },
      { leftText: '3. Where’s your house?', rightText: 'C. It’s in the village.' },
      { leftText: '4. Is your sports day in June?', rightText: 'E. No, it isn’t.' },
      { leftText: '5. How many music rooms are there at your school?', rightText: 'G. There is one.' },
      { leftText: '6. Why do you like Music?', rightText: 'J. Because I want to be a singer.' },
      { leftText: '7. Where were you last summer?', rightText: 'I. I was in Ha Noi.' },
      { leftText: '8. When do you have Art?', rightText: 'B. I have it on Tuesdays.' },
      { leftText: '9. Why do you like Maths?', rightText: 'H. Because I want to be a Maths teacher.' },
      { leftText: '10. Were you in the countryside last month?', rightText: 'F. Yes, I was.' },
    ],
    { leftColumnTitle: 'Questions', rightColumnTitle: 'Answers' },
  ),

  // Ex 5: Write questions for underlined parts
  gsFill(
    R2_P2,
    'ta_gs_r2_ex5',
    'Review 2 — Exercise 5: Write suitable questions for the underlined parts (phần trong ngoặc vuông).',
    [
      { label: '1. I was in [Sydney] last summer.', answer: 'Where were you last summer?' },
      { label: '2. I have Maths on [Fridays].', answer: 'When do you have Maths?' },
      { label: '3. I want [some grapes].', answer: 'What do you want to eat?', accepted: ['What do you want?'] },
      { label: '4. I have lunch at [twelve o’clock].', answer: 'What time do you have lunch?' },
      { label: '5. He was [on the beach] yesterday.', answer: 'Where was he yesterday?' },
      { label: '6. I have [Maths and English] today.', answer: 'What subjects do you have today?' },
      { label: '7. I [go swimming] on Sundays.', answer: 'What do you do on Sundays?' },
      { label: '8. My school is [in the mountains].', answer: "Where's your school?", accepted: ['Where is your school?'] },
      { label: '9. Because [I want to be a painter].', answer: 'Why do you like Art?', accepted: ['Why do you like art?'] },
      { label: '10. [Yes], I was at the campsite last weekend.', answer: 'Were you at the campsite last weekend?' },
    ],
  ),

  // Ex 6: Write suitable answers using given words
  gsFill(
    R2_P2,
    'ta_gs_r2_ex6',
    'Review 2 — Exercise 6: Write suitable answers to the questions using the given words.',
    [
      { label: '1. How many buildings are there at your school? (three)', answer: 'There are three buildings at my school.', accepted: ['There are three buildings.', 'There are three buildings in my school.', 'There are three.'] },
      { label: '2. Where were you last weekend? (beach)', answer: 'I was on the beach.' },
      { label: '3. When’s your sports day? (October)', answer: "It's in October.", accepted: ['It is in October.'] },
      { label: '4. When do you have Maths? (Mondays)', answer: 'I have it on Mondays.', accepted: ['I have Maths on Mondays.'] },
      { label: '5. What do you do on Saturdays? (listen to music)', answer: 'I listen to music.' },
      { label: '6. Is your sports day in July? (Yes)', answer: 'Yes, it is.' },
      { label: '7. Where’s your school? (village)', answer: "It's in the village.", accepted: ['It is in the village.'] },
      { label: '8. Where were they last summer? (campsite)', answer: 'They were at the campsite.' },
      { label: '9. Why do you like English? (English teacher)', answer: 'Because I want to be an English teacher.' },
      { label: '10. How many playgrounds are there at your school? (two)', answer: 'There are two playgrounds.', accepted: ['There are two.'] },
    ],
  ),

  // Ex 7: Picture cloze (Sarah's school)
  gsFill(
    R2_P2,
    'ta_gs_r2_ex7',
    'Review 2 — Exercise 7: Look at the 4 colourful pictures and fill in the blanks.',
    [
      { label: '(1) Tên đất nước (xem hình 1)', answer: 'Japan' },
      { label: '(2) Nơi có nhiều hoa và cây ở trường (xem hình 2)', answer: 'garden' },
      { label: '(3) Môn học yêu thích (xem hình 3)', answer: 'Art' },
      { label: '(4) Hai phòng học môn Tin học (xem hình 4)', answer: 'computer rooms' },
    ],
    {
      imageSlug: 'r2_sarah_clues',
      imageCaption: '4 hình minh họa gợi ý cho các chỗ trống (1)–(4)',
      contextPassage:
        'Hello, my name is Sarah. I am ten years old. I’m from (1) ___. I study at a school in London. There is a big (2) ___ at my school. My favourite subject is (3) ___. I also like computers a lot! There are two (4) ___ where we learn IT every Wednesday. After school, I often go for a walk in the park with my friends.',
    },
  ),

  // Ex 8: True / False
  gsTrueFalse(
    R2_P2,
    'ta_gs_r2_ex8',
    'Review 2 — Exercise 8: Read and write T (True) or F (False).',
    'Monday is my favourite day! Here is what I usually do. I get up, eat my breakfast and go to school at half past seven. I usually take a bus, but sometimes I ride my bike. I like Mondays because we have English. It’s my favourite subject! I always eat lunch at the school canteen. In the afternoon, I have Music and Maths. They are interesting! Then I go home and do my homework. Then I watch TV with my dad before having dinner.',
    [
      ['Tuesday is her favourite day.', false, 'Sai: "Monday is my favourite day!"'],
      ['She usually goes to school by bike.', false, 'Sai: cô ấy thường đi xe buýt ("usually take a bus"), chỉ thỉnh thoảng đi xe đạp.'],
      ['She likes Mondays because she has English.', true, 'Đúng: "I like Mondays because we have English."'],
      ['When she goes home, she plays games.', false, 'Sai: khi về nhà cô ấy làm bài tập về nhà ("do my homework").'],
      ['She watches TV with her dad before having dinner.', true, 'Đúng theo câu cuối bài đọc.'],
    ],
  ),
];

export const GS_BLOCK2_QUESTIONS: GsQuestionList = [
  ...UNIT6_QUESTIONS,
  ...UNIT7_QUESTIONS,
  ...UNIT8_QUESTIONS,
  ...UNIT9_QUESTIONS,
  ...UNIT10_QUESTIONS,
  ...REVIEW2_QUESTIONS,
];
