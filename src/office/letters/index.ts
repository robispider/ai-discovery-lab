import type { OfficeContent } from '../types';
import { LETTER_EXAMPLES } from '../example-prompts';
import { AngryCustomer, BuildLetter, LetterMaker, Remember, ThreeReaders } from './slides';

/** Lesson 6: letters and emails that suit their reader. */
export const letters: OfficeContent = {
  promptExamples: LETTER_EXAMPLES,
  guideTitle: { en: 'Match the reader', bn: 'পাঠক বুঝে লিখুন' },
  guide: [
    { term: { en: 'Colleague', bn: 'সহকর্মী' }, text: { en: 'Friendly and short', bn: 'আন্তরিক ও ছোট' } },
    {
      term: { en: 'Director', bn: 'পরিচালক' },
      text: { en: 'Formal, with a reason', bn: 'আনুষ্ঠানিক, কারণসহ' },
    },
    { term: { en: 'Customer', bn: 'গ্রাহক' }, text: { en: 'Polite and simple', bn: 'ভদ্র ও সহজ' } },
  ],
  slides: {
    problem: {
      brief: {
        en: 'A customer is angry. Send a reply and watch their face.',
        bn: 'একজন গ্রাহক রেগে আছেন। উত্তর পাঠান এবং তাঁর মুখ দেখুন।',
      },
      View: AngryCustomer,
    },
    see: {
      brief: {
        en: 'Tap a reader, then move the slider. Watch the letter change.',
        bn: 'একজন পাঠক বাছুন, তারপর স্লাইডার সরান। চিঠি বদলাতে দেখুন।',
      },
      View: ThreeReaders,
    },
    try: {
      brief: {
        en: 'This letter is in pieces. Tap them in the right order.',
        bn: 'চিঠিটি টুকরো হয়ে আছে। ঠিক ক্রমে চাপ দিন।',
      },
      View: BuildLetter,
    },
    use: {
      brief: {
        en: 'Choose a letter and a reader, add your facts, then copy the prompt.',
        bn: 'চিঠি ও পাঠক বাছুন, আপনার তথ্য দিন, তারপর প্রম্পট কপি করুন।',
      },
      View: LetterMaker,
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
