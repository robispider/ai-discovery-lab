import type { OfficeContent } from '../types';
import { BETTER_ANSWER_EXAMPLES } from '../example-prompts';
import { FirstAnswer, FixDraft, FollowUp, Remember, ThreeWays } from './slides';

/** Lesson 5: follow-ups, and three ways to ask. */
export const betterAnswers: OfficeContent = {
  promptExamples: BETTER_ANSWER_EXAMPLES,
  guideTitle: { en: 'Useful follow-ups', bn: 'কাজের কিছু অনুরোধ' },
  guide: [
    {
      term: { en: 'Length', bn: 'দৈর্ঘ্য' },
      text: { en: '“Use under 50 words.”', bn: '“৫০ শব্দের মধ্যে লেখো।”' },
    },
    { term: { en: 'Tone', bn: 'ভাষা' }, text: { en: '“Make it friendlier.”', bn: '“আরও আন্তরিক করো।”' } },
    { term: { en: 'Shape', bn: 'আকার' }, text: { en: '“Use bullet points.”', bn: '“পয়েন্ট আকারে দাও।”' } },
    {
      term: { en: 'Facts', bn: 'তথ্য' },
      text: {
        en: 'Name the facts the revision must keep.',
        bn: 'সংশোধনের পর যে তথ্যগুলো রাখতে হবে, সেগুলো বলুন।',
      },
    },
  ],
  slides: {
    problem: {
      brief: {
        en: 'AI wrote you an email, but it is too long. What do you do?',
        bn: 'এআই ইমেইল লিখে দিল, কিন্তু তা খুব লম্বা। এখন কী করবেন?',
      },
      View: FirstAnswer,
    },
    see: {
      brief: {
        en: 'Change the settings and watch the same email change.',
        bn: 'সেটিং বদলান এবং একই ইমেইল বদলাতে দেখুন।',
      },
      View: FollowUp,
    },
    try: {
      brief: {
        en: 'Choose a follow-up for each reader. In the memo, keep the number, date and deadline.',
        bn: 'প্রতিটি পাঠকের জন্য পরের নির্দেশটি বাছুন। স্মারকের নম্বর, তারিখ ও সময়সীমা ঠিক রাখুন।',
      },
      View: FixDraft,
    },
    use: {
      brief: {
        en: 'Try the same task in three ways, then copy the one you like.',
        bn: 'একই কাজ তিনভাবে চেয়ে দেখুন, তারপর পছন্দেরটি কপি করুন।',
      },
      View: ThreeWays,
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
