import type { OfficeContent } from '../types';
import { MistakeReturns, NextProject, OneLine, Remember, SameOrNew } from './slides';

/** Lesson 16: everyday work with the finished project. */
export const officeWork: OfficeContent = {
  guideTitle: { en: 'For every job', bn: 'প্রতিটি কাজে' },
  guide: [
    { term: { en: 'Open', bn: 'খুলুন' }, text: { en: 'Your project', bn: 'আপনার Project' } },
    { term: { en: 'Start', bn: 'শুরু' }, text: { en: 'A new chat', bn: 'নতুন চ্যাট' } },
    {
      term: { en: 'Type', bn: 'লিখুন' },
      text: { en: 'One line with today’s facts', bn: 'আজকের তথ্যসহ এক লাইন' },
    },
  ],
  slides: {
    problem: {
      brief: {
        en: 'The notice uses the wrong word. Fix it in two ways and see next week’s notice.',
        bn: 'নোটিশে একটি ভুল শব্দ। দুইভাবে ঠিক করুন এবং পরের সপ্তাহের নোটিশ দেখুন।',
      },
      View: MistakeReturns,
    },
    see: {
      brief: {
        en: 'Choose a job. The colours show which part of the project did the work.',
        bn: 'একটি কাজ বাছুন। রং দেখে বুঝুন Project-এর কোন অংশ কাজ করেছে।',
      },
      View: OneLine,
    },
    try: {
      brief: {
        en: 'Three jobs arrive at the Union Parishad. Decide where to do each one.',
        bn: 'ইউনিয়ন পরিষদে তিনটি কাজ এসেছে। কোনটি কোথায় করবেন, ঠিক করুন।',
      },
      View: SameOrNew,
    },
    use: {
      brief: {
        en: 'Plan your next project. Choose one and change it for your office.',
        bn: 'পরের Project সাজান। একটি বেছে নিজের অফিসের মতো বদলে নিন।',
      },
      View: NextProject,
    },
    remember: {
      brief: {
        en: 'What do you do in each step? Say it, then tap to check.',
        bn: 'কোন ধাপে কী করবেন? বলুন, তারপর চাপ দিয়ে মিলিয়ে নিন।',
      },
      View: Remember,
    },
  },
};
