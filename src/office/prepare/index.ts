import type { OfficeContent } from '../types';
import { LookInside, Remember, VagueRule, WhereItGoes, WriteYours } from './slides';

/** Lesson 12: what learners carry into ChatGPT, Claude or Antigravity. */
export const prepare: OfficeContent = {
  guideTitle: { en: 'Where to look', bn: 'যেখানে পাবেন' },
  guide: [
    {
      term: { en: 'Rules', bn: 'নিয়ম' },
      text: { en: 'What you correct most often', bn: 'যা আপনি বারবার ঠিক করেন' },
    },
    {
      term: { en: 'Format', bn: 'ছক' },
      text: { en: 'An approved notice or letter', bn: 'অনুমোদিত নোটিশ বা চিঠি' },
    },
    { term: { en: 'Facts', bn: 'তথ্য' }, text: { en: 'Your Citizen’s Charter', bn: 'আপনার সিটিজেন চার্টার' } },
  ],
  slides: {
    problem: {
      brief: {
        en: 'Give the assistant each rule and compare the notices.',
        bn: 'সহকারীকে দুটি নিয়ম দিন এবং নোটিশ মিলিয়ে দেখুন।',
      },
      View: VagueRule,
    },
    see: {
      brief: {
        en: 'Open each part of a finished project and find it in the notice.',
        bn: 'তৈরি Project-এর প্রতিটি অংশ খুলুন এবং নোটিশে খুঁজে দেখুন।',
      },
      View: LookInside,
    },
    try: {
      brief: {
        en: 'Four things are on your desk. Put each one in the right part.',
        bn: 'আপনার টেবিলে চারটি জিনিস। প্রতিটি ঠিক অংশে রাখুন।',
      },
      View: WhereItGoes,
    },
    use: {
      brief: {
        en: 'Write the three parts for your own office. The next lessons use them.',
        bn: 'নিজের অফিসের জন্য তিনটি অংশ লিখুন। পরের পাঠে এগুলো লাগবে।',
      },
      View: WriteYours,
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
