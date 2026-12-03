import type { OfficeContent } from '../types';
import { AddFiles, FactSheet, Guessing, Remember, SortFiles } from './slides';

const same = (name: string) => ({ en: name, bn: name });

/** Lesson 12: office files. The menus were checked on the makers' help pages in December 2026. */
export const files: OfficeContent = {
  guideTitle: { en: 'Where to add files', bn: 'কোথায় ফাইল দেবেন' },
  guide: [
    { term: same('ChatGPT'), text: { en: 'In a project, Add sources', bn: 'Project-এ Add sources' } },
    { term: same('Claude'), text: { en: 'In a project, the + button', bn: 'Project-এ + বোতাম' } },
    { term: same('Gemini'), text: { en: 'In a skill, Add', bn: 'Skill-এ Add' } },
  ],
  slides: {
    problem: {
      brief: {
        en: 'A reader asks about the late fee. Ask your assistant.',
        bn: 'একজন পাঠক দেরির ফি জানতে চান। সহকারীকে জিজ্ঞেস করুন।',
      },
      View: Guessing,
    },
    see: {
      brief: {
        en: 'Give the assistant your files and watch its guesses turn into facts.',
        bn: 'সহকারীকে ফাইল দিন এবং অনুমানকে সঠিক তথ্যে বদলাতে দেখুন।',
      },
      View: AddFiles,
    },
    try: {
      brief: {
        en: 'Four files are on your desk. Which ones should the assistant get?',
        bn: 'টেবিলে চারটি ফাইল। সহকারীকে কোনগুলো দেবেন?',
      },
      View: SortFiles,
    },
    use: {
      brief: {
        en: 'Write your office’s fact sheet, then copy it.',
        bn: 'আপনার অফিসের তথ্যপত্র লিখুন, তারপর কপি করুন।',
      },
      View: FactSheet,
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
