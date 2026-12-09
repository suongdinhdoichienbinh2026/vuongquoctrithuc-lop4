import { Question } from '../../../types/curriculum';
import { LICH_SU_BANK_483_PART1 } from './lichSuBank483Part1';
import { LICH_SU_BANK_483_PART2 } from './lichSuBank483Part2';
import { LICH_SU_BANK_483_PART3 } from './lichSuBank483Part3';

// Ngân hàng 483 câu hỏi Lịch sử và Địa lí lớp 4 (23 bài học: Bài 4–23, Bài 25–27; 414 Trắc nghiệm + 69 Đúng/Sai)
export const LICH_SU_BANK_483_QUESTIONS: Question[] = [
  ...LICH_SU_BANK_483_PART1,
  ...LICH_SU_BANK_483_PART2,
  ...LICH_SU_BANK_483_PART3,
];
