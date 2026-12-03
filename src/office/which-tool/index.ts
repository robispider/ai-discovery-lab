import type { OfficeContent } from '../types';
import { CharterQuestion, ChooseByJob, CompareTools, PickTool, Remember } from './slides';

/** Lesson 2: which AI tool for which job. */
export const whichTool: OfficeContent = {
  guideTitle: { en: 'Check the evidence', bn: 'উৎস মিলিয়ে নিন' },
  guide: [
    {
      term: { en: 'Find', bn: 'খুঁজুন' },
      text: { en: 'Open the current official page.', bn: 'বর্তমান সরকারি পৃষ্ঠা খুলুন।' },
    },
    {
      term: { en: 'Match', bn: 'মেলান' },
      text: { en: 'Check the row, units and conditions.', bn: 'সারি, একক ও শর্ত মিলিয়ে নিন।' },
    },
    {
      term: { en: 'Repeat', bn: 'আবার করুন' },
      text: {
        en: 'Verify totals with a calculation you can repeat.',
        bn: 'আবার করা যায় এমন হিসাব দিয়ে মোট যাচাই করুন।',
      },
    },
  ],
  slides: {
    problem: {
      brief: {
        en: 'Check the citizen’s answer against the charter excerpt. Can you verify the fee and time?',
        bn: 'চার্টারের অংশের সঙ্গে নাগরিকের উত্তর মেলান। ফি ও সময় যাচাই করা যায় কি?',
      },
      View: CharterQuestion,
    },
    see: {
      brief: {
        en: 'See what each capability reads, returns, and leaves you to verify.',
        bn: 'প্রতিটি সক্ষমতা কী পড়ে, কী দেয় এবং আপনাকে কী যাচাই করতে হবে দেখুন।',
      },
      View: ChooseByJob,
    },
    try: {
      brief: {
        en: 'Choose a capability based on the input and the evidence you need.',
        bn: 'আপনার কাছে কী আছে আর কী প্রমাণ দরকার, তা দেখে সক্ষমতা বাছুন।',
      },
      View: PickTool,
    },
    use: {
      brief: {
        en: 'Score two prepared answers offline, or run the same prompt in two live tools.',
        bn: 'অফলাইনে দুটি প্রস্তুত উত্তর যাচাই করুন, অথবা একই প্রম্পট দুটি সরাসরি টুলে চালান।',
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
