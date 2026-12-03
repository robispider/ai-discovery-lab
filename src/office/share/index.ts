import type { OfficeContent } from '../types';
import { BeforeSharing, NewHours, Remember, RunTests, SetupSheet } from './slides';

const same = (name: string) => ({ en: name, bn: name });

/** Lesson 14: testing and sharing. The menus were checked on the makers' help pages in December 2026. */
export const share: OfficeContent = {
  guideTitle: { en: 'Where to share it', bn: 'কোথায় শেয়ার করবেন' },
  guide: [
    { term: same('ChatGPT'), text: { en: 'In the project, Share', bn: 'Project-এ Share' } },
    {
      term: same('Claude'),
      text: {
        en: 'Share project (Team and Enterprise plans)',
        bn: 'Share project (Team ও Enterprise প্ল্যানে)',
      },
    },
    {
      term: same('Gemini'),
      text: { en: 'In Skills, More, Share skill', bn: 'Skills-এ More, তারপর Share skill' },
    },
  ],
  slides: {
    problem: {
      brief: {
        en: 'The library changes its opening hours. Does your assistant know?',
        bn: 'লাইব্রেরি খোলার সময় বদলাল। আপনার সহকারী কি জানে?',
      },
      View: NewHours,
    },
    see: {
      brief: {
        en: 'One answer is too long. Change the rule, then run every test again.',
        bn: 'একটি উত্তর খুব লম্বা। নিয়ম বদলান, তারপর সব পরীক্ষা আবার চালান।',
      },
      View: RunTests,
    },
    try: {
      brief: {
        en: 'A colleague wants to share this assistant. Find the three problems.',
        bn: 'এক সহকর্মী এই সহকারী শেয়ার করতে চান। তিনটি সমস্যা খুঁজুন।',
      },
      View: BeforeSharing,
    },
    use: {
      brief: {
        en: 'Check each part of your assistant, then copy the whole sheet.',
        bn: 'আপনার সহকারীর প্রতিটি অংশ দেখুন, তারপর পুরোটা কপি করুন।',
      },
      View: SetupSheet,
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
