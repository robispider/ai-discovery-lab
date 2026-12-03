import type { OfficeContent } from '../types';
import { NextWord, Remember, RoughNotes, SortTasks, YourNotes } from './slides';

/** Lesson 1: how AI writes, and what to check. */
export const aiBasics: OfficeContent = {
  guideTitle: { en: 'Five words to know', bn: 'পাঁচটি শব্দ জেনে রাখুন' },
  guide: [
    {
      term: { en: 'Model', bn: 'মডেল' },
      text: { en: 'The “brain” behind the tool', bn: 'টুলের পেছনের “মস্তিষ্ক”' },
    },
    { term: { en: 'Prompt', bn: 'প্রম্পট' }, text: { en: 'What you ask', bn: 'আপনি যা চান' } },
    {
      term: { en: 'Token', bn: 'টোকেন' },
      text: { en: 'A small piece of text', bn: 'লেখার ছোট টুকরা' },
    },
    {
      term: { en: 'Context', bn: 'প্রেক্ষাপট' },
      text: { en: 'What the AI can see now', bn: 'এআই এখন যা দেখতে পায়' },
    },
    { term: { en: 'Output', bn: 'আউটপুট' }, text: { en: 'What it gives back', bn: 'এআই যা ফেরত দেয়' } },
  ],
  slides: {
    problem: {
      brief: {
        en: 'You need a formal notice. Tap each note to hand it to the AI.',
        bn: 'আপনার আনুষ্ঠানিক নোটিশ দরকার। প্রতিটি নোটে চাপ দিয়ে এআইকে দিন।',
      },
      View: RoughNotes,
    },
    see: {
      brief: {
        en: 'AI guesses the next word. Spin the wheel a few times for both sentences.',
        bn: 'এআই পরের শব্দ অনুমান করে। দুটি বাক্যেই কয়েকবার চাকা ঘোরান।',
      },
      View: NextWord,
    },
    try: {
      brief: {
        en: 'Who should do each job: the AI or you?',
        bn: 'কোন কাজ কে করবে: এআই, নাকি আপনি?',
      },
      View: SortTasks,
    },
    use: {
      brief: {
        en: 'Write your own rough notes, then copy the prompt.',
        bn: 'নিজের খসড়া নোট লিখুন, তারপর প্রম্পট কপি করুন।',
      },
      View: YourNotes,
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
