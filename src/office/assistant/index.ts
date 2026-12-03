import type { OfficeContent } from '../types';
import { AssistantMaker, Remember, SameAgain, TeachAssistant, TestAssistant } from './slides';

const same = (name: string) => ({ en: name, bn: name });

/**
 * Lesson 11: instructions saved once. The places to save them were checked on the makers' help
 * pages in December 2026, when Gemini's Gems were becoming skills.
 */
export const assistant: OfficeContent = {
  guideTitle: { en: 'Where to save it', bn: 'কোথায় সংরক্ষণ করবেন' },
  guide: [
    { term: same('ChatGPT'), text: { en: 'New project, Instructions', bn: 'নতুন Project, Instructions' } },
    { term: same('Claude'), text: { en: 'New project, Instructions', bn: 'নতুন Project, Instructions' } },
    { term: same('Gemini'), text: { en: 'Skills (once called Gems)', bn: 'Skills (আগের নাম Gems)' } },
  ],
  slides: {
    problem: {
      brief: {
        en: 'You write a letter every day. Type your instructions again.',
        bn: 'আপনি প্রতিদিন চিঠি লেখেন। নির্দেশনা আবার লিখুন।',
      },
      View: SameAgain,
    },
    see: {
      brief: {
        en: 'Teach the assistant four things and watch the same notice improve.',
        bn: 'সহকারীকে চারটি বিষয় শেখান এবং একই নোটিশ ভালো হতে দেখুন।',
      },
      View: TeachAssistant,
    },
    try: {
      brief: {
        en: 'The assistant gives bad answers. Add the rule that fixes each one.',
        bn: 'সহকারী ভুল উত্তর দিচ্ছে। যে নিয়মে ঠিক হবে, সেটি যোগ করুন।',
      },
      View: TestAssistant,
    },
    use: {
      brief: {
        en: 'Name your assistant, write its rules, then copy them.',
        bn: 'সহকারীর নাম দিন, নিয়ম লিখুন, তারপর কপি করুন।',
      },
      View: AssistantMaker,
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
