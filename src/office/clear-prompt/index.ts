import type { OfficeContent } from '../types';
import { PART_INFO, PARTS } from './content';
import { Builder, MissingPart, OwnPrompt, Problem, Remember } from './slides';

/** Lesson 4: role + context + task + format. */
export const clearPrompt: OfficeContent = {
  guide: PARTS.map((p) => ({ term: PART_INFO[p].name, text: PART_INFO[p].asks })),
  slides: {
    problem: {
      brief: {
        en: 'The AI left five gaps in your email. Tap each one to hear why.',
        bn: 'এআই ইমেইলে পাঁচটি ফাঁকা রেখেছে। কারণ জানতে প্রতিটিতে চাপ দিন।',
      },
      View: Problem,
    },
    see: {
      brief: {
        en: 'Put in the four pieces. Colours show what each piece changed.',
        bn: 'চারটি টুকরো বসান। কোন টুকরো কী বদলেছে, রং তা দেখায়।',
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
        en: 'Try the notice example. Take the facts from the current circular and the layout from the old notice.',
        bn: 'নোটিশের উদাহরণটি দেখুন। বর্তমান পরিপত্র থেকে তথ্য এবং পুরোনো নোটিশ থেকে কাঠামো নিন।',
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
