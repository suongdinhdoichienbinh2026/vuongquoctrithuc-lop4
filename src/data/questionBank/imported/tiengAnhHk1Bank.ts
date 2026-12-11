import { Question } from '../../../types/curriculum';
import { TIENG_ANH_HK1_PART1_QUESTIONS } from './tiengAnhHk1Part1';
import { TIENG_ANH_HK1_PART2_QUESTIONS } from './tiengAnhHk1Part2';
import { TIENG_ANH_HK1_MOCK_EXAM_QUESTIONS } from './tiengAnhHk1MockExams';

export const TIENG_ANH_HK1_QUESTIONS: Question[] = [
  ...TIENG_ANH_HK1_MOCK_EXAM_QUESTIONS,
  ...TIENG_ANH_HK1_PART1_QUESTIONS,
  ...TIENG_ANH_HK1_PART2_QUESTIONS,
];
