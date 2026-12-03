import type { OfficeContent } from '../types';
import { CIRCULAR_EXAMPLES } from '../example-prompts';
import { ApprovalDraft, Evidence, ReadSources, Remember, Verify } from './slides';

export const circularNotice: OfficeContent = {
  promptExamples: CIRCULAR_EXAMPLES,
  guideTitle: { en: 'Before sending for approval', bn: 'অনুমোদনের জন্য পাঠানোর আগে' },
  guide: [
    {
      term: { en: 'Source', bn: 'উৎস' },
      text: {
        en: 'Record the page or row that supports a fact.',
        bn: 'তথ্যটি যে পৃষ্ঠা বা সারিতে আছে তা লিখুন।',
      },
    },
    {
      term: { en: 'Conflict', bn: 'অমিল' },
      text: {
        en: 'Tell the reviewer which records disagree.',
        bn: 'কোন নথিগুলোর তথ্যে অমিল আছে তা পর্যালোচককে জানান।',
      },
    },
    {
      term: { en: 'Missing', bn: 'অনুপস্থিত' },
      text: {
        en: 'Ask the responsible office to confirm missing details.',
        bn: 'অনুপস্থিত তথ্য দায়িত্বপ্রাপ্ত দপ্তরের কাছে যাচাই করুন।',
      },
    },
  ],
  slides: {
    problem: {
      brief: {
        en: 'You need a citizen service camp notice. Open each fictional office document.',
        bn: 'নাগরিক সেবা ক্যাম্পের জন্য নোটিশ দরকার। প্রতিটি কাল্পনিক দাপ্তরিক নথি খুলুন।',
      },
      View: ReadSources,
    },
    see: {
      brief: {
        en: 'Compare the sources and see what an AI draft can get wrong.',
        bn: 'উৎসগুলো মিলিয়ে দেখুন এবং এআই খসড়ায় কী ভুল হতে পারে তা খুঁজুন।',
      },
      View: Evidence,
    },
    try: {
      brief: {
        en: 'Decide which facts to use and which questions to send to the reviewer.',
        bn: 'কোন তথ্য ব্যবহার করবেন আর কোন প্রশ্ন পর্যালোচককে পাঠাবেন, তা বাছুন।',
      },
      View: Verify,
    },
    use: {
      brief: {
        en: 'Choose the deadline and owner status, then prepare a draft for approval.',
        bn: 'সময়সীমা ও দায়িত্বের অবস্থা বেছে নিয়ে অনুমোদনের জন্য খসড়া তৈরি করুন।',
      },
      View: ApprovalDraft,
    },
    remember: {
      brief: {
        en: 'Check what to carry into your next notice.',
        bn: 'পরের নোটিশ লেখার সময় কী কী মনে রাখবেন তা মিলিয়ে নিন।',
      },
      View: Remember,
    },
  },
};
