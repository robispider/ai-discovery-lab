import type { OfficeContent } from '../types';
import { FullFlow } from './FullFlow';
import { NextWord, Remember, RoughNotes, SortTasks, YourNotes } from './slides';
import { ContextDemo, ModelDemo, OutputDemo, PromptDemo, TokenDemo } from './terms';

/** Lesson 1: how AI writes, and what to check. */
export const aiBasics: OfficeContent = {
  guideTitle: { en: 'Five words to know', bn: 'পাঁচটি শব্দ জেনে রাখুন' },
  fullFlow: {
    label: { en: 'Full flow', bn: 'পুরো প্রক্রিয়া' },
    title: { en: 'How the full AI process works', bn: 'পুরো এআই প্রক্রিয়া যেভাবে কাজ করে' },
    brief: {
      en: 'Watch a prompt travel from your PC across the internet into tokens, the AI model, and back as a draft. Tap any stage to pause and inspect.',
      bn: 'আপনার পিসি থেকে ইন্টারনেট হয়ে টোকেন, এআই মডেল ও আবার পিসিতে উত্তর ফেরার পুরো যাত্রা দেখুন। থামিয়ে দেখতে যেকোনো ধাপে চাপ দিন।',
    },
    View: FullFlow,
  },
  guide: [
    {
      id: 'model',
      term: { en: 'Model', bn: 'মডেল' },
      text: { en: 'The “brain” behind the tool', bn: 'টুলের পেছনের “মস্তিষ্ক”' },
      Demo: ModelDemo,
    },
    {
      id: 'prompt',
      term: { en: 'Prompt', bn: 'প্রম্পট' },
      text: { en: 'What you ask', bn: 'আপনি যা চান' },
      Demo: PromptDemo,
    },
    {
      id: 'token',
      term: { en: 'Token', bn: 'টোকেন' },
      text: { en: 'A small piece of text', bn: 'লেখার ছোট টুকরা' },
      Demo: TokenDemo,
    },
    {
      id: 'context',
      term: { en: 'Context', bn: 'প্রেক্ষাপট' },
      text: { en: 'What the AI can see now', bn: 'এআই এখন যা দেখতে পায়' },
      Demo: ContextDemo,
    },
    {
      id: 'output',
      term: { en: 'Output', bn: 'আউটপুট' },
      text: { en: 'What it gives back', bn: 'এআই যা ফেরত দেয়' },
      Demo: OutputDemo,
    },
  ],
  slides: {
    problem: {
      brief: {
        en: 'You need a formal notice. Tap each note to hand your facts to the AI.',
        bn: 'আপনার আনুষ্ঠানিক নোটিশ দরকার। তথ্যগুলো এআইকে দিতে প্রতিটি নোটে চাপ দিন।',
      },
      View: RoughNotes,
    },
    see: {
      brief: {
        en: 'AI guesses the next word like spinning a wheel. Try both sentences and watch the slices.',
        bn: 'এআই চাকা ঘোরানোর মতো পরের শব্দ অনুমান করে। দুটি বাক্যেই চেষ্টা করে ভাগের আকার দেখুন।',
      },
      View: NextWord,
    },
    try: {
      brief: {
        en: 'Who should do each job: let the AI draft it, or do it yourself?',
        bn: 'কোন কাজ কে করবে: এআই খসড়া করবে, নাকি আপনি নিজে করবেন?',
      },
      View: SortTasks,
    },
    use: {
      brief: {
        en: 'Write your own rough notes, preview a sample reply, then copy the prompt.',
        bn: 'নিজের খসড়া নোট লিখুন, নমুনা উত্তর দেখুন, তারপর প্রম্পট কপি করুন।',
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
