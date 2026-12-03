import type { OfficeContent } from '../types';
import { AddParts, OrdinaryChat, Remember, TryWithout, WhichPart } from './slides';

/** Lesson 11: what a project does. */
export const whyProject: OfficeContent = {
  guideTitle: { en: 'Inside a project', bn: 'Project-এর ভেতরে' },
  guide: [
    { term: { en: 'Rules', bn: 'নিয়ম' }, text: { en: 'How it writes', bn: 'কীভাবে লিখবে' } },
    { term: { en: 'Format', bn: 'ছক' }, text: { en: 'What the paper looks like', bn: 'কাগজটি দেখতে কেমন' } },
    { term: { en: 'Facts', bn: 'তথ্য' }, text: { en: 'Your office information', bn: 'আপনার অফিসের তথ্য' } },
  ],
  slides: {
    problem: {
      brief: {
        en: 'You need one notice. See how much you must explain.',
        bn: 'আপনার একটি নোটিশ দরকার। দেখুন কত কিছু বোঝাতে হয়।',
      },
      View: OrdinaryChat,
    },
    see: {
      brief: {
        en: 'Put three things in a project and watch the same request work better.',
        bn: 'Project-এ তিনটি জিনিস দিন। একই অনুরোধে উত্তর ভালো হতে দেখুন।',
      },
      View: AddParts,
    },
    try: {
      brief: {
        en: 'Each notice has a mistake. Choose the part of the project to fix.',
        bn: 'প্রতিটি নোটিশে একটি ভুল আছে। Project-এর কোন অংশ ঠিক করবেন, বাছুন।',
      },
      View: WhichPart,
    },
    use: {
      brief: {
        en: 'Send one request in an ordinary chat, then tick what it got right.',
        bn: 'সাধারণ চ্যাটে একটি অনুরোধ পাঠান, তারপর যা ঠিক হয়েছে তাতে টিক দিন।',
      },
      View: TryWithout,
    },
    remember: {
      brief: {
        en: 'What does each part do? Say it, then tap to check.',
        bn: 'কোন অংশের কাজ কী? বলুন, তারপর চাপ দিয়ে মিলিয়ে নিন।',
      },
      View: Remember,
    },
  },
};
