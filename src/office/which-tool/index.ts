import type { OfficeContent } from '../types';
import { AnyOfThem, ChooseByJob, CompareTools, PickTool, Remember } from './slides';

/** Lesson 2: which AI tool for which job. */
export const whichTool: OfficeContent = {
  guideTitle: { en: 'Four chat assistants', bn: 'চারটি চ্যাট সহকারী' },
  guide: [
    { term: { en: 'ChatGPT', bn: 'ChatGPT' }, text: { en: 'General use', bn: 'সাধারণ কাজ' } },
    {
      term: { en: 'Gemini', bn: 'Gemini' },
      text: { en: 'Works with Google apps', bn: 'Google অ্যাপের সাথে চলে' },
    },
    {
      term: { en: 'Copilot', bn: 'Copilot' },
      text: { en: 'Works with Microsoft apps', bn: 'Microsoft অ্যাপের সাথে চলে' },
    },
    {
      term: { en: 'Claude', bn: 'Claude' },
      text: { en: 'Writing and long documents', bn: 'লেখালেখি ও লম্বা নথি' },
    },
  ],
  slides: {
    problem: {
      brief: {
        en: 'Ask four AI tools the same thing and compare the answers.',
        bn: 'চারটি এআই টুলকে একই কথা বলুন এবং উত্তর তুলনা করুন।',
      },
      View: AnyOfThem,
    },
    see: {
      brief: {
        en: 'Choose a job and see what you get.',
        bn: 'একটি কাজ বাছুন এবং দেখুন কী পাবেন।',
      },
      View: ChooseByJob,
    },
    try: {
      brief: {
        en: 'Four colleagues need help. Give each one the right tool.',
        bn: 'চার সহকর্মীর সাহায্য দরকার। প্রত্যেককে সঠিক টুল দিন।',
      },
      View: PickTool,
    },
    use: {
      brief: {
        en: 'Run one prompt in two tools, then give each a score.',
        bn: 'একটি প্রম্পট দুটি টুলে চালান, তারপর নম্বর দিন।',
      },
      View: CompareTools,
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
