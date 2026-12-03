import type { OfficeContent } from '../types';
import { PART_INFO, PARTS } from './content';
import { Builder, MissingPart, OwnPrompt, Problem, Remember } from './slides';

/** Lesson 4: role + context + task + format. */
export const clearPrompt: OfficeContent = {
  guide: [
    ...PARTS.map((p) => ({ term: PART_INFO[p].name, text: PART_INFO[p].asks })),
    {
      term: { en: 'Evidence', bn: 'প্রমাণ' },
      text: {
        en: 'Name the source and say what to do if it is silent.',
        bn: 'উৎসের নাম দিন এবং তাতে তথ্য না থাকলে কী করতে হবে তা বলুন।',
      },
    },
  ],
  slides: {
    problem: {
      brief: {
        en: 'Read the reply to a vague request. Which details can you verify?',
        bn: 'অস্পষ্ট অনুরোধের উত্তরটি পড়ুন। কোন তথ্য যাচাই করা যায়?',
      },
      View: Problem,
    },
    see: {
      brief: {
        en: 'Add purpose, audience, the exact source, format, and a rule for missing evidence.',
        bn: 'উদ্দেশ্য, পাঠক, সঠিক উৎস, কাঠামো ও প্রমাণ না থাকলে কী করতে হবে তা যোগ করুন।',
      },
      View: Builder,
    },
    try: {
      brief: {
        en: 'Each prompt is missing one piece. Find it.',
        bn: 'প্রতিটি প্রম্পটে একটি টুকরো নেই। সেটি খুঁজুন।',
      },
      View: MissingPart,
    },
    use: {
      brief: {
        en: 'Copy the charter prompt and its source excerpt. Try the notice example to separate facts from layout.',
        bn: 'চার্টারের প্রম্পট ও উৎসের অংশ কপি করুন। তথ্য ও কাঠামো আলাদা করতে নোটিশের উদাহরণটি দেখুন।',
      },
      View: OwnPrompt,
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
