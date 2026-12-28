import { Question } from '../../../types/curriculum';
import { TIENG_ANH_CS2_EXAMS, TIENG_ANH_CS2_LESSONS } from './curriculum';
import { TIENG_ANH_CS2_UNIT11, U11_CS2_VOCAB_WORDS } from './unit11MyHome';
import { TIENG_ANH_CS2_UNIT12, U12_CS2_VOCAB_WORDS } from './unit12Jobs';
import { TIENG_ANH_CS2_UNIT13, U13_CS2_VOCAB_WORDS } from './unit13Appearance';
import { TIENG_ANH_CS2_UNIT14, U14_CS2_VOCAB_WORDS } from './unit14DailyActivities';
import { TIENG_ANH_CS2_UNIT15, U15_CS2_VOCAB_WORDS } from './unit15Weekends';
import { TIENG_ANH_CS2_TEST_YOURSELF_3 } from './testYourself3';
import { TIENG_ANH_CS2_UNIT16, U16_CS2_VOCAB_WORDS } from './unit16Weather';
import { TIENG_ANH_CS2_UNIT17, U17_CS2_VOCAB_WORDS } from './unit17InTheCity';
import { TIENG_ANH_CS2_UNIT18, U18_CS2_VOCAB_WORDS } from './unit18ShoppingCentre';
import { TIENG_ANH_CS2_UNIT19, U19_CS2_VOCAB_WORDS } from './unit19AnimalWorld';
import { TIENG_ANH_CS2_UNIT20, U20_CS2_VOCAB_WORDS } from './unit20SummerCamp';
import { TIENG_ANH_CS2_TEST_YOURSELF_4 } from './testYourself4';

export { TIENG_ANH_CS2_EXAMS, TIENG_ANH_CS2_LESSONS };

export const TIENG_ANH_CS2_VOCAB_BY_UNIT: Record<string, string[]> = {
  ta_gs_u11: U11_CS2_VOCAB_WORDS,
  ta_gs_u12: U12_CS2_VOCAB_WORDS,
  ta_gs_u13: U13_CS2_VOCAB_WORDS,
  ta_gs_u14: U14_CS2_VOCAB_WORDS,
  ta_gs_u15: U15_CS2_VOCAB_WORDS,
  ta_gs_u16: U16_CS2_VOCAB_WORDS,
  ta_gs_u17: U17_CS2_VOCAB_WORDS,
  ta_gs_u18: U18_CS2_VOCAB_WORDS,
  ta_gs_u19: U19_CS2_VOCAB_WORDS,
  ta_gs_u20: U20_CS2_VOCAB_WORDS,
};

export const TIENG_ANH_CS2_QUESTIONS: Question[] = [
  ...TIENG_ANH_CS2_UNIT11,
  ...TIENG_ANH_CS2_UNIT12,
  ...TIENG_ANH_CS2_UNIT13,
  ...TIENG_ANH_CS2_UNIT14,
  ...TIENG_ANH_CS2_UNIT15,
  ...TIENG_ANH_CS2_TEST_YOURSELF_3,
  ...TIENG_ANH_CS2_UNIT16,
  ...TIENG_ANH_CS2_UNIT17,
  ...TIENG_ANH_CS2_UNIT18,
  ...TIENG_ANH_CS2_UNIT19,
  ...TIENG_ANH_CS2_UNIT20,
  ...TIENG_ANH_CS2_TEST_YOURSELF_4,
];
