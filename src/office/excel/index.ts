import type { OfficeContent } from '../types';
import { EXCEL_EXAMPLES } from '../example-prompts';
import { AddByHand, Remember, SayItInWords, SheetMaker, TranslateBack } from './slides';

const same = (name: string) => ({ en: name, bn: name });

/** Lesson 8: formulas in plain words, and translations checked by turning them back. */
export const excel: OfficeContent = {
  promptExamples: EXCEL_EXAMPLES,
  guideTitle: { en: 'Four useful formulas', bn: 'চারটি কাজের সূত্র' },
  guide: [
    { term: same('SUM'), text: { en: 'Adds everything', bn: 'সব যোগ করে' } },
    { term: same('SUMIF'), text: { en: 'Adds only some rows', bn: 'কিছু সারি যোগ করে' } },
    { term: same('COUNTIF'), text: { en: 'Counts some rows', bn: 'কিছু সারি গোনে' } },
    { term: same('MAX'), text: { en: 'Finds the biggest', bn: 'সবচেয়ে বড়টি খোঁজে' } },
  ],
  slides: {
    problem: {
      brief: {
        en: 'Add up the paper costs by hand. Tap each one.',
        bn: 'কাগজের খরচ হাতে যোগ করুন। প্রতিটিতে চাপ দিন।',
      },
      View: AddByHand,
    },
    see: {
      brief: {
        en: 'Ask in plain words. The colours show what the formula reads.',
        bn: 'সহজ কথায় চান। সূত্রটি কী পড়ছে, রং দেখে বুঝুন।',
      },
      View: SayItInWords,
    },
    try: {
      brief: {
        en: 'Turn each translation back. Did the meaning change?',
        bn: 'প্রতিটি অনুবাদ ফিরিয়ে আনুন। অর্থ কি বদলেছে?',
      },
      View: TranslateBack,
    },
    use: {
      brief: {
        en: 'Type your own column names or text, then copy the prompt.',
        bn: 'নিজের কলামের নাম বা লেখা দিন, তারপর প্রম্পট কপি করুন।',
      },
      View: SheetMaker,
    },
    remember: {
      brief: {
        en: 'What does each one mean? Say it, then tap to check.',
        bn: 'প্রতিটির মানে কী? বলুন, তারপর চাপ দিয়ে মিলিয়ে নিন।',
      },
      View: Remember,
    },
  },
};
