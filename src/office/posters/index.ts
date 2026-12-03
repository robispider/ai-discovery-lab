import type { OfficeContent } from '../types';
import { POSTER_EXAMPLES } from '../example-prompts';
import { BadPoster, EventMaker, PosterStudio, Remember, StampIt } from './slides';
import { StyleGuide } from './StyleGuide';

/** Lesson 10: posters, video and voice, visual styles, and when to say that AI made them. */
export const posters: OfficeContent = {
  promptExamples: POSTER_EXAMPLES,
  guideTitle: { en: 'Before you publish', bn: 'প্রকাশের আগে' },
  fullFlow: {
    badge: '✦',
    label: { en: 'Style guide', bn: 'স্টাইল গাইড' },
    title: { en: 'Visual styles & combinations', bn: 'ভিজ্যুয়াল স্টাইল ও সমন্বয়' },
    subtitle: {
      en: 'Mix art styles, colour moods & layouts to copy',
      bn: 'আর্ট স্টাইল, রঙের আবহ ও বিন্যাস মিশিয়ে কপি করুন',
    },
    brief: {
      en: 'Pick a ready-made combo or mix an art style, colour mood and layout — then copy the prompt for your own topic.',
      bn: 'তৈরি কম্বিনেশন বাছুন বা আর্ট স্টাইল, রঙের আবহ ও বিন্যাস মেশান — তারপর নিজের বিষয়ের প্রম্পট কপি করুন।',
    },
    View: StyleGuide,
  },
  guide: [
    { term: { en: 'Letters', bn: 'বানান' }, text: { en: 'Read every word', bn: 'প্রতিটি শব্দ পড়ুন' } },
    { term: { en: 'Facts', bn: 'তথ্য' }, text: { en: 'Check dates and numbers', bn: 'তারিখ ও নম্বর মেলান' } },
    { term: { en: 'People', bn: 'মানুষ' }, text: { en: 'Ask before you copy them', bn: 'অনুমতি ছাড়া নকল নয়' } },
    {
      term: { en: 'Label', bn: 'জানান' },
      text: { en: 'Looks real? Say it is AI', bn: 'আসল লাগে? এআই লিখুন' },
    },
  ],
  slides: {
    problem: {
      brief: {
        en: 'AI made this poster. Find three mistakes and tap them.',
        bn: 'পোস্টারটি এআই বানিয়েছে। তিনটি ভুল খুঁজে চাপ দিন।',
      },
      View: BadPoster,
    },
    see: {
      brief: {
        en: 'Change the description and watch the poster follow.',
        bn: 'বর্ণনা বদলান এবং পোস্টার বদলাতে দেখুন।',
      },
      View: PosterStudio,
    },
    try: {
      brief: {
        en: 'AI made all four. Put the right stamp on each one.',
        bn: 'চারটিই এআই বানিয়েছে। প্রতিটিতে সঠিক সিল দিন।',
      },
      View: StampIt,
    },
    use: {
      brief: {
        en: 'Type your own event, choose what to make, then copy the prompt.',
        bn: 'নিজের অনুষ্ঠান লিখুন, কী বানাবেন বাছুন, তারপর প্রম্পট কপি করুন।',
      },
      View: EventMaker,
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
