import type { OfficeContent } from '../types';
import { MINUTES_EXAMPLES } from '../example-prompts';
import { FindMistakes, MakeMinutes, Meeting, Remember, ReportMaker } from './slides';

/** Lesson 7: notes into minutes and reports, checked against the notes. */
export const minutes: OfficeContent = {
  promptExamples: MINUTES_EXAMPLES,
  guideTitle: { en: 'Check these first', bn: 'আগে এগুলো মেলান' },
  guide: [
    { term: { en: 'Names', bn: 'নাম' }, text: { en: 'Is it the right person?', bn: 'সঠিক মানুষ তো?' } },
    { term: { en: 'Numbers', bn: 'সংখ্যা' }, text: { en: 'Did a zero appear?', bn: 'শূন্য বেড়ে গেছে কি?' } },
    { term: { en: 'Dates', bn: 'তারিখ' }, text: { en: 'Same as your notes?', bn: 'নোটের সঙ্গে মেলে?' } },
    { term: { en: 'Extras', bn: 'বাড়তি' }, text: { en: 'Did anyone say that?', bn: 'কেউ কি এটা বলেছেন?' } },
  ],
  slides: {
    problem: {
      brief: {
        en: 'Listen to a short meeting. Can you remember it?',
        bn: 'ছোট একটি সভা শুনুন। মনে রাখতে পারবেন?',
      },
      View: Meeting,
    },
    see: {
      brief: {
        en: 'Let the AI turn the talk into minutes, then tap a row.',
        bn: 'এআই দিয়ে কথা থেকে কার্যবিবরণী বানান, তারপর একটি সারিতে চাপ দিন।',
      },
      View: MakeMinutes,
    },
    try: {
      brief: {
        en: 'The AI made three mistakes. Compare with your notes and tap them.',
        bn: 'এআই তিনটি ভুল করেছে। নোটের সঙ্গে মিলিয়ে সেগুলোতে চাপ দিন।',
      },
      View: FindMistakes,
    },
    use: {
      brief: {
        en: 'Choose what to make, add your notes, then copy the prompt.',
        bn: 'কী বানাবেন বাছুন, নোট দিন, তারপর প্রম্পট কপি করুন।',
      },
      View: ReportMaker,
    },
    remember: {
      brief: {
        en: 'What does each word mean? Say it, then tap to check.',
        bn: 'প্রতিটি শব্দের মানে কী? বলুন, তারপর চাপ দিয়ে মিলিয়ে নিন।',
      },
      View: Remember,
    },
  },
};
